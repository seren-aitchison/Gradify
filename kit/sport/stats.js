// Fitness statistics from logged workouts: totals, ranks and XP, streaks, personal records, weekly volume,
// neglected muscles, left/right imbalance and the body-weight trend. Pure functions (no DOM, no storage), like
// body-intel.js, so they run the same in Node tests and in the browser.
//
// Everything here is calculated from what the learner logged. Nothing is estimated from a device, and nothing is
// filled in when there's no data: a function with nothing to go on returns null or an empty list.
import { MUSCLES, EXERCISES } from "./exercises.js";
import { stimulus, meshKeys, e1rm, dayTime } from "./body-intel.js";
import { weekStart } from "./ranks.js";

const DAY = 864e5;
const num = (v) => Number(v) || 0;

/** The athlete ladder: rank by number of workouts logged (a workout is one logged day's session). */
export const LADDER = [
  { name: "Beginner", at: 1 }, { name: "Bronze", at: 10 }, { name: "Silver", at: 30 }, { name: "Gold", at: 100 },
  { name: "Platinum", at: 250 }, { name: "Elite", at: 500 }, { name: "Legendary", at: 1000 },
];
export function athleteRank(count) {
  const i = LADDER.reduce((a, r, k) => (count >= r.at ? k : a), -1), cur = LADDER[i] || null, next = LADDER[i + 1] || null;
  const from = cur ? cur.at : 0;
  return { count, rank: cur?.name || "Unranked", next: next?.name || null, toNext: next ? next.at - count : 0, progress: next ? Math.min(1, (count - from) / (next.at - from)) : 1 };
}

/** XP and level. A workout is worth 15 XP (as kit/sport/body-store.js awards) and each set 1. Level n needs 25 × (n-1)² XP. */
export function xpOf(workouts) { return workouts.length * 15 + workouts.reduce((a, w) => a + (w.sets?.length || 0), 0); }
export function levelOf(xp) {
  const level = 1 + Math.floor(Math.sqrt(xp / 25)), lo = 25 * (level - 1) ** 2, hi = 25 * level ** 2;
  return { xp, level, into: xp - lo, span: hi - lo, progress: (xp - lo) / (hi - lo) };
}

/** Totals over every logged workout. minutes is null when no workout has a duration (the live logger records one). */
export function totals(workouts) {
  let sets = 0, reps = 0, volumeKg = 0, minutes = 0, timed = 0;
  for (const w of workouts) {
    for (const s of w.sets || []) { sets++; reps += num(s.reps); volumeKg += num(s.reps) * num(s.load_kg); }
    if (num(w.minutes) > 0) { minutes += num(w.minutes); timed++; }
  }
  const days = new Set(workouts.map((w) => w.date));
  return { workouts: days.size, sessions: workouts.length, sets, reps, volumeKg: Math.round(volumeKg), minutes: timed ? Math.round(minutes) : null, first: workouts.length ? [...days].sort()[0] : null };
}

/** Consecutive weeks (Monday to Sunday) with at least `perWeek` training days, counting back from this week.
 *  This week doesn't break the streak until it has ended without reaching the target. */
export function streakWeeks(workouts, perWeek = 1, at = Date.now()) {
  const byWeek = new Map();
  for (const d of new Set(workouts.map((w) => w.date))) { const k = weekStart(dayTime(d) + 12 * 36e5); byWeek.set(k, (byWeek.get(k) || 0) + 1); }
  let wk = weekStart(at), n = 0;
  if ((byWeek.get(wk) || 0) < perWeek) wk -= 7 * DAY;
  while ((byWeek.get(wk) || 0) >= perWeek) { n++; wk -= 7 * DAY; if (n > 1000) break; }
  return n;
}

/** Best estimated 1RM (or best reps, for bodyweight moves) for each exercise, with the date, and the personal
 *  records set in the last `days` days (strictly better than everything before): [{ id, name, metric, value, date, prev }]. */
export function records(workouts, at = Date.now(), days = 14) {
  const best = {}, recent = [];
  for (const w of [...workouts].sort((a, b) => a.date.localeCompare(b.date))) {
    const t = dayTime(w.date); if (t > at) continue;
    const todayBest = {};
    for (const s of w.sets || []) {
      const x = EXERCISES[s.exercise]; if (!x) continue;
      const load = num(s.load_kg), reps = num(s.reps);
      const [key, v, metric] = load > 0 ? [s.exercise, e1rm(load, reps), "e1RM"] : x.bodyweight ? [`${s.exercise}`, reps, "reps"] : [null, null];
      if (key && v != null && v > (todayBest[key]?.v ?? 0)) todayBest[key] = { v, metric };
    }
    for (const [id, { v, metric }] of Object.entries(todayBest)) {
      const prev = best[id]?.v ?? null;
      if (prev != null && v > prev + 1e-9 && at - t <= days * DAY) recent.push({ id, name: EXERCISES[id].name, metric, value: v, date: w.date, prev });
      if (prev == null || v > prev) best[id] = { v, metric, date: w.date };
    }
  }
  return { best: Object.fromEntries(Object.entries(best).map(([id, b]) => [id, { id, name: EXERCISES[id].name, ...b }])), recent: recent.sort((a, b) => b.date.localeCompare(a.date)) };
}

