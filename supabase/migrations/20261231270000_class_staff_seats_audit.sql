-- Co-teachers, seating plan, audit log and data export.
--   * An assistant (a teaching assistant or second teacher) is a signed-in account the owner invites with a one-time code.
--     They can see results and student pages, write comments and marks, and answer student questions. They can't set or
--     remove tasks, change settings, remove students or see the owner's other classes. The owner can remove them, and they can leave.
--   * Seating: each student can have a seat (column and row) on the teacher's plan.
--   * Audit log: who changed what in a class and when, kept by database triggers so no change can skip it.
--   * class_export(): everything a teacher holds, as one file.
-- Run after 20261231260000_class_stream_streaks.sql.
create table if not exists public.class_assistants (
  class_id uuid not null references public.classes (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (class_id, user_id)
);
create table if not exists public.class_invites (
  code text primary key check (code ~ '^[A-HJ-NP-Z2-9]{8}$'),
  class_id uuid not null references public.classes (id) on delete cascade,
  expires_at timestamptz not null default now() + interval '7 days'
);
create table if not exists public.class_audit (
  id bigint generated always as identity primary key,
  class_id uuid not null references public.classes (id) on delete cascade,
  actor uuid,
  what text not null check (char_length(what) <= 200),
  at timestamptz not null default now()
);
create index if not exists class_audit_by_class on public.class_audit (class_id, at desc);
alter table public.class_students add column if not exists seat_x smallint check (seat_x is null or seat_x between 0 and 11);
alter table public.class_students add column if not exists seat_y smallint check (seat_y is null or seat_y between 0 and 9);
alter table public.class_assistants enable row level security; alter table public.class_invites enable row level security; alter table public.class_audit enable row level security;
revoke all on table public.class_assistants from anon, authenticated;
revoke all on table public.class_invites from anon, authenticated;
revoke all on table public.class_audit from anon, authenticated;

-- audit triggers: the actor is whoever's signed in (null for a student on a device)
create or replace function public.class_audit_note(p_class uuid, p_what text) returns void language sql volatile security definer set search_path = public as $$
  insert into public.class_audit (class_id, actor, what) values (p_class, auth.uid(), left(p_what, 200))
$$;
create or replace function public.class_audit_tasks() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then perform public.class_audit_note(new.class_id, 'Set the task "' || new.title || '"');
  elsif tg_op = 'DELETE' then perform public.class_audit_note(old.class_id, 'Removed the task "' || old.title || '"');
  elsif new.title is distinct from old.title or new.due is distinct from old.due or new.opens is distinct from old.opens or new.grp is distinct from old.grp or new.mode is distinct from old.mode then perform public.class_audit_note(new.class_id, 'Changed the task "' || new.title || '"'); end if;
  return null;
end $$;
create or replace function public.class_audit_students() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'DELETE' then if exists (select 1 from public.classes where id = old.class_id) then perform public.class_audit_note(old.class_id, 'Removed the student ' || old.nick); end if;
  elsif new.grp is distinct from old.grp then perform public.class_audit_note(new.class_id, 'Moved ' || new.nick || ' to group ' || coalesce(new.grp, '(none)')); end if;
  return null;
end $$;
create or replace function public.class_audit_feedback() returns trigger language plpgsql security definer set search_path = public as $$
declare cid uuid; nick text;
begin
  select t.class_id, s.nick into cid, nick from public.class_tasks t, public.class_students s where t.id = coalesce(new.task_id, old.task_id) and s.id = coalesce(new.student_id, old.student_id);
  if cid is not null then perform public.class_audit_note(cid, case when tg_op = 'DELETE' then 'Cleared feedback for ' else 'Gave feedback to ' end || nick); end if;
  return null;
end $$;
create or replace function public.class_audit_classes() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.name is distinct from old.name then perform public.class_audit_note(new.id, 'Renamed the class to ' || new.name); end if;
  if new.code is distinct from old.code then perform public.class_audit_note(new.id, 'Changed the join code'); end if;
  if new.locked is distinct from old.locked then perform public.class_audit_note(new.id, case when new.locked then 'Locked the class' else 'Unlocked the class' end); end if;
  if new.announcement is distinct from old.announcement then perform public.class_audit_note(new.id, 'Changed the message to the class'); end if;
  return null;
end $$;
create or replace function public.class_audit_assistants() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.classes where id = coalesce(new.class_id, old.class_id)) then
    perform public.class_audit_note(coalesce(new.class_id, old.class_id), case when tg_op = 'INSERT' then 'An assistant joined' else 'An assistant was removed' end); end if;
  return null;
