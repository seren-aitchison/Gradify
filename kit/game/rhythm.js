// The thinking side of the dots board (kit/game/dots-view.js). All pure, all on the device.
//   Rhythm finder   when in the day the learner actually gets things done: lessons and reviews the app saw (verified),
//                   focus sessions, and the times habits were ticked, folded onto a 24-hour clock with recent days
//                   counting more; the peak two-hour windows are the suggestion
//   Keep it fresh   spaced repetition for skills: a quick "still got it?" at 3, 7, 14, 30 days and on, back to the
//                   start when it's shaky, so a song, a deck or a recipe doesn't fade
//   Runway          a countdown to an exam or deadline with a daily minimum that gets there without cramming
//   Sunday reset    a sixty-second end-of-week card: the last seven dots, the quests, the bench, next week's lineup
//   Morning brief   yesterday in a line, today's top three, who's left a slipstream open
import { esc } from "../core/text.js";

const DAY = 864e5;
const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const at = (d) => new Date(`${d}T12:00:00`).getTime();
const r2 = (n) => Math.round(n * 100) / 100;

// ---------- the rhythm finder ----------
/** points: [{ t (ms), w (weight) }] from the last `days`. → { hist[24] (0..1, the peak hour 1), peaks: [{ from, to,
 *  share }], n, ok }. Each point counts less the older it is (half as much after a month); a peak is the best
 *  two-hour window, and a second one if it's well clear of the first and carries a fair share. */
export function rhythmOf(points = [], { now = Date.now(), days = 90, min = 12 } = {}) {
  const h = new Array(24).fill(0); let n = 0;
  for (const p of points) {
    const age = (now - p.t) / DAY; if (!(age >= 0 && age <= days)) continue;
    const w = (p.w ?? 1) * 0.5 ** (age / 30); h[new Date(p.t).getHours()] += w; n++;
  }
  const total = h.reduce((a, b) => a + b, 0), top = Math.max(...h) || 1;
  const win = (s) => h[s] + h[(s + 1) % 24], rank = (s) => win(s) + h[s] * 1e-3;   // a tie goes to the window that starts on the busy hour
  const order = Array.from({ length: 24 }, (_, s) => s).sort((a, b) => rank(b) - rank(a));
  const peaks = [];
  for (const s of order) {
    if (peaks.length === 2) break;
    if (peaks.some((p) => Math.min((s - p.from + 24) % 24, (p.from - s + 24) % 24) < 4)) continue;
    const share = total ? win(s) / total : 0;
    if (peaks.length && share < 0.15) break;
    peaks.push({ from: s, to: (s + 2) % 24, share });
  }
  return { hist: h.map((v) => v / top), peaks, n, ok: n >= min && total > 0 };
}
export const hourName = (hr) => (hr === 0 ? "midnight" : hr === 12 ? "noon" : hr < 12 ? `${hr}am` : `${hr - 12}pm`);
export function rhythmLine(r) {
  if (!r.ok) return `A couple of weeks more of lessons and ticks and this will find your best hours (${r.n} so far).`;
  const [a, b] = r.peaks, w = (p) => `${hourName(p.from)} to ${hourName(p.to)}`;
  return b ? `You get most done from ${w(a)}, and again from ${w(b)}. Put the hard things there.` : `You get most done from ${w(a)}. Put the hard things there.`;
}
/** the 24-hour clock: a bar per hour around a ring (midnight at the top), the peak windows as a soft arc */
export function rhythmSvg(r, { size = 240 } = {}) {
  const c = size / 2, r0 = size * 0.22, r1 = size * 0.44;
  const pol = (hr, rad) => { const a = (hr / 24) * Math.PI * 2 - Math.PI / 2; return [c + Math.cos(a) * rad, c + Math.sin(a) * rad]; };
  const arc = (p) => { const [x0, y0] = pol(p.from, r1 + 9), [x1, y1] = pol(p.from + 2, r1 + 9); return `<path d="M${r2(x0)} ${r2(y0)} A${r2(r1 + 9)} ${r2(r1 + 9)} 0 0 1 ${r2(x1)} ${r2(y1)}" fill="none" stroke="var(--dt-accent)" stroke-width="5" stroke-linecap="round" stroke-opacity=".85"/>`; };
  const bars = r.hist.map((v, hr) => {
    const inPeak = r.ok && r.peaks.some((p) => (hr - p.from + 24) % 24 < 2), [x0, y0] = pol(hr + 0.5, r0), [x1, y1] = pol(hr + 0.5, r0 + Math.max(0.04, v) * (r1 - r0));
    return `<line x1="${r2(x0)}" y1="${r2(y0)}" x2="${r2(x1)}" y2="${r2(y1)}" stroke="${inPeak ? "var(--dt-accent)" : "currentColor"}" stroke-opacity="${inPeak ? 1 : 0.22}" stroke-width="${r2((Math.PI * 2 * r0) / 24 * 0.55)}" stroke-linecap="round"/>`;
  }).join("");
  const labels = [[0, "12am"], [6, "6am"], [12, "12pm"], [18, "6pm"]].map(([hr, l]) => { const [x, y] = pol(hr, r0 - 14); return `<text x="${r2(x)}" y="${r2(y + 3)}" font-size="9" font-weight="600" text-anchor="middle" fill="currentColor" fill-opacity=".5">${l}</text>`; }).join("");
  const label = r.ok ? `Your day: most done ${r.peaks.map((p) => `${hourName(p.from)} to ${hourName(p.to)}`).join(" and ")}` : "Your day, still filling in";
  return `<svg class="dt-rhythm" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(label)}">${r.ok ? r.peaks.map(arc).join("") : ""}${bars}${labels}</svg>`;
}

