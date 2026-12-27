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
test("today's ring only fills: no miss, no red", async () => {
  const m = await readFile(new URL("../kit/app/main.js", import.meta.url), "utf8");
  const i = m.indexOf("today's ring:"); const chunk = m.slice(i, i + 1200);
  assert.match(chunk, /done \+ total/); assert.doesNotMatch(chunk, /red|miss|behind|streak/i);
});
