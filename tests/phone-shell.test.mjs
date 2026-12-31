// The phone shell (docs/PHONE-SHELL.md): off by default, four tabs, every screen belongs to a tab, and the new screens
// read what the app has and write nothing.
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import { PHONE_SHELL_LIVE } from "../kit/app/phone-flag.js";
import { TABS, tabOf, stackHtml } from "../kit/app/phone-shell.js";
import { AREAS, groupHomework, hoursSlept, daysTo, UCAS } from "../kit/app/student-life.js";
import { CARDS } from "../kit/cards/registry.js";

test("the shell is switched on, and only by this one flag", async () => {
  assert.equal(PHONE_SHELL_LIVE, true);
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

test("Your Gradify offers the parts of a student's life, each leading to a page", () => {
  const html = stackHtml();
  assert.deepEqual(AREAS.map((a) => a.name), ["Revision", "Exams", "Homework", "Timetable", "Sleep", "Next steps"]);
  for (const a of AREAS) assert.ok(html.includes(`href="#/${a.id}"`), a.id);
  assert.doesNotMatch(html, /Wallet|Life Admin|Qualifications|Fitness/);
});

test("homework is grouped by when it's due, sleep is counted across midnight, and the UCAS dates are the published ones", () => {
  const now = Date.parse("2026-12-31T12:00:00"), h = (due, done = false) => ({ id: due, title: due, due, done });
  assert.deepEqual(groupHomework([h("2027-02-01"), h("2027-01-02"), h("2026-12-20"), h("2026-12-01", true)], now).map(([n]) => n), ["Overdue", "This week", "Later", "Done"]);
  assert.equal(hoursSlept("22:30", "07:00"), 8.5); assert.equal(hoursSlept("01:00", "07:30"), 6.5);
  assert.equal(daysTo(UCAS[1][0], now), 13); assert.equal(UCAS[1][0], "2027-01-13");
});

test("Path, Studio and Me draw from what the app has, escape it, and write nothing", async () => {
  const dom = new JSDOM("<body><div id=v></div></body>", { url: "https://getgradify.com/app.html" });
  Object.assign(globalThis, { document: dom.window.document, window: dom.window });
  const { renderPath, renderMake, renderMe, stops } = await import("../kit/app/phone-views.js");
  const view = document.querySelector("#v");
  const topics = [{ topic: "Cell <b>structure</b>", level: "mastered", mastery: 0.9, cards: 4 }, { topic: "Membrane transport", level: "learning", mastery: 0.3, cards: 4 }, { topic: "Enzymes", level: "new", mastery: 0, cards: 0 }];
  assert.deepEqual(stops(topics).map((s) => s.state), ["done", "here", "next"]);
  renderPath(view, { x: { s: { topics }, learner: { welcome: { focus: "Biology: cells" } } } });
  assert.match(view.textContent, /Biology: cells/); assert.equal(view.querySelectorAll(".rd .rd-stop").length, 3); assert.ok(!view.innerHTML.includes("<b>structure"));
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

test("Today's phone top shows the date, three numbers, the next step and the schedule, and trusts nothing it wasn't given escaped", async () => {
  const { phoneTodayHtml, weekOf } = await import("../kit/app/phone-today.js");
  const now = Date.parse("2026-12-27T12:00:00");
  const byDay = { "2026-12-27": 3, "2026-12-26": 1, "2026-12-20": 2 };
  assert.deepEqual([weekOf(byDay, now).studied, weekOf(byDay, now).of, weekOf(byDay, now).last7.length], [3, 14, 7]);
  const html = phoneTodayHtml({ now, lv: 32, into: 40, need: 100, due: 12, topics: [{ level: "mastered" }, { level: "new" }, { level: "new" }, { level: "new" }], byDay,
    art: "<svg class=\"g-art\"></svg>", next: { t: "Resume · Membrane transport", d: "4 cards · 32%", href: "#/study?x=<script>", cta: "Resume" }, blocks: [{ title: "DNA <i>replication</i>", start_min: 1245 }, { title: "Review 12 due cards", start_min: 1200, done: true }] });
  assert.match(html, /g-art/); assert.doesNotMatch(html, /pt-cal/, "no calendar button"); assert.match(html, /Good afternoon/); assert.doesNotMatch(html, /27 Dec/, "no date across the top"); assert.match(html, /Explore subjects/); assert.match(html, /--p:40/);
  assert.match(html, /href="#\/stats\/reviews"/); assert.match(html, /<b>1<\/b><span>Topic mastered/); assert.match(html, /<b>3<\/b><span>Days of 14/);
  assert.ok(html.indexOf("Review 12 due cards") < html.indexOf("DNA"), "in time order");
  assert.match(html, /20:45/);
  assert.ok(!html.includes("<script>") && !html.includes("<i>replication"));
  assert.match(phoneTodayHtml({ now, lv: 1, into: 0, need: 0, due: 0, next: { t: "All caught up", d: "", href: "#/new", cta: "Add notes" } }), /Nothing planned today/);
  const main = await readFile(new URL("../kit/app/main.js", import.meta.url), "utf8");
  assert.match(main, /PHONE_SHELL_LIVE && matchMedia\("\(max-width: 700px\)"\)\.matches/);
  assert.match(main, /\$\{PT \|\| `<div class="today-head">/, "the old top stays when the shell is off");
});

test("the dock stands on the cookie banner while it shows, and comes back down when it goes", async () => {
  const { liftAboveBanner } = await import("../kit/app/phone-shell.js");
  const dom = new JSDOM("<body></body>", { url: "https://getgradify.com/app.html" });
  Object.assign(globalThis, { addEventListener: dom.window.addEventListener.bind(dom.window), MutationObserver: dom.window.MutationObserver });
  const doc = dom.window.document, lift = () => doc.documentElement.style.getPropertyValue("--ph-lift");
  liftAboveBanner(doc);
  assert.equal(lift(), "0px");
  const b = doc.createElement("section"); b.className = "gc-banner"; b.getBoundingClientRect = () => ({ height: 168.4 });
  doc.body.appendChild(b); await new Promise((r) => setTimeout(r, 20));
  assert.equal(lift(), "169px");
  b.remove(); await new Promise((r) => setTimeout(r, 20));
  assert.equal(lift(), "0px");
  assert.match(await readFile(new URL("../kit/app/phone-style.js", import.meta.url), "utf8"), /bottom:calc\(10px \+ env\(safe-area-inset-bottom\) \+ var\(--ph-lift,0px\)\)/);
});

test("the dock's G is the Gradify G: the same arc and gradient as the app icon", async () => {
  const shell = await readFile(new URL("../kit/app/phone-shell.js", import.meta.url), "utf8");
  const icon = await readFile(new URL("../assets/favicon.svg", import.meta.url), "utf8");
  const arc = icon.match(/<path d="([^"]+)"/)[1];
  assert.ok(shell.includes(`d="${arc}"`), "the G's path is the favicon's");
  for (const stop of ["#4641ff", "#f055dd", "#ff5600", "#ffc002"]) assert.ok(shell.includes(stop));
});
