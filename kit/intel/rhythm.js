// Rhythm and timing (strategy minutes §29, "Rhythm and timing" and "Goals"; docs/strategy/BACKWARDS.md). Pure.
//   rhythmMap      the Rhythm Map: learned after 2–3 weeks of the learner's own answers. Each two-hour band of the day
//                  is "sharp" (answers go clearly better than usual), "flat" (around, but answers go less well) or
//                  "usual"; bands with no activity are "quiet" (no evidence: never assumed free). Plus the weekday that
//                  goes worst, kept for rest. Never shown as a chart: it only decides where things go.
//   adminSlot      Life Admin in low-energy gaps: the first flat (or usual, never sharp) band before the task is due,
//                  outside the learner's rest days, their weakest day and anything already in the calendar.
//   recalibration  the Recalibration Engine: study has moved (3+ hours later or earlier for two weeks) or sessions have
//                  shrunk (to 60% or less) → "Adjust the plan, or is this temporary?" One offer, in signals.js's shape.
// Not the dots board's rhythm finder (kit/game/rhythm.js), which shows *when* things get done; this map is *how well*
// answers go at each time, and only places things.
// The reminder time for a Life Admin task (the Opportunity Window) is kit/intel/nudges.js adminRemind, so the browser
// and the push function agree; this file gives it the learner's evening band.
import { offer, sessionsOf, tOf, dayOf, median, DAY } from "./offers.js";

export const RHYTHM = Object.freeze({ minDays: 10, minSpan: 14, lookback: 42, from: 6, to: 24, band: 2, bandMin: 15, sharp: 0.08, flat: 0.05,
  slotDays: 7, earliest: 9 * 60, latest: 21 * 60, recentDays: 14, beforeDays: 56, recentMin: 4, beforeMin: 6, shiftMin: 180, shrink: 0.6, minLong: 10 });
const R = RHYTHM;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const acc = (xs) => (xs.length ? xs.filter((a) => a.right).length / xs.length : null);
const right = (r) => r.right ?? r.rating !== "again";
export const clock = (m) => { const h = Math.floor(m / 60), mm = m % 60; return `${h % 12 || 12}${mm ? `:${String(mm).padStart(2, "0")}` : ""}${h < 12 ? "am" : "pm"}`; };

/**
 * @param {{ reviews?: object[], now?: number }} c  review rows ({ reviewed_at|at|created_at, rating } or { t, right })
 * @returns {null | { overall: number, bands: { from: number, to: number, status: "sharp"|"flat"|"usual"|"quiet", n: number, days: number, acc: number|null }[], weak: number|null, days: number }}
 */
export function rhythmMap({ reviews = [], now = Date.now() } = {}) {
  const xs = reviews.map((r) => ({ t: tOf(r), right: right(r) })).filter((a) => Number.isFinite(a.t) && a.t <= now && now - a.t <= R.lookback * DAY);
  const days = new Set(xs.map((a) => dayOf(a.t)));
  const first = Math.min(...xs.map((a) => a.t));
  if (days.size < R.minDays || (now - first) / DAY < R.minSpan) return null;   // learned after 2–3 weeks, not before
  const overall = acc(xs), bands = [];
  for (let h = R.from; h < R.to; h += R.band) {
    const b = xs.filter((a) => { const k = new Date(a.t).getHours(); return k >= h && k < h + R.band; });
    const n = b.length, a = acc(b), d = new Set(b.map((x) => dayOf(x.t))).size;
    const status = !n ? "quiet" : n >= R.bandMin && a >= overall + R.sharp ? "sharp" : n >= R.bandMin && a <= overall - R.flat ? "flat" : "usual";
    bands.push({ from: h, to: h + R.band, status, n, days: d, acc: a });
  }
  const byDay = Array.from({ length: 7 }, (_, w) => xs.filter((a) => new Date(a.t).getDay() === w));
  const weakest = byDay.map((b, w) => ({ w, n: b.length, a: acc(b) })).filter((x) => x.n >= R.bandMin && x.a <= overall - R.flat).sort((p, q) => p.a - q.a)[0];
  return { overall, bands, weak: weakest ? weakest.w : null, days: days.size };
}

/** The learner's best window, for the planner's "Optional review" label (kit/intel/pace.js optionalLabel): the sharp
 *  band with the most answers, joined with sharp bands next to it. { from, to } in hours, or null (no rhythm or no
 *  sharp band: then nothing is labelled). */
export function peakWindow(rhythm) {
  const bands = rhythm?.bands || [], top = bands.filter((b) => b.status === "sharp").sort((p, q) => q.n - p.n)[0];
  if (!top) return null;
  let i = bands.indexOf(top), j = i;
  while (bands[i - 1]?.status === "sharp") i--;
  while (bands[j + 1]?.status === "sharp") j++;
  return { from: bands[i].from, to: bands[j].to };
}

/** The learner's usual evening band start (minutes), for the Opportunity Window, or null. */
export function eveningMinute(rhythm) {
  const b = rhythm?.bands.filter((x) => x.from >= 16 && x.from <= 20 && x.status !== "quiet" && x.status !== "sharp").sort((p, q) => q.days - p.days)[0];
  return b ? b.from * 60 + 25 : null;
}

