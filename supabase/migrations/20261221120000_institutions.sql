-- Institutions (docs/strategy/ROADMAP.md §12, packets P38 and P39; strategy minutes "the institution is a guest in the
-- user's wallet", rule R09). Run after 20261218120000_social_layer.sql.
--
-- A school, college or employer owns Card Templates (a title, what counts as done, an optional due date, and for
-- compliance training how many months it stays valid). It assigns them to members. A learner becomes a member only by
-- entering a one-time invite code and saying yes (consent), and accepts or declines each card on its own.
--
-- Per-card access: an admin sees ONLY each member's chosen name, the cards the institution assigned, each card's
-- status and a timestamp, plus the one artifact the learner chose to submit for that card (and can withdraw). Never
-- any other card, study data, evidence, email or user id: an admin only ever sees a membership id.
--
-- The learner's record is theirs: each assigned card is copied into work_cards (title, what counts as done, the
-- institution's name), owned by the learner. When they leave (or are removed, or the institution is deleted), the
-- institution's access ends at once and the learner keeps every card they accepted or completed.
--
-- All tables are read and written only through the security-definer functions below (no direct grants).
-- JuniorGradify accounts can't join an institution. Billing, seats and contracts are not here: they are behind a flag
-- that starts off (kit/institution/rules.js CONTRACTS_ON; docs/strategy/BACKWARDS.md).

create table if not exists public.institutions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) between 2 and 80),
  kind text not null check (kind in ('school', 'college', 'university', 'employer', 'other')),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
create table if not exists public.institution_admins (
  institution_id uuid not null references public.institutions (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (institution_id, user_id)
);
create table if not exists public.institution_invites (
  code text primary key default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10)),
  institution_id uuid not null references public.institutions (id) on delete cascade,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '14 days',
  used_at timestamptz
);
create index if not exists institution_invites_inst on public.institution_invites (institution_id, used_at);
create table if not exists public.institution_members (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.institutions (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  display_name text not null check (length(btrim(display_name)) between 1 and 60),
  joined_at timestamptz not null default now(),
  left_at timestamptz
);
create unique index if not exists institution_members_live on public.institution_members (institution_id, user_id) where left_at is null;
create index if not exists institution_members_user on public.institution_members (user_id);
create table if not exists public.card_templates (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.institutions (id) on delete cascade,
  title text not null check (length(btrim(title)) between 2 and 80),
  done_rule text not null check (length(btrim(done_rule)) between 2 and 400),
  due_date date,
  kind text not null default 'task' check (kind in ('task', 'compliance')),
  valid_months integer check (valid_months is null or valid_months between 1 and 120),
  created_at timestamptz not null default now(),
  check (kind = 'compliance' or valid_months is null)
);
create index if not exists card_templates_inst on public.card_templates (institution_id);
-- the learner's own record of an assigned card: theirs to keep after the institution's access ends
create table if not exists public.work_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  member_id uuid references public.institution_members (id) on delete set null,
  institution_id uuid references public.institutions (id) on delete set null,
  template_id uuid references public.card_templates (id) on delete set null,
  institution_name text not null,
  title text not null,
  done_rule text not null,
  due_date date,
  kind text not null default 'task' check (kind in ('task', 'compliance')),
  valid_months integer,
  status text not null default 'offered' check (status in ('offered', 'accepted', 'declined', 'done')),
  assigned_at timestamptz not null default now(),
  answered_at timestamptz,
  completed_at timestamptz,
  expires_on date,
  artifact jsonb check (artifact is null or (jsonb_typeof(artifact) = 'object' and pg_column_size(artifact) <= 4000)),
  shared boolean not null default false,
  released_at timestamptz
);
create index if not exists work_cards_user on public.work_cards (user_id);
create index if not exists work_cards_member on public.work_cards (member_id) where released_at is null;

