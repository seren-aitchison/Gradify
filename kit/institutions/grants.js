// An institution card as a grant (docs/STRATEGY-BUILD-PLAN.md §3c: "a grant is { card, audience, fields[], expires }";
// strategy minutes §12). Accepting an invitation makes ONE grant, for one purpose: the institution may read the four
// fields below of that one card. It never changes the person's records (sharing creates a grant, it never changes a row),
// and the person can switch it off at any time, permanently. Pure: no DOM, no storage.
// The database holds the same thing in institution_grants and enforces it in admin_completions(); this file is what
// the app and the admin page use, and the tests hold both to the same four fields.
export const INSTITUTION_FIELDS = ["name", "card", "status", "at"];
export const FIELD_LABELS = { name: "your name, as you gave it to them", card: "the name of this card", status: "whether it's invited, accepted or done", at: "when" };
export const GRANT_CARD = "compliance";

/** The grant an accepted invitation makes. `fields` can only ever be narrower than the four, never wider. */
export function institutionGrant({ institutionId, fields = INSTITUTION_FIELDS, expires = null, at = Date.now() } = {}) {
  if (!institutionId) throw new Error("A grant is for one institution.");
  const f = INSTITUTION_FIELDS.filter((x) => fields.includes(x));
  if (!f.length) throw new Error("A grant needs at least one field.");
  return { card: GRANT_CARD, audience: `institution:${institutionId}`, fields: f, expires: expires || null, createdAt: at, revokedAt: null };
}
export const revoke = (g, at = Date.now()) => ({ ...g, revokedAt: g.revokedAt || at });
export const isLive = (g, now = Date.now()) => Boolean(g) && !g.revokedAt && (!g.expires || Date.parse(g.expires) > now);
/** What an institution can read of a row, if the grant is live: only the granted fields, nothing else, whatever the row holds. */
export function readThrough(g, row = {}, now = Date.now()) {
  if (!isLive(g, now)) return null;
  const out = {}; for (const f of g.fields) if (f in row) out[f] = row[f];
  return out;
}
/** A grant covers one card and one institution: it can't be used to read another card or answer for another institution. */
export const covers = (g, { card, institutionId }) => Boolean(g) && g.card === card && g.audience === `institution:${institutionId}`;
/** The one-line explanation shown before accepting, and in the wallet next to the card. */
export function seesLine(fields = INSTITUTION_FIELDS) {
  const f = INSTITUTION_FIELDS.filter((x) => fields.includes(x));
  return f.length ? `They can see ${f.map((x) => FIELD_LABELS[x]).join(", ")}. Nothing else, and not your other cards.` : "They can't see anything about this card.";
}
