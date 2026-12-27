// What pricing.html shows that doesn't depend on the visitor: each plan's price and list, what's missing without Pro,
// the Gradify AI allowances and the billing questions. Every number comes from kit/data/billing.js, limits.js and
// compare.js. scripts/build-pricing.mjs writes these into pricing.html, so they're in the page before any script runs
// (nothing moves as it loads, and search and AI crawlers read them); tests/pricing-page.test.mjs keeps them current.
//
//   pricingParts()    { "plus-amt", "pro-amt", free, plus, pro, missing, allow, faq }: an HTML string for each marker
//   pricingSchema()   the page's JSON-LD: Gradify as a Product (and SoftwareApplication) with an Offer for each plan
//                     you can buy today (Free, Pro once PLUS_ON_SALE, Ultra only once PRO_ON_SALE)
import { PLAN_PRICES, AI_ALLOWANCES, AI_LIMITS, AI_LIVE, PLUS_ON_SALE, PRO_ON_SALE, uses } from "./billing.js";
import { withoutPro } from "./compare.js";
import { FREE } from "./limits.js";
import { pounds } from "./plan.js";
import { esc } from "../core/text.js";

const tick = `<svg viewBox="0 0 24 24" fill="none" stroke="#5fe3a1" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7"/></svg>`;
const spark = `<svg viewBox="0 0 24 24" fill="none" stroke="#f055dd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>`;
const li = (ic, t, sub) => `<li>${ic}<span>${t}${sub ? `<small>${sub}</small>` : ""}</span></li>`;
const group = (title, items) => `<h3>${esc(title)}</h3><ul>${items.map(([t, sub]) => li(tick, esc(t), sub ? esc(sub) : "")).join("")}</ul>`;

export const FAQ = () => [
  ["When am I charged?", `Straight away when you subscribe, then on the same date each month: ${pounds(PLAN_PRICES.plus.month)} a month for Gradify Pro, ${pounds(PLAN_PRICES.pro.month)} a month for Gradify Ultra. Your Account page shows the next renewal date.`],
  ["Is Gradify AI free?", "No. Gradify AI is part of Gradify Pro and Ultra. Free keeps everything else it has: its lessons, flashcards, mind maps, tools and progress, and making a study pack from your notes on your own device."],
  ["Can I switch between Pro and Ultra?", "Yes, from Manage billing on your Account page, once Gradify Ultra opens. Stripe adjusts the price for the time left in your current month."],
  ["How do I cancel?", "From Manage billing on your Account page, any time, in two clicks. You keep your plan until the end of the month you've already paid for, then move to Free. Nothing you've made is deleted."],
  ["What happens when Pro ends?", "You move to Free. Every note, flashcard, mind map and bit of progress stays in your account. You study on one device again, and can choose which; the others can still open everything."],
  ["What if a payment fails?", "Stripe tries your card again over the next few days and emails you. You keep your plan for 3 days after a renewal date while it does. Update your card in Manage billing to keep it going."],
  ["Can I change my mind after subscribing?", "Yes. You can cancel within 14 days of subscribing for a refund. If you've already used your plan in that time, the refund is reduced for the days you used. Ask from Manage billing or email hello@getgradify.com. The terms page has the details."],
  ["Is there a fair-use limit on Gradify AI?", "Yes. As well as the allowances above, each account has a monthly fair-use limit on how much Gradify AI it can use. If you reach it, Gradify AI pauses until your allowance resets; everything else keeps working."],
  ["Is there VAT on top?", "No. Gradify isn't registered for VAT, so the price you see in pounds sterling is the price you pay."],
];

