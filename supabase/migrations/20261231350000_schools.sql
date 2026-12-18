-- School accounts: a school groups teachers, gives admins an overview of every linked class, lets them move a
-- class to another teacher when someone leaves, and gives the school its own shared collection of templates.
-- Admins see class names, counts and average scores, never individual student results.
create table if not exists public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 3 and 80),
  created_by uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.school_members (
  school_id uuid not null references public.schools (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null default 'teacher' check (role in ('admin', 'teacher')),
  joined_at timestamptz not null default now(),
  primary key (school_id, user_id)
);
create table if not exists public.school_invites (
  code text primary key check (code ~ '^[A-HJ-NP-Z2-9]{8}$'),
  school_id uuid not null references public.schools (id) on delete cascade,
  role text not null default 'teacher' check (role in ('admin', 'teacher')),
  expires_at timestamptz not null default now() + interval '7 days'
);
alter table public.schools enable row level security;
alter table public.school_members enable row level security;
alter table public.school_invites enable row level security;
revoke all on table public.schools from anon;
revoke all on table public.schools from authenticated;
revoke all on table public.school_members from anon;
revoke all on table public.school_members from authenticated;
revoke all on table public.school_invites from anon;
revoke all on table public.school_invites from authenticated;
alter table public.classes add column if not exists school_id uuid references public.schools (id) on delete set null;
alter table public.class_templates add column if not exists school_id uuid references public.schools (id) on delete set null;
create index if not exists school_members_user_idx on public.school_members (user_id);
create index if not exists classes_school_idx on public.classes (school_id);

create or replace function public.school_role(p_school uuid) returns text language sql stable security definer set search_path = public as $$
  select m.role from public.school_members m where m.school_id = p_school and m.user_id = auth.uid()
$$;

create or replace function public.school_create(p_name text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare nm text := public.lib_clean(p_name, 80); sid uuid;
begin
  if auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if nm is null or char_length(nm) < 3 then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  if (select count(*) from public.schools where created_by = auth.uid()) >= 3 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.schools (name) values (nm) returning id into sid;
  insert into public.school_members (school_id, user_id, role) values (sid, auth.uid(), 'admin');
  return jsonb_build_object('ok', true, 'id', sid);
end $$;

create or replace function public.school_invite(p_school uuid, p_role text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; i int;
begin
  if public.school_role(p_school) is distinct from 'admin' then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  delete from public.school_invites where expires_at < now();
  if (select count(*) from public.school_invites where school_id = p_school) >= 5 or (select count(*) from public.school_members where school_id = p_school) >= 200 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  loop c := ''; for i in 1..8 loop c := c || substr(alphabet, 1 + floor(random() * 32)::int, 1); end loop; exit when not exists (select 1 from public.school_invites where code = c); end loop;
  insert into public.school_invites (code, school_id, role) values (c, p_school, case when p_role = 'admin' then 'admin' else 'teacher' end);
  return jsonb_build_object('ok', true, 'code', c);
end $$;

create or replace function public.school_join(p_code text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare inv public.school_invites; s public.schools;
begin
  if auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  select * into inv from public.school_invites where code = upper(regexp_replace(coalesce(p_code, ''), '[\s-]', '', 'g')) and expires_at > now();
  if not found then return jsonb_build_object('ok', false, 'reason', 'invite'); end if;
  select * into s from public.schools where id = inv.school_id;
  insert into public.school_members (school_id, user_id, role) values (s.id, auth.uid(), inv.role)
  on conflict (school_id, user_id) do update set role = excluded.role where excluded.role = 'admin';
  delete from public.school_invites where code = inv.code;
  return jsonb_build_object('ok', true, 'id', s.id, 'name', s.name, 'role', public.school_role(s.id));
end $$;

create or replace function public.my_schools() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', s.id, 'name', s.name, 'role', m.role,
    'teachers', (select count(*) from public.school_members x where x.school_id = s.id),
    'classes', (select count(*) from public.classes c where c.school_id = s.id and c.archived_at is null)) order by s.name), '[]'::jsonb)
  from public.school_members m join public.schools s on s.id = m.school_id where m.user_id = auth.uid()
$$;

create or replace function public.school_dashboard(p_school uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare r text := public.school_role(p_school); s public.schools;
begin
  if r is null then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  select * into s from public.schools where id = p_school;
  return jsonb_build_object('ok', true, 'id', s.id, 'name', s.name, 'role', r, 'me', auth.uid(),
    'members', (select coalesce(jsonb_agg(jsonb_build_object('user', m.user_id, 'role', m.role, 'who', regexp_replace(coalesce(u.email, 'a colleague'), '^(.).*(@.*)$', '\1***\2'), 'since', m.joined_at,
        'classes', (select count(*) from public.classes c where c.school_id = p_school and c.owner = m.user_id and c.archived_at is null)) order by m.joined_at), '[]'::jsonb)
      from public.school_members m join auth.users u on u.id = m.user_id where m.school_id = p_school),
    'classes', (select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'owner', c.owner, 'students', (select count(*) from public.class_students st where st.class_id = c.id),
        'tasks', (select count(*) from public.class_tasks t where t.class_id = c.id),
        'avg', (select round(100.0 * sum(rs.score) / nullif(sum(rs.total), 0)) from public.class_results rs join public.class_tasks t on t.id = rs.task_id where t.class_id = c.id),
        'last', (select max(rs.done_at) from public.class_results rs join public.class_tasks t on t.id = rs.task_id where t.class_id = c.id)) order by c.name), '[]'::jsonb)
      from public.classes c where c.school_id = p_school and c.archived_at is null and (r = 'admin' or c.owner = auth.uid())));
