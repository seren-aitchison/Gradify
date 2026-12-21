// In-app purchase in the phone apps (kit/native/purchases.js, kit/data/billing.js): the store's price and billing, never Stripe, and nothing on the website.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as iap from "../kit/native/purchases.js";
import { startCheckout, openPortal, restorePurchases, storePrices, inAppPurchases, IN_APP_BILLING, describePlan, storeOf, planOf } from "../kit/data/billing.js";

const PKG = (identifier, product, price, priceString) => ({ identifier, product: { identifier: product, price, priceString, currencyCode: "GBP" } });
const fake = (o = {}) => {
  const calls = [];
  const P = {
    configure: async (a) => calls.push(["configure", a.apiKey, a.appUserID]), logIn: async (a) => calls.push(["logIn", a.appUserID]),
    getOfferings: async () => ({ current: { availablePackages: [PKG("plus", "com.getgradify.app.plus.monthly", 9.99, "£9.99"), PKG("pro", "com.getgradify.app.pro.monthly", 14.99, "£14.99"), PKG("$rc_annual", "other.yearly", 1, "£1")] } }),
    purchasePackage: async (a) => { calls.push(["purchase", a.aPackage.identifier]); if (o.cancel) throw Object.assign(new Error("cancelled"), { userCancelled: true }); if (o.fail) throw new Error("Card declined"); return {}; },
    restorePurchases: async () => calls.push(["restore"]),
  };
  globalThis.Capacitor = { isNativePlatform: () => true, getPlatform: () => o.platform ?? "ios", Plugins: { Purchases: P } };
  globalThis.location = { pathname: "/pricing.html", hash: "", protocol: "capacitor:", origin: "capacitor://localhost", assign: (u) => calls.push(["assign", u]), reload: () => calls.push(["reload"]) };
  iap._reset(); iap._keys.ios = o.noKey ? "" : "appl_test"; iap._keys.android = o.noKey ? "" : "goog_test";
  return calls;
};
const clean = () => { delete globalThis.Capacitor; delete globalThis.location; iap._keys.ios = ""; iap._keys.android = ""; iap._reset(); };
const store = (plan = "plus") => ({ user: async () => ({ id: "u1" }), mode: "cloud", db: { from: () => ({ select: () => ({ maybeSingle: async () => ({ data: plan ? { status: "active", plan, current_period_end: new Date(Date.now() + 864e5).toISOString() } : null }) }) }) } });

