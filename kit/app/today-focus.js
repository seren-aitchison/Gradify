// What stays above the fold on Today: one thing to carry on with, the last two weeks at a glance, and at most one
// alert. Pure (strings in, strings out): tests/today-focus.test.mjs.
import { dayKey } from "../learning/insights.js";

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
