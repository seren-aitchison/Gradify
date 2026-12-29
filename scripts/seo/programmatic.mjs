import { CLUSTERS, clustersOfTerm } from "./clusters.mjs";
import { actionCard } from "../../kit/core/action-card.js";
// Pages generated from Gradify's own courses, so every unit of every live course has a crawlable page:
//   topics/<course>/<unit>/      a unit's lessons, key terms and five sample flashcards, straight from its notes
//   topics/<course>/             the course's units          topics/   every course
//   study-plan/<course>-<path>/  a week-by-week plan for each of a course's learning paths (GCSE, A level, year 1 …)
// The course pages themselves are an app (hash routes); these are static HTML that search engines and AI crawlers read
// without JavaScript, each linking into the live lesson.
import { readFile } from "node:fs/promises";
import { readFileSync, existsSync } from "node:fs";
import { specsFor } from "../../kit/specs/index.js";
import { esc, related, toc, faq, fitDesc, SUBJECT_FIRST, flashcardQuiz, inSentence } from "./shell.mjs";
import { TERM_EXTRAS } from "./term-extras.mjs";
import { TERM_DEPTH } from "./term-depth.mjs";
import { TERM_KEEP, PLAN_KEEP } from "./term-keep.mjs";
import { TERM_SERP } from "./term-serp.mjs";
import { termQuestion, termHeading } from "./term-grammar.mjs";
import { coverageOf, QUALIFICATIONS, STATUS } from "../../kit/curriculum/coverage.js";
import { starterKit, stagesBlock, coreRule } from "./links.mjs";
import { notation } from "./coursepages.mjs";
import { parseNotes, inline } from "../../kit/course/notes.js";
import { subjectSpecs, extraSpecs, EXTRA_SUBJECTS } from "./subject-specs.mjs";
import { qualPhrase, qualTitle, audience, firstFit, titleCase } from "./serp.mjs";

