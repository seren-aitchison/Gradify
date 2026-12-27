// Progressive overload and deloads: what to try next time, and when an easier week is worth taking. Both come only from
// the sets the learner logged (reps, load, and RPE where they gave it) and each says what it's based on. Nothing here is
// a prescription: no suggestion is made unless the last session was logged with RPE, and a deload is suggested only after
// several steady weeks of training plus a sign of strain.
//
//   nextTargets(workouts, at)       up to 3 "try this next time" notes, one per recently trained exercise
//   deloadCheck(workouts, at)       one "consider an easier week" note, or null
//
// Pure, so Node can test it (tests/progression.test.mjs). recommend.js adds both to the Body Intelligence list.
import { EXERCISES, MUSCLES } from "./exercises.js";
import { dayTime, development } from "./body-intel.js";

const DAY = 864e5;
const r1 = (x) => Math.round(x * 10) / 10;
const step = (load) => (load < 20 ? 1 : load < 100 ? 2.5 : 5);
const musclesOf = (ex) => Object.keys(EXERCISES[ex]?.muscles || {}).filter((m) => MUSCLES[m] && EXERCISES[ex].muscles[m] >= 0.5);

/** For each exercise trained in the last 28 days: if the most recent session's top sets were comfortable (RPE 8 or under, at least 5 reps), try a small step up; if they were at the limit (RPE 9.5 or more), hold. Needs two or more logged sets with RPE; otherwise says nothing. */
export function nextTargets(workouts = [], at = Date.now()) {
  const recent = workouts.filter((w) => dayTime(w.date) <= at && dayTime(w.date) > at - 28 * DAY).sort((a, b) => dayTime(b.date) - dayTime(a.date));
  const done = new Set(), out = [];
  for (const w of recent) {
    for (const ex of new Set(w.sets.map((s) => s.exercise))) {
      if (done.has(ex) || !EXERCISES[ex]) continue; done.add(ex);
      const sets = w.sets.filter((s) => s.exercise === ex && Number(s.reps) > 0);
      if (sets.length < 2 || sets.some((s) => s.rpe == null || s.rpe === "")) continue;
      const bw = EXERCISES[ex].bodyweight, top = bw ? 0 : Math.max(...sets.map((s) => Number(s.load_kg) || 0));
      if (!bw && top <= 0) continue;
      const mine = bw ? sets : sets.filter((s) => Number(s.load_kg) === top);
      if (mine.length < 2) continue;
      const rpe = mine.reduce((a, s) => a + Number(s.rpe), 0) / mine.length, reps = Math.min(...mine.map((s) => Number(s.reps)));
      const name = EXERCISES[ex].name, date = new Date(dayTime(w.date)).toISOString().slice(0, 10);
      const based = `${mine.length} sets of ${reps}${mine.some((s) => Number(s.reps) !== reps) ? "+" : ""} reps${bw ? "" : ` at ${top} kg`}, average RPE ${r1(rpe)}, on ${date}`;
      let title, detail;
      if (rpe >= 9.5) { title = `${name}: hold ${bw ? "the reps" : "the load"} next time`; detail = `${based}. That was close to your limit, so repeat it and aim to make it feel easier before adding more.`; }
      else if (rpe <= 8 && reps >= 5) {
        title = bw ? `${name}: aim for ${reps + 1} reps a set` : `${name}: try ${top + step(top)} kg`;
        detail = `${based}. That left room, so a small step is reasonable${bw ? "" : `: ${step(top)} kg more`}. If it feels like a grind, go back to ${bw ? `${reps} reps` : `${top} kg`}.`;
      } else continue;
      out.push({ id: `next-${ex}`, kind: "progression", priority: 4, basis: "calculated", muscles: musclesOf(ex), title, detail });
      if (out.length >= 3) return out;
    }
  }
  return out;
}

/** An easier week is suggested only when there have been six steady weeks (some training in each of them) and either last week's logged sets averaged RPE 9 or more (six or more of them), or two or more lifts are down 5% or more in estimated strength. */
export function deloadCheck(workouts = [], at = Date.now()) {
  const inWeek = (n) => workouts.some((w) => { const t = dayTime(w.date); return t <= at - n * 7 * DAY && t > at - (n + 1) * 7 * DAY; });
  // week 0 may still be in progress, so steady means the six full weeks before it, plus anything done this week
  if (![0, 1, 2, 3, 4, 5].every(inWeek)) return null;
  const week = workouts.filter((w) => { const t = dayTime(w.date); return t <= at && t > at - 7 * DAY; }).flatMap((w) => w.sets).filter((s) => s.rpe != null && s.rpe !== "");
  const avg = week.length >= 6 ? week.reduce((a, s) => a + Number(s.rpe), 0) / week.length : null;
  const dev = development(workouts, at), seen = new Set(), down = [];
  for (const k of Object.keys(dev)) for (const c of dev[k]?.evidence || []) if (!seen.has(c.key) && (seen.add(c.key), c.change <= -0.05)) down.push(`${EXERCISES[c.exercise].name} ${Math.round(c.change * 100)}%`);
  const reasons = [];
  if (avg != null && avg >= 9) reasons.push(`last week's ${week.length} logged sets averaged RPE ${r1(avg)}`);
  if (down.length >= 2) reasons.push(`estimated strength is down on ${down.slice(0, 3).join(", ")}`);
  if (!reasons.length) return null;
  return { id: "deload", kind: "recovery", priority: 1, basis: "estimated", muscles: [], title: "Consider an easier week",
    detail: `You've trained in each of the last six weeks, and ${reasons.join(" and ")}. An easier week often helps: keep the same exercises, do about half the sets, and stop a few reps short of failure. This is a suggestion from your logs, not a diagnosis.` };
}
