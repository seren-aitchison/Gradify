// Printable planner pages (kit/physical): built from the learner's own plan and set-up, and the interest list stays
// off, plain and price-free.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildInserts, setupOf, inkAccent, PAGE_KINDS } from "../kit/physical/inserts.js";
import { PHYSICAL_INTEREST_ON } from "../kit/physical/flags.js";
import { interestHtml } from "../kit/physical/print-view.js";
import { joinWaitlist, PLANNER_LIST } from "../kit/data/waitlist.js";
import { GROUPS } from "../kit/core/sites.js";

const today = "2026-12-09"; // a Wednesday
const blocks = [
  { id: "1", day: "2026-12-09", start_min: 540, end_min: 600, title: "Biology flashcards", cal: "study", done: true },
  { id: "2", day: "2026-12-10", start_min: 600, end_min: 660, title: "<b>Chem</b> & maths", cal: "study" },
  { id: "3", day: "2026-12-11", start_min: 0, end_min: 1440, title: "Private dentist", cal: "external" },
  { id: "4", day: "2027-01-12", start_min: 540, end_min: 600, title: "Physics paper 1", cal: "exam" },
  { id: "5", day: "2026-12-01", start_min: 540, end_min: 600, title: "Past session", cal: "study" },
];

test("pages come from the plan: titles appear, markup is escaped, done is ticked", () => {
  const html = buildInserts({ blocks, today });
  assert.match(html, /Biology flashcards/);
  assert.match(html, /&lt;b&gt;Chem&lt;\/b&gt; &amp; maths/);
  assert.doesNotMatch(html, /<b>Chem<\/b>/);
  assert.match(html, /<span class="box">✓<\/span>/);
  assert.match(html, /Week of Monday 7 Dec/);
});

test("calendar imports are left out unless asked for", () => {
  assert.doesNotMatch(buildInserts({ blocks, today }), /Private dentist/);
  assert.match(buildInserts({ blocks, today, includeCalendar: true }), /Private dentist/);
});

test("exams and deadlines list only what is ahead, with days to go and the learner's own date", () => {
  const html = buildInserts({ blocks, today, pages: ["dates"], dates: [{ day: "2027-06-01", title: "Your exam" }] });
  assert.match(html, /Physics paper 1/); assert.match(html, /in 34 days/); assert.match(html, /Your exam/);
  assert.doesNotMatch(html, /Past session/);
  assert.match(buildInserts({ blocks: [], today, pages: ["dates"] }), /Nothing with a date in your plan yet/);
});

test("the set-up shows through: accent from the main site, subject dividers, site name in the footer", () => {
  const sites = GROUPS.flatMap((g) => g.items);
  const site = sites[0], setup = setupOf({ site: site.n, subjects: ["Maths", "Maths", "Biology", ""] }, sites);
  assert.deepEqual(setup.subjects, ["Maths", "Biology"]);
  const html = buildInserts({ blocks, today, setup, pages: ["dividers"] });
  assert.equal((html.match(/class="sheet divider"/g) || []).length, 2);
  assert.ok(html.includes(inkAccent(site.c)));
  assert.ok(html.includes(`· ${site.n}`));
});

test("an accent is darkened until it reads as ink on white, and a bad one falls back", () => {
  assert.notEqual(inkAccent("ffea05"), "#ffea05");
  assert.match(inkAccent("nope"), /^#[0-9a-f]{6}$/);
});

test("sizes, week counts and page choices are bounded", () => {
  assert.match(buildInserts({ blocks, today, size: "A4" }), /size: A4/);
  assert.match(buildInserts({ blocks, today, size: "folio" }), /size: A5/);
  assert.equal((buildInserts({ blocks, today, pages: ["week"], weeks: 99 }).match(/class="sheet week"/g) || []).length, 12);
  assert.equal((buildInserts({ blocks, today, pages: ["week"], weeks: 0 }).match(/class="sheet week"/g) || []).length, 4);
  assert.equal((buildInserts({ blocks, today, pages: ["month"] }).match(/class="sheet month"/g) || []).length, 2);
  assert.match(buildInserts({ blocks, today, pages: [] }), /Choose at least one page/);
  assert.throws(() => buildInserts({ blocks, today: "tomorrow" }), /YYYY-MM-DD/);
  assert.equal(PAGE_KINDS.length, 4);
});

test("the pages carry no loss framing, prices or sales claims", () => {
  const html = buildInserts({ blocks, today, pages: ["week", "month", "dates", "dividers"], setup: { subjects: ["Maths"] } });
  const text = html.replace(/<style>[\s\S]*?<\/style>/, "");
  assert.doesNotMatch(text, /streak|missed|behind|lose|£|\$|pre-?order|ship|buy|sale/i);
});

test("the interest list is off by default, shows nothing, and never mentions a price when on", () => {
  assert.equal(PHYSICAL_INTEREST_ON, false);
  assert.equal(interestHtml(), "");
  const on = interestHtml(true);
  assert.match(on, /no price, pre-order or date/);
  assert.doesNotMatch(on, /£|\$|buy|ship|order now/i);
});

test("joining the planner list is one insert-only waitlist row with honest wording", async () => {
  const calls = [];
  const msg = await joinWaitlist("Me@Example.com", PLANNER_LIST, { fetch: async (u, i) => (calls.push({ u, i }), { ok: true, status: 201 }), url: "https://p.supabase.co", key: "k" });
  assert.deepEqual(JSON.parse(calls[0].i.body), { email: "me@example.com", site: "Gradify planner and binder" });
  assert.match(msg, /If a Gradify planner or binder is made/); assert.match(msg, /no price or date/);
  assert.doesNotMatch(msg, /launch|ship|order/i);
});

test("the Plan screen offers printing, and the interest form is only reachable through the flag", () => {
  const cal = readFileSync(new URL("../kit/app/calendar-view.js", import.meta.url), "utf8");
  assert.match(cal, /data-print-pages/);
  const view = readFileSync(new URL("../kit/physical/print-view.js", import.meta.url), "utf8");
  assert.match(view, /PHYSICAL_INTEREST_ON/);
});
