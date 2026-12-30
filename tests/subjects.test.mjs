// The subject list behind the course home screens (kit/exam-bank/subjects.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SUBJECTS } from "../kit/exam-bank/subjects.js";
import { SITE_COLOUR } from "../kit/app/subjects-views.js";
import { SITES_BY_COURSE } from "./fixtures/site-colours.mjs";
import { BANKS } from "../kit/exam-bank/index.js";
import { TRACKS } from "../kit/tracks/index.js";

test("every track has a subject with its own question bank, and paper dates match AQA's timetable", () => {
  const { dates } = JSON.parse(readFileSync(new URL("./fixtures/aqa-2027-timetable.json", import.meta.url)));
  assert.equal(new Set(SUBJECTS.map((s) => s.id)).size, SUBJECTS.length);
  assert.equal(new Set(BANKS.map((b) => b.id)).size, SUBJECTS.length);
  for (const t of TRACKS) assert.ok(SUBJECTS.some((s) => s.code === t.code), t.id);
  for (const s of SUBJECTS) {
    assert.deepEqual(s.papers.map((p) => p[1]).sort(), dates[s.code].map((p) => p[1]).sort(), s.id);
    assert.ok(BANKS.find((b) => b.id === s.bank)?.load, s.id);
  }
});

test("each subject's tile is its own site's colour", () => {
  for (const s of SUBJECTS) assert.equal(SITE_COLOUR[s.course], SITES_BY_COURSE(s.course), s.id);
});

test("another board is only named where its specification was checked against the bank", () => {
  const checked = JSON.parse(readFileSync(new URL("./fixtures/other-boards.json", import.meta.url)));
  const refs = JSON.parse(readFileSync(new URL("./fixtures/aqa-gcse-spec.json", import.meta.url)));
  for (const s of SUBJECTS.filter((x) => x.also)) {
    const boards = checked[s.bank] || [];
    assert.deepEqual(s.also.map((x) => `${x.board} ${x.code}`), boards.map((x) => `${x.board} ${x.code}`), s.id);
    for (const b of boards) {
      assert.equal(b.references, refs[s.bank].length, `${s.id}: ${b.board}`);
      assert.deepEqual(b.dates, s.papers.map((p) => p[1]), `${s.id}: ${b.board} sits on other days`);
    }
  }
});