const root = new URL("../../", import.meta.url);
const json = async (p) => JSON.parse(await readFile(new URL(p, root), "utf8"));
// x^{2} and v_{0} as real superscripts and subscripts (as the course pages show them), then any stray markup dropped
// the same without the superscripts: for keys and addresses, which stay as they were (vo2-max, not vo₂-max)
const flat = (s) => String(s ?? "").replace(/\*\*|`|\{|\}|\^|_(?=\{)/g, "").replace(/\*(\S[^*]*)\*/g, "$1").trim();
const plain = (s) => notation(String(s ?? "")).replace(/\*\*|`|\{|\}|\^|_(?=\{)/g, "").replace(/\*(\S[^*]*)\*/g, "$1").trim();
const firstSentence = (s) => { const m = plain(s).match(/^.{20,220}?[.!?](\s|$)/); return m ? m[0].trim() : plain(s).slice(0, 200); };
const plural = (n, w) => `${n.toLocaleString("en-GB")} ${w}${n === 1 ? "" : "s"}`;

/** every live course with its units' parsed lessons: [{ slug, name, site, page, unitWord, units: [{ id, n, title, lessons: [{ id, title, module, lead, cards, terms }] }], paths }] */
export async function courses() {
  const cat = await json("kit/api/v1/catalogue.json"), out = [];
  for (const c of cat.courses.filter((x) => ["live", "beta"].includes(x.status) && x.page?.startsWith("/"))) {
    const api = await json(`kit/api/v1/courses/${c.slug}.json`);
    const units = [];
    for (const u of api.units.filter((x) => x.written)) {
      let parsed = [];
      try { parsed = parseNotes((await import(new URL(`kit/courses/${c.slug}/notes/${u.id}.js`, root))).default); } catch { continue; }
      const byTitle = new Map(parsed.map((l) => [l.title, l]));
      const lessons = u.lessons.map((l, i) => { const p = byTitle.get(l.title) || parsed[i]; return p ? { ...l, srcDates: p.sources.map((x) => x.date).filter((d) => /^\d{4}-\d{2}(-\d{2})?$/.test(d)), lead: p.lead, cards: p.cards || [], terms: p.terms || [], mcq: p.mcq || [], prereq: p.prereq || [], keys: p.blocks.filter((b) => b.t === "key").map((b) => b.x), pits: p.blocks.filter((b) => b.t === "pit").map((b) => b.x), eqs: p.blocks.filter((b) => b.t === "eq").flatMap((b) => b.rows), exam: (p.tasks || []).filter((q) => q.type === "exam" && q.points?.length && q.model) } : null; }).filter(Boolean);
      if (lessons.length) units.push({ id: u.id, n: u.n, title: u.title, lessons });
    }
    if (units.length) out.push({ slug: c.slug, name: api.name, site: api.site, page: c.page, unitWord: api.unitWord || "Unit", units, paths: api.paths || [], allUnits: api.units });
  }
  return out;
}

// five cards spread across the unit's lessons (deterministic, so the pages don't change between builds)
function sampleCards(unit, n = 5) {
  const pool = unit.lessons.flatMap((l) => l.cards.slice(0, 2).map(([q, a]) => ({ q, a, lesson: l })));
  if (pool.length <= n) return pool;
  return Array.from({ length: n }, (_, i) => pool[Math.floor((i * pool.length) / n)]);
}

// the quality floor: a topic page is indexed only if it has enough of its own content to be worth a search result
export const MIN_WORDS = 250, MIN_LESSONS = 3;
const words = (s) => plain(s).split(/\s+/).filter(Boolean).length;
export function unitWords(u) {
  return u.lessons.reduce((n, l) => n + words(l.lead) + l.terms.reduce((m, [t, d]) => m + words(t) + words(d), 0) + l.cards.reduce((m, [q, a]) => m + words(q) + words(a), 0), 0);
}
const LEVEL = { 1: ["foundation", "Foundation recall"], 2: ["exam", "Exam style"], 3: ["stretch", "Stretch"] };
const jsonLd = (o) => JSON.stringify(o).replace(/</g, "\\u003c");

// a static SVG mind map of the unit: the unit in the middle, its modules (or lessons) around it
function mindMap(c, u) {
  const groups = new Map();
  for (const l of u.lessons) { const k = l.module || l.title; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(l.title); }
  const branches = [...groups.entries()].slice(0, 8), n = branches.length, W = 760, H = 460, cx = W / 2, cy = H / 2;
  const cut = (t, m) => (t.length > m ? `${t.slice(0, m - 1)}…` : t);
  const nodes = branches.map(([name, ls], i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * 270, y = cy + Math.sin(a) * 165;
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(0)}" y2="${y.toFixed(0)}" class="mm-l"/><g class="mm-b"><rect x="${(x - 92).toFixed(0)}" y="${(y - 20).toFixed(0)}" width="184" height="40" rx="12"/><text x="${x.toFixed(0)}" y="${(y - 2).toFixed(0)}">${esc(cut(name, 26))}</text><text x="${x.toFixed(0)}" y="${(y + 13).toFixed(0)}" class="mm-s">${ls.length} lesson${ls.length === 1 ? "" : "s"}</text></g>`;
  }).join("");
  const label = `Revision mind map for ${u.title} (${c.name}) showing its ${n} main branches: ${branches.map(([b]) => b).join(", ")}`;
  return `<figure class="mindmap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="mm-t mm-d" xmlns="http://www.w3.org/2000/svg"><title id="mm-t">${esc(u.title)} mind map</title><desc id="mm-d">${esc(label)}</desc><style>.mm-l{stroke:#f055dd;stroke-width:2;opacity:.55}.mm-b rect{fill:#151515;stroke:#444}.mm-c{fill:#f055dd}text{font:600 13px system-ui,sans-serif;fill:#fff;text-anchor:middle}.mm-s{font-weight:400;font-size:11px;fill:#bbb}.mm-w{font-size:10px;fill:#888;text-anchor:end}</style><rect width="${W}" height="${H}" fill="#0b0b0b" rx="16"/>${nodes}<circle cx="${cx}" cy="${cy}" r="62" class="mm-c"/><text x="${cx}" y="${cy + 4}">${esc(cut(u.title, 20))}</text><text x="${W - 14}" y="${H - 12}" class="mm-w">getgradify.com</text></svg><figcaption>${esc(label)}. <button type="button" class="mini no-print" data-mm-png>Download as PNG</button></figcaption></figure>
  <details class="mm-outline"><summary>The mind map as an outline</summary><ul><li><b>${esc(u.title)}</b><ul>${[...groups.entries()].map(([name, ls]) => `<li>${esc(name)}${ls.length > 1 || ls[0] !== name ? `<ul>${ls.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ul></li></ul></details>`;
}

let SHARED_UNIT_TITLES = new Set(), SHARED_PLAN_NAMES = new Set();
// whether a unit has its own indexable topic page (unitPage's thin rule), and how many quiz questions it shows
const unitIndexed = (u) => !(u.lessons.length < MIN_LESSONS || unitWords(u) < MIN_WORDS);
const unitQuiz = (u) => { const all = u.lessons.flatMap((l) => l.mcq || []); return [1, 2, 3].flatMap((d) => all.filter((m) => m.d === d).slice(0, 3)).slice(0, 9).length; };
// "Where next?": the next steps someone who landed on this page is most likely to want, deeper into the same topic
const whereNext = (items) => (items.length ? `<section class="related where-next" aria-label="Where next?"><h2>Where next?</h2><ul class="cards">${items.map(([h, l, d]) => `<li><a href="/${h}">${esc(l)}</a>${d ? `<span>${esc(d)}</span>` : ""}</li>`).join("")}</ul></section>` : "");
function termNext(x) {
  const { c, u } = x, out = [];
  if (u && unitIndexed(u)) {
    const n = unitQuiz(u);
    if (n) out.push([`topics/${c.slug}/${u.id}/#quiz`, `Quiz yourself on ${u.title}`, `${n} questions, with answers`]);
    out.push([`topics/${c.slug}/${u.id}/`, `Revise the whole topic: ${u.title}`, "Notes, key terms, flashcards and a mind map"]);
  }
  if (c.hasQ) out.push([`questions/${c.slug}/`, `${c.name} practice questions`, "Exam-style, with answers"]);
  else if (c.hasTraps) out.push([`exam-traps/${c.slug}/`, `${c.name} exam traps`, "The mistakes that cost marks"]);
  return whereNext(out.slice(0, 3));
}
function unitPage(c, u) {
  const cards = u.lessons.reduce((s, l) => s + l.cards.length, 0), sample = sampleCards(u);
  const terms = u.lessons.flatMap((l) => l.terms.slice(0, 1)).slice(0, 14);
  const modules = [...new Set(u.lessons.map((l) => l.module).filter(Boolean))];
  const i = c.units.indexOf(u), prev = c.units[i - 1], next = c.units[i + 1];
  const thin = u.lessons.length < MIN_LESSONS || unitWords(u) < MIN_WORDS;
  // search wording (scripts/seo/serp.mjs): "<topic> revision notes", "flashcards", "quiz". The subject goes in only
  // when another course has a unit with the same name, so titles never repeat it ("Foundations of Biology: Biology…")
  // and never share one; "flashcards" only when the unit has some
  const T = u.title, S = SHARED_UNIT_TITLES.has(T.toLowerCase()) ? ` (${c.name})` : "";
  const title = firstFit([...(cards ? [`${T}${S}: Revision Notes, Flashcards and Quiz`, `${T}${S}: Free Revision Notes and Flashcards`, `${T}${S}: Revision Notes and Flashcards`] : []), `${T}${S}: Free Revision Notes and Quiz`, `${T}${S}: Revision Notes and Quiz`, `${T}${S}: Revision Notes`, `${T}${S} Revision`, `${T.slice(0, 56 - S.length).replace(/\s+\S*$/, "")}…${S}`]);
  const q = qualPhrase(c.slug, c.name);
  const who = audience(c.site);
  const description = [`${u.title} revision notes${q ? ` for ${q}` : who ? ` for ${who}` : ""}: ${plural(u.lessons.length, "lesson")}, key terms, ${cards || "practice"} flashcards and a quiz with answers. Free; try five sample cards now.`,
    `${u.title} revision notes (${c.name}): ${plural(u.lessons.length, "lesson")}, key terms, ${cards || "practice"} flashcards and a quiz with answers. Free; try five sample cards.`,
    `${u.title} revision notes (${c.name}): ${plural(u.lessons.length, "lesson")}, key terms, flashcards and a quiz with answers. Free.`].find((d) => d.length <= 155) || `${u.title} revision notes (${c.name}), flashcards and a quiz. Free.`;
  const at = (l) => `${c.page}#/lesson/${l.id}`;
  // what the page's script needs: sample cards for the drill, check questions for the quiz, where the full notes are
  const pool = u.lessons.flatMap((l) => l.cards.slice(0, 3).map(([q, a]) => ({ q: inline(q), a: inline(a), l: l.title, href: at(l) })));
  const drill = pool.length <= 20 ? pool : Array.from({ length: 20 }, (_, k) => pool[Math.floor((k * pool.length) / 20)]);
  const mcqAll = u.lessons.flatMap((l) => l.mcq.map((m) => ({ ...m, lesson: l })));
  const mcq = [1, 2, 3].flatMap((d) => mcqAll.filter((m) => m.d === d).slice(0, 3)).slice(0, 9);
  const keys = u.lessons.flatMap((l) => l.keys.slice(0, 1)).slice(0, 6), pits = u.lessons.flatMap((l) => l.pits.slice(0, 1)).slice(0, 6);
  const eqs = u.lessons.flatMap((l) => l.eqs).filter(([x]) => x && x.length < 90).slice(0, 8);
  const titles = new Set(u.lessons.map((l) => l.title));
  const allLessons = new Map(c.units.flatMap((x) => x.lessons.map((l) => [l.title, { unit: x, l }])));
  const prereq = [...new Set(u.lessons.flatMap((l) => l.prereq.flatMap((x) => x.split(/\s*;\s*/)).map((x) => x.trim()).filter(Boolean)))].filter((t) => !titles.has(t)).slice(0, 5);
  const plans = c.paths.filter((p) => (p.units || []).includes(u.n));
  const data = { title: u.title, course: c.name, page: c.page, learn: `${c.page}#/learn/${u.id}`, notes: `/kit/courses/${c.slug}/notes/${u.id}.js`, cards: drill,
    mcq: mcq.map((m) => ({ q: inline(m.q), right: inline(m.right), wrong: m.wrong.map(inline), why: inline(m.why || ""), d: m.d, l: m.lesson.title })),
    keys: keys.map(plain), pits: pits.map(plain), terms: u.lessons.flatMap((l) => l.terms).slice(0, 30).map(([t, d]) => [plain(t), plain(d)]) };
  const glance = [...terms.map(([t, d]) => [plain(t), plain(d)]), ...eqs.map(([x, note]) => [plain(x), plain(note || "")])];
  // "People also ask": the unit's own flashcards that are already phrased as questions, one per lesson, up to four
  const asked = [...new Map(u.lessons.flatMap((l) => l.cards.filter(([q, an]) => /\?$/.test(plain(q)) && plain(q).length < 120 && plain(an).length > 20).slice(0, 1).map(([q, an]) => [plain(q), plain(an)]))).entries()].filter(([q]) => !sample.some((x) => plain(x.q) === q)).slice(0, 4);
  // topped up from the unit's check questions (the right answer and why), if the flashcards give fewer than four
  for (const m of mcqAll) { if (asked.length >= 4) break; const q = plain(m.q); if (/\?$/.test(q) && q.length < 140 && !asked.some(([x]) => x === q) && !mcq.includes(m)) asked.push([q, `${plain(m.right).replace(/\.?$/, ".")}${m.why ? ` ${plain(m.why)}` : ""}`]); }
  const paa = asked.length >= 2 ? faq(asked, `${u.title}: questions students ask`) : { html: "", schema: null };
  return {
    path: `topics/${c.slug}/${u.id}/index.html`, title, description, noindex: thin,
    // freshness from the content itself: the newest date a source in this unit was checked (no date if none has one)
    ...(() => { const d = u.lessons.flatMap((l) => l.srcDates).filter((x) => x <= "2026-11-23").sort().at(-1); return d ? { updated: d, updatedLabel: "Sources last checked" } : {}; })(), crumbs: [["Subjects", "subjects/"], [c.name, `topics/${c.slug}/`], [u.title, `topics/${c.slug}/${u.id}/`]],
    head: `<script type="application/json" id="topic-data">${jsonLd(data)}</script>`,
    schema: [{ "@type": "Course", name: `${c.name}: ${u.title}`, description, url: `https://getgradify.com${c.page}#/learn/${u.id}`, provider: { "@id": "https://getgradify.com/#org" }, isAccessibleForFree: true, inLanguage: "en-GB", hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `PT${Math.max(1, Math.round(u.lessons.length * 0.25))}H` }, offers: { "@type": "Offer", price: "0", priceCurrency: "GBP", category: "Free" } },
      ...(terms.length ? [{ "@type": "DefinedTermSet", name: `${u.title} key terms`, hasDefinedTerm: terms.map(([t, d]) => ({ "@type": "DefinedTerm", name: plain(t), description: plain(d) })) }] : []),
      ...(paa.schema ? [paa.schema] : []),
      ...(sample.length ? [flashcardQuiz(`${u.title} flashcards`, u.title, sample.map((x) => [plain(x.q), plain(x.a)]))].filter(Boolean) : []),
      ...(mcq.length ? [{ "@type": "Quiz", name: `${u.title} quick quiz`, about: u.title, educationalLevel: c.name, hasPart: mcq.map((m) => ({ "@type": "Question", eduQuestionType: "Multiple choice", text: plain(m.q), acceptedAnswer: { "@type": "Answer", text: plain(m.right) } })) }] : [])],
    body: `<div data-topic>
    <h1>${esc(u.title)}: revision notes</h1>
    <p class="answer">${esc(c.unitWord)} ${u.n} of ${esc(c.site)}'s free ${esc(c.name)} course: ${plural(u.lessons.length, "lesson")}${modules.length ? ` covering ${esc(modules.join("; "))}` : ""}, with ${cards ? plural(cards, "review card") : "review cards"}, practice questions and five mind maps for every lesson.</p>
    ${eqs[0] ? coreRule(`${esc(plain(eqs[0][0]))}${eqs[0][1] ? ` (${esc(plain(eqs[0][1]))})` : ""}`, "Key formula") : keys[0] ? coreRule(inline(keys[0]), "Key idea") : ""}
    <p><a class="btn btn-primary lg" href="${c.page}#/learn/${u.id}"><span>Practise all ${cards || ""} cards free</span> <span aria-hidden="true">→</span></a></p>
    <div class="topic-bar no-print" aria-label="Study tools for this topic">
      <button type="button" class="mini" data-listen>▶ Listen (2 min)</button><button type="button" class="mini" data-print="cheat">Print cheat sheet</button><button type="button" class="mini" data-t="csv">Export to Anki / Quizlet</button>
      <details class="more-tools"><summary class="mini">More</summary><div><button type="button" class="mini" data-focus>Focus mode</button><button type="button" class="mini" data-print="blurting">Print blurting sheet</button><button type="button" class="mini" data-print="cards">Print index cards</button><button type="button" class="mini" data-t="md">Copy as Markdown</button><button type="button" class="mini" data-t="slides">Copy as slide bullets</button><button type="button" class="mini" data-t="prompt">Copy a study prompt</button><button type="button" class="mini" data-t="embed">Embed this deck</button></div></details>
      <span class="topic-msg" role="status" aria-live="polite"></span>
    </div>
    ${toc([["glance", "Key terms"], ["cards", "Cards"], ["quiz", "Quiz"], ["drill", "60-second drill"], ["map", "Mind map"], ["lessons", "Lessons"], ["check-in", "Check-in"]])}
    ${glance.length ? `<section class="glance" id="glance"><h2>Key terms and formulas at a glance</h2><dl>${glance.slice(0, 12).map(([t, d]) => { const ge = c.terms?.get(termKey(t)); return `<div><dt>${ge?.indexed ? `<a href="/terms/${ge.slug}/">${esc(t)}</a>` : esc(t)}</dt>${d ? `<dd>${esc(d)}</dd>` : ""}<dd class="glance-copy no-print"><button type="button" class="mini" data-copy="${esc(d ? `${t}: ${d}` : t)}" aria-label="Copy ${esc(t)}">Copy</button></dd></div>`; }).join("")}</dl></section>` : ""}
    ${sample.length ? `<section id="cards"><h2>Five sample cards</h2><p>Answer each from memory, then open it to check. Still foggy? Each card has the plain-English version.</p>${sample.map((s, k) => `<details class="flash" id="card-${k + 1}"><summary>${inline(s.q)}</summary><p>${inline(s.a)} <a href="${at(s.lesson)}">From “${esc(s.lesson.title)}” →</a></p>${s.lesson.lead ? `<p class="plain"><b>In plain English:</b> ${esc(firstSentence(s.lesson.lead))}${s.lesson.keys[0] ? ` <b>Key idea:</b> ${esc(plain(s.lesson.keys[0]))}` : ""}</p>` : ""}</details>`).join("")}</section>` : ""}
    ${(() => { // exam-style questions from the unit's lessons, each with its mark scheme folded under it (one per lesson, up to three)
      const ex = u.lessons.flatMap((l) => l.exam.slice(0, 1).map((q) => ({ q, l }))).slice(0, 3);
      return ex.length ? `<section class="lesson-exam topic-exam" id="exam"><h2>Exam-style questions on ${esc(u.title)}</h2><p>Written in the style of exam questions, with a mark scheme for each. Answer first, then open the mark scheme and count your points.</p><ol class="qbank exambank">${ex.map(({ q, l }) => `<li><p class="ex-meta"><span class="ex-marks">${q.marks} mark${q.marks === 1 ? "" : "s"}</span>${q.command ? `<span class="ex-cmd"><b>${esc(q.command)}</b></span>` : ""}<span class="ex-from">From <a href="${c.page}#/lesson/${esc(l.id)}">${esc(l.title)}</a></span></p><b>${inline(q.q)}</b><details><summary>Show the mark scheme</summary><p class="ex-k">One mark for each point, up to ${q.marks}${q.links?.length ? "; full marks need the linking point" : ""}:</p><ul class="ex-points">${q.points.map((pt, i) => `<li>${inline(pt)}${q.links?.includes(i) ? ` <em class="ex-link">linking mark</em>` : ""}</li>`).join("")}</ul><p class="ex-k">Model answer</p><p>${inline(q.model)}</p><p class="ex-prov">Written by Gradify${q.checked ? ` · checked by ${esc(q.checked)}` : " · not yet checked by a teacher"}. Not from a past paper.</p></details></li>`).join("")}</ol></section>` : "";
    })()}
    ${mcq.length ? `<section class="quiz" id="quiz"><h2>Quick quiz: test yourself on ${esc(u.title)}</h2><p>${mcq.length} questions from the course, from foundation recall to stretch. Pick an answer, then say whether you knew it or guessed.</p><div class="quiz-live" hidden></div><ol class="quiz-static">${mcq.map((m) => `<li><b>${inline(m.q)}</b> <small>(${LEVEL[m.d][1]})</small><details><summary>Show the answer</summary><p>${inline(m.right)}.${m.why ? ` ${inline(m.why)}` : ""}</p></details></li>`).join("")}</ol></section>` : ""}
    ${drill.length >= 5 ? `<section id="drill"><h2>60-second rapid recall drill</h2><p>Race the clock through ${drill.length} cards. Press <kbd>Space</kbd> to flip, then <kbd>1</kbd> if you got it or <kbd>2</kbd> if you didn't.</p><div class="drill" data-drill><button type="button" class="btn btn-primary" data-drill-start><span>Start the drill</span></button></div></section>` : ""}
    ${keys.length ? `<h2>Key takeaways</h2><ul class="keys">${keys.map((k) => `<li>${inline(k)}</li>`).join("")}</ul>` : ""}
    ${pits.length ? `<h2>Common mistakes in ${esc(u.title)}</h2><ul class="pits">${pits.map((k) => `<li>${inline(k)}</li>`).join("")}</ul>${c.hasTraps ? `<p>More traps across the course: <a href="/exam-traps/${c.slug}/">${esc(c.name)} exam traps</a>.</p>` : ""}` : ""}
    <section id="map"><h2>${esc(u.title)} mind map</h2>${mindMap(c, u)}</section>
    <section id="lessons"><h2>Lessons in this ${esc(c.unitWord.toLowerCase())}</h2>
    <ol>${u.lessons.map((l) => `<li><a href="${at(l)}"><b>${esc(l.title)}</b></a>${l.lead ? `<br>${esc(firstSentence(l.lead))}` : ""}</li>`).join("")}</ol></section>
    ${terms.length ? `<h2>Key terms</h2><dl>${terms.map(([t, d]) => { const e = c.terms?.get(termKey(t)); return `<dt>${e?.indexed ? `<a href="/terms/${e.slug}/">${inline(t)}</a>` : inline(t)}</dt><dd>${inline(d)}</dd>`; }).join("")}</dl>` : ""}
    ${(() => { // every key term in the topic's lessons that has its own page, not just the first of each lesson
      const shown = new Set(terms.map(([t]) => termKey(t))), all = [...new Map(u.lessons.flatMap((l) => l.terms).map(([t]) => [termKey(t), c.terms?.get(termKey(t))]).filter(([k, e]) => e?.indexed && !shown.has(k))).values()].slice(0, 24);
      return all.length ? `<section class="related" aria-label="All key terms in ${esc(u.title)}"><h2>All key terms in this topic</h2><ul class="cards">${all.map((e) => `<li><a href="/terms/${e.slug}/">${esc(titleCase(e.name))}</a></li>`).join("")}</ul></section>` : "";
    })()}
    ${u.cross?.length ? `<h2>The same ideas in other subjects</h2><ul class="cards">${u.cross.map((r) => `<li><a href="/topics/${r.c.slug}/${r.u.id}/">${esc(r.u.title)}</a><span>${esc(r.c.name)} · shares ${r.terms.slice(0, 3).map((k) => esc(c.terms?.get(k)?.name || k)).join(", ")}</span></li>`).join("")}</ul>` : ""}
    ${paa.html}
    ${prereq.length ? `<h2>Check these first</h2><p>This ${esc(c.unitWord.toLowerCase())} builds on:</p><ul>${prereq.map((t) => { const hit = allLessons.get(t); return `<li>${hit ? `<a href="/topics/${c.slug}/${hit.unit.id}/">${esc(t)}</a> <small>(${esc(hit.unit.title)})</small>` : esc(t)}</li>`; }).join("")}</ul>` : ""}
    <section class="check-in no-print" id="check-in"><h2>How confident are you on ${esc(u.title)}?</h2><p>Your answer stays in this browser. We'll put it in your review list: low comes back tomorrow, medium in 3 days, strong in a week.</p><div class="chips" data-confidence><button type="button" class="chip" data-level="low">Low</button><button type="button" class="chip" data-level="medium">Medium</button><button type="button" class="chip" data-level="strong">Strong</button></div><p><button type="button" class="mini" data-reviewed>Mark topic reviewed</button> <button type="button" class="mini" data-remind>Remind me in 3 days (.ics)</button> <span class="checkin-msg" role="status" aria-live="polite"></span></p></section>
    <h2>How to revise ${esc(u.title)}</h2><p>Test yourself before you re-read: answer the flashcards from memory, review the ones you miss after 1, 3 and 7 days, and finish with the practice questions. <a href="/guides/active-recall/">How active recall works</a>. Got your own lecture notes on this? <a href="/pdf-to-flashcards/">Turn them into flashcards</a> checked against what you wrote.</p>
    <nav class="unit-nav" aria-label="Next and previous topics">${prev ? `<a href="/topics/${c.slug}/${prev.id}/">← Previous: ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a href="/topics/${c.slug}/${next.id}/">What to study next: ${esc(next.title)} →</a>` : ""}</nav>
    ${plans.length ? related("Study plans that include this topic", plans.slice(0, 6).map((p) => [`study-plan/${c.slug}-${p.id}/`, p.name, p.sub || ""])) : ""}
    ${related(`More ${c.name}`, [[`topics/${c.slug}/`, `All ${c.name} topics`, ""], ...(siteDir(c) ? [[`${siteDir(c)}/`, c.site || siteDir(c), "the whole subject site"]] : []), ...(c.hasQ ? [[`questions/${c.slug}/`, `${c.name} practice questions`, "with answers"]] : []), ...c.units.filter((x) => x.id !== u.id).slice(Math.max(0, i - 2), Math.max(0, i - 2) + 3).map((x) => [`topics/${c.slug}/${x.id}/`, x.title, plural(x.lessons.length, "lesson")])])}
    </div>`,
  };
}

// a subject's topics hub in a search result: qualifications only where coverage.js backs them, else who it's for
function courseHubTitle(c) {
  const q = qualPhrase(c.slug, c.name);
  const qt = qualTitle(c.slug);
  const inName = (x) => c.name.toLowerCase().includes(String(x).toLowerCase());
  return firstFit([...(q && !inName(q) ? [`${c.name} Revision Notes for ${titleCase(q)}`, `${c.name} Revision Notes: ${qt}`] : []), `${c.name} Revision Notes: Free Topics and Flashcards · Gradify`, `${c.name} Revision Notes: Free Topics and Flashcards`, `${c.name} Revision Notes and Flashcards`]);
}
function courseHubDesc(c, lessons) {
  const q = qualPhrase(c.slug, c.name), who = audience(c.site);
  const d = `Free ${c.name} revision notes${q ? ` for ${q}` : who ? ` for ${who}` : ""}: ${plural(c.units.length, c.unitWord.toLowerCase())} and ${plural(lessons, "lesson")}, each with flashcards, practice questions and a mind map.`;
  return d.length <= 155 ? d : `Free ${c.name} revision notes: ${plural(c.units.length, c.unitWord.toLowerCase())} and ${plural(lessons, "lesson")}, each with flashcards, practice questions and a mind map.`;
}
// A subject's front door (audit: "one front door per subject"): its hub links to everything Gradify has for it, so the
// question, trap, revision, plan and library hubs are sections of one subject page rather than rival starting points.
export function frontDoor(c) {
  const clusters = CLUSTERS.filter((x) => x.course === c.slug);
  const specs = specsFor(c.slug);
  const items = [
    [c.page, `The ${c.name} course`, `${plural(c.units.reduce((n, u) => n + u.lessons.length, 0), "lesson")} with flashcards and progress`],
    ...specs.map((sp) => [`/explore.html#/spec/${encodeURIComponent(sp.id)}`, `${sp.title} specification`, "every point, matched to its lessons"]),
    ["/exam-boards/", "Exam boards and qualifications", "how closely the course matches yours"],
    ...(subjectSpecs(c.slug).length ? [["#specifications", "UK specifications", "every one in our directory, by level"]] : []),
    ...(c.hasQ ? [[`/questions/${c.slug}/`, "Practice questions", "with answers, by topic"]] : []),
    ...(c.hasTraps ? [[`/exam-traps/${c.slug}/`, "Exam traps", "The mistakes that cost marks"]] : []),
    ...clusters.map((x) => [`/revision/${x.slug}/`, x.h1.replace(/:.*$/, ""), "revision hub: calculators and questions"]),
    ...(c.paths.length ? [["#study-plans", "Study plans", plural(c.paths.length, "week-by-week plan")]] : []),
    ["/library/", "Student library", "flashcard sets shared by students"],
  ];
  return `<nav class="front-door" aria-labelledby="everything-${c.slug}"><h2 id="everything-${c.slug}">Everything for ${esc(c.name)}</h2><ul class="cards">${items.map(([u, n, d]) => `<li><a href="${u}">${esc(n)}</a><span>${esc(d)}</span></li>`).join("")}</ul></nav>`;
}

