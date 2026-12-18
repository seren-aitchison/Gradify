-- The same "needs you" counts as class_reminders, for one named teacher, for the push sender (an Edge Function that
-- runs as the service role on a schedule). Only the service role may call it: it takes any user id.
create or replace function public.class_digest_for(p_user uuid) returns jsonb language sql stable security definer set search_path = public as $$
  with mine as (
    select c.id from public.classes c where c.archived_at is null and (c.owner = p_user or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = p_user and a.role = 'co-teacher'))
  )
  select jsonb_build_object(
    'marking', (select count(*) from mine m join public.class_tasks t on t.class_id = m.id join public.class_answers a on a.task_id = t.id where a.mark is null),
    'questions', (select count(*) from mine m join public.class_tasks t on t.class_id = m.id join public.class_questions q on q.task_id = t.id where q.reply is null),
    'due', (select count(*) from mine m join public.class_tasks t on t.class_id = m.id
      where t.due between current_date and current_date + 2 and t.mode <> 'link'
        and (select count(*) from public.class_students s where s.class_id = m.id) > 0
        and (select count(*) from public.class_results r where r.task_id = t.id) * 2 < (select count(*) from public.class_students s where s.class_id = m.id)))
$$;
revoke all on function public.class_digest_for(uuid) from public, anon, authenticated;
grant execute on function public.class_digest_for(uuid) to service_role;
