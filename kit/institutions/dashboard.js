// The admin's completion-only dashboard (strategy minutes §12, step 6): name, card, completion status, timestamp.
// Never grades, scores, time on task, usage patterns, other cards or personal data. The server only returns those
// fields (admin_completions); this projects them again, so a field added to a response one day can't leak onto the
// screen or into an export. "Overdue" is worked out from the due date the institution itself set. Pure.
import { daysBetween } from "./rules.js";

export const STATUS_LABEL = { invited: "Invited", accepted: "Accepted", completed: "Completed", declined: "Declined", withdrawn: "Access withdrawn" };
export const SHOWN = ["name", "card", "status", "at", "due"];
const OPEN = new Set(["invited", "accepted"]);

/** One row, cut down to what the dashboard may show. */
export const project = (r = {}) => ({ name: String(r.name ?? "").slice(0, 60), card: String(r.card ?? "").slice(0, 80),
  status: STATUS_LABEL[r.status] ? r.status : "invited", at: r.at || null, due: r.due || null });

/** The dashboard: rows sorted by card then name, and per-card counts. `today` is yyyy-mm-dd. */
export function board(rows = [], { today = new Date().toISOString().slice(0, 10) } = {}) {
  const list = rows.map(project).map((r) => ({ ...r, overdue: OPEN.has(r.status) && Boolean(r.due) && daysBetween(today, r.due) < 0 }))
    .sort((a, b) => a.card.localeCompare(b.card) || a.name.localeCompare(b.name));
  const by = new Map();
  for (const r of list) {
    const c = by.get(r.card) || { card: r.card, total: 0, completed: 0, outstanding: 0, overdue: 0, declined: 0, withdrawn: 0 };
    c.total++;
    if (r.status === "completed") c.completed++; else if (OPEN.has(r.status)) c.outstanding++; else c[r.status]++;
    if (r.overdue) c.overdue++;
    by.set(r.card, c);
  }
  return { rows: list, cards: [...by.values()] };
}
const csvCell = (v) => { const s = String(v ?? "").replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""'); return /[",\n]/.test(s) ? `"${s}"` : s; };
/** An audit-ready export: the same fields, nothing more. Cells that start like a formula are defused. */
export function toCsv(rows = []) {
  const head = ["Name", "Card", "Status", "Time", "Due"];
  return [head, ...rows.map(project).map((r) => [r.name, r.card, STATUS_LABEL[r.status], r.at || "", r.due || ""])].map((l) => l.map(csvCell).join(",")).join("\n") + "\n";
}
