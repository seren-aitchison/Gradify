import test from "node:test";
import assert from "node:assert/strict";
import { BANKS } from "../kit/exam-bank/index.js";
import { parseBank } from "../kit/exam-bank/parse.js";
import { buildPaper, paperMarks, paperMinutes, LETTERS, TARGET } from "../kit/exam-bank/mock.js";

test("every subject has three practice papers: about an hour or less, no question twice, always the same", async () => {
  for (const bank of BANKS) {
    const topics = parseBank((await bank.load()).default), seen = new Set();
    for (const letter of LETTERS) {
      const paper = buildPaper(topics, letter), marks = paperMarks(paper);
      assert.ok(marks >= TARGET && marks < TARGET + 8, `${bank.id} ${letter}: ${marks} marks`);
      assert.equal(new Set(paper.map((x) => x.q.id)).size, paper.length, `${bank.id} ${letter} repeats a question`);
      assert.deepEqual(buildPaper(topics, letter).map((x) => x.q.id), paper.map((x) => x.q.id));
      assert.ok(paperMinutes(marks) >= 30 && paperMinutes(marks) <= 60);
      assert.ok(paper.filter((x) => x.q.figure).length >= 2, `${bank.id} ${letter}: diagrams or tables`);
      seen.add(paper.map((x) => x.q.id).join());
    }
    assert.equal(seen.size, LETTERS.length, `${bank.id}: the three papers differ`);
  }
});