test("purchases are on only in the app, with this store's key and the plugin", () => {
  assert.equal(iap.available(), false, "the website");
  fake({ noKey: true }); assert.equal(iap.available(), false, "no key yet: subscriptions stay off"); assert.equal(inAppPurchases(), false);
  fake(); assert.equal(iap.available(), true); assert.equal(inAppPurchases(), true); clean();
  fake({ platform: "android" }); iap._keys.android = ""; assert.equal(iap.available(), false, "each store has its own key"); clean();
});
test("packages name their plan; the store's own price strings are what the app shows", async () => {
  assert.equal(iap.planOfPackage({ identifier: "plus" }), "plus"); assert.equal(iap.planOfPackage({ identifier: "x", product: { identifier: "com.getgradify.app.pro.monthly" } }), "pro");
  assert.equal(iap.planOfPackage({ identifier: "$rc_monthly", product: { identifier: "products.product_a" } }), null, "'product' is not 'pro'");
  fake(); assert.deepEqual(await iap.prices(), { plus: "£9.99", pro: "£14.99" }); assert.deepEqual(await storePrices(), { plus: "£9.99", pro: "£14.99" }); clean();
  assert.deepEqual(await storePrices(), {}, "the website has none");
});
test("RevenueCat is set to the Gradify user id once, and switched if someone else signs in", async () => {
  const c = fake(); assert.equal(await iap.identify("u1"), true); await iap.identify("u1"); await iap.identify("u2"); await iap.identify(null);
  assert.deepEqual(c, [["configure", "appl_test", "u1"], ["logIn", "u2"]]); clean();
});
test("buying: the store's sheet, then the page reloads; backing out and failing are told apart", async () => {
  let c = fake(); const s = store("plus");
  await startCheckout(s, "plus"); assert.deepEqual(c.map((x) => x[0]), ["configure", "purchase", "reload"]); assert.equal(c[1][1], "plus");
  c = fake({ cancel: true }); await assert.rejects(() => startCheckout(s, "plus"), (e) => e.cancelled === true && /haven't been charged/.test(e.message)); assert.ok(!c.some((x) => x[0] === "reload"));
  fake({ fail: true }); await assert.rejects(() => startCheckout(s, "plus"), /Card declined/);
  fake(); await assert.rejects(() => startCheckout({ user: async () => null }, "plus"), (e) => e.signin === true);
  fake(); await assert.rejects(() => startCheckout(s, "ultra"), /isn't available in the app/); clean();
});
test("with purchases off, the app never opens Stripe: it says so", async () => {
  fake({ noKey: true }); await assert.rejects(() => startCheckout(store(), "plus"), { message: IN_APP_BILLING }); await assert.rejects(() => openPortal(store()), { message: IN_APP_BILLING }); await assert.rejects(() => restorePurchases(store()), { message: IN_APP_BILLING }); clean();
});
test("manage opens the store's own subscriptions page; restore asks the store and reloads", async () => {
  let c = fake(); await openPortal(store()); assert.deepEqual(c.at(-1), ["assign", "https://apps.apple.com/account/subscriptions"]); clean();
  c = fake({ platform: "android" }); await openPortal(store()); assert.deepEqual(c.at(-1), ["assign", "https://play.google.com/store/account/subscriptions"]); clean();
  c = fake(); await restorePurchases(store("plus")); assert.deepEqual(c.map((x) => x[0]), ["configure", "restore", "reload"]); clean();
});
test("a subscription bought in a store reads as one: the plan shows, and billing is the store's, not Stripe's", () => {
  const row = (o = {}) => ({ plan: "plus", status: "active", store: "apple", stripe_subscription_id: null, current_period_end: new Date(Date.now() + 864e5 * 20).toISOString(), ...o });
  assert.equal(planOf(row()), "plus"); assert.equal(describePlan(row()).manage, true); assert.equal(storeOf(row()), "apple"); assert.equal(storeOf(row({ store: "google" })), "google");
  assert.equal(storeOf(row({ stripe_subscription_id: "sub_1" })), null, "a Stripe subscription is Stripe's whatever 'store' says"); assert.equal(storeOf(null), null); assert.equal(storeOf({ store: "stripe" }), null);
  assert.match(describePlan(row({ status: "past_due" })).line, /App Store.*try again/); assert.match(describePlan(row({ status: "past_due", store: "google" })).line, /Google Play/);
  assert.ok(!/Stripe/.test(describePlan(row({ status: "past_due" })).line));
});
test("the pages are wired: gated buttons, a Restore button, store prices on the pricing page, and a warning before deleting with a store subscription", () => {
  const f = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
  assert.match(f("kit/styles/base.css"), /html\[data-native\]:not\(\[data-iap\]\) \[data-buy\]/); assert.match(f("kit/styles/base.css"), /html:not\(\[data-iap\]\) \[data-restore\]/);
  assert.match(f("kit/native/bridge.js"), /dataset\.iap = "1"/);
  const pr = f("pricing.html"); assert.match(pr, /storePrices\("month"\)/); assert.match(pr, /id="restore-purchases"/); assert.match(pr, /if \(iap\) \{/); assert.match(pr, /esc\(price\)/);
  const m = f("kit/app/main.js"); assert.match(m, /id="restore-purchases" data-restore/); assert.match(m, /does not cancel your/);
  assert.match(f("supabase/functions/billing-portal/index.ts"), /billed through/);
});

test("yearly packages: told apart from monthly, priced and bought by interval", () => {
  assert.equal(iap.intervalOfPackage({ identifier: "$rc_annual", product: { identifier: "gradify_plus_yearly" } }), "year");
  assert.equal(iap.intervalOfPackage({ identifier: "$rc_monthly", product: { identifier: "gradify_plus_monthly" } }), "month");
  assert.equal(iap.planOfPackage({ identifier: "$rc_annual", product: { identifier: "gradify_pro_yearly" } }), "pro");
});
test("the pricing page has a Monthly / Yearly switch that changes the number and what the button buys", () => {
  const h = readFileSync(new URL("../pricing.html", import.meta.url), "utf8");
  assert.match(h, /id="bill-toggle"/); assert.match(h, /data-interval="\$\{billing\}"/); assert.match(h, /YEAR_PRICES\[plan\]/);
});
