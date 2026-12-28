// Fitness Progress calculations: muscle ranks, new ranks, 30-day strength, workouts this week and
// the body-weight goal. Pure functions (no DOM, no storage), like body-intel.js, so they run the
// same in Node tests and in the browser.
//
// Every number is labelled honestly on screen:
//  - a muscle's rank is CALCULATED from the user's logged sets (effective sets per week, the same
//    stimulus number the Body Intelligence page uses). It is not a measure of muscle size.
//  - "Strength · 30 days" is the average change in estimated one-rep max (Epley) on the exercises
//    logged in both the last 30 days and the 30 days before. Estimated, not measured.
import { MUSCLES, EXERCISES } from "./exercises.js";
import { stimulus, meshKeys, e1rm, dayTime, setLoads } from "./body-intel.js";

const DAY = 864e5;

// Rank tiers, lowest to highest. `min` is effective sets per week for the muscle; 20 is the top of
// the stimulus scale (STIMULUS_TOP). Colours are the figure's: grey is unranked, then blue, purple,
// red and gold. `rgb` is 0..1 for the 3D view.
export const TIERS = [
  { id: 0, name: "Unranked", min: 0, hex: "#6b6b70", rgb: null },
  { id: 1, name: "Novice", min: 1, hex: "#3d8bfd", rgb: [0.1, 0.32, 0.95] },
  { id: 2, name: "Intermediate", min: 6, hex: "#8b3dff", rgb: [0.5, 0.14, 0.95] },
  { id: 3, name: "Advanced", min: 12, hex: "#e5383b", rgb: [0.9, 0.22, 0.23] },
  { id: 4, name: "Elite", min: 18, hex: "#f5b301", rgb: [0.96, 0.7, 0.0] },
];
export const tierOf = (weekly) => [...TIERS].reverse().find((t) => weekly >= t.min) || TIERS[0];

/** Each tracked muscle group's rank now: { [muscle]: { muscle, name, weekly, tier } }. Both sides count (the higher one). */
export function ranks(workouts, at = Date.now()) {
  const st = stimulus(workouts, at), out = {};
  for (const m of Object.keys(MUSCLES)) {
    const weekly = Math.max(...meshKeys(m).map((k) => st[k]?.weekly || 0));
    out[m] = { muscle: m, name: MUSCLES[m].name, weekly, tier: tierOf(weekly) };
  }
  return out;
}

/** How much each muscle has been trained over all logged workouts: { meshKey: 0..1 }, only for muscles that have been
 *  worked. Cumulative (it never shrinks when a week is missed), saturating: about 120 effective sets reaches 63%, 360
 *  reaches 95%. Drives the "muscles grow" animation in the 3D view. It is a picture of logged training, not a
 *  measurement of muscle size. */
export const GROWTH_SETS = 120;
export function growth(workouts) {
  const tot = {};
  for (const w of workouts || []) for (const s of w.sets || []) for (const [k, v] of Object.entries(setLoads(s))) tot[k] = (tot[k] || 0) + v;
  const out = {};
  for (const [k, v] of Object.entries(tot)) if (v > 0) out[k] = 1 - Math.exp(-v / GROWTH_SETS);
  return out;
}

/** Colours for the 3D view: { meshKey: { rgb } } for every ranked muscle; unranked stay grey (no entry). */
export function rankColours(r) {
  const out = {};
  for (const x of Object.values(r)) if (x.tier.rgb) for (const k of meshKeys(x.muscle)) out[k] = { rgb: x.tier.rgb };
  return out;
}

/**
 * Ranks that have gone up since the learner last looked. seen: { [muscle]: tierId } as saved by
 * `snapshot`. A muscle that has never been seen counts as new once it has a rank above Unranked.
 */
export function newRanks(r, seen = {}) {
  return Object.values(r).filter((x) => x.tier.id > (seen[x.muscle] || 0)).sort((a, b) => b.tier.id - a.tier.id || b.weekly - a.weekly);
}
export const snapshot = (r) => Object.fromEntries(Object.values(r).map((x) => [x.muscle, x.tier.id]));

/** Monday 00:00 (local) of the week containing `at` */
export function weekStart(at = Date.now()) { const d = new Date(at); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); }
const localKey = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };

/** Workouts logged this week (Monday to Sunday) against the weekly target: { done, target, days } */
export function workoutsThisWeek(workouts, target = 3, at = Date.now()) {
  const from = localKey(weekStart(at)), to = localKey(at);
  const days = new Set(workouts.filter((w) => w.date >= from && w.date <= to).map((w) => w.date));
  return { done: days.size, target: Math.max(1, Number(target) || 3), days: [...days].sort() };
}

// best estimated 1RM per exercise in a window (sets of 1..12 reps with a load; bodyweight moves are left out)
function bestE1rm(workouts, from, to) {
  const best = {};
  for (const w of workouts) {
    const t = dayTime(w.date); if (t <= from || t > to) continue;
    for (const s of w.sets || []) {
      if (!EXERCISES[s.exercise]) continue;
      const v = e1rm(Number(s.load_kg) || 0, Number(s.reps) || 0);
      if (v != null && v > (best[s.exercise] ?? 0)) best[s.exercise] = v;
    }
  }
  return best;
}
/**
 * Strength over the last 30 days against the 30 before: { change, exercises: [{ id, name, before, now, change }] }.
 * change is the mean of the per-exercise changes (a fraction: 0.04 = +4%), or null when no exercise
 * has a result in both windows yet.
 */
export function strength30(workouts, at = Date.now()) {
  const now = bestE1rm(workouts, at - 30 * DAY, at), before = bestE1rm(workouts, at - 60 * DAY, at - 30 * DAY);
  const exercises = Object.keys(now).filter((id) => before[id]).map((id) => ({ id, name: EXERCISES[id].name, before: before[id], now: now[id], change: now[id] / before[id] - 1 }))
    .sort((a, b) => b.change - a.change);
  return { change: exercises.length ? exercises.reduce((a, e) => a + e.change, 0) / exercises.length : null, exercises, logged: Object.keys(now).length };
}

/**
 * The body-weight goal: { kg, goal, start, progress } where progress is 0..1 of the way from the first
 * weigh-in to the goal (either direction), or null with no goal or no change needed. log: [{ d, kg }].
 */
export function weightGoal(w = {}) {
  const log = [...(w.log || [])].filter((e) => Number(e.kg) > 0).sort((a, b) => a.d.localeCompare(b.d));
  const kg = log.length ? Number(log.at(-1).kg) : null, start = Number(w.start) > 0 ? Number(w.start) : log.length ? Number(log[0].kg) : null;
  const goal = Number(w.goal) > 0 ? Number(w.goal) : null;
  let progress = null;
  if (kg != null && goal != null && start != null && start !== goal) progress = Math.min(1, Math.max(0, (start - kg) / (start - goal)));
  else if (kg != null && goal != null && start === goal) progress = kg === goal ? 1 : 0;
  return { kg, goal, start, progress };
}
