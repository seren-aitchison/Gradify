// The dots board as a collection (kit/game/collect.js): archetypes wait for enough days and never count private
// trackers, dust stops at 38%, comebacks need a real gap, trophies know how close they are, ghosts race any window.
import { test } from "node:test";
import assert from "node:assert/strict";
import { archetype, restState, comebacksOf, rarityOf, closeLine, windowRace, bestWindow, ghostWindow, raceLine, REST_MAX, milestoneDays, bounceBack, dotStyleOf, lineupWeek } from "../kit/game/collect.js";
import { themeFor, SURFACES, BOARD_THEMES, rampFor, PALETTE } from "../kit/game/dots.js";

const NOW = new Date(2026, 11, 6, 12).getTime(), DAY = 864e5;
const key = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const ago = (i) => key(NOW - i * DAY);
const days = (list) => new Map(list.map((i) => [ago(i), 1]));
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, k) => a + k);

test("archetype: warming up first, then a shape; private trackers never count", () => {
  const w = archetype([{ tracker: { id: "workout", name: "Workout" }, values: days(range(0, 12)) }], { now: NOW });
  assert.equal(w.key, "warming"); assert.equal(w.need, 1);
  assert.equal(archetype([{ tracker: { id: "mood", name: "Mood", sensitive: true }, values: days(range(0, 60)) }], { now: NOW }).key, "warming", "Rate my day never counts");
  const T = (id, name, n) => ({ tracker: { id, name }, values: days(range(0, n - 1)) });
  assert.equal(archetype([T("workout", "Workout", 40), T("water", "Water", 40)], { now: NOW }).key, "anchor");
  assert.equal(archetype([T("hours", "Study", 60), T("c:g", "Guitar", 30)], { now: NOW }).key, "craft");
  assert.equal(archetype([T("hours", "Study", 30), T("c:g", "Guitar", 30), T("workout", "Workout", 30), T("c:r", "Read", 30)], { now: NOW }).key, "polymath");
  assert.equal(archetype([T("hours", "Study", 30), T("c:g", "Guitar", 30), T("workout", "Workout", 30)], { now: NOW }).key, "explorer");
  assert.equal(archetype([T("hours", "Study", 80), T("c:g", "Guitar", 3), T("workout", "Workout", 3), T("c:r", "Read", 3)], { now: NOW }).key, "craft", "a few stray days aren't part of the shape");
});

test("dust: from two missed days, never past 38%, nothing for a habit never started", () => {
  assert.deepEqual(restState(days([0]), { now: NOW }), { gap: 0, fade: 0, last: ago(0) });
  assert.equal(restState(days([1]), { now: NOW }).fade, 0, "yesterday: today isn't over");
  assert.equal(restState(days([2]), { now: NOW }).gap, 1); assert.equal(restState(days([2]), { now: NOW }).fade, 0);
  const r3 = restState(days([3]), { now: NOW }); assert.equal(r3.gap, 2); assert.ok(r3.fade > 0 && r3.fade < REST_MAX);
  assert.equal(restState(days([7]), { now: NOW }).fade, REST_MAX);
  assert.equal(restState(days([60]), { now: NOW }).fade, REST_MAX, "capped");
  assert.equal(restState(new Map(), { now: NOW }).fade, 0);
});

test("comebacks: only after two or more days away", () => {
  assert.deepEqual(comebacksOf(days([10, 5, 4, 1]), { now: NOW }), [ago(5), ago(1)]);
  assert.deepEqual(comebacksOf(days([3, 1]), { now: NOW }), [], "one day off isn't a comeback");
});

test("trophies: rarity, and what's left when it's close", () => {
  assert.equal(rarityOf("streak30"), "epic"); assert.equal(rarityOf("comeback"), "comeback"); assert.equal(rarityOf("nope"), "common");
  assert.equal(closeLine({ id: "allround", have: 4, goal: 5 }), "1 more tracker");
  assert.equal(closeLine({ id: "streak7", have: 5, goal: 7 }), "2 more days");
  assert.equal(closeLine({ id: "comeback", have: 0, goal: 1 }), "1 more comeback");
  assert.equal(closeLine({ id: "dots200", have: 150, goal: 200 }), "", "not close");
  assert.equal(closeLine({ id: "first", have: 1, goal: 1, got: true }), "");
});

test("ghosts: best windows, a range of your own, a race day by day", () => {
  const v = days([...range(40, 46), 0, 2, 4]);   // a full week 40-46 days ago; three of the last seven
  const b = bestWindow(v, 7, { now: NOW });
  assert.deepEqual(b, { from: ago(46), dots: 7 });
  const r = windowRace(v, { from: b.from, n: 7 }, NOW);
  assert.equal(r.mine, 3); assert.equal(r.ghost, 7); assert.equal(raceLine(r, "your best week"), "4 dots behind your best week");
  assert.equal(r.mineDays.length, 7); assert.ok(r.ghostDays.every(Boolean));
  const ahead = windowRace(days(range(0, 6)), { from: ago(46), n: 7 }, NOW);
  assert.equal(raceLine(ahead, "Exam sprint"), "7 dots ahead of Exam sprint");
  // a spark is the day you catch up: ghost [1,0,0], you [0,1,1] → catch up on day 2
  const s = windowRace(days([9, 1, 0]), { from: ago(9), n: 3 }, NOW);
  assert.equal(s.ghost, 1); assert.deepEqual(s.sparks, [false, true, false]);
  assert.deepEqual(ghostWindow(v, { kind: "best7" }, { now: NOW }), { from: ago(46), n: 7, label: "your best week" });
  assert.equal(ghostWindow(v, { kind: "range", from: ago(3), n: 7 }, { now: NOW }), null, "still going: can't race it");
  const g = ghostWindow(v, { kind: "range", from: ago(46), n: 7, label: "  Exam sprint " }, { now: NOW });
  assert.equal(g.label, "Exam sprint");
  assert.match(ghostWindow(v, { kind: "range", from: ago(80), n: 30 }, { now: NOW }).label, / to /, "no name: the dates");
  assert.equal(ghostWindow(new Map(), { kind: "best30" }, { now: NOW }), null);
});

