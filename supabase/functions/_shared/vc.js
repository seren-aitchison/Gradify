// Signed credentials (docs/STRATEGY-BUILD-PLAN.md 4.2, batch 7; strategy minutes §14): Open Badges 3.0 credentials,
// which are W3C Verifiable Credentials 2.0, secured with a Data Integrity proof using the eddsa-jcs-2022 cryptosuite
// (Ed25519 over JSON Canonicalization Scheme, RFC 8785). No blockchain: anyone can check one offline against Gradify's
// public key, published at https://getgradify.com/.well-known/did.json (did:web:getgradify.com).
// The same file runs in the browser (verify.html, the wallet), in Node (tests) and in the issue-credential function
// (copied to supabase/functions/_shared by `npm run sync`). It needs WebCrypto with Ed25519.
import { GRADES } from "./grade.js";

export const ISSUER = { id: "did:web:getgradify.com", type: ["Profile"], name: "Gradify", url: "https://getgradify.com" };
export const KEY_ID = `${ISSUER.id}#key-1`;
export const CONTEXT = ["https://www.w3.org/ns/credentials/v2", "https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json"];
export const DID_URL = "https://getgradify.com/.well-known/did.json";
const subtle = globalThis.crypto.subtle;

// ---------- JSON Canonicalization Scheme (RFC 8785) ----------
/** Canonical JSON: keys sorted by UTF-16 code units, no whitespace, ECMAScript number and string forms. */
export function jcs(v) {
  if (v === null || typeof v === "boolean") return JSON.stringify(v);
  if (typeof v === "number") { if (!Number.isFinite(v)) throw new Error("JCS: numbers must be finite"); return JSON.stringify(v); }
  if (typeof v === "string") return JSON.stringify(v);
  if (Array.isArray(v)) return `[${v.map((x) => (x === undefined || typeof x === "function" ? "null" : jcs(x))).join(",")}]`;
  if (typeof v === "object") {
    const keys = Object.keys(v).filter((k) => v[k] !== undefined && typeof v[k] !== "function").sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${jcs(v[k])}`).join(",")}}`;
  }
  throw new Error(`JCS: can't encode ${typeof v}`);
}

// ---------- base58btc and multibase / multikey ----------
const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
export function base58(bytes) {
  let zeros = 0; while (zeros < bytes.length && bytes[zeros] === 0) zeros++;
  const digits = [];
  for (const b of bytes) { let carry = b; for (let j = 0; j < digits.length; j++) { carry += digits[j] << 8; digits[j] = carry % 58; carry = (carry / 58) | 0; } while (carry) { digits.push(carry % 58); carry = (carry / 58) | 0; } }
  return "1".repeat(zeros) + digits.reverse().map((d) => B58[d]).join("");
}
export function unbase58(s) {
  let zeros = 0; while (zeros < s.length && s[zeros] === "1") zeros++;
  const bytes = [];
  for (const ch of s) { const v = B58.indexOf(ch); if (v < 0) throw new Error("base58: bad character"); let carry = v; for (let j = 0; j < bytes.length; j++) { carry += bytes[j] * 58; bytes[j] = carry & 255; carry >>= 8; } while (carry) { bytes.push(carry & 255); carry >>= 8; } }
  return new Uint8Array([...new Array(zeros).fill(0), ...bytes.reverse()]);
}
const ED_PUB = [0xed, 0x01];   // the multicodec prefix for an Ed25519 public key
/** An Ed25519 public key (32 bytes) as a Multikey publicKeyMultibase ("z6Mk…"). */
export const multikey = (pub) => `z${base58(new Uint8Array([...ED_PUB, ...pub]))}`;
export function fromMultikey(mb) {
  if (typeof mb !== "string" || mb[0] !== "z") throw new Error("not base58btc multibase");
  const b = unbase58(mb.slice(1));
  if (b.length !== 34 || b[0] !== ED_PUB[0] || b[1] !== ED_PUB[1]) throw new Error("not an Ed25519 Multikey");
  return b.slice(2);
}
const b64u = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));

