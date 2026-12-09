// Card templates and deadline rules (strategy minutes §12, "Institution card activation flow", steps 1 to 3).
// A template is: a name, a deadline rule ("annually, 30 days before expiry"), the artifact that proves it's done
// ("completion record with timestamp") and an audience label ("all site staff"). Pure: no DOM, no storage.
// The database checks the same rule shape (valid_deadline_rule in the institutions migration).
//   { kind: "once", date: "2027-03-14" }                 due on that date
//   { kind: "annual", lead_days: 30 }                    due a year after the last completion; opens lead_days earlier
//   { kind: "months", months: 36, lead_days: 60 }        the same, every n months (a 3-year refresher is months: 36)
export const ARTIFACTS = { completion_record: "Completion record with timestamp" };
export const GROUP_KINDS = { role: "Role", department: "Department", site: "Site" };

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const pad = (n) => String(n).padStart(2, "0");
const parts = (d) => d.split("-").map(Number);
/** yyyy-mm-dd plus n months, clamped to the end of a shorter month (31 Jan + 1 month is 28 or 29 Feb). */
export function addMonths(d, n) {
  const [y, m, day] = parts(d), t = (m - 1) + n, ny = y + Math.floor(t / 12), nm = ((t % 12) + 12) % 12;
  const last = new Date(Date.UTC(ny, nm + 1, 0)).getUTCDate();
  return `${ny}-${pad(nm + 1)}-${pad(Math.min(day, last))}`;
}
/** yyyy-mm-dd plus n days. */
export const addDays = (d, n) => new Date(Date.parse(`${d}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
/** Whole days from a to b (both yyyy-mm-dd). */
export const daysBetween = (a, b) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 864e5);
const validDate = (d) => ISO.test(d || "") && !Number.isNaN(Date.parse(`${d}T12:00:00Z`)) && new Date(`${d}T12:00:00Z`).toISOString().slice(0, 10) === d;

/** A rule from a form, cleaned, or null when it isn't one. */
export function cleanRule(r) {
  if (!r || typeof r !== "object") return null;
  const lead = (v) => { const n = Math.round(Number(v ?? 0)); return Number.isFinite(n) && n >= 0 && n <= 365 ? n : null; };
  if (r.kind === "once") return validDate(r.date) ? { kind: "once", date: r.date } : null;
  const lead_days = lead(r.lead_days); if (lead_days == null) return null;
  if (r.kind === "annual") return { kind: "annual", lead_days };
  if (r.kind === "months") { const months = Math.round(Number(r.months)); return months >= 1 && months <= 99 ? { kind: "months", months, lead_days } : null; }
  return null;
}
/** Plain words for a rule. */
export function describeRule(rule) {
  const r = cleanRule(rule); if (!r) return "";
  const lead = r.lead_days ? `, opening ${r.lead_days} ${r.lead_days === 1 ? "day" : "days"} before it's due` : "";
  if (r.kind === "once") return `Once, due ${new Date(`${r.date}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}`;
  if (r.kind === "annual") return `Every year${lead}`;
  return `Every ${r.months} ${r.months === 1 ? "month" : "months"}${lead}`;
}
/**
 * The next due date for a rule: a fixed date as set; otherwise the last completion (or the expiry date the record
 * gave) plus a year or n months. null when there's nothing to count from: the admin picks the first date when assigning.
 * `opens` is when the card reaches the person (the due date less lead_days).
 */
export function nextDue(rule, { lastCompleted = null, expires = null } = {}) {
  const r = cleanRule(rule); if (!r) return null;
  let due = null;
  if (r.kind === "once") due = r.date;
  else if (expires && validDate(expires)) due = expires;
  else if (lastCompleted && validDate(lastCompleted)) due = addMonths(lastCompleted, r.kind === "annual" ? 12 : r.months);
  return due ? { due, opens: addDays(due, -(r.lead_days || 0)) } : null;
}

/** A template from the admin's form: { ok, errors, template }. Nothing here asks for, or allows, anything about a person. */
export function validateTemplate(f = {}) {
  const clean = (s, n) => String(s ?? "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
  const errors = [], name = clean(f.name, 80), rule = cleanRule(f.rule), audience = clean(f.audience, 80) || null;
  if (name.length < 2) errors.push("Give the card a name.");
  if (!rule) errors.push("Choose when it's due.");
  if (f.artifact && !ARTIFACTS[f.artifact]) errors.push("Only a completion record is available for now.");
  return { ok: !errors.length, errors, template: errors.length ? null : { name, rule, artifact: "completion_record", audience } };
}
/** A group from the admin's form. */
export function validateGroup(f = {}) {
  const name = String(f.name ?? "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 60);
  return name && GROUP_KINDS[f.kind] ? { ok: true, group: { name, kind: f.kind } } : { ok: false, errors: [name ? "Choose a role, department or site." : "Give the group a name."] };
}
/** The due date to assign: the one picked, else what the rule works out. */
export function dueFor(rule, picked, ctx) { return validDate(picked) ? picked : nextDue(rule, ctx)?.due || null; }
