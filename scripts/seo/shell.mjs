// The page shell for Gradify's search pages (scripts/build-seo.mjs): the hub header and footer, a canonical URL, Open
// Graph and Twitter cards for link previews in group chats, visible breadcrumbs with matching BreadcrumbList structured
// data, any other JSON-LD the page needs, a "Last updated" date, and the "Share with your study group" button.
// Everything is static HTML, so search engines and AI crawlers read the whole page without running JavaScript.
import { readFileSync, readdirSync } from "node:fs";
import { hubHeader, hubFooter } from "../sync-headers.mjs";
import { actionCard } from "../../kit/core/action-card.js";

export const ORIGIN = "https://getgradify.com";
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
// a term as it reads mid-sentence ("What is spaced repetition?", "What is self-efficacy?"): the first word drops its
// capital, unless the term is a name: a person, place or other proper noun leads it ("Fourier series", "Bragg's law",
// "Maxwell–Boltzmann distribution"), a later word is capitalised ("Glasgow Coma Scale", "Pupil Premium"), or the
// first word's case means something (RuBisCO, X-ray). Acronyms later on don't make a name ("generative AI", "back EMF").
const PROPER = new Set(("Arrhenius Avogadro Bohr Bolam Bonferroni Boolean Born Buckingham Casparian Cooper Coriolis Cornell Curie "
  + "Doppler Easterlin English Fermi Feynman Fourier Froude Gantt Gibbs Gillick Gini Gram Hadley Hamiltonian Hawthorne Helicobacter "
  + "Hilbert Lagrangian Larmor Leitner Lewis Likert London Lyapunov Meissner Metropolis Nash Okazaki Pomodoro Rayleigh Reynolds Rf "
  + "Swiss Turing Visking Vmax").split(" "));
export function inSentence(name) {
  const s = String(name), words = s.split(" "), first = words[0];
  if (!/^[A-Z][a-z]+(?:[-–][a-z0-9]+)*$/.test(first) || PROPER.has(first.split(/[-–]/)[0])) return s;
  if (words.slice(1).some((w) => /^[A-Z][a-z]/.test(w))) return s;
  return first[0].toLowerCase() + s.slice(1);
}
export const url = (path) => `${ORIGIN}/${String(path).replace(/^\//, "").replace(/(^|\/)index\.html$/, "$1")}`;
import { orgNode } from "./entity.mjs";
import { TERM_EXTRAS } from "./term-extras.mjs";
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

export const ORG = orgNode();

