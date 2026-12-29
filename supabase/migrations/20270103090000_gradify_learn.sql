-- Gradify Learn (docs/LEARN.md): the classroom around a teacher's class. Points, attendance, rewards, portfolios,
-- family messaging, class and school stories, events, co-teachers and schools, for three views: teacher, student, parent.
-- Builds on teacher classes (20261231130001_classes.sql). Run after 20270102090000_explain_back.sql.
--
-- Who can do what (everything goes through the four functions at the end; no table is read or written directly):
--   * teacher: signed in; the class owner or a colleague the owner invited.
--   * student: no account; the secret token the class already gives them. Sees only their own points and work.
--   * parent: no account; joins with a one-time code the teacher makes for one child. Sees only that child.
--   * school: signed in; a school's leader approves who joins as staff.
-- Pause every post, message, upload and reply at once (classroom tools and points keep working):
--   update public.learn_switch set open = false;

create table public.learn_switch (id boolean primary key default true check (id), open boolean not null default true);
insert into public.learn_switch (id) values (true);

create table public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  code text not null unique,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
create table public.school_staff (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  role text not null default 'teacher' check (role in ('leader', 'teacher')),
  status text not null default 'pending' check (status in ('pending', 'approved')),
  unique (school_id, user_id)
);
alter table public.classes add column if not exists school_id uuid references public.schools (id) on delete set null;
alter table public.classes add column if not exists settings jsonb not null default '{}'::jsonb;
alter table public.class_students add column if not exists avatar jsonb not null default '{}'::jsonb;
alter table public.class_students add column if not exists media_ok boolean not null default false;
alter table public.class_students add column if not exists login_code text unique;
alter table public.class_students add column if not exists login_expires timestamptz;
alter table public.class_students add column if not exists user_id uuid references auth.users (id) on delete set null;

create table public.class_staff (
  class_id uuid not null references public.classes (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  primary key (class_id, user_id)
);
create table public.class_invites (
  code text primary key,
  class_id uuid not null references public.classes (id) on delete cascade,
  student_id uuid references public.class_students (id) on delete cascade,   -- a parent's code; null for a colleague's
  expires_at timestamptz not null default now() + interval '14 days'
);
create table public.class_parents (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.class_students (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  token text not null unique default replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''),
  home jsonb not null default '{}'::jsonb check (pg_column_size(home) <= 30000),
  joined_at timestamptz not null default now()
);
create table public.class_skills (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  label text not null check (char_length(label) between 1 and 40),
  icon text not null default 'star' check (char_length(icon) <= 8),
  value integer not null check (value between -10 and 10 and value <> 0)
);
create table public.class_points (
  id uuid primary key default gen_random_uuid(),
  batch uuid not null,
  class_id uuid not null references public.classes (id) on delete cascade,
  student_id uuid not null references public.class_students (id) on delete cascade,
  label text not null, icon text not null, value integer not null,
  at timestamptz not null default now()
);
create index class_points_class on public.class_points (class_id, at desc);
create table public.class_attendance (
  student_id uuid not null references public.class_students (id) on delete cascade,
  day date not null,
  status text not null check (status in ('present', 'absent', 'late', 'left')),
  primary key (student_id, day)
);
create table public.class_rewards (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  label text not null check (char_length(label) between 1 and 60),
  cost integer not null check (cost between 1 and 1000)
);
create table public.class_redemptions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.class_students (id) on delete cascade,
  class_id uuid not null references public.classes (id) on delete cascade,
  label text not null, cost integer not null,
  at timestamptz not null default now()
);
create table public.learn_media (
  id uuid primary key default gen_random_uuid(),
  class_id uuid references public.classes (id) on delete cascade,
  school_id uuid references public.schools (id) on delete cascade,
  data text not null check (char_length(data) <= 2000000 and data ~ '^data:(image/(jpeg|png|webp)|video/(webm|mp4)|audio/(webm|mp4|ogg)|application/pdf)(;[A-Za-z0-9=._-]+)*;base64,[A-Za-z0-9+/]+=*$')
);
create table public.class_activities (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 80),
  prompt text not null default '' check (char_length(prompt) <= 1000),
  due date,
  created_at timestamptz not null default now()
);
create table public.class_work (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  student_id uuid not null references public.class_students (id) on delete cascade,
  activity_id uuid references public.class_activities (id) on delete set null,
  kind text not null check (kind in ('photo', 'video', 'voice', 'drawing', 'journal')),
  body text not null default '' check (char_length(body) <= 4000),
  media_id uuid references public.learn_media (id) on delete set null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'returned')),
  comment text not null default '' check (char_length(comment) <= 500),
  at timestamptz not null default now()
);
create table public.learn_posts (
  id uuid primary key default gen_random_uuid(),
  class_id uuid references public.classes (id) on delete cascade,
  school_id uuid references public.schools (id) on delete cascade,
  author_id uuid references auth.users (id) on delete set null,
  author text not null default 'Teacher',
  kind text not null check (kind in ('update', 'announcement', 'poll', 'event', 'signup')),
  body text not null check (char_length(body) between 1 and 2000),
  data jsonb not null default '{}'::jsonb check (pg_column_size(data) <= 4000),
  media_id uuid references public.learn_media (id) on delete set null,
  at timestamptz not null default now(),
  check ((class_id is null) <> (school_id is null))
);
create table public.learn_responses (
  post_id uuid not null references public.learn_posts (id) on delete cascade,
  who uuid not null,
  name text not null,
  kind text not null check (kind ~ '^(like|vote|rsvp|comment|report|slot[0-9])$'),
  value text not null default '' check (char_length(value) <= 300),
  primary key (post_id, who, kind)
);
create table public.learn_messages (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  student_id uuid references public.class_students (id) on delete cascade,   -- the child's family thread; null = staff room
  staff boolean not null,
  sender text not null,
  body text not null check (char_length(body) between 1 and 1500),
  send_at timestamptz not null default now()
);
create index learn_messages_thread on public.learn_messages (class_id, student_id, send_at);
create table public.learn_reads (
  class_id uuid not null references public.classes (id) on delete cascade,
  student_id uuid not null references public.class_students (id) on delete cascade,
  reader uuid not null,
  staff boolean not null,
  at timestamptz not null default now(),
  primary key (student_id, reader)
);

