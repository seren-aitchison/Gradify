-- Shared teacher library: a teacher's saved templates can stay private, or be offered to every teacher.
-- Offered ones wait for a moderator (the same people as the student library, library_moderators) before anyone
-- else can see them. Teachers search by subject, year, topic and exam board, then set one in a class (and edit
-- it there) or save a copy to their own templates.
alter table public.class_templates add column if not exists subject text;
alter table public.class_templates add column if not exists year text;
alter table public.class_templates add column if not exists topic text;
alter table public.class_templates add column if not exists board text;
alter table public.class_templates add column if not exists description text;
alter table public.class_templates add column if not exists author text;
alter table public.class_templates add column if not exists status text not null default 'private';
alter table public.class_templates add column if not exists review_note text;
alter table public.class_templates add column if not exists published_at timestamptz;
alter table public.class_templates add column if not exists uses int not null default 0;
alter table public.class_templates add constraint class_templates_status_ck check (status in ('private', 'pending', 'public', 'rejected'));
alter table public.class_templates add constraint class_templates_meta_ck check (
  (subject is null or char_length(subject) <= 40) and (year is null or char_length(year) <= 20) and (topic is null or char_length(topic) <= 80)
  and (board is null or char_length(board) <= 30) and (description is null or char_length(description) <= 400) and (author is null or char_length(author) <= 40));
create index if not exists class_templates_public_idx on public.class_templates (status, subject, year);

create table if not exists public.library_teacher_reports (
  template uuid not null references public.class_templates (id) on delete cascade,
  reporter uuid not null default auth.uid() references auth.users (id) on delete cascade,
  reason text not null check (char_length(reason) between 1 and 300),
  at timestamptz not null default now(),
  primary key (template, reporter)
);
alter table public.library_teacher_reports enable row level security;
revoke all on table public.library_teacher_reports from anon;
revoke all on table public.library_teacher_reports from authenticated;

-- Plain-text clean up for names and descriptions: no angle brackets, collapsed spaces.
create or replace function public.lib_clean(p text, n int) returns text language sql immutable security definer set search_path = public as $$
  select nullif(left(trim(regexp_replace(regexp_replace(coalesce(p, ''), '[<>]', '', 'g'), '\s+', ' ', 'g')), n), '')
$$;
revoke all on function public.lib_clean(text, int) from public, anon;

create or replace function public.class_template_meta(p_template uuid, p_subject text, p_year text, p_topic text, p_board text, p_description text, p_author text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  update public.class_templates set subject = public.lib_clean(p_subject, 40), year = public.lib_clean(p_year, 20), topic = public.lib_clean(p_topic, 80), board = public.lib_clean(p_board, 30),
    description = public.lib_clean(p_description, 400), author = public.lib_clean(p_author, 40),
    status = case when status in ('public', 'rejected') then 'pending' else status end
  where id = p_template and owner = auth.uid();
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

-- Offer to everyone (goes to a moderator first) or take it back to private.
create or replace function public.class_template_share(p_template uuid, p_share boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_templates; body text;
begin
  select * into t from public.class_templates where id = p_template and owner = auth.uid();
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if not coalesce(p_share, false) then
    update public.class_templates set status = 'private', published_at = null where id = p_template;
    return jsonb_build_object('ok', true, 'status', 'private');
  end if;
  if t.subject is null or t.year is null then return jsonb_build_object('ok', false, 'reason', 'meta'); end if;
  body := concat_ws(E'\n', t.title, t.description, t.topic, t.note, t.cards::text, t.written::text);
  if body ~* '[^\s@]+@[^\s@]+\.[a-z]{2,}' or body ~ '(\+44\s?|\m0)(\d[\s-]?){9,10}' or body ~* '(^|\s)@[a-z0-9_.]{3,}' then return jsonb_build_object('ok', false, 'reason', 'personal'); end if;
  if body ~* '(©|\(c\)\s*\d{4}|all rights reserved|save my exams|\mcgp\M|\misbn\M)' then return jsonb_build_object('ok', false, 'reason', 'copyright'); end if;
  if (select count(*) from public.class_templates where owner = auth.uid() and status = 'pending') >= 10 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  update public.class_templates set status = 'pending', review_note = null where id = p_template and status in ('private', 'rejected');
  return jsonb_build_object('ok', true, 'status', (select status from public.class_templates where id = p_template));
end $$;

create or replace function public.class_templates_list() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'mode', t.mode, 'tags', to_jsonb(t.tags), 'saved', t.saved_at,
    'subject', t.subject, 'year', t.year, 'topic', t.topic, 'board', t.board, 'description', t.description, 'author', t.author,
    'status', t.status, 'note', t.review_note, 'uses', t.uses, 'cards', jsonb_array_length(t.cards)) order by t.saved_at desc), '[]'::jsonb)
  from public.class_templates t where t.owner = auth.uid()
$$;

