// Progressive overload and deload notes (kit/sport/progression.js): they come only from logged sets, and say what they used.
import test from "node:test";
import assert from "node:assert/strict";
import { nextTargets, deloadCheck } from "../kit/sport/progression.js";
import { recommendations } from "../kit/sport/recommend.js";

const AT = Date.parse("2026-12-20T12:00:00Z"), DAY = 864e5;
const d = (n) => new Date(AT - n * DAY).toISOString().slice(0, 10);
const sets = (n, o) => Array.from({ length: n }, () => ({ ...o }));

test("a comfortable session suggests a small step up, and says what it used", () => {
  const r = nextTargets([{ id: "a", date: d(2), sets: sets(3, { exercise: "bench_press", reps: 8, load_kg: 60, rpe: 7.5 }) }], AT);
  assert.equal(r.length, 1); assert.equal(r[0].id, "next-bench_press");
  assert.match(r[0].title, /try 62\.5 kg/); assert.match(r[0].detail, /3 sets of 8 reps at 60 kg, average RPE 7\.5/);
  assert.equal(r[0].kind, "progression"); assert.equal(r[0].basis, "calculated");
});
test("a session at the limit says hold", () => {
  const r = nextTargets([{ id: "a", date: d(2), sets: sets(3, { exercise: "bench_press", reps: 5, load_kg: 100, rpe: 9.5 }) }], AT);
  assert.match(r[0].title, /hold the load/);
});
test("bodyweight work adds a rep, and the step is bigger for heavy lifts", () => {
  assert.match(nextTargets([{ id: "a", date: d(1), sets: sets(3, { exercise: "pull_up", reps: 8, load_kg: 0, rpe: 7 }) }], AT)[0].title, /aim for 9 reps/);
  assert.match(nextTargets([{ id: "a", date: d(1), sets: sets(3, { exercise: "back_squat", reps: 5, load_kg: 120, rpe: 7 }) }], AT)[0].title, /125 kg/);
});
test("no suggestion without RPE on every set, or with too few sets, or old data", () => {
  assert.deepEqual(nextTargets([{ id: "a", date: d(2), sets: [...sets(2, { exercise: "bench_press", reps: 8, load_kg: 60, rpe: 7 }), { exercise: "bench_press", reps: 8, load_kg: 60 }] }], AT), []);
  assert.deepEqual(nextTargets([{ id: "a", date: d(2), sets: sets(1, { exercise: "bench_press", reps: 8, load_kg: 60, rpe: 7 }) }], AT), []);
  assert.deepEqual(nextTargets([{ id: "a", date: d(40), sets: sets(3, { exercise: "bench_press", reps: 8, load_kg: 60, rpe: 7 }) }], AT), []);
  assert.deepEqual(nextTargets([], AT), []);
});
test("only the latest session of each exercise counts, and at most three notes", () => {
  const ws = [{ id: "old", date: d(9), sets: sets(3, { exercise: "bench_press", reps: 8, load_kg: 50, rpe: 7 }) }, { id: "new", date: d(2), sets: sets(3, { exercise: "bench_press", reps: 8, load_kg: 60, rpe: 7 }) }];
  assert.match(nextTargets(ws, AT)[0].title, /62\.5/);
  const many = [{ id: "m", date: d(1), sets: ["bench_press", "back_squat", "pull_up", "push_up", "dip"].flatMap((exercise) => sets(2, { exercise, reps: 8, load_kg: exercise === "pull_up" || exercise === "push_up" || exercise === "dip" ? 0 : 60, rpe: 7 })) }];
  assert.equal(nextTargets(many, AT).length, 3);
});

const steady = (rpe) => Array.from({ length: 6 }, (_, wk) => ({ id: `w${wk}`, date: d(wk * 7 + 1), sets: sets(6, { exercise: "bench_press", reps: 8, load_kg: 80, rpe }) }));
test("an easier week needs six steady weeks and a sign of strain", () => {
  assert.equal(deloadCheck(steady(7), AT), null, "steady but not strained");
  const r = deloadCheck(steady(9.5), AT);
  assert.equal(r.id, "deload"); assert.match(r.detail, /six weeks/); assert.match(r.detail, /RPE 9\.5/); assert.match(r.detail, /not a diagnosis/);
  assert.equal(deloadCheck(steady(9.5).slice(0, 4), AT), null, "only four weeks");
  assert.equal(deloadCheck(steady(9.5).filter((w) => w.id !== "w2"), AT), null, "a missed week breaks the run");
});
test("recommendations include both, sorted by priority, each citing its basis", () => {
  const r = recommendations({ workouts: steady(9.5) }, AT), ids = r.map((x) => x.id);
  assert.ok(ids.includes("deload")); assert.ok(r.every((x, i) => i === 0 || r[i - 1].priority <= x.priority));
  assert.ok(recommendations({ workouts: [{ id: "a", date: d(2), sets: sets(3, { exercise: "bench_press", reps: 8, load_kg: 60, rpe: 7 }) }] }, AT).some((x) => x.id === "next-bench_press"));
});
