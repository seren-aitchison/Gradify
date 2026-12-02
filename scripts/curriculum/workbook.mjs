#!/usr/bin/env node
// The specification workbook (the "Gradify specifications: everything" Google Sheet, one CSV per tab) → the public
// index students navigate by: every exam board, qualification and specification, and for the ones Gradify teaches,
// its sections with the lessons the matcher suggests for each.
//
//   node scripts/curriculum/workbook.mjs <folder of the workbook's tab CSVs>
//
// The workbook is private: its bullet text is the awarding bodies' copyright, and its About tab says it must never be
// committed. So this script reads the CSVs from outside the repository and writes only facts and structure:
//   kit/curriculum/catalogue.js            board, qualification, year group, subject, title, code, official page,
//                                          read quality, and how many sections have suggested lessons
//   kit/curriculum/catalogue/<id>.json     a specification's section numbers and headings, each with up to three
//                                          suggested lessons (ids and a confidence band, never the bullet text)
// Suggestions come from the same matcher as Specification Mastery (engine.mjs `propose`), run on the bullets in
// memory. They are suggestions: the pages say so, and nothing here counts as coverage (kit/curriculum/coverage.js).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { propose, tokens } from "./engine.mjs";
import { lessonsOf } from "../growth/lesson-readiness.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const dir = process.argv[2];
if (!dir || !fs.existsSync(path.join(dir, "Sources.csv"))) { console.error("Usage: workbook.mjs <folder with Sources.csv and one CSV per subject tab>"); process.exit(1); }

// ---------- CSV (RFC 4180) ----------
function* rows(file) {
  const s = fs.readFileSync(file, "utf8"); let i = 0, row = [], cell = "", q = false;
  while (i < s.length) {
    const ch = s[i];
    if (q) { if (ch === '"') { if (s[i + 1] === '"') { cell += '"'; i += 2; continue; } q = false; i++; continue; } cell += ch; i++; continue; }
    if (ch === '"') { q = true; i++; continue; }
    if (ch === ",") { row.push(cell); cell = ""; i++; continue; }
    if (ch === "\n" || ch === "\r") { if (ch === "\r" && s[i + 1] === "\n") i++; row.push(cell); yield row; row = []; cell = ""; i++; continue; }
    cell += ch; i++;
  }
  if (cell || row.length) { row.push(cell); yield row; }
}
function table(file) { const it = rows(file), head = it.next().value || [], out = []; for (const r of it) { if (r.length < 2) continue; out.push(Object.fromEntries(head.map((h, k) => [h, r[k] ?? ""]))); } return out; }
const tabFile = (name) => { const f = path.join(dir, `${name.replace(/[ /,]/g, "_")}.csv`); if (fs.existsSync(f)) return f; const cut = fs.readdirSync(dir).find((x) => name.replace(/[ /,]/g, "_").startsWith(x.replace(/\.csv$/, ""))); return cut ? path.join(dir, cut) : null; };

