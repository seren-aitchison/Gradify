-- Teacher tools for classes: a message to the class, lock the class to new joiners, a new join code, rename, and a note, title and
-- due date on each task that can be edited after it is set. Students see the message and the notes; nothing else about them changes.

alter table public.classes add column if not exists announcement text check (announcement is null or char_length(announcement) <= 500);
alter table public.classes add column if not exists locked boolean not null default false;
alter table public.class_tasks add column if not exists note text check (note is null or char_length(note) <= 500);

create or replace function public.class_update(p_class uuid, p_name text, p_announcement text, p_locked boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare nm text := left(trim(regexp_replace(coalesce(p_name, ''), '[<>]', '', 'g')), 60);
begin
  if nm = '' then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  update public.classes set name = nm, announcement = nullif(left(trim(regexp_replace(coalesce(p_announcement, ''), '[<>]', '', 'g')), 500), ''), locked = coalesce(p_locked, false)
    where id = p_class and owner = auth.uid() and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_new_code(p_class uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; i int; tries int := 0;
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  loop
    c := ''; for i in 1..6 loop c := c || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1); end loop;
    exit when not exists (select 1 from public.classes where code = c); tries := tries + 1; exit when tries > 20;
  end loop;
  update public.classes set code = c where id = p_class;
  return jsonb_build_object('ok', true, 'code', c);
end $$;

create or replace function public.class_task_edit(p_task uuid, p_title text, p_note text, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare ti text := left(trim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80);
begin
  if ti = '' then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  update public.class_tasks t set title = ti, note = nullif(left(trim(regexp_replace(coalesce(p_note, ''), '[<>]', '', 'g')), 500), ''), due = p_due
    where t.id = p_task and exists (select 1 from public.classes c where c.id = t.class_id and c.owner = auth.uid() and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_dashboard(p_class uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare c public.classes;
begin
  select * into c from public.classes where id = p_class and owner = auth.uid() and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'name', c.name, 'code', c.code, 'announcement', c.announcement, 'locked', c.locked,
    'students', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'nick', s.nick, 'joined', s.joined_at) order by lower(s.nick)) from public.class_students s where s.class_id = p_class), '[]'::jsonb),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'cards', jsonb_array_length(t.cards), 'due', t.due,
        'hard', coalesce((select jsonb_agg(jsonb_build_object('front', t.cards -> (h.pos) ->> 'front', 'back', t.cards -> (h.pos) ->> 'back', 'missed', h.n) order by h.n desc, h.pos)
            from (select pos, count(*)::int as n from public.class_results r2, unnest(r2.missed) as pos where r2.task_id = t.id group by pos order by count(*) desc, pos limit 5) h), '[]'::jsonb)) order by t.created_at) from public.class_tasks t where t.class_id = p_class), '[]'::jsonb),
    'results', coalesce((select jsonb_agg(jsonb_build_object('task', r.task_id, 'student', r.student_id, 'score', r.score, 'total', r.total, 'at', r.done_at)) from public.class_results r join public.class_tasks t on t.id = r.task_id where t.class_id = p_class), '[]'::jsonb));
end $$;

create or replace function public.class_mine(p_token text) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare s public.class_students; c public.classes;
begin
  select * into s from public.class_students where token = coalesce(p_token, '');
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  select * into c from public.classes where id = s.class_id and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true, 'nick', s.nick, 'class', c.name, 'announcement', c.announcement,
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'cards', t.cards, 'due', t.due, 'result', (select jsonb_build_object('score', r.score, 'total', r.total) from public.class_results r where r.task_id = t.id and r.student_id = s.id)) order by t.created_at desc) from public.class_tasks t where t.class_id = c.id), '[]'::jsonb));
end $$;

create or replace function public.class_join(p_code text, p_nick text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  c public.classes; n text := public.class_nick(p_nick); cand text; k int := 1; tok text;
begin
  select * into c from public.classes where code = upper(trim(coalesce(p_code, ''))) and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if c.locked then return jsonb_build_object('ok', false, 'reason', 'locked'); end if;
  if n = '' then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  if not public.class_name_ok(n) then return jsonb_build_object('ok', false, 'reason', 'rude_name'); end if;
  if (select count(*) from public.class_students where class_id = c.id) >= 60 then return jsonb_build_object('ok', false, 'reason', 'full'); end if;
  cand := n;
  while exists (select 1 from public.class_students where class_id = c.id and lower(nick) = lower(cand)) loop k := k + 1; cand := left(n, 17) || ' ' || k; end loop;
  insert into public.class_students (class_id, nick) values (c.id, cand) returning token into tok;
  return jsonb_build_object('ok', true, 'token', tok, 'nick', cand, 'class', c.name);
end $$;

revoke all on function public.class_update(uuid, text, text, boolean) from public, anon;
revoke all on function public.class_new_code(uuid) from public, anon;
revoke all on function public.class_task_edit(uuid, text, text, date) from public, anon;
grant execute on function public.class_update(uuid, text, text, boolean) to authenticated;
grant execute on function public.class_new_code(uuid) to authenticated;
grant execute on function public.class_task_edit(uuid, text, text, date) to authenticated;
