-- Practical-skill checks (roadmap P60; strategy minutes §15, the Local Skills Exchange). Run after 20261218120000_social_layer.sql.
--
-- Gradify verifies the skill, never the person or an event. A learner writes a checklist for a practical skill and
-- asks someone to check it: a peer or an assessor, by a one-time link or QR code (14 days). The checker signs in, sees
-- the skill, the checklist and the learner's link (a video or a thing they made, kept in the learner's own storage:
-- Gradify never stores the file), and confirms each item under their own name. The learner can't check their own.
-- The checker never sees who the learner is, and the learner sees only the name and role the checker gave.
-- There are no listings, no search, no meet-ups and no matching here, by design (rule R15).
-- All reads and writes go through the functions below (no direct table grants).

create table if not exists public.skill_checks (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users (id) on delete cascade,
  token text not null unique default replace(gen_random_uuid()::text, '-', ''),
  title text not null check (length(btrim(title)) between 3 and 80),
  items jsonb not null check (jsonb_typeof(items) = 'array' and jsonb_array_length(items) between 3 and 12 and pg_column_size(items) <= 2400),
  route text not null check (route in ('video', 'project', 'in_person')),
  link text check (link is null or (link ~ '^https?://' and length(link) <= 500)),
  hash text check (hash is null or hash ~ '^[0-9a-f]{64}$'),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '14 days',
  checker uuid references auth.users (id) on delete set null,
  checker_name text check (checker_name is null or length(checker_name) between 2 and 60),
  checker_role text check (checker_role is null or checker_role in ('peer', 'assessor')),
  confirmed jsonb check (confirmed is null or jsonb_typeof(confirmed) = 'array'),
  checked_at timestamptz,
  check (route = 'in_person' or link is not null),
  check (checker is null or checker <> owner)
);
create index if not exists skill_checks_owner on public.skill_checks (owner, created_at);

alter table public.skill_checks enable row level security;
revoke all on table public.skill_checks from anon, authenticated;

-- ---------- the learner asks ----------
create or replace function public.skill_check_ask(p_title text, p_items jsonb, p_route text, p_link text, p_hash text) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  t text := left(btrim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80);
  r public.skill_checks;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if length(t) < 3 then return jsonb_build_object('ok', false, 'reason', 'title'); end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) not between 3 and 12
    or exists (select 1 from jsonb_array_elements(p_items) e where jsonb_typeof(e) <> 'string' or length(btrim(e #>> '{}')) not between 1 and 140 or (e #>> '{}') ~ '[<>]')
    then return jsonb_build_object('ok', false, 'reason', 'items'); end if;
  if p_route not in ('video', 'project', 'in_person') then return jsonb_build_object('ok', false, 'reason', 'route'); end if;
  if p_route <> 'in_person' and (p_link is null or p_link !~ '^https?://' or length(p_link) > 500) then return jsonb_build_object('ok', false, 'reason', 'link'); end if;
  if p_hash is not null and p_hash !~ '^[0-9a-f]{64}$' then return jsonb_build_object('ok', false, 'reason', 'hash'); end if;
  if (select count(*) from public.skill_checks where owner = uid and checked_at is null and expires_at > now()) >= 20 then return jsonb_build_object('ok', false, 'reason', 'too many'); end if;
  insert into public.skill_checks (owner, title, items, route, link, hash)
  values (uid, t, p_items, p_route, case when p_route = 'in_person' then null else p_link end, case when p_route = 'in_person' then null else p_hash end)
  returning * into r;
  return jsonb_build_object('ok', true, 'id', r.id, 'token', r.token, 'expires_at', r.expires_at);
end $$;
revoke all on function public.skill_check_ask(text, jsonb, text, text, text) from public, anon;
grant execute on function public.skill_check_ask(text, jsonb, text, text, text) to authenticated;

-- ---------- the checker looks: the skill, never the learner ----------
create or replace function public.skill_check_view(p_token text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  r public.skill_checks;
begin
  if auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  select * into r from public.skill_checks where token = p_token;
  if not found or r.expires_at <= now() then return jsonb_build_object('ok', false, 'reason', 'expired'); end if;
  if r.checked_at is not null then return jsonb_build_object('ok', false, 'reason', 'done'); end if;
  return jsonb_build_object('ok', true, 'title', r.title, 'items', r.items, 'route', r.route, 'link', r.link, 'hash', r.hash, 'mine', r.owner = auth.uid());
end $$;
revoke all on function public.skill_check_view(text) from public, anon;
grant execute on function public.skill_check_view(text) to authenticated;

-- ---------- the checker confirms, item by item, under their own name ----------
create or replace function public.skill_check_confirm(p_token text, p_name text, p_role text, p_confirmed jsonb) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  nm text := left(btrim(regexp_replace(coalesce(p_name, ''), '[<>]', '', 'g')), 60);
  r public.skill_checks;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  select * into r from public.skill_checks where token = p_token for update;
  if not found or r.expires_at <= now() then return jsonb_build_object('ok', false, 'reason', 'expired'); end if;
  if r.checked_at is not null then return jsonb_build_object('ok', false, 'reason', 'done'); end if;
  if r.owner = uid then return jsonb_build_object('ok', false, 'reason', 'own'); end if;
  if length(nm) < 2 then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  if p_role not in ('peer', 'assessor') then return jsonb_build_object('ok', false, 'reason', 'role'); end if;
  if jsonb_typeof(p_confirmed) <> 'array' or jsonb_array_length(p_confirmed) <> jsonb_array_length(r.items)
    or exists (select 1 from jsonb_array_elements(p_confirmed) e where jsonb_typeof(e) <> 'boolean')
    then return jsonb_build_object('ok', false, 'reason', 'items'); end if;
  update public.skill_checks set checker = uid, checker_name = nm, checker_role = p_role, confirmed = p_confirmed, checked_at = now()
  where id = r.id;
  return jsonb_build_object('ok', true, 'all', not exists (select 1 from jsonb_array_elements(p_confirmed) e where e = 'false'::jsonb));
end $$;
revoke all on function public.skill_check_confirm(text, text, text, jsonb) from public, anon;
grant execute on function public.skill_check_confirm(text, text, text, jsonb) to authenticated;

-- ---------- the learner's own checks: the checker's name and role, never their account ----------
create or replace function public.skill_checks_mine() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'title', title, 'items', items, 'route', route, 'link', link, 'hash', hash,
    'made', created_at, 'expires_at', expires_at, 'token', case when checked_at is null and expires_at > now() then token end,
    'check', case when checked_at is null then null else jsonb_build_object('name', checker_name, 'role', checker_role, 'confirmed', confirmed, 'at', checked_at) end)
    order by created_at desc), '[]'::jsonb)
  from public.skill_checks where owner = auth.uid();
$$;
revoke all on function public.skill_checks_mine() from public, anon;
grant execute on function public.skill_checks_mine() to authenticated;

create or replace function public.skill_check_remove(p_id uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  delete from public.skill_checks where id = p_id and owner = auth.uid();
  return found;
end $$;
revoke all on function public.skill_check_remove(uuid) from public, anon;
grant execute on function public.skill_check_remove(uuid) to authenticated;