export function pricingParts() {
  return {
    "plus-amt": pounds(PLAN_PRICES.plus.month),
    "pro-amt": pounds(PLAN_PRICES.pro.month),
    free: [
      li(tick, `${FREE.lesson} lessons in each course you start`, "On every Gradify site, with their worked examples, labs and practice questions"),
      li(tick, `${FREE.flashcards} flashcard sets`, "With spaced repetition"),
      li(tick, `${FREE.map} mind maps`),
      li(tick, `Tools: each ${FREE.tool} times`, "Lesson search, the mind map and flashcard creators, and the notes converter"),
      li(tick, "Basic revision and progress", "Due cards, Momentum, personal bests, XP and the Gradify road"),
      li(tick, "Manual study planning"),
      li(tick, "One study device", "Your work is kept in your account and you can look at it anywhere; you study on one device at a time, and can move it once a week"),
    ].join(""),
    plus: [
      group("No limits", [["Every lesson in every course"], ["Every flashcard set and mind map"], ["Every tool, as often as you like", "Lesson search, the mind map and flashcard creators, and the notes converter"]]),
      group("Gradify Intelligence", [["Smart Plan autopilot", "Your week planned and kept on track for you"], ["Readiness forecasts"], ["Cards ordered by Gradify", "What matters most and is fading comes first"], ["Adaptive card suggestions and revision recommendations"]]),
      group("Exam preparation", [["Timed exams", "Over each part of a course and the whole course, with weak areas identified"], ["The complete question bank for every course"]]),
      group("Calendar and productivity", [["Calendar import", "Plan around a calendar file from Google, Apple, Outlook or your timetable, and export your plan to them"], ["Reminders, even when Gradify is closed"], ["Automatic study-block scheduling"]]),
      group(AI_LIVE ? "Gradify AI, a month" : "Gradify AI, a month, when it launches", AI_ALLOWANCES.map((a) => [uses(a, a.plus)])),
      group("Every device", [["Study on all your devices", "Notes, flashcards, mind maps, progress and revision history, up to date everywhere"]]),
    ].join(""),
    pro: [
      li(spark, "Much more Gradify AI", AI_LIVE ? "" : "Coming soon"),
      ...AI_ALLOWANCES.map((a) => li(spark, uses(a, a.pro), `a month, instead of ${a.plus}`)),
      li(spark, "Longer conversations and larger sets of notes", `${AI_LIMITS.pro.turns} turns a conversation and ${AI_LIMITS.pro.packChars / 1000}k characters a request, instead of ${AI_LIMITS.plus.turns} and ${AI_LIMITS.plus.packChars / 1000}k`),
      li(spark, `${AI_LIMITS.pro.audioMinutes} minutes of recording-to-text`, `a month, instead of ${AI_LIMITS.plus.audioMinutes}, once it's switched on`),
      li(spark, "More AI-powered learning as it arrives"),
    ].join(""),
    // what's missing without Pro: the real Free limits (kit/data/limits.js) and the Pro features
    missing: withoutPro().map(([what, free, pro]) => `<tr><th scope="row">${esc(what)}</th><td>${esc(free)}</td><td>${esc(pro)}</td></tr>`).join(""),
    allow: AI_ALLOWANCES.map((a) => `<tr><th scope="row">${esc(a.label)}</th><td class="n">None</td><td class="n">${a.plus}</td><td class="n">${a.pro}</td></tr>`).join(""),
    faq: FAQ().map(([q, a]) => `<details class="glass"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join(""),
  };
}

const SITE = "https://getgradify.com";
/** The structured data for pricing.html: only plans on sale, at their real prices (tests/trust-surface.test.mjs). */
export function pricingSchema() {
  const offer = (name, pence, description, monthly) => ({
    "@type": "Offer", name, price: (pence / 100).toFixed(pence ? 2 : 0), priceCurrency: "GBP", availability: "https://schema.org/InStock",
    url: `${SITE}/pricing.html`, seller: { "@id": `${SITE}/#org` },
    ...(monthly ? { priceSpecification: { "@type": "UnitPriceSpecification", price: (pence / 100).toFixed(2), priceCurrency: "GBP", valueAddedTaxIncluded: true, billingDuration: "P1M", unitCode: "MON", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } } } : {}),
    description,
  });
  const offers = [offer("Free", 0, "Flashcards and mind maps from your notes, spaced-repetition revision and every course, free with no card.")];
  if (PLUS_ON_SALE) offers.push(offer("Gradify Pro", PLAN_PRICES.plus.month, "Gradify organises, optimises and manages your learning. Cancel any time.", true));
  if (PRO_ON_SALE) offers.push(offer("Gradify Ultra", PLAN_PRICES.pro.month, "Everything in Gradify Pro, with much more Gradify AI. Cancel any time.", true));
  return {
    "@context": "https://schema.org", "@type": ["Product", "SoftwareApplication"], "@id": `${SITE}/pricing.html#app`,
    name: "Gradify", description: "Exam-board courses checked against the official specification, with flashcards, mind maps and spaced-repetition revision.",
    url: `${SITE}/app.html`, image: `${SITE}/assets/og.png`, brand: { "@type": "Brand", name: "Gradify" },
    applicationCategory: "EducationalApplication", operatingSystem: "Web", publisher: { "@id": `${SITE}/#org` }, offers,
  };
}