// ---------- internal links: the key terms a page mentions, linked to their pages ----------
// Guides, tools, comparisons and checklists name terms that have their own pages (the study-technique glossary and
// the hand-written key terms in term-extras.mjs) without linking them. Up to 8 per page, in the order first mentioned;
// single words too generic to link safely ("capacity", "gradient") are left out.
const GENERIC = new Set(["capacity", "tolerance", "saturation", "inference", "gradient", "autonomy", "sensitivity", "delegation", "heuristic", "thesis", "discourse", "hypothesis", "buffer", "adaptation", "displacement", "specificity", "compensation", "insight", "syntax", "assent", "diversification", "correlation", "hormone", "incidence", "prevalence", "anchoring", "screening", "stressor", "adherence", "schema", "niche", "patent", "gearing", "prejudice", "copyright", "ecosystem", "hydrolysis", "abstract", "accountability", "bias", "habit", "canon", "emergence", "impairment", "incorporation", "ice", "mania", "biome", "appraisal", "anonymity", "deception", "debrief", "smart", "randomisation", "bibliography", "hazard", "gratitude", "flourishing", "replicability", "generalisability", "stereotype", "weathering", "catalyst", "biodiversity", "delirium", "urbanisation", "troponin", "annuity", "goodwill", "handover", "hegemony", "isotope", "stigma", "collectivism", "habituation", "positivism", "phenomenology", "executor", "ligand", "metadata", "parallelism", "satire", "simile", "subtext", "tangent", "reflexivity", "individualism", "ethnocentrism", "biosecurity"]);
const LINKABLE = (() => {
  const out = [];
  try { for (const d of readdirSync(new URL("../../glossary/", import.meta.url))) if (!d.includes(".")) out.push({ href: `glossary/${d}/`, name: d.replace(/-/g, " ") }); } catch { /* first build */ }
  for (const slug of Object.keys(TERM_EXTRAS)) if (!GENERIC.has(slug)) {
    // keep an acronym's capitals ("PICO", "HbA1c") when the page title names the term exactly
    const plain = slug.replace(/-/g, " "), head = TERM_EXTRAS[slug].title.split(":")[0].replace(/\s*\([^)]*\)/g, "").trim();
    out.push({ href: `terms/${slug}/`, name: slug === "egfr" ? "eGFR" : slug === "p-value" ? "p-value" : head.toLowerCase() === plain && /[A-Z]{2}/.test(head) ? head : plain });
  }
  return out.sort((a, b) => b.name.length - a.name.length);
})();
export function keyTermLinks(path, body) {
  if (!/^(guides|tools|vs|compare|checklists|glossary)\//.test(path)) return "";
  const text = String(body).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const here = path.replace(/index\.html$/, ""), found = [];
  for (const t of LINKABLE) {
    if (t.href === here || t.href.split("/")[1] === here.split("/")[1] || body.includes(`href="/${t.href}"`) || found.some((f) => f.name.includes(t.name))) continue;
    const i = text.search(new RegExp(`\\b${t.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}s?\\b`, "i"));
    if (i >= 0) found.push({ ...t, i });
  }
  const pick = found.sort((a, b) => a.i - b.i).slice(0, 8);
  return pick.length ? `<section class="related" aria-label="Key terms on this page"><h2>Key terms on this page</h2><ul class="cards">${pick.map((t) => `<li><a href="/${t.href}">${esc((/[A-Z]{2}/.test(t.name) ? t.name : t.name.replace(/(^|\s)([a-z])/g, (m, s2, l) => s2 + l.toUpperCase()).replace(/^P-value$/, "p-value").replace(/^EGFR$/, "eGFR")))}</a></li>`).join("")}</ul></section>` : "";
}

/** "12 November 2026" from "2026-11-12" */
export const longDate = (iso) => (/^\d{4}-\d{2}$/.test(iso) ? new Date(`${iso}-15T12:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }) : new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }));

/**
 * A whole page. `path` is where it's published ("tools/degree-calculator/index.html"); `crumbs` are [name, path] pairs
 * after Home, the last being this page; `schema` is a list of extra JSON-LD objects; `updated` an ISO date.
 */
/** a title that fits a search result (≤ 60 characters): drop "· Free", brackets, then "· Gradify", then cut at a colon or a word */
export function fitTitle(t, max = 60) {
  const steps = [(x) => x.replace(/ · Free(?= ·)/g, ""), (x) => x.replace(/ \([^)]*\)/g, ""), (x) => x.replace(/ · Gradify$/, ""), (x) => x.replace(/ \| Gradify$/, "")];
  let x = String(t).trim();
  for (const f of steps) { if (x.length <= max) return x; x = f(x).trim(); }
  if (x.length <= max) return x;
  const colon = x.indexOf(":"); if (colon >= 20 && colon <= max) return x.slice(0, colon);
  // cut at the last natural break that fits (", " " · " " – " " ("), never mid-phrase; failing that, at a word, and
  // never leaving a dangling "with", "and", "Your" or "No" on the end
  const head = x.slice(0, max + 1), brk = Math.max(...[", ", " · ", " – ", " - ", " ("].map((b) => head.lastIndexOf(b)));
  let out = brk >= 25 ? head.slice(0, brk) : head.replace(/[\s,;:·–-]+\S*$/, "");
  while (DANGLING.test(out)) out = out.replace(DANGLING, "");
  return out.trim();
}
const DANGLING = /[\s,;:·–-]+(?:a|an|and|at|by|for|from|in|into|no|not|of|on|or|the|to|vs|with|without|your|our|their|&)$/i;
/** a meta description that isn't truncated (≤ 155 characters): whole sentences if possible, else whole words */
export function fitDesc(d, max = 155) {
  const x = String(d).replace(/\s+/g, " ").trim(); if (x.length <= max) return x;
  const cut = x.slice(0, max), end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
  if (end >= 80) return cut.slice(0, end + 1);
  // else end at the last whole list item or clause ("..., comparison with other sources.") rather than "and a link back to
  // your…", never inside brackets left open
  const body = cut.slice(0, max - 1);
  for (let i = body.length; i >= 90; i--) {
    if (!/[,;:]/.test(body[i]) || body[i + 1] !== " ") continue;
    const clause = body.slice(0, i).replace(/\s+(and|or|the|a|an|with|for|to|of)$/i, "");
    if (clause.length >= 90 && (clause.match(/\(/g) || []).length === (clause.match(/\)/g) || []).length) return `${clause}.`;
  }
  return `${cut.slice(0, max - 1).replace(/[\s,;:·–-]+\S*$/, "")}…`;
}

// a link-preview image per section, so a shared tool, topic or guide doesn't look like every other page
// each revision topic's subject (kept in step with scripts/seo/clusters.mjs by tests/clusters.test.mjs)
export const REVISION_SUBJECT = { "quantitative-chemistry": "chemistry", "genetic-crosses": "biology", "ecology-sampling": "ecology", "physics-calculations": "physics", "chemical-bonding": "chemistry", "cell-biology": "biology", algebra: "maths", "organic-chemistry": "chemistry" };
const OG_SECTIONS = ["tools", "topics", "guides", "checklists", "compare", "vs", "terms", "questions", "study-plan"];
// the most specific preview image a page has (scripts/og/build-og.mjs): its feature, its lesson's diagram, its subject;
// then its section's image; then the site's. Alt text comes from the images' manifest.
const OG = (() => { try { return JSON.parse(readFileSync(new URL("../../assets/og/manifest.json", import.meta.url), "utf8")).alt || {}; } catch { return {}; } })();
const ogFile = (path) => {
  const p = String(path), m = p.match(/^features\/([^/]+)\//) , l = p.match(/^lessons\/([^/]+)\/([^/]+)\//), t = p.match(/^(?:topics|questions|exam-traps|lessons)\/([^/]+)\//);
  // a tool, comparison or landing page's own card (its name and an icon for what it does)
  const own = p.match(/^(tools|compare)\/([^/]+)\/index\.html$/), land = p.match(/^([a-z0-9]+(?:-[a-z0-9]+)*-to-[a-z0-9-]+)\/index\.html$/);
  // a revision topic (scripts/seo/clusters.mjs) uses its subject's card
  const rev = p.match(/^revision\/([^/]+)\//), revSubject = rev && REVISION_SUBJECT[rev[1]];
  for (const f of [revSubject && `assets/og/subjects/${revSubject}.jpg`, m && `assets/og/features/${m[1]}.jpg`, l && `assets/og/lessons/${l[1]}-${l[2]}.jpg`, own && `assets/og/${own[1]}/${own[2]}.jpg`, land && `assets/og/pages/${land[1]}.jpg`, t && `assets/og/subjects/${t[1]}.jpg`]) if (f && OG[f]) return f;
  return null;
};
export const ogFor = (path) => { const f = ogFile(path); if (f) return `${ORIGIN}/${f}`; const s = String(path).split("/")[0]; const k = s === "vs" ? "compare" : s === "exam-traps" ? "questions" : s; return OG_SECTIONS.includes(k) ? `${ORIGIN}/assets/og/${k}.png` : `${ORIGIN}/assets/og.png`; };
export const ogAltFor = (path) => OG[ogFile(path)] || "Gradify: turn your notes into flashcards checked against what you wrote.";
/** "Cite this page": a ready-made link and APA 7 / Harvard references, so people who quote a page link back to it */
export function citeBlock(name, href, date) {
  const d = new Date(`${date.length === 7 ? `${date}-01` : date}T12:00:00Z`), year = d.getUTCFullYear(), md = d.toLocaleDateString("en-GB", { month: "long", day: "numeric", timeZone: "UTC" }).split(" ").reverse().join(" ");
  const n = esc(name);
  return `<details class="cite no-print" id="cite"><summary>Cite this page</summary>
      <p><b>Link (HTML):</b> <code id="cite-link">&lt;a href="${href}"&gt;${n}&lt;/a&gt; (Gradify)</code> <button type="button" class="mini" data-copy-el="#cite-link">Copy</button></p>
      <p><b>APA 7:</b> <span id="cite-apa">Gradify. (${year}, ${date.length === 7 ? d.toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" }) : md}). <i>${n}</i>. ${href}</span> <button type="button" class="mini" data-copy-el="#cite-apa">Copy</button></p>
      <p><b>Harvard:</b> <span id="cite-harvard">Gradify (${year}) <i>${n}</i>. Available at: ${href} (Accessed: <span data-today>${longDate(date.length === 7 ? `${date}-01` : date)}</span>).</span> <button type="button" class="mini" data-copy-el="#cite-harvard">Copy</button></p>
    </details>`;
}

export function page({ path, title: rawTitle, description: rawDesc, crumbs = [], body, schema = [], updated = null, updatedLabel = "Last updated", ogType = "article", noindex = false, head = "", share = true, cta = true, cite = null, lang = "en-GB" }) {
  const title = fitTitle(rawTitle), description = fitDesc(rawDesc);
  const canonical = url(path);
  const trail = [["Home", ""], ...crumbs];
  const breadcrumbs = crumbs.length ? `<nav class="crumbs" aria-label="Breadcrumb"><ol>${trail.map(([n, p], i) => i === trail.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="/${esc(p)}">${esc(n)}</a></li>`).join("")}</ol></nav>` : "";
  const crumbLd = crumbs.length ? { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: trail.map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: url(p) })) } : null;
  // Speakable: on guides, topics, comparisons and key terms, the heading and the answer-first summary are the parts a
  // voice assistant should read out
  // every page says which site it belongs to and who publishes it, by @id, so "Gradify" here is never confused with
  // another Gradify; on guides, topics, comparisons and key terms the heading and answer-first summary are speakable
  const speakable = /class="answer"/.test(body) && /^(guides|topics|vs|terms)\/./.test(path);
  const speak = schema.some((s) => s?.["@type"] === "WebPage") ? null : { "@context": "https://schema.org", "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: title, inLanguage: lang,
    isPartOf: { "@id": `${ORIGIN}/#site` }, publisher: { "@id": `${ORIGIN}/#org` },
    ...(speakable ? { speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".answer"] } } : {}) };
  // the page's preview image on its main structured data, so search engines can show it as the result's thumbnail
  const IMAGED = new Set(["Article", "LearningResource", "Course", "HowTo", "WebPage", "CollectionPage", "DefinedTerm", "Quiz", "SoftwareApplication", "WebApplication"]);
  const graph = [crumbLd, speak, ...schema.map((s) => ({ "@context": "https://schema.org", ...s, ...(IMAGED.has(s["@type"]) && !s.image ? { image: ogFor(path) } : {}) }))].filter(Boolean);
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="max-image-preview:large">'}
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="${lang}" href="${canonical}">
  <link rel="alternate" hreflang="x-default" href="${canonical}">
  <link rel="alternate" type="application/rss+xml" title="Gradify: new study guides and tools" href="${ORIGIN}/feed.xml">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:site_name" content="Gradify">
  <meta property="og:locale" content="${lang.replace("-", "_")}">
  <meta property="og:image" content="${ogFor(path)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(ogAltFor(path))}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${ogFor(path)}">
  ${updated ? `<meta property="article:modified_time" content="${updated}">` : ""}
  <meta name="theme-color" content="#000000">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/icons/favicon-48.png" type="image/png" sizes="48x48">
  <link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">
  <link rel="preload" href="/assets/fonts/Inter-Variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/kit/styles/base.css">
  <script src="/kit/core/theme-boot.js"></script>
  <link rel="stylesheet" href="/assets/seo.css">
  <script type="module" src="/assets/seo.js"></script>
  ${graph.map(ld).join("\n  ")}
  ${head}
</head>
<body>
  <div class="wrap hub-top">
    ${hubHeader({ "subjects/index.html": "subjects", "exam-boards/index.html": "courses", "explore.html": "explore" }[path] || "", "main")}
  </div>
  <main id="main" class="seo">
    ${breadcrumbs}
    ${updated ? `<p class="updated">${esc(updatedLabel)} <time datetime="${updated}">${lang === "en-US" ? new Date(`${updated}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) : longDate(updated)}</time></p>` : ""}
    ${body}
    ${keyTermLinks(path, body)}
    ${cite ? citeBlock(cite, canonical, updated || "2026-11-23") : ""}
    ${share ? `<p class="share-row"><button type="button" class="share-btn" data-share>Share with your study group</button><span class="share-msg" role="status" aria-live="polite"></span></p>` : ""}
    ${cta === true ? CTA : cta ? nextStep(cta) : ""}
  </main>
  <div class="wrap hub-bottom">
    ${hubFooter()}
  </div>
</body>
</html>
`.replace(/\n\s*\n/g, "\n");
}

