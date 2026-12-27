import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanSubject, addSubject, logGrade, removeSubject, current, share, gap, suggestion, trend, rank } from "../kit/learning/grades.js";

const NOW = Date.parse("2026-12-22T12:00:00Z");
test("a subject needs a name and a known scale, and bad grades are dropped", () => {
  assert.equal(cleanSubject({ name: "  ", scale: "gcse" }), null);
  assert.equal(cleanSubject({ name: "Maths", scale: "nope" }), null);
  const s = cleanSubject({ name: "Maths", scale: "gcse", goal: "12", history: [{ at: 1, grade: "5" }, { at: 2, grade: "Z" }] }, NOW);
  assert.equal(s.goal, null); assert.deepEqual(s.history.map((h) => h.grade), ["5"]);
});
test("logging, progress, gap and trend", () => {
  let l = addSubject([], { id: "a", name: "Business", scale: "gcse", goal: "7" }, NOW);
  assert.equal(current(l[0]), null); assert.equal(share(l[0]), null);
  l = logGrade(l, "a", "5", "", NOW); l = logGrade(l, "a", "6", "", NOW + 1);
  assert.equal(current(l[0]), "6"); assert.equal(gap(l[0]), 1); assert.equal(trend(l[0]), "up");
  assert.ok(share(l[0]) > 0.7 && share(l[0]) < 1);
  l = logGrade(l, "a", "x", "", NOW + 2); assert.equal(l[0].history.length, 2, "an unknown grade is ignored");
  assert.deepEqual(removeSubject(l, "a"), []);
  assert.equal(rank("alevel", "A*"), 5);
});
test("the suggestion is calm, names the gap and the exam, and never says behind or failing", () => {
  const base = { id: "a", name: "Bio", scale: "gcse", goal: "7", exam: "2027-01-01" };
  const at = (g) => cleanSubject({ ...base, history: [{ at: 1, grade: g }] }, NOW);
  assert.match(suggestion(at("3"), NOW), /4 grades to go with 10 days to the exam/);
  assert.match(suggestion(at("6"), NOW), /One grade to go/);
  assert.match(suggestion(at("8"), NOW), /at your goal/);
  assert.match(suggestion(cleanSubject({ ...base, goal: null }, NOW), NOW), /goal grade/);
  for (const g of ["1", "3", "6", "9"]) assert.doesNotMatch(suggestion(at(g), NOW), /behind|fail|worr|bad/i);
});
