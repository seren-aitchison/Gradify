-- Classes: practice-exam tasks, excused work, tags (topic / exam-board spec point) on tasks, and attempt history so a teacher sees
-- a student's trend and time spent. Run after 20261231190000_class_targets_links.sql.
--  * an exam task holds multiple-choice questions (made with the AI exam tool, or by hand); students are marked out of the marks
--  * "excused": a task a student doesn't have to do; it isn't overdue and isn't counted against them
--  * tags: up to five short labels on a task, e.g. "AQA 4.1.1", "Cells"; the dashboard averages scores by tag
--  * every submission is kept as an attempt (score, out of, seconds taken) so the student page can show a trend

alter table public.class_tasks add column if not exists exam jsonb;
alter table public.class_tasks add column if not exists tags text[] not null default '{}';
alter table public.class_tasks drop constraint if exists class_tasks_tags_check;
alter table public.class_tasks add constraint class_tasks_tags_check check (cardinality(tags) <= 5 and char_length(array_to_string(tags, ',')) <= 150);

alter table public.class_tasks drop constraint if exists class_tasks_mode_check;
alter table public.class_tasks add constraint class_tasks_mode_check check (mode in ('cards', 'quiz', 'link', 'exam'));
alter table public.class_tasks drop constraint if exists class_tasks_cards_check;
alter table public.class_tasks add constraint class_tasks_cards_check check (jsonb_typeof(cards) = 'array' and pg_column_size(cards) <= 40000 and (exam is null or pg_column_size(exam) <= 60000)
  and ((mode = 'link' and jsonb_array_length(cards) = 0 and url is not null)
    or (mode = 'exam' and jsonb_array_length(cards) = 0 and exam is not null and jsonb_array_length(exam -> 'questions') between 1 and 40)
    or (mode in ('cards', 'quiz') and jsonb_array_length(cards) between 3 and 60)));

create table if not exists public.class_attempts (
  id bigint generated always as identity primary key,
  task_id uuid not null references public.class_tasks (id) on delete cascade,
  student_id uuid not null references public.class_students (id) on delete cascade,
  score integer not null check (score >= 0),
  total integer not null check (total >= 1),
  seconds integer check (seconds is null or seconds between 0 and 86400),
  at timestamptz not null default now(),
  check (score <= total)
);
create index if not exists class_attempts_by_student on public.class_attempts (student_id, task_id, at);
alter table public.class_attempts enable row level security;
revoke all on table public.class_attempts from anon, authenticated;

create table if not exists public.class_excused (
  task_id uuid not null references public.class_tasks (id) on delete cascade,
  student_id uuid not null references public.class_students (id) on delete cascade,
  primary key (task_id, student_id)
);
alter table public.class_excused enable row level security;
revoke all on table public.class_excused from anon, authenticated;

