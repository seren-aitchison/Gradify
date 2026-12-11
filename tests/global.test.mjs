// Going global (docs/STRATEGY-BUILD-PLAN.md Phase 7): the format bridge, grading scales for other qualification
// frameworks, and locale plumbing (region dates, data-law notices).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { newKeyPair, didDocument, importSigningKey, sign, credentialFrom, ISSUER, KEY_ID, multikey } from "../kit/wallet/vc.js";
import { check, detect, parse, exportAs, presentation, signJwt, summarise } from "../kit/wallet/formats.js";
import { SCALES, scalesFor, parseResult, check as checkScales } from "../kit/curriculum/scales.js";
import { WORLD, qualifications } from "../kit/curriculum/world.js";
import { KINDS, newQual, ucasPoints } from "../kit/cards/qualifications/record.js";
import { regionFrom, formatDate, weekStart, dataLaw, dataLawNotice, LOCALE_FLAGS, scalesIn, REGIONS } from "../kit/core/locale.js";

const NOW = Date.UTC(2026, 11, 9);
const summary = { answers: 40, accuracy: 0.8, days: 4, from: Date.UTC(2026, 8, 1), to: Date.UTC(2026, 8, 4), name: "Law", subject: "law" };
const b64u = (b) => Buffer.from(b).toString("base64url");
const j64 = (o) => b64u(JSON.stringify(o));
async function setup() {
  const { privateJwk, pub } = await newKeyPair(), doc = didDocument(pub), key = await importSigningKey(privateJwk);
  return { doc, key, fetchDid: async () => doc, opts: { now: NOW, fetchDid: async () => doc } };
}

test("Open Badges 3.0, VC 1.1 and CLR 2.0 with a Data Integrity proof are read and checked", async () => {
  const { key, opts } = await setup();
  const base = credentialFrom(summary, { id: "3f7c2a7e-0000-4000-8000-000000000001", now: NOW });
  const ob3 = await sign(base, key);
  const r = await check(ob3, opts);
  assert.deepEqual([r.format, r.ok, r.gradify], ["ob3", true, true]);
  assert.equal(r.summary.grade, "Verified by assessment");
  assert.equal((await check(JSON.stringify(ob3), opts)).ok, true, "pasted text works as well as a parsed object");

  const tampered = structuredClone(ob3); tampered.name = "Something else";
  assert.equal((await check(tampered, opts)).reason, "signature");

  // a 1.1 credential: issuanceDate and expirationDate, no OB type
  const { validFrom, validUntil, ...rest } = base;
  const v11 = await sign({ ...rest, "@context": ["https://www.w3.org/2018/credentials/v1"], type: ["VerifiableCredential"], issuanceDate: validFrom, expirationDate: validUntil }, key);
  const r11 = await check(v11, opts);
  assert.deepEqual([r11.format, r11.ok, r11.expired], ["vc11", true, false]);
  assert.equal((await check(v11, { ...opts, now: Date.UTC(2029, 0, 1) })).expired, true, "expiry is read from expirationDate");

  const clr = await sign({ ...base, type: ["VerifiableCredential", "ClrCredential"], credentialSubject: { type: ["ClrSubject"], verifiableCredential: [ob3] } }, key);
  const rc = await check(clr, opts);
  assert.deepEqual([rc.format, rc.ok], ["clr2", true]);
  assert.equal(detect({ type: ["VerifiableCredential"], "@context": ["https://www.w3.org/ns/credentials/v2"], credentialSubject: {} }), "vc2");
});

