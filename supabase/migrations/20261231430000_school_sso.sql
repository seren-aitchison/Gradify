-- School single sign-on (SAML through Supabase Auth). Two safeguards decide who can be added to a school:
--  1. Gradify (billing_admins) sets a school's sign-in domain, after checking the school owns it and after the
--     identity provider has been registered in Supabase with that same domain. A school admin cannot claim one.
--  2. A person is added only when their session really came from a school sign-in provider ("sso:<id>" in the token)
--     and the email on it ends in that domain. A person who signed in by email link or Google is never added by domain.
-- It is a licensed feature: the domain can only be set while the school's licence runs.
alter table public.schools add column if not exists sso_domain text;
alter table public.schools add constraint schools_sso_domain_ck check (sso_domain is null or (sso_domain ~ '^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$' and char_length(sso_domain) <= 100));
create unique index if not exists schools_sso_domain_uidx on public.schools (sso_domain) where sso_domain is not null;

-- Gradify staff only (billing desk): set or clear a school's sign-in domain.
create or replace function public.school_set_sso(p_school uuid, p_domain text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare d text := nullif(lower(trim(coalesce(p_domain, ''))), '');
begin
  if not public.billing_is_admin() then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if d is not null then
    if d !~ '^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$' or char_length(d) > 100 then return jsonb_build_object('ok', false, 'reason', 'domain'); end if;
    if d in ('gmail.com', 'googlemail.com', 'outlook.com', 'hotmail.com', 'hotmail.co.uk', 'live.com', 'live.co.uk', 'yahoo.com', 'yahoo.co.uk', 'icloud.com', 'me.com', 'msn.com', 'aol.com', 'proton.me', 'protonmail.com', 'btinternet.com', 'sky.com', 'talktalk.net') then return jsonb_build_object('ok', false, 'reason', 'public domain'); end if;
    if not exists (select 1 from public.schools where id = p_school and licence_until >= current_date) then return jsonb_build_object('ok', false, 'reason', 'licence'); end if;
    if exists (select 1 from public.schools where sso_domain = d and id <> p_school) then return jsonb_build_object('ok', false, 'reason', 'taken'); end if;
  end if;
  update public.schools set sso_domain = d where id = p_school;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true, 'domain', d);
end $$;

-- Gradify staff only: every school with its sign-in domain, for the billing desk.
create or replace function public.billing_schools() returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.billing_is_admin() then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'items', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'name', s.name, 'domain', s.sso_domain, 'licensed', s.licence_until >= current_date) order by s.name) from public.schools s), '[]'::jsonb));
end $$;

-- A school admin can see whether sign-in is set up.
create or replace function public.school_sso_status(p_school uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if coalesce(public.school_role(p_school), '') <> 'admin' then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return (select jsonb_build_object('ok', true, 'domain', s.sso_domain, 'licensed', s.licence_until >= current_date) from public.schools s where s.id = p_school);
end $$;

-- Called by the app after a sign-in: if this session came from a school sign-in provider and its email matches a school's
-- domain, the person joins that school as a teacher (within the seat limit). Anything else changes nothing.
create or replace function public.school_sso_join() returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare c jsonb := coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb; prov text := c -> 'app_metadata' ->> 'provider'; em text := lower(coalesce(c ->> 'email', '')); s public.schools;
begin
  if auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if prov is null or prov not like 'sso:%' or position('@' in em) = 0 then return jsonb_build_object('ok', true, 'joined', false); end if;
  select * into s from public.schools where sso_domain = split_part(em, '@', 2) and licence_until >= current_date;
  if not found then return jsonb_build_object('ok', true, 'joined', false); end if;
  if exists (select 1 from public.school_members where school_id = s.id and user_id = auth.uid()) then return jsonb_build_object('ok', true, 'joined', false, 'id', s.id, 'name', s.name); end if;
  if (select count(*) from public.school_members where school_id = s.id) >= public.school_cap(s.id) then return jsonb_build_object('ok', false, 'reason', 'seats'); end if;
  insert into public.school_members (school_id, user_id, role) values (s.id, auth.uid(), 'teacher');
  return jsonb_build_object('ok', true, 'joined', true, 'id', s.id, 'name', s.name);
end $$;

revoke all on function public.school_set_sso(uuid, text) from public, anon;
revoke all on function public.billing_schools() from public, anon;
revoke all on function public.school_sso_status(uuid) from public, anon;
revoke all on function public.school_sso_join() from public, anon;
grant execute on function public.school_set_sso(uuid, text) to authenticated;
grant execute on function public.billing_schools() to authenticated;
grant execute on function public.school_sso_status(uuid) to authenticated;
grant execute on function public.school_sso_join() to authenticated;
