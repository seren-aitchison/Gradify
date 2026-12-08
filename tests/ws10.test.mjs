import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { ws10Pages, WS10 } from "../scripts/seo/ws10.mjs";
import { apComposite } from "../assets/reference.js";

const { AP, COURSES, WEIGHTS } = WS10;

test("AP data: every course has dated 2027 exams in May, units, and section weights summing to 100%", () => {
  for (const [slug, c] of Object.entries(COURSES)) {
    const d = AP.courses[c.key];
    assert.match(d.date, /^2027-05-(0[3-7]|1[0-4])$/, slug);
    assert.ok(d.units.length >= 5, slug);
    assert.equal(c.map.length, d.units.length, `${slug}: one mapping per unit`);
    const w = WEIGHTS[slug].w; assert.equal(Math.round((w[0] + w[1]) * 100), 100, slug);
    assert.ok(WEIGHTS[slug].mcq > 0);
  }
});

test("every mapped Gradify topic exists", () => {
  for (const c of Object.values(COURSES)) for (const m of c.map) for (const p of m) assert.ok(existsSync(new URL(`../topics/${p}/index.html`, import.meta.url)), p);
});

test("composite estimate uses the published weights", () => {
  assert.equal(apComposite(60, 60, 100, [0.5, 0.5]), 100);
  assert.equal(apComposite(30, 60, 50, [0.5, 0.5]), 50);
  assert.ok(Math.abs(apComposite(75, 75, 0, [0.67, 0.33]) - 67) < 1e-9);
  assert.equal(apComposite(99, 60, 150, [0.5, 0.5]), 100, "clamped");
});

test("no page claims AP score cut points", () => {
  for (const p of ws10Pages()) assert.doesNotMatch(p.body, /\b(you('|’)ll|will) (get|score) a [1-5]\b/i, p.path);
});

test("titles and descriptions fit", () => {
  for (const p of ws10Pages()) { assert.ok(p.title.length <= 60, `${p.path} ${p.title.length} ${p.title}`); assert.ok(p.description.length <= 155, `${p.path} ${p.description.length}`); }
});
