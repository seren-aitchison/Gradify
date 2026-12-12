// The daily loop (docs/STRATEGY-BUILD-PLAN.md batch 4): the Re-entry Ramp, Restart and the Return Loop, Today's
// 10-second win, Wind Down, Reset, the replan rules and the haptic language.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { reentry, rampMinutes, restart, tenSecondWin, windDownNow, tomorrowPreview, isToday, RESET } from "../kit/intel/daily.js";
import { reschedule } from "../kit/intel/schedule.js";
import { MOMENTS, PROFILES, patternOf } from "../kit/core/haptics.js";

const now = new Date(2026, 11, 8, 10, 0).getTime();   // Tuesday 8 December, 10:00 local
const d = (n) => { const x = new Date(now + n * 864e5); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };

test("the Re-entry Ramp: 5-minute days the first week back, 8 minutes and one new topic the second, then normal", () => {
  assert.equal(reentry([d(-1), d(-2)], now).stage, 0, "no gap, no ramp");
  assert.deepEqual(reentry([d(-10)], now), { stage: 1, minutes: 5, newTopics: 0, gap: 10 }, "away now: today is a return");
  assert.equal(reentry([d(-20), d(-3), d(-1)], now).stage, 1, "back three days ago after 17 away");
  assert.deepEqual(reentry([d(-30), d(-9), d(-7), d(-5), d(-3), d(-1)], now), { stage: 2, minutes: 8, newTopics: 1, gap: 21 }, "second week after a long gap");
  assert.equal(reentry([d(-12), d(-8), d(-6), d(-4), d(-2), d(-1)], now).stage, 0, "a short gap only needs the first week");
  assert.equal(reentry([d(-40), ...Array.from({ length: 11 }, (_, k) => d(-20 + 2 * k))], now).stage, 0, "three weeks on: normal");
  assert.equal(reentry([], now).stage, 0);
  assert.equal(rampMinutes(30, { minutes: 5 }), 5);
  assert.equal(rampMinutes(3, { minutes: 5 }), 3, "never more than the learner's own time");
  assert.equal(rampMinutes(30, { stage: 0, minutes: null }), 30);
});

test("the ramp is never announced", async () => {
  const src = await readFile(new URL("../kit/app/daily-views.js", import.meta.url), "utf8");
  assert.doesNotMatch(src, /ramp|re-entry|easing you in|lighter week/i);
});

test("Restart after 3+ days, and the Return Loop's one line after 30+", () => {
  assert.equal(restart({ days: [d(-2)], now }), null);
  const r = restart({ days: [d(-5)], now });
  assert.equal(r.title, "Welcome back.");
  assert.match(r.line, /^Pick up where you left off, or start something new\?/);
  const long = restart({ days: [d(-45)], packs: 3, accuracy: 0.78, now });
  assert.ok(long.long);
  assert.match(long.line, /^You were last here in October: 3 study packs, 78% accuracy, all still here\. Pick up where you left off, or start something new\?$/);
  for (const x of [r, long]) assert.doesNotMatch(`${x.title} ${x.line} ${x.note}`, /streak|lost|behind|catch up|missed|overdue/i);
});

test("Today's 10-second win: a missed question first, then a due card, then one mind-map node", () => {
  assert.equal(tenSecondWin({ missed: [{ id: "a", front: "What is ATP?" }], due: [{ id: "b", front: "x" }] }).href, "#/study/card:a");
  assert.equal(tenSecondWin({ due: [{ id: "b", front: "x" }], topics: ["Cells"] }).kind, "card");
  assert.match(tenSecondWin({ topics: ["Cells"] }).line, /Cells/);
  assert.equal(tenSecondWin({}), null);
});

