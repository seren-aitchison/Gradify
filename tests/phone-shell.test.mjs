// The phone shell (docs/PHONE-SHELL.md): off by default, four tabs, every screen belongs to a tab, and the new screens
// read what the app has and write nothing.
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import { PHONE_SHELL_LIVE } from "../kit/app/phone-flag.js";
import { TABS, tabOf, stackRows, stackHtml, CARD_ROUTE } from "../kit/app/phone-shell.js";
import { CARDS } from "../kit/cards/registry.js";

test("ships off, so nothing changes for learners until it's switched on", async () => {
  assert.equal(PHONE_SHELL_LIVE, false);
  const main = await readFile(new URL("../kit/app/main.js", import.meta.url), "utf8");
  assert.match(main, /if \(PHONE_SHELL_LIVE\) import\("\.\/phone-shell\.js"\)/);
});

test("four tabs: Today, Path, Studio, Me, and Studio is #/make because #/studio is the appearance screen", () => {
  assert.deepEqual(TABS.map((t) => t[1]), ["Today", "Path", "Studio", "Me"]);
  assert.equal(TABS[2][3], "make");
  assert.equal(tabOf("studio"), "me", "the colours and app icon screen lives under Me");
});

test("every screen in the app's sections belongs to a tab, so the dock never loses the learner", async () => {
  const main = await readFile(new URL("../kit/app/main.js", import.meta.url), "utf8");
  const routes = [...main.slice(main.indexOf("const SECTIONS"), main.indexOf("const SETTINGS")).matchAll(/\["(\w[\w-]*)", "[^"]+", "\w+"\]/g)].map((m) => m[1]);
  assert.ok(routes.length > 20);
  assert.deepEqual(routes.filter((r) => !tabOf(r)), [], "screens with no tab");
  assert.equal(tabOf("nonsense"), null);
  assert.equal(tabOf("ai/summarise"), "studio");
  assert.equal(tabOf(""), "today");
});

test("the card stack lists active cards, cards to add, and how many are for later", () => {
  const states = CARDS.map((c, i) => ({ id: c.id, name: c.name, icon: c.icon, colour: c.colour, status: c.id === "learn" ? "active" : i < 3 ? "available" : "locked" }));
  const r = stackRows(states);
  assert.equal(r.live.length, 1); assert.equal(r.add.length, 2); assert.equal(r.laterCount, states.length - 3);
  const html = stackHtml(states);
  assert.match(html, /Your Gradify/); assert.match(html, /for later/); assert.match(html, /Wallet/);
  for (const c of CARDS) assert.ok(CARD_ROUTE[c.id], `${c.id} has a place to open`);
});

test("Path, Studio and Me draw from what the app has, escape it, and write nothing", async () => {
  const dom = new JSDOM("<body><div id=v></div></body>", { url: "https://getgradify.com/app.html" });
  Object.assign(globalThis, { document: dom.window.document, window: dom.window });
  const { renderPath, renderMake, renderMe, stops } = await import("../kit/app/phone-views.js");
  const view = document.querySelector("#v");
  const topics = [{ topic: "Cell <b>structure</b>", level: "mastered", mastery: 0.9, cards: 4 }, { topic: "Membrane transport", level: "learning", mastery: 0.3, cards: 4 }, { topic: "Enzymes", level: "new", mastery: 0, cards: 0 }];
  assert.deepEqual(stops(topics).map((s) => s.state), ["done", "here", "next"]);
  renderPath(view, { x: { s: { topics }, learner: { welcome: { focus: "Biology: cells" } } } });
  assert.match(view.textContent, /Biology: cells/); assert.ok(view.querySelector("svg.ph-road")); assert.ok(!view.innerHTML.includes("<b>structure"));
  renderPath(view, { x: { s: { topics: [] } } });
  assert.match(view.textContent, /Your path appears once/);
  renderMake(view);
  assert.ok(view.querySelectorAll(".ph-tool").length >= 10);
  view.querySelector("#ph-find").value = "podcast"; view.querySelector("#ph-find").dispatchEvent(new dom.window.Event("input"));
  assert.ok([...view.querySelectorAll(".ph-tool")].some((t) => !t.hidden) && [...view.querySelectorAll(".ph-tool")].some((t) => t.hidden));
  renderMe(view, { x: { s: { topics, cards: [1, 2], readiness: 0.32, reviews30: 48 } }, attempts: [] });
  assert.match(view.textContent, /32%/); assert.match(view.textContent, /1 \/ 3/); assert.match(view.textContent, /Milestones/);
  const src = (await readFile(new URL("../kit/app/phone-views.js", import.meta.url), "utf8")) + (await readFile(new URL("../kit/app/phone-shell.js", import.meta.url), "utf8"));
  assert.doesNotMatch(src, /\.add(Card|Document|Review)|saveLearner|localStorage\.setItem|\.insert\(/);
});
