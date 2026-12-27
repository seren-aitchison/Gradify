import { test } from "node:test";
import assert from "node:assert/strict";
import { segments, figuresIn, sheetOf, readingMinutes, readAloud } from "../kit/learning/study-sheet.js";

test("numbers, dates and measurements are found, and the text round-trips", () => {
  const t = "The war began in 1939 and 6% of 2,500 kg was lost at 100 °C.";
  const segs = segments(t);
  assert.equal(segs.map((s) => s.t).join(""), t);
  assert.deepEqual(segs.filter((s) => s.figure).map((s) => s.t), ["1939", "6%", "2,500 kg", "100 °C"]);
  assert.equal(figuresIn("no numbers here"), 0);
  assert.equal(figuresIn(""), 0);
});
test("a sheet uses only real cards, in order, and counts honestly", () => {
  const sheet = sheetOf([
    { front: "When did it start?", back: "In 1939.", topic: "WW2" },
    { front: "Hidden", back: "x", suspended: true },
    { front: "", back: "empty front" },
    { front: "Who led?", back: "Churchill from 1940.", topic: "WW2" },
  ]);
  assert.deepEqual(sheet.points.map((p) => p.n), [1, 2]);
  assert.equal(sheet.figures, 2); assert.deepEqual(sheet.topics, ["WW2"]); assert.equal(sheet.minutes, 1);
  assert.match(readAloud(sheet), /^1\. When did it start\?\. In 1939\.\n2\. Who led\?/);
  assert.equal(readingMinutes("word ".repeat(1000)), 5);
  assert.equal(sheetOf().points.length, 0);
});

import { readFile } from "node:fs/promises";
test("today's rings only fill: no miss, no red", async () => {
  const m = await readFile(new URL("../kit/app/main.js", import.meta.url), "utf8");
  const i = m.indexOf("function todayHeadHtml("); assert.ok(i > 0);
  const head = m.slice(i, m.indexOf("\n}\n", i));
  assert.match(head, /ringHtml\(share\)/); assert.doesNotMatch(head, /\bred\b|miss|behind|streak/i);
  const { ringHtml } = await import("../kit/app/today-focus.js");
  for (const share of [-1, 0, 0.4, 1, 2]) assert.doesNotMatch(ringHtml(share), /\bred\b|miss|behind|streak/i);
});
