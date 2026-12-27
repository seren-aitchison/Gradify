import { test } from "node:test";
import assert from "node:assert/strict";
import { markSchemeScript } from "../kit/ai/mark-voice.js";

const exam = { title: "Cells", totalMarks: 4, questions: [
  { question: "Name the organelle that makes ATP.", marks: 1, answer: "Mitochondrion" },
  { question: "Explain osmosis.", marks: 3, answer: "Water moves across a membrane.", mark_scheme: ["Movement of water.", "From dilute to concentrated.", "Through a partially permeable membrane"] },
] };
test("the script reads only what the mark scheme says, question by question", () => {
  const t = markSchemeScript(exam);
  assert.equal(t.length, 4);
  assert.match(t[0].text, /Mark scheme for Cells\. 2 questions, 4 marks/);
  assert.match(t[1].text, /Question 1, 1 mark\. Name the organelle.*Answer: Mitochondrion\./);
  assert.match(t[2].text, /3 marks.*Award a mark for: 1, Movement of water\. 2, From dilute to concentrated\. 3, Through a partially permeable membrane\./);
  assert.match(t[3].text, /end of the mark scheme/);
});
test("an empty paper has nothing to read", () => { assert.deepEqual(markSchemeScript({ questions: [] }), []); assert.deepEqual(markSchemeScript(null), []); });
