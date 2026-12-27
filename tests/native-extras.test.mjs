import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { cleanSeconds, cleanTitle, startActivity, pauseActivity, resumeActivity, endActivity, forgetActivity, isLive } from "../kit/native/activity.js";
import { routeHash, open, spotlightItems, indexDecks, forgetIndex, wireShortcuts, SHORTCUT_ROUTES } from "../kit/native/shortcuts.js";

const read = (f) => readFile(new URL(`../${f}`, import.meta.url), "utf8");

test("the Lock Screen timer: clean values, only after a start, and nothing without the plugin", () => {
  forgetActivity(); const sent = [];
  const p = Object.fromEntries(["start", "pause", "resume", "end"].map((n) => [n, (a) => { sent.push([n, a]); return Promise.resolve(); }]));
  assert.equal(cleanSeconds(1500), 1500); assert.equal(cleanSeconds(0), null); assert.equal(cleanSeconds("x"), null); assert.equal(cleanSeconds(1e9), 6 * 3600);
  assert.equal(cleanTitle("  Chapter   4\nrevision "), "Chapter 4 revision"); assert.equal(cleanTitle(""), "Focus"); assert.equal(cleanTitle("x".repeat(90)).length, 40);
  assert.equal(pauseActivity(60, p), false, "nothing to pause before a start"); assert.equal(endActivity(p), false);
  assert.equal(startActivity("Maths", 1500, p), true); assert.equal(isLive(), true);
  assert.equal(pauseActivity(900, p), true); assert.equal(resumeActivity(900, p), true); assert.equal(endActivity(p), true); assert.equal(isLive(), false);
  assert.deepEqual(sent.map((x) => x[0]), ["start", "pause", "resume", "end"]); assert.deepEqual(sent[0][1], { title: "Maths", seconds: 1500 });
  assert.equal(startActivity("Maths", 1500, null), false, "the website and Android do nothing"); assert.equal(startActivity("Maths", 0, p), false);
});

test("Siri, Shortcuts and Spotlight only open screens on the list", () => {
  assert.deepEqual(SHORTCUT_ROUTES, ["study", "focus", "day", "ask"]);
  assert.equal(routeHash("study"), "#/study"); assert.equal(routeHash("deck/abc-1_Z"), "#/deck/abc-1_Z");
  for (const bad of ["", null, "settings", "../x", "deck/", "deck/a b", "deck/a/b", "javascript:alert(1)", "deck/" + "a".repeat(65), "STUDY"]) assert.equal(routeHash(bad), null, String(bad));
  const win = { location: { hash: "" } }; assert.equal(open("focus", win), true); assert.equal(win.location.hash, "#/focus"); assert.equal(open("nope", win), false); assert.equal(win.location.hash, "#/focus");
});

test("a route waiting from a cold start is opened, and a live one too", async () => {
  const win = { location: { hash: "" } }; let on = null;
  const plugin = { addListener: (_, f) => { on = f; }, consume: () => Promise.resolve({ route: "deck/d1" }) };
  assert.equal(wireShortcuts(plugin, win), true); await new Promise((r) => setTimeout(r, 0)); assert.equal(win.location.hash, "#/deck/d1");
  on({ route: "day" }); assert.equal(win.location.hash, "#/day");
  assert.equal(wireShortcuts(null, win), false);
});

test("Spotlight gets deck titles only, once per change, and nothing when it is turned off", () => {
  forgetIndex();
  const docs = [{ id: "d1", title: " Biology ", text: "secret card text" }, { id: "bad id", title: "x" }, { id: "d2", title: "" }, { id: "d3", title: "Chemistry" }];
  const items = spotlightItems(docs); assert.deepEqual(items.map((i) => i.id), ["d1", "d3"]); assert.equal(items[0].title, "Biology"); assert.ok(!JSON.stringify(items).includes("secret"));
  assert.equal(spotlightItems(Array.from({ length: 500 }, (_, i) => ({ id: `d${i}`, title: "t" }))).length, 200);
  const sent = []; const plugin = { indexDecks: (a) => { sent.push(["index", a.items.length]); return Promise.resolve(); }, clearIndex: () => { sent.push(["clear"]); return Promise.resolve(); } };
  const on = { getItem: () => null }, off = { getItem: () => "off" };
  assert.equal(indexDecks(docs, plugin, on), true); assert.equal(indexDecks(docs, plugin, on), false, "unchanged");
  assert.equal(indexDecks(docs, plugin, off), true); assert.equal(indexDecks(docs, plugin, off), false);
  assert.deepEqual(sent, [["index", 2], ["clear"]]); assert.equal(indexDecks(docs, null, on), false);
});