test("a signed JWT credential: EdDSA through a DID, ES256 through a DID document, and nothing it carries about itself", async () => {
  const { key, doc, opts } = await setup();
  const jwt = await signJwt(credentialFrom(summary, { id: "3f7c2a7e-0000-4000-8000-000000000002", now: NOW }), key);
  const r = await check(jwt, opts);
  assert.deepEqual([r.format, r.ok, r.gradify, r.summary.grade], ["vc-jwt", true, true, "Verified by assessment"]);
  const [h, p, s] = jwt.split(".");
  const forged = `${h}.${j64({ ...JSON.parse(Buffer.from(p, "base64url")), name: "Forged" })}.${s}`;
  assert.equal((await check(forged, opts)).reason, "signature");
  assert.equal((await check(`${j64({ alg: "none", kid: KEY_ID })}.${p}.${s}`, opts)).reason, "unsupported proof", "alg none is refused");
  const other = await newKeyPair();
  assert.equal((await check(jwt, { ...opts, fetchDid: async () => didDocument(other.pub) })).reason, "signature");
  assert.equal((await check(jwt, { ...opts, fetchDid: async () => { throw new Error("offline"); } })).reason, "key");
  // a key embedded in the token is never trusted
  assert.equal((await check(`${j64({ alg: "EdDSA", jwk: { kty: "OKP", crv: "Ed25519", x: "AA" } })}.${p}.${s}`, opts)).reason, "key");

  // ES256 with the key published in the issuer's DID document
  const ec = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const jwk = await crypto.subtle.exportKey("jwk", ec.publicKey), did = "did:web:issuer.example", kid = `${did}#k1`;
  const ecDoc = { id: did, verificationMethod: [{ id: kid, type: "JsonWebKey", controller: did, publicKeyJwk: jwk }], assertionMethod: [kid] };
  const head = j64({ alg: "ES256", kid, typ: "vc+jwt" }), body = j64({ iss: did, vc: { "@context": ["https://www.w3.org/2018/credentials/v1"], type: ["VerifiableCredential"], credentialSubject: { achievement: { name: "Safe handling" } }, issuanceDate: "2026-01-01T00:00:00Z" } });
  const sig = Buffer.from(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, ec.privateKey, new TextEncoder().encode(`${head}.${body}`)));
  const re = await check(`${head}.${body}.${sig.toString("base64url")}`, { now: NOW, fetchDid: async () => ecDoc });
  assert.deepEqual([re.ok, re.gradify, re.issuer, re.summary.title], [true, false, did, "Safe handling"]);
  assert.ok(doc.id);
});

test("an SD-JWT credential: signed claims, disclosures that must match their digests", async () => {
  const { privateJwk, pub } = await newKeyPair(), key = await importSigningKey(privateJwk);
  const did = `did:key:${multikey(pub)}`;
  const disclosure = (name, value) => b64u(JSON.stringify(["salt1234", name, value]));
  const dig = async (d) => b64u(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(d))));
  const d1 = disclosure("given_name", "Sam"), d2 = disclosure("level", "Distinction");
  const head = j64({ alg: "EdDSA", typ: "dc+sd-jwt" }), body = j64({ iss: did, vct: "https://example.org/credentials/course", iat: 1780000000, _sd: [await dig(d1), await dig(d2)], _sd_alg: "sha-256" });
  const sig = b64u(await crypto.subtle.sign({ name: "Ed25519" }, key, new TextEncoder().encode(`${head}.${body}`)));
  const jws = `${head}.${body}.${sig}`;
  const r = await check(`${jws}~${d1}~${d2}~`, { now: NOW });
  assert.deepEqual([r.format, r.ok, r.credential.given_name, r.credential.level], ["sd-jwt", true, "Sam", "Distinction"]);
  const edited = await check(`${jws}~${disclosure("level", "First")}~`, { now: NOW });
  assert.deepEqual([edited.ok, edited.reason], [false, "disclosures"], "a disclosure the issuer never signed is refused");
  assert.equal((await check(`${jws}~${d1}~${j64({ x: 1 })}.${j64({ y: 2 })}.sig`, { now: NOW })).note.includes("key-binding"), true);
});

