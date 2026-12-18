import test from "node:test";
import assert from "node:assert/strict";
import { athleteRank, xpOf, levelOf, totals, streakWeeks, records, weeklyVolume, muscleWeekly, neglected, imbalances, weightTrend, LADDER } from "../kit/sport/stats.js";
import { readiness, todaysPlan, suggestLoad, insights, answer, programme, equipmentOf, KITS } from "../kit/sport/coach.js";
import { bmr, targets, dayTotals, remaining, recentFoods, suggestFromHistory, waterTarget, ageOf } from "../kit/sport/nutrition.js";
import { growth } from "../kit/sport/ranks.js";
import { EXERCISES } from "../kit/sport/exercises.js";

const AT = Date.parse("2026-10-31T12:00:00Z");   // a Saturday
const dstr = (back) => new Date(AT - back * 864e5).toISOString().slice(0, 10);
const sets = (exercise, n, reps, kg, extra = {}) => Array(n).fill({ exercise, reps, load_kg: kg, rpe: 8, ...extra });
const W = (back, ss, extra = {}) => ({ id: `w${back}${ss[0]?.exercise}`, date: dstr(back), sets: ss, ...extra });

test("every exercise has an equipment kind, and each kit has exercises for every major group", () => {
  for (const id of Object.keys(EXERCISES)) assert.ok(["barbell", "dumbbell", "machine", "cable", "bodyweight"].includes(equipmentOf(id)), id);
  for (const [kit, kinds] of Object.entries(KITS)) assert.ok(Object.keys(EXERCISES).some((id) => kinds.includes(equipmentOf(id))), kit);
});

test("the athlete ladder follows the number of workouts", () => {
  assert.equal(athleteRank(0).rank, "Unranked");
  assert.equal(athleteRank(1).rank, "Beginner");
  assert.equal(athleteRank(10).rank, "Bronze");
  assert.equal(athleteRank(99).rank, "Silver");
  assert.equal(athleteRank(1000).rank, "Legendary");
  assert.equal(athleteRank(1000).next, null);
  assert.equal(athleteRank(5).toNext, 5);
  assert.equal(LADDER.length, 7);
});

test("XP and levels rise with workouts and sets", () => {
  const ws = [W(1, sets("bench_press", 4, 8, 60)), W(3, sets("back_squat", 5, 5, 100))];
  assert.equal(xpOf(ws), 2 * 15 + 9);
  assert.equal(levelOf(0).level, 1);
  assert.equal(levelOf(25).level, 2);
  assert.ok(levelOf(60).progress >= 0 && levelOf(60).progress < 1);
});

test("totals add up volume, sets and (only when recorded) time", () => {
  const t = totals([W(1, sets("bench_press", 3, 10, 50), { minutes: 50 }), W(2, sets("back_squat", 2, 5, 100))]);
  assert.equal(t.volumeKg, 3 * 10 * 50 + 2 * 5 * 100);
  assert.equal(t.sets, 5); assert.equal(t.workouts, 2); assert.equal(t.minutes, 50);
  assert.equal(totals([W(1, sets("bench_press", 1, 5, 50))]).minutes, null);
  assert.equal(totals([]).first, null);
});

test("streak counts consecutive weeks and doesn't break on a week still in progress", () => {
  // AT is Saturday; train on a day in each of the last 3 full weeks, nothing yet this week (Mon-Sat)
  const ws = [8, 15, 22].map((b) => W(b, sets("bench_press", 3, 8, 50)));
  assert.equal(streakWeeks(ws, 1, AT), 3);
  assert.equal(streakWeeks([], 1, AT), 0);
  assert.equal(streakWeeks([W(30, sets("bench_press", 1, 8, 50))], 1, AT), 0);
});

test("personal records are recent bests that beat everything before", () => {
  const ws = [W(40, sets("bench_press", 1, 5, 80)), W(20, sets("bench_press", 1, 5, 85)), W(3, sets("bench_press", 1, 5, 90)), W(2, sets("back_squat", 1, 5, 100))];
  const r = records(ws, AT, 14);
  assert.equal(r.recent.length, 1); assert.equal(r.recent[0].id, "bench_press"); assert.equal(r.recent[0].date, dstr(3));
  assert.ok(r.recent[0].value > r.recent[0].prev);
  assert.ok(r.best.back_squat && r.best.bench_press);
});

