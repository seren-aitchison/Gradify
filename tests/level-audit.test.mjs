// The level audit (scripts/curriculum/level-audit.mjs) counts a proposal as level-matched only when its lesson is tagged for the qualification.
import { test } from "node:test";
import assert from "node:assert/strict";
import { categoryOf, matches, auditFor } from "../scripts/curriculum/level-audit.mjs";
import { specById } from "../kit/specs/index.js";

test("levels: university, generic, Level 3 and untagged never match a GCSE or A level specification", () => {
  for (const lv of ["Year 1 · Foundation", "Postgraduate", "Intermediate", "Level 3", "CEFR A2", null]) for (const q of ["gcse", "a-level"]) assert.ok(!matches(categoryOf(lv), q), `${lv} ${q}`);
  assert.ok(matches(categoryOf("GCSE"), "gcse") && !matches(categoryOf("GCSE"), "a-level"));
  assert.ok(matches(categoryOf("A level"), "a-level") && !matches(categoryOf("A level"), "gcse"));
  assert.ok(matches(categoryOf("GCSE and A level"), "gcse") && matches(categoryOf("GCSE and A level"), "a-level"));
  assert.equal(categoryOf("Year 3 to Year 6"), "primary");
});

test("GCSE Physics and A level Physics have no level-matched proposal; the audit changes no mapping", async () => {
  for (const id of ["aqa-gcse-physics-8463", "aqa-a-level-physics-7408"]) { const r = await auditFor(specById(id)); assert.equal(r.matchedStatements, 0); assert.ok(r.strong > 100); }
});

test("Maths and Law lessons carry level tags: Law is all university-level, Maths mixes school and degree level", async () => {
  const { readdirSync, readFileSync } = await import("node:fs");
  const tags = (course) => readdirSync(new URL(`../kit/courses/${course}/notes/`, import.meta.url)).filter((f) => /^u\d+\.js$/.test(f))
    .flatMap((f) => readFileSync(new URL(`../kit/courses/${course}/notes/${f}`, import.meta.url), "utf8").split(/\n## /).slice(1).map((b) => b.match(/^LV: (.*)$/m)?.[1] ?? null));
  const law = tags("law"), maths = tags("maths");
  assert.equal(law.length, 480); assert.ok(law.every((t) => /^University/.test(t || "")), "every Law lesson is tagged university-level");
  const cats = new Set(maths.filter(Boolean).map(categoryOf));
  for (const c of ["GCSE", "GCSE+A level", "A level", "university"]) assert.ok(cats.has(c), `Maths has ${c} lessons`);
  assert.equal(categoryOf("University · Degree level"), "university");
});