-- a practice exam: only well-formed multiple-choice questions are kept
create or replace function public.class_assign_exam(p_class uuid, p_title text, p_exam jsonb, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare ti text := left(trim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80); qs jsonb; tid uuid; tm int;
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if ti = '' then return jsonb_build_object('ok', false, 'reason', 'title'); end if;
  if jsonb_typeof(p_exam -> 'questions') is distinct from 'array' then return jsonb_build_object('ok', false, 'reason', 'exam'); end if;
  select coalesce(jsonb_agg(jsonb_build_object('question', left(trim(q ->> 'question'), 600), 'options', q -> 'options', 'answer', left(trim(q ->> 'answer'), 300),
      'marks', greatest(1, least(5, coalesce((q ->> 'marks')::int, 1))), 'explanation', left(coalesce(q ->> 'explanation', ''), 600))), '[]'::jsonb) into qs
    from jsonb_array_elements(p_exam -> 'questions') q
    where jsonb_typeof(q) = 'object' and coalesce(trim(q ->> 'question'), '') <> '' and jsonb_typeof(q -> 'options') = 'array' and jsonb_array_length(q -> 'options') between 2 and 6
      and not exists (select 1 from jsonb_array_elements(q -> 'options') o where jsonb_typeof(o) <> 'string' or char_length(o #>> '{}') > 300)
      and (q -> 'options') @> to_jsonb(coalesce(q ->> 'answer', '')) and coalesce(q ->> 'marks', '1') ~ '^[0-9]+$';
  if jsonb_array_length(qs) < 1 then return jsonb_build_object('ok', false, 'reason', 'no questions'); end if;
  if jsonb_array_length(qs) > 40 then qs := (select jsonb_agg(v) from (select v from jsonb_array_elements(qs) with ordinality e(v, n) where n <= 40 order by n) z); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  select sum((v ->> 'marks')::int) into tm from jsonb_array_elements(qs) v;
  insert into public.class_tasks (class_id, title, cards, due, mode, exam) values (p_class, ti, '[]'::jsonb, p_due, 'exam', jsonb_build_object('title', ti, 'questions', qs, 'totalMarks', tm)) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

create or replace function public.class_task_tags(p_task uuid, p_tags text[]) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t text[];
begin
  select coalesce(array_agg(x order by n), '{}') into t from (select left(trim(regexp_replace(v, '[<>,]', '', 'g')), 30) as x, min(n) as n from unnest(coalesce(p_tags, '{}')) with ordinality as e(v, n) group by 1) z where x <> '' and n <= 12;
  t := t[1:5];
  update public.class_tasks k set tags = coalesce(t, '{}') where k.id = p_task and exists (select 1 from public.classes c where c.id = k.class_id and c.owner = auth.uid() and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'tags', to_jsonb(coalesce(t, '{}')));
end $$;

create or replace function public.class_excuse(p_task uuid, p_student uuid, p_on boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not exists (select 1 from public.class_tasks t join public.class_students s on s.class_id = t.class_id join public.classes c on c.id = t.class_id
      where t.id = p_task and s.id = p_student and c.owner = auth.uid() and c.archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if coalesce(p_on, false) then insert into public.class_excused (task_id, student_id) values (p_task, p_student) on conflict do nothing;
  else delete from public.class_excused where task_id = p_task and student_id = p_student; end if;
  return jsonb_build_object('ok', true);
end $$;

-- one submission: kept as an attempt; the best result stays on the task. Quiz/cards/link/exam rules as before; an exam is out of its marks.
create or replace function public.class_submit_v3(p_token text, p_task uuid, p_score integer, p_total integer, p_missed integer[], p_seconds integer) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare s public.class_students; t public.class_tasks; n int; m integer[]; sec int := case when p_seconds between 0 and 86400 then p_seconds else null end;
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into t from public.class_tasks where id = p_task and class_id = s.class_id;
  if not found or not public.class_sees(t, s) then return jsonb_build_object('ok', false, 'reason', 'task'); end if;
  n := case when t.mode = 'exam' then jsonb_array_length(t.exam -> 'questions') else jsonb_array_length(t.cards) end;
  if p_score is null or p_total is null or p_score < 0 or p_score > p_total or p_total < 1
     or (t.mode = 'cards' and p_total <> n) or (t.mode = 'quiz' and p_total > least(n, 50)) or (t.mode = 'link' and (p_total <> 1 or p_score <> 1))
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
        'result', (select jsonb_build_object('score', r.score, 'total', r.total) from public.class_results r where r.task_id = t.id and r.student_id = s.id)) order by t.created_at desc)
      from public.class_tasks t where t.class_id = c.id and public.class_sees(t, s)), '[]'::jsonb));
end $$;

