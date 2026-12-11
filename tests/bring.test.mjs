// Bring in a credential from elsewhere (packet P26; kit/wallet/bring.js on kit/wallet/formats.js): a checked
// credential is kept on the Qualifications card with a "Signature checked" mark, never a Gradify Evidence Grade; a
// changed one is refused; an unsigned one is kept as not checked. Sample files: tests/fixtures/credentials/ (signed
// with throwaway keys; test-gradify-did.json is a test key, not Gradify's real one).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { check } from "../kit/wallet/formats.js";
import { toQual, proofLine, addBrought, REASONS, BROUGHT_MAX, RAW_MAX } from "../kit/wallet/bring.js";
import { ISSUER } from "../kit/wallet/vc.js";
import { gradeOf } from "../kit/wallet/grade.js";

const fx = (f) => readFile(new URL(`./fixtures/credentials/${f}`, import.meta.url), "utf8");
const NOW = Date.parse("2026-12-09T12:00:00Z");
const fetchDid = async (url, did) => { assert.equal(did, ISSUER.id); return JSON.parse(await fx("test-gradify-did.json")); };

test("a signed Open Badges 3.0 credential is kept as checked, on the card, as a certificate", async () => {
  const raw = await fx("ob3-signed.json"), r = await check(raw, { now: NOW, fetchDid });
  assert.equal(r.ok, true, `ob3 should check (reason ${r.reason})`);
  const q = toQual(r, raw, NOW);
  assert.ok(q && q.subject && q.kind === "certificate" && q.status === "achieved");
  assert.equal(q.proof.checked, true); assert.equal(q.proof.raw, raw);
  assert.match(proofLine(q), /^Signature checked/);
  assert.equal(gradeOf(q), "self", "a foreign signature is not a Gradify Evidence Grade");
});

test("Gradify's own signed credential checks against the did:web key", async () => {
  const raw = await fx("gradify-signed.json"), r = await check(raw, { now: NOW, fetchDid });
  assert.equal(r.ok, true); assert.equal(r.gradify, true);
  assert.equal(toQual(r, raw, NOW).proof.checked, true);
});

test("a changed credential is refused; an unsigned one is kept, marked not checked", async () => {
  const signed = JSON.parse(await fx("ob3-signed.json"));
  signed.credentialSubject.achievement.name = "Something it never said";
  const bad = await check(JSON.stringify(signed), { now: NOW, fetchDid });
  assert.equal(bad.ok, false); assert.equal(toQual(bad, "x", NOW), null);
  const rawU = await fx("ob3-unsigned.json"), u = await check(rawU, { now: NOW, fetchDid });
  assert.equal(u.ok, false); const q = toQual(u, rawU, NOW);
  assert.ok(q); assert.equal(q.proof.checked, false); assert.match(proofLine(q), /not checked/);
});

test("nothing readable, nothing kept; every reason has plain words", async () => {
  assert.equal(toQual(await check("hello", { now: NOW }), "hello", NOW), null);
  assert.equal(toQual(await check({ a: 1 }, { now: NOW }), "", NOW), null);
  for (const k of ["unreadable", "unknown", "hosted", "no proof", "unsupported proof", "key", "signature", "format", "disclosures", "browser"]) assert.ok(REASONS[k], k);
});

test("the same credential is never kept twice, the list is capped, and huge originals aren't stored", () => {
  const mk = (i, raw = `r${i}`) => ({ id: `q${i}`, subject: `S${i}`, proof: { raw } });
  let list = [{ id: "typed", subject: "Biology" }];
  list = addBrought(list, mk(1)); list = addBrought(list, mk(2, "r1"));
  assert.equal(list.filter((x) => x.proof).length, 1, "same original replaces, not duplicates");
  for (let i = 10; i < 10 + BROUGHT_MAX + 5; i++) list = addBrought(list, mk(i));
  assert.equal(list.filter((x) => x.proof).length, BROUGHT_MAX); assert.ok(list.some((x) => x.id === "typed"), "typed-in ones are never dropped");
  const big = toQual({ ok: true, format: "ob3", label: "Open Badges 3.0", summary: { title: "Big", issuer: "x" } }, "x".repeat(RAW_MAX + 1), NOW);
  assert.equal(big.proof.raw, null);
});
