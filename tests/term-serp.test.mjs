// Search-result overrides for key terms (scripts/seo/term-serp.mjs): fit Google's limits, carry no markup, and lead
// with a subject the page really has.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { TERM_SERP } from "../scripts/seo/term-serp.mjs";

test("term SERP overrides: lengths, safe text, real pages and real lead subjects", () => {
  const titles = new Set();
  for (const [slug, x] of Object.entries(TERM_SERP)) {
    const f = new URL(`../terms/${slug}/index.html`, import.meta.url);
    assert.ok(existsSync(f), `${slug}: page exists`);
    assert.ok(x.title.length <= 60, `${slug}: title ${x.title.length}`);
    assert.ok(x.desc.length >= 70 && x.desc.length <= 155, `${slug}: description ${x.desc.length}`);
    assert.doesNotMatch(x.title + x.desc, /[<>&]/);
    assert.ok(!titles.has(x.title)); titles.add(x.title);
    const html = readFileSync(f, "utf8");
    assert.ok(html.includes(`<title>${x.title.replace(/'/g, "&#39;")}`) || html.includes(`<title>${x.title}`), `${slug}: built with its title`);
    if (x.first) assert.match(html, new RegExp(`in ${x.first.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`), `${slug}: has ${x.first}`);
  }
});
