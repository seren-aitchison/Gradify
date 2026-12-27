import { test } from "node:test";
import assert from "node:assert/strict";
import { isEdgeBack, shortcutHash } from "../kit/native/feel.js";

test("only a quick swipe from the left edge counts as back", () => {
  assert.equal(isEdgeBack({ x0: 5, y0: 400, x1: 140, y1: 410, ms: 250 }), true);
  assert.equal(isEdgeBack({ x0: 60, y0: 400, x1: 200, y1: 400, ms: 250 }), false, "didn't start at the edge");
  assert.equal(isEdgeBack({ x0: 5, y0: 400, x1: 40, y1: 400, ms: 250 }), false, "too short");
  assert.equal(isEdgeBack({ x0: 5, y0: 300, x1: 120, y1: 420, ms: 250 }), false, "mostly vertical");
  assert.equal(isEdgeBack({ x0: 5, y0: 400, x1: 150, y1: 400, ms: 1500 }), false, "too slow");
});
test("quick actions open a screen of the app and nothing else", () => {
  assert.equal(shortcutHash("com.getgradify.app://go/study"), "#/study");
  assert.equal(shortcutHash("com.getgradify.app://go/room/"), "#/room");
  assert.equal(shortcutHash("com.getgradify.app://go/Food"), "#/food");
  for (const bad of ["com.getgradify.app://auth", "https://evil.example/go/study", "com.getgradify.app://go/../x", "com.getgradify.app://go/a b", "", null]) assert.equal(shortcutHash(bad), null, String(bad));
});
