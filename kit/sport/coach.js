// The Fitness coach: readiness, today's session, insights, programmes and answers to questions about the learner's
// own training. Pure functions (no DOM, no storage, no network).
//
// This is rules and arithmetic on what the learner logged, not a language model, so every line can show the numbers
// behind it and nothing is made up. Each result says how it was got: "calculated" (arithmetic on logs) or
// "estimated" (a model on top of logs). With little history the coach says so rather than guessing. It is
// coaching help, not medical advice. Free-form questions it can't answer from the data go to Gradify AI.
import { MUSCLES, EXERCISES, exercisesFor } from "./exercises.js";
import { recovery, e1rm, dayTime } from "./body-intel.js";
import { muscleWeekly, neglected, imbalances, weeklyVolume, records, MAJOR } from "./stats.js";
import { strength30 } from "./ranks.js";

const DAY = 864e5;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const round = (x, step) => Math.round(x / step) * step;

// ---------- equipment ----------
const EQ = {
  barbell: ["back_squat", "front_squat", "deadlift", "romanian_deadlift", "hip_thrust", "bench_press", "incline_bench", "overhead_press", "barbell_row", "skull_crusher"],
  dumbbell: ["goblet_squat", "lunge", "split_squat", "step_up", "dumbbell_press", "lateral_raise", "biceps_curl", "hammer_curl", "farmers_carry", "db_shoulder_press", "db_row", "reverse_fly", "shrug"],
  machine: ["leg_press", "leg_extension", "leg_curl", "calf_raise", "hack_squat", "hip_abduction", "lat_pulldown", "back_extension", "tibialis_raise", "preacher_curl", "neck_curl"],
  cable: ["triceps_pushdown", "cable_row", "face_pull", "crunch", "pallof_press", "external_rotation", "glute_kickback", "cable_fly"],
  bodyweight: ["push_up", "dip", "pull_up", "nordic_curl", "plank", "hanging_leg_raise", "copenhagen"],
};
export const equipmentOf = (id) => Object.entries(EQ).find(([, l]) => l.includes(id))?.[0] || "machine";
export const KITS = { gym: ["barbell", "dumbbell", "machine", "cable", "bodyweight"], dumbbells: ["dumbbell", "bodyweight"], bodyweight: ["bodyweight"] };
export const KIT_NAMES = { gym: "A full gym", dumbbells: "Dumbbells and a bar", bodyweight: "Bodyweight only" };
const allowed = (kit) => (id) => (KITS[kit] || KITS.gym).includes(equipmentOf(id));

// ---------- readiness ----------
/**
 * A 0–100 readiness estimate from recent training load (the fatigue the recovery model carries), plus what the
 * learner reported today if they did: daily = { fatigue?: 1..5, sleep_h?: number }. Returns { score, label, basis }.
 * Estimated: no wearable is read, and sleep counts only if the learner entered it.
 */
export function readiness(workouts, checkins = [], daily = {}, at = Date.now()) {
  const rec = recovery(workouts, checkins, at), muscles = Object.keys(MUSCLES);
  const top = muscles.map((m) => Math.max(...Object.entries(rec).filter(([k]) => k.startsWith(m)).map(([, v]) => v.t))).sort((a, b) => b - a).slice(0, 5);
  const load = top.reduce((a, v) => a + v, 0) / 5;
  let score = 100 - 55 * load; const basis = [`Training load over the last few days: ${Math.round(load * 100)}% of the fatigue scale (calculated)`];
  if (daily.fatigue) { score -= (Number(daily.fatigue) - 1) * 6; basis.push(`You rated your fatigue ${daily.fatigue} out of 5`); }
  if (daily.sleep_h) { const h = Number(daily.sleep_h); score += h < 6 ? -14 : h < 7 ? -6 : h >= 8 ? 4 : 0; basis.push(`You slept ${h} hours`); }
  score = Math.round(clamp(score, 0, 100) / 1) ;
  const label = score >= 75 ? "Ready to push" : score >= 50 ? "Train as planned" : "Take it easier today";
  return { score, label, basis, estimated: true, hasInputs: Boolean(daily.fatigue || daily.sleep_h) };
}

