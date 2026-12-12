// Bring in a credential from elsewhere (packet P26, the Portability Bridge; strategy minutes §22): a learner pastes or
// chooses a credential another issuer gave them, ./formats.js checks it in the browser, and it's kept on their
// Qualifications card. Pure: no DOM, no storage, no network (the caller passes check()'s result in).
// Honest by construction: a checked signature proves who issued it and that it hasn't been changed. It is not a Gradify
// Evidence Grade, so the qualification stays "self-reported" in kit/wallet/grade.js terms and carries a separate
// "Signature checked" mark naming the issuer.
import { newQual } from "../cards/qualifications/record.js";

export const RAW_MAX = 20000;   // characters of the original kept, so it can be shown again; larger ones are kept without it
export const BROUGHT_MAX = 20;  // credentials brought in per learner

/** Why a credential didn't check, in plain words (reasons from ./formats.js check()). */
export const REASONS = {
  unreadable: "This doesn't read as a credential. Paste the whole thing, or choose the file the issuer gave you.",
  unknown: "This is readable, but it isn't a credential format Gradify knows.",
  hosted: "This kind of badge is checked on the issuer's own website, so it's kept as self-reported.",
  "no proof": "It has no signature, so nobody can check who issued it. It's kept as self-reported.",
  "unsupported proof": "It's signed in a way this page can't check yet. It's kept as self-reported.",
  key: "The issuer's public key couldn't be found, so the signature couldn't be checked.",
  signature: "The signature doesn't match. It may have been changed since it was issued, so it can't be kept as checked.",
  format: "Part of it is missing or malformed.",
  disclosures: "Some of the details shown weren't part of what the issuer signed.",
  browser: "This browser can't check signatures. Try an up-to-date Chrome, Edge, Firefox or Safari.",
};

const day = (s) => (typeof s === "string" && /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : null);

/**
 * Turn a check() result into a qualification for the card, or null when there's nothing to keep.
 * A credential whose signature fails is refused: keeping it would show something false.
 * @param {object} r      ./formats.js check() result
 * @param {string} raw    what the learner pasted
 */
export function toQual(r, raw = "", now = Date.now()) {
  if (!r || !r.summary || r.reason === "signature" || r.reason === "disclosures" || r.reason === "unreadable" || r.reason === "unknown") return null;
  const s = r.summary, issuer = String(s.issuer || r.issuer || "").replace(/^did:web:/, "");
  const q = newQual({ subject: s.title || "Credential", kind: "certificate", grade: s.grade || "", status: "achieved",
    awarded: day(s.issued), expires: day(s.until), issuer }, now);
  q.proof = { format: r.format, label: r.label || r.format, checked: Boolean(r.ok), issuer: r.issuer || null, at: new Date(now).toISOString().slice(0, 10),
    expired: Boolean(r.expired), raw: typeof raw === "string" && raw.length <= RAW_MAX ? raw : null };
  return q;
}

/** The one line shown beside a brought-in qualification. */
export function proofLine(q) {
  const p = q?.proof; if (!p) return null;
  return p.checked ? `Signature checked (${p.label})${p.expired ? ", now expired" : ""}` : `Brought in (${p.label}), not checked`;
}

/** The qualification list with one more brought-in credential, the same credential never twice, capped. */
export function addBrought(quals = [], q) {
  if (!q) return quals;
  const same = (x) => x.proof && x.proof.raw && q.proof.raw && x.proof.raw === q.proof.raw;
  const rest = quals.filter((x) => !same(x)), brought = rest.filter((x) => x.proof);
  const drop = brought.length >= BROUGHT_MAX ? new Set(brought.slice(0, brought.length - BROUGHT_MAX + 1).map((x) => x.id)) : new Set();
  return [...rest.filter((x) => !drop.has(x.id)), q];
}