/** The DID document for did:web:getgradify.com, from the public key. */
export function didDocument(pub, { did = ISSUER.id, keyId = KEY_ID } = {}) {
  const vm = { id: keyId, type: "Multikey", controller: did, publicKeyMultibase: multikey(pub) };
  return { "@context": ["https://www.w3.org/ns/did/v1", "https://w3id.org/security/multikey/v1"], id: did, verificationMethod: [vm], assertionMethod: [keyId], authentication: [keyId] };
}
/** The public key a private JWK ({ kty: "OKP", crv: "Ed25519", d, x }) belongs to. */
export const publicFromJwk = (jwk) => unb64u(jwk.x);
export const importSigningKey = (jwk) => subtle.importKey("jwk", { kty: "OKP", crv: "Ed25519", d: jwk.d, x: jwk.x }, { name: "Ed25519" }, false, ["sign"]);
export const importVerifyKey = (pub) => subtle.importKey("raw", pub, { name: "Ed25519" }, false, ["verify"]);
/** A new key pair, as JWKs (scripts/credential-keys.mjs). */
export async function newKeyPair() {
  const k = await subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"]);
  return { privateJwk: await subtle.exportKey("jwk", k.privateKey), pub: new Uint8Array(await subtle.exportKey("raw", k.publicKey)) };
}

// ---------- eddsa-jcs-2022 ----------
const sha256 = async (s) => new Uint8Array(await subtle.digest("SHA-256", new TextEncoder().encode(s)));
async function hashData(unsecured, proofConfig) {
  const [p, d] = await Promise.all([sha256(jcs(proofConfig)), sha256(jcs(unsecured))]);
  return new Uint8Array([...p, ...d]);
}

/** Sign an unsecured credential: returns it with a DataIntegrityProof (eddsa-jcs-2022). */
export async function sign(unsecured, key, { verificationMethod = KEY_ID, created = new Date().toISOString().replace(/\.\d{3}Z$/, "Z") } = {}) {
  if (unsecured.proof) throw new Error("already signed");
  const proofConfig = { type: "DataIntegrityProof", cryptosuite: "eddsa-jcs-2022", created, verificationMethod, proofPurpose: "assertionMethod", "@context": unsecured["@context"] };
  const sig = new Uint8Array(await subtle.sign({ name: "Ed25519" }, key, await hashData(unsecured, proofConfig)));
  const { "@context": _c, ...proof } = proofConfig;
  return { ...unsecured, proof: { ...proof, proofValue: `z${base58(sig)}` } };
}

/**
 * Resolve a verification method to its 32-byte Ed25519 key: did:key directly, did:web through `fetchDid` (by default
 * an HTTPS fetch of the domain's /.well-known/did.json).
 */
export async function resolveKey(vm, { fetchDid = null } = {}) {
  const [did] = String(vm).split("#");
  if (did.startsWith("did:key:")) return fromMultikey(did.slice(8));
  if (!did.startsWith("did:web:")) throw new Error("unsupported");
  const host = decodeURIComponent(did.slice(8).split(":")[0]), path = did.slice(8).split(":").slice(1).map(decodeURIComponent).join("/");
  const url = path ? `https://${host}/${path}/did.json` : `https://${host}/.well-known/did.json`;
  const doc = fetchDid ? await fetchDid(url, did) : await (await fetch(url)).json();
  if (!doc || doc.id !== did) throw new Error("did document doesn't match");
  const m = (doc.verificationMethod || []).find((x) => x.id === vm || (vm.startsWith("#") && x.id === `${did}${vm}`));
  if (!m) throw new Error("key not found");
  const allowed = (doc.assertionMethod || []).some((a) => (typeof a === "string" ? a : a.id) === m.id);
  if (!allowed) throw new Error("key not allowed to issue");
  if (m.publicKeyMultibase) return fromMultikey(m.publicKeyMultibase);
  if (m.publicKeyJwk?.crv === "Ed25519") return unb64u(m.publicKeyJwk.x);
  throw new Error("unsupported key type");
}