test("Wind Down from 21:00, with tomorrow's preview and a heavy day offered, not decided", () => {
  assert.ok(windDownNow(21 * 60) && windDownNow(23 * 60 + 59) && windDownNow(60) && !windDownNow(20 * 60 + 59) && !windDownNow(9 * 60));
  assert.match(tomorrowPreview([], { now }).line, /^Tomorrow is open/);
  const t = tomorrowPreview([{ day: d(1), start_min: 17 * 60, end_min: 17 * 60 + 20, title: "Cells" }, { day: d(1), start_min: 9 * 60, end_min: 9 * 60 + 15, title: "Atoms" }], { usual: 20, now });
  assert.equal(t.line, "Tomorrow: 35 minutes in 2 sessions, starting with Atoms at 09:00. That's heavier than usual: want to move something?");
  assert.ok(t.heavy);
  assert.ok(!tomorrowPreview([{ day: d(1), start_min: 600, end_min: 620, title: "A" }], { usual: 20, now }).heavy);
});

test("Quiet Mode and rest days last one day; Reset's three choices", () => {
  assert.ok(isToday(d(0), now) && !isToday(d(-1), now) && !isToday(null, now));
  assert.deepEqual(RESET.map((r) => r.label), ["I need 2 minutes", "I need to vent", "I need to do nothing"]);
  assert.equal(RESET[2].line, "That's allowed. Come back when you're ready.");
  assert.match(RESET[1].line, /isn't saved/);
});

test("the vent box is never stored or sent", async () => {
  const src = await readFile(new URL("../kit/app/daily-views.js", import.meta.url), "utf8");
  const vent = src.slice(src.indexOf('id === "vent"'), src.indexOf("} else body.innerHTML"));
  assert.doesNotMatch(vent, /localStorage|write\(|store\.|fetch|event\(/);
});

test("replan: silent when the day stays within the learner's time, asked when it would be longer, never past 125%", () => {
  const today = d(0), y = d(-1);
  const busy = Array.from({ length: 7 }, (_, k) => ({ id: `t${k}`, day: d(k), start_min: 7 * 60, end_min: 7 * 60 + 15, title: "Own", cal: "study" }));
  const missed = { id: "m", day: y, start_min: 9 * 60, end_min: 9 * 60 + 10, title: "Cells", cal: "study", auto: true };
  const quiet = reschedule({ blocks: [missed], minutes: 20, now });
  assert.equal(quiet.moves.length, 1); assert.ok(quiet.moves[0].silent); assert.equal(quiet.asks.length, 0);
  const asked = reschedule({ blocks: [missed, ...busy], minutes: 20, now });
  assert.equal(asked.moves.length, 0);
  assert.equal(asked.asks.length, 1);
  assert.equal(asked.asks[0].to.day, today);
  assert.match(asked.asks[0].line, /^You missed Cells on Monday\. To stay on track, today would be 25 minutes instead of 15\. Want to do that, or leave it for later\?$/);
  const big = reschedule({ blocks: [{ ...missed, end_min: 9 * 60 + 20 }, ...busy], minutes: 20, now });
  assert.equal(big.asks.length + big.moves.length, 0, "never past 125%");
  assert.equal(big.unplaced.length, 1);
});

test("the haptic language: twelve moments, four profiles, silent is silent", () => {
  assert.deepEqual(Object.keys(MOMENTS).sort(), ["complete", "correct", "home", "incorrect", "milestone", "pop", "props", "restart", "saved", "start", "swipe", "winddown"]);
  assert.deepEqual(Object.keys(PROFILES), ["soft", "crisp", "warm", "silent"]);
  assert.deepEqual(patternOf("complete", "crisp"), [12, 60, 12, 60, 18]);
  const sum = (p) => [].concat(p || []).filter((_, i) => i % 2 === 0).reduce((a, b) => a + b, 0);
  assert.ok(sum(patternOf("correct", "soft")) < sum(patternOf("correct", "crisp")) && sum(patternOf("correct", "crisp")) < sum(patternOf("correct", "warm")));
  assert.ok(!sum(patternOf("correct", "silent")));
  assert.deepEqual(patternOf("success", "crisp"), patternOf("correct", "crisp"), "old names still work");
});