test("weekly volume fills the last N weeks, oldest first", () => {
  const v = weeklyVolume([W(1, sets("bench_press", 4, 8, 50)), W(9, sets("bench_press", 2, 8, 50))], AT, 4);
  assert.equal(v.length, 4); assert.equal(v.at(-1).sets, 4); assert.equal(v.at(-2).sets, 2);
  assert.ok(v[0].start < v[3].start);
});

test("neglected muscles need enough history, then list the lowest-volume major groups", () => {
  assert.deepEqual(neglected([W(1, sets("bench_press", 4, 8, 60))], AT), []);
  const ws = [1, 3, 5, 8].map((b) => W(b, sets("bench_press", 5, 8, 60)));
  const n = neglected(ws, AT);
  assert.ok(n.length > 0 && n.some((x) => x.muscle === "quadriceps") && !n.some((x) => x.muscle === "chest_muscles"));
  assert.ok(n[0].weekly <= n.at(-1).weekly);
});

test("left/right imbalance only appears from one-sided work", () => {
  const even = [1, 3, 5].map((b) => W(b, sets("back_squat", 5, 5, 100)));
  assert.deepEqual(imbalances(even, AT), []);
  const lopsided = [1, 3, 5].map((b) => W(b, sets("lunge", 6, 8, 20, { side: "l" })));
  const im = imbalances(lopsided, AT);
  assert.ok(im.some((x) => x.muscle === "quadriceps" && x.stronger === "left"));
});

test("weight trend smooths day-to-day noise and reports a weekly rate", () => {
  assert.equal(weightTrend([]).trend, null);
  const log = [["2026-10-01", 70], ["2026-10-08", 69.5], ["2026-10-15", 69], ["2026-10-22", 68.5], ["2026-10-29", 68]].map(([d, kg]) => ({ d, kg }));
  const t = weightTrend(log);
  assert.ok(t.trend > 68 && t.trend < 70); assert.ok(t.perWeek < 0 && t.perWeek > -0.8, `rate ${t.perWeek}`);
  assert.equal(weightTrend([{ d: "2026-10-29", kg: 68 }]).perWeek, null);
});

test("readiness drops with heavy recent load and with a poor night, and says how it was got", () => {
  const rested = readiness([], [], {}, AT), loaded = readiness([0, 1].map((b) => W(b, sets("back_squat", 12, 5, 120, { rpe: 10 }))), [], {}, AT);
  assert.equal(rested.score, 100); assert.ok(loaded.score < rested.score);
  const tired = readiness([], [], { sleep_h: 5, fatigue: 5 }, AT);
  assert.ok(tired.score < 80 && tired.hasInputs && tired.basis.length === 3 && tired.estimated);
  assert.ok(readiness([], [], {}, AT).label.length > 0);
});

test("working-weight suggestions come from the learner's own recent best, and are absent without history", () => {
  assert.equal(suggestLoad([], "bench_press", 8, AT), null);
  const s = suggestLoad([W(5, sets("bench_press", 3, 8, 80))], "bench_press", 8, AT);
  assert.ok(s.kg > 60 && s.kg <= 85 && s.kg % 2.5 === 0, `kg ${s.kg}`);
  assert.equal(suggestLoad([W(100, sets("bench_press", 3, 8, 80))], "bench_press", 8, AT), null);
});

test("today's session targets the least-trained rested muscles and respects equipment and time", () => {
  const upperOnly = [1, 3, 5, 8].map((b) => W(b, [...sets("bench_press", 4, 8, 70), ...sets("barbell_row", 4, 8, 60)]));
  const p = todaysPlan(upperOnly, { minutes: 45, kit: "gym", at: AT });
  assert.equal(p.rest, false); assert.equal(p.day, "lower");
  assert.ok(p.exercises.length >= 4 && p.exercises.length <= 6);
  const bw = todaysPlan(upperOnly, { minutes: 30, kit: "bodyweight", at: AT });
  assert.ok(bw.exercises.every((e) => e.equipment === "bodyweight"));
  const short = todaysPlan(upperOnly, { minutes: 20, kit: "gym", at: AT }), long = todaysPlan(upperOnly, { minutes: 80, kit: "gym", at: AT });
  assert.ok(short.exercises.length < long.exercises.length);
  const g = todaysPlan(upperOnly, { focus: "gluteal", minutes: 45, at: AT });
  assert.match(g.title, /glutes focus/);
  assert.ok(g.exercises.some((e) => EXERCISES[e.id].muscles.gluteal >= 0.5));
});