end $$;
create trigger class_audit_tasks after insert or update or delete on public.class_tasks for each row execute function public.class_audit_tasks();
create trigger class_audit_students after update or delete on public.class_students for each row execute function public.class_audit_students();
create trigger class_audit_feedback after insert or update or delete on public.class_feedback for each row execute function public.class_audit_feedback();
create trigger class_audit_classes after update on public.classes for each row execute function public.class_audit_classes();
create trigger class_audit_assistants after insert or delete on public.class_assistants for each row execute function public.class_audit_assistants();

create or replace function public.class_audit_list(p_class uuid) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('what', x.what, 'at', x.at, 'by', x.by) order by x.at desc), '[]'::jsonb) from (
    select a.what, a.at, case when a.actor is null then 'a student' when a.actor = c.owner then 'you' else 'an assistant' end as by
    from public.class_audit a join public.classes c on c.id = a.class_id where a.class_id = p_class and c.owner = auth.uid() order by a.at desc limit 200) x
$$;

create or replace function public.class_set_seats(p_class uuid, p_seats jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if jsonb_typeof(p_seats) <> 'array' or jsonb_array_length(p_seats) > 60 then return jsonb_build_object('ok', false, 'reason', 'seats'); end if;
  update public.class_students s set seat_x = null, seat_y = null where s.class_id = p_class;
  update public.class_students s set seat_x = (e ->> 'x')::smallint, seat_y = (e ->> 'y')::smallint
    from jsonb_array_elements(p_seats) e where s.class_id = p_class and s.id = (e ->> 'id')::uuid and (e ->> 'x') ~ '^\d{1,2}$' and (e ->> 'y') ~ '^\d$';
  return jsonb_build_object('ok', true);
exception when others then return jsonb_build_object('ok', false, 'reason', 'seats');
end $$;

create or replace function public.class_invite_assistant(p_class uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; i int;
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  delete from public.class_invites where expires_at < now();
  if (select count(*) from public.class_invites where class_id = p_class) >= 3 or (select count(*) from public.class_assistants where class_id = p_class) >= 5 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  loop c := ''; for i in 1..8 loop c := c || substr(alphabet, 1 + floor(random() * 32)::int, 1); end loop; exit when not exists (select 1 from public.class_invites where code = c); end loop;
  insert into public.class_invites (code, class_id) values (c, p_class);
  return jsonb_build_object('ok', true, 'code', c);
end $$;

create or replace function public.class_join_staff(p_code text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare inv public.class_invites; c public.classes;
begin
  if auth.uid() is null then return jsonb_build_object('ok', false, 'reason', 'signed out'); end if;
  select * into inv from public.class_invites where code = upper(regexp_replace(coalesce(p_code, ''), '[\s-]', '', 'g')) and expires_at > now();
  if not found then return jsonb_build_object('ok', false, 'reason', 'invite'); end if;
  select * into c from public.classes where id = inv.class_id and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'invite'); end if;
  if c.owner = auth.uid() then return jsonb_build_object('ok', false, 'reason', 'yours'); end if;
  insert into public.class_assistants (class_id, user_id) values (c.id, auth.uid()) on conflict do nothing;
  delete from public.class_invites where code = inv.code;
  return jsonb_build_object('ok', true, 'id', c.id, 'name', c.name);
end $$;

create or replace function public.class_staff_list(p_class uuid) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('user', a.user_id, 'who', regexp_replace(coalesce(u.email, 'an assistant'), '^(.).*(@.*)$', '\1***\2'), 'since', a.added_at) order by a.added_at), '[]'::jsonb)
  from public.class_assistants a join auth.users u on u.id = a.user_id
  where a.class_id = p_class and exists (select 1 from public.classes c where c.id = p_class and c.owner = auth.uid())