const BUSY = new Set(["exam", "deadline", "ext-exam", "ext-deadline", "allday"]);
const clashes = (blocks, day, start, end) => blocks.some((b) => b.day === day && !b.done && !BUSY.has(b.cal) && b.start_min < end && b.end_min > start);

/**
 * A time for one Life Admin task. `task`: { mins, due (YYYY-MM-DD) }. `blocks`: plan blocks; `rest`: weekdays the
 * learner keeps free. Returns { day, start_min, end_min, line, why } or null (no rhythm yet, or no gap before it's due).
 */
export function adminSlot({ rhythm, task = {}, blocks = [], rest = [], now = Date.now() } = {}) {
  if (!rhythm || !(Number(task.mins) > 0)) return null;
  const mins = Math.min(120, Number(task.mins)), today = dayOf(now), nowMin = new Date(now).getHours() * 60 + new Date(now).getMinutes();
  // flat bands first (they're around, but it's not their sharpest time), then usual ones; most-used first; never sharp
  const order = [...rhythm.bands.filter((b) => b.status === "flat"), ...rhythm.bands.filter((b) => b.status === "usual")]
    .filter((b) => b.days >= 2).sort((p, q) => (p.status === q.status ? q.days - p.days : p.status === "flat" ? -1 : 1));
  if (!order.length) return null;
  const last = task.due && task.due >= today ? task.due : null;
  for (let k = 0; k < R.slotDays; k++) {
    const day = dayOf(now + k * DAY); if (last && day > last) break;
    const w = new Date(`${day}T12:00:00`).getDay(); if (rest.includes(w) || w === rhythm.weak) continue;
    for (const b of order) {
      const start = b.from * 60 + 25, end = start + mins;   // 25 past, not on the hour: easier to act on than a round time
      if (start < R.earliest || end > Math.max(R.latest, b.to * 60) || (day === today && start <= nowMin + 10) || clashes(blocks, day, start, end)) continue;
      const when = day === today ? "today" : day === dayOf(now + DAY) ? "tomorrow" : WEEKDAYS[w];
      return { day, start_min: start, end_min: end, line: `${when === "today" || when === "tomorrow" ? when[0].toUpperCase() + when.slice(1) : when} at ${clock(start)}`,
        why: b.status === "flat" ? "A time you're usually around, but not your sharpest: good for admin, so your best hours stay for study." : "A time you're usually around, outside your sharpest hours." };
    }
  }
  return null;
}

/**
 * Recalibration: has the learner's study moved, or shrunk, for two weeks running? One offer (offers.js shape), or null.
 * @param {{ reviews?: object[], dailyMinutes?: number, now?: number }} c
 */
export function recalibration({ reviews = [], dailyMinutes = 20, now = Date.now() } = {}) {
  const ss = sessionsOf(reviews).filter((s) => s.n >= 3 && s.start <= now);
  const recent = ss.filter((s) => now - s.start <= R.recentDays * DAY), before = ss.filter((s) => now - s.start > R.recentDays * DAY && now - s.start <= R.beforeDays * DAY);
  if (recent.length < R.recentMin || before.length < R.beforeMin) return null;
  const minuteOf = (s) => { const d = new Date(s.start); return d.getHours() * 60 + d.getMinutes(); };
  const rNow = median(recent.map(minuteOf)), rWas = median(before.map(minuteOf));
  if (Math.abs(rNow - rWas) >= R.shiftMin) {
    const to = Math.max(6 * 60, Math.round((rNow - 5) / 5) * 5);
    return offer({ id: "recal:time", kind: "recalibrate", inferred: true, rank: 44, cooldown: 21, yes: "Adjust the plan", no: "It's temporary",
      line: `You've been studying around ${clock(Math.round(rNow / 5) * 5)} lately, rather than ${clock(Math.round(rWas / 5) * 5)}. Adjust the plan, or is this temporary?`,
      basis: `The middle start time of your last ${recent.length} sessions, against ${before.length} in the weeks before. Adjusting moves your study times and the Morning Door with it; you can change either any time.`,
      act: { kind: "recal-time", minute: to, shift: Math.round((rNow - rWas) / 15) * 15 } });
  }
  const mNow = median(recent.map((s) => s.minutes)), mWas = median(before.map((s) => s.minutes));
  if (mWas >= R.minLong && mNow <= mWas * R.shrink) {
    const m = Math.max(5, Math.round(mNow / 5) * 5);
    if (m >= dailyMinutes) return null;
    return offer({ id: "recal:length", kind: "recalibrate", inferred: true, rank: 43, cooldown: 21, yes: `Plan ${m}-minute days`, no: "It's temporary",
      line: `Your sessions have been about ${Math.round(mNow)} minutes lately, down from about ${Math.round(mWas)}. Adjust the plan, or is this temporary?`,
      basis: `The middle length of your last ${recent.length} sessions, against ${before.length} in the weeks before. A shorter plan that gets done beats a longer one that doesn't.`,
      act: { kind: "dose", from: dailyMinutes, minutes: m } });
  }
  return null;
}
