// The format bridge (docs/STRATEGY-BUILD-PLAN.md 4.3 and Phase 7 "Global"; strategy minutes §14 and §31): the wallet
// reads the credential formats in circulation and says, in plain words, what it could and couldn't check. It builds on
// kit/wallet/vc.js (Open Badges 3.0 with an eddsa-jcs-2022 proof) and adds:
//   - W3C Verifiable Credentials 1.1 and 2.0 and Comprehensive Learner Records 2.0 carrying a Data Integrity proof
//     (same proof, so the same check),
//   - compact JWS credentials (VC-JWT, and SD-JWT VC with its disclosures), signed with EdDSA or ES256,
//   - Verifiable Presentations that wrap any of those,
//   - Open Badges 2.0 assertions, which are READ but not checked: a hosted badge is verified by fetching it from its
//     issuer, which a page can't do for an arbitrary URL, so it's reported as "not checked" rather than guessed at.
// Never throws. Nothing here trusts a key a credential carries about itself: keys come from the issuer's DID document
// or issuer metadata. Formats this file doesn't know come back as "unknown", never as valid.
// Exports: a credential as issued (JSON), wrapped in an unsigned presentation, or as plain words; and signJwt() to
// produce a compact JWS (application/vc+jwt) for the server, which holds the key.
import { verify, describe, fromMultikey, ISSUER, KEY_ID } from "./vc.js";

const subtle = globalThis.crypto.subtle;
const V2 = "https://www.w3.org/ns/credentials/v2";
const b64uBytes = (s) => Uint8Array.from(atob(String(s).replace(/-/g, "+").replace(/_/g, "/") + "===".slice((String(s).length + 3) % 4)), (c) => c.charCodeAt(0));
const b64uText = (s) => new TextDecoder().decode(b64uBytes(s));
const b64uFrom = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64uJson = (o) => b64uFrom(new TextEncoder().encode(JSON.stringify(o)));
const parseJson = (s) => { try { return JSON.parse(s); } catch { return undefined; } };
const arr = (x) => (Array.isArray(x) ? x : x == null ? [] : [x]);
const types = (o) => arr(o?.type).map(String);
const ctxs = (o) => arr(o?.["@context"]).filter((c) => typeof c === "string");

export const FORMATS = {
  ob3: "Open Badges 3.0", clr2: "Comprehensive Learner Record 2.0", vc2: "W3C Verifiable Credential 2.0", vc11: "W3C Verifiable Credential 1.1",
  "vc-jwt": "Verifiable Credential (JWT)", "sd-jwt": "SD-JWT credential", vp: "Verifiable Presentation", ob2: "Open Badges 2.0 (hosted or signed assertion)", unknown: "Unknown format",
};

