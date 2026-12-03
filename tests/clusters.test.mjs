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

test("clusters: numeric practice answers agree with Gradify's own calculators", async () => {
  const m = await import("../assets/tools-plan.js");
  const ans = (slug, i) => CLUSTERS.find((c) => c.slug === slug).questions[i][1];
  const near = (a, b, tol = 1e-6) => Math.abs(a - b) < tol;
  // quantitative chemistry
  assert.equal(m.formulaMass({ formula: "H2SO4" }).mr, 98); assert.match(ans("quantitative-chemistry", 0), /^98\b/);
  assert.ok(near(m.moles({ find: "moles", mass: "4.4", formula: "CO2" }).n, 0.1)); assert.match(ans("quantitative-chemistry", 1), /^0\.10 mol/);
  assert.equal(m.moles({ find: "mass", molesIn: "0.25", formula: "NaOH" }).m, 10); assert.match(ans("quantitative-chemistry", 2), /^10 g/);
  assert.equal(m.percentYield({ actual: 9, theoretical: 12 }).pct, 75); assert.match(ans("quantitative-chemistry", 4), /^75%/);
  assert.equal(m.atomEconomy({ desired: 6, total: 34 }).pct.toFixed(1), "17.6"); assert.match(ans("quantitative-chemistry", 5), /^17\.6%/);
  assert.equal(m.balanceEquation({ equation: "Mg + O2 -> MgO" }).balanced, "2Mg + O₂ → 2MgO");
  assert.equal(m.balanceEquation({ equation: "CH4 + O2 -> CO2 + H2O" }).balanced, ans("organic-chemistry", 4));
  assert.equal(m.formulaMass({ formula: "C4H10" }).mr, 58);
  // genetics and ecology
  assert.deepEqual(m.punnett({ p1: "AaBb", p2: "AaBb" }).phenotypes.map((x) => x[1]).join(" : "), "9 : 3 : 3 : 1"); assert.equal(ans("genetic-crosses", 2), "9 : 3 : 3 : 1");
  assert.deepEqual(m.punnett({ p1: "AaBb", p2: "aabb" }).phenotypes.map((x) => x[1]), [4, 4, 4, 4]);
  assert.equal(m.lincoln({ first: 50, second: 40, marked: 10 }).N, 200); assert.match(ans("ecology-sampling", 1), /^200/);
  assert.equal(m.simpson({ counts: "5, 5" }).D.toFixed(3), "0.556"); assert.match(ans("ecology-sampling", 2), /^0\.556/);
  // physics and algebra
  assert.deepEqual(m.ohmsLaw({ voltage: 6, resistance: 12 }).I, 0.5); assert.match(ans("physics-calculations", 2), /^0\.5 A/);
  assert.equal(m.ohmsLaw({ voltage: 230, current: 10 }).P, 2300);
  assert.ok(near(m.speedDistanceTime({ distance: 150, distanceUnit: "km", time: 2.5, timeUnit: "h" }).kmh, 60));
  assert.deepEqual(m.quadratic({ a: 1, b: 5, c: 6 }).exact, ["-3", "-2"]); assert.equal(ans("algebra", 1), "(x + 2)(x + 3)");
  assert.deepEqual(m.quadratic({ a: 1, b: 0, c: -9 }).exact, ["-3", "3"]);
  // cells
  assert.ok(near(m.magnification({ image: 40, imageUnit: "mm", actualUnit: "µm", mag: 800 }).actual ?? m.magnification({ image: 40, imageUnit: "mm", actualUnit: "µm", mag: 800 }).value, 50));
  assert.equal(m.percentChange({ from: 2.5, to: 2.2 }).pct.toFixed(0), "-12"); assert.match(ans("cell-biology", 4), /^−12%/);
});
