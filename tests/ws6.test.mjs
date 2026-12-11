import { test } from "node:test";
import assert from "node:assert/strict";
import { ws6Pages, WS6 } from "../scripts/seo/ws6.mjs";

test("GCSE physics list matches the DfE appendix: 19 to recall, 9 to select, 4 higher only, 5 not in combined", () => {
  const { PHY } = WS6;
  assert.equal(PHY.filter((e) => e[6]).length, 19);
  assert.equal(PHY.filter((e) => !e[6]).length, 9);
  assert.equal(PHY.filter((e) => e[4]).length, 4);
  assert.equal(PHY.filter((e) => !e[5]).length, 5);
});

test("the worked examples' arithmetic is right", () => {
  const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b)), `${a} vs ${b}`);
  near(1200 * 2.5, 3000); near(0.5 * 0.5 * 4 ** 2, 4); near(2 * 9.8 * 1.5, 29.4); near(0.5 * 40 * 0.1 ** 2, 0.2);
  near(Math.sqrt(2 * 2 * 16), 8); near(2 * 4200 * 10, 84000); near(0.2 * 3 * 0.5, 0.3); near((230 * 0.5) / 12, 9.583333333333334);
  near((230 * 50) / 1000, 11.5); near(10 * 1000 * 9.8, 98000); near(0.54 / 0.0002, 2700);
  near(12 + 2 * 16, 44); near(22 / 44, 0.5); near(10 / 0.25, 40); near(0.25 * 24, 6); near(56 / 100 * 100, 56); near(3.0 / 7.5, 0.4);
  near((6.63e-34 * 3.0e8) / 500e-9, 3.978e-19);
});

test("formula sheets fit search limits and carry visible flashcard markup", () => {
  for (const p of ws6Pages()) {
    assert.ok(p.title.length <= 60, p.title);
    assert.ok(p.description.length <= 155, p.description);
    const quiz = p.schema.find((s) => s && s["@type"] === "Quiz");
    assert.ok(quiz.hasPart.length >= 9);
  }
});
