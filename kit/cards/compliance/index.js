// The Work card: what an institution has assigned (kit/institutions/, strategy minutes §12). It's a guest in the
// wallet, tagged "Work", and only exists for someone who was assigned something (registry trigger: "assigned").
// Its screen is #/work (kit/app/work-views.js). Imports only kit/cards/shared/ (cards never import each other).
import { face } from "../shared/face.js";

const day = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
const left = (a, b) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 864e5);

/** Today's one action: an invitation to answer first, then the soonest open card. null when nothing is assigned. */
export function complianceFace({ work = [], today = new Date().toISOString().slice(0, 10) } = {}) {
  const by = (s) => work.filter((w) => w.status === s).sort((a, b) => String(a.due).localeCompare(String(b.due)))[0];
  const inv = by("invited"), acc = by("accepted");
  if (inv) return face(`${inv.institution} has assigned you ${inv.card}${inv.due ? `. Due ${day(inv.due)}` : ""}`, "#/work", { cta: "Have a look" });
  if (acc) { const n = acc.due ? left(today, acc.due) : null;
    return face(`${acc.card}${n == null ? "" : n < 0 ? `, was due ${day(acc.due)}` : n === 0 ? ", due today" : n === 1 ? ", due tomorrow" : `, due ${day(acc.due)}`}`, "#/work", { cta: "Open" }); }
  return null;
}
export { complianceFace as todayFace };
