// The phone task list: today's counts, the finished list, and a calm "time left" line. No points, no streaks, nothing red for late.
// Pure; tested in Node (tests/taskhome.test.mjs).
const open = (r) => !["done", "skipped", "archived"].includes(r.status);
const dueOf = (r) => r.cutoff || r.due || (r.kind === "temporal" ? r.start : null);
const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
const tasks = (recs) => recs.filter((r) => !r.archived && r.kind === "actionable");

/** { done, total, left, mins }: tasks finished today out of those finished today plus still open in this list */
export function dayStats(recs = [], shown = [], now = new Date()) {
  const finished = tasks(recs).filter((r) => r.status === "done" && r.extra?.doneAt && sameDay(r.extra.doneAt, now));
  const left = shown.filter(open);
  const focused = finished.reduce((a, r) => a + (Number(r.extra?.actualMins) > 0 ? Number(r.extra.actualMins) : 0), 0);
  return { done: finished.length, total: finished.length + left.length, left: left.length, focused, mins: left.reduce((a, r) => a + (Number(r.mins) > 0 ? Number(r.mins) : 0), 0) };
}
/** what you have finished lately, newest first */
export const finished = (recs = [], limit = 60) => tasks(recs).filter((r) => r.status === "done").sort((a, b) => String(b.extra?.doneAt || "").localeCompare(String(a.extra?.doneAt || ""))).slice(0, limit);

export const minsText = (m) => (!m ? "0m" : m < 60 ? `${m}m` : `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ""}`);
/** "Due in 3h", "Due today", "Tomorrow", "Earlier: 2 days ago", or "" with no date */
export function timeLeft(r, now = new Date()) {
  const d = dueOf(r); if (!d) return "";
  const t = Date.parse(d); if (!Number.isFinite(t)) return "";
  const ms = t - +now, hasTime = /T\d\d:\d\d/.test(String(d)) && !/T00:00(:00)?(\.000)?Z?$/.test(String(d));
  if (ms < 0 && !sameDay(t, now)) { const days = Math.max(1, Math.round(-ms / 864e5)); return `Earlier: ${days} day${days === 1 ? "" : "s"} ago`; }
  if (sameDay(t, now)) return hasTime && ms > 0 ? `Due in ${ms >= 36e5 ? `${Math.floor(ms / 36e5)}h` : `${Math.max(1, Math.round(ms / 6e4))}m`}` : "Due today";
  const days = Math.round((new Date(t).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 864e5);
  return days === 1 ? "Tomorrow" : `In ${days} days`;
}
