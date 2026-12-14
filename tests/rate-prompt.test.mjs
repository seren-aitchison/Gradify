import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { shouldAsk, ASK_AFTER } from "../kit/ui/rate-prompt.js";

test("the rating card asks once, after the fifth finished lesson", () => {
  assert.equal(ASK_AFTER, 5);
  assert.equal(shouldAsk({ lessons: 4 }), false);
  assert.equal(shouldAsk({ lessons: 5 }), true);
  assert.equal(shouldAsk({ lessons: 9, asked: "2026-12-13" }), false, "never twice");
});

test("a finished lesson counts towards it, and the rating is sent only through consent", async () => {
  const course = await readFile(new URL("../kit/course/course.js", import.meta.url), "utf8");
  assert.equal(course.match(/track\("lesson_complete", cfg\.site\); import\("\.\.\/ui\/rate-prompt\.js"\)\.then\(\(m\) => m\.noteLessonDone\(\)\)/g)?.length, 2);
  const src = await readFile(new URL("../kit/ui/rate-prompt.js", import.meta.url), "utf8");
  assert.match(src, /globalThis\.gradifyConsent\?\.event\("app_rating"/);
  assert.doesNotMatch(src, /fetch\(|\.focus\(/, "no other network call; never steals focus from the lesson");
  assert.match(await readFile(new URL("../docs/ANALYTICS.md", import.meta.url), "utf8"), /`app_rating`/);
});
