// Gradify's paid plans (Pro and Ultra) in the browser: their prices and allowances, the learner's current plan, and the two ways into
// Stripe (checkout to subscribe, the portal to manage). Used by pricing.html and the Account page (kit/app/main.js).
// The server is the authority: public.subscriptions (written only by the billing-webhook function) and is_pro() /
// ai_claim() in supabase/migrations/20261110120000_billing_and_ai_allowances.sql. planOf() mirrors is_pro() so the
// page shows what the server will enforce; tests/billing-client.test.mjs keeps the two, and these numbers, in step.
import { callFunction } from "./functions.js";

/** The plans, cheapest first. Free; Gradify Pro (Gradify organises and manages your learning); Gradify Ultra (Pro and
 *  Gradify AI). Prices in pence a month (GBP, VAT included). Must match the Stripe prices: scripts/check-stripe.mjs. */
export const PLANS = ["free", "plus", "pro"];
export const PLAN_PRICES = { plus: { month: 1000 }, pro: { month: 1500 } };
export const PRO_PRICES = PLAN_PRICES.pro;
export const CURRENCY = "GBP";
export const PLAN_NAME = { free: "Free", plus: "Gradify Pro", pro: "Gradify Ultra" };

/** Whether Gradify Pro is on sale, and with it whether Pro features are limited to Pro (and Ultra). While it's off,
 *  every learner keeps every feature they have today. Turn it on together with the server's switches: the
 *  GRADIFY_PLUS_ON_SALE secret and billing_settings.plans_enforced (docs/BILLING.md). */
export const PLUS_ON_SALE = true;

/** Whether Gradify Ultra is on sale to everyone. Off until Gradify AI, what Ultra adds to Pro, is switched on:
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

/** Gradify AI uses a month, by plan (monthly on yearly billing too: public.ai_period). Must match public.ai_limits (tests check the migration's seed). */
export const AI_ALLOWANCES = [
  { feature: "tutor", label: "AI tutor conversations", one: "AI tutor conversation", many: "AI tutor conversations", free: 5, pro: 40 },
  { feature: "explain", label: "Explanations", one: "explanation", many: "explanations", free: 5, pro: 25 },
  { feature: "pack", label: "Study packs from your notes", one: "study pack from your notes", many: "study packs from your notes", free: 1, pro: 5 },
  { feature: "quiz", label: "AI-written quizzes", one: "AI-written quiz", many: "AI-written quizzes", free: 2, pro: 8 },
];
/** "1 study pack from your notes", "20 study packs from your notes" */
export const uses = (a, n) => `${n} ${n === 1 ? a.one : a.many}`;

export const money = (pence) => `£${(pence / 100).toFixed(2)}`;

/** The one brand line, worded the same everywhere it's used (docs/BRAND-VOICE.md, rule R65). */
export const BRAND_LINE = "Checked packs, not generated guesses.";

/**
 * "What's missing without Pro": each row is [what, on Free, on Gradify Pro], from the real Free limits
 * (FREE in kit/data/limits.js, passed in so this module needn't import it) and the Pro features (PLUS_FEATURES in
 * kit/data/plan.js). Plain and honest: the first row is what Free keeps in full, because the check is never paid for.
 * @param {{ lesson: number, flashcards: number, map: number, tool: number }} free
 */
export function withoutPro(free) {
  return [
    ["Flashcards checked against your notes", "Included", "Included"],
    ["Lessons", `${free.lesson} in each course you start`, "Every lesson in every course"],
    ["Flashcard sets", `${free.flashcards}`, "No limit"],
    ["Mind maps", `${free.map}`, "No limit"],
    ["Study tools", `Each one ${free.tool} times`, "As often as you like"],
    ["Revision planning", "You plan it yourself", "Smart Plan plans your week and keeps it on track"],
    ["Readiness forecasts", "Not included", "Included"],
    ["Timed exams and the full question bank", "Not included", "Included"],
    ["Calendar sync and reminders when Gradify is closed", "Not included", "Included"],
    ["Devices", "One study device; your work is readable everywhere", "Every device, up to date"],
  ];
}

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

const day = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

/** A plain-English line about the learner's plan, and what (if anything) they need to do. */
export function describePlan(row, now = Date.now()) {
  const plan = planOf(row, now);
  const every = row?.billing_interval === "year" ? "yearly" : row?.billing_interval === "month" ? "monthly" : "";
  if (plan !== "free") {
    const short = plan === "plus" ? "Pro" : "Ultra";
    const title = `${PLAN_NAME[plan]}${every ? `, billed ${every}` : ""}`;
    if (row.status === "past_due") return { plan, title, tone: "warn", line: `Your last payment didn't go through. Update your card in Manage billing to keep ${short}; Stripe will try again automatically.`, manage: true };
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

const here = () => `${location.pathname}${location.hash || ""}`.replace(/^\/\//, "/");
/** Send the learner to Stripe Checkout for a plan ("plus" or "pro"), billed monthly. With a promotion code, checkout
 *  opens with it applied when Stripe accepts it for this learner, and with "Add promotion code" otherwise.
 *  Resolves only on an error. */
export async function startCheckout(store, plan = "plus", interval = "month", from = here(), promo = undefined) {
  const { url } = await callFunction(store, "billing-checkout", { plan, interval, from, ...(promo ? { promo } : {}) }, { fallback: "Checkout couldn't be started. Please try again in a minute." });
  globalThis.gradifyConsent?.event("begin_checkout", { plan, billing_interval: interval, currency: "GBP" });   // Google Analytics, with consent (kit/core/consent.js)
  location.assign(url);
}
/** Send the learner to Stripe's billing portal: card, plan, invoices, cancel. */
export async function openPortal(store, from = here()) {
  const { url } = await callFunction(store, "billing-portal", { from }, { fallback: "The billing page couldn't be opened. Please try again in a minute." });
  location.assign(url);
}
