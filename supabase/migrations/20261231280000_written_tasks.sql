-- Written-answer tasks with AI-suggested marking: a teacher sets a question and a mark scheme, students type an answer,
-- the teacher can ask Gradify AI to suggest a mark and feedback for each (the "markwork" mode of study-tools, counted against
-- the teacher's own tools allowance) and always confirms every mark. Students never see the mark scheme.
-- Run after 20261231270000_class_staff_seats_audit.sql.
create or replace function public.ai_feature(mode text) returns text
language sql immutable as $$
  select case
    when mode in ('mark', 'roleplay', 'debrief', 'diagnose', 'socratic', 'challenge', 'connect', 'examiner', 'director', 'coach', 'degree', 'chemistry', 'interview') then 'tutor'
    when mode in ('explain', 'card') then 'explain'
    when mode = 'pack' then 'pack'
    when mode = 'questions' then 'quiz'
    when mode in ('summarise', 'predict', 'exam', 'podcast', 'rewrite', 'gaps', 'markwork') then 'tools'
  end;
$$;

alter table public.class_tasks add column if not exists written jsonb;
alter table public.class_tasks drop constraint if exists class_tasks_mode_check;
alter table public.class_tasks add constraint class_tasks_mode_check check (mode in ('cards', 'quiz', 'link', 'exam', 'game', 'written'));
alter table public.class_tasks drop constraint if exists class_tasks_cards_check;
alter table public.class_tasks add constraint class_tasks_cards_check check (jsonb_typeof(cards) = 'array' and pg_column_size(cards) <= 40000 and (exam is null or pg_column_size(exam) <= 60000) and (written is null or pg_column_size(written) <= 8000)
  and ((mode = 'link' and jsonb_array_length(cards) = 0 and url is not null)
    or (mode = 'exam' and jsonb_array_length(cards) = 0 and exam is not null and jsonb_array_length(exam -> 'questions') between 1 and 40)
    or (mode = 'written' and jsonb_array_length(cards) = 0 and written is not null)
    or (mode in ('cards', 'quiz', 'game') and jsonb_array_length(cards) between 3 and 60)));

create table if not exists public.class_answers (
  task_id uuid not null references public.class_tasks (id) on delete cascade,
  student_id uuid not null references public.class_students (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 1500),
  ai_mark smallint check (ai_mark is null or ai_mark between 0 and 50),
  ai_feedback text check (ai_feedback is null or char_length(ai_feedback) <= 600),
  mark smallint check (mark is null or mark between 0 and 50),
  sent_at timestamptz not null default now(),
  primary key (task_id, student_id)
);
alter table public.class_answers enable row level security;
revoke all on table public.class_answers from anon, authenticated;

create or replace function public.class_assign_written(p_class uuid, p_title text, p_question text, p_scheme text, p_marks integer, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare ti text := left(trim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80); q text := left(trim(regexp_replace(coalesce(p_question, ''), '[<>]', '', 'g')), 1500); sc text := left(trim(regexp_replace(coalesce(p_scheme, ''), '[<>]', '', 'g')), 3000); tid uuid;
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if ti = '' then return jsonb_build_object('ok', false, 'reason', 'title'); end if;
  if char_length(q) < 5 or char_length(sc) < 5 or p_marks is null or p_marks not between 1 and 50 then return jsonb_build_object('ok', false, 'reason', 'written'); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_tasks (class_id, title, cards, due, mode, written) values (p_class, ti, '[]'::jsonb, p_due, 'written', jsonb_build_object('question', q, 'scheme', sc, 'marks', p_marks)) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

create or replace function public.class_submit_written(p_token text, p_task uuid, p_text text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare s public.class_students; t public.class_tasks; b text := left(trim(regexp_replace(coalesce(p_text, ''), '[<>]', '', 'g')), 1500);
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into t from public.class_tasks where id = p_task and class_id = s.class_id and mode = 'written';
  if not found or not public.class_sees(t, s) then return jsonb_build_object('ok', false, 'reason', 'task'); end if;
  if b = '' then return jsonb_build_object('ok', false, 'reason', 'empty'); end if;
  if exists (select 1 from public.class_answers where task_id = p_task and student_id = s.id and mark is not null) then return jsonb_build_object('ok', false, 'reason', 'marked'); end if;
  insert into public.class_answers (task_id, student_id, body) values (p_task, s.id, b)
    on conflict (task_id, student_id) do update set body = excluded.body, sent_at = now(), ai_mark = null, ai_feedback = null;
  return jsonb_build_object('ok', true);
end $$;

-- the teacher's view of one written task: the scheme and every answer (nicknames, never tokens)
create or replace function public.class_written_list(p_task uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare t public.class_tasks;
begin
  select k.* into t from public.class_tasks k join public.classes c on c.id = k.class_id where k.id = p_task and k.mode = 'written' and c.archived_at is null and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid()));
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'question', t.written ->> 'question', 'scheme', t.written ->> 'scheme', 'marks', (t.written ->> 'marks')::int,
    'answers', coalesce((select jsonb_agg(jsonb_build_object('student', s.id, 'nick', s.nick, 'text', w.body, 'ai_mark', w.ai_mark, 'ai_feedback', w.ai_feedback, 'mark', w.mark,
        'feedback', (select nullif(f.comment, '') from public.class_feedback f where f.task_id = w.task_id and f.student_id = w.student_id)) order by w.mark is not null, lower(s.nick))
      from public.class_answers w join public.class_students s on s.id = w.student_id where w.task_id = p_task), '[]'::jsonb),
    'waiting', (select count(*) from public.class_students s where s.class_id = t.class_id and public.class_sees(t, s) and not exists (select 1 from public.class_answers w where w.task_id = p_task and w.student_id = s.id)));
end $$;

-- save the AI's suggestions beside the answers (they are only suggestions: nothing reaches a student until the teacher marks)
create or replace function public.class_written_suggest(p_task uuid, p_suggestions jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_tasks; mx int;
begin
  select k.* into t from public.class_tasks k join public.classes c on c.id = k.class_id where k.id = p_task and k.mode = 'written' and c.archived_at is null and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid()));
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if jsonb_typeof(p_suggestions) <> 'array' or jsonb_array_length(p_suggestions) > 15 then return jsonb_build_object('ok', false, 'reason', 'suggestions'); end if;
  mx := (t.written ->> 'marks')::int;
  update public.class_answers w set ai_mark = least(mx, greatest(0, (e ->> 'mark')::int)), ai_feedback = left(e ->> 'feedback', 600)
    from jsonb_array_elements(p_suggestions) e where w.task_id = p_task and w.student_id::text = e ->> 'student' and w.mark is null;
  return jsonb_build_object('ok', true);
