-- What needs a teacher's attention across all their classes: written answers waiting for marks, student questions
-- waiting for a reply, and tasks due in the next two days that under half the class has done. Read on request (when
-- the teacher opens Classes); nothing is sent from here.
create or replace function public.class_reminders() returns jsonb language sql stable security definer set search_path = public as $$
  with mine as (select c.id, c.name from public.classes c where c.archived_at is null and public.class_set_ok(c.id)),
  marking as (
    select m.id as cid, m.name, t.id as tid, t.title, count(*)::int as n from mine m join public.class_tasks t on t.class_id = m.id join public.class_answers a on a.task_id = t.id where a.mark is null group by m.id, m.name, t.id, t.title
  ), asks as (
    select m.id as cid, m.name, count(*)::int as n from mine m join public.class_tasks t on t.class_id = m.id join public.class_questions q on q.task_id = t.id where q.reply is null group by m.id, m.name
  ), due as (
    select m.id as cid, m.name, t.id as tid, t.title, t.due, (select count(*) from public.class_students s where s.class_id = m.id)::int as total,
      (select count(*) from public.class_results r where r.task_id = t.id)::int as done
    from mine m join public.class_tasks t on t.class_id = m.id where t.due between current_date and current_date + 2 and t.mode <> 'link'
  )
  select coalesce(jsonb_agg(x.j order by x.o, x.sort), '[]'::jsonb) from (
    select 1 as o, name as sort, jsonb_build_object('kind', 'marking', 'classId', cid, 'class', name, 'task', title, 'taskId', tid, 'count', n) as j from marking
    union all select 2, name, jsonb_build_object('kind', 'questions', 'classId', cid, 'class', name, 'count', n) from asks
    union all select 3, name || title, jsonb_build_object('kind', 'due', 'classId', cid, 'class', name, 'task', title, 'taskId', tid, 'due', due, 'done', done, 'of', total) from due where total > 0 and done * 2 < total
  ) x
$$;
revoke all on function public.class_reminders() from public, anon;
grant execute on function public.class_reminders() to authenticated;
