-- Library programme: grow the shared teacher library with checked content and show where it came from.
--  * verified_on   a moderator has checked the set (a person's act, separate from "approved to be shown")
--  * remixes       how many times other teachers saved a copy to edit; remixed_from names the original
--  * source        'teacher' (offered by a teacher) or 'pack' (imported by a moderator from a pack)
--  * licence/credit  for a pack: original work, public domain or Creative Commons with the credit line
-- A moderator imports a pack with library_seed; nothing is verified until a moderator says so.
alter table public.class_templates add column if not exists verified_on date;
alter table public.class_templates add column if not exists remixes int not null default 0;
alter table public.class_templates add column if not exists remixed_from uuid references public.class_templates (id) on delete set null;
alter table public.class_templates add column if not exists source text not null default 'teacher';
alter table public.class_templates add column if not exists licence text;
alter table public.class_templates add column if not exists credit text;
alter table public.class_templates add constraint class_templates_source_ck check (source in ('teacher', 'pack'));
alter table public.class_templates add constraint class_templates_licence_ck check (licence is null or licence in ('original', 'cc0', 'cc-by', 'cc-by-sa'));
alter table public.class_templates add constraint class_templates_credit_ck check (credit is null or char_length(credit) <= 160);

-- Moderators mark a public set as checked (or take the mark off).
create or replace function public.library_verify(p_template uuid, p_on boolean) returns jsonb language plpgsql volatile security definer set search_path = public as $$
begin
  if not public.is_library_moderator() then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  update public.class_templates set verified_on = case when p_on then current_date else null end where id = p_template and status = 'public';
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  return jsonb_build_object('ok', true);
end $$;

-- A moderator imports up to 25 sets at once. Each is public straight away (a moderator is the reviewer) but not verified.
-- Item: { title, subject, year, topic, board, description, licence, credit, cards: [{ front, back }] }.
create or replace function public.library_seed(p_items jsonb) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare it jsonb; n int := 0; bad jsonb := '[]'::jsonb; c jsonb; ok boolean; i int := 0; lic text;
begin
  if not public.is_library_moderator() then return jsonb_build_object('ok', false, 'reason', 'not yours'); end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 or jsonb_array_length(p_items) > 25 then return jsonb_build_object('ok', false, 'reason', 'size'); end if;
  for it in select * from jsonb_array_elements(p_items) loop
    i := i + 1; lic := it ->> 'licence';
    ok := coalesce(public.lib_clean(it ->> 'title', 80) is not null and public.lib_clean(it ->> 'subject', 40) is not null and public.lib_clean(it ->> 'year', 20) is not null
      and lic in ('original', 'cc0', 'cc-by', 'cc-by-sa') and (lic in ('original', 'cc0') or public.lib_clean(it ->> 'credit', 160) is not null)
      and jsonb_typeof(it -> 'cards') = 'array' and jsonb_array_length(it -> 'cards') between 5 and 60, false);
    if ok then
      for c in select * from jsonb_array_elements(it -> 'cards') loop
        if jsonb_typeof(c) <> 'object' or public.lib_clean(c ->> 'front', 200) is null or public.lib_clean(c ->> 'back', 200) is null then ok := false; end if;
      end loop;
    end if;
    if not coalesce(ok, false) then bad := bad || to_jsonb(i); continue; end if;
    insert into public.class_templates (title, mode, cards, subject, year, topic, board, description, author, status, published_at, source, licence, credit)
    values (public.lib_clean(it ->> 'title', 80), 'cards',
      (select jsonb_agg(jsonb_build_object('front', public.lib_clean(x ->> 'front', 200), 'back', public.lib_clean(x ->> 'back', 200))) from jsonb_array_elements(it -> 'cards') x),
      public.lib_clean(it ->> 'subject', 40), public.lib_clean(it ->> 'year', 20), public.lib_clean(it ->> 'topic', 80), public.lib_clean(it ->> 'board', 30), public.lib_clean(it ->> 'description', 400),
      'Gradify library', 'public', now(), 'pack', lic, public.lib_clean(it ->> 'credit', 160));
    n := n + 1;
  end loop;
  return jsonb_build_object('ok', true, 'added', n, 'rejected', bad);
end $$;

-- Saving a copy counts as a remix and remembers the original.
create or replace function public.library_teacher_save(p_template uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare t public.class_templates; tid uuid;
begin
  select * into t from public.class_templates where id = p_template and (status = 'public' or owner = auth.uid());
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if (select count(*) from public.class_templates where owner = auth.uid()) >= 50 then return jsonb_build_object('ok', false, 'reason', 'limit'); end if;
  insert into public.class_templates (title, mode, cards, note, url, exam, written, tags, subject, year, topic, board, description, remixed_from, licence, credit)
  values (t.title, t.mode, t.cards, t.note, t.url, t.exam, t.written, t.tags, t.subject, t.year, t.topic, t.board, t.description, t.id, t.licence, t.credit) returning id into tid;
  if t.owner <> auth.uid() then update public.class_templates set uses = uses + 1, remixes = remixes + 1 where id = p_template; end if;
  return jsonb_build_object('ok', true, 'id', tid);
end $$;

-- Search: checked sets first, then the most used. Adds the checked mark, remixes, licence and credit.
create or replace function public.library_teacher_search(p_q text, p_subject text, p_year text, p_board text, p_mode text, p_offset int) returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(x.j order by x.v desc, x.uses desc, x.published_at desc), '[]'::jsonb) from (
    select t.uses, t.published_at, (t.verified_on is not null) as v, jsonb_build_object('id', t.id, 'title', t.title, 'mode', t.mode, 'subject', t.subject, 'year', t.year, 'topic', t.topic, 'board', t.board,
      'description', t.description, 'author', coalesce(t.author, 'A Gradify teacher'), 'uses', t.uses, 'cards', jsonb_array_length(t.cards), 'mine', t.owner = auth.uid(),
      'verified', t.verified_on, 'remixes', t.remixes, 'licence', t.licence, 'credit', t.credit, 'source', t.source) as j
    from public.class_templates t
    where auth.uid() is not null and t.status = 'public'
      and (coalesce(p_q, '') = '' or t.title ilike '%' || replace(replace(left(p_q, 60), '%', ''), '_', '') || '%' or t.topic ilike '%' || replace(replace(left(p_q, 60), '%', ''), '_', '') || '%' or t.description ilike '%' || replace(replace(left(p_q, 60), '%', ''), '_', '') || '%')
      and (coalesce(p_subject, '') = '' or lower(t.subject) = lower(p_subject)) and (coalesce(p_year, '') = '' or lower(t.year) = lower(p_year))
      and (coalesce(p_board, '') = '' or lower(t.board) = lower(p_board)) and (coalesce(p_mode, '') = '' or t.mode = p_mode)
    order by (t.verified_on is not null) desc, t.uses desc, t.published_at desc offset greatest(coalesce(p_offset, 0), 0) limit 30
  ) x
$$;

revoke all on function public.library_verify(uuid, boolean) from public, anon;
grant execute on function public.library_verify(uuid, boolean) to authenticated;
revoke all on function public.library_seed(jsonb) from public, anon;
grant execute on function public.library_seed(jsonb) to authenticated;
revoke all on function public.library_teacher_save(uuid) from public, anon;
grant execute on function public.library_teacher_save(uuid) to authenticated;
revoke all on function public.library_teacher_search(text, text, text, text, text, int) from public, anon;
grant execute on function public.library_teacher_search(text, text, text, text, text, int) to authenticated;