// ---------- keep it fresh: spaced check-ins for skills ----------
export const SKILL_STEPS = [3, 7, 14, 30, 60, 120];
/** a new skill learnt today: first check-in in three days */
export function newSkill(name, { now = Date.now(), icon = "sparkles" } = {}) {
  const n = String(name || "").trim().slice(0, 40); if (!n) throw new Error("Name the skill first.");
  const d = dayKey(now); return { id: `s:${d}:${Math.random().toString(36).slice(2, 7)}`, name: n, icon, start: d, step: 0, next: dayKey(at(d) + SKILL_STEPS[0] * DAY), log: [] };
}
export const dueSkills = (skills = [], now = Date.now()) => (skills || []).filter((s) => !s.retired && s.next <= dayKey(now)).sort((a, b) => (a.next < b.next ? -1 : 1));
/** a check-in: "ok" moves it a step further out; "shaky" starts again at three days */
export function checkSkill(s, ok, { now = Date.now() } = {}) {
  const d = dayKey(now), step = ok ? Math.min(SKILL_STEPS.length - 1, s.step + 1) : 0;
  return { ...s, step, next: dayKey(at(d) + SKILL_STEPS[step] * DAY), log: [...(s.log || []), { d, ok: !!ok }].slice(-30) };
}
export function skillLine(s, now = Date.now()) {
  const n = Math.round((at(s.next) - at(dayKey(now))) / DAY), ok = (s.log || []).filter((x) => x.ok).length;
  return `${ok ? `${ok} check-in${ok === 1 ? "" : "s"} kept` : "Learnt"} · next ${n <= 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`}`;
}

// ---------- the runway to a deadline ----------
/** deadline: { name, day, set (day it was set), goal (total of the habit's units, optional) }; done: how much of the
 *  habit since it was set. → { left (days, today included), passed, perDay, pace ("ahead" | "on" | "behind" | null),
 *  share } */
export function runwayOf(deadline, done = 0, { now = Date.now() } = {}) {
  if (!deadline?.day) return null;
  const today = dayKey(now), left = Math.round((at(deadline.day) - at(today)) / DAY);
  if (left < 0) return { left, passed: true };
  const goal = Number(deadline.goal) || 0, rest = Math.max(0, goal - done), days = Math.max(1, left);
  const perDay = goal ? rest / days : 0;
  const total = Math.max(1, Math.round((at(deadline.day) - at(deadline.set || today)) / DAY)), gone = total - left;
  const expected = goal ? goal * (gone / total) : 0, pace = !goal ? null : done >= goal ? "ahead" : done >= expected * 1.05 ? "ahead" : done >= expected * 0.9 ? "on" : "behind";
  return { left, passed: false, perDay, rest, pace, share: goal ? Math.min(1, done / goal) : 0, total };
}
/** a daily minimum in steps the habit can log (study hours: half an hour, an hour…), never less than the smallest */
export function dailyMin(perDay, options = [[0.5], [1], [2], [3], [4], [5], [6], [7], [8]]) {
  const steps = options.map(([v]) => v).sort((a, b) => a - b); if (!(perDay > 0)) return 0;
  return steps.find((v) => v >= perDay - 1e-9) ?? steps.at(-1);
}

// ---------- Sunday reset ----------
/** the Monday of a day's week, as a key: the week a reset belongs to */
export const weekOf = (now = Date.now()) => { const d = new Date(now); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return dayKey(d.getTime()); };
/** is the reset due? Sundays, and Monday mornings until noon for a week that wasn't reset */
export function resetDue(doneFor, now = Date.now()) {
  const d = new Date(now), dow = d.getDay(), wk = dow === 1 ? weekOf(now - DAY) : weekOf(now);
  if (doneFor === wk) return null;
  return dow === 0 || (dow === 1 && d.getHours() < 12) ? wk : null;
}

// ---------- the morning brief ----------
/** today's top three: what's not done yet, chained anchors and the deadline's habit first, then the steadiest (the
 *  ones the week rests on). rows: [{ id, name, done, c (consistency 0..1) }] */
export function topThree(rows = [], { first = [] } = {}) {
  const f = new Set(first);
  return rows.filter((r) => !r.done).sort((a, b) => (f.has(b.id) - f.has(a.id)) || b.c - a.c).slice(0, 3);
}
export const isMorning = (now = Date.now()) => { const h = new Date(now).getHours(); return h >= 4 && h < 12; };
/** the brief as words: { title, lines: [string] }, the same text the card shows and the lock-screen notification carries */
export function briefOf({ yesterday = { done: 0, total: 0 }, momentum = null, top = [], slips = [], due = [], runway = null, deadline = null }) {
  const lines = [];
  lines.push(yesterday.total ? `Yesterday: ${yesterday.done} of ${yesterday.total}${yesterday.done === yesterday.total ? ", a perfect day" : ""}${momentum?.n ? ` · ${momentum.n} of the last ${momentum.of} days` : ""}.` : momentum?.n ? `${momentum.n} of the last ${momentum.of} days.` : "A fresh day.");
  if (runway && !runway.passed && deadline) lines.push(`${runway.left === 0 ? `${deadline.name} is today` : `${runway.left} day${runway.left === 1 ? "" : "s"} to ${deadline.name}`}.`);
  if (top.length) lines.push(`Today: ${top.map((t) => t.name).join(", ")}.`);
  if (due.length) lines.push(`Check in on ${due.map((s) => s.name).slice(0, 2).join(" and ")}.`);
  if (slips.length) lines.push(`${slips[0].name} is on ${slips[0].habit}${slips.length > 1 ? ` (and ${slips.length - 1} more)` : ""}: ride the slipstream.`);
  return { title: "Good morning", lines };
}

// ---------- the week in review ----------
/** a day's depth, 0..1, the same as the year's "Effort" shading: how much of the day was in (40%), its focus minutes
 *  (40%, full at 90) and whether a focus block was finished as planned (20%). A day with nothing in is 0, and is rest */
export function dayEffort({ done = 0, total = 0, min = 0, ok = false } = {}) {
  if (!done) return 0;
  return 0.4 * (total ? Math.min(1, done / total) : 0) + 0.4 * Math.min(1, Math.max(0, min) / 90) + (ok ? 0.2 : 0);
}
/** 0..1 → the dot levels 0–4 (anything in is at least 1) */
export const effortLevel = (score = 0) => (score <= 0 ? 0 : Math.max(1, Math.min(4, Math.ceil(score * 4))));
const dayLong = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { weekday: "long" });
/** the week, calmly: days [{ d, done, total }] (oldest first, up to today), focus Map(d → { min, ok, blocks }), back
 *  Set(the days you came back after time away). { rows, daysIn, checkins, focusMin, blocks, comebacks, effort (0–100),
 *  line (one short, kind sentence: never "missed" or "failed"), cta: { mins, label }, light } */
export function weekReview(days = [], { focus = new Map(), back = new Set() } = {}) {
  const rows = days.map((c) => {
    const f = focus.get(c.d) || {}, min = Number(f.min) || 0, score = dayEffort({ done: c.done, total: c.total, min, ok: !!f.ok });
    return { d: c.d, done: c.done || 0, total: c.total || 0, min, blocks: Number(f.blocks) || 0, score, lvl: effortLevel(score), back: back.has(c.d) && c.done > 0 };
  });
  const daysIn = rows.filter((r) => r.done).length, checkins = rows.reduce((a, r) => a + r.done, 0);
  const focusMin = Math.round(rows.reduce((a, r) => a + r.min, 0)), blocks = rows.reduce((a, r) => a + r.blocks, 0);
  const comebacks = rows.filter((r) => r.back).map((r) => r.d), effort = rows.length ? Math.round((100 * rows.reduce((a, r) => a + r.score, 0)) / rows.length) : 0;
  const deepest = rows.filter((r) => r.min >= 5).sort((a, b) => b.min - a.min)[0];
  let line;
  if (comebacks.length) { const c = rows.find((r) => r.d === comebacks[0]); line = c.min >= 5 ? `Coming back on ${dayLong(c.d)} with ${Math.round(c.min)} minutes got the week moving.` : `You came back on ${dayLong(c.d)}. That's the part that counts.`; }
  else if (blocks >= 3) line = `${blocks} focus blocks finished as planned: steady beats long.`;
  else if (daysIn >= 5) line = `In dots ${daysIn} of ${rows.length} days: a calm, steady baseline.`;
  else if (deepest) line = `${dayLong(deepest.d)} was your deepest day: ${Math.round(deepest.min)} minutes of focus.`;
  else if (daysIn) line = `${daysIn} day${daysIn === 1 ? "" : "s"} in dots. Small weeks still count.`;
  else line = "A lighter week. One easy dot is all it takes to pick back up.";
  const light = daysIn <= 2 || (comebacks.length > 0 && daysIn <= 3);
  return { rows, daysIn, checkins, focusMin, blocks, comebacks, effort, line, cta: light ? { mins: 10, label: "Start 10 easy minutes" } : { mins: 25, label: "Start a 25m block" }, light };
}
