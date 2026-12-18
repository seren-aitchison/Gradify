-- Templates and revision tasks.
--   * A teacher can save any task as a template (their own, private to them) and set it in any of their classes later:
--     the question, cards, link or mark scheme come across; dates, groups and results don't.
--   * "Revise what we missed" builds a new task from the cards the class got wrong most, mixed across tasks: retrieval practice
--     from the class's own results, set when the teacher chooses (there is no timer that sets work by itself).
-- Run after 20261231280000_written_tasks.sql.
create table if not exists public.class_templates (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 80),
  mode text not null check (mode in ('cards', 'quiz', 'link', 'exam', 'game', 'written')),
  cards jsonb not null default '[]'::jsonb check (jsonb_typeof(cards) = 'array' and pg_column_size(cards) <= 40000),
  note text check (note is null or char_length(note) <= 500),
  url text check (url is null or char_length(url) <= 300),
  exam jsonb check (exam is null or pg_column_size(exam) <= 60000),
  written jsonb check (written is null or pg_column_size(written) <= 8000),
  tags text[] not null default '{}',
  saved_at timestamptz not null default now()
);
alter table public.class_templates enable row level security;
revoke all on table public.class_templates from anon, authenticated;

create or replace function public.class_template_save(p_task uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_tasks; tid uuid;
begin
  select k.* into t from public.class_tasks k join public.classes c on c.id = k.class_id where k.id = p_task and c.owner = auth.uid();
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if (select count(*) from public.class_templates where owner = auth.uid()) >= 50 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_templates (title, mode, cards, note, url, exam, written, tags) values (t.title, t.mode, t.cards, t.note, t.url, t.exam, t.written, t.tags) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

create or replace function public.class_templates_list() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'mode', t.mode, 'tags', to_jsonb(t.tags), 'saved', t.saved_at) order by t.saved_at desc), '[]'::jsonb)
  from public.class_templates t where t.owner = auth.uid()
$$;

create or replace function public.class_template_use(p_template uuid, p_class uuid, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_templates; tid uuid;
begin
  select * into t from public.class_templates where id = p_template and owner = auth.uid();
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_tasks (class_id, title, cards, due, note, mode, url, exam, written, tags) values (p_class, t.title, t.cards, p_due, t.note, t.mode, t.url, t.exam, t.written, t.tags) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

create or replace function public.class_template_remove(p_template uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  delete from public.class_templates where id = p_template and owner = auth.uid();
  return jsonb_build_object('ok', found);
end $$;

-- the cards the class missed most, mixed across tasks (one from each task in turn), as a new task
create or replace function public.class_revision(p_class uuid, p_title text, p_mode text, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare ti text := coalesce(nullif(left(trim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80), ''), 'Revise what we missed'); picked jsonb; cnt int; tid uuid;
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if p_mode not in ('cards', 'quiz', 'game') then return jsonb_build_object('ok', false, 'reason', 'mode'); end if;
  with misses as (
    select t.id as task, t.created_at, pos, count(*)::int as n, t.cards -> pos as card
    from public.class_tasks t join public.class_results r on r.task_id = t.id, unnest(r.missed) as pos
    where t.class_id = p_class and t.mode in ('cards', 'quiz', 'game') and t.cards -> pos is not null group by t.id, t.created_at, pos
  ), ranked as (
    select card, n, row_number() over (partition by task order by n desc, pos) as rk, task from misses
  ), mixed as (
    select distinct on (lower(card ->> 'front')) card, n, rk, task from ranked order by lower(card ->> 'front'), n desc
  ), top as (select card, row_number() over (order by rk, n desc, task) as o from mixed order by rk, n desc, task limit 20)
  select coalesce(jsonb_agg(jsonb_build_object('front', card ->> 'front', 'back', card ->> 'back') order by o), '[]'::jsonb) into picked from top;
  cnt := jsonb_array_length(picked);
  if cnt < 3 then return jsonb_build_object('ok', false, 'reason', 'few'); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_tasks (class_id, title, cards, due, mode, tags, note) values (p_class, ti, picked, p_due, p_mode, array['revision'], 'Made from the cards the class missed most.') returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid, 'cards', cnt);
end $$;

revoke all on function public.class_template_save(uuid) from public, anon;
revoke all on function public.class_templates_list() from public, anon;
revoke all on function public.class_template_use(uuid, uuid, date) from public, anon;
revoke all on function public.class_template_remove(uuid) from public, anon;
revoke all on function public.class_revision(uuid, text, text, date) from public, anon;
grant execute on function public.class_template_save(uuid) to authenticated;
grant execute on function public.class_templates_list() to authenticated;
grant execute on function public.class_template_use(uuid, uuid, date) to authenticated;
grant execute on function public.class_template_remove(uuid) to authenticated;
grant execute on function public.class_revision(uuid, text, text, date) to authenticated;