test("milestones: a habit's Level 5 and up, and the 100th day in dots; private trackers never sparkle", () => {
  const year = 2026, first = new Date(year, 0, 1, 12).getTime(), run = (n) => new Map(Array.from({ length: n }, (_, i) => [key(first + i * DAY), 1]));
  const m = milestoneDays([{ tracker: { id: "workout", name: "Workout" }, values: run(60) }, { tracker: { id: "mood", name: "Rate my day", sensitive: true }, values: run(60) }], { year, now: NOW, dotDays: Array.from({ length: 120 }, (_, i) => key(first + i * DAY)) });
  assert.deepEqual(m.get(key(first + 29 * DAY)), ["Workout reached Level 5"], "the 30th day is Level 5");
  assert.equal(m.get(key(first + 49 * DAY))[0], "Workout reached Level 6");
  assert.equal(m.has(key(first + 6 * DAY)), false, "the early levels come too fast to mark");
  assert.ok(m.get(key(first + 99 * DAY)).includes("Your 100th day in dots"));
  assert.ok(![...m.values()].flat().some((x) => x.startsWith("Rate my day")), "private trackers never count");
});

test("bounce-back: off days answered within two days; shields aren't off days; a gap still open doesn't count yet", () => {
  const D = (pattern) => [...pattern].map((c, i) => ({ d: `d${i}`, on: c === "x", shield: c === "s", future: false }));
  assert.deepEqual(bounceBack(D("xx.x..x...x")), { offs: 3, back: 2, rate: 2 / 3, last: "d6" });
  assert.equal(bounceBack(D("..xx")).offs, 0, "before the first dot isn't an off day");
  assert.equal(bounceBack(D("xxs.x")).back, 1, "a shield then a day off: back the next day");
  assert.equal(bounceBack(D("xx...")).offs, 0, "still away: not counted yet");
});

test("dot styles unlock with a habit's level", () => {
  assert.deepEqual([1, 3, 5, 8, 11, 13].map((l) => dotStyleOf(l).tier), [1, 2, 3, 4, 5, 5]);
  assert.equal(dotStyleOf(4).next, "Ringed"); assert.equal(dotStyleOf(4).nextAt, 5); assert.equal(dotStyleOf(12).next, null);
});

test("lineup: starters against their goal of days; a tracker that's gone drops out", () => {
  const week = Array.from({ length: 7 }, (_, i) => `2026-12-0${i + 1}`);
  const vals = { a: new Map([["2026-12-01", 1], ["2026-12-02", 1]]), b: new Map(week.map((d) => [d, 1])) };
  const r = lineupWeek({ core: ["a", "b", "gone"], goals: { a: 2, b: 9 } }, week, (id) => vals[id]);
  assert.equal(r.rows.length, 2); assert.deepEqual(r.rows.map((x) => [x.have, x.goal, x.done]), [[2, 2, true], [7, 7, true]]); assert.equal(r.met, 2);
});

test("rarity: the biggest trophies are Legendary", () => { assert.equal(rarityOf("dots200"), "legendary"); assert.equal(rarityOf("level10"), "legendary"); });

test("themes: every board theme draws every colour; Monochrome is ink, Gold warms the colour", () => {
  for (const k of BOARD_THEMES) { assert.ok(SURFACES[k], k); const th = themeFor(k, "teal"); assert.equal(th.ramp.length, 5); for (const c of th.ramp) assert.match(c, /^#[0-9a-f]{6}$/); }
  assert.equal(themeFor("mono", "rose").hex, themeFor("mono", "teal").hex, "Monochrome draws everything in ink");
  assert.notEqual(themeFor("gold", "teal").hex, themeFor("obsidian", "teal").hex);
  assert.deepEqual(themeFor("obsidian", "teal").ramp, rampFor(PALETTE.teal.hex, true), "Obsidian's ramp is as it was");
});

test("compare: days together, apart and neither, and how much they overlap", async () => {
  const { compareDays, compareLine } = await import("../kit/game/collect.js");
  const A = new Set(["1", "2", "3"]), B = new Set(["2", "3", "4"]);
  const r = compareDays([["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], [null, "4"]], (d) => A.has(d), (d) => B.has(d));
  assert.deepEqual([r.both, r.a, r.b, r.none], [2, 1, 2, 1]); assert.equal(r.overlap, 2 / 5); assert.deepEqual(r.cells[0], { a: true, b: false });
  assert.equal(compareLine(r, "Study", "Sleep"), "Together on 2 days · Study alone 1 · Sleep alone 2");
  assert.equal(compareLine(compareDays([["9", "9"]], () => false, () => false), "a", "b"), "Nothing to lay over each other yet");
});
