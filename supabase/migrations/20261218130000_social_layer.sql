-- The optional social layer (docs/STRATEGY-BUILD-PLAN.md batch 8 and §3c; strategy minutes §18, §20, §22).
-- Run after 20261217120000_credentials.sql.
--
-- Solo is the default, not the fallback: nothing here exists for a learner until they switch social features on, and a
-- new social profile starts Anonymous (no name, no props in or out, nothing visible). People are only ever referred to
-- by a random public id, never a user id. There is no directory and no search: people connect through a one-time
-- Gradify ID token (24 hours or first use), with mutual consent and at most 10 requests waiting. Props are four effort
-- tags that the receiver sees for 48 hours, with no counts and no "who gave what" unless the giver chose to say. Circles
-- are 5 to 10 people with one shared bar that dissolves when the goal is met, and no individual numbers. Proof of Day
-- posts are seen only by connections, fade after 48 hours, and need 16+ and the community policy. Shield, on every
-- surface, hides something for good in one tap and silently flags it for moderators.
-- All writes go through the functions below; tables are read only through them too (no direct grants).

create table if not exists public.social_profiles (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  public_id text not null unique default substr(replace(gen_random_uuid()::text, '-', ''), 1, 16),
  display_name text not null default '' check (length(display_name) <= 30),
  mask jsonb not null default '{}'::jsonb check (jsonb_typeof(mask) = 'object' and pg_column_size(mask) <= 600),
  status text not null default 'closed' check (status in ('open', 'circle', 'closed')),
  mode text not null default 'anonymous' check (mode in ('anonymous', 'private_profile', 'selective', 'public')),
  rules jsonb not null default '{}'::jsonb check (jsonb_typeof(rules) = 'object' and pg_column_size(rules) <= 1000),
  age_ok boolean not null default false,
  policy_at timestamptz,
  updated_at timestamptz not null default now()
);
create table if not exists public.connect_tokens (
  token text primary key default replace(gen_random_uuid()::text, '-', ''),
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '24 hours',
  used_at timestamptz
);
create table if not exists public.connections (
  a uuid not null references auth.users (id) on delete cascade,
  b uuid not null references auth.users (id) on delete cascade,
  requested_by uuid not null references auth.users (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  accepted_at timestamptz,
  primary key (a, b),
  check (a < b)
);
create table if not exists public.social_blocks (
  user_id uuid not null references auth.users (id) on delete cascade,
  blocked uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, blocked)
);
create table if not exists public.props (
  id bigint generated always as identity primary key,
  giver uuid not null references auth.users (id) on delete cascade,
  receiver uuid not null references auth.users (id) on delete cascade,
  tag text not null check (tag in ('showed_up', 'kept_going', 'breakthrough', 'reset')),
  reveal boolean not null default false,
  day date not null default current_date,
  created_at timestamptz not null default now(),
  check (giver <> receiver)
);
create unique index if not exists props_once_a_day on public.props (giver, receiver, day);
create index if not exists props_receiver on public.props (receiver, created_at);
create table if not exists public.circles (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) between 2 and 40),
  goal text not null check (goal in ('study_days', 'sessions', 'packs')),
  target integer not null check (target between 3 and 1000),
  code text not null unique default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
  created_by uuid references auth.users (id) on delete set null,
  starts_at timestamptz not null default now(),
  ends_at timestamptz not null,
  dissolved_at timestamptz
);
create table if not exists public.circle_members (
  circle_id uuid not null references public.circles (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (circle_id, user_id)
);
create table if not exists public.proof_posts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  card text not null default 'learn' check (card ~ '^[a-z_]{2,20}$'),
  artifact jsonb not null check (jsonb_typeof(artifact) = 'object' and pg_column_size(artifact) <= 2000),
  photo text check (photo is null or (photo like 'data:image/jpeg;base64,%' and length(photo) <= 300000)),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists proof_posts_time on public.proof_posts (created_at);
create table if not exists public.shields (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('person', 'prop', 'post', 'circle')),
  ref text not null check (length(ref) <= 64),
  target uuid references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists shields_target on public.shields (kind, ref);

alter table public.social_profiles enable row level security;
alter table public.connect_tokens enable row level security;
alter table public.connections enable row level security;
alter table public.social_blocks enable row level security;
alter table public.props enable row level security;
alter table public.circles enable row level security;
alter table public.circle_members enable row level security;
alter table public.proof_posts enable row level security;
alter table public.shields enable row level security;
revoke all on table public.social_profiles from anon, authenticated;
revoke all on table public.connect_tokens from anon, authenticated;
revoke all on table public.connections from anon, authenticated;
revoke all on table public.social_blocks from anon, authenticated;
revoke all on table public.props from anon, authenticated;
revoke all on table public.circles from anon, authenticated;
revoke all on table public.circle_members from anon, authenticated;
revoke all on table public.proof_posts from anon, authenticated;
revoke all on table public.shields from anon, authenticated;

-- ---------- helpers (not callable by learners) ----------
create or replace function public.social_pair_blocked(x uuid, y uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.social_blocks where (user_id = x and blocked = y) or (user_id = y and blocked = x));
$$;
revoke all on function public.social_pair_blocked(uuid, uuid) from public, anon, authenticated;
create or replace function public.social_connected(x uuid, y uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.connections where a = least(x, y) and b = greatest(x, y) and status = 'accepted');
$$;
revoke all on function public.social_connected(uuid, uuid) from public, anon, authenticated;
create or replace function public.social_share_circle(x uuid, y uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.circle_members m1 join public.circle_members m2 on m1.circle_id = m2.circle_id
    join public.circles c on c.id = m1.circle_id where m1.user_id = x and m2.user_id = y and c.dissolved_at is null);
$$;
revoke all on function public.social_share_circle(uuid, uuid) from public, anon, authenticated;
create or replace function public.social_card(u uuid) returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', p.public_id, 'name', p.display_name, 'mask', p.mask) from public.social_profiles p where p.user_id = u;
$$;
revoke all on function public.social_card(uuid) from public, anon, authenticated;

-- ---------- the learner's own social profile ----------
create or replace function public.social_save(p_name text, p_mask jsonb, p_status text, p_mode text, p_rules jsonb, p_age_ok boolean, p_policy boolean) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  nm text := left(btrim(regexp_replace(coalesce(p_name, ''), '[<>]', '', 'g')), 30);
  r public.social_profiles;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if p_mode not in ('anonymous', 'private_profile', 'selective', 'public') or p_status not in ('open', 'circle', 'closed') then return jsonb_build_object('ok', false, 'reason', 'bad request'); end if;
  if p_mode <> 'anonymous' and length(nm) < 2 then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  if jsonb_typeof(coalesce(p_mask, '{}'::jsonb)) <> 'object' or jsonb_typeof(coalesce(p_rules, '{}'::jsonb)) <> 'object' then return jsonb_build_object('ok', false, 'reason', 'bad request'); end if;
  insert into public.social_profiles (user_id, display_name, mask, status, mode, rules, age_ok, policy_at)
  values (uid, nm, coalesce(p_mask, '{}'::jsonb), case when p_mode = 'anonymous' then 'closed' else p_status end, p_mode, coalesce(p_rules, '{}'::jsonb), coalesce(p_age_ok, false), case when p_policy then now() end)
  on conflict (user_id) do update set display_name = excluded.display_name, mask = excluded.mask, status = excluded.status, mode = excluded.mode,
    rules = excluded.rules, age_ok = public.social_profiles.age_ok or excluded.age_ok, policy_at = coalesce(public.social_profiles.policy_at, excluded.policy_at), updated_at = now()
  returning * into r;
  -- going Anonymous closes the door: unused ID tokens stop working
  if r.mode = 'anonymous' then update public.connect_tokens set used_at = now() where user_id = uid and used_at is null; end if;
  return jsonb_build_object('ok', true, 'id', r.public_id, 'mode', r.mode, 'status', r.status);
end $$;
revoke all on function public.social_save(text, jsonb, text, text, jsonb, boolean, boolean) from public, anon;
grant execute on function public.social_save(text, jsonb, text, text, jsonb, boolean, boolean) to authenticated;

create or replace function public.social_me() returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  r public.social_profiles;
begin
  select * into r from public.social_profiles where user_id = uid;
  if not found then return jsonb_build_object('ok', true, 'profile', null); end if;
  return jsonb_build_object('ok', true, 'profile', jsonb_build_object('id', r.public_id, 'name', r.display_name, 'mask', r.mask, 'status', r.status, 'mode', r.mode,
    'rules', r.rules, 'age_ok', r.age_ok, 'policy', r.policy_at is not null),
    'connections', (select count(*) from public.connections where (a = uid or b = uid) and status = 'accepted'),
    'incoming', (select count(*) from public.connections where (a = uid or b = uid) and status = 'pending' and requested_by <> uid));
end $$;
revoke all on function public.social_me() from public, anon;
grant execute on function public.social_me() to authenticated;

-- ---------- Gradify ID: a door, not a window ----------
create or replace function public.connect_token() returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  r public.social_profiles;
  t public.connect_tokens;
begin
  select * into r from public.social_profiles where user_id = uid;
  if not found or r.mode = 'anonymous' then return jsonb_build_object('ok', false, 'reason', 'anonymous'); end if;
  if r.status = 'closed' then return jsonb_build_object('ok', false, 'reason', 'closed'); end if;
  -- one live token at a time: a new one retires the old (a screenshot of an old QR code goes dead)
  update public.connect_tokens set used_at = now() where user_id = uid and used_at is null;
  insert into public.connect_tokens (user_id) values (uid) returning * into t;
  return jsonb_build_object('ok', true, 'token', t.token, 'expires_at', t.expires_at);
end $$;
revoke all on function public.connect_token() from public, anon;
grant execute on function public.connect_token() to authenticated;

-- what a token opens: the chosen name, the mask and whether they're open to connections. Nothing else, ever.
create or replace function public.connect_preview(p_token text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  t public.connect_tokens;
  r public.social_profiles;
begin
  select * into t from public.connect_tokens where token = p_token and used_at is null and expires_at > now();
  if not found then return jsonb_build_object('ok', false, 'reason', 'expired'); end if;
  select * into r from public.social_profiles where user_id = t.user_id;
  if not found or r.mode = 'anonymous' or r.status = 'closed' then return jsonb_build_object('ok', false, 'reason', 'expired'); end if;
  return jsonb_build_object('ok', true, 'name', r.display_name, 'mask', r.mask, 'status', r.status, 'mine', t.user_id = auth.uid());
end $$;
revoke all on function public.connect_preview(text) from public;
grant execute on function public.connect_preview(text) to anon, authenticated;

create or replace function public.connect_request(p_token text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  t public.connect_tokens;
  me public.social_profiles;
  them public.social_profiles;
begin
  select * into me from public.social_profiles where user_id = uid;
  if not found or me.mode = 'anonymous' then return jsonb_build_object('ok', false, 'reason', 'anonymous'); end if;
  select * into t from public.connect_tokens where token = p_token and used_at is null and expires_at > now() for update;
  if not found then return jsonb_build_object('ok', false, 'reason', 'expired'); end if;
  if t.user_id = uid then return jsonb_build_object('ok', false, 'reason', 'self'); end if;
  select * into them from public.social_profiles where user_id = t.user_id;
  if them.mode = 'anonymous' or them.status = 'closed' or (them.status = 'circle' and not public.social_share_circle(uid, t.user_id)) then return jsonb_build_object('ok', false, 'reason', 'closed'); end if;
  -- blocked either way: the same answer as an expired link, so a block is never revealed
  if public.social_pair_blocked(uid, t.user_id) then update public.connect_tokens set used_at = now() where token = p_token; return jsonb_build_object('ok', false, 'reason', 'expired'); end if;
  if (select count(*) from public.connections where requested_by = uid and status = 'pending') >= 10 then return jsonb_build_object('ok', false, 'reason', 'too many'); end if;
  update public.connect_tokens set used_at = now() where token = p_token;
  insert into public.connections (a, b, requested_by) values (least(uid, t.user_id), greatest(uid, t.user_id), uid) on conflict (a, b) do nothing;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.connect_request(text) from public, anon;
grant execute on function public.connect_request(text) to authenticated;

create or replace function public.connect_answer(p_id text, p_accept boolean) returns boolean language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  other uuid := (select user_id from public.social_profiles where public_id = p_id);
begin
  if uid is null or other is null then return false; end if;
  if p_accept then
    update public.connections set status = 'accepted', accepted_at = now() where a = least(uid, other) and b = greatest(uid, other) and status = 'pending' and requested_by = other;
  else
    delete from public.connections where a = least(uid, other) and b = greatest(uid, other) and status = 'pending' and requested_by = other;
  end if;
  return found;
end $$;
revoke all on function public.connect_answer(text, boolean) from public, anon;
grant execute on function public.connect_answer(text, boolean) to authenticated;

create or replace function public.connect_remove(p_id text) returns boolean language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  other uuid := (select user_id from public.social_profiles where public_id = p_id);
begin
  delete from public.connections where a = least(uid, other) and b = greatest(uid, other);
  return found;
end $$;
revoke all on function public.connect_remove(text) from public, anon;
grant execute on function public.connect_remove(text) to authenticated;

create or replace function public.my_connections() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(public.social_card(case when c.a = auth.uid() then c.b else c.a end)
      || jsonb_build_object('state', case when c.status = 'accepted' then 'connected' when c.requested_by = auth.uid() then 'outgoing' else 'incoming' end)
      order by c.status, c.created_at desc), '[]'::jsonb)
  from public.connections c where c.a = auth.uid() or c.b = auth.uid();
$$;
revoke all on function public.my_connections() from public, anon;
grant execute on function public.my_connections() to authenticated;

-- ---------- props: a quiet gift, not a score ----------
create or replace function public.give_prop(p_id text, p_tag text, p_reveal boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  me public.social_profiles;
  them public.social_profiles;
begin
  select * into me from public.social_profiles where user_id = uid;
  select * into them from public.social_profiles where public_id = p_id;
  if me.user_id is null or me.mode = 'anonymous' then return jsonb_build_object('ok', false, 'reason', 'anonymous'); end if;
  -- the same quiet "sent" whatever happens next: a giver never learns whether someone is anonymous or has blocked them
  if them.user_id is null or them.user_id = uid or them.mode = 'anonymous' or public.social_pair_blocked(uid, them.user_id)
    or not (public.social_connected(uid, them.user_id) or public.social_share_circle(uid, them.user_id)) then return jsonb_build_object('ok', true); end if;
  if p_tag not in ('showed_up', 'kept_going', 'breakthrough', 'reset') then return jsonb_build_object('ok', false, 'reason', 'bad request'); end if;
  insert into public.props (giver, receiver, tag, reveal) values (uid, them.user_id, p_tag, coalesce(p_reveal, false)) on conflict do nothing;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.give_prop(text, text, boolean) from public, anon;
grant execute on function public.give_prop(text, text, boolean) to authenticated;

-- what the receiver sees: the last 48 hours only, no totals, and who it's from only if they chose to say
create or replace function public.my_props() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'tag', p.tag, 'at', p.created_at, 'from', case when p.reveal then public.social_card(p.giver) end) order by p.created_at desc), '[]'::jsonb)
  from public.props p
  where p.receiver = auth.uid() and p.created_at > now() - interval '48 hours'
    and not public.social_pair_blocked(p.receiver, p.giver)
    and not exists (select 1 from public.shields s where s.user_id = auth.uid() and s.kind = 'prop' and s.ref = p.id::text);
