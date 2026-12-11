import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { ws5Pages, WS5_SUBJECTS } from "../scripts/seo/ws5.mjs";

const { exams } = JSON.parse(readFileSync("data/subjects/exams-2027.json", "utf8"));

test("every board on a hub has its 2027 papers, all in the summer series", () => {
  for (const [slug, s] of Object.entries(WS5_SUBJECTS)) for (const lv of ["gcse", "alevel"]) for (const b of s[lv].boards) {
    const rows = exams[b.board]?.[b.code];
    assert.ok(rows?.length >= 2, `${slug} ${lv} ${b.board} ${b.code}`);
    for (const [paper, date, sess, len] of rows) { assert.ok(paper, `${b.code} paper`); assert.match(date, /^2027-0[56]-\d\d$/); assert.match(sess, /^(am|pm)$/); assert.match(len, /^\d+h( \d+m)?$|^\d+m$/); }
  }
});

test("hub pages fit search limits, link real topic pages and never claim a board", () => {
  for (const p of ws5Pages()) {
    assert.ok(p.title.length <= 60, p.title);
    assert.ok(p.description.length <= 155, p.description);
    for (const [, href] of p.body.matchAll(/href="(\/topics\/[^"]+)"/g)) assert.ok(existsSync(`${href.slice(1)}index.html`), href);
    assert.doesNotMatch(p.body, /covers the (AQA|Edexcel|OCR)|mapped to (AQA|Edexcel|OCR)/);
  }
});
