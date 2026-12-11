-- Dots, together, part four (kit/game/rivals.js, kit/app/stream.js, kit/game/dots-view.js, supabase/functions/push-send).
-- Apply after 20261208120000_dots_together.sql. New tables and functions only; no existing row changes.
--
-- 1. The shelf. In the Reading and Study clubs a member can name the one book, paper or exam module they're working
--    through, with how far along they are. Anyone on the same title sees the others on it. Titles follow the chat's
--    rules (no links, email addresses or phone numbers), at most 80 characters; three reports hide one.
-- 2. Open sessions. Clubs hold a two-hour drop-in every weekend (the times are in kit/game/rivals.js, UK time). Anyone
--    who posts in the club inside the window shares the event's stamp; dot_club_session counts who did.
-- 3. Duels. Best of seven between two friends on one habit: the rival accepts, it starts the next day, and each day
--    either of you does the habit is a point to you (a day you both do it is a point each). Days are marked as they
--    happen (today or yesterday, never further back), only by the person whose day it is.
-- 4. The hall of fame. A club's firsts, kept for good: the first week its members put in 100, 250, 500 and 1,000 days
--    together, the first week with 10, 25 and 50 members on the board, and its longest unbroken run of 50-day weeks.
-- 5. Accountability partners and pings. Two friends who each pick the other are partners. A partner can send one
--    wordless ripple a day ("your habit's still open"): it shows on the board, and push-send puts it on their lock
--    screen when they have notifications on, outside their quiet hours.
-- 6. The morning brief. A learner who turns it on leaves tomorrow's brief (their own words, made on their device) for
--    push-send to deliver at their digest hour. Only they can read or write it.

-- ---------- shared helpers ----------
-- the chat's safety rules for short text anyone else can read
create function public.dot_text_ok(p text) returns boolean language sql immutable as $$
  select not (p ~* '(https?://|www\.|[a-z0-9-]+\.(com|co\.uk|org|net|io|me|gg|ly|app)\b)'
    or p ~* '[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}'
    or regexp_replace(p, '[^0-9]', '', 'g') ~ '[0-9]{9,}')
$$;

-- ---------- 1. the shelf ----------
create table public.dot_shelf (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  club text not null check (club in ('reading', 'study')) references public.dot_clubs (slug) on delete cascade,
  kind text not null default 'book' check (kind in ('book', 'paper', 'module')),
  title text not null check (char_length(btrim(title)) between 2 and 80),
  title_key text generated always as (lower(regexp_replace(btrim(title), '\s+', ' ', 'g'))) stored,
  progress smallint not null default 0 check (progress between 0 and 100),
  hidden boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, club)
);
create index dot_shelf_title on public.dot_shelf (club, title_key) where not hidden;
alter table public.dot_shelf enable row level security;
create policy "your shelf" on public.dot_shelf for select to authenticated using (user_id = auth.uid());
create policy "shelve as yourself" on public.dot_shelf for insert to authenticated with check (user_id = auth.uid());
create policy "update your shelf" on public.dot_shelf for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "clear your shelf" on public.dot_shelf for delete to authenticated using (user_id = auth.uid());
revoke all on table public.dot_shelf from anon;
create function public.dot_shelf_check() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.community_profiles where user_id = new.user_id) then raise exception 'Make a community profile first.' using errcode = '42501'; end if;
  if not exists (select 1 from public.dot_club_members where user_id = new.user_id and club = new.club) then raise exception 'Join the club first.' using errcode = '42501'; end if;
  if not public.dot_text_ok(new.title) then raise exception 'For everyone''s safety, titles can''t hold links, email addresses or phone numbers.' using errcode = '22023'; end if;
  new.title := btrim(regexp_replace(new.title, '\s+', ' ', 'g'));
  -- a new title starts unhidden; the same one keeps its reports
  if tg_op = 'UPDATE' then
    if lower(regexp_replace(new.title, '\s+', ' ', 'g')) is distinct from old.title_key then new.hidden := false; delete from public.dot_shelf_reports where owner = new.user_id and club = new.club; else new.hidden := old.hidden; end if;
  else new.hidden := false; end if;
  new.updated_at := now();
  return new;
