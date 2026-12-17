import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { checkFor, checkLine, reportHref, REVIEWERS } from "../kit/data/checks.js";

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), "utf8");

test("a lesson is 'checked by' someone only with a dated record by a named reviewer", () => {
  const recs = [
    { course: "biology", unit: "u02", date: "2026-12-01", by: "Seren Aitchison" },
    { course: "biology", unit: "u02", date: "2026-12-13", by: "Seren Aitchison" },
    { course: "law", unit: "u01", date: "2026-10-31", by: "Claude (AI review)" },
    { course: "law", unit: "u02", date: "soon", by: "Seren Aitchison" },
  ];
  assert.equal(checkFor(recs, "biology", "u02").date, "2026-12-13", "the latest check");
  assert.equal(checkFor(recs, "law", "u01"), null, "an AI review is not a person's check");
  assert.equal(checkFor(recs, "law", "u02"), null, "no date, no claim");
  assert.equal(checkFor(recs, "biology", "u03"), null);
  assert.equal(checkLine(recs[1]), "Checked by Seren Aitchison on 13 December 2026");
  assert.deepEqual(REVIEWERS, ["Seren Aitchison"]);
});

test("Report a mistake: a mailto with the page's title and address", () => {
  const h = reportHref("Animal cells", "https://getgradify.com/lessons/biology/u02-04/");
  assert.match(h, /^mailto:hello@getgradify\.com\?subject=Mistake%20on%3A%20Animal%20cells&body=Page%3A%20https%3A%2F%2Fgetgradify\.com%2Flessons%2Fbiology%2Fu02-04%2F/);
});

test("every lesson page links to how lessons are checked and to Report a mistake, and says 'Checked by' only for a recorded unit", async () => {
  const checks = JSON.parse(await read("data/quality/checks.json"));
  const { lessonPages } = await import("../scripts/seo/lessons.mjs");
  for (const p of await lessonPages()) {
    const [, slug, id] = p.path.match(/^lessons\/([^/]+)\/([^/]+)\//), uid = id.split("-")[0];
    assert.match(p.body, /<p class="lesson-check">[\s\S]*href="\/quality\.html"[\s\S]*Report a mistake<\/a><\/p>/, p.path);
    const chk = checkFor(checks, slug, uid);
    if (chk) assert.ok(p.body.includes(checkLine(chk)), `${p.path}: shows its check`);
    else assert.doesNotMatch(p.body, /Checked by /, `${p.path}: no record, no claim`);
  }
});