test("with no history the plan still works and gives no made-up weights", () => {
  const p = todaysPlan([], { minutes: 45, at: AT });
  assert.ok(p && p.exercises.length >= 3);
  assert.ok(p.exercises.every((e) => e.kg === null));
});

test("insights are empty with little history, then flag stalls, gaps and progress with their numbers", () => {
  assert.deepEqual(insights([W(1, sets("bench_press", 3, 8, 60))], [], AT), []);
  const stalled = [3, 8, 12, 17, 21, 26, 31, 38, 45].map((b) => W(b, sets("bench_press", 4, 5, 80)));
  const ins = insights(stalled, [], AT);
  assert.ok(ins.some((i) => i.kind === "stalled" && /Bench press/.test(i.text) && /four weeks/.test(i.text)));
  assert.ok(ins.some((i) => i.kind === "low"));
  const rising = [W(3, sets("bench_press", 4, 5, 90)), W(10, sets("bench_press", 4, 5, 88)), W(15, sets("bench_press", 4, 5, 87)), W(40, sets("bench_press", 4, 5, 75)), W(45, sets("bench_press", 4, 5, 75))];
  assert.ok(insights(rising, [], AT).some((i) => i.kind === "progress" && /up \d+%/.test(i.text)));
  for (const i of ins) assert.ok(["calculated", "estimated"].includes(i.basis));
});

test("questions are answered from the data, or declined honestly", () => {
  const few = answer("Why has my glute growth stalled?", { workouts: [W(1, sets("bench_press", 3, 8, 60))], at: AT });
  assert.equal(few.basis, "none"); assert.match(few.lines[0], /at least three/);
  const ws = [1, 3, 5, 8, 12].map((b) => W(b, [...sets("bench_press", 4, 8, 70), ...sets("lunge", 3, 8, 20, { side: "l" })]));
  const g = answer("Am I training my glutes enough?", { workouts: ws, at: AT });
  assert.match(g.lines[0], /Glutes: [\d.]+ hard sets a week/); assert.equal(g.basis, "calculated");
  const today = answer("What should I train today?", { workouts: ws, at: AT });
  assert.ok(today.plan && today.lines[0].length > 10);
  const thirty = answer("I've only got 30 minutes. What should I do?", { workouts: ws, at: AT });
  assert.equal(thirty.plan.minutes, 30);
  assert.equal(answer("Is creatine worth it?", { workouts: ws, at: AT }), null);
  assert.ok(answer("Am I progressing at the rate I should be?", { workouts: ws, at: AT }).lines.length >= 2);
});

test("programmes: right number of days, equipment respected, goals shape the plan", () => {
  for (const d of [2, 3, 4, 5, 6]) assert.equal(programme({ days: d }).days.length, d);
  assert.equal(programme({ days: 9 }).days.length, 6); assert.equal(programme({ days: 0 }).days.length, 2);
  const bw = programme({ days: 3, kit: "bodyweight" });
  assert.ok(bw.days.every((d) => d.exercises.every((e) => e.equipment === "bodyweight")));
  const gl = programme({ goal: "glutes", days: 3 });
  assert.ok(gl.days.filter((d) => d.exercises.some((e) => EXERCISES[e.id].muscles.gluteal >= 0.8)).length >= 2);
  assert.equal(programme({ goal: "nope" }).goalName, "Build muscle");
});

test("nutrition targets: Mifflin–St Jeor, goal adjustments, protein by body weight, missing inputs give null", () => {
  assert.equal(Math.round(bmr({ sex: "male", kg: 80, cm: 180, age: 30 })), 1780);
  assert.equal(Math.round(bmr({ sex: "female", kg: 60, cm: 165, age: 25 })), 1345);
  assert.equal(bmr({ sex: "male", kg: 80, cm: 180, age: 12 }), null);
  assert.equal(bmr({ kg: 80, cm: 180, age: 30 }), null);
  const base = { sex: "male", cm: 180, birth: new Date().getFullYear() - 30, activity: "moderate" };
  const lose = targets({ ...base, diet: "lose_fat" }, 80), gain = targets({ ...base, diet: "gain_muscle" }, 80), keep = targets({ ...base, diet: "maintain" }, 80);
  assert.ok(lose.kcal < keep.kcal && keep.kcal < gain.kcal);
  assert.equal(lose.protein, 160); assert.equal(keep.protein, 128);
  assert.ok(Math.abs(lose.protein * 4 + lose.fat * 9 + lose.carbs * 4 - lose.kcal) < 15);
  assert.ok(lose.kcal >= lose.bmr);
  assert.equal(targets({}, 80), null);
  assert.equal(ageOf(2000, new Date("2026-06-01")), 26); assert.equal(ageOf(null), null);
});

