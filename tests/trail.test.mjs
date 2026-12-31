// The trail (kit/ui/trail.js) and the pages that answer your hand (kit/ui/play.js): their logic, and that every page
// loads them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { nearby, shortHead } from "../kit/ui/trail.js";
import { HUES, CARDS } from "../kit/ui/play.js";

const O = "https://getgradify.com";

test("the pages beside this one: one level under the parent, not this page, each once", () => {
  const links = [
    { href: `${O}/topics/maths/u02/`, label: "Algebra" },
    { href: `${O}/topics/maths/u01/`, label: "Number and Arithmetic" },
    { href: `${O}/topics/maths/u02/#cards`, label: "Algebra again" },
    { href: `${O}/topics/maths/u02/x/`, label: "Too deep" },
    { href: `${O}/topics/biology/`, label: "Elsewhere" },
    { href: `${O}/topics/maths/`, label: "The parent itself" },
    { href: `${O}/topics/maths/u03/`, label: "  Geometry \n and  measures " },
  ];
  const out = nearby(links, `${O}/topics/maths/u01/`, `${O}/topics/maths/`);
  assert.deepEqual(out.map((l) => l.label), ["Algebra", "Geometry and measures"]);
  assert.deepEqual(nearby(links, `${O}/topics/maths/u01/`, `${O}/topics/maths/`, 1).length, 1);
  assert.deepEqual(nearby(links, `${O}/x/`, ""), []);
});

test("section headings are short in the trail: the page's name and the tail after a colon taken out", () => {
  const p = "Number and Arithmetic";
  assert.equal(shortHead("Number and Arithmetic mind map", p), "Mind map");
  assert.equal(shortHead("Quick quiz: test yourself on Number and Arithmetic", p), "Quick quiz");
  assert.equal(shortHead("Common mistakes in Number and Arithmetic", p), "Common mistakes");
  assert.equal(shortHead("How confident are you on Number and Arithmetic?", p), "How confident are you?");
  assert.equal(shortHead("Number and Arithmetic: questions students ask", p), "Questions students ask");
  assert.equal(shortHead("The exam boards and regulators, by nation", "Exam boards"), "The exam boards and regulators, by…", "a name mid-heading stays");
  assert.equal(shortHead("Key terms and formulas at a glance", p), "Key terms and formulas at a glance");
  assert.ok(shortHead("A very long heading that goes on and on well past where any bar has room", p).length <= 36);
});

test("every page loads the trail and the card behaviour, and the CSP and offline lists know them", () => {
  const boot = readFileSync(new URL("../kit/core/theme-boot.js", import.meta.url), "utf8");
  assert.match(boot, /ui\/trail\.js/);
  assert.match(boot, /ui\/play\.js/);
  for (const f of ["../scripts/csp-eval.mjs", "../sw.js"]) {
    const t = readFileSync(new URL(f, import.meta.url), "utf8");
    assert.match(t, /kit\/ui\/trail\.js/, f);
    assert.match(t, /kit\/ui\/play\.js/, f);
  }
});

