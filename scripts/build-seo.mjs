// Gradify's search pages, all generated from scripts/seo/ so they share one shell (canonical URL, link previews,
// breadcrumbs, structured data, the hub header and footer) and stay consistent:
//   tools/                     free calculators (degree classification, final grade, weighted grade, GPA, exam countdown,
//                              spaced repetition schedule) and the countdown widget other sites can embed
//   pdf-to-flashcards/, lecture-notes-to-mind-map/, notes-to-cheat-sheet/     single-purpose landing pages
//   guides/                    the active recall pillar guide, its cluster, a tools comparison and seasonal guides
//   compare/                   Gradify vs Quizlet, vs Anki, Quizlet alternatives
//   glossary/                  learning-science terms (DefinedTerm)
//   templates/                 printable revision templates
//   topics/                    every unit of every live course, from its notes: lessons, key terms, sample flashcards
//   study-plan/                a week-by-week plan for every learning path
//   about.html, ambassadors.html, site-map.html, llms.txt
//   node scripts/build-seo.mjs           rewrite them all (stops instead of deleting a page; --prune allows it)
//   node scripts/build-seo.mjs --check   exit 1 if any is out of date (CI and tests/seo.test.mjs)
//   node scripts/build-seo.mjs --dry-run [--only lessons/biology/]   list the pages, titles and deletions that would change
//   node scripts/build-seo.mjs --only lessons/biology/,topics/biology/   rebuild one batch, deleting nothing
import { readFile, writeFile, mkdir, rm, readdir } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { dirname } from "node:path";
import { page, esc, related } from "./seo/shell.mjs";
import { toolPages, TOOLS, LANDINGS, landingPages } from "./seo/tools.mjs";
import { guidePages, GUIDES } from "./seo/guides.mjs";
import { comparePages, COMPARE, glossaryPages, TERMS, templatePages, TEMPLATES, aboutPages } from "./seo/pages.mjs";
import { programmaticPages, courses as courseData, examsByBoard } from "./seo/programmatic.mjs";
import { coursePageOutputs, coursePagePaths } from "./seo/coursepages.mjs";
import { lessonPages } from "./seo/lessons.mjs";
import { prerenderLesson } from "./seo/prerender-lesson.mjs";
import { TOOLS2, tools2Pages } from "./seo/tools2.mjs";
import { CHECKLISTS, checklistPages } from "./seo/checklists.mjs";
import { GUIDES2, GROUPS, VS, ALTS, guides2Pages } from "./seo/guides2.mjs";
import { hubPages, feedXml, CHANGES } from "./seo/hubs.mjs";
import { ws3Pages } from "./seo/ws3.mjs";
import { ws5Pages } from "./seo/ws5.mjs";
import { ws6Pages } from "./seo/ws6.mjs";
import { ws7Pages } from "./seo/ws7.mjs";
import { ws8Pages } from "./seo/ws8.mjs";
import { ws9Pages } from "./seo/ws9.mjs";
import { ws10Pages } from "./seo/ws10.mjs";
import { ws11Pages } from "./seo/ws11.mjs";
import { ws13Pages } from "./seo/ws13.mjs";
import { clusterPages } from "./seo/clusters.mjs";
import { libraryIndex, libraryRules } from "./seo/library-pages.mjs";
import { registry, applySeo } from "./seo/registry.mjs";
import { PAGE_SERP, applyPageSerp } from "./seo/page-serp.mjs";
import { applyAudience } from "./seo/audience.mjs";
import { featurePages, FEATURE_PAGES, FEATURE_MOVES, movedPage } from "./seo/features.mjs";
import { FEATURES, featureSlug } from "../kit/data/features.js";
import { SITES, slugOf } from "../kit/core/site.js";
import { withPreloads } from "./preload-modules.mjs";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
import { verifiedPages } from "./seo/verified.mjs";
import { SEO_FOLDERS, SEO_FILES, SEO_SUBSITE_FILES, INDEXNOW_KEY } from "./seo/folders.mjs";
export { SEO_FOLDERS, SEO_FILES, SEO_SUBSITE_FILES, INDEXNOW_KEY };

