import { test } from "node:test";
import assert from "node:assert/strict";
import { dayStats, finished, timeLeft, minsText } from "../kit/life/taskhome.js";
const NOW = new Date(2026, 11, 23, 10, 0);
const t = (o) => ({ kind: "actionable", status: "todo", ...o });
test("today's counts, no points or streaks", () => {
  const recs = [t({ id: 1, status: "done", extra: { doneAt: new Date(2026, 11, 23, 8).toISOString(), actualMins: 25 } }), t({ id: 2, status: "done", extra: { doneAt: new Date(2026, 11, 20).toISOString() } }), t({ id: 3, mins: 30 }), t({ id: 4, mins: 90 })];
  const s = dayStats(recs, recs.filter((r) => r.status !== "done"), NOW);
  assert.deepEqual(s, { done: 1, total: 3, left: 2, focused: 25, mins: 120 });
  assert.deepEqual(finished(recs).map((r) => r.id), [1, 2]);
  assert.equal(minsText(125), "2h 5m"); assert.equal(minsText(40), "40m");
});
test("time left is calm: late is 'Earlier', never overdue or red wording", () => {
  assert.equal(timeLeft(t({ due: new Date(2026, 11, 23, 13, 0).toISOString() }), NOW), "Due in 3h");
  assert.equal(timeLeft(t({ due: new Date(2026, 11, 24, 9, 0).toISOString() }), NOW), "Tomorrow");
  assert.equal(timeLeft(t({ due: new Date(2026, 11, 20, 9, 0).toISOString() }), NOW), "Earlier: 3 days ago");
  assert.equal(timeLeft(t({}), NOW), "");
  assert.doesNotMatch(timeLeft(t({ due: new Date(2026, 11, 1).toISOString() }), NOW), /overdue|late|missed/i);
});
