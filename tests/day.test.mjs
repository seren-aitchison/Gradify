import { test } from "node:test";
import assert from "node:assert/strict";
import { layout, nowShare, hhmm } from "../kit/learning/timeline.js";
test("blocks are laid out by time, untimed ones go to any time, the range grows to fit", () => {
  const L = layout([{ id: 1, title: "a", start_min: 9 * 60, end_min: 10 * 60 }, { id: 2, title: "late", start_min: 23 * 60, end_min: 23 * 60 + 30 }, { id: 3, title: "free" }, { id: 4, title: "bad", start_min: 600, end_min: 500 }]);
  assert.equal(L.timed.length, 2); assert.deepEqual(L.anytime.map((b) => b.id), [3, 4]);
  assert.equal(L.hi, 24 * 60); assert.ok(L.timed[0].top >= 0 && L.timed[1].top + L.timed[1].height <= 1);
  assert.equal(nowShare(L, new Date(2026, 0, 1, 3, 0)), null); assert.ok(nowShare(L, new Date(2026, 0, 1, 12, 0)) > 0);
  assert.equal(hhmm(545), "09:05");
});
