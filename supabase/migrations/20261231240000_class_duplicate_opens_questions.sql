-- Teacher tools, third batch: duplicate a class for next term, schedule a task to open on a date, and let a student ask their
-- teacher a question about a task (the teacher replies; only that student and the teacher see it).
-- Run after 20261231230000_delete_my_account.sql.
alter table public.class_tasks add column if not exists opens date;

create table if not exists public.class_questions (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.class_tasks (id) on delete cascade,
  student_id uuid not null references public.class_students (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 300),
  reply text check (reply is null or char_length(reply) between 1 and 500),
  asked_at timestamptz not null default now(),
  replied_at timestamptz
);
alter table public.class_questions enable row level security;
revoke all on table public.class_questions from anon, authenticated;

-- a task that opens later is invisible to students (and can't be submitted) until its date
create or replace function public.class_sees(t public.class_tasks, s public.class_students) returns boolean language sql stable as $$
  select coalesce(t.class_id = s.class_id and (t.opens is null or t.opens <= current_date) and case when t.only_student is not null then t.only_student = s.id else (t.grp is null or t.grp = s.grp) end, false)
$$;

create or replace function public.class_task_opens(p_task uuid, p_opens date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  update public.class_tasks t set opens = p_opens where t.id = p_task and exists (select 1 from public.classes c where c.id = t.class_id and c.owner = auth.uid() and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

-- a fresh class for next term: same tasks (no dates, groups or results), no students, a new code
create or replace function public.class_duplicate(p_class uuid, p_name text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid(); c public.classes; made jsonb; nid uuid;
begin
  select * into c from public.classes where id = p_class and owner = uid and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  made := public.class_create(coalesce(nullif(trim(p_name), ''), left(c.name, 52) || ' (copy)'));
  if not (made ->> 'ok')::boolean then return made; end if;
  nid := (made ->> 'id')::uuid;
  insert into public.class_tasks (class_id, title, cards, note, mode, url, exam, tags)
    select nid, t.title, t.cards, t.note, t.mode, t.url, t.exam, t.tags from public.class_tasks t where t.class_id = p_class order by t.created_at;
  return made || jsonb_build_object('tasks', (select count(*) from public.class_tasks where class_id = nid));
end $$;

create or replace function public.class_ask(p_token text, p_task uuid, p_body text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare s public.class_students; t public.class_tasks; b text := left(trim(regexp_replace(coalesce(p_body, ''), '[<>]', '', 'g')), 300);
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into t from public.class_tasks where id = p_task and class_id = s.class_id;
  if not found or not public.class_sees(t, s) then return jsonb_build_object('ok', false, 'reason', 'task'); end if;
  if b = '' then return jsonb_build_object('ok', false, 'reason', 'empty'); end if;
  if (select count(*) from public.class_questions where student_id = s.id and reply is null) >= 5 then return jsonb_build_object('ok', false, 'reason', 'too many'); end if;
  insert into public.class_questions (task_id, student_id, body) values (p_task, s.id, b);
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_questions_list(p_class uuid) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', q.id, 'task', t.title, 'nick', s.nick, 'body', q.body, 'reply', q.reply, 'at', q.asked_at) order by (q.reply is null) desc, q.asked_at desc), '[]'::jsonb)
  from public.class_questions q join public.class_tasks t on t.id = q.task_id join public.class_students s on s.id = q.student_id
  where t.class_id = p_class and exists (select 1 from public.classes c where c.id = p_class and c.owner = auth.uid() and c.archived_at is null)
$$;

create or replace function public.class_reply(p_question uuid, p_reply text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare r text := left(trim(regexp_replace(coalesce(p_reply, ''), '[<>]', '', 'g')), 500);
begin
  if r = '' then return jsonb_build_object('ok', false, 'reason', 'empty'); end if;
  update public.class_questions q set reply = r, replied_at = now() where q.id = p_question and exists (
    select 1 from public.class_tasks t join public.classes c on c.id = t.class_id where t.id = q.task_id and c.owner = auth.uid() and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_mine(p_token text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.class_students; c public.classes;
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into c from public.classes where id = s.class_id and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true, 'nick', s.nick, 'class', c.name, 'announcement', c.announcement,
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'mode', t.mode, 'url', t.url, 'cards', t.cards, 'exam', t.exam, 'tags', to_jsonb(t.tags),
        'excused', exists (select 1 from public.class_excused x where x.task_id = t.id and x.student_id = s.id),
        'due', coalesce((select e.due from public.class_extensions e where e.task_id = t.id and e.student_id = s.id), t.due),
        'comment', (select nullif(f.comment, '') from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'mark', (select f.mark from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'asks', coalesce((select jsonb_agg(jsonb_build_object('body', q.body, 'reply', q.reply) order by q.asked_at) from public.class_questions q where q.task_id = t.id and q.student_id = s.id), '[]'::jsonb),
        'result', (select jsonb_build_object('score', r.score, 'total', r.total) from public.class_results r where r.task_id = t.id and r.student_id = s.id)) order by t.created_at desc)
      from public.class_tasks t where t.class_id = c.id and public.class_sees(t, s)), '[]'::jsonb));
end $$;

create or replace function public.class_dashboard(p_class uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare c public.classes;
begin
  select * into c from public.classes where id = p_class and owner = auth.uid() and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'name', c.name, 'code', c.code, 'announcement', c.announcement, 'locked', c.locked,
    'students', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'nick', s.nick, 'joined', s.joined_at, 'group', s.grp) order by lower(s.nick)) from public.class_students s where s.class_id = p_class), '[]'::jsonb),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'cards', jsonb_array_length(t.cards), 'questions', case when t.exam is null then null else jsonb_array_length(t.exam -> 'questions') end,
        'due', t.due, 'group', t.grp, 'mode', t.mode, 'url', t.url, 'only', t.only_student, 'opens', t.opens, 'open_questions', (select count(*) from public.class_questions q where q.task_id = t.id and q.reply is null), 'tags', to_jsonb(t.tags),
        'hard', coalesce((select jsonb_agg(jsonb_build_object('front', coalesce(t.cards -> (h.pos) ->> 'front', t.exam -> 'questions' -> (h.pos) ->> 'question'), 'back', coalesce(t.cards -> (h.pos) ->> 'back', t.exam -> 'questions' -> (h.pos) ->> 'answer'), 'missed', h.n) order by h.n desc, h.pos)
            from (select pos, count(*)::int as n from public.class_results r2, unnest(r2.missed) as pos where r2.task_id = t.id group by pos order by count(*) desc, pos limit 5) h), '[]'::jsonb)) order by t.created_at) from public.class_tasks t where t.class_id = p_class), '[]'::jsonb),
    'extensions', coalesce((select jsonb_agg(jsonb_build_object('task', e.task_id, 'student', e.student_id, 'due', e.due)) from public.class_extensions e join public.class_tasks t on t.id = e.task_id where t.class_id = p_class), '[]'::jsonb),
    'excused', coalesce((select jsonb_agg(jsonb_build_object('task', x.task_id, 'student', x.student_id)) from public.class_excused x join public.class_tasks t on t.id = x.task_id where t.class_id = p_class), '[]'::jsonb),
    'results', coalesce((select jsonb_agg(jsonb_build_object('task', r.task_id, 'student', r.student_id, 'score', r.score, 'total', r.total, 'at', r.done_at)) from public.class_results r join public.class_tasks t on t.id = r.task_id where t.class_id = p_class), '[]'::jsonb));
end $$;

revoke all on function public.class_task_opens(uuid, date) from public, anon;
revoke all on function public.class_duplicate(uuid, text) from public, anon;
revoke all on function public.class_ask(text, uuid, text) from public;
revoke all on function public.class_questions_list(uuid) from public, anon;
revoke all on function public.class_reply(uuid, text) from public, anon;
grant execute on function public.class_task_opens(uuid, date) to authenticated;
grant execute on function public.class_duplicate(uuid, text) to authenticated;
grant execute on function public.class_ask(text, uuid, text) to anon, authenticated;
grant execute on function public.class_questions_list(uuid) to authenticated;
grant execute on function public.class_reply(uuid, text) to authenticated;