alter table public.learn_switch enable row level security;
alter table public.schools enable row level security;
alter table public.school_staff enable row level security;
alter table public.class_staff enable row level security;
alter table public.class_invites enable row level security;
alter table public.class_parents enable row level security;
alter table public.class_skills enable row level security;
alter table public.class_points enable row level security;
alter table public.class_attendance enable row level security;
alter table public.class_rewards enable row level security;
alter table public.class_redemptions enable row level security;
alter table public.learn_media enable row level security;
alter table public.class_activities enable row level security;
alter table public.class_work enable row level security;
alter table public.learn_posts enable row level security;
alter table public.learn_responses enable row level security;
alter table public.learn_messages enable row level security;
alter table public.learn_reads enable row level security;
revoke all on table public.learn_switch from anon, authenticated;
revoke all on table public.schools from anon, authenticated;
revoke all on table public.school_staff from anon, authenticated;
revoke all on table public.class_staff from anon, authenticated;
revoke all on table public.class_invites from anon, authenticated;
revoke all on table public.class_parents from anon, authenticated;
revoke all on table public.class_skills from anon, authenticated;
revoke all on table public.class_points from anon, authenticated;
revoke all on table public.class_attendance from anon, authenticated;
revoke all on table public.class_rewards from anon, authenticated;
revoke all on table public.class_redemptions from anon, authenticated;
revoke all on table public.learn_media from anon, authenticated;
revoke all on table public.class_activities from anon, authenticated;
revoke all on table public.class_work from anon, authenticated;
revoke all on table public.learn_posts from anon, authenticated;
revoke all on table public.learn_responses from anon, authenticated;
revoke all on table public.learn_messages from anon, authenticated;
revoke all on table public.learn_reads from anon, authenticated;

create function public.learn_guard() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not coalesce((select open from public.learn_switch), true) then raise exception 'Sharing in Gradify Learn is paused for now.' using errcode = 'P0001'; end if;
  return new;
end $$;
create trigger learn_guard before insert on public.learn_media for each row execute function public.learn_guard();
create trigger learn_guard before insert on public.learn_posts for each row execute function public.learn_guard();
create trigger learn_guard before insert on public.learn_responses for each row execute function public.learn_guard();
create trigger learn_guard before insert on public.learn_messages for each row execute function public.learn_guard();
create trigger learn_guard before insert on public.class_work for each row execute function public.learn_guard();

create function public.learn_media_drop() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if old.media_id is not null then delete from learn_media where id = old.media_id; end if;
  return old;
end $$;
create trigger learn_media_drop after delete on public.class_work for each row execute function public.learn_media_drop();
create trigger learn_media_drop after delete on public.learn_posts for each row execute function public.learn_media_drop();

-- ---------- helpers (never callable from the browser) ----------
create function public.learn_text(p text, n integer) returns text language sql immutable as $$
  select left(btrim(regexp_replace(coalesce(p, ''), '[<>]', '', 'g')), n)
$$;
create function public.learn_code(n integer) returns text language sql volatile as $$
  select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + (get_byte(decode(replace(gen_random_uuid()::text, '-', ''), 'hex'), 0) % 32), 1), '') from generate_series(1, n)
$$;
create function public.learn_no(reason text) returns jsonb language sql immutable as $$ select jsonb_build_object('ok', false, 'reason', reason) $$;
create function public.learn_can(p_class uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from classes c where c.id = p_class and c.archived_at is null
    and (c.owner = auth.uid() or exists (select 1 from class_staff s where s.class_id = c.id and s.user_id = auth.uid())))
$$;
create function public.learn_name(p_class uuid) returns text language sql stable security definer set search_path = public as $$
  select coalesce((select name from class_staff where class_id = p_class and user_id = auth.uid()),
    (select s.name from school_staff s join classes c on c.school_id = s.school_id where c.id = p_class and s.user_id = auth.uid() limit 1), 'Teacher')
$$;
create function public.learn_media_add(p_class uuid, p_school uuid, p_data text) returns uuid language plpgsql volatile security definer set search_path = public as $$
declare i uuid;
begin
  if coalesce(p_data, '') = '' then return null; end if;
  if (select coalesce(sum(char_length(data)), 0) from learn_media where class_id is not distinct from p_class and school_id is not distinct from p_school) > 60000000 then
    raise exception 'This class has used all its space for photos and recordings.' using errcode = 'P0001';
  end if;
  insert into learn_media (class_id, school_id, data) values (p_class, p_school, p_data) returning id into i;
  return i;
