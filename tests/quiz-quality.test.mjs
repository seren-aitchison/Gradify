import test from "node:test";
import assert from "node:assert/strict";
import { checkCards, checkPack, blocking } from "../kit/data/quiz-quality.js";

const cards = (n) => Array.from({ length: n }, (_, i) => ({ front: `Q${i}`, back: `A${i}` }));
test("card checks block the unusable and warn on the doubtful", () => {
  assert.deepEqual(checkCards(cards(6)), []);
  assert.ok(checkCards(cards(3)).some((p) => p.level === "block" && /at least 5/.test(p.text)));
  assert.ok(checkCards([...cards(5), { front: "x", back: " " }]).some((p) => /empty side/.test(p.text)));
  assert.ok(checkCards([...cards(5), { front: "a".repeat(201), back: "b" }]).some((p) => /200/.test(p.text)));
  const w = checkCards([...cards(5), { front: "Q1", back: "other" }, { front: "same", back: "Same" }]);
  assert.deepEqual(w.map((p) => p.level), ["warn", "warn"]);
  for (const bad of ["mail me at a@b.com", "see https://x.example", "call 07700 900123"]) assert.ok(blocking(checkCards([...cards(5), { front: "Q", back: bad }])).length, bad);
});
test("pack checks need a licence, a credit for Creative Commons, and good cards", () => {
  const ok = { title: "T", subject: "Biology", year: "Year 9", licence: "original", cards: cards(5) };
  assert.deepEqual(checkPack([ok]), []);
  assert.ok(checkPack([]).some((p) => p.item === 0)); assert.ok(checkPack("x").length);
  assert.ok(checkPack([{ ...ok, licence: undefined }]).some((p) => /licence/.test(p.text)));
  assert.ok(checkPack([{ ...ok, licence: "cc-by" }]).some((p) => /credit/.test(p.text)));
  assert.deepEqual(checkPack([{ ...ok, licence: "cc-by", credit: "Ms B" }]), []);
  assert.ok(checkPack([ok, { ...ok, title: "" }]).every((p) => p.item === 2));
  assert.ok(checkPack(Array(26).fill(ok)).some((p) => /25/.test(p.text)));
});