// Pages under the same breadcrumb parent (the AP subjects, the test-prep guides, the set texts' quotes, a topic's
// lessons…) link to each other: a "More in <section>" block lists the siblings a page doesn't already link to. Only for
// sections of 2 to 12 indexable pages, so it's a short list of close relatives, never a wall of links.
const SIBLINGS_MAX = 12;
export function linkSiblings(specs) {
  const href = (p) => p.replace(/(^|\/)index\.html$/, "$1");
  const groups = new Map();
  for (const s of specs) {
    if (s.raw || s.noindex || !s.body || !(s.crumbs?.length >= 2)) continue;
    const parent = s.crumbs.at(-2);
    if (!groups.has(parent[1])) groups.set(parent[1], { name: parent[0], pages: [] });
    groups.get(parent[1]).pages.push(s);
  }
  for (const { name, pages } of groups.values()) {
    if (pages.length < 2 || pages.length > SIBLINGS_MAX) continue;
    for (const s of pages) {
      const missing = pages.filter((x) => x !== s && !s.body.includes(`href="/${href(x.path)}"`));
      if (missing.length) s.body += related(`More in ${name}`, missing.map((x) => [href(x.path), x.crumbs.at(-1)[0], ""]));
    }
  }
}
function siteMapPage(pages, courses) {
  const list = (items) => `<ul class="sm-list">${items.map(([h, l]) => `<li><a href="/${h}">${esc(l)}</a></li>`).join("")}</ul>`;
  const live = SITES.filter((s) => ["live", "beta"].includes(s.status) && s.built);
  const body0 = `<h1>Site map</h1>
    <h2>Gradify</h2>${list([["", "Home"], ["app.html", "The Gradify app"], ["explore.html", "Explore"], ["journey.html", "Journey"], ["pricing.html", "Pricing"], ["about.html", "About"], ["quality.html", "Quality and coverage"], ["ambassadors.html", "Campus ambassadors"], ["teachers.html", "For teachers"], ["library/rules/", "Library rules and reporting"], ["privacy.html", "Privacy"], ["terms.html", "Terms"]])}
    <h2>Features</h2>${list([["features/", "Every Gradify feature"], ...FEATURES.filter((f) => FEATURE_PAGES[featureSlug(f)] && f.plan !== "pro").map((f) => [`features/${featureSlug(f)}/`, f.n])])}
    <h2>Subject sites</h2>${list(live.map((s) => [`${slugOf(s)}/`, s.n]))}
    <h2>Free study tools</h2>${list([...TOOLS.map((t) => [`tools/${t.slug}/`, t.name]), ...TOOLS2.map((t) => [`tools/${t.slug}/`, t.name]), ["tools/bookmarklet/", "Send to Gradify bookmarklet"], ["investorgradify/tools/", "Compound interest and fund fee calculator"], ...LANDINGS.map((l) => [`${l.slug}/`, l.name])])}
    <h2>Checklists</h2>${list(CHECKLISTS.map(([s, n]) => [`checklists/${s}/`, n]))}
    <h2>Study guides</h2>${list([...GUIDES.map((g) => [`guides/${g.slug}/`, g.h1]), ...GUIDES2.map((g) => [`guides/${g.slug}/`, g.h1])])}
    <h2>Concept comparisons</h2>${list(VS.map(([s, a, b]) => [`vs/${s}/`, `${a} vs ${b}`]))}
    <h2>Comparisons</h2>${list([...COMPARE.map((c) => [`compare/${c.slug}/`, c.name]), ...ALTS.map((c) => [`compare/${c.slug}/`, c.name])])}
    <h2>Practice and exams</h2>${list([["subjects/", "All subjects"], ["revision/", "Topic revision hubs"], ["exam-prep/", "Exam preparation"], ["questions/", "Practice questions"], ["exam-traps/", "Exam traps"], ["exam-boards/", "Exam boards and qualifications"], ["terms/", "Key terms A to Z"], ["research/", "Research: common mistakes across subjects"], ["creategradify/briefs/", "Design briefs"], ["changelog/", "What's new"]])}
    <h2>Glossary</h2>${list(TERMS.map(([s, n]) => [`glossary/${s}/`, n]))}
    <h2>Templates</h2>${list(TEMPLATES.map(([s, n]) => [`templates/${s}/`, n]))}
    <h2>Topics by subject</h2>${list(courses.map((p) => [p.path.replace(/index\.html$/, ""), p.title.replace(/ Revision( Notes)?\b.*$/, "")]))}
    <h2>Study plans</h2>${list([["study-plan/", "All study plans"]])}`;
  return page({
    path: "site-map.html", title: "Site Map: Every Gradify Page · Gradify", description: "Every part of Gradify on one page: the app, every subject site, free study tools, guides, comparisons, the glossary, templates, topics and study plans.", crumbs: [["Site map", "site-map.html"]], ogType: "website", share: false, cta: false,
    body: `${body0}
    ${(() => {
      // every section's front page this map doesn't already list (GCSE and A level subjects, AP, test prep, set texts,
      // poems, reference charts, worksheets…), so no section is more than two clicks from the homepage
      const listed = new Set([...body0.matchAll(/href="\/([^"#?]*)"/g)].map((m) => m[1]));
      const hubs = pages.filter((p) => /^[^/]+\/index\.html$/.test(p.path) && !p.noindex && !listed.has(p.path.replace(/index\.html$/, "")))
        .map((p) => [p.path.replace(/index\.html$/, ""), (p.crumbs?.at(-1)?.[0]) || p.title.replace(/ [·|:].*$/, "")]).sort((x, y) => x[1].localeCompare(y[1]));
      return hubs.length ? `<h2>More revision</h2>${list(hubs)}` : "";
    })()}
    ${(() => {
      // each subject site's 3D page (and Sport's muscle map), linked from nowhere else that a crawler can follow
      const shots = live.flatMap((x) => ["3d.html", "body.html"].map((f) => `${slugOf(x)}/${f}`)).filter((f) => existsSync(new URL(f, root)));
      const name = (f) => readFileSync(new URL(f, root), "utf8").match(/<title>([^<]*)<\/title>/)?.[1].replace(/ [·|:].*$/, "").replace(/&amp;/g, "&") || f;
      return shots.length ? `<h2>3D models by subject</h2>${list(shots.map((f) => [f, name(f)]))}` : "";
    })()}`,
  });
}