$$;

create or replace function public.class_staff_remove(p_class uuid, p_user uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not (p_user = auth.uid() or exists (select 1 from public.classes where id = p_class and owner = auth.uid())) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  delete from public.class_assistants where class_id = p_class and user_id = p_user;
  return jsonb_build_object('ok', found);
end $$;

create or replace function public.my_classes() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'code', c.code, 'role', case when c.owner = auth.uid() then 'owner' else 'assistant' end,
    'students', (select count(*) from public.class_students s where s.class_id = c.id), 'tasks', (select count(*) from public.class_tasks t where t.class_id = c.id)) order by c.created_at desc), '[]'::jsonb)
  from public.classes c where c.archived_at is null and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid()))
$$;

-- everything a teacher holds, in one file: their classes, students (nicknames and groups only), tasks, results and feedback
create or replace function public.class_export() returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('exported', now(), 'classes', coalesce(jsonb_agg(jsonb_build_object(
    'name', c.name, 'code', c.code, 'announcement', c.announcement, 'created', c.created_at,
    'students', coalesce((select jsonb_agg(jsonb_build_object('nick', s.nick, 'group', s.grp, 'joined', s.joined_at) order by s.nick) from public.class_students s where s.class_id = c.id), '[]'::jsonb),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('title', t.title, 'mode', t.mode, 'due', t.due, 'opens', t.opens, 'note', t.note, 'tags', to_jsonb(t.tags), 'url', t.url, 'cards', t.cards, 'exam', t.exam,
        'results', coalesce((select jsonb_agg(jsonb_build_object('student', s.nick, 'score', r.score, 'total', r.total, 'at', r.done_at, 'comment', f.comment, 'mark', f.mark))
          from public.class_results r join public.class_students s on s.id = r.student_id left join public.class_feedback f on f.task_id = r.task_id and f.student_id = r.student_id where r.task_id = t.id), '[]'::jsonb)) order by t.created_at)
      from public.class_tasks t where t.class_id = c.id), '[]'::jsonb)) order by c.created_at), '[]'::jsonb))
  from public.classes c where c.owner = auth.uid()
$$;

create or replace function public.class_dashboard(p_class uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare c public.classes;
begin
  select * into c from public.classes where id = p_class and (owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = classes.id and a.user_id = auth.uid())) and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'role', case when c.owner = auth.uid() then 'owner' else 'assistant' end, 'me', auth.uid(), 'name', c.name, 'code', c.code, 'announcement', c.announcement, 'locked', c.locked,
    'students', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'nick', s.nick, 'joined', s.joined_at, 'group', s.grp, 'x', s.seat_x, 'y', s.seat_y) order by lower(s.nick)) from public.class_students s where s.class_id = p_class), '[]'::jsonb),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'cards', jsonb_array_length(t.cards), 'questions', case when t.exam is null then null else jsonb_array_length(t.exam -> 'questions') end,
        'due', t.due, 'group', t.grp, 'mode', t.mode, 'url', t.url, 'only', t.only_student, 'opens', t.opens, 'open_questions', (select count(*) from public.class_questions q where q.task_id = t.id and q.reply is null), 'tags', to_jsonb(t.tags),
        'hard', coalesce((select jsonb_agg(jsonb_build_object('front', coalesce(t.cards -> (h.pos) ->> 'front', t.exam -> 'questions' -> (h.pos) ->> 'question'), 'back', coalesce(t.cards -> (h.pos) ->> 'back', t.exam -> 'questions' -> (h.pos) ->> 'answer'), 'missed', h.n) order by h.n desc, h.pos)
            from (select pos, count(*)::int as n from public.class_results r2, unnest(r2.missed) as pos where r2.task_id = t.id group by pos order by count(*) desc, pos limit 5) h), '[]'::jsonb)) order by t.created_at) from public.class_tasks t where t.class_id = p_class), '[]'::jsonb),
    'extensions', coalesce((select jsonb_agg(jsonb_build_object('task', e.task_id, 'student', e.student_id, 'due', e.due)) from public.class_extensions e join public.class_tasks t on t.id = e.task_id where t.class_id = p_class), '[]'::jsonb),
    'excused', coalesce((select jsonb_agg(jsonb_build_object('task', x.task_id, 'student', x.student_id)) from public.class_excused x join public.class_tasks t on t.id = x.task_id where t.class_id = p_class), '[]'::jsonb),
    'results', coalesce((select jsonb_agg(jsonb_build_object('task', r.task_id, 'student', r.student_id, 'score', r.score, 'total', r.total, 'at', r.done_at)) from public.class_results r join public.class_tasks t on t.id = r.task_id where t.class_id = p_class), '[]'::jsonb));
