// The Quiet Insight Engine (strategy minutes §18, §19, §25 and §29, "Insight and reflection"; roadmap packet P49).
// Pure: no DOM, no storage. At most one "aha" a week, from the learner's own data only, and it joins the Compass line.
//   Pattern Mirror      energy (when answers go best), dose (shorter sessions score the same), bounce-back (how soon
//                       accuracy returns after a break), rest day (a weekday that's always free)
//   Surprise Insight    a connection across cards: a Starter Board habit and the morning's first drill; a walk reset
//                       and the next day's accuracy
//   Reflection          the Trajectory Predictor, Effort Curve and Counterfactual (./reflect.js)
//   weeklyInsight       picks one, freezes it for the week, and never repeats a kind the learner said no to
// Every insight is a question: the line says what the record shows, `ask` asks if it rings true, `try` offers a small
// experiment, and `why` (the evidence) is shown only when tapped. Never "I noticed"; never a comparison with anyone
// else; never a word about health or mood; a coincidence is allowed to be a coincidence.
import { answersOf, sessionsOf } from "./state.js";
import { trajectory, effortCurve, counterfactual } from "./reflect.js";

const DAY = 864e5;
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const pct = (x) => Math.round(x * 100);
const acc = (xs) => (xs.length ? xs.filter((a) => a.right).length / xs.length : null);
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[Math.floor((s.length - 1) / 2)] : null; };
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const hourName = (h) => (h === 12 ? "midday" : h < 12 ? `${h}am` : `${h - 12}pm`);

/** How big a difference has to be, and how much evidence, before an insight is offered. */
export const INSIGHT = Object.freeze({ days: 28, minEach: 20, minGap: 0.1, doseSame: 0.03, doseShorter: 0.6, doseSessions: 4, bounceGap: 3, bounceReturns: 2,
  restWeeks: 4, habitDays: 5, habitMinutes: 8, walkDays: 3, walkGap: 0.08, repeatWeeks: 3, declineWeeks: 8 });
const I = INSIGHT;

/** The insight week: Monday's date. On Monday before midday it's still last week (the Compass shows Sunday evening to Monday midday). */
export function insightWeek(now = Date.now()) {
  const d = new Date(now); if (d.getDay() === 1 && d.getHours() < 12) d.setDate(d.getDate() - 7);
  d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return key(+d);
}

// ---------- Pattern Mirror ----------
/** When answers go best: before 10am (or midday) against later, over the last four weeks. */
export function energy(answers, { now = Date.now() } = {}) {
  const xs = answers.filter((a) => now - a.t < I.days * DAY && a.t <= now);
  for (const cut of [10, 12]) {
    const am = xs.filter((a) => new Date(a.t).getHours() < cut), pm = xs.filter((a) => new Date(a.t).getHours() >= cut);
    if (am.length < I.minEach || pm.length < I.minEach) continue;
    const a = acc(am), b = acc(pm), gap = Math.abs(a - b);
    if (gap < I.minGap) return null;
    const early = a > b, when = early ? `before ${hourName(cut)}` : `after ${hourName(cut)}`;
    return { kind: "energy", family: "pattern", strength: gap,
      line: `Over the last four weeks, ${pct(early ? a : b)}% of your answers ${when} were right, against ${pct(early ? b : a)}% ${early ? "later in the day" : "earlier in the day"}.`,
      ask: `Does that sound right? Want to protect that window next week?`,
      try: `Try putting tomorrow's drill ${when}.`, href: "#/plan",
      why: `From ${am.length} answers before ${hourName(cut)} and ${pm.length} after, in your last ${I.days} days. Only your own answers are compared.` };
  }
  return null;
}