// ---------- boards, qualifications and the levels students choose between ----------
// keys match kit/curriculum/uk.js where the body is there already
export const BOARD = {
  "AQA": ["aqa", "AQA", "exam-board"], "OCR": ["ocr", "OCR", "exam-board"], "Pearson Edexcel / BTEC": ["pearson", "Pearson Edexcel", "exam-board"],
  "Eduqas": ["eduqas", "WJEC Eduqas", "exam-board"], "WJEC": ["wjec", "WJEC", "exam-board"], "CCEA": ["ccea", "CCEA", "exam-board"], "SQA": ["sqa", "SQA", "exam-board"],
  "Cambridge International": ["cambridge", "Cambridge International", "exam-board"], "International Baccalaureate": ["ib", "International Baccalaureate", "exam-board"],
  "Department for Education (England)": ["dfe", "Department for Education", "government"], "Education Scotland": ["education-scotland", "Education Scotland", "government"],
  "Welsh Government (Hwb)": ["welsh-government", "Welsh Government", "government"], "QAA (UK higher education)": ["qaa", "QAA", "higher-education"],
  "General Dental Council": ["gdc", "General Dental Council", "regulator"], "General Medical Council": ["gmc", "General Medical Council", "regulator"],
  "General Pharmaceutical Council": ["gphc", "General Pharmaceutical Council", "regulator"], "Nursing and Midwifery Council": ["nmc", "Nursing and Midwifery Council", "regulator"],
  "Royal College of Veterinary Surgeons": ["rcvs", "Royal College of Veterinary Surgeons", "regulator"], "Solicitors Regulation Authority": ["sra", "Solicitors Regulation Authority", "regulator"],
};
// workbook qualification → [qualification key, short name, level a student picks]
function qualOf(board, q) {
  const Q = (k, n, l) => ({ key: k, name: n, level: l });
  if (/^GCSE \(DfE/.test(q)) return Q("gcse", "GCSE", "gcse");
  if (/^AS and A level \(DfE/.test(q)) return Q("a-level", "A level", "a-level");
  if (/^GCSE/.test(q)) return Q("gcse", "GCSE", "gcse");
  if (/^International AS and A level/.test(q)) return Q("intl-a-level", "International A level", "international");
  if (/^Cambridge International AS & A Level/.test(q)) return Q("cambridge-a-level", "Cambridge International AS & A Level", "international");
  if (/A level|AS level/.test(q)) return Q("a-level", /^AS level$/.test(q) ? "AS level" : "AS and A level", "a-level");
  if (/^Cambridge IGCSE/.test(q)) return Q("igcse", "Cambridge IGCSE", "international");
  if (/^Cambridge O Level/.test(q)) return Q("o-level", "Cambridge O Level", "international");
  if (/^IB Diploma/.test(q)) return Q("ib-dp", "IB Diploma Programme", "international");
  if (/^International Primary/.test(q)) return Q("ipc", "International Primary Curriculum", "school");
  if (/^National [2345]$/.test(q)) return Q(`nat${q.slice(-1)}`, q, "scotland");
  if (q === "Higher") return Q("higher", "Higher", "scotland");
  if (q === "Advanced Higher") return Q("adv-higher", "Advanced Higher", "scotland");
  if (/^National curriculum/.test(q)) return Q("nc-england", "National curriculum (England)", "school");
  if (/^Curriculum for Excellence/.test(q)) return Q("cfe", "Curriculum for Excellence", "school");
  if (/^Curriculum for Wales/.test(q)) return Q("cfw", "Curriculum for Wales", "school");
  if (/^Degree \(Subject Benchmark/.test(q)) return Q("degree", "Degree (subject benchmark)", "university");
  if (BOARD[board]?.[2] === "regulator") return Q(`prof-${BOARD[board][0]}`, q.replace(/\s*\(.*\)$/, ""), "professional");
  if (/^T Level/.test(q)) return Q("t-level", "T Level", "vocational");
  if (/^BTEC National/.test(q)) return Q("btec-national", "BTEC National (Level 3)", "vocational");
  if (/^BTEC First/.test(q)) return Q("btec-first", "BTEC First (Level 1/2)", "vocational");
  if (/^BTEC Tech Award/.test(q)) return Q("btec-tech", "BTEC Tech Award (Level 1/2)", "vocational");
  if (/^Cambridge Advanced National/.test(q)) return Q("cambridge-advanced-national", "Cambridge Advanced National (Level 3)", "vocational");
  if (/^Cambridge National/.test(q)) return Q("cambridge-national", "Cambridge National (Level 1/2)", "vocational");
  if (/^V Level/.test(q)) return Q("v-level", "V Level (Level 3)", "vocational");
  if (/Applied General/.test(q)) return Q("applied-general", "Applied General (Level 3)", "vocational");
  if (/^Core Maths/.test(q)) return Q("core-maths", "Core Maths (Level 3)", "vocational");
  if (/^Functional Skills/.test(q)) return Q("functional-skills", "Functional Skills", "vocational");
  if (/^Entry Level/.test(q)) return Q("entry-level", "Entry Level", "vocational");
  if (/Project/.test(q)) return Q("project", "Project qualification", "vocational");
  return Q("other-" + q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), q, "vocational");
}

// ---------- a readable name for each specification ----------
const tidy = (s) => s.replace(/\s+/g, " ").replace(/\b(And|Of|In|The|For|With|To)\b/g, (w, _x, i) => (i ? w.toLowerCase() : w)).replace(/\bAlevel\b/g, "A level").trim();
function nameOf(r) {
  const b = r["Exam board / body"], t = r["Specification"].replace(/\s+/g, " ").trim(), page = r["Page it was linked from"] || "";
  let n = t;
  if (b === "Department for Education (England)") {
    const slugName = (page.split("?")[0].replace(/\/$/, "").split("/").pop() || "").replace(/^(national-curriculum-in-england-|gce-as-and-a-level-|gce-as-and-a-levels?-|gcse-|gce-)/, "").replace(/-(programmes?-of-study|subject-content|for-science)$/, "").replace(/-/g, " ");
    n = slugName ? slugName[0].toUpperCase() + slugName.slice(1) : t;
    if (/for-science$/.test(page)) n = "Science";
  } else if (b === "OCR") {
    const parts = t.split(/ [-–] /).map((x) => x.trim()); n = parts.length > 2 ? parts.slice(1, -1).join(": ") : parts[0];
    n = n.replace(/^(Cambridge (OCR )?)?(Level [1-3](\/Level 2)? )?(Cambridge Advanced National|Cambridge Nationals|V Level|Foundation Certificate|Award|Certificate|GCSE|AS and A Level) (in )?/i, "").replace(/\s*Level 1\/Level 2$/, "").replace(/\s+H\d{3}$/, "");
    n = n.replace(/\s*\(9-1\)/, "").replace(/^(Gateway Science Suite|Twenty First Century Science Suite): (.*)$/, "$2 ($1)").replace(/ Suite\)$/, ")");
  } else if (b === "Pearson Edexcel / BTEC") {
    const m = t.match(/ in ([^()]+?)(?:\s*\([^)]*\))*\s*(?:Pearson|$)/); n = m ? m[1] : t;
    if (/Advanced Subsidiary|AS level/.test(t) && !/Advanced Level|Advanced GCE/.test(t)) n += " (AS)";
  } else if (b === "AQA") {
    n = t.replace(/^(A A LEVEL|A LEVEL|AS And A ?level|AS And Alevel|AS|GCSE)\s+/i, "");
  } else if (b === "Cambridge International") {
    n = t.replace(/^Cambridge (IGCSE|O Level|International AS & A Level)\s*/, "").replace(/\(9\s*[-–]\s*1\)\s*/, "").replace(/\s*\(?\b\d{4}\b\)?\s*$/, "");
    if (/\(9\s*[-–]\s*1\)/.test(t)) n += " (9–1)";
  } else if (b === "SQA") n = t.replace(/^(National [2-5]|Higher|Advanced Higher)\s+/, "");
  else if (b === "International Baccalaureate") n = t.replace(/^IB DP\s+/, "");
  else if (b === "Education Scotland") n = t.replace(/^Experiences and outcomes:\s*/, "");
  else n = t.replace(/^(CCEA|Eduqas|WJEC)\s+(GCSE|AS and A level|GCE)\s+/, "");
  return tidy(n.replace(/\s*\((QCF|RQF)\)\s*/g, " "));
}
const codeOf = (r) => {
  let c = r["Code"].trim();
  if (!c) { const m = r["Specification"].match(/\(([0-9][A-Z0-9]{3})\)|\(([A-Z0-9]{4,5})\)\s*$/); c = m ? m[1] || m[2] : ""; }
  return c.toUpperCase().replace(/\s*;\s*/g, ", ");
};
const slug = (s) => String(s).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// ---------- sections worth showing: a reference and a real heading ----------
const REF = /^(\d{1,2}(\.\d{1,2}){0,4}[a-z]?|[A-Z]{1,3}\d{1,2}(\.\d{1,2}){0,3}|(Topic|Unit|Module|Component|Area|Theme|Paper) \d{1,2}[A-Z]?)$/;
function cleanSection(ref, title) {
  ref = ref.trim(); title = title.replace(/\s+/g, " ").replace(/\s+\d{1,3}$/, "").replace(/\s*Learning outcomes$/i, "").trim();
  if (!REF.test(ref) || title.length < 3 || title.length > 90) return null;
  if (/^[\d\s.%,()–-]+$/.test(title) || /\bmarks?\b|%|^\(|equality|prior learning|assessment objective|weighting|command words|guidance on/i.test(title)) return null;
  return { ref, title: title.replace(/^[A-Z][A-Z ,'&-]{6,}$/, (x) => x[0] + x.slice(1).toLowerCase()) };
}

/** a line that is a heading: short, title-like, not a sentence or an instruction (a heading or null) */
const NOT_HEADING = /^(content|contents|introduction|overview|aims?|this covers|candidates|learners|students|note|notes|guidance|further|full|assessment|the |a |an |and |or |to |in |of |for |with |by |as |at |on |is |are |be |use |using |recall |describe |explain |identify |know |understand |include|including|e\.g|i\.e|page|version|copyright|©)/i;
function headingLine(t) {
  t = t.replace(/\s+/g, " ").trim();
  const words = t.split(" ");
  if (/\b(Press|Penguin|Heinemann|Publish\w*|Books?|edited|eds?\.|Chapters?|Volume|Edition|Psalm|Genesis|Romans|Summa)\b|\d+[.:]\d+|, [A-Z][a-z]+ [A-Z]/.test(t)) return null;
  if (t.length < 4 || t.length > 60 || words.length > 7 || /[.;,:?!]$|[0-9]{3,}|•/.test(t) || NOT_HEADING.test(t)) return null;
  if (!/^[A-Z]/.test(t) || words.filter((w) => /^[a-z]/.test(w) && !/^(and|of|the|in|for|to|with|on|at|a|an|or)$/.test(w)).length > 3) return null;
  return t;
}

// ---------- read ----------
const sources = table(path.join(dir, "Sources.csv"));
const catalogue = JSON.parse(fs.readFileSync(path.join(root, "kit/api/v1/catalogue.json"), "utf8")).courses;
const courseOfTab = Object.fromEntries(catalogue.map((c) => [c.name, c.slug]));
const keyOf = (r) => [r["Exam board / body"], r["Qualification"], r["Specification"], r["Code"]].join("\u0001");
const specs = [], ids = new Set();
for (const r of sources) {
  const b = BOARD[r["Exam board / body"]]; if (!b) { console.warn("unknown body", r["Exam board / body"]); continue; }
  const q = qualOf(r["Exam board / body"], r["Qualification"]), name = nameOf(r), code = codeOf(r);
  let id = slug(`${b[0]} ${q.key} ${name} ${code.split(",")[0] || ""}`); for (let k = 2; ids.has(id); k++) id = slug(`${b[0]} ${q.key} ${name} ${code} ${k}`); ids.add(id);
  specs.push({ id, key: keyOf(r), board: b[0], q, name, code, years: r["Year group"], tab: r["Subject tab"], course: courseOfTab[r["Subject tab"]] || null,
    page: (r["Page it was linked from"] || "").replace(/\s*\(PDF uploaded by you\)$/, ""), pdf: r["Document"] || "", quality: /^Good/.test(r["Read quality"]) ? "good" : /^Thin/.test(r["Read quality"]) ? "thin" : "check", version: r["Version"] || "" });
}
const byKey = new Map(specs.map((s) => [s.key, s]));

// sections and bullets, tab by tab (bullets stay in memory)
const tabs = [...new Set(specs.map((s) => s.tab))];
const lessonCache = new Map();
const lessonsFor = async (slugName) => { if (!lessonCache.has(slugName)) lessonCache.set(slugName, await lessonsOf([slugName]).catch(() => [])); return lessonCache.get(slugName); };
fs.mkdirSync(path.join(root, "kit/curriculum/catalogue"), { recursive: true });
for (const f of fs.readdirSync(path.join(root, "kit/curriculum/catalogue"))) if (f.endsWith(".json")) fs.unlinkSync(path.join(root, "kit/curriculum/catalogue", f));
let mapped = 0; const STATS = { kept: 0, dropped: 0 };
const BOARD_NAME = (k) => Object.values(BOARD).find((b) => b[0] === k)?.[1] || k;
// private: bullet text for the Claude pass. data/curriculum/workbook/ is in .gitignore
const WORK = path.join(root, "data/curriculum/workbook/work"); fs.mkdirSync(WORK, { recursive: true });
const writeWork = (w) => fs.writeFileSync(path.join(WORK, `${w.id}.json`), JSON.stringify(w));
// public: what the Claude pass wrote (Gradify's own words, lesson verdicts): kit/curriculum/catalogue-ai/<id>.json
const readAi = (id) => { try { return JSON.parse(fs.readFileSync(path.join(root, "kit/curriculum/catalogue-ai", `${id}.json`), "utf8")); } catch { return null; } };
const writeOut = (s, out, note) => fs.writeFileSync(path.join(root, "kit/curriculum/catalogue", `${s.id}.json`), JSON.stringify({ ...out, course: s.course, note }) + "\n");
for (const tab of tabs) {
  const file = tabFile(tab); if (!file) { console.warn("no CSV for tab", tab); continue; }
  const per = new Map();
  for (const r of table(file)) {
    const s = byKey.get(keyOf(r)); if (!s) continue;
    const e = per.get(s.id) || per.set(s.id, { secs: new Map(), bullets: [], alt: new Map(), altBullets: [], cur: null, all: [] }).get(s.id);
    const sec = cleanSection(r["Section"] || "", r["Section title"] || "");
    if (sec && !e.secs.has(sec.ref)) e.secs.set(sec.ref, sec.title);
    const text = `${r["Topic / label"] || ""} ${r["Specification bullet"] || ""} ${r["Guidance"] || ""}`.trim();
    if (sec && text) e.bullets.push({ ref: `${sec.ref}#${e.bullets.length}`, section: sec.ref, title: sec.title, text });
    if (text && e.all.length < 400) e.all.push(text.slice(0, 400));
    // where the document has no numbered sections, its headings were read as short lines of their own ("Locational
    // knowledge", "Scope of study"): those become the topics, numbered in order, and the lines after belong to them
    if (!sec) {
      const h = headingLine(r["Specification bullet"] || "");
      if (h && ![...e.alt.values()].includes(h)) { e.cur = `Part ${e.alt.size + 1}`; e.alt.set(e.cur, h); }
      else if (e.cur && text) e.altBullets.push({ ref: `${e.cur}#${e.altBullets.length}`, section: e.cur, title: e.alt.get(e.cur), text });
    }
  }
  for (const s of specs.filter((x) => x.tab === tab)) {
    const e = per.get(s.id);
    // too few numbered sections: use the headings read as lines of their own, when there are enough of them
    if (e && e.secs.size < 3 && e.alt.size >= 3) { e.secs = e.alt; e.bullets = e.altBullets; s.headings = "lines"; }
    const secs = e ? [...e.secs].slice(0, 160) : [];
    s.sections = secs.length;
    const listable = secs.length >= 3 && s.quality !== "thin" && s.board !== "qaa";
    // the private work file the Claude pass reads (scripts/curriculum/workbook-ai.mjs): bullet text, never committed
    const work = { id: s.id, name: `${BOARD_NAME(s.board)} ${s.q.name} ${s.name}`, years: s.years, course: s.course, mode: listable ? "sections" : "topics",
      sections: listable ? secs.map(([ref, title]) => ({ ref, title, bullets: e.bullets.filter((b) => b.section === ref).slice(0, 30).map((b) => b.text.slice(0, 400)), candidates: [] })) : [],
      bullets: listable ? [] : (e?.all || []) };
    const ai = readAi(s.id);
    if (!listable) {
      writeWork(work);
      // no usable headings in the document: the topics Claude wrote from its bullets, when that pass has run
      if (ai?.topics?.length) {
        const out = { id: s.id, sections: ai.topics.map((t, i) => ({ ref: String(i + 1), title: t.heading, summary: t.summary, lessons: (t.lessons || []).slice(0, 3) })) };
        s.sections = out.sections.length; s.linked = out.sections.filter((x) => x.lessons.length).length; if (s.linked) mapped++;
        writeOut(s, out, "Topics and summaries written by Gradify from the board's specification; lessons matched automatically, not yet checked by a teacher.");
      } else s.sections = 0;
      continue;
    }
    const out = { id: s.id, sections: secs.map(([ref, title]) => ({ ref, title, lessons: [] })) };
    const lessons = s.course ? await lessonsFor(s.course) : [];
    if (lessons.length && e.bullets.length) {
      const props = propose(e.bullets, lessons, { top: 3, context: (x) => x.title });
      const votes = new Map();   // section → lesson → [score, best band]
      for (const p of props) {
        const sec = p.ref.split("#")[0], best = p.candidates[0]; if (!best) continue;
        for (const c of p.candidates.filter((x) => x.band !== "weak" && x.score >= 0.7 * best.score)) {
          const m = votes.get(sec) || votes.set(sec, new Map()).get(sec), v = m.get(c.id) || [0, "moderate"];
          m.set(c.id, [v[0] + c.score, c.band === "strong" || v[1] === "strong" ? "strong" : "moderate"]);
        }
      }
      // a sense check on every suggestion: the lesson's own title must share a word with the section (its heading and
      // its bullets). The matcher scores whole lessons, so a lesson that only mentions the topic in passing ("B
      // lymphocytes" under "Cell differentiation") can rank; its title gives it away
      const titleOf = new Map(lessons.map((x) => [x.id, new Set(tokens(x.L.title))]));
      const vocab = new Map(); for (const b of e.bullets) { const v = vocab.get(b.section) || vocab.set(b.section, new Set(tokens(b.title))).get(b.section); for (const w of tokens(b.text)) v.add(w); }
      const cand = new Map(); for (const p of props) { const sec = p.ref.split("#")[0], m = cand.get(sec) || cand.set(sec, new Map()).get(sec); for (const c of p.candidates) m.set(c.id, (m.get(c.id) || 0) + c.score); }
      for (const w of work.sections) w.candidates = [...(cand.get(w.ref) || [])].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id]) => id);
      for (const x of out.sections) {
        const m = votes.get(x.ref); if (!m) continue;
        const v = vocab.get(x.ref) || new Set();
        const ranked = [...m].sort((a, b) => b[1][0] - a[1][0]);
        const head = new Set(tokens(x.title));
        const keep = ranked.filter(([id, [, band]]) => { const t = [...(titleOf.get(id) || [])]; return t.some((w) => head.has(w)) || (band === "strong" && t.some((w) => v.has(w))); });
        STATS.kept += Math.min(3, keep.length); STATS.dropped += Math.min(3, ranked.length) - Math.min(3, keep.length);
        x.lessons = keep.slice(0, 3).map(([id, [, band]]) => ({ id, band }));
      }
    }
    writeWork(work);
    let note = "Section headings from the official specification; lessons are matcher suggestions, not yet checked by a person.";
    // Claude's pass, when it has run: a summary of each section in Gradify's own words, a clearer heading where the
    // document's was cut off, and only the candidate lessons it judged to teach the section
    if (ai?.sections?.length) {
      const by = new Map(ai.sections.map((x) => [x.ref, x]));
      for (const x of out.sections) {
        const a = by.get(x.ref); if (!a) continue;
        if (a.heading) x.title = a.heading.slice(0, 90);
        if (a.summary) x.summary = a.summary.slice(0, 600);
        x.lessons = (a.lessons || []).filter((l) => l.verdict === "teaches" || l.verdict === "partly").slice(0, 3).map((l) => ({ id: l.id, band: l.verdict === "teaches" ? "checked" : "partly" }));
      }
      if (out.sections.filter((x) => by.has(x.ref)).length >= 0.9 * out.sections.length) note = "Section numbers from the official specification; summaries written by Gradify; lessons checked by AI against the specification, not yet by a teacher.";
    }
    s.linked = out.sections.filter((x) => x.lessons.length).length;
    if (s.linked) mapped++;
    writeOut(s, out, note);
  }
  process.stdout.write(`${tab}: ${specs.filter((x) => x.tab === tab).length} specifications\n`);
}

// ---------- one row per specification: a document listed twice keeps the copy with more sections ----------
{ const best = new Map(); for (const s of specs) { const k = [s.board, s.q.key, s.name, s.code].join("|"), o = best.get(k); if (!o || (s.sections || 0) > (o.sections || 0)) best.set(k, s); }
  for (let i = specs.length - 1; i >= 0; i--) { const s = specs[i]; if (best.get([s.board, s.q.key, s.name, s.code].join("|")) !== s) { specs.splice(i, 1); const f = path.join(root, "kit/curriculum/catalogue", `${s.id}.json`), w = path.join(WORK, `${s.id}.json`); for (const x of [f, w]) if (fs.existsSync(x)) fs.unlinkSync(x); } } }

// ---------- write the index ----------
const boards = Object.values(BOARD).map(([key, name, kind]) => ({ key, name, kind, specs: specs.filter((s) => s.board === key).length })).filter((b) => b.specs);
const quals = [...new Map(specs.map((s) => [s.q.key, { key: s.q.key, name: s.q.name, level: s.q.level }])).values()];
const compact = specs.map((s) => [s.id, s.board, s.q.key, s.name, s.code, s.years, s.tab, s.course || "", s.page, s.quality, s.sections || 0, s.linked || 0]);
const head = `// Generated by node scripts/curriculum/workbook.mjs from the specification workbook (snapshot 30 November 2026).
// Don't edit by hand. Facts only (board, qualification, year group, subject, title, code, official page): the
// workbook's specification text is the awarding bodies' copyright and stays private. Sections and suggested lessons
// for each specification are in kit/curriculum/catalogue/<id>.json (only where "sections" > 0).
//   SPEC row: [id, board, qualification, name, code, years, subject tab, Gradify course, official page, read quality, sections, sections with suggested lessons]
`;
fs.writeFileSync(path.join(root, "kit/curriculum/catalogue.js"), `${head}export const BOARDS = ${JSON.stringify(boards)};\nexport const QUALS = ${JSON.stringify(quals)};\nexport const SPEC_ROWS = ${JSON.stringify(compact).replace(/\],\[/g, "],\n[")};\n`);
console.log(`sense check: kept ${STATS.kept} suggestions, dropped ${STATS.dropped}`);
console.log(`\n${specs.length} specifications, ${boards.length} bodies, ${quals.length} qualifications; ${specs.filter((s) => s.sections).length} with sections, ${mapped} with suggested lessons`);
