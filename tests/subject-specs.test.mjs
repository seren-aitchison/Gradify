import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { subjectSpecs, extraSpecs, EXTRA_SUBJECTS } from "../scripts/seo/subject-specs.mjs";
import { SPEC_ROWS } from "../kit/curriculum/catalogue.js";

test("every specification in the directory is on at least one subject page", () => {
  const courses = readdirSync("topics", { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  const groups = [...courses.flatMap((c) => subjectSpecs(c)), ...EXTRA_SUBJECTS.flatMap((x) => extraSpecs(x.slug))];
  const listed = new Set(groups.flatMap(([, list]) => list.map((s) => s.id)));
  assert.deepEqual(SPEC_ROWS.map((r) => r[0]).filter((id) => !listed.has(id)), []);
});