end $$;
-- the posts a class (and its school) can see, newest first, with what `p_who` answered
create function public.learn_feed(p_class uuid, p_school uuid, p_who uuid, p_staff boolean) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(x order by x ->> 'at' desc), '[]'::jsonb) from (
    select jsonb_build_object('id', p.id, 'school', p.school_id is not null, 'author', p.author, 'kind', p.kind, 'body', p.body, 'data', p.data, 'media', p.media_id, 'at', p.at,
      'counts', (select coalesce(jsonb_object_agg(k, n), '{}'::jsonb) from (select case when r.kind = 'vote' then 'vote' || r.value else r.kind end as k, count(*) as n from learn_responses r where r.post_id = p.id group by 1) c),
      'mine', (select coalesce(jsonb_object_agg(r.kind, r.value), '{}'::jsonb) from learn_responses r where r.post_id = p.id and r.who = p_who),
      'comments', (select coalesce(jsonb_agg(jsonb_build_object('who', r.who, 'name', r.name, 'text', r.value)), '[]'::jsonb) from learn_responses r where r.post_id = p.id and r.kind = 'comment' and ((p_staff and (p.class_id is not null or p_class is null)) or r.who = p_who or exists (select 1 from auth.users u where u.id = r.who))),
      'responses', case when p_staff and (p.class_id is not null or p_class is null) then (select coalesce(jsonb_agg(jsonb_build_object('name', r.name, 'kind', r.kind, 'value', r.value)), '[]'::jsonb) from learn_responses r where r.post_id = p.id and r.kind <> 'comment') else '[]'::jsonb end) as x
    from learn_posts p where p.class_id = p_class or (p_school is not null and p.school_id = p_school)
    order by p.at desc limit 100) q
$$;
create function public.learn_respond(p_post uuid, p_who uuid, p_name text, p_kind text, p_value text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare p learn_posts; v text := learn_text(p_value, 300); cap integer;
begin
  select * into p from learn_posts where id = p_post;
  if p_kind is null or p_kind !~ '^(like|vote|rsvp|comment|report|slot[0-9])$' then return learn_no('bad request'); end if;
  if v = '' and p_kind not in ('like', 'report') then delete from learn_responses where post_id = p_post and who = p_who and kind = p_kind; return '{"ok":true}'; end if;
  if p_kind like 'slot%' then
    cap := coalesce((p.data -> 'slots' -> substr(p_kind, 5)::int ->> 'n')::int, 0);
    perform 1 from learn_posts where id = p_post for update;
    if (select count(*) from learn_responses where post_id = p_post and kind = p_kind and who <> p_who) >= cap then return learn_no('full'); end if;
  end if;
  insert into learn_responses (post_id, who, name, kind, value) values (p_post, p_who, p_name, p_kind, v)
    on conflict (post_id, who, kind) do update set value = excluded.value;
  return '{"ok":true}';
end $$;
create function public.learn_post_add(p_class uuid, p_school uuid, p_author text, p jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare b text := learn_text(p ->> 'body', 2000); i uuid;
begin
  if b = '' then return learn_no('empty'); end if;
  insert into learn_posts (class_id, school_id, author_id, author, kind, body, data, media_id)
    values (p_class, p_school, auth.uid(), p_author, coalesce(p ->> 'kind', 'update'), b, coalesce(p -> 'data', '{}'::jsonb), learn_media_add(p_class, p_school, p ->> 'media'))
    returning id into i;
  return jsonb_build_object('ok', true, 'id', i);
end $$;
-- a child's points as they may be shown: needs-work points only when the class allows it for that audience
create function public.learn_points(p_student uuid, p_negative boolean) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('label', label, 'icon', icon, 'value', value, 'at', at) order by at desc), '[]'::jsonb)
  from (select * from class_points where student_id = p_student and class_id = (select class_id from class_students where id = p_student) and (p_negative or value > 0) order by at desc limit 500) q
$$;
create function public.learn_portfolio(p_student uuid, p_approved_only boolean) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', w.id, 'kind', w.kind, 'body', w.body, 'media', w.media_id, 'status', w.status, 'comment', w.comment, 'at', w.at, 'activity', a.title) order by w.at desc), '[]'::jsonb)
  from class_work w left join class_activities a on a.id = w.activity_id where w.student_id = p_student and (not p_approved_only or w.status = 'approved')
$$;

