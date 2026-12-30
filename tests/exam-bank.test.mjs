// The exam-practice question banks: every question is well formed (one marking point a mark), every numerical check
// reproduces its answer.
import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { BANKS } from "../kit/exam-bank/index.js";
import { parseBank } from "../kit/exam-bank/parse.js";
import { figureHtml } from "../kit/exam-bank/figures.js";

const M = Object.fromEntries(["sqrt", "cbrt", "abs", "sin", "cos", "tan", "asin", "acos", "atan", "log", "log10", "log2", "exp", "pow", "PI", "E", "round"].map((k) => [k, Math[k]]));
const run = (e) => Function(...Object.keys(M), `"use strict"; return (${e});`)(...Object.values(M));

for (const bank of BANKS) {
  test(`${bank.id}: questions are well formed and the arithmetic is right`, async () => {
    const topics = parseBank((await bank.load()).default), ids = new Set();
    // Maths and Physics are the full banks; the other subjects start with six topics of four
    const full = /^(gcse|a-level)-(maths|physics)$/.test(bank.id);
    assert.ok(topics.length >= (full ? 8 : 5), `${bank.id}: ${topics.length} topics`);
    for (const t of topics) {
      assert.ok(t.questions.length >= (full ? 5 : 4), `${bank.id} ${t.title}: ${t.questions.length} questions`);
      for (const q of t.questions) {
        const at = `${bank.id} ${t.ref}: ${q.q}`;
        assert.ok(q.model && q.steps.length >= 1, `${at}: model answer and help`);
        assert.ok(q.marks >= 1 && q.marks <= 6 && q.points.length === q.marks, `${at}: ${q.points.length} points for ${q.marks} marks`);
        assert.ok(!ids.has(q.id), `${at}: asked twice`); ids.add(q.id);
        if (!q.check) continue;
        for (const c of q.check.split(" & ")) {
          const [expr, value] = c.split("~").map((x) => run(x.trim()));
          assert.ok(Number.isFinite(expr) && Math.abs(expr - value) <= Math.max(Math.abs(value) * 0.011, 1e-9), `${at}: ${c} gives ${expr}`);
        }
      }
    }
  });
}

const CHECKED = ["gcse-biology", "gcse-chemistry", "gcse-physics", "gcse-maths"];

test("every topic has a question with a diagram or data table, and each one draws with a text alternative", async () => {
  for (const bank of BANKS) {
    const topics = parseBank((await bank.load()).default);
    for (const t of topics) assert.ok(t.questions.some((q) => q.figure), `${bank.id}: no figure in ${t.title}`);
    const figs = topics.flatMap((t) => t.questions).filter((q) => q.figure);
    for (const q of figs) {
      const html = figureHtml(q.figure);
      assert.ok(/<table>|aria-label="/.test(html) && !/NaN|undefined/.test(html), `${bank.id}: ${q.figure}`);
    }
  }
});

test("GCSE Maths and sciences explain every answer, and every question has a hint", async () => {
  for (const bank of BANKS) {
    const qs = parseBank((await bank.load()).default).flatMap((t) => t.questions);
    for (const q of qs) assert.ok(q.steps.length, `${bank.id}: no hint for ${q.q}`);
    if (/^gcse-(maths|biology|chemistry|physics)$/.test(bank.id)) for (const q of qs) assert.ok(q.why.length > 40, `${bank.id}: no explanation for ${q.q}`);
  }
});

test("the specification check: every AQA content section of these GCSEs has at least one question", async () => {
  const spec = JSON.parse(readFileSync(new URL("./fixtures/aqa-gcse-spec.json", import.meta.url), "utf8"));
  for (const id of CHECKED) {
    const qs = parseBank((await BANKS.find((b) => b.id === id).load()).default).flatMap((t) => t.questions);
    const have = new Set(qs.flatMap((q) => q.spec || []));
    assert.deepEqual(spec[id].filter((r) => !have.has(r)), [], `${id}: sections with no question`);
    assert.deepEqual([...have].filter((r) => !spec[id].includes(r)), [], `${id}: references that aren't in the specification`);
    for (const q of qs) assert.ok(q.spec?.length && q.why && q.points.length === q.marks, `${id}: ${q.q}`);
  }
});