end $$;
create table public.dot_shelf_reports (
  owner uuid not null references auth.users (id) on delete cascade,
  club text not null,
  reporter uuid not null default auth.uid() references auth.users (id) on delete cascade,
  at timestamptz not null default now(),
  primary key (owner, club, reporter),
  check (owner <> reporter)
);
alter table public.dot_shelf_reports enable row level security;
create policy "report a title in your club" on public.dot_shelf_reports for insert to authenticated with check (reporter = auth.uid()
  and exists (select 1 from public.dot_club_members m where m.user_id = auth.uid() and m.club = dot_shelf_reports.club)
  and exists (select 1 from public.dot_shelf s where s.user_id = dot_shelf_reports.owner and s.club = dot_shelf_reports.club));
create policy "see your reports" on public.dot_shelf_reports for select to authenticated using (reporter = auth.uid());
revoke all on table public.dot_shelf_reports from anon;
create trigger dot_shelf_check before insert or update on public.dot_shelf for each row execute function public.dot_shelf_check();
create function public.dot_shelf_report_hide() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.dot_shelf_reports where owner = new.owner and club = new.club) >= 3 then update public.dot_shelf set hidden = true where user_id = new.owner and club = new.club; end if;
  return new;
end $$;
create trigger dot_shelf_report_hide after insert on public.dot_shelf_reports for each row execute function public.dot_shelf_report_hide();
-- who shows: members of the club who show on leaderboards (and you)
create function public.dot_shelf_visible(p_user uuid, p_club text) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.dot_club_members m join public.community_profiles c on c.user_id = m.user_id where m.user_id = p_user and m.club = p_club and (c.on_leaderboards or p_user = auth.uid()))
$$;
-- the club's shelf: the titles most members are on, with how many (only for members)
create function public.dot_shelf_club(p_club text) returns table (title text, kind text, readers int, mine boolean)
language sql stable security definer set search_path = public as $$
  select (array_agg(s.title order by s.updated_at desc))[1], (array_agg(s.kind order by s.updated_at desc))[1], count(*)::int, bool_or(s.user_id = auth.uid())
  from public.dot_shelf s
  where auth.uid() is not null and exists (select 1 from public.dot_club_members where user_id = auth.uid() and club = p_club)
    and s.club = p_club and not s.hidden and public.dot_shelf_visible(s.user_id, p_club)
  group by s.title_key order by count(*) desc, max(s.updated_at) desc limit 8
$$;
-- everyone on the same title as you, and how far along they are
create function public.dot_shelf_peers(p_club text) returns table (user_id uuid, display_name text, progress int, updated_at timestamptz, me boolean)
language sql stable security definer set search_path = public as $$
  select s.user_id, c.display_name, s.progress::int, s.updated_at, s.user_id = auth.uid()
  from public.dot_shelf s join public.community_profiles c on c.user_id = s.user_id
  join public.dot_shelf mine on mine.user_id = auth.uid() and mine.club = p_club and mine.title_key = s.title_key
  where s.club = p_club and (s.user_id = auth.uid() or (not s.hidden and public.dot_shelf_visible(s.user_id, p_club)))
  order by s.progress desc, s.updated_at desc limit 20
$$;

