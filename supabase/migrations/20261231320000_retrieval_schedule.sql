-- Retrieval-practice scheduler: a class can switch on automatic practice tasks that bring back cards
-- on a widening schedule (2, 5, 10, 21, 42 days). There is no background job: the task is made the
-- first time the teacher opens the class or a student opens their tasks after it falls due.
create table if not exists public.class_schedule (
  class_id uuid primary key references public.classes (id) on delete cascade,
  enabled boolean not null default false,
  every_days int not null default 7 check (every_days between 2 and 30),
  size int not null default 10 check (size between 5 and 20),
  mode text not null default 'cards' check (mode in ('cards', 'quiz', 'game')),
  due_days int not null default 3 check (due_days between 1 and 14),
  next_run date,
  last_task uuid,
  last_run date
);
alter table public.class_schedule enable row level security;
revoke all on table public.class_schedule from anon;
revoke all on table public.class_schedule from authenticated;

create table if not exists public.class_card_levels (
  class_id uuid not null references public.classes (id) on delete cascade,
  front text not null,
  lvl int not null default 0 check (lvl between 0 and 5),
  due date not null,
  primary key (class_id, front)
);
alter table public.class_card_levels enable row level security;
revoke all on table public.class_card_levels from anon;
revoke all on table public.class_card_levels from authenticated;

-- Internal: do one run if it is due (or forced). Not callable by clients.
create or replace function public.class_schedule_run(p_class uuid, p_force boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare sc public.class_schedule; today date := (now() at time zone 'utc')::date; ivl int[] := array[2, 5, 10, 21, 42]; picked jsonb; cnt int; tid uuid; nres int;
begin
  select * into sc from public.class_schedule where class_id = p_class for update;
  if not found or not sc.enabled then return jsonb_build_object('ok', true, 'ran', false); end if;
  if not p_force and sc.next_run is not null and sc.next_run > today then return jsonb_build_object('ok', true, 'ran', false); end if;
  -- 1. mark the last practice task: cards the class mostly missed start again, the rest move up a level
  if sc.last_task is not null then
    select count(*) into nres from public.class_results where task_id = sc.last_task;
    if nres > 0 then
      insert into public.class_card_levels (class_id, front, lvl, due)
      select p_class, lower(c.card ->> 'front'),
        case when coalesce(m.n, 0)::numeric / nres > 0.4 then 0 else least(coalesce(l.lvl, 0) + 1, 5) end,
        today + case when coalesce(m.n, 0)::numeric / nres > 0.4 then 1 else ivl[least(coalesce(l.lvl, 0) + 1, 5)] end
      from public.class_tasks t, jsonb_array_elements(t.cards) with ordinality as c(card, ord)
      left join lateral (select count(*) as n from public.class_results r where r.task_id = t.id and (c.ord - 1)::int = any (r.missed)) m on true
      left join public.class_card_levels l on l.class_id = p_class and l.front = lower(c.card ->> 'front')
      where t.id = sc.last_task
      on conflict (class_id, front) do update set lvl = excluded.lvl, due = excluded.due;
    else
      -- nobody did it: the cards were not really practised, so release them to be chosen again
      update public.class_card_levels l set due = today from public.class_tasks t, jsonb_array_elements(t.cards) c
      where t.id = sc.last_task and l.class_id = p_class and l.front = lower(c ->> 'front');
    end if;
  end if;
  -- 2. choose cards that are due (or never practised), the most-missed first
  with pool as (
    select lower(c.card ->> 'front') as k, c.card, count(r.student_id) filter (where (c.ord - 1)::int = any (r.missed)) as misses
    from public.class_tasks t join lateral jsonb_array_elements(t.cards) with ordinality as c(card, ord) on true
    left join public.class_results r on r.task_id = t.id
    where t.class_id = p_class and t.mode in ('cards', 'quiz', 'game') and coalesce(c.card ->> 'front', '') <> ''
    group by 1, 2
  ), best as (
    select distinct on (k) k, card, misses from pool order by k, misses desc
  ), due as (
    select b.*, coalesce(l.lvl, 0) as lvl from best b left join public.class_card_levels l on l.class_id = p_class and l.front = b.k
    where l.front is null or l.due <= today
  ), top as (select * from due order by misses desc, lvl, k limit sc.size)
  select coalesce(jsonb_agg(jsonb_build_object('front', card ->> 'front', 'back', card ->> 'back')), '[]'::jsonb) into picked from top;
  cnt := jsonb_array_length(picked);
  if cnt < 3 or (select count(*) from public.class_tasks where class_id = p_class) >= 30 then
    update public.class_schedule set next_run = today + 1, last_task = null where class_id = p_class;
    return jsonb_build_object('ok', true, 'ran', false, 'reason', case when cnt < 3 then 'few' else 'limit' end);
  end if;
  insert into public.class_tasks (class_id, title, cards, due, mode, tags, note)
  values (p_class, 'Practice: bring it back', picked, today + sc.due_days, sc.mode, array['scheduled'], 'Cards from earlier work that are due to come back.') returning id into tid;
  -- hold the chosen cards back until this task is marked, so they are not picked twice
  insert into public.class_card_levels (class_id, front, lvl, due)
  select p_class, lower(p ->> 'front'), coalesce((select lvl from public.class_card_levels where class_id = p_class and front = lower(p ->> 'front')), 0), today + sc.due_days + 30
  from jsonb_array_elements(picked) p
  on conflict (class_id, front) do update set due = excluded.due;
  update public.class_schedule set last_task = tid, last_run = today, next_run = today + every_days where class_id = p_class;
  return jsonb_build_object('ok', true, 'ran', true, 'id', tid, 'cards', cnt);
end $$;
revoke all on function public.class_schedule_run(uuid, boolean) from public;
revoke all on function public.class_schedule_run(uuid, boolean) from anon;
revoke all on function public.class_schedule_run(uuid, boolean) from authenticated;

create or replace function public.class_schedule_get(p_class uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare sc public.class_schedule;
begin
  if not exists (select 1 from public.classes c where c.id = p_class and c.archived_at is null and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid()))) then
    return jsonb_build_object('ok', false, 'reason', 'not yours');
  end if;
  perform public.class_schedule_run(p_class, false);
  select * into sc from public.class_schedule where class_id = p_class;
  return jsonb_build_object('ok', true, 'enabled', coalesce(sc.enabled, false), 'every', coalesce(sc.every_days, 7), 'size', coalesce(sc.size, 10), 'mode', coalesce(sc.mode, 'cards'), 'dueDays', coalesce(sc.due_days, 3),
    'next', sc.next_run, 'last', sc.last_run, 'lastTask', sc.last_task,
    'levels', jsonb_build_object('new', (select count(*) from public.class_card_levels where class_id = p_class and lvl = 0), 'learning', (select count(*) from public.class_card_levels where class_id = p_class and lvl between 1 and 3), 'secure', (select count(*) from public.class_card_levels where class_id = p_class and lvl >= 4)));
