// Institutional deadline ingestion (strategy minutes §12): a school, employer or professional body's dates land in the
// person's plan with no typing. Only cards the person ACCEPTED are ingested (accepting is the consent), as plan blocks
// tagged source "institution:<assignment id>", which is how a changed date updates the same block later.
// Rules (R55): only the institution can change an institutional date (a block the person moved is put back), and
// nothing the person set themselves is ever touched, moved or removed: only blocks with an institution source are read.
// Pure: no DOM, no storage. client.js applies the result through the store.
const SOURCE = /^institution:[0-9a-f-]{36}$/;
export const sourceOf = (assignmentId) => `institution:${assignmentId}`;
export const isInstitutional = (b) => SOURCE.test(b?.source || "");
const START = 9 * 60, LENGTH = 30;   // a deadline is a marker on the day, at 09:00, like dates found in a person's notes

/**
 * The plan blocks the person's accepted, still-open cards ask for. `work` is my_work(): [{ id, card, institution, due, status }].
 * Past dates are left out (a missed deadline isn't a block on a past day).
 */
export function wantedBlocks(work = [], { today = new Date().toISOString().slice(0, 10) } = {}) {
  return work.filter((w) => w.status === "accepted" && /^\d{4}-\d{2}-\d{2}$/.test(w.due || "") && w.due >= today)
    .map((w) => ({ day: w.due, start_min: START, end_min: START + LENGTH, title: String(w.card).slice(0, 120), cal: "deadline", source: sourceOf(w.id) }));
}
/**
 * What to change in the plan. `existing` is the plan's blocks (any); only institutional ones are looked at.
 * @returns {{ add: object[], update: { id, day, title }[], remove: string[] }}
 */
export function reconcile(existing = [], wanted = []) {
  const have = new Map(existing.filter(isInstitutional).map((b) => [b.source, b]));
  const want = new Map(wanted.map((b) => [b.source, b]));
  const add = [], update = [], remove = [];
  for (const [src, w] of want) {
    const b = have.get(src);
    if (!b) add.push(w);
    else if (b.day !== w.day || b.title !== w.title || b.start_min !== w.start_min) update.push({ id: b.id, day: w.day, start_min: w.start_min, end_min: w.end_min, title: w.title });
  }
  // a card that was completed, declined, withdrawn or switched off no longer wants a block; one the person ticked off stays as their record
  for (const [src, b] of have) if (!want.has(src) && !b.done) remove.push(b.id);
  return { add, update, remove };
}
