import { test } from "node:test";
import assert from "node:assert/strict";
import { makePass, verifyPass, fitsQr, bodyOf, PASS_KEYS } from "../kit/wallet/pass.js";

const b64u = (b) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const pair = await crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"]);
const keys = { g1: b64u(new Uint8Array(await crypto.subtle.exportKey("raw", pair.publicKey))) };
const F = { claim: "Biology GCSE exam traps", score: 94, answers: 120, holder: "Sam T" };

test("a pass is one short line that fits a single QR code", async () => {
  const p = await makePass(F, pair.privateKey);
  assert.match(p, /^GP1\|g1\|/); assert.ok(p.length < 200, `${p.length} characters`); assert.ok(fitsQr(p));
});
test("it verifies offline with only the public key, and says what it says", async () => {
  const r = await verifyPass(await makePass(F, pair.privateKey), { keys });
  assert.equal(r.ok, true); assert.equal(r.fields.claim, "Biology GCSE exam traps"); assert.equal(r.fields.score, 94); assert.equal(r.fields.holder, "Sam T");
});
test("a changed pass, a stranger's signature, an expiry and junk are all refused", async () => {
  const p = await makePass(F, pair.privateKey);
  assert.equal((await verifyPass(p.replace("94", "99"), { keys })).reason, "signature");
  const other = await crypto.subtle.generateKey({ name: "Ed25519" }, true, ["sign", "verify"]);
  assert.equal((await verifyPass(await makePass(F, other.privateKey), { keys })).reason, "signature");
  const old = await makePass({ ...F, issued: Date.now() - 400 * 864e5, days: 30 }, pair.privateKey);
  const e = await verifyPass(old, { keys }); assert.equal(e.ok, false); assert.equal(e.reason, "expired"); assert.equal(e.expired, true);
  for (const junk of ["", "hello", "GP1|a.b", null]) assert.equal((await verifyPass(junk, { keys })).reason, "format");
});
test("with no Gradify key on the phone it says so, rather than guessing", async () => {
  assert.deepEqual(PASS_KEYS, {}, "no key is shipped until Gradify's signing key exists (docs/RELEASE.md)");
  assert.equal((await verifyPass(await makePass(F, pair.privateKey))).reason, "no-key");
});
test("a pass needs a claim and a sensible score", () => { assert.throws(() => bodyOf({ claim: "", score: 90, answers: 5 })); assert.throws(() => bodyOf({ claim: "x", score: 140, answers: 5 })); });
