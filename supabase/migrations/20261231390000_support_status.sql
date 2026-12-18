-- Support desk and status page. Teachers raise a ticket and read replies; people in support_agents (added in the
-- SQL editor) answer them and post incidents to a public status page. Response-time targets are not set in code:
-- agents set them in the desk, and nothing is promised on screen until they do.
create table if not exists public.support_agents (
  user_id uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);
create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  school_id uuid references public.schools (id) on delete set null,
  category text not null default 'question' check (category in ('question', 'bug', 'billing', 'account', 'other')),
  subject text not null check (char_length(subject) between 3 and 120),
  status text not null default 'open' check (status in ('open', 'waiting', 'solved')),
  priority text not null default 'normal' check (priority in ('normal', 'high')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  first_reply_at timestamptz
);
create index if not exists support_tickets_user_idx on public.support_tickets (user_id, updated_at desc);
create index if not exists support_tickets_status_idx on public.support_tickets (status, created_at);
create table if not exists public.support_messages (
  id bigint generated always as identity primary key,
  ticket_id uuid not null references public.support_tickets (id) on delete cascade,
  author uuid references auth.users (id) on delete set null,
  by_agent boolean not null default false,
  body text not null check (char_length(body) between 1 and 4000),
  at timestamptz not null default now()
);
create index if not exists support_messages_ticket_idx on public.support_messages (ticket_id, id);
create table if not exists public.support_sla (
  priority text primary key check (priority in ('normal', 'high')),
  first_reply_hours int not null check (first_reply_hours between 1 and 720)
);
create table if not exists public.status_incidents (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 120),
  severity text not null check (severity in ('minor', 'major', 'maintenance')),
  state text not null default 'investigating' check (state in ('investigating', 'identified', 'monitoring', 'resolved')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);
create table if not exists public.status_updates (
  id bigint generated always as identity primary key,
  incident_id uuid not null references public.status_incidents (id) on delete cascade,
  state text not null check (state in ('investigating', 'identified', 'monitoring', 'resolved')),
  body text not null check (char_length(body) between 1 and 1000),
  at timestamptz not null default now()
);
alter table public.support_agents enable row level security;
alter table public.support_tickets enable row level security;
alter table public.support_messages enable row level security;
alter table public.support_sla enable row level security;
alter table public.status_incidents enable row level security;
alter table public.status_updates enable row level security;
revoke all on table public.support_agents from anon;
revoke all on table public.support_agents from authenticated;
revoke all on table public.support_tickets from anon;
revoke all on table public.support_tickets from authenticated;
revoke all on table public.support_messages from anon;
revoke all on table public.support_messages from authenticated;
revoke all on table public.support_sla from anon;
revoke all on table public.support_sla from authenticated;
revoke all on table public.status_incidents from anon;
revoke all on table public.status_incidents from authenticated;
revoke all on table public.status_updates from anon;
revoke all on table public.status_updates from authenticated;

create or replace function public.support_is_agent() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.support_agents a where a.user_id = auth.uid())
$$;
-- May this person read and write this ticket: its author, an agent, or an admin of the ticket's school.
create or replace function public.support_can(p_ticket uuid) returns boolean language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (public.support_is_agent() or exists (select 1 from public.support_tickets t where t.id = p_ticket and (t.user_id = auth.uid() or (t.school_id is not null and public.school_role(t.school_id) = 'admin'))))
$$;
create or replace function public.support_text(p text, n int) returns text language sql immutable security definer set search_path = public as $$
  select nullif(left(trim(regexp_replace(coalesce(p, ''), '[<>]', '', 'g')), n), '')
$$;

