// Subscriptions bought in the iPhone or Android app (App Store, Google Play), told to us by RevenueCat's webhook.
// The decision is here, away from Deno, so tests/store-billing.test.mjs can run every path. It writes the same row Stripe does
// (subscriptions: plan, status, current_period_end, cancel_at_period_end), so plan_of() needs no change.
// Secrets: REVENUECAT_WEBHOOK_SECRET (the Authorization header RevenueCat is told to send), and the product ids:
//   STORE_PRODUCTS_PLUS / STORE_PRODUCTS_PRO, comma separated (defaults below). Google's ids look like "subscription:baseplan",
//   so a product matches when it equals an id or starts with "<id>:".
export const DEFAULT_PRODUCTS = { plus: ["com.getgradify.app.plus.monthly", "com.getgradify.app.plus.yearly"], pro: ["com.getgradify.app.pro.monthly", "com.getgradify.app.pro.yearly"] };
/** "year" for a yearly store product (its id ends .yearly or .annual, or Google's "subscription:baseplan" names one), otherwise "month" */
export const intervalForProduct = (productId) => (/(^|[.:_-])(yearly|annual|year)([.:_-]|$)/i.test(String(productId ?? "")) ? "year" : "month");
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const LIVE = new Set(["active", "trialing", "past_due", "incomplete", "unpaid", "paused"]);
const STORES = { APP_STORE: "apple", MAC_APP_STORE: "apple", PLAY_STORE: "google" };
const GRANTS = new Set(["INITIAL_PURCHASE", "RENEWAL", "PRODUCT_CHANGE", "UNCANCELLATION", "SUBSCRIPTION_EXTENDED", "TEMPORARY_ENTITLEMENT_GRANT"]);
const HANDLED = new Set([...GRANTS, "CANCELLATION", "EXPIRATION", "BILLING_ISSUE", "SUBSCRIPTION_PAUSED"]);

/** constant-time comparison of the Authorization header with the secret */
export function authorised(header, secret) {
  const want = `Bearer ${secret ?? ""}`, got = String(header ?? "");
  if (!secret || got.length !== want.length) return false;
  let d = 0; for (let i = 0; i < got.length; i++) d |= got.charCodeAt(i) ^ want.charCodeAt(i);
  return d === 0;
}

/** "plus" | "pro" | null for a store product id */
export function planForProduct(productId, env = {}) {
  const list = (key, fallback) => (env[key] ? String(env[key]).split(",").map((x) => x.trim()).filter(Boolean) : fallback);
  const is = (ids) => ids.some((id) => productId === id || String(productId ?? "").startsWith(`${id}:`));
  if (is(list("STORE_PRODUCTS_PLUS", DEFAULT_PRODUCTS.plus))) return "plus";
  if (is(list("STORE_PRODUCTS_PRO", DEFAULT_PRODUCTS.pro))) return "pro";
  return null;
}

/** the Gradify user an event is about: RevenueCat's app user id is the Supabase user id (the app logs in with it) */
export const userOf = (e) => [e.app_user_id, e.original_app_user_id, ...(e.aliases || [])].find((id) => UUID.test(String(id ?? ""))) ?? null;

const iso = (ms) => (Number.isFinite(ms) ? new Date(ms).toISOString() : null);

/** the subscriptions row for an event, or null if it isn't one we act on. now is injectable for tests. */
export function storeRow(e, env = {}, now = Date.now()) {
  if (!HANDLED.has(e.type)) return null;
  const plan = planForProduct(e.product_id, env), store = STORES[e.store];
  if (!plan || !store) return null;
  const end = e.expiration_at_ms ?? null, expired = end !== null && end <= now;
  let status;
  if (e.type === "EXPIRATION" || expired) status = "canceled";
  else if (e.type === "BILLING_ISSUE") status = "past_due";
  else if (e.type === "SUBSCRIPTION_PAUSED") status = "paused";
  else status = e.period_type === "TRIAL" ? "trialing" : "active";
  return {
    plan, status, store,
    store_product_id: e.product_id, store_transaction_id: e.original_transaction_id ?? e.transaction_id ?? null, store_event_ms: e.event_timestamp_ms ?? now,
    stripe_subscription_id: null,   // any earlier Stripe subscription has finished (shouldApply): this row is now managed in the store
    price_id: null, billing_interval: intervalForProduct(e.product_id),
    current_period_start: iso(e.purchased_at_ms), current_period_end: iso(end),
    cancel_at_period_end: e.type === "CANCELLATION" && !expired,   // cancelled but paid up to the end of the period
    updated_at: new Date(now).toISOString(),
  };
}

/** whether an event may replace the stored row: never a live Stripe subscription, never an older event, never a finished
 *  subscription over a live one from the other store */
export function shouldApply(stored, row) {
  if (!stored) return true;
  const storedLive = LIVE.has(stored.status);
  if (stored.stripe_subscription_id && storedLive) return false;                                   // paying through Stripe: leave it
  if (stored.store === row.store && Number(stored.store_event_ms) > Number(row.store_event_ms)) return false;   // a late, older event
  if (stored.store && stored.store !== row.store && storedLive && !LIVE.has(row.status)) return false;       // the other store's live plan stays
  return true;
}

/**
 * The webhook's whole decision. deps: { secret, env, claimEvent(id, type) → "new" | "duplicate", releaseEvent(id),
 *   storedFor(user) → row | null, save(user, row), userExists?(user) }. Returns { status, body }.
 * RevenueCat retries on anything but 2xx, so an event we will never act on is a 200, and a failed write is a 500 (the event id is released).
 */
export async function handleStoreEvent(payload, authorization, deps, now = Date.now()) {
  if (!authorised(authorization, deps.secret)) return { status: 401, body: "Not authorised." };
  let event;
  try { event = JSON.parse(payload)?.event; } catch { return { status: 400, body: "Bad JSON." }; }
  if (!event?.id || !event.type) return { status: 400, body: "Not a RevenueCat event." };
  if (event.type === "TEST") return { status: 200, body: "Test received." };
  const row = storeRow(event, deps.env || {}, now);
  if (!row) return { status: 200, body: "Ignored." };
  const user = userOf(event);
  if (!user) return { status: 200, body: "No Gradify user on this event.", reason: `app_user_id ${String(event.app_user_id).slice(0, 24)}` };
  if ((await deps.claimEvent(event.id, `store:${event.type}`)) === "duplicate") return { status: 200, body: "Already processed." };
  try {
    if (!shouldApply(await deps.storedFor(user), row)) return { status: 200, body: "Kept the current subscription." };
    // a store row is not a Stripe subscription: its Stripe fields stay as they are (a learner who once paid by card keeps their customer id)
    await deps.save(user, row);
    return { status: 200, body: "OK" };
  } catch (e) {
    if (e?.code === "23503") return { status: 200, body: "Unknown user.", reason: "foreign key" };   // an account deleted since: nothing to retry
    await deps.releaseEvent(event.id).catch(() => {});
    return { status: 500, body: "Try again.", reason: e.message };
  }
}
