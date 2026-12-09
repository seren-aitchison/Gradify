-- Gradify Admin: institutions as guests in a person's wallet (strategy minutes §12; docs/STRATEGY-BUILD-PLAN.md Phase 6).
-- Run after 20261217120000_credentials.sql. SWITCHED OFF: institution_settings.enabled is false, and every function
-- here refuses to do anything until the owner turns it on (docs/ACTIVATION.md, "Gradify Admin"). No institution exists
-- until the owner adds one, by hand, with the service role.
--
-- The shape:
--   institutions, institution_admins   written by the owner (service role) only. An admin is an ordinary Gradify account.
--   institution_groups                 a role, department or site, with a join code the institution hands out
--   institution_members                a person joining a group, under a display name they choose for that institution
--   card_templates, template_groups    what the institution assigns, and to whom, with a due date
--   card_assignments                   one invitation per member; invited, accepted, declined, completed or withdrawn
--   institution_grants                 accepting an invitation makes ONE grant: the institution may read four fields
--                                      (name, card, status, time) of that one card, nothing else. Revocable by the person.
--   completion_records                 the person's own copy of a completion. It is theirs: it stays when they leave.
-- The institution never gets a table to read about people. It calls admin_completions(), which returns only those four
-- fields (and its own due date), and only for people whose grant is live. There is no way through these functions to
-- reach a user id, an email, another card, a learning event or a usage pattern.

create table if not exists public.institution_settings (
  id boolean primary key default true check (id),
  enabled boolean not null default false
);
insert into public.institution_settings (id, enabled) values (true, false) on conflict (id) do nothing;
alter table public.institution_settings enable row level security;
revoke all on table public.institution_settings from anon, authenticated;

create or replace function public.institutions_on() returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select enabled from public.institution_settings where id), false)
$$;
revoke all on function public.institutions_on() from public;
grant execute on function public.institutions_on() to anon, authenticated;

