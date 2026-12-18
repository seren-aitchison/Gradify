-- School-wide analytics: classes get a subject, year group and department; admins see them grouped, with a weekly
-- trend and an intervention list. Admins see counts only unless the class's teacher chooses to share nicknames.
alter table public.classes add column if not exists subject text;
alter table public.classes add column if not exists year text;
alter table public.classes add column if not exists dept text;
alter table public.classes add column if not exists school_names boolean not null default false;
alter table public.classes add constraint classes_meta_ck check ((subject is null or char_length(subject) <= 40) and (year is null or char_length(year) <= 20) and (dept is null or char_length(dept) <= 40));

create or replace function public.class_set_meta(p_class uuid, p_subject text, p_year text, p_dept text, p_names boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.class_set_ok(p_class) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  update public.classes set subject = public.lib_clean(p_subject, 40), year = public.lib_clean(p_year, 20), dept = public.lib_clean(p_dept, 40), school_names = coalesce(p_names, false) where id = p_class and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

-- One row per student in the school's linked classes, with what the analytics need. Internal.
create or replace function public.school_student_stats(p_school uuid) returns table (class_id uuid, nick text, sc bigint, tot bigint, n bigint, last_at timestamptz, tasks bigint) language sql stable security definer set search_path = public as $$
  select c.id, s.nick, coalesce(sum(r.score), 0)::bigint, coalesce(sum(r.total), 0)::bigint, count(r.task_id), max(r.done_at), (select count(*) from public.class_tasks x where x.class_id = c.id)
  from public.classes c join public.class_students s on s.class_id = c.id
  left join public.class_tasks t on t.class_id = c.id left join public.class_results r on r.task_id = t.id and r.student_id = s.id
  where c.school_id = p_school and c.archived_at is null
  group by c.id, s.id, s.nick
$$;
revoke all on function public.school_student_stats(uuid) from public, anon, authenticated;

create or replace function public.school_analytics(p_school uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare res jsonb;
begin
  if public.school_role(p_school) is distinct from 'admin' then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  with st as (
    select x.*, c.name as cname, c.subject, c.year, c.dept, c.school_names,
      (x.n >= 2 and 100.0 * x.sc / nullif(x.tot, 0) < 50) as low, (x.tasks >= 2 and (x.last_at is null or x.last_at < now() - interval '14 days')) as idle
    from public.school_student_stats(p_school) x join public.classes c on c.id = x.class_id
  ), grp as (
    select d.dim, coalesce(d.key, 'Not set') as key, count(distinct st.class_id) as classes, count(*) as students, round(100.0 * sum(st.sc) / nullif(sum(st.tot), 0)) as avg,
      round(100.0 * count(*) filter (where st.last_at > now() - interval '14 days') / nullif(count(*), 0)) as active, count(*) filter (where st.low or st.idle) as flagged
    from st cross join lateral (values ('subject', st.subject), ('year', st.year), ('dept', st.dept)) d(dim, key) group by d.dim, coalesce(d.key, 'Not set')
  ), cls as (
    select st.class_id, st.cname, st.subject, st.year, st.dept, st.school_names, count(*) as students, round(100.0 * sum(st.sc) / nullif(sum(st.tot), 0)) as avg,
      count(*) filter (where st.low) as low, count(*) filter (where st.idle) as idle from st group by st.class_id, st.cname, st.subject, st.year, st.dept, st.school_names
  ), wk as (
    select date_trunc('week', r.done_at)::date as week, round(100.0 * sum(r.score) / nullif(sum(r.total), 0)) as avg, count(*) as done
    from public.class_results r join public.class_tasks t on t.id = r.task_id join public.classes c on c.id = t.class_id
    where c.school_id = p_school and c.archived_at is null and r.done_at > now() - interval '8 weeks' group by 1
  )
  select jsonb_build_object('ok', true,
    'groups', (select coalesce(jsonb_object_agg(dim, rows), '{}'::jsonb) from (select dim, jsonb_agg(jsonb_build_object('key', key, 'classes', classes, 'students', students, 'avg', avg, 'active', active, 'flagged', flagged) order by key) as rows from grp group by dim) g),
    'classes', (select coalesce(jsonb_agg(jsonb_build_object('id', class_id, 'name', cname, 'subject', subject, 'year', year, 'dept', dept, 'students', students, 'avg', avg, 'low', low, 'idle', idle, 'names', school_names) order by cname), '[]'::jsonb) from cls),
    'attention', (select coalesce(jsonb_agg(jsonb_build_object('class', cname, 'nick', nick, 'reason', case when low and idle then 'low scores and no recent work' when low then 'low scores' else 'no recent work' end, 'avg', round(100.0 * sc / nullif(tot, 0))) order by cname, nick), '[]'::jsonb) from st where school_names and (low or idle)),
    'trend', (select coalesce(jsonb_agg(jsonb_build_object('week', week, 'avg', avg, 'done', done) order by week), '[]'::jsonb) from wk)) into res;
  return res;
end $$;

-- A teacher's own cross-class intervention list (their classes in the school, with nicknames).
create or replace function public.school_my_attention(p_school uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if public.school_role(p_school) is null then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'items', coalesce((select jsonb_agg(jsonb_build_object('class', c.name, 'classId', c.id, 'nick', x.nick, 'avg', round(100.0 * x.sc / nullif(x.tot, 0)),
      'reason', case when x.n >= 2 and 100.0 * x.sc / nullif(x.tot, 0) < 50 and (x.tasks >= 2 and (x.last_at is null or x.last_at < now() - interval '14 days')) then 'low scores and no recent work' when x.n >= 2 and 100.0 * x.sc / nullif(x.tot, 0) < 50 then 'low scores' else 'no recent work' end) order by c.name, x.nick)
    from public.school_student_stats(p_school) x join public.classes c on c.id = x.class_id
    where public.class_set_ok(c.id) and ((x.n >= 2 and 100.0 * x.sc / nullif(x.tot, 0) < 50) or (x.tasks >= 2 and (x.last_at is null or x.last_at < now() - interval '14 days')))), '[]'::jsonb));
end $$;

revoke all on function public.class_set_meta(uuid, text, text, text, boolean) from public, anon;
revoke all on function public.school_analytics(uuid) from public, anon;
revoke all on function public.school_my_attention(uuid) from public, anon;
grant execute on function public.class_set_meta(uuid, text, text, text, boolean) to authenticated;
grant execute on function public.school_analytics(uuid) to authenticated;
grant execute on function public.school_my_attention(uuid) to authenticated;