alter table public.institutions enable row level security;
alter table public.institution_admins enable row level security;
alter table public.institution_invites enable row level security;
alter table public.institution_members enable row level security;
alter table public.card_templates enable row level security;
alter table public.work_cards enable row level security;
revoke all on table public.institutions from anon, authenticated;
revoke all on table public.institution_admins from anon, authenticated;
revoke all on table public.institution_invites from anon, authenticated;
revoke all on table public.institution_members from anon, authenticated;
revoke all on table public.card_templates from anon, authenticated;
revoke all on table public.work_cards from anon, authenticated;

-- ---------- helpers (not callable by anyone signed in) ----------
create or replace function public.inst_is_admin(p_inst uuid, p_uid uuid) returns boolean language sql stable security definer set search_path = public as $$
  select p_uid is not null and exists (select 1 from public.institution_admins where institution_id = p_inst and user_id = p_uid);
$$;
revoke all on function public.inst_is_admin(uuid, uuid) from public, anon, authenticated;
create or replace function public.inst_clean(p text, n integer) returns text language sql immutable as $$
  select left(btrim(regexp_replace(coalesce(p, ''), '[<>]', '', 'g')), n);
$$;
revoke all on function public.inst_clean(text, integer) from public, anon, authenticated;
-- ---------- the admin side (the web-only admin page, institution.html) ----------
create or replace function public.institution_create(p_name text, p_kind text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  nm text := public.inst_clean(p_name, 80);
  i public.institutions;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if length(nm) < 2 then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  if p_kind not in ('school', 'college', 'university', 'employer', 'other') then return jsonb_build_object('ok', false, 'reason', 'bad request'); end if;
  if (select count(*) from public.institution_admins where user_id = uid) >= 5 then return jsonb_build_object('ok', false, 'reason', 'too many'); end if;
  insert into public.institutions (name, kind, created_by) values (nm, p_kind, uid) returning * into i;
  insert into public.institution_admins (institution_id, user_id) values (i.id, uid);
  return jsonb_build_object('ok', true, 'id', i.id, 'name', i.name, 'kind', i.kind);
end $$;
revoke all on function public.institution_create(text, text) from public, anon;
grant execute on function public.institution_create(text, text) to authenticated;

create or replace function public.my_admin_institutions() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', i.id, 'name', i.name, 'kind', i.kind) order by i.created_at), '[]'::jsonb)
  from public.institutions i join public.institution_admins a on a.institution_id = i.id where a.user_id = auth.uid();
$$;
revoke all on function public.my_admin_institutions() from public, anon;
grant execute on function public.my_admin_institutions() to authenticated;

-- a one-time code, for one person, for 14 days
create or replace function public.institution_invite(p_inst uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  t public.institution_invites;
begin
  if not public.inst_is_admin(p_inst, auth.uid()) then return jsonb_build_object('ok', false, 'reason', 'forbidden'); end if;
  if (select count(*) from public.institution_invites where institution_id = p_inst and used_at is null and expires_at > now()) >= 200 then return jsonb_build_object('ok', false, 'reason', 'too many'); end if;
  insert into public.institution_invites (institution_id, created_by) values (p_inst, auth.uid()) returning * into t;
  return jsonb_build_object('ok', true, 'code', t.code, 'expires_at', t.expires_at);
end $$;
revoke all on function public.institution_invite(uuid) from public, anon;
grant execute on function public.institution_invite(uuid) to authenticated;

create or replace function public.template_create(p_inst uuid, p_title text, p_done text, p_due date, p_kind text, p_valid_months integer) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare
  t public.card_templates;
  ti text := public.inst_clean(p_title, 80);
  dr text := public.inst_clean(p_done, 400);
begin
  if not public.inst_is_admin(p_inst, auth.uid()) then return jsonb_build_object('ok', false, 'reason', 'forbidden'); end if;
  if length(ti) < 2 then return jsonb_build_object('ok', false, 'reason', 'title'); end if;
  if length(dr) < 2 then return jsonb_build_object('ok', false, 'reason', 'done rule'); end if;
  if coalesce(p_kind, 'task') not in ('task', 'compliance') then return jsonb_build_object('ok', false, 'reason', 'bad request'); end if;
  if p_kind = 'compliance' and (p_valid_months is null or p_valid_months not between 1 and 120) then return jsonb_build_object('ok', false, 'reason', 'valid months'); end if;
  if (select count(*) from public.card_templates where institution_id = p_inst) >= 200 then return jsonb_build_object('ok', false, 'reason', 'too many'); end if;
  insert into public.card_templates (institution_id, title, done_rule, due_date, kind, valid_months)
  values (p_inst, ti, dr, p_due, coalesce(p_kind, 'task'), case when p_kind = 'compliance' then p_valid_months end) returning * into t;
  return jsonb_build_object('ok', true, 'id', t.id);
end $$;
revoke all on function public.template_create(uuid, text, text, date, text, integer) from public, anon;
grant execute on function public.template_create(uuid, text, text, date, text, integer) to authenticated;

-- assign a template to one member, or to every current member when p_member is null. A member who already has the
-- card open (offered or accepted) isn't given it twice; a completed compliance card can be assigned again to renew.
create or replace function public.card_assign(p_template uuid, p_member uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  t public.card_templates;
  i public.institutions;
  n integer;
begin
  select * into t from public.card_templates where id = p_template;
  if not found or not public.inst_is_admin(t.institution_id, auth.uid()) then return jsonb_build_object('ok', false, 'reason', 'forbidden'); end if;
  select * into i from public.institutions where id = t.institution_id;
  insert into public.work_cards (user_id, member_id, institution_id, template_id, institution_name, title, done_rule, due_date, kind, valid_months)
  select m.user_id, m.id, i.id, t.id, i.name, t.title, t.done_rule, t.due_date, t.kind, t.valid_months
  from public.institution_members m
  where m.institution_id = t.institution_id and m.left_at is null and (p_member is null or m.id = p_member)
    and not exists (select 1 from public.work_cards w where w.member_id = m.id and w.template_id = t.id and w.released_at is null and w.status in ('offered', 'accepted'));
  get diagnostics n = row_count;
  if p_member is not null and n = 0 and not exists (select 1 from public.institution_members where id = p_member and institution_id = t.institution_id and left_at is null) then
    return jsonb_build_object('ok', false, 'reason', 'missing');
  end if;
  return jsonb_build_object('ok', true, 'assigned', n);
end $$;
revoke all on function public.card_assign(uuid, uuid) from public, anon;
grant execute on function public.card_assign(uuid, uuid) to authenticated;

-- the dashboard: members (membership id and chosen name only), templates, and per card exactly name, card, status,
-- timestamp, and the artifact the learner chose to submit. Nothing from a member who has left.
create or replace function public.institution_dashboard(p_inst uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  i public.institutions;
begin
  if not public.inst_is_admin(p_inst, auth.uid()) then return jsonb_build_object('ok', false, 'reason', 'forbidden'); end if;
  select * into i from public.institutions where id = p_inst;
  return jsonb_build_object('ok', true,
    'institution', jsonb_build_object('id', i.id, 'name', i.name, 'kind', i.kind),
    'members', coalesce((select jsonb_agg(jsonb_build_object('id', m.id, 'name', m.display_name, 'joined_at', m.joined_at) order by m.display_name)
      from public.institution_members m where m.institution_id = p_inst and m.left_at is null), '[]'::jsonb),
    'templates', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'done_rule', t.done_rule, 'due_date', t.due_date, 'kind', t.kind, 'valid_months', t.valid_months) order by t.created_at)
      from public.card_templates t where t.institution_id = p_inst), '[]'::jsonb),
    -- per card, exactly: the member's chosen name, the card, its status and a timestamp, and the artifact only when
    -- the learner chose to submit it
    'cards', coalesce((select jsonb_agg(jsonb_build_object(
        'id', w.id, 'member', w.member_id, 'name', m.display_name, 'card', w.title,
        'status', case when w.status = 'done' and w.expires_on is not null and w.expires_on < current_date then 'expired' else w.status end,
        'at', coalesce(w.completed_at, w.answered_at, w.assigned_at),
        'valid_until', case when w.status = 'done' then w.expires_on end,
        'artifact', case when w.status = 'done' and w.shared then w.artifact end) order by m.display_name, w.assigned_at)
      from public.work_cards w join public.institution_members m on m.id = w.member_id
      where w.institution_id = p_inst and w.released_at is null and m.left_at is null), '[]'::jsonb),
    'invites_open', (select count(*) from public.institution_invites where institution_id = p_inst and used_at is null and expires_at > now()));
