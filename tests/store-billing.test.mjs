// In-app purchases (App Store, Google Play) arrive as RevenueCat webhooks and write the same subscriptions row Stripe does.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { authorised, planForProduct, storeRow, shouldApply, handleStoreEvent, userOf } from "../supabase/functions/_shared/store-billing.js";

const U = "0b6f3f64-6c56-4f0e-9a3c-5a2f6f1d9a10", NOW = Date.UTC(2026, 11, 20), DAY = 864e5;
const ev = (o = {}) => ({ id: "e1", type: "INITIAL_PURCHASE", app_user_id: U, product_id: "com.getgradify.app.plus.monthly", store: "APP_STORE", period_type: "NORMAL", purchased_at_ms: NOW, expiration_at_ms: NOW + 30 * DAY, event_timestamp_ms: NOW, original_transaction_id: "T1", ...o });
const body = (e) => JSON.stringify({ event: e });
const deps = (o = {}) => { const saved = [], claimed = new Set(); return { saved, secret: "s3cret", env: {}, claimEvent: async (id) => (claimed.has(id) ? "duplicate" : (claimed.add(id), "new")), releaseEvent: async (id) => claimed.delete(id), storedFor: async () => o.stored ?? null, save: async (u, r) => { if (o.saveErr) throw o.saveErr; saved.push([u, r]); } }; };

