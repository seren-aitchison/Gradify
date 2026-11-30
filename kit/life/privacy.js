// Gradify Life: privacy and trust (docs/product/LIFEOS.md, "Privacy, security and trust").
//
// Each area has its own permissions: on or off, whether a cloud AI may ever see its text, and whether it may be shared.
// Health, money and people start private and AI-off; turning an area off keeps its records but hides them; deleting an
// area removes every record in it, on every device, after an explicit confirmation. Exports are the learner's whole
// LifeOS as JSON. Every export and deletion gets a receipt with a SHA-256 digest of what happened, so the learner can
// keep proof of it (UK GDPR Articles 15, 17 and 20).
// Pure apart from crypto.subtle (in browsers and Node 20+) (tests/life.test.mjs).
import { DOMAINS, isSensitive } from "./domains.js";

export const DEFAULT_PERMS = Object.freeze(Object.fromEntries(DOMAINS.map((d) => [d.id, { on: false, ai: !d.sensitive, share: false }])));
export const permsOf = (p = {}) => Object.fromEntries(DOMAINS.map((d) => [d.id, { ...DEFAULT_PERMS[d.id], ...(p[d.id] || {}) }]));

/** may this record's text ever go to a cloud AI? Only if its area allows it, the learner allows AI at all, and it isn't private */
export function aiMayRead(rec, { perms = {}, aiOn = false } = {}) {
  if (!aiOn) return false;
  const p = permsOf(perms)[rec.domain];
  return Boolean(p?.ai && p.on && !rec.private && !isSensitive(rec.domain, rec.type));
}
/** the records a screen may show: areas the learner has switched on */
export const visible = (records, perms) => { const p = permsOf(perms); return records.filter((r) => p[r.domain]?.on); };

/** what's held, area by area, for the "Your data" panel: { domain, label, count, private, ai, on } */
export function inventory(records, perms) {
  const p = permsOf(perms);
  return DOMAINS.map((d) => ({ domain: d.id, label: d.label, count: records.filter((r) => r.domain === d.id).length, privateCount: records.filter((r) => r.domain === d.id && r.private).length, ...p[d.id], sensitive: Boolean(d.sensitive) }));
}

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
export async function sha256(text) { return hex(await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))); }
// keys sorted at every level, so a nested count is covered by the digest too
const canon = (v) => JSON.stringify(v, (k, x) => (x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((key) => [key, x[key]])) : x));

/** the learner's whole LifeOS as one portable file */
export function exportBundle({ records = [], rules = [], perms = {}, prefs = {}, history = [], now = new Date() } = {}) {
  return { format: "gradify-life/1", exported: new Date(now).toISOString(), records, rules, permissions: permsOf(perms), preferences: prefs, history, note: "Your emergency vault is included only in its encrypted form; your passphrase is never stored." };
}

/** a receipt for an export or erasure: { op, at, counts, digest, id }; verify() recomputes it */
export async function receipt({ op, domain = null, counts = {}, now = new Date() }) {
  const body = { op, domain, counts, at: new Date(now).toISOString() };
  const digest = await sha256(canon({ ...body, counts: canon(counts) }));
  return { ...body, digest, id: `rcpt_${digest.slice(0, 12)}` };
}
export async function verifyReceipt(r) {
  if (!r?.digest) return false;
  const digest = await sha256(canon({ op: r.op, domain: r.domain, counts: canon(r.counts || {}), at: r.at }));
  return digest === r.digest && r.id === `rcpt_${digest.slice(0, 12)}`;
}

// the rules the assistant and every automation keep, shown on the privacy screen and enforced by kit/life/automation.js
export const SAFEGUARDS = Object.freeze([
  "Asks before sending any message or invitation on your behalf",
  "Asks before moving money or starting any payment",
  "Asks before deleting anything you made",
  "Never moves a fixed commitment (a lecture, a shift, an appointment) without asking",
  "Marks every estimate as an estimate, and every suggestion as a suggestion",
  "Keeps a history of every change it makes, each one undoable",
  "Never sends health, money or people records to an AI",
]);
