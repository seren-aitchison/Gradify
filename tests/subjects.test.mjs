// The subject list behind the course home screens (kit/exam-bank/subjects.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SUBJECTS } from "../kit/exam-bank/subjects.js";
import { BANKS } from "../kit/exam-bank/index.js";
import { TRACKS } from "../kit/tracks/index.js";

test("every track and question bank has a subject, ids are unique and paper dates match AQA's timetable", () => {
  const plans = Object.values(JSON.parse(readFileSync(new URL("../data/exams/aqa-2027.json", import.meta.url))).plans);
  assert.equal(new Set(SUBJECTS.map((s) => s.id)).size, SUBJECTS.length);
  for (const t of TRACKS) assert.ok(SUBJECTS.some((s) => s.code === t.code), t.id);
  for (const b of BANKS) assert.ok(SUBJECTS.some((s) => s.bank === b.id), b.id);
  for (const s of SUBJECTS) {
    const plan = plans.find((p) => p.qualification.endsWith(s.code));
    for (const [name, date] of s.papers) assert.ok(plan.papers.some((p) => p.date === date), `${s.id} ${name}`);
    if (plan?.papers.some((p) => p.date)) assert.ok(s.papers.length, s.id);
  }
});
