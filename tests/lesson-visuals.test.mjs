// Short lessons get tiles, panels, drawings and a map, all from the lesson's own words (kit/course/visuals.js).
import test from "node:test";
import assert from "node:assert/strict";
import { DOODLES, doodleFor, conceptHtml, lessonMapHtml } from "../kit/course/visuals.js";

const list = { t: "ul", items: ["**Genes** carry information in DNA.", "**Homeostasis**: conditions are kept within limits."] };

test("a list of named ideas becomes tiles, keeping every word", () => {
  const html = conceptHtml([list, { t: "p", x: "These ideas explain each other." }], "Five unifying ideas");
  assert.equal((html.match(/<li /g) || []).length, 2);
  assert.match(html, /carry information in DNA\./);
  assert.match(html, /<strong>Homeostasis<\/strong> <span>conditions/);
  assert.match(html, /Connect the ideas.*explain each other/);
});

test("a plain list stays a list, and prose beside a figure is left alone", () => {
  assert.match(conceptHtml([{ t: "ul", items: ["one", "two"] }]), /^<ul><li>one/);
  assert.doesNotMatch(conceptHtml([{ t: "p", x: "Text." }, { t: "dg", id: "x" }]), /lv-panel/);
  assert.match(conceptHtml([{ t: "p", x: "Text." }]), /lv-panel/);
});

test("drawings follow the words, and every name has a drawing", () => {
  assert.equal(doodleFor("Genes"), "dna");
  assert.equal(doodleFor("The cell", "made of one or more cells"), "cell");
  assert.equal(doodleFor("Zzz"), "book");
  for (const t of ["Evolution", "Energy", "Homeostasis", "Measurement", "Ethics"]) assert.ok(DOODLES[doodleFor(t)], t);
});

test("the map joins every concept to the lesson and marks where you are", () => {
  const blocks = [{ title: "The scope", parts: [] }, { title: "Five ideas", parts: [list] }];
  const html = lessonMapHtml("What is biology?", blocks, { current: 1, href: (i) => `#/step/x/${i + 1}` });
  assert.match(html, /What is biology\?/);
  assert.equal((html.match(/<li /g) || []).length, 2);
  assert.match(html, /aria-current="step"/);
  assert.match(html, /<i>Genes<\/i>/);
  assert.equal(lessonMapHtml("x", blocks.slice(0, 1)), "");
});