/**
 * Check a credential: the signature, who signed it, and whether it's in date. Never throws.
 * @returns {Promise<{ ok: boolean, reason: string|null, issuer: string|null, gradify: boolean, expired: boolean, notYet: boolean }>}
 *   reason: null | "no proof" | "unsupported proof" | "key" | "signature" | "format"
 */
export async function verify(vc, { fetchDid = null, now = Date.now() } = {}) {
  const out = { ok: false, reason: null, issuer: null, gradify: false, expired: false, notYet: false };
  try {
    if (!vc || typeof vc !== "object" || !vc.credentialSubject) return { ...out, reason: "format" };
    out.issuer = typeof vc.issuer === "string" ? vc.issuer : vc.issuer?.id || null;
    out.gradify = out.issuer === ISSUER.id;
    out.expired = Boolean(vc.validUntil && Date.parse(vc.validUntil) < now);
    out.notYet = Boolean(vc.validFrom && Date.parse(vc.validFrom) > now + 5 * 6e4);
    const proof = Array.isArray(vc.proof) ? vc.proof[0] : vc.proof;
    if (!proof) return { ...out, reason: "no proof" };
    if (proof.type !== "DataIntegrityProof" || proof.cryptosuite !== "eddsa-jcs-2022" || proof.proofPurpose !== "assertionMethod" || typeof proof.proofValue !== "string") return { ...out, reason: "unsupported proof" };
    // the key must belong to the issuer: a credential can't borrow someone else's signature
    if (!String(proof.verificationMethod).startsWith(`${out.issuer}#`) && proof.verificationMethod !== out.issuer) return { ...out, reason: "key" };
    let pub; try { pub = await resolveKey(proof.verificationMethod, { fetchDid }); } catch { return { ...out, reason: "key" }; }
    const { proof: _p, ...unsecured } = vc, { proofValue, ...options } = proof;
    if (options["@context"] && jcs(options["@context"]) !== jcs(unsecured["@context"])) return { ...out, reason: "signature" };
    const config = { ...options, "@context": unsecured["@context"] };
    const sig = unbase58(proofValue.slice(1));
    const good = proofValue[0] === "z" && sig.length === 64 && await subtle.verify({ name: "Ed25519" }, await importVerifyKey(pub), sig, await hashData(unsecured, config));
    return good ? { ...out, ok: true } : { ...out, reason: "signature" };
  } catch { return { ...out, reason: "format" }; }
}

