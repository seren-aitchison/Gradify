-- Progress-gated referral (docs/REFERRALS.md; docs/strategy/ROADMAP.md P10). A free month for BOTH learners, but only
-- once EACH has completed 3 checked packs. The server decides, from the learner's own rows, never from a count the
-- app sends:
--   a checked pack   = one set of notes (public.documents, with its text kept) whose cards number at least min_cards,
--                      of which at least checked_share (80%, CHECKED_SHARE in kit/wallet/evidence.js) were matched to
--                      the line of the notes they came from (cards.grounded = 'yes');
--   completed        = at least reviewed_share of those cards have been reviewed at least once (public.reviews).
-- The reward is OFF (referral_settings.rewards_on = false) until the owner chooses it (docs/strategy/BACKWARDS.md).
-- While it's off, a referral that meets the bar is only timestamped (progress_met_at); reward_status stays
-- 'not_eligible'. Once it's on, refresh_referral_progress() marks such referrals 'eligible', capped per referrer per
-- calendar month. Issuing the month (a Stripe credit) is a later step, not built here.
-- Run after 20261203120000_referrals.sql.

create table public.referral_settings (
  id boolean primary key default true check (id),
  rewards_on boolean not null default false,
  packs_needed int not null default 3 check (packs_needed between 1 and 20),
  min_cards int not null default 5 check (min_cards between 1 and 200),
  checked_share numeric not null default 0.8 check (checked_share > 0 and checked_share <= 1),
  reviewed_share numeric not null default 0.8 check (reviewed_share > 0 and reviewed_share <= 1),
  monthly_cap int not null default 10 check (monthly_cap between 0 and 100)
);
alter table public.referral_settings enable row level security;
revoke all on table public.referral_settings from anon, authenticated;
insert into public.referral_settings (id) values (true);

-- when both learners in a referral had each completed enough checked packs (null until then)
alter table public.referrals add column progress_met_at timestamptz;

-- how many checked packs a learner has completed, counted from their own rows. Internal: only the functions below
-- call it, so nobody can ask about another learner.
create or replace function public.checked_packs_completed(p_user uuid) returns integer
language sql stable security definer set search_path = public as $$
  select count(*)::int from (
    select c.document_id
    from public.cards c
    join public.documents d on d.id = c.document_id and d.user_id = p_user and length(coalesce(d.text, '')) > 0
    cross join public.referral_settings s
    where c.user_id = p_user
    group by c.document_id, s.min_cards, s.checked_share, s.reviewed_share
    having count(*) >= s.min_cards
       and count(*) filter (where c.grounded = 'yes') >= s.checked_share * count(*)
       and count(*) filter (where exists (select 1 from public.reviews r where r.card_id = c.id and r.user_id = p_user)) >= s.reviewed_share * count(*)
  ) packs;
$$;
revoke all on function public.checked_packs_completed(uuid) from public, anon, authenticated;

-- Check the signed-in learner's referrals (as the friend who joined, or as the one who invited): any where both sides
-- have now completed enough checked packs are timestamped; with rewards on, they become 'eligible' within the cap.
-- Returns how many referrals met the bar on this call.
create or replace function public.refresh_referral_progress() returns integer
language plpgsql volatile security definer set search_path = public as $$
declare s public.referral_settings; r record; met int := 0; used int;
begin
  if auth.uid() is null then raise exception 'Sign in first'; end if;
  select * into s from public.referral_settings where id;
  for r in select * from public.referrals where (referred_user = auth.uid() or referrer = auth.uid()) and progress_met_at is null for update loop
    if public.checked_packs_completed(r.referred_user) >= s.packs_needed and public.checked_packs_completed(r.referrer) >= s.packs_needed then
      update public.referrals set progress_met_at = now() where referred_user = r.referred_user;
      met := met + 1;
    end if;
  end loop;
  if s.rewards_on then
    for r in select * from public.referrals where (referred_user = auth.uid() or referrer = auth.uid()) and progress_met_at is not null and reward_status in ('not_eligible', 'pending') order by progress_met_at for update loop
      select count(*) into used from public.referrals
        where referrer = r.referrer and reward_status in ('eligible', 'issued') and date_trunc('month', progress_met_at) = date_trunc('month', now());
      if used < s.monthly_cap then update public.referrals set reward_status = 'eligible' where referred_user = r.referred_user; end if;
    end loop;
  end if;
  return met;
end;
$$;
revoke all on function public.refresh_referral_progress() from public, anon;
grant execute on function public.refresh_referral_progress() to authenticated;

-- What the signed-in learner may see: their own checked packs (up to the number needed), and, as an inviter, how many
-- friends joined and how many referrals have met the bar on both sides. Counts only, never who.
create or replace function public.my_referral_progress() returns table (packs_done integer, packs_needed integer, friends_joined integer, friends_met integer, referred boolean, rewards_on boolean)
language sql stable security definer set search_path = public as $$
  select least(public.checked_packs_completed(auth.uid()), s.packs_needed),
         s.packs_needed,
         (select count(*)::int from public.referrals r where r.referrer = auth.uid()),
         (select count(*)::int from public.referrals r where r.referrer = auth.uid() and r.progress_met_at is not null),
         exists (select 1 from public.referrals r where r.referred_user = auth.uid()),
         s.rewards_on
  from public.referral_settings s where s.id and auth.uid() is not null;
$$;
revoke all on function public.my_referral_progress() from public, anon;
grant execute on function public.my_referral_progress() to authenticated;
