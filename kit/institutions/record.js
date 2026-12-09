// The portable completion record (strategy minutes §12: "the completion record stays in the employee's wallet after they
// leave, as a lifelong record"). It's the person's own copy, made when they marked the card done; leaving an
// institution, or switching its grant off, never touches it. Pure: no DOM, no storage.
// Honest grade: the person recorded this and the institution assigned it. Nobody has co-signed it, so it carries the
// "self" Evidence Grade (kit/wallet/grade.js) and says who assigned it. A partner co-signature isn't built yet.
export const RECORD_TYPE = "gradify.completion-record";

/** A row of completion_records, as the portable record. No user id, no email, no name: only what it says. */
export function portableRecord(r = {}) {
  return { type: RECORD_TYPE, version: 1, card: String(r.template_name ?? r.card ?? ""), assignedBy: String(r.institution_name ?? r.institution ?? ""),
    due: r.due_date || r.due || null, completedAt: r.completed_at || r.completedAt || null, artifact: r.artifact?.kind || "completion_record",
    grade: "self", how: "Recorded by the person it belongs to. Assigned by the institution named above; not co-signed." };
}
/** The same record as an evidence-ledger row (kit/wallet/evidence.js shape, docs/STRATEGY-BUILD-PLAN.md §3b): private, graded self. */
export function ledgerRow(r = {}) {
  const p = portableRecord(r);
  return { id: r.id || null, card: "compliance", type: "lesson_completed", subject_ref: p.card, metrics: {},
    source: { kind: "institution", ref: r.assignment_id || r.assignmentId || null, name: p.assignedBy }, grade: "self", at: p.completedAt, visibility: "private" };
}
/** Every record as one file the person can keep: plain JSON, readable without Gradify. */
export const exportRecords = (rows = [], { now = new Date().toISOString() } = {}) =>
  JSON.stringify({ type: `${RECORD_TYPE}s`, version: 1, exportedAt: now, records: rows.map(portableRecord) }, null, 2);
/** The record's one line for the wallet. */
export function recordLine(r = {}) {
  const p = portableRecord(r), d = p.completedAt ? new Date(p.completedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
  return `${p.card}${p.assignedBy ? `, assigned by ${p.assignedBy}` : ""}${d ? `, done ${d}` : ""}`;
}