// ---------- today's session ----------
const GROUPS = {
  lower: { name: "Lower body", muscles: ["quadriceps", "hamstrings", "gluteal", "calf"], cats: ["Legs"] },
  push: { name: "Push", muscles: ["chest_muscles", "deltoid", "upper_arm_muscles"], cats: ["Push"] },
  pull: { name: "Pull", muscles: ["back_muscles", "trapezius", "upper_arm_muscles", "deltoid"], cats: ["Pull"] },
};
const TARGET = 12;   // hard sets a week per muscle: the middle of the common 10–20 guidance

function pickExercises(muscles, need, kit, n, { exclude = new Set(), recentIds = new Set() } = {}) {
  const ok = allowed(kit), chosen = [], used = new Map();
  const cands = Object.entries(EXERCISES).filter(([id, x]) => ok(id) && !exclude.has(id) && Object.keys(x.muscles).some((m) => muscles.includes(m) && x.muscles[m] >= 0.5))
    .map(([id, x]) => ({ id, x, score: muscles.reduce((a, m) => a + (x.muscles[m] || 0) * (need[m] ?? 0.5), 0) + (Object.keys(x.muscles).filter((m) => x.muscles[m] >= 0.5).length > 2 ? 0.25 : 0) + (recentIds.has(id) ? 0.05 : 0) }))
    .sort((a, b) => b.score - a.score);
  for (const c of cands) {
    const prime = Object.entries(c.x.muscles).sort((a, b) => b[1] - a[1])[0][0];
    if ((used.get(prime) || 0) >= 2) continue;
    used.set(prime, (used.get(prime) || 0) + 1); chosen.push(c.id); if (chosen.length >= n) break;
  }
  return chosen;
}

/** What to lift: the working weight to suggest for an exercise from the learner's recent best (null with no history). */
export function suggestLoad(workouts, id, reps, at = Date.now()) {
  let best = 0, top = null;
  for (const w of workouts) {
    const t = dayTime(w.date); if (t > at || at - t > 56 * DAY) continue;
    for (const s of w.sets || []) if (s.exercise === id) { const v = e1rm(Number(s.load_kg) || 0, Number(s.reps) || 0); if (v && v > best) { best = v; top = s; } }
  }
  if (!best) return null;
  // the weight that makes `reps` a hard but not maximal set (about 2 reps in reserve), nudged up 2% for progressive overload
  const kg = best / (1 + (reps + 2) / 30) * 1.02;
  return { kg: Math.max(2.5, round(kg, 2.5)), from: Math.round(best), basis: "estimated" };
}

/**
 * Today's session. Picks the day (lower, push or pull) whose muscles are furthest below ~12 hard sets a week and
 * are rested, then 3–8 exercises to fit `minutes` and the equipment. focus = a muscle group to prioritise (a goal).
 * Returns null when there's nothing sensible to say (everything is fatigued: it suggests rest instead).
 */
