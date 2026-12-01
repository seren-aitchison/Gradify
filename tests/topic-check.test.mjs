// The topic check (kit/learning/topic-check.js): an adaptive placement over a topic's lessons, run against
// simulated learners whose knowledge is known, so the test can say whether it finds it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createCheck, nextQuestion, answer, results, likelihoods, maxQuestions, priorFor, guessRate } from "../kit/learning/topic-check.js";

const topic = (n, perLesson = 4) => Array.from({ length: n }, (_, i) => ({ id: `u01-${String(i + 1).padStart(2, "0")}`, title: `Lesson ${i + 1}`,
  questions: Array.from({ length: perLesson }, (_, k) => ({ key: `L${i}q${k}`, d: (k % 3) + 1, type: "mcq", options: 4 })) }));
// a learner who knows a lesson exactly when knows(i) says so, and says how sure they are
function run(lessons, knows, { confidence = 3, wrongNote = (i) => `misconception in lesson ${i + 1}` } = {}) {
  const st = createCheck(lessons), keys = new Set();
  for (let next = nextQuestion(st), guard = 0; next && guard < 50; next = nextQuestion(st), guard++) {
    const i = lessons.findIndex((l) => l.id === next.lesson), ok = knows(i);
    assert.ok(!keys.has(next.question.key), "no question is asked twice"); keys.add(next.question.key);
    answer(st, { lesson: next.lesson, key: next.question.key, correct: ok, confidence, misconception: ok ? null : wrongNote(i) });
  }
  return { st, r: results(st) };
}

test("a learner who knows the whole topic: every lesson known or likely, and the check stops well before the cap", () => {
  const L = topic(18), { r } = run(L, () => true);
  assert.ok(r.questions <= maxQuestions(18), `${r.questions} questions`);
  assert.ok(r.lessons.every((l) => ["known", "likely"].includes(l.status)), JSON.stringify(r.lessons.map((l) => l.status)));
  assert.equal(r.right, r.questions);
});

test("a learner new to the topic: short check, everything new, start at the first lesson", () => {
  const L = topic(18), { r } = run(L, () => false);
  assert.ok(r.questions <= 8, `stopped after ${r.questions} questions`);
  assert.equal(r.start, L[0].id);
  assert.ok(r.lessons.filter((l) => l.status === "new").length >= 15, JSON.stringify(r.lessons.map((l) => l.status)));
});

test("a learner who knows the first part: the check finds where their knowledge ends", () => {
  for (const k of [3, 6, 9, 12]) {
    const L = topic(15), { r } = run(L, (i) => i < k);
    const startAt = L.findIndex((l) => l.id === r.start);
    assert.ok(Math.abs(startAt - k) <= 2, `knows ${k} lessons, told to start at lesson ${startAt + 1}`);
    // nothing past the edge is called known
    for (const l of r.lessons.slice(k + 1)) assert.notEqual(l.status, "known", `${l.id} past the edge`);
  }
});

test("known needs the learner's own right answer: a neighbour's never makes a lesson known", () => {
  const L = topic(10), { r } = run(L, () => true);
  for (const l of r.lessons) if (l.status === "known") assert.ok(l.answered >= 1, l.id);
});

test("at most two questions a lesson, at most the cap, and lessons with no questions are still placed", () => {
  const L = topic(12); L[4].questions = []; L[5].questions = [];
  const { st, r } = run(L, (i) => i < 8);
  for (const x of st.lessons) assert.ok(x.seen.length <= 2, x.id);
  assert.ok(r.questions <= maxQuestions(12));
  assert.ok(["known", "likely", "refresh", "new"].includes(r.lessons[4].status));
  assert.equal(r.lessons[4].answered, 0);
});

test("how sure the learner is changes the evidence", () => {
  const q = { type: "mcq", options: 4 };
  const [sk, sn] = likelihoods(q, { correct: true, confidence: 3 }), [gk, gn] = likelihoods(q, { correct: true, confidence: 1 });
  assert.ok(sk / sn > gk / gn * 2, "a sure right answer counts for more than a guessed one");
  const [wk] = likelihoods(q, { correct: false, confidence: 3 }), [uk] = likelihoods(q, { correct: false, confidence: 2 });
  assert.ok(wk < uk, "a sure wrong answer is stronger evidence against knowing it");
  const [dk, dn] = likelihoods(q, { dontKnow: true });
  assert.ok(dk / dn < 0.1, "I don't know is strong evidence");
  assert.ok(guessRate({ type: "tf" }) > guessRate({ type: "mcq", options: 5 }));
});

test("guessed right answers don't place a learner past lessons they don't know", () => {
  const L = topic(12);
  // a learner who knows nothing but is lucky on every lesson's first question, and says they're guessing
  const st = createCheck(L);
  for (let next = nextQuestion(st); next; next = nextQuestion(st)) {
    const i = L.findIndex((l) => l.id === next.lesson), first = st.lessons[i].seen.length === 0;
    answer(st, { lesson: next.lesson, key: next.question.key, correct: first, confidence: 1 });
  }
  assert.equal(results(st).known.length, 0, "no lesson is known from guesses");
});

test("misconceptions: confident ones first, one entry each; calibration counts sure and guessed answers", () => {
  const L = topic(8), st = createCheck(L);
  answer(st, { lesson: L[0].id, key: "L0q1", correct: false, confidence: 2, misconception: "A" });
  answer(st, { lesson: L[1].id, key: "L1q1", correct: false, confidence: 3, misconception: "B" });
  answer(st, { lesson: L[2].id, key: "L2q1", correct: false, confidence: 2, misconception: "A" });
  answer(st, { lesson: L[3].id, key: "L3q1", correct: true, confidence: 3 });
  const r = results(st);
  assert.deepEqual(r.misconceptions.map((m) => m.text), ["B", "A"]);
  assert.ok(r.misconceptions[0].confident);
  assert.deepEqual(r.calibration, { sure: 2, sureRight: 1, guessed: 0, guessedRight: 0 });
});

test("priors: a completed lesson starts higher, and earlier answers move it", () => {
  assert.ok(priorFor({ done: true }) > priorFor({}));
  assert.ok(priorFor({ firstTries: [true, true, true] }) > 0.7);
  assert.ok(priorFor({ firstTries: [false, false] }) < 0.15);
});
