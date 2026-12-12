// Expiry dates, shared by every card that has them: Qualifications (certificates and licences) and Work (compliance
// training an institution assigns). Pure: no DOM, no storage. Dates are "YYYY-MM-DD" in the learner's own time zone.
// The wording is plain and calm: an expiry date is a fact, never a countdown or a warning sign.
const DAY = 864e5;
export const dayKey = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
export const daysBetween = (a, b) => Math.round((Date.parse(`${b}T12:00`) - Date.parse(`${a}T12:00`)) / DAY);
export const isDay = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || "");

/** "Fire safety expires in 12 days" / "expires today" / "expired 3 days ago". */
export function expiryLine(subject, days) {
  return days < 0 ? `${subject} expired ${-days === 1 ? "yesterday" : `${-days} days ago`}` : days === 0 ? `${subject} expires today` : `${subject} expires in ${days} ${days === 1 ? "day" : "days"}`;
}

/**
 * Items with an expiry date that has passed, or falls within `within` days, soonest first, each with days and a line.
 * @param {object[]} items  each with an expiry date under `field` and a name under `name`
 */
export function expiringItems(items = [], { now = Date.now(), within = 60, field = "expires", name = "subject" } = {}) {
  const today = dayKey(now);
  return items.filter((q) => isDay(q[field])).map((q) => ({ ...q, days: daysBetween(today, q[field]) })).filter((q) => q.days <= within)
    .sort((a, b) => a.days - b.days).map((q) => ({ ...q, line: expiryLine(q[name], q.days) }));
}

/** Add whole months to a date ("2026-01-31" + 1 → "2026-02-28"), the way certificates are dated. */
export function addMonths(day, months) {
  if (!isDay(day)) return null;
  const [y, m, d] = day.split("-").map(Number), t = new Date(Date.UTC(y, m - 1 + months, 1));
  const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  return `${t.getUTCFullYear()}-${String(t.getUTCMonth() + 1).padStart(2, "0")}-${String(Math.min(d, last)).padStart(2, "0")}`;
}
