// What stays above the fold on Today: one thing to carry on with, the last two weeks at a glance, and at most one
// alert. Pure (strings in, strings out): tests/today-focus.test.mjs.
import { dayKey } from "../learning/insights.js";
import { icon } from "../core/icons.js";

/** activity and answers on each of the last `n` days, oldest first: [{ key, count }] */
export function recentDays(byDay = {}, reviews = [], { now = Date.now(), n = 14 } = {}) {
  const answered = {};
  for (const r of reviews) { const k = dayKey(Date.parse(r.reviewed_at)); answered[k] = (answered[k] || 0) + 1; }
  return Array.from({ length: n }, (_, i) => { const d = new Date(now); d.setDate(d.getDate() - (n - 1 - i)); const key = dayKey(d.getTime()); return { key, count: (byDay[key] || 0) + (answered[key] || 0) }; });
}
export function dotStripHtml(days) {
  const active = days.filter((d) => d.count).length;
  return `<a class="td-dots" href="#/progress" aria-label="You studied on ${active} of the last ${days.length} days. Open progress"><span aria-hidden="true">${days.map((d, i) => `<i class="${d.count ? "on" : ""}${i === days.length - 1 ? " today" : ""}"></i>`).join("")}</span><small>${active} of ${days.length} days</small></a>`;
}
/** the first of these that has something to say (each an HTML string or empty), and the rest in order */
export function pickAlert(candidates = []) {
  const at = candidates.findIndex((c) => String(c || "").trim());
  return { alert: at < 0 ? "" : candidates[at], rest: candidates.filter((c, i) => i !== at && String(c || "").trim()).join("\n") };
}

const STATES = { done: ["check", "Done"], progress: ["play", "In progress"], due: ["clock", "Due"], upcoming: ["route", "Upcoming"], review: ["layers", "Review"] };
/** a status pill: an icon and a word, so the state never rests on colour alone */
export function pill(state) {
  const [ic, word] = STATES[state] || [];
  return word ? `<span class="st st-${state}">${icon(ic)}${word}</span>` : "";
}
/** this week, Monday first, with the days that had any study marked */
export function weekDays(byDay = {}, reviews = [], { now = Date.now() } = {}) {
  const today = dayKey(now), monday = new Date(now); monday.setHours(12, 0, 0, 0); monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const count = Object.fromEntries(recentDays(byDay, reviews, { now: monday.getTime() + 6 * 864e5 }).map((d) => [d.key, d.count]));
  return Array.from({ length: 7 }, (_, i) => { const d = new Date(monday); d.setDate(d.getDate() + i); const key = dayKey(d.getTime()); return { key, letter: "MTWTFSS"[i], date: d.getDate(), active: !!count[key], today: key === today }; });
}
export function weekHtml(days) {
  return `<ol class="td-week" aria-label="This week">${days.map((d) => `<li class="${d.today ? "is-today" : ""}${d.active ? " on" : ""}"${d.today ? ' aria-current="date"' : ""}><span aria-hidden="true">${d.letter}</span><b>${d.date}</b><span class="sr-only">${d.active ? "studied" : ""}</span></li>`).join("")}</ol>`;
}
/** a thin ring filled to `share` (0 to 1); decoration only, the figure beside it says the same */
export const ringHtml = (share) => `<svg class="td-ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.9"/><circle cx="18" cy="18" r="15.9" pathLength="100" stroke-dasharray="${Math.round(Math.max(0, Math.min(1, share || 0)) * 100)} 100"/></svg>`;
