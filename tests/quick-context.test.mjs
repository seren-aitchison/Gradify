import { test } from "node:test";
import assert from "node:assert/strict";
import { quickContext, QUICK_ALWAYS } from "../kit/app/quick-context.js";

test("a topic leads with drilling that topic; a pack with revising that pack", () => {
  const t = quickContext("#/topic/" + encodeURIComponent("d1|Cell structure"));
  assert.equal(t.actions[0].href, "#/study/t:d1%7CCell%20structure");
  assert.equal(t.actions[1].href, "#/sheet/d1");
  assert.equal(quickContext("#/path/d1").actions[0].href, "#/study/d1");
});
test("a blank or unknown screen still offers somewhere to start, and a bad address doesn't throw", () => {
  for (const h of ["", "#/today", "#/nonsense", "#/topic/%E0%A4%A"]) assert.ok(quickContext(h).actions.length >= 3, h);
  assert.equal(quickContext("#/tools").actions[0].href, "#/new");
});
test("every entry is an app route with a label and icon", () => {
  for (const x of [...QUICK_ALWAYS, ...["", "#/tools", "#/@me", "#/path/a", "#/topic/a%7Cb"].flatMap((h) => quickContext(h).actions)]) {
    assert.match(x.href, /^#\/[a-z@]/); assert.ok(x.label && x.sub && x.icon);
  }
});
