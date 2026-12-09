// The Portability Bridge (packet P26; strategy minutes §14 and §31): a learner brings credentials from anywhere into
// one profile without needing to know what format their school used. Pure apart from the signature check
// (kit/wallet/vc.js verify). No DOM, no storage.
//   detectFormat(x)   gradify | ob3 | vc2 | vc1 | clr | presentation | jwt | ob2 | unknown
//   ingest(input)     a file's text or parsed JSON → normalised items, each checked and labelled
//   profileOf(items)  one profile: deduplicated, grouped by issuer, the checked ones first
// What is read: W3C Verifiable Credentials 2.0 (and 1.1), Open Badges 3.0, CLR 2.0 wrappers (each credential inside
// is read on its own), Verifiable Presentations (likewise), and Gradify's own signed credentials. Not yet: JWT and
// SD-JWT credentials (EUDI wallets, VC-JOSE), Open Badges 2.0 (hosted assertions): they are recognised and the learner
// is told plainly that they can't be read yet.
// Trust, on every item:
//   gradify     signed by Gradify and the signature checks: carries the Evidence Grade written in it
//   issuer      the issuer's signature checks (eddsa-jcs-2022), but Gradify can't vouch for who the issuer is or how it
//               was earned: no Evidence Grade of Gradify's
//   unverified  no signature, a format Gradify can't check, a key that couldn't be found, or changed since signing:
//               self-reported, like anything else the learner adds
import { verify, describe, ISSUER } from "./vc.js";
import { GRADES, gradeLabel } from "./grade.js";

