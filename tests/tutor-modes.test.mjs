// The new Gradify AI tutor modes (kit/assess/tutor.js): requests are grounded in what they carry, and the
// function's reply check (checkReply) keeps only lesson ids it offered and well-formed questions.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { buildRequest, checkReply, DAILY, FEEDBACK_MODES } from "../kit/assess/tutor.js";

const lesson = { id: "u01-01", title: "What is law?", text: "Law is a system of enforceable rules. Moral rules are not legally enforceable on their own." };
const NEW = ["diagnose", "socratic", "challenge", "connect", "examiner", "director"];

test("every mode has a daily limit, and the usage table accepts every mode", async () => {
  for (const m of NEW) assert.ok(DAILY[m] > 0, m);
  // the latest migration that sets the usage table's allowed modes: each one replaces the whole list, so it must keep
  // every mode, or applying the migrations in order would silently refuse one (two branches adding a mode each)
  const dir = new URL("../supabase/migrations/", import.meta.url), files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();
  const setting = []; for (const f of files) if ((await readFile(new URL(f, dir), "utf8")).includes("add constraint tutor_usage_mode_check")) setting.push(f);
  const latest = setting.at(-1), sql = await readFile(new URL(latest, dir), "utf8");
  const allowed = sql.match(/add constraint tutor_usage_mode_check\s+check \(mode in \(([^)]*)\)\)/)?.[1] || "";
  const feature = sql.match(/when mode in \(([^)]*)\) then 'tutor'/)?.[1] || "";
  for (const m of Object.keys(DAILY)) assert.match(allowed, new RegExp(`'${m}'`), `${m} missing from ${latest}'s allowed modes`);
  for (const m of Object.keys(DAILY).filter((x) => !["explain", "food"].includes(x))) assert.match(feature, new RegExp(`'${m}'`), `${m} isn't counted as tutor use in ${latest}`);
});

test("lesson modes carry the notes and the subject's safety rules", () => {
  const r = buildRequest({ mode: "diagnose", subject: "law", lesson, question: { q: "Is a social promise enforceable?", options: [{ text: "No", correct: true }, { text: "Yes", correct: false }], chosen: "Yes", why: "No intention to create legal relations." } });
  assert.match(r.system, /enforceable rules/); assert.match(r.system, /not legal advice/); assert.match(r.messages[0].content, /LEARNER CHOSE: Yes/);
  assert.ok(r.schema);
  assert.throws(() => buildRequest({ mode: "diagnose", subject: "law", lesson, question: {} }), /Missing/);
  assert.throws(() => buildRequest({ mode: "challenge", subject: "law" }), /Missing lesson/);
});