// every specification the directory holds for the subject, or plainly that it holds none
function specList(c) {
  const groups = subjectSpecs(c.slug), n = groups.reduce((a, [, l]) => a + l.length, 0);
  const head = `<h2 id="specifications">UK specifications for ${esc(c.name)}</h2>`;
  if (!n) return `${head}<p>Our <a href="/exam-boards/">directory of UK specifications</a> holds none for ${esc(c.name)}.</p>`;
  return `${head}<p>${plural(n, "specification")} from our <a href="/exam-boards/">directory of awarding bodies and regulators</a>${c.slug === "gcse" ? ", for the GCSE subjects this course touches" : ""}. Each links to its official page. Listing one doesn't mean the course is written to it.</p>
    ${specGroups(groups)}`;
}
const specGroups = (groups) => groups.map(([h, list]) => `<details><summary>${esc(h)} (${list.length})</summary><ul>${list.map((s) => `<li><b>${esc(s.board)}</b>: <a href="${esc(s.href)}" rel="noopener">${esc(s.name)}</a> <small>${esc(s.qual)}${s.code ? `, ${esc(s.code)}` : ""}</small></li>`).join("")}</ul></details>`).join("");
const count = (groups) => groups.reduce((a, [, l]) => a + l.length, 0);

// a subject with no course: its specifications, and the tools that make study material from a learner's own notes
function extraPage({ slug, name }) {
  const groups = extraSpecs(slug), n = count(groups);
  return {
    path: `subjects/${slug}/index.html`, title: firstFit([`${name}: UK Specifications and Exam Boards`, `${name}: UK Specifications`, name]), updated: "2026-12-29",
    description: fitDesc(`${name}: ${plural(n, "UK specification")} by level and awarding body, each linked to its official page.`),
    crumbs: [["Subjects", "subjects/"], [name, `subjects/${slug}/`]],
    body: `<h1>${esc(name)}: UK specifications</h1><p class="answer">${plural(n, "specification")} from our <a href="/exam-boards/">directory of awarding bodies and regulators</a>, each linked to its official page. Gradify has no ${esc(name)} course: you can still turn your own notes into study material.</p>
    <p><a class="btn" href="/notes-to-flashcards/">Make flashcards from my notes</a></p>
    ${specGroups(groups)}
    <h2>More subjects with specifications only</h2><ul class="link-list">${EXTRA_SUBJECTS.filter((x) => x.slug !== slug).map((x) => `<li><a href="/subjects/${x.slug}/">${esc(x.name)}</a></li>`).join("")}</ul>
    <p><a href="/subjects/">All subjects</a></p>`,
  };
}