$$;
revoke all on function public.my_props() from public, anon;
grant execute on function public.my_props() to authenticated;

-- ---------- circles: one shared bar, then it dissolves ----------
create or replace function public.circle_create(p_name text, p_goal text, p_target integer, p_days integer) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  c public.circles;
begin
  if not exists (select 1 from public.social_profiles where user_id = uid and mode <> 'anonymous') then return jsonb_build_object('ok', false, 'reason', 'anonymous'); end if;
  if (select count(*) from public.circle_members m join public.circles x on x.id = m.circle_id where m.user_id = uid and x.dissolved_at is null and x.ends_at > now()) >= 5 then return jsonb_build_object('ok', false, 'reason', 'too many'); end if;
  insert into public.circles (name, goal, target, created_by, ends_at) values (left(btrim(regexp_replace(p_name, '[<>]', '', 'g')), 40), p_goal, p_target, uid, now() + make_interval(days => greatest(1, least(coalesce(p_days, 7), 90))))
  returning * into c;
  insert into public.circle_members (circle_id, user_id) values (c.id, uid);
  return jsonb_build_object('ok', true, 'id', c.id, 'code', c.code);
end $$;
revoke all on function public.circle_create(text, text, integer, integer) from public, anon;
grant execute on function public.circle_create(text, text, integer, integer) to authenticated;

