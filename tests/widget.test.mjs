import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { cleanCount, pushDue, forgetLast } from "../kit/native/widget.js";

test("only a sensible count is sent, and only when it changes", () => {
  forgetLast(); const sent = []; const plugin = { setDue: (x) => { sent.push(x.count); return Promise.resolve(); } };
  assert.equal(pushDue(5, plugin), true); assert.equal(pushDue(5, plugin), false, "unchanged"); assert.equal(pushDue(0, plugin), true); assert.equal(pushDue("abc", plugin), false); assert.equal(pushDue(-3, plugin), false);
  assert.equal(pushDue(5, null), false, "no plugin: the website and the Android app do nothing");
  assert.deepEqual(sent, [5, 0]); assert.equal(cleanCount(123456), 9999); assert.equal(cleanCount("7"), 7);
});
test("the next topic and mastery go with the count, tidied, and a change to either sends again", () => {
  forgetLast(); const sent = []; const plugin = { setDue: (x) => { sent.push(x); return Promise.resolve(); } };
  assert.equal(pushDue(12, plugin, { next: "Membrane transport", nextDue: 12, mastery: 140 }), true);
  assert.equal(pushDue(12, plugin, { next: "Membrane transport", nextDue: 12, mastery: 140 }), false, "unchanged");
  assert.equal(pushDue(12, plugin, { next: "DNA replication", nextDue: 3, mastery: 32 }), true);
  assert.deepEqual(sent, [{ count: 12, next: "Membrane transport", nextDue: 12, mastery: 100 }, { count: 12, next: "DNA replication", nextDue: 3, mastery: 32 }]);
});
test("the widget, the plugin and the build agree on the group and the bundle ids", async () => {
  const [w, d, rb, flow] = await Promise.all(["ios/Widget/GradifyWidget.swift", "ios/App/App/AppDelegate.swift", "scripts/add-widget-target.rb", ".github/workflows/release-native.yml"].map((f) => readFile(new URL(`../${f}`, import.meta.url), "utf8")));
  for (const src of [w, d]) assert.match(src, /group\.com\.getgradify\.app/);
  for (const k of ["due", "next", "nextDue", "mastery"]) { assert.match(w, new RegExp(`forKey: "${k}"`)); assert.match(d, new RegExp(`forKey: "${k}"`)); } assert.match(rb, /com\.getgradify\.app\.widgets/);
  assert.match(w, /go\/study/, "tapping opens a screen the quick-action router knows");
  assert.match(flow, /IOS_WIDGET_PROVISIONING_PROFILE_B64/); assert.match(flow, /com\.getgradify\.app\.widgets/);
});
