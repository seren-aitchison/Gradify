// Gradify Intelligence: the scheduling engine. Turns ranked priorities into a realistic study day that fits
// the learner's own availability, energy and daily time, with protected breaks; and, when a planned session is
// missed, moves Gradify's own blocks into free time without cramming, and says what changed and why.
// It never moves anything the learner added themselves (only blocks with `auto: true` are Gradify's).
// Pure, so Node can test it.
import { DAY, dayKey, minuteOf, hhmm } from "./memory.js";

export const INTEL_DEFAULTS = {
  autonomy: "suggest",            // "suggest": propose changes · "auto": rearrange Gradify's own blocks
  energy: "none",                 // "morning": hardest first · "evening": lighter first · "none": by priority
  weekday: [{ from: 17 * 60, to: 21 * 60 }],
  weekend: [{ from: 10 * 60, to: 13 * 60 }],
  breakEvery: 45, breakLen: 10,
};
export const intelOf = (learner) => ({ ...INTEL_DEFAULTS, ...(learner?.intel || {}) });
const isWeekend = (day) => [0, 6].includes(new Date(`${day}T12:00:00`).getDay());
// a rest day (intel.rest: weekdays, 0 = Sunday) has no study time: Gradify never plans on it, so not every day is filled
export const windowsFor = (day, intel) => (intel.rest?.includes(new Date(`${day}T12:00:00`).getDay()) ? [] : (isWeekend(day) ? intel.weekend : intel.weekday) || []);

// free intervals: the availability windows, minus anything already in the calendar, minus time already gone
export function freeIntervals(day, { windows, existing = [], now = Date.now() }) {
  let free = windows.map((w) => ({ from: w.from, to: w.to }));
  const cut = (a, b) => { free = free.flatMap((f) => (b <= f.from || a >= f.to ? [f] : [...(a > f.from ? [{ from: f.from, to: a }] : []), ...(b < f.to ? [{ from: b, to: f.to }] : [])])); };
  // everything in the calendar is busy, except all-day events that aren't "away" (birthdays, reminders)
  for (const b of existing.filter((x) => x.day === day && x.cal !== "allday")) cut(b.start_min, b.end_min);
  if (day === dayKey(now)) cut(0, Math.ceil(minuteOf(now) / 5) * 5);
  return free.filter((f) => f.to - f.from >= 5).sort((a, b) => a.from - b.from);
}

/**
 * A study day. `minutes` is the time the learner has (their daily minutes, or "I've got two hours").
 * @returns {{ blocks: object[], used: number, left: object[] }}
 */
export function planDay({ items = [], day, minutes = 20, intel = INTEL_DEFAULTS, existing = [], now = Date.now() } = {}) {
  let free = freeIntervals(day, { windows: windowsFor(day, intel), existing, now });
  // a time of day the learner is known to get study done in (kit/intel/calibrate.js) is used first
  if (intel.prefer) { const p = intel.prefer, hit = (f) => f.to > p.from && f.from < p.to; free = [...free.filter(hit), ...free.filter((f) => !hit(f))]; }
  let order = items.filter((x) => x.mins > 0);
  if (intel.energy === "morning") order = [...order.filter((x) => x.weight === "hard"), ...order.filter((x) => x.weight !== "hard")];
  if (intel.energy === "evening") order = [...order.filter((x) => x.weight !== "hard"), ...order.filter((x) => x.weight === "hard")];
  const blocks = [], left = [];
  let budget = minutes, focus = 0, slot = 0, at = free[0]?.from ?? null;
  const place = (len) => {
    while (slot < free.length) {
      if (at == null || at < free[slot].from) at = free[slot].from;
      if (free[slot].to - at >= len) { const s = at; at += len; return s; }
      slot++; at = null;
    }
    return null;
  };
  for (const x of order) {
    if (budget < 5) { left.push(x); continue; }
    if (focus >= intel.breakEvery && blocks.length) {
      const s = place(intel.breakLen);
      if (s != null) { blocks.push({ day, start_min: s, end_min: s + intel.breakLen, title: "Break", kind: "break", tag: "Protected break", why: "Short breaks keep focus and help memory settle." }); focus = 0; }
    }
    const len = Math.max(5, Math.min(x.mins, budget));
    const s = place(len);
    if (s == null) { left.push(x); continue; }
    blocks.push({ day, start_min: s, end_min: s + len, title: x.title, kind: x.kind, tag: x.tag, why: x.why, href: x.href, id: x.id });
    budget -= len; focus += len;
  }
  if (minutes >= 60 && blocks.length > 2) {
    const s = place(10);
    if (s != null) blocks.push({ day, start_min: s, end_min: s + 10, title: "Wrap-up", kind: "wrap", tag: "Daily wrap-up", why: "Check what moved, and let Gradify reschedule anything unfinished." });
  }
  return { blocks, used: minutes - budget, left, free };
}

