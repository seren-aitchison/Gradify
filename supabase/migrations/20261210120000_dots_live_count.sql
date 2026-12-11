-- Studying now, as a number (kit/app/stream.js, kit/game/stream.js liveHtml): how many people are in a study session
-- on Gradify right now, across everyone who switched "Show friends I'm studying" on. A count only: no names, no
-- rows, nothing about who. Under five it reads as 0, so a small count can't be matched to the one friend you can see.
-- Needs 20261207120000_dots_social_more.sql (dot_live) first.
create function public.dot_live_session_count() returns integer
language sql stable security definer set search_path = public as $$
  select case when n >= 5 then n else 0 end
  from (select count(*)::integer as n from public.dot_live where until_at > now()) s
  where auth.uid() is not null
$$;
revoke all on function public.dot_live_session_count() from public, anon;
grant execute on function public.dot_live_session_count() to authenticated;