test("section hues are distinct colours, and the card list is a valid list of selectors", () => {
  assert.equal(new Set(HUES).size, HUES.length);
  for (const h of HUES) assert.match(h, /^#[0-9a-f]{6}$/);
  for (const s of CARDS.split(", ")) assert.ok(s.trim() && !/[{};]/.test(s), s);
});

test("the header's subject list is read from the Subjects page: each subject with its course, by group", async () => {
  const { JSDOM } = await import("jsdom");
  const { subjectGroups } = await import("../kit/ui/jump.js");
  const html = readFileSync(new URL("../subjects/index.html", import.meta.url), "utf8");
  const groups = subjectGroups(new JSDOM(html).window.document);
  assert.ok(groups.length >= 4, "groups");
  const all = groups.flatMap((g) => g.items);
  assert.ok(all.length >= 20, "subjects");
  const maths = all.find((s) => s.href === "/topics/maths/");
  assert.ok(maths && maths.name === "Mathematics" && /course/.test(maths.course || ""), JSON.stringify(maths));
  for (const s of all) assert.match(s.href, /^\/topics\/[a-z0-9-]+\/$/);
  assert.ok(!groups.some((g) => /flashcards/i.test(g.group)), "the sign-up box is not a group");
});

test("long lists fold on every free page: limits leave something to show, fewer on a phone", async () => {
  const { FOLDS } = await import("../kit/ui/play.js");
  for (const [sel, wide, narrow] of FOLDS) {
    assert.ok(typeof sel === "string" && sel.length, sel);
    assert.ok(wide >= 4 && narrow >= 2 && narrow <= wide, sel);
  }
});

test("the header loads the subject list, and the CSP and offline lists know it", () => {
  assert.match(readFileSync(new URL("../kit/core/hubnav.js", import.meta.url), "utf8"), /ui\/jump\.js/);
  for (const f of ["../scripts/csp-eval.mjs", "../sw.js"]) assert.match(readFileSync(new URL(f, import.meta.url), "utf8"), /kit\/ui\/jump\.js/, f);
});

test("tables stack on a phone: the card behaviour exports the helper and its styles", async () => {
  const src = readFileSync(new URL("../kit/ui/play.js", import.meta.url), "utf8");
  assert.match(src, /export function stackTables/);
  assert.match(src, /\.gp-stack td\[data-label\]::before\{content:attr\(data-label\)/);
});

test("subject sites offer every other subject: the header loads the switch, and the phone menu doesn't flatten it", () => {
  assert.match(readFileSync(new URL("../kit/core/subheader.js", import.meta.url), "utf8"), /mountSwitch/);
  assert.match(readFileSync(new URL("../kit/ui/jump.js", import.meta.url), "utf8"), /export function mountSwitch/);
  assert.match(readFileSync(new URL("../kit/core/subnav.js", import.meta.url), "utf8"), /closest\("\.gj-m"\)/);
});

test("every subject site has an icon set (its own or a borrowed one), so no page asks for a missing file", async () => {
  const { existsSync, readdirSync } = await import("node:fs");
  const { ICON_ALIAS } = await import("../kit/core/glass-icons.js");
  const root = new URL("../", import.meta.url);
  for (const d of readdirSync(root).filter((f) => /^[a-z]+gradify$/.test(f) && existsSync(new URL(`${f}/index.html`, root)))) {
    assert.ok(existsSync(new URL(`kit/icons3d/${ICON_ALIAS[d] || d}.js`, root)), d);
  }
});

test("the pages people are sent to share Gradify's header", () => {
  for (const f of ["pack.html", "proof.html", "verify.html", "household.html", "institution.html", "community-policy.html"]) {
    const html = readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
    assert.match(html, /<header class="bar glass hub-bar">/, f);
    assert.doesNotMatch(html, /<header class="top">/, f);
  }
});

test("an answer option's text is one inline run, so powers (10<sup>-23</sup>) stay in the line", () => {
  assert.match(readFileSync(new URL("../kit/assess/types.js", import.meta.url), "utf8"), /aria-pressed="false"><span class="aq-ot">\$\{inline\(o\.text\)\}<\/span><\/button>/);
});

test("quizzes and study sessions are focus screens: the chrome folds away while a question is on screen", () => {
  const app = readFileSync(new URL("../kit/app/app.css", import.meta.url), "utf8"), course = readFileSync(new URL("../kit/styles/course.css", import.meta.url), "utf8");
  assert.match(app, /:root:has\(\.study-session\) :is\(\.tabbar, \.cbar,/, "both bottom bars fold away, so nothing covers the answers");
  assert.match(app, /:root:has\(\.study-session\) \.app-bar \{ position: sticky/, "the top bar stays while cards are on screen");
  assert.match(course, /\.co:has\(:is\(\.co-quiz, \.co-revsess\)\) :is\(\.co-head, \.co-notice, \.co-tabs, \.co-side/);
});

test("phones: the footer's groups are swipe rows, and the long-page folds are loaded", async () => {
  assert.match(readFileSync(new URL("../kit/styles/base.css", import.meta.url), "utf8"), /\.hub-foot-why \{ display: none; \}/);
  const m = await import("../kit/ui/play.js");
  for (const f of ["foldIntro", "foldCards", "foldOverview"]) assert.equal(typeof m[f], "function", f);
  const src = readFileSync(new URL("../kit/ui/play.js", import.meta.url), "utf8");
  assert.ok(src.indexOf("stackTables(doc);") < src.indexOf("foldLong(doc);\n"), "tables stack before they fold");
});

test("a subject in the header's list opens its course; its notes are beside it", () => {
  const src = readFileSync(new URL("../kit/ui/jump.js", import.meta.url), "utf8");
  assert.match(src, /href="\$\{esc\(s\.course \|\| s\.href\)\}"/);
});

test("phones: the menu opens on its subject list, and topic pages drop repeats and stack less", () => {
  const jump = readFileSync(new URL("../kit/ui/jump.js", import.meta.url), "utf8");
  assert.match(jump, /foldOut\("Subjects", true\)/);
  const seo = readFileSync(new URL("../assets/seo.css", import.meta.url), "utf8");
  assert.match(seo, /main\.seo:has\(\.glance\) :is\(#key-terms, #key-terms \+ dl\) \{ display: none; \}/);
  assert.match(seo, /\.core-rule\.gp-dup \{ display: none; \}/);
  assert.ok(!seo.includes("#60-second"), "an id selector cannot start with a digit");
  const play = readFileSync(new URL("../kit/ui/play.js", import.meta.url), "utf8");
  assert.match(play, /overflowX === "auto"\) continue;/);
});

test("subject illustrations: every subject drawing is full colour, with ids unique to each copy", async () => {
  const { subjectArt, SUBJECT_ART } = await import("../kit/ui/subject-art.js");
  const { heroArt, subjectOf } = await import("../kit/ui/art.js");
  assert.ok(SUBJECT_ART.length >= 20);
  for (const k of SUBJECT_ART) {
    const a = subjectArt(k), b = subjectArt(k);
    assert.ok(a.length > 400, k);
    const ids = (x) => [...x.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    for (const id of ids(a)) { assert.ok(!ids(b).includes(id), `${k}: ${id} repeats`); assert.ok(/-[VGRB]$/.test(id) || a.includes(`url(#${id})`), `${k}: ${id} unused`); }
    for (const m of a.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids(a).includes(m[1]), `${k}: ${m[1]} missing`);
  }
  assert.match(heroArt("MedGradify Medicine"), /class="g-art g-hero-art g-sart"/);
  assert.equal(subjectOf("MedGradify Medicine"), "medicine");
  assert.doesNotMatch(heroArt("streak"), /g-sart/);
});

test("subject sites open Other subjects; runs of small sections fold on a phone", async () => {
  assert.match(readFileSync(new URL("../kit/ui/jump.js", import.meta.url), "utf8"), /foldOut\("Other subjects", true\)/);
  assert.equal(typeof (await import("../kit/ui/play.js")).foldRuns, "function");
});
