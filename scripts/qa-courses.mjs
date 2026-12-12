// Curriculum quality checks for the courses in COURSES (law, nursing, pharmacy, maths, psychology, sociology).
//   npm run qa            check every written school, write docs/CURRICULUM_PROGRESS.md and the
//                         citation registers in docs/qa/, exit 1 if any hard check fails
// Hard checks (a school can't count as "technically tested" while any fail): every planned lesson has
// notes and nothing extra; lead, sections, key point, cards and check questions present; every check
// question explained and with enough options; no duplicate questions; no answer leaked into its question.
// Warnings are reported for review (they need a human or AI reviewer's judgement, not a rule).
// The stages after "tested" come from kit/courses/<slug>/qa.js and are never set by this script.
import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { parseNotes, norm } from "../kit/course/notes.js";
import { updateRegistry } from "./curriculum-registry.mjs";
import { ADAPTERS } from "../kit/subjects/index.js";

// options nobody would choose: they make a question easier without testing anything
const ABSURD = /\balways (gases|zero|infinite)\b|to a crawl|purely decorative|has no effect on anything|only on Tuesdays|is magic\b|randomly chosen|never matters\b/i;
// a lesson's skeleton: sections, worked examples with their step counts, flashcards, questions, summary points
const shapeOf = (L) => `${L.blocks.filter((b) => b.t === "h").length}H ${L.blocks.filter((b) => b.t === "ex").map((b) => `X${b.steps.length}`).join("") || "X0"} ${L.cards.length}Q ${L.mcq.length}M ${L.tasks.length}T ${L.summary.length}S`;
import { standard2Rules } from "../kit/subjects/social.js";

// each course takes its expert, QA rules and review flags from its subject adapter (kit/subjects/<id>.js)
const COURSES = [
  { slug: "law", name: "LawGradify",
    // SQE1 questions are single best answer from five options
    minWrong: 4 },
  { slug: "nursing", name: "NurseGradify", minWrong: 3 },
  { slug: "pharmacy", name: "PharmaGradify", minWrong: 4, srcRegister: true,
    registerNote: "taken from the lessons' SRC: lines, for checking against the original (BNF, SPC, NICE, MHRA, GPhC, RPS, legislation.gov.uk, textbooks)." },
  { slug: "maths", name: "MathGradify", minWrong: 3, srcRegister: true,
    registerNote: "taken from the lessons' SRC: lines, for checking against the original (DfE subject content, exam board specifications, textbooks, papers)." },
  // the social sciences: the citation register lists each lesson's SRC: references, checked against the originals
  { slug: "psychology", name: "PsychGradify", minWrong: 3, srcRegister: true,
    registerNote: "taken from the lessons' SRC: lines, for checking against the original publication (journal, publisher, APA, BPS, NICE, NHS, Cochrane, PubMed)." },
  { slug: "sociology", name: "SocGradify", minWrong: 3, srcRegister: true,
    registerNote: "taken from the lessons' SRC: lines, for checking against the original publication or data release (publisher, journal, ONS, UK Data Service, World Bank, OECD, UN)." },
];

// courses made with scripts/new-course.mjs (any course.js that names its `page`), checked to the social-science
// standard: evidence status on every lesson and questions at all three levels
for (const slug of (await readdir(new URL("../kit/courses/", import.meta.url))).sort()) {
  if (COURSES.some((c) => c.slug === slug)) continue;
  const c = (await import(`../kit/courses/${slug}/course.js`)).default;
  if (c.page) COURSES.push({ slug, name: c.site, expert: c.expert, minWrong: 3, rules: ADAPTERS[c.adapter]?.qa.rules || ((unit, L) => standard2Rules(unit, L)), flags: ADAPTERS[c.adapter]?.qa.flags, srcRegister: true,
    registerNote: "taken from the lessons' SRC: lines, for checking against the original publication." });
}

