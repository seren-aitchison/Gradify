#!/usr/bin/env node
// Builds a catalogue of real OpenStax sections (book, chapter, section number, title, URL) from OpenStax's own book
// sources on GitHub, so drafted citations can only name sections that exist. The section URLs follow openstax.org's
// pattern: /books/<book>/pages/<chapter>-<section>-<title as a slug>.
//   git clone --depth 1 --filter=blob:none --sparse https://github.com/openstax/osbooks-university-physics-bundle up
//   (cd up && git sparse-checkout set --no-cone 'collections/*' 'modules/*/index.cnxml')   (and the same for others)
//   node scripts/content/openstax-catalogue.mjs <clone>…   → data/sources/openstax.json
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// the edition year each book's citation carries (the date checked against)
const YEAR = { "university-physics-volume-1": 2016, "university-physics-volume-2": 2016, "university-physics-volume-3": 2016, "college-physics-2e": 2022, "astronomy-2e": 2022 };
const slug = (s) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/<[^>]+>/g, "").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const out = [];
for (const dir of process.argv.slice(2)) {
  for (const f of readdirSync(join(dir, "collections"))) {
    const xml = readFileSync(join(dir, "collections", f), "utf8");
    const book = xml.match(/<md:slug>([^<]+)<\/md:slug>/)[1], bookTitle = xml.match(/<md:title>([^<]+)<\/md:title>/)[1];
    if (!YEAR[book]) continue;
    const title = (m) => { try { return readFileSync(join(dir, "modules", m, "index.cnxml"), "utf8").match(/<title>([\s\S]*?)<\/title>/)[1].replace(/\s+/g, " ").trim(); } catch { return null; } };
    // tokens in order: a subcollection's title opens it; modules inside one that holds modules make a chapter
    let ch = 0; const stack = [];
    for (const t of xml.matchAll(/<col:subcollection>\s*<md:title>([^<]+)<\/md:title>|<\/col:subcollection>|<col:module document="(m\d+)"\/>/g)) {
      if (t[1]) { stack.push({ title: t[1], n: 0, chapter: null }); continue; }
      if (t[0].startsWith("</")) { stack.pop(); continue; }
      const top = stack.at(-1); if (!top) continue;   // front matter
      if (top.chapter === null) top.chapter = ++ch;
      const name = title(t[2]); if (!name) continue;
      const sec = top.n++;   // the first module of a chapter is its introduction
      const page = sec === 0 ? `${top.chapter}-introduction` : `${top.chapter}-${sec}-${slug(name)}`;
      // a title with characters whose slug can't be predicted for certain (Cyrillic look-alikes, dashes, brackets) gets
      // no link: the citation still names the book, section and edition
      const sure = sec === 0 || !/[^A-Za-z0-9 ,'’:-]/.test(name);
      out.push({ id: `${book}:${top.chapter}.${sec}`, book: bookTitle, chapter: top.chapter, chapterTitle: top.title, section: sec ? `${top.chapter}.${sec}` : null, title: sec ? name : `Introduction to ${top.title}`, year: YEAR[book], ...(sure ? { url: `https://openstax.org/books/${book}/pages/${page}` } : {}) });
    }
  }
}
mkdirSync(new URL("../../data/sources/", import.meta.url), { recursive: true });
writeFileSync(new URL("../../data/sources/openstax.json", import.meta.url), `${JSON.stringify(out, null, 0).replace(/\},\{/g, "},\n{")}\n`);
console.log(`data/sources/openstax.json: ${out.length} sections from ${new Set(out.map((x) => x.book)).size} books`);
