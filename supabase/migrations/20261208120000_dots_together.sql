-- Dots, together, part three (kit/game/stream.js, kit/app/stream.js, kit/game/dots-view.js). Apply after
-- 20261206120000_dots_social.sql and 20261207120000_dots_social_more.sql. Two new columns and one new table; no
-- existing row changes.
--
-- 1. The Slipstream. When someone you follow posts a habit, a two-hour window opens: post the same habit (or one in
--    the same club) on the same day inside it and your post rides in their slipstream: a small badge on the card
--    ("in Sam's slipstream") and a little XP on your board. The database decides, not the browser: a post is in a
--    slipstream only when a post you can see, by someone you follow, came first and less than two hours before.
-- 2. Cheers on Studying now: a tap that tells a friend in a study session "keep going". Only friends (both follow
--    each other), only while they're studying, at most one from you to them every ten minutes. They see how many
--    cheers came in; nobody else does.
-- 3. A quiet comeback spotlight in a club: members back on the board this week after seven or more days away from
--    it. Only people who show on leaderboards, only posts the whole community can see, three at most.
-- 4. Club milestone stamps: the days a club's members put in together each week (Monday on), for the last eight
--    weeks, so the club can fill a shared meter and earn a stamp at 25, 50, 100, 250 and 500 days.

-- ---------- 1. the Slipstream ----------
alter table public.dot_posts add column slip_of bigint references public.dot_posts (id) on delete set null, add column slip_name text;
-- runs after dot_post_check (triggers fire in name order), which has already set the name, day and audience
create function public.dot_post_slip() returns trigger language plpgsql security definer set search_path = public as $$
declare lead public.dot_posts;
begin
  new.slip_of := null; new.slip_name := null;
  select p.* into lead from public.dot_posts p
  where p.user_id <> new.user_id and not p.hidden and p.day = new.day
    and p.created_at > now() - interval '2 hours'
    and (p.tracker = new.tracker or (p.club is not null and p.club = new.club))
    and p.user_id in (select followee from public.follows where follower = new.user_id)
    and (p.audience = 'community' or public.dot_friends(new.user_id, p.user_id))
  order by p.created_at desc limit 1;
  if lead.id is not null then new.slip_of := lead.id; new.slip_name := lead.name; end if;
  return new;
end $$;
create trigger dot_post_slip before insert on public.dot_posts for each row execute function public.dot_post_slip();

-- the slipstreams open to you right now: posts by people you follow in the last two hours, today, that you can see,
-- for habits you haven't posted today. Newest first.
create function public.dot_slipstreams() returns table (id bigint, user_id uuid, name text, tracker text, habit text, icon text, hue text, club text, created_at timestamptz, closes_at timestamptz)
language sql stable security definer set search_path = public as $$
  select p.id, p.user_id, p.name, p.tracker, p.habit, p.icon, p.hue, p.club, p.created_at, p.created_at + interval '2 hours'
  from public.dot_posts p
  where auth.uid() is not null and exists (select 1 from public.community_profiles where user_id = auth.uid())
    and p.user_id <> auth.uid() and not p.hidden and p.day = current_date and p.created_at > now() - interval '2 hours'
    and p.user_id in (select followee from public.follows where follower = auth.uid())
    and public.dot_can_see(p.user_id, p.audience)
    and not exists (select 1 from public.dot_posts m where m.user_id = auth.uid() and m.day = current_date and m.tracker = p.tracker)
  order by p.created_at desc limit 10
$$;

-- what the stream shows on a card besides the post itself: whose slipstream it rode in (only for posts you can see).
-- p_ids: a JSON array of post ids
create function public.dot_post_extras(p_ids jsonb) returns table (id bigint, slip_name text)
language sql stable security definer set search_path = public as $$
  select p.id, p.slip_name from public.dot_posts p
  where auth.uid() is not null and p.id in (select (jsonb_array_elements_text(p_ids))::bigint) and p.slip_name is not null
    and (p.user_id = auth.uid() or (not p.hidden and public.dot_can_see(p.user_id, p.audience)))
$$;

