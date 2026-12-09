-- Progress-gated referral (docs/REFERRALS.md, roadmap P10): a referral qualifies for the free month only when BOTH the
-- referrer and the friend they brought have each completed 3 checked packs. The rule is enforced here, in the database,
-- not in the browser. Additive only: a new settings table, one new column on referrals, and new functions; nothing
-- existing is edited or dropped.
-- Rewards stay OFF: referral_settings.rewards_on is false until the owner decides otherwise, and even when on, this
-- migration only ever marks a referral 'eligible'. Nothing here issues a month (that stays a separate, later step).
-- Run after 20261210120000_dots_live_count.sql.

-- Server-only settings, one row. Same lockdown as referral_codes and referrals: row-level security on, no client
-- access at all (no policies, all privileges revoked), so only the functions below and the service role can read it.
create table public.referral_settings (
  id boolean primary key default true check (id),
  rewards_on boolean not null default false,
  packs_required integer not null default 3 check (packs_required between 1 and 100)
);
alter table public.referral_settings enable row level security;
revoke all on table public.referral_settings from anon, authenticated;
insert into public.referral_settings (id) values (true);

-- when both people had met the pack rule (measurement; set whether or not rewards are on)
alter table public.referrals add column qualified_at timestamptz;

-- A "checked pack" the learner has completed: a stored study pack (not an extra-questions log row) that has at least one
-- card checked against their notes (grounded 'yes') and in which every card still in use has been reviewed at least once.
-- Internal: not callable by clients.
create or replace function public.completed_checked_packs(p_user uuid) returns integer
language sql stable security definer set search_path = public as $$
  select count(*)::int from public.packs p
  where p.user_id = p_user and p.engine in ('claude', 'browser')
    and exists (select 1 from public.cards c where c.pack_id = p.id and c.user_id = p_user and not c.suspended and c.grounded = 'yes')
    and not exists (select 1 from public.cards c where c.pack_id = p.id and c.user_id = p_user and not c.suspended
                      and not exists (select 1 from public.reviews r where r.card_id = c.id and r.user_id = p_user));
$$;
revoke all on function public.completed_checked_packs(uuid) from public, anon, authenticated;

-- The caller's own progress, with no names or ids: their completed packs, the number needed, and only how many of the
-- friends they referred have met the rule (and whether the person who referred them has).
create or replace function public.my_referral_progress() returns table (my_packs integer, needed integer, friends_met integer, friends_joined integer, i_was_referred boolean, referrer_met boolean)
language sql stable security definer set search_path = public as $$
  select public.completed_checked_packs(auth.uid()),
         (select packs_required from public.referral_settings),
         (select count(*)::int from public.referrals r where r.referrer = auth.uid() and public.completed_checked_packs(r.referred_user) >= (select packs_required from public.referral_settings)),
         (select count(*)::int from public.referrals r where r.referrer = auth.uid()),
         exists (select 1 from public.referrals r where r.referred_user = auth.uid()),
         coalesce((select public.completed_checked_packs(r.referrer) >= (select packs_required from public.referral_settings) from public.referrals r where r.referred_user = auth.uid()), false)
  where auth.uid() is not null;
$$;
revoke all on function public.my_referral_progress() from public, anon;
grant execute on function public.my_referral_progress() to authenticated;

-- Checks the caller's referrals (as referrer or as the friend) against the rule. Records qualified_at when both people
-- have completed the required packs; moves reward_status to 'eligible' only if the owner has switched rewards on.
-- Never issues, never touches 'issued' or 'disqualified' rows. Returns how many referrals it newly marked eligible.
create or replace function public.settle_my_referrals() returns integer
language plpgsql security definer set search_path = public as $$
declare need integer; on_ boolean; r record; n integer := 0;
begin
  if auth.uid() is null then return 0; end if;
  select packs_required, rewards_on into need, on_ from public.referral_settings;
  for r in select * from public.referrals where (referrer = auth.uid() or referred_user = auth.uid()) and reward_status in ('not_eligible', 'pending') loop
    if public.completed_checked_packs(r.referrer) >= need and public.completed_checked_packs(r.referred_user) >= need then
      update public.referrals set qualified_at = coalesce(qualified_at, now()) where referred_user = r.referred_user;
      if on_ then
        update public.referrals set reward_status = 'eligible' where referred_user = r.referred_user;
        n := n + 1;
      end if;
    end if;
  end loop;
  return n;
end;
$$;
revoke all on function public.settle_my_referrals() from public, anon;
grant execute on function public.settle_my_referrals() to authenticated;