/** a page's own next step, in the same box as CTA: { title, why, actions: [{ label, icon, href, soft }] } */
export const nextStep = (c) => actionCard({ tag: "aside", heading: "h2", cls: "cta-box", kicker: "Your next step", ...c });

export const CTA = actionCard({
  tag: "aside", heading: "h2", cls: "cta-box", kicker: "Your next step",
  title: "Turn your own notes into checked flashcards",
  why: "Drop in a PDF or paste your lecture notes. Gradify makes flashcards and a mind map in about a minute, matches every card to the line it came from, and schedules your revision. Free, and no account needed to try it.",
  actions: [{ label: "Try it with your notes", icon: "upload", href: "/app.html#/new" }, { label: "See every free tool", icon: "layers", href: "/tools/", soft: true }],
});

/** an FAQ block as HTML, and its FAQPage structured data */
/**
 * Google's Education Q&A markup for a flashcard set that's visible on the page: a Quiz of Flashcard questions
 * (developers.google.com/search/docs/appearance/structured-data/education-qa). Only cards shown in the HTML go in.
 * cards: [[front, back]] as plain text
 */
export function flashcardQuiz(name, about, cards, educationalLevel) {
  const list = cards.filter(([f, b]) => String(f).trim() && String(b).trim());
  if (!list.length) return null;
  return { "@type": "Quiz", name, about: { "@type": "Thing", name: about }, ...(educationalLevel ? { educationalLevel } : {}),
    hasPart: list.map(([f, b]) => ({ "@type": "Question", eduQuestionType: "Flashcard", text: String(f), acceptedAnswer: { "@type": "Answer", text: String(b) } })) };
}
export function faq(items, heading = "Questions") {
  return {
    html: `<section class="faq-block" aria-labelledby="faq-h"><h2 id="faq-h">${esc(heading)}</h2>${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join("")}</section>`,
    schema: { "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })) },
  };
}

/** a list of related links */
export const related = (title, links) => `<section class="related" aria-label="${esc(title)}"><h2>${esc(title)}</h2><ul>${links.map(([href, label, line]) => `<li><a href="/${href}">${esc(label)}</a>${line ? `<span>${esc(line)}</span>` : ""}</li>`).join("")}</ul></section>`;

/** the newsletter opt-in: a free study plan and a weekly tip by email (kit/data/waitlist.js, list "Study tips") */
export const optIn = (offer = "Get our free 7-day active recall exam plan, and one short study tip a week") => `<form class="optin" data-optin>
      <h2>${esc(offer)}</h2>
      <p>One email a week, written by the Gradify team. Unsubscribe any time by replying "stop". The plan is also <a href="/templates/7-day-exam-plan/">here, free, with no email</a>.</p>
      <div class="optin-row"><label class="sr-only" for="optin-email">Email address</label><input id="optin-email" type="email" name="email" autocomplete="email" required placeholder="you@uni.ac.uk"><button type="submit" class="btn btn-primary lg"><span>Send it</span></button></div>
      <p class="optin-msg" role="status" aria-live="polite"></p>
    </form>`;

/** "Jump to" pills for a long page: [[id, label]] */
export const toc = (items) => items.length < 4 ? "" : `<nav class="toc no-print" aria-label="On this page"><span>Jump to:</span> ${items.map(([id, l]) => `<a href="#${id}">${esc(l)}</a>`).join("")}</nav>`;
/** a section's key takeaway, with a copy button */
export const takeaway = (text) => `<p class="takeaway"><b>Key takeaway:</b> <span>${text}</span> <button type="button" class="mini no-print" data-copy="${esc(text.replace(/<[^>]+>/g, ""))}">Copy</button></p>`;
/** a "test yourself" prompt: the question, and the answer behind a reveal */
export const selfTest = (q, a) => `<details class="self-test"><summary><b>Test yourself:</b> ${q} <span class="reveal">Reveal</span></summary><p>${a}</p></details>`;
/** an id from a heading */
export const slugId = (s) => String(s).toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);

// the line at the top of a hub of one kind of resource (questions, traps, plans, revision hubs, the library, exam
// boards): each subject's own page (/topics/<subject>/, listed on /subjects/) is the way in, and these are its sections
export const SUBJECT_FIRST = `<p class="subject-first">Each subject has one page with its course, specifications, questions, revision hubs and study plans: <a href="/subjects/">choose your subject</a>.</p>`;