function coursePage(c) {
  const lessons = c.units.reduce((s, u) => s + u.lessons.length, 0);
  return {
    path: `topics/${c.slug}/index.html`, title: courseHubTitle(c), description: courseHubDesc(c, lessons),
    crumbs: [["Subjects", "subjects/"], [c.name, `topics/${c.slug}/`]], ogType: "website",
    schema: [{ "@type": "Course", name: c.name, description: `Free ${c.name} course on ${c.site}`, url: `https://getgradify.com${c.page}`, provider: { "@id": "https://getgradify.com/#org" }, isAccessibleForFree: true, hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" }, offers: { "@type": "Offer", price: "0", priceCurrency: "GBP", category: "Free" } }],
    body: `<h1>${esc(c.name)} revision notes by topic</h1><p class="answer">${plural(lessons, "free lesson")} in ${plural(c.units.length, c.unitWord.toLowerCase())}, each with flashcards, practice questions and mind maps. Pick a topic to see its lessons, key terms and sample flashcards.</p>
    <p><a class="btn btn-primary lg" href="${c.page}"><span>Open the ${esc(c.name)} course</span></a></p>
    ${siteLinks(c)}
    ${frontDoor(c)}
    ${starterKit(familyOf(c.slug), c.name)}
    <h2>Topics</h2><ul class="cards">${c.units.map((u) => `<li><a href="/topics/${c.slug}/${u.id}/">${esc(u.title)}</a><span>${esc(c.unitWord)} ${u.n} · ${plural(u.lessons.length, "lesson")}</span></li>`).join("")}</ul>
    ${c.paths.length ? `<h2 id="study-plans">Study plans</h2><ul class="cards">${c.paths.map((p) => `<li><a href="/study-plan/${c.slug}-${p.id}/">${esc(p.name)}</a><span>${esc(p.sub || "")}</span></li>`).join("")}</ul>` : ""}
    ${specList(c)}
    ${subjectExtras(c)}
    ${stagesBlock()}`,
  };
}
// the subject site the course lives on, and its 3D page where it has one (both linked from few other pages)
function siteDir(c) {
  const dir = String(c.page || "").split("/").filter(Boolean)[0];
  return dir && /gradify$/.test(dir) && existsSync(new URL(`../../${dir}/index.html`, import.meta.url)) ? dir : null;
}
function siteLinks(c) {
  const dir = siteDir(c);
  if (!dir) return "";
  const has = (f) => existsSync(new URL(`../../${dir}/${f}`, import.meta.url));
  const extras = [has("3d.html") && `<a href="/${dir}/3d.html">interactive 3D models</a>`, has("body.html") && `a <a href="/${dir}/body.html">3D muscle map</a>`, has("tools/index.html") && `<a href="/${dir}/tools/">free calculators</a>`].filter(Boolean);
  return `<p>Part of <a href="/${dir}/">${esc(c.site || dir)}</a>${extras.length ? `, which also has ${extras.length > 1 ? `${extras.slice(0, -1).join(", ")} and ${extras.at(-1)}` : extras[0]}` : ""}.</p>`;
}
// the rest of a subject hub, all from what exists: how closely the course matches a qualification (only what
// kit/curriculum/coverage.js can back up), where to practise, the subject's key terms, and exam preparation
// free calculators that fit a subject (only tools that exist under /tools/)
const SUBJECT_TOOLS = {
  chemistry: [["chemical-equation-balancer", "Chemical equation balancer"], ["moles-calculator", "Moles calculator"], ["titration-calculator", "Titration calculator"], ["relative-formula-mass-calculator", "Relative formula mass calculator"], ["empirical-formula-calculator", "Empirical formula calculator"], ["ph-calculator", "pH calculator"], ["percentage-yield-calculator", "Percentage yield calculator"], ["atom-economy-calculator", "Atom economy calculator"], ["specific-heat-capacity-calculator", "Specific heat capacity calculator"], ["significant-figures-calculator", "Significant figures calculator"], ["molarity-calculator", "Molarity calculator"], ["dilution-calculator", "Dilution calculator"], ["unit-converter", "Science unit converter"], ["standard-deviation-calculator", "Standard deviation calculator"]],
  biology: [["punnett-square-calculator", "Punnett square calculator"], ["lincoln-index-calculator", "Lincoln index calculator"], ["simpsons-diversity-index-calculator", "Simpson's diversity index calculator"], ["chi-squared-calculator", "Chi-squared calculator"], ["hardy-weinberg-calculator", "Hardy–Weinberg calculator"], ["percentage-change-calculator", "Percentage change calculator"], ["magnification-calculator", "Magnification calculator"], ["standard-deviation-calculator", "Standard deviation calculator"], ["unit-converter", "Science unit converter"]],
  physics: [["speed-distance-time-calculator", "Speed, distance and time calculator"], ["ohms-law-calculator", "Ohm's law calculator"], ["specific-heat-capacity-calculator", "Specific heat capacity calculator"], ["significant-figures-calculator", "Significant figures calculator"], ["percentage-change-calculator", "Percentage change calculator"], ["unit-converter", "Science unit converter"], ["standard-deviation-calculator", "Standard deviation calculator"]],
  pharmacy: [["dilution-calculator", "Dilution calculator"], ["molarity-calculator", "Molarity calculator"], ["unit-converter", "Science unit converter"]],
  medicine: [["unit-converter", "Science unit converter"], ["dilution-calculator", "Dilution calculator"]],
  nursing: [["unit-converter", "Science unit converter"], ["dilution-calculator", "Dilution calculator"]],
  ecology: [["lincoln-index-calculator", "Lincoln index calculator"], ["simpsons-diversity-index-calculator", "Simpson's diversity index calculator"], ["chi-squared-calculator", "Chi-squared calculator"], ["standard-deviation-calculator", "Standard deviation calculator"], ["magnification-calculator", "Magnification calculator"]],
  psychology: [["chi-squared-calculator", "Chi-squared calculator"], ["standard-deviation-calculator", "Standard deviation calculator"]],
  sociology: [["standard-deviation-calculator", "Standard deviation calculator"]],
  maths: [["quadratic-equation-solver", "Quadratic equation solver"], ["speed-distance-time-calculator", "Speed, distance and time calculator"], ["percentage-change-calculator", "Percentage change calculator"], ["significant-figures-calculator", "Significant figures calculator"], ["chi-squared-calculator", "Chi-squared calculator"], ["standard-deviation-calculator", "Standard deviation calculator"]],
  research: [["chi-squared-calculator", "Chi-squared calculator"], ["standard-deviation-calculator", "Standard deviation calculator"]],
  sport: [["standard-deviation-calculator", "Standard deviation calculator"]],
};
function subjectExtras(c) {
  const cov = coverageOf(c.slug).serves;
  const covHtml = cov.map((x) => x.q ? `<li><b>${esc(QUALIFICATIONS[x.q]?.name || x.q)}</b>: ${esc(STATUS[x.status].name)}. <span>${esc(x.note || STATUS[x.status].line)}</span></li>` : `<li><b>${esc(STATUS.gradify.name)}</b>. <span>${esc(STATUS.gradify.line)}</span></li>`).join("");
  const keyTerms = [...(c.terms?.values() || [])].filter((e) => e.indexed && e.courses.includes(c.slug))
    .sort((a, b) => Number(Boolean(TERM_EXTRAS[b.slug])) - Number(Boolean(TERM_EXTRAS[a.slug])) || b.uses.length - a.uses.length).slice(0, 18);
  const practise = [[c.page.replace(/^\//, ""), `The ${c.name} course`, "lessons, flashcards and progress"], ...(c.hasQ ? [[`questions/${c.slug}/`, `${c.name} practice questions`, "with answers"]] : []), ...(c.hasTraps ? [[`exam-traps/${c.slug}/`, `${c.name} exam traps`, "The mistakes that cost marks"]] : [])];
  return `<h2>How closely it matches your qualification</h2><ul class="coverage">${covHtml}</ul><p class="small">Always check your own specification. <a href="/exam-boards/">How Gradify labels coverage</a>.</p>
    <h2>Practise and check</h2><ul class="cards">${practise.map(([u, n, d]) => `<li><a href="/${u}">${esc(n)}</a><span>${esc(d)}</span></li>`).join("")}</ul>
    ${keyTerms.length ? `<h2>Key ${esc(c.name)} terms</h2><ul class="cards">${keyTerms.map((e) => `<li><a href="/terms/${e.slug}/">${esc(titleCase(e.name))}</a></li>`).join("")}</ul><p><a href="/terms/">Every key term A to Z</a></p>` : ""}
    ${CLUSTERS.some((x) => x.course === c.slug) ? `<h2>${esc(c.name)} revision topics</h2><ul class="cards">${CLUSTERS.filter((x) => x.course === c.slug).map((x) => `<li><a href="/revision/${x.slug}/">${esc(x.h1)}</a><span>calculators, formulae and ${x.questions.length} practice questions</span></li>`).join("")}</ul>` : ""}
    ${SUBJECT_TOOLS[c.slug] ? `<h2>Free ${esc(c.name)} calculators</h2><ul class="cards">${SUBJECT_TOOLS[c.slug].map(([t, n]) => `<li><a href="/tools/${t}/">${esc(n)}</a></li>`).join("")}</ul>` : ""}
    <h2>Exam preparation</h2><ul class="cards"><li><a href="/exam-prep/">Exam preparation</a><span>planners, technique and practice in order</span></li><li><a href="/guides/command-words/">Command words</a><span>what state, explain and evaluate want</span></li><li><a href="/guides/active-recall/">Active recall</a><span>the revision method that works</span></li></ul>`;
}

// /subjects/: every subject on one page, with each kind of free resource it has and how closely it matches a
// qualification (from kit/curriculum/coverage.js). The subject hubs themselves are the /topics/<subject>/ pages.
const SUBJECT_GROUPS = () => [
  ["Sciences, health and medicine", FAMILY.science],
  ["Maths, finance and computing", [...FAMILY.maths, "computing"]],
  ["Humanities, arts and social sciences", FAMILY.words],
  ["Languages", FAMILY.language],
];
function subjectsIndex(all) {
  const rank = ["verified", "mapped", "aligned", "gradify"];
  const label = (c) => { const sv = coverageOf(c.slug).serves, best = [...sv].sort((a, b) => rank.indexOf(a.status) - rank.indexOf(b.status))[0];
    return best.status === "gradify" ? "Gradify curriculum" : `${STATUS[best.status].name}: ${sv.filter((x) => x.status === best.status).map((x) => QUALIFICATIONS[x.q]?.name.replace(/ \(.*\)$/, "") || x.q).join(", ")}`; };
  const row = (c) => `<li><a href="/topics/${c.slug}/">${esc(c.name)}</a><span>${plural(c.units.reduce((n, u) => n + u.lessons.length, 0), "lesson")}${c.paths.length ? ` · ${plural(c.paths.length, "study plan")}` : ""}</span><p class="sj-links"><a href="${c.page}">course</a>${c.hasQ ? `<a href="/questions/${c.slug}/">questions</a>` : ""}${c.hasTraps ? `<a href="/exam-traps/${c.slug}/">exam traps</a>` : ""}</p><small class="sj-fit">${esc(label(c))}</small></li>`;
  const placed = new Set(SUBJECT_GROUPS().flatMap(([, l]) => l));
  const groups = [...SUBJECT_GROUPS().map(([h, l]) => [h, all.filter((c) => l.includes(c.slug))]), ["Study skills, school and careers", all.filter((c) => !placed.has(c.slug))]].filter(([, l]) => l.length);
  const lessons = all.reduce((n, c) => n + c.units.reduce((m, u) => m + u.lessons.length, 0), 0);
  return {
    path: "subjects/index.html", title: "All Subjects: Free Revision Notes, Courses and Questions", ogType: "website", updated: "2026-12-29",
    description: fitDesc(`Every subject on Gradify: ${all.length} free courses and ${lessons.toLocaleString("en-GB")} lessons, with revision notes, practice questions, exam traps and study plans.`),
    crumbs: [["Subjects", "subjects/"]],
    // Google's course list: an ItemList on a summary page, each item the URL of a course page that has its own Course data
    schema: [{ "@type": "ItemList", name: "Free Gradify courses", itemListElement: all.filter((c) => c.page).map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `https://getgradify.com${c.page}` })) }],
    body: `<h1>All subjects</h1><p class="answer">${all.length} free courses with ${lessons.toLocaleString("en-GB")} lessons. Each subject has revision notes by topic, review cards, practice questions with answers, its common exam mistakes and week-by-week study plans. Each also says honestly how closely it matches a qualification.</p>
    <div data-study-picker><p><a href="/explore.html#/pathways">Find your exact specification by level, subject and exam board</a> · <a href="/exam-boards/">Browse by exam board</a></p></div>
    ${groups.map(([h, list]) => `<h2>${esc(h)}</h2><ul class="cards">${list.map(row).join("")}</ul>`).join("\n    ")}
    <h2>More subjects: specifications only</h2><p>No Gradify course yet. Each page lists the subject's specifications by level and awarding body.</p><ul class="link-list">${EXTRA_SUBJECTS.map((x) => `<li><a href="/subjects/${x.slug}/">${esc(x.name)}</a></li>`).join("")}</ul>
    <p class="small">What the labels mean: <a href="/exam-boards/">exam boards and qualifications</a>. Verified means checked outcome by outcome against the official specification; no course is verified yet.</p>`,
  };
}
// ---------- study plans ----------
const FAMILY = {
  science: ["biology", "chemistry", "physics", "ecology", "engineering", "medicine", "dentistry", "veterinary", "nursing", "pharmacy", "health", "sport"],
  maths: ["maths", "finance", "investing"],
  words: ["history", "literature", "law", "sociology", "psychology", "art", "music", "design", "teaching", "research"],
  language: ["japanese", "spanish"],
};
const TIPS = {
  science: ["Learn definitions word for word with flashcards: mark schemes reward exact terms.", "Draw every process (cycles, pathways, mechanisms) from memory on a blank page, then check it.", "Mix calculation and data questions from different topics in one session so you learn to spot which method each needs."],
  maths: ["Do problems, not notes: cover the worked example and solve it yourself before reading on.", "Interleave question types in each session; exams don't tell you which method to use.", "Keep an error log and redo every wrong question a week later."],
  words: ["Turn each topic into exam-style questions and plan answers from memory in five minutes.", "Make flashcards for the key evidence, cases, dates and quotations your arguments need.", "Write at least one timed answer a week and compare it with the mark scheme or model answers."],
  language: ["Review vocabulary daily with spaced repetition, in both directions.", "Say answers aloud: speaking is recall too.", "Learn grammar through example sentences you can recall, not rules alone."],
  general: ["Test yourself before you re-read: answer each lesson's flashcards from memory first.", "Space your reviews: come back after 1, 3 and 7 days.", "Apply it: use each lesson's practice questions or a real example from your own work."],
};
const familyOf = (slug) => Object.keys(FAMILY).find((k) => FAMILY[k].includes(slug)) || "general";

// June 2027 exams for the study plans that have them, by board: AQA (data/exams/aqa-2027.json, scripts/exams/aqa-exams.mjs)
// Pearson Edexcel (data/exams/edexcel-2027.json, scripts/exams/edexcel-exams.mjs), OCR (data/exams/ocr-2027.json,
// scripts/exams/ocr-exams.mjs) and WJEC Eduqas (data/exams/eduqas-2027.json, scripts/exams/eduqas-exams.mjs). Dates from each board's final
// timetable, marks and weightings from its specification, each source linked on the page.
const examData = (f) => JSON.parse(readFileSync(new URL(`data/exams/${f}`, root), "utf8")).plans;
const AQA_EXAMS = examData("aqa-2027.json"), EDEXCEL_EXAMS = examData("edexcel-2027.json"), OCR_EXAMS = examData("ocr-2027.json"), EDUQAS_EXAMS = examData("eduqas-2027.json");
const examsFor = (key) => [AQA_EXAMS[key], ...(EDEXCEL_EXAMS[key] || []), OCR_EXAMS[key], EDUQAS_EXAMS[key]].filter(Boolean);
/** the study plans with each board's June 2027 exams, board by board (llms.txt lists them this way) */
export function examsByBoard() {
  const out = new Map();
  for (const [plans] of [[AQA_EXAMS], [EDEXCEL_EXAMS], [OCR_EXAMS], [EDUQAS_EXAMS]]) {
    for (const [plan, v] of Object.entries(plans)) for (const e of [].concat(v)) {
      if (!out.has(e.board)) out.set(e.board, []);
      const dates = e.papers.map((x) => x.date).filter(Boolean).sort();
      // a sitting is a date and session: the tiers (1F, 1H) and language options (1A, 1B …) of one paper share it
      const sittings = new Set(e.papers.filter((x) => x.date).map((x) => `${x.date} ${x.session}`)).size;
      out.get(e.board).push({ plan, qualification: e.qualification, series: e.series, sittings, first: dates[0], last: dates.at(-1) });
    }
  }
  return [...out].map(([board, list]) => ({ board, list }));
}
const BOARD_PAGE = { AQA: "AQA's dates and timetables", "Pearson Edexcel": "Pearson's exam timetables", OCR: "OCR's key dates and timetables", "WJEC Eduqas": "Eduqas's key dates and timetables" };
const longDay = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
function examTable(e) {
  // one row per paper: tiers (1F, 1H) and a choice of programming language (1A, 1B …) sit on the same date
  const rows = [];
  for (const x of e.papers) {
    const base = x.nea ? x.code : x.code.replace(/[A-Z]$/, ""), same = !x.nea && rows.find((r) => r.base === base && r.date === x.date);
    if (same) { same.codes.push(x.code); same.merged = true; continue; }
    rows.push({ ...x, base, codes: x.codes || [x.code] });
  }
  for (const r of rows) if (r.merged) {
    const tiered = r.codes.every((c) => /[FH]$/.test(c));
    r.note = tiered ? "Foundation or Higher" : "one per programming language";
    if (!tiered) r.name = r.name.replace(/\s*\((?:Option [A-Z] - )?[^)]*\)\s*/, " ").trim().replace(/ On screen$/, " (on screen)");
  }
  const what = rows.some((r) => r.assesses);
  return `<h3>If you sit ${esc(e.qualification)}</h3>
    <div class="scroll"><table class="exam-table"><thead><tr><th>Paper</th><th>Date</th><th>Length</th><th>Marks</th><th>Of the grade</th>${what ? "<th>What's assessed</th>" : ""}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${esc(r.nea ? "Non-exam assessment" : r.name)}<br><small>${esc(r.codes.join(", "))}${r.note ? ` (${esc(r.note)})` : ""}</small></th><td data-label="Date">${r.nea ? (r.due ? `Coursework: your school sends ${esc(e.board)} the marks by ${esc(longDay(r.due))}` : `Coursework, marked by your school and moderated by ${esc(e.board)}`) : `${esc(longDay(r.date))}, ${r.session === "am" ? "morning" : "afternoon"}`}</td><td data-label="Length">${r.nea ? "–" : esc(r.duration)}</td><td data-label="Marks">${r.marks ?? "–"}</td><td data-label="Of the grade">${r.weight ? `${esc(String(r.weight))}%` : "–"}</td>${what ? `<td data-label="What's assessed">${esc(r.assesses || "")}</td>` : ""}</tr>`).join("")}</tbody></table></div>
    <p class="exam-src"><small>Sources: ${e.sources.map((s) => `<a href="${esc(s.url)}" rel="noopener">${esc(s.what)}</a>`).join("; ")}; read ${esc(longDay(e.sources[0].read).replace(/^\w+, /, ""))}. Timetables can change: check <a href="${esc(e.sources[0].page)}" rel="noopener">${esc(BOARD_PAGE[e.board] || `${e.board}'s timetable`)}</a> before your exam.</small></p>`;
}
function examsBlock(key) {
  const list = examsFor(key); if (!list.length) return "";
  return `<h2 id="exams">Your exams in June 2027</h2>
    <p>Find your exam board below. Each paper's date and length are from the board's final timetable, and its marks and weighting from the board's specification. If your board isn't here, its papers and dates are different: check its own timetable.</p>
    ${list.map(examTable).join("\n    ")}`;
}

// a study plan's first steps: week 1's first topic, its quiz, then the subject's practice questions
function planNext(c, u) {
  const out = [];
  if (u) {
    out.push([`topics/${c.slug}/${u.id}/`, `Start week 1: ${u.title}`, "Notes, key terms, flashcards and a mind map"]);
    const n = unitQuiz(u); if (n) out.push([`topics/${c.slug}/${u.id}/#quiz`, `Quiz yourself on ${u.title}`, `${n} questions, with answers`]);
  }
  if (c.hasQ) out.push([`questions/${c.slug}/`, `${c.name} practice questions`, "Exam-style, with answers"]);
  else if (c.hasTraps) out.push([`exam-traps/${c.slug}/`, `${c.name} exam traps`, "The mistakes that cost marks"]);
  return whereNext(out.slice(0, 3));
}
function planPage(c, p) {
  const byN = new Map(c.allUnits.map((u) => [u.n, u])), parsed = new Map(c.units.map((u) => [u.n, u]));
  const units = (p.units || []).map((n) => byN.get(n)).filter(Boolean).map((u) => {
    const pick = p.select?.[u.n];
    const lessons = pick ? u.lessons.filter((l) => pick.includes(l.module)) : u.lessons;
    return { ...u, count: lessons.length, live: parsed.has(u.n) };
  }).filter((u) => u.count);
  if (!units.length) return null;
  const key = `${c.slug}-${p.id}`, thin = units.length < 3 || !(PLAN_KEEP.has(key) || examsFor(key).length);
  const total = units.reduce((s, u) => s + u.count, 0), perWeek = 20, weeks = Math.max(1, Math.ceil(total / perWeek));
  // weeks: units in order, about 20 lessons a week (4 a study day, 5 days a week)
  const plan = []; let wk = 1, load = 0;
  for (const u of units) { let left = u.count; while (left > 0) { const take = Math.min(left, perWeek - load); (plan[wk - 1] ||= []).push(`${u.title}${take < u.count ? ` (${take} lessons)` : ""}`); left -= take; load += take; if (load >= perWeek) { wk++; load = 0; } } }
  const fam = familyOf(c.slug), tips = TIPS[fam];
  // title case ("A level" → "A Level"), "revision timetable" (searched alongside "study plan"), and the plan's own name
  // without its course when no other course has a plan with that name, rather than cutting it off
  const P = titleCase(p.name).replace(/\bA level\b/i, "A Level"), own = p.name.toLowerCase().includes(c.name.toLowerCase().split(" ")[0]);
  const named = own ? P : `${c.name}: ${P}`, alone = !own && !SHARED_PLAN_NAMES.has(p.name.toLowerCase()) ? P : null;
  const title = firstFit([`${named} Study Plan: Free ${weeks}-Week Revision Timetable`, `${named} Study Plan: ${weeks}-Week Revision Timetable`, `${named} Revision Timetable (${weeks} Weeks)`, `${named} Study Plan (${weeks} Weeks)`, `${named} Study Plan`,
    ...(alone ? [`${alone} Study Plan: ${weeks}-Week Revision Timetable`, `${alone} Study Plan (${weeks} Weeks)`, `${alone} Study Plan`] : []), named.length <= 60 ? named : `${named.slice(0, 57).replace(/\s+\S*$/, "")}…`]);
  // the longest description that fits a search snippet whole (155 characters), rather than one cut off mid-phrase
  const description = [`A free ${weeks}-week ${p.name} study plan: ${plural(total, "lesson")} across ${plural(units.length, "topic")} in order, with flashcards and practice questions, and revision tips for ${c.name}.`,
    `A free ${weeks}-week ${p.name} study plan: ${plural(total, "lesson")} across ${plural(units.length, "topic")} in order, with flashcards and practice questions.`,
    `A free ${weeks}-week ${p.name} study plan: ${plural(total, "lesson")} in order, with flashcards and practice questions.`,
    `A free ${weeks}-week ${p.name} study plan, with flashcards and practice questions.`].find((d) => d.length <= 155) || `A free ${weeks}-week ${p.name} study plan.`;
  return {
    path: `study-plan/${c.slug}-${p.id}/index.html`, title, description, noindex: thin, updated: examsFor(`${c.slug}-${p.id}`).map((e) => e.sources[0].read).sort().at(-1) || "2026-11-23", crumbs: [["Subjects", "subjects/"], [c.name, `topics/${c.slug}/`], [p.name, `study-plan/${c.slug}-${p.id}/`]],
    schema: [{ "@type": "Course", name: p.name, description: p.sub || description, url: `https://getgradify.com${c.page}#/paths`, provider: { "@id": "https://getgradify.com/#org" }, isAccessibleForFree: true, hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `P${weeks}W` }, offers: { "@type": "Offer", price: "0", priceCurrency: "GBP", category: "Free" } }],
    body: `<h1>${esc(p.name)} study plan</h1>
    <p class="answer">${esc(p.sub || `A path through ${c.name}.`)} At four lessons a study day, five days a week, the ${plural(total, "lesson")} in this plan take about ${plural(weeks, "week")}, with flashcards and practice questions in every lesson.</p>
    <p><a class="btn btn-primary lg" href="${c.page}#/paths"><span>Start this plan free</span> <span aria-hidden="true">→</span></a></p>
    <h2>Week by week</h2><div class="scroll"><table><thead><tr><th>Week</th><th>Topics</th></tr></thead><tbody>${plan.map((w, i) => `<tr><th>${i + 1}</th><td>${w.map(esc).join("<br>")}</td></tr>`).join("")}</tbody></table></div>
    <p>Each day, do the reviews that are due before any new lesson. Keep the last week before an exam for past papers: see <a href="/guides/active-recall-schedule-before-finals/">the 6-week schedule before finals</a>.</p>
    ${examsBlock(`${c.slug}-${p.id}`)}
    <h2>Topics in this plan</h2><ul>${units.map((u) => `<li>${u.live ? `<a href="/topics/${c.slug}/${u.id}/">${esc(u.title)}</a>` : esc(u.title)} · ${plural(u.count, "lesson")}</li>`).join("")}</ul>
    ${planNext(c, units.map((u) => parsed.get(u.n)).find((u) => u && unitIndexed(u)))}
    <h2>Three revision tips for ${esc(c.name)}</h2><ol>${tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
    ${related("Other plans in " + c.name, c.paths.filter((x) => x.id !== p.id).slice(0, 6).map((x) => [`study-plan/${c.slug}-${x.id}/`, x.name, x.sub || ""]))}`,
  };
}

