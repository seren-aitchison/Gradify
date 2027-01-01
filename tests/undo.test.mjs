import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { undoWindow } from "../kit/learning/undo.js";

test("an undone rating is never written; the others are, once and in order", async () => {
  const wrote = [], w = undoWindow(10_000);
  w.hold(() => wrote.push("a"));
  w.hold(() => wrote.push("b"));            // the next rating sends the one before
  assert.equal(w.cancel(), true);           // undo b
  assert.equal(w.cancel(), false);
  w.hold(() => wrote.push("c"));
  await w.flush(); await w.flush();
  assert.deepEqual(wrote, ["a", "c"]);
  assert.equal(w.open, false);
});

test("the window closes by itself", async () => {
  const wrote = [], w = undoWindow(5);
  w.hold(() => wrote.push("a"));
  await new Promise((r) => setTimeout(r, 30));
  assert.deepEqual(wrote, ["a"]);
});

test("the flashcard session holds each rating in the window and sends it when the screen goes", async () => {
  const main = await readFile(new URL("../kit/app/main.js", import.meta.url), "utf8");
  assert.match(main, /held\.hold\(/);
  for (const e of ["pagehide", "visibilitychange"]) assert.match(main, new RegExp(`addEventListener\\("${e}"`));
});