test("the food log adds up, shows what's left, and suggests only from foods already logged", () => {
  const log = [{ id: "a", date: "2026-10-31", name: "Oats", kcal: 350, p: 12, c: 60, f: 7 }, { id: "b", date: "2026-10-31", name: "Chicken", kcal: 300, p: 50, c: 0, f: 8 }, { id: "c", date: "2026-10-30", name: "Yoghurt", kcal: 150, p: 20, c: 8, f: 3 }];
  const t = dayTotals(log, "2026-10-31"); assert.deepEqual([t.kcal, t.p, t.n], [650, 62, 2]);
  const tg = { kcal: 2400, protein: 160, fat: 70, carbs: 260 }, left = remaining(tg, t);
  assert.equal(left.kcal, 1750); assert.equal(left.p, 98);
  assert.equal(remaining(null, t), null);
  const rf = recentFoods(log); assert.equal(rf.length, 3); assert.equal(rf[0].name, "Chicken"); assert.equal(rf.at(-1).name, "Yoghurt");
  const sug = suggestFromHistory(rf, left); assert.equal(sug[0].name, "Chicken");
  assert.deepEqual(suggestFromHistory(rf, { kcal: 100, p: 5 }), []);
  assert.equal(waterTarget(70), 2300); assert.equal(waterTarget(null), 2000);
});

import { badges } from "../kit/sport/stats.js";
import { goalCheck, programmeRequest } from "../kit/sport/coach.js";
test("badges are earned from the log, and an empty log earns none", () => {
  assert.ok(badges([], AT).every((b) => !b.earned));
  const ws = Array.from({ length: 11 }, (_, i) => W(i * 3 + 1, sets("bench_press", 4, 8, 60)));
  const b = Object.fromEntries(badges(ws, AT).map((x) => [x.id, x.earned]));
  assert.equal(b.first, true); assert.equal(b.ten, true); assert.equal(b.week12, false);
});
test("goal checks name their numbers and flag whether training matches the goal", () => {
  const gl = [1, 3, 5, 8].map((b) => W(b, [...sets("hip_thrust", 5, 8, 100), ...sets("back_squat", 4, 6, 100)]));
  const c = goalCheck("glutes", gl, { at: AT });
  assert.ok(c.length >= 3 && c.every((x) => x.label && x.target !== undefined));
  assert.equal(c.find((x) => /Glutes: hard sets/.test(x.label)).ok, true);
  assert.equal(goalCheck("glutes", [W(1, sets("bench_press", 3, 8, 60))], { at: AT })[0].ok, false);
  assert.ok(goalCheck("nonsense", gl, { at: AT }).length > 0);
  const fl = goalCheck("fat_loss", gl, { weight: { perWeek: -0.5 }, at: AT });
  assert.equal(fl[0].ok, true);
});
test("programme requests are recognised in questions", () => {
  assert.deepEqual(programmeRequest("Can you redesign my programme for better shoulder development?"), { goal: "shoulders", days: 4 });
  assert.deepEqual(programmeRequest("build me a 5 day plan to get stronger"), { goal: "strength", days: 5 });
  assert.equal(programmeRequest("What should I train today?"), null);
});

test("growth is cumulative, per muscle, and saturates below 1", () => {
  assert.deepEqual(growth([]), {});
  const few = growth([W(1, sets("bench_press", 3, 8, 60))]), many = growth(Array.from({ length: 40 }, (_, i) => W(i + 1, sets("bench_press", 4, 8, 60))));
  const k = Object.keys(few).find((x) => x.startsWith("chest_muscles"));
  assert.ok(k && few[k] > 0 && few[k] < many[k] && many[k] < 1);
  assert.equal(growth([W(1, sets("bench_press", 3, 8, 60))])[k], growth([W(300, sets("bench_press", 3, 8, 60))])[k]);   // old training still counts
  assert.equal(few["calf_l"], undefined);
});
