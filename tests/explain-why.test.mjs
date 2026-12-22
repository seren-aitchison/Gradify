import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { whyPrompt } from "../kit/ai/tools.js";

test("the reason is asked from the card's own words, short and bounded", () => {
  const p = whyPrompt("Why is the sky blue?", "x".repeat(5000));
  assert.equal(p.action, "custom"); assert.match(p.instruction, /two or three plain sentences/);
  assert.match(p.text, /^Question: Why is the sky blue\?\nAnswer: x+$/); assert.ok(p.text.length < 1300);
});
test("the review screen offers it only after the answer is shown, and asks once per card", async () => {
  const m = await readFile(new URL("../kit/app/main.js", import.meta.url), "utf8");
  assert.match(m, /shown && !deep \? `<div class="fc-why">/); assert.match(m, /whys\.has\(c\.id\)/);
  assert.doesNotMatch(m.slice(m.indexOf("data-why")), /alert\(/);
});
