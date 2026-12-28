import test from "node:test";
import assert from "node:assert/strict";
import { ranks, rankColours, newRanks, snapshot, tierOf, workoutsThisWeek, weekStart, strength30, weightGoal, TIERS } from "../kit/sport/ranks.js";

const AT = Date.parse("2026-10-31T12:00:00Z");   // a Saturday
const dayStr = (back) => new Date(AT - back * 864e5).toISOString().slice(0, 10);
const steady = (exercise, perWeekSets, weeks = 6) => {
  const w = [];
  for (let d = 0; d < weeks * 7; d++) if (d % 7 === 0 || d % 7 === 3) w.push({ id: `${exercise}${d}`, date: dayStr(d), sets: Array(perWeekSets / 2).fill({ exercise, reps: 8, load_kg: 80, rpe: 9 }) });
  return w;
};

test("tier thresholds", () => {
  assert.equal(tierOf(0).name, "Unranked");
  assert.equal(tierOf(0.99).name, "Unranked");
  assert.equal(tierOf(1).name, "Novice");
  assert.equal(tierOf(6).name, "Intermediate");
  assert.equal(tierOf(12).name, "Advanced");
  assert.equal(tierOf(25).name, "Elite");
});

test("no training means every muscle is unranked and nothing is painted", () => {
  const r = ranks([], AT);
  assert.ok(Object.values(r).every((x) => x.tier.id === 0));
  assert.deepEqual(rankColours(r), {});
  assert.deepEqual(newRanks(r, {}), []);
});

test("steady bench pressing ranks the chest, paints both sides, and leaves the legs unranked", () => {
  const r = ranks(steady("bench_press", 12), AT);
  assert.ok(r.chest_muscles.tier.id >= 2, `chest is ${r.chest_muscles.tier.name} at ${r.chest_muscles.weekly}`);
  assert.equal(r.quadriceps.tier.id, 0);
  const c = rankColours(r);
  assert.ok(c.chest_muscles_l && c.chest_muscles_r && !c.quadriceps_l);
  assert.deepEqual(c.chest_muscles_l.rgb, r.chest_muscles.tier.rgb);
});

test("new ranks are the ones above what was last seen, highest first, and clear once seen", () => {
  const r = ranks(steady("bench_press", 12), AT);
  const fresh = newRanks(r, {});
  assert.ok(fresh.length >= 1 && fresh[0].tier.id >= fresh.at(-1).tier.id);
  assert.deepEqual(newRanks(r, snapshot(r)), []);
  assert.equal(newRanks(r, { chest_muscles: 4 }).some((x) => x.muscle === "chest_muscles"), false);
});

test("workouts this week count distinct days from Monday", () => {
  assert.equal(new Date(weekStart(AT)).getDay(), 1);
  const mon = new Date(weekStart(AT)), key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const lastWeek = new Date(mon.getTime() - 864e5);
  const ws = [{ date: key(mon), sets: [] }, { date: key(mon), sets: [] }, { date: key(lastWeek), sets: [] }];
  const w = workoutsThisWeek(ws, 3, AT);
  assert.equal(w.done, 1); assert.equal(w.target, 3);
  assert.equal(workoutsThisWeek([], 0, AT).target, 3);
});

test("strength over 30 days compares estimated 1RM with the 30 days before", () => {
  const ws = [
    { date: dayStr(45), sets: [{ exercise: "bench_press", reps: 5, load_kg: 80 }] },
    { date: dayStr(5), sets: [{ exercise: "bench_press", reps: 5, load_kg: 88 }, { exercise: "back_squat", reps: 5, load_kg: 100 }] },
  ];
  const s = strength30(ws, AT);
  assert.equal(s.exercises.length, 1);
  assert.ok(Math.abs(s.change - 0.1) < 1e-9, `got ${s.change}`);
  assert.equal(strength30([], AT).change, null);
  assert.equal(strength30([ws[1]], AT).change, null);
});

test("weight goal progress runs from the first weigh-in to the goal, in either direction", () => {
  let g = weightGoal({ goal: 60, log: [{ d: "2026-09-01", kg: 70 }, { d: "2026-10-30", kg: 64 }] });
  assert.equal(g.kg, 64); assert.ok(Math.abs(g.progress - 0.6) < 1e-9);
  g = weightGoal({ goal: 80, log: [{ d: "2026-09-01", kg: 70 }, { d: "2026-10-30", kg: 75 }] });
  assert.ok(Math.abs(g.progress - 0.5) < 1e-9);
  assert.equal(weightGoal({ log: [{ d: "2026-10-30", kg: 64 }] }).progress, null);
  assert.equal(weightGoal({}).kg, null);
  g = weightGoal({ goal: 60, log: [{ d: "2026-09-01", kg: 70 }, { d: "2026-10-30", kg: 72 }] });
  assert.equal(g.progress, 0);
  assert.equal(TIERS.length, 5);
});
