-- Marking, second batch: criterion-by-criterion AI suggestions with explanations, improvement tips and a model answer;
-- answers the teacher adds from paper (so they can be marked too); and a history of every mark change.
-- Run after 20261231290000_class_templates_revision.sql.
alter table public.class_answers add column if not exists ai_criteria jsonb;
alter table public.class_answers add column if not exists ai_improve text check (ai_improve is null or char_length(ai_improve) <= 600);
create table if not exists public.class_answer_history (
  id bigint generated always as identity primary key,
  task_id uuid not null references public.class_tasks (id) on delete cascade,
  student_id uuid not null references public.class_students (id) on delete cascade,
  mark smallint not null,
  by_role text not null check (by_role in ('teacher', 'assistant')),
  at timestamptz not null default now()
);
create index if not exists class_answer_history_by_answer on public.class_answer_history (task_id, student_id, at desc);
alter table public.class_answer_history enable row level security;
revoke all on table public.class_answer_history from anon, authenticated;

-- an answer the teacher types or pastes in for a student (work done on paper), then marked like any other
create or replace function public.class_written_add(p_task uuid, p_student uuid, p_text text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_tasks; b text := left(trim(regexp_replace(coalesce(p_text, ''), '[<>]', '', 'g')), 1500);
begin
  select k.* into t from public.class_tasks k join public.classes c on c.id = k.class_id where k.id = p_task and k.mode = 'written' and c.archived_at is null and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid()));
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if b = '' then return jsonb_build_object('ok', false, 'reason', 'empty'); end if;
  if not exists (select 1 from public.class_students where id = p_student and class_id = t.class_id) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  insert into public.class_answers (task_id, student_id, body) values (p_task, p_student, b)
    on conflict (task_id, student_id) do update set body = excluded.body, sent_at = now(), ai_mark = null, ai_feedback = null, ai_criteria = null, ai_improve = null where public.class_answers.mark is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'marked'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_written_list(p_task uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare t public.class_tasks;
begin
  select k.* into t from public.class_tasks k join public.classes c on c.id = k.class_id where k.id = p_task and k.mode = 'written' and c.archived_at is null and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid()));
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'question', t.written ->> 'question', 'scheme', t.written ->> 'scheme', 'marks', (t.written ->> 'marks')::int, 'model_answer', t.written ->> 'model_answer',
    'answers', coalesce((select jsonb_agg(jsonb_build_object('student', s.id, 'nick', s.nick, 'text', w.body, 'ai_mark', w.ai_mark, 'ai_feedback', w.ai_feedback, 'ai_criteria', w.ai_criteria, 'ai_improve', w.ai_improve, 'mark', w.mark, 'sent', w.sent_at,
        'history', coalesce((select jsonb_agg(jsonb_build_object('mark', h.mark, 'by', h.by_role, 'at', h.at) order by h.at desc) from (select * from public.class_answer_history x where x.task_id = w.task_id and x.student_id = w.student_id order by x.at desc limit 8) h), '[]'::jsonb),
        'feedback', (select nullif(f.comment, '') from public.class_feedback f where f.task_id = w.task_id and f.student_id = w.student_id)) order by w.mark is not null, lower(s.nick))
      from public.class_answers w join public.class_students s on s.id = w.student_id where w.task_id = p_task), '[]'::jsonb),
    'waiting', (select count(*) from public.class_students s where s.class_id = t.class_id and public.class_sees(t, s) and not exists (select 1 from public.class_answers w where w.task_id = p_task and w.student_id = s.id)));
end $$;

create or replace function public.class_written_suggest(p_task uuid, p_suggestions jsonb, p_model text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_tasks; mx int;
begin
  select k.* into t from public.class_tasks k join public.classes c on c.id = k.class_id where k.id = p_task and k.mode = 'written' and c.archived_at is null and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid()));
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if jsonb_typeof(p_suggestions) <> 'array' or jsonb_array_length(p_suggestions) > 15 then return jsonb_build_object('ok', false, 'reason', 'suggestions'); end if;
  mx := (t.written ->> 'marks')::int;
  update public.class_answers w set ai_mark = least(mx, greatest(0, (e ->> 'mark')::int)), ai_feedback = left(e ->> 'feedback', 600), ai_criteria = case when jsonb_typeof(e -> 'criteria') = 'array' and pg_column_size(e -> 'criteria') <= 6000 then e -> 'criteria' else null end, ai_improve = left(e ->> 'improve', 600)
    from jsonb_array_elements(p_suggestions) e where w.task_id = p_task and w.student_id::text = e ->> 'student' and w.mark is null;
  if p_model is not null and char_length(trim(p_model)) > 0 then update public.class_tasks set written = jsonb_set(written, '{model_answer}', to_jsonb(left(regexp_replace(p_model, '[<>]', '', 'g'), 3000))) where id = p_task; end if;
  return jsonb_build_object('ok', true);
exception when others then return jsonb_build_object('ok', false, 'reason', 'suggestions');
end $$;

create or replace function public.class_written_mark(p_task uuid, p_student uuid, p_mark integer, p_feedback text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_tasks; mx int; fb text := left(trim(regexp_replace(coalesce(p_feedback, ''), '[<>]', '', 'g')), 500);
begin
  select k.* into t from public.class_tasks k join public.classes c on c.id = k.class_id where k.id = p_task and k.mode = 'written' and c.archived_at is null and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid()));
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  mx := (t.written ->> 'marks')::int;
  if p_mark is null or p_mark < 0 or p_mark > mx then return jsonb_build_object('ok', false, 'reason', 'mark'); end if;
  if not exists (select 1 from public.class_answers where task_id = p_task and student_id = p_student) then return jsonb_build_object('ok', false, 'reason', 'answer'); end if;
  update public.class_answers set mark = p_mark where task_id = p_task and student_id = p_student;
  insert into public.class_answer_history (task_id, student_id, mark, by_role) values (p_task, p_student, p_mark, case when exists (select 1 from public.classes where id = t.class_id and owner = auth.uid()) then 'teacher' else 'assistant' end);
  insert into public.class_results (task_id, student_id, score, total, missed) values (p_task, p_student, p_mark, mx, '{}')
    on conflict (task_id, student_id) do update set score = excluded.score, total = excluded.total, done_at = now();
  insert into public.class_feedback (task_id, student_id, comment, mark) values (p_task, p_student, fb, p_mark || '/' || mx)
    on conflict (task_id, student_id) do update set comment = excluded.comment, mark = excluded.mark, updated_at = now();
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.class_written_add(uuid, uuid, text) from public, anon;
revoke all on function public.class_written_suggest(uuid, jsonb, text) from public, anon;
grant execute on function public.class_written_add(uuid, uuid, text) to authenticated;
grant execute on function public.class_written_suggest(uuid, jsonb, text) to authenticated;
