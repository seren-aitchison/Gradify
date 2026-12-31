// Gradify's paid plans (Pro and Ultra) in the browser: their prices and allowances, the learner's current plan, and the two ways into
// Stripe (checkout to subscribe, the portal to manage). Used by pricing.html and the Account page (kit/app/main.js).
// The server is the authority: public.subscriptions (written only by the billing-webhook function) and is_pro() /
// ai_claim() in supabase/migrations/20261110120000_billing_and_ai_allowances.sql. planOf() mirrors is_pro() so the
// page shows what the server will enforce; tests/billing-client.test.mjs keeps the two, and these numbers, in step.
import { callFunction } from "./functions.js";
import { inApp } from "../core/origin.js";
import * as iap from "../native/purchases.js";

/** The plans, cheapest first. Free; Gradify Pro (Gradify organises and manages your learning, with Gradify AI);
 *  Gradify Ultra (Pro, with much more Gradify AI). Prices in pence a month (GBP, VAT included). Must match the Stripe prices: scripts/check-stripe.mjs. */
export const PLANS = ["free", "plus", "pro"];
export const PLAN_PRICES = { plus: { month: 1000 }, pro: { month: 1500 } };
export const PRO_PRICES = PLAN_PRICES.pro;
export const CURRENCY = "GBP";
export const PLAN_NAME = { free: "Free", plus: "Gradify Pro", pro: "Gradify Ultra" };

/** Whether Gradify Pro is on sale, and with it whether Pro features are limited to Pro (and Ultra). While it's off,
 *  every learner keeps every feature they have today. Turn it on together with the server's switches: the
 *  GRADIFY_PLUS_ON_SALE secret and billing_settings.plans_enforced (docs/BILLING.md). */
export const PLUS_ON_SALE = true;

/** Whether Gradify Ultra is on sale to everyone. Off until Gradify AI, the larger part of what Ultra adds, is switched on:
 *  nobody should pay for an allowance they can't use. The billing-checkout function enforces the same rule
 *  (GRADIFY_PRO_ON_SALE), so this only decides what the page shows. */
export const PRO_ON_SALE = false;

/** Free trial days on a learner's first Gradify Pro subscription. 0 = off. Must match the GRADIFY_TRIAL_DAYS secret on
 *  the billing-checkout function (docs/BILLING.md, "Free trial"): the server decides, this only sets the page's words. */
export const TRIAL_DAYS = 0;
/** Gradify Pro's yearly price in pence, or null while there's no yearly price. Must match the Stripe price in the
 *  STRIPE_PRICE_PLUS_YEAR secret (docs/BILLING.md, "Yearly price"). */
export const PLUS_YEAR_PENCE = null;
/** The trial this learner would get: none once they've subscribed before (the server checks the same). */
export const trialFor = (row) => (TRIAL_DAYS > 0 && !row?.stripe_subscription_id ? TRIAL_DAYS : 0);

/** Whether Gradify AI is switched on for learners, so pages can stop saying "when it launches". Only the words: the
 *  server's switch (ai_settings.enabled, docs/AI.md) decides what runs. */
export const AI_LIVE = false;

/** Gradify AI uses a month on each paid plan ('plus' is Gradify Pro, 'pro' is Gradify Ultra); Free has none. Must match
 *  public.ai_limits (tests check the migration's figures). Monthly on yearly billing too: public.ai_period. */
export const AI_ALLOWANCES = [
  { feature: "tutor", label: "AI tutor conversations", one: "AI tutor conversation", many: "AI tutor conversations", plus: 25, pro: 60 },
  { feature: "explain", label: "Explanations", one: "explanation", many: "explanations", plus: 15, pro: 40 },
  { feature: "pack", label: "Study packs from your notes", one: "study pack from your notes", many: "study packs from your notes", plus: 3, pro: 8 },
  { feature: "quiz", label: "AI-written quizzes", one: "AI-written quiz", many: "AI-written quizzes", plus: 5, pro: 12 },
  { feature: "tools", label: "AI study tools: summaries, practice exams, exam prediction, podcasts", one: "AI study tool use", many: "AI study tool uses", plus: 10, pro: 30 },
  { feature: "food", label: "Meals logged from a sentence or photo", one: "meal logged from a sentence or photo", many: "meals logged from a sentence or photo", plus: 90, pro: 90 },
];
/** Ultra-only features, kept off the pricing page until they launch (docs/EXPLAIN-IT-BACK.md). The server lists them in the
 *  learner's usage (my_ai_allowance); this gives them a name there. */