-- ---------- 2. open sessions ----------
-- how many members posted in the club inside a window (at most three hours long, inside the last week), and whether you did
create function public.dot_club_session(p_club text, p_from timestamptz, p_to timestamptz) returns table (members int, me boolean)
language sql stable security definer set search_path = public as $$
  select count(distinct p.user_id) filter (where c.on_leaderboards or p.user_id = auth.uid())::int, coalesce(bool_or(p.user_id = auth.uid()), false)
  from public.dot_posts p join public.community_profiles c on c.user_id = p.user_id
  where auth.uid() is not null and exists (select 1 from public.community_profiles where user_id = auth.uid())
    and p_to > p_from and p_to - p_from <= interval '3 hours' and p_from > now() - interval '8 days'
    and p.club = p_club and not p.hidden and p.audience = 'community' and p.created_at >= p_from and p.created_at < p_to
$$;

-- ---------- 3. duels ----------
create table public.dot_duels (
  id bigint generated always as identity primary key,
  challenger uuid not null default auth.uid() references auth.users (id) on delete cascade,
  rival uuid not null references auth.users (id) on delete cascade,
  tracker text not null check (tracker ~ '^([a-z]:)?[a-z0-9_-]{1,40}$' and tracker not in ('mood', 'cry', 'period')),
  habit text not null check (char_length(btrim(habit)) between 1 and 40),
  status text not null default 'pending' check (status in ('pending', 'on', 'declined', 'withdrawn')),
  starts date,
  created_at timestamptz not null default now(),
  check (challenger <> rival)
);
create index dot_duels_rival on public.dot_duels (rival, status);
create index dot_duels_challenger on public.dot_duels (challenger, status);
alter table public.dot_duels enable row level security;
create policy "see your duels" on public.dot_duels for select to authenticated using (auth.uid() in (challenger, rival));
revoke all on table public.dot_duels from anon;
revoke insert, update, delete on table public.dot_duels from authenticated;
create table public.dot_duel_days (
  duel_id bigint not null references public.dot_duels (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day date not null,
  primary key (duel_id, user_id, day)
);
alter table public.dot_duel_days enable row level security;
create policy "see your duels' days" on public.dot_duel_days for select to authenticated using (exists (select 1 from public.dot_duels d where d.id = duel_id and auth.uid() in (d.challenger, d.rival)));
revoke all on table public.dot_duel_days from anon;
revoke insert, update, delete on table public.dot_duel_days from authenticated;
create function public.dot_duel_challenge(p_rival uuid, p_tracker text, p_habit text) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_id bigint;
begin
  if auth.uid() is null or not exists (select 1 from public.community_profiles where user_id = auth.uid()) then raise exception 'Make a community profile first.' using errcode = '42501'; end if;
  if not public.dot_friends(auth.uid(), p_rival) then raise exception 'You can duel friends: people you follow who follow you back.' using errcode = '42501'; end if;
  if (select count(*) from public.dot_duels d where auth.uid() in (d.challenger, d.rival) and (d.status = 'pending' or (d.status = 'on' and d.starts + 6 >= current_date))) >= 3 then
    raise exception 'Three duels at a time is plenty. Finish one first.' using errcode = '54000';
  end if;
  if exists (select 1 from public.dot_duels d where d.status in ('pending', 'on') and (d.starts is null or d.starts + 6 >= current_date) and d.tracker = p_tracker
    and ((d.challenger = auth.uid() and d.rival = p_rival) or (d.challenger = p_rival and d.rival = auth.uid()))) then
    raise exception 'You two already have a duel on that habit.' using errcode = '23505';
  end if;
  insert into public.dot_duels (challenger, rival, tracker, habit) values (auth.uid(), p_rival, p_tracker, btrim(p_habit)) returning id into v_id;
  return v_id;
end $$;
-- the rival accepts (it starts tomorrow) or declines; the challenger can withdraw one that hasn't started
create function public.dot_duel_answer(p_id bigint, p_accept boolean) returns void
language plpgsql security definer set search_path = public as $$
declare d public.dot_duels;
begin
  select * into d from public.dot_duels where id = p_id for update;
  if d.id is null or d.status <> 'pending' then raise exception 'That challenge isn''t open any more.' using errcode = '22023'; end if;
  if d.rival = auth.uid() then
    update public.dot_duels set status = case when p_accept then 'on' else 'declined' end, starts = case when p_accept then current_date + 1 else null end where id = p_id;
  elsif d.challenger = auth.uid() and not p_accept then
    update public.dot_duels set status = 'withdrawn' where id = p_id;
  else raise exception 'Only the person challenged can accept.' using errcode = '42501'; end if;
end $$;
-- you did the habit (today, or yesterday if you're catching up): a point in every live duel on it
create function public.dot_duel_mark(p_tracker text, p_day date default current_date) returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if auth.uid() is null or p_day not in (current_date, current_date - 1) then return 0; end if;
  insert into public.dot_duel_days (duel_id, user_id, day)
  select d.id, auth.uid(), p_day from public.dot_duels d
  where d.tracker = p_tracker and auth.uid() in (d.challenger, d.rival) and d.status = 'on' and p_day between d.starts and d.starts + 6
  on conflict do nothing;
  get diagnostics n = row_count;
  return n;
end $$;
-- your duels from the last month: who, what, and each side's days
create function public.dot_duels_mine() returns table (id bigint, status text, tracker text, habit text, starts date, created_at timestamptz,
  challenger uuid, rival uuid, other uuid, other_name text, mine_days jsonb, their_days jsonb, i_challenged boolean)
language sql stable security definer set search_path = public as $$
  select d.id, d.status, d.tracker, d.habit, d.starts, d.created_at, d.challenger, d.rival, o.user_id, o.display_name,
    coalesce((select jsonb_agg(x.day order by x.day) from public.dot_duel_days x where x.duel_id = d.id and x.user_id = auth.uid()), '[]'::jsonb),
    coalesce((select jsonb_agg(x.day order by x.day) from public.dot_duel_days x where x.duel_id = d.id and x.user_id = o.user_id), '[]'::jsonb),
    d.challenger = auth.uid()
  from public.dot_duels d
  join public.community_profiles o on o.user_id = case when d.challenger = auth.uid() then d.rival else d.challenger end
  where auth.uid() in (d.challenger, d.rival) and d.created_at > now() - interval '35 days' and d.status in ('pending', 'on')
  order by d.created_at desc limit 12
$$;

-- ---------- 4. the hall of fame ----------
create table public.dot_club_legacy (
  club text not null references public.dot_clubs (slug) on delete cascade,
  kind text not null check (kind ~ '^[a-z0-9_]{1,24}$'),
  value int not null,
  week date,
  achieved_at timestamptz not null default now(),
  primary key (club, kind)
);
alter table public.dot_club_legacy enable row level security;
create policy "anyone signed in reads a hall of fame" on public.dot_club_legacy for select to authenticated using (true);
revoke all on table public.dot_club_legacy from anon;
revoke insert, update, delete on table public.dot_club_legacy from authenticated;
-- record any new firsts from the club's whole history of weeks, then return the hall. Firsts never move once set;
-- the longest run only grows.
create function public.dot_club_legacy_check(p_club text) returns table (club text, kind text, value int, week date, achieved_at timestamptz)
language plpgsql security definer set search_path = public as $$
#variable_conflict use_column
declare w record; run int := 0; best int := 0; best_end date; prev date;
begin
  if auth.uid() is null or not exists (select 1 from public.dot_clubs where slug = p_club) then return; end if;
  for w in
    select date_trunc('week', p.day)::date as week, count(distinct (p.user_id, p.day))::int as days, count(distinct p.user_id)::int as members
    from public.dot_posts p join public.dot_club_members m on m.user_id = p.user_id and m.club = p_club
    join public.community_profiles c on c.user_id = p.user_id
    where p.club = p_club and not p.hidden and p.audience = 'community' and c.on_leaderboards and p.day < date_trunc('week', current_date)::date
    group by 1 order by 1
  loop
    insert into public.dot_club_legacy (club, kind, value, week)
      select p_club, k, v, w.week from (values ('days_100', 100), ('days_250', 250), ('days_500', 500), ('days_1000', 1000)) t (k, v) where w.days >= t.v
      union all select p_club, k, v, w.week from (values ('members_10', 10), ('members_25', 25), ('members_50', 50)) t (k, v) where w.members >= t.v
    on conflict do nothing;
    if w.days >= 50 and (prev is null or w.week = prev + 7) and run > 0 then run := run + 1; elsif w.days >= 50 then run := 1; else run := 0; end if;
    if run > best then best := run; best_end := w.week; end if;
    prev := w.week;
  end loop;
  if best >= 2 then
    insert into public.dot_club_legacy (club, kind, value, week) values (p_club, 'run_50', best, best_end)
    on conflict (club, kind) do update set value = excluded.value, week = excluded.week, achieved_at = now() where public.dot_club_legacy.value < excluded.value;
  end if;
  return query select l.club, l.kind, l.value, l.week, l.achieved_at from public.dot_club_legacy l where l.club = p_club order by l.week;
end $$;

-- ---------- 5. accountability partners and pings ----------
create table public.dot_partners (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  partner uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, partner),
  check (user_id <> partner)
);
alter table public.dot_partners enable row level security;
create policy "see who you picked and who picked you" on public.dot_partners for select to authenticated using (auth.uid() in (user_id, partner));
create policy "pick a friend" on public.dot_partners for insert to authenticated with check (user_id = auth.uid());
create function public.dot_partner_check() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not public.dot_friends(new.user_id, new.partner) then raise exception 'Partners are friends: people you follow who follow you back.' using errcode = '42501'; end if;
  if (select count(*) from public.dot_partners where user_id = new.user_id) >= 3 then raise exception 'Three partners at most.' using errcode = '54000'; end if;
  return new;
end $$;
create trigger dot_partner_check before insert on public.dot_partners for each row execute function public.dot_partner_check();
create policy "unpick" on public.dot_partners for delete to authenticated using (user_id = auth.uid());
revoke all on table public.dot_partners from anon;
create function public.dot_is_partner(a uuid, b uuid) returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.dot_partners where user_id = a and partner = b) and exists (select 1 from public.dot_partners where user_id = b and partner = a)
$$;
create table public.dot_pings (
  id bigint generated always as identity primary key,
  from_user uuid not null default auth.uid() references auth.users (id) on delete cascade,
  to_user uuid not null references auth.users (id) on delete cascade,
  habit text not null default '' check (char_length(habit) <= 40),
  at timestamptz not null default now(),
  seen boolean not null default false,
  pushed boolean not null default false,
  check (from_user <> to_user)
);
create index dot_pings_to on public.dot_pings (to_user, at desc);
create index dot_pings_push on public.dot_pings (at) where not pushed;
alter table public.dot_pings enable row level security;
create policy "ping as yourself" on public.dot_pings for insert to authenticated with check (from_user = auth.uid());
create policy "see your pings" on public.dot_pings for select to authenticated using (auth.uid() in (from_user, to_user));
revoke all on table public.dot_pings from anon;
revoke update, delete on table public.dot_pings from authenticated;
create function public.dot_ping_check() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not public.dot_is_partner(new.from_user, new.to_user) then raise exception 'Pings are for accountability partners: you each pick the other.' using errcode = '42501'; end if;
  if exists (select 1 from public.dot_pings p where p.from_user = new.from_user and p.to_user = new.to_user and p.at > now() - interval '20 hours') then
    raise exception 'One ripple a day. They''ll feel it.' using errcode = '54000';
  end if;
  -- the habit is the name of one the sender sees the partner share, or nothing
  if new.habit <> '' and not public.dot_text_ok(new.habit) then new.habit := ''; end if;
  new.at := now(); new.seen := false; new.pushed := false;
  return new;
