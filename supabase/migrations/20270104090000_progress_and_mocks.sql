-- Two features, both through checked functions only (the tables can't be read from the browser):
--   * a learner can give a parent or carer a code that shows a summary of their revision (never their answers,
--     notes or messages), and can stop it at any time;
--   * mock events: the owner sets a paper with a window; everyone who sits it gets the same questions; after it closes
--     each entrant sees their own result beside the average, only when at least ten people took part. No names, no ranks.

create table public.progress_shares (
  user_id uuid primary key references auth.users (id) on delete cascade,
  code text unique,
  expires timestamptz,
  token text unique,
  created_at timestamptz not null default now()
);
alter table public.progress_shares enable row level security;
revoke all on table public.progress_shares from anon, authenticated;

create table public.progress_attempts (
  who text not null,
  at timestamptz not null default now()
);
create index progress_attempts_who on public.progress_attempts (who, at);
alter table public.progress_attempts enable row level security;
revoke all on table public.progress_attempts from anon, authenticated;

-- the learner: make a code (7 days, used once), see whether someone follows, or stop sharing
create function public.progress_share(p_action text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); c text; r progress_shares;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if p_action = 'code' then
    select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + (get_byte(decode(replace(gen_random_uuid()::text, '-', ''), 'hex'), 0) % 32), 1), '') into c from generate_series(1, 10);
    insert into progress_shares (user_id, code, expires) values (uid, c, now() + interval '7 days')
      on conflict (user_id) do update set code = excluded.code, expires = excluded.expires;
    return jsonb_build_object('ok', true, 'code', c);
  elsif p_action = 'stop' then
    delete from progress_shares where user_id = uid;
    return jsonb_build_object('ok', true);
  end if;
  select * into r from progress_shares where user_id = uid;
  return jsonb_build_object('ok', true, 'following', r.token is not null);
end $$;

-- the parent: no account; a code once, then the token it gives back
create function public.progress_view(p_token text, p_code text default null) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare r progress_shares; t text;
  ip text := md5(coalesce(nullif(current_setting('request.headers', true), '')::jsonb ->> 'cf-connecting-ip',
    split_part(nullif(current_setting('request.headers', true), '')::jsonb ->> 'x-forwarded-for', ',', 1), ''));
begin
  if p_code is not null then
    if (select count(*) from progress_attempts where who = ip and at > now() - interval '10 minutes') >= 40 then return jsonb_build_object('ok', false, 'reason', 'wait'); end if;
    t := replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', '');
    update progress_shares set token = t, code = null, expires = null where code = upper(btrim(p_code)) and expires > now();
    if not found then
      delete from progress_attempts where at < now() - interval '1 day';
      insert into progress_attempts (who) values (ip);
      return jsonb_build_object('ok', false, 'reason', 'code');
    end if;
    return jsonb_build_object('ok', true, 'token', t);
  end if;
  select * into r from progress_shares where token = p_token;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true,
    'name', (select coalesce(display_name, 'Your child') from profiles where id = r.user_id),
    'exam_date', (select exam_date from profiles where id = r.user_id),
    'daily_minutes', (select daily_minutes from profiles where id = r.user_id),
    'days', (select coalesce(jsonb_agg(jsonb_build_object('day', d, 'xp', xp, 'actions', n) order by d), '[]'::jsonb)
      from (select at::date as d, sum(xp) as xp, count(*) as n from activity where user_id = r.user_id and at > now() - interval '60 days' group by 1) q),
    'sites', (select coalesce(jsonb_agg(jsonb_build_object('site', site, 'actions', n) order by n desc), '[]'::jsonb)
      from (select site, count(*) as n from activity where user_id = r.user_id and at > now() - interval '30 days' group by 1) q));
end $$;

create table public.mock_events (
  id uuid primary key default gen_random_uuid(),
  course text not null,                       -- the course's slug, e.g. 'maths'
  exam_id text not null,                      -- one of that course's mock exams
  title text not null check (char_length(title) between 1 and 80),
  opens timestamptz not null,
  closes timestamptz not null,
  check (closes > opens)
);
alter table public.mock_events enable row level security;
revoke all on table public.mock_events from anon, authenticated;

create table public.mock_results (
  event_id uuid not null references public.mock_events (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  score numeric not null check (score between 0 and 1),
  topics jsonb not null default '[]'::jsonb check (pg_column_size(topics) <= 8000),
  at timestamptz not null default now(),
  primary key (event_id, user_id)
);
alter table public.mock_results enable row level security;
revoke all on table public.mock_results from anon, authenticated;

-- events for one course: open or still to come, and past ones the caller sat
create function public.mock_list(p_course text) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', e.id, 'exam', e.exam_id, 'title', e.title, 'opens', e.opens, 'closes', e.closes,
      'open', now() between e.opens and e.closes, 'sat', r.user_id is not null) order by e.opens desc), '[]'::jsonb)
  from mock_events e left join mock_results r on r.event_id = e.id and r.user_id = auth.uid()
  where e.course = p_course and (e.closes > now() or r.user_id is not null)
$$;

-- one sitting each: the first result stands
create function public.mock_submit(p_event uuid, p_score numeric, p_topics jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if not exists (select 1 from mock_events where id = p_event and now() between opens and closes) then return jsonb_build_object('ok', false, 'reason', 'closed'); end if;
  insert into mock_results (event_id, user_id, score, topics) values (p_event, uid, p_score, coalesce(p_topics, '[]'::jsonb)) on conflict (event_id, user_id) do nothing;
  return jsonb_build_object('ok', true);
end $$;

create function public.mock_report(p_event uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare e mock_events; r mock_results; n integer;
begin
  select * into e from mock_events where id = p_event;
  select * into r from mock_results where event_id = p_event and user_id = auth.uid();
  if r.user_id is null then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if e.closes > now() then return jsonb_build_object('ok', false, 'reason', 'open'); end if;
  select count(*) into n from mock_results where event_id = p_event;
  return jsonb_build_object('ok', true, 'title', e.title, 'score', r.score, 'topics', r.topics, 'entrants', case when n >= 10 then n end,
    'average', case when n >= 10 then (select round(avg(score), 3) from mock_results where event_id = p_event) end,
    'topic_average', case when n >= 10 then (select coalesce(jsonb_object_agg(label, a), '{}'::jsonb) from
      (select t ->> 'label' as label, round(avg((t ->> 'pct')::numeric), 3) as a from mock_results m, jsonb_array_elements(m.topics) t
       where m.event_id = p_event and t ->> 'pct' ~ '^[0-9.]+$' group by 1 having count(*) >= 10) q) end);
end $$;

revoke all on function public.progress_share(text) from public, anon;
grant execute on function public.progress_share(text) to authenticated;
revoke all on function public.progress_view(text, text) from public;
grant execute on function public.progress_view(text, text) to anon, authenticated;
revoke all on function public.mock_list(text) from public, anon;
grant execute on function public.mock_list(text) to authenticated;
revoke all on function public.mock_submit(uuid, numeric, jsonb) from public, anon;
grant execute on function public.mock_submit(uuid, numeric, jsonb) to authenticated;
revoke all on function public.mock_report(uuid) from public, anon;
grant execute on function public.mock_report(uuid) to authenticated;
