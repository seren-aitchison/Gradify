import { test } from "node:test";
import assert from "node:assert/strict";
import { parseTempo, tutSeconds, phaseAt, setRecord, summary } from "../kit/sport/tempo.js";

test("a tempo is four whole numbers; bad ones are refused", () => {
  assert.deepEqual(parseTempo("3-1-1-0"), [3, 1, 1, 0]); assert.deepEqual(parseTempo("4 0 2 0"), [4, 0, 2, 0]);
  for (const bad of ["3-1-1", "a-b-c-d", "0-1-0-1", "11-0-1-0", "", null]) assert.equal(parseTempo(bad), null, String(bad));
});
test("time under tension counts every second of every rep", () => { assert.equal(tutSeconds("3-1-1-0", 10), 50); assert.equal(tutSeconds("bad", 10), 0); assert.equal(tutSeconds("2-0-2-0", 0), 0); });
test("the timer knows the phase and the rep at any second, and skips a zero phase", () => {
  assert.deepEqual(phaseAt("3-1-1-0", 2, 0), { done: false, rep: 1, phase: "Lower", left: 3 });
  assert.deepEqual(phaseAt("3-1-1-0", 2, 3), { done: false, rep: 1, phase: "Pause", left: 1 });
  assert.deepEqual(phaseAt("3-1-1-0", 2, 4), { done: false, rep: 1, phase: "Lift", left: 1 });
  assert.deepEqual(phaseAt("3-1-1-0", 2, 5), { done: false, rep: 2, phase: "Lower", left: 3 });
  assert.equal(phaseAt("3-1-1-0", 2, 10).done, true); assert.equal(phaseAt("x", 2, 1), null);
});
test("sets are kept with their time under tension, and this week's summary uses only this week", () => {
  const now = Date.now(), a = setRecord({ tempo: "3-1-1-0", reps: 8, rom: "full", at: now }), b = setRecord({ tempo: "3-1-1-0", reps: 10, rom: "partial", at: now - 2 * 864e5 }), old = setRecord({ tempo: "3-1-1-0", reps: 10, at: now - 30 * 864e5 });
  assert.equal(a.tut, 40); assert.equal(setRecord({ tempo: "2-0-2-0", reps: 5, rom: "nonsense" }).rom, null);
  assert.deepEqual(summary([a, b, old], { now }), { sets: 2, avgTut: 45, fullShare: 50 }); assert.deepEqual(summary([], { now }), { sets: 0, avgTut: 0, fullShare: null });
});
