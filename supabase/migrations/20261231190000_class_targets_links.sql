-- Classes: set a task for one student, extensions, a mark with a comment, and link tasks (a lesson, a past paper, a video,
-- anything on the web: the student opens it and ticks it off).
-- Run after 20261231180000_class_groups_feedback.sql.

alter table public.class_tasks add column if not exists only_student uuid references public.class_students (id) on delete cascade;
alter table public.class_tasks add column if not exists url text check (url is null or (char_length(url) <= 300 and url ~ '^https://[^[:space:]<>"]+$'));
alter table public.class_feedback add column if not exists mark text check (mark is null or char_length(mark) between 1 and 12);

alter table public.class_tasks drop constraint if exists class_tasks_cards_check;
alter table public.class_tasks drop constraint if exists class_tasks_mode_check;
alter table public.class_feedback drop constraint if exists class_feedback_comment_check;
alter table public.class_tasks add constraint class_tasks_mode_check check (mode in ('cards', 'quiz', 'link'));
alter table public.class_tasks add constraint class_tasks_cards_check check (jsonb_typeof(cards) = 'array' and pg_column_size(cards) <= 40000
  and ((mode = 'link' and jsonb_array_length(cards) = 0 and url is not null) or (mode <> 'link' and jsonb_array_length(cards) between 3 and 60)));
alter table public.class_feedback add constraint class_feedback_comment_check check (char_length(comment) <= 500);

create table if not exists public.class_extensions (
  task_id uuid not null references public.class_tasks (id) on delete cascade,
  student_id uuid not null references public.class_students (id) on delete cascade,
  due date not null,
  primary key (task_id, student_id)
);
alter table public.class_extensions enable row level security;
revoke all on table public.class_extensions from anon, authenticated;

-- does this student get this task? (everyone, their group, or only them)
create or replace function public.class_sees(t public.class_tasks, s public.class_students) returns boolean language sql stable as $$
  select coalesce(t.class_id = s.class_id and case when t.only_student is not null then t.only_student = s.id else (t.grp is null or t.grp = s.grp) end, false)
$$;

