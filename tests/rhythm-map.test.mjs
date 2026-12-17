// Rhythm and timing (strategy minutes §29): the Rhythm Map (learned after 2–3 weeks, never a chart), Life Admin in
// low-energy gaps, the Recalibration Engine (kit/intel/rhythm.js), and the Opportunity Window for Life Admin reminders
// with softer Monday-morning words (kit/intel/nudges.js, shared with the push function).
import { test } from "node:test";
import assert from "node:assert/strict";
import { rhythmMap, adminSlot, recalibration, eveningMinute, clock, peakWindow } from "../kit/intel/rhythm.js";
import { adminRemind, adminTasks, decideNudges, morningDoor, adminEvening } from "../kit/intel/nudges.js";
import { signalsOf } from "../kit/intel/signals.js";

const DAY = 864e5, NOW = new Date(2026, 11, 9, 8, 0).getTime();   // a Wednesday morning, local time
const iso = (d, h, m = 0) => new Date(new Date(NOW - d * DAY).setHours(h, m, 0, 0)).toISOString();
const dk = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };

// three weeks: sharp at 9am (90% right), flat at 5pm (55% right), usual at 8pm (75%)
const reviews = [];
for (let d = 1; d <= 21; d++) for (const [h, rate] of [[9, 0.9], [17, 0.55], [20, 0.75]]) for (let i = 0; i < 10; i++) reviews.push({ reviewed_at: iso(d, h, i * 2), rating: i < rate * 10 ? "good" : "again" });

test("the Rhythm Map: sharp, flat, usual and quiet bands, only after 2–3 weeks", () => {
  const r = rhythmMap({ reviews, now: NOW });
  const band = (h) => r.bands.find((b) => b.from <= h && b.to > h);
  assert.equal(band(9).status, "sharp"); assert.equal(band(17).status, "flat"); assert.equal(band(20).status, "usual"); assert.equal(band(13).status, "quiet");
  assert.equal(rhythmMap({ reviews: reviews.filter((x) => Date.parse(x.reviewed_at) > NOW - 6 * DAY), now: NOW }), null, "a week isn't enough");
  assert.equal(eveningMinute(r), 16 * 60 + 25, "the first evening band used on as many days, 25 past: flat suits admin");
});

test("Life Admin goes in a flat gap, never a sharp one, around what's already planned", () => {
  const r = rhythmMap({ reviews, now: NOW });
  const s = adminSlot({ rhythm: r, task: { mins: 15, due: dk(NOW + 5 * DAY) }, now: NOW });
  assert.equal(s.day, dk(NOW)); assert.equal(s.start_min, 16 * 60 + 25); assert.match(s.why, /not your sharpest/); assert.match(s.line, /^Today at 4:25pm$/);
  const busy = adminSlot({ rhythm: r, task: { mins: 15, due: dk(NOW + 5 * DAY) }, blocks: [{ day: dk(NOW), start_min: 16 * 60, end_min: 17 * 60 }], now: NOW });
  assert.ok(busy.day !== dk(NOW) || busy.start_min !== 16 * 60 + 25, "not on top of a planned block");
  const restWed = adminSlot({ rhythm: r, task: { mins: 15 }, rest: [new Date(NOW).getDay()], now: NOW });
  assert.notEqual(restWed.day, dk(NOW), "not on a rest day");
  assert.equal(adminSlot({ rhythm: null, task: { mins: 15 }, now: NOW }), null);
  assert.equal(clock(16 * 60 + 25), "4:25pm"); assert.equal(clock(9 * 60), "9am");
});

test("Recalibration: study moved, or shrank, for two weeks → adjust the plan, or is this temporary?", () => {
  const moved = [];
  for (let d = 15; d <= 50; d += 2) for (let i = 0; i < 6; i++) moved.push({ reviewed_at: iso(d, 8, i * 2), rating: "good" });
  for (let d = 1; d <= 13; d += 2) for (let i = 0; i < 6; i++) moved.push({ reviewed_at: iso(d, 19, i * 2), rating: "good" });
  const o = recalibration({ reviews: moved, now: NOW });
  assert.equal(o.id, "recal:time"); assert.match(o.line, /Adjust the plan, or is this temporary\?$/); assert.equal(o.no, "It's temporary");
  assert.equal(o.act.kind, "recal-time"); assert.ok(o.act.shift >= 600 && o.act.shift <= 720); assert.equal(o.wrong, "Tap and tell me I'm wrong");
  const shrank = [];
  for (let d = 15; d <= 50; d += 2) for (let i = 0; i < 12; i++) shrank.push({ reviewed_at: iso(d, 19, i * 2), rating: "good" });
  for (let d = 1; d <= 13; d += 2) for (let i = 0; i < 4; i++) shrank.push({ reviewed_at: iso(d, 19, i * 2), rating: "good" });
  const s = recalibration({ reviews: shrank, dailyMinutes: 25, now: NOW });
  assert.equal(s.id, "recal:length"); assert.equal(s.act.kind, "dose");
  assert.equal(recalibration({ reviews, now: NOW }), null, "steady: nothing to ask");
  assert.ok(signalsOf({ reviews: moved, now: NOW }).offers.some((x) => x.id === "recal:time"), "joins Today's signals");
});

