// The last unbuilt parts of Gradify Intelligence (strategy minutes §29): Goal Drift, Forgetting to Remember,
// Serendipity, Priority Whisper / Confidence Mirror (kit/intel/goals.js), the Trajectory Predictor, Effort Curve and
// Counterfactual (kit/intel/reflect.js), and Temporal Empathy framing. Each is a question, never a verdict; only the
// learner's own data; no "I noticed"; a "no" or "keep" rests it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { goalDrift, forgotten, serendipity, whisper, framing } from "../kit/intel/goals.js";
import { trajectory, effortCurve, counterfactual, weekly } from "../kit/intel/reflect.js";
import { offers, applyOffer, answersOf, sessionsOf } from "../kit/intel/state.js";
import { insights } from "../kit/intel/insight.js";

const DAY = 864e5, NOW = Date.parse("2026-12-09T15:00:00"), key = (t) => new Date(t).toISOString().slice(0, 10);
const words = (o) => [o.line, o.ask, o.why, o.try].filter(Boolean).join(" ");
const clean = (o) => { assert.doesNotMatch(words(o), /I noticed|streak|you failed|lazy|you should/i); };

test("Goal Drift: another card has the attention while the primary hasn't, for over a week", () => {
  const names = { learn: "Learn", career: "Career" };
  const o = goalDrift({ primary: "learn", active: ["learn", "career"], lastUsed: { learn: NOW - 12 * DAY, career: NOW - DAY }, names, now: NOW });
  assert.ok(o); assert.equal(o.yes.action, "primary"); assert.equal(o.yes.card, "career"); assert.match(o.ask, /nothing in it is lost/); clean(o);
  // studying counts as using Learn, even without opening its card
  assert.equal(goalDrift({ primary: "learn", active: ["learn", "career"], lastUsed: { learn: NOW - 12 * DAY, career: NOW - DAY }, names, lastAnswer: NOW - DAY, now: NOW }), null);
  assert.equal(goalDrift({ primary: "learn", active: ["learn"], lastUsed: {}, now: NOW }), null);
  // the yes sets the primary; a no rests it for a month
  assert.equal(applyOffer({ cards: { added: ["career"] } }, o, "yes", { now: NOW }).cards.primary, "career");
  assert.ok(applyOffer({}, o, "no", { now: NOW }).offers.drift >= key(NOW + 29 * DAY));
});

test("Forgetting to Remember: a habit gone quiet for 3 weeks while others are ticked; keep, let go, or not now", () => {
  const habits = { done: { [key(NOW - 30 * DAY)]: ["read"], [key(NOW - 2 * DAY)]: ["water"] } };
  const o = forgotten({ habits, labels: { read: "Read 10 pages", water: "Glass of water" }, now: NOW });
  assert.ok(o); assert.equal(o.kind, "forgot:read"); assert.equal(o.alt.action, "habit-off"); clean(o);
  const off = applyOffer({ habits }, o, "alt", { now: NOW });
  assert.deepEqual(off.habits.off, ["read"]); assert.ok(off.offers["forgot:read"]);
  assert.deepEqual(Object.keys(applyOffer({}, o, "yes", { now: NOW })), ["offers"], "keep only rests the question");
  // nothing ticked lately is a break, not a forgotten habit
  assert.equal(forgotten({ habits: { done: { [key(NOW - 30 * DAY)]: ["read"] } }, labels: { read: "Read" }, now: NOW }), null);
});

test("Serendipity: three days stuck on one topic offers a different angle; an interview offers practice", () => {
  const cards = [{ id: "a", topic: "Osmosis" }, { id: "b", topic: "Enzymes" }];
  const answers = [];
  for (let d = 0; d < 3; d++) for (let i = 0; i < 10; i++) answers.push({ t: NOW - d * DAY - i * 6e4, right: i < 4, card: "a" });
  const o = serendipity({ answers, cards, now: NOW });
  assert.ok(o); assert.equal(o.kind, "angle"); assert.match(o.yes.href, /search\?q=Osmosis/); clean(o);
  const good = answers.map((a) => ({ ...a, right: true }));
  assert.equal(serendipity({ answers: good, cards, now: NOW }), null, "going well: no nudge");
  const iv = serendipity({ answers: [], cards, blocks: [{ day: key(NOW + DAY), title: "Interview at the bakery" }], career: true, now: NOW });
  assert.equal(iv.kind, "interview"); assert.equal(serendipity({ answers: [], blocks: [{ day: key(NOW + DAY), title: "Interview" }], career: false, now: NOW }), null);
});