// ---------- key terms across every course: term pages (getgradify.com/terms/…) and "same topic elsewhere" links ----------
export const termKey = (t) => flat(t).replace(/\([^)]*\)/g, "").replace(/\s+/g, " ").trim().toLowerCase();
export const termSlug = (k) => k.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s-]/g, "").trim().replace(/[\s-]+/g, "-").slice(0, 60).replace(/-$/, "");
// study methods with their own /glossary/ page: the override above mustn't add a second page competing for the same search
const GLOSSARY_TWIN = new Set(["dual-coding", "forgetting-curve", "metacognition", "retrieval-practice", "spaced-repetition", "spacing-effect", "active-recall", "interleaving", "feynman-technique", "leitner-system", "cornell-notes", "desirable-difficulties", "elaborative-interrogation", "pomodoro-technique", "fsrs"]);
/** every key term (T: lines) → where it's used; a page for terms in 3+ lessons, indexed only with enough substance */
export function termIndex(all) {
  const idx = new Map();
  for (const c of all) for (const u of c.units) for (const l of u.lessons) for (const [t, d] of l.terms) {
    const k = termKey(t); if (k.length < 3) continue;
    if (!idx.has(k)) idx.set(k, { key: k, name: plain(t).replace(/\s*\([^)]*\)\s*$/, "").trim(), uses: [] });
    idx.get(k).uses.push({ c, u, l, d: plain(d) });
  }
  const taken = new Set(), out = new Map();
  for (const e of [...idx.values()].sort((a, b) => b.uses.length - a.uses.length)) {
    if (e.uses.length < 3) continue;
    const slug = termSlug(e.key); if (slug.length < 3 || taken.has(slug)) continue; taken.add(slug);
    const courses = [...new Set(e.uses.map((x) => x.c.slug))], defs = [...new Set(e.uses.map((x) => x.d))];
    const words = defs.join(" ").split(/\s+/).length;
    // a term with hand-written depth (term-extras.mjs, term-depth.mjs) has content of its own, so it clears the floor
    // however few lessons use it
    out.set(e.key, { ...e, slug, courses, defs,
    // indexed only if chosen (term-keep.mjs) and past that floor
    indexed: TERM_KEEP.has(slug) && ((Boolean(TERM_EXTRAS[slug] || TERM_DEPTH[slug]) && !GLOSSARY_TWIN.has(slug)) || (words >= 40 && (courses.length >= 2 || e.uses.length >= 4))) });
  }
  return out;
}
const GENERIC = 6; // a term in more than this many courses ("context", "interpretation") says nothing about topic overlap
/** for each unit, units in other courses that share at least two specific key terms */
function crossLinks(all) {
  const by = new Map();
  for (const c of all) for (const u of c.units) for (const k of new Set(u.lessons.flatMap((l) => l.terms.map(([t]) => termKey(t))))) { if (!by.has(k)) by.set(k, []); by.get(k).push({ c, u }); }
  for (const [k, v] of by) if (new Set(v.map((x) => x.c.slug)).size > GENERIC) by.delete(k);
  for (const c of all) for (const u of c.units) {
    const score = new Map();
    for (const k of new Set(u.lessons.flatMap((l) => l.terms.map(([t]) => termKey(t))))) for (const o of by.get(k) || []) if (o.c !== c) { const id = `${o.c.slug}/${o.u.id}`; const r = score.get(id) || { ...o, n: 0, terms: [] }; r.n++; r.terms.push(k); score.set(id, r); }
    u.cross = [...score.values()].filter((r) => r.n >= 2).sort((a, b) => b.n - a.n).slice(0, 4);
  }
}
/** "What Is a Fourier Series? Meaning, Definition and Examples": the words people add to a term when they search for it
 *  (what is, definition, meaning, examples, simple), shortened to fit 60 characters. "meaning" is the word searchers add
 *  most often (Search Console, Nov 2026: "nudge meaning", "radian meaning"). The question is grammatical for every term
 *  (scripts/seo/term-grammar.mjs): "What Is a Gene?", "What Are Isotopes?", "What Is the Bohr Effect?" */
