// Proof employers trust (docs/STRATEGY-BUILD-PLAN.md batch 7): the Evidence Grade, signed Open Badges 3.0 credentials
// (eddsa-jcs-2022, did:web:getgradify.com), the Qualifications record and The Chapter.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { GRADES, gradeOf, gradeLabel, isVerified, assessedAttempt, assessedSummary, credentialReady } from "../kit/wallet/grade.js";
import { jcs, base58, unbase58, multikey, fromMultikey, didDocument, newKeyPair, importSigningKey, sign, verify, credentialFrom, describe, resolveKey, ISSUER } from "../kit/wallet/vc.js";
import { evidenceFrom, proofSnapshot, PROOF_FIELDS } from "../kit/wallet/evidence.js";
import { KINDS, ucasPoints, tariff, newQual, expiring, backing, recordFace } from "../kit/cards/qualifications/record.js";
import { qualificationsFace } from "../kit/cards/qualifications/index.js";
import { chapter, momentumRun, insight, chapterYear, chapterReady } from "../kit/wallet/chapter.js";

const D = (y, m, d, h = 12) => new Date(y, m - 1, d, h).getTime();
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const COMPARE = /\btop \d|percentile|than (other|most|everyone)|leaderboard|rank(ed|ing)?\b|beat|streak|superstar|amazing/i;
const attempts = (subject, n, { from = D(2026, 9, 1), score = (i) => (i % 5 ? 1 : 0), method = "auto", context = "quiz", daysApart = 1 } = {}) =>
  Array.from({ length: n }, (_, i) => ({ at: new Date(from + Math.floor(i / 10) * daysApart * 864e5 + i * 6e4).toISOString(), subject, score: score(i), correct: score(i) === 1, question: { id: `${subject}-q${i}` }, marking: { method, status: "final" }, context }));

test("the Evidence Grade: only what Gradify marked is verified; flashcard recall and packs are self-reported", () => {
  assert.deepEqual(Object.keys(GRADES).sort(), ["assessment", "partner", "project", "self"]);
  assert.equal(gradeOf({ type: "drill_completed", grade: "assessment" }), "self", "an old 'assessment' review session reads as self-reported");
  assert.equal(gradeOf({ event: "pack_completed", grade: "self" }), "self");
  assert.equal(gradeOf({ grade: "partner" }), "partner"); assert.equal(gradeOf({ grade: "weird" }), "self");
  assert.ok(isVerified("assessment") && !isVerified("self"));
  assert.equal(gradeLabel("self"), "Self-reported"); assert.doesNotMatch(gradeLabel("self"), /verif/i);
  const ev = evidenceFrom({ activity: [{ id: 1, kind: "session", at: "2026-11-01T10:00:00Z", detail: { cards: 10, again: 2 } }], events: [{ event: "drill_completed", grade: "assessment", ref: "act:9", at: "2026-11-02T10:00:00Z" }] });
  assert.ok(ev.every((e) => e.grade === "self"));
  assert.equal(assessedAttempt({ score: 1, marking: { method: "self", status: "final" } }), false, "self-marked answers don't count");
  assert.equal(assessedAttempt({ score: 1, marking: { method: "auto", status: "provisional" } }), false);
  assert.equal(assessedAttempt({ score: 1, context: "practice" }), false);
  assert.equal(assessedAttempt({ score: "0.5", marking_method: "auto", marking_status: "final", context: "exam" }), true, "database rows work too");
});

test("assessed summary: per subject and in all, in plain words, and the credential threshold", () => {
  const a = [...attempts("law", 40), ...attempts("biology", 12), ...attempts("law", 5, { method: "self" })];
  const s = assessedSummary(a, { names: { law: "Law" } });
  assert.equal(s.all.answers, 52);
  assert.equal(s.subjects[0].name, "Law"); assert.equal(s.subjects[0].answers, 40); assert.equal(s.subjects[0].accuracy, 0.8);
  assert.equal(s.subjects[0].line, "80% across 40 marked answers in Law, on 4 days in September 2026.");
  assert.equal(s.subjects[1].name, "Biology", "a slug becomes a name when none is given");
  assert.ok(credentialReady(s.subjects[0])); assert.ok(!credentialReady(s.subjects[1]));
  assert.equal(assessedSummary([]).all, null);
  const snap = proofSnapshot({ attempts: a, names: { law: "Law" } }, ["assessed", "sessions"]);
  assert.equal(snap.assessed.grade, "assessment"); assert.match(snap.assessed.line, /^\d+% across 52 marked answers/);
  assert.equal(PROOF_FIELDS[0].id, "assessed");
});

