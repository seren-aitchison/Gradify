import { test } from "node:test";
import assert from "node:assert/strict";
import { pointsFromCards, checkExplanation, checkQuestion, teachSummary } from "../kit/learning/explain-back.js";

const cards = [
  { id: 1, front: "What is diffusion?", back: "The net movement of particles from a high concentration to a low concentration", topic: "Transport" },
  { id: 2, front: "What is osmosis?", back: "The movement of water across a partially permeable membrane", topic: "Transport" },
  { id: 3, front: "Where does respiration happen?", back: "In the mitochondria", topic: "Energy" },
  { id: 4, front: "What is osmosis (again)?", back: "The movement of water across a partially permeable membrane", topic: "Transport" },
];
test("each card is one point; duplicates and other topics are left out", () => {
  const p = pointsFromCards(cards, { topic: "Transport" });
  assert.equal(p.length, 2); assert.ok(p[0].words.includes("particles"));
});
test("an explanation covers a point when most of its key words appear, whatever the word endings", () => {
  const p = pointsFromCards(cards, { topic: "Transport" });
  const r = checkExplanation("Diffusion is particles moving from a high concentration to a low concentration.", p);
  assert.equal(r.covered.length, 1); assert.equal(r.missing[0].ask, "What is osmosis?"); assert.equal(r.ratio, 0.5);
  assert.equal(checkExplanation("", p).covered.length, 0); assert.equal(checkExplanation("x", []).ratio, 0);
});
test("Question Author: an answer is supported only if the notes say it", () => {
  assert.equal(checkQuestion({ question: "Where is energy released?", answer: "mitochondria" }, cards).supported, true);
  const no = checkQuestion({ question: "What makes ATP?", answer: "ribosomes make ATP" }, cards);
  assert.equal(no.supported, false); assert.ok(no.unsupported.includes("ribosomes"));
  assert.equal(checkQuestion({ question: "", answer: "x" }, cards).reason, "empty");
});
test("the classmate note lists what was covered and what is still to check", () => {
  const p = pointsFromCards(cards, { topic: "Transport" }), r = checkExplanation("water across a partially permeable membrane", p);
  const t = teachSummary("Transport", r); assert.match(t, /^What I just worked out about Transport/); assert.match(t, /Still to check/);
});
