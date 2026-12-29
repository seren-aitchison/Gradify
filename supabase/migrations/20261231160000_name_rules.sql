-- "No inappropriate names": the same check as kit/core/names.js, enforced where a student joins a class, so a
-- modified browser cannot skip it. tests/names.test.mjs keeps these two lists identical to the JavaScript ones.

create or replace function public.class_name_ok(p text) returns boolean language plpgsql immutable as $$
declare
  severe text[] := array['nigger', 'nigga', 'faggot', 'retard', 'paedo', 'pedophile', 'whore', 'bastard', 'bollocks', 'wanker', 'motherfucker', 'fuck', 'shit', 'pussy', 'twat', 'slut', 'dildo', 'blowjob', 'handjob', 'cumshot', 'porn', 'hitler', 'jihad', 'killyourself', 'suicide'];
  words text[] := array['cunt', 'cunts', 'kkk', 'kys', 'nazi', 'nazis', 'rapist', 'ass', 'arse', 'dick', 'cock', 'cum', 'tit', 'tits', 'boob', 'boobs', 'piss', 'crap', 'damn', 'fag', 'fags', 'gay', 'homo', 'tranny', 'spic', 'chink', 'coon', 'kike', 'paki', 'sex', 'sexy', 'nude', 'nudes', 'horny', 'anal', 'rape', 'raped', 'bitch', 'prick', 'dyke', 'penis', 'vagina', 'nsfw', 'kill', 'die', 'idiot', 'stupid', 'ugly', 'fat', 'loser'];
  folded text; spaced text; sq text; t text; w text;
begin
  folded := translate(lower(coalesce(p, '')), '01345789@$!|+€£àáâãäåèéêëìíîïòóôõöùúûüçñ', 'oieastbgasiitelaaaaaaeeeeiiiiooooouuuucn');
  sq := regexp_replace(regexp_replace(folded, '[^a-z]', '', 'g'), '(.)\1+', '\1', 'g');
  if sq = '' then return true; end if;
  spaced := regexp_replace(folded, '\m([a-z])[[:space:]._-]+(?=[a-z]\M)', '\1', 'g');
  foreach w in array severe loop
    if position(regexp_replace(w, '(.)\1+', '\1', 'g') in sq) > 0 then return false; end if;
  end loop;
  for t in select regexp_split_to_table(folded || ' ' || spaced, '[^a-z]+') loop
    if t <> '' and regexp_replace(t, '(.)\1+', '\1', 'g') = any (array(select regexp_replace(x, '(.)\1+', '\1', 'g') from unnest(words) x)) then return false; end if;
  end loop;
  return true;
end $$;


revoke all on function public.class_name_ok(text) from public, anon, authenticated;

create or replace function public.class_join(p_code text, p_nick text) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare
  c public.classes; n text := public.class_nick(p_nick); cand text; k int := 1; tok text;
begin
  select * into c from public.classes where code = upper(trim(coalesce(p_code, ''))) and archived_at is null;
  if not found then return jsonb_build_object('ok', false, 'reason', 'missing'); end if;
  if n = '' then return jsonb_build_object('ok', false, 'reason', 'name'); end if;
  if not public.class_name_ok(n) then return jsonb_build_object('ok', false, 'reason', 'rude_name'); end if;
  if (select count(*) from public.class_students where class_id = c.id) >= 60 then return jsonb_build_object('ok', false, 'reason', 'full'); end if;
  cand := n;
  while exists (select 1 from public.class_students where class_id = c.id and lower(nick) = lower(cand)) loop k := k + 1; cand := left(n, 17) || ' ' || k; end loop;
  insert into public.class_students (class_id, nick) values (c.id, cand) returning token into tok;
  return jsonb_build_object('ok', true, 'token', tok, 'nick', cand, 'class', c.name);
end $$;