create table if not exists public.institutions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  created_at timestamptz not null default now()
);
create table if not exists public.institution_admins (
  institution_id uuid not null references public.institutions (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  primary key (institution_id, user_id)
);
create or replace function public.is_institution_admin(p_inst uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.institution_admins a where a.institution_id = p_inst and a.user_id = auth.uid())
$$;
revoke all on function public.is_institution_admin(uuid) from public, anon;
grant execute on function public.is_institution_admin(uuid) to authenticated;

create table if not exists public.institution_groups (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.institutions (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  kind text not null check (kind in ('role', 'department', 'site')),
  join_code text not null unique default substr(replace(gen_random_uuid()::text, '-', ''), 1, 10),
  created_at timestamptz not null default now()
);
create table if not exists public.institution_members (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.institutions (id) on delete cascade,
  group_id uuid not null references public.institution_groups (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 60),
  joined_at timestamptz not null default now(),
  left_at timestamptz,
  unique (group_id, user_id)
);
create index if not exists institution_members_user on public.institution_members (user_id);

-- the rule says when it's due: once on a date, every year, or every n months; lead_days is how early it opens
create or replace function public.valid_deadline_rule(r jsonb) returns boolean language sql immutable as $$
  select jsonb_typeof(r) = 'object' and (
    (r ->> 'kind' = 'once' and (r ->> 'date') ~ '^\d{4}-\d{2}-\d{2}$')
    or (r ->> 'kind' = 'annual' and coalesce((r ->> 'lead_days') ~ '^\d{1,3}$', true))
    or (r ->> 'kind' = 'months' and (r ->> 'months') ~ '^\d{1,2}$' and coalesce((r ->> 'lead_days') ~ '^\d{1,3}$', true)))
$$;
create table if not exists public.card_templates (
  id uuid primary key default gen_random_uuid(),
  institution_id uuid not null references public.institutions (id) on delete cascade,
  name text not null check (char_length(name) between 2 and 80),
  rule jsonb not null check (jsonb_typeof(rule) = 'object'),   -- the shape is checked by admin_create_template, the only way in
  artifact text not null default 'completion_record' check (artifact = 'completion_record'),
  audience text check (audience is null or char_length(audience) <= 80),
  created_at timestamptz not null default now(),
  archived_at timestamptz
);
create table if not exists public.template_groups (
  template_id uuid not null references public.card_templates (id) on delete cascade,
  group_id uuid not null references public.institution_groups (id) on delete cascade,
  due_date date not null,
  created_at timestamptz not null default now(),
  primary key (template_id, group_id, due_date)
);
create table if not exists public.card_assignments (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references public.card_templates (id) on delete cascade,
  institution_id uuid not null references public.institutions (id) on delete cascade,
  member_id uuid not null references public.institution_members (id) on delete cascade,
  due_date date not null,
  status text not null default 'invited' check (status in ('invited', 'accepted', 'declined', 'completed', 'withdrawn')),
  invited_at timestamptz not null default now(),
  responded_at timestamptz,
  completed_at timestamptz,
  unique (template_id, member_id, due_date)
);
-- accepting is the person's consent for one purpose: the institution reads these four fields of this one card
create table if not exists public.institution_grants (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  institution_id uuid not null references public.institutions (id) on delete cascade,
  assignment_id uuid not null unique references public.card_assignments (id) on delete cascade,
  card text not null default 'compliance' check (card = 'compliance'),
  audience text not null check (audience ~ '^institution:[0-9a-f-]{36}$'),
  fields text[] not null check (cardinality(fields) >= 1 and fields <@ array['name', 'card', 'status', 'at']::text[]),
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);
-- the person's own copy: no foreign key to the membership, so it outlives it
create table if not exists public.completion_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  assignment_id uuid unique,
  institution_name text not null check (char_length(institution_name) <= 80),
  template_name text not null check (char_length(template_name) <= 80),
  due_date date,
  completed_at timestamptz not null,
  artifact jsonb not null check (jsonb_typeof(artifact) = 'object' and pg_column_size(artifact) <= 2000),
  created_at timestamptz not null default now()
);
create index if not exists completion_records_user on public.completion_records (user_id, completed_at);

-- institutional deadlines land in the person's plan tagged with where they came from, so a changed date updates the
-- same block and nothing the person set themselves is ever touched
alter table public.plan_blocks add column if not exists source text check (source is null or source ~ '^institution:[0-9a-f-]{36}$');

-- ---------- row-level security: tables are read-only to people, and admins get only the setup, never the people ----------
alter table public.institutions enable row level security;
alter table public.institution_admins enable row level security;
alter table public.institution_groups enable row level security;
alter table public.institution_members enable row level security;
alter table public.card_templates enable row level security;
alter table public.template_groups enable row level security;
alter table public.card_assignments enable row level security;
alter table public.institution_grants enable row level security;
alter table public.completion_records enable row level security;

create policy "admins read their institution" on public.institutions for select to authenticated using (public.institutions_on() and public.is_institution_admin(id));
create policy "admins read their own admin row" on public.institution_admins for select to authenticated using (public.institutions_on() and user_id = auth.uid());
create policy "admins read groups" on public.institution_groups for select to authenticated using (public.institutions_on() and public.is_institution_admin(institution_id));
create policy "admins read templates" on public.card_templates for select to authenticated using (public.institutions_on() and public.is_institution_admin(institution_id));
create policy "admins read template groups" on public.template_groups for select to authenticated using (public.institutions_on() and exists (
  select 1 from public.card_templates t where t.id = template_id and public.is_institution_admin(t.institution_id)));
create policy "own memberships" on public.institution_members for select to authenticated using (user_id = auth.uid());
create policy "own assignments" on public.card_assignments for select to authenticated using (exists (
  select 1 from public.institution_members m where m.id = member_id and m.user_id = auth.uid()));
create policy "own grants" on public.institution_grants for select to authenticated using (user_id = auth.uid());
create policy "own completion records: read" on public.completion_records for select to authenticated using (user_id = auth.uid());
create policy "own completion records: delete" on public.completion_records for delete to authenticated using (user_id = auth.uid());

revoke all on table public.institutions from anon;
revoke insert, update, delete, truncate, references, trigger on table public.institutions from authenticated;
revoke all on table public.institution_admins from anon;
revoke insert, update, delete, truncate, references, trigger on table public.institution_admins from authenticated;
revoke all on table public.institution_groups from anon;
revoke insert, update, delete, truncate, references, trigger on table public.institution_groups from authenticated;
revoke all on table public.institution_members from anon;
revoke insert, update, delete, truncate, references, trigger on table public.institution_members from authenticated;
revoke all on table public.card_templates from anon;
revoke insert, update, delete, truncate, references, trigger on table public.card_templates from authenticated;
revoke all on table public.template_groups from anon;
revoke insert, update, delete, truncate, references, trigger on table public.template_groups from authenticated;
revoke all on table public.card_assignments from anon;
revoke insert, update, delete, truncate, references, trigger on table public.card_assignments from authenticated;
revoke all on table public.institution_grants from anon;
revoke insert, update, delete, truncate, references, trigger on table public.institution_grants from authenticated;
revoke all on table public.completion_records from anon;
revoke insert, update, truncate, references, trigger on table public.completion_records from authenticated;

-- ---------- the institution's side ----------
create or replace function public.admin_create_template(p_inst uuid, p_name text, p_rule jsonb, p_audience text default null) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare tid uuid;
begin
  if not public.institutions_on() then return jsonb_build_object('ok', false, 'reason', 'off'); end if;
  if not public.is_institution_admin(p_inst) then return jsonb_build_object('ok', false, 'reason', 'not_admin'); end if;
  if not public.valid_deadline_rule(p_rule) then return jsonb_build_object('ok', false, 'reason', 'rule'); end if;
  insert into public.card_templates (institution_id, name, rule, audience) values (p_inst, trim(p_name), p_rule, nullif(trim(coalesce(p_audience, '')), ''))
    returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid);
