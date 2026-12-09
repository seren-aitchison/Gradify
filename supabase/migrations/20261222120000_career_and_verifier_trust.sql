-- The Career card's Interview Mirror and the Verifier Trust Signal (docs/strategy/ROADMAP.md packets P40 and P25).
-- Run after 20261218120000_social_layer.sql (and after 20261124160000_chemistry_tutor_mode.sql, whose mode list this
-- keeps: each migration that sets the tutor modes replaces the whole list).
--
-- 1. tutor_usage accepts mode "interview" (kit/assess/tutor.js), counted as a tutor conversation like the Socratic tutor.
-- 2. proof_shares: who the holder approved to see a Proof page or a signed credential, and when. The holder makes and
--    switches off shares only through the functions below; anyone with the Proof link or the credential's verify link
--    sees the live shares for it through share_trust(), with no login and never the user id. A verifier's signed
--    request (a small W3C credential, kit/wallet/verifier.js) is stored with its share so the page can check the
--    signature again in the viewer's own browser: the server never says "verified" on its own.

alter table public.tutor_usage drop constraint tutor_usage_mode_check;
alter table public.tutor_usage add constraint tutor_usage_mode_check
  check (mode in ('mark', 'roleplay', 'debrief', 'explain', 'diagnose', 'socratic', 'challenge', 'connect', 'examiner', 'director', 'coach', 'degree', 'chemistry', 'interview', 'pack', 'questions', 'card'));

create or replace function public.ai_feature(mode text) returns text
language sql immutable as $$
  select case
    when mode in ('mark', 'roleplay', 'debrief', 'diagnose', 'socratic', 'challenge', 'connect', 'examiner', 'director', 'coach', 'degree', 'chemistry', 'interview') then 'tutor'
    when mode in ('explain', 'card') then 'explain'
    when mode = 'pack' then 'pack'
    when mode = 'questions' then 'quiz'
  end;
$$;

create table if not exists public.proof_shares (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind text not null check (kind in ('proof', 'credential')),
  ref text not null check (length(ref) between 8 and 64),
  verifier_name text not null check (length(verifier_name) between 1 and 80),
  verifier_domain text check (verifier_domain is null or verifier_domain ~ '^[a-z0-9.-]{3,253}$'),
  purpose text check (purpose is null or length(purpose) <= 200),
  request jsonb check (request is null or (jsonb_typeof(request) = 'object' and pg_column_size(request) <= 6000)),
  approved_at timestamptz not null default now(),
  revoked_at timestamptz
);
create index if not exists proof_shares_ref on public.proof_shares (kind, ref);
create index if not exists proof_shares_user on public.proof_shares (user_id, approved_at desc);
alter table public.proof_shares enable row level security;
create policy "own proof shares: read" on public.proof_shares for select to authenticated using (user_id = auth.uid());
-- written only through the functions below
revoke all on table public.proof_shares from anon;
revoke insert, update, delete, truncate, references, trigger on table public.proof_shares from authenticated;

-- the holder approves one verifier for one of their own live Proof links or credentials; at most 5 live shares each
create or replace function public.approve_share(p_kind text, p_ref text, p_name text, p_domain text, p_purpose text, p_request jsonb)
returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  sid uuid;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if p_kind = 'proof' then
    if not exists (select 1 from public.proof_links where token = p_ref and user_id = uid and revoked_at is null and expires_at > now()) then
      return jsonb_build_object('ok', false, 'reason', 'missing');
    end if;
  elsif p_kind = 'credential' then
    if not exists (select 1 from public.credentials where id::text = p_ref and user_id = uid and revoked_at is null) then
      return jsonb_build_object('ok', false, 'reason', 'missing');
    end if;
  else
    return jsonb_build_object('ok', false, 'reason', 'bad request');
  end if;
  if nullif(trim(coalesce(p_name, '')), '') is null then return jsonb_build_object('ok', false, 'reason', 'bad request'); end if;
  if p_request is not null and jsonb_typeof(p_request) is distinct from 'object' then return jsonb_build_object('ok', false, 'reason', 'bad request'); end if;
  if (select count(*) from public.proof_shares where kind = p_kind and ref = p_ref and revoked_at is null) >= 5 then
    return jsonb_build_object('ok', false, 'reason', 'too many');
  end if;
  insert into public.proof_shares (user_id, kind, ref, verifier_name, verifier_domain, purpose, request)
  values (uid, p_kind, p_ref, left(trim(p_name), 80),
    case when lower(trim(coalesce(p_domain, ''))) ~ '^[a-z0-9.-]{3,253}$' then lower(trim(p_domain)) end,
    nullif(left(trim(coalesce(p_purpose, '')), 200), ''),
    case when pg_column_size(p_request) <= 6000 then p_request end)
  returning id into sid;
  return jsonb_build_object('ok', true, 'id', sid);
end $$;
revoke all on function public.approve_share(text, text, text, text, text, jsonb) from public, anon;
grant execute on function public.approve_share(text, text, text, text, text, jsonb) to authenticated;

create or replace function public.revoke_share(p_id uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  update public.proof_shares set revoked_at = now() where id = p_id and user_id = auth.uid() and revoked_at is null;
  return found;
end $$;
revoke all on function public.revoke_share(uuid) from public, anon;
grant execute on function public.revoke_share(uuid) to authenticated;

-- who a live Proof page or credential is shared with, and when the holder approved: no login, never whose it is
create or replace function public.share_trust(p_kind text, p_ref text) returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if p_kind = 'proof' and not exists (select 1 from public.proof_links where token = p_ref and revoked_at is null and expires_at > now()) then
    return '[]'::jsonb;
  end if;
  if p_kind = 'credential' and not exists (select 1 from public.credentials where id::text = p_ref and revoked_at is null) then
    return '[]'::jsonb;
  end if;
  return coalesce((select jsonb_agg(jsonb_build_object('name', s.verifier_name, 'domain', s.verifier_domain, 'purpose', s.purpose, 'approved_at', s.approved_at, 'request', s.request) order by s.approved_at)
    from public.proof_shares s where s.kind = p_kind and s.ref = p_ref and s.revoked_at is null), '[]'::jsonb);
end $$;
revoke all on function public.share_trust(text, text) from public;
grant execute on function public.share_trust(text, text) to anon, authenticated;