test("Priority Whisper, Confidence Mirror and Opportunity Cost: one Life Admin task, said kindly", () => {
  const late = whisper({ tasks: [{ title: "Book boiler service", days: -21, mins: 10, created: key(NOW - 40 * DAY) }], now: NOW });
  assert.match(late.line, /3 weeks overdue\. It's a 10-minute job/); assert.equal(late.yes.href, "#/admin"); clean(late);
  const stuck = whisper({ tasks: [{ title: "Renew passport", days: 20, mins: 45, created: key(NOW - 21 * DAY) }], now: NOW });
  assert.match(stuck.ask, /break the seal/);
  const soon = whisper({ tasks: [{ title: "Return library book", days: 2, mins: 10, when: "in 2 days", created: key(NOW) }], now: NOW });
  assert.match(soon.ask, /while it's small/);
  assert.equal(whisper({ tasks: [{ title: "Gas bill", type: "bill", days: 1, mins: 5 }], now: NOW }), null, "bills due in 3 days are crossCard's");
  assert.equal(whisper({ tasks: [{ title: "x", days: -3, mins: 10, claimedBy: "Sam" }], now: NOW }), null);
});

test("the new offers join state.js offers() and Today still shows one question", () => {
  const r = offers({ admin: [{ title: "Book boiler service", days: -21, mins: 10 }], now: NOW });
  assert.ok(r.list.some((o) => o.kind === "whisper"));
  const declined = offers({ admin: [{ title: "Book boiler service", days: -21, mins: 10 }], learner: { offers: { whisper: key(NOW + 5 * DAY) } }, now: NOW });
  assert.ok(!declined.list.some((o) => o.kind === "whisper"));
});

// ---------- reflection ----------
const rising = (weeks = 6, from = 0.5, step = 0.05) => {
  const out = [];
  for (let w = 0; w < weeks; w++) for (let i = 0; i < 30; i++) out.push({ t: NOW - (weeks - 1 - w) * 7 * DAY - 2 * DAY - i * 3 * 60e3, right: i < Math.round(30 * (from + w * step)) });
  return out.sort((a, b) => a.t - b.t);
};

test("Trajectory: a rising line, projected to the exam, capped, and only when it rises", () => {
  const a = rising();
  const exam = key(NOW + 28 * DAY), t = trajectory(a, { examDate: exam, now: NOW });
  assert.ok(t); assert.match(t.line, /^If you keep this pace, about \d+% /); assert.match(t.why, /rough guide/);
  assert.ok(Number(t.line.match(/(\d+)%/)[1]) <= 95);
  assert.equal(trajectory(rising(6, 0.7, 0), { examDate: exam, now: NOW }), null, "flat: no forecast");
  assert.equal(trajectory(rising(6, 0.8, -0.04), { now: NOW }), null, "falling: no forecast");
  assert.ok(trajectory(a, { now: NOW }) === null || /90%/.test(trajectory(a, { now: NOW }).line));
  assert.equal(weekly(a, { now: NOW }).length, 6);
});

test("Effort Curve: two shapes of week, side by side, no verdict", () => {
  const answers = [], sessions = [];
  for (let w = 0; w < 7; w++) {
    const long = w % 2 === 0, k = long ? 3 : 6, m = long ? 15 : 6, end = NOW - (6 - w) * 7 * DAY - DAY, rate = 0.4 + w * 0.07;
    for (let s = 0; s < k; s++) {
      const start = end - s * DAY, xs = Array.from({ length: 10 }, (_, i) => ({ t: start + i * 6e4, right: i < Math.round(10 * (long ? rate + 0.05 : rate - 0.05)) }));
      answers.push(...xs); sessions.push({ start, minutes: m, n: 10, answers: xs });
    }
  }
  answers.sort((a, b) => a.t - b.t);
  const e = effortCurve(sessions, answers, { now: NOW });
  assert.ok(e); assert.match(e.line, /^Weeks of about 3 × 15 minutes: accuracy \+\d+ points\. Weeks of about 6 × 6 minutes: /);
  assert.equal(e.ask, "What do you make of that?"); clean(e);
  assert.equal(effortCurve([], [], { now: NOW }), null);
});

test("Counterfactual: a day off and the day after, a data point, not a pattern", () => {
  const answers = [];
  for (let d = 2; d <= 27; d++) { if (d === 4) continue; const n = 12; for (let i = 0; i < n; i++) answers.push({ t: NOW - d * DAY + i * 6e4, right: d === 3 ? i < 6 : i < 10 }); }
  answers.sort((a, b) => a.t - b.t);
  const c = counterfactual(answers, { now: NOW });
  assert.ok(c); assert.match(c.line, /^No study on \w+day; \w+day's accuracy was \d+ points lower/); assert.match(c.ask, /Not a pattern, just a data point/); clean(c);
});

test("the reflection insights reach the weekly insight list", () => {
  const reviews = rising().map((a) => ({ t: a.t, rating: a.right ? "good" : "again" }));
  const found = insights({ reviews, examDate: key(NOW + 28 * DAY), now: NOW });
  assert.ok(found.some((x) => x.kind === "trajectory"));
  assert.equal(sessionsOf(answersOf(reviews)).length > 0, true);
});

test("Temporal Empathy: light words for the moment, nothing most of the time", () => {
  assert.match(framing(Date.parse("2026-12-06T18:00:00")), /Sunday evening/);
  assert.match(framing(Date.parse("2026-12-07T08:00:00")), /Monday morning/);
  assert.match(framing(Date.parse("2026-12-08T23:30:00")), /Late one/);
  assert.match(framing(Date.parse("2026-12-09T15:00:00"), { examIn: 10 }), /10 days to your exam/);
  assert.equal(framing(Date.parse("2026-12-09T15:00:00")), null);
});

test("Today: main's signals fill the one offer slot only when state.js has nothing to ask, never a duplicate kind", async () => {
  const { todaySignals } = await import("../kit/app/signals-views.js");
  const now = NOW, reviews = Array.from({ length: 200 }, (_, i) => ({ reviewed_at: new Date(now - i * 3.6e6).toISOString(), rating: i % 3 ? "good" : "again", card_id: `c${i % 20}` }));
  const M = { cards: [], reviews, activity: [], blocks: [], ledger: [], concepts: [], docs: [], profile: {}, learner: {}, intel: {}, ramp: null, dailyMinutes: 20 };
  const free = todaySignals({ states: [], primary: "learn" }, M, { now }), taken = todaySignals({ states: [], primary: "learn" }, M, { taken: true, now });
  assert.equal(taken.offer, null);
  assert.ok(free.offers.every((o) => !/^(load:|friction|unblock|recovery:|pace:drill)/.test(o.id)));
  assert.equal(free.stateLine, null);
});
