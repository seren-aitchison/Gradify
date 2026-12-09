// The Portability Bridge (packet P26; kit/wallet/ingest.js): W3C VC 2.0, Open Badges 3.0, CLR and presentations, and
// Gradify's own credentials, read into one profile, each labelled by issuer and trust. Foreign credentials are never
// shown as verified by Gradify; an unsigned or changed one is self-reported. Sample files: tests/fixtures/credentials/
// (signed with throwaway keys; test-gradify-did.json is a test key, not Gradify's real one).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { detectFormat, ingest, profileOf, keep, FORMATS } from "../kit/wallet/ingest.js";
import { ISSUER } from "../kit/wallet/vc.js";

const fx = (f) => readFile(new URL(`./fixtures/credentials/${f}`, import.meta.url), "utf8");
const json = async (f) => JSON.parse(await fx(f));
const NOW = Date.parse("2026-12-09T12:00:00Z");
const gradifyDid = async () => { const doc = await json("test-gradify-did.json"); return async (url, did) => { assert.equal(did, ISSUER.id); return doc; }; };

test("each format is recognised", async () => {
  assert.equal(detectFormat(await json("ob3-signed.json")), "ob3");
  assert.equal(detectFormat(await json("vc2-signed.json")), "vc2");
  assert.equal(detectFormat(await json("gradify-signed.json")), "gradify");
  assert.equal(detectFormat(await json("clr.json")), "clr");
  assert.equal(detectFormat(await json("presentation.json")), "presentation");
  assert.equal(detectFormat((await fx("eudi.jwt")).trim()), "jwt");
  assert.equal(detectFormat({ "@context": "https://w3id.org/openbadges/v2", type: "Assertion" }), "ob2");
  assert.equal(detectFormat({ "@context": ["https://www.w3.org/2018/credentials/v1"], type: ["VerifiableCredential"], credentialSubject: {} }), "vc1");
  assert.equal(detectFormat({ hello: 1 }), "unknown"); assert.equal(detectFormat(null), "unknown");
  for (const k of ["gradify", "ob3", "vc2", "clr"]) assert.ok(FORMATS[k]);
});

test("Gradify's own credential: signed by Gradify, with the Evidence Grade it carries", async () => {
  const { items, skipped } = await ingest(await fx("gradify-signed.json"), { fetchDid: await gradifyDid(), now: NOW });
  assert.deepEqual(skipped, []);
  const [g] = items;
  assert.equal(g.trust, "gradify"); assert.equal(g.grade, "assessment"); assert.equal(g.format, "gradify");
  assert.match(g.label, /^Signed by Gradify · Evidence Grade: Verified by assessment$/);
  assert.match(g.says, /86% accuracy across 64 marked answers in Law/);
});

test("a foreign badge whose signature checks is labelled by its issuer, never as verified by Gradify", async () => {
  const { items: [b] } = await ingest(await fx("ob3-signed.json"), { now: NOW });
  assert.equal(b.trust, "issuer"); assert.equal(b.grade, null, "no Evidence Grade of Gradify's");
  assert.equal(b.issuer.name, "Northfield Sixth Form College"); assert.equal(b.title, "First Aid at Work");
  assert.match(b.label, /^Signed by Northfield Sixth Form College\. The signature checks; Gradify can't vouch/);
  assert.doesNotMatch(b.label, /verified by Gradify|Gradify verified/i);
  const { items: [v] } = await ingest(await json("vc2-signed.json"), { now: NOW });
  assert.equal(v.trust, "issuer"); assert.equal(v.format, "vc2"); assert.match(v.says, /award level: Bronze/);
});

test("unsigned, changed, or a Gradify credential with the wrong key: self-reported", async () => {
  const { items: [u] } = await ingest(await fx("ob3-unsigned.json"), { now: NOW });
  assert.equal(u.trust, "unverified"); assert.equal(u.grade, "self"); assert.match(u.label, /^Not verified: it has no signature\. Shown as self-reported\.$/);
  const tampered = await json("ob3-signed.json"); tampered.credentialSubject.achievement.name = "Advanced Trauma Life Support";
  const { items: [t] } = await ingest(tampered, { now: NOW });
  assert.equal(t.trust, "unverified"); assert.match(t.label, /changed after it was signed/);
  // claims to be Gradify's, but Gradify's published key doesn't match: not Gradify's
  const fake = await json("gradify-signed.json");
  const other = await json("test-gradify-did.json"); other.verificationMethod[0].publicKeyMultibase = (await json("ob3-signed.json")).issuer.id.slice(8);
  const { items: [f] } = await ingest(fake, { fetchDid: async () => other, now: NOW });
  assert.equal(f.trust, "unverified"); assert.equal(f.grade, "self");
});

test("wrappers are opened, unreadable formats are explained, and nothing throws", async () => {
  const clr = await ingest(await fx("clr.json"), { now: NOW });
  assert.equal(clr.items.length, 1); assert.equal(clr.items[0].via, "clr"); assert.equal(clr.items[0].trust, "issuer");
  const vp = await ingest(await fx("presentation.json"), { now: NOW });
  assert.deepEqual(vp.items.map((i) => i.trust), ["issuer", "unverified"]);
  const jwt = await ingest(await fx("eudi.jwt"));
  assert.equal(jwt.items.length, 0); assert.match(jwt.skipped[0].reason, /can't read these yet/);
  assert.match((await ingest("{ nope")).skipped[0].reason, /isn't valid JSON/);
  assert.match((await ingest({ "@context": "https://w3id.org/openbadges/v2", type: "Assertion" })).skipped[0].reason, /Open Badges 3\.0 version/);
});

test("one profile from every format: deduplicated, checked first, grouped by issuer, and only normalised fields kept", async () => {
  const fetchDid = await gradifyDid(), all = [];
  for (const f of ["ob3-unsigned.json", "presentation.json", "clr.json", "ob3-signed.json", "gradify-signed.json", "vc2-signed.json"]) all.push(...(await ingest(await fx(f), { fetchDid, now: NOW })).items);
  const p = profileOf(all);
  assert.deepEqual(p.counts, { gradify: 1, issuer: 2, unverified: 1 }, "the same badge from the CLR and on its own counts once");
  assert.equal(p.items[0].trust, "gradify"); assert.equal(p.items.at(-1).trust, "unverified");
  assert.deepEqual(p.issuers.map((i) => i.issuer.name), ["Gradify", "Northfield Sixth Form College"]);
  const k = keep(p.items[1]);
  assert.ok(!("proof" in k) && !JSON.stringify(k).includes("proofValue"), "the raw file and its signature aren't stored");
  assert.ok(JSON.stringify(k).length < 1200);
});
