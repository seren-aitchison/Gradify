-- Self-paced games as homework: a class task whose students play the live-quiz question types (multiple choice, true or
-- false, type-in, put-in-order) on their own, with points, and send back how many they got right.
-- Run after 20261231240000_class_duplicate_opens_questions.sql.
alter table public.class_tasks drop constraint if exists class_tasks_mode_check;
alter table public.class_tasks add constraint class_tasks_mode_check check (mode in ('cards', 'quiz', 'link', 'exam', 'game'));
alter table public.class_tasks drop constraint if exists class_tasks_cards_check;
alter table public.class_tasks add constraint class_tasks_cards_check check (jsonb_typeof(cards) = 'array' and pg_column_size(cards) <= 40000 and (exam is null or pg_column_size(exam) <= 60000)
  and ((mode = 'link' and jsonb_array_length(cards) = 0 and url is not null)
    or (mode = 'exam' and jsonb_array_length(cards) = 0 and exam is not null and jsonb_array_length(exam -> 'questions') between 1 and 40)
    or (mode in ('cards', 'quiz', 'game') and jsonb_array_length(cards) between 3 and 60)));

create or replace function public.class_task_options(p_task uuid, p_group text, p_mode text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare g text := nullif(left(trim(regexp_replace(coalesce(p_group, ''), '[<>]', '', 'g')), 20), '');
begin
  if p_mode not in ('cards', 'quiz', 'game') then return jsonb_build_object('ok', false, 'reason', 'mode'); end if;
  update public.class_tasks t set grp = g, mode = p_mode where t.id = p_task and t.mode in ('cards', 'quiz', 'game') and exists (select 1 from public.classes c where c.id = t.class_id and c.owner = auth.uid() and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_submit_v3(p_token text, p_task uuid, p_score integer, p_total integer, p_missed integer[], p_seconds integer) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare s public.class_students; t public.class_tasks; n int; m integer[]; sec int := case when p_seconds between 0 and 86400 then p_seconds else null end;
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into t from public.class_tasks where id = p_task and class_id = s.class_id;
  if not found or not public.class_sees(t, s) then return jsonb_build_object('ok', false, 'reason', 'task'); end if;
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