/**
 * Missed sessions, by the replan rules (minutes of the strategy session, "Replan rules"):
 *   silent    a missed block moves to the next free slot that keeps that day within the learner's daily time: the load
 *             doesn't go up, so nobody is told off or asked (`moves`);
 *   prompted  if the only way to fit it is a longer day (up to 125%), it isn't moved: the learner is asked, with the
 *             numbers ("today is 30 minutes instead of 20"), and decides (`asks`);
 *   never     raise the load without asking, move the learner's own blocks, or cram past 125%.
 * @returns {{ missed: object[], moves: object[], asks: object[], unplaced: object[] }}
 */
export function reschedule({ blocks = [], minutes = 20, intel = INTEL_DEFAULTS, now = Date.now(), horizon = 7 } = {}) {
  const today = dayKey(now), nowMin = minuteOf(now);
  // a session the learner pinned, marked a priority or made part of a routine stays where it is
  const missed = blocks.filter((b) => b.auto && !b.done && !b.m?.pinned && !b.m?.prio && !b.m?.rule && (b.cal || "study") === "study" && (b.day < today || (b.day === today && b.end_min <= nowMin)) && b.day >= dayKey(now - 7 * DAY));
  const taken = blocks.filter((b) => !missed.includes(b) && b.day >= today);
  const load = (d) => taken.filter((b) => b.day === d && (b.cal || "study") === "study").reduce((a, b) => a + b.end_min - b.start_min, 0);
  const weekday = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { weekday: "long" });
  const slot = (cap, len) => {
    for (let k = 0; k < horizon; k++) {
      const d = dayKey(now + k * DAY);
      if (load(d) + len > cap) continue;
      const f = freeIntervals(d, { windows: windowsFor(d, intel), existing: taken, now }).find((x) => x.to - x.from >= len);
      if (f) return { day: d, start_min: f.from, end_min: f.from + len };
    }
    return null;
  };
  const moves = [], asks = [], unplaced = [];
  for (const b of [...missed].sort((x, y) => (x.day + x.start_min).localeCompare(y.day + y.start_min))) {
    const len = b.end_min - b.start_min;
    const to = slot(minutes, len);
    if (to) {
      moves.push({ id: b.id, title: b.title, silent: true, from: { day: b.day, start_min: b.start_min }, to, why: `Missed on ${weekday(b.day)}: moved to free time that keeps ${to.day === today ? "today" : "that day"} within your daily study time.` });
      taken.push({ ...b, ...to });
      continue;
    }
    const longer = slot(minutes * 1.25, len);
    if (longer) {
      const before = load(longer.day), after = before + len, when = longer.day === today ? "today" : weekday(longer.day);
      asks.push({ id: b.id, title: b.title, from: { day: b.day, start_min: b.start_min }, to: longer, before, after,
        line: `You missed ${b.title} on ${weekday(b.day)}. To stay on track, ${when} would be ${after} minutes instead of ${before || minutes}. Want to do that, or leave it for later?` });
      continue;
    }
    unplaced.push({ id: b.id, title: b.title, why: "No free time this week without overloading a day. It stays in your list instead of being crammed in." });
  }
  return { missed, moves, asks, unplaced };
}

export const fmtRange = (b) => `${hhmm(b.start_min)}–${hhmm(b.end_min)}`;
