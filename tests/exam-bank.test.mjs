// The exam-practice question banks: every question is well formed (one marking point a mark), every numerical check
// reproduces its answer, and the paper dates match the published timetable data.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BANKS } from "../kit/exam-bank/index.js";
import { parseBank } from "../kit/exam-bank/parse.js";

const M = Object.fromEntries(["sqrt", "cbrt", "abs", "sin", "cos", "tan", "asin", "acos", "atan", "log", "log10", "log2", "exp", "pow", "PI", "E", "round"].map((k) => [k, Math[k]]));
const run = (e) => Function(...Object.keys(M), `"use strict"; return (${e});`)(...Object.values(M));

for (const bank of BANKS) {
  test(`${bank.id}: questions are well formed and the arithmetic is right`, async () => {
    const topics = parseBank((await bank.load()).default), ids = new Set();
    assert.ok(topics.length >= 8);
    for (const t of topics) {
      assert.ok(t.questions.length >= 5, `${t.title}: at least 5 questions`);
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

test("paper dates are the timetable's", () => {
  const { plans } = JSON.parse(readFileSync(new URL("../data/exams/aqa-2027.json", import.meta.url), "utf8"));
  const names = { "gcse-maths": "maths-gcse", "a-level-maths": "maths-a-level", "a-level-physics": "physics-alevel" };
  for (const b of BANKS) for (const [, date] of b.papers) assert.ok(plans[names[b.id]].papers.some((p) => p.date === date), `${b.id} ${date}`);
});