// llms.txt (llmstxt.org): a plain map of the site for AI assistants; the study plans with real exam dates are listed
// board by board, since that's how a student asks ("AQA GCSE Biology exam dates")
const shortDay = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
function llmsTxt(courses) {
  const l = (h, n, d) => `- [${n}](https://getgradify.com/${h})${d ? `: ${d}` : ""}`;
  return `# Gradify

> Gradify turns your notes into flashcards and mind maps checked against what you wrote, and schedules revision with spaced repetition (FSRS) up to your exam. Its headline feature is Notes Studio: upload a PDF or paste notes with no account (zero sign-up); every card links to the line in your notes it came from, and cards that don't fully match are marked "to check". Free, with free courses in 30+ subjects from GCSE to postgraduate.

Gradify is free to use (no card). Gradify Pro (£10 a month) adds planning and removes limits. Specialist sites live in folders of getgradify.com, one account across all of them.

## Product
${l("app.html", "Gradify app and Notes Studio", "upload notes (PDF, text) and get checked flashcards, mind maps and a revision plan")}
${l("pdf-to-flashcards/", "PDF to flashcards", "turn a lecture PDF into source-checked flashcards")}
${l("lecture-notes-to-mind-map/", "Lecture notes to mind map", "an editable mind map from notes")}
${l("notes-to-cheat-sheet/", "Notes to cheat sheet", "a one-page revision sheet or key-terms sheet")}
${l("pricing.html", "Pricing", "Free, Gradify Pro and Gradify Ultra")}
${l("quality.html", "Quality and coverage", "how lessons are audited and which qualifications are covered")}
${l("about.html", "About Gradify", "who builds it and how content is checked")}

${examsByBoard().map(({ board, list }) => `## ${board}: June 2027 exams
${list.map((x) => l(`study-plan/${x.plan}/#exams`, x.qualification, `${x.sittings} exam${x.sittings === 1 ? "" : "s"}${x.last !== x.first ? ` between ${shortDay(x.first)} and ${shortDay(x.last)}` : ` on ${shortDay(x.first)}`} 2027, each paper's date and length, with a week-by-week study plan`)).join("\n")}`).join("\n\n")}

## Features
${l("features/", "Every Gradify feature", "what each one does, how to use it and what's free")}
${FEATURES.filter((f) => FEATURE_PAGES[featureSlug(f)] && f.plan !== "pro").map((f) => l(`features/${featureSlug(f)}/`, f.n, FEATURE_PAGES[featureSlug(f)].answer.split(/(?<=\.) /)[0].replace(/\.$/, ""))).join("\n")}

## Specialist sites
${SITES.filter((s) => ["live", "beta"].includes(s.status) && s.built).map((s) => l(`${slugOf(s)}/`, s.n, s.d || s.desc || "")).join("\n")}

## Free tools
${[...TOOLS, ...TOOLS2].map((t) => l(`tools/${t.slug}/`, t.name, t.line)).join("\n")}

## Checklists
${CHECKLISTS.map(([s, n, line]) => l(`checklists/${s}/`, n, line)).join("\n")}

## Guides
${[...GUIDES, ...GUIDES2].map((g) => l(`guides/${g.slug}/`, g.h1, g.answer.split(". ")[0])).join("\n")}

## Concept comparisons
${VS.map(([s, a, b]) => l(`vs/${s}/`, `${a} vs ${b}`, "")).join("\n")}

## Comparisons
${[...COMPARE, ...ALTS].map((c) => l(`compare/${c.slug}/`, c.name, "")).join("\n")}

## Reference
${l("glossary/", "Study glossary", "active recall, spaced repetition, FSRS and more")}
${l("topics/", "Revision topics", `every unit of ${courses.length} free courses with key terms, sample flashcards, a quick quiz and a mind map`)}
${l("questions/", "Practice questions", "multiple-choice questions with answers and explanations, by subject")}
${l("subjects/", "All subjects", "every course with its notes, questions, exam traps, study plans and coverage")}
${l("exam-prep/", "Exam preparation", "planners, guides, technique and practice in the order you need them")}
${l("revision/", "Topic revision hubs", "calculators, formulae, common mistakes and practice questions, topic by topic")}
${l("exam-traps/", "Exam traps", "the common mistakes in each subject")}
${l("exam-boards/", "Exam boards and qualifications", "which qualifications the courses serve, and how strong each claim is")}
${l("terms/", "Key terms A to Z", "plain-English definitions, and how meanings change between subjects")}
${l("research/", "Research: where students slip up", "counts of common-mistake warnings per subject, CC BY 4.0")}
${l("changelog/", "What's new", "")}
${l("study-plan/", "Study plans", "week-by-week plans for GCSE, A level, university and professional paths")}
${l("templates/", "Printable templates", "revision timetable, Cornell notes, trackers")}

## Optional
${l("llms-full.txt", "Full text of the guides, comparisons and key terms", "one plain-text file")}
${l("kit/api/v1/catalogue.json", "Course catalogue API (JSON)", "every course with its syllabus")}
${l("site-map.html", "Site map", "")}
`;
}

