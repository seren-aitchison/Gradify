# Referrals

Each signed-in learner has a personal invite link, `getgradify.com/?ref=<code>` (app: `#/invite`, and the "Share
Gradify" panel). A new account that arrives through one records it on the server, once.

**Rewards are off.** Nothing in the product promises a reward. The strategy decision (docs/strategy/ROADMAP.md P10) is
a **progress-gated** reward: a free month for both students, but only once **each** of them has completed **3 checked
packs**. That replaces the earlier "when the friend's first payment settles" rule. The owner still has to choose the
reward itself (a free month of Pro, as in the minutes, or something else), so it stays behind a flag that starts off
(docs/strategy/BACKWARDS.md).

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

## The progress gate (server-side)

`supabase/migrations/20261220120000_referral_progress.sql` (tested in `tests/referrals-db.test.mjs`):

- **A checked pack** is one set of notes (`documents`, with its text kept) with at least `min_cards` cards (5), of
  which at least `checked_share` (80%, the same as `CHECKED_SHARE` in `kit/wallet/evidence.js`) were matched to the
  line of the notes they came from (`cards.grounded = 'yes'`).
- **Completed** means at least `reviewed_share` (80%) of those cards have been reviewed at least once (`reviews`).
- `checked_packs_completed(user)` counts them from the learner's own rows. It's security definer with no grant, so
  only the functions below can call it and nobody can ask about someone else.
- `refresh_referral_progress()` (no arguments: the app never sends a count) re-checks the caller's referrals, as the
  friend or as the inviter. When both sides have completed `packs_needed` (3), it sets `referrals.progress_met_at`.
  With `rewards_on`, it also marks them `eligible`, at most `monthly_cap` (10) per inviter per calendar month.
- `my_referral_progress()` gives the caller their own packs done (up to the number needed), how many friends joined,
  how many referrals have met the bar, whether they were referred, and whether rewards are on. Counts only.
- The app calls both on `#/invite`, only once `REWARDS_ON` is true (`kit/data/referrals.js`); its line names the
  learner's own progress and has no deadline.

The cards, reviews and notes are written by the learner's own app, so this is a bar against casual farming (it needs
real notes, cards that match them, and reviews), not proof. Keep the monthly cap and look at eligible referrals
before issuing anything.

## Switching the reward on (the owner)

1. Choose the reward and write its terms page (non-cash, not stackable, one per pair).
2. Build the issuing step: for referrals with `reward_status = 'eligible'`, apply the month to **both** accounts (a
   Stripe customer balance credit or a 100%-off one-month coupon), then set `reward_status = 'issued'`.
3. Run `update public.referral_settings set rewards_on = true where id;` and set `REWARDS_ON = true` in
   `kit/data/referrals.js` in the same release.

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

Issue only to referrals the server has marked `eligible` (both completed 3 checked packs, within the monthly cap).
Disqualify (`reward_status = 'disqualified'`) on signs of farming, and apply the month as a Stripe customer balance
credit or a 100%-off coupon for one month (not stackable with other promotions).