exception when others then return jsonb_build_object('ok', false, 'reason', 'suggestions');
end $$;

-- the teacher's mark: becomes the student's result, comment and mark
create or replace function public.class_written_mark(p_task uuid, p_student uuid, p_mark integer, p_feedback text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_tasks; mx int; fb text := left(trim(regexp_replace(coalesce(p_feedback, ''), '[<>]', '', 'g')), 500);
begin
  select k.* into t from public.class_tasks k join public.classes c on c.id = k.class_id where k.id = p_task and k.mode = 'written' and c.archived_at is null and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid()));
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  mx := (t.written ->> 'marks')::int;
  if p_mark is null or p_mark < 0 or p_mark > mx then return jsonb_build_object('ok', false, 'reason', 'mark'); end if;
  if not exists (select 1 from public.class_answers where task_id = p_task and student_id = p_student) then return jsonb_build_object('ok', false, 'reason', 'answer'); end if;
  update public.class_answers set mark = p_mark where task_id = p_task and student_id = p_student;
  insert into public.class_results (task_id, student_id, score, total, missed) values (p_task, p_student, p_mark, mx, '{}')
    on conflict (task_id, student_id) do update set score = excluded.score, total = excluded.total, done_at = now();
  insert into public.class_feedback (task_id, student_id, comment, mark) values (p_task, p_student, fb, p_mark || '/' || mx)
    on conflict (task_id, student_id) do update set comment = excluded.comment, mark = excluded.mark, updated_at = now();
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
    'posts', coalesce((select jsonb_agg(jsonb_build_object('body', p.body, 'at', p.at) order by p.at desc) from (select * from public.class_posts where class_id = c.id order by at desc limit 5) p), '[]'::jsonb),
    'days', coalesce((select jsonb_agg(d order by d desc) from (select distinct (at at time zone 'UTC')::date as d from public.class_attempts where student_id = s.id and at > now() - interval '70 days') x(d)), '[]'::jsonb),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'mode', t.mode, 'url', t.url, 'cards', t.cards, 'exam', t.exam, 'written', case when t.written is null then null else jsonb_build_object('question', t.written ->> 'question', 'marks', (t.written ->> 'marks')::int) end,
        'answer', (select jsonb_build_object('text', w.body, 'marked', w.mark is not null) from public.class_answers w where w.task_id = t.id and w.student_id = s.id), 'tags', to_jsonb(t.tags),
        'excused', exists (select 1 from public.class_excused x where x.task_id = t.id and x.student_id = s.id),
        'due', coalesce((select e.due from public.class_extensions e where e.task_id = t.id and e.student_id = s.id), t.due),
        'comment', (select nullif(f.comment, '') from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'mark', (select f.mark from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'asks', coalesce((select jsonb_agg(jsonb_build_object('body', q.body, 'reply', q.reply) order by q.asked_at) from public.class_questions q where q.task_id = t.id and q.student_id = s.id), '[]'::jsonb),
        'result', (select jsonb_build_object('score', r.score, 'total', r.total) from public.class_results r where r.task_id = t.id and r.student_id = s.id)) order by t.created_at desc)
      from public.class_tasks t where t.class_id = c.id and public.class_sees(t, s)), '[]'::jsonb));
