-- Dots, together (kit/game/stream.js, kit/app/stream.js): sharing a habit's dots with friends or the community, a
-- stream of check-ins with kudos, a public profile, and hobby clubs with weekly boards. New tables, plus one column on
-- community_profiles; no existing row changes.
--
-- The rules, all enforced here rather than in the browser:
--   * Nothing is shared until the learner shares it. Every habit starts as "Just me"; a dot reaches the server only
--     when its habit is shared AND the learner posts it. Everything else stays on the device, as before.
--   * Private trackers (Rate my day, Did I cry today?, Period) can never be shared, posted or put on a board.
--   * Audiences: 'friends' is people you follow who follow you back; 'community' is any signed-in learner with a
--     community profile (13 or over). Nothing here is ever readable signed out, and there are no public web pages.
--   * A post takes its habit's audience when it's made. Narrowing a habit narrows its posts at once; making it
--     "Just me" again deletes them. Turning the story off deletes it.
--   * The story on a profile is one level a day (0–4, how much of the day was checked in), never which habits; the
--     browser already leaves private trackers out of it.
--   * Captions and custom habit names follow the chat rules: no links, email addresses or phone numbers. At most 40
--     posts a day; three reports hide a post for everyone.
--   * "Verified" is set by the database only: a post is verified when the learner's own Gradify activity (a lesson,
--     a review, a quiz) backs it up that day. A tap is never punished, just not verified.
--   * Club boards count days, not hours, show only people who appear on leaderboards, and count only posts the whole
--     community can see. Weeks start on Monday.
--
--   dot_sharing        who sees each habit: (user, tracker) → 'friends' | 'community'; no row means just you
--   dot_posts          a check-in on the stream: habit, day, a short label ("2h"), an optional caption, the last
--                      7 days of that habit as a strip, and whether Gradify activity backs it up
--   dot_kudos          a tap of encouragement on someone else's post
--   dot_post_reports   reports; three hide a post
--   dot_story          the learner's year as one level a day, only while their story is shared
--   dot_clubs, dot_club_members   hobby clubs (Study, Reading, Fitness, Coding, Creative, Wellness)

alter table public.community_profiles add column story_audience text not null default 'private' check (story_audience in ('private', 'friends', 'community'));