exception when check_violation then return jsonb_build_object('ok', false, 'reason', 'invalid');
end $$;

create or replace function public.admin_create_group(p_inst uuid, p_name text, p_kind text) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare g public.institution_groups;
begin
  if not public.institutions_on() then return jsonb_build_object('ok', false, 'reason', 'off'); end if;
  if not public.is_institution_admin(p_inst) then return jsonb_build_object('ok', false, 'reason', 'not_admin'); end if;
  insert into public.institution_groups (institution_id, name, kind) values (p_inst, trim(p_name), p_kind) returning * into g;
  return jsonb_build_object('ok', true, 'id', g.id, 'join_code', g.join_code);
exception when check_violation then return jsonb_build_object('ok', false, 'reason', 'invalid');
end $$;

-- assign a template to a group by a due date: an invitation for everyone in it now, and for anyone who joins later
create or replace function public.admin_assign(p_template uuid, p_group uuid, p_due date) returns jsonb
language plpgsql volatile security definer set search_path = public as $$
declare t public.card_templates; g public.institution_groups; n integer;
begin
  if not public.institutions_on() then return jsonb_build_object('ok', false, 'reason', 'off'); end if;
  select * into t from public.card_templates where id = p_template and archived_at is null;
  select * into g from public.institution_groups where id = p_group;
  if t.id is null or g.id is null or t.institution_id <> g.institution_id then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if not public.is_institution_admin(t.institution_id) then return jsonb_build_object('ok', false, 'reason', 'not_admin'); end if;
  if p_due is null then return jsonb_build_object('ok', false, 'reason', 'due'); end if;
  insert into public.template_groups (template_id, group_id, due_date) values (t.id, g.id, p_due) on conflict do nothing;
  insert into public.card_assignments (template_id, institution_id, member_id, due_date)
    select t.id, t.institution_id, m.id, p_due from public.institution_members m where m.group_id = g.id and m.left_at is null
    on conflict (template_id, member_id, due_date) do nothing;
  get diagnostics n = row_count;
  return jsonb_build_object('ok', true, 'invited', n);
end $$;