export function todaysPlan(workouts, { checkins = [], minutes = 45, kit = "gym", focus = null, at = Date.now() } = {}) {
  const mw = muscleWeekly(workouts, at), rec = recovery(workouts, checkins, at);
  const fat = (m) => Math.max(...Object.entries(rec).filter(([k]) => k.startsWith(m)).map(([, v]) => v.t));
  const need = Object.fromEntries(Object.keys(MUSCLES).map((m) => [m, clamp((TARGET - mw[m].weekly) / TARGET) * (1 - fat(m)) + (focus === m ? 0.35 : 0)]));
  const scored = Object.entries(GROUPS).map(([id, g]) => ({ id, g, score: g.muscles.reduce((a, m) => a + need[m], 0) / g.muscles.length }));
  scored.sort((a, b) => b.score - a.score);
  const day = scored[0], worstFatigue = Math.max(...Object.keys(MUSCLES).map(fat));
  if (worstFatigue > 0.8 && day.score < 0.15) return { rest: true, title: "Rest or an easy walk", why: ["Your muscles are still carrying a lot of recent load (calculated from your last sets)."] };
  const n = Math.round(clamp(minutes / 9.5, 3, 8));
  const recentIds = new Set(workouts.slice(0, 3).flatMap((w) => (w.sets || []).map((s) => s.exercise)));
  const ids = pickExercises(day.g.muscles, need, kit, n, { recentIds });
  if (!ids.length) return null;
  const exercises = ids.map((id, i) => {
    const x = EXERCISES[id], compound = Object.values(x.muscles).filter((w) => w >= 0.5).length > 2, reps = compound ? 8 : 12, sets = i === 0 ? 4 : 3;
    const load = x.bodyweight ? null : suggestLoad(workouts, id, reps, at);
    const prime = Object.entries(x.muscles).sort((a, b) => b[1] - a[1])[0][0];
    return { id, name: x.name, equipment: equipmentOf(id), sets, reps, kg: load?.kg ?? null, basis: load ? `from your best of ~${load.from} kg estimated 1RM` : x.bodyweight ? "bodyweight" : "pick a weight that leaves about 2 reps in reserve", why: `${MUSCLES[prime].name}: ${mw[prime].weekly.toFixed(1)} hard sets a week so far` };
  });
  const lowest = day.g.muscles.map((m) => mw[m]).sort((a, b) => a.weekly - b.weekly)[0];
  const title = focus && day.g.muscles.includes(focus) ? `${day.g.name} · ${MUSCLES[focus].name.toLowerCase()} focus` : day.g.name;
  return { rest: false, day: day.id, title, minutes, kit, exercises,
    why: [`${lowest.name} is at ${lowest.weekly.toFixed(1)} hard sets a week against about ${TARGET}, and is rested enough to train.`, `Chosen from your last 4 weeks of logged sets (calculated).`] };
}

// ---------- insights ----------
/**
 * Things worth knowing, from the logs: [{ kind, text, basis }]. kind: "stalled" | "progress" | "low" | "balance" |
 * "load" | "frequency". Empty with fewer than 3 logged workouts: there isn't enough to say.
 */
