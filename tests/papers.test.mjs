import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanResult, addResult, summary, clock, BOARDS } from "../kit/learning/papers.js";

test("marks must make sense", () => {
  assert.equal(cleanResult({ subject: "Maths", got: 61, total: 60 }), null);
  assert.equal(cleanResult({ subject: "", got: 5, total: 10 }), null);
  assert.equal(cleanResult({ subject: "Maths", got: -1, total: 10 }), null);
  assert.equal(cleanResult({ subject: "Maths", got: 5, total: 0 }), null);
  assert.equal(cleanResult({ subject: "Maths", got: "45", total: "60", minutes: 58 }, 1).pct, 75);
});
test("the summary groups by subject and says up or down, newest subject first", () => {
  let l = [];
  l = addResult(l, { subject: "Bio", got: 30, total: 60, at: 1 }); l = addResult(l, { subject: "Bio", got: 45, total: 60, at: 3 });
  l = addResult(l, { subject: "Maths", got: 10, total: 20, at: 2 }); l = addResult(l, { subject: "Bad", got: 9, total: 3 });
  const s = summary(l);
  assert.deepEqual(s.map((x) => x.subject), ["Bio", "Maths"]);
  assert.deepEqual([s[0].last, s[0].best, s[0].avg, s[0].trend, s[0].count], [75, 75, 63, "up", 2]); assert.equal(s[1].trend, null);
});
test("the clock and the board links", () => {
  assert.equal(clock(65), "01:05"); assert.equal(clock(3725), "1:02:05"); assert.equal(clock(-4), "00:00");
  for (const b of BOARDS) assert.match(b.url, /^https:\/\//);
});