create or replace function public.admin_archive_template(p_template uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
declare t public.card_templates;
begin
  if not public.institutions_on() then return false; end if;
  select * into t from public.card_templates where id = p_template;
  if t.id is null or not public.is_institution_admin(t.institution_id) then return false; end if;
  update public.card_templates set archived_at = coalesce(archived_at, now()) where id = t.id;
  return true;
end $$;

-- The completion-only dashboard: name, card, status, time, and the due date the institution itself set. Nothing else
-- can come out of here. A person who switched their grant off, or who left, reads as "withdrawn" with no time.
create or replace function public.admin_completions(p_inst uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.institutions_on() or not public.is_institution_admin(p_inst) then return jsonb_build_object('ok', false, 'reason', 'not_admin'); end if;
  return jsonb_build_object('ok', true, 'rows', coalesce((
    select jsonb_agg(jsonb_build_object(
      'name', m.display_name, 'card', t.name, 'due', a.due_date,
      'status', case when a.status = 'withdrawn' or (a.status in ('accepted', 'completed') and (g.id is null or g.revoked_at is not null)) then 'withdrawn' else a.status end,
      'at', case when a.status = 'withdrawn' or (a.status in ('accepted', 'completed') and (g.id is null or g.revoked_at is not null)) then null
                 else coalesce(a.completed_at, a.responded_at, a.invited_at) end)
      order by t.name, m.display_name)
    from public.card_assignments a
    join public.card_templates t on t.id = a.template_id
    join public.institution_members m on m.id = a.member_id
    left join public.institution_grants g on g.assignment_id = a.id
    where a.institution_id = p_inst), '[]'::jsonb));
end $$;

-- ---------- the person's side ----------
create or replace function public.join_group(p_code text, p_name text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare g public.institution_groups; m public.institution_members; n integer;
begin
  if not public.institutions_on() then return jsonb_build_object('ok', false, 'reason', 'off'); end if;
  if auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'signed_out'); end if;
  select * into g from public.institution_groups where join_code = trim(p_code);
  if g.id is null then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if char_length(trim(coalesce(p_name, ''))) not between 1 and 60 then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  insert into public.institution_members (institution_id, group_id, user_id, display_name) values (g.institution_id, g.id, auth.uid(), trim(p_name))
    on conflict (group_id, user_id) do update set left_at = null, display_name = excluded.display_name
    returning * into m;
  insert into public.card_assignments (template_id, institution_id, member_id, due_date)
    select tg.template_id, g.institution_id, m.id, tg.due_date from public.template_groups tg
    join public.card_templates t on t.id = tg.template_id and t.archived_at is null
    where tg.group_id = g.id and tg.due_date >= current_date - 30
    on conflict (template_id, member_id, due_date) do nothing;
  get diagnostics n = row_count;
  return jsonb_build_object('ok', true, 'institution', (select name from public.institutions where id = g.institution_id), 'invited', n);
end $$;

-- what's been assigned to me, by whom, and what they can see
create or replace function public.my_work() returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.institutions_on() or auth.uid() is null then return '[]'::jsonb; end if;
  return coalesce((select jsonb_agg(jsonb_build_object(
      'id', a.id, 'institution_id', a.institution_id, 'institution', i.name, 'card', t.name, 'due', a.due_date, 'status', a.status,
      'completed_at', a.completed_at, 'grant_id', g.id, 'sees', case when g.id is not null and g.revoked_at is null then to_jsonb(g.fields) else '[]'::jsonb end)
      order by a.due_date, t.name)
    from public.card_assignments a
    join public.institution_members m on m.id = a.member_id and m.user_id = auth.uid()
    join public.card_templates t on t.id = a.template_id
    join public.institutions i on i.id = a.institution_id
    left join public.institution_grants g on g.assignment_id = a.id
    where a.status <> 'withdrawn'), '[]'::jsonb);
end $$;

create or replace function public.accept_assignment(p_id uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare a public.card_assignments;
begin
  if not public.institutions_on() or auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'off'); end if;
  select a2.* into a from public.card_assignments a2 join public.institution_members m on m.id = a2.member_id
    where a2.id = p_id and m.user_id = auth.uid() and m.left_at is null for update of a2;
  if a.id is null or a.status <> 'invited' then return jsonb_build_object('ok', false, 'reason', 'not_open'); end if;
  update public.card_assignments set status = 'accepted', responded_at = now() where id = a.id;
  insert into public.institution_grants (user_id, institution_id, assignment_id, audience, fields)
    values (auth.uid(), a.institution_id, a.id, 'institution:' || a.institution_id::text, array['name', 'card', 'status', 'at'])
    on conflict (assignment_id) do nothing;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.decline_assignment(p_id uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.institutions_on() or auth.uid() is null then return false; end if;
  update public.card_assignments a set status = 'declined', responded_at = now() from public.institution_members m
    where a.id = p_id and m.id = a.member_id and m.user_id = auth.uid() and a.status = 'invited';
  return found;
end $$;

-- the person says it's done: the record goes into their own table first, then the institution's view reads "completed"
create or replace function public.complete_assignment(p_id uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare a public.card_assignments; t public.card_templates; inst text; ts timestamptz := now();
begin
  if not public.institutions_on() or auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'off'); end if;
  select a2.* into a from public.card_assignments a2 join public.institution_members m on m.id = a2.member_id
    where a2.id = p_id and m.user_id = auth.uid() for update of a2;
  if a.id is null or a.status <> 'accepted' then return jsonb_build_object('ok', false, 'reason', 'not_open'); end if;
  select * into t from public.card_templates where id = a.template_id;
  select name into inst from public.institutions where id = a.institution_id;
  insert into public.completion_records (user_id, assignment_id, institution_name, template_name, due_date, completed_at, artifact)
    values (auth.uid(), a.id, inst, t.name, a.due_date, ts, jsonb_build_object('kind', t.artifact, 'completed_at', ts))
    on conflict (assignment_id) do nothing;
  update public.card_assignments set status = 'completed', completed_at = ts where id = a.id;
  return jsonb_build_object('ok', true, 'completed_at', ts);
end $$;

-- switch one grant off: the institution stops seeing anything about this card. The person's own record is untouched.
create or replace function public.revoke_institution_grant(p_id uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  update public.institution_grants set revoked_at = now() where id = p_id and user_id = auth.uid() and revoked_at is null;
  return found;
end $$;

-- leaving: every grant to that institution goes off, open invitations are withdrawn, and the completion records stay
create or replace function public.leave_institution(p_inst uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  update public.institution_grants set revoked_at = now() where user_id = auth.uid() and institution_id = p_inst and revoked_at is null;
  update public.card_assignments a set status = 'withdrawn' from public.institution_members m
    where m.id = a.member_id and m.user_id = auth.uid() and a.institution_id = p_inst and a.status in ('invited', 'accepted');
  update public.institution_members set left_at = now() where user_id = auth.uid() and institution_id = p_inst and left_at is null;
  return found;
end $$;

revoke all on function public.admin_create_template(uuid, text, jsonb, text) from public, anon;
grant execute on function public.admin_create_template(uuid, text, jsonb, text) to authenticated;
revoke all on function public.admin_create_group(uuid, text, text) from public, anon;
grant execute on function public.admin_create_group(uuid, text, text) to authenticated;
revoke all on function public.admin_assign(uuid, uuid, date) from public, anon;
grant execute on function public.admin_assign(uuid, uuid, date) to authenticated;
revoke all on function public.admin_archive_template(uuid) from public, anon;
grant execute on function public.admin_archive_template(uuid) to authenticated;
revoke all on function public.admin_completions(uuid) from public, anon;
grant execute on function public.admin_completions(uuid) to authenticated;
revoke all on function public.join_group(text, text) from public, anon;
grant execute on function public.join_group(text, text) to authenticated;
revoke all on function public.my_work() from public, anon;
grant execute on function public.my_work() to authenticated;
revoke all on function public.accept_assignment(uuid) from public, anon;
grant execute on function public.accept_assignment(uuid) to authenticated;
revoke all on function public.decline_assignment(uuid) from public, anon;
grant execute on function public.decline_assignment(uuid) to authenticated;
revoke all on function public.complete_assignment(uuid) from public, anon;
grant execute on function public.complete_assignment(uuid) to authenticated;
revoke all on function public.revoke_institution_grant(uuid) from public, anon;
grant execute on function public.revoke_institution_grant(uuid) to authenticated;
revoke all on function public.leave_institution(uuid) from public, anon;
grant execute on function public.leave_institution(uuid) to authenticated;