test("presentations, Open Badges 2.0 and unreadable input", async () => {
  const { key, opts } = await setup();
  const a = await sign(credentialFrom(summary, { id: "3f7c2a7e-0000-4000-8000-000000000003", now: NOW }), key);
  const vp = presentation([a, a]), r = await check(vp, opts);
  assert.deepEqual([r.format, r.ok, r.items.length], ["vp", true, 2]);
  assert.match(r.note, /presentation's own signature/);
  const bad = structuredClone(a); bad.name = "x";
  assert.equal((await check(presentation([a, bad]), opts)).ok, false, "one bad credential fails the whole presentation");
  const ob2 = { "@context": "https://w3id.org/openbadges/v2", type: "Assertion", id: "https://issuer.example/a/1", issuedOn: "2025-05-01T00:00:00Z", verification: { type: "hosted" }, badge: { name: "Python basics", description: "Wrote a script", issuer: { name: "Example Academy" } } };
  const o = await check(ob2, opts);
  assert.deepEqual([o.format, o.ok, o.reason, o.summary.title, o.summary.issuer], ["ob2", false, "hosted", "Python basics", "Example Academy"], "read, never reported as valid");
  for (const junk of ["", "hello", "{not json", "a.b", '{"a":1}', null, 42, "x.y.z~"]) assert.equal((await check(junk, opts)).ok, false);
  assert.equal(parse("[1]").kind, "none");
});

test("exports: as issued, in a presentation, and in plain words", async () => {
  const { key, opts } = await setup();
  const vc = await sign(credentialFrom(summary, { id: "3f7c2a7e-0000-4000-8000-000000000004", now: NOW }), key);
  const json = exportAs(vc, "json");
  assert.equal((await check(json.body, opts)).ok, true, "the downloaded file still verifies");
  assert.match(json.filename, /^gradify-law-assessed-record\.json$/);
  const vp = exportAs(vc, "presentation");
  assert.equal((await check(vp.body, opts)).ok, true);
  const text = exportAs(vc, "text");
  assert.equal(text.mime, "text/plain"); assert.match(text.body, /Evidence Grade: Verified by assessment/); assert.match(text.body, /no signature/);
  assert.equal(summarise(vc).issuer, ISSUER.name);
  await assert.rejects(signJwt(vc, key), /already signed/);
});

test("frameworks: scales are in the registry, accept what's on the scale and refuse what isn't", () => {
  assert.deepEqual(checkScales(qualifications(WORLD).map((q) => q.id)), []);
  for (const id of ["us-ap", "us-sat", "us-act", "int-ibdp"]) assert.ok(scalesFor(id).length, id);
  assert.equal(parseResult("ap", "5").ok, true); assert.equal(parseResult("ap", "6").ok, false); assert.equal(parseResult("ap", "0").ok, false); assert.equal(parseResult("ap", "3.5").ok, false);
  assert.equal(parseResult("ib-subject", "7").ok, true); assert.equal(parseResult("ib-subject", "8").ok, false);
  assert.equal(parseResult("ib-diploma", "45").ok, true); assert.equal(parseResult("ib-diploma", "46").ok, false);
  assert.deepEqual(parseResult("sat", "1480"), { ok: true, value: "1480" }); assert.equal(parseResult("sat", "1485").ok, false); assert.equal(parseResult("sat", "1610").ok, false); assert.equal(parseResult("sat", "390").ok, false);
  assert.equal(parseResult("act", "36").ok, true); assert.equal(parseResult("act", "37").ok, false);
  assert.deepEqual(parseResult("fr-bac", "12,5"), { ok: true, value: "12.5" });
  assert.equal(parseResult("de-abitur", "1.3").ok, true); assert.equal(parseResult("de-abitur", "0.7").ok, false);
  assert.equal(parseResult("ie-lc", "h1").value, "H1"); assert.equal(parseResult("gcse", "10").ok, false); assert.equal(parseResult("nope", "1").ok, false);
  assert.equal(SCALES["de-abitur"].best, "low", "the German scale runs the other way");
});

test("the Qualifications card takes AP, IB, SAT and ACT results, and drops anything off the scale", () => {
  for (const k of ["ap", "ib_subject", "ib_diploma", "sat", "act"]) assert.ok(KINDS[k] && KINDS[k].points === null, k);
  assert.equal(newQual({ kind: "ap", subject: "Biology", grade: "5" }).grade, "5");
  assert.equal(newQual({ kind: "ap", subject: "Biology", grade: "9" }).grade, null);
  assert.equal(newQual({ kind: "sat", grade: "1480" }).grade, "1480");
  assert.equal(newQual({ kind: "sat", grade: "2000" }).grade, null);
  assert.equal(newQual({ kind: "ib_diploma", grade: "38" }).grade, "38");
  assert.equal(newQual({ kind: "a_level", grade: "A*" }).grade, "A*", "UK kinds are unchanged");
  assert.equal(ucasPoints({ kind: "ap", grade: "5" }), null, "no UCAS points are invented for another framework");
  assert.equal(ucasPoints({ kind: "a_level", grade: "A*" }), 56);
});

test("locale: region choice, dates, data-law notices (off until reviewed) and the scales per region", () => {
  assert.equal(regionFrom({ saved: "us", language: "en-GB" }), "US");
  assert.equal(regionFrom({ language: "en-AU" }), "AU");
  assert.equal(regionFrom({ language: "en-US", timeZone: "Europe/London" }), "US");
  assert.equal(regionFrom({ language: "en", timeZone: "Asia/Singapore" }), "SG");
  assert.equal(regionFrom({ language: "xx-ZZ" }), "GB"); assert.equal(regionFrom(), "GB");
  const t = Date.UTC(2026, 11, 9);
  assert.equal(formatDate(t, "GB"), "9 December 2026"); assert.equal(formatDate(t, "US"), "December 9, 2026");
  assert.equal(formatDate("garbage", "GB"), ""); assert.match(formatDate(t, "BR"), /2026/);
  assert.equal(weekStart("GB"), 1); assert.equal(weekStart("US"), 0);
  for (const r of Object.keys(REGIONS)) assert.ok(REGIONS[r].tag && REGIONS[r].name, r);

  assert.equal(LOCALE_FLAGS.dataLawNotices, false, "the owner switches data-law wording on after legal review");
  assert.equal(dataLawNotice("GB"), null); assert.equal(dataLawNotice("BR"), null);
  assert.match(dataLawNotice("GB", { enabled: true }), /UK GDPR/);
  assert.match(dataLawNotice("FR", { enabled: true }), /General Data Protection Regulation/);
  assert.match(dataLawNotice("SG", { enabled: true }), /PDPA/); assert.match(dataLawNotice("BR", { enabled: true }), /LGPD/);
  assert.doesNotMatch(dataLawNotice("US", { enabled: true }), /complain to null/);
  assert.equal(dataLaw("JP"), null); assert.equal(dataLawNotice("JP", { enabled: true }), null);
  for (const r of ["GB", "FR", "SG", "BR", "AU", "NZ", "CA", "IN", "ZA", "US"]) assert.doesNotMatch(dataLawNotice(r, { enabled: true }), /complian|guarantee|secure/i, "a lookup never claims compliance");
  assert.ok(scalesIn("US").some((s) => s.id === "sat") && scalesIn("US").some((s) => s.id === "ib-diploma"));
  assert.ok(!scalesIn("GB").some((s) => s.id === "sat"));
});

test("verify.html reads every format through the bridge and the locale", async () => {
  const html = await readFile(new URL("../verify.html", import.meta.url), "utf8");
  assert.match(html, /kit\/wallet\/formats\.js/); assert.match(html, /kit\/core\/locale\.js/);
  assert.doesNotMatch(html, /toLocaleDateString\("en-GB"/);
});
