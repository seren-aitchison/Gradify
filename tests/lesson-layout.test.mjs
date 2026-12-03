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

test("an exam question parses its marks, command word, mark scheme and how marks are lost", async () => {
  const { parseQuestion } = await import("../kit/assess/model.js");
  const Q = parseQuestion("EXAM2#x-e1@1", "Explain why X. | 2 | Model. | Point a ; Point b ; Point c | Lost a ; Lost b");
  assert.equal(Q.type, "exam"); assert.equal(Q.marks, 2); assert.equal(Q.command, "Explain");
  assert.deepEqual(Q.points, ["Point a", "Point b", "Point c"]); assert.equal(Q.lost.length, 2); assert.equal(Q.checked, "");
  const { TYPES } = await import("../kit/assess/types.js");
  assert.equal(TYPES.exam.mark(Q, { points: [0, 1, 2] }).score, 1, "marks are capped at the question's marks");
  assert.equal(TYPES.exam.mark(Q, { points: [0] }).status, "provisional", "self-marking is provisional");
  assert.equal(parseQuestion("EXAM2", "No marks here. | | Model. | Point"), null, "a question without marks is refused");
});

test("corner drawings match what a card is about, and nothing that only contains the letters", async () => {
  const { miniFor } = await import("../kit/course/layout.js");
  const kind = (t) => miniFor(t).match(/data-mini="([^"]*)"/)?.[1] || "";
  assert.equal(kind("Phagocytosis"), "phagocyt");
  assert.equal(kind("Inorganic chemistry"), "inorganic", "inorganic isn't organic");
  assert.equal(kind("Organic chemistry"), "organic");
  for (const t of ["Facilitation", "Muscle contraction", "General principles", "Anatomy", "Storage disorders"]) assert.equal(miniFor(t), "", `"${t}" gets no picture`);
});