end $$;

create or replace function public.school_set_class(p_class uuid, p_school uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if p_school is not null and public.school_role(p_school) is null then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  update public.classes set school_id = p_school where id = p_class and owner = auth.uid() and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.school_set_role(p_school uuid, p_user uuid, p_role text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if public.school_role(p_school) is distinct from 'admin' or p_role not in ('admin', 'teacher') then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if p_role = 'teacher' and (select count(*) from public.school_members where school_id = p_school and role = 'admin' and user_id <> p_user) = 0 then return jsonb_build_object('ok', false, 'reason', 'lastadmin'); end if;
  update public.school_members set role = p_role where school_id = p_school and user_id = p_user;
  return jsonb_build_object('ok', found);
end $$;

-- An admin removes someone, or anyone leaves. Their classes stay theirs but are unlinked from the school.
create or replace function public.school_leave(p_school uuid, p_user uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not (p_user = auth.uid() or public.school_role(p_school) = 'admin') then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if exists (select 1 from public.school_members where school_id = p_school and user_id = p_user and role = 'admin') and (select count(*) from public.school_members where school_id = p_school and role = 'admin' and user_id <> p_user) = 0 then return jsonb_build_object('ok', false, 'reason', 'lastadmin'); end if;
  update public.classes set school_id = null where school_id = p_school and owner = p_user;
  update public.class_templates set school_id = null where school_id = p_school and owner = p_user;
  delete from public.school_members where school_id = p_school and user_id = p_user;
  return jsonb_build_object('ok', found);
end $$;

-- An admin moves a school class to another teacher in the school (for example when someone leaves).
create or replace function public.school_reassign(p_class uuid, p_user uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare c public.classes;
begin
  select * into c from public.classes where id = p_class and archived_at is null;
  if not found or c.school_id is null or public.school_role(c.school_id) is distinct from 'admin' then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if not exists (select 1 from public.school_members where school_id = c.school_id and user_id = p_user) then return jsonb_build_object('ok', false, 'reason', 'member'); end if;
  delete from public.class_assistants where class_id = p_class and user_id = p_user;
  update public.classes set owner = p_user where id = p_class;
  insert into public.class_audit (class_id, actor, what) values (p_class, auth.uid(), 'A school admin moved the class to another teacher');
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_template_school(p_template uuid, p_school uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if p_school is not null and public.school_role(p_school) is null then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  update public.class_templates set school_id = p_school where id = p_template and owner = auth.uid();
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.school_templates(p_school uuid) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'mode', t.mode, 'cards', jsonb_array_length(t.cards), 'subject', t.subject, 'year', t.year, 'topic', t.topic,
    'mine', t.owner = auth.uid(), 'who', regexp_replace(coalesce(u.email, 'a colleague'), '^(.).*(@.*)$', '\1***\2')) order by t.saved_at desc), '[]'::jsonb)
  from public.class_templates t join auth.users u on u.id = t.owner where t.school_id = p_school and public.school_role(p_school) is not null
$$;

create or replace function public.school_template_use(p_template uuid, p_class uuid, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_templates; tid uuid;
begin
  select * into t from public.class_templates where id = p_template and school_id is not null and public.school_role(school_id) is not null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if not public.class_set_ok(p_class) or not exists (select 1 from public.classes where id = p_class and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_tasks (class_id, title, cards, due, note, mode, url, exam, written, tags) values (p_class, t.title, t.cards, p_due, t.note, t.mode, t.url, t.exam, t.written, t.tags) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

revoke all on function public.school_role(uuid) from public, anon;
revoke all on function public.school_create(text) from public, anon;
revoke all on function public.school_invite(uuid, text) from public, anon;
revoke all on function public.school_join(text) from public, anon;
revoke all on function public.my_schools() from public, anon;
revoke all on function public.school_dashboard(uuid) from public, anon;
revoke all on function public.school_set_class(uuid, uuid) from public, anon;
revoke all on function public.school_set_role(uuid, uuid, text) from public, anon;
revoke all on function public.school_leave(uuid, uuid) from public, anon;
revoke all on function public.school_reassign(uuid, uuid) from public, anon;
revoke all on function public.class_template_school(uuid, uuid) from public, anon;
revoke all on function public.school_templates(uuid) from public, anon;
revoke all on function public.school_template_use(uuid, uuid, date) from public, anon;
grant execute on function public.school_create(text) to authenticated;
grant execute on function public.school_invite(uuid, text) to authenticated;
grant execute on function public.school_join(text) to authenticated;
grant execute on function public.my_schools() to authenticated;
grant execute on function public.school_dashboard(uuid) to authenticated;
grant execute on function public.school_set_class(uuid, uuid) to authenticated;
grant execute on function public.school_set_role(uuid, uuid, text) to authenticated;
grant execute on function public.school_leave(uuid, uuid) to authenticated;
grant execute on function public.school_reassign(uuid, uuid) to authenticated;
grant execute on function public.class_template_school(uuid, uuid) to authenticated;
grant execute on function public.school_templates(uuid) to authenticated;
grant execute on function public.school_template_use(uuid, uuid, date) to authenticated;