-- ---------- the teacher ----------
create function public.learn_teacher(p_action text, p jsonb default '{}'::jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  cid uuid := nullif(p ->> 'class', '')::uuid;
  sid uuid := nullif(p ->> 'student', '')::uuid;
  rid uuid := nullif(p ->> 'id', '')::uuid;
  c classes; t text; vc text; b uuid; n integer;
begin
  if uid is null then return learn_no('signed out'); end if;
  if p_action = 'classes' then
    return jsonb_build_object('ok', true, 'classes', (select coalesce(jsonb_agg(jsonb_build_object('id', k.id, 'name', k.name, 'code', k.code, 'owner', k.owner = uid,
        'students', (select count(*) from class_students s where s.class_id = k.id)) order by k.created_at desc), '[]'::jsonb)
      from classes k where k.archived_at is null and learn_can(k.id)));
  end if;
  if p_action = 'staff_join' then
    select class_id into cid from class_invites where class_invites.code = upper(btrim(p ->> 'code')) and student_id is null and expires_at > now();
    if cid is null then return learn_no('code'); end if;
    insert into class_staff (class_id, user_id, name) values (cid, uid, coalesce(nullif(learn_text(p ->> 'name', 60), ''), 'Teacher')) on conflict (class_id, user_id) do update set name = excluded.name;
    delete from class_invites where class_invites.code = upper(btrim(p ->> 'code'));
    return jsonb_build_object('ok', true, 'class', cid);
  end if;
  if cid is null or not learn_can(cid) then return learn_no('not yours'); end if;
  select * into c from classes where id = cid;
  if sid is not null and not exists (select 1 from class_students where id = sid and class_id = cid) then return learn_no('not yours'); end if;

  if p_action = 'class' then
    return jsonb_build_object('ok', true, 'id', c.id, 'name', c.name, 'code', c.code, 'owner', c.owner = uid, 'school', c.school_id, 'settings', c.settings,
      'students', (select coalesce(jsonb_agg(jsonb_build_object('id', s.id, 'nick', s.nick, 'group', s.grp, 'avatar', s.avatar, 'media_ok', s.media_ok) order by lower(s.nick)), '[]'::jsonb) from class_students s where s.class_id = cid),
      'skills', (select coalesce(jsonb_agg(jsonb_build_object('id', k.id, 'label', k.label, 'icon', k.icon, 'value', k.value) order by k.value desc, k.label), '[]'::jsonb) from class_skills k where k.class_id = cid),
      'points', (select coalesce(jsonb_agg(jsonb_build_object('batch', batch, 'student', student_id, 'label', label, 'icon', icon, 'value', value, 'at', at) order by at desc), '[]'::jsonb) from (select * from class_points where class_id = cid order by at desc limit 5000) q),
      'attendance', (select coalesce(jsonb_agg(jsonb_build_object('student', a.student_id, 'day', a.day, 'status', a.status)), '[]'::jsonb) from class_attendance a join class_students s on s.id = a.student_id where s.class_id = cid and a.day > current_date - 370),
      'rewards', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'label', label, 'cost', cost) order by cost), '[]'::jsonb) from class_rewards where class_id = cid),
      'redemptions', (select coalesce(jsonb_agg(jsonb_build_object('student', r.student_id, 'label', r.label, 'cost', r.cost, 'at', r.at) order by r.at desc), '[]'::jsonb) from class_redemptions r where r.class_id = cid),
      'activities', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'title', title, 'prompt', prompt, 'due', due) order by created_at desc), '[]'::jsonb) from class_activities where class_id = cid),
      'work', (select coalesce(jsonb_agg(jsonb_build_object('id', w.id, 'student', w.student_id, 'kind', w.kind, 'body', w.body, 'media', w.media_id, 'status', w.status, 'comment', w.comment, 'at', w.at, 'activity', a.title) order by w.at desc), '[]'::jsonb) from class_work w left join class_activities a on a.id = w.activity_id where w.class_id = cid),
      'parents', (select coalesce(jsonb_agg(jsonb_build_object('id', f.id, 'student', f.student_id, 'name', f.name)), '[]'::jsonb) from class_parents f join class_students s on s.id = f.student_id where s.class_id = cid),
      'staff', (select coalesce(jsonb_agg(jsonb_build_object('id', user_id, 'name', name)), '[]'::jsonb) from class_staff where class_id = cid),
      'unread', (select coalesce(jsonb_object_agg(student_id, n_), '{}'::jsonb) from (select m.student_id, count(*) as n_ from learn_messages m where m.class_id = cid and m.student_id is not null and not m.staff
          and m.send_at > coalesce((select r.at from learn_reads r where r.student_id = m.student_id and r.reader = uid), '-infinity') group by 1) u));
  elsif p_action = 'settings' then
    update classes set settings = (select coalesce(jsonb_object_agg(key, value), '{}'::jsonb) from jsonb_each(c.settings || coalesce(p -> 'settings', '{}'::jsonb))
        where key in ('theme', 'neg_student', 'neg_parent', 'quiet_from', 'quiet_to', 'today', 'agenda', 'avoid', 'comments')) where id = cid;
  elsif p_action = 'student_add' then
    t := public.class_nick(p ->> 'nick');
    if t = '' then return learn_no('name'); end if;
    if (select count(*) from class_students where class_id = cid) >= 60 then return learn_no('limit'); end if;
    insert into class_students (class_id, nick) values (cid, t) on conflict (class_id, nick) do nothing;
  elsif p_action = 'student_update' then
    update class_students set avatar = coalesce(p -> 'avatar', avatar), media_ok = coalesce((p ->> 'media_ok')::boolean, media_ok),
      grp = case when p ? 'group' then nullif(learn_text(p ->> 'group', 20), '') else grp end where id = sid;
  elsif p_action = 'student_remove' then
    delete from class_students where id = sid;
  elsif p_action = 'login_code' then
    vc := learn_code(8);
    update class_students set login_code = vc, login_expires = now() + interval '30 days' where id = sid;
    return jsonb_build_object('ok', true, 'code', vc);
  elsif p_action = 'parent_invite' then
    if sid is null then return learn_no('student'); end if;
    vc := learn_code(8);
    insert into class_invites (code, class_id, student_id) values (vc, cid, sid);
    return jsonb_build_object('ok', true, 'code', vc);
  elsif p_action = 'parent_remove' then
    delete from class_parents f using class_students s where f.id = rid and s.id = f.student_id and s.class_id = cid;
  elsif p_action = 'staff_invite' then
    if c.owner <> uid then return learn_no('owner only'); end if;
    vc := learn_code(8);
    insert into class_invites (code, class_id) values (vc, cid);
    return jsonb_build_object('ok', true, 'code', vc);
  elsif p_action = 'staff_remove' then
    if c.owner <> uid and rid <> uid then return learn_no('owner only'); end if;
    delete from class_staff where class_id = cid and user_id = rid;
  elsif p_action = 'skills_add' then
    if (select count(*) from class_skills where class_id = cid) + jsonb_array_length(coalesce(p -> 'skills', '[]'::jsonb)) > 40 then return learn_no('limit'); end if;
    insert into class_skills (class_id, label, icon, value)
      select cid, learn_text(x ->> 'label', 40), coalesce(x ->> 'icon', 'star'), (x ->> 'value')::int from jsonb_array_elements(p -> 'skills') x;
  elsif p_action = 'skill_save' then
    update class_skills set label = learn_text(p ->> 'label', 40), icon = coalesce(p ->> 'icon', icon), value = (p ->> 'value')::int where id = rid and class_id = cid;
  elsif p_action = 'skill_remove' then
    delete from class_skills where id = rid and class_id = cid;
  elsif p_action = 'award' then
    b := gen_random_uuid();
    insert into class_points (batch, class_id, student_id, label, icon, value)
      select b, cid, s.id, k.label, k.icon, k.value from class_skills k, class_students s
      where k.id = rid and k.class_id = cid and s.class_id = cid and s.id::text in (select jsonb_array_elements_text(p -> 'students'));
    get diagnostics n = row_count;
    return jsonb_build_object('ok', n > 0, 'batch', b, 'count', n);
  elsif p_action = 'undo' then
    delete from class_points where class_id = cid and batch = (p ->> 'batch')::uuid;
  elsif p_action = 'attendance' then
    insert into class_attendance (student_id, day, status)
      select s.id, (p ->> 'day')::date, m.value from jsonb_each_text(p -> 'marks') m join class_students s on s.id::text = m.key and s.class_id = cid
      on conflict (student_id, day) do update set status = excluded.status;
  elsif p_action = 'reward_add' then
    insert into class_rewards (class_id, label, cost) values (cid, learn_text(p ->> 'label', 60), (p ->> 'cost')::int);
  elsif p_action = 'reward_remove' then
    delete from class_rewards where id = rid and class_id = cid;
  elsif p_action = 'redeem' then
    perform 1 from class_students where id = sid for update;
    select cost, label into n, t from class_rewards where id = rid and class_id = cid;
    if n is null or sid is null then return learn_no('missing'); end if;
    if (select coalesce(sum(value), 0) from class_points where student_id = sid and class_id = cid) - (select coalesce(sum(cost), 0) from class_redemptions where student_id = sid and class_id = cid) < n then return learn_no('points'); end if;
    insert into class_redemptions (student_id, class_id, label, cost) values (sid, cid, t, n);
  elsif p_action = 'activity_add' then
    insert into class_activities (class_id, title, prompt, due) values (cid, learn_text(p ->> 'title', 80), learn_text(p ->> 'prompt', 1000), nullif(p ->> 'due', '')::date);
  elsif p_action = 'activity_remove' then
    delete from class_activities where id = rid and class_id = cid;
  elsif p_action = 'review' then
    update class_work set status = p ->> 'status', comment = learn_text(p ->> 'comment', 500) where id = rid and class_id = cid;
  elsif p_action = 'work_remove' then
    delete from class_work where id = rid and class_id = cid;
  elsif p_action = 'feed' then
    return jsonb_build_object('ok', true, 'posts', learn_feed(cid, c.school_id, uid, true));
  elsif p_action = 'post' then
    return learn_post_add(cid, null, learn_name(cid), p);
  elsif p_action = 'post_remove' then
    delete from learn_posts where id = rid and class_id = cid;
  elsif p_action = 'respond' then
    if not exists (select 1 from learn_posts where id = rid and (class_id = cid or school_id = c.school_id)) then return learn_no('not yours'); end if;
    return learn_respond(rid, uid, learn_name(cid), p ->> 'kind', p ->> 'value');
  elsif p_action = 'comment_remove' then
    delete from learn_responses r using learn_posts q where q.id = rid and q.class_id = cid and r.post_id = q.id and r.who = (p ->> 'who')::uuid and r.kind = 'comment';
  elsif p_action = 'media' then
    return jsonb_build_object('ok', true, 'data', (select data from learn_media where id = rid and (class_id = cid or school_id = c.school_id)));
  elsif p_action = 'thread' then
    if sid is not null then
      insert into learn_reads (class_id, student_id, reader, staff) values (cid, sid, uid, true) on conflict (student_id, reader) do update set at = now();
    end if;
    return jsonb_build_object('ok', true,
      'messages', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'staff', staff, 'sender', sender, 'body', body, 'at', send_at) order by send_at), '[]'::jsonb) from learn_messages where class_id = cid and student_id is not distinct from sid),
      'read_at', (select max(at) from learn_reads where student_id = sid and not staff));
  elsif p_action = 'send' then
    t := learn_text(p ->> 'body', 1500);
    if t = '' then return learn_no('empty'); end if;
    insert into learn_messages (class_id, student_id, staff, sender, body, send_at)
      select cid, x.id, true, learn_name(cid), t, greatest(now(), coalesce((p ->> 'send_at')::timestamptz, now()))
      from (select sid as id where not coalesce((p ->> 'all')::boolean, false)
            union all select s.id from class_students s where s.class_id = cid and coalesce((p ->> 'all')::boolean, false)) x;
  elsif p_action = 'cancel' then
    delete from learn_messages where id = rid and class_id = cid and staff and send_at > now();
  elsif p_action = 'school' then
    select school_id into b from school_staff where school_id = (p ->> 'school')::uuid and user_id = uid and status = 'approved';
    if c.owner <> uid or b is null then return learn_no('not yours'); end if;
    update classes set school_id = b where id = cid;
  elsif p_action = 'rollover' then
    -- a new class for the new year: the same children, codes, avatars, families, portfolios and attendance. Points start
    -- again and messages stay with the old class.
    if c.owner <> uid then return learn_no('owner only'); end if;
    b := uid;
    if coalesce(p ->> 'to', '') <> '' then
      select user_id into b from school_staff where id = (p ->> 'to')::uuid and school_id = c.school_id and status = 'approved';
      if b is null then return learn_no('teacher'); end if;
    end if;
    t := coalesce(nullif(learn_text(p ->> 'name', 60), ''), c.name);
    loop vc := learn_code(6); exit when not exists (select 1 from classes k where k.code = vc); end loop;
    insert into classes (owner, name, code, school_id, settings) values (b, t, vc, c.school_id, c.settings) returning id into cid;
    insert into class_skills (class_id, label, icon, value) select cid, label, icon, value from class_skills where class_id = c.id;
    update class_students set class_id = cid, grp = null where class_id = c.id;
    update classes set archived_at = now() where id = c.id;
    return jsonb_build_object('ok', true, 'class', cid);
  else
    return learn_no('unknown');
  end if;
  return '{"ok":true}';