export function insights(workouts, checkins = [], at = Date.now()) {
  const out = [];
  if (new Set(workouts.map((w) => w.date)).size < 3) return out;
  // per-exercise e1RM, last 28 days against the 28 before
  const win = (from, to) => { const best = {}, days = {}; for (const w of workouts) { const t = dayTime(w.date); if (t <= from || t > to) continue; for (const s of w.sets || []) { const v = e1rm(Number(s.load_kg) || 0, Number(s.reps) || 0); if (!v || !EXERCISES[s.exercise]) continue; best[s.exercise] = Math.max(best[s.exercise] || 0, v); (days[s.exercise] ||= new Set()).add(w.date); } } return { best, days }; };
  const now = win(at - 28 * DAY, at), before = win(at - 56 * DAY, at - 28 * DAY);
  for (const id of Object.keys(now.best)) {
    if (!before.best[id]) continue;
    const ch = now.best[id] / before.best[id] - 1, sessions = now.days[id].size, nm = EXERCISES[id].name;
    if (ch >= 0.03) out.push({ kind: "progress", muscle: Object.entries(EXERCISES[id].muscles).sort((a, b) => b[1] - a[1])[0][0], text: `${nm} is up ${(ch * 100).toFixed(0)}% in estimated 1RM over four weeks (${Math.round(before.best[id])} → ${Math.round(now.best[id])} kg).`, basis: "calculated" });
    else if (ch <= 0.005 && sessions >= 3) out.push({ kind: "stalled", exercise: id, text: `${nm} hasn't moved in four weeks (about ${Math.round(now.best[id])} kg estimated 1RM over ${sessions} sessions). Common causes: too little recovery, too little or too much volume, or the same rep range for too long.`, basis: "calculated" });
  }
  const mw = muscleWeekly(workouts, at);
  for (const x of neglected(workouts, at, 6).slice(0, 3)) out.push({ kind: "low", muscle: x.muscle, text: `${x.name}: ${x.weekly.toFixed(1)} hard sets a week. Common evidence-based guidance is roughly 10–20 for growth.`, basis: "calculated" });
  for (const x of imbalances(workouts, at).slice(0, 2)) out.push({ kind: "balance", muscle: x.muscle, text: `${x.name}: your ${x.stronger} side gets ${Math.round(x.gap * 100)}% more work, from one-sided exercises.`, basis: "calculated" });
  const wv = weeklyVolume(workouts, at, 5), cur = wv.at(-1), prev = wv.slice(0, -1).filter((w) => w.sets);
  if (prev.length >= 2) { const avg = prev.reduce((a, w) => a + w.sets, 0) / prev.length; if (cur.sets > avg * 1.3 && cur.sets - avg >= 8) out.push({ kind: "load", text: `This week's volume (${cur.sets} sets so far) is ${Math.round((cur.sets / avg - 1) * 100)}% above your recent average. If you feel run down, an easier week would help.`, basis: "calculated" }); }
  if (wv.length >= 5 && wv.slice(0, 4).every((w, i, a) => i === 0 || w.sets >= a[i - 1].sets) && wv[3].sets > wv[0].sets * 1.2 && wv[0].sets) out.push({ kind: "load", text: "Your volume has risen four weeks in a row. A lighter week (about 60% of the sets, same weights) is a common way to let that build in.", basis: "estimated" });
  for (const m of MAJOR) if (mw[m].sessions28 > 0 && mw[m].sessions28 < 4) out.push({ kind: "frequency", muscle: m, text: `${mw[m].name} was trained ${mw[m].sessions28} time${mw[m].sessions28 === 1 ? "" : "s"} in four weeks: under once a week.`, basis: "calculated" });
  const order = { stalled: 0, low: 1, balance: 2, load: 3, frequency: 4, progress: 5 };
  return out.sort((a, b) => order[a.kind] - order[b.kind]);
}

// ---------- questions ----------
const WORDS = { glute: "gluteal", bum: "gluteal", butt: "gluteal", chest: "chest_muscles", pec: "chest_muscles", back: "back_muscles", lat: "back_muscles", shoulder: "deltoid", delt: "deltoid", arm: "upper_arm_muscles", bicep: "upper_arm_muscles", tricep: "upper_arm_muscles", quad: "quadriceps", leg: "quadriceps", hamstring: "hamstrings", calf: "calf", calves: "calf", core: "abdominal_muscles", abs: "abdominal_muscles", trap: "trapezius", forearm: "forearm_muscles" };
const muscleIn = (q) => { const k = Object.keys(WORDS).find((w) => q.includes(w)); return k ? WORDS[k] : null; };
const exerciseIn = (q) => Object.entries(EXERCISES).find(([id, x]) => q.includes(x.name.toLowerCase()) || q.includes(id.replace(/_/g, " ")))?.[0] || (/\bsquat/.test(q) ? "back_squat" : /\bbench/.test(q) ? "bench_press" : /\bdeadlift/.test(q) ? "deadlift" : null);
const planLine = (p) => p.rest ? p.title : `${p.title}: ${p.exercises.map((e) => `${e.name} ${e.sets}×${e.reps}${e.kg ? ` at ${e.kg} kg` : ""}`).join(", ")}.`;

/**
 * Answer a question about the learner's own training from their logs. Returns { lines: [string], basis } or null when the
 * question needs something this can't compute (the app then hands it to Gradify AI). ctx: { workouts, checkins, daily, kit, at }.
 */