-- text a learner writes for others: the chat rules (null when it's fine, else why not)
create function public.dot_text_problem(t text) returns text language sql immutable as $$
  select case
    when t is null or t = '' then null
    when t ~* '(https?://|www\.|[a-z0-9-]+\.(com|co\.uk|org|net|io|me|gg|ly|app)\b)' then 'For everyone''s safety, links can''t be posted on Gradify.'
    when t ~* '[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}' or regexp_replace(t, '[^0-9]', '', 'g') ~ '[0-9]{9,}' then 'For everyone''s safety, email addresses and phone numbers can''t be posted on Gradify.'
  end
$$;

-- friends: you follow them and they follow you
create function public.dot_friends(a uuid, b uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.follows where follower = a and followee = b) and exists (select 1 from public.follows where follower = b and followee = a)
$$;
-- can the signed-in learner see something of p_owner's shared with p_audience?
create function public.dot_can_see(p_owner uuid, p_audience text) returns boolean language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and (
    auth.uid() = p_owner
    or (exists (select 1 from public.community_profiles where user_id = auth.uid())
        and (p_audience = 'community' or (p_audience = 'friends' and public.dot_friends(auth.uid(), p_owner)))))
$$;

-- ---------- sharing, a habit at a time ----------
create table public.dot_sharing (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  tracker text not null check (tracker ~ '^([a-z]:)?[a-z0-9_-]{1,40}$' and tracker not in ('mood', 'cry', 'period')),
  audience text not null check (audience in ('friends', 'community')),
  updated_at timestamptz not null default now(),
  primary key (user_id, tracker)
);
alter table public.dot_sharing enable row level security;
create policy "own sharing" on public.dot_sharing for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
revoke all on table public.dot_sharing from anon;

-- ---------- the stream ----------
create table public.dot_clubs (
  slug text primary key check (slug ~ '^[a-z]{2,20}$'),
  name text not null,
  blurb text not null default '',
  icon text not null default 'people',
  sort smallint not null default 0
);
insert into public.dot_clubs (slug, name, blurb, icon, sort) values
  ('study', 'Study', 'Revision, lessons, past papers and focused hours.', 'book', 1),
  ('reading', 'Reading', 'Pages, chapters and books finished.', 'feather', 2),
  ('fitness', 'Fitness', 'Workouts, runs, steps and sport.', 'dumbbell', 3),
  ('coding', 'Coding', 'Projects, katas and commits.', 'cog', 4),
  ('creative', 'Music and art', 'Practice, drawing, writing and making.', 'music', 5),
  ('wellness', 'Wellness', 'Sleep, water, time outside and phone-free time.', 'leaf', 6);
alter table public.dot_clubs enable row level security;
create policy "clubs are listed" on public.dot_clubs for select to authenticated using (true);
revoke all on table public.dot_clubs from anon;
revoke insert, update, delete on table public.dot_clubs from authenticated;

create table public.dot_posts (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null default '',
  tracker text not null check (tracker ~ '^([a-z]:)?[a-z0-9_-]{1,40}$' and tracker not in ('mood', 'cry', 'period')),
  habit text not null check (length(btrim(habit)) between 1 and 40),
  icon text not null default 'check' check (icon ~ '^[a-z0-9-]{1,24}$'),
  hue text not null default '' check (hue ~ '^[a-z]{0,16}$'),
  club text references public.dot_clubs (slug) on delete set null,
  day date not null,
  label text not null default '' check (length(label) <= 24),
  caption text not null default '' check (length(caption) <= 140),
  strip smallint not null default 1 check (strip between 1 and 127),
  proof text not null default 'tap' check (proof in ('tap', 'lesson')),
  verified boolean not null default false,
  audience text not null default 'friends' check (audience in ('friends', 'community')),
  hidden boolean not null default false,
  created_at timestamptz not null default now(),
  unique (user_id, tracker, day)
);
create index dot_posts_time on public.dot_posts (created_at desc) where not hidden;
create index dot_posts_user on public.dot_posts (user_id, day desc);
create index dot_posts_club on public.dot_posts (club, day) where not hidden;
alter table public.dot_posts enable row level security;
create policy "read what's shared with you" on public.dot_posts for select to authenticated using (not hidden and public.dot_can_see(user_id, audience) or user_id = auth.uid());
create policy "post as yourself" on public.dot_posts for insert to authenticated with check (user_id = auth.uid());
create policy "delete your own" on public.dot_posts for delete to authenticated using (user_id = auth.uid());
revoke all on table public.dot_posts from anon;
revoke update on table public.dot_posts from authenticated;

-- every post: a community profile, a shared habit (its audience is the post's), a recent day, the text rules, at most
-- 40 a day; the name, verified and hidden are the database's to set
create function public.dot_post_check() returns trigger language plpgsql security definer set search_path = public as $$
declare who text; aud text; why text;
begin
  select display_name into who from public.community_profiles where user_id = new.user_id;
  if who is null then raise exception 'Make a community profile first.' using errcode = '42501'; end if;
  select audience into aud from public.dot_sharing where user_id = new.user_id and tracker = new.tracker;
  if aud is null then raise exception 'Share this habit first: it''s just you for now.' using errcode = '42501'; end if;
  if new.day < current_date - 2 or new.day > current_date + 1 then raise exception 'You can post today''s dots, or the last two days''.' using errcode = '22023'; end if;
  why := coalesce(public.dot_text_problem(new.caption), public.dot_text_problem(new.habit), public.dot_text_problem(new.label));
  if why is not null then raise exception '%', why using errcode = '22023'; end if;
  if (select count(*) from public.dot_posts where user_id = new.user_id and created_at > now() - interval '1 day') >= 40 then
    raise exception 'That''s 40 posts today. Your dots are still saved: post more tomorrow.' using errcode = '54000';
  end if;
  new.name := who; new.audience := aud; new.hidden := false; new.created_at := now();
  new.caption := btrim(new.caption); new.strip := new.strip | 1;
  new.verified := new.proof = 'lesson' and exists (select 1 from public.activity a where a.user_id = new.user_id and a.at >= new.day - 1 and a.at < new.day + 2);
  return new;
end $$;
create trigger dot_post_check before insert on public.dot_posts for each row execute function public.dot_post_check();

-- narrowing a habit narrows its posts; "just me" again deletes them
create function public.dot_sharing_follow() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'DELETE' then delete from public.dot_posts where user_id = old.user_id and tracker = old.tracker; return old; end if;
  if new.audience = 'friends' then update public.dot_posts set audience = 'friends' where user_id = new.user_id and tracker = new.tracker and audience <> 'friends'; end if;
  return new;
end $$;
create trigger dot_sharing_follow after update or delete on public.dot_sharing for each row execute function public.dot_sharing_follow();

create table public.dot_kudos (
  post_id bigint not null references public.dot_posts (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
create index dot_kudos_user on public.dot_kudos (user_id);
alter table public.dot_kudos enable row level security;
-- kudos only on a post you can see that isn't yours
create function public.dot_kudos_allowed(p_post bigint) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.dot_posts p where p.id = p_post and not p.hidden and p.user_id <> auth.uid() and public.dot_can_see(p.user_id, p.audience))
$$;
create policy "give kudos" on public.dot_kudos for insert to authenticated with check (user_id = auth.uid() and public.dot_kudos_allowed(post_id));
create policy "see your kudos" on public.dot_kudos for select to authenticated using (user_id = auth.uid());
create policy "take kudos back" on public.dot_kudos for delete to authenticated using (user_id = auth.uid());
revoke all on table public.dot_kudos from anon;
revoke update on table public.dot_kudos from authenticated;

create table public.dot_post_reports (
  post_id bigint not null references public.dot_posts (id) on delete cascade,
  reporter uuid not null default auth.uid() references auth.users (id) on delete cascade,
  reason text not null default '' check (length(reason) <= 300),
  created_at timestamptz not null default now(),
  primary key (post_id, reporter)
);
alter table public.dot_post_reports enable row level security;
create policy "report what you can see" on public.dot_post_reports for insert to authenticated
  with check (reporter = auth.uid() and exists (select 1 from public.dot_posts p where p.id = post_id and p.user_id <> auth.uid() and public.dot_can_see(p.user_id, p.audience)));
create policy "see your reports" on public.dot_post_reports for select to authenticated using (reporter = auth.uid());
revoke all on table public.dot_post_reports from anon;
create function public.dot_report_hide() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.dot_post_reports where post_id = new.post_id) >= 3 then update public.dot_posts set hidden = true where id = new.post_id; end if;
  return new;
end $$;
create trigger dot_report_hide after insert on public.dot_post_reports for each row execute function public.dot_report_hide();

-- ---------- the story on a profile ----------
create table public.dot_story (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day date not null,
  lvl smallint not null check (lvl between 1 and 4),
  primary key (user_id, day)
);
alter table public.dot_story enable row level security;
create policy "own story" on public.dot_story for all to authenticated using (user_id = auth.uid())
  with check (user_id = auth.uid() and exists (select 1 from public.community_profiles c where c.user_id = auth.uid() and c.story_audience <> 'private'));
revoke all on table public.dot_story from anon;
create function public.dot_story_off() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.story_audience = 'private' and old.story_audience <> 'private' then delete from public.dot_story where user_id = new.user_id; end if;
  return new;
end $$;
create trigger dot_story_off after update on public.community_profiles for each row execute function public.dot_story_off();

-- ---------- clubs ----------
create table public.dot_club_members (
  club text not null references public.dot_clubs (slug) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (club, user_id)
);
create index dot_club_members_user on public.dot_club_members (user_id);
alter table public.dot_club_members enable row level security;
create policy "own clubs" on public.dot_club_members for all to authenticated using (user_id = auth.uid())
  with check (user_id = auth.uid() and exists (select 1 from public.community_profiles where user_id = auth.uid()));
revoke all on table public.dot_club_members from anon;
revoke update on table public.dot_club_members from authenticated;

-- ---------- what others see, through functions ----------
-- the stream: 'following' (you and who you follow), 'community' (everything shared with everyone, and yours), or
-- 'club:<slug>'. Newest first, 30 at a time; p_before pages back.
create function public.dot_feed(p_scope text, p_before timestamptz default null) returns table (
  id bigint, user_id uuid, name text, tracker text, habit text, icon text, hue text, club text, day date, label text,
  caption text, strip smallint, verified boolean, kudos int, kudoed boolean, mine boolean, created_at timestamptz
) language sql stable security definer set search_path = public as $$
  select p.id, p.user_id, p.name, p.tracker, p.habit, p.icon, p.hue, p.club, p.day, p.label, p.caption, p.strip, p.verified,
    (select count(*)::int from public.dot_kudos k where k.post_id = p.id),
    exists (select 1 from public.dot_kudos k where k.post_id = p.id and k.user_id = auth.uid()),
    p.user_id = auth.uid(), p.created_at
  from public.dot_posts p
  where auth.uid() is not null and not p.hidden and public.dot_can_see(p.user_id, p.audience)
    and (p_before is null or p.created_at < p_before)
    and case
      when p_scope = 'following' then p.user_id = auth.uid() or p.user_id in (select followee from public.follows where follower = auth.uid())
      when p_scope = 'community' then p.audience = 'community' or p.user_id = auth.uid()
      when p_scope like 'club:%' then p.club = substr(p_scope, 6) and (p.audience = 'community' or p.user_id = auth.uid())
      else false end
  order by p.created_at desc limit 30
$$;

-- a learner's profile, as the signed-in learner may see it: name, whether you're friends, their shared habits (with
-- days this year and this week, from their posts), their story if shared with you, their clubs and latest posts
create function public.dot_profile(p_user uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare c public.community_profiles; uid uuid := auth.uid(); friends boolean; y date := date_trunc('year', current_date)::date;
begin
  if uid is null or not exists (select 1 from public.community_profiles where user_id = uid) then return null; end if;
  select * into c from public.community_profiles where user_id = p_user;
  if c.user_id is null then return null; end if;
  friends := public.dot_friends(uid, p_user);
  return jsonb_build_object(
    'user_id', c.user_id, 'name', c.display_name, 'me', p_user = uid, 'friends', friends,
    'following', exists (select 1 from public.follows where follower = uid and followee = p_user),
    'habits', coalesce((select jsonb_agg(h order by h.days desc, h.habit) from (
        select p.tracker, max(p.habit) as habit, max(p.icon) as icon, max(p.hue) as hue,
          count(*) filter (where p.day >= y)::int as days, count(*) filter (where p.day >= date_trunc('week', current_date)::date)::int as week,
          count(*) filter (where p.verified and p.day >= y)::int as verified, max(p.day) as last
        from public.dot_posts p where p.user_id = p_user and not p.hidden and public.dot_can_see(p.user_id, p.audience) group by p.tracker) h), '[]'::jsonb),
    'story', case when p_user = uid or public.dot_can_see(p_user, nullif(c.story_audience, 'private'))
      then coalesce((select jsonb_object_agg(s.day, s.lvl) from public.dot_story s where s.user_id = p_user and s.day >= y), '{}'::jsonb) end,
    'clubs', coalesce((select jsonb_agg(m.club order by m.club) from public.dot_club_members m where m.user_id = p_user), '[]'::jsonb),
    'posts', coalesce((select jsonb_agg(to_jsonb(f) - 'user_id' - 'name') from (
        select p.id, p.tracker, p.habit, p.icon, p.hue, p.day, p.label, p.caption, p.strip, p.verified, p.created_at,
          (select count(*)::int from public.dot_kudos k where k.post_id = p.id) as kudos,
          exists (select 1 from public.dot_kudos k where k.post_id = p.id and k.user_id = uid) as kudoed
        from public.dot_posts p where p.user_id = p_user and not p.hidden and public.dot_can_see(p.user_id, p.audience)
        order by p.created_at desc limit 12) f), '[]'::jsonb));
end $$;

-- a club's board: this week's days (Monday on) and the last 90 days', counting only posts everyone can see, among
-- members who show on leaderboards (and you). p_verified counts only verified days.
create function public.dot_club_board(p_club text, p_verified boolean default false) returns table (
  user_id uuid, display_name text, days_week int, days_90 int, me boolean
) language sql stable security definer set search_path = public as $$
  select c.user_id, c.display_name,
    count(distinct p.day) filter (where p.day >= date_trunc('week', current_date)::date)::int,
    count(distinct p.day) filter (where p.day > current_date - 90)::int,
    c.user_id = auth.uid()
  from public.dot_club_members m
  join public.community_profiles c on c.user_id = m.user_id
  left join public.dot_posts p on p.user_id = m.user_id and p.club = m.club and not p.hidden and p.audience = 'community'
    and p.day > current_date - 90 and (not p_verified or p.verified)
  where auth.uid() is not null and exists (select 1 from public.community_profiles where user_id = auth.uid())
    and m.club = p_club and (c.on_leaderboards or c.user_id = auth.uid())
  group by c.user_id, c.display_name
  order by 3 desc, 4 desc, 2 limit 100
$$;

revoke all on function public.dot_text_problem(text) from public, anon;
revoke all on function public.dot_friends(uuid, uuid) from public, anon, authenticated;
revoke all on function public.dot_can_see(uuid, text) from public, anon;
revoke all on function public.dot_kudos_allowed(bigint) from public, anon;
revoke all on function public.dot_post_check() from public, anon, authenticated;
revoke all on function public.dot_sharing_follow() from public, anon, authenticated;
revoke all on function public.dot_report_hide() from public, anon, authenticated;
revoke all on function public.dot_story_off() from public, anon, authenticated;
revoke all on function public.dot_feed(text, timestamptz) from public, anon;
revoke all on function public.dot_profile(uuid) from public, anon;
revoke all on function public.dot_club_board(text, boolean) from public, anon;
grant execute on function public.dot_text_problem(text) to authenticated;
grant execute on function public.dot_can_see(uuid, text) to authenticated;
grant execute on function public.dot_kudos_allowed(bigint) to authenticated;
grant execute on function public.dot_feed(text, timestamptz) to authenticated;
grant execute on function public.dot_profile(uuid) to authenticated;
grant execute on function public.dot_club_board(text, boolean) to authenticated;