end $$;

-- wrong codes are counted per network address (stored only as a hash): 40 in ten minutes and that address waits
create table public.learn_attempts (
  who text not null,
  at timestamptz not null default now()
);
create index learn_attempts_who on public.learn_attempts (who, at);
alter table public.learn_attempts enable row level security;
revoke all on table public.learn_attempts from anon, authenticated;
create function public.learn_ip() returns text language sql stable as $$
  select md5(coalesce(nullif(current_setting('request.headers', true), '')::jsonb ->> 'cf-connecting-ip',
    split_part(nullif(current_setting('request.headers', true), '')::jsonb ->> 'x-forwarded-for', ',', 1), ''))
$$;
create function public.learn_slow() returns boolean language sql volatile security definer set search_path = public as $$
  select count(*) >= 40 from learn_attempts where who = learn_ip() and at > now() - interval '10 minutes'
$$;
create function public.learn_bad_code() returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  delete from learn_attempts where at < now() - interval '1 day';
  insert into learn_attempts (who) values (learn_ip());
  return learn_no('code');
end $$;

-- ---------- the student ----------
create function public.learn_student(p_token text, p_action text, p jsonb default '{}'::jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare s class_students; c classes; rid uuid := nullif(p ->> 'id', '')::uuid; k text := p ->> 'kind'; m uuid;
begin
  if p_action = 'login' then   -- a personal code (typed, or in a QR) puts this child's class on a device
    if learn_slow() then return learn_no('wait'); end if;
    select * into s from class_students where login_code = upper(btrim(p ->> 'code')) and login_expires > now();
    if not found then return learn_bad_code(); end if;
    return jsonb_build_object('ok', true, 'token', s.token);
  end if;
  if p_action = 'account' then   -- signed in (Google or email): the class this account was linked to
    select * into s from class_students where user_id = auth.uid() order by joined_at desc limit 1;
    if not found then return learn_no('missing'); end if;
    return jsonb_build_object('ok', true, 'token', s.token);
  end if;
  select * into s from class_students where token = p_token;
  if not found then return learn_no('missing'); end if;
  select * into c from classes where id = s.class_id and archived_at is null;
  if not found then return learn_no('closed'); end if;
  if p_action = 'home' then
    return jsonb_build_object('ok', true, 'class', c.name, 'nick', s.nick, 'avatar', s.avatar, 'theme', c.settings ->> 'theme',
      'today', c.settings ->> 'today', 'agenda', c.settings ->> 'agenda',
      'points', learn_points(s.id, coalesce((c.settings ->> 'neg_student')::boolean, false)),
      'balance', (select coalesce(sum(value), 0) from class_points where student_id = s.id and class_id = c.id) - (select coalesce(sum(cost), 0) from class_redemptions where student_id = s.id and class_id = c.id),
      'rewards', (select coalesce(jsonb_agg(jsonb_build_object('label', label, 'cost', cost) order by cost), '[]'::jsonb) from class_rewards where class_id = c.id),
      'activities', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'title', title, 'prompt', prompt, 'due', due) order by created_at desc), '[]'::jsonb) from class_activities where class_id = c.id),
      'work', learn_portfolio(s.id, false),
      'news', (select coalesce(jsonb_agg(jsonb_build_object('kind', kind, 'body', body, 'date', data ->> 'date', 'school', school_id is not null) order by at desc), '[]'::jsonb)
        from (select * from learn_posts where (class_id = c.id or school_id = c.school_id) and kind in ('announcement', 'event') order by at desc limit 10) q));
  elsif p_action = 'link' then
    if auth.uid() is null then return learn_no('signed out'); end if;
    update class_students set user_id = auth.uid() where id = s.id;
  elsif p_action = 'avatar' then
    if pg_column_size(p -> 'avatar') > 500 then return learn_no('too big'); end if;
    update class_students set avatar = coalesce(p -> 'avatar', avatar) where id = s.id;
  elsif p_action = 'submit' then
    if (select count(*) from class_work where student_id = s.id) >= 200 then return learn_no('limit'); end if;
    if k <> 'journal' and coalesce(p ->> 'media', '') = '' then return learn_no('empty'); end if;
    if k = 'journal' and learn_text(p ->> 'body', 4000) = '' then return learn_no('empty'); end if;
    if rid is not null and not exists (select 1 from class_activities where id = rid and class_id = c.id) then return learn_no('missing'); end if;
    m := learn_media_add(c.id, null, p ->> 'media');
    insert into class_work (class_id, student_id, activity_id, kind, body, media_id) values (c.id, s.id, rid, k, learn_text(p ->> 'body', 4000), m);
  elsif p_action = 'media' then
    return jsonb_build_object('ok', true, 'data', (select x.data from learn_media x join class_work w on w.media_id = x.id where x.id = rid and w.student_id = s.id));
  else
    return learn_no('unknown');
  end if;
  return '{"ok":true}';
