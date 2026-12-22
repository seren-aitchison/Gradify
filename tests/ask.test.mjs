import { test } from "node:test";
import assert from "node:assert/strict";
import { askRequest, CHIPS, clip } from "../kit/learning/ask.js";
test("an empty ask makes no request; a chip alone does", () => {
  assert.equal(askRequest("", "  "), null);
  assert.match(askRequest("nervous", "").text, /nervous/);
  assert.match(askRequest("", "why is the sky blue").text, /sky blue/);
});
test("every reply is asked to be short and kind, and the text is bounded", () => {
  for (const c of CHIPS) assert.match(askRequest(c.id, "x").instruction, /under 150 words/);
  assert.equal(clip("a".repeat(9000)).length, 1500);
});
