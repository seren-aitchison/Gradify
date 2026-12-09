# Backwards batches: status and owner decisions

Each batch adds its own section. Anything that needs the owner's decision sits behind a flag that starts off.

## Pricing and referral (P06, P10)

**Built**

- P06: the £5 first-month offer is removed from pricing, Today, Account and set-up (`OFFER_ON = false` in
  `kit/data/offer.js`; old links and stored offers show nothing, `#/offer` lands on Today). Pricing has the brand
  line, a "What's missing without Pro" table built from the real Free limits (`withoutPro()` in
  `kit/data/billing.js`), and the exam-season note for signed-in learners on Free. The exam-season prompt names the
  exam date from the learner's profile. Tests check there's no "limited time" wording and no countdowns.
- P10: the progress-gated referral, checked on the server
  (`supabase/migrations/20261220120000_referral_progress.sql`, docs/REFERRALS.md).

**Flags that start off, for the owner**

| Flag | Where | Decision needed |
|---|---|---|
| `referral_settings.rewards_on` (server) and `REWARDS_ON` (app) | migration above; `kit/data/referrals.js` | **Choose the referral reward** (the minutes say a free month of Pro for both), write its terms, and approve the issuing step. Until then, referrals that meet the bar are only timestamped. |

**Notes for the owner**

- The pricing line "Checked packs, not generated guesses." is the wording from ROADMAP P06. `docs/BRAND-VOICE.md`
  asks for one wording ("Checked, not generated.") everywhere, so decide whether this pricing line stays or is
  replaced by the main one.
- The Stripe code `GRADIFY48` can be deactivated in the Stripe Dashboard; it expired on 22 November 2026.
- Thresholds for a checked pack (at least 5 cards, 80% matched, 80% reviewed, 3 packs each, 10 rewards a month per
  inviter) are settings in `referral_settings`, changeable without code.