end $$;

create or replace function public.class_student_report(p_student uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.class_students; c public.classes;
begin
  select * into s from public.class_students where id = p_student;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  select * into c from public.classes where id = s.class_id and (owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = classes.id and a.user_id = auth.uid())) and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'nick', s.nick, 'group', s.grp, 'joined', s.joined_at, 'class', c.name,
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'mode', t.mode, 'url', t.url, 'tags', to_jsonb(t.tags), 'cards', jsonb_array_length(t.cards), 'only', t.only_student is not null,
        'excused', exists (select 1 from public.class_excused x where x.task_id = t.id and x.student_id = s.id),
        'due', coalesce((select e.due from public.class_extensions e where e.task_id = t.id and e.student_id = s.id), t.due), 'extended', exists (select 1 from public.class_extensions e where e.task_id = t.id and e.student_id = s.id),
        'result', (select jsonb_build_object('score', r.score, 'total', r.total, 'at', r.done_at) from public.class_results r where r.task_id = t.id and r.student_id = s.id),
        'attempts', coalesce((select jsonb_agg(jsonb_build_object('score', a.score, 'total', a.total, 'seconds', a.seconds, 'at', a.at) order by a.at) from public.class_attempts a where a.task_id = t.id and a.student_id = s.id), '[]'::jsonb),
        'missed', coalesce((select jsonb_agg(jsonb_build_object('front', coalesce(t.cards -> pos ->> 'front', t.exam -> 'questions' -> pos ->> 'question'), 'back', coalesce(t.cards -> pos ->> 'back', t.exam -> 'questions' -> pos ->> 'answer')) order by pos) from public.class_results r2, unnest(r2.missed) as pos where r2.task_id = t.id and r2.student_id = s.id), '[]'::jsonb),
        'comment', (select nullif(f.comment, '') from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'mark', (select f.mark from public.class_feedback f where f.task_id = t.id and f.student_id = s.id)) order by t.created_at desc)
      from public.class_tasks t where t.class_id = c.id and public.class_sees(t, s)), '[]'::jsonb));
end $$;

create or replace function public.class_feedback_v2(p_task uuid, p_student uuid, p_comment text, p_mark text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare cm text := left(trim(regexp_replace(coalesce(p_comment, ''), '[<>]', '', 'g')), 500); mk text := nullif(left(trim(regexp_replace(coalesce(p_mark, ''), '[<>]', '', 'g')), 12), '');
begin
  if not exists (select 1 from public.class_tasks t join public.class_students s on s.class_id = t.class_id join public.classes c on c.id = t.class_id
      where t.id = p_task and s.id = p_student and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid())) and c.archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if cm = '' and mk is null then delete from public.class_feedback where task_id = p_task and student_id = p_student;
  else insert into public.class_feedback (task_id, student_id, comment, mark) values (p_task, p_student, cm, mk) on conflict (task_id, student_id) do update set comment = excluded.comment, mark = excluded.mark, updated_at = now(); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_questions_list(p_class uuid) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', q.id, 'task', t.title, 'nick', s.nick, 'body', q.body, 'reply', q.reply, 'at', q.asked_at) order by (q.reply is null) desc, q.asked_at desc), '[]'::jsonb)
  from public.class_questions q join public.class_tasks t on t.id = q.task_id join public.class_students s on s.id = q.student_id
  where t.class_id = p_class and exists (select 1 from public.classes c where c.id = p_class and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid())) and c.archived_at is null)
