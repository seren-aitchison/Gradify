// What the comparison pages (scripts/seo/pages.mjs COMPARE, scripts/seo/guides2.mjs ALTS) say about Gradify's own plan
// and show of it. The Free numbers and the price come from the app's own limits (kit/data/limits.js FREE) and prices
// (kit/data/billing.js PLAN_PRICES), so a page can't promise more than Free gives. tests/seo.test.mjs checks the pages.
import { FREE } from "../../kit/data/limits.js";
import { actionCard } from "../../kit/core/action-card.js";
import { PLAN_PRICES } from "../../kit/data/billing.js";

/** when these pages last changed (the Free wording and screenshots); the other tools were last checked in November 2026 */
export const COMPARE_UPDATED = "2026-12-14";
const pounds = (p) => `£${p % 100 ? (p / 100).toFixed(2) : p / 100}`;
export const PRO_PRICE = `${pounds(PLAN_PRICES.plus.month)} a month`;
/** a table cell: what Gradify's Free plan gives, then what Pro adds */
export const FREE_CELL = `Free plan: ${FREE.flashcards} flashcard sets and ${FREE.map} mind maps in all; Gradify Pro ${PRO_PRICE} for no limits and planning`;
/** a short "What's free" cell for the lists of alternatives */
export const FREE_SHORT = `Free plan (${FREE.flashcards} flashcard sets in all); paid Pro`;
/** the "Is Gradify free?" answer on every comparison page */
export const FREE_ANSWER = `Yes, with limits: Free gives you ${FREE.flashcards} flashcard sets and ${FREE.map} mind maps in all (they don't reset) and ${FREE.lesson} lessons in each course you start, with no card and no sign-up to try it. Checking cards against your notes is never paid for. Gradify Pro (${PRO_PRICE}) removes the limits and adds planning.`;

/** two screenshots of the real app (taken from a local build, December 2026): a pack made from the app's own sample
 *  notes on the cardiac cycle, and one of its cards being revised. Files in assets/screens/compare/. */
// the way to try Gradify, straight after a comparison table: the reader has just weighed the options
export const compareCta = (slug) => actionCard({ kicker: "Try it now", title: "Try Gradify free: no sign-up", why: `Upload a PDF or paste your notes and get flashcards in about a minute, each linked to the line it came from. ${FREE.flashcards} free sets, no card.`, art: false, cls: "compact",
  actions: [{ label: "Make flashcards from my notes", icon: "upload", href: "/app.html#/new", attrs: `data-cta="compare-try" data-from="${slug}"` }, { label: "Browse free courses", icon: "book", href: "/subjects/", soft: true, attrs: 'data-cta="compare-courses"' }] });
export function gradifyShots() {
  return `<h2>What it looks like in Gradify</h2>
    <p>Gradify's own sample notes on the cardiac cycle, made into a pack. Each card shows the line of the notes it came from.</p>
    <figure class="feature-shot"><img src="/assets/screens/compare/cards.webp" width="1664" height="1096" loading="lazy" decoding="async" alt="Three flashcards on the cardiac cycle, each marked Checked against your notes, with the line of the notes it came from quoted beside it."><figcaption>Cards made from the sample notes, each with its source line.</figcaption></figure>
    <figure class="feature-shot"><img src="/assets/screens/compare/study.webp" width="1480" height="1012" loading="lazy" decoding="async" alt="Revising the card What is the cardiac cycle? The answer, Sequence of events in one heartbeat, shows with the line from the notes, and Again, Hard, Good and Easy buttons give the next review: under 10 minutes, 1 day, 3 days or 16 days."><figcaption>Revising a card: the answer, where it came from, and when you'd see it next.</figcaption></figure>`;
}