end $$;

create or replace function public.class_duplicate(p_class uuid, p_name text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid(); c public.classes; made jsonb; nid uuid;
begin
  select * into c from public.classes where id = p_class and owner = uid and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  made := public.class_create(coalesce(nullif(trim(p_name), ''), left(c.name, 52) || ' (copy)'));
  if not (made ->> 'ok')::boolean then return made; end if;
  nid := (made ->> 'id')::uuid;
  insert into public.class_tasks (class_id, title, cards, note, mode, url, exam, tags, written)
    select nid, t.title, t.cards, t.note, t.mode, t.url, t.exam, t.tags, t.written from public.class_tasks t where t.class_id = p_class order by t.created_at;
  return made || jsonb_build_object('tasks', (select count(*) from public.class_tasks where class_id = nid));
end $$;

create or replace function public.class_submit_v3(p_token text, p_task uuid, p_score integer, p_total integer, p_missed integer[], p_seconds integer) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare s public.class_students; t public.class_tasks; n int; m integer[]; sec int := case when p_seconds between 0 and 86400 then p_seconds else null end;
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into t from public.class_tasks where id = p_task and class_id = s.class_id;
  if not found or t.mode = 'written' or not public.class_sees(t, s) then return jsonb_build_object('ok', false, 'reason', 'task'); end if;
  n := case when t.mode = 'exam' then jsonb_array_length(t.exam -> 'questions') else jsonb_array_length(t.cards) end;
  if p_score is null or p_total is null or p_score < 0 or p_score > p_total or p_total < 1
     or (t.mode = 'cards' and p_total <> n) or (t.mode in ('quiz', 'game') and p_total > least(n, 50)) or (t.mode = 'link' and (p_total <> 1 or p_score <> 1))
     or (t.mode = 'exam' and p_total <> (t.exam ->> 'totalMarks')::int) then return jsonb_build_object('ok', false, 'reason', 'score'); end if;
  select coalesce(array_agg(distinct x order by x), '{}') into m from unnest(coalesce(p_missed, '{}')) as x where x >= 0 and x < n;
  if t.mode <> 'exam' and cardinality(m) > p_total - p_score then m := m[1:(p_total - p_score)]; end if;
  if (select count(*) from public.class_attempts where task_id = p_task and student_id = s.id) < 50 then insert into public.class_attempts (task_id, student_id, score, total, seconds) values (p_task, s.id, p_score, p_total, sec); end if;
  insert into public.class_results (task_id, student_id, score, total, missed) values (p_task, s.id, p_score, p_total, m)
  on conflict (task_id, student_id) do update set
    missed = case when excluded.score::numeric / excluded.total >= public.class_results.score::numeric / public.class_results.total then excluded.missed else public.class_results.missed end,
    score = case when excluded.score::numeric / excluded.total >= public.class_results.score::numeric / public.class_results.total then excluded.score else public.class_results.score end,
    total = case when excluded.score::numeric / excluded.total >= public.class_results.score::numeric / public.class_results.total then excluded.total else public.class_results.total end,
    done_at = now();
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.class_assign_written(uuid, text, text, text, integer, date) from public, anon;
revoke all on function public.class_submit_written(text, uuid, text) from public;
revoke all on function public.class_written_list(uuid) from public, anon;
revoke all on function public.class_written_suggest(uuid, jsonb) from public, anon;
revoke all on function public.class_written_mark(uuid, uuid, integer, text) from public, anon;
grant execute on function public.class_assign_written(uuid, text, text, text, integer, date) to authenticated;
grant execute on function public.class_submit_written(text, uuid, text) to anon, authenticated;
grant execute on function public.class_written_list(uuid) to authenticated;
grant execute on function public.class_written_suggest(uuid, jsonb) to authenticated;
grant execute on function public.class_written_mark(uuid, uuid, integer, text) to authenticated;