$$;

create or replace function public.class_reply(p_question uuid, p_reply text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare r text := left(trim(regexp_replace(coalesce(p_reply, ''), '[<>]', '', 'g')), 500);
begin
  if r = '' then return jsonb_build_object('ok', false, 'reason', 'empty'); end if;
  update public.class_questions q set reply = r, replied_at = now() where q.id = p_question and exists (
    select 1 from public.class_tasks t join public.classes c on c.id = t.class_id where t.id = q.task_id and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid())) and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_reply(p_question uuid, p_reply text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare r text := left(trim(regexp_replace(coalesce(p_reply, ''), '[<>]', '', 'g')), 500);
begin
  if r = '' then return jsonb_build_object('ok', false, 'reason', 'empty'); end if;
  update public.class_questions q set reply = r, replied_at = now() where q.id = p_question and exists (
    select 1 from public.class_tasks t join public.classes c on c.id = t.class_id where t.id = q.task_id and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid())) and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_posts_list(p_class uuid) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('body', p.body, 'at', p.at) order by p.at desc), '[]'::jsonb)
  from public.class_posts p where p.class_id = p_class and exists (select 1 from public.classes c where c.id = p_class and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid())) and c.archived_at is null)
$$;

create or replace function public.class_mine(p_token text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.class_students; c public.classes;
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into c from public.classes where id = s.class_id and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true, 'nick', s.nick, 'class', c.name, 'announcement', c.announcement,
    'posts', coalesce((select jsonb_agg(jsonb_build_object('body', p.body, 'at', p.at) order by p.at desc) from (select * from public.class_posts where class_id = c.id order by at desc limit 5) p), '[]'::jsonb),
    'days', coalesce((select jsonb_agg(d order by d desc) from (select distinct (at at time zone 'UTC')::date as d from public.class_attempts where student_id = s.id and at > now() - interval '70 days') x(d)), '[]'::jsonb),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'mode', t.mode, 'url', t.url, 'cards', t.cards, 'exam', t.exam, 'tags', to_jsonb(t.tags),
        'excused', exists (select 1 from public.class_excused x where x.task_id = t.id and x.student_id = s.id),
        'due', coalesce((select e.due from public.class_extensions e where e.task_id = t.id and e.student_id = s.id), t.due),
        'comment', (select nullif(f.comment, '') from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'mark', (select f.mark from public.class_feedback f where f.task_id = t.id and f.student_id = s.id),
        'asks', coalesce((select jsonb_agg(jsonb_build_object('body', q.body, 'reply', q.reply) order by q.asked_at) from public.class_questions q where q.task_id = t.id and q.student_id = s.id), '[]'::jsonb),
        'result', (select jsonb_build_object('score', r.score, 'total', r.total) from public.class_results r where r.task_id = t.id and r.student_id = s.id)) order by t.created_at desc)
      from public.class_tasks t where t.class_id = c.id and public.class_sees(t, s)), '[]'::jsonb));
end $$;

revoke all on function public.class_audit_note(uuid, text) from public, anon, authenticated;
revoke all on function public.class_audit_list(uuid) from public, anon;
revoke all on function public.class_set_seats(uuid, jsonb) from public, anon;
revoke all on function public.class_invite_assistant(uuid) from public, anon;
revoke all on function public.class_join_staff(text) from public, anon;
revoke all on function public.class_staff_list(uuid) from public, anon;
revoke all on function public.class_staff_remove(uuid, uuid) from public, anon;
revoke all on function public.class_export() from public, anon;
grant execute on function public.class_audit_list(uuid) to authenticated;
grant execute on function public.class_set_seats(uuid, jsonb) to authenticated;
grant execute on function public.class_invite_assistant(uuid) to authenticated;
grant execute on function public.class_join_staff(text) to authenticated;
grant execute on function public.class_staff_list(uuid) to authenticated;
grant execute on function public.class_staff_remove(uuid, uuid) to authenticated;
grant execute on function public.class_export() to authenticated;