/** Minimum Effective Dose: shorter sessions that score the same as longer ones. */
export function dose(sessions, { now = Date.now() } = {}) {
  const xs = sessions.filter((s) => now - s.end < I.days * DAY && s.n >= 5);
  if (xs.length < I.doseSessions * 2) return null;
  const mid = median(xs.map((s) => s.minutes)), short = xs.filter((s) => s.minutes <= mid), long = xs.filter((s) => s.minutes > mid);
  if (short.length < I.doseSessions || long.length < I.doseSessions) return null;
  const aS = acc(short.flatMap((s) => s.answers)), aL = acc(long.flatMap((s) => s.answers));
  const mS = median(short.map((s) => s.minutes)), mL = median(long.map((s) => s.minutes));
  if (Math.abs(aS - aL) > I.doseSame || mS > mL * I.doseShorter) return null;
  return { kind: "dose", family: "pattern", strength: 0.1 + (1 - mS / mL) * 0.1,
    line: `Your shorter sessions (about ${mS} minutes) scored about the same as your longer ones (about ${mL}): ${pct(aS)}% and ${pct(aL)}%.`,
    ask: "Does that match how they feel?", try: `Try ${mS}-minute sessions for a week, and see if it holds.`,
    why: `${short.length} shorter and ${long.length} longer sessions in your last ${I.days} days, split at your own middle length.` };
}

/** Bounce-back (the Recovery Curve): after 3+ days away, how many sessions until accuracy is back to the learner's usual. */
export function bounce(sessions) {
  const xs = sessions.filter((s) => s.n >= 5); if (xs.length < 6) return null;
  const usual = median(xs.map((s) => s.accuracy)), counts = [];
  for (let i = 1; i < xs.length; i++) {
    if (xs[i].start - xs[i - 1].end < I.bounceGap * DAY) continue;
    let k = 0; for (let j = i; j < xs.length && j < i + 6; j++) { k++; if (xs[j].accuracy >= usual - 0.05) break; if (j === xs.length - 1) k = null; }
    if (k) counts.push(k);
  }
  if (counts.length < I.bounceReturns) return null;
  const k = Math.round(counts.reduce((a, b) => a + b, 0) / counts.length);
  return { kind: "bounce", family: "pattern", strength: 0.12,
    line: `After a few days away, your accuracy has been back to your usual by ${k === 1 ? "your first session" : `session ${k}`}.`,
    ask: "Does that sound right?", try: "So a break costs a short warm-up, nothing more. Start the next one with 5 easy minutes.",
    why: `From ${counts.length} returns after ${I.bounceGap}+ days away. "Your usual" is the middle of your own session scores.` };
}

/** A rest day: one weekday with no study in each of the last four weeks, while the other days are steady. */
export function restDay(answers, { now = Date.now() } = {}) {
  const days = new Set(answers.filter((a) => now - a.t < I.restWeeks * 7 * DAY).map((a) => key(a.t)));
  if (days.size < 10) return null;
  for (let wd = 0; wd < 7; wd++) {
    let on = 0; const other = Array(7).fill(0);
    for (let i = 1; i <= I.restWeeks * 7; i++) { const t = now - i * DAY, d = new Date(t).getDay(); if (days.has(key(t))) { if (d === wd) on++; else other[d]++; } }
    const steady = other.filter((n, d) => d !== wd && n >= I.restWeeks - 1).length;
    if (!on && steady >= 3) return { kind: "rest", family: "pattern", strength: 0.11,
      line: `${WEEKDAYS[wd]}s have been study-free for four weeks, and other days have been steady.`,
      ask: `Is ${WEEKDAYS[wd]} your day off? Want the plan to leave it free?`, try: `Keep ${WEEKDAYS[wd]}s free in your plan.`, href: "#/plan",
      why: `No answers on the last ${I.restWeeks} ${WEEKDAYS[wd]}s; ${steady} other weekdays had study in at least ${I.restWeeks - 1} of those weeks.` };
  }
  return null;
}

// ---------- Surprise Insight: across cards ----------
/** A Starter Board habit and the first answer of the day: on days it's ticked, does the first drill start earlier? */
export function habitLink(answers, habits = {}, labels = {}, { now = Date.now() } = {}) {
  const first = new Map();
  for (const a of answers) { if (now - a.t > 42 * DAY) continue; const d = key(a.t), m = new Date(a.t).getHours() * 60 + new Date(a.t).getMinutes(); if (!first.has(d) || m < first.get(d)) first.set(d, m); }
  const done = habits.done || {}; let best = null;
  for (const [id, label] of Object.entries(labels)) {
    const withH = [], without = [];
    for (const [d, m] of first) ((done[d] || []).includes(id) ? withH : without).push(m);
    if (withH.length < I.habitDays || without.length < I.habitDays) continue;
    const gap = median(without) - median(withH);
    if (gap >= I.habitMinutes && (!best || gap > best.gap)) best = { id, label, gap, n: withH.length, m: without.length };
  }
  if (!best) return null;
  return { kind: "habit", family: "surprise", strength: 0.1 + Math.min(0.1, best.gap / 300),
    line: `On days with “${best.label}” ticked, your first drill started about ${Math.round(best.gap)} minutes earlier.`,
    ask: "Could be a coincidence. Does it ring true?", try: `${best.label} might be doing something. Keep it on the board.`,
    why: `${best.n} days with it ticked and ${best.m} without, in the last six weeks. The middle start time on each kind of day is compared.` };
}

