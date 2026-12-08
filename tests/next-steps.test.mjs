// Contextual next steps on the search pages (page({ cta }) in scripts/seo/shell.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ws11Pages, PRACTICE } from "../scripts/seo/ws11.mjs";
import { ws10Pages } from "../scripts/seo/ws10.mjs";
import { ws6Pages } from "../scripts/seo/ws6.mjs";
import { ws13Pages } from "../scripts/seo/ws13.mjs";
import { page, nextStep } from "../scripts/seo/shell.mjs";

const AP = JSON.parse(readFileSync(new URL("../data/subjects/ap-2027.json", import.meta.url), "utf8"));
const FREE_PRACTICE = /^\/(times-tables|ks2|worksheets|reference\/multiplication-chart)\//;

test("children's pages only point at more free practice: no app, no account, no sign-up", () => {
  const pages = ws11Pages();
  assert.equal(pages.length, Object.keys(PRACTICE).length);
  for (const p of pages) {
    assert.ok(p.cta, `${p.path} has its own next step`);
    for (const a of p.cta.actions) assert.match(a.href, FREE_PRACTICE, `${p.path} → ${a.href}`);
    const html = page(p).match(/<main[\s\S]*<\/main>/)[0]; // the page itself; the site header keeps its usual Sign in link
    assert.doesNotMatch(html, /app\.html|sign[ -]?up for (a|an|your)|create an account|Try it with your notes/i, p.path);
  }
  const chart = page({ path: "x.html", title: "x", description: "x", body: "", cta: { title: "t", why: "w", actions: [{ label: "a", href: "/times-tables/" }] } });
  assert.match(chart, /<aside class="g-action cta-box/);
});

test("each AP course page opens the countdown with its own 2027 exam date", () => {
  const courses = Object.values(AP.courses);
  for (const p of ws10Pages().filter((x) => /^ap\/[a-z0-9-]+\/index\.html$/.test(x.path) && x.path !== "ap/score-calculator/index.html")) {
    const href = p.cta.actions[0].href, date = new URL(href, "https://getgradify.com").searchParams.get("date");
    assert.ok(courses.some((c) => c.date === date), `${p.path}: ${date}`);
    assert.match(page(p), new RegExp(`/tools/exam-countdown/\\?date=${date}&amp;label=AP%20`));
  }
});

test("formula sheets, results-season pages and test prep have their own next steps", () => {
  for (const p of ws6Pages()) assert.equal(p.cta.actions[0].href, "/pdf-to-flashcards/", p.path);
  const by = Object.fromEntries(ws13Pages().map((p) => [p.path, p.cta.actions.map((a) => a.href)]));
  assert.deepEqual(by["a-level/results-day/index.html"], ["/a-level/clearing/", "/tools/ucas-points-calculator/"]);
  assert.deepEqual(by["a-level/clearing/index.html"], ["/tools/ucas-points-calculator/", "/a-level/results-day/"]);
  for (const p of ws10Pages().filter((x) => x.path.startsWith("test-prep/") && x.path !== "test-prep/index.html")) assert.match(p.cta.actions[0].href, /^\/tools\/exam-countdown\/\?label=/);
});

test("a page's next step is escaped like the default box", () => {
  const html = nextStep({ title: "A < B", why: "x & y", actions: [{ label: "Go", href: "/a/?x=1&y=2" }] });
  assert.match(html, /A &lt; B/); assert.match(html, /x &amp; y/); assert.match(html, /href="\/a\/\?x=1&amp;y=2"/);
});
