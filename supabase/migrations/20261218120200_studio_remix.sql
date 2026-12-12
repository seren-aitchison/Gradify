-- Studio remix notes (strategy minutes §24: "The creator gets a private note: 3 people remixed your setup. No most-remixed
-- ranking."). Additive. Run after 20261217120000_credentials.sql. The app only calls these when STUDIO_REMIX_NOTES is switched
-- on in kit/studio/remote.js; until then nothing is written.
-- What is stored: a random 12-hex id the creator chose for one shared setup, who owns it, and one row per (setup, remixer) so a
-- remix counts once. What is never stored: the setup itself, anyone's name, or any study or wallet data. A creator can read only
-- the count for their own setups; nobody can list setups, remixers or totals across accounts, so no ranking is possible.

create table if not exists public.studio_setups (
  setup_id text primary key check (setup_id ~ '^[a-f0-9]{12}$'),
  owner uuid not null references auth.users (id) on delete cascade default auth.uid(),
  created_at timestamptz not null default now()
);
create table if not exists public.studio_remixes (
  setup_id text not null references public.studio_setups (setup_id) on delete cascade,
  remixer uuid not null references auth.users (id) on delete cascade default auth.uid(),
  created_at timestamptz not null default now(),
  primary key (setup_id, remixer)
);
alter table public.studio_setups enable row level security;
alter table public.studio_remixes enable row level security;
-- no direct access: everything goes through the functions below
revoke all on table public.studio_setups from anon, authenticated;
revoke all on table public.studio_remixes from anon, authenticated;

-- register one shared setup (idempotent); at most 200 per account
create or replace function public.studio_register_setup(p_id text) returns boolean language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null or p_id is null or p_id !~ '^[a-f0-9]{12}$' then return false; end if;
  if (select count(*) from public.studio_setups where owner = uid) >= 200 then return false; end if;
  insert into public.studio_setups (setup_id, owner) values (p_id, uid) on conflict (setup_id) do nothing;
  return true;
end $$;
revoke all on function public.studio_register_setup(text) from public, anon;
grant execute on function public.studio_register_setup(text) to authenticated;

-- note that the signed-in learner remixed a setup (not their own; once each)
create or replace function public.studio_note_remix(p_id text) returns boolean language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null or p_id is null or p_id !~ '^[a-f0-9]{12}$' then return false; end if;
  if not exists (select 1 from public.studio_setups where setup_id = p_id and owner <> uid) then return false; end if;
  insert into public.studio_remixes (setup_id, remixer) values (p_id, uid) on conflict do nothing;
  return true;
end $$;
revoke all on function public.studio_note_remix(text) from public, anon;
grant execute on function public.studio_note_remix(text) to authenticated;

-- how many people remixed the caller's setups, in total (one number, no setups, no people)
create or replace function public.studio_my_remix_count() returns integer language sql stable security definer set search_path = public as $$
  select coalesce(count(*), 0)::integer from public.studio_remixes r join public.studio_setups s on s.setup_id = r.setup_id where s.owner = auth.uid();
$$;
revoke all on function public.studio_my_remix_count() from public, anon;
grant execute on function public.studio_my_remix_count() to authenticated;
