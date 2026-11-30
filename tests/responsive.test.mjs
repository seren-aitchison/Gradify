// The device and responsive tables (kit/ui/responsive.js), and carrying on from another device
// (kit/ui/workspace.js awayTab, restoreY, noteScroll; kit/app/continue-view.js's "From your phone" tile).
import { test } from "node:test";
import assert from "node:assert/strict";
import { deviceKind, needsScroll } from "../kit/ui/responsive.js";
import { awayTab, restoreY, noteScroll, openTab } from "../kit/ui/workspace.js";
import { continueItems, continueHtml } from "../kit/app/continue-view.js";

test("the device is named by its main pointer and screen, not the window", () => {
  assert.equal(deviceKind({ coarse: false, short: 390 }), "computer");   // a narrow desktop window
  assert.equal(deviceKind({ coarse: true, short: 390 }), "phone");
  assert.equal(deviceKind({ coarse: true, short: 820 }), "tablet");
  assert.equal(deviceKind(), "computer");
});

test("a table scrolls by itself only when it's too wide and nothing around it scrolls", () => {
  assert.equal(needsScroll({ table: 600, space: 340 }), true);
  assert.equal(needsScroll({ table: 600, space: 340, scrolls: true }), false);
  assert.equal(needsScroll({ table: 341, space: 340 }), false);   // a pixel of rounding isn't overflow
  assert.equal(needsScroll({ table: 300, space: 340 }), false);
});

const tab = (id, t, dev, extra = {}) => ({ key: id, t, dev, value: { id, href: `/sci/bio/#/lesson/${id}`, title: id, kind: "lesson", scopeLabel: "Biology", ...extra } });

test("work is offered from another device only when that device used it last, and recently", () => {
  const now = Date.UTC(2026, 10, 30, 12);
  assert.equal(awayTab([], "me", { now }), null);
  // the newest tab is this device's: nothing to pick up
  assert.equal(awayTab([tab("a", now - 1000, "phone1"), tab("b", now - 10, "me")], "me", { now }), null);
  const got = awayTab([tab("a", now - 1000, "me"), tab("b", now - 10, "phone1", { on: "phone", f: 0.4 })], "me", { now });
  assert.equal(got.id, "b"); assert.equal(got.on, "phone"); assert.equal(got.at, now - 10);
  // more than a week ago is too long to call it "where you were"
  assert.equal(awayTab([tab("b", now - 8 * 864e5, "phone1")], "me", { now }), null);
  // what counts is the visit (the tab's own time and who opened it), not who last re-saved the strip: here this
  // device closed a tab and so re-saved "a", which the phone opened most recently
  const visited = [{ ...tab("a", now - 5, "me", { t: now - 100, by: "phone1" }) }, tab("b", now - 50, "me", { t: now - 200, by: "me" })];
  assert.equal(awayTab(visited, "me", { now }).id, "a");
  assert.equal(awayTab(visited, "me", { now }).at, now - 100);
  assert.equal(awayTab([tab("c", now - 5, "phone1", { t: now - 9, by: "me" })], "me", { now }), null);   // opened here, re-saved there
});

test("the page is put back at the same share of its length on a different kind of device", () => {
  assert.equal(restoreY({ y: 900, f: 0.5, on: "phone" }, { here: "computer", max: 3000 }), 1500);
  assert.equal(restoreY({ y: 900, f: 0.5, on: "computer" }, { here: "computer", max: 3000 }), 900);   // an older record, same kind: the pixels
  // with the width it was read at: two phones of different widths go by the share, the same width by the pixels
  assert.equal(restoreY({ y: 900, f: 0.5, on: "phone", w: 390 }, { here: "phone", w: 430, max: 3000 }), 1500);
  assert.equal(restoreY({ y: 900, f: 0.5, on: "phone", w: 390 }, { here: "computer", w: 390, max: 3000 }), 900);
  assert.equal(restoreY({ y: 900 }, { here: "phone", max: 3000 }), 900);   // saved before fractions were kept
  assert.equal(restoreY(null, { here: "phone", max: 3000 }), 0);
});

test("scrolling keeps the share of the page and the device; opening the same place keeps them", () => {
  let ws = openTab({ tabs: [] }, { href: "/a#/lesson/x", title: "X", kind: "lesson", scope: "/a", on: "phone" }, { now: 1 });
  ws = noteScroll(ws, 820.4, { f: 0.41234, on: "phone", w: 390.4 });
  assert.deepEqual([ws.tabs[0].y, ws.tabs[0].f, ws.tabs[0].on, ws.tabs[0].w], [820, 0.412, "phone", 390]);
  assert.equal(noteScroll(ws, 10, { f: 7 }).tabs[0].f, 1);   // clamped
  const again = openTab(ws, { href: "/a#/lesson/x", title: "X", kind: "lesson", scope: "/a" }, { now: 2 });
  assert.deepEqual([again.tabs[0].y, again.tabs[0].f, again.tabs[0].on, again.tabs[0].w], [820, 0.412, "phone", 390]);
  const moved = openTab(ws, { href: "/a#/lesson/y", title: "Y", kind: "lesson", scope: "/a", on: "computer" }, { now: 3 });
  assert.deepEqual([moved.tabs[0].y, moved.tabs[0].f, moved.tabs[0].on], [0, undefined, "computer"]);
});

test("Today offers the other device's place first, named for that device", () => {
  const away = { id: "lesson:/sci/bio/", href: "/sci/bio/#/lesson/u01-17", title: "Graphs and data presentation", kind: "lesson", scopeLabel: "Biology", on: "phone" };
  const items = continueItems({ away, here: "computer", course: { href: "/sci/bio/#/lesson/u01-02", title: "Older", t: 5 } });
  assert.equal(items[0].kind, "away");
  assert.equal(items[0].label, "From your phone");
  assert.match(items[0].sub, /Biology · carry on/);
  assert.match(continueHtml(items), /data-ws="lesson:\/sci\/bio\/"/);
  // a phone picking up from another phone
  assert.equal(continueItems({ away, here: "phone" })[0].label, "From your other phone");
  assert.equal(continueItems({ away: { ...away, on: undefined } })[0].label, "From your other device");
  // the same place isn't offered twice
  assert.equal(continueItems({ away, course: { href: away.href, title: "Same", t: 9 } }).filter((x) => x.href === away.href).length, 1);
});