export function answer(question, ctx) {
  const q = String(question || "").toLowerCase(), at = ctx.at ?? Date.now(), w = ctx.workouts || [];
  const days = new Set(w.map((x) => x.date)).size;
  if (days < 3 && !/today|minutes|\bmin\b/.test(q)) return { lines: ["I need at least three logged workouts before I can say much about your progress. Log a few and ask again.", "Until then I can suggest what to train today."], basis: "none" };
  const mins = /(\d{2,3})\s*(?:min|minute)/.exec(q);
  if (mins || /(what|which).*(train|do|lift)|today/.test(q)) {
    const m = mins ? Math.min(120, Math.max(15, Number(mins[1]))) : ctx.minutes || 45, p = todaysPlan(w, { checkins: ctx.checkins, minutes: m, kit: ctx.kit || "gym", at });
    if (!p) return { lines: ["I couldn't build a session from your equipment. Try a different equipment setting."], basis: "none" };
    return { lines: [planLine(p), ...p.why], basis: "calculated", plan: p };
  }
  if (/deload|rest week|easier week/.test(q)) {
    const r = readiness(w, ctx.checkins, ctx.daily, at), lines = insights(w, ctx.checkins, at).filter((i) => i.kind === "load").map((i) => i.text);
    return { lines: [`Readiness is ${r.score} (${r.label.toLowerCase()}), estimated.`, ...(lines.length ? lines : ["Nothing in your logs says you need a deload yet."])], basis: "estimated" };
  }
  if (/stall|plateau|stuck|weaker|getting weak|not progress|why.*(growth|grow|progress)/.test(q)) {
    const mu = muscleIn(q), ex = exerciseIn(q), all = insights(w, ctx.checkins, at);
    const rel = all.filter((i) => (i.kind === "stalled" || i.kind === "low" || i.kind === "load") && (!mu || i.muscle === mu || (i.exercise && EXERCISES[i.exercise].muscles[mu] >= 0.5)) && (!ex || i.exercise === ex || i.kind !== "stalled"));
    if (mu) { const x = muscleWeekly(w, at)[mu]; rel.unshift({ text: `${x.name}: ${x.weekly.toFixed(1)} hard sets a week, ${x.sessions28} session${x.sessions28 === 1 ? "" : "s"} in four weeks${x.daysSince != null ? `, last trained ${x.daysSince} day${x.daysSince === 1 ? "" : "s"} ago` : ""}.` }); }
    return { lines: rel.length ? rel.map((i) => i.text) : ["Your logs don't show a stall or a gap that explains it. Progress also depends on sleep, food and how hard the sets are, which this can't see yet."], basis: "calculated" };
  }
  if (/enough|neglect|undertrain|under-train|too little|how (much|often)/.test(q) || muscleIn(q)) {
    const mu = muscleIn(q);
    if (mu) { const x = muscleWeekly(w, at)[mu], v = x.weekly >= 10 ? "in the 10–20 range that's commonly advised for growth" : x.weekly >= 6 ? "a little under the 10–20 commonly advised for growth" : "well under the 10–20 commonly advised for growth"; return { lines: [`${x.name}: ${x.weekly.toFixed(1)} hard sets a week, ${v}.`, `${x.sessions28} session${x.sessions28 === 1 ? "" : "s"} in the last four weeks${x.daysSince != null ? `; last trained ${x.daysSince} day${x.daysSince === 1 ? "" : "s"} ago` : ""}.`], basis: "calculated" }; }
    const n = neglected(w, at); return { lines: n.length ? [`Lowest this week: ${n.slice(0, 4).map((x) => `${x.name} (${x.weekly.toFixed(1)} sets)`).join(", ")}.`] : ["Every major muscle group is at 6 or more hard sets a week."], basis: "calculated" };
  }
  if (/rate|progressing|on track|how am i doing|progress/.test(q)) {
    const s = strength30(w, at), r = records(w, at, 30).recent;
    return { lines: [s.change != null ? `Over the last 30 days your estimated one-rep max changed by ${(s.change * 100).toFixed(1)}% on average across ${s.exercises.length} lifts.` : "Not enough overlap yet to compare 30-day strength: log the same lifts in two consecutive months.", r.length ? `${r.length} personal record${r.length === 1 ? "" : "s"} in the last 30 days.` : "No new personal records in the last 30 days."], basis: "calculated" };
  }
  return null;
}

