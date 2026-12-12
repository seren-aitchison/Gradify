// The Quiet Insight Engine (roadmap P49): kit/intel/insight.js, and the Compass line it joins (kit/wallet/compass.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { insights, insightWeek, weeklyInsight, remember, reply, energy, dose, bounce, restDay, habitLink, walkLink, INSIGHT } from "../kit/intel/insight.js";
import { answersOf, sessionsOf } from "../kit/intel/state.js";
import { compass } from "../kit/wallet/compass.js";

const now = new Date(2026, 11, 9, 19, 0).getTime();   // Wednesday 9 December 2026, 19:00 local
const DAY = 864e5;
const k = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const at = (daysAgo, h, m = 0) => { const d = new Date(now - daysAgo * DAY); d.setHours(h, m, 0, 0); return +d; };
const session = (t, n, wrong = 0) => Array.from({ length: n }, (_, i) => ({ at: new Date(t + i * 30000).toISOString(), rating: i < wrong ? "again" : "good", ms: 8000 }));

test("the insight week runs Monday to Sunday, and Monday morning still belongs to last week", () => {
  assert.equal(insightWeek(now), "2026-12-07");
  assert.equal(insightWeek(new Date(2026, 11, 14, 9).getTime()), "2026-12-07");
  assert.equal(insightWeek(new Date(2026, 11, 14, 13).getTime()), "2026-12-14");
  assert.equal(insightWeek(new Date(2026, 11, 13, 20).getTime()), "2026-12-07");
});

test("Pattern Mirror, energy: answers before 10am against later, only with enough of both", () => {
  const r = [];
  for (let d = 1; d <= 10; d++) { r.push(...session(at(d, 8), 5, 0)); r.push(...session(at(d, 16), 5, 2)); }
  const e = energy(answersOf(r), { now });
  assert.equal(e.kind, "energy");
  assert.match(e.line, /100% of your answers before 10am were right, against 60% later in the day/);
  assert.match(e.ask, /\?$/);
  assert.equal(energy(answersOf(r.slice(0, 15)), { now }), null, "too few answers: say nothing");
});

test("Minimum Effective Dose: shorter sessions that score the same", () => {
  const r = [];
  for (let d = 1; d <= 6; d++) r.push(...session(at(d, 9), 6, 1));                              // ~3 minutes
  for (let d = 1; d <= 6; d++) r.push(...Array.from({ length: 6 }, (_, i) => ({ at: new Date(at(d, 18) + i * 3 * 6e4).toISOString(), rating: i < 1 ? "again" : "good" })));   // ~16 minutes
  const x = dose(sessionsOf(answersOf(r)), { now });
  assert.equal(x.kind, "dose");
  assert.match(x.try, /for a week/);
});

test("Bounce-back: how soon accuracy is back after a break", () => {
  const r = [];
  for (const d of [30, 29, 28, 20, 19, 18, 10, 9, 8]) r.push(...session(at(d, 10), 10, [20, 10].includes(d) ? 6 : 1));
  const b = bounce(sessionsOf(answersOf(r)));
  assert.equal(b.kind, "bounce");
  assert.match(b.line, /session 2/);
});

test("A rest day: one weekday always free while the others are steady", () => {
  const r = [];
  for (let i = 1; i <= 28; i++) if (new Date(now - i * DAY).getDay() !== 6) r.push(...session(at(i, 10), 3));
  const x = restDay(answersOf(r), { now });
  assert.equal(x.kind, "rest");
  assert.match(x.ask, /Is Saturday your day off\?/);
});