create or replace function public.support_open(p_category text, p_subject text, p_body text, p_school uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare tid uuid; sub text := public.lib_clean(p_subject, 120); body text := public.support_text(p_body, 4000);
begin
  if auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  if sub is null or char_length(sub) < 3 or body is null then return jsonb_build_object('ok', false, 'reason', 'empty'); end if;
  if p_school is not null and public.school_role(p_school) is null then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if (select count(*) from public.support_tickets where user_id = auth.uid() and status <> 'solved') >= 5 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.support_tickets (category, subject, school_id) values (case when p_category in ('question', 'bug', 'billing', 'account', 'other') then p_category else 'question' end, sub, p_school) returning id into tid;
  insert into public.support_messages (ticket_id, author, body) values (tid, auth.uid(), body);
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

create or replace function public.support_mine() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'subject', t.subject, 'status', t.status, 'category', t.category, 'mine', t.user_id = auth.uid(), 'school', t.school_id is not null, 'updated', t.updated_at, 'messages', (select count(*) from public.support_messages m where m.ticket_id = t.id)) order by t.updated_at desc), '[]'::jsonb)
  from public.support_tickets t where t.user_id = auth.uid() or (t.school_id is not null and public.school_role(t.school_id) = 'admin')
$$;

create or replace function public.support_thread(p_ticket uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.support_can(p_ticket) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return (select jsonb_build_object('ok', true, 'id', t.id, 'subject', t.subject, 'status', t.status, 'category', t.category, 'agent', public.support_is_agent(),
    'messages', coalesce((select jsonb_agg(jsonb_build_object('body', m.body, 'at', m.at, 'by', case when m.by_agent then 'Gradify support' when m.author = auth.uid() then 'You' else 'A colleague' end) order by m.id) from public.support_messages m where m.ticket_id = t.id), '[]'::jsonb))
    from public.support_tickets t where t.id = p_ticket);
end $$;

create or replace function public.support_reply(p_ticket uuid, p_body text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare body text := public.support_text(p_body, 4000); ag boolean := public.support_is_agent();
begin
  if not public.support_can(p_ticket) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if body is null then return jsonb_build_object('ok', false, 'reason', 'empty'); end if;
  if (select count(*) from public.support_messages where ticket_id = p_ticket) >= 60 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.support_messages (ticket_id, author, by_agent, body) values (p_ticket, auth.uid(), ag, body);
  update public.support_tickets set updated_at = now(), status = case when ag then 'waiting' else 'open' end, first_reply_at = case when ag then coalesce(first_reply_at, now()) else first_reply_at end where id = p_ticket;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.support_solve(p_ticket uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.support_can(p_ticket) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  update public.support_tickets set status = 'solved', updated_at = now() where id = p_ticket;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.support_queue(p_status text) returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.support_is_agent() then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'sla', coalesce((select jsonb_object_agg(priority, first_reply_hours) from public.support_sla), '{}'::jsonb), 'items', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'subject', t.subject, 'status', t.status, 'priority', t.priority, 'category', t.category,
      'who', u.email, 'school', s.name, 'created', t.created_at, 'updated', t.updated_at, 'hours', round(extract(epoch from now() - t.created_at) / 3600), 'replied', t.first_reply_at is not null,
      'overdue', t.first_reply_at is null and t.status <> 'solved' and exists (select 1 from public.support_sla l where l.priority = t.priority and t.created_at + make_interval(hours => l.first_reply_hours) < now())) order by t.status = 'solved', t.priority = 'high' desc, t.created_at)
    from public.support_tickets t join auth.users u on u.id = t.user_id left join public.schools s on s.id = t.school_id where coalesce(p_status, '') = '' or t.status = p_status), '[]'::jsonb));
end $$;

