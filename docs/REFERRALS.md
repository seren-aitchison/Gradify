# Referrals

Each signed-in learner has a personal invite link, `getgradify.com/?ref=<code>` (app: `#/invite`, and the "Share
Gradify" panel). A new account that arrives through one records it on the server, once.

**Rewards are off.** Nothing in the product promises a reward. The owner approved a reward (one free month of Pro
for both students when the friend's first payment settles, after the refund period, capped at 10 a month per
referrer, non-cash, not stackable) but asked to keep it off until the economics are known. To switch it on:
set `REWARDS_ON = true` in `kit/data/referrals.js`, add the reward terms page, and add the issuing step below.

## What is recorded, and the fraud rules already enforced

`supabase/migrations/20261203120000_referrals.sql` (tested in `tests/referrals-db.test.mjs`):

- `referral_codes`: one stable 8-character code per learner, made on first use.
- `referrals`: one row per new account that came through a link: who referred, the code, when, and `reward_status`
  (`not_eligible` until rewards exist).
- A referral is claimed by the **new account itself** (`claim_referral`), only **within 7 days of signing up**,
  **never with its own code**, and **only once**. User metadata (which a learner can edit) is never trusted.
- Referrers see **counts only** (`my_referral_stats`: joined, paying now, rewarded), never who their friends are.
  Nobody can read the tables directly.

The invite code is kept in the browser for 30 days, latest link first, separately from first-touch attribution, so
someone who visited before can still join through a friend.

## The progress gate (P10, not yet approved by the owner)

`supabase/migrations/20261211120100_referral_pack_gate.sql` (tested in `tests/referrals-db.test.mjs`) adds the rule
from the strategy session: a referral qualifies only when **both** the referrer and the friend have each completed
**3 checked packs**. It is enforced in the database.

- A completed checked pack is a stored study pack (engine `claude` or `browser`, not the extra-questions log rows) with
  at least one card checked against the learner's notes (`grounded = 'yes'`) where every card still in use has been
  reviewed at least once. `completed_checked_packs` is internal; clients cannot call it.
- `my_referral_progress()` gives the learner their own count and how many friends met the rule, never who.
- `settle_my_referrals()` records `referrals.qualified_at` when both have met it. It marks the referral `eligible`
  **only if `referral_settings.rewards_on` is true**. It never issues a month and never touches `issued` or
  `disqualified` rows.
- `referral_settings` (one row: `rewards_on`, default **false**; `packs_required`, default 3) has row-level security on
  and no client access, like `referral_codes` and `referrals`. Only the service role or the SQL editor changes it.
- This replaces "first payment settles" as the trigger the owner approved earlier; the owner must approve the change.
  To go live: set `rewards_on = true` in `referral_settings`, set `REWARDS_ON = true` in `kit/data/referrals.js`, add the
  terms page, and build the issuing step (below).
- Limit to know about: packs, cards and reviews are rows the learner's own account writes, so the count shows real use
  but is not proof against someone deliberately fabricating them. The monthly cap and the issuing checks below are the
  backstop.

## Measuring the economics before switching rewards on

```sql
-- Supabase SQL editor: referred sign-ups, how many pay now, and the referrers behind them
select count(*) as referred_signups,
       count(*) filter (where s.status in ('active', 'trialing')) as paying_now,
       count(distinct r.referrer) as referrers
from referrals r left join subscriptions s on s.user_id = r.referred_user;
```

Google Analytics: `referral_click` → `referral_signup` → `begin_checkout` → `purchase` for the funnel.

The cost of a reward is one month of Pro (£10 list, £0 cash, plus the AI usage of a Pro month) for each of the two
students. A reward pays for itself if the referred subscriber's expected paid months, net of fees and refunds,
exceed the two free months it costs; read retention from `subscriptions` before deciding.

## Before rewards go live (to build then)

Issue only after the friend's first payment has settled and the refund period has passed (Stripe webhook:
`invoice.paid`, then a check N days later), cap at 10 per referrer per calendar month, skip customers who had a
subscription before (`stripe_customer_id` seen earlier), disqualify on refund or chargeback, and apply the month as
a Stripe customer balance credit or a 100%-off coupon for one month (not stackable with other promotions).
