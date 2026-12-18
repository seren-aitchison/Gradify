-- Co-teachers: a second kind of staff member who can do everything a teacher does in a class except
-- delete it, manage staff, read the change log or export. The owner can hand the class over to a co-teacher.
alter table public.class_assistants add column if not exists role text not null default 'assistant';
alter table public.class_assistants add constraint class_assistants_role_ck check (role in ('assistant', 'co-teacher'));
alter table public.class_invites add column if not exists role text not null default 'assistant';
alter table public.class_invites add constraint class_invites_role_ck check (role in ('assistant', 'co-teacher'));

create or replace function public.class_set_ok(p_class uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.classes c where c.id = p_class and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid() and a.role = 'co-teacher')))
$$;
revoke all on function public.class_set_ok(uuid) from public, anon;
grant execute on function public.class_set_ok(uuid) to authenticated;

create or replace function public.class_assign(p_class uuid, p_title text, p_cards jsonb, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  t text := left(trim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80);
  clean jsonb; tid uuid;
begin
  if not exists (select 1 from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if t = '' then return jsonb_build_object('ok', false, 'reason', 'title'); end if;
  if jsonb_typeof(p_cards) is distinct from 'array' then return jsonb_build_object('ok', false, 'reason', 'cards'); end if;
  -- only front and back text survive, trimmed and capped
  select coalesce(jsonb_agg(jsonb_build_object('front', left(trim(x ->> 'front'), 300), 'back', left(trim(x ->> 'back'), 300))), '[]'::jsonb) into clean
    from jsonb_array_elements(p_cards) as x where jsonb_typeof(x) = 'object' and coalesce(trim(x ->> 'front'), '') <> '' and coalesce(trim(x ->> 'back'), '') <> '';
  if jsonb_array_length(clean) < 3 then return jsonb_build_object('ok', false, 'reason', 'too few'); end if;
  if jsonb_array_length(clean) > 60 then clean := (select jsonb_agg(v) from (select v from jsonb_array_elements(clean) with ordinality as e(v, n) where n <= 60 order by n) q); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_tasks (class_id, title, cards, due) values (p_class, t, clean, p_due) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid, 'cards', jsonb_array_length(clean));
end $$;

create or replace function public.class_assign_exam(p_class uuid, p_title text, p_exam jsonb, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare ti text := left(trim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80); qs jsonb; tid uuid; tm int;
begin
  if not exists (select 1 from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if ti = '' then return jsonb_build_object('ok', false, 'reason', 'title'); end if;
  if jsonb_typeof(p_exam -> 'questions') is distinct from 'array' then return jsonb_build_object('ok', false, 'reason', 'exam'); end if;
  select coalesce(jsonb_agg(jsonb_build_object('question', left(trim(q ->> 'question'), 600), 'options', q -> 'options', 'answer', left(trim(q ->> 'answer'), 300),
      'marks', greatest(1, least(5, coalesce((q ->> 'marks')::int, 1))), 'explanation', left(coalesce(q ->> 'explanation', ''), 600))), '[]'::jsonb) into qs
    from jsonb_array_elements(p_exam -> 'questions') q
    where jsonb_typeof(q) = 'object' and coalesce(trim(q ->> 'question'), '') <> '' and jsonb_typeof(q -> 'options') = 'array' and jsonb_array_length(q -> 'options') between 2 and 6
      and not exists (select 1 from jsonb_array_elements(q -> 'options') o where jsonb_typeof(o) <> 'string' or char_length(o #>> '{}') > 300)
      and (q -> 'options') @> to_jsonb(coalesce(q ->> 'answer', '')) and coalesce(q ->> 'marks', '1') ~ '^[0-9]+$';
  if jsonb_array_length(qs) < 1 then return jsonb_build_object('ok', false, 'reason', 'no questions'); end if;
  if jsonb_array_length(qs) > 40 then qs := (select jsonb_agg(v) from (select v from jsonb_array_elements(qs) with ordinality e(v, n) where n <= 40 order by n) z); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  select sum((v ->> 'marks')::int) into tm from jsonb_array_elements(qs) v;
  insert into public.class_tasks (class_id, title, cards, due, mode, exam) values (p_class, ti, '[]'::jsonb, p_due, 'exam', jsonb_build_object('title', ti, 'questions', qs, 'totalMarks', tm)) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

create or replace function public.class_assign_link(p_class uuid, p_title text, p_url text, p_due date, p_note text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare ti text := left(trim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80); u text := left(trim(coalesce(p_url, '')), 300); tid uuid;
begin
  if not exists (select 1 from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if ti = '' then return jsonb_build_object('ok', false, 'reason', 'title'); end if;
  if u !~ '^https://[^[:space:]<>"]+$' then return jsonb_build_object('ok', false, 'reason', 'url'); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_tasks (class_id, title, cards, due, mode, url, note) values (p_class, ti, '[]'::jsonb, p_due, 'link', u, nullif(left(trim(regexp_replace(coalesce(p_note, ''), '[<>]', '', 'g')), 500), '')) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

create or replace function public.class_assign_written(p_class uuid, p_title text, p_question text, p_scheme text, p_marks integer, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare ti text := left(trim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80); q text := left(trim(regexp_replace(coalesce(p_question, ''), '[<>]', '', 'g')), 1500); sc text := left(trim(regexp_replace(coalesce(p_scheme, ''), '[<>]', '', 'g')), 3000); tid uuid;
begin
  if not exists (select 1 from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if ti = '' then return jsonb_build_object('ok', false, 'reason', 'title'); end if;
  if char_length(q) < 5 or char_length(sc) < 5 or p_marks is null or p_marks not between 1 and 50 then return jsonb_build_object('ok', false, 'reason', 'written'); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_tasks (class_id, title, cards, due, mode, written) values (p_class, ti, '[]'::jsonb, p_due, 'written', jsonb_build_object('question', q, 'scheme', sc, 'marks', p_marks)) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

create or replace function public.class_excuse(p_task uuid, p_student uuid, p_on boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not exists (select 1 from public.class_tasks t join public.class_students s on s.class_id = t.class_id join public.classes c on c.id = t.class_id
      where t.id = p_task and s.id = p_student and public.class_set_ok(c.id) and c.archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if coalesce(p_on, false) then insert into public.class_excused (task_id, student_id) values (p_task, p_student) on conflict do nothing;
  else delete from public.class_excused where task_id = p_task and student_id = p_student; end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_extend(p_task uuid, p_student uuid, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not exists (select 1 from public.class_tasks t join public.class_students s on s.class_id = t.class_id join public.classes c on c.id = t.class_id
      where t.id = p_task and s.id = p_student and public.class_set_ok(c.id) and c.archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if p_due is null then delete from public.class_extensions where task_id = p_task and student_id = p_student;
  else insert into public.class_extensions (task_id, student_id, due) values (p_task, p_student, p_due) on conflict (task_id, student_id) do update set due = excluded.due; end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_feedback_set(p_task uuid, p_student uuid, p_comment text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare cm text := left(trim(regexp_replace(coalesce(p_comment, ''), '[<>]', '', 'g')), 500);
begin
  if not exists (select 1 from public.class_tasks t join public.class_students s on s.class_id = t.class_id join public.classes c on c.id = t.class_id
      where t.id = p_task and s.id = p_student and public.class_set_ok(c.id) and c.archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if cm = '' then delete from public.class_feedback where task_id = p_task and student_id = p_student;
  else insert into public.class_feedback (task_id, student_id, comment) values (p_task, p_student, cm) on conflict (task_id, student_id) do update set comment = excluded.comment, updated_at = now(); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_remove_student(p_student uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  delete from public.class_students s using public.classes c where s.id = p_student and c.id = s.class_id and public.class_set_ok(c.id);
  return found;
end $$;

create or replace function public.class_remove_task(p_task uuid) returns boolean language plpgsql volatile security definer set search_path = public as $$
begin
  delete from public.class_tasks t using public.classes c where t.id = p_task and c.id = t.class_id and public.class_set_ok(c.id);
  return found;
end $$;

create or replace function public.class_revision(p_class uuid, p_title text, p_mode text, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare ti text := coalesce(nullif(left(trim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80), ''), 'Revise what we missed'); picked jsonb; cnt int; tid uuid;
begin
  if not exists (select 1 from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if p_mode not in ('cards', 'quiz', 'game') then return jsonb_build_object('ok', false, 'reason', 'mode'); end if;
  with misses as (
    select t.id as task, t.created_at, pos, count(*)::int as n, t.cards -> pos as card
    from public.class_tasks t join public.class_results r on r.task_id = t.id, unnest(r.missed) as pos
    where t.class_id = p_class and t.mode in ('cards', 'quiz', 'game') and t.cards -> pos is not null group by t.id, t.created_at, pos
  ), ranked as (
    select card, n, row_number() over (partition by task order by n desc, pos) as rk, task from misses
  ), mixed as (
    select distinct on (lower(card ->> 'front')) card, n, rk, task from ranked order by lower(card ->> 'front'), n desc
  ), top as (select card, row_number() over (order by rk, n desc, task) as o from mixed order by rk, n desc, task limit 20)
  select coalesce(jsonb_agg(jsonb_build_object('front', card ->> 'front', 'back', card ->> 'back') order by o), '[]'::jsonb) into picked from top;
  cnt := jsonb_array_length(picked);
  if cnt < 3 then return jsonb_build_object('ok', false, 'reason', 'few'); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_tasks (class_id, title, cards, due, mode, tags, note) values (p_class, ti, picked, p_due, p_mode, array['revision'], 'Made from the cards the class missed most.') returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid, 'cards', cnt);
end $$;

create or replace function public.class_roster_add(p_class uuid, p_names text[], p_group text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  g text := nullif(left(trim(regexp_replace(coalesce(p_group, ''), '[<>]', '', 'g')), 20), '');
  nm text; base text; cand text; k int; have int; added jsonb := '[]'::jsonb; skipped jsonb := '[]'::jsonb; sid uuid; tok text; i int := 0;
begin
  if not exists (select 1 from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  select count(*) into have from public.class_students where class_id = p_class;
  foreach nm in array coalesce(p_names, '{}') loop
    i := i + 1; exit when i > 80;
    base := public.class_nick(nm);
    if base = '' then continue; end if;
    if not public.class_name_ok(base) then skipped := skipped || to_jsonb(base); continue; end if;
    if have >= 60 then skipped := skipped || to_jsonb(base); continue; end if;
    cand := base; k := 1;
    while exists (select 1 from public.class_students where class_id = p_class and lower(nick) = lower(cand)) loop k := k + 1; cand := left(base, 17) || ' ' || k; end loop;
    insert into public.class_students (class_id, nick, grp) values (p_class, cand, g) returning id, token into sid, tok;
    have := have + 1; added := added || jsonb_build_object('id', sid, 'nick', cand, 'token', tok);
  end loop;
  return jsonb_build_object('ok', true, 'added', added, 'skipped', skipped);
end $$;

create or replace function public.class_roster_slips(p_class uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not exists (select 1 from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'slips', coalesce((select jsonb_agg(jsonb_build_object('nick', s.nick, 'group', s.grp, 'token', s.token) order by lower(s.nick)) from public.class_students s where s.class_id = p_class), '[]'::jsonb));
end $$;

create or replace function public.class_schedule_now(p_class uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not exists (select 1 from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if not exists (select 1 from public.class_schedule where class_id = p_class and enabled) then return jsonb_build_object('ok', false, 'reason', 'off'); end if;
  return public.class_schedule_run(p_class, true);
end $$;

create or replace function public.class_schedule_set(p_class uuid, p_enabled boolean, p_every int, p_size int, p_mode text, p_due_days int) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not exists (select 1 from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if p_mode not in ('cards', 'quiz', 'game') or p_every not between 2 and 30 or p_size not between 5 and 20 or p_due_days not between 1 and 14 then return jsonb_build_object('ok', false, 'reason', 'range'); end if;
  insert into public.class_schedule (class_id, enabled, every_days, size, mode, due_days, next_run)
  values (p_class, coalesce(p_enabled, false), p_every, p_size, p_mode, p_due_days, (now() at time zone 'utc')::date)
  on conflict (class_id) do update set enabled = excluded.enabled, every_days = excluded.every_days, size = excluded.size, mode = excluded.mode, due_days = excluded.due_days,
    next_run = case when class_schedule.enabled then class_schedule.next_run else excluded.next_run end;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_seat_note(p_student uuid, p_note text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  update public.class_students s set seat_note = nullif(left(trim(regexp_replace(coalesce(p_note, ''), '[<>]', '', 'g')), 200), '')
    where s.id = p_student and exists (select 1 from public.classes c where c.id = s.class_id and public.class_set_ok(c.id) and c.archived_at is null);
  return jsonb_build_object('ok', found);
end $$;

create or replace function public.class_seating_delete(p_plan uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  delete from public.class_seating_plans p using public.classes c where p.id = p_plan and c.id = p.class_id and public.class_set_ok(c.id);
  return jsonb_build_object('ok', found);
end $$;

create or replace function public.class_seating_save(p_class uuid, p_plan uuid, p_name text, p_cols integer, p_rows integer, p_layout text, p_table_size integer, p_blocked jsonb, p_seats jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare nm text := left(trim(regexp_replace(coalesce(p_name, ''), '[<>]', '', 'g')), 40); pid uuid; e jsonb; seen_s uuid[] := '{}'; seen_p text[] := '{}'; sid uuid; px int; py int;
begin
  if not exists (select 1 from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if nm = '' then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  if p_cols not between 2 and 16 or p_rows not between 1 and 12 or p_layout not in ('rows', 'pairs', 'tables') or p_table_size not in (3, 4, 6) then return jsonb_build_object('ok', false, 'reason', 'room'); end if;
  if jsonb_typeof(p_seats) <> 'array' or jsonb_array_length(p_seats) > 60 or jsonb_typeof(p_blocked) <> 'array' or jsonb_array_length(p_blocked) > 200 then return jsonb_build_object('ok', false, 'reason', 'seats'); end if;
  for e in select * from jsonb_array_elements(p_seats) loop
    sid := (e ->> 'id')::uuid; px := (e ->> 'x')::int; py := (e ->> 'y')::int;
    if px not between 0 and p_cols - 1 or py not between 0 and p_rows - 1 or sid = any (seen_s) or (px || ',' || py) = any (seen_p)
       or not exists (select 1 from public.class_students where id = sid and class_id = p_class) then return jsonb_build_object('ok', false, 'reason', 'seats'); end if;
    seen_s := seen_s || sid; seen_p := seen_p || (px || ',' || py);
  end loop;
  if p_plan is null then
    if (select count(*) from public.class_seating_plans where class_id = p_class) >= 10 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
    insert into public.class_seating_plans (class_id, name, cols, rows, layout, table_size, blocked, seats) values (p_class, nm, p_cols, p_rows, p_layout, p_table_size, p_blocked, p_seats) returning id into pid;
  else
    update public.class_seating_plans set name = nm, cols = p_cols, rows = p_rows, layout = p_layout, table_size = p_table_size, blocked = p_blocked, seats = p_seats, updated_at = now() where id = p_plan and class_id = p_class returning id into pid;
    if pid is null then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  end if;
  return jsonb_build_object('ok', true, 'id', pid);
exception when others then return jsonb_build_object('ok', false, 'reason', 'seats');
end $$;

create or replace function public.class_set_group(p_student uuid, p_group text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare g text := nullif(left(trim(regexp_replace(coalesce(p_group, ''), '[<>]', '', 'g')), 20), '');
begin
  update public.class_students s set grp = g where s.id = p_student and exists (select 1 from public.classes c where c.id = s.class_id and public.class_set_ok(c.id) and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_set_seats(p_class uuid, p_seats jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not exists (select 1 from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if jsonb_typeof(p_seats) <> 'array' or jsonb_array_length(p_seats) > 60 then return jsonb_build_object('ok', false, 'reason', 'seats'); end if;
  update public.class_students s set seat_x = null, seat_y = null where s.class_id = p_class;
  update public.class_students s set seat_x = (e ->> 'x')::smallint, seat_y = (e ->> 'y')::smallint
    from jsonb_array_elements(p_seats) e where s.class_id = p_class and s.id = (e ->> 'id')::uuid and (e ->> 'x') ~ '^\d{1,2}$' and (e ->> 'y') ~ '^\d$';
  return jsonb_build_object('ok', true);
exception when others then return jsonb_build_object('ok', false, 'reason', 'seats');
end $$;

create or replace function public.class_task_edit(p_task uuid, p_title text, p_note text, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare ti text := left(trim(regexp_replace(coalesce(p_title, ''), '[<>]', '', 'g')), 80);
begin
  if ti = '' then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  update public.class_tasks t set title = ti, note = nullif(left(trim(regexp_replace(coalesce(p_note, ''), '[<>]', '', 'g')), 500), ''), due = p_due
    where t.id = p_task and exists (select 1 from public.classes c where c.id = t.class_id and public.class_set_ok(c.id) and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_task_only(p_task uuid, p_student uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  update public.class_tasks t set only_student = p_student, grp = case when p_student is null then t.grp else null end
    where t.id = p_task and exists (select 1 from public.classes c where c.id = t.class_id and public.class_set_ok(c.id) and c.archived_at is null)
      and (p_student is null or exists (select 1 from public.class_students s where s.id = p_student and s.class_id = t.class_id));
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_task_opens(p_task uuid, p_opens date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  update public.class_tasks t set opens = p_opens where t.id = p_task and exists (select 1 from public.classes c where c.id = t.class_id and public.class_set_ok(c.id) and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_task_options(p_task uuid, p_group text, p_mode text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare g text := nullif(left(trim(regexp_replace(coalesce(p_group, ''), '[<>]', '', 'g')), 20), '');
begin
  if p_mode not in ('cards', 'quiz', 'game') then return jsonb_build_object('ok', false, 'reason', 'mode'); end if;
  update public.class_tasks t set grp = g, mode = p_mode where t.id = p_task and t.mode in ('cards', 'quiz', 'game') and exists (select 1 from public.classes c where c.id = t.class_id and public.class_set_ok(c.id) and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_task_tags(p_task uuid, p_tags text[]) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t text[];
begin
  select coalesce(array_agg(x order by n), '{}') into t from (select left(trim(regexp_replace(v, '[<>,]', '', 'g')), 30) as x, min(n) as n from unnest(coalesce(p_tags, '{}')) with ordinality as e(v, n) group by 1) z where x <> '' and n <= 12;
  t := t[1:5];
  update public.class_tasks k set tags = coalesce(t, '{}') where k.id = p_task and exists (select 1 from public.classes c where c.id = k.class_id and public.class_set_ok(c.id) and c.archived_at is null);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'tags', to_jsonb(coalesce(t, '{}')));
end $$;

create or replace function public.class_template_save(p_task uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_tasks; tid uuid;
begin
  select k.* into t from public.class_tasks k join public.classes c on c.id = k.class_id where k.id = p_task and public.class_set_ok(c.id);
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if (select count(*) from public.class_templates where owner = auth.uid()) >= 50 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_templates (title, mode, cards, note, url, exam, written, tags) values (t.title, t.mode, t.cards, t.note, t.url, t.exam, t.written, t.tags) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

create or replace function public.class_template_use(p_template uuid, p_class uuid, p_due date) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_templates; tid uuid;
begin
  select * into t from public.class_templates where id = p_template and owner = auth.uid();
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if not exists (select 1 from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if (select count(*) from public.class_tasks where class_id = p_class) >= 30 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_tasks (class_id, title, cards, due, note, mode, url, exam, written, tags) values (p_class, t.title, t.cards, p_due, t.note, t.mode, t.url, t.exam, t.written, t.tags) returning id into tid;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

create or replace function public.class_update(p_class uuid, p_name text, p_announcement text, p_locked boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare nm text := left(trim(regexp_replace(coalesce(p_name, ''), '[<>]', '', 'g')), 60);
  msg text := nullif(left(trim(regexp_replace(coalesce(p_announcement, ''), '[<>]', '', 'g')), 500), ''); before text;
begin
  if nm = '' then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  select announcement into before from public.classes where id = p_class and public.class_set_ok(classes.id) and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  update public.classes set name = nm, announcement = msg, locked = coalesce(p_locked, false) where id = p_class;
  if msg is not null and msg is distinct from before then
    insert into public.class_posts (class_id, body) values (p_class, msg);
    delete from public.class_posts where class_id = p_class and id not in (select id from public.class_posts where class_id = p_class order by at desc limit 30);
  end if;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_invite_staff(p_class uuid, p_role text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text; i int;
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  delete from public.class_invites where expires_at < now();
  if (select count(*) from public.class_invites where class_id = p_class) >= 3 or (select count(*) from public.class_assistants where class_id = p_class) >= 5 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  loop c := ''; for i in 1..8 loop c := c || substr(alphabet, 1 + floor(random() * 32)::int, 1); end loop; exit when not exists (select 1 from public.class_invites where code = c); end loop;
  insert into public.class_invites (code, class_id, role) values (c, p_class, case when p_role = 'co-teacher' then 'co-teacher' else 'assistant' end);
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
  insert into public.class_assistants (class_id, user_id, role) values (c.id, auth.uid(), inv.role) on conflict (class_id, user_id) do update set role = excluded.role where excluded.role = 'co-teacher';
  delete from public.class_invites where code = inv.code;
  return jsonb_build_object('ok', true, 'id', c.id, 'name', c.name, 'role', inv.role);
end $$;
create or replace function public.class_staff_list(p_class uuid) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('user', a.user_id, 'role', a.role, 'who', regexp_replace(coalesce(u.email, 'a colleague'), '^(.).*(@.*)$', '\1***\2'), 'since', a.added_at) order by a.added_at), '[]'::jsonb)
  from public.class_assistants a join auth.users u on u.id = a.user_id
  where a.class_id = p_class and public.class_set_ok(p_class)
$$;
create or replace function public.class_staff_role(p_class uuid, p_user uuid, p_role text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if p_role not in ('assistant', 'co-teacher') then return jsonb_build_object('ok', false, 'reason', 'range'); end if;
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  update public.class_assistants set role = p_role where class_id = p_class and user_id = p_user;
  return jsonb_build_object('ok', found);
end $$;
create or replace function public.class_transfer(p_class uuid, p_user uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if not exists (select 1 from public.class_assistants where class_id = p_class and user_id = p_user and role = 'co-teacher') then return jsonb_build_object('ok', false, 'reason', 'cotutor'); end if;
  delete from public.class_assistants where class_id = p_class and user_id = p_user;
  update public.classes set owner = p_user where id = p_class;
  insert into public.class_assistants (class_id, user_id, role) values (p_class, auth.uid(), 'co-teacher') on conflict (class_id, user_id) do update set role = 'co-teacher';
  insert into public.class_audit (class_id, actor, what) values (p_class, auth.uid(), 'Handed the class over to a co-teacher');
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.class_dashboard(p_class uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare c public.classes;
begin
  select * into c from public.classes where id = p_class and (owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = classes.id and a.user_id = auth.uid())) and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'role', case when c.owner = auth.uid() then 'owner' else coalesce((select a.role from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid()), 'assistant') end, 'me', auth.uid(), 'name', c.name, 'code', c.code, 'announcement', c.announcement, 'locked', c.locked,
    'students', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'nick', s.nick, 'joined', s.joined_at, 'group', s.grp, 'x', s.seat_x, 'y', s.seat_y) order by lower(s.nick)) from public.class_students s where s.class_id = p_class), '[]'::jsonb),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'title', t.title, 'note', t.note, 'cards', jsonb_array_length(t.cards), 'questions', case when t.exam is null then null else jsonb_array_length(t.exam -> 'questions') end,
        'due', t.due, 'group', t.grp, 'mode', t.mode, 'url', t.url, 'only', t.only_student, 'opens', t.opens, 'open_questions', (select count(*) from public.class_questions q where q.task_id = t.id and q.reply is null), 'tags', to_jsonb(t.tags),
        'hard', coalesce((select jsonb_agg(jsonb_build_object('front', coalesce(t.cards -> (h.pos) ->> 'front', t.exam -> 'questions' -> (h.pos) ->> 'question'), 'back', coalesce(t.cards -> (h.pos) ->> 'back', t.exam -> 'questions' -> (h.pos) ->> 'answer'), 'missed', h.n) order by h.n desc, h.pos)
            from (select pos, count(*)::int as n from public.class_results r2, unnest(r2.missed) as pos where r2.task_id = t.id group by pos order by count(*) desc, pos limit 5) h), '[]'::jsonb)) order by t.created_at) from public.class_tasks t where t.class_id = p_class), '[]'::jsonb),
    'extensions', coalesce((select jsonb_agg(jsonb_build_object('task', e.task_id, 'student', e.student_id, 'due', e.due)) from public.class_extensions e join public.class_tasks t on t.id = e.task_id where t.class_id = p_class), '[]'::jsonb),
    'excused', coalesce((select jsonb_agg(jsonb_build_object('task', x.task_id, 'student', x.student_id)) from public.class_excused x join public.class_tasks t on t.id = x.task_id where t.class_id = p_class), '[]'::jsonb),
    'results', coalesce((select jsonb_agg(jsonb_build_object('task', r.task_id, 'student', r.student_id, 'score', r.score, 'total', r.total, 'at', r.done_at)) from public.class_results r join public.class_tasks t on t.id = r.task_id where t.class_id = p_class), '[]'::jsonb));
end $$;
create or replace function public.my_classes() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'code', c.code, 'role', case when c.owner = auth.uid() then 'owner' else coalesce((select a.role from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid()), 'assistant') end,
    'students', (select count(*) from public.class_students s where s.class_id = c.id), 'tasks', (select count(*) from public.class_tasks t where t.class_id = c.id)) order by c.created_at desc), '[]'::jsonb)
  from public.classes c where c.archived_at is null and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid()))
$$;
revoke all on function public.class_invite_staff(uuid, text) from public, anon;
revoke all on function public.class_staff_role(uuid, uuid, text) from public, anon;
revoke all on function public.class_transfer(uuid, uuid) from public, anon;
grant execute on function public.class_invite_staff(uuid, text) to authenticated;
grant execute on function public.class_staff_role(uuid, uuid, text) to authenticated;
grant execute on function public.class_transfer(uuid, uuid) to authenticated;