create or replace function public.class_student_report(p_student uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.class_students; c public.classes;
begin
  select * into s from public.class_students where id = p_student;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  select * into c from public.classes where id = s.class_id and owner = auth.uid() and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'nick', s.nick, 'group', s.grp, 'joined', s.joined_at, 'class', c.name,
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'mode', t.mode, 'url', t.url, 'tags', to_jsonb(t.tags), 'cards', jsonb_array_length(t.cards), 'only', t.only_student is not null,
        'excused', exists (select 1 from public.class_excused x where x.task_id = t.id and x.student_id = s.id),
        'due', coalesce((select e.due from public.class_extensions e where e.task_id = t.id and e.student_id = s.id), t.due), 'extended', exists (select 1 from public.class_extensions e where e.task_id = t.id and e.student_id = s.id),
        'result', (select jsonb_build_object('score', r.score, 'total', r.total, 'at', r.done_at) from public.class_results r where r.task_id = t.id and r.student_id = s.id),
        'attempts', coalesce((select jsonb_agg(jsonb_build_object('score', a.score, 'total', a.total, 'seconds', a.seconds, 'at', a.at) order by a.at) from public.class_attempts a where a.task_id = t.id and a.student_id = s.id), '[]'::jsonb),
        'missed', coalesce((select jsonb_agg(jsonb_build_object('front', coalesce(t.cards -> pos ->> 'front', t.exam -> 'questions' -> pos ->> 'question'), 'back', coalesce(t.cards -> pos ->> 'back', t.exam -> 'questions' -> pos ->> 'answer')) order by pos) from public.class_results r2, unnest(r2.missed) as pos where r2.task_id = t.id and r2.student_id = s.id), '[]'::jsonb),
        'comment', (select nullif(f.comment, '') from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'mark', (select f.mark from public.class_feedback f where f.task_id = t.id and f.student_id = s.id)) order by t.created_at desc)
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
        'due', t.due, 'group', t.grp, 'mode', t.mode, 'url', t.url, 'only', t.only_student, 'tags', to_jsonb(t.tags),
        'hard', coalesce((select jsonb_agg(jsonb_build_object('front', coalesce(t.cards -> (h.pos) ->> 'front', t.exam -> 'questions' -> (h.pos) ->> 'question'), 'back', coalesce(t.cards -> (h.pos) ->> 'back', t.exam -> 'questions' -> (h.pos) ->> 'answer'), 'missed', h.n) order by h.n desc, h.pos)
            from (select pos, count(*)::int as n from public.class_results r2, unnest(r2.missed) as pos where r2.task_id = t.id group by pos order by count(*) desc, pos limit 5) h), '[]'::jsonb)) order by t.created_at) from public.class_tasks t where t.class_id = p_class), '[]'::jsonb),
    'extensions', coalesce((select jsonb_agg(jsonb_build_object('task', e.task_id, 'student', e.student_id, 'due', e.due)) from public.class_extensions e join public.class_tasks t on t.id = e.task_id where t.class_id = p_class), '[]'::jsonb),
    'excused', coalesce((select jsonb_agg(jsonb_build_object('task', x.task_id, 'student', x.student_id)) from public.class_excused x join public.class_tasks t on t.id = x.task_id where t.class_id = p_class), '[]'::jsonb),
    'results', coalesce((select jsonb_agg(jsonb_build_object('task', r.task_id, 'student', r.student_id, 'score', r.score, 'total', r.total, 'at', r.done_at)) from public.class_results r join public.class_tasks t on t.id = r.task_id where t.class_id = p_class), '[]'::jsonb));
end $$;

revoke all on function public.class_assign_exam(uuid, text, jsonb, date) from public, anon;
revoke all on function public.class_task_tags(uuid, text[]) from public, anon;
revoke all on function public.class_excuse(uuid, uuid, boolean) from public, anon;
revoke all on function public.class_submit_v3(text, uuid, integer, integer, integer[], integer) from public;
grant execute on function public.class_assign_exam(uuid, text, jsonb, date) to authenticated;
grant execute on function public.class_task_tags(uuid, text[]) to authenticated;
grant execute on function public.class_excuse(uuid, uuid, boolean) to authenticated;
grant execute on function public.class_submit_v3(text, uuid, integer, integer, integer[], integer) to anon;
grant execute on function public.class_submit_v3(text, uuid, integer, integer, integer[], integer) to authenticated;
