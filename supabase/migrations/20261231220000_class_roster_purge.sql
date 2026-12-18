-- Classes: add a whole class from a list of names (a teacher's register), each with their own login link so no one needs to
-- pick or remember a nickname, and a purge of finished classes (data retention: nothing is kept for ever).
-- Run after 20261231210000_device_tokens.sql.

-- add students by name. Names are cleaned and checked like a nickname a student would type; the ones that fail are handed back, not added.
create or replace function public.class_roster_add(p_class uuid, p_names text[], p_group text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  g text := nullif(left(trim(regexp_replace(coalesce(p_group, ''), '[<>]', '', 'g')), 20), '');
  nm text; base text; cand text; k int; have int; added jsonb := '[]'::jsonb; skipped jsonb := '[]'::jsonb; sid uuid; tok text; i int := 0;
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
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

-- login slips: every student's nickname and their private token, for the teacher to print and hand out
create or replace function public.class_roster_slips(p_class uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
begin
  if not exists (select 1 from public.classes where id = p_class and owner = auth.uid() and archived_at is null) then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  return jsonb_build_object('ok', true, 'slips', coalesce((select jsonb_agg(jsonb_build_object('nick', s.nick, 'group', s.grp, 'token', s.token) order by lower(s.nick)) from public.class_students s where s.class_id = p_class), '[]'::jsonb));
end $$;

-- retention: classes finished more than p_months months ago are deleted with everything in them (students, tasks, results, attempts).
-- Run from a schedule with the service role (docs/CLASSES.md); never callable by a learner or a teacher.
create or replace function public.class_purge_old(p_months integer) returns integer language plpgsql volatile security definer set search_path = public as $$
declare n integer;
begin
  if p_months is null or p_months < 1 then return 0; end if;
  delete from public.classes where archived_at is not null and archived_at < now() - make_interval(months => p_months);
  get diagnostics n = row_count;
  return n;
end $$;

revoke all on function public.class_roster_add(uuid, text[], text) from public, anon;
revoke all on function public.class_roster_slips(uuid) from public, anon;
revoke all on function public.class_purge_old(integer) from public, anon, authenticated;
grant execute on function public.class_roster_add(uuid, text[], text) to authenticated;
grant execute on function public.class_roster_slips(uuid) to authenticated;
grant execute on function public.class_purge_old(integer) to service_role;
