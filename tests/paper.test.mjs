// Timed papers (Ultra): what goes into one.
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildPaper, clock, PAPER_MARKS } from "../kit/course/paper.js";

const item = (marks, type = "exam", points = marks) => ({ Q: { type, marks, points: Array(points).fill("p") } });

test("a paper holds only exam-style questions, up to the mark total", () => {
  const p = buildPaper([item(6), item(6), item(6), item(6), item(4), item(1, "mcq"), item(2, "exam", 13)], { rand: () => 0.3 });
  assert.ok(p.marks <= PAPER_MARKS && p.marks >= 16);
  assert.ok(p.items.every((it) => it.Q.type === "exam" && it.Q.points.length <= 12));
  assert.equal(p.marks, p.items.reduce((s, it) => s + it.Q.marks, 0));
  assert.equal(p.minutes, Math.ceil(p.marks * 1.2));
  assert.deepEqual(buildPaper([]).items, []);
});

test("the clock never goes below zero", () => { assert.equal(clock(65), "1:05"); assert.equal(clock(-3), "0:00"); });