test("the Opportunity Window: a bill a few days ahead in the evening, a small task the day before, a planned slot at the slot", () => {
  assert.deepEqual(adminRemind({ due: "2026-12-16", type: "bill", mins: 5 }, { today: "2026-12-09" }), { day: "2026-12-13", minute: 17 * 60 + 55 });
  assert.deepEqual(adminRemind({ due: "2026-12-16", mins: 10 }, { today: "2026-12-09", evening: 18 * 60 + 25 }), { day: "2026-12-15", minute: 18 * 60 + 25 });
  assert.deepEqual(adminRemind({ due: "2026-12-01", mins: 10 }, { today: "2026-12-09" }).day, "2026-12-09", "overdue: today, never the past");
  assert.deepEqual(adminRemind({ due: "2026-12-16", mins: 10, slot: { day: "2026-12-11", start_min: 16 * 60 + 25 } }, { today: "2026-12-09" }), { day: "2026-12-11", minute: 16 * 60 + 15 });
  const tasks = adminTasks({ tasks: [{ title: "Pay council tax", due: "2026-12-12", type: "bill", mins: 5 }, { title: "Done one", due: "2026-12-10", mins: 5, done: true }] }, { today: "2026-12-09" });
  assert.equal(tasks.length, 1); assert.equal(tasks[0].remind.day, "2026-12-09");
  const at = Date.UTC(2026, 11, 9, 18, 0);   // 6pm in London
  const n = decideNudges({ dueCards: 0, admin: tasks }, { now: at, tz: "Europe/London", prefs: { on: true } });
  assert.equal(n[0].kind, "admin"); assert.match(n[0].title, /^Pay council tax: about 5 minutes$/); assert.equal(n[0].url, "app.html#/admin?n=admin");
  assert.doesNotMatch(`${n[0].title} ${n[0].body}`, /streak|late|miss|fail|urgent/i);
  assert.deepEqual(decideNudges({ dueCards: 0, admin: tasks }, { now: at, tz: "Europe/London", prefs: { on: true, kinds: { admin: false } } }), []);
  assert.equal(adminEvening([{ at: "2026-12-01T18:10:00Z" }], { now: at }), null, "a handful of evenings isn't a habit");
});

test("Monday mornings get softer words; the rest of the week is unchanged", () => {
  const s = { dueCards: 4, top: { title: "Osmosis", mins: 10 } };
  assert.match(morningDoor({ ...s, monday: true }).title, /^Easy start to the week/);
  assert.equal(morningDoor({ ...s, monday: true }).body, "One thing is enough for a Monday.");
  const mon = decideNudges(s, { now: Date.UTC(2026, 11, 7, 8, 30), tz: "Europe/London", prefs: { on: true } });
  assert.match(mon[0].title, /^Easy start to the week/);
  const tue = decideNudges(s, { now: Date.UTC(2026, 11, 8, 8, 30), tz: "Europe/London", prefs: { on: true } });
  assert.match(tue[0].title, /^Your 10-minute Osmosis review is ready/);
});

test("the best window joins sharp bands next to each other, and is null without one", async () => {
  const { optionalLabel } = await import("../kit/intel/pace.js");
  const band = (from, status, n = 20) => ({ from, to: from + 2, status, n });
  const m = { bands: [band(6, "quiet", 0), band(8, "sharp", 30), band(10, "sharp", 18), band(12, "usual"), band(18, "sharp", 16)] };
  assert.deepEqual(peakWindow(m), { from: 8, to: 12 });
  assert.equal(peakWindow({ bands: [band(8, "usual"), band(10, "flat")] }), null);
  assert.equal(peakWindow(null), null);
  const peak = peakWindow(m);
  assert.equal(optionalLabel({ start_min: 19 * 60, cal: "study" }, peak), "Optional review");
  assert.equal(optionalLabel({ start_min: 9 * 60, cal: "study" }, peak), null);
});
