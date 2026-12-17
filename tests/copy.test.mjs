import { test } from "node:test";
import assert from "node:assert/strict";
import { BANNED, ALLOWED, check, copyLines, wordsOnly } from "../scripts/check-copy.mjs";

test("the banned list is exported and every rule names its minutes section", () => {
  assert.ok(BANNED.length >= 5);
  for (const r of BANNED) assert.ok(r.id && r.re instanceof RegExp && r.sec && r.why, r.id);
});

test("the lint catches the banned phrases and leaves the brand voice alone", () => {
  const hit = (s) => BANNED.some((r) => r.re.test(s));
  for (const s of ["Don't break your streak!", "Your 5-day streak ends at midnight", "I noticed you study late", "Last chance to save", "Hurry, offer ends tonight", "Only 3 spots left", "Unlock your potential", "You haven't studied today"]) {
    assert.ok(hit(s), s);
  }
  for (const s of ["Checked, not generated", "Built with AI, checked against the evidence", "We check, we don't guess.", "Nothing is due right now.", "The bed is fine. You're fine."]) {
    assert.ok(!hit(s), s);
  }
});

test("comments are not copy", () => {
  assert.deepEqual(copyLines("x.js", "// no streak lost\n/* I noticed */ const a = 1;").map((l) => l.trim()), ["", "const a = 1;"]);
  assert.equal(copyLines("x.html", "<!-- streak -->\n<p>hi</p>")[1], "<p>hi</p>");
});

test("the streak rule reads words, not code names or stored ids", () => {
  const re = BANNED.find((r) => r.id === "streak").re;
  for (const s of ["let streak = 0;", "h.stats.streak === 1", "streak++; best = 2", 'kind !== "streak"', '<span class="dt-streak">', '["streak-30", "Month Strong"]', "streak, best, restBank", "if (streak > 0 && bank)", "function streak() {"])
    assert.equal(wordsOnly(s, re), null, s);
  for (const s of ["<p>Your streak is 4 days</p>", "Keep a streak going", "No streaks here."]) assert.ok(wordsOnly(s, re), s);
});

test("user-facing copy breaks no rule outside the allow-list", () => {
  const { failures, stale } = check();
  assert.deepEqual(failures.map((f) => `${f.file}:${f.line} [${f.rule}] ${f.match}`), []);
  assert.deepEqual(stale.map((a) => a.file), [], "allow-list entries that no longer match anything must be deleted");
});

test("every allow-list entry names the packet that will fix it", () => {
  for (const a of ALLOWED) assert.match(a.packet, /^P\d+$/, a.file);
});