/** Turn pasted text or a parsed value into { kind: "json" | "jws" | "sdjwt" | "none", value }. */
export function parse(input) {
  if (input && typeof input === "object") return { kind: "json", value: input };
  const t = String(input ?? "").trim().replace(/^["']|["']$/g, "");
  if (!t) return { kind: "none", value: null };
  if (t[0] === "{") { const v = parseJson(t); return v === undefined ? { kind: "none", value: null } : { kind: "json", value: v }; }
  if (t.includes("~")) return /^[\w-]+\.[\w-]+\.[\w-]+(~[\w-]*)*~[\w.-]*$/.test(t) ? { kind: "sdjwt", value: t } : { kind: "none", value: null };
  return /^[\w-]+\.[\w-]+\.[\w-]+$/.test(t) ? { kind: "jws", value: t } : { kind: "none", value: null };
}

/** Which format a parsed JSON value is. */
export function detect(v) {
  if (!v || typeof v !== "object") return "unknown";
  const t = types(v), c = ctxs(v);
  if (t.includes("VerifiablePresentation")) return "vp";
  if (t.includes("Assertion") || c.some((x) => /openbadges\/v2/.test(x))) return "ob2";
  if (!v.credentialSubject) return "unknown";
  if (t.includes("ClrCredential")) return "clr2";
  if (t.includes("OpenBadgeCredential") || t.includes("AchievementCredential")) return "ob3";
  if (c.includes(V2)) return "vc2";
  return t.includes("VerifiableCredential") ? "vc11" : "unknown";
}

function splitJws(token) {
  const [h, p, s] = token.split(".");
  const header = parseJson(b64uText(h)), payload = parseJson(b64uText(p));
  if (!header || !payload) throw new Error("not a JWS");
  return { header, payload, signingInput: new TextEncoder().encode(`${h}.${p}`), sig: b64uBytes(s) };
}

// ---------- keys: from the issuer's DID document or issuer metadata, never from the token itself ----------
const okpJwk = (pub) => ({ kty: "OKP", crv: "Ed25519", x: b64uFrom(pub) });
async function jwkFor(header, payload, { fetchDid = null, fetchJson = null } = {}) {
  const get = async (url, did) => (fetchDid && did ? fetchDid(url, did) : fetchJson ? fetchJson(url) : (await fetch(url)).json());
  const vm = String(header.kid || "");
  const did = vm.startsWith("did:") ? vm.split("#")[0] : String(payload.iss || "").startsWith("did:") ? String(payload.iss).split("#")[0] : null;
  if (did?.startsWith("did:key:")) return { jwk: okpJwk(fromMultikey(did.slice(8))), issuer: did };
  if (did?.startsWith("did:web:")) {
    const host = decodeURIComponent(did.slice(8).split(":")[0]), path = did.slice(8).split(":").slice(1).map(decodeURIComponent).join("/");
    const doc = await get(path ? `https://${host}/${path}/did.json` : `https://${host}/.well-known/did.json`, did);
    if (!doc || doc.id !== did) throw new Error("did document doesn't match");
    const id = vm.startsWith("did:") ? vm : vm.startsWith("#") ? `${did}${vm}` : arr(doc.assertionMethod).map((a) => a?.id || a)[0];
    const m = (doc.verificationMethod || []).find((x) => x.id === id);
    if (!m || !arr(doc.assertionMethod).some((a) => (a?.id || a) === m.id)) throw new Error("key not allowed to issue");
    if (m.publicKeyJwk) return { jwk: m.publicKeyJwk, issuer: did };
    if (m.publicKeyMultibase) return { jwk: okpJwk(fromMultikey(m.publicKeyMultibase)), issuer: did };
    throw new Error("unsupported key type");
  }
  const iss = String(payload.iss || "");
  if (/^https:\/\/[^/]+/.test(iss) && header.kid) {   // SD-JWT VC issuer metadata (/.well-known/jwt-vc-issuer)
    const u = new URL(iss), meta = await get(`${u.origin}/.well-known/jwt-vc-issuer${u.pathname === "/" ? "" : u.pathname}`, null);
    if (meta?.issuer !== iss) throw new Error("issuer metadata doesn't match");
    const k = (meta.jwks?.keys || []).find((x) => x.kid === header.kid);
    if (!k) throw new Error("key not found");
    return { jwk: k, issuer: iss };
  }
  throw new Error("no way to find the key");
}
const ALGS = {
  EdDSA: [{ name: "Ed25519" }, { name: "Ed25519" }, (k) => k.kty === "OKP" && k.crv === "Ed25519"],
  ES256: [{ name: "ECDSA", namedCurve: "P-256" }, { name: "ECDSA", hash: "SHA-256" }, (k) => k.kty === "EC" && k.crv === "P-256"],
};
async function checkJws({ header, payload, signingInput, sig }, opts) {
  const alg = ALGS[header.alg], iss = String(payload.iss || "") || null;
  if (!alg) return { ok: false, reason: "unsupported proof", issuer: iss };
  let found; try { found = await jwkFor(header, payload, opts); } catch { return { ok: false, reason: "key", issuer: iss }; }
  const { jwk } = found, issuer = iss || found.issuer;
  if (!alg[2](jwk)) return { ok: false, reason: "key", issuer };
  const key = await subtle.importKey("jwk", { kty: jwk.kty, crv: jwk.crv, x: jwk.x, ...(jwk.y ? { y: jwk.y } : {}) }, alg[0], false, ["verify"]);
  const good = await subtle.verify(alg[1], key, sig, signingInput);
  return good ? { ok: true, reason: null, issuer } : { ok: false, reason: "signature", issuer };
}

const stamp = ({ until, from }, now) => ({ expired: Boolean(until && Date.parse(until) < now), notYet: Boolean(from && Date.parse(from) > now + 5 * 6e4) });
const sec = (n) => (typeof n === "number" ? new Date(n * 1000).toISOString().replace(/\.\d{3}Z$/, "Z") : null);

/** A plain-words summary of a decoded credential (any W3C-style shape). Only fields the standards define. */
export function summarise(vc) {
  const base = describe(vc), sub = vc?.credentialSubject || {};
  const achievements = arr(sub.achievement).concat(arr(sub.verifiableCredential).flatMap((c) => arr(c?.credentialSubject?.achievement)));
  const names = achievements.map((a) => a?.name).filter(Boolean);
  const title = typeof vc?.name === "string" && vc.name ? vc.name : names.length === 1 ? names[0] : names.length ? `${names.length} achievements` : base.title;
  const issuer = typeof vc?.issuer === "string" ? vc.issuer : vc?.issuer?.name || vc?.issuer?.id || base.issuer;
  return { ...base, title: typeof title === "string" ? title : base.title, issuer, says: base.says || (names.length > 1 ? names.join(", ") : "") };
}
function summariseOb2(a) {
  const badge = typeof a.badge === "object" && a.badge ? a.badge : {}, issuer = typeof badge.issuer === "object" && badge.issuer ? badge.issuer : {};
  return { title: badge.name || "Open Badges 2.0 badge", holder: null, says: badge.description || "", how: badge.criteria?.narrative || "", grade: null,
    issuer: issuer.name || issuer.id || (typeof badge.issuer === "string" ? badge.issuer : ""), issued: a.issuedOn || null, until: a.expires || null };
}
function summariseClaims(p, disclosed = {}) {
  const vc = p.vc && typeof p.vc === "object" ? p.vc : null;
  if (vc) return { ...summarise(vc), issued: vc.validFrom || vc.issuanceDate || sec(p.nbf) || sec(p.iat), until: vc.validUntil || vc.expirationDate || sec(p.exp) };
  if (p.credentialSubject) return summarise(p);
  const c = { ...p, ...disclosed };
  return { title: String(c.vct || c.type || "Credential"), holder: null, says: "", how: "", grade: null, issuer: String(p.iss || ""), issued: sec(p.iat) || sec(p.nbf), until: sec(p.exp) };
}

// each disclosure is base64url(JSON [salt, name, value]); its SHA-256 digest must be in the signed `_sd` list
async function sdDisclosures(parts, payload) {
  const digests = new Set();
  (function walk(o) { if (o && typeof o === "object") { for (const d of arr(o._sd)) digests.add(d); Object.values(o).forEach(walk); } })(payload);
  const claims = {}; let all = true;
  for (const d of parts) {
    if (!d) continue;
    const h = b64uFrom(new Uint8Array(await subtle.digest("SHA-256", new TextEncoder().encode(d)))), v = parseJson(b64uText(d));
    if (!digests.has(h) || !Array.isArray(v) || v.length !== 3 || typeof v[1] !== "string") { all = false; continue; }
    claims[v[1]] = v[2];
  }
  return { claims, all };
}

/**
 * Read and check anything pasted or uploaded. Never throws.
 * @returns {Promise<{ format: string, label: string, ok: boolean, reason: string|null, issuer: string|null, gradify: boolean,
 *   expired: boolean, notYet: boolean, summary: object|null, items?: object[], note?: string, credential?: object }>}
 *   reason: null | "unreadable" | "unknown" | "hosted" | "no proof" | "unsupported proof" | "key" | "signature" | "format" | "disclosures"
 */
export async function check(input, opts = {}) {
  const now = opts.now ?? Date.now();
  const out = (format, o) => ({ format, label: FORMATS[format], ok: false, reason: null, issuer: null, gradify: false, expired: false, notYet: false, summary: null, ...o });
  try {
    const p = parse(input);
    if (p.kind === "none") return out("unknown", { reason: "unreadable" });
    if (p.kind === "jws") {
      const j = splitJws(p.value), r = await checkJws(j, opts), vc = j.payload.vc || j.payload;
      return out("vc-jwt", { ...r, gradify: r.issuer === ISSUER.id, ...stamp({ until: vc.validUntil || vc.expirationDate || sec(j.payload.exp), from: vc.validFrom || sec(j.payload.nbf) }, now), summary: summariseClaims(j.payload), credential: vc });
    }
    if (p.kind === "sdjwt") {
      const [jws, ...rest] = p.value.split("~"), kb = rest.at(-1), j = splitJws(jws), d = await sdDisclosures(rest.slice(0, -1), j.payload);
      const r = await checkJws(j, opts), bad = r.ok && !d.all;
      return out("sd-jwt", { ...r, ...(bad ? { ok: false, reason: "disclosures" } : {}), gradify: r.issuer === ISSUER.id, ...stamp({ until: sec(j.payload.exp), from: sec(j.payload.nbf) }, now),
        summary: summariseClaims(j.payload, d.claims), credential: { ...j.payload, ...d.claims },
        note: kb ? "It includes a key-binding proof (a signature from the holder's device). This page doesn't check who is presenting it." : undefined });
    }
    const v = p.value, f = detect(v);
    if (f === "unknown") return out("unknown", { reason: "unknown" });
    if (f === "ob2") {
      return out("ob2", { reason: "hosted", summary: summariseOb2(v), credential: v, note: v.verification?.type === "signed"
        ? "It is a signed Open Badges 2.0 badge. Checking it means fetching the issuer's public key, which this page doesn't do."
        : "A hosted Open Badges 2.0 badge is checked by fetching it from the issuer's own web address. This page only reads it." });
    }
    if (f === "vp") {
      const inner = arr(v.verifiableCredential);
      if (!inner.length) return out("vp", { reason: "format" });
      const items = await Promise.all(inner.map((c) => check(c, opts)));
      return out("vp", { ok: items.every((x) => x.ok), reason: items.find((x) => !x.ok)?.reason ?? null, issuer: items[0].issuer, gradify: items.every((x) => x.gradify),
        expired: items.some((x) => x.expired), notYet: items.some((x) => x.notYet), summary: items[0].summary, items,
        note: "Each credential inside was checked. The presentation's own signature, which shows who is presenting it, isn't checked." });
    }
    const r = await verify(v, opts);
    return out(f, { ok: r.ok, reason: r.reason, issuer: r.issuer, gradify: r.gradify, ...stamp({ until: v.validUntil || v.expirationDate, from: v.validFrom || v.issuanceDate }, now), summary: summarise(v), credential: v });
  } catch { return out("unknown", { reason: "unreadable" }); }
}

// ---------- exports ----------
/** A credential wrapped in an unsigned Verifiable Presentation (W3C VC 2.0), for sending several at once. */
export const presentation = (credentials) => ({ "@context": [V2], type: ["VerifiablePresentation"], verifiableCredential: arr(credentials) });

const slug = (s) => String(s || "credential").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "credential";
/**
 * A credential ready to download. kind: "json" (exactly as issued, so the signature still checks), "presentation"
 * (the same credential in an unsigned presentation) or "text" (plain words, no signature).
 */
export function exportAs(vc, kind = "json") {
  const s = summarise(vc), base = `gradify-${slug(s.title)}`;
  if (kind === "presentation") return { filename: `${base}-presentation.json`, mime: "application/json", body: JSON.stringify(presentation([vc]), null, 2) };
  if (kind === "text") {
    const lines = [s.title, s.says, s.grade ? `Evidence Grade: ${s.grade}` : "", s.how ? `What counted: ${s.how}` : "", `Issued by: ${s.issuer}`, s.issued ? `Issued: ${String(s.issued).slice(0, 10)}` : "", s.until ? `Valid until: ${String(s.until).slice(0, 10)}` : "",
      "This text has no signature. To check the credential, use the JSON file on https://getgradify.com/verify.html."].filter(Boolean);
    return { filename: `${base}.txt`, mime: "text/plain", body: lines.join("\n") };
  }
  return { filename: `${base}.json`, mime: "application/json", body: JSON.stringify(vc, null, 2) };
}

/** A compact JWS credential (application/vc+jwt, EdDSA) from an unsecured credential. The server holds the key. */
export async function signJwt(unsecured, key, { kid = KEY_ID } = {}) {
  if (unsecured.proof) throw new Error("already signed");
  const head = b64uJson({ alg: "EdDSA", typ: "vc+jwt", cty: "vc", kid }), body = b64uJson(unsecured);
  const sig = new Uint8Array(await subtle.sign({ name: "Ed25519" }, key, new TextEncoder().encode(`${head}.${body}`)));
  return `${head}.${body}.${b64uFrom(sig)}`;
}