end $$;

create or replace function public.class_schedule_set(p_class uuid, p_enabled boolean, p_every int, p_size int, p_mode text, p_due_days int) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if p_mode not in ('cards', 'quiz', 'game') or p_every not between 2 and 30 or p_size not between 5 and 20 or p_due_days not between 1 and 14 then return jsonb_build_object('ok', false, 'reason', 'range'); end if;
  insert into public.class_schedule (class_id, enabled, every_days, size, mode, due_days, next_run)
  values (p_class, coalesce(p_enabled, false), p_every, p_size, p_mode, p_due_days, (now() at time zone 'utc')::date)
  on conflict (class_id) do update set enabled = excluded.enabled, every_days = excluded.every_days, size = excluded.size, mode = excluded.mode, due_days = excluded.due_days,
    next_run = case when class_schedule.enabled then class_schedule.next_run else excluded.next_run end;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_schedule_now(p_class uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if not exists (select 1 from public.class_schedule where class_id = p_class and enabled) then return jsonb_build_object('ok', false, 'reason', 'off'); end if;
  return public.class_schedule_run(p_class, true);
end $$;

-- Students open their tasks: make the practice task first if it has fallen due.
create or replace function public.class_tick(p_token text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare cid uuid;
begin
  select s.class_id into cid from public.class_students s join public.classes c on c.id = s.class_id and c.archived_at is null where s.token = coalesce(p_token, '');
  if cid is null then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return public.class_schedule_run(cid, false);
end $$;

revoke all on function public.class_schedule_get(uuid) from public, anon;
revoke all on function public.class_schedule_set(uuid, boolean, int, int, text, int) from public, anon;
revoke all on function public.class_schedule_now(uuid) from public, anon;
revoke all on function public.class_tick(text) from public;
grant execute on function public.class_schedule_get(uuid) to authenticated;
grant execute on function public.class_schedule_set(uuid, boolean, int, int, text, int) to authenticated;
grant execute on function public.class_schedule_now(uuid) to authenticated;
grant execute on function public.class_tick(text) to anon, authenticated;
