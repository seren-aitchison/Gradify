-- Classes: groups (differentiated work), quiz-style tasks, teacher comments, and a page for one student.
--  * a student can be put in a group ("Set 2"); a task can be for the whole class or one group
--  * a task is either "cards" (flip and self-mark) or "quiz" (multiple choice, marked by Gradify)
--  * a teacher can leave a comment for a student on a task; the student sees it
--  * class_student_report gives the teacher everything about one student: results, the cards they missed, comments
-- Run after 20261231170000_class_teacher_tools.sql.

alter table public.class_students add column if not exists grp text check (grp is null or char_length(grp) between 1 and 20);
alter table public.class_tasks add column if not exists grp text check (grp is null or char_length(grp) between 1 and 20);
alter table public.class_tasks add column if not exists mode text not null default 'cards' check (mode in ('cards', 'quiz'));

create table if not exists public.class_feedback (
  task_id uuid not null references public.class_tasks (id) on delete cascade,
  student_id uuid not null references public.class_students (id) on delete cascade,
  comment text not null check (char_length(comment) between 1 and 500),
  updated_at timestamptz not null default now(),
  primary key (task_id, student_id)
);
alter table public.class_feedback enable row level security;
revoke all on table public.class_feedback from anon, authenticated;

create or replace function public.class_set_group(p_student uuid, p_group text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare g text := nullif(left(trim(regexp_replace(coalesce(p_group, ''), '[<>]', '', 'g')), 20), '');
begin
  update public.class_students s set grp = g where s.id = p_student and exists (select 1 from public.classes c where c.id = s.class_id and c.owner = auth.uid() and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_task_options(p_task uuid, p_group text, p_mode text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare g text := nullif(left(trim(regexp_replace(coalesce(p_group, ''), '[<>]', '', 'g')), 20), '');
begin
  if p_mode not in ('cards', 'quiz') then return jsonb_build_object('ok', false, 'reason', 'mode'); end if;
  update public.class_tasks t set grp = g, mode = p_mode where t.id = p_task and exists (select 1 from public.classes c where c.id = t.class_id and c.owner = auth.uid() and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_feedback_set(p_task uuid, p_student uuid, p_comment text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare cm text := left(trim(regexp_replace(coalesce(p_comment, ''), '[<>]', '', 'g')), 500);
begin
  if not exists (select 1 from public.class_tasks t join public.class_students s on s.class_id = t.class_id join public.classes c on c.id = t.class_id
      where t.id = p_task and s.id = p_student and c.owner = auth.uid() and c.archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if cm = '' then delete from public.class_feedback where task_id = p_task and student_id = p_student;
  else insert into public.class_feedback (task_id, student_id, comment) values (p_task, p_student, cm) on conflict (task_id, student_id) do update set comment = excluded.comment, updated_at = now(); end if;
  return jsonb_build_object('ok', true);
end $$;

-- one student, for the teacher: every task they can see, how they did, which cards they missed, and any comment
create or replace function public.class_student_report(p_student uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.class_students; c public.classes;
begin
  select * into s from public.class_students where id = p_student;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  select * into c from public.classes where id = s.class_id and owner = auth.uid() and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'nick', s.nick, 'group', s.grp, 'joined', s.joined_at, 'class', c.name,
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'due', t.due, 'mode', t.mode, 'cards', jsonb_array_length(t.cards),
        'result', (select jsonb_build_object('score', r.score, 'total', r.total, 'at', r.done_at) from public.class_results r where r.task_id = t.id and r.student_id = s.id),
        'missed', coalesce((select jsonb_agg(jsonb_build_object('front', t.cards -> pos ->> 'front', 'back', t.cards -> pos ->> 'back') order by pos) from public.class_results r2, unnest(r2.missed) as pos where r2.task_id = t.id and r2.student_id = s.id), '[]'::jsonb),
        'comment', (select f.comment from public.class_feedback f where f.task_id = t.id and f.student_id = s.id)) order by t.created_at desc)
      from public.class_tasks t where t.class_id = c.id and (t.grp is null or t.grp = s.grp)), '[]'::jsonb));
end $$;

create or replace function public.class_dashboard(p_class uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare c public.classes;
begin
  select * into c from public.classes where id = p_class and owner = auth.uid() and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'name', c.name, 'code', c.code, 'announcement', c.announcement, 'locked', c.locked,
    'students', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'nick', s.nick, 'joined', s.joined_at, 'group', s.grp) order by lower(s.nick)) from public.class_students s where s.class_id = p_class), '[]'::jsonb),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'cards', jsonb_array_length(t.cards), 'due', t.due, 'group', t.grp, 'mode', t.mode,
        'hard', coalesce((select jsonb_agg(jsonb_build_object('front', t.cards -> (h.pos) ->> 'front', 'back', t.cards -> (h.pos) ->> 'back', 'missed', h.n) order by h.n desc, h.pos)
            from (select pos, count(*)::int as n from public.class_results r2, unnest(r2.missed) as pos where r2.task_id = t.id group by pos order by count(*) desc, pos limit 5) h), '[]'::jsonb)) order by t.created_at) from public.class_tasks t where t.class_id = p_class), '[]'::jsonb),
    'results', coalesce((select jsonb_agg(jsonb_build_object('task', r.task_id, 'student', r.student_id, 'score', r.score, 'total', r.total, 'at', r.done_at)) from public.class_results r join public.class_tasks t on t.id = r.task_id where t.class_id = p_class), '[]'::jsonb));
