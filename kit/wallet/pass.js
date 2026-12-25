// Equity Bridge: an offline pass. A short, signed line of evidence a learner shows as a QR code and an employer or school checks
// with no internet on either phone. The pass is small enough for one QR code (the full Open Badges credential in vc.js is not):
//
//   GP1|<key id>|<pass id>|<issued, days>|<expires, days>|<claim>|<score %>|<answers>|<holder>.<signature>
//
// The signature is Ed25519 over everything before the final ".", made by Gradify when the learner is online (the private key
// never leaves Gradify's server). Checking needs only Gradify's PUBLIC key, which the verifying app carries with it
// (PASS_KEYS below), so it works offline, on any phone, with no account. It says only what is written in it: a claim, the
// score behind it, how many answers, an optional nickname, and when it expires. It is a bearer pass: whoever holds the QR
// can show it, so the holder field lets a verifier ask "is this you?".
//
// PASS_KEYS is empty until Gradify's signing key exists (the same key as /.well-known/did.json; docs/RELEASE.md). Until then
// verifyPass can only answer "no key to check with", and the screens say so.
//   makePass(fields, privateKey)   → text   (issuer side; also used by the tests)
//   verifyPass(text, { keys, now }) → { ok, reason, fields, expired }   never throws
//   fitsQr(text)                   → whether one QR code here can hold it
import { qrMatrix } from "./qr.js";

export const PREFIX = "GP1";
/** key id → 32-byte Ed25519 public key (base64url). Fill in with the public half of Gradify's signing key. */
export const PASS_KEYS = {};
const DAY = 864e5;
const subtle = () => globalThis.crypto.subtle;
const b64u = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s) => Uint8Array.from(atob(String(s).replace(/-/g, "+").replace(/_/g, "/") + "===".slice((String(s).length + 3) % 4)), (c) => c.charCodeAt(0));
const clean = (s, n) => String(s ?? "").replace(/[|.\n\r]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
const bytes = (s) => new TextEncoder().encode(s);

export function bodyOf({ kid = "g1", id, issued = Date.now(), days = 180, claim, score, answers, holder = "" }) {
  const sc = Math.round(Number(score)), n = Math.floor(Number(answers));
  if (!clean(claim, 60) || !(sc >= 0 && sc <= 100) || !(n >= 0)) throw new Error("A pass needs a claim, a score from 0 to 100 and a number of answers.");
  const t = (ms) => Math.floor(ms / DAY).toString(36);
  return [PREFIX, clean(kid, 8), clean(id, 12) || b64u(globalThis.crypto.getRandomValues(new Uint8Array(6))), t(issued), t(issued + days * DAY), clean(claim, 60), sc, n, clean(holder, 20)].join("|");
}

export async function makePass(fields, privateKey) {
  const body = bodyOf(fields), sig = new Uint8Array(await subtle().sign({ name: "Ed25519" }, privateKey, bytes(body)));
  return `${body}.${b64u(sig)}`;
}

export function fitsQr(text) { try { qrMatrix(text); return true; } catch { return false; } }

export async function verifyPass(text, { keys = PASS_KEYS, now = Date.now() } = {}) {
  const bad = (reason, extra = {}) => ({ ok: false, reason, fields: null, expired: false, ...extra });
  try {
    const s = String(text ?? "").trim(), dot = s.lastIndexOf(".");
    if (dot < 0) return bad("format");
    const body = s.slice(0, dot), p = body.split("|");
    if (p.length !== 9 || p[0] !== PREFIX) return bad("format");
    const fields = { kid: p[1], id: p[2], issued: parseInt(p[3], 36) * DAY, expires: parseInt(p[4], 36) * DAY, claim: p[5], score: Number(p[6]), answers: Number(p[7]), holder: p[8] };
    if (![fields.issued, fields.expires, fields.score, fields.answers].every(Number.isFinite)) return bad("format");
    const pub = keys[fields.kid];
    if (!pub) return bad("no-key", { fields });
    const key = await subtle().importKey("raw", unb64u(pub), { name: "Ed25519" }, false, ["verify"]);
    const good = await subtle().verify({ name: "Ed25519" }, key, unb64u(s.slice(dot + 1)), bytes(body));
    if (!good) return bad("signature");
    const expired = fields.expires < now;
    return { ok: !expired, reason: expired ? "expired" : null, fields, expired };
  } catch { return bad("format"); }
}

export const REASONS = {
  format: "That isn't a Gradify pass.",
  "no-key": "This phone has no Gradify key to check it with yet, so it can't be verified here.",
  signature: "The signature doesn't match. This pass has been changed, or it isn't from Gradify.",
  expired: "This pass has expired.",
};