end $$;

-- ---------- the parent ----------
create function public.learn_parent(p_token text, p_action text, p jsonb default '{}'::jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare f class_parents; s class_students; c classes; i class_invites; rid uuid := nullif(p ->> 'id', '')::uuid; t text;
begin
  if p_action = 'join' then
    if learn_slow() then return learn_no('wait'); end if;
    select * into i from class_invites where code = upper(btrim(p ->> 'code')) and student_id is not null and expires_at > now() for update;
    if not found then return learn_bad_code(); end if;
    t := learn_text(p ->> 'name', 60);
    if t = '' then return learn_no('name'); end if;
    if (select count(*) from class_parents where student_id = i.student_id) >= 6 then return learn_no('limit'); end if;
    insert into class_parents (student_id, name) values (i.student_id, t) returning * into f;
    delete from class_invites where code = i.code;
    return jsonb_build_object('ok', true, 'token', f.token);
  end if;
  select * into f from class_parents where token = p_token;
  if not found then return learn_no('missing'); end if;
  if p_action = 'leave' then delete from class_parents where id = f.id; return '{"ok":true}'; end if;
  select * into s from class_students where id = f.student_id;
  select * into c from classes where id = s.class_id and archived_at is null;
  if not found then return learn_no('closed'); end if;
  if p_action = 'home' then
    return jsonb_build_object('ok', true, 'parent', f.name, 'class', c.name, 'child', s.nick, 'avatar', s.avatar, 'theme', c.settings ->> 'theme', 'media_ok', s.media_ok,
      'quiet_from', c.settings ->> 'quiet_from', 'quiet_to', c.settings ->> 'quiet_to', 'comments', coalesce((c.settings ->> 'comments')::boolean, true),
      'points', learn_points(s.id, coalesce((c.settings ->> 'neg_parent')::boolean, false)),
      'attendance', (select coalesce(jsonb_agg(jsonb_build_object('day', day, 'status', status) order by day desc), '[]'::jsonb) from class_attendance where student_id = s.id),
      'work', learn_portfolio(s.id, true), 'home', f.home,
      'posts', learn_feed(c.id, c.school_id, f.id, false),
      'unread', (select count(*) from learn_messages m where m.student_id = s.id and m.staff and m.send_at <= now() and m.send_at > coalesce((select at from learn_reads where student_id = s.id and reader = f.id), '-infinity')));
  elsif p_action = 'thread' then
    insert into learn_reads (class_id, student_id, reader, staff) values (c.id, s.id, f.id, false) on conflict (student_id, reader) do update set at = now(), class_id = excluded.class_id;
    return jsonb_build_object('ok', true,
      'messages', (select coalesce(jsonb_agg(jsonb_build_object('staff', staff, 'sender', sender, 'body', body, 'at', send_at) order by send_at), '[]'::jsonb) from learn_messages where class_id = c.id and student_id = s.id and send_at <= now()),
      'read_at', (select max(at) from learn_reads where student_id = s.id and staff));
  elsif p_action = 'send' then
    t := learn_text(p ->> 'body', 1500);
    if t = '' then return learn_no('empty'); end if;
    if (select count(*) from learn_messages where student_id = s.id and not staff and send_at > now() - interval '1 day') >= 50 then return learn_no('limit'); end if;
    insert into learn_messages (class_id, student_id, staff, sender, body) values (c.id, s.id, false, f.name, t);
  elsif p_action = 'respond' then
    if not exists (select 1 from learn_posts where id = rid and (class_id = c.id or school_id = c.school_id)) then return learn_no('not yours'); end if;
    if p ->> 'kind' = 'comment' and not coalesce((c.settings ->> 'comments')::boolean, true) then return learn_no('off'); end if;
    return learn_respond(rid, f.id, f.name, p ->> 'kind', p ->> 'value');
  elsif p_action = 'home_save' then
    if pg_column_size(p -> 'home') > 30000 then return learn_no('too big'); end if;
    update class_parents set home = coalesce(p -> 'home', '{}'::jsonb) where id = f.id;
  elsif p_action = 'media' then
    return jsonb_build_object('ok', true, 'data', (select x.data from learn_media x where x.id = rid and (
      exists (select 1 from class_work w where w.media_id = x.id and w.student_id = s.id and w.status = 'approved')
      or exists (select 1 from learn_posts q where q.media_id = x.id and (q.class_id = c.id or q.school_id = c.school_id)))));
  else
    return learn_no('unknown');
  end if;
  return '{"ok":true}';
end $$;

-- ---------- the school ----------
create function public.learn_school(p_action text, p jsonb default '{}'::jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare uid uuid := auth.uid(); me school_staff; sc schools; rid uuid := nullif(p ->> 'id', '')::uuid; nm text := learn_text(p ->> 'my_name', 60);
begin
  if uid is null then return learn_no('signed out'); end if;
  if p_action = 'mine' then
    return jsonb_build_object('ok', true, 'schools', (select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'name', x.name, 'role', m.role, 'status', m.status)), '[]'::jsonb) from school_staff m join schools x on x.id = m.school_id where m.user_id = uid));
  elsif p_action = 'create' then
    if learn_text(p ->> 'name', 80) = '' or nm = '' then return learn_no('name'); end if;
    if (select count(*) from schools where created_by = uid) >= 3 then return learn_no('limit'); end if;
    insert into schools (name, code, created_by) values (learn_text(p ->> 'name', 80), learn_code(8), uid) returning * into sc;
    insert into school_staff (school_id, user_id, name, role, status) values (sc.id, uid, nm, 'leader', 'approved');
    return jsonb_build_object('ok', true, 'id', sc.id);
  elsif p_action = 'join' then
    select * into sc from schools where schools.code = upper(btrim(p ->> 'code'));
    if not found then return learn_no('code'); end if;
    if nm = '' then return learn_no('name'); end if;
    insert into school_staff (school_id, user_id, name) values (sc.id, uid, nm) on conflict (school_id, user_id) do nothing;
    return jsonb_build_object('ok', true, 'id', sc.id);
  end if;
  select * into me from school_staff where school_id = (p ->> 'school')::uuid and user_id = uid and status = 'approved';
  if not found then return learn_no('not yours'); end if;
  select * into sc from schools where id = me.school_id;
  if p_action = 'view' then
    return jsonb_build_object('ok', true, 'id', sc.id, 'name', sc.name, 'role', me.role, 'code', case when me.role = 'leader' then sc.code end,
      'staff', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'name', name, 'role', role, 'status', status) order by status desc, name), '[]'::jsonb) from school_staff where school_id = sc.id and (me.role = 'leader' or status = 'approved')),
      'classes', (select coalesce(jsonb_agg(jsonb_build_object('name', k.name, 'students', (select count(*) from class_students s where s.class_id = k.id),
          'families', (select count(*) from class_parents f join class_students s on s.id = f.student_id where s.class_id = k.id),
          'teacher', (select name from school_staff where school_id = sc.id and user_id = k.owner)) order by k.name), '[]'::jsonb) from classes k where k.school_id = sc.id and k.archived_at is null),
      'posts', learn_feed(null, sc.id, uid, me.role = 'leader'));
  elsif p_action = 'post' then
    if me.role <> 'leader' then return learn_no('leaders only'); end if;
    return learn_post_add(null, sc.id, me.name, p);
  elsif p_action = 'media' then
    return jsonb_build_object('ok', true, 'data', (select data from learn_media where id = rid and school_id = sc.id));
  end if;
  if me.role <> 'leader' then return learn_no('leaders only'); end if;
  if p_action = 'approve' then
    update school_staff set status = 'approved', role = case when p ->> 'role' = 'leader' then 'leader' else 'teacher' end where id = rid and school_id = sc.id;
  elsif p_action = 'remove' then
    if rid = me.id then return learn_no('yourself'); end if;
    update classes set school_id = null where school_id = sc.id and owner = (select user_id from school_staff where id = rid and school_id = sc.id);
    delete from school_staff where id = rid and school_id = sc.id;
  elsif p_action = 'post_remove' then
    delete from learn_posts where id = rid and school_id = sc.id;
  elsif p_action = 'comment_remove' then
    delete from learn_responses r using learn_posts q where q.id = rid and q.school_id = sc.id and r.post_id = q.id and r.who = (p ->> 'who')::uuid and r.kind = 'comment';
  else
    return learn_no('unknown');
  end if;
  return '{"ok":true}';
