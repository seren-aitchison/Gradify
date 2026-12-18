import test from "node:test";
import assert from "node:assert/strict";
import { boardName, specTag, specChoices, specCoverage, specsInUse, BOARDS } from "../kit/data/exam-boards.js";
import { SPECS, pointsOf } from "../kit/specs/index.js";

const spec = SPECS[0], pts = pointsOf(spec);
const dash = (tags) => ({ tasks: tags.map((t, i) => ({ id: `t${i}`, tags: [t] })), results: tags.map((_, i) => ({ task: `t${i}`, score: i === 0 ? 4 : 2, total: 4 })) });

test("typed boards become the standard spelling", () => {
  assert.equal(boardName(" aqa "), "AQA"); assert.equal(boardName("Pearson"), "Edexcel"); assert.equal(boardName("wjec  eduqas"), "Eduqas");
  assert.equal(boardName("Some new board"), "Some new board"); assert.equal(boardName(""), ""); assert.ok(BOARDS.length >= 6);
});
test("spec tags and the picker list", () => {
  assert.equal(specTag(spec, "4.1.1.1"), "8461 4.1.1.1");
  assert.ok(specChoices(SPECS).some((g) => g.board === "AQA" && g.specs.some((x) => x.code === "8461")));
});
test("coverage counts tagged points, a whole-topic tag and gaps", () => {
  const first = pts[0], d = dash([specTag(spec, first.id), "8461 4.2", "Cells"]);
  const c = specCoverage(d, spec), t1 = c.find((x) => x.id === "4.1"), t2 = c.find((x) => x.id === "4.2");
  assert.ok(t1.tagged >= 1 && t1.untagged.length === t1.points - t1.tagged);
  assert.equal(t1.avg, 100); assert.equal(t2.tagged, t2.points); assert.equal(t2.untagged.length, 0);
  assert.equal(c.find((x) => x.id === "4.3")?.tagged ?? 0, 0);
  assert.equal(specsInUse(d, SPECS).length, 1); assert.equal(specsInUse(dash(["Cells"]), SPECS).length, 0);
});
test("tags match whatever the spacing and case", () => {
  const c = specCoverage(dash([`8461   ${pts[0].id}`.toUpperCase()]), spec); assert.equal(c.reduce((a, t) => a + t.tagged, 0), 1);
});
test("the data file holds no specification wording", async () => {
  const src = (await import("node:fs")).readFileSync(new URL("../kit/data/exam-boards.js", import.meta.url), "utf8");
  assert.ok(!/spec\.text|\.text\b/.test(src.replace(/\/\/.*$/gm, "")), "must not read point text");
});