-- Search what other teachers have shared. Only approved ones are ever returned.
create or replace function public.library_teacher_search(p_q text, p_subject text, p_year text, p_board text, p_mode text, p_offset int) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(x.j order by x.uses desc, x.published_at desc), '[]'::jsonb) from (
    select t.uses, t.published_at, jsonb_build_object('id', t.id, 'title', t.title, 'mode', t.mode, 'subject', t.subject, 'year', t.year, 'topic', t.topic, 'board', t.board,
      'description', t.description, 'author', coalesce(t.author, 'A Gradify teacher'), 'uses', t.uses, 'cards', jsonb_array_length(t.cards), 'mine', t.owner = auth.uid()) as j
    from public.class_templates t
    where auth.uid() is not null and t.status = 'public'
      and (coalesce(p_q, '') = '' or t.title ilike '%' || replace(replace(left(p_q, 60), '%', ''), '_', '') || '%' or t.topic ilike '%' || replace(replace(left(p_q, 60), '%', ''), '_', '') || '%' or t.description ilike '%' || replace(replace(left(p_q, 60), '%', ''), '_', '') || '%')
      and (coalesce(p_subject, '') = '' or lower(t.subject) = lower(p_subject)) and (coalesce(p_year, '') = '' or lower(t.year) = lower(p_year))
      and (coalesce(p_board, '') = '' or lower(t.board) = lower(p_board)) and (coalesce(p_mode, '') = '' or t.mode = p_mode)
    order by t.uses desc, t.published_at desc offset greatest(coalesce(p_offset, 0), 0) limit 30
  ) x
$$;

-- Set a shared task in one of my classes (then edit it there) ...
create or replace function public.library_teacher_use(p_template uuid, p_class uuid, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_templates; tid uuid;
begin
  select * into t from public.class_templates where id = p_template and (status = 'public' or owner = auth.uid());
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_tasks (class_id, title, cards, due, note, mode, url, exam, written, tags) values (p_class, t.title, t.cards, p_due, t.note, t.mode, t.url, t.exam, t.written, t.tags) returning id into tid;
  if t.owner <> auth.uid() then update public.class_templates set uses = uses + 1 where id = p_template; end if;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

-- ... or keep a private copy to customise later.
create or replace function public.library_teacher_save(p_template uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_templates; tid uuid;
begin
  select * into t from public.class_templates where id = p_template and (status = 'public' or owner = auth.uid());
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if (select count(*) from public.class_templates where owner = auth.uid()) >= 50 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_templates (title, mode, cards, note, url, exam, written, tags, subject, year, topic, board, description) values (t.title, t.mode, t.cards, t.note, t.url, t.exam, t.written, t.tags, t.subject, t.year, t.topic, t.board, t.description) returning id into tid;
  if t.owner <> auth.uid() then update public.class_templates set uses = uses + 1 where id = p_template; end if;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

create or replace function public.library_teacher_report(p_template uuid, p_reason text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if auth.uid() is null or public.lib_clean(p_reason, 300) is null then return jsonb_build_object('ok', false, 'reason', 'empty'); end if;
  if not exists (select 1 from public.class_templates where id = p_template and status = 'public') then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  insert into public.library_teacher_reports (template, reason) values (p_template, public.lib_clean(p_reason, 300)) on conflict do nothing;
  -- three different teachers reporting hides it until a moderator looks again
  update public.class_templates set status = 'pending' where id = p_template and (select count(*) from public.library_teacher_reports where template = p_template) >= 3;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.library_teacher_queue() returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_library_moderator() then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'items', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'mode', t.mode, 'subject', t.subject, 'year', t.year, 'topic', t.topic, 'board', t.board,
    'description', t.description, 'author', t.author, 'cards', t.cards, 'note', t.note, 'reports', (select coalesce(jsonb_agg(r.reason), '[]'::jsonb) from public.library_teacher_reports r where r.template = t.id)) order by t.saved_at) from public.class_templates t where t.status = 'pending'), '[]'::jsonb));
end $$;

create or replace function public.library_teacher_review(p_template uuid, p_approve boolean, p_note text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.is_library_moderator() then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  update public.class_templates set status = case when p_approve then 'public' else 'rejected' end, review_note = public.lib_clean(p_note, 300),
    published_at = case when p_approve then now() else null end
  where id = p_template and status = 'pending';
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if p_approve then delete from public.library_teacher_reports where template = p_template; end if;
  return jsonb_build_object('ok', true);
end $$;

revoke all on function public.class_template_meta(uuid, text, text, text, text, text, text) from public, anon;
revoke all on function public.class_template_share(uuid, boolean) from public, anon;
revoke all on function public.class_templates_list() from public, anon;
revoke all on function public.library_teacher_search(text, text, text, text, text, int) from public, anon;
revoke all on function public.library_teacher_use(uuid, uuid, date) from public, anon;
revoke all on function public.library_teacher_save(uuid) from public, anon;
revoke all on function public.library_teacher_report(uuid, text) from public, anon;
revoke all on function public.library_teacher_queue() from public, anon;
revoke all on function public.library_teacher_review(uuid, boolean, text) from public, anon;
grant execute on function public.class_template_meta(uuid, text, text, text, text, text, text) to authenticated;
grant execute on function public.class_template_share(uuid, boolean) to authenticated;
grant execute on function public.class_templates_list() to authenticated;
grant execute on function public.library_teacher_search(text, text, text, text, text, int) to authenticated;
grant execute on function public.library_teacher_use(uuid, uuid, date) to authenticated;
grant execute on function public.library_teacher_save(uuid) to authenticated;
grant execute on function public.library_teacher_report(uuid, text) to authenticated;
grant execute on function public.library_teacher_queue() to authenticated;
grant execute on function public.library_teacher_review(uuid, boolean, text) to authenticated;
