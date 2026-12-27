# Gradify billing: owner runbook

Three plans (17 November 2026), GBP, VAT included:

| Plan | Price | What it is |
|---|---|---|
| Free | £0 | Learn with Gradify: flashcards, mind maps, every course, basic revision, unit quizzes and practice, basic progress, manual planning, on one active study device |
| Gradify Plus | £10 a month | Gradify organises, optimises and manages your learning: Gradify Intelligence, exam preparation, calendar sync and reminders, every device |
| Gradify Pro | £15 a month | Everything in Plus, and Gradify AI. Coming soon: on sale once Gradify AI is switched on |

Stripe takes the payments; Supabase records each learner's plan (`subscriptions.plan`, `plan_of()`). The original Pro
prices (£7.99 a month, £63.99 a year) are still in Stripe for anyone already on them; nobody is (0 subscriptions on
17 November 2026), so they can be archived.

## Plus: how it's enforced

| Feature | Where it's enforced | How |
|---|---|---|
| Every device | Database (strong) | Free: changes only from the active study device (`may_write()`, restrictive RLS on study tables; the app sends `x-gradify-device`). Reading is never limited. `use_device()` / `switch_device()`, once every 7 days (`billing_settings.device_switch_days`) |
| Calendar sync | Edge Function (strong) | `calendar-sync` refuses without Plus (`plus_allowed()`) |
| Reminders when Gradify is closed | Edge Function (strong) | `push-send` skips learners without Plus (`plus_allowed_for()`) |
| Gradify Intelligence | App (soft) | Autopilot, Smart Plan, the Intelligence page, card ordering, readiness and suggestion widgets (`kit/data/plan.js`) |
| Exam preparation | App (soft) | Course Exams and Problems tabs. Course content itself is public |
| Free allowances | Database for signed-in learners, app otherwise | `kit/data/limits.js`: on Free, 10 lessons in each course, 5 flashcard sets, 5 mind maps and 5 uses of each tool in Tools. Anything already opened stays open. When one runs out, a Liquid Glass banner offers Plus. Signed in: `take_allowance()` counts in `free_usage` and decides the limits (learners can't write the table). Signed out: counted in the browser |

Soft means the feature runs in the browser, so someone determined could get round it. That's a commercial limit, not a
security boundary. Tests: `tests/plans.test.mjs` (database), `tests/billing-*.test.mjs`.

### Free allowances

Free learners can open 10 lessons in each course they start, 5 flashcard sets in all (a course lesson's cards, a deck in
the app's Study, counted once each), 5 mind maps in all (each of a lesson's five maps counts) and use each tool in
Tools 5 times (a lesson opened from the search, a new mind map, a new deck, a conversion). Opening something again never
counts. The last free one shows a gentle banner; after that the banner offers Plus and the page shows a Plus panel.

They switch on with `PLUS_ON_SALE`, like the other Plus features, so nobody is asked to buy what isn't on sale. To see
them before then, open any page with `?limits=preview` (and `?limits=off` to stop): this browser then behaves as a
Free learner would after launch. `scripts/check-tools.cjs` checks them in a browser. The counts live in this browser's
storage when signed out (clearing it resets them); signed in, the server counts them in `public.free_usage`.

## Putting Gradify Plus on sale (go-live checklist)

Nothing is limited for anyone until step 6. Do them in order:

1. **Payment terms reviewed.** `terms.html#plans` covers renewal, cancellation, the 14-day right to cancel and price
   changes. Have it checked, and add Gradify Ltd's company number and registered office to the terms and privacy pages.
2. **Apply the migration** `supabase/migrations/20261117120000_plus_plan.sql` (`node scripts/supabase-admin.mjs migrate`,
   which rehearses it on a copy of production first). With `plans_enforced` off it changes nothing anyone sees.
3. **Deploy the functions:** `billing-checkout`, `billing-webhook`, `calendar-sync`, `push-send`.
4. **Supabase secrets:** `STRIPE_PRICE_PLUS_MONTH` = `price_1UclOUEOmpIuKzUMzo9QxcRh` (£10),
   `STRIPE_PRICE_PRO_MONTH` = `price_1UclOUEOmpIuKzUMxHujazXB` (£15). Keep `STRIPE_PRICE_MONTH` / `STRIPE_PRICE_YEAR`
   while anyone is on the original Pro prices.
5. **Stripe portal:** the customer portal offers the Gradify Plus price only (done 17 November 2026). Never the original
   £7.99 / £63.99 Pro prices: a Plus subscriber could switch to them and get Pro for less. When Gradify Pro opens, add
   the Pro £15 price (Settings → Billing → Customer portal → Subscriptions) so learners can move between Plus and Pro.
   Then `NODE_USE_ENV_PROXY=1 node scripts/check-stripe.mjs`: every line ok.
6. **One real payment** as a tester (`GRADIFY_BILLING_TESTERS`, then `pricing.html?tester`), as below, for Plus.
7. **Switch it on, all together:**
   - Supabase secret `GRADIFY_PLUS_ON_SALE` = `on`
   - `update public.billing_settings set plans_enforced = true;`
   - `PLUS_ON_SALE = true` in `kit/data/billing.js` (update the test that checks it in the same commit), and push.
8. Email the Gradify Plus launch list (`select email from public.waitlist where site = 'Gradify Plus'`), then delete it.

To undo: set `plans_enforced = false` and `GRADIFY_PLUS_ON_SALE` off, and `PLUS_ON_SALE = false`. Everything opens again
at once; subscriptions are untouched.

## How it fits together

| Piece | Where | What it does |
|---|---|---|
| Pricing page | `pricing.html` | Free and Pro, monthly/yearly switch, the annual saving, allowances, billing FAQ |
| Account page | `kit/app/main.js` (Your plan) | The learner's plan, what to do if a payment failed, Manage billing, AI used this month |
| Browser helpers | `kit/data/billing.js` | Prices, allowances, `planOf()` (mirrors `is_pro()`), checkout and portal calls |
| `billing-checkout` | Edge Function | Signed-in learner → Stripe Checkout. Refuses unless Pro is on sale (or the learner is a tester) |
| `billing-portal` | Edge Function | Signed-in learner → Stripe's portal (card, plan switch, invoices, cancel) |
| `billing-webhook` | Edge Function, no JWT | Stripe → verified signature → applied once → `public.subscriptions` |
| Schema | `supabase/migrations/20261110120000_…`, `20261110180000_…` | `subscriptions`, `billing_events`, `is_pro()`, AI allowances (monthly on both plans) |
| Check | `scripts/check-stripe.mjs` | Read-only: Stripe product, prices, webhook, portal and Supabase secrets all match the site |

Only the webhook (and checkout, to link a learner to their Stripe customer) can write `subscriptions`. Learners can
read their own row and nothing else (tested live: a learner trying to make themselves Pro gets 403).

## What is set up (live mode, 10 November 2026)

- Product **Gradify Pro**, prices `gradify_pro_month` (£7.99 every month) and `gradify_pro_year` (£63.99 every year),
  both VAT-inclusive.
- Customer portal (default): card updates, invoices, monthly ↔ yearly switching with proration, cancel at period end.
- Webhook to `https://ezlohntrnassgsbofcfc.supabase.co/functions/v1/billing-webhook` for
  `checkout.session.completed` and `customer.subscription.created/updated/deleted/paused/resumed`.
- Supabase secrets: `STRIPE_SECRET_KEY` (set by the owner), `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_MONTH`,
  `STRIPE_PRICE_YEAR`.
- **Not on sale.** `GRADIFY_PRO_ON_SALE` is unset and `PRO_ON_SALE` is `false` in `kit/data/billing.js`.

Check it any time (changes nothing):

```bash
NODE_USE_ENV_PROXY=1 node scripts/check-stripe.mjs --write
```

## Lifecycle: what happens when

| Event | Stripe sends | Row becomes | Pro? |
|---|---|---|---|
| Checkout paid | `checkout.session.completed`, `customer.subscription.created` | `active`, period set | Yes |
| Renewal paid | `customer.subscription.updated` | new period | Yes |
| Renewal fails | `customer.subscription.updated` | `past_due` | Yes for 3 days after the period end, then no |
| Card fixed, retry paid | `customer.subscription.updated` | `active` | Yes |
| Stripe gives up | `customer.subscription.updated` / `deleted` | `unpaid` / `canceled` | No |
| Learner cancels | `customer.subscription.updated` | `cancel_at_period_end = true` | Yes, until the period ends |
| Period ends after cancel | `customer.subscription.deleted` | `canceled` | No |
| Resubscribes later | new subscription events | new subscription replaces the old row | Yes |

Every row of this table is tested in `tests/billing-lifecycle.test.mjs` against the real `is_pro()`, along with forged,
tampered and replayed signatures, duplicate deliveries, failed writes being retried, out-of-order events, and late
events about an old subscription never overwriting a new one. Stripe's retry schedule for failed payments and its
emails to the customer are set in the Stripe dashboard (Settings → Billing → Subscriptions and emails).

## The first real payment: a deliberate, documented test

Do this once, before putting Pro on sale. It charges a real card £7.99; refund it afterwards if you like.

1. Run `scripts/check-stripe.mjs`: every line must say ok.
2. In Supabase → Edge Functions → Secrets, add `GRADIFY_BILLING_TESTERS` = the email of the Gradify account you'll
   test with. Only that account can check out; everyone else still sees "Opens when Gradify AI launches".
3. Signed in as that account, open `https://getgradify.com/pricing.html?tester`, choose **Monthly** and pay with your
   own card.
4. Expect: back on the pricing page with "Welcome to Gradify Pro" within about 30 seconds; the Account page shows
   *Your plan: Gradify Pro, billed monthly · Renews on …*.
5. In Stripe → Developers → Webhooks → the endpoint: the deliveries for this checkout show **200**.
6. Account → **Manage billing** opens Stripe's portal. Cancel there. Expect the Account page to say *Cancelled. You keep
   Pro until …* and Pro to stay on.
7. Optional: refund the payment in Stripe (Payments → the charge → Refund). A refund doesn't end the subscription;
   cancelling it immediately in the dashboard does, and the Account page then shows Free.
8. Remove `GRADIFY_BILLING_TESTERS` (or leave just your own email) and write the outcome under a dated heading in
   `docs/BACKEND-LOG.md`: date, interval, amount, webhook result, what the Account page showed at each step.

## Putting Gradify Pro on sale

Only once Gradify AI is switched on (below), because Pro adds nothing else to Plus:

1. Supabase secret `GRADIFY_PRO_ON_SALE` = `on`.
2. `PRO_ON_SALE = true` in `kit/data/billing.js` (a test reminds you of this rule; update it in the same commit).

## Gradify AI: still off

The AI functions are deployed with every control in place and refuse every request until the owner switches Gradify AI
on (or adds testers). Controls, monitoring and the switch-on checklist: `docs/AI.md`. Costs per learner: `docs/AI-COSTS.md`.

**Photo to cards** (Gradify Pro): the Flashcard creator's "Photo of notes" button sends up to 5 photos of notes,
handwriting included, to `study-pack` as image blocks; Claude writes a pack and the creator turns it into cards
(`deckOf` in `kit/tools/convert.js`). It counts as a study pack against the AI allowances, under the same controls.
Until `PRO_ON_SALE`, the button explains it's coming with Pro and sends nothing. Switching it on needs: the updated
`study-pack` function deployed, `ANTHROPIC_API_KEY` set as a function secret, Gradify AI switched on (`docs/AI.md`),
then `PRO_ON_SALE` and the Pro price live.

## Sign-in emails (Resend)

Supabase's built-in email sender is rate-limited and not for production. In Resend, verify the `getgradify.com` domain
(add its DNS records), create an API key, then in Supabase → Authentication → SMTP settings: host `smtp.resend.com`,
port 465, user `resend`, password the API key, sender e.g. `Gradify <hello@getgradify.com>`.

## Test accounts

Two learner accounts on the project, `gradify-check-a@getgradify.com` and `gradify-check-b@getgradify.com`, are used by
the live checks. Their passwords are not in this repository. Learner A has a Stripe customer (no subscription, no card).

## Launch lists (notify me)

The "Notify me" forms (homepage Pro section, pricing page, coming-soon site cards) add one row to `public.waitlist`:
email (lower case), the list (`site`: "Gradify Pro" or a site's name) and the time. Visitors can only add rows; nobody
can read them through the API. privacy.html#launch-lists promises one email per list and deletion after it, or within
12 months. To keep that promise:

```sql
-- who to email when Gradify Pro opens (export, send one email, then delete)
select email from public.waitlist where site = 'Gradify Pro' order by created_at;
delete from public.waitlist where site = 'Gradify Pro';
-- monthly housekeeping: entries older than 12 months
delete from public.waitlist where created_at < now() - interval '12 months';
-- a removal request
delete from public.waitlist where email = lower('<address>');
```

Contact addresses (privacy.html): privacy@getgradify.com for data requests and removals, hello@getgradify.com for
everything else. Both are Cloudflare Email Routing addresses (getgradify.com DNS is on Cloudflare) forwarding to the
owner's inbox; they receive only. Removal requests: delete the row (SQL above) and reply from the owner's inbox.


## Free trial (off until you switch it on)

A free trial on a learner's **first** Gradify Pro subscription. Stripe takes their card at checkout and charges nothing
until the trial ends; the checkout note says so ("Free for 7 days, then £10 a month… Cancel before the trial ends and you
won't be charged."). One trial per person: anyone who has subscribed before pays from day one. A trial replaces any
promotion code. While trialing, `status = 'trialing'` counts as Pro everywhere (`plan_of()`, `planOf()`).

To switch it on (7 days shown; 1 to 31 allowed):
1. Supabase › Edge Functions › Secrets: add `GRADIFY_TRIAL_DAYS = 7`.
2. Deploy the function: `supabase functions deploy billing-checkout`.
3. Set `TRIAL_DAYS = 7` in `kit/data/billing.js` (the pricing page and the in-app prompt then say "free trial") and deploy the site.
4. Test once with a tester account: checkout shows "7 days free", Account shows "Free trial until …".

To switch it off: remove the secret and set `TRIAL_DAYS = 0`.

## Yearly prices (the Monthly / Yearly switch)

The pricing page has a Monthly / Yearly switch (website and, once the yearly store products exist, the apps). Yearly is two months free:
Gradify Pro £100 a year (£120 over twelve months) and Gradify Ultra £150 a year (£180). The amounts are `YEAR_PRICES` in
`kit/data/billing.js`; change them there, in Stripe and in the stores together.

1. Stripe › Products › Gradify Pro › Add price: recurring, yearly, GBP, £100 (VAT included). Same on Gradify Ultra at £150.
2. Supabase secrets `STRIPE_PRICE_PLUS_YEAR = price_…` and `STRIPE_PRICE_PRO_YEAR = price_…`, then `node scripts/deploy-functions.mjs billing-checkout`. Without a secret, that yearly checkout is refused ("isn't on sale yet").
3. Stores: add a yearly product per plan (docs/RELEASE.md and "In-app purchase" below). Until the apps' offering has yearly packages, the apps show no switch.
4. To hide the switch entirely, set `YEARLY_ON = false`.

## Reverse trial (earned by a first study pack)

Seven days of Gradify Pro with **no card**, offered once a learner has made their first study pack, then back to Free
on its own. Nothing to cancel, and no Stripe involved (`supabase/migrations/20261211120000_reverse_trial.sql`).

- `public.start_trial()` starts it: signed in, at least one row in `packs`, never had a Stripe subscription, on Free
  now, and never had the trial before. It returns `{ started, ends_at }` or `{ started: false, reason }`.
- `plan_of()` gives `'plus'` while `plan_trials.ends_at` is in the future, after any paid subscription. Everything that
  already asks it (`plus_allowed`, `may_write`, Edge Functions) sees the trial with no other change.
- `my_plan()` adds `trial_ends` and `trial_used`; Today shows "Pro trial: n days left. It goes back to Free on its own:
  nothing to cancel." and, in the last two days, a "Keep Pro" link to pricing.
- The Stripe free trial (above) is separate and stays off. If both are ever on, someone who had the reverse trial has
  already seen Pro: consider passing `trial_used` to `billing-checkout` so they pay from day one.

Applying it is an activation step (docs/ACTIVATION.md). Until the migration is applied, `start_trial` doesn't exist:
the button says the free week isn't available, and nothing else changes.

## Upgrade prompt after a study pack

Learners on Free (plans enforced, Pro on sale, signed in) see what Gradify Pro would do with **that pack**
(`kit/app/pro-preview.js`): its Smart Plan dates from their cards and exam date, readiness from the first review on
(no invented number), and a timed test from those cards. The first time, it reads "You've built your first checked
pack. Want to see what Pro would add to it?" and offers the 7-day reverse trial; once the trial is used, it offers
checkout. "Not now" rests it for 7 days. Buttons are 44px tall, 15px text, 12px corners.

**Exam season:** with an exam date 1 day to 6 weeks away, Today shows "Your exam is in n weeks: that's time for timed
mocks and a readiness forecast…", with the same offer and the same 7-day rest. No countdown to a sale, ever.

GA4 events (with consent): `upgrade_prompt_view`, `upgrade_prompt_click` (`where`: `deck` or `today`, `offer`:
`trial` or `buy`), `upgrade_prompt_later`, and `pro_trial_started` (`trial: reverse`).

## In-app purchase (the iPhone and Android apps)

Built 18 December 2026; **nothing here is live until you do the steps below**, and the apps keep subscriptions switched off until
both RevenueCat keys are in `gradify.config.js`. The website is unchanged: Stripe stays the only way to pay there.

**How it works.** Apple's rule 3.1.1 and Google Play's billing policy require digital subscriptions bought *inside* the app to use
their own payment systems, so the app never opens Stripe. The apps use [RevenueCat](https://www.revenuecat.com) (a third-party
service; free to start, then a share of tracked revenue above a threshold: check their current pricing) through its Capacitor plugin,
so there is no Swift or Java of ours. RevenueCat's user id is the Gradify user id. When a purchase, renewal, cancellation or expiry
happens, RevenueCat calls `billing-webhook?source=store`, and `_shared/store-billing.js` writes **the same `subscriptions` row Stripe
does** (`plan`, `status`, `current_period_end`, `cancel_at_period_end`), so `plan_of()` and everything that asks it treat a learner the
same however they pay. New columns on that row: `store` (`apple` | `google`), `store_product_id`, `store_transaction_id`, `store_event_ms`.
A row with a `stripe_subscription_id` is Stripe's whatever `store` says.

Rules the code follows (tests: `tests/store-billing.test.mjs`, `tests/purchases.test.mjs`):
- Prices in the app are the store's own localised price strings, never the website's £ amounts.
- A live Stripe subscription is never overwritten by a store event, and an older event never replaces a newer one.
- "Restore purchases" is on Account and on the pricing page (required by the App Store).
- "Manage billing" opens the store's own subscriptions page. On the website, a learner billed by a store is told to change or cancel there.
- Deleting an account cannot cancel a store subscription, so the delete dialog warns first.
- A learner who subscribes in the app on one platform and also pays by Stripe is not double-handled: the Stripe row wins and the store event is kept out. They would need to cancel one themselves.

### What you need to do (in this order)
1. **RevenueCat:** create a project; add an iOS app (`com.getgradify.app`) and an Android app (same id); copy the two *public SDK keys* (`appl_…`, `goog_…`) into `REVENUECAT_IOS_KEY` and `REVENUECAT_ANDROID_KEY` in `gradify.config.js` (they are meant to ship in the app).
2. **App Store Connect:** accept the Paid Apps Agreement and add banking and tax details; create a subscription group "Gradify" with auto-renewing products `com.getgradify.app.plus.monthly` and `com.getgradify.app.plus.yearly` (Gradify Pro) and `com.getgradify.app.pro.monthly` and `com.getgradify.app.pro.yearly` (Gradify Ultra: leave these unsubmitted until Ultra is on sale); set price points (they need not equal the website's; Apple and Google take their cut, so consider whether the price should be higher in the apps); add the App Store Connect API key to RevenueCat.
3. **Google Play Console:** create the same subscriptions (same product ids), each with one base plan (monthly or yearly); link the Play service-account credentials in RevenueCat.
4. **RevenueCat:** add both products, create one offering named `default` with packages for each product. The app reads the plan from the package identifier or product id (a whole word `plus` or `pro`) and the billing period from the word `annual`/`yearly` (RevenueCat's `$rc_annual` works too); anything else is monthly. Suggested identifiers: `plus_monthly`, `plus_annual`, `pro_monthly`, `pro_annual`.
5. **RevenueCat webhook:** URL `https://<project>.supabase.co/functions/v1/billing-webhook?source=store`, Authorization header `Bearer <a long random string>`.
6. **Supabase:** apply migration `20261231230000_store_subscriptions.sql`; set secret `REVENUECAT_WEBHOOK_SECRET` to that same string; `STORE_PRODUCTS_PLUS` / `STORE_PRODUCTS_PRO` only if your product ids differ from the two above; deploy `billing-webhook` and `billing-portal`.
7. **Test in the sandbox** (TestFlight and Google Play internal testing use sandbox purchases, which the webhook accepts): buy Pro, see Plus features switch on, cancel, let it expire, restore on a second device. Sandbox events are accepted on purpose so beta testers can buy; there is no production exposure because real money is not involved.
8. **App Review notes:** say where subscriptions are, give a demo account, and make sure the paywall states price, period, renewal and cancellation (done on the pricing page), and links to the terms and privacy policy.

Apple's rules about linking to a website for payment differ by country and have changed recently. Nothing in the app links out to Stripe; check the current rules before adding that.
