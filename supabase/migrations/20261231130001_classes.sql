-- Teacher classes: a teacher makes a class, students join with a six-character code and a nickname (no account, no email,
-- nothing but the nickname is held), the teacher sets a flashcard set as a task, and students do it and send back how many
-- they knew. The teacher sees who has done what. Everything goes through the functions below; no table is read directly.
--   * A student's secret is a random token kept on their device; it only ever reads that student's own tasks and results.
--   * Teachers see nicknames, task titles and scores. Never a token, never anything else about a student.
--   * Limits: 10 classes a teacher, 60 students a class, 30 tasks a class, 3 to 60 cards a task.
-- Run after 20261231120001_study_tools.sql.

create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  code text not null unique check (code ~ '^[A-HJ-NP-Z2-9]{6}$'),
  created_at timestamptz not null default now(),
  archived_at timestamptz
);
create table if not exists public.class_students (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  nick text not null check (char_length(nick) between 1 and 20),
  token text not null unique default replace(gen_random_uuid()::text, '-', ''),
  joined_at timestamptz not null default now(),
  unique (class_id, nick)
);
create table if not exists public.class_tasks (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 80),
  cards jsonb not null check (jsonb_typeof(cards) = 'array' and jsonb_array_length(cards) between 3 and 60 and pg_column_size(cards) <= 40000),
  due date,
  created_at timestamptz not null default now()
);
create table if not exists public.class_results (
  task_id uuid not null references public.class_tasks (id) on delete cascade,
  student_id uuid not null references public.class_students (id) on delete cascade,
  score integer not null check (score >= 0),
  total integer not null check (total between 1 and 60 and score <= total),
  done_at timestamptz not null default now(),
  primary key (task_id, student_id)
);
alter table public.classes enable row level security;
alter table public.class_students enable row level security;
alter table public.class_tasks enable row level security;
alter table public.class_results enable row level security;
revoke all on table public.classes from anon, authenticated;
revoke all on table public.class_students from anon, authenticated;
revoke all on table public.class_tasks from anon, authenticated;
revoke all on table public.class_results from anon, authenticated;

create or replace function public.class_nick(p text) returns text language sql immutable as $$
  select left(trim(regexp_replace(regexp_replace(coalesce(p, ''), '[<>]', '', 'g'), '[[:cntrl:]]+', ' ', 'g')), 20)
$$;

create or replace function public.class_create(p_name text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  nm text := left(trim(regexp_replace(coalesce(p_name, ''), '[<>]', '', 'g')), 60);
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  c text; i int; cid uuid;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if nm = '' then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  if (select count(*) from public.classes where owner = uid and archived_at is null) >= 10 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  for attempt in 1..20 loop
    c := '';
    for i in 1..6 loop c := c || substr(alphabet, 1 + floor(random() * 32)::int, 1); end loop;
    exit when not exists (select 1 from public.classes where code = c);
  end loop;
  insert into public.classes (owner, name, code) values (uid, nm, c) returning id into cid;
  return jsonb_build_object('ok', true, 'id', cid, 'code', c);
end $$;

create or replace function public.my_classes() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'code', c.code, 'students', (select count(*) from public.class_students s where s.class_id = c.id), 'tasks', (select count(*) from public.class_tasks t where t.class_id = c.id)) order by c.created_at desc), '[]'::jsonb)
  from public.classes c where c.owner = auth.uid() and c.archived_at is null
$$;

create or replace function public.class_assign(p_class uuid, p_title text, p_cards jsonb, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  t text := left(trim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80);
  clean jsonb; tid uuid;
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if t = '' then return jsonb_build_object('ok', false, 'reason', 'title'); end if;
  if jsonb_typeof(p_cards) is distinct from 'array' then return jsonb_build_object('ok', false, 'reason', 'cards'); end if;
  -- only front and back text survive, trimmed and capped
  select coalesce(jsonb_agg(jsonb_build_object('front', left(trim(x ->> 'front'), 300), 'back', left(trim(x ->> 'back'), 300))), '[]'::jsonb) into clean
    from jsonb_array_elements(p_cards) as x where jsonb_typeof(x) = 'object' and coalesce(trim(x ->> 'front'), '') <> '' and coalesce(trim(x ->> 'back'), '') <> '';
  if jsonb_array_length(clean) < 3 then return jsonb_build_object('ok', false, 'reason', 'too few'); end if;
  if jsonb_array_length(clean) > 60 then clean := (select jsonb_agg(v) from (select v from jsonb_array_elements(clean) with ordinality as e(v, n) where n <= 60 order by n) q); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_tasks (class_id, title, cards, due) values (p_class, t, clean, p_due) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid, 'cards', jsonb_array_length(clean));
end $$;