end $$;

create or replace function public.class_mine(p_token text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.class_students; c public.classes;
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into c from public.classes where id = s.class_id and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true, 'nick', s.nick, 'class', c.name, 'announcement', c.announcement,
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'mode', t.mode, 'cards', t.cards, 'due', t.due,
        'comment', (select f.comment from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'result', (select jsonb_build_object('score', r.score, 'total', r.total) from public.class_results r where r.task_id = t.id and r.student_id = s.id)) order by t.created_at desc)
      from public.class_tasks t where t.class_id = c.id and (t.grp is null or t.grp = s.grp)), '[]'::jsonb));
end $$;

-- a quiz-style task may be marked out of fewer questions than it has cards (cards that can't make a question are left out)
create or replace function public.class_submit_v2(p_token text, p_task uuid, p_score integer, p_total integer, p_missed integer[]) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare s public.class_students; n int; md text; m integer[];
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select jsonb_array_length(cards), mode into n, md from public.class_tasks where id = p_task and class_id = s.class_id and (grp is null or grp = s.grp);
  if n is null then return jsonb_build_object('ok', false, 'reason', 'task'); end if;
  if p_score is null or p_total is null or p_score < 0 or p_score > p_total or p_total < 1
     or (md = 'cards' and p_total <> n) or (md = 'quiz' and p_total > least(n, 50)) then return jsonb_build_object('ok', false, 'reason', 'score'); end if;
  select coalesce(array_agg(distinct x order by x), '{}') into m from unnest(coalesce(p_missed, '{}')) as x where x >= 0 and x < n;
  if cardinality(m) > p_total - p_score then m := m[1:(p_total - p_score)]; end if;
  insert into public.class_results (task_id, student_id, score, total, missed) values (p_task, s.id, p_score, p_total, m)
  on conflict (task_id, student_id) do update set
    missed = case when excluded.score::numeric / excluded.total >= public.class_results.score::numeric / public.class_results.total then excluded.missed else public.class_results.missed end,
    score = case when excluded.score::numeric / excluded.total >= public.class_results.score::numeric / public.class_results.total then excluded.score else public.class_results.score end,
    total = case when excluded.score::numeric / excluded.total >= public.class_results.score::numeric / public.class_results.total then excluded.total else public.class_results.total end,
    done_at = now();
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.class_set_group(uuid, text) from public, anon;
revoke all on function public.class_task_options(uuid, text, text) from public, anon;
revoke all on function public.class_feedback_set(uuid, uuid, text) from public, anon;
revoke all on function public.class_student_report(uuid) from public, anon;
grant execute on function public.class_set_group(uuid, text) to authenticated;
grant execute on function public.class_task_options(uuid, text, text) to authenticated;
grant execute on function public.class_feedback_set(uuid, uuid, text) to authenticated;
grant execute on function public.class_student_report(uuid) to authenticated;