// ---------- programmes ----------
export const GOALS = {
  muscle: { name: "Build muscle", sets: 3, reps: "8–12", note: "Moderate loads, close to failure, 10–20 hard sets a muscle a week." },
  strength: { name: "Get stronger", sets: 4, reps: "3–6", note: "Heavier loads on the big lifts, longer rests." },
  fat_loss: { name: "Lose fat, keep muscle", sets: 3, reps: "8–15", note: "Keep the weights up while you eat less (see Nutrition)." },
  glutes: { name: "Build bigger glutes", sets: 3, reps: "8–15", note: "Extra lower-body days with hip thrusts and hinges.", focus: "gluteal" },
  shoulders: { name: "Wider shoulders", sets: 3, reps: "10–15", note: "Extra lateral and rear delt work through the week.", focus: "deltoid" },
  balanced: { name: "A balanced physique", sets: 3, reps: "8–12", note: "Even volume across the body." },
};
const SPLITS = {
  2: [["Full body A", ["quadriceps", "chest_muscles", "back_muscles", "hamstrings"]], ["Full body B", ["gluteal", "deltoid", "back_muscles", "chest_muscles"]]],
  3: [["Full body A", ["quadriceps", "chest_muscles", "back_muscles"]], ["Full body B", ["hamstrings", "deltoid", "back_muscles", "upper_arm_muscles"]], ["Full body C", ["gluteal", "chest_muscles", "back_muscles", "abdominal_muscles"]]],
  4: [["Upper A", ["chest_muscles", "back_muscles", "deltoid", "upper_arm_muscles"]], ["Lower A", ["quadriceps", "hamstrings", "gluteal", "calf"]], ["Upper B", ["back_muscles", "chest_muscles", "deltoid", "upper_arm_muscles"]], ["Lower B", ["gluteal", "hamstrings", "quadriceps", "abdominal_muscles"]]],
  5: [["Push", ["chest_muscles", "deltoid", "upper_arm_muscles"]], ["Pull", ["back_muscles", "trapezius", "upper_arm_muscles"]], ["Legs", ["quadriceps", "hamstrings", "gluteal", "calf"]], ["Upper", ["chest_muscles", "back_muscles", "deltoid"]], ["Lower", ["gluteal", "hamstrings", "quadriceps", "abdominal_muscles"]]],
  6: [["Push A", ["chest_muscles", "deltoid", "upper_arm_muscles"]], ["Pull A", ["back_muscles", "trapezius", "upper_arm_muscles"]], ["Legs A", ["quadriceps", "hamstrings", "gluteal", "calf"]], ["Push B", ["deltoid", "chest_muscles", "upper_arm_muscles"]], ["Pull B", ["back_muscles", "deltoid", "upper_arm_muscles"]], ["Legs B", ["gluteal", "hamstrings", "quadriceps", "abdominal_muscles"]]],
};
/** A weekly programme for a goal, days a week (2–6) and equipment: { goal, days: [{ name, muscles, exercises: [{ id, name, sets, reps }] }], note } */
export function programme({ goal = "muscle", days = 4, kit = "gym", minutes = 60 } = {}) {
  const g = GOALS[goal] || GOALS.muscle, d = Math.min(6, Math.max(2, Math.round(days))), split = SPLITS[d].map(([name, muscles]) => [name, [...muscles]]);
  if (g.focus && d >= 3) { const i = split.findIndex(([, ms]) => !ms.includes(g.focus)); if (i >= 0 && d < 5) split[i][1].push(g.focus); }
  const per = Math.round(clamp(minutes / 9.5, 3, 8)), need = Object.fromEntries(Object.keys(MUSCLES).map((m) => [m, m === g.focus ? 1 : 0.6]));
  const out = split.map(([name, muscles]) => {
    const m = g.focus && muscles.includes(g.focus) && /lower|legs|full/i.test(name) ? [g.focus, ...muscles.filter((x) => x !== g.focus)] : muscles;
    const ids = pickExercises(m, need, kit, per);
    return { name, muscles: muscles, exercises: ids.map((id, i) => ({ id, name: EXERCISES[id].name, equipment: equipmentOf(id), sets: i === 0 ? g.sets + 1 : g.sets, reps: i === 0 ? g.reps : EXERCISES[id].bodyweight ? "to near failure" : g.reps })) };
  });
  return { goal, goalName: g.name, note: g.note, kit, days: out };
}
export { exercisesFor };

