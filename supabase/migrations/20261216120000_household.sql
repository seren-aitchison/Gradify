-- The household admin snapshot (strategy minutes §13; docs/STRATEGY-BUILD-PLAN.md batch 6): one link (and QR code) a
-- learner shares with the people they live with, showing this week's Life Admin tasks they marked shareable, who's
-- handling what, and what's done. Anyone with the link can claim a task ("I'll do the boiler service") by name, with
-- no account; the first claim stands until the owner clears it. Amounts appear only if the owner chose to show them.
-- One link per learner: publishing again refreshes the same link; revoking switches it off.
-- Run after 20261215120000_evidence_and_proof.sql.

create table if not exists public.household_links (
  token text primary key default replace(gen_random_uuid()::text, '-', ''),
  user_id uuid not null unique default auth.uid() references auth.users (id) on delete cascade,
  snapshot jsonb not null check (jsonb_typeof(snapshot) = 'object' and pg_column_size(snapshot) <= 12000),
  claims jsonb not null default '{}'::jsonb check (jsonb_typeof(claims) = 'object' and pg_column_size(claims) <= 6000),
  updated_at timestamptz not null default now(),
  revoked_at timestamptz
);
alter table public.household_links enable row level security;
create policy "own household link: read" on public.household_links for select to authenticated using (user_id = auth.uid());
revoke all on table public.household_links from anon;
revoke insert, update, delete, truncate, references, trigger on table public.household_links from authenticated;

-- publish (or refresh) the owner's snapshot; claims on tasks no longer in it are dropped
create or replace function public.household_publish(p_snapshot jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  t text;
  ids text[];
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if jsonb_typeof(p_snapshot) is distinct from 'object' or jsonb_typeof(p_snapshot -> 'tasks') is distinct from 'array' then
    return jsonb_build_object('ok', false, 'reason', 'bad request');
  end if;
  ids := array(select x ->> 'id' from jsonb_array_elements(p_snapshot -> 'tasks') as x);
  insert into public.household_links (user_id, snapshot) values (uid, p_snapshot)
  on conflict (user_id) do update set snapshot = excluded.snapshot, updated_at = now(), revoked_at = null,
    claims = coalesce((select jsonb_object_agg(k, v) from jsonb_each(public.household_links.claims) as c(k, v) where k = any(ids)), '{}'::jsonb)
  returning token into t;
  return jsonb_build_object('ok', true, 'token', t);
end $$;
revoke all on function public.household_publish(jsonb) from public, anon;
grant execute on function public.household_publish(jsonb) to authenticated;

-- read it with the link: the snapshot and the claims, never who it belongs to
create or replace function public.household_view(p_token text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  r public.household_links;
begin
  select * into r from public.household_links where token = p_token and revoked_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true, 'snapshot', r.snapshot, 'claims', r.claims, 'updated_at', r.updated_at);
end $$;
revoke all on function public.household_view(text) from public;
grant execute on function public.household_view(text) to anon, authenticated;

-- claim a task by name (no account): only a task in the snapshot, only if nobody has claimed it
create or replace function public.household_claim(p_token text, p_task text, p_name text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  r public.household_links;
  nm text := left(trim(regexp_replace(coalesce(p_name, ''), '[<>]', '', 'g')), 40);
begin
  select * into r from public.household_links where token = p_token and revoked_at is null for update;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if nm = '' then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  if not exists (select 1 from jsonb_array_elements(r.snapshot -> 'tasks') as x where x ->> 'id' = p_task) then return jsonb_build_object('ok', false, 'reason', 'task'); end if;
  if r.claims ? p_task then return jsonb_build_object('ok', false, 'reason', 'taken', 'name', r.claims -> p_task ->> 'name'); end if;
  update public.household_links set claims = claims || jsonb_build_object(p_task, jsonb_build_object('name', nm, 'at', now())) where token = p_token;
  return jsonb_build_object('ok', true, 'name', nm);
end $$;
revoke all on function public.household_claim(text, text, text) from public;
grant execute on function public.household_claim(text, text, text) to anon, authenticated;

-- the owner clears a claim, or switches the link off
create or replace function public.household_unclaim(p_task text) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  update public.household_links set claims = claims - p_task where user_id = auth.uid();
  return found;
end $$;
revoke all on function public.household_unclaim(text) from public, anon;
grant execute on function public.household_unclaim(text) to authenticated;

create or replace function public.household_revoke() returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  update public.household_links set revoked_at = now(), claims = '{}'::jsonb where user_id = auth.uid() and revoked_at is null;
  return found;
end $$;
revoke all on function public.household_revoke() from public, anon;
grant execute on function public.household_revoke() to authenticated;