test("socratic and examiner are conversations that start with the learner side and alternate", () => {
  const first = buildRequest({ mode: "examiner", subject: "physics", lesson, turns: [] });
  assert.equal(first.messages.length, 1); assert.equal(first.messages[0].role, "user"); assert.equal(first.schema, null);
  const later = buildRequest({ mode: "socratic", subject: "physics", lesson, goal: "why moral rules differ", turns: [{ role: "tutor", text: "What makes a rule law?" }, { role: "learner", text: "A court enforces it" }] });
  assert.deepEqual(later.messages.map((m) => m.role), ["user", "assistant", "user"]);
  assert.match(later.system, /Don't give the answer away/);
  assert.throws(() => buildRequest({ mode: "socratic", subject: "physics", lesson, turns: [{ role: "learner", text: "x" }, { role: "tutor", text: "y" }] }), /learner's turn/);
});

test("challenge aims at the weakest dimension, and bad questions are dropped", () => {
  assert.match(buildRequest({ mode: "challenge", subject: "biology", lesson, focus: "transfer" }).system, /unfamiliar context/);
  assert.match(buildRequest({ mode: "challenge", subject: "biology", lesson, focus: "nonsense" }).system, /applying the ideas/);
  const out = checkReply("challenge", { questions: [
    { kind: "choice", question: "Q1", options: [{ text: "a", correct: true }, { text: "b", correct: false }, { text: "c", correct: false }], answer: "a", why: "w" },
    { kind: "choice", question: "Two right", options: [{ text: "a", correct: true }, { text: "b", correct: true }, { text: "c", correct: false }], answer: "a", why: "w" },
    { kind: "short", question: "Explain", options: [{ text: "junk", correct: true }], answer: "Because", why: "w" },
  ] }, {});
  assert.deepEqual(out.questions.map((q) => q.question), ["Q1", "Explain"]);
  assert.deepEqual(out.questions[1].options, []);
});

test("connect and director can only name lessons they were offered", () => {
  const candidates = [{ id: "u01-02", title: "Sources of law" }, { id: "u02-01", title: "Contract" }];
  const c = buildRequest({ mode: "connect", subject: "law", lesson, candidates });
  assert.match(c.system, /u01-02: Sources of law/);
  assert.deepEqual(checkReply("connect", { links: [{ id: "u01-02", why: "a" }, { id: "u09-99", why: "made up" }] }, { candidates }).links.map((l) => l.id), ["u01-02"]);
  assert.throws(() => buildRequest({ mode: "connect", subject: "law", lesson, candidates: [] }), /lessons to choose from/);

  const summary = { dailyMinutes: 20, done: 3, total: 480, dueCards: 4, dueQuestions: 2, mastery: null, dims: { recall: { value: 0.4, certainty: "low" } }, weak: [{ id: "u01-02", title: "Sources of law", note: "40%" }] };
  const d = buildRequest({ mode: "director", subject: "law", course: "Law", summary, candidates });
  assert.match(d.messages[0].content, /recall: 40% \(low\)/); assert.match(d.messages[0].content, /recognition: no evidence/);
  assert.match(d.messages[0].content, /not enough evidence yet/);
  const plan = checkReply("director", { message: "m", steps: [{ action: "revisit", lessonId: "u01-02", label: "a", why: "w", mins: 10 }, { action: "lesson", lessonId: "u77-01", label: "b", why: "w", mins: 10 }, { action: "lesson", lessonId: "", label: "c", why: "w", mins: 30 }] }, { candidates, summary });
  assert.deepEqual(plan.steps.map((s) => s.lessonId), ["u01-02", ""], "unknown ids are blanked; steps beyond the daily time are dropped");
  assert.throws(() => buildRequest({ mode: "director", subject: "law", candidates }), /progress summary/);
});

test("the existing modes still reply the same way", () => {
  assert.deepEqual(FEEDBACK_MODES, ["mark", "debrief"]);
  assert.equal(buildRequest({ mode: "explain", subject: "law", lesson, question: "What is law?" }).mode, "explain");
  assert.deepEqual(checkReply("explain", { answer: "x", fromLesson: true }, {}), { answer: "x", fromLesson: true });
});

test("coach answers from the learner summary and can only point to actions it was offered", () => {
  const profile = { site: "MedGradify", dailyMinutes: 30, readiness: 0.4, readinessLow: 0.3, readinessHigh: 0.5, concepts: [{ name: "Systole", level: "shaky", mastery: 0.3, certainty: "medium", retention: 0.6, forgetInDays: 1, stage: "seen", confidentErrors: 2, recentErrors: 3 }],
    actions: [{ id: "fix:d1|Systole", title: "Revisit Systole", why: "Confident mistakes", mins: 6 }, { id: "due", title: "Review 4 due cards", why: "Due", mins: 3 }] };
  const r = buildRequest({ mode: "coach", subject: "medicine", question: "Why am I struggling?", profile });
  assert.match(r.system, /Never invent scores/); assert.match(r.system, /not medical advice/);
  assert.match(r.messages[0].content, /Systole: shaky, mastery 30%/);
  assert.match(r.messages[0].content, /fix:d1\|Systole: Revisit Systole/);
  assert.ok(r.schema);
  const out = checkReply("coach", { answer: "Start with systole.", actions: [{ id: "fix:d1|Systole", why: "w" }, { id: "made-up", why: "x" }, { id: "fix:d1|Systole", why: "dup" }] }, { profile });
  assert.deepEqual(out.actions.map((a) => a.id), ["fix:d1|Systole"]);
  assert.throws(() => buildRequest({ mode: "coach", subject: "law", profile }), /Ask a question/);
  assert.throws(() => buildRequest({ mode: "coach", subject: "law", question: "hi" }), /learner summary/);
});

// ---------- the Organic Chemistry Lab's tutor (mode "chemistry") ----------
import { chemistryAuthority, CHEM_INTENTS } from "../kit/assess/tutor.js";
import * as P from "../kit/labs/chemistry/reactions/predictor.js";

const chem = (smiles, reagent) => ({ kind: "prediction", ...P.explainContext(P.drawSmiles(smiles), P.predict(P.drawSmiles(smiles), reagent)) });

test("chemistry tutor: it receives the engine's own verdict and may only explain it", () => {
  const ctx = chem("C=CC", "hbr"), r = buildRequest({ mode: "chemistry", subject: "chemistry", intent: "compare", context: ctx });
  assert.equal(r.mode, "chemistry"); assert.equal(r.schema, null);
  assert.match(r.system, /2-bromopropane/); assert.match(r.system, /"role":"minor"/, "major/minor labels are in the data");
  assert.match(r.system, /Never change, contradict or add to its verdict/);
  assert.match(r.system, /Never invent a reference/);
  assert.match(r.system, /CONFIDENCE: provisional/); assert.match(r.system, /hasn't yet been reviewed by an independent chemist/);
  for (const k of Object.keys(CHEM_INTENTS)) assert.ok(CHEM_INTENTS[k].length > 40, k);
});

test("chemistry tutor: declined, no-reaction, reviewed and disputed evidence each change what it may say", () => {
  const declined = chemistryAuthority(chem("CC=O", "naoh-aq"));
  assert.match(declined, /OUTCOME: unsupported/); assert.match(declined, /never say or imply that there is no reaction/); assert.match(declined, /do NOT give, guess or hint at a product/);
  assert.match(chemistryAuthority(chem("CCC", "naoh-aq")), /OUTCOME: no reaction/);
  assert.match(chemistryAuthority({ kind: "prediction", outcome: "reaction", rule: { confidence: "reviewed" }, products: [] }), /independent chemist has reviewed this rule/);
  const disputed = chemistryAuthority({ kind: "prediction", outcome: "reaction", rule: { confidence: "disputed", disputes: [{ note: "x" }] }, products: [] });
  assert.match(disputed, /A reviewer has disagreed/); assert.doesNotMatch(disputed, /has reviewed this rule/);
  assert.match(chemistryAuthority({ kind: "prediction", outcome: "reaction", rule: { confidence: "provisional" }, products: [{ role: "major" }, { role: "major" }] }), /Several main products/);
  assert.match(chemistryAuthority({ kind: "mechanism", confidence: "provisional" }), /verdict on each arrow .* is final/);
});

test("chemistry tutor: the engine's stereochemistry is sent with the products, and only the engine assigns it", () => {
  const ctx = chem("C/C=C/C", "br2"), p = ctx.products[0];
  assert.equal(p.configuration.form, "meso"); assert.match(p.configuration.descriptor, /^\(2[RS],3[RS]\)$/);
  assert.match(chemistryAuthority(ctx), /STEREOCHEMISTRY: .*never assign or change a descriptor yourself/);
  assert.equal(chem("CC[C@H](C)Br", "naoh-aq").start.configuration, "(S)");
  assert.doesNotMatch(chemistryAuthority(chem("CCC=O", "cr-reflux")), /STEREOCHEMISTRY/, "only when there is stereochemistry to explain");
});

test("chemistry tutor: requests are checked, conversations alternate, diagnosis needs the learner's answer", () => {
  const ctx = chem("CCBr", "naoh-aq");
  assert.throws(() => buildRequest({ mode: "chemistry", intent: "lecture", context: ctx }), /Unknown chemistry/);
  assert.throws(() => buildRequest({ mode: "chemistry", intent: "explain" }), /Missing the lab's data/);
  assert.throws(() => buildRequest({ mode: "chemistry", intent: "explain", context: { kind: "essay" } }), /Unknown kind/);
  assert.throws(() => buildRequest({ mode: "chemistry", intent: "explain", context: { ...ctx, rule: { confidence: "certain" } } }), /Unknown confidence/);
  assert.throws(() => buildRequest({ mode: "chemistry", intent: "explain", context: { kind: "prediction", outcome: "reaction", junk: "x".repeat(10000) } }), /too long/);
  assert.throws(() => buildRequest({ mode: "chemistry", intent: "diagnose", context: ctx }), /learner's answer/);
  const g = buildRequest({ mode: "chemistry", intent: "guide", context: ctx, turns: [{ role: "tutor", text: "What is δ+ here?" }, { role: "learner", text: "The carbon" }], learner: { mistakes: [{ topic: "Nucleophilic substitution", count: 3 }] } });
  assert.deepEqual(g.messages.map((m) => m.role), ["user", "assistant", "user"]); assert.equal(g.effort, "low");
  assert.match(g.system, /Nucleophilic substitution \(3 wrong\)/, "the learner's mistake patterns are passed on");
  assert.throws(() => buildRequest({ mode: "chemistry", intent: "guide", context: ctx, turns: [{ role: "tutor", text: "Q?" }] }), /learner's turn/);
});

test("disputed rules: a reviewer's disagreement reaches the rule record the tutor is given", async () => {
  const R = await import("../kit/labs/chemistry/reactions/reviews.js");
  R.REVIEWS["C=CC|hbr"] = { verdict: "disagree", reviewer: "T", date: "2026-11-22", correction: "test", note: "a test dispute" };
  try {
    const rule = P.predict(P.drawSmiles("C=CC"), "hbr").rule;
    assert.equal(rule.confidence, "disputed"); assert.equal(rule.disputes[0].note, "a test dispute");
    assert.equal(P.predict(P.drawSmiles("C=CC"), "steam").rule.confidence, "provisional", "other rules unaffected");
  } finally { delete R.REVIEWS["C=CC|hbr"]; }
});

// ---------- the Career card's Interview Mirror (mode "interview", packet P40; more in tests/career.test.mjs) ----------
test("interview: grounded in the learner's own evidence, ids and figures checked", () => {
  const evidence = [{ id: "assessed:law", line: "80% across 40 marked answers in Law.", grade: "Verified by assessment" }];
  const r = buildRequest({ mode: "interview", evidence, turns: [] });
  assert.match(r.messages[0].content, /assessed:law: 80% across 40 marked answers/); assert.match(r.system, /practice, never selection/);
  const body = { mode: "interview", evidence, turns: [{ role: "interviewer", text: "Q" }, { role: "learner", text: "A" }] };
  assert.equal(checkReply("interview", { question: "Tell me about your 80%.", evidenceId: "x", why: "" }, body).evidenceId, null, "an id that isn't in the evidence is dropped");
  assert.throws(() => checkReply("interview", { question: "You got 95%?", evidenceId: "assessed:law", why: "" }, body), /isn't in your evidence/);
});
