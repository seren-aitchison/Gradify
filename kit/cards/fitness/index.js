// The Fitness card: physical state for performance, not a step counter (strategy minutes §10 and Load & Recovery).
// Pure: no DOM, no storage. It reads study data the learner already has (session times and answers) and offers one
// small recovery action when load is high, connected to the study goal. Never a diagnosis, never a target to hit.
// Full training logs stay in kit/sport/ (Body Intelligence); this card only reads study load.
import { face } from "../shared/face.js";

const DAY = 864e5, HOUR = 36e5;
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
export const THRESHOLDS = { longDayH: 4, dropPct: 15, mockH: 48, underloadDays: 7, underloadExam: 21 };

/**
 * Today's study load from answers (each with a time and right/wrong). Study time is counted in 15-minute slots with
 * at least one answer, so a break isn't counted as study. Accuracy is compared before and after hour 4.
 * @param {{ at: number|string, right: boolean }[]} answers
 */
export function loadToday(answers = [], { now = Date.now() } = {}) {
  const today = key(now), xs = answers.map((a) => ({ t: typeof a.at === "number" ? a.at : Date.parse(a.at), right: a.right })).filter((a) => a.t && key(a.t) === today && a.t <= now).sort((a, b) => a.t - b.t);
  const slots = new Set(xs.map((a) => Math.floor(a.t / (15 * 6e4)))), hours = slots.size / 4;
  if (!xs.length) return { hours: 0, answers: 0, drop: null };
  // "after hour 4": answers once four hours of study have been counted
  let seen = new Set(), cut = null;
  for (const a of xs) { seen.add(Math.floor(a.t / (15 * 6e4))); if (seen.size > THRESHOLDS.longDayH * 4 && cut == null) cut = a.t; }
  const acc = (ys) => (ys.length ? ys.filter((y) => y.right).length / ys.length : null);
  const before = xs.filter((a) => cut == null || a.t < cut), after = cut == null ? [] : xs.filter((a) => a.t >= cut);
  const drop = after.length >= 10 && before.length >= 20 ? Math.round((acc(before) - acc(after)) * 100) : null;
  return { hours: Math.round(hours * 10) / 10, answers: xs.length, drop, first: xs[0].t, last: xs.at(-1).t };
}

/**
 * The one recovery action worth offering now, or null.
 * @param {{ today: ReturnType<typeof loadToday>, mockAt?: number|null, examIn?: number|null, daysSince?: number|null, now?: number }} s
 */
export function recovery({ today, mockAt = null, examIn = null, daysSince = null, now = Date.now() } = {}) {
  const T = THRESHOLDS;
  if (today?.hours >= T.longDayH && today.drop != null && today.drop >= T.dropPct)
    return { kind: "stop", title: `You've studied ${Math.floor(today.hours)} hours today. Your accuracy dropped ${today.drop}% after hour ${T.longDayH}.`, body: "That's the point where more studying stops sticking. A 10-minute walk?", mins: 10, cta: "Start a 10-minute walk" };
  if (today?.hours >= T.longDayH) return { kind: "walk", title: `${Math.floor(today.hours)} hours of studying today.`, body: "Your brain files things away while you move. A 10-minute walk before the next session?", mins: 10, cta: "Start a 10-minute walk" };
  if (mockAt && mockAt - now > 0 && mockAt - now <= T.mockH * HOUR) {
    const tomorrow = key(mockAt) === key(now + DAY);
    return { kind: "sleep", title: `Your mock is ${tomorrow ? "tomorrow" : key(mockAt) === key(now) ? "today" : "in two days"}.`, body: "Sleep does more for it tonight than another hour of revision. Wrap up by 10?", mins: 0, cta: "Set Wind Down for 10pm" };
  }
  if (examIn != null && examIn > 0 && examIn <= T.underloadExam && daysSince != null && daysSince >= T.underloadDays)
    return { kind: "start", title: `Your exam is in ${examIn} days.`, body: "A 5-minute warm-up is plenty to start again. Nothing to catch up on in one go.", mins: 5, cta: "5-minute warm-up", href: "#/study/min:5" };
  return null;
}

/** Earned when a study-load spike meets an exam (strategy minutes §10): a 3-hour day with an exam in 6 weeks. */
export const fitnessEarned = ({ longestDayH = 0, examIn = null } = {}) => longestDayH >= 3 && examIn != null && examIn >= 0 && examIn <= 42;

/** The record a recovery leaves in the wallet (an evidence row: card fitness, grade self). */
export const recoveryEvidence = (r, now = Date.now()) => ({ event: "habit_done", card: "fitness", grade: "self", ref: `recovery:${key(now)}:${r.kind}`, metrics: { duration_s: (r.mins || 0) * 60 }, detail: { title: r.kind === "sleep" ? "Protected sleep before a mock" : `${r.mins}-minute walk reset` } });

export function fitnessFace({ rec = null, resets = 0 } = {}) {
  if (rec) return face(rec.title, "#/recovery", { cta: rec.cta, why: rec.body });
  return face(resets ? `${resets} recovery ${resets === 1 ? "reset" : "resets"} this week` : "Nothing to recover from right now", "#/recovery", { cta: "Open", why: "This card speaks up when a long study day needs a break." });
}
export { fitnessFace as todayFace };

/** Study hours per day (15-minute slots with at least one answer) over the last `days` days: { "YYYY-MM-DD": hours }. */
export function hoursByDay(answers = [], { now = Date.now(), days = 14 } = {}) {
  const slots = {};
  for (const a of answers) { const t = typeof a.at === "number" ? a.at : Date.parse(a.at); if (!t || now - t > days * DAY || t > now) continue; (slots[key(t)] ||= new Set()).add(Math.floor(t / (15 * 6e4))); }
  return Object.fromEntries(Object.entries(slots).map(([d, s]) => [d, s.size / 4]));
}
