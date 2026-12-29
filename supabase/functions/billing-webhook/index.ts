// Supabase Edge Function: billing-webhook  (deployed with verify_jwt off: Stripe calls it, not a learner)
// Stripe sends subscription events here; each is verified with the webhook signing secret, applied once (billing_events
// records processed ids) and written to public.subscriptions with the service role. Nothing else writes subscriptions.
// The decision itself is handleStripeEvent in ../_shared/billing.js, tested in tests/billing-stripe.test.mjs.
// Events: checkout.session.completed, customer.subscription.created / updated / deleted / paused / resumed.
// Secrets: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, and the price ids (STRIPE_PRICE_PLUS_MONTH, STRIPE_PRICE_PRO_MONTH).
// The same function also takes App Store and Google Play purchases, told to us by RevenueCat's webhook at ?source=store
// (decision: ../_shared/store-billing.js, tests/store-billing.test.mjs). Secrets: REVENUECAT_WEBHOOK_SECRET (the Authorization
// header RevenueCat sends), STORE_PRODUCTS_PLUS and STORE_PRODUCTS_PRO. Same table, same writer, same approval (docs/BILLING.md).
import { createClient } from "npm:@supabase/supabase-js@2.117.0";
import { stripe, handleStripeEvent } from "../_shared/billing.js";
import { handleStoreEvent } from "../_shared/store-billing.js";

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Use POST.", { status: 405 });
  if (new URL(req.url).searchParams.get("source") === "store") {
    const secret = Deno.env.get("REVENUECAT_WEBHOOK_SECRET");
    if (!secret) return new Response("In-app purchases aren't configured.", { status: 503 });
    const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const out = await handleStoreEvent(await req.text(), req.headers.get("authorization") ?? "", {
      secret,
      env: Deno.env.toObject(),
      async claimEvent(id: string, type: string) {
        const { error } = await db.from("billing_events").insert({ id, type });
        if (!error) return "new";
        if (error.code === "23505") return "duplicate";
        throw error;
      },
      async releaseEvent(id: string) { await db.from("billing_events").delete().eq("id", id); },
      async storedFor(user: string) { return (await db.from("subscriptions").select("stripe_subscription_id, status, store, store_event_ms").eq("user_id", user).maybeSingle()).data; },
      async save(user: string, row: Record<string, unknown>) { const { error } = await db.from("subscriptions").upsert({ user_id: user, ...row }); if (error) throw error; },
    }).catch((e) => ({ status: 500, body: "Try again.", reason: (e as Error).message }));
    if (out.status !== 200 || out.reason) console.warn("billing-webhook(store)", out.status, out.reason ?? out.body);
    return new Response(out.body, { status: out.status });
  }
  const secret = Deno.env.get("STRIPE_SECRET_KEY"), whsec = Deno.env.get("STRIPE_WEBHOOK_SECRET");
  if (!secret || !whsec) return new Response("Billing isn't configured.", { status: 503 });
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const out = await handleStripeEvent(await req.text(), req.headers.get("stripe-signature") ?? "", {
    whsec,
    env: Deno.env.toObject(),   // the price ids that say which plan a subscription is (planForPrice)
    getSubscription: (id: string) => stripe(secret, "GET", `/subscriptions/${id}`),
    async claimEvent(id: string, type: string) {
      const { error } = await admin.from("billing_events").insert({ id, type });
      if (!error) return "new";
      if (error.code === "23505") return "duplicate";
      throw error;
    },
    async releaseEvent(id: string) { await admin.from("billing_events").delete().eq("id", id); },
    async storedFor(user: string) { return (await admin.from("subscriptions").select("stripe_subscription_id, status, plan, price_id").eq("user_id", user).maybeSingle()).data; },
    async userForCustomer(customer: string) { return (await admin.from("subscriptions").select("user_id").eq("stripe_customer_id", customer).maybeSingle()).data?.user_id ?? null; },
    async save(user: string, row: Record<string, unknown>) { const { error } = await admin.from("subscriptions").upsert({ user_id: user, ...row }); if (error) throw error; },
  }).catch((e) => ({ status: 500, body: "Try again.", reason: (e as Error).message }));
  if (out.status !== 200 || out.reason) console.warn("billing-webhook", out.status, out.reason ?? out.body);
  return new Response(out.body, { status: out.status });
});
