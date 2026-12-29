import test from "node:test";
import assert from "node:assert/strict";
import { goalDate, firstWeek, maxRate, RATES } from "../kit/sport/plan.js";

test("goal date: weeks at the chosen pace, rounded up, never faster than 1% of body weight a week", () => {
  const at = Date.UTC(2026, 11, 28), g = goalDate({ kg: 90, goal: 80, rate: 0.5, at });
  assert.deepEqual([g.weeks, g.kgToGo, g.losing, g.rate], [20, 10, true, 0.5]);
  assert.equal(g.date.toISOString().slice(0, 10), "2027-05-17");
  assert.equal(goalDate({ kg: 60, goal: 50, rate: 1, at }).rate, 0.5, "1 kg a week is too fast for 60 kg: capped at 1%, to the nearest 0.25");
  assert.equal(goalDate({ kg: 70, goal: 75, rate: 0.5, at }).losing, false);
  assert.equal(goalDate({ kg: 70, goal: 70 }), null); assert.equal(goalDate({ kg: 70 }), null); assert.equal(goalDate({}), null);
  assert.ok(RATES.every((r) => maxRate(120, true) >= 0.25));
});
test("first week: the right number of workouts, spaced out", () => {
  for (const n of [1, 2, 3, 4, 5, 6]) assert.equal(firstWeek({ perWeek: n }).filter((d) => d.workout).length, n);
  const d = firstWeek({ perWeek: 3, start: new Date(2026, 11, 28) }); assert.deepEqual(d.map((x) => x.workout), [true, false, true, false, true, false, false]);
  assert.equal(firstWeek({ perWeek: 99 }).filter((x) => x.workout).length, 6);
});
