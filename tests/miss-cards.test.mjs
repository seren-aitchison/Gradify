// missed question → 10-sec card scheduling, the rescue stack order, and the "why it tricked me" pattern (assets/memory.js)
import test from "node:test";
import assert from "node:assert/strict";
import { cardId, nextBox, rescueList, topTrick, BOXES } from "../assets/memory.js";

test("cardId is stable across markup and case", () => {
  assert.equal(cardId("/t/a/", "What is <b>ATP</b>?"), cardId("/t/a/", "what is ATP"));
  assert.notEqual(cardId("/t/a/", "x"), cardId("/t/b/", "x"));
});

test("nextBox climbs on a hit, resets on a miss, caps at the last box", () => {
  const now = new Date(2026, 11, 7);
  assert.deepEqual([nextBox({ box: 0 }, true, now).box, nextBox({ box: 0 }, true, now).due], [1, "2026-12-10"]);
  assert.equal(nextBox({ box: 3 }, false, now).box, 0);
  assert.equal(nextBox({ box: 0 }, false, now).due, "2026-12-08");
  assert.equal(nextBox({ box: BOXES.length - 1 }, true, now).box, BOXES.length - 1);
});

test("rescueList keeps due cards only, most overdue first", () => {
  const all = { a: { due: "2026-12-07", box: 0 }, b: { due: "2026-12-01", box: 2 }, c: { due: "2026-12-09", box: 0 }, d: { due: "2026-12-01", box: 0 } };
  assert.deepEqual(rescueList(all, "2026-12-07").map((x) => x.id), ["d", "b", "a"]);
  assert.equal(rescueList(all, "2026-12-07", 1).length, 1);
});

test("topTrick needs three tagged misses and names the most common", () => {
  assert.equal(topTrick([{ trick: "trap" }, { trick: "trap" }]), null);
  const p = topTrick([{ trick: "trap" }, { trick: "trap" }, { trick: "misread" }, { reason: "forgot" }]);
  assert.equal(p.tag, "trap"); assert.equal(p.share, 67); assert.equal(p.total, 3);
});