export function termTitle(name) {
  const N = titleCase(name), { verb, article, end } = termQuestion(name), Q = `What ${verb} ${article}${N}${end}?`;
  return firstFit([...(end ? [`${Q} Definition and Examples`, `${Q} Definition`] : [`${Q} Meaning, Definition and Examples`, `${Q} Simple Definition and Examples`, `${Q} Meaning and Examples`]),
    `${N}: Meaning, Definition and Examples`, `${N}: Definition and Examples`, `${N}: Definition and Meaning`, `${N} Definition`, N]);
}
// the definition as Google shows it, then what a dictionary can't offer: every term page links a free lesson with
// flashcards and practice questions (termCta). The term keeps its own case ("Fourier series", "pKa") and the definition
// carries on the sentence ("Fourier series, explained simply: a representation of …")
// `depth` (the page has a written example, common mistake and exam advice) adds them to the promise, since they're
// what a dictionary result lacks; without it the wording is unchanged
export function termDesc(name, def, courseNames = [], depth = false) {
  const n = courseNames.length, d0 = String(def).trim().replace(/\.+$/, ""), w = d0.split(" ")[0];
  const d = /^[A-Z][a-z]*$/.test(w) && (w.length === 1 || inSentence(w) !== w) ? d0[0].toLowerCase() + d0.slice(1) : d0;
  const they = termQuestion(name).verb === "Are", where = n > 1 ? `How ${they ? "they're" : "it's"} used in ${n} subjects` : n === 1 ? `How ${courseNames[0]} uses ${they ? "them" : "it"}` : "Examples";
  const fit = firstFit([
    ...(depth ? [`${name}, explained simply: ${d}. An example, the common mistake and exam tips, plus free flashcards.`,
      `${name}: ${d}. An example, the common mistake and exam tips, plus free flashcards.`,
      `${name}: ${d}. An example, the common mistake and exam tips.`,
      `${name}: ${d}. With an example and exam tips.`] : []),
    `${name}, explained simply: ${d}. ${where}, plus free flashcards and practice questions.`,
    `${name}: ${d}. ${where}, plus free flashcards and practice questions.`,
    `${name}: ${d}. ${where}, plus free flashcards.`,
    `${name}: ${d}. With free flashcards and practice questions.`,
    `${name}: ${d}.`,
  ], 155);
  return fit.length <= 155 ? fit : fitDesc(`${name}: ${d}.`);
}
// straight after the definition: the lesson the term comes from, so a searcher who wants more than a definition can
// start revising it in one tap (search visitors land on term pages far more than on any other page type)
// a term that's calculated has its free calculator one tap away (only where the term's meaning matches the tool)
const TERM_TOOLS = { concentration: ["molarity-calculator", "Molarity calculator"], buffer: ["ph-calculator", "pH calculator"], "standard-deviation": ["standard-deviation-calculator", "Standard deviation calculator"],
  magnification: ["magnification-calculator", "Magnification calculator"], "specific-heat-capacity": ["specific-heat-capacity-calculator", "Specific heat capacity calculator"],
  "significant-figures": ["significant-figures-calculator", "Significant figures calculator"], "standard-form": ["significant-figures-calculator", "Significant figures and standard form calculator"],
  velocity: ["speed-distance-time-calculator", "Speed, distance and time calculator"], "percentage-change": ["percentage-change-calculator", "Percentage change calculator"],
  news2: ["news2-score-calculator", "NEWS2 score calculator"], acvpu: ["news2-score-calculator", "NEWS2 score calculator"] };
// a step-by-step guide for a term whose searches want the method, not only the meaning
const TERM_GUIDES = { abcde: ["nursegradify/abcde-assessment/", "The ABCDE assessment, step by step", "what to check at each letter, what to do, and how to escalate"] };
const termGuide = (slug) => (TERM_GUIDES[slug] ? `<p class="term-tool"><b>Step by step:</b> <a href="/${TERM_GUIDES[slug][0]}" data-cta="term-guide">${esc(TERM_GUIDES[slug][1])}</a>: ${esc(TERM_GUIDES[slug][2])}.</p>` : "");
// the revision hub(s) a term belongs to: the whole topic, with calculators and practice questions
const termHubs = (slug) => clustersOfTerm(slug).map((c) => `<p class="term-tool"><b>Revise the whole topic:</b> <a href="/revision/${c.slug}/" data-cta="term-hub">${esc(c.h1)}</a>, with ${c.questions.length} practice questions and answers.</p>`).join("");
const termTool = (slug) => (TERM_TOOLS[slug] ? `<p class="term-tool"><b>Work it out:</b> <a href="/tools/${TERM_TOOLS[slug][0]}/" data-cta="term-tool">${esc(TERM_TOOLS[slug][1])}</a>, free, with every step of the working.</p>` : "");
function termCta(lower, x) {
  return actionCard({ kicker: "Revise it now", title: `Learn ${lower} in a free ${x.c.name} lesson`, why: x.l.title.toLowerCase() === lower.toLowerCase() ? "A short lesson, flashcards and practice questions." : `From the lesson “${x.l.title}”, with flashcards and practice questions.`, art: false, cls: "compact",
    actions: [{ label: "Start the lesson", icon: "book", href: `${x.c.page}#/lesson/${x.l.id}`, attrs: 'data-cta="term-lesson"' }, { label: "Make flashcards from my notes", icon: "upload", href: "/app.html#/new", soft: true, attrs: 'data-cta="term-notes"' }] });
}
// Related terms: the indexed terms that share the most lessons with this one (so every link joins terms taught
// together). Ties go to terms fewer pages would list. Then any term still linked from fewer than NEAR_MIN term pages is
// added to the lists of the terms it shares most lessons with, so no key term is left with only the A to Z linking in.
const NEAR = 12, NEAR_MIN = 6, NEAR_MAX = 18;
const lessonKeys = (e) => e.uses.flatMap((x) => x.u.lessons.map((l) => [`${x.c.slug}/${l.id}`, l.terms.map(([t]) => termKey(t))]));
function nearCandidates(e, terms) {
  const shared = new Map();
  for (const [, ks] of new Map(lessonKeys(e))) for (const k of new Set(ks)) if (k !== e.key && terms.get(k)?.indexed) shared.set(k, (shared.get(k) || 0) + 1);
  return shared;
}
let NEAR_LISTS = null;
function nearTerms(e, terms) {
  if (!NEAR_LISTS) {
    const cands = new Map([...terms.values()].filter((x) => x.indexed).map((x) => [x.key, nearCandidates(x, terms)]));
    const degree = new Map(); for (const c of cands.values()) for (const k of c.keys()) degree.set(k, (degree.get(k) || 0) + 1);
    const rank = (c) => [...c].sort((a, b) => b[1] - a[1] || (degree.get(a[0]) || 0) - (degree.get(b[0]) || 0) || a[0].localeCompare(b[0]));
    NEAR_LISTS = new Map([...cands].map(([k, c]) => [k, rank(c).slice(0, NEAR).map(([x]) => x)]));
    const inbound = new Map(); for (const l of NEAR_LISTS.values()) for (const k of l) inbound.set(k, (inbound.get(k) || 0) + 1);
    for (const [k] of [...cands].sort((a, b) => a[0].localeCompare(b[0]))) {
      for (const [host] of rank(cands.get(k))) {
        if ((inbound.get(k) || 0) >= NEAR_MIN) break;
        const l = NEAR_LISTS.get(host);
        if (!l || l.includes(k) || l.length >= NEAR_MAX) continue;
        l.push(k); inbound.set(k, (inbound.get(k) || 0) + 1);
      }
    }
  }
  // a page outside the index still points readers (and crawlers) to the indexed terms taught with it
  return NEAR_LISTS.get(e.key) || [...nearCandidates(e, terms)].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, NEAR).map(([k]) => k);
}
function termPage(e, terms) {
  const byCourse = new Map(); for (const x of e.uses) { if (!byCourse.has(x.c)) byCourse.set(x.c, []); byCourse.get(x.c).push(x); }
  // the definition that leads the page (and the snippet): the subject scripts/seo/term-serp.mjs names, else the first
  const S = TERM_SERP[e.slug] || {}, first = (S.first && e.uses.find((x) => x.c.name === S.first)) || e.uses[0], name = e.name, lower = inSentence(name);
  const card = (x) => x.l.cards.find(([q]) => new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(plain(q)));
  const near = nearTerms(e, terms);
  // the definition the page leads with: written for the page where the first lesson's wording doesn't suit it
  const lead = (TERM_EXTRAS[e.slug] || TERM_DEPTH[e.slug])?.def || first.d;
  const courseNames = [...byCourse.keys()].map((c) => c.name);
  // subjects that define the term in the same words share one section, led by the subject the page leads with
  const same = new Map();
  for (const [c, xs] of [...byCourse].sort((a, b) => (b[0] === first.c) - (a[0] === first.c))) { const k = xs[0].d.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim(); if (!same.has(k)) same.set(k, []); same.get(k).push([c, xs]); }
  const listed = (names) => (names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0]);
  const sections = [...same.values()].slice(0, 6).map((group) => {
    const cd = group.flatMap(([, xs]) => xs).map(card).find(Boolean), each = group.length > 1 ? 2 : 4;
    const links = group.flatMap(([c, xs]) => [...new Map(xs.map((x) => [x.u.id, x])).values()].slice(0, each).map((x) => `<li><a href="/topics/${c.slug}/${x.u.id}/">${esc(x.u.title)}</a>: ${esc(x.l.title)}${group.length > 1 ? ` (${esc(c.name)})` : ""}</li>`)).slice(0, 8);
    return `<h2>${esc(name)} in ${esc(listed(group.map(([c]) => c.name)))}</h2><p>${esc(group[0][1][0].d)}</p><ul>${links.join("")}</ul>${cd ? `<details class="flash"><summary>${inline(cd[0])}</summary><p>${inline(cd[1])}</p></details>` : ""}`;
  });
  // hand-written depth for the most-searched terms (scripts/seo/term-extras.mjs), then for the rest (term-depth.mjs)
  const X = TERM_EXTRAS[e.slug] || TERM_DEPTH[e.slug] || {}, F = X.faq?.length ? faq(X.faq, `${titleCase(name)}: common questions`) : null;
  return {
    path: `terms/${e.slug}/index.html`, noindex: !e.indexed, cite: termHeading(name), updated: X.updated || "2026-11-23",
    // a title and description that earn the click, not just repeat the answer: the term in title case, what's
    // different about this page (its meaning in each subject), and what's on it (examples and how to remember it)
    title: S.title || X.title || termTitle(name),
    description: S.desc || X.desc || termDesc(name, lead, courseNames, Boolean(X.example && X.mistake && X.exam)),
    // breadcrumbs follow where the term is mainly taught (its subject and topic), so they lead deeper into that topic
    crumbs: first.u && unitIndexed(first.u) ? [["Subjects", "subjects/"], [first.c.name, `topics/${first.c.slug}/`], [first.u.title, `topics/${first.c.slug}/${first.u.id}/`], [name, `terms/${e.slug}/`]] : [["Key terms", "terms/"], [name, `terms/${e.slug}/`]],
    schema: [{ "@type": "DefinedTerm", name, description: lead, url: `https://getgradify.com/terms/${e.slug}/`, inDefinedTermSet: { "@type": "DefinedTermSet", name: "Gradify key terms", url: "https://getgradify.com/terms/" } }, ...(F ? [F.schema] : [])],
    body: `<h1>${esc(termHeading(name))}</h1><p class="answer"><b>${esc(name)}</b>: ${esc(lead)}</p>
    ${termCta(lower, first)}${termTool(e.slug)}${termGuide(e.slug)}${termHubs(e.slug)}${X.lead ? `<p>${esc(X.lead)}</p>` : ""}
    ${X.example ? `<h2>Example</h2><p>${esc(X.example)}</p>` : ""}${X.mistake ? `<h2>The common mistake</h2><p>${esc(X.mistake)}</p>` : ""}${X.exam ? `<h2>How to use it in an exam</h2><p>${esc(X.exam)}</p>` : ""}
    <p>It comes up in ${e.uses.length} Gradify lessons${courseNames.length > 1 ? ` across ${courseNames.length} subjects (${esc(courseNames.join(", "))})${same.size > 1 ? ", and the wording of the definition differs between them" : ""}` : ""}.</p>
    ${sections.join("")}
    ${F ? F.html : ""}${termNext(first)}
    ${near.length ? `<h2>Related terms</h2><ul class="cards">${near.map((k) => `<li><a href="/terms/${terms.get(k).slug}/">${esc(terms.get(k).name)}</a></li>`).join("")}</ul>` : ""}
    <h2>How to remember it</h2><p>Write the definition from memory, then check it word for word: mark schemes reward the exact key terms. Turn it into a flashcard and review it after 1, 3 and 7 days (<a href="/glossary/spaced-repetition/">spaced repetition</a>), or <a href="/pdf-to-flashcards/">make cards from your own notes</a>.</p>`,
  };
}
function termsHub(terms) {
  const list = [...terms.values()].filter((e) => e.indexed).sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
  const letters = [...new Set(list.map((e) => e.name[0].toUpperCase()).filter((x) => /[A-Z]/.test(x)))];
  return { path: "terms/index.html", ogType: "website", crumbs: [["Key terms", "terms/"]], title: "Key Terms A to Z: Definitions Across 30+ Subjects · Gradify",
    description: `${list.length} key terms from Gradify's free courses, each defined in plain English, with how the meaning changes between subjects and where to revise it.`,
    body: `<h1>Key terms A to Z</h1><p class="answer">${list.length} key terms that come up again and again in Gradify's courses, each defined in plain English, with how the meaning changes between subjects and the topics to revise it in. For study techniques (active recall, spaced repetition), see the <a href="/glossary/">study glossary</a>.</p>
    <h2>Most looked-up</h2><ul class="cards">${Object.entries(TERM_EXTRAS).map(([slug, x]) => { const t = list.find((e) => e.slug === slug); return t ? `<li><a href="/terms/${slug}/">${esc(titleCase(t.name))}</a><span>${esc(x.title.split(": ")[1] || "")}</span></li>` : ""; }).join("")}</ul>
    <nav class="chips no-print" aria-label="Jump to a letter">${letters.map((x) => `<a class="chip" href="#t-${x}">${x}</a>`).join("")}</nav>
    ${letters.map((x) => `<h2 id="t-${x}">${x}</h2><ul class="term-list">${list.filter((e) => e.name[0].toUpperCase() === x).map((e) => `<li><a href="/terms/${e.slug}/">${esc(e.name)}</a></li>`).join("")}</ul>`).join("")}` };
}