/** A walk reset (the Fitness card) and the next day's accuracy. */
export function walkLink(answers, fitness = {}, { now = Date.now() } = {}) {
  const walkDays = new Set((fitness.done || []).filter((x) => /:(walk|stop)$/.test(x)).map((x) => x.slice(0, 10)));
  if (walkDays.size < I.walkDays) return null;
  const byDay = new Map();
  for (const a of answers) { if (now - a.t > 60 * DAY) continue; const d = key(a.t); if (!byDay.has(d)) byDay.set(d, []); byDay.get(d).push(a); }
  const after = [], other = [];
  for (const [d, xs] of byDay) { if (xs.length < 5) continue; (walkDays.has(key(Date.parse(`${d}T12:00`) - DAY)) ? after : other).push(...xs); }
  if (after.length < I.minEach || other.length < I.minEach) return null;
  const gap = acc(after) - acc(other);
  if (gap < I.walkGap) return null;
  return { kind: "walk", family: "surprise", strength: gap,
    line: `The day after a walk reset, your accuracy was ${pct(gap)} points higher than on other days.`,
    ask: "Might be the walks, might be chance. Does it sound right?", try: "Next long day, take the 10-minute walk and see.",
    why: `${after.length} answers on days after a walk and ${other.length} on other days, in your last 60 days.` };
}

/** Every insight the record supports right now, strongest first. */
export function insights({ reviews = [], habits = {}, habitLabels = {}, fitness = {}, examDate = null, now = Date.now() } = {}) {
  const answers = answersOf(reviews).filter((a) => a.t <= now), sessions = sessionsOf(answers);
  return [energy(answers, { now }), dose(sessions, { now }), bounce(sessions), restDay(answers, { now }), habitLink(answers, habits, habitLabels, { now }), walkLink(answers, fitness, { now }),
    trajectory(answers, { examDate, now }), effortCurve(sessions, answers, { now }), counterfactual(answers, { now })]
    .filter(Boolean).sort((a, b) => b.strength - a.strength);
}

/**
 * The week's one insight. Once chosen it stays the same all week (history has it); a kind shown in the last 3 weeks
 * waits; a kind the learner said "not really" to waits 8 weeks. Returns null when nothing honest can be said.
 * @param {object[]} found insights(...)  @param {{ week, kind, line, reply? }[]} history newest first
 * @returns {null | { week, kind, family, line, ask, try, href?, why, fresh: boolean, reply?: string }}
 */
export function weeklyInsight(found = [], history = [], { now = Date.now() } = {}) {
  const week = insightWeek(now), kept = history.find((h) => h.week === week);
  if (kept) return { ...kept, fresh: false };
  const weeksAgo = (h) => Math.round((Date.parse(`${week}T12:00`) - Date.parse(`${h.week}T12:00`)) / (7 * DAY));
  const blocked = new Set(history.filter((h) => (h.reply === "no" ? weeksAgo(h) < I.declineWeeks : weeksAgo(h) < I.repeatWeeks)).map((h) => h.kind));
  const one = found.find((x) => !blocked.has(x.kind));
  if (!one) return null;
  const { strength, ...rest } = one;
  return { week, ...rest, fresh: true };
}
/** The history with this week's insight in it (newest first, half a year kept). */
export const remember = (history = [], rec) => [{ week: rec.week, kind: rec.kind, family: rec.family, line: rec.line, ask: rec.ask, try: rec.try, href: rec.href || null, why: rec.why, at: Date.now() }, ...history.filter((h) => h.week !== rec.week)].slice(0, 26);
/** The learner's answer: "yes" or "no". The answer is theirs; "no" just means it won't come back for a while. */
export const reply = (history = [], week, answer) => history.map((h) => (h.week === week ? { ...h, reply: answer === "yes" ? "yes" : "no" } : h));
