// Apps built with the iOS 27 SDK are stopped at launch unless they use the scene life cycle. This can't compile the Swift
// (that takes a Mac: .github/workflows/native.yml), but it does catch the pieces being dropped, say by re-adding ios/.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (f) => readFileSync(new URL(`../ios/App/App/${f}`, import.meta.url), "utf8");
const plist = read("Info.plist");
const swift = read("AppDelegate.swift");

test("Info.plist declares a scene and its delegate", () => {
  assert.match(plist, /<key>UIApplicationSceneManifest<\/key>/);
  assert.match(plist, /\$\(PRODUCT_MODULE_NAME\)\.SceneDelegate<\/string>/);
  assert.match(plist, /<key>UISceneStoryboardFile<\/key>\s*<string>Main<\/string>/);
});

test("the scene delegate receives everything the app delegate used to", () => {
  assert.match(swift, /class SceneDelegate: UIResponder, UIWindowSceneDelegate/);
  for (const handler of ["willConnectTo", "openURLContexts", "continue userActivity", "performActionFor"]) assert.ok(swift.includes(handler), handler);
  for (const launch of ["urlContexts", "userActivities", "shortcutItem"]) assert.ok(swift.includes(`connectionOptions.${launch}`), launch);
});