end $$;
revoke all on function public.institution_dashboard(uuid) from public, anon;
grant execute on function public.institution_dashboard(uuid) to authenticated;

-- an admin ends a membership: the institution's access ends, the learner keeps their cards
create or replace function public.institution_remove(p_member uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  m public.institution_members;
begin
  select * into m from public.institution_members where id = p_member and left_at is null;
  if not found or not public.inst_is_admin(m.institution_id, auth.uid()) then return jsonb_build_object('ok', false, 'reason', 'forbidden'); end if;
  update public.institution_members set left_at = now() where id = m.id;
  update public.work_cards set released_at = now(), shared = false where member_id = m.id and released_at is null;
  delete from public.work_cards where member_id = m.id and status = 'offered';
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.institution_remove(uuid) from public, anon;
grant execute on function public.institution_remove(uuid) to authenticated;

-- ---------- the learner side (#/work in the app) ----------
-- what a code opens before saying yes: the institution's name and kind. Nothing about anyone else.
create or replace function public.institution_preview(p_code text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare
  t public.institution_invites;
  i public.institutions;
begin
  if auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  select * into t from public.institution_invites where code = upper(btrim(coalesce(p_code, ''))) and used_at is null and expires_at > now();
  if not found then return jsonb_build_object('ok', false, 'reason', 'expired'); end if;
  select * into i from public.institutions where id = t.institution_id;
  return jsonb_build_object('ok', true, 'name', i.name, 'kind', i.kind,
    'member', exists (select 1 from public.institution_members where institution_id = i.id and user_id = auth.uid() and left_at is null));
end $$;
revoke all on function public.institution_preview(text) from public, anon;
grant execute on function public.institution_preview(text) to authenticated;

-- joining needs the learner's yes (p_consent) and the name they choose to show. The code is spent on first use.
create or replace function public.institution_join(p_code text, p_name text, p_consent boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  nm text := public.inst_clean(p_name, 60);
  t public.institution_invites;
  m public.institution_members;
begin
  if uid is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if coalesce(p_consent, false) is not true then return jsonb_build_object('ok', false, 'reason', 'consent'); end if;
  if exists (select 1 from public.profiles where id = uid and site = 'JuniorGradify') then return jsonb_build_object('ok', false, 'reason', 'junior'); end if;
  if length(nm) < 1 then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  select * into t from public.institution_invites where code = upper(btrim(coalesce(p_code, ''))) and used_at is null and expires_at > now() for update;
  if not found then return jsonb_build_object('ok', false, 'reason', 'expired'); end if;
  if exists (select 1 from public.institution_members where institution_id = t.institution_id and user_id = uid and left_at is null) then
    return jsonb_build_object('ok', false, 'reason', 'already');
  end if;
  if (select count(*) from public.institution_members where user_id = uid and left_at is null) >= 10 then return jsonb_build_object('ok', false, 'reason', 'too many'); end if;
  update public.institution_invites set used_at = now() where code = t.code;
  insert into public.institution_members (institution_id, user_id, display_name) values (t.institution_id, uid, nm) returning * into m;
  return jsonb_build_object('ok', true, 'id', t.institution_id);
end $$;
revoke all on function public.institution_join(text, text, boolean) from public, anon;
grant execute on function public.institution_join(text, text, boolean) to authenticated;

-- the institutions the learner belongs to (or left). Never anyone else in them.
create or replace function public.my_institutions() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', i.id, 'name', i.name, 'kind', i.kind, 'shown_as', m.display_name, 'joined_at', m.joined_at, 'left_at', m.left_at)
    order by m.left_at nulls first, m.joined_at desc), '[]'::jsonb)
  from public.institution_members m join public.institutions i on i.id = m.institution_id where m.user_id = auth.uid();
$$;
revoke all on function public.my_institutions() from public, anon;
grant execute on function public.my_institutions() to authenticated;

-- the learner's own record, including cards from institutions they've left (marked: the institution can't see them)
create or replace function public.my_work_cards() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', w.id, 'institution', w.institution_name, 'title', w.title, 'done_rule', w.done_rule,
    'due_date', w.due_date, 'kind', w.kind, 'valid_months', w.valid_months, 'status', w.status, 'assigned_at', w.assigned_at,
    'answered_at', w.answered_at, 'completed_at', w.completed_at, 'expires_on', w.expires_on, 'artifact', w.artifact, 'shared', w.shared,
    'visible_to_institution', w.released_at is null and w.institution_id is not null) order by w.assigned_at desc), '[]'::jsonb)
  from public.work_cards w where w.user_id = auth.uid();
