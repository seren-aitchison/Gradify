#!/usr/bin/env node
// Builds the public library's pages into an assembled site (docs/LIBRARY.md): reads the approved packs from Supabase
// with the public (anon) key, which row-level security limits to library_published, then writes
//   <site>/library/index.html          every approved pack, by subject
//   <site>/library/<slug>/index.html   one page per pack
//   <site>/sitemaps/library.xml         and a line for it in <site>/sitemap.xml
// Run by the deploy (after scripts/build-site.mjs) and by the scheduled library refresh. If Supabase can't be reached
// it leaves the index and rules from the repository as they are and exits 0: the rest of the site still publishes.
//   node scripts/build-library.mjs <site-dir> [--from file.json]
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { page } from "./seo/shell.mjs";
import { libraryIndex, libraryPage } from "./seo/library-pages.mjs";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../gradify.config.js";

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
/** Only well-formed rows become pages (the database checks these too; this is a second line). Pure. */
export function usable(rows) {
  const seen = new Set();
  return (Array.isArray(rows) ? rows : []).filter((r) => r && SLUG.test(r.slug || "") && r.slug.length <= 80 && typeof r.title === "string" && Array.isArray(r.cards) && r.cards.length >= 5
    && r.cards.every((c) => Array.isArray(c) && typeof c[0] === "string" && typeof c[1] === "string") && !seen.has(r.slug) && seen.add(r.slug));
}
export async function fetchPublished(fetchImpl = fetch) {
  const r = await fetchImpl(`${SUPABASE_URL}/rest/v1/library_published?select=id,slug,title,subject,level,description,cards,published_at&order=published_at.desc&limit=5000`, { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } });
  if (!r.ok) throw new Error(`Supabase answered ${r.status}`);
  return r.json();
}
export async function buildLibrary(site, rows) {
  const list = usable(rows), today = new Date().toISOString().slice(0, 10);
  await mkdir(join(site, "library"), { recursive: true });
  await writeFile(join(site, "library/index.html"), page(libraryIndex(list, { built: today })));
  for (const r of list) {
    const spec = libraryPage(r, { supabaseUrl: SUPABASE_URL, anonKey: SUPABASE_ANON_KEY });
    await mkdir(join(site, `library/${r.slug}`), { recursive: true });
    await writeFile(join(site, spec.path), page(spec));
  }
  const urls = [["library/", today], ...list.map((r) => [`library/${r.slug}/`, String(r.published_at || today).slice(0, 10)])];
  await mkdir(join(site, "sitemaps"), { recursive: true });
  await writeFile(join(site, "sitemaps/library.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, d]) => `  <url><loc>https://getgradify.com/${u}</loc><lastmod>${d}</lastmod></url>`).join("\n")}\n</urlset>\n`);
  const idx = join(site, "sitemap.xml");
  try {
    const xml = await readFile(idx, "utf8");
    if (!xml.includes("sitemaps/library.xml")) await writeFile(idx, xml.replace("</sitemapindex>", `  <sitemap><loc>https://getgradify.com/sitemaps/library.xml</loc><lastmod>${today}</lastmod></sitemap>\n</sitemapindex>`));
  } catch { /* no sitemap index in this build */ }
  return list.length;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const site = process.argv[2], from = process.argv.indexOf("--from");
  if (!site) { console.error("Usage: node scripts/build-library.mjs <site-dir> [--from file.json]"); process.exit(2); }
  try {
    const rows = from > 0 ? JSON.parse(await readFile(process.argv[from + 1], "utf8")) : await fetchPublished();
    console.log(`Library: ${await buildLibrary(site, rows)} approved packs published.`);
  } catch (e) { console.warn(`::warning::Library pages not rebuilt (${e.message}); the repository's library index stays.`); }
}
