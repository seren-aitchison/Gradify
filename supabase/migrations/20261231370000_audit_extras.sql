-- Audit extras: staff login activity, a retention period (school admins choose it; 365 days otherwise), search by
-- text, date and person, CSV-ready export, and a school-level change log for admins that leaves out student names.
alter table public.schools add column if not exists audit_days int not null default 365;
alter table public.schools add constraint schools_audit_days_ck check (audit_days between 30 and 1095);

create table if not exists public.staff_activity (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  at timestamptz not null default now(),
  device text check (device is null or char_length(device) <= 60)
);
create index if not exists staff_activity_user_idx on public.staff_activity (user_id, at desc);
alter table public.staff_activity enable row level security;
revoke all on table public.staff_activity from anon;
revoke all on table public.staff_activity from authenticated;

-- Called when a teacher opens Classes: one entry per half hour at most. No IP addresses are kept.
create or replace function public.staff_login_record(p_device text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  delete from public.staff_activity where user_id = auth.uid() and at < now() - interval '180 days';
  if exists (select 1 from public.staff_activity where user_id = auth.uid() and at > now() - interval '30 minutes') then return jsonb_build_object('ok', true, 'logged', false); end if;
  insert into public.staff_activity (user_id, device) values (auth.uid(), public.lib_clean(p_device, 60));
  return jsonb_build_object('ok', true, 'logged', true);
end $$;

create or replace function public.my_login_activity() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('at', x.at, 'device', x.device) order by x.at desc), '[]'::jsonb) from (select at, device from public.staff_activity where user_id = auth.uid() order by at desc limit 30) x
$$;

create or replace function public.school_login_activity(p_school uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if public.school_role(p_school) is distinct from 'admin' then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'items', coalesce((select jsonb_agg(jsonb_build_object('who', regexp_replace(coalesce(u.email, 'a colleague'), '^(.).*(@.*)$', '\1***\2'), 'role', m.role,
      'last', (select max(a.at) from public.staff_activity a where a.user_id = m.user_id), 'device', (select a.device from public.staff_activity a where a.user_id = m.user_id order by a.at desc limit 1),
      'days', (select count(distinct a.at::date) from public.staff_activity a where a.user_id = m.user_id and a.at > now() - interval '30 days')) order by m.joined_at)
    from public.school_members m join auth.users u on u.id = m.user_id where m.school_id = p_school), '[]'::jsonb));
end $$;

create or replace function public.school_set_retention(p_school uuid, p_days int) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if public.school_role(p_school) is distinct from 'admin' then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if p_days not between 30 and 1095 then return jsonb_build_object('ok', false, 'reason', 'range'); end if;
  update public.schools set audit_days = p_days where id = p_school;
  delete from public.class_audit a using public.classes c where a.class_id = c.id and c.school_id = p_school and a.at < now() - make_interval(days => p_days);
  return jsonb_build_object('ok', true);
end $$;

-- Old entries go when the log is next read, so no scheduled job is needed. Internal.
create or replace function public.class_audit_purge(p_class uuid) returns void language sql volatile security definer set search_path = public as $$
  delete from public.class_audit a using public.classes c left join public.schools s on s.id = c.school_id
  where a.class_id = p_class and c.id = a.class_id and a.at < now() - make_interval(days => coalesce(s.audit_days, 365))
$$;
revoke all on function public.class_audit_purge(uuid) from public, anon, authenticated;

create or replace function public.class_audit_search(p_class uuid, p_q text, p_from date, p_to date, p_who text, p_offset int, p_limit int) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare lim int := least(greatest(coalesce(p_limit, 50), 1), 2000); res jsonb; total int; qq text := replace(replace(left(coalesce(p_q, ''), 60), '%', ''), '_', '');
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid()) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  perform public.class_audit_purge(p_class);
  return (with hits as (
      select a.what, a.at, case when a.actor is null then 'a student' when a.actor = c.owner then 'you' when asst.role = 'co-teacher' then 'a co-teacher' when asst.role is not null then 'an assistant' else 'a former colleague' end as by
      from public.class_audit a join public.classes c on c.id = a.class_id left join public.class_assistants asst on asst.class_id = a.class_id and asst.user_id = a.actor
      where a.class_id = p_class and (qq = '' or a.what ilike '%' || qq || '%') and (p_from is null or a.at >= p_from) and (p_to is null or a.at < p_to + 1)
    ), f as (select * from hits where coalesce(p_who, '') = '' or (p_who = 'me' and by = 'you') or (p_who = 'staff' and by in ('a co-teacher', 'an assistant', 'a former colleague')) or (p_who = 'student' and by = 'a student'))
    select jsonb_build_object('ok', true, 'total', (select count(*) from f), 'items', coalesce((select jsonb_agg(jsonb_build_object('what', x.what, 'at', x.at, 'by', x.by) order by x.at desc) from (select * from f order by at desc offset greatest(coalesce(p_offset, 0), 0) limit lim) x), '[]'::jsonb)));
end $$;

-- Changes across the school's classes for admins. Entries that mention a student are left out.
create or replace function public.school_audit(p_school uuid, p_q text, p_from date, p_to date, p_offset int) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare qq text := replace(replace(left(coalesce(p_q, ''), 60), '%', ''), '_', '');
begin
  if public.school_role(p_school) is distinct from 'admin' then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  delete from public.class_audit a using public.classes c, public.schools s where a.class_id = c.id and c.school_id = p_school and s.id = p_school and a.at < now() - make_interval(days => s.audit_days);
  return jsonb_build_object('ok', true, 'days', (select audit_days from public.schools where id = p_school), 'items', coalesce((select jsonb_agg(jsonb_build_object('class', x.name, 'what', x.what, 'at', x.at) order by x.at desc)
    from (select c.name, a.what, a.at from public.class_audit a join public.classes c on c.id = a.class_id
      where c.school_id = p_school and a.what !~ '^(Removed the student|Moved |Gave feedback|Cleared feedback)' and (qq = '' or a.what ilike '%' || qq || '%' or c.name ilike '%' || qq || '%')
        and (p_from is null or a.at >= p_from) and (p_to is null or a.at < p_to + 1) order by a.at desc offset greatest(coalesce(p_offset, 0), 0) limit 100) x), '[]'::jsonb));
end $$;

revoke all on function public.staff_login_record(text) from public, anon;
revoke all on function public.my_login_activity() from public, anon;
revoke all on function public.school_login_activity(uuid) from public, anon;
revoke all on function public.school_set_retention(uuid, int) from public, anon;
revoke all on function public.class_audit_search(uuid, text, date, date, text, int, int) from public, anon;
revoke all on function public.school_audit(uuid, text, date, date, int) from public, anon;
grant execute on function public.staff_login_record(text) to authenticated;
grant execute on function public.my_login_activity() to authenticated;
grant execute on function public.school_login_activity(uuid) to authenticated;
grant execute on function public.school_set_retention(uuid, int) to authenticated;
grant execute on function public.class_audit_search(uuid, text, date, date, text, int, int) to authenticated;
grant execute on function public.school_audit(uuid, text, date, date, int) to authenticated;
