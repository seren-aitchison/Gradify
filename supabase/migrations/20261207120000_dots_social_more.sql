-- Dots, together, part two (kit/game/stream.js, kit/app/stream.js, kit/game/live.js).
-- 1. A post's strip shows the last 14 days of its habit
-- instead of 7 (bit 0 is the post's day, bit i the day i days before). Existing posts keep their 7 days, which are a
-- valid 14-day strip. No row changes.
alter table public.dot_posts drop constraint dot_posts_strip_check, add constraint dot_posts_strip_check check (strip between 1 and 16383);

-- 2. Studying now: while a planned study session runs, a learner who has switched it on shows as studying to their
-- friends (both follow each other), and no one else. Opt in on the session screen; one row a learner, gone when the
-- session ends, and never older than its end time (at most three hours away), so a closed tab can't leave anyone
-- "studying" for ever. What it says is a few words from the session plan, under the chat rules.
create table public.dot_live (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  what text not null default '' check (char_length(what) <= 60),
  started_at timestamptz not null default now(),
  until_at timestamptz not null
);
alter table public.dot_live enable row level security;
create policy "own live" on public.dot_live for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
revoke all on table public.dot_live from anon;
create function public.dot_live_check() returns trigger language plpgsql security definer set search_path = public as $$
declare why text;
begin
  if not exists (select 1 from public.community_profiles where user_id = new.user_id) then raise exception 'Make a community profile first.' using errcode = '42501'; end if;
  why := public.dot_text_problem(new.what);
  if why is not null then raise exception '%', why using errcode = '22023'; end if;
  new.what := btrim(new.what);
  if tg_op = 'INSERT' then new.started_at := now(); else new.started_at := old.started_at; end if;
  new.until_at := least(greatest(coalesce(new.until_at, now()), now() + interval '1 minute'), now() + interval '3 hours');
  return new;
end $$;
create trigger dot_live_check before insert or update on public.dot_live for each row execute function public.dot_live_check();

-- who's studying now, among your friends (and you): nothing past its end time
create function public.dot_live_now() returns table (user_id uuid, display_name text, what text, started_at timestamptz, until_at timestamptz, me boolean)
language sql stable security definer set search_path = public as $$
  select l.user_id, c.display_name, l.what, l.started_at, l.until_at, l.user_id = auth.uid()
  from public.dot_live l join public.community_profiles c on c.user_id = l.user_id
  where auth.uid() is not null and l.until_at > now()
    and (l.user_id = auth.uid() or public.dot_friends(auth.uid(), l.user_id))
  order by l.user_id = auth.uid() desc, l.started_at limit 50
$$;
revoke all on function public.dot_live_check() from public, anon, authenticated;
revoke all on function public.dot_live_now() from public, anon;
grant execute on function public.dot_live_now() to authenticated;
