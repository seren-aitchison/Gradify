import { test } from "node:test";
import assert from "node:assert/strict";
import { weekReview, dayEffort, effortLevel } from "../kit/game/rhythm.js";

const wk = ["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"];
const days = (on) => wk.map((d, i) => ({ d, done: on[i] || 0, total: 2 }));
const kind = (line) => { assert.ok(line.length <= 85, `too long: ${line}`); assert.doesNotMatch(line, /miss|fail|broke|lost|behind/i); };

test("dayEffort matches the year's Effort shading: 40% in, 40% focus (full at 90), 20% a finished block; nothing in is rest", () => {
  assert.equal(dayEffort({ done: 0, total: 2, min: 200, ok: true }), 0);
  assert.equal(dayEffort({ done: 2, total: 2, min: 90, ok: true }), 1);
  assert.ok(Math.abs(dayEffort({ done: 1, total: 2, min: 45 }) - 0.4) < 1e-9);
  assert.deepEqual([0, 0.01, 0.25, 0.26, 0.5, 0.76, 1].map(effortLevel), [0, 1, 1, 2, 2, 4, 4]);
});

test("a steady week: days, check-ins, focus minutes and finished blocks add up; one kind line; a 25m block next", () => {
  const focus = new Map([["2026-12-01", { min: 50, ok: true, blocks: 2 }], ["2026-12-03", { min: 25, ok: true, blocks: 1 }], ["2026-12-04", { min: 10, ok: false, blocks: 0 }]]);
  const r = weekReview(days([2, 1, 2, 2, 1, 0, 2]), { focus });
  assert.equal(r.daysIn, 6); assert.equal(r.checkins, 10); assert.equal(r.focusMin, 85); assert.equal(r.blocks, 3);
  assert.equal(r.comebacks.length, 0); assert.match(r.line, /3 focus blocks finished as planned/); kind(r.line);
  assert.deepEqual(r.cta, { mins: 25, label: "Start a 25m block" }); assert.equal(r.light, false);
  assert.equal(r.rows[5].lvl, 0); assert.ok(r.effort > 0 && r.effort <= 100);
});

test("comebacks lead the line, only on days with something in; a comeback week starts easy", () => {
  const r = weekReview(days([0, 0, 0, 1, 1, 0, 0]), { focus: new Map([["2026-12-03", { min: 20, ok: true, blocks: 1 }]]), back: new Set(["2026-12-03", "2026-12-06"]) });
  assert.deepEqual(r.comebacks, ["2026-12-03"]); assert.match(r.line, /^Coming back on Thursday with 20 minutes/); kind(r.line);
  assert.equal(r.light, true); assert.equal(r.cta.mins, 10);
});

test("quiet and in-between weeks stay kind; zero focus and zero comebacks are fine", () => {
  const none = weekReview(days([0, 0, 0, 0, 0, 0, 0]));
  assert.equal(none.daysIn, 0); assert.equal(none.focusMin, 0); assert.equal(none.effort, 0); assert.match(none.line, /pick back up/); kind(none.line);
  const base = weekReview(days([1, 1, 1, 1, 1, 0, 0])); assert.match(base.line, /In dots 5 of 7 days/); kind(base.line);
  const deep = weekReview(days([1, 0, 0, 1, 0, 0, 0]), { focus: new Map([["2026-12-03", { min: 70, ok: false, blocks: 0 }]]) }); assert.match(deep.line, /^Thursday was your deepest day: 70 minutes/); kind(deep.line);
  const small = weekReview(days([1, 0, 0, 0, 0, 0, 0])); assert.match(small.line, /Small weeks still count/); kind(small.line);
  const part = weekReview(days([1, 1]).slice(0, 2)); assert.equal(part.rows.length, 2);
});

test("the card: wired in, Sunday and Monday morning, hideable for the week, from ⌘K; 12px buttons, pill tags", async () => {
  const fs = await import("node:fs");
  const dv = fs.readFileSync(new URL("../kit/game/dots-view.js", import.meta.url), "utf8");
  assert.match(dv, /\["review", reviewHtml\(\)\]/); assert.match(dv, /data-wrevx/); assert.match(dv, /data-wrgo/); assert.match(dv, /add\("Week in review"/);
  assert.match(dv, /filter\(\(x\) => !x\.tracker\.sensitive\)/);
  const css = fs.readFileSync(new URL("../kit/styles/game.css", import.meta.url), "utf8");
  assert.match(css, /\.dt-wract \.dt-btn \{ border-radius: 12px; min-height: 40px/); assert.match(css, /\.dt-wrpill \{[^}]*border-radius: 999px/);
});
