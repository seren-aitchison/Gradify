-- Seating plans: several saved arrangements per class, each with its own room size and layout (rows, pairs or tables),
-- desks that can be switched off (aisles, pillars), pinned students, and a private note per student (a seating need or
-- preference). Only the class's owner can change them; assistants can read them.
-- Run after 20261231300000_marking_criteria.sql.
create table if not exists public.class_seating_plans (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  cols smallint not null check (cols between 2 and 16),
  rows smallint not null check (rows between 1 and 12),
  layout text not null default 'rows' check (layout in ('rows', 'pairs', 'tables')),
  table_size smallint not null default 4 check (table_size in (3, 4, 6)),
  blocked jsonb not null default '[]'::jsonb check (jsonb_typeof(blocked) = 'array' and jsonb_array_length(blocked) <= 200),
  seats jsonb not null default '[]'::jsonb check (jsonb_typeof(seats) = 'array' and jsonb_array_length(seats) <= 60),
  updated_at timestamptz not null default now()
);
create index if not exists class_seating_by_class on public.class_seating_plans (class_id, updated_at desc);
alter table public.class_seating_plans enable row level security;
revoke all on table public.class_seating_plans from anon, authenticated;
alter table public.class_students add column if not exists seat_note text check (seat_note is null or char_length(seat_note) <= 200);

create or replace function public.class_seating_list(p_class uuid) returns jsonb language sql stable security definer set search_path = public as $$
  select case when not exists (select 1 from public.classes c where c.id = p_class and c.archived_at is null and (c.owner = auth.uid() or exists (select 1 from public.class_assistants a where a.class_id = c.id and a.user_id = auth.uid())))
    then jsonb_build_object('ok', false, 'reason', 'not yours')
    else jsonb_build_object('ok', true,
      'students', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'nick', s.nick, 'group', s.grp, 'note', s.seat_note) order by lower(s.nick)) from public.class_students s where s.class_id = p_class), '[]'::jsonb),
      'plans', coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name, 'cols', p.cols, 'rows', p.rows, 'layout', p.layout, 'table_size', p.table_size, 'blocked', p.blocked, 'seats', p.seats) order by p.updated_at desc) from public.class_seating_plans p where p.class_id = p_class), '[]'::jsonb)) end
$$;

-- create (p_plan null) or replace a plan; every seat must be a student of this class on a desk inside the room, one student a seat
create or replace function public.class_seating_save(p_class uuid, p_plan uuid, p_name text, p_cols integer, p_rows integer, p_layout text, p_table_size integer, p_blocked jsonb, p_seats jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare nm text := left(trim(regexp_replace(coalesce(p_name, ''), '[<>]', '', 'g')), 40); pid uuid; e jsonb; seen_s uuid[] := '{}'; seen_p text[] := '{}'; sid uuid; px int; py int;
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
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

create or replace function public.class_seating_delete(p_plan uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  delete from public.class_seating_plans p using public.classes c where p.id = p_plan and c.id = p.class_id and c.owner = auth.uid();
  return jsonb_build_object('ok', found);
end $$;

create or replace function public.class_seat_note(p_student uuid, p_note text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  update public.class_students s set seat_note = nullif(left(trim(regexp_replace(coalesce(p_note, ''), '[<>]', '', 'g')), 200), '')
    where s.id = p_student and exists (select 1 from public.classes c where c.id = s.class_id and c.owner = auth.uid() and c.archived_at is null);
  return jsonb_build_object('ok', found);
end $$;

revoke all on function public.class_seating_list(uuid) from public, anon;
revoke all on function public.class_seating_save(uuid, uuid, text, integer, integer, text, integer, jsonb, jsonb) from public, anon;
revoke all on function public.class_seating_delete(uuid) from public, anon;
revoke all on function public.class_seat_note(uuid, text) from public, anon;
grant execute on function public.class_seating_list(uuid) to authenticated;
grant execute on function public.class_seating_save(uuid, uuid, text, integer, integer, text, integer, jsonb, jsonb) to authenticated;
grant execute on function public.class_seating_delete(uuid) to authenticated;
grant execute on function public.class_seat_note(uuid, text) to authenticated;