export const ULTRA_ONLY = { explainback: "Explain it back", photomark: "Marking your answers" };
/** A feature's plain name for the usage lists. */
export const featureLabel = (feature) => AI_ALLOWANCES.find((a) => a.feature === feature)?.label || ULTRA_ONLY[feature] || feature;
/** Minutes of recording-to-text a month, and how much one tutor conversation or pack takes (public.ai_plan_caps). */
export const AI_LIMITS = { plus: { audioMinutes: 120, turns: 20, packChars: 80_000 }, pro: { audioMinutes: 300, turns: 30, packChars: 120_000 } };
/** "1 study pack from your notes", "20 study packs from your notes" */
export const uses = (a, n) => `${n} ${n === 1 ? a.one : a.many}`;

export const money = (pence) => `£${(pence / 100).toFixed(2)}`;

/** The one brand line, worded the same everywhere it's used (docs/BRAND-VOICE.md, rule R65). */
export const BRAND_LINE = "Checked packs, not generated guesses.";

/** What a year costs on monthly billing, and what paying yearly saves (for a plan with a yearly price). */
export function annualSaving(prices = PRO_PRICES) {
  const twelve = prices.month * 12, saved = twelve - prices.year;
  return { twelveMonths: twelve, saved, percent: Math.round((saved / twelve) * 100), perMonth: Math.round(prices.year / 12), monthsFree: Math.round(saved / prices.month) };
}

const GRACE_MS = 3 * 86400_000;
/** "free", "plus" or "pro" for a subscriptions row, exactly as public.plan_of() decides it. A paid-up row from before
 *  there were two paid plans has no plan, and was Gradify Ultra. */
export function planOf(row, now = Date.now()) {
  if (!row) return "free";
  const end = row.current_period_end ? new Date(row.current_period_end).getTime() : now + 86400_000;
  // past_due needs a real period end (plan_of() compares it, and a null comparison is false)
  const paidUp = row.status === "active" || row.status === "trialing" || (row.status === "past_due" && Boolean(row.current_period_end) && end > now - GRACE_MS);
  return paidUp && end > now - GRACE_MS ? (row.plan === "plus" ? "plus" : "pro") : "free";
}
/** Whether a plan includes another: Ultra includes Pro, and both include Free. */
export const includes = (plan, needed) => PLANS.indexOf(plan) >= PLANS.indexOf(needed);

/** "apple" | "google" when the App Store or Google Play bills this learner (a row with a Stripe subscription is Stripe's whatever "store" says), else null */
export const storeOf = (row) => (row && !row.stripe_subscription_id && (row.store === "apple" || row.store === "google") ? row.store : null);
const STORE_NAME = { apple: "the App Store", google: "Google Play" };

const day = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/** A plain-English line about the learner's plan, and what (if anything) they need to do. */
export function describePlan(row, now = Date.now()) {
  const plan = planOf(row, now);
  const every = row?.billing_interval === "year" ? "yearly" : row?.billing_interval === "month" ? "monthly" : "";
  if (plan !== "free") {
    const short = plan === "plus" ? "Pro" : "Ultra";
    const title = `${PLAN_NAME[plan]}${every ? `, billed ${every}` : ""}`;
    const via = storeOf(row);
    if (row.status === "past_due") return { plan, title, tone: "warn", line: via ? `Your last payment didn't go through. Update your payment method in ${STORE_NAME[via]} to keep ${short}; they will try again automatically.` : `Your last payment didn't go through. Update your card in Manage billing to keep ${short}; Stripe will try again automatically.`, manage: true };
    if (row.cancel_at_period_end) return { plan, title, tone: "info", line: row.current_period_end ? `Cancelled. You keep ${short} until ${day(row.current_period_end)}, then move to Free. You can resume any time before then.` : `Cancelled. You keep ${short} until the end of the period you've paid for.`, manage: true };
    if (row.status === "trialing") return { plan, title, tone: "ok", line: row.current_period_end ? `Free trial until ${day(row.current_period_end)}.` : "Free trial.", manage: true };
    return { plan, title, tone: "ok", line: row.current_period_end ? `Renews on ${day(row.current_period_end)}.` : "Active.", manage: true };
  }
  const paid = row?.plan === "plus" ? "Gradify Pro" : row?.plan === "pro" ? "Gradify Ultra" : "Your subscription";
  if (row?.status === "past_due" || row?.status === "unpaid") return { plan, title: "Free", tone: "warn", line: `${paid} is paused because a payment didn't go through. Update your card in Manage billing to restore it.`, manage: true };
  if (row?.status === "incomplete") return { plan, title: "Free", tone: "info", line: "Your checkout wasn't finished. You haven't been charged.", manage: false };
  if (row?.status === "canceled" || row?.status === "incomplete_expired") return { plan, title: "Free", tone: "info", line: `${paid} has ended. Your notes and progress are all still here.`, manage: Boolean(row.stripe_customer_id) };
  return { plan, title: "Free", tone: "info", line: PLUS_ON_SALE ? "Learn with Gradify. Gradify Pro organises, optimises and manages your learning." : "Every course, lesson, lab and quiz is free.", manage: false };
}

