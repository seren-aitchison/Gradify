// The Verifier Trust Signal (packet P25; strategy minutes §14, "verify the verifier"): before a learner shares proof,
// they see who is asking and whether Gradify could check it; after, the Proof page and the verify page show who it was
// shared with and when the holder approved it. Pure apart from the signature check (kit/wallet/vc.js). No DOM.
//
// A request is a small W3C Verifiable Credential the verifier makes (an employer, a college, a training provider):
//   { type: ["VerifiableCredential", "VerifierRequest"], issuer: { id, name }, validFrom, validUntil,
//     credentialSubject: { type: "ProofRequest", name, domain, purpose, fields } }
// Signed with a key the verifier publishes at https://<domain>/.well-known/did.json (did:web:<domain>, the same
// eddsa-jcs-2022 proof Gradify signs its own credentials with), it shows as verified: whoever sent it controls that
// website. Unsigned, or signed some other way, it shows as not verified, and the holder has to say they know who it is
// before they can share. A request changed after signing, or out of date, can't be approved at all.
// This is the narrow, buildable part of FIDO-style verifier identification: it proves control of a website, not that
// the organisation is who it says it is in law, and the copy says so.
import { verify } from "./vc.js";

export const REQUEST_TYPE = "VerifierRequest";
export const MAX_DAYS = 30;
// what a request may ask for: the Proof page's fields (kit/wallet/evidence.js PROOF_FIELDS ids)
export const FIELDS = ["assessed", "profile", "growth", "packs", "sessions", "latest"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const day = (t) => { const d = new Date(t); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const clean = (s, n) => String(s ?? "").replace(/[<>\u0000-\u001f]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const iso = (t) => new Date(t).toISOString().replace(/\.\d{3}Z$/, "Z");

/** A bare host name ("https://www.Acme.co.uk/jobs" → "www.acme.co.uk"), or null. */
export function hostOf(s) {
  const h = String(s ?? "").trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0];
  return /^(?=.{3,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(h) ? h : null;
}
/** The website a did:web identifier belongs to ("did:web:acme.com" → "acme.com"), or null. */
export const didHost = (did) => (String(did ?? "").startsWith("did:web:") ? hostOf(decodeURIComponent(String(did).slice(8).split(":")[0])) : null);

/**
 * An unsigned request, as a verifier fills it in. Sign it with vc.js sign() and a did:web key to make it verified
 * (scripts/verifier-request.mjs), or send it as it is.
 * @param {{ name: string, domain?: string, purpose?: string, fields?: string[], id?: string, now?: number, days?: number, did?: string|null }} o
 */
export function requestFrom({ name, domain = "", purpose = "", fields = [], id = null, now = Date.now(), days = 14, did = null } = {}) {
  const n = clean(name, 80); if (!n) throw new Error("Say who is asking.");
  const host = hostOf(domain), until = now + Math.max(1, Math.min(MAX_DAYS, Number(days) || 14)) * 864e5;
  const asked = [...new Set((fields || []).filter((f) => FIELDS.includes(f)))];
  return {
    "@context": ["https://www.w3.org/ns/credentials/v2"],
    id: `urn:uuid:${id || globalThis.crypto.randomUUID()}`,
    type: ["VerifiableCredential", REQUEST_TYPE],
    issuer: did ? { id: did, name: n } : { id: `urn:gradify:unsigned:${host || "unknown"}`, name: n },
    validFrom: iso(now), validUntil: iso(until),
    credentialSubject: { type: "ProofRequest", name: n, ...(host ? { domain: host } : {}), purpose: clean(purpose, 200), fields: asked.length ? asked : ["assessed"] },
  };
}

// a request travels in a link: base64url of its JSON, after #/request/
export function encodeRequest(req) {
  const bytes = new TextEncoder().encode(JSON.stringify(req));
  let s = ""; for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function decodeRequest(s) {
  try {
    if (typeof s !== "string" || s.length > 8000 || !/^[\w-]+$/.test(s)) return null;
    const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
    const o = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    return o && typeof o === "object" && !Array.isArray(o) ? o : null;
  } catch { return null; }
}
export const requestLink = (req, origin = "https://getgradify.com") => `${origin}/app.html#/request/${encodeRequest(req)}`;

/**
 * Who is asking, and can the holder approve it? Never throws.
 * @returns {Promise<{ status: "verified"|"unverified"|"changed"|"expired"|"invalid", name, domain, purpose, fields, until, canApprove: boolean, needsAck: boolean, head: string, line: string }>}
 *   verified    signed with a key published on the website it names (did:web), in date
 *   unverified  no signature, a key that couldn't be found, or a key that isn't tied to a website
 *   changed     the signature doesn't match: edited after signing (can't be approved)
 *   expired     out of date, or not valid yet (can't be approved)
 *   invalid     not a request (can't be approved)
 */
export async function checkVerifier(req, { fetchDid = null, now = Date.now() } = {}) {
  const sub = req?.credentialSubject || {};
  const base = { name: clean(sub.name || req?.issuer?.name, 80), domain: null, purpose: clean(sub.purpose, 200), fields: (Array.isArray(sub.fields) ? sub.fields : []).filter((f) => FIELDS.includes(f)), until: req?.validUntil || null };
  const out = (status, head, line) => ({ ...base, status, canApprove: status === "verified" || status === "unverified", needsAck: status === "unverified", head, line });
  if (!req || typeof req !== "object" || !(req.type || []).includes(REQUEST_TYPE) || !base.name) return out("invalid", "This isn't a request Gradify can read", "Ask whoever sent it for a new link.");
  const did = typeof req.issuer === "string" ? req.issuer : req.issuer?.id || "", signedHost = didHost(did), claimed = hostOf(sub.domain);
  base.domain = signedHost || claimed;
  const r = await verify(req, { fetchDid, now });
  if (r.reason === "signature") return out("changed", "This request was changed after it was signed", "Something in it was edited, so it can't be trusted. Don't share anything with it.");
  if ((req.validUntil && Date.parse(req.validUntil) < now) || r.notYet) return out("expired", "This request is out of date", `Ask ${base.name} for a new link.`);
  if (r.ok && signedHost && (!claimed || claimed === signedHost)) {
    return out("verified", `${base.name} is verified`, `This request was signed with a key published on ${signedHost}, so it came from whoever runs that website. Gradify checks the website, not the organisation behind it.`);
  }
  const why = r.ok && !signedHost ? "It's signed, but not with a key tied to a website." : r.reason === "key" ? `The key it names couldn't be found on ${signedHost || "its website"} just now.` : "It isn't signed.";
  return out("unverified", "Gradify can't confirm who sent this", `${why} Only share if you know who it's from, for example because you applied to them.`);
}

/**
 * The holder's approval of one verifier: what is shared with whom, and when the holder said yes. Throws (with a
 * message the holder can read) when it can't be approved: nothing is shared without a deliberate yes.
 * @param {object} check     from checkVerifier
 * @param {{ fields: string[], ack?: boolean, request?: object|null, now?: number }} o
 */
export function approve(check, { fields = [], ack = false, request = null, now = Date.now() } = {}) {
  if (!check?.canApprove) throw new Error("This request can't be approved.");
  if (check.needsAck && !ack) throw new Error("Tick the box to say you know who this is from.");
  const picked = [...new Set(fields.filter((f) => FIELDS.includes(f)))];
  if (!picked.length) throw new Error("Pick at least one thing to share.");
  return { name: check.name, domain: check.domain, purpose: check.purpose, fields: picked, verified: check.status === "verified", approved_at: iso(now),
    // a signed request is kept with the share, so anyone opening the Proof page can check it again themselves
    request: check.status === "verified" && request?.proof ? request : null };
}

/** A share the holder names themselves (no request): never verified. */
export function namedShare({ name, domain = "", now = Date.now() } = {}) {
  const n = clean(name, 80); if (!n) throw new Error("Say who you're sharing with.");
  return { name: n, domain: hostOf(domain), purpose: "", fields: [], verified: false, approved_at: iso(now), request: null };
}

/**
 * One line for the Proof page or the verify page. `status` is what the page's own check of the stored request found
 * (checkVerifier), so "verified" is never taken on trust from the server.
 */
export function shareLine(share, status = null) {
  const who = clean(share?.name, 80) || "Someone", host = hostOf(share?.domain);
  const how = status === "verified" ? `${host}, verified` : host ? `${host}, not verified` : "not verified";
  return `Shared with ${who} (${how}). Approved by the holder on ${day(share?.approved_at || Date.now())}.`;
}

/** Re-check each stored share in this browser and give its line. */
export async function trustLines(shares = [], { fetchDid = null, now = Date.now() } = {}) {
  return Promise.all((shares || []).slice(0, 5).map(async (s) => {
    const c = s.request ? await checkVerifier(s.request, { fetchDid, now: Date.parse(s.approved_at) || now }) : null;
    const status = c?.status === "verified" && (!s.domain || c.domain === hostOf(s.domain)) ? "verified" : null;
    return { line: shareLine(s, status), verified: status === "verified" };
  }));
}
