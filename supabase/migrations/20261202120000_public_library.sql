-- The public resource library (docs/LIBRARY.md): students submit study packs; nothing is public until a human
-- moderator approves it. Kept apart from student and billing data:
--   library_submissions  a student's own submissions (owner-only; moderators read them to review)
--   library_published    approved, cleaned content only (no user id): the one table anyone can read
--   library_moderators   who may review (added by the owner in the SQL editor; nobody can read or change it from the API)
--   library_reports      reports from readers; any report of copyright, personal information or inappropriate content
--                        takes the resource down at once, pending review
--   library_audit        every moderation decision, report-takedown and withdrawal, append-only
-- Approving, rejecting, unpublishing, reporting and withdrawing happen only through the functions below.
-- Run after 20261128120000_learner_state_tags.sql.
create table public.library_moderators (
  user_id uuid primary key references auth.users (id) on delete cascade,
  added_at timestamptz not null default now()
);
alter table public.library_moderators enable row level security;
revoke all on table public.library_moderators from anon, authenticated;

create table public.library_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (length(title) between 3 and 90),
  subject text not null check (subject ~ '^[a-z0-9-]{1,40}$'),
  level text not null check (level in ('gcse', 'a-level', 'university', 'other')),
  description text check (description is null or length(description) <= 300),
  cards jsonb not null check (jsonb_typeof(cards) = 'array' and jsonb_array_length(cards) between 5 and 60 and length(cards::text) <= 60000),
  rights_confirmed boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'pending', 'approved', 'changes_requested', 'rejected', 'withdrawn', 'unpublished')),
  review_note text check (review_note is null or length(review_note) <= 1000),
  content_hash text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  submitted_at timestamptz,
  -- a pending submission must carry the student's confirmation that they have the right to share it
  check (status not in ('pending', 'approved') or rights_confirmed)
);
create index library_submissions_queue on public.library_submissions (submitted_at) where status = 'pending';
create index library_submissions_user on public.library_submissions (user_id, created_at desc);
alter table public.library_submissions enable row level security;

create table public.library_published (
  id uuid primary key references public.library_submissions (id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) between 3 and 80),
  title text not null,
  subject text not null,
  level text not null,
  description text,
  cards jsonb not null,
  content_hash text not null unique,
  published_at timestamptz not null default now()
);
alter table public.library_published enable row level security;
create policy "library: anyone reads published" on public.library_published for select to anon, authenticated using (true);
revoke insert, update, delete, truncate, references, trigger, maintain on table public.library_published from anon, authenticated;

create table public.library_reports (
  id uuid primary key default gen_random_uuid(),
  resource_id uuid not null references public.library_submissions (id) on delete cascade,
  reason text not null check (reason in ('copyright', 'personal_info', 'inappropriate', 'wrong', 'spam', 'other')),
  details text check (details is null or length(details) <= 1000),
  reporter uuid default auth.uid(),
  at timestamptz not null default now()
);
create index library_reports_resource on public.library_reports (resource_id, at desc);
alter table public.library_reports enable row level security;

create table public.library_audit (
  id uuid primary key default gen_random_uuid(),
  resource_id uuid not null,
  actor uuid,
  action text not null check (action in ('submitted', 'approved', 'changes_requested', 'rejected', 'unpublished', 'reported', 'auto_unpublished', 'withdrawn')),
  note text check (note is null or length(note) <= 1000),
  at timestamptz not null default now()
);
create index library_audit_resource on public.library_audit (resource_id, at desc);
alter table public.library_audit enable row level security;
revoke insert, update, delete, truncate, references, trigger, maintain on table public.library_audit from anon, authenticated;
revoke all on table public.library_reports from anon;
revoke insert, update, delete, truncate, references, trigger, maintain on table public.library_reports from authenticated;

-- is the signed-in user a moderator? (used by policies and the functions)
create or replace function public.is_library_moderator() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.library_moderators m where m.user_id = auth.uid());
$$;
revoke all on function public.is_library_moderator() from public, anon;
grant execute on function public.is_library_moderator() to authenticated;

-- students: read, add and change their own submissions while they're not live; moderators read everything to review
create policy "library: own submissions read" on public.library_submissions for select to authenticated using (user_id = auth.uid() or public.is_library_moderator());
create policy "library: own submissions add" on public.library_submissions for insert to authenticated with check (user_id = auth.uid() and status in ('draft', 'pending'));
create policy "library: own submissions change" on public.library_submissions for update to authenticated
  using (user_id = auth.uid() and status in ('draft', 'pending', 'changes_requested', 'rejected'))
  with check (user_id = auth.uid() and status in ('draft', 'pending', 'withdrawn'));
create policy "library: own submissions delete" on public.library_submissions for delete to authenticated using (user_id = auth.uid() and status <> 'approved');
revoke truncate, references, trigger, maintain on table public.library_submissions from authenticated;
revoke all on table public.library_submissions from anon;
create policy "library: moderators read reports" on public.library_reports for select to authenticated using (public.is_library_moderator());
create policy "library: moderators read audit" on public.library_audit for select to authenticated using (public.is_library_moderator());

