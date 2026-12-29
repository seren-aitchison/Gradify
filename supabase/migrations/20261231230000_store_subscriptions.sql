-- Subscriptions bought through the App Store or Google Play (via RevenueCat's webhook, supabase/functions/billing-webhook?source=store).
-- They land in the SAME row, with the same plan and status, as a Stripe subscription, so plan_of() and everything that asks it
-- (allowances, devices, calendar sync, reminders) treat a learner the same however they pay. Nothing else about the table changes:
-- still one row per learner, still written only by the service role.
--   store              'apple' | 'google' | 'stripe' (null on rows written before this: Stripe)
--   store_product_id   the store's product id (com.getgradify.app.plus.monthly ...)
--   store_transaction_id  the original transaction, for support
--   store_event_ms     when RevenueCat says the event happened: an older event never overwrites a newer one
-- A row with a stripe_subscription_id is managed through Stripe whatever "store" says (see docs/BILLING.md).
alter table public.subscriptions add column if not exists store text check (store in ('stripe', 'apple', 'google'));
alter table public.subscriptions add column if not exists store_product_id text;
alter table public.subscriptions add column if not exists store_transaction_id text;
alter table public.subscriptions add column if not exists store_event_ms bigint;