end $$;
create trigger dot_ping_check before insert on public.dot_pings for each row execute function public.dot_ping_check();
-- your partners: mutual picks, with whether you can ping them now
create function public.dot_partners_mine() returns table (user_id uuid, display_name text, mutual boolean, can_ping boolean)
language sql stable security definer set search_path = public as $$
  select c.user_id, c.display_name, public.dot_is_partner(auth.uid(), c.user_id),
    public.dot_is_partner(auth.uid(), c.user_id) and not exists (select 1 from public.dot_pings p where p.from_user = auth.uid() and p.to_user = c.user_id and p.at > now() - interval '20 hours')
  from public.community_profiles c
  where auth.uid() is not null and c.user_id in (select partner from public.dot_partners where user_id = auth.uid() union select user_id from public.dot_partners where partner = auth.uid())
  order by c.display_name
$$;
-- ripples sent to you you haven't seen; reading them marks them seen
create function public.dot_pings_take() returns table (id bigint, from_name text, habit text, at timestamptz)
language plpgsql security definer set search_path = public as $$
#variable_conflict use_column
begin
  return query with u as (
    update public.dot_pings p set seen = true from public.community_profiles c
    where p.to_user = auth.uid() and not p.seen and p.at > now() - interval '2 days' and c.user_id = p.from_user
    returning p.id as pid, c.display_name as pname, p.habit as phabit, p.at as pat)
  select u.pid, u.pname, u.phabit, u.pat from u order by u.pat;