// ---------- subject rules: warnings, not hard failures ----------
const lessonText = (L) => [L.title, L.lead, ...L.blocks.flatMap((b) => b.x ? [b.x] : b.items || (b.rows || []).flat() || []), ...L.blocks.flatMap((b) => b.steps || [])].join("\n");
const CITE = [
  ["case", /\b(?:R \(([^)]+)\) v [A-Z][\w'&.\- ]{1,60}?|[A-Z][\w'&.\-]*(?: [A-Z][\w'&.\-]*){0,5} v [A-Z][\w'&.\-]*(?: (?:of |and |[A-Z][\w'&.\-]*)){0,6})(?=\s*[\[(]\d{4}[\])])\s*[\[(]\d{4}[\])](?:\s*\d*\s*(?:UKSC|UKHL|EWCA (?:Civ|Crim)|EWHC|AC|QB|KB|Ch|WLR|All ER)\s*\d*(?:\s*\([A-Za-z]+\))?)?/g],
  ["statute", /\b[A-Z][A-Za-z'(),\- ]{2,80}? Act(?: \([A-Za-z ]+\))? \d{4}\b/g],
  ["regulations", /\b[A-Z][A-Za-z'(),\- ]{2,80}? (?:Regulations|Order|Rules)(?: \([A-Za-z ]+\))? \d{4}\b/g],
  ["guidance", /\b(?:NICE (?:NG|CG|QS)\d+|NG\d{1,3}|CG\d{1,3}|BTS|SIGN|RCUK|Resuscitation Council UK|MHRA|NEWS2|NMC Code|SRA (?:Principles|Code[s]?(?: of Conduct)?|Accounts Rules)|CPR(?: Part)? \d+[A-Z]?(?:\.\d+)?|PD \d+[A-Z]*|Practice Direction \d+[A-Z]*)\b/g],
];
function citations(text) {
  const out = [];
  for (const [kind, re] of CITE) for (const m of text.matchAll(re)) out.push([kind, m[0].trim().replace(/\s+/g, " ").replace(/^(?:(?:In|Briefing|See|Under|Following|After|Before|Since|Applying|Compare|Contrast|And|But|Per|Unlike|As|Both|Whereas|Then|So|Also) )+/, "")]);
  return out;
}

// ---------- run ----------
const today = new Date().toISOString().slice(0, 10);
// a generated doc keeps its date when nothing else in it changed, so a rerun (npm test runs this script) leaves the
// tracked docs alone instead of touching every one of them just to move the date
const GEN_DATE = /(Generated by `npm run qa` on )\d{4}-\d{2}-\d{2}/;
const writeDoc = async (url, text) => {
  const old = await readFile(url, "utf8").catch(() => null);
  if (old !== null && old.replace(GEN_DATE, "$1") === text.replace(GEN_DATE, "$1")) return;
  await writeFile(url, text);
};
const report = [], failures = [];
await mkdir(new URL("../docs/qa/", import.meta.url), { recursive: true });

for (const C0 of COURSES) {
  const course = (await import(`../kit/courses/${C0.slug}/course.js`)).default;
  // a course defined with a subject adapter (kit/subjects/) gets the adapter's QA rules unless it sets its own
  const A = ADAPTERS[course.adapter]?.qa || {};
  const C = { rules: A.rules || (() => []), flags: A.flags, expert: A.expert, ...Object.fromEntries(Object.entries(C0).filter(([, v]) => v !== undefined)) };
  const { QA } = await import(`../kit/courses/${C.slug}/qa.js`);
  // permanent question ids and lesson/question versions (scripts/curriculum-registry.mjs)
  const { log: regLog } = await updateRegistry(C.slug, course);
  if (regLog.length) console.log(`${C.name}: registry updated (${regLog.length} change${regLog.length > 1 ? "s" : ""})${process.argv.includes("--all") || regLog.length <= 12 ? `\n  ${regLog.join("\n  ")}` : ""}`);
  // record any new lessons in the permanent id lock (kit/course/syllabus.js)
  const { IDS } = await import(`../kit/courses/${C.slug}/ids.js`);
  const fresh = course.units.flatMap((u) => u.lessons).filter((l) => !IDS[l.id]);
  if (fresh.length) {
    const lock = { ...IDS }; for (const l of fresh) lock[l.id] = l.title;
    const src = await readFile(new URL(`../kit/courses/${C.slug}/ids.js`, import.meta.url), "utf8");
    // replace only the IDS object, keeping everything before and after it (such as RETIRED)
    const m = /export const IDS = \{[\s\S]*?\};/.exec(src);
    await writeFile(new URL(`../kit/courses/${C.slug}/ids.js`, import.meta.url), src.slice(0, m.index) + `export const IDS = ${JSON.stringify(lock, null, 1).replace(/\n /g, "\n  ")};` + src.slice(m.index + m[0].length));
    console.log(`${C.name}: recorded ${fresh.length} new lesson id(s) in ids.js`);
  }
  const seenQ = new Map(), rows = [], sourceDoc = [`# ${C.name}: citation register`, "", `Generated by \`npm run qa\` on ${today}. Every authority cited in each written school, ${C.registerNote ? C.registerNote : "for checking against primary sources (legislation.gov.uk, the National Archives' Find Case Law, BAILII, the official Law Reports, SRA, NMC, NICE, BNF, RCUK, BTS, MHRA)."} Record results in \`kit/courses/${C.slug}/qa.js\`.`, ""];
  const queue = [];
  for (const unit of course.units) {
    const written = course.written.includes(unit.id);
    const row = { unit, written, planned: unit.lessons.length, hard: [], warn: [], metaGaps: [], stats: null };
    if (written) {
      const rawNotes = await course.notes(unit.id);
      const parsed = parseNotes(rawNotes), byTitle = new Map(parsed.map((p) => [norm(p.title), p]));
      // CASE: and LAW: lines that don't have all their parts are dropped by the parser; catch them here
      for (const line of String(rawNotes).split("\n").map((x) => x.trim())) {
        if (line.startsWith("CASE:") && line.slice(5).split(" | ").filter((x) => x.trim()).length !== 4) row.hard.push(`case card needs "name | facts | held | principle": ${line.slice(0, 60)}`);
        if (line.startsWith("LAW:") && line.slice(4).split(" | ").filter((x) => x.trim()).length !== 2) row.hard.push(`statute card needs "provision | what it provides": ${line.slice(0, 60)}`);
        if (line.startsWith("DRUG:") && line.slice(5).split(" | ").filter((x) => x.trim()).length !== 5) row.hard.push(`drug card needs "drug | class and mechanism | uses | adverse effects | monitoring": ${line.slice(0, 60)}`);
      }
      const missing = unit.lessons.filter((l) => !byTitle.has(norm(l.title)));
      const extra = parsed.filter((p) => !unit.lessons.some((l) => norm(l.title) === norm(p.title)));
      for (const l of missing) row.hard.push(`no notes for "${l.title}"`);
      for (const p of extra) row.hard.push(`notes for "${p.title}", which isn't in the syllabus`);
      let bytes = 0, cards = 0, mcq = 0, longestRight = 0, diff = [0, 0, 0, 0], taskTypes = {};
      const shapes = new Map(); let shaped = 0;
      const cites = new Map();
      for (const l of unit.lessons) {
        const L = byTitle.get(norm(l.title)); if (!L) continue;
        const text = lessonText(L); bytes += text.length; cards += L.cards.length; mcq += L.mcq.length;
        const where = `${l.title}`;
        if (L.lead.length <= 60) row.hard.push(`${where}: lead too short`);
        if (L.blocks.filter((b) => b.t === "h").length < 2) row.hard.push(`${where}: fewer than two sections`);
        if (!L.blocks.some((b) => b.t === "key")) row.hard.push(`${where}: no key point`);
        if (L.cards.length < 2) row.hard.push(`${where}: fewer than two flashcards`);
        if (L.mcq.length < 2) row.hard.push(`${where}: fewer than two check questions`);
        if (text.length < 1200) row.warn.push(`${where}: short lesson (${text.length} characters)`);
        // lesson metadata (docs/CURRICULUM_CONTENT_STANDARD.md): required in schools written to standard 2,
        // and a review item for older schools
        const meta = [];
        if (L.objectives.length < 2) meta.push("learning objectives");
        if (!L.summary.length) meta.push("summary");
        if (L.terms.length < 2) meta.push("key terms");
        if (!L.sources.length) meta.push("sources");
        // every question names the lesson objective(s) it assesses, and those objectives exist
        const qs = [...L.mcq.map((m) => m.Q), ...L.tasks];
        if (qs.some((q) => !q.objectives?.length)) meta.push("questions linked to objectives (@n)");
        for (const q of qs) for (const o of q.objectives || []) if (o < 1 || o > L.objectives.length) row.hard.push(`${where}: ${q.id || q.q.slice(0, 40)} names objective ${o}, but the lesson has ${L.objectives.length}`);
        for (const x of L.sources) if (!x.kind || !/^\d{4}(-\d{2}){0,2}$/.test(x.date)) row.hard.push(`${where}: source "${x.cite.slice(0, 40)}" needs a kind and a date`);
        if (meta.length) (QA[unit.id]?.standard >= 2 ? row.hard : row.metaGaps).push(`${where}: ${meta.join(", ")}`);
        for (const t of L.tasks) diff[t.d]++, (taskTypes[t.type] = (taskTypes[t.type] || 0) + 1);
        shapes.set(shapeOf(L), (shapes.get(shapeOf(L)) || 0) + 1); shaped++;
        for (const m of L.mcq) {
          diff[m.d]++;
          if (m.wrong.length < C.minWrong - 1) row.hard.push(`${where}: "${m.q.slice(0, 50)}…" has too few options`);
          if (m.why.length <= 40) row.hard.push(`${where}: "${m.q.slice(0, 50)}…" explanation too thin`);
          if (m.wrong.includes(m.right) || new Set(m.wrong).size !== m.wrong.length) row.hard.push(`${where}: duplicate option in "${m.q.slice(0, 50)}…"`);
          // answers written in another script (Japanese, Chinese) normalise to nothing, so only compare when something is left
          if (m.right.length > 12 && norm(m.right).length > 8 && norm(m.q).includes(norm(m.right))) row.hard.push(`${where}: answer appears in the question "${m.q.slice(0, 50)}…"`);
          const k = norm(m.q); if (seenQ.has(k)) row.hard.push(`${where}: question duplicates one in ${seenQ.get(k)}`); else seenQ.set(k, `${unit.id} ${l.title}`);
          // a classic flaw: the right answer is conspicuously the longest option (docs/CURRICULUM_CONTENT_STANDARD.md,
          // "Check-question options must not give the answer away"): a hard failure in schools written to standard 3
          const guessable = m.right.length > 1.3 * Math.max(...m.wrong.map((w) => w.length));
          if (guessable) { longestRight++; if (QA[unit.id]?.standard >= 3) row.hard.push(`${where}: right answer gives itself away by length in "${m.q.slice(0, 50)}…"`); }
          const absurd = m.wrong.find((w) => ABSURD.test(w));
          if (absurd) (QA[unit.id]?.standard >= 3 ? row.hard : row.warn).push(`${where}: implausible option "${absurd.slice(0, 50)}" in "${m.q.slice(0, 40)}…"`);
        }
        row.warn.push(...C.rules(unit, L, text).map((x) => `${where}: ${x}`));
        if (course.publish) queue.push({ unit, l, flags: C.flags ? C.flags(L, text) : [] });
        if (C.srcRegister) for (const x of L.sources) { const key = `${x.kind}|${x.cite}${x.date ? ` (${x.date})` : ""}`; if (!cites.has(key)) cites.set(key, new Set()); cites.get(key).add(l.title); }
        else for (const [kind, c] of citations(text)) { const key = `${kind}|${c}`; if (!cites.has(key)) cites.set(key, new Set()); cites.get(key).add(l.title); }
      }
      if (mcq && longestRight / mcq > 0.05) row.warn.push(`right answer is much the longest option in ${longestRight} of ${mcq} questions (${Math.round((100 * longestRight) / mcq)}%): rewrite distractors so length doesn't give the answer away`);
      // the shape report: share of lessons with the school's most common skeleton (standard 3: size follows the topic)
      const top = Math.max(0, ...shapes.values());
      if (shaped >= 8 && top / shaped > 0.25) row.warn.push(`${Math.round((100 * top) / shaped)}% of lessons share one shape (${[...shapes].find(([, n]) => n === top)[0]}): size each lesson to its topic`);
      if (mcq && diff[3] / mcq < 0.1) row.warn.push(`only ${diff[3]} hard (M3) questions out of ${mcq}`);
      if (row.metaGaps.length) row.warn.push(`${row.metaGaps.length} lessons lack lesson metadata (objectives, summary, key terms or sources): add at review`);
      row.stats = { bytes, cards, mcq, diff, cites: cites.size, tasks: taskTypes };
      sourceDoc.push(`## School ${unit.n}: ${unit.title}`, "", `${cites.size} distinct citations. Status: ${QA[unit.id]?.sources ? `verified ${QA[unit.id].sources.date}` : "**not yet verified**"}.`, "", "| Kind | Citation | Lessons | Verified |", "|---|---|---|---|",
        ...[...cites].sort().map(([k, ls]) => { const [kind, c] = k.split("|"); return `| ${kind} | ${c.replace(/\|/g, "/")} | ${[...ls].slice(0, 3).join("; ")}${ls.size > 3 ? ` (+${ls.size - 3})` : ""} | |`; }), "");
      if (row.hard.length) failures.push(...row.hard.map((h) => `${C.slug} ${unit.id}: ${h}`));
    }
    rows.push(row);
  }
  await writeDoc(new URL(`../docs/qa/${C.slug}-sources.md`, import.meta.url), sourceDoc.join("\n") + "\n");
  if (course.publish) {
    const stages = (u) => ["reviewed", "sources", "signoff"].filter((k) => !QA[u.id]?.[k]).map((k) => ({ reviewed: "content review", sources: "source check", signoff: `sign-off by ${C.expert}` })[k]);
    const flagged = queue.filter((q) => q.flags.length), counts = {};
    for (const q of flagged) for (const f of q.flags) counts[f] = (counts[f] || 0) + 1;
    const doc = [`# ${C.name}: review queue`, "", `Generated by \`npm run qa\` on ${today}. The course is published in full while its review stages continue. This file bookmarks what still needs checking: the stages each school is missing, then every lesson flagged for priority checking. A lesson with no flag still needs every stage. Record completed checks in \`kit/courses/${C.slug}/qa.js\`.`, "",
      "## Outstanding stages by school", "", "| School | Lessons | Still to do |", "|---|---|---|",
      ...course.units.filter((u) => course.written.includes(u.id)).map((u) => `| ${u.n}. ${u.title} | ${u.lessons.length} | ${stages(u).join("; ") || "none"} |`), "",
      "## Priority flags", "", `${flagged.length} of ${queue.length} lessons flagged.`, "", ...Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([f, n]) => `- ${f}: ${n} lessons`), ""];
    for (const u of course.units) {
      const qs = flagged.filter((q) => q.unit === u); if (!qs.length) continue;
      doc.push(`### School ${u.n}: ${u.title}`, "", "| Lesson | Check first |", "|---|---|", ...qs.map((q) => `| \`${q.l.id}\` ${q.l.title.replace(/\|/g, "/")} | ${q.flags.join("; ")} |`), "");
    }
    await writeDoc(new URL(`../docs/qa/${C.slug}-review-queue.md`, import.meta.url), doc.join("\n") + "\n");
  }
  report.push({ C, course, QA, rows });
}

// ---------- the progress document ----------
const tick = (b) => (b ? "✅" : "—");
const md = [`# Curriculum progress`, "",
  `Generated by \`npm run qa\` on ${today}. Don't edit by hand: change the notes, \`course.js\` (\`written\`) or \`qa.js\`, then rerun. The process is described in \`docs/CURRICULUM_QA.md\`.`, "",
  "| Stage | Meaning | How it's set |", "|---|---|---|",
  "| Written | Notes exist for every planned lesson in the school | `written` in course.js |",
  "| Technically tested | `npm test` and every hard check in `npm run qa` pass | This script |",
  "| Content reviewed | A structured review against the checklist is recorded, with findings resolved | `reviewed` in qa.js |",
  "| Sources verified | Every cited authority checked against a primary source | `sources` in qa.js |",
  "| Ready for publication | All of the above, plus sign-off by a qualified subject expert | `signoff` in qa.js |", ""];
for (const { C, course, QA, rows } of report) {
  const planned = rows.reduce((a, r) => a + r.planned, 0), written = rows.filter((r) => r.written).reduce((a, r) => a + r.planned, 0);
  md.push(`## ${C.name}`, "", `${written} of ${planned} planned lessons written, in ${rows.filter((r) => r.written).length} of ${rows.length} schools. Ready for publication requires sign-off by ${C.expert}.`, "",
    "| School | Lessons | Written | Technically tested | Content reviewed | Sources verified | Ready | Cards | Questions (easy/med/hard) | Citations | Warnings |", "|---|---|---|---|---|---|---|---|---|---|---|");
  for (const r of rows) {
    const q = QA[r.unit.id] || {}, tested = r.written && !r.hard.length;
    const ready = tested && q.reviewed && q.sources && q.signoff;
    md.push(`| ${r.unit.n}. ${r.unit.title} | ${r.planned} | ${tick(r.written)} | ${r.written ? (tested ? "✅" : `❌ ${r.hard.length}`) : "—"} | ${q.reviewed ? `✅ ${q.reviewed.date}` : "—"} | ${q.sources ? `✅ ${q.sources.date}` : "—"} | ${ready ? "✅" : "—"} | ${r.stats?.cards ?? ""} | ${r.stats ? `${r.stats.mcq} (${r.stats.diff.slice(1).join("/")})` : ""} | ${r.stats?.cites ?? ""} | ${r.written ? `${r.warn.length}${q.reviewed?.accepted?.length ? " (reviewed)" : ""}` : ""} |`);
  }
  md.push("");
  const withWarn = rows.filter((r) => r.written && (r.warn.length || r.hard.length));
  if (withWarn.length) {
    md.push(`### ${C.name}: findings for review`, "");
    for (const r of withWarn) {
      md.push(`**School ${r.unit.n}: ${r.unit.title}**`, "");
      for (const h of r.hard) md.push(`- ❌ ${h}`);
      for (const w of r.warn.slice(0, 25)) md.push(`- ⚠️ ${w}`);
      if (r.warn.length > 25) md.push(`- ⚠️ …and ${r.warn.length - 25} more (run \`npm run qa -- --all\`)`);
      md.push("");
    }
  }
}
// coverage of each framework, from the mapping data (kit/courses/<slug>/map.js)
md.push("## Framework coverage", "", "From the mapping data in `kit/courses/<course>/map.js`. A framework counts as verified only once it has been checked against its published source.", "");
for (const { C, course, rows } of report) {
  if (!course.map) continue;
  for (const [key, fw] of Object.entries(course.frameworks)) {
    md.push(`### ${C.name}: ${fw.name}`, "", `Owner: ${fw.owner}. Version: ${fw.version || "n/a"}. Verified against source: ${fw.verified ? `${fw.verified.date} by ${fw.verified.by}` : "**no**"}${fw.url ? ` (${fw.url})` : ""}.`, "", "| Item | Schools and modules | Lessons written / planned |", "|---|---|---|");
    for (const item of fw.items) {
      const where = [], lessons = new Set(), done = new Set();
      for (const u of course.units) {
        const m = course.map[u.id] || {}, whole = (m[key] || []).includes(item);
        const mods = Object.entries(m.modules || {}).filter(([, v]) => (v[key] || []).includes(item)).map(([t]) => t);
        if (!whole && !mods.length) continue;
        where.push(whole ? `${u.n}` : `${u.n} (${mods.join("; ")})`);
        const ls = whole ? u.lessons : u.lessons.filter((l) => mods.includes(l.module));
        const isW = rows.find((r) => r.unit.id === u.id)?.written;
        for (const l of ls) { lessons.add(l.id); if (isW) done.add(l.id); }
      }
      md.push(`| ${item} | ${where.join(", ") || "**not covered**"} | ${done.size} / ${lessons.size} |`);
    }
    md.push("");
  }
}
await writeDoc(new URL("../docs/CURRICULUM_PROGRESS.md", import.meta.url), md.join("\n") + "\n");
if (process.argv.includes("--all")) for (const { rows } of report) for (const r of rows) for (const w of r.warn) console.log(`${r.unit.id}  ${w}`);
for (const { C, rows } of report) console.log(`${C.name}: ${rows.filter((r) => r.written).length} schools written, ${rows.filter((r) => r.written && !r.hard.length).length} pass hard checks, ${rows.reduce((a, r) => a + r.warn.length, 0)} warnings`);
if (failures.length) { console.error(failures.join("\n")); process.exit(1); }