-- every save: a fingerprint of the cards (duplicates can't both be published), the time, and the time it was submitted;
-- a student can't move their own submission out of review into anything a moderator decides
create or replace function public.library_submission_stamp() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.content_hash := md5(lower(new.cards::text));
  new.updated_at := now();
  if new.status = 'pending' and (tg_op = 'INSERT' or old.status <> 'pending') then
    new.submitted_at := now();
    insert into public.library_audit (resource_id, actor, action) values (new.id, auth.uid(), 'submitted');
  end if;
  if tg_op = 'UPDATE' and new.status is distinct from old.status and new.status in ('approved', 'changes_requested', 'rejected', 'unpublished')
     and coalesce(current_setting('gradify.library_moderation', true), '') <> 'on' and current_user not in ('postgres', 'service_role', 'supabase_admin') then
    raise exception 'Only a moderator can make that decision';
  end if;
  return new;
end;
$$;
create trigger library_submission_stamp before insert or update on public.library_submissions for each row execute function public.library_submission_stamp();

-- a moderator's decision: approve (publish under a slug), changes_requested, reject, or unpublish; always audited
create or replace function public.moderate_library_resource(p_id uuid, p_action text, p_note text default null, p_slug text default null) returns text
language plpgsql security definer set search_path = public as $$
declare s public.library_submissions;
begin
  if not public.is_library_moderator() then raise exception 'Moderators only'; end if;
  if p_action not in ('approved', 'changes_requested', 'rejected', 'unpublished') then raise exception 'Unknown decision'; end if;
  select * into s from public.library_submissions where id = p_id for update;
  if not found then raise exception 'No such submission'; end if;
  perform set_config('gradify.library_moderation', 'on', true);
  if p_action = 'approved' then
    -- approving a live resource again keeps it published after a report has been reviewed
    if s.status not in ('pending', 'unpublished', 'approved') then raise exception 'Only a pending, unpublished or published resource can be approved'; end if;
    if exists (select 1 from public.library_published p where p.content_hash = s.content_hash and p.id <> s.id) then raise exception 'The same cards are already published'; end if;
    insert into public.library_published (id, slug, title, subject, level, description, cards, content_hash)
      values (s.id, p_slug, s.title, s.subject, s.level, s.description, s.cards, s.content_hash)
      on conflict (id) do update set slug = excluded.slug, title = excluded.title, subject = excluded.subject, level = excluded.level,
        description = excluded.description, cards = excluded.cards, content_hash = excluded.content_hash, published_at = now();
  else
    delete from public.library_published where id = p_id;
  end if;
  update public.library_submissions set status = p_action, review_note = p_note where id = p_id;
  insert into public.library_audit (resource_id, actor, action, note) values (p_id, auth.uid(), p_action, p_note);
  return p_action;
end;
$$;
revoke all on function public.moderate_library_resource(uuid, text, text, text) from public, anon;
grant execute on function public.moderate_library_resource(uuid, text, text, text) to authenticated;

-- anyone can report a published resource; copyright, personal information and inappropriate content come down at once
create or replace function public.report_library_resource(p_id uuid, p_reason text, p_details text default null) returns text
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.library_published where id = p_id) then return 'not published'; end if;
  if (select count(*) from public.library_reports where resource_id = p_id and at > now() - interval '1 day') >= 100 then return 'received'; end if;
  insert into public.library_reports (resource_id, reason, details) values (p_id, p_reason, left(p_details, 1000));
  insert into public.library_audit (resource_id, actor, action, note) values (p_id, auth.uid(), 'reported', p_reason);
  if p_reason in ('copyright', 'personal_info', 'inappropriate') then
    perform set_config('gradify.library_moderation', 'on', true);
    delete from public.library_published where id = p_id;
    update public.library_submissions set status = 'unpublished', review_note = 'Taken down after a report, pending review' where id = p_id;
    insert into public.library_audit (resource_id, actor, action, note) values (p_id, null, 'auto_unpublished', p_reason);
    return 'taken down';
  end if;
  return 'received';
end;
$$;
revoke all on function public.report_library_resource(uuid, text, text) from public;
grant execute on function public.report_library_resource(uuid, text, text) to anon, authenticated;

-- a student takes their own resource out of the library (published or not)
create or replace function public.withdraw_library_resource(p_id uuid) returns text
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.library_submissions where id = p_id and user_id = auth.uid()) then raise exception 'Not your resource'; end if;
  perform set_config('gradify.library_moderation', 'on', true);
  delete from public.library_published where id = p_id;
  update public.library_submissions set status = 'withdrawn' where id = p_id;
  insert into public.library_audit (resource_id, actor, action) values (p_id, auth.uid(), 'withdrawn');
  return 'withdrawn';
end;
$$;
revoke all on function public.withdraw_library_resource(uuid) from public, anon;
grant execute on function public.withdraw_library_resource(uuid) to authenticated;