// ---------- is the training aligned with the goal? ----------
/** Measurable checks for a goal, from the logs: [{ label, value, target, ok }]. weight: weightTrend() of the weigh-ins, if any. */
export function goalCheck(goal, workouts, { weight = null, at = Date.now() } = {}) {
  const mw = muscleWeekly(workouts, at), weeks = weeklyVolume(workouts, at, 4), perWeek = weeks.reduce((a, w) => a + w.workouts, 0) / 4, s = strength30(workouts, at);
  const wk = (m) => ({ label: `${MUSCLES[m].name}: hard sets a week`, value: Number(mw[m].weekly.toFixed(1)), target: "10 or more", ok: mw[m].weekly >= 10 });
  const freq = (m) => ({ label: `${MUSCLES[m].name}: sessions a week`, value: Number((mw[m].sessions28 / 4).toFixed(1)), target: "2 or more", ok: mw[m].sessions28 / 4 >= 2 });
  const sess = { label: "Workouts a week (4-week average)", value: Number(perWeek.toFixed(1)), target: "3 or more", ok: perWeek >= 3 };
  const lift = (id) => { const x = records(workouts, at, 36500).best[id]; return { label: `${EXERCISES[id].name}: best estimated 1RM`, value: x ? `${Math.round(x.v)} kg` : "not logged", target: "rising", ok: Boolean(x) }; };
  const out = {
    glutes: [wk("gluteal"), freq("gluteal"), lift("hip_thrust"), lift("back_squat")],
    shoulders: [wk("deltoid"), freq("deltoid"), lift("overhead_press")],
    muscle: [sess, ...["chest_muscles", "back_muscles", "quadriceps"].map(wk)],
    strength: [sess, { label: "Strength over 30 days", value: s.change == null ? "no overlap yet" : `${(s.change * 100).toFixed(1)}%`, target: "not falling", ok: s.change != null && s.change >= 0 }],
    fat_loss: [{ label: "Weight change a week", value: weight?.perWeek == null ? "needs 2+ weigh-ins" : `${weight.perWeek.toFixed(2)} kg`, target: "−0.2 to −1.0 kg", ok: weight?.perWeek != null && weight.perWeek <= -0.2 && weight.perWeek >= -1 }, { label: "Strength over 30 days", value: s.change == null ? "no overlap yet" : `${(s.change * 100).toFixed(1)}%`, target: "held or rising", ok: s.change != null && s.change >= -0.03 }, sess],
    balanced: [{ label: "Lowest major muscle group", value: `${Math.min(...MAJOR.map((m) => mw[m].weekly)).toFixed(1)} sets`, target: "6 or more", ok: Math.min(...MAJOR.map((m) => mw[m].weekly)) >= 6 }, { label: "Left/right gaps", value: imbalances(workouts, at).length, target: "none", ok: imbalances(workouts, at).length === 0 }],
  };
  return out[goal] || out.balanced;
}

/** Programme requests inside a question ("redesign my programme for better shoulders"): the goal named, or null. */
export function programmeRequest(question) {
  const q = String(question || "").toLowerCase();
  if (!/(programme|program|plan|routine|split|redesign)/.test(q) || !/(design|build|make|create|give|redesign|write|new)/.test(q)) return null;
  const goal = /glute|bum|butt/.test(q) ? "glutes" : /shoulder|delt/.test(q) ? "shoulders" : /strength|stronger/.test(q) ? "strength" : /fat|lean|cut|lose/.test(q) ? "fat_loss" : /balanc|even/.test(q) ? "balanced" : "muscle";
  const d = /(\d)\s*(?:days|day|x)/.exec(q);
  return { goal, days: d ? Math.min(6, Math.max(2, Number(d[1]))) : 4 };
}