create or replace function public.class_assign_link(p_class uuid, p_title text, p_url text, p_due date, p_note text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare ti text := left(trim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80); u text := left(trim(coalesce(p_url, '')), 300); tid uuid;
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if ti = '' then return jsonb_build_object('ok', false, 'reason', 'title'); end if;
  if u !~ '^https://[^[:space:]<>"]+$' then return jsonb_build_object('ok', false, 'reason', 'url'); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_tasks (class_id, title, cards, due, mode, url, note) values (p_class, ti, '[]'::jsonb, p_due, 'link', u, nullif(left(trim(regexp_replace(coalesce(p_note, ''), '[<>]', '', 'g')), 500), '')) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

create or replace function public.class_task_options(p_task uuid, p_group text, p_mode text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare g text := nullif(left(trim(regexp_replace(coalesce(p_group, ''), '[<>]', '', 'g')), 20), '');
begin
  if p_mode not in ('cards', 'quiz') then return jsonb_build_object('ok', false, 'reason', 'mode'); end if;
  update public.class_tasks t set grp = g, mode = p_mode, only_student = null where t.id = p_task and t.mode <> 'link' and exists (select 1 from public.classes c where c.id = t.class_id and c.owner = auth.uid() and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

-- set a task for one student only (null: back to everyone)
create or replace function public.class_task_only(p_task uuid, p_student uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  update public.class_tasks t set only_student = p_student, grp = case when p_student is null then t.grp else null end
    where t.id = p_task and exists (select 1 from public.classes c where c.id = t.class_id and c.owner = auth.uid() and c.archived_at is null)
      and (p_student is null or exists (select 1 from public.class_students s where s.id = p_student and s.class_id = t.class_id));
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

-- give one student more time on a task (null date: back to the task's date)
create or replace function public.class_extend(p_task uuid, p_student uuid, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not exists (select 1 from public.class_tasks t join public.class_students s on s.class_id = t.class_id join public.classes c on c.id = t.class_id
      where t.id = p_task and s.id = p_student and c.owner = auth.uid() and c.archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if p_due is null then delete from public.class_extensions where task_id = p_task and student_id = p_student;
  else insert into public.class_extensions (task_id, student_id, due) values (p_task, p_student, p_due) on conflict (task_id, student_id) do update set due = excluded.due; end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_feedback_v2(p_task uuid, p_student uuid, p_comment text, p_mark text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare cm text := left(trim(regexp_replace(coalesce(p_comment, ''), '[<>]', '', 'g')), 500); mk text := nullif(left(trim(regexp_replace(coalesce(p_mark, ''), '[<>]', '', 'g')), 12), '');
begin
  if not exists (select 1 from public.class_tasks t join public.class_students s on s.class_id = t.class_id join public.classes c on c.id = t.class_id
      where t.id = p_task and s.id = p_student and c.owner = auth.uid() and c.archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if cm = '' and mk is null then delete from public.class_feedback where task_id = p_task and student_id = p_student;
  else insert into public.class_feedback (task_id, student_id, comment, mark) values (p_task, p_student, cm, mk) on conflict (task_id, student_id) do update set comment = excluded.comment, mark = excluded.mark, updated_at = now(); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_student_report(p_student uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.class_students; c public.classes;
begin
  select * into s from public.class_students where id = p_student;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  select * into c from public.classes where id = s.class_id and owner = auth.uid() and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'nick', s.nick, 'group', s.grp, 'joined', s.joined_at, 'class', c.name,
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'mode', t.mode, 'url', t.url, 'cards', jsonb_array_length(t.cards), 'only', t.only_student is not null,
        'due', coalesce((select e.due from public.class_extensions e where e.task_id = t.id and e.student_id = s.id), t.due), 'extended', exists (select 1 from public.class_extensions e where e.task_id = t.id and e.student_id = s.id),
        'result', (select jsonb_build_object('score', r.score, 'total', r.total, 'at', r.done_at) from public.class_results r where r.task_id = t.id and r.student_id = s.id),
        'missed', coalesce((select jsonb_agg(jsonb_build_object('front', t.cards -> pos ->> 'front', 'back', t.cards -> pos ->> 'back') order by pos) from public.class_results r2, unnest(r2.missed) as pos where r2.task_id = t.id and r2.student_id = s.id), '[]'::jsonb),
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
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'cards', jsonb_array_length(t.cards), 'due', t.due, 'group', t.grp, 'mode', t.mode, 'url', t.url, 'only', t.only_student,
        'hard', coalesce((select jsonb_agg(jsonb_build_object('front', t.cards -> (h.pos) ->> 'front', 'back', t.cards -> (h.pos) ->> 'back', 'missed', h.n) order by h.n desc, h.pos)
            from (select pos, count(*)::int as n from public.class_results r2, unnest(r2.missed) as pos where r2.task_id = t.id group by pos order by count(*) desc, pos limit 5) h), '[]'::jsonb)) order by t.created_at) from public.class_tasks t where t.class_id = p_class), '[]'::jsonb),
    'extensions', coalesce((select jsonb_agg(jsonb_build_object('task', e.task_id, 'student', e.student_id, 'due', e.due)) from public.class_extensions e join public.class_tasks t on t.id = e.task_id where t.class_id = p_class), '[]'::jsonb),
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
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'mode', t.mode, 'url', t.url, 'cards', t.cards,
        'due', coalesce((select e.due from public.class_extensions e where e.task_id = t.id and e.student_id = s.id), t.due),
        'comment', (select nullif(f.comment, '') from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'mark', (select f.mark from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'result', (select jsonb_build_object('score', r.score, 'total', r.total) from public.class_results r where r.task_id = t.id and r.student_id = s.id)) order by t.created_at desc)
      from public.class_tasks t where t.class_id = c.id and public.class_sees(t, s)), '[]'::jsonb));
end $$;

create or replace function public.class_submit_v2(p_token text, p_task uuid, p_score integer, p_total integer, p_missed integer[]) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare s public.class_students; t public.class_tasks; n int; m integer[];
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into t from public.class_tasks where id = p_task and class_id = s.class_id;
  if not found or not public.class_sees(t, s) then return jsonb_build_object('ok', false, 'reason', 'task'); end if;
  n := jsonb_array_length(t.cards);
  if p_score is null or p_total is null or p_score < 0 or p_score > p_total or p_total < 1
     or (t.mode = 'cards' and p_total <> n) or (t.mode = 'quiz' and p_total > least(n, 50)) or (t.mode = 'link' and (p_total <> 1 or p_score <> 1)) then return jsonb_build_object('ok', false, 'reason', 'score'); end if;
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

revoke all on function public.class_sees(public.class_tasks, public.class_students) from public, anon, authenticated;
revoke all on function public.class_assign_link(uuid, text, text, date, text) from public, anon;
revoke all on function public.class_task_only(uuid, uuid) from public, anon;
revoke all on function public.class_extend(uuid, uuid, date) from public, anon;
revoke all on function public.class_feedback_v2(uuid, uuid, text, text) from public, anon;
grant execute on function public.class_assign_link(uuid, text, text, date, text) to authenticated;
grant execute on function public.class_task_only(uuid, uuid) to authenticated;
grant execute on function public.class_extend(uuid, uuid, date) to authenticated;
grant execute on function public.class_feedback_v2(uuid, uuid, text, text) to authenticated;