// ---------- research: what 30+ courses' notes contain, counted (getgradify.com/research/) ----------
function researchPage(all, terms) {
  const rows = all.map((c) => { const L = c.units.flatMap((u) => u.lessons); return { c, lessons: L.length, cards: L.reduce((n, l) => n + l.cards.length, 0), qs: L.reduce((n, l) => n + l.mcq.length, 0), pits: L.reduce((n, l) => n + l.pits.length, 0), terms: L.reduce((n, l) => n + l.terms.length, 0) }; }).filter((r) => r.lessons >= 20);
  for (const r of rows) r.pitRate = r.pits / r.lessons;
  const tot = (k) => rows.reduce((n, r) => n + r[k], 0), fmt = (n) => n.toLocaleString("en-GB"), dp = (n) => (Math.round(n * 100) / 100).toFixed(2);
  const byPit = [...rows].sort((a, b) => b.pitRate - a.pitRate), max = byPit[0].pitRate;
  const shared = [...terms.values()].sort((a, b) => b.courses.length - a.courses.length || b.uses.length - a.uses.length).slice(0, 12);
  const bar = (r) => `<li><span class="rb-l"><a href="/exam-traps/${r.c.slug}/">${esc(r.c.name)}</a></span><span class="rb"><i style="width:${Math.round((r.pitRate / max) * 100)}%"></i></span><span class="rb-n">${dp(r.pitRate)}</span></li>`;
  return {
    path: "research/index.html", updated: "2026-11-23", cite: "Where students slip up: common mistakes across Gradify's subjects", crumbs: [["Research", "research/"]],
    title: "Where Students Slip Up: Common Mistakes in 30+ Subjects · Gradify",
    description: [`We counted the common-mistake warnings in ${fmt(tot("lessons"))} lessons across ${rows.length} subjects. The subjects with the most traps per lesson, and the terms shared across subjects.`, `Common-mistake warnings counted in ${fmt(tot("lessons"))} lessons across ${rows.length} subjects: the subjects with the most traps per lesson, and terms they share.`].find((d) => d.length <= 155) || `Common-mistake warnings counted in ${fmt(tot("lessons"))} lessons across ${rows.length} subjects.`,
    schema: [{ "@type": "Dataset", name: "Common-mistake warnings and key terms in Gradify's courses", description: "Counts of lessons, flashcards, check questions, common-mistake warnings and key terms per subject, from Gradify's course notes.", creator: { "@id": "https://getgradify.com/#org" }, isAccessibleForFree: true, license: "https://creativecommons.org/licenses/by/4.0/", dateModified: "2026-11-23", variableMeasured: ["lessons", "flashcards", "check questions", "common-mistake warnings", "key terms"] }],
    body: `<h1>Where students slip up: common mistakes across ${rows.length} subjects</h1>
    <p class="answer">Gradify's lessons flag the mistakes students commonly make with a "common mistake" warning. We counted them: ${fmt(tot("pits"))} warnings in ${fmt(tot("lessons"))} lessons across ${rows.length} subjects. ${esc(byPit[0].c.name)} has the most per lesson (${dp(byPit[0].pitRate)}), then ${esc(byPit[1].c.name)} and ${esc(byPit[2].c.name)}.</p>
    <p class="note"><b>What this measures:</b> the warnings our course writers put in each lesson, not the mistakes real students made in exams. A high number means a subject has many well-known traps worth checking before an exam. Counted from the course notes on 23 November 2026; free to cite with a link to this page (CC BY 4.0).</p>
    <h2>Common-mistake warnings per lesson, by subject</h2><ul class="rbars">${byPit.map(bar).join("")}</ul>
    <h2>The terms that cross the most subjects</h2><p>The same word can mean different things in different subjects, and that's where students mix them up. These key terms appear in the most subjects:</p>
    <div class="scroll"><table><thead><tr><th>Term</th><th>Subjects</th><th>Lessons</th></tr></thead><tbody>${shared.map((e) => `<tr><th scope="row">${e.indexed ? `<a href="/terms/${e.slug}/">${esc(e.name)}</a>` : esc(e.name)}</th><td>${e.courses.length}</td><td>${e.uses.length}</td></tr>`).join("")}</tbody></table></div>
    <h2>The full table</h2><div class="scroll"><table><thead><tr><th>Subject</th><th>Lessons</th><th>Flashcards</th><th>Check questions</th><th>Mistake warnings</th><th>Key terms</th></tr></thead><tbody>${[...rows].sort((a, b) => a.c.name.localeCompare(b.c.name)).map((r) => `<tr><th scope="row"><a href="/topics/${r.c.slug}/">${esc(r.c.name)}</a></th><td>${fmt(r.lessons)}</td><td>${fmt(r.cards)}</td><td>${fmt(r.qs)}</td><td>${fmt(r.pits)}</td><td>${fmt(r.terms)}</td></tr>`).join("")}</tbody><tfoot><tr><th>All</th><td>${fmt(tot("lessons"))}</td><td>${fmt(tot("cards"))}</td><td>${fmt(tot("qs"))}</td><td>${fmt(tot("pits"))}</td><td>${fmt(tot("terms"))}</td></tr></tfoot></table></div>
    <h2>How we counted</h2><p>Each lesson's notes mark common mistakes with their own tag, flashcards and check questions with theirs, and key terms with a term and definition. We counted every tag in every written lesson of each live course with at least 20 lessons. Flashcards here are the cards written into the notes; the app makes more from your own notes.</p>
    ${related("Use it", [["exam-traps/", "Exam traps by subject", "read the warnings themselves"], ["terms/", "Key terms A to Z", ""], ["guides/mcq-traps/", "Multiple-choice traps", ""]])}`,
  };
}

// ---------- practice questions and exam traps, one page per course ----------
const qItems = (c) => c.units.flatMap((u) => [1, 2, 3].flatMap((d) => u.lessons.flatMap((l) => l.mcq.filter((m) => m.d === d).map((m) => ({ ...m, l, u }))).slice(0, 1)));
const trapItems = (c) => c.units.flatMap((u) => u.lessons.flatMap((l) => l.pits.map((x) => ({ x, l, u }))).slice(0, 4));
// near the top of a course's question and trap pages: the course itself, one tap away
function courseCta(c, kind) {
  return actionCard({ kicker: "Keep practising", title: `Practise every ${c.name} topic in the free course`, why: "Short lessons with flashcards and more practice questions for each topic.", art: false, cls: "compact",
    actions: [{ label: `Open the ${c.name} course`, icon: "book", href: c.page, attrs: `data-cta="${kind}-course"` }, { label: "Make flashcards from my notes", icon: "upload", href: "/app.html#/new", soft: true, attrs: `data-cta="${kind}-notes"` }] });
}
function questionsPage(c) {
  const items = qItems(c), byUnit = new Map(); for (const it of items) { if (!byUnit.has(it.u)) byUnit.set(it.u, []); byUnit.get(it.u).push(it); }
  return {
    path: `questions/${c.slug}/index.html`, title: firstFit([`${c.name} Practice Questions with Answers: Free Quiz`, `${c.name} Practice Questions with Answers · Gradify`, `${c.name} Practice Questions with Answers`]), ogType: "website",
    description: ((q) => [`${items.length} free ${c.name} practice questions with answers and explanations${q ? ` for ${q}` : ""}, from recall to stretch, grouped by topic.`, `${items.length} free ${c.name} practice questions with answers and explanations, from recall to stretch, grouped by topic.`].find((d) => d.length <= 155))(qualPhrase(c.slug, c.name)),
    crumbs: [["Subjects", "subjects/"], [c.name, `topics/${c.slug}/`], ["Practice questions", `questions/${c.slug}/`]],
    schema: [{ "@type": "Quiz", name: `${c.name} practice questions`, about: c.name, hasPart: items.slice(0, 60).map((m) => ({ "@type": "Question", eduQuestionType: "Multiple choice", text: plain(m.q), acceptedAnswer: { "@type": "Answer", text: plain(m.right) } })) }],
    body: `<h1>${esc(c.name)} practice questions with answers</h1><p class="answer">${items.length} questions from Gradify's free ${esc(c.name)} course, with the answer and why behind each reveal. Answer before you open it: that's what makes it stick.</p>
    ${courseCta(c, "questions")}
    ${[...byUnit.entries()].map(([u, list]) => `<h2>${esc(u.title)}</h2><ol class="qbank">${list.map((m) => `<li><b>${inline(m.q)}</b> <small>(${LEVEL[m.d][1]})</small><ul class="opts">${[m.right, ...m.wrong].sort((a, b) => a.localeCompare(b)).map((o) => `<li>${inline(o)}</li>`).join("")}</ul><details><summary>Reveal the answer and mark-scheme reasoning</summary><p><b>${inline(m.right)}.</b> ${inline(m.why || "")} <a href="/topics/${c.slug}/${u.id}/">Revise ${esc(u.title)} →</a></p></details></li>`).join("")}</ol>`).join("")}
    ${related("Keep going", [[`topics/${c.slug}/`, `${c.name} topics`, "flashcards, quizzes and mind maps"], ...(c.hasTraps ? [[`exam-traps/${c.slug}/`, `${c.name} exam traps`, "The mistakes that cost marks"]] : []), ["guides/command-words/", "Exam command words", "what describe, explain and evaluate want"]])}`,
  };
}
function trapsPage(c) {
  const items = trapItems(c), byUnit = new Map(); for (const it of items) { if (!byUnit.has(it.u)) byUnit.set(it.u, []); byUnit.get(it.u).push(it); }
  return {
    path: `exam-traps/${c.slug}/index.html`, title: firstFit([`Common ${c.name} Exam Mistakes and How to Avoid Them`, `Common ${c.name} Exam Mistakes and Traps · Gradify`, `Common ${c.name} Exam Mistakes`]), ogType: "website",
    description: [`The ${items.length} most common ${c.name} mistakes, topic by topic, from Gradify's course notes: what students get wrong and the right idea instead.`, `The ${items.length} most common ${c.name} mistakes, topic by topic: what students get wrong and the right idea instead.`, `The ${items.length} most common ${c.name} mistakes, topic by topic, and the right idea instead.`].find((d) => d.length <= 155) || `The ${items.length} most common ${c.name} mistakes, topic by topic.`,
    crumbs: [["Subjects", "subjects/"], [c.name, `topics/${c.slug}/`], ["Exam traps", `exam-traps/${c.slug}/`]],
    // Education Q&A markup: a trap written as "the wrong idea" then "the right one" is a flashcard (docs/SEO.md); one that isn't is left out
    schema: (() => { const q = flashcardQuiz(`${c.name} exam traps`, c.name, items.map((t) => { const s = splitPit(t.x); return s ? [`What's wrong with this: "${s.wrong}"`, s.right] : null; }).filter(Boolean)); return q ? [q] : []; })(),
    body: `<h1>${esc(c.name)}: common exam mistakes</h1><p class="answer">These are the mistakes our ${esc(c.name)} lessons warn about most, grouped by topic. Read each trap, then cover it and explain the right idea from memory.</p>
    ${c.paperTraps?.length ? `<p class="lead">By exam paper: ${c.paperTraps.map(([h, t]) => `<a href="/${h}">${esc(t)}</a>`).join(" · ")}</p>` : ""}
    ${courseCta(c, "traps")}
    ${[...byUnit.entries()].map(([u, list]) => `<h2>${esc(u.title)}</h2><ul class="pits">${list.map((t) => `<li>${inline(t.x)} <small><a href="${c.page}#/lesson/${t.l.id}">From “${esc(t.l.title)}”</a></small></li>`).join("")}</ul>`).join("")}
    ${related("Keep going", [[`topics/${c.slug}/`, `${c.name} topics`, ""], ...(c.hasQ ? [[`questions/${c.slug}/`, `${c.name} practice questions`, ""]] : []), ["guides/mcq-traps/", "Multiple-choice traps", "how distractors are built"], ["tools/mistake-log/", "Mistake log", "track your own errors"]])}`,
  };
}