create or replace function public.circle_join(p_code text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  c public.circles;
begin
  if not exists (select 1 from public.social_profiles where user_id = uid and mode <> 'anonymous') then return jsonb_build_object('ok', false, 'reason', 'anonymous'); end if;
  select * into c from public.circles where code = upper(btrim(p_code)) and dissolved_at is null and ends_at > now() for update;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if exists (select 1 from public.circle_members m where m.circle_id = c.id and public.social_pair_blocked(uid, m.user_id)) then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if (select count(*) from public.circle_members where circle_id = c.id) >= 10 then return jsonb_build_object('ok', false, 'reason', 'full'); end if;
  insert into public.circle_members (circle_id, user_id) values (c.id, uid) on conflict do nothing;
  return jsonb_build_object('ok', true, 'id', c.id);
end $$;
revoke all on function public.circle_join(text) from public, anon;
grant execute on function public.circle_join(text) to authenticated;

-- the circle's total since it started (members' own learning, counted together), never anyone's share but yours.
-- When the total reaches the target, the circle dissolves.
create or replace function public.circle_view(p_id uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  c public.circles;
  total integer;
  mine integer;
begin
  select * into c from public.circles where id = p_id;
  if not found or not exists (select 1 from public.circle_members where circle_id = p_id and user_id = uid) then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  with m as (select user_id, greatest(joined_at, c.starts_at) as since from public.circle_members where circle_id = p_id),
  counted as (
    select m.user_id, case c.goal
      when 'study_days' then (select count(distinct (a.at at time zone 'Europe/London')::date) from public.activity a where a.user_id = m.user_id and a.at >= m.since and a.at < least(c.ends_at, coalesce(c.dissolved_at, c.ends_at)))
      when 'sessions' then (select count(*) from public.activity a where a.user_id = m.user_id and a.kind = 'session' and coalesce((a.detail ->> 'practice')::boolean, false) = false and a.at >= m.since and a.at < least(c.ends_at, coalesce(c.dissolved_at, c.ends_at)))
      else (select count(*) from public.documents d where d.user_id = m.user_id and d.created_at >= m.since and d.created_at < least(c.ends_at, coalesce(c.dissolved_at, c.ends_at))) end as n
    from m)
  select coalesce(sum(n), 0), coalesce(sum(n) filter (where user_id = uid), 0) into total, mine from counted;
  if c.dissolved_at is null and total >= c.target then update public.circles set dissolved_at = now() where id = p_id returning * into c; end if;
  return jsonb_build_object('ok', true, 'id', c.id, 'name', c.name, 'goal', c.goal, 'target', c.target, 'total', total, 'mine', mine, 'code', c.code,
    'ends_at', c.ends_at, 'dissolved_at', c.dissolved_at,
    'members', (select coalesce(jsonb_agg(public.social_card(m.user_id) order by m.joined_at), '[]'::jsonb) from public.circle_members m where m.circle_id = p_id
      and not public.social_pair_blocked(uid, m.user_id)));
end $$;
revoke all on function public.circle_view(uuid) from public, anon;
grant execute on function public.circle_view(uuid) to authenticated;

create or replace function public.my_circles() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'goal', c.goal, 'target', c.target, 'ends_at', c.ends_at, 'dissolved_at', c.dissolved_at,
      'members', (select count(*) from public.circle_members x where x.circle_id = c.id)) order by c.starts_at desc), '[]'::jsonb)
  from public.circles c join public.circle_members m on m.circle_id = c.id
  where m.user_id = auth.uid() and (c.dissolved_at is null or c.dissolved_at > now() - interval '14 days') and c.ends_at > now() - interval '14 days';