$$;
revoke all on function public.my_work_cards() from public, anon;
grant execute on function public.my_work_cards() to authenticated;

create or replace function public.work_card_answer(p_id uuid, p_accept boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  update public.work_cards set status = case when p_accept then 'accepted' else 'declined' end, answered_at = now()
  where id = p_id and user_id = auth.uid() and status in ('offered', 'declined') and released_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.work_card_answer(uuid, boolean) from public, anon;
grant execute on function public.work_card_answer(uuid, boolean) to authenticated;

-- done: the learner's artifact (what they choose), and whether to submit it to the institution. A compliance card
-- stays valid for its months from today.
create or replace function public.work_card_complete(p_id uuid, p_artifact jsonb, p_share boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  w public.work_cards;
begin
  if p_artifact is not null and (jsonb_typeof(p_artifact) <> 'object' or pg_column_size(p_artifact) > 4000) then return jsonb_build_object('ok', false, 'reason', 'bad request'); end if;
  select * into w from public.work_cards where id = p_id and user_id = auth.uid() for update;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if w.status not in ('accepted', 'done') then return jsonb_build_object('ok', false, 'reason', 'not accepted'); end if;
  update public.work_cards set status = 'done', completed_at = now(), artifact = p_artifact,
    shared = coalesce(p_share, false) and p_artifact is not null and released_at is null,
    expires_on = case when kind = 'compliance' and valid_months is not null then (current_date + make_interval(months => valid_months))::date end
  where id = w.id returning * into w;
  return jsonb_build_object('ok', true, 'expires_on', w.expires_on);
end $$;
revoke all on function public.work_card_complete(uuid, jsonb, boolean) from public, anon;
grant execute on function public.work_card_complete(uuid, jsonb, boolean) to authenticated;

-- the learner can withdraw (or submit) the artifact at any time: what the institution sees stays their choice
create or replace function public.work_card_share(p_id uuid, p_share boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  update public.work_cards set shared = coalesce(p_share, false) and artifact is not null and released_at is null
  where id = p_id and user_id = auth.uid() and status = 'done';
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.work_card_share(uuid, boolean) from public, anon;
grant execute on function public.work_card_share(uuid, boolean) to authenticated;

-- leaving: the institution's access ends at once; cards the learner never accepted go, the rest stay theirs
create or replace function public.institution_leave(p_inst uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  m public.institution_members;
begin
  select * into m from public.institution_members where institution_id = p_inst and user_id = auth.uid() and left_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  update public.institution_members set left_at = now() where id = m.id;
  update public.work_cards set released_at = now(), shared = false where member_id = m.id and released_at is null;
  delete from public.work_cards where member_id = m.id and status = 'offered';
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.institution_leave(uuid) from public, anon;
grant execute on function public.institution_leave(uuid) to authenticated;
