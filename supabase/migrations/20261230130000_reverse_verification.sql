-- Reverse Verification (strategy minutes §14; docs/STRATEGY-BUILD-PLAN.md Phase 6, the Career card). Run after
-- 20261215120000_evidence_and_proof.sql (it shares proof_links) and 20261230120000_interview_mode.sql.
--
-- An employer publishes the skills a role asks for (a skills profile: no personal data, nothing about any candidate).
-- A learner sees which of their own evidence matches (worked out in their browser, kit/cards/career/employer.js),
-- picks exactly which evidence to share, and shares it through a Proof page (proof_links, the same one the wallet makes).
-- Nothing is shared unless the learner makes that link; they can switch it off and it expires on its own.
--
-- The verifier signal (FIDO Alliance's verifier-identification idea): an employer is shown as verified only after the
-- OWNER has checked them and set employers.verified_at in the SQL editor, e.g.
--     update public.employers set verified_at = now() where id = '<employer id>';
-- Until then an employer can save drafts but cannot publish, and a learner cannot share with them. The employer name
-- on a shared Proof page comes from this table, never from what the browser sent.
create table if not exists public.employers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (length(name) between 2 and 80),
  verified_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.employers enable row level security;
create policy "own employer: read" on public.employers for select to authenticated using (owner_id = auth.uid());
revoke all on table public.employers from anon;
revoke insert, update, delete, truncate, references, trigger on table public.employers from authenticated;

create table if not exists public.employer_profiles (
  id uuid primary key default gen_random_uuid(),
  employer_id uuid not null references public.employers (id) on delete cascade,
  role text not null check (length(role) between 2 and 80),
  summary text not null default '' check (length(summary) <= 280),
  skills jsonb not null check (jsonb_typeof(skills) = 'array' and jsonb_array_length(skills) between 1 and 12 and pg_column_size(skills) <= 6000),
  published boolean not null default false,
  updated_at timestamptz not null default now()
);
create index if not exists employer_profiles_employer on public.employer_profiles (employer_id);
alter table public.employer_profiles enable row level security;
create policy "own employer profiles: read" on public.employer_profiles for select to authenticated
  using (exists (select 1 from public.employers e where e.id = employer_id and e.owner_id = auth.uid()));
revoke all on table public.employer_profiles from anon;
revoke insert, update, delete, truncate, references, trigger on table public.employer_profiles from authenticated;

create or replace function public.register_employer(p_name text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  r public.employers;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  select * into r from public.employers where owner_id = uid;
  if found then return jsonb_build_object('ok', true, 'id', r.id, 'verified', r.verified_at is not null); end if;
  if length(trim(coalesce(p_name, ''))) < 2 then return jsonb_build_object('ok', false, 'reason', 'bad request'); end if;
  insert into public.employers (owner_id, name) values (uid, left(trim(p_name), 80)) returning * into r;
  return jsonb_build_object('ok', true, 'id', r.id, 'verified', false);
end $$;
revoke all on function public.register_employer(text) from public, anon;
grant execute on function public.register_employer(text) to authenticated;

-- save a profile (a draft, or published once the employer is verified); at most 10 per employer
create or replace function public.save_employer_profile(p_id uuid, p_role text, p_summary text, p_skills jsonb, p_publish boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  emp public.employers;
  pid uuid;
  pub boolean;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  select * into emp from public.employers where owner_id = uid;
  if not found then return jsonb_build_object('ok', false, 'reason', 'no employer'); end if;
  if jsonb_typeof(p_skills) is distinct from 'array' or jsonb_array_length(p_skills) not between 1 and 12 or length(trim(coalesce(p_role, ''))) < 2 then
    return jsonb_build_object('ok', false, 'reason', 'bad request');
  end if;
  pub := coalesce(p_publish, false) and emp.verified_at is not null;
  if p_id is null then
    if (select count(*) from public.employer_profiles where employer_id = emp.id) >= 10 then return jsonb_build_object('ok', false, 'reason', 'too many'); end if;
    insert into public.employer_profiles (employer_id, role, summary, skills, published)
    values (emp.id, left(trim(p_role), 80), left(coalesce(p_summary, ''), 280), p_skills, pub) returning id into pid;
  else
    update public.employer_profiles set role = left(trim(p_role), 80), summary = left(coalesce(p_summary, ''), 280), skills = p_skills, published = pub, updated_at = now()
    where id = p_id and employer_id = emp.id returning id into pid;
    if pid is null then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  end if;
  return jsonb_build_object('ok', true, 'id', pid, 'published', pub, 'reason', case when coalesce(p_publish, false) and not pub then 'not verified' else null end);
end $$;
revoke all on function public.save_employer_profile(uuid, text, text, jsonb, boolean) from public, anon;
grant execute on function public.save_employer_profile(uuid, text, text, jsonb, boolean) to authenticated;

create or replace function public.unpublish_employer_profile(p_id uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  update public.employer_profiles p set published = false, updated_at = now()
  where p.id = p_id and exists (select 1 from public.employers e where e.id = p.employer_id and e.owner_id = auth.uid());
  return found;
end $$;
revoke all on function public.unpublish_employer_profile(uuid) from public, anon;
grant execute on function public.unpublish_employer_profile(uuid) to authenticated;

-- what a learner can browse: published profiles of verified employers, and nothing else
create or replace function public.published_profiles() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'employer', e.name, 'role', p.role, 'summary', p.summary, 'skills', p.skills, 'updated_at', p.updated_at) order by p.updated_at desc), '[]'::jsonb)
  from public.employer_profiles p join public.employers e on e.id = p.employer_id
  where p.published and e.verified_at is not null and auth.uid() is not null;
$$;
revoke all on function public.published_profiles() from public, anon;
grant execute on function public.published_profiles() to authenticated;

-- share evidence for one profile: a Proof page holding only the items the learner picked, with the role and the
-- verified employer's name taken from here. 1 to 90 days; counts toward the same 20 live links as any Proof page.
create or replace function public.share_for_profile(p_profile uuid, p_items jsonb, p_days integer) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  pr public.employer_profiles;
  emp public.employers;
  items jsonb := '[]'::jsonb;
  x jsonb;
  e timestamptz;
  t text;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) not between 1 and 20 then return jsonb_build_object('ok', false, 'reason', 'nothing chosen'); end if;
  select * into pr from public.employer_profiles where id = p_profile and published;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into emp from public.employers where id = pr.employer_id and verified_at is not null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not verified'); end if;
  if (select count(*) from public.proof_links where user_id = uid and revoked_at is null and expires_at > now()) >= 20 then return jsonb_build_object('ok', false, 'reason', 'too many'); end if;
  for x in select * from jsonb_array_elements(p_items) loop
    if jsonb_typeof(x) = 'object' and length(coalesce(x->>'line', '')) > 0 then
      items := items || jsonb_build_array(jsonb_build_object(
        'skill', left(coalesce(x->>'skill', ''), 60), 'line', left(x->>'line', 300),
        'grade', case when x->>'grade' in ('assessment', 'project', 'partner') then x->>'grade' else 'self' end));
    end if;
  end loop;
  if jsonb_array_length(items) = 0 then return jsonb_build_object('ok', false, 'reason', 'nothing chosen'); end if;
  e := now() + make_interval(days => greatest(1, least(coalesce(p_days, 30), 90)));
  insert into public.proof_links (user_id, expires_at, title, fields, snapshot)
  values (uid, e, left('For ' || pr.role || ' at ' || emp.name, 120), array['career'],
    jsonb_build_object('made', to_char(now(), 'YYYY-MM-DD'), 'career', jsonb_build_object('role', pr.role, 'employer', emp.name, 'verified_employer', true, 'items', items)))
  returning token into t;
  return jsonb_build_object('ok', true, 'token', t, 'expires_at', e);
end $$;
revoke all on function public.share_for_profile(uuid, jsonb, integer) from public, anon;
grant execute on function public.share_for_profile(uuid, jsonb, integer) to authenticated;
