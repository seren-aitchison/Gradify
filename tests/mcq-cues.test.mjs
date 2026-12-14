// Multiple-choice questions must not give the answer away by length (scripts/quality/mcq-cues.mjs). Existing cued
// questions are being rewritten: the count per course may only fall, and new questions may not add to it.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { scan, BASELINE } from "../scripts/quality/mcq-cues.mjs";

test("no course gains multiple-choice questions whose right answer is the stand-out longest option", () => {
  const base = JSON.parse(readFileSync(BASELINE, "utf8"));
  for (const [course, c] of Object.entries(scan())) {
    const allowed = base[course] ?? 0;
    assert.ok(c.cued <= allowed, `${course}: ${c.cued} cued questions, baseline ${allowed}. Rewrite the options so the right one is not the longest by a clear margin. First: ${c.items[0] && `${c.items[0].file}:${c.items[0].line}`}`);
  }
});
