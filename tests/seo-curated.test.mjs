// Hand-curated search metadata must reach the built pages. A merge that keeps a generator's source but takes the other
// side's built HTML (or the reverse) silently loses curated titles and whole pages; these checks fail loudly instead.
//   scripts/seo/term-serp.mjs   key-term titles and descriptions chosen from Search Console evidence
//   scripts/seo/page-serp.mjs   hand-written titles and descriptions for single pages
//   scripts/seo/pages.mjs, guides2.mjs   every comparison page the generator makes must exist
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { TERM_SERP } from "../scripts/seo/term-serp.mjs";
import { PAGE_SERP } from "../scripts/seo/page-serp.mjs";
import { COMPARE } from "../scripts/seo/pages.mjs";
import { ALTS } from "../scripts/seo/guides2.mjs";

const root = new URL("../", import.meta.url);
const read = (p) => (existsSync(new URL(p, root)) ? readFileSync(new URL(p, root), "utf8") : null);
const unesc = (s) => String(s ?? "").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const titleOf = (html) => unesc(html.match(/<title>([^<]*)<\/title>/)?.[1]);
const descOf = (html) => unesc(html.match(/<meta name="description" content="([^"]*)"/)?.[1]);

test("every curated key-term title and description is on its built page", () => {
  const off = [];
  for (const [slug, s] of Object.entries(TERM_SERP)) {
    const html = read(`terms/${slug}/index.html`);
    if (html === null) { off.push(`terms/${slug}/: not built`); continue; }
    if (s.title && titleOf(html) !== s.title) off.push(`terms/${slug}/ title "${titleOf(html)}" should be "${s.title}"`);
    if (s.desc && descOf(html) !== s.desc) off.push(`terms/${slug}/ description differs from term-serp.mjs`);
  }
  assert.deepEqual(off, [], `${off.length} curated term page(s) out of step; run node scripts/build-seo.mjs`);
});

test("every hand-written page snippet is on its built page", () => {
  const off = [];
  for (const [p, s] of Object.entries(PAGE_SERP)) {
    const html = read(p);
    if (html === null) { off.push(`${p}: not built`); continue; }
    if (s.title && titleOf(html) !== s.title) off.push(`${p} title "${titleOf(html)}" should be "${s.title}"`);
    if (s.desc && descOf(html) !== s.desc) off.push(`${p} description differs from page-serp.mjs`);
  }
  assert.deepEqual(off, [], `${off.length} page snippet(s) out of step; run node scripts/build-seo.mjs`);
});

test("every comparison page in the generator is built, and every built one is in the generator", () => {
  const made = new Set([...COMPARE, ...ALTS].map((c) => c.slug));
  const built = readdirSync(new URL("compare/", root), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
  assert.deepEqual([...made].filter((s) => !built.includes(s)), [], "comparison pages missing from compare/");
  assert.deepEqual(built.filter((s) => !made.has(s)), [], "comparison pages on disk with no source in scripts/seo/ (lost in a merge?)");
});

test("no topic page title has two colons ('Unit: Part: Revision Notes')", () => {
  const off = [];
  for (const c of readdirSync(new URL("topics/", root), { withFileTypes: true }).filter((e) => e.isDirectory())) {
    for (const u of readdirSync(new URL(`topics/${c.name}/`, root), { withFileTypes: true }).filter((e) => e.isDirectory())) {
      const html = read(`topics/${c.name}/${u.name}/index.html`);
      if (html && (titleOf(html).match(/: /g) || []).length > 1) off.push(`topics/${c.name}/${u.name}/: ${titleOf(html)}`);
    }
  }
  assert.deepEqual(off, [], `${off.length} topic title(s) with two colons`);
});