/** The last `weeks` weeks (oldest first): [{ start (ms), sets, volumeKg, workouts }] */
export function weeklyVolume(workouts, at = Date.now(), weeks = 8) {
  const start = weekStart(at), out = Array.from({ length: weeks }, (_, i) => ({ start: start - (weeks - 1 - i) * 7 * DAY, sets: 0, volumeKg: 0, workouts: 0 }));
  const seen = new Set();
  for (const w of workouts) {
    const t = dayTime(w.date) + 12 * 36e5, i = Math.floor((weekStart(t) - out[0].start) / (7 * DAY));
    if (i < 0 || i >= weeks || t > at + DAY) continue;
    out[i].sets += (w.sets || []).length;
    out[i].volumeKg += (w.sets || []).reduce((a, s) => a + num(s.reps) * num(s.load_kg), 0);
    if (!seen.has(w.date)) { seen.add(w.date); out[i].workouts++; }
  }
  return out.map((x) => ({ ...x, volumeKg: Math.round(x.volumeKg) }));
}

/** Per muscle group: hard sets a week (the stimulus number), the left and right side, sessions in 4 weeks and days since trained. */
export function muscleWeekly(workouts, at = Date.now()) {
  const st = stimulus(workouts, at), out = {};
  for (const m of Object.keys(MUSCLES)) {
    const ks = meshKeys(m), l = st[ks[0]].weekly, r = ks[1] ? st[ks[1]].weekly : l;
    let last = null; const sessions = new Set();
    for (const w of workouts) {
      const t = dayTime(w.date); if (t > at) continue;
      if ((w.sets || []).some((s) => (EXERCISES[s.exercise]?.muscles[m] || 0) >= 0.4)) { if (at - t <= 28 * DAY) sessions.add(w.date); if (last == null || t > last) last = t; }
    }
    out[m] = { muscle: m, name: MUSCLES[m].name, weekly: Math.max(l, r), l, r, sessions28: sessions.size, daysSince: last == null ? null : Math.floor((at - last) / DAY) };
  }
  return out;
}

// the groups worth training directly (the neck, forearms, shins and deep shoulder muscles come along with other work)
export const MAJOR = ["chest_muscles", "back_muscles", "deltoid", "upper_arm_muscles", "trapezius", "abdominal_muscles", "gluteal", "quadriceps", "hamstrings", "calf"];
/** Major groups getting fewer than `below` hard sets a week, lowest first, once there's enough history to say so (3+ workouts). */
export function neglected(workouts, at = Date.now(), below = 6) {
  if (new Set(workouts.map((w) => w.date)).size < 3) return [];
  const mw = muscleWeekly(workouts, at);
  return MAJOR.map((m) => mw[m]).filter((x) => x.weekly < below).sort((a, b) => a.weekly - b.weekly);
}

/** Paired muscles where one side gets at least 20% more work than the other (only possible from one-sided exercises). */
export function imbalances(workouts, at = Date.now()) {
  const mw = muscleWeekly(workouts, at), out = [];
  for (const x of Object.values(mw)) {
    if (MUSCLES[x.muscle].sided === false) continue;
    const hi = Math.max(x.l, x.r), lo = Math.min(x.l, x.r);
    if (hi >= 2 && (hi - lo) / hi >= 0.2) out.push({ muscle: x.muscle, name: x.name, stronger: x.l > x.r ? "left" : "right", gap: (hi - lo) / hi, l: x.l, r: x.r });
  }
  return out.sort((a, b) => b.gap - a.gap);
}

/**
 * The weight trend from weigh-ins (log: [{ d: "YYYY-MM-DD", kg }]): an exponentially smoothed line, so one salty
 * day doesn't move it, and the change per week over the last 28 days (null with under 2 weigh-ins in that time).
 */
export function weightTrend(log = [], alpha = 0.3) {
  const pts = [...log].filter((e) => num(e.kg) > 0).sort((a, b) => a.d.localeCompare(b.d));
  let t = null; const points = pts.map((p) => { t = t == null ? num(p.kg) : t + alpha * (num(p.kg) - t); return { d: p.d, kg: num(p.kg), trend: t }; });
  const last = points.at(-1); let perWeek = null;
  if (last) {
    const cut = dayTime(last.d) - 28 * DAY, win = points.filter((p) => dayTime(p.d) >= cut);
    if (win.length >= 2) { const a = win[0], span = (dayTime(last.d) - dayTime(a.d)) / (7 * DAY); if (span >= 0.5) perWeek = (last.trend - a.trend) / span; }
  }
  return { points, trend: last?.trend ?? null, perWeek };
}

/**
 * Badges, earned from the log. They reward showing up and getting better (workouts, weeks in a row, records, total
 * work, every major muscle trained), not just the heaviest lift. [{ id, name, hint, earned }]
 */
export function badges(workouts, at = Date.now()) {
  const t = totals(workouts), streak = streakWeeks(workouts, 1, at), pr = Object.keys(records(workouts, at, 36500).best).length;
  const prs = records(workouts, at, 36500).recent.length, mw = muscleWeekly(workouts, at);
  const all = MAJOR.every((m) => mw[m].sessions28 > 0);
  return [
    { id: "first", name: "First workout", hint: "Log a workout", earned: t.workouts >= 1 },
    { id: "ten", name: "10 workouts", hint: "Log 10 workouts", earned: t.workouts >= 10 },
    { id: "week4", name: "4 weeks in a row", hint: "Train every week for a month", earned: streak >= 4 },
    { id: "week12", name: "12 weeks in a row", hint: "Train every week for a quarter", earned: streak >= 12 },
    { id: "pr", name: "Personal record", hint: "Beat your best on any lift", earned: prs >= 1 },
    { id: "lifts5", name: "5 lifts tracked", hint: "Log weights on 5 different exercises", earned: pr >= 5 },
    { id: "tonne", name: "10 tonnes lifted", hint: "10,000 kg in total", earned: t.volumeKg >= 10000 },
    { id: "whole", name: "Whole body", hint: "Train every major muscle group in a month", earned: all },
  ];
}