/** A minimal store over a Supabase client, for pages that don't run the full app (pricing.html). */
export const clientStore = (client) => ({
  mode: "cloud", db: client,
  async session() { return (await client.auth.getSession()).data.session; },
  async user() { return (await client.auth.getSession()).data.session?.user ?? null; },   // buyInApp names the store account after this learner
  async refreshSession() { const { data, error } = await client.auth.refreshSession(); return error ? null : data.session; },
});

/** The learner's own subscriptions row (row-level security returns only theirs), or null. */
export async function mySubscription(store) {
  if (store?.mode !== "cloud" || !store.db) return null;
  const { data, error } = await store.db.from("subscriptions").select("*").maybeSingle();   // all of the learner's own row: works before and after the plans migration
  if (error) throw error;
  return data;
}

/** How much Gradify AI the learner has used this period: [{ feature, plan, used, allowance, period_end, enabled }]. */
export async function myAllowance(store) {
  if (store?.mode !== "cloud" || !store.db) return [];
  const { data, error } = await store.db.rpc("my_ai_allowance");
  if (error) throw error;
  return data || [];
}

/** shown if anything tries to open Stripe inside the phone app (the buttons are hidden there too, components.css) */
export const IN_APP_BILLING = "Subscriptions aren't available in the app yet.";
const here = () => `${location.pathname}${location.hash || ""}`.replace(/^\/\//, "/");
/** Send the learner to Stripe Checkout for a plan ("plus" or "pro"), billed monthly. With a promotion code, checkout
 *  opens with it applied when Stripe accepts it for this learner, and with "Add promotion code" otherwise.
 *  Resolves only on an error. */
export async function startCheckout(store, plan = "plus", interval = "month", from = here(), promo = undefined) {
  if (inApp()) return buyInApp(store, plan);   // in the phone app, subscriptions go through the App Store or Google Play, never Stripe
  const { url } = await callFunction(store, "billing-checkout", { plan, interval, from, ...(promo ? { promo } : {}) }, { fallback: "Checkout couldn't be started. Please try again in a minute." });
  globalThis.gradifyConsent?.event("begin_checkout", { plan, billing_interval: interval, currency: "GBP" });   // Google Analytics, with consent (kit/core/consent.js)
  location.assign(url);
}
/** Send the learner to Stripe's billing portal: card, plan, invoices, cancel. */
export async function openPortal(store, from = here()) {
  if (inApp()) { if (!iap.available()) throw new Error(IN_APP_BILLING); location.assign(iap.manageUrl()); return; }   // the store's own subscriptions page
  const { url } = await callFunction(store, "billing-portal", { from }, { fallback: "The billing page couldn't be opened. Please try again in a minute." });
  location.assign(url);
}

// ---------- In the phone apps: the App Store and Google Play (kit/native/purchases.js) ----------
/** whether subscriptions can be bought in this app (the store keys are set and the plugin is there) */
export const inAppPurchases = () => inApp() && iap.available();
/** the store's own prices for the plans, { plus: "£9.99", pro: "£14.99" }, or {} on the website or when purchases are off */
export const storePrices = () => (inAppPurchases() ? iap.prices().catch(() => ({})) : Promise.resolve({}));

async function identified(store) {
  const user = await store?.user?.().catch(() => null);
  if (!user?.id) throw Object.assign(new Error("Sign in first, so your plan is added to your account."), { signin: true });
  await iap.identify(user.id);
}
/** the server hears of a purchase from RevenueCat's webhook a moment later: wait (up to ~30 s) for the plan to show up */
async function waitForPlan(store, plan, { tries = 15, every = 2000, sleep = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  for (let i = 0; i < tries; i++) { if (includes(planOf(await mySubscription(store).catch(() => null)), plan)) return true; await sleep(every); }
  return false;
}
async function buyInApp(store, plan) {
  if (!iap.available()) throw new Error(IN_APP_BILLING);
  await identified(store);
  const r = await iap.purchase(plan);
  if (r.cancelled) throw Object.assign(new Error("No problem. You haven't been charged."), { cancelled: true });
  globalThis.gradifyConsent?.event("begin_checkout", { plan, billing_interval: "month", currency: "store" });
  await waitForPlan(store, plan);
  location.reload();   // the page shows the plan the server now has (if the webhook is slow, it appears within a minute)
}
/** "Restore purchases" (required by the App Store): re-links an earlier purchase to this account, then reloads */
export async function restorePurchases(store) {
  if (!iap.available()) throw new Error(IN_APP_BILLING);
  await identified(store);
  await iap.restore();
  await waitForPlan(store, "plus", { tries: 5 });
  location.reload();
}
