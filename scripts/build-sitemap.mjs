// sitemap.xml is a sitemap index; each section has its own file in sitemaps/, so Search Console reports indexing per
// section (are the topic pages being indexed? the key terms?).
// sitemap.xml for search engines: the homepage, the privacy and terms pages and every page of each live or beta site
// (kit/core/sites.js status). Coming-soon sites stay out until they have content worth finding.
//   node scripts/build-sitemap.mjs     writes sitemap.xml (tests/launch.test.mjs checks it's up to date)
import { readdir, readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { SITES, slugOf } from "../kit/core/site.js";
import { SEO_FOLDERS, SEO_SUBSITE_FILES } from "./seo/folders.mjs";

const root = new URL("../", import.meta.url), ORIGIN = "https://getgradify.com";
// tool pages every site shares; the copies on getgradify.com itself are the ones to index. (Each site's 3d.html is
// its own page, the body, the athlete, the cell, so those are indexed.)
const SHARED = new Set(["app.html", "lifeos.html", "map.html"]);

async function pagesIn(dir) {
  const out = [];
  for (const e of await readdir(new URL(dir, root), { withFileTypes: true }).catch(() => [])) {
    if (e.isDirectory()) out.push(...(await pagesIn(`${dir}${e.name}/`)));
    else if (e.name.endsWith(".html") && !SHARED.has(e.name)) out.push(`${dir}${e.name}`);
  }
  // pages that ask not to be indexed (thin generated pages, widgets), and pages that only redirect elsewhere
  // (http-equiv="refresh", like medgradify/anatomy.html → 3d.html), stay out of the sitemap
  const keep = [];
  for (const p of out) { const h = await readFile(new URL(p, root), "utf8"); if (!/<meta name="robots" content="noindex/.test(h) && !/http-equiv="refresh"/i.test(h)) keep.push(p); }
  return keep;
}

export async function sitemapUrls() {
  const urls = ["", "app.html", "explore.html", "journey.html", "pricing.html", "about.html", "ambassadors.html", "teachers.html", "employers.html", "accessibility.html", "site-map.html", "privacy.html", "terms.html", "quality.html", "universe/", "universe/molecules/", "universe/graph/", "universe/waves/"];
  for (const s of SITES.filter((x) => x.built && ["live", "beta"].includes(x.status))) urls.push(...(await pagesIn(`${slugOf(s)}/`)).sort());
  // the search pages (scripts/build-seo.mjs), apart from the countdown widget other sites embed (noindex)
  for (const f of SEO_FOLDERS) urls.push(...(await pagesIn(`${f}/`)).filter((p) => !p.endsWith("/embed.html")).sort());
  for (const p of SEO_SUBSITE_FILES) if (p.endsWith(".html") && !urls.includes(p)) urls.push(p);
  return urls.map((u) => `${ORIGIN}/${u.replace(/(^|\/)index\.html$/, "$1")}`);
}

// A page's lastmod: the date it says it was last changed (its article:modified_time, which the visible "Last updated"
// date matches); otherwise the day of the last commit that changed what the page says: its text, without the scripts,
// styles, header, navigation and footer every page shares, so rebuilding all pages for a new footer link doesn't make
// them all look new (today, if what it says has changed and isn't committed yet). Where the history is cut short
// (a shallow clone, as CI checks out) git can't say when, so the date already in the sitemap is kept; with neither,
// no lastmod rather than a guessed date.
export const pageText = (html) => html
  .replace(/<(script|style|header|nav|footer|noscript|template)\b[\s\S]*?<\/\1>/gi, " ").replace(/<head\b[\s\S]*?<\/head>/i, " ")
  .replace(/<[^>]+>/g, " ").replace(/&nbsp;|\s+/g, " ").trim();
export function gitDates(paths, dir = root.pathname) {
  const dates = new Map(), want = new Set(paths);
  const git = (args, input) => execFileSync("git", args, { cwd: dir, input, maxBuffer: 1 << 30, stdio: ["pipe", "pipe", "ignore"] });
  try {
    // the oldest commits of a shallow clone show every file as added there: those dates aren't real
    const cut = new Set(existsSync(join(dir, ".git/shallow")) ? readFileSync(join(dir, ".git/shallow"), "utf8").split(/\s+/).filter(Boolean) : []);
    // each page's versions, newest first: [day, blob, from a cut commit]
    const versions = new Map();
    let at = null;
    for (const line of git(["log", "--format=%x00%H %cI", "--raw", "--no-abbrev", "--no-renames", "HEAD"]).toString().split("\n")) {
      if (line.startsWith("\0")) { const [h, when] = line.slice(1).split(" "); at = [when.slice(0, 10), cut.has(h)]; continue; }
      const m = line.match(/^:\d+ \d+ \w+ (\w+) (\w)\t(.+)$/);
      if (!m || !want.has(m[3]) || m[2] === "D") continue;
      if (!versions.has(m[3])) versions.set(m[3], []);
      versions.get(m[3]).push([at[0], m[1], at[1]]);
    }
    const blobs = (shas) => {   // their contents, read in one go
      const out = new Map(), buf = git(["cat-file", "--batch"], shas.join("\n") + "\n");
      for (let i = 0; i < buf.length;) {
        const nl = buf.indexOf(10, i), [sha, , size] = buf.subarray(i, nl).toString().split(" ");
        out.set(sha, buf.subarray(nl + 1, nl + 1 + Number(size)).toString()); i = nl + 2 + Number(size);
      }
      return out;
    };
    // what each page says now (on disk) against its last commit: changed and not committed is today
    const today = new Date().toISOString().slice(0, 10), text = new Map(), open = [];
    const head = blobs(paths.filter((p) => versions.has(p)).map((p) => versions.get(p)[0][1]));
    for (const p of want) {
      const v = versions.get(p), now = existsSync(join(dir, p)) ? pageText(readFileSync(join(dir, p), "utf8")) : null;
      if (!v) { if (now !== null) dates.set(p, today); continue; }   // never committed
      text.set(p, pageText(head.get(v[0][1])));
      if (now !== null && now !== text.get(p)) dates.set(p, today); else open.push(p);
    }
    // then back through each page's history, a version a round, to the newest version that said something new
    for (let k = 1; open.length; k++) {
      const older = blobs(open.filter((p) => versions.get(p)[k]).map((p) => versions.get(p)[k][1]));
      for (const p of open.splice(0)) {
        const v = versions.get(p), [day, , cutHere] = v[k - 1];
        if (!v[k]) { if (!cutHere) dates.set(p, day); continue; }   // the first version: added that day (unknown at a cut)
        const t = pageText(older.get(v[k][1]));
        if (t !== text.get(p)) { if (!cutHere) dates.set(p, day); continue; }
        text.set(p, t); open.push(p);
      }
    }
  } catch { /* no git here: every date is unknown, so the sitemap's own are kept */ }
  return dates;
}
let git = null, published = null;
async function lastmod(u) {
  let p = u.replace(`${ORIGIN}/`, ""); if (p === "" || p.endsWith("/")) p += "index.html";
  const html = await readFile(new URL(p, root), "utf8").catch(() => "");
  const said = html.match(/<meta property="article:modified_time" content="(\d{4}-\d{2}(?:-\d{2})?)/)?.[1];
  if (said) return said;
  if (git?.has(p)) return git.get(p);
  published ||= await publishedDates();
  return published.get(u) || null;
}
/** the lastmod dates in the sitemaps as they are now, by URL */
async function publishedDates() {
  const out = new Map();
  for (const f of await readdir(new URL("sitemaps/", root)).catch(() => [])) {
    for (const m of (await readFile(new URL(`sitemaps/${f}`, root), "utf8")).matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)) out.set(m[1], m[2]);
  }
  return out;
}
/** which section's sitemap a URL belongs in */
export function sectionOf(u) {
  const f = u.replace(`${ORIGIN}/`, "").split("/")[0];
  if (/^[a-z]+gradify$/.test(f)) return "sites";
  if (["topics", "terms", "tools", "questions", "exam-traps", "lessons"].includes(f)) return f === "exam-traps" ? "questions" : f;
  if (["pdf-to-flashcards", "lecture-notes-to-mind-map", "notes-to-cheat-sheet", "youtube-to-flashcards", "notes-to-study-chant", "notes-to-flashcards", "powerpoint-to-flashcards", "study-guide-maker"].includes(f)) return "tools";
  if (f === "study-plan") return "study-plans";
  if (f === "features") return "features";
  if (["guides", "vs", "checklists", "compare", "glossary", "templates", "research", "exam-boards", "exam-prep", "subjects", "revision", "library", "changelog", "what-is-a-good-gpa", "how-to-take-notes", "harvard-referencing", "gcse", "a-level", "set-texts", "poems", "reference", "how-to-memorise", "how-to-revise", "ap", "test-prep", "times-tables", "ks2", "worksheets"].includes(f)) return "guides";
  return "pages";
}
export const SECTIONS = ["pages", "sites", "features", "tools", "topics", "lessons", "terms", "guides", "questions", "study-plans"];
/** { "sitemap.xml": the index, "sitemaps/<section>.xml": … } */
export async function sitemapFiles() {
  const urls = await sitemapUrls(), out = {};
  await dateFromGit(urls);
  for (const s of SECTIONS) {
    const mine = urls.filter((u) => sectionOf(u) === s); if (!mine.length) continue;
    out[`sitemaps/${s}.xml`] = await urlset(mine);
  }
  out["sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(out).map((f) => `  <sitemap><loc>${ORIGIN}/${f}</loc></sitemap>`).join("\n")}
</sitemapindex>
`;
  return out;
}
export const sitemapXml = async () => (await sitemapFiles())["sitemap.xml"];
// the pages that don't say their own date, dated from git all at once
async function dateFromGit(urls) {
  const paths = [];
  for (const u of urls) {
    let p = u.replace(`${ORIGIN}/`, ""); if (p === "" || p.endsWith("/")) p += "index.html";
    if (!/<meta property="article:modified_time"/.test(await readFile(new URL(p, root), "utf8").catch(() => ""))) paths.push(p);
  }
  git = gitDates(paths);
}
async function urlset(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${(await Promise.all(urls.map(async (u) => { const d = await lastmod(u); return `  <url><loc>${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`; }))).join("\n")}
</urlset>
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const files = await sitemapFiles();
  await rm(new URL("sitemaps/", root), { recursive: true, force: true }); await mkdir(new URL("sitemaps/", root), { recursive: true });
  for (const [f, xml] of Object.entries(files)) await writeFile(new URL(f, root), xml);
  console.log(`sitemap.xml: an index of ${Object.keys(files).length - 1} section sitemaps, ${(await sitemapUrls()).length} pages`);
}