test("the Swift, the widget and the build agree", async () => {
  const [native, attrs, live, bundle, widget, app, plist, rb, proj, sw, bridge, more] = await Promise.all(["ios/App/App/GradifyNative.swift", "ios/App/App/FocusAttributes.swift", "ios/Widget/FocusLiveActivity.swift", "ios/Widget/GradifyWidgets.swift", "ios/Widget/GradifyWidget.swift", "ios/App/App/AppDelegate.swift", "ios/App/App/Info.plist", "scripts/add-widget-target.rb", "ios/App/App.xcodeproj/project.pbxproj", "sw.js", "kit/native/bridge.js", "kit/app/life-more.js"].map(read));
  // every newer API sits behind an availability check, so the iOS 15 floor holds
  assert.match(attrs, /@available\(iOS 16\.1, \*\)\s*\npublic struct FocusAttributes/); assert.match(live, /@available\(iOS 16\.1, \*\)\s*\nstruct FocusLiveActivity/);
  assert.match(native, /@available\(iOS 16\.1, \*\)\s*\nenum FocusActivityController/); assert.match(native, /@available\(iOS 16\.0, \*\)\s*\nstruct GradifyShortcuts: AppShortcutsProvider/);
  for (const i of ["ReviewCardsIntent", "StartFocusIntent", "PlanDayIntent", "AskGradifyIntent"]) assert.match(native, new RegExp(`@available\\(iOS 16\\.0, \\*\\)\\s*\\nstruct ${i}: AppIntent`));
  assert.match(bundle, /if #available\(iOSApplicationExtension 16\.1, \*\) \{ FocusLiveActivity\(\) \}/); assert.match(plist, /NSSupportsLiveActivities<\/key>\s*<true\/>/);
  // exactly one @main in the extension, and the bundle is it
  assert.match(bundle, /@main/); assert.doesNotMatch(widget, /@main/); assert.doesNotMatch(live, /@main/);
  // the Swift's plugin names are the ones the page calls, and the routes it stores are the ones the page accepts
  assert.match(native, /jsName = "GradifyActivity"/); assert.match(native, /jsName = "GradifyShortcuts"/);
  for (const [r] of native.matchAll(/GradifyRoute\.set\("(\w+)"\)/g)) assert.ok(SHORTCUT_ROUTES.includes(r.replace(/.*"(\w+)"\)/, "$1")), r);
  const set = [...native.matchAll(/GradifyRoute\.set\("(\w+)"\)/g)].map((m) => m[1]).sort(); assert.deepEqual(set, [...SHORTCUT_ROUTES].sort(), "one intent per route on the list");
  assert.match(native, /"deck\/" \+ id/); assert.match(app, /GradifyRoute\.set\(id\)/); assert.match(app, /registerPluginInstance\(GradifyActivityPlugin\(\)\)/); assert.match(app, /registerPluginInstance\(GradifyShortcutsPlugin\(\)\)/);
  assert.match(native, /\bGradifyActivityPlugin\b/); assert.match(native, /keywords = \["Gradify", "flashcards", "deck"\]/); assert.doesNotMatch(native, /\.textContent|\.back\b/, "no card text goes to Spotlight");
  // the timer uses the screen the quick-action router knows
  assert.match(live, /go\/focus/);
  // the files are in the build
  assert.match(proj, /GradifyNative\.swift in Sources/); assert.match(proj, /FocusAttributes\.swift in Sources/);
  assert.match(rb, /FocusLiveActivity\.swift/); assert.match(rb, /GradifyWidgets\.swift/); assert.match(rb, /FocusAttributes\.swift/); assert.match(rb, /ActivityKit/);
  // the page side is wired and precached
  assert.match(sw, /kit\/native\/shortcuts\.js/); assert.match(bridge, /wireShortcuts\(\)/); assert.match(more, /startActivity\(rec\.title, left\)/); assert.match(more, /endActivity\(\)/);
});