// ---------- the Gradify credential ----------
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthYear = (t) => { const d = new Date(t); return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const iso = (t) => new Date(t).toISOString().replace(/\.\d{3}Z$/, "Z");

/**
 * An unsigned Open Badges 3.0 credential from an assessed summary (kit/wallet/grade.js assessedSummary): the numbers
 * are in the achievement and the evidence, in plain words, so a verifier never has to read metadata.
 * @param {{ answers, accuracy, days, from, to, name? }} s  @param {{ id: string, holder?: string|null, now?: number, years?: number }} o
 */
export function credentialFrom(s, { id, holder = null, now = Date.now(), years = 2 } = {}) {
  const pct = Math.round(s.accuracy * 100), area = s.name || "Gradify courses";
  const span = monthYear(s.from) === monthYear(s.to) ? `in ${monthYear(s.to)}` : `between ${monthYear(s.from)} and ${monthYear(s.to)}`;
  const narrative = `${pct}% accuracy across ${s.answers} marked answers in ${area}, on ${s.days} different days ${span}.`;
  const until = new Date(now); until.setUTCFullYear(until.getUTCFullYear() + years);
  const name = String(holder || "").replace(/[<>]/g, "").trim().slice(0, 80);
  return {
    "@context": CONTEXT, id: `urn:uuid:${id}`, type: ["VerifiableCredential", "OpenBadgeCredential"],
    issuer: ISSUER, validFrom: iso(now), validUntil: iso(until),
    name: `${area}: assessed record`,
    credentialSubject: {
      type: ["AchievementSubject"],
      ...(name ? { identifier: [{ type: "IdentityObject", identityHash: name, identityType: "name", hashed: false }] } : {}),
      achievement: {
        id: `https://getgradify.com/credentials/assessed-record${s.subject ? `#${encodeURIComponent(s.subject)}` : ""}`, type: ["Achievement"],
        achievementType: "Competency", name: `${area}: assessed record`,
        description: narrative,
        criteria: { narrative: "Course questions with a set answer, marked automatically by Gradify as they were answered. Practice runs and anything the learner marked themselves are left out. Accuracy is the average mark." },
      },
      result: [{ type: ["Result"], value: `${pct}%` }],
    },
    evidence: [{ type: ["Evidence"], name: `Evidence Grade: ${GRADES.assessment.label}`, narrative, description: GRADES.assessment.how }],
  };
}

/**
 * An unsigned Open Badges 3.0 credential for a skill a Gradify reviewer checked (the Local Skills Exchange,
 * kit/exchange/skills.js). It says what was checked and, as plainly, what wasn't: the person and any meeting.
 * Graded "Verified by project" (work reviewed against set criteria).
 * @param {{ skill: string, criteria: string[], items: number, at: number|string }} s  @param {{ id: string, holder?: string|null, now?: number, years?: number }} o
 */
export function skillCredentialFrom(s, { id, holder = null, now = Date.now(), years = 5 } = {}) {
  const skill = String(s.skill || "").replace(/[<>]/g, "").trim().slice(0, 60), n = s.criteria.length;
  const narrative = `A Gradify reviewer checked evidence of ${skill}, submitted by the holder, and found ${n === 1 ? "the criterion" : `all ${n} criteria`} met, in ${monthYear(s.at)}.`;
  const until = new Date(now); until.setUTCFullYear(until.getUTCFullYear() + years);
  const name = String(holder || "").replace(/[<>]/g, "").trim().slice(0, 80);
  return {
    "@context": CONTEXT, id: `urn:uuid:${id}`, type: ["VerifiableCredential", "OpenBadgeCredential"],
    issuer: ISSUER, validFrom: iso(now), validUntil: iso(until),
    name: `${skill}: practical skill checked`,
    credentialSubject: {
      type: ["AchievementSubject"],
      ...(name ? { identifier: [{ type: "IdentityObject", identityHash: name, identityType: "name", hashed: false }] } : {}),
      achievement: {
        id: "https://getgradify.com/credentials/practical-skill", type: ["Achievement"], achievementType: "Competency", name: `${skill}: practical skill checked`,
        description: narrative,
        criteria: { narrative: `Evidence of the skill (${s.items} ${s.items === 1 ? "item" : "items"}: video, photo or file, or a checklist) was checked against these criteria: ${s.criteria.join(" ")} Gradify checked the skill shown. It did not check who the person is, and it did not check or take part in any meeting where the skill was taught or learned.` },
      },
    },
    evidence: [{ type: ["Evidence"], name: `Evidence Grade: ${GRADES.project.label}`, narrative, description: GRADES.project.how }],
  };
}

/** What a credential says, in plain words, for the verify page. Only the fields Open Badges 3.0 defines. */
export function describe(vc) {
  const sub = vc?.credentialSubject || {}, ach = sub.achievement || {};
  const holder = (sub.identifier || []).find((i) => i.identityType === "name" && i.hashed === false)?.identityHash || null;
  const ev = (vc?.evidence || [])[0] || null, grade = /Evidence Grade: (.+)$/.exec(ev?.name || "")?.[1] || null;
  return { title: vc?.name || ach.name || "Credential", holder, says: ach.description || ev?.narrative || "", how: ach.criteria?.narrative || "", grade,
    issuer: typeof vc?.issuer === "string" ? vc.issuer : vc?.issuer?.name || vc?.issuer?.id || "", issued: vc?.validFrom || vc?.issuanceDate || null, until: vc?.validUntil || vc?.expirationDate || null };
}