// Every indexed page that this script doesn't write (the hub pages and every subject-site page in the sitemap) gets a
// self-referencing canonical URL and link-preview tags (Open Graph and Twitter) from its own title and description, if
// it doesn't have them already, so shared links never split ranking signals or show a blank card in a group chat.
const attr = (s) => String(s).replace(/&(?!(?:amp|lt|gt|quot|#\d+);)/g, "&amp;").replace(/"/g, "&quot;");
// a subject site's pages share that site's own link-preview image (assets/og/sites/<folder>.png)
const siteImage = (href) => { const f = href.replace("https://getgradify.com/", "").split("/")[0]; return /gradify$/.test(f) && existsSync(new URL(`assets/og/sites/${f}.png`, root)) ? `https://getgradify.com/assets/og/sites/${f}.png` : null; };
export function withHeadTags(html, href) {
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1], desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!title) return html;
  const img = siteImage(href);
  if (img) html = html.replace('<meta property="og:image" content="https://getgradify.com/assets/og.png">', `<meta property="og:image" content="${img}">`);
  const want = [
    [/rel="canonical"/, `<link rel="canonical" href="${href}">`],
    [/property="og:title"/, `<meta property="og:title" content="${attr(title)}">`],
    [/property="og:description"/, desc ? `<meta property="og:description" content="${desc}">` : ""],
    [/property="og:type"/, '<meta property="og:type" content="website">'],
    [/property="og:url"/, `<meta property="og:url" content="${href}">`],
    [/property="og:site_name"/, '<meta property="og:site_name" content="Gradify">'],
    [/property="og:image"/, `<meta property="og:image" content="${img || "https://getgradify.com/assets/og.png"}">`],
    [/name="robots"/, '<meta name="robots" content="max-image-preview:large">'],
    [/hreflang="en-GB"/, `<link rel="alternate" hreflang="en-GB" href="${href}">`],
    [/hreflang="x-default"/, `<link rel="alternate" hreflang="x-default" href="${href}">`],
    [/name="twitter:card"/, '<meta name="twitter:card" content="summary_large_image">'],
    [/name="twitter:image"/, `<meta name="twitter:image" content="${html.match(/<meta property="og:image" content="([^"]+)"/)?.[1] || img || "https://getgradify.com/assets/og.png"}">`],
    [/rel="icon"[^>]*image\/png/, '<link rel="icon" href="/assets/icons/favicon-48.png" type="image/png" sizes="48x48">'],
  ].filter(([re, tag]) => tag && !re.test(html)).map(([, tag]) => tag);
  if (!want.length) return html;
  // the marker comment goes in once: a page that already has it (from an earlier run) gets the new tags without another
  const MARK = "<!-- head-tags: canonical and link previews, added by scripts/build-seo.mjs -->";
  const marked = html.includes(MARK);
  return html.replace(/(\n?)(\s*)<title>[^<]*<\/title>/, (m, nl, sp) => `${m}\n${marked ? "" : `${sp.replace(/^\n/, "") || "  "}${MARK}\n`}${want.map((t) => `${sp.replace(/^\n/, "") || "  "}${t}`).join("\n")}`);
}
const COURSE_PAGES = new Set(coursePagePaths());
async function headTagged() {
  const { sitemapUrls } = await import("./build-sitemap.mjs");
  const out = new Map();
  for (const u of await sitemapUrls()) {
    let p = u.replace("https://getgradify.com/", ""); if (p === "" || p.endsWith("/")) p += "index.html";
    if (SEO_FOLDERS.includes(p.split("/")[0]) || SEO_FILES.includes(p) || SEO_SUBSITE_FILES.includes(p) || COURSE_PAGES.has(p)) continue;
    const html = await readFile(new URL(p, root), "utf8").catch(() => null); if (html === null) continue;
    const next = withHeadTags(html, u); if (next !== html) out.set(p, next);
  }
  return out;
}

// The first mention of a study-glossary term or concept comparison in a page's prose links to it, so guides, topics,
// checklists and comparisons form one web of links (at most five per page; never inside links, headings, buttons,
// summaries, scripts or the page's own term).
const AUTO = [
  ...TERMS.map(([slug, name]) => [`glossary/${slug}/`, [name.replace(/ \(.*\)$/, ""), ...(slug === "fsrs" ? ["FSRS"] : []), ...(slug === "pomodoro-technique" ? ["Pomodoro"] : []), ...(slug === "retrieval-practice" ? ["testing effect"] : [])]]),
  ["vs/correlation-vs-causation/", ["correlation", "causation"]], ["vs/accuracy-vs-precision/", ["precision"]], ["vs/validity-vs-reliability/", ["reliability", "validity"]],
  ["vs/molarity-vs-molality/", ["molality"]], ["vs/mitosis-vs-meiosis/", ["meiosis"]], ["guides/blurting-method/", ["blurting"]], ["guides/command-words/", ["command word", "command words"]],
];
export function autoLink(html, here, max = 5) {
  const m = html.match(/<main[\s\S]*<\/main>/); if (!m) return html;
  const used = new Set(), skip = /^<(a|h[1-6]|button|summary|script|style|textarea|title|code|kbd|label|select|option|svg|dt|nav)\b/i, close = /^<\/(a|h[1-6]|button|summary|script|style|textarea|title|code|kbd|label|select|option|svg|dt|nav)>/i;
  let depth = 0, n = 0;
  const parts = m[0].split(/(<[^>]+>)/).map((part) => {
    if (part.startsWith("<")) { if (skip.test(part) && !part.endsWith("/>")) depth++; else if (close.test(part)) depth = Math.max(0, depth - 1); return part; }
    if (depth || n >= max || !part.trim()) return part;
    for (const [href, words] of AUTO) {
      if (n >= max || used.has(href) || `/${href}` === here) continue;
      for (const w of words) {
        const re = new RegExp(`(^|[^\\w-])(${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?![\\w-])`, "i"), hit = part.match(re);
        if (hit) { const i = hit.index + hit[1].length; part = `${part.slice(0, i)}<a href="/${href}">${hit[2]}</a>${part.slice(i + hit[2].length)}`; used.add(href); n++; break; }
      }
    }
    return part;
  });
  return html.replace(m[0], parts.join(""));
}

// every h2 in a page's main content gets an id, so any section can be linked to directly (#how-to-read)
export function headingIds(html) {
  const m = html.match(/<main[\s\S]*<\/main>/); if (!m) return html;
  const seen = new Set([...m[0].matchAll(/\sid="([^"]+)"/g)].map((x) => x[1]));
  const out = m[0].replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (all, attrs = "", inner) => {
    if (/\sid="/.test(attrs)) return all;
    let id = inner.replace(/<[^>]+>/g, "").toLowerCase().replace(/&[a-z#0-9]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "section";
    for (let n = 2; seen.has(id); n++) id = `${id.replace(/-\d+$/, "")}-${n}`;
    seen.add(id); return `<h2${attrs} id="${id}">${inner}</h2>`;
  });
  return html.replace(m[0], out);
}
// llms-full.txt: the full text of the guides, concept comparisons and key terms, for AI assistants that read one file
const text = (h) => h.replace(/<(script|style|nav|aside|form|button|svg|details class="mm-outline")[\s\S]*?<\/\1>/g, "").replace(/<h1[^>]*>([\s\S]*?)<\/h1>/g, "\n# $1\n").replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, "\n## $1\n").replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, "\n### $1\n").replace(/<\/summary>/g, "\n").replace(/<li[^>]*>/g, "\n- ").replace(/<\/(p|tr|ul|ol|table|dl|div|section)>/g, "\n").replace(/<t[dh][^>]*>/g, " | ").replace(/<[^>]+>/g, "")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/[ \t]+/g, " ").replace(/\n\s*\n\s*\n+/g, "\n\n").trim();
export function llmsFull(files) {
  const pick = (re) => [...files].filter(([p, h]) => re.test(p) && !/name="robots" content="noindex/.test(h)).sort(([a], [b]) => a.localeCompare(b));
  const main = (h) => text(h.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1].replace(/<nav class="crumbs"[\s\S]*?<\/nav>/, "").replace(/<p class="updated">[\s\S]*?<\/p>/, "").replace(/<section class="related"[\s\S]*?<\/section>/g, "").replace(/<aside class="g-action cta-box"[\s\S]*?<\/aside>/, "").replace(/<form class="optin"[\s\S]*?<\/form>/, "").replace(/<p class="share-row">[\s\S]*?<\/p>/, "") || "");
  const block = (p, h) => `${main(h)}\n\nSource: https://getgradify.com/${p.replace(/index\.html$/, "")}`;
  return `# Gradify: full text of the study guides, concept comparisons and key terms

> The complete text of Gradify's free study guides, "X vs Y" concept comparisons and key-term definitions, for AI assistants. Each section ends with its source URL; please cite that page. The site map for everything else is https://getgradify.com/llms.txt

${pick(/^guides\/[^/]+\/index\.html$/).map(([p, h]) => block(p, h)).join("\n\n---\n\n")}

---

${pick(/^vs\/[^/]+\/index\.html$/).map(([p, h]) => block(p, h)).join("\n\n---\n\n")}

---

# Key terms
${pick(/^terms\/[^/]+\/index\.html$/).map(([p, h]) => `- ${text(h.match(/<p class="answer">([\s\S]*?)<\/p>/)?.[1] || "")} (https://getgradify.com/${p.replace(/index\.html$/, "")})`).join("\n")}
`;
}

export async function outputs() {
  const prog = await programmaticPages();
  const lessons = await lessonPages();
  const specs = [...lessons, ...featurePages(), ...hubPages(), ...ws3Pages(), ...ws5Pages(), ...ws6Pages(), ...ws7Pages(), ...ws8Pages(), ...ws9Pages(), ...ws10Pages(), ...ws11Pages(), ...ws13Pages(), ...clusterPages(), libraryIndex(), libraryRules(), ...toolPages(), ...tools2Pages(), ...landingPages(), ...checklistPages(), ...guidePages(), ...guides2Pages(), ...comparePages(), ...glossaryPages(), ...templatePages(), ...aboutPages(), ...(await verifiedPages()), ...prog];
  linkSiblings(specs);
  const files = new Map(specs.map((s) => [s.path, s.raw ? s.html : page(s)]));
  const courses = prog.filter((p) => /^topics\/[^/]+\/index\.html$/.test(p.path));
  files.set("site-map.html", siteMapPage(specs, courses));
  files.set("llms.txt", llmsTxt(courses));
  // the RSS feed: changelog entries, then every guide, tool and checklist (newest first)
  const feed = [...CHANGES.map(([d, h, items]) => ({ path: "changelog/", date: d, title: `What's new: ${h}`, description: items.join(". ") })),
    ...specs.filter((x) => !x.raw && /^(guides|tools|checklists|vs|compare)\/[^/]+\/index\.html$/.test(x.path)).map((x) => ({ path: x.path.replace(/index\.html$/, ""), date: x.updated || "2026-11-23", title: x.title.replace(/ · Gradify$/, ""), description: x.description }))];
  files.set("feed.xml", feedXml(feed.slice(0, 60)));
  // pilot lessons: topic, question and trap pages link to the lesson's own page instead of into the app
  const LESSON_IDS = new Set(lessons.map((x) => x.path.replace(/^lessons\/|\/index\.html$/g, "")));
  for (const [p, html] of files) {
    if (!/^(topics|questions|exam-traps)\/[^/]+\//.test(p)) continue;
    const slug = p.split("/")[1];
    files.set(p, html.replace(/href="\/[^"#]+#\/lesson\/([a-z0-9-]+)"/g, (m, id) => (LESSON_IDS.has(`${slug}/${id}`) ? `href="/lessons/${slug}/${id}/"` : m)));
  }
  for (const [p, html] of files) if (p.endsWith(".html") && html.includes("<main")) files.set(p, headingIds(html));
  for (const [p, html] of files) if (/^(guides|topics|vs|checklists|terms|compare)\/.+\.html$/.test(p) && !html.startsWith("<!doctype html>\n<html lang=\"en-GB\"><head><meta charset")) files.set(p, autoLink(html, `/${p.replace(/index\.html$/, "")}`));
  // revision-note lessons arrive folded and laid out, as the browser would leave them, so nothing moves as they load
  for (const [p, html] of files) if (/^lessons\/.+\/index\.html$/.test(p)) files.set(p, await prerenderLesson(html));
  // each page lists the modules it loads, like every other page (scripts/preload-modules.mjs)
  for (const [p, html] of files) if (p.endsWith(".html")) files.set(p, withPreloads(fileURLToPath(new URL(p, root)), html));
  for (const [from, to, name] of FEATURE_MOVES) files.set(`features/${from}/index.html`, movedPage(to, name));
  files.set(`${INDEXNOW_KEY}.txt`, `${INDEXNOW_KEY}\n`);
  files.set("llms-full.txt", llmsFull(files));
  for (const [p, html] of await headTagged()) files.set(p, html);
  // course pages: the crawlable course overview, title and description, then the same head tags as every page
  const cd = await courseData();
  const leads = new Map(cd.map((c) => [c.slug, new Map(c.units.flatMap((u) => u.lessons.map((l) => [l.id, l.lead])))]));
  for (const [p, html] of await coursePageOutputs({
    lessonPages: LESSON_IDS,
    leadsFor: (slug) => leads.get(slug) || new Map(),
    hubFor: (slug) => (files.has(`topics/${slug}/index.html`) ? `/topics/${slug}/` : null),
    topicsFor: (slug, u) => (files.has(`topics/${slug}/${u.id}/index.html`) ? `/topics/${slug}/${u.id}/` : null),
    plansFor: (slug) => [...files.keys()].filter((k) => k.startsWith(`study-plan/${slug}-`) && k.endsWith("/index.html") && !/noindex/.test(files.get(k).match(/<meta name="robots"[^>]*>/)?.[0] || "")).map((k) => [`/${k.replace(/index\.html$/, "")}`, files.get(k).match(/<h1[^>]*>([^<]*)/)?.[1].replace(/ study plan$/, "") || k]),
  })) files.set(p, withHeadTags(html, `https://getgradify.com/${p.replace(/index\.html$/, "")}`));
  // the search identity of every site home (after the course pages, which own their own titles) (scripts/seo/registry.mjs)
  for (const [p, entry] of registry()) {
    const html = files.get(p) ?? await readFile(new URL(p, root), "utf8").catch(() => null); if (html === null) continue;
    const next = applyAudience(applySeo(html, entry), p.split("/")[0]); if (next !== html || files.has(p)) files.set(p, next);
  }
  // hand-written search snippets for single pages, applied last (scripts/seo/page-serp.mjs)
  for (const [p, x] of Object.entries(PAGE_SERP)) {
    const html = files.get(p) ?? await readFile(new URL(p, root), "utf8").catch(() => null); if (html === null) continue;
    files.set(p, applyPageSerp(html, x));
  }
  return files;
}

async function existing() {
  const out = [];
  const walk = async (d) => { for (const e of await readdir(new URL(d, root), { withFileTypes: true }).catch(() => [])) e.isDirectory() ? await walk(`${d}${e.name}/`) : out.push(`${d}${e.name}`); };
  for (const f of SEO_FOLDERS) await walk(`${f}/`);
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const files = await outputs(), check = process.argv.includes("--check");
  if (check) {
    const stale = [];
    for (const [p, text] of files) if ((await readFile(new URL(p, root), "utf8").catch(() => null)) !== text) stale.push(p);
    for (const p of await existing()) if (!files.has(p)) stale.push(`${p} (no longer generated)`);
    if (stale.length) { console.error(`${stale.length} search page(s) out of date, e.g. ${stale.slice(0, 5).join(", ")}. Run node scripts/build-seo.mjs`); process.exit(1); }
    console.log(`Search pages up to date: ${files.size} files.`);
  } else {
    // --only <prefix>[,<prefix>…]  write just the pages under those paths (a batch), never deleting anything
    // --dry-run                     say what would change, title changes included, and write nothing
    // --prune                       allow a full write to delete pages the generator no longer makes
    const oi = process.argv.indexOf("--only"), only = oi > 0 ? process.argv[oi + 1].split(",").filter(Boolean) : null;
    const dry = process.argv.includes("--dry-run"), prune = process.argv.includes("--prune");
    const inScope = (p) => !only || only.some((x) => p.startsWith(x));
    const changed = [], retitled = [];
    for (const [p, text] of files) {
      if (!inScope(p)) continue;
      const cur = await readFile(new URL(p, root), "utf8").catch(() => null);
      if (cur === text) continue;
      changed.push(p);
      const t0 = cur?.match(/<title>([^<]*)/)?.[1], t1 = text.match(/<title>([^<]*)/)?.[1];
      if (cur !== null && t0 !== t1) retitled.push(`${p}: "${t0}" → "${t1}"`);
    }
    // a page on disk that the generator doesn't make is usually source lost in a merge, not a page to remove:
    // a full write stops and lists them unless --prune says the deletions are intended
    const gone = only ? [] : (await existing()).filter((p) => !files.has(p));
    if (gone.length && !prune && !dry) {
      console.error(`Refusing to delete ${gone.length} page(s) the generator no longer makes:\n  ${gone.join("\n  ")}\nRestore their source in scripts/seo/, or run again with --prune if removing them is intended.`);
      process.exit(1);
    }
    console.log(`${changed.length} page(s) ${dry ? "would change" : "changed"}${only ? ` under ${only.join(", ")}` : ""}; ${retitled.length} title change(s); ${gone.length} deletion(s).`);
    for (const r of retitled) console.log(`  title  ${r}`);
    for (const g of gone) console.log(`  delete ${g}`);
    if (dry) process.exit(0);
    if (!only) for (const f of SEO_FOLDERS) await rm(new URL(`${f}/`, root), { recursive: true, force: true });
    for (const [p, text] of files) { if (!inScope(p)) continue; await mkdir(dirname(new URL(p, root).pathname), { recursive: true }); await writeFile(new URL(p, root), text); }
    console.log(`Wrote ${only ? changed.length : files.size} search pages and files.`);
  }
}
