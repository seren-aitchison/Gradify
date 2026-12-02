// The lesson layout module (kit/course/layout.js) loads, and draws a diagram only from what a section's own words say.
import { test } from "node:test";
import assert from "node:assert/strict";

const el = (tag, text, kids = []) => ({ textContent: text, children: kids, matches: (s) => s.split(",").some((x) => x.trim() === tag), querySelectorAll: () => [] });

test("the layout module loads and exports what the lesson pages use", async () => {
  const m = await import("../kit/course/layout.js");
  for (const k of ["layoutLesson", "drawFor", "filesPanel", "figuresOf"]) assert.equal(typeof m[k], "function", k);
});

test("a measured range becomes a scale, a share a ring, and plain text no diagram", async () => {
  const { drawFor } = await import("../kit/course/layout.js");
  assert.equal(drawFor("Small and fast", { paras: [el("p", "Most prokaryotes are 0.5–5 µm long. They divide fast.")] })?.kind, "scale");
  assert.equal(drawFor("In the world", { paras: [el("p", "The Haber process helps feed roughly half of the world's population. It uses iron.")] })?.kind, "share");
  assert.equal(drawFor("Plain", { paras: [el("p", "A short paragraph with nothing to draw.")] }), null);
});