test("JCS (RFC 8785) and base58btc", () => {
  assert.equal(jcs({ b: 1, a: [true, null, "x"], c: { z: 0.5, y: 1e21, x: -0 } }), '{"a":[true,null,"x"],"b":1,"c":{"x":0,"y":1e+21,"z":0.5}}');
  assert.equal(jcs({ "€": 1, "\r": 2, "1": 3 }), '{"\\r":2,"1":3,"€":1}', "keys sort by UTF-16 code units");
  assert.equal(jcs({ a: undefined, b: "é\n" }), '{"b":"é\\n"}');
  assert.throws(() => jcs({ a: NaN }));
  assert.equal(base58(new TextEncoder().encode("Hello World!")), "2NEpo7TZRRrLZSi2U");
  assert.deepEqual([...unbase58("112NEpo7TZRRrLZSi2U")].slice(0, 2), [0, 0]);
  const pub = new Uint8Array(32).fill(7);
  assert.match(multikey(pub), /^z6Mk/); assert.deepEqual([...fromMultikey(multikey(pub))], [...pub]);
});

test("a signed Open Badges 3.0 credential verifies, and any change breaks it", async () => {
  const { privateJwk, pub } = await newKeyPair(), doc = didDocument(pub), fetchDid = async () => doc;
  assert.equal(doc.id, "did:web:getgradify.com"); assert.deepEqual(doc.assertionMethod, ["did:web:getgradify.com#key-1"]);
  const s = assessedSummary(attempts("law", 40), { names: { law: "Law" }, subject: "law" }).all;
  const now = D(2026, 12, 8);
  const vc = await sign(credentialFrom(s, { id: "3f7c2a7e-0000-4000-8000-000000000001", holder: "Sam <b>Doe</b>", now }), await importSigningKey(privateJwk));
  assert.deepEqual(vc.type, ["VerifiableCredential", "OpenBadgeCredential"]);
  assert.equal(vc["@context"][0], "https://www.w3.org/ns/credentials/v2");
  assert.equal(vc.proof.cryptosuite, "eddsa-jcs-2022"); assert.equal(vc.proof.verificationMethod, "did:web:getgradify.com#key-1"); assert.match(vc.proof.proofValue, /^z/);
  assert.equal(vc.validUntil.slice(0, 4), "2028");
  assert.doesNotMatch(JSON.stringify(vc), /[\w.+-]+@[\w-]+\.[a-z]/i, "no email");
  const ok = await verify(vc, { fetchDid, now });
  assert.deepEqual([ok.ok, ok.gradify, ok.expired], [true, true, false]);
  const d = describe(vc);
  assert.equal(d.holder, "Sam bDoe/b"); assert.equal(d.grade, "Verified by assessment");
  assert.equal(d.says, "80% accuracy across 40 marked answers in Law, on 4 different days in September 2026.");
  assert.doesNotMatch(d.says + d.how, COMPARE);
  const tampered = structuredClone(vc); tampered.credentialSubject.achievement.description = d.says.replace("80%", "99%");
  assert.equal((await verify(tampered, { fetchDid, now })).reason, "signature");
  const otherKey = await newKeyPair();
  assert.equal((await verify(vc, { fetchDid: async () => didDocument(otherKey.pub), now })).reason, "signature", "a different published key fails");
  assert.equal((await verify({ ...vc, issuer: { id: "did:web:evil.example" } }, { fetchDid, now })).reason, "key", "a signature can't be borrowed by another issuer");
  assert.equal((await verify(vc, { fetchDid, now: D(2029, 1, 1) })).expired, true);
  const { proof: _p, ...bare } = vc; assert.equal((await verify(bare, { fetchDid })).reason, "no proof");
  assert.equal((await verify(null)).reason, "format");
  // a did:key issuer verifies without any lookup
  const dk = `did:key:${multikey(otherKey.pub)}`;
  const vc2 = await sign({ ...credentialFrom(s, { id: "x", now }), issuer: { id: dk, type: ["Profile"], name: "Elsewhere" } }, await importSigningKey(otherKey.privateJwk), { verificationMethod: `${dk}#${multikey(otherKey.pub)}` });
  const r2 = await verify(vc2, { now }); assert.equal(r2.ok, true); assert.equal(r2.gradify, false);
  assert.deepEqual([...await resolveKey(`${dk}#x`)], [...otherKey.pub]);
});