// ---------- exam traps by board and paper, from the confirmed spec maps ----------
// A paper's sections are public spec structure. Only links the content engine has confirmed are used:
// a map that's still "proposed" (AQA GCSE Chemistry) gets its pages once it's checked.
const PAPERS = [
  { map: "aqa-gcse-biology", course: "biology", board: "AQA", level: "GCSE", qual: "GCSE Biology", code: "8461", papers: [["paper-1", "Paper 1", ["4.1", "4.2", "4.3", "4.4"]], ["paper-2", "Paper 2", ["4.5", "4.6", "4.7"]]] },
  { map: "aqa-a-level-biology", course: "biology", board: "AQA", level: "A level", qual: "A level Biology", code: "7402", papers: [["paper-1", "Paper 1", ["3.1", "3.2", "3.3", "3.4"]], ["paper-2", "Paper 2", ["3.5", "3.6", "3.7", "3.8"]]], note: "Paper 3 draws on every topic, so revise from both pages for it." },
];
export const splitPit = (x) => { const m = plain(x).match(/^["“]([^"”]{8,})["”]\s+(.+)$/s); return m ? { wrong: m[1].trim(), right: m[2].trim() } : null; };
async function paperTrapPages(all) {
  const out = [];
  for (const P of PAPERS) {
    const c = all.find((x) => x.slug === P.course); if (!c) continue;
    let links, spec; try { links = (await json(`kit/curriculum/maps/${P.map}.json`)).links; spec = await json(`kit/curriculum/specs/${P.map}.json`); } catch { continue; }
    const secTitle = new Map((spec.sections || []).map((x) => [x.ref, String(x.title || "").replace(/\s*\(A-?\s?level only\)/i, "")]));
    const byId = new Map(c.units.flatMap((u) => u.lessons.map((l) => [l.id, { l, u }])));
    const keyCmp = (a, b) => a.split(".").map(Number).reduce((r, n, i) => r || n - (Number(b.split(".")[i]) || 0), 0);
    const pages = [];
    for (const [slug, label, secs] of P.papers) {
      const seen = new Set(), groups = [];
      for (const sec of secs) {
        const items = [];
        for (const k of Object.keys(links).filter((k) => k.startsWith(sec + ".")).sort((a, b) => a.localeCompare(b, "en", { numeric: true }))) {
          const v = links[k]; if (v.status !== "ai-confirmed" && v.status !== "confirmed") continue;
          for (const x of v.lessons || []) { if (!x.published || seen.has(x.id) || !byId.has(x.id)) continue; seen.add(x.id);
            const { l } = byId.get(x.id); for (const pit of l.pits) { const t = splitPit(pit); if (t) items.push({ ...t, l }); } }
        }
        if (items.length) groups.push({ sec, title: secTitle.get(sec) || sec, items: items.slice(0, 12) });
      }
      const n = groups.reduce((s, g) => s + g.items.length, 0);
      if (n < 6) continue;
      pages.push({ P, c, slug, label, groups, n, path: `exam-traps/${P.map}-${slug}/` });
    }
    for (const pg of pages) {
      const { P, c, label, groups, n } = pg, name = `${P.board} ${P.qual} ${label}`;
      const siblings = pages.filter((x) => x !== pg).map((x) => [x.path, `${P.board} ${P.qual} ${x.label}`, `${x.n} traps`]);
      out.push({
        path: `${pg.path}index.html`, ogType: "website",
        title: firstFit([`${name} Exam Traps: ${n} Common Mistakes`, `${name}: Common Exam Mistakes`, `${name} Exam Traps`]),
        description: fitDesc(`${n} common mistakes in ${name} (${P.code}), topic by topic, as flashcards: the wrong idea, then the right one, checked against our lessons.`),
        crumbs: [["Subjects", "subjects/"], ["Exam traps", "exam-traps/"], [name, pg.path]],
        schema: [{ ...flashcardQuiz(`${name} exam traps`, `${name}`, groups.flatMap((g) => g.items.map((t) => [`What's wrong with this: "${t.wrong}"`, t.right])), P.level),
          educationalAlignment: [{ "@type": "AlignmentObject", alignmentType: "educationalSubject", targetName: P.qual }, { "@type": "AlignmentObject", alignmentType: "educationalLevel", targetName: P.level }, { "@type": "AlignmentObject", alignmentType: "educationalFramework", educationalFramework: `${P.board} ${P.qual} (${P.code})`, targetName: `${label}: ${groups.map((g) => g.sec).join(", ")}` }] }],
        body: `<h1>${esc(name)}: common exam mistakes</h1><p class="answer">${n} mistakes students make in ${esc(name)}, grouped by spec topic (${esc(groups.map((g) => g.sec).join(", "))}). Read the wrong idea, say what's wrong with it out loud, then reveal the right one.${P.note ? ` ${esc(P.note)}` : ""}</p>
    <p class="checked-line"><b>Checked against the evidence.</b> Every trap comes from a Gradify lesson that's matched to a point in the ${esc(P.board)} ${esc(P.code)} specification.</p>
    ${courseCta(c, "traps")}
    ${groups.map((g) => `<h2>${esc(g.sec)} ${esc(g.title)}</h2><ol class="qbank traps-cards">${g.items.map((t) => `<li><b>“${inline(t.wrong)}”</b><details><summary>What's wrong with it?</summary><p>${inline(t.right)} <small><a href="${c.page}#/lesson/${t.l.id}">From “${esc(t.l.title)}”</a></small></p></details></li>`).join("")}</ol>`).join("")}
    ${related("Keep going", [...siblings, [`exam-traps/${c.slug}/`, `All ${c.name} exam traps`, ""], ...(c.hasQ ? [[`questions/${c.slug}/`, `${c.name} practice questions`, ""]] : []), ["tools/mistake-log/", "Mistake log", "track your own errors"]])}`,
      });
    }
    c.paperTraps = [...(c.paperTraps || []), ...pages.map((x) => [x.path, `${P.board} ${P.qual} ${x.label}`])];
  }
  return out;
}

export async function programmaticPages() {
  const all = await courses(), pages = [];
  for (const c of all) { c.hasQ = qItems(c).length >= 8; c.hasTraps = trapItems(c).length >= 6; }
  const terms = termIndex(all); for (const c of all) c.terms = terms;
  crossLinks(all);
  // unit names used by more than one course keep their subject in the title (unitPage)
  const seen = new Map(); for (const c of all) for (const t of new Set(c.units.map((u) => u.title.toLowerCase()))) seen.set(t, (seen.get(t) || 0) + 1);
  SHARED_UNIT_TITLES = new Set([...seen].filter(([, n]) => n > 1).map(([t]) => t));
  const seenPlans = new Map(); for (const c of all) for (const t of new Set((c.paths || []).map((p) => p.name.toLowerCase()))) seenPlans.set(t, (seenPlans.get(t) || 0) + 1);
  SHARED_PLAN_NAMES = new Set([...seenPlans].filter(([, n]) => n > 1).map(([t]) => t));
  for (const e of terms.values()) pages.push(termPage(e, terms));
  pages.push(termsHub(terms));
  pages.push(researchPage(all, terms));
  pages.push(subjectsIndex(all));
  pages.push(...EXTRA_SUBJECTS.map(extraPage));
  pages.push(...(await paperTrapPages(all)));
  for (const c of all) {
    if (c.hasQ) pages.push(questionsPage(c));
    if (c.hasTraps) pages.push(trapsPage(c));
    pages.push(coursePage(c));
    for (const u of c.units) pages.push(unitPage(c, u));
    for (const p of c.paths) { const pg = planPage(c, p); if (pg) pages.push(pg); }
  }
  // drop plan links to plans that weren't made (a path with no lessons)
  const made = new Set(pages.map((p) => p.path.replace(/index\.html$/, "")));
  for (const pg of pages) pg.body = pg.body.replace(/<li><a href="\/(study-plan\/[^"]+)">[\s\S]*?<\/li>/g, (m, h) => (made.has(h) ? m : ""));
  const hub = (folder, name, has, line) => ({ path: `${folder}/index.html`, ogType: "website", crumbs: [["Subjects", "subjects/"], [name, `${folder}/`]], title: { questions: "Free Practice Questions With Answers, by Subject", "exam-traps": "Common Exam Mistakes by Subject and How to Avoid Them" }[folder] || `${name}: Free, by Subject · Gradify`,
    description: `Free ${name.toLowerCase()} for ${all.filter(has).length} subjects, from GCSE and A level to university, taken from Gradify's course notes.`,
    body: `<h1>${name}</h1><p class="lead">${line}</p>${SUBJECT_FIRST}<ul class="cards">${all.filter(has).map((c) => `<li><a href="/${folder}/${c.slug}/">${esc(c.name)}</a><span>${esc(c.site)}</span></li>`).join("")}</ul>` });
  pages.push(hub("questions", "Practice questions", (c) => c.hasQ, "Practice questions with answers and explanations, from foundation recall to stretch. Answer first, then reveal."));
  pages.push(hub("exam-traps", "Exam traps", (c) => c.hasTraps, "The mistakes that cost marks, topic by topic, with the right idea instead."));
  { const pt = all.flatMap((c) => c.paperTraps || []); const h = pages.find((p) => p.path === "exam-traps/index.html"); if (h && pt.length) h.body = h.body.replace("</p>", `</p><h2>By exam board and paper</h2><ul class="cards">${pt.map(([p, t]) => `<li><a href="/${p}">${esc(t)}</a><span>flashcards</span></li>`).join("")}</ul>`); }
  pages.push({ path: "topics/index.html", title: "Free Revision Topics in 30+ Subjects: Notes and Flashcards · Gradify", description: `Free revision topics from GCSE to university: ${plural(all.reduce((s, c) => s + c.units.length, 0), "topic")} across ${all.length} subjects, each with lessons, key terms and sample flashcards.`, crumbs: [["Subjects", "subjects/"], ["Topics", "topics/"]], ogType: "website",
    body: `<h1>Revision topics</h1><p class="lead">Every topic in Gradify's free courses, with its lessons, key terms and sample flashcards.</p>${SUBJECT_FIRST}<ul class="cards">${all.map((c) => `<li><a href="/topics/${c.slug}/">${esc(c.name)}</a><span>${plural(c.units.length, c.unitWord.toLowerCase())} · ${esc(c.site)}</span></li>`).join("")}</ul>` });
  pages.push({ path: "study-plan/index.html", title: "Free Study Plans: GCSE, A Level and University Revision Timetables · Gradify", description: "Free week-by-week study plans for GCSE, A level, university and professional courses, built from Gradify's lessons, with revision tips for each subject.", crumbs: [["Subjects", "subjects/"], ["Study plans", "study-plan/"]], ogType: "website",
    body: `<h1>Study plans</h1><p class="lead">Week-by-week plans through Gradify's free courses. Choose your subject and level.</p>${SUBJECT_FIRST}<nav class="chips no-print" aria-label="Jump to a subject">${all.filter((c) => c.paths.some((p) => made.has(`study-plan/${c.slug}-${p.id}/`))).map((c) => `<a class="chip" href="#plans-${c.slug}">${esc(c.name)}</a>`).join("")}</nav>${all.filter((c) => c.paths.some((p) => made.has(`study-plan/${c.slug}-${p.id}/`))).map((c) => `<h2 id="plans-${c.slug}">${esc(c.name)}</h2><ul class="cards">${c.paths.filter((p) => made.has(`study-plan/${c.slug}-${p.id}/`)).map((p) => `<li><a href="/study-plan/${c.slug}-${p.id}/">${esc(p.name)}</a><span>${esc(p.sub || "")}</span></li>`).join("")}</ul>`).join("")}` });
  return pages;
}
