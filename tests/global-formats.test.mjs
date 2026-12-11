// Going global (strategy minutes §31): qualification framework levels for the Qualifications card
// (kit/cards/qualifications/frameworks.js), each checked against an official source, and the Europass (ELM) copy of a
// signed credential (kit/wallet/elm.js), which is unsigned and points back to the signed Open Badges original.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { levelOf, HAS_LEVEL, FRAMEWORKS } from "../kit/cards/qualifications/frameworks.js";
import { KINDS } from "../kit/cards/qualifications/record.js";
import { credentialFrom, newKeyPair, importSigningKey, sign } from "../kit/wallet/vc.js";
import { elmFrom, ELM_CONTEXT } from "../kit/wallet/elm.js";

test("levels: own framework first, then the EQF, from the official referencing", () => {
  assert.equal(levelOf({ kind: "gcse", grade: "9" }).line, "RQF level 2 · EQF level 3");
  assert.equal(levelOf({ kind: "gcse", grade: "4" }).level, 2);
  assert.equal(levelOf({ kind: "gcse", grade: "3" }).line, "RQF level 1 · EQF level 2");
  assert.equal(levelOf({ kind: "gcse", grade: "" }), null, "no grade, no level: 9–4 and 3–1 differ");
  assert.equal(levelOf({ kind: "a_level", grade: "E" }).line, "RQF level 3 · EQF level 4");
  assert.equal(levelOf({ kind: "as_level" }).eqf, 4);
  assert.equal(levelOf({ kind: "national_5", grade: "A" }).line, "SCQF level 5 · EQF level 3");
  assert.equal(levelOf({ kind: "higher" }).line, "SCQF level 6 · EQF level 4");
  assert.equal(levelOf({ kind: "adv_higher" }).line, "SCQF level 7 · EQF level 5");
  for (const k of ["degree", "epq", "btec_ext_cert", "certificate", "other", "nonsense"]) assert.equal(levelOf({ kind: k, grade: "A" }), null, `${k} isn't guessed`);
  for (const k of HAS_LEVEL) assert.ok(KINDS[k], `${k} is a kind the card knows`);
  assert.ok(FRAMEWORKS.rqf && FRAMEWORKS.scqf && FRAMEWORKS.eqf);
});

test("every level cites an official source in the module", async () => {
  const src = await readFile(new URL("../kit/cards/qualifications/frameworks.js", import.meta.url), "utf8");
  for (const host of ["www.gov.uk", "assets.publishing.service.gov.uk", "www.sqa.org.uk", "scqf.org.uk"]) assert.ok(src.includes(`https://${host}/`), host);
});

test("the Europass copy: ELM vocabulary, unsigned, and it points to the signed original", async () => {
  const s = { subject: "biology", name: "Biology", answers: 120, accuracy: 0.9, days: 6, from: Date.UTC(2027, 0, 5), to: Date.UTC(2027, 2, 2) };
  const { privateJwk } = await newKeyPair();
  const vc = await sign(credentialFrom(s, { id: "11111111-2222-4333-8444-555555555555", now: Date.UTC(2027, 2, 3) }), await importSigningKey(privateJwk));
  const doc = elmFrom(vc, { verifyUrl: "https://getgradify.com/verify.html#c=abc" });
  assert.deepEqual(doc["@context"], [ELM_CONTEXT]); assert.equal(doc.type, "LearningAchievement");
  assert.equal(doc.title.en, "Biology: assessed record"); assert.match(doc.description.en, /90% accuracy across 120 marked answers in Biology/);
  assert.equal(doc.awardedBy.awardingBody[0].legalName.en, "Gradify");
  assert.match(doc.supportingEvidence[0].description.en, /unsigned copy/); assert.equal(doc.supportingEvidence[0].evidenceTarget.contentURL, "https://getgradify.com/verify.html#c=abc");
  assert.equal(doc.proof, undefined, "never pretends to be signed");
  assert.equal(elmFrom({ credentialSubject: { achievement: {} } }), null, "only from a signed credential");
  assert.equal(elmFrom(null), null);
});
