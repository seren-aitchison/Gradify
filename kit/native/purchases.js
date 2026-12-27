// In-app purchase for the iPhone and Android apps: Apple's StoreKit and Google Play Billing, through RevenueCat's Capacitor plugin
// (@revenuecat/purchases-capacitor), so there is no Swift or Java of ours. RevenueCat's app user id is the Gradify (Supabase) user id;
// the server learns of a purchase from RevenueCat's webhook (supabase/functions/billing-webhook?source=store) and writes the same
// subscriptions row Stripe does. Nothing here runs on the website. docs/BILLING.md, "In-app purchase".
import * as config from "../../gradify.config.js";   // a namespace, so a config without the keys (the test stand-ins) still loads

const cap = () => globalThis.Capacitor ?? null;
const plugin = () => cap()?.Plugins?.Purchases ?? null;
const platform = () => String(cap()?.getPlatform?.() || "");
export const _keys = { ios: config.REVENUECAT_IOS_KEY || "", android: config.REVENUECAT_ANDROID_KEY || "" };   // exported so tests can set them
const apiKey = () => (platform() === "ios" ? _keys.ios : platform() === "android" ? _keys.android : "");

/** purchases are on: in the app, with this store's RevenueCat key set and the plugin installed */
export const available = (key = apiKey()) => Boolean(cap()?.isNativePlatform?.() && key && plugin());

let configured = null;   // the user id RevenueCat is currently set to
/** make RevenueCat's app user id this learner's Gradify id (so the webhook knows whose purchase it is); safe to call every time */
export async function identify(userId) {
  if (!available() || !userId) return false;
  const P = plugin();
  if (configured === null) await P.configure({ apiKey: apiKey(), appUserID: String(userId) });
  else if (configured !== userId) await P.logIn({ appUserID: String(userId) });
  configured = userId; return true;
}
export const _reset = () => { configured = null; };   // tests

/** "plus" | "pro" | null for a RevenueCat package: its identifier or its product id names the plan (plus / pro as a whole word) */
export function planOfPackage(pkg) {
  const text = `${pkg?.identifier ?? ""} ${pkg?.product?.identifier ?? ""}`.toLowerCase();
  if (/(^|[^a-z])plus([^a-z]|$)/.test(text)) return "plus";
  if (/(^|[^a-z])pro([^a-z]|$)/.test(text)) return "pro";
  return null;
}

/** "year" for a yearly package (RevenueCat's $rc_annual, or a product id naming annual / yearly), otherwise "month" */
export function intervalOfPackage(pkg) {
  const text = `${pkg?.identifier ?? ""} ${pkg?.product?.identifier ?? ""}`.toLowerCase();
  return /annual|year/.test(text) ? "year" : "month";
}

/** the plans on offer, with the store's own localised price strings: [{ plan, priceString, price, currency, pkg }] */
export async function packages() {
  if (!available()) return [];
  const { current } = await plugin().getOfferings();
  return (current?.availablePackages ?? []).flatMap((pkg) => { const plan = planOfPackage(pkg); return plan ? [{ plan, interval: intervalOfPackage(pkg), priceString: pkg.product?.priceString ?? "", price: pkg.product?.price ?? null, currency: pkg.product?.currencyCode ?? "", pkg }] : []; });
}
/** { plus: "£9.99", pro: "£14.99" }: what the store charges, which is what the app must show (never the website's price) */
export async function prices(interval = "month") { const out = {}; for (const p of await packages()) if (p.interval === interval && p.priceString && !out[p.plan]) out[p.plan] = p.priceString; return out; }

/** buy a plan. Resolves { cancelled: true } if the person backed out; throws a message otherwise. */
export async function purchase(plan, interval = "month") {
  const found = (await packages()).find((p) => p.plan === plan && p.interval === interval);
  if (!found) throw new Error("That plan isn't available in the app right now. Please try again in a minute.");
  try { await plugin().purchasePackage({ aPackage: found.pkg }); return { cancelled: false }; }
  catch (e) { if (e?.userCancelled) return { cancelled: true }; throw new Error(e?.message || "The purchase didn't go through. You haven't been charged."); }
}
/** put back purchases made earlier on this Apple or Google account (App Store rule 3.1.1: every app with subscriptions offers this) */
export async function restore() {
  try { await plugin().restorePurchases(); } catch (e) { throw new Error(e?.message || "Couldn't restore purchases just now."); }
}
/** the store's own page where a subscription is changed or cancelled */
export const manageUrl = () => (platform() === "ios" ? "https://apps.apple.com/account/subscriptions" : "https://play.google.com/store/account/subscriptions");
