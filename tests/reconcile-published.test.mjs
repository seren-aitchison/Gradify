// A published lesson's link in the mapping store must be one the lesson itself declares (scripts/curriculum/reconcile-published.mjs):
// a renumbered lesson once left stale entries beside the right ones, linking GCSE statements to A level lessons and the reverse.
import { test } from "node:test";
import assert from "node:assert/strict";
import { reconcile } from "../scripts/curriculum/reconcile-published.mjs";

for (const [fw, course] of [["aqa-gcse-chemistry", "chemistry"], ["aqa-a-level-chemistry", "chemistry"], ["aqa-gcse-biology", "biology"], ["aqa-a-level-biology", "biology"]]) {
  test(`${fw}: no published link names a lesson that doesn't declare the statement`, async () => {
    const r = await reconcile(fw, course);
    assert.deepEqual(r.removed, [], `stale entries: ${r.removed.slice(0, 5).map((x) => `${x.ref}:${x.lesson}`).join(", ")}`);
    assert.deepEqual(r.stuck, []);
  });
}