const CTX_V2 = "https://www.w3.org/ns/credentials/v2", CTX_V1 = "https://www.w3.org/2018/credentials/v1";
const has = (xs, v) => (Array.isArray(xs) ? xs : [xs]).some((x) => (typeof x === "string" ? x === v || x.startsWith(v) : false));
const types = (x) => (Array.isArray(x?.type) ? x.type : [x?.type]).filter(Boolean);
export const FORMATS = {
  gradify: "Gradify credential", ob3: "Open Badges 3.0", vc2: "W3C Verifiable Credential 2.0", vc1: "W3C Verifiable Credential 1.1",
  clr: "Comprehensive Learner Record 2.0", presentation: "Verifiable Presentation", jwt: "JWT credential (not read yet)", ob2: "Open Badges 2.0 (not read yet)", unknown: "Unknown",
};
export const MAX_ITEMS = 40;
const clean = (s, n) => String(s ?? "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const issuerId = (vc) => (typeof vc?.issuer === "string" ? vc.issuer : vc?.issuer?.id || "");

/** Which format a parsed file (or a string) is in. */
export function detectFormat(x) {
  if (typeof x === "string") { const s = x.trim(); return /^ey[\w-]+\.[\w-]+\.[\w-]*(~[\w.~-]*)?$/.test(s) ? "jwt" : "unknown"; }
  if (!x || typeof x !== "object" || Array.isArray(x)) return "unknown";
  const t = types(x), ctx = x["@context"];
  if (t.includes("VerifiablePresentation")) return "presentation";
  if (t.includes("ClrCredential")) return "clr";
  if (t.includes("Assertion") || (typeof ctx === "string" && ctx.includes("openbadges/v2")) || has(ctx, "https://w3id.org/openbadges/v2")) return "ob2";
  if (!t.includes("VerifiableCredential")) return "unknown";
  if (issuerId(x) === ISSUER.id) return "gradify";
  if (t.includes("OpenBadgeCredential") || t.includes("AchievementCredential") || has(ctx, "https://purl.imsglobal.org/spec/ob/v3p0")) return "ob3";
  if (has(ctx, CTX_V2)) return "vc2";
  if (has(ctx, CTX_V1)) return "vc1";
  return "unknown";
}

// the grade a Gradify credential states ("Evidence Grade: Verified by assessment" → "assessment")
const gradeFromLabel = (label) => Object.keys(GRADES).find((g) => GRADES[g].label === label) || null;

/** What one credential says, whatever its format, in the same shape. */
export function normalise(vc, format) {
  const d = describe(vc), sub = Array.isArray(vc.credentialSubject) ? vc.credentialSubject[0] || {} : vc.credentialSubject || {};
  const ach = sub.achievement || {};
  // VC 1.1 and plain VC 2.0 credentials put their claims straight in the subject: name the first plain fields
  const plain = format === "vc1" || format === "vc2"
    ? Object.entries(sub).filter(([k, v]) => !["id", "type"].includes(k) && (typeof v === "string" || typeof v === "number")).slice(0, 3).map(([k, v]) => `${k.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase()}: ${v}`).join("; ")
    : "";
  return {
    id: clean(vc.id, 200) || null, format, formatLabel: FORMATS[format],
    title: clean(d.title !== "Credential" ? d.title : vc.name || ach.name || types(vc).filter((x) => x !== "VerifiableCredential")[0] || "Credential", 160),
    says: clean(d.says || ach.description || plain, 500), how: clean(d.how, 400),
    issuer: { id: clean(issuerId(vc), 200), name: clean(typeof vc.issuer === "object" ? vc.issuer?.name : "", 120) || clean(issuerId(vc), 120) || "Unknown issuer" },
    issued: vc.validFrom || vc.issuanceDate || null, until: vc.validUntil || vc.expirationDate || null,
    statedGrade: gradeFromLabel(d.grade),
  };
}

/**
 * Check one item and label it. Foreign credentials are never shown as verified by Gradify.
 * @returns {{ trust: "gradify"|"issuer"|"unverified", grade: string|null, label: string, reason: string|null, expired: boolean }}
 */
export async function labelOf(vc, format, { fetchDid = null, now = Date.now() } = {}) {
  const r = await verify(vc, { fetchDid, now });
  const n = normalise(vc, format);
  if (r.ok && r.gradify) {
    const g = n.statedGrade || "self";
    return { trust: "gradify", grade: g, label: `Signed by Gradify · Evidence Grade: ${gradeLabel(g)}`, reason: null, expired: r.expired };
  }
  if (r.ok) return { trust: "issuer", grade: null, label: `Signed by ${n.issuer.name}. The signature checks; Gradify can't vouch for the issuer or how it was earned.`, reason: null, expired: r.expired };
  const why = { "no proof": "It has no signature", "unsupported proof": "Its signature is in a format Gradify can't check yet", key: "The issuer's key couldn't be found", signature: "It was changed after it was signed", format: "It couldn't be read properly" }[r.reason] || "It couldn't be checked";
  return { trust: "unverified", grade: "self", label: `Not verified: ${why.toLowerCase()}. Shown as ${gradeLabel("self").toLowerCase()}.`, reason: r.reason, expired: r.expired };
}

// the credentials inside a presentation or a CLR (each read on its own; nested wrappers are not followed)
function unwrap(x, format) {
  if (format === "presentation") return [].concat(x.verifiableCredential || []);
  if (format === "clr") { const s = Array.isArray(x.credentialSubject) ? x.credentialSubject[0] : x.credentialSubject; return [].concat(s?.verifiableCredential || []); }
  return [x];
}

/**
 * Bring in a file: its text, parsed JSON, or a list of either. Never throws: what can't be read comes back in `skipped`
 * with a plain reason.
 * @returns {Promise<{ items: object[], skipped: { format: string, reason: string }[] }>}
 */
export async function ingest(input, { fetchDid = null, now = Date.now(), source = "file" } = {}) {
  let x = input;
  if (typeof x === "string") { const s = x.trim(); if (s.startsWith("{") || s.startsWith("[")) { try { x = JSON.parse(s); } catch { return { items: [], skipped: [{ format: "unknown", reason: "That isn't valid JSON. Choose the credential file itself." }] }; } } else x = s; }
  const queue = Array.isArray(x) ? x.slice(0, MAX_ITEMS) : [x], items = [], skipped = [];
  for (const one of queue) {
    const f = detectFormat(one);
    if (f === "jwt") { skipped.push({ format: f, reason: "This is a JWT credential (often from an EU digital identity wallet). Gradify can't read these yet." }); continue; }
    if (f === "ob2") { skipped.push({ format: f, reason: "This is an Open Badges 2.0 badge. Ask the issuer for the Open Badges 3.0 version." }); continue; }
    if (f === "unknown") { skipped.push({ format: f, reason: "This doesn't look like a credential Gradify can read." }); continue; }
    const inner = f === "presentation" || f === "clr" ? unwrap(one, f) : [one];
    for (const vc of inner.slice(0, MAX_ITEMS - items.length)) {
      const vf = detectFormat(vc);
      if (!["gradify", "ob3", "vc2", "vc1"].includes(vf)) { skipped.push({ format: vf, reason: `One credential inside the ${FORMATS[f]} couldn't be read.` }); continue; }
      items.push({ ...normalise(vc, vf), ...(await labelOf(vc, vf, { fetchDid, now })), via: f === vf ? null : f, source });
    }
  }
  return { items, skipped };
}

const RANK = { gradify: 0, issuer: 1, unverified: 2 };
/**
 * One profile from everything brought in (and anything already there): the same credential once, the checked ones
 * first, grouped by issuer. Nothing is ranked against anyone else.
 */
export function profileOf(items = []) {
  const seen = new Map();
  for (const it of items) {
    const k = it.id || `${it.issuer?.id}|${it.title}|${it.issued}`, prev = seen.get(k);
    if (!prev || RANK[it.trust] < RANK[prev.trust]) seen.set(k, it);
  }
  const all = [...seen.values()].sort((a, b) => RANK[a.trust] - RANK[b.trust] || String(b.issued || "").localeCompare(String(a.issued || "")));
  const by = new Map();
  for (const it of all) { const k = it.issuer?.id || it.issuer?.name; if (!by.has(k)) by.set(k, { issuer: it.issuer, trust: it.trust, items: [] }); by.get(k).items.push(it); }
  const count = (t) => all.filter((i) => i.trust === t).length;
  return { items: all, issuers: [...by.values()], counts: { gradify: count("gradify"), issuer: count("issuer"), unverified: count("unverified") } };
}

/** What is kept on the learner's record for each item: the normalised fields only, never the raw file. */
export const keep = (it) => ({ id: it.id, format: it.format, title: it.title, says: it.says, issuer: it.issuer, issued: it.issued, until: it.until, trust: it.trust, grade: it.grade, label: it.label, expired: Boolean(it.expired), added: it.added || null });