test("the shared copies for the issue-credential function are byte-identical", async () => {
  for (const f of ["vc.js", "grade.js"]) {
    const a = await readFile(new URL(`../kit/wallet/${f}`, import.meta.url), "utf8"), b = await readFile(new URL(`../supabase/functions/_shared/${f}`, import.meta.url), "utf8");
    assert.equal(a, b, `${f}: run npm run sync`);
  }
  const fn = await readFile(new URL("../supabase/functions/issue-credential/index.ts", import.meta.url), "utf8");
  assert.match(fn, /assessment_attempts/); assert.match(fn, /CREDENTIAL_SIGNING_JWK/);
  assert.doesNotMatch(fn, /body\.(accuracy|answers|score)/, "numbers come from the database, never the request");
  assert.equal(ISSUER.id, "did:web:getgradify.com");
});

test("Qualifications: UCAS points, achieved and predicted apart, expiry dates, backing by marked answers", () => {
  assert.equal(ucasPoints({ kind: "a_level", grade: "A*" }), 56); assert.equal(ucasPoints({ kind: "a_level", grade: "c" }), 32);
  assert.equal(ucasPoints({ kind: "as_level", grade: "A" }), 20); assert.equal(ucasPoints({ kind: "epq", grade: "A*" }), 28);
  assert.equal(ucasPoints({ kind: "higher", grade: "A" }), 33); assert.equal(ucasPoints({ kind: "gcse", grade: "9" }), null);
  const qs = [newQual({ kind: "a_level", subject: "Biology", grade: "A", status: "achieved" }), newQual({ kind: "a_level", subject: "Chemistry", grade: "B", status: "predicted" }, 2), newQual({ kind: "gcse", subject: "Maths", grade: "7" }, 3)];
  assert.deepEqual(tariff(qs), { achieved: 48, predicted: 88, any: true });
  assert.equal(newQual({ kind: "nope", subject: "<x>", awarded: "soon" }).kind, "other");
  assert.equal(newQual({ subject: "<x>" }).subject, "x");
  const now = D(2026, 12, 8);
  const first = newQual({ kind: "certificate", subject: "First aid at work", expires: key(now + 20 * 864e5) }, 4), old = newQual({ kind: "certificate", subject: "DBS", expires: key(now - 3 * 864e5) }, 5);
  const ex = expiring([first, old, newQual({ kind: "certificate", subject: "CSCS", expires: key(now + 400 * 864e5) }, 6)], { now });
  assert.deepEqual(ex.map((e) => e.line), ["DBS expired 3 days ago", "First aid at work expires in 20 days"]);
  assert.equal(recordFace({ quals: [first], now }).action, "First aid at work expires in 20 days");
  assert.equal(qualificationsFace({ deadline: { title: "UCAS", days: 1 } }).action, "UCAS: tomorrow");
  assert.equal(recordFace({ quals: qs, now }).action, "48 UCAS points so far");
  assert.equal(recordFace({}).href, "#/qualifications");
  assert.equal(backing({ subject: "Biology" }, [{ subject: "biology", name: "Biology", line: "x" }]).line, "x");
  assert.equal(backing({ subject: "French" }, [{ subject: "biology", name: "Biology" }]), null);
  for (const k of Object.values(KINDS)) if (k.points) for (const g of k.grades) assert.ok(k.points[g] > 0, `${k.label} ${g}`);
});

