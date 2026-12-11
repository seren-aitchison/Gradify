// The shared parts of Gradify Intelligence's quiet offers (strategy minutes §29, §35; docs/strategy/BACKWARDS.md).
// Pure: no DOM, no storage, nothing sent anywhere. Every rule that binds the rest of the intelligence lives here:
//   - one offer at a time (no backlog, never a list of things to fix)
//   - what the learner TOLD us beats what we inferred: an offer about something they set is never made
//   - an inference is asked, never stated: it carries "Tap and tell me I'm wrong", and a "wrong" answer is remembered
//   - the app never says "I noticed", and the numbers behind an offer show only when the learner taps "why?"
// Responses live in learner.intel.signals.answered: { [offerId]: { at, answer: "yes" | "no" | "wrong" } }.
export const DAY = 864e5;
export const WRONG_LINE = "Tap and tell me I'm wrong";

/** When a reviews / activity / ledger row happened (ms), whichever column the row came from. */
export const tOf = (r) => Date.parse(r?.at || r?.reviewed_at || r?.created_at || r?.t || "");
export const dayOf = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
export const median = (xs) => { const a = xs.filter(Number.isFinite).sort((p, q) => p - q); return a.length ? (a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2) : null; };
export const mean = (xs) => { const a = xs.filter(Number.isFinite); return a.length ? a.reduce((p, q) => p + q, 0) / a.length : null; };
export const pct = (x) => Math.round(x * 100);
export const right = (r) => r.rating !== "again";

/**
 * Study sessions, from review rows: a gap of more than 10 minutes starts a new one.
 * @returns {{ start: number, end: number, minutes: number, n: number, accuracy: number, ms: number[], rows: object[] }[]} oldest first
 */
export function sessionsOf(reviews = [], gap = 10 * 60e3) {
  const rows = reviews.map((r) => ({ r, t: tOf(r) })).filter((x) => Number.isFinite(x.t)).sort((a, b) => a.t - b.t);
  const out = [];
  for (const { r, t } of rows) {
    const cur = out.at(-1);
    if (cur && t - cur.end <= gap) { cur.end = t; cur.rows.push(r); }
    else out.push({ start: t, end: t, rows: [r] });
  }
  return out.map((s) => {
    const n = s.rows.length, ms = s.rows.map((r) => r.ms ?? r.response_ms).filter((x) => x > 0 && x < 120000);
    // a session's length is the span of its answers plus the last answer's own time (at least a minute)
    const minutes = Math.max(1, Math.round((s.end - s.start + (ms.at(-1) || 20000)) / 60e3));
    return { start: s.start, end: s.end, minutes, n, accuracy: s.rows.filter(right).length / n, ms, rows: s.rows };
  });
}

/**
 * An offer. `inferred` offers come from patterns in the learner's own data and always carry the confirmation line.
 * `toldBy` names the kind of thing the learner can set themselves (see toldOf in signals.js): if they have, no offer.
 * @param {{ id: string, kind: string, line: string, inferred?: boolean, toldBy?: string|null, yes?: string, no?: string, alt?: { label: string, act: object }, act?: object, basis?: string, rank?: number, cooldown?: number }} o
 */
export function offer({ id, kind, line, inferred = false, toldBy = null, yes = "Try it", no = "Not now", alt = null, act = null, basis = "", rank = 50, cooldown = 14 }) {
  return { id, kind, line, inferred, toldBy, yes, no, alt, wrong: inferred ? WRONG_LINE : null, act, basis, rank, cooldown };
}

/**
 * What the learner has already answered or told us, applied to a list of offers.
 * `answered`: the saved answers. A "no" rests an offer for its cooldown, a "wrong" for two months, a "yes" for a week
 * (the change it made is its own answer). Inferred offers about something the learner set themselves are dropped.
 */
export function filterOffers(offers = [], { answered = {}, told = new Set(), now = Date.now() } = {}) {
  return offers.filter((o) => {
    if (!o) return false;
    if (o.inferred && o.toldBy && told.has(o.toldBy)) return false;
    const a = answered[o.id]; if (!a) return true;
    const days = a.answer === "wrong" ? 60 : a.answer === "yes" ? 7 : o.cooldown;
    return now - a.at > days * DAY;
  });
}

/** The one offer for now: the highest rank, never two at once. */
export const pickOne = (offers = []) => [...offers].sort((a, b) => b.rank - a.rank)[0] || null;

/** Save an answer to an offer. Returns the new `answered` map (answers over 90 days old are dropped). */
export function answerOffer(answered = {}, id, answer, now = Date.now()) {
  const keep = Object.fromEntries(Object.entries(answered).filter(([, v]) => now - v.at < 90 * DAY));
  return { ...keep, [id]: { at: now, answer } };
}
