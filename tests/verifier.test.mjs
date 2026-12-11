// The Verifier Trust Signal (packet P25; kit/wallet/verifier.js): the holder sees who is asking before sharing, approves
// each verifier deliberately, and the Proof page re-checks the verifier's signature itself.
import { test } from "node:test";
import assert from "node:assert/strict";
import { newKeyPair, importSigningKey, sign, didDocument } from "../kit/wallet/vc.js";
import { requestFrom, encodeRequest, decodeRequest, requestLink, checkVerifier, approve, namedShare, shareLine, trustLines, hostOf, didHost, FIELDS } from "../kit/wallet/verifier.js";
import { PROOF_FIELDS } from "../kit/wallet/evidence.js";

const NOW = Date.parse("2026-12-09T12:00:00Z");
async function acme() {
  const { privateJwk, pub } = await newKeyPair(), did = "did:web:acme.example";
  const doc = didDocument(pub, { did, keyId: `${did}#key-1` }), key = await importSigningKey(privateJwk);
  const fetchDid = async (url) => { assert.equal(url, "https://acme.example/.well-known/did.json"); return doc; };
  const signed = await sign(requestFrom({ name: "Acme Ltd", domain: "acme.example", purpose: "Graduate scheme, data team", fields: ["assessed", "growth"], did, now: NOW, id: "r1" }), key, { verificationMethod: `${did}#key-1`, created: "2026-12-09T12:00:00Z" });
  return { signed, fetchDid };
}

test("hosts: only real-looking website names", () => {
  assert.equal(hostOf("https://www.Acme.co.uk/jobs?x=1"), "www.acme.co.uk");
  assert.equal(hostOf("localhost"), null); assert.equal(hostOf("not a site"), null);
  assert.equal(didHost("did:web:acme.example"), "acme.example"); assert.equal(didHost("did:key:z6Mk"), null);
  assert.deepEqual(FIELDS, PROOF_FIELDS.map((f) => f.id), "a request asks only for what a Proof page can show");
});

test("a request signed on the verifier's own website is verified, and travels in a link", async () => {
  const { signed, fetchDid } = await acme();
  const back = decodeRequest(requestLink(signed).split("#/request/")[1]);
  assert.deepEqual(back, signed);
  const c = await checkVerifier(back, { fetchDid, now: NOW + 864e5 });
  assert.equal(c.status, "verified"); assert.equal(c.canApprove, true); assert.equal(c.needsAck, false);
  assert.equal(c.name, "Acme Ltd"); assert.equal(c.domain, "acme.example"); assert.deepEqual(c.fields, ["assessed", "growth"]);
  assert.match(c.head, /Acme Ltd is verified/); assert.match(c.line, /checks the website, not the organisation/);
});

test("changed, out of date, or claiming someone else's website: never verified", async () => {
  const { signed, fetchDid } = await acme();
  const edited = structuredClone(signed); edited.credentialSubject.fields.push("packs");
  const ch = await checkVerifier(edited, { fetchDid, now: NOW });
  assert.equal(ch.status, "changed"); assert.equal(ch.canApprove, false);
  assert.equal((await checkVerifier(signed, { fetchDid, now: NOW + 40 * 864e5 })).status, "expired");
  // signed by acme.example but saying it's from another website
  const { privateJwk, pub } = await newKeyPair(), did = "did:web:acme.example";
  const liar = await sign(requestFrom({ name: "Big Bank", domain: "bigbank.example", did, now: NOW }), await importSigningKey(privateJwk), { verificationMethod: `${did}#key-1` });
  const l = await checkVerifier(liar, { fetchDid: async () => didDocument(pub, { did, keyId: `${did}#key-1` }), now: NOW });
  assert.equal(l.status, "unverified");
  // a key that can't be fetched
  assert.equal((await checkVerifier(signed, { fetchDid: async () => { throw new Error("offline"); }, now: NOW })).status, "unverified");
  assert.equal((await checkVerifier({ type: ["VerifiableCredential"] })).status, "invalid");
  assert.equal(decodeRequest("%%%"), null); assert.equal(decodeRequest("x".repeat(9000)), null);
});

test("the holder approves each verifier: deliberately, with the fields they pick", async () => {
  const { signed, fetchDid } = await acme();
  const c = await checkVerifier(signed, { fetchDid, now: NOW });
  assert.throws(() => approve(c, { fields: [] }), /Pick at least one/);
  const a = approve(c, { fields: ["growth", "nonsense"], request: signed, now: NOW });
  assert.deepEqual(a.fields, ["growth"]); assert.equal(a.verified, true); assert.equal(a.approved_at, "2026-12-09T12:00:00Z");
  assert.equal(a.request, signed, "the signed request is kept so the Proof page can check it again");

  const unsigned = requestFrom({ name: "A recruiter", domain: "recruit.example", fields: ["assessed"], now: NOW });
  const u = await checkVerifier(unsigned, { now: NOW });
  assert.equal(u.status, "unverified"); assert.equal(u.needsAck, true); assert.match(u.line, /isn't signed/);
  assert.throws(() => approve(u, { fields: ["assessed"] }), /you know who this is from/);
  const ua = approve(u, { fields: ["assessed"], ack: true, request: unsigned, now: NOW });
  assert.equal(ua.verified, false); assert.equal(ua.request, null, "only signed requests are stored");
  const ch = await checkVerifier({ ...signed, credentialSubject: { ...signed.credentialSubject, name: "Evil" } }, { fetchDid, now: NOW });
  assert.throws(() => approve(ch, { fields: ["assessed"], ack: true }), /can't be approved/);
  assert.throws(() => namedShare({ name: " " }), /Say who/);
  assert.equal(namedShare({ name: "My tutor", now: NOW }).verified, false);
});

test("the Proof page's line: who, whether verified (re-checked here), and when the holder approved", async () => {
  const { signed, fetchDid } = await acme();
  const share = approve(await checkVerifier(signed, { fetchDid, now: NOW }), { fields: ["assessed"], request: signed, now: NOW });
  const [l] = await trustLines([share], { fetchDid, now: NOW + 60 * 864e5 });
  assert.equal(l.line, "Shared with Acme Ltd (acme.example, verified). Approved by the holder on 9 December 2026.");
  assert.equal(l.verified, true, "checked as of the day it was approved, so a request expiring later doesn't undo it");
  // the server says verified but the stored request doesn't check out: the page doesn't believe it
  const forged = { ...share, request: { ...signed, credentialSubject: { ...signed.credentialSubject, name: "Someone else" } } };
  const [f] = await trustLines([forged], { fetchDid, now: NOW });
  assert.match(f.line, /acme\.example, not verified/); assert.equal(f.verified, false);
  assert.equal(shareLine({ name: "My tutor", approved_at: "2026-12-01T10:00:00Z" }), "Shared with My tutor (not verified). Approved by the holder on 1 December 2026.");
  assert.equal(encodeRequest({ a: "é" }).includes("="), false);
});