$$;
revoke all on function public.my_circles() from public, anon;
grant execute on function public.my_circles() to authenticated;

create or replace function public.circle_leave(p_id uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  delete from public.circle_members where circle_id = p_id and user_id = auth.uid();
  return found;
end $$;
revoke all on function public.circle_leave(uuid) from public, anon;
grant execute on function public.circle_leave(uuid) to authenticated;

-- ---------- Proof of Day: the artifact is the content, the photo is the context ----------
create or replace function public.proof_post(p_card text, p_artifact jsonb, p_photo text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  me public.social_profiles;
  id_ bigint;
begin
  select * into me from public.social_profiles where user_id = uid;
  if me.user_id is null or me.mode in ('anonymous', 'private_profile') then return jsonb_build_object('ok', false, 'reason', 'mode'); end if;
  if not me.age_ok or me.policy_at is null then return jsonb_build_object('ok', false, 'reason', 'policy'); end if;
  -- Selective Sharing: only cards the learner shares with connections
  if me.mode = 'selective' and coalesce(me.rules ->> p_card, 'private') <> 'connections' then return jsonb_build_object('ok', false, 'reason', 'private card'); end if;
  if (select count(*) from public.proof_posts where user_id = uid and created_at > now() - interval '24 hours') >= 3 then return jsonb_build_object('ok', false, 'reason', 'too many'); end if;
  if p_photo is not null and (p_photo not like 'data:image/jpeg;base64,%' or length(p_photo) > 300000) then return jsonb_build_object('ok', false, 'reason', 'photo'); end if;
  insert into public.proof_posts (user_id, card, artifact, photo) values (uid, p_card, p_artifact, p_photo) returning id into id_;
  return jsonb_build_object('ok', true, 'id', id_);
end $$;
revoke all on function public.proof_post(text, jsonb, text) from public, anon;
grant execute on function public.proof_post(text, jsonb, text) to authenticated;

-- connections only, the last 48 hours, nothing the viewer has shielded, nobody blocked either way
create or replace function public.proof_feed() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(public.social_card(p.user_id) || jsonb_build_object('post', p.id, 'card', p.card, 'artifact', p.artifact, 'photo', p.photo, 'at', p.created_at, 'mine', p.user_id = auth.uid())
      order by p.created_at desc), '[]'::jsonb)
  from public.proof_posts p
  where p.created_at > now() - interval '48 hours' and not p.hidden
    and (p.user_id = auth.uid() or (public.social_connected(auth.uid(), p.user_id) and not public.social_pair_blocked(auth.uid(), p.user_id)))
    and not exists (select 1 from public.shields s where s.user_id = auth.uid() and s.kind = 'post' and s.ref = p.id::text);
$$;
revoke all on function public.proof_feed() from public, anon;
grant execute on function public.proof_feed() to authenticated;

create or replace function public.proof_delete(p_id bigint) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  delete from public.proof_posts where id = p_id and user_id = auth.uid();
  return found;
end $$;
revoke all on function public.proof_delete(bigint) from public, anon;
grant execute on function public.proof_delete(bigint) to authenticated;

-- ---------- Shield: hidden for good in one tap, and a silent flag for moderators ----------
create or replace function public.shield(p_kind text, p_ref text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  who uuid;
begin
  if uid is null or p_kind not in ('person', 'prop', 'post', 'circle') then return jsonb_build_object('ok', false); end if;
  who := case p_kind
    when 'person' then (select user_id from public.social_profiles where public_id = p_ref)
    when 'prop' then (select giver from public.props where id::text = p_ref and receiver = uid)
    when 'post' then (select user_id from public.proof_posts where id::text = p_ref)
    else null end;
  insert into public.shields (user_id, kind, ref, target) values (uid, p_kind, left(p_ref, 64), who);
  -- a person (or whoever sent a prop) is blocked both ways: no requests, props, posts or shared circles between you
  if who is not null and who <> uid and p_kind in ('person', 'prop') then
    insert into public.social_blocks (user_id, blocked) values (uid, who) on conflict do nothing;
    delete from public.connections where a = least(uid, who) and b = greatest(uid, who);
  end if;
  if p_kind = 'circle' then delete from public.circle_members where circle_id::text = p_ref and user_id = uid; end if;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.shield(text, text) from public, anon;
grant execute on function public.shield(text, text) to authenticated;

-- for moderators (the library moderators): what's been shielded, most-shielded first, with the post itself when it is one
create or replace function public.social_flags() returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not exists (select 1 from public.library_moderators where user_id = auth.uid()) then return jsonb_build_object('ok', false); end if;
  return jsonb_build_object('ok', true, 'flags', (select coalesce(jsonb_agg(f order by f.n desc, f.last desc), '[]'::jsonb) from (
    select s.kind, s.ref, count(*) as n, max(s.created_at) as last, (select jsonb_build_object('artifact', p.artifact, 'photo', p.photo is not null, 'hidden', p.hidden) from public.proof_posts p where s.kind = 'post' and p.id::text = s.ref) as post
    from public.shields s where s.created_at > now() - interval '30 days' group by s.kind, s.ref limit 200) f));
end $$;
revoke all on function public.social_flags() from public, anon;
grant execute on function public.social_flags() to authenticated;

create or replace function public.moderate_proof_post(p_id bigint, p_hide boolean) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  if not exists (select 1 from public.library_moderators where user_id = auth.uid()) then return false; end if;
  update public.proof_posts set hidden = p_hide where id = p_id;
  return found;
end $$;
revoke all on function public.moderate_proof_post(bigint, boolean) from public, anon;
grant execute on function public.moderate_proof_post(bigint, boolean) to authenticated;