test("only RevenueCat, with the shared secret, may call it", async () => {
  assert.equal(authorised("Bearer s3cret", "s3cret"), true); for (const bad of ["", "Bearer nope", "s3cret", undefined]) assert.equal(authorised(bad, "s3cret"), false);
  assert.equal(authorised("Bearer ", ""), false, "no secret configured: nobody gets in");
  const d = deps(); assert.equal((await handleStoreEvent(body(ev()), "Bearer wrong", d, NOW)).status, 401); assert.deepEqual(d.saved, []);
});
test("products map to plans, Google's subscription:baseplan ids included, and env overrides the defaults", () => {
  assert.equal(planForProduct("com.getgradify.app.plus.monthly"), "plus"); assert.equal(planForProduct("com.getgradify.app.pro.monthly"), "pro"); assert.equal(planForProduct("something.else"), null);
  assert.equal(planForProduct("gradify_plus:monthly", { STORE_PRODUCTS_PLUS: "gradify_plus" }), "plus"); assert.equal(planForProduct("gradify_plusx", { STORE_PRODUCTS_PLUS: "gradify_plus" }), null);
});
test("a purchase, a renewal, a trial, a cancellation, a billing problem and an expiry each set the right row", () => {
  const r = (o) => storeRow(ev(o), {}, NOW);
  let x = r(); assert.deepEqual([x.plan, x.status, x.store, x.cancel_at_period_end, x.stripe_subscription_id], ["plus", "active", "apple", false, null]); assert.equal(x.current_period_end, new Date(NOW + 30 * DAY).toISOString());
  assert.equal(r({ type: "RENEWAL" }).status, "active"); assert.equal(r({ period_type: "TRIAL" }).status, "trialing");
  x = r({ type: "CANCELLATION" }); assert.deepEqual([x.status, x.cancel_at_period_end], ["active", true], "cancelled, but paid until the period ends");
  assert.equal(r({ type: "BILLING_ISSUE" }).status, "past_due"); assert.equal(r({ type: "SUBSCRIPTION_PAUSED" }).status, "paused");
  assert.equal(r({ type: "EXPIRATION", expiration_at_ms: NOW - 1 }).status, "canceled"); assert.equal(r({ expiration_at_ms: NOW - 1 }).status, "canceled", "a past expiry is never active");
  assert.equal(r({ type: "CANCELLATION", expiration_at_ms: NOW - 1 }).cancel_at_period_end, false, "a refund ends it now");
  x = r({ product_id: "com.getgradify.app.pro.monthly", store: "PLAY_STORE" }); assert.deepEqual([x.plan, x.store], ["pro", "google"]);
  assert.equal(storeRow(ev({ type: "TEST" })), null); assert.equal(storeRow(ev({ product_id: "unknown" })), null); assert.equal(storeRow(ev({ store: "STRIPE" })), null);
});
test("the learner is the Supabase user id; anonymous ids are skipped, an alias can carry it", async () => {
  assert.equal(userOf(ev()), U); assert.equal(userOf(ev({ app_user_id: "$RCAnonymousID:abc", aliases: ["$RCAnonymousID:abc", U] })), U); assert.equal(userOf(ev({ app_user_id: "$RCAnonymousID:abc", aliases: [] })), null);
  const d = deps(); const out = await handleStoreEvent(body(ev({ app_user_id: "$RCAnonymousID:abc", aliases: [] })), "Bearer s3cret", d, NOW); assert.equal(out.status, 200); assert.deepEqual(d.saved, []);
});
test("a purchase is saved once; a redelivery is ignored; a failed write is released so the retry works", async () => {
  const d = deps(); let o = await handleStoreEvent(body(ev()), "Bearer s3cret", d, NOW); assert.equal(o.status, 200); assert.equal(d.saved.length, 1); assert.equal(d.saved[0][0], U);
  o = await handleStoreEvent(body(ev()), "Bearer s3cret", d, NOW); assert.equal(o.body, "Already processed."); assert.equal(d.saved.length, 1);
  const bad = deps({ saveErr: new Error("db down") }); o = await handleStoreEvent(body(ev()), "Bearer s3cret", bad, NOW); assert.equal(o.status, 500);
  bad.saved.length = 0; assert.equal(await bad.claimEvent("e1"), "new", "released");
  assert.equal((await handleStoreEvent(body(ev()), "Bearer s3cret", deps({ saveErr: Object.assign(new Error("fk"), { code: "23503" }) }), NOW)).status, 200, "an account deleted since: nothing to retry");
  assert.equal((await handleStoreEvent("not json", "Bearer s3cret", deps(), NOW)).status, 400); assert.equal((await handleStoreEvent(body({ type: "TEST", id: "t" }), "Bearer s3cret", deps(), NOW)).status, 200);
});
test("it never overwrites a live Stripe subscription, an older event, or the other store's live plan", () => {
  const row = storeRow(ev(), {}, NOW);
  assert.equal(shouldApply(null, row), true);
  assert.equal(shouldApply({ stripe_subscription_id: "sub_1", status: "active" }, row), false, "paying by card: leave it");
  assert.equal(shouldApply({ stripe_subscription_id: "sub_1", status: "canceled" }, row), true, "a finished Stripe subscription can be replaced");
  assert.equal(shouldApply({ store: "apple", status: "active", store_event_ms: NOW + 5 }, row), false, "a late event");
  assert.equal(shouldApply({ store: "apple", status: "active", store_event_ms: NOW - 5 }, row), true);
  assert.equal(shouldApply({ store: "apple", status: "active", store_event_ms: NOW }, { ...row, store: "google", status: "canceled" }), false, "Apple's live plan stays when Google's has ended");
  assert.equal(shouldApply({ store: "apple", status: "canceled", store_event_ms: NOW }, { ...row, store: "google" }), true);
});
test("the webhook function and the table are wired: same function and writer as Stripe, new columns, no new service-role file", () => {
  const f = readFileSync(new URL("../supabase/functions/billing-webhook/index.ts", import.meta.url), "utf8");
  assert.match(f, /source"\) === "store"/); assert.match(f, /handleStoreEvent/); assert.match(f, /handleStripeEvent/);
  const sql = readFileSync(new URL("../supabase/migrations/20261231230000_store_subscriptions.sql", import.meta.url), "utf8");
  for (const c of ["store", "store_product_id", "store_transaction_id", "store_event_ms"]) assert.match(sql, new RegExp(`add column if not exists ${c} `));
});

test("yearly store products map to the same plans and record a yearly interval", async () => {
  const { planForProduct, intervalForProduct, storeRow } = await import("../supabase/functions/_shared/store-billing.js");
  assert.equal(planForProduct("com.getgradify.app.plus.yearly"), "plus"); assert.equal(planForProduct("com.getgradify.app.pro.yearly"), "pro");
  assert.equal(intervalForProduct("com.getgradify.app.plus.yearly"), "year"); assert.equal(intervalForProduct("com.getgradify.app.plus.monthly"), "month");
  assert.equal(intervalForProduct("com.getgradify.app.pro.yearly:annual"), "year");
  const now = Date.now(), row = storeRow({ type: "INITIAL_PURCHASE", store: "APP_STORE", product_id: "com.getgradify.app.plus.yearly", app_user_id: "11111111-1111-1111-1111-111111111111", expiration_at_ms: now + 3e8, purchased_at_ms: now }, {}, now);
  assert.equal(row.plan, "plus"); assert.equal(row.billing_interval, "year");
});
