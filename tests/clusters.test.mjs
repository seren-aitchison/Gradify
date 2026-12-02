// Topic clusters (scripts/seo/clusters.mjs): every link is real, and no page claims an exam board.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { CLUSTERS, clusterPages } from "../scripts/seo/clusters.mjs";
import { REVISION_SUBJECT } from "../scripts/seo/shell.mjs";

test("clusters: lessons, tools and unit pages all exist; titles and descriptions fit; no exam-board claims", () => {
  const titles = new Set();
  for (const c of CLUSTERS) {
    const syl = JSON.parse(readFileSync(new URL(`../kit/api/v1/courses/${c.course}.json`, import.meta.url)));
    const ids = new Set(syl.units.flatMap((u) => u.lessons.map((l) => l.id)));
    for (const id of c.lessons) assert.ok(ids.has(id), `${c.slug}: lesson ${id}`);
    for (const [t] of c.tools) assert.ok(existsSync(new URL(`../tools/${t}/index.html`, import.meta.url)), `${c.slug}: tool ${t}`);
    assert.ok(c.title.length <= 60, c.title); assert.ok(c.description.length >= 70 && c.description.length <= 155, c.description);
    assert.ok(!titles.has(c.title)); titles.add(c.title);
    assert.ok(c.questions.length >= 5 && c.questions.every(([q, a]) => q && a));
    assert.doesNotMatch(JSON.stringify(c), /\b(AQA|Edexcel|OCR|WJEC|CCEA)\b/);
  }
  assert.deepEqual(REVISION_SUBJECT, Object.fromEntries(CLUSTERS.map((c) => [c.slug, c.course])), "each topic previews with its subject's image");
  const pages = clusterPages();
  assert.equal(pages.length, CLUSTERS.length + 1);
  for (const p of pages.slice(1)) {
    assert.match(p.body, /check your own specification/);
    for (const [, u] of p.body.matchAll(/href="\/topics\/([a-z]+\/u\d+)\/"/g)) assert.ok(existsSync(new URL(`../topics/${u}/index.html`, import.meta.url)), u);
  }
});