create or replace function public.support_set(p_ticket uuid, p_status text, p_priority text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.support_is_agent() or p_status not in ('open', 'waiting', 'solved') or p_priority not in ('normal', 'high') then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  update public.support_tickets set status = p_status, priority = p_priority, updated_at = now() where id = p_ticket;
  return jsonb_build_object('ok', found);
end $$;

create or replace function public.support_sla_set(p_priority text, p_hours int) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.support_is_agent() or p_priority not in ('normal', 'high') then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if p_hours is null then delete from public.support_sla where priority = p_priority; return jsonb_build_object('ok', true); end if;
  if p_hours not between 1 and 720 then return jsonb_build_object('ok', false, 'reason', 'range'); end if;
  insert into public.support_sla values (p_priority, p_hours) on conflict (priority) do update set first_reply_hours = excluded.first_reply_hours;
  return jsonb_build_object('ok', true);
end $$;

-- What anyone signed in is told about reply times: only what the agents have set.
create or replace function public.support_targets() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce((select jsonb_object_agg(priority, first_reply_hours) from public.support_sla), '{}'::jsonb)
$$;

-- The public status page. Anyone, signed in or not, may read it.
create or replace function public.status_public() returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('ok', true, 'now', now(), 'active', (select count(*) from public.status_incidents where state <> 'resolved'),
    'incidents', coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'title', i.title, 'severity', i.severity, 'state', i.state, 'at', i.created_at, 'resolved', i.resolved_at,
      'updates', coalesce((select jsonb_agg(jsonb_build_object('body', u.body, 'state', u.state, 'at', u.at) order by u.id desc) from public.status_updates u where u.incident_id = i.id), '[]'::jsonb)) order by i.created_at desc)
      from public.status_incidents i where i.state <> 'resolved' or i.resolved_at > now() - interval '30 days'), '[]'::jsonb))
$$;

create or replace function public.status_post(p_title text, p_severity text, p_body text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare iid uuid; t text := public.lib_clean(p_title, 120); b text := public.support_text(p_body, 1000);
begin
  if not public.support_is_agent() or p_severity not in ('minor', 'major', 'maintenance') then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if t is null or char_length(t) < 3 or b is null then return jsonb_build_object('ok', false, 'reason', 'empty'); end if;
  insert into public.status_incidents (title, severity) values (t, p_severity) returning id into iid;
  insert into public.status_updates (incident_id, state, body) values (iid, 'investigating', b);
  return jsonb_build_object('ok', true, 'id', iid);
end $$;

create or replace function public.status_update(p_incident uuid, p_state text, p_body text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare b text := public.support_text(p_body, 1000);
begin
  if not public.support_is_agent() or p_state not in ('investigating', 'identified', 'monitoring', 'resolved') then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if b is null then return jsonb_build_object('ok', false, 'reason', 'empty'); end if;
  update public.status_incidents set state = p_state, resolved_at = case when p_state = 'resolved' then now() else null end where id = p_incident;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  insert into public.status_updates (incident_id, state, body) values (p_incident, p_state, b);
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.support_is_agent() from public, anon;
revoke all on function public.support_can(uuid) from public, anon;
revoke all on function public.support_text(text, int) from public, anon;
revoke all on function public.support_open(text, text, text, uuid) from public, anon;
revoke all on function public.support_mine() from public, anon;
revoke all on function public.support_thread(uuid) from public, anon;
revoke all on function public.support_reply(uuid, text) from public, anon;
revoke all on function public.support_solve(uuid) from public, anon;
revoke all on function public.support_queue(text) from public, anon;
revoke all on function public.support_set(uuid, text, text) from public, anon;
revoke all on function public.support_sla_set(text, int) from public, anon;
revoke all on function public.support_targets() from public, anon;
revoke all on function public.status_post(text, text, text) from public, anon;
revoke all on function public.status_update(uuid, text, text) from public, anon;
revoke all on function public.status_public() from public;
grant execute on function public.support_is_agent() to authenticated;
grant execute on function public.support_open(text, text, text, uuid) to authenticated;
grant execute on function public.support_mine() to authenticated;
grant execute on function public.support_thread(uuid) to authenticated;
grant execute on function public.support_reply(uuid, text) to authenticated;
grant execute on function public.support_solve(uuid) to authenticated;
grant execute on function public.support_queue(text) to authenticated;
grant execute on function public.support_set(uuid, text, text) to authenticated;
grant execute on function public.support_sla_set(text, int) to authenticated;
grant execute on function public.support_targets() to authenticated;
grant execute on function public.status_post(text, text, text) to authenticated;
grant execute on function public.status_update(uuid, text, text) to authenticated;
grant execute on function public.status_public() to anon, authenticated;