-- the teacher's view: students (nicknames), tasks, and every result
create or replace function public.class_dashboard(p_class uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare c public.classes;
begin
  select * into c from public.classes where id = p_class and owner = auth.uid() and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'name', c.name, 'code', c.code,
    'students', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'nick', s.nick) order by lower(s.nick)) from public.class_students s where s.class_id = p_class), '[]'::jsonb),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'cards', jsonb_array_length(t.cards), 'due', t.due) order by t.created_at) from public.class_tasks t where t.class_id = p_class), '[]'::jsonb),
    'results', coalesce((select jsonb_agg(jsonb_build_object('task', r.task_id, 'student', r.student_id, 'score', r.score, 'total', r.total, 'at', r.done_at)) from public.class_results r join public.class_tasks t on t.id = r.task_id where t.class_id = p_class), '[]'::jsonb));
end $$;

create or replace function public.class_remove_student(p_student uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  delete from public.class_students s using public.classes c where s.id = p_student and c.id = s.class_id and c.owner = auth.uid();
  return found;
end $$;
create or replace function public.class_remove_task(p_task uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  delete from public.class_tasks t using public.classes c where t.id = p_task and c.id = t.class_id and c.owner = auth.uid();
  return found;
end $$;
create or replace function public.class_archive(p_class uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  update public.classes set archived_at = now() where id = p_class and owner = auth.uid() and archived_at is null;
  return found;
end $$;

-- students (no account)
create or replace function public.class_preview(p_code text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare c public.classes;
begin
  select * into c from public.classes where code = upper(trim(coalesce(p_code, ''))) and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true, 'name', c.name);
end $$;

create or replace function public.class_join(p_code text, p_nick text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  c public.classes; n text := public.class_nick(p_nick); cand text; k int := 1; tok text;
begin
  select * into c from public.classes where code = upper(trim(coalesce(p_code, ''))) and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if n = '' then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  if (select count(*) from public.class_students where class_id = c.id) >= 60 then return jsonb_build_object('ok', false, 'reason', 'full'); end if;
  cand := n;
  while exists (select 1 from public.class_students where class_id = c.id and lower(nick) = lower(cand)) loop k := k + 1; cand := left(n, 17) || ' ' || k; end loop;
  insert into public.class_students (class_id, nick) values (c.id, cand) returning token into tok;
  return jsonb_build_object('ok', true, 'token', tok, 'nick', cand, 'class', c.name);
end $$;

create or replace function public.class_mine(p_token text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.class_students; c public.classes;
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into c from public.classes where id = s.class_id and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true, 'nick', s.nick, 'class', c.name,
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'cards', t.cards, 'due', t.due, 'result', (select jsonb_build_object('score', r.score, 'total', r.total) from public.class_results r where r.task_id = t.id and r.student_id = s.id)) order by t.created_at desc) from public.class_tasks t where t.class_id = c.id), '[]'::jsonb));
end $$;

create or replace function public.class_submit(p_token text, p_task uuid, p_score integer, p_total integer) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare s public.class_students; n int;
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select jsonb_array_length(cards) into n from public.class_tasks where id = p_task and class_id = s.class_id;
  if n is null then return jsonb_build_object('ok', false, 'reason', 'task'); end if;
  if p_total is distinct from n or p_score is null or p_score < 0 or p_score > p_total then return jsonb_build_object('ok', false, 'reason', 'score'); end if;
  insert into public.class_results (task_id, student_id, score, total) values (p_task, s.id, p_score, p_total)
  on conflict (task_id, student_id) do update set score = greatest(public.class_results.score, excluded.score), total = excluded.total, done_at = now();
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_leave(p_token text) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  delete from public.class_students where token = coalesce(p_token, '');
  return found;
end $$;

revoke all on function public.class_nick(text) from public, anon, authenticated;
revoke all on function public.class_create(text) from public, anon;
revoke all on function public.my_classes() from public, anon;
revoke all on function public.class_assign(uuid, text, jsonb, date) from public, anon;
revoke all on function public.class_dashboard(uuid) from public, anon;
revoke all on function public.class_remove_student(uuid) from public, anon;
revoke all on function public.class_remove_task(uuid) from public, anon;
revoke all on function public.class_archive(uuid) from public, anon;
grant execute on function public.class_create(text) to authenticated;
grant execute on function public.my_classes() to authenticated;
grant execute on function public.class_assign(uuid, text, jsonb, date) to authenticated;
grant execute on function public.class_dashboard(uuid) to authenticated;
grant execute on function public.class_remove_student(uuid) to authenticated;
grant execute on function public.class_remove_task(uuid) to authenticated;
grant execute on function public.class_archive(uuid) to authenticated;
revoke all on function public.class_preview(text) from public;
revoke all on function public.class_join(text, text) from public;
revoke all on function public.class_mine(text) from public;
revoke all on function public.class_submit(text, uuid, integer, integer) from public;
revoke all on function public.class_leave(text) from public;
grant execute on function public.class_preview(text) to anon, authenticated;
grant execute on function public.class_join(text, text) to anon, authenticated;
grant execute on function public.class_mine(text) to anon, authenticated;
grant execute on function public.class_submit(text, uuid, integer, integer) to anon, authenticated;
grant execute on function public.class_leave(text) to anon, authenticated;
