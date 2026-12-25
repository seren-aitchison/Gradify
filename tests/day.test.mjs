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

import { weekOf, activeBlock } from "../kit/learning/timeline.js";
test("the week strip runs Monday to Sunday around any day, and the active block is now or next", () => {
  const w = weekOf("2026-12-23", new Date(2026, 11, 23));
  assert.deepEqual(w.map((x) => x.letter).join(""), "MTWTFSS"); assert.equal(w[0].key, "2026-12-21"); assert.equal(w[6].key, "2027-01-03".slice(0, 0) + "2026-12-27"); assert.equal(w.filter((x) => x.today).length, 1);
  const L = layout([{ id: 1, title: "a", start_min: 540, end_min: 600 }, { id: 2, title: "b", start_min: 660, end_min: 720 }, { id: 3, title: "c", start_min: 480, end_min: 500, done: true }]);
  assert.equal(activeBlock(L, new Date(2026, 0, 1, 9, 30)).id, 1); assert.equal(activeBlock(L, new Date(2026, 0, 1, 10, 30)).id, 2); assert.equal(activeBlock(L, new Date(2026, 0, 1, 13, 0)), null);
});