-- ---------- 2. cheers for a friend who's studying ----------
create table public.dot_live_cheers (
  id bigint generated always as identity primary key,
  from_user uuid not null default auth.uid() references auth.users (id) on delete cascade,
  to_user uuid not null references auth.users (id) on delete cascade,
  at timestamptz not null default now(),
  check (from_user <> to_user)
);
create index dot_live_cheers_to on public.dot_live_cheers (to_user, at desc);
create index dot_live_cheers_from on public.dot_live_cheers (from_user, to_user, at desc);
alter table public.dot_live_cheers enable row level security;
create policy "cheer as yourself" on public.dot_live_cheers for insert to authenticated with check (from_user = auth.uid());
create policy "see your cheers" on public.dot_live_cheers for select to authenticated using (from_user = auth.uid() or to_user = auth.uid());
revoke all on table public.dot_live_cheers from anon;
revoke update, delete on table public.dot_live_cheers from authenticated;
create function public.dot_live_cheer_check() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.community_profiles where user_id = new.from_user) then raise exception 'Make a community profile first.' using errcode = '42501'; end if;
  if not public.dot_friends(new.from_user, new.to_user) then raise exception 'You can cheer friends: people you follow who follow you back.' using errcode = '42501'; end if;
  if not exists (select 1 from public.dot_live l where l.user_id = new.to_user and l.until_at > now()) then raise exception 'They''ve finished studying.' using errcode = '22023'; end if;
  if exists (select 1 from public.dot_live_cheers c where c.from_user = new.from_user and c.to_user = new.to_user and c.at > now() - interval '10 minutes') then
    raise exception 'You cheered them a moment ago. Give it ten minutes.' using errcode = '54000';
  end if;
  new.at := now();
  return new;
end $$;
create trigger dot_live_cheer_check before insert on public.dot_live_cheers for each row execute function public.dot_live_cheer_check();

-- for each friend (and you) studying now: cheers since their session started, and whether you've cheered in the last
-- ten minutes (so the button can rest)
create function public.dot_live_cheers_now() returns table (user_id uuid, cheers int, cheered boolean)
language sql stable security definer set search_path = public as $$
  select l.user_id,
    (select count(*)::int from public.dot_live_cheers c where c.to_user = l.user_id and c.at >= l.started_at),
    exists (select 1 from public.dot_live_cheers c where c.to_user = l.user_id and c.from_user = auth.uid() and c.at > now() - interval '10 minutes')
  from public.dot_live l
  where auth.uid() is not null and l.until_at > now() and (l.user_id = auth.uid() or public.dot_friends(auth.uid(), l.user_id))
$$;

-- ---------- 3. a quiet comeback spotlight ----------
-- members whose first community post in the club this week came seven or more days after their one before it
create function public.dot_club_spotlight(p_club text) returns table (user_id uuid, display_name text, day date, away int, me boolean)
language sql stable security definer set search_path = public as $$
  select x.user_id, x.display_name, x.day, x.away, x.user_id = auth.uid() from (
    select c.user_id, c.display_name, w.day,
      (w.day - (select max(o.day) from public.dot_posts o where o.user_id = c.user_id and o.club = p_club and not o.hidden and o.audience = 'community' and o.day < w.day))::int as away
    from public.dot_club_members m
    join public.community_profiles c on c.user_id = m.user_id
    join lateral (select min(p.day) as day from public.dot_posts p where p.user_id = m.user_id and p.club = p_club and not p.hidden and p.audience = 'community'
      and p.day >= date_trunc('week', current_date)::date) w on w.day is not null
    where auth.uid() is not null and exists (select 1 from public.community_profiles where user_id = auth.uid())
      and m.club = p_club and (c.on_leaderboards or c.user_id = auth.uid())
  ) x where x.away >= 7
  order by x.day desc, x.away desc limit 3
$$;

-- ---------- 4. club milestone stamps ----------
-- the days a club's members put in together, a week at a time (Monday on), for this week and the seven before it:
-- one per member per day, counting only community posts by people who show on leaderboards
create function public.dot_club_weeks(p_club text) returns table (week date, days int, members int)
language sql stable security definer set search_path = public as $$
  select date_trunc('week', p.day)::date, count(distinct (p.user_id, p.day))::int, count(distinct p.user_id)::int
  from public.dot_posts p
  join public.dot_club_members m on m.user_id = p.user_id and m.club = p_club
  join public.community_profiles c on c.user_id = p.user_id
  where auth.uid() is not null and exists (select 1 from public.community_profiles where user_id = auth.uid())
    and p.club = p_club and not p.hidden and p.audience = 'community' and (c.on_leaderboards or c.user_id = auth.uid())
    and p.day >= date_trunc('week', current_date)::date - 49
  group by 1 order by 1 desc
$$;

revoke all on function public.dot_post_slip() from public, anon, authenticated;
revoke all on function public.dot_live_cheer_check() from public, anon, authenticated;
revoke all on function public.dot_slipstreams() from public, anon;
revoke all on function public.dot_post_extras(jsonb) from public, anon;
revoke all on function public.dot_live_cheers_now() from public, anon;
revoke all on function public.dot_club_spotlight(text) from public, anon;
revoke all on function public.dot_club_weeks(text) from public, anon;
grant execute on function public.dot_slipstreams() to authenticated;
grant execute on function public.dot_post_extras(jsonb) to authenticated;
grant execute on function public.dot_live_cheers_now() to authenticated;
grant execute on function public.dot_club_spotlight(text) to authenticated;
grant execute on function public.dot_club_weeks(text) to authenticated;
