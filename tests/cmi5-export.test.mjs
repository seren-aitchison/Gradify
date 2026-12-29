// The "Flashcards to cmi5" tool (assets/cmi5-export.js, tools/flashcards-to-cmi5/): the course structure, the package,
// and the lesson run in jsdom against a fake LMS and learning record store.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { cmi5Xml, buildCmi5 } from "../assets/cmi5-export.js";

const DECK = [["Q1", "A1"], ["Q2", "A2"], ["Q3", "A3"], ["Q4", "A4"]];
const ACTOR = JSON.stringify({ objectType: "Agent", account: { homePage: "https://lms.example", name: "s1" } });
const tick = (ms = 20) => new Promise((r) => setTimeout(r, ms));

test("cmi5.xml names one course and one unit with the mastery score as a fraction", () => {
  const x = cmi5Xml({ title: "Cells & <b>", pass: 70 });
  assert.match(x, /<courseStructure xmlns="https:\/\/w3id\.org\/xapi\/profiles\/cmi5\/v1\/CourseStructure\.xsd">/);
  assert.match(x, /moveOn="Completed" masteryScore="0\.70"/);
  assert.match(x, /Cells &amp; &lt;b&gt;/); assert.ok(!x.includes("<b>"));
  assert.match(x, /<url>index\.html<\/url>/);
});

test("buildCmi5 makes cmi5.xml and index.html, and needs two cards", () => {
  const p = buildCmi5({ title: "GCSE Biology", cards: DECK, pass: 60 });
  assert.deepEqual(p.files.map((f) => f.name), ["cmi5.xml", "index.html"]);
  assert.equal(p.filename, "gcse-biology-cmi5.zip");
  assert.equal(p.zip[0], 0x50); assert.equal(p.zip[1], 0x4b);
  assert.throws(() => buildCmi5({ cards: [["a", "b"]] }), /at least two/);
});

// launch the lesson the way an LMS does and record every request it makes
async function launch({ withParams = true, tokenOk = true } = {}) {
  const html = buildCmi5({ cards: DECK, pass: 70 }).files[1].data, calls = [];
  const url = "https://lesson.example/index.html" + (withParams ? `?endpoint=${encodeURIComponent("https://lrs.example/xapi/")}&fetch=${encodeURIComponent("https://lms.example/fetch/1")}&actor=${encodeURIComponent(ACTOR)}&registration=reg-1&activityId=${encodeURIComponent("https://getgradify.com/cmi5/x/au-1")}` : "");
  const dom = new JSDOM(html, { url, runScripts: "dangerously", beforeParse(w) {
    w.fetch = (u, o = {}) => {
      calls.push({ url: String(u), method: o.method || "GET", headers: o.headers, body: o.body && JSON.parse(o.body) });
      if (String(u).includes("/fetch/")) return Promise.resolve(tokenOk ? { ok: true, json: async () => ({ "auth-token": "dG9r" }) } : { ok: false, json: async () => ({}) });
      if (String(u).includes("LMS.LaunchData")) return Promise.resolve({ ok: true, json: async () => ({ contextTemplate: { extensions: { "https://w3id.org/xapi/cmi5/context/extensions/sessionid": "sess-9" } } }) });
      return Promise.resolve({ ok: true, json: async () => ({}) });
    };
  } });
  await tick();
  const d = dom.window.document, click = (id) => d.getElementById(id).click();
  return { dom, d, calls, click, stmts: () => calls.filter((c) => c.url.endsWith("/statements")).map((c) => c.body) };
}

test("launched by an LMS: fetches a token, then sends initialized, passed, completed, terminated", async () => {
  const L = await launch();
  assert.equal(L.calls[0].url, "https://lms.example/fetch/1"); assert.equal(L.calls[0].method, "POST");
  for (let i = 0; i < 3; i++) { L.click("reveal"); L.click("knew"); }
  L.click("reveal"); L.click("not");
  await tick();
  L.dom.window.dispatchEvent(new L.dom.window.Event("pagehide"));
  await tick();
  const s = L.stmts();
  assert.deepEqual(s.map((x) => x.verb.id.split("/").pop()), ["initialized", "passed", "completed", "terminated"]);
  const passed = s[1];
  assert.equal(passed.result.score.scaled, 0.75); assert.equal(passed.result.success, true);
  assert.equal(passed.context.registration, "reg-1");
  assert.equal(passed.context.extensions["https://w3id.org/xapi/cmi5/context/extensions/sessionid"], "sess-9");
  assert.equal(passed.object.id, "https://getgradify.com/cmi5/x/au-1");
  assert.equal(passed.actor.account.name, "s1");
  const post = L.calls.find((c) => c.url === "https://lrs.example/xapi/statements");
  assert.equal(post.headers.Authorization, "Basic dG9r"); assert.equal(post.headers["X-Experience-API-Version"], "1.0.3");
  assert.ok(s.every((x) => /^[0-9a-f-]{36}$/.test(x.id)), "statement ids are UUIDs");
});

test("a failed first try sends failed with success false, and a retry sends nothing more", async () => {
  const L = await launch();
  for (let i = 0; i < 4; i++) { L.click("reveal"); L.click("not"); }
  await tick();
  L.click("again"); L.click("reveal"); L.click("knew"); L.click("reveal"); L.click("knew"); L.click("reveal"); L.click("knew"); L.click("reveal"); L.click("knew");
  await tick();
  const v = L.stmts().filter((x) => /passed|failed/.test(x.verb.id));
  assert.equal(v.length, 1); assert.match(v[0].verb.id, /failed$/); assert.equal(v[0].result.success, false); assert.equal(v[0].result.score.scaled, 0);
});

test("without launch values the lesson still works and sends nothing", async () => {
  const L = await launch({ withParams: false });
  L.click("reveal"); L.click("knew");
  assert.equal(L.calls.length, 0);
  assert.equal(L.d.getElementById("count").textContent, "Card 2 of 4");
});

test("if the token can't be fetched the lesson keeps working and sends nothing", async () => {
  const L = await launch({ tokenOk: false });
  for (let i = 0; i < 4; i++) { L.click("reveal"); L.click("knew"); }
  await tick();
  assert.equal(L.stmts().length, 0);
  assert.equal(L.d.getElementById("score").textContent, "100%");
});

test("the tool page is published and in the tools sitemap", () => {
  const page = readFileSync(new URL("../tools/flashcards-to-cmi5/index.html", import.meta.url), "utf8");
  assert.match(page, /data-mod="cmi5-export"/); assert.match(page, /data-cmi5-download/);
  assert.ok(readFileSync(new URL("../sitemaps/tools.xml", import.meta.url), "utf8").includes("/tools/flashcards-to-cmi5/"));
});