test("The Chapter: a story of the learner's own year, Momentum not streaks, never a comparison", () => {
  const now = D(2026, 12, 8), byDay = {};
  for (let d = new Date(2026, 10, 1); d.getMonth() === 10; d.setDate(d.getDate() + 1)) if (d.getDay() === 2 || d.getDate() <= 12) byDay[key(d)] = 1;
  const reviews = Object.keys(byDay).flatMap((d) => Array.from({ length: 25 }, (_, i) => ({ reviewed_at: `${d}T10:${String(i).padStart(2, "0")}:00`, rating: "good" })));
  const at = [...attempts("law", 40, { from: D(2026, 3, 2), score: (i) => (i % 2 ? 1 : 0) }), ...attempts("law", 40, { from: D(2026, 10, 1), score: (i) => (i % 10 ? 1 : 0) })];
  const ev = [{ at: D(2026, 5, 1), type: "pack_completed", metrics: { checked: true, items: 20 } }, { at: D(2025, 5, 1), type: "pack_completed", metrics: {} }];
  const seasons = [{ id: "s", name: "Exam prep", start: "2026-11-01", weeks: 4 }];
  const ch = chapter({ ev, reviews, attempts: at, seasons, byDay, names: { law: "Law" }, year: 2026, now });
  assert.match(ch.headline, /^In 2026 you made 1 study pack \(1 checked\), reviewed [\d,]+ flashcards and answered 80 marked course questions, and studied on \d+ days(, about [\d.]+ days? a week)?\.$/);
  assert.ok(ch.bests.some((b) => b.id === "momentum" && b.label === "Momentum" && b.value === "12 days in a row"));
  assert.match(ch.growth[0].line, /^Law: 50% in March → 90% by October, on marked answers\.$/);
  assert.match(ch.seasons[0].line, /^Exam prep, 4 weeks: \d+ days studied, [\d,]+ answers\.$/);
  assert.equal(ch.insight, "You never missed a Tuesday in November.");
  assert.doesNotMatch(ch.quiet.replace("2026", ""), /\d/, "the Hide numbers headline has no figures");
  for (const s of [ch.headline, ch.quiet, ch.insight, ...ch.bests.map((b) => b.line), ...ch.growth.map((g) => g.line), ...ch.seasons.map((s) => s.line)]) assert.doesNotMatch(s, COMPARE);
  assert.equal(chapter({ year: 2026, now }).empty, true);
  assert.deepEqual(momentumRun(new Set(["2026-01-01", "2026-01-02", "2026-01-04"])), { days: 2, from: "2026-01-01", to: "2026-01-02" });
  assert.equal(insight(new Set(), { year: 2026, now }), null);
  assert.equal(chapterYear(D(2027, 1, 10)), 2026); assert.equal(chapterYear(now), 2026);
  assert.ok(chapterReady(now) && !chapterReady(D(2026, 6, 1)));
});

test("batch 7 pages and routes: verify.html checks in the browser, proof.html shows the grade, routes registered", async () => {
  const v = await readFile(new URL("../verify.html", import.meta.url), "utf8");
  assert.match(v, /<meta name="robots" content="noindex">/); assert.match(v, /credential_view/); assert.match(v, /from "\/kit\/wallet\/vc\.js"/);
  assert.doesNotMatch(v, /user_id|email/);
  const p = await readFile(new URL("../proof.html", import.meta.url), "utf8");
  assert.match(p, /Evidence Grade/); assert.doesNotMatch(p, /answers marked by Gradify<\/span>/);
  const main = await readFile(new URL("../kit/app/main.js", import.meta.url), "utf8");
  for (const r of ["qualifications", "chapter"]) assert.match(main, new RegExp(`\\b${r}: \\(\\) => renderSupport`));
  assert.match(main, /card: "learn", grade: "self", ref: `act:/, "review sessions are logged as self-reported");
  const site = await readFile(new URL("../scripts/build-site.mjs", import.meta.url), "utf8");
  assert.match(site, /"verify\.html"/); assert.match(site, /"\.well-known"/);
});