test("Surprise Insight: a Starter Board habit and the first drill; a walk and the next day", () => {
  const r = [], done = {};
  for (let i = 1; i <= 14; i++) { const bed = i % 2 === 0; if (bed) done[k(now - i * DAY)] = ["bed"]; r.push(...session(at(i, bed ? 8 : 8, bed ? 0 : 30), 5)); }
  const h = habitLink(answersOf(r), { done }, { bed: "Made your bed" }, { now });
  assert.equal(h.kind, "habit");
  assert.match(h.line, /about 30 minutes earlier/);
  assert.match(h.ask, /coincidence/);
  const w = [], fitness = { done: [] };
  for (let i = 1; i <= 12; i++) { const after = i % 3 === 0; if (after) fitness.done.push(`${k(now - (i + 1) * DAY)}:walk`); w.push(...session(at(i, 10), 10, after ? 0 : 3)); }
  const x = walkLink(answersOf(w), fitness, { now });
  assert.equal(x.kind, "walk");
  assert.match(x.line, /30 points higher/);
});

test("at most one a week: frozen once chosen, a repeated kind waits 3 weeks, a 'not really' waits 8", () => {
  const found = [{ kind: "energy", family: "pattern", strength: 0.3, line: "A", ask: "?", try: "t", why: "w" }, { kind: "dose", family: "pattern", strength: 0.2, line: "B", ask: "?", try: "t", why: "w" }];
  const one = weeklyInsight(found, [], { now });
  assert.equal(one.kind, "energy");
  assert.equal(one.fresh, true);
  assert.equal(one.strength, undefined, "the internal score is never handed on");
  let h = remember([], one);
  const again = weeklyInsight([found[1]], h, { now });
  assert.equal(again.kind, "energy", "the week's insight stays the same even when the data moves");
  assert.equal(again.fresh, false);
  const next = now + 7 * DAY;
  assert.equal(weeklyInsight(found, h, { now: next }).kind, "dose", "shown last week: waits");
  h = reply(h, one.week, "no");
  assert.equal(h[0].reply, "no");
  assert.equal(weeklyInsight(found, h, { now: now + 28 * DAY }).kind, "dose", "a no waits 8 weeks");
  assert.equal(weeklyInsight(found, h, { now: now + 63 * DAY }).kind, "energy");
  assert.equal(weeklyInsight([], [], { now }), null, "nothing honest to say: say nothing");
});

test("the Compass carries the week's insight, after the learner's own words", () => {
  const w = { answers: 0, accuracy: null, days: 0, packs: 0, morning: { n: 0 }, later: { n: 0 }, before: { answers: 0 }, month: { answers: 0, days: 0, accuracy: null } };
  const ins = { kind: "energy", line: "Line.", ask: "Does that sound right?", why: "Evidence." };
  const c = compass(w, { insight: ins });
  assert.equal(c.kind, "insight");
  assert.equal(c.line, "Line.");
  assert.equal(c.why, "Evidence.");
  assert.equal(compass(w, { insight: ins, weather: { line: "Weather." } }).kind, "weather");
  assert.equal(compass(w).kind, "quiet", "no insight: the Compass as before");
});

test("every insight is a question, from the learner's own data, with no mood or health words", () => {
  const r = [], done = {}, fitness = { done: [] };
  for (let d = 1; d <= 27; d++) {
    if (new Date(now - d * DAY).getDay() === 6) continue;
    const bed = d % 2 === 0; if (bed) done[k(now - d * DAY)] = ["bed"];
    if (d % 3 === 0) fitness.done.push(`${k(now - (d + 1) * DAY)}:walk`);
    r.push(...session(at(d, 8, bed ? 0 : 20), 6, 0), ...session(at(d, 17), 6, 3));
  }
  const all = insights({ reviews: r, habits: { done }, habitLabels: { bed: "Made your bed" }, fitness, now });
  assert.ok(all.length >= 3, `found ${all.map((x) => x.kind)}`);
  for (const x of all) {
    assert.match(x.ask, /\?/);
    assert.ok(x.why && x.try);
    assert.doesNotMatch(`${x.line} ${x.ask} ${x.try} ${x.why}`, /noticed|other (learners|students)|average learner|top \d|depress|anxious|stress|mood|tired|burnout|healthy|unhealthy|streak/i, x.kind);
  }
  assert.ok(INSIGHT.minEach >= 20);
});