end $$;

-- ---------- 6. the morning brief ----------
create table public.dot_briefs (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  for_day date not null,
  body text not null check (char_length(body) between 1 and 300),
  sent_day date,
  updated_at timestamptz not null default now()
);
alter table public.dot_briefs enable row level security;
create policy "your brief" on public.dot_briefs for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid() and for_day between current_date - 1 and current_date + 2);
revoke all on table public.dot_briefs from anon;

-- ---------- grants ----------
revoke all on function public.dot_text_ok(text) from public, anon;
revoke all on function public.dot_shelf_check() from public, anon, authenticated;
revoke all on function public.dot_shelf_report_hide() from public, anon, authenticated;
revoke all on function public.dot_ping_check() from public, anon, authenticated;
revoke all on function public.dot_partner_check() from public, anon, authenticated;
revoke all on function public.dot_shelf_visible(uuid, text) from public, anon, authenticated;
revoke all on function public.dot_is_partner(uuid, uuid) from public, anon, authenticated;
revoke all on function public.dot_shelf_club(text) from public, anon;
revoke all on function public.dot_shelf_peers(text) from public, anon;
revoke all on function public.dot_club_session(text, timestamptz, timestamptz) from public, anon;
revoke all on function public.dot_duel_challenge(uuid, text, text) from public, anon;
revoke all on function public.dot_duel_answer(bigint, boolean) from public, anon;
revoke all on function public.dot_duel_mark(text, date) from public, anon;
revoke all on function public.dot_duels_mine() from public, anon;
revoke all on function public.dot_club_legacy_check(text) from public, anon;
revoke all on function public.dot_partners_mine() from public, anon;
revoke all on function public.dot_pings_take() from public, anon;
grant execute on function public.dot_text_ok(text) to authenticated;
grant execute on function public.dot_shelf_club(text) to authenticated;
grant execute on function public.dot_shelf_peers(text) to authenticated;
grant execute on function public.dot_club_session(text, timestamptz, timestamptz) to authenticated;
grant execute on function public.dot_duel_challenge(uuid, text, text) to authenticated;
grant execute on function public.dot_duel_answer(bigint, boolean) to authenticated;
grant execute on function public.dot_duel_mark(text, date) to authenticated;
grant execute on function public.dot_duels_mine() to authenticated;
grant execute on function public.dot_club_legacy_check(text) to authenticated;
grant execute on function public.dot_partners_mine() to authenticated;
grant execute on function public.dot_pings_take() to authenticated;
