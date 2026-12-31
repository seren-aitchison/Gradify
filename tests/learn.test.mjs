// Gradify Learn's rules, avatars and screens (docs/LEARN.md).
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import { makeGroups, parseAvoid, summarize, trend, donutSvg, csv, isQuiet, eventIcs, fmtClock, goalProgress, LANGS } from "../kit/learn/rules.js";
import { avatarSvg, avatarOf, PARTS } from "../kit/learn/avatar.js";
import { AREAS } from "../kit/app/student-life.js";

test("groups keep the don't-pair rules, leave nobody out and nobody alone", () => {
  const names = ["Sam", "Alex", "Bo", "Cy", "Di", "Eve", "Fin"];
  for (let i = 0; i < 40; i++) {
    const r = makeGroups(names, 2, parseAvoid("Sam + Alex\nBo, Cy"));
    assert.ok(r.ok);
    assert.deepEqual(r.groups.flat().sort(), [...names].sort());
    assert.ok(r.groups.every((g) => g.length >= 2));
    for (const g of r.groups) { assert.ok(!(g.includes("Sam") && g.includes("Alex"))); assert.ok(!(g.includes("Bo") && g.includes("Cy"))); }
  }
  assert.equal(makeGroups(["Sam", "Alex"], 2, [["sam", "alex"]]).ok, false);
  assert.deepEqual(makeGroups([], 3).groups, []);
});

test("points, reports, quiet hours, events and goals", () => {
  const points = [{ label: "Teamwork", icon: "🧩", value: 2, at: "2027-01-05T10:00:00Z" }, { label: "Off task", icon: "💤", value: -1, at: "2027-01-06T10:00:00Z" }];
  assert.deepEqual([summarize(points).net, summarize(points, { from: "2027-01-06" }).needs, summarize(points, { to: "2027-01-05" }).positive], [1, 1, 2]);
  assert.equal(trend(points, "2027-01-06", 2)[1].positive, 2);
  assert.match(donutSvg(3, 1), /75% positive/); assert.match(donutSvg(0, 0), /No points yet/);
  assert.equal(csv([["=HYPERLINK(1)", 'a"b']]), `'=HYPERLINK(1),"a""b"`);
  const at = (h) => new Date(2027, 0, 5, h);
  assert.deepEqual([isQuiet("16:00", "08:00", at(20)), isQuiet("16:00", "08:00", at(7)), isQuiet("16:00", "08:00", at(12)), isQuiet("", "", at(12))], [true, true, false, false]);
  assert.match(eventIcs({ id: "1", title: "Trip; bring lunch", date: "2027-02-01", time: "09:30" }), /DTSTART:20270201T093000[\s\S]*Trip\\; bring lunch[\s\S]*TRIGGER:-P1D/);
  assert.equal(fmtClock(3661), "1:01:01"); assert.equal(fmtClock(65), "01:05");
  assert.deepEqual(goalProgress({ target: 2, since: "2027-01-01" }, [{ at: "2027-01-02", value: 5 }, { at: "2026-12-01", value: 5 }]), { done: 2, of: 2 });
  assert.ok(LANGS.length >= 35); assert.equal(new Set(LANGS).size, LANGS.length);
});

test("every Gradling choice draws, and a bad saved one falls back", () => {
  for (const theme of ["monsters", "critters", "space"]) for (const [k, n] of Object.entries(PARTS)) for (let i = 0; i < n; i++) {
    const svg = avatarSvg({ [k]: i }, "seed", theme);
    assert.doesNotMatch(svg, /undefined|NaN/);
  }
  assert.ok(avatarOf({ body: 99, colour: "<x>" }, "a").body < PARTS.body);
});

test("the Learn card opens Gradify Learn, which offers the three views; the toolkit's tools mount and stop", async () => {
  assert.equal(AREAS[0].id, "subjects", "Revision leads to the learner's subjects");
  const dom = new JSDOM('<body><nav></nav><main></main></body>', { url: "https://getgradify.com/learn.html" });
  Object.assign(globalThis, { document: dom.window.document, window: dom.window, location: dom.window.location, localStorage: dom.window.localStorage, addEventListener: () => {} });
  const { mountLearn } = await import("../kit/learn/app.js");
  const main = document.querySelector("main");
  await mountLearn(main);
  assert.deepEqual([...document.querySelectorAll(".cbar-tab span")].map((s) => s.textContent), ["Student", "Teacher", "Parent", "Revision"]);
  assert.deepEqual([...main.querySelectorAll(".ln-door b")].map((b) => b.textContent), ["Student", "Teacher or school", "Parent or carer"]);
  const { mountTool, TOOLS } = await import("../kit/learn/tools.js");
  for (const [id] of TOOLS) {
    const el = document.createElement("div");
    const stop = mountTool(el, id, { names: ["Sam", "Alex"] });
    assert.ok(el.innerHTML.length > 40, id);
    stop();
  }
  const html = await readFile(new URL("../learn.html", import.meta.url), "utf8");
  assert.match(html, /noindex/);
});