end $$;

-- ---------- a copy of one child's data, for the child or a parent (UK GDPR: access and portability) ----------
create function public.learn_export(p_token text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s class_students; f class_parents; neg boolean;
begin
  select * into s from class_students where token = p_token;
  if not found then
    select * into f from class_parents where token = p_token;
    if not found then return learn_no('missing'); end if;
    select * into s from class_students where id = f.student_id;
  end if;
  select coalesce((settings ->> case when f.id is null then 'neg_student' else 'neg_parent' end)::boolean, false) into neg from classes where id = s.class_id;
  return jsonb_build_object('ok', true, 'exported', now(), 'name', s.nick, 'avatar', s.avatar,
    'points', (select coalesce(jsonb_agg(to_jsonb(x) - 'id' - 'student_id' - 'class_id' - 'by' order by x.at), '[]'::jsonb) from class_points x where x.student_id = s.id and (neg or x.value > 0)),
    'rewards', (select coalesce(jsonb_agg(jsonb_build_object('label', label, 'cost', cost, 'at', at) order by at), '[]'::jsonb) from class_redemptions where student_id = s.id),
    'attendance', (select coalesce(jsonb_agg(jsonb_build_object('day', day, 'status', status) order by day), '[]'::jsonb) from class_attendance where student_id = s.id),
    'work', (select coalesce(jsonb_agg(jsonb_build_object('kind', w.kind, 'body', w.body, 'status', w.status, 'comment', w.comment, 'at', w.at, 'file', m.data) order by w.at), '[]'::jsonb)
      from class_work w left join learn_media m on m.id = w.media_id where w.student_id = s.id and (f.id is null or w.status = 'approved')),
    'messages', case when f.id is null then null else (select coalesce(jsonb_agg(jsonb_build_object('sender', sender, 'body', body, 'at', send_at) order by send_at), '[]'::jsonb) from learn_messages where student_id = s.id and send_at <= now()) end,
    'your_home_goals', f.home);
end $$;

revoke all on function public.learn_ip() from public, anon, authenticated;
revoke all on function public.learn_slow() from public, anon, authenticated;
revoke all on function public.learn_bad_code() from public, anon, authenticated;
revoke all on function public.learn_export(text) from public;
grant execute on function public.learn_export(text) to anon, authenticated;
revoke all on function public.learn_guard() from public, anon, authenticated;
revoke all on function public.learn_text(text, integer) from public, anon, authenticated;
revoke all on function public.learn_code(integer) from public, anon, authenticated;
revoke all on function public.learn_no(text) from public, anon, authenticated;
revoke all on function public.learn_can(uuid) from public, anon, authenticated;
revoke all on function public.learn_name(uuid) from public, anon, authenticated;
revoke all on function public.learn_media_add(uuid, uuid, text) from public, anon, authenticated;
revoke all on function public.learn_feed(uuid, uuid, uuid, boolean) from public, anon, authenticated;
revoke all on function public.learn_respond(uuid, uuid, text, text, text) from public, anon, authenticated;
revoke all on function public.learn_post_add(uuid, uuid, text, jsonb) from public, anon, authenticated;
revoke all on function public.learn_points(uuid, boolean) from public, anon, authenticated;
revoke all on function public.learn_portfolio(uuid, boolean) from public, anon, authenticated;
revoke all on function public.learn_teacher(text, jsonb) from public, anon;
grant execute on function public.learn_teacher(text, jsonb) to authenticated;
revoke all on function public.learn_school(text, jsonb) from public, anon;
grant execute on function public.learn_school(text, jsonb) to authenticated;
revoke all on function public.learn_student(text, text, jsonb) from public;
grant execute on function public.learn_student(text, text, jsonb) to anon, authenticated;
revoke all on function public.learn_parent(text, text, jsonb) from public;
grant execute on function public.learn_parent(text, text, jsonb) to anon, authenticated;
revoke all on function public.learn_media_drop() from public, anon, authenticated;
