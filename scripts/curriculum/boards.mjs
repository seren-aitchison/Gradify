#!/usr/bin/env node
// Every other exam board's specification for a subject, covered from the lessons Gradify already has (built for AQA),
// with new writing only where nothing teaches a point. The handover is docs/handover/OTHER-BOARDS.md.
//
//   Every command takes --subject (default biology); each subject has its own private folder, so subjects run side by side.
//   node scripts/curriculum/boards.mjs fetch <sheet id> [--tabs Biology,Sources|all]   workbook tabs → data/curriculum/workbook/sheet/ (private)
//   node scripts/curriculum/boards.mjs match <tab.csv> [--subject biology] [--units u15] [--all]
//        reads one subject tab of the private specification workbook, merges bullets that say the same thing across
//        boards (one idea, many boards), runs the lesson matcher (engine.mjs `propose`) on each idea against every
//        current lesson, and settles the clear matches without a model. --all keeps AQA's own specifications too.
//   node scripts/curriculum/boards.mjs ask [--size 400]     batch files for a model: only the ideas the matcher
//        couldn't settle, near-identical ones merged, each with its candidate lessons' titles and objectives
//   node scripts/curriculum/boards.mjs send [--model claude-opus-5-5] / collect   the ask files through the Batch API
//        (needs ANTHROPIC_API_KEY), or answer them with subagents instead (docs/handover/OTHER-BOARDS.md)
//   node scripts/curriculum/boards.mjs packets [--per 8] [--only 01,02]   one self-contained file per writer: the brief, the
//        points, an outline of each lesson to extend (writers add a patch of new lines only), a template for new lessons
//   node scripts/curriculum/boards.mjs packets --api, then write-send / write-collect   the writers through the Batch API:
//        each round checks every reply and resends only the refused drafts with their problems (at most 4 rounds)
//   node scripts/curriculum/boards.mjs auto [--cycles 2] [--csv <tab.csv>]   the whole loop unattended on the Batch API: one
//        line per step to the console, full output to auto.log; run it in the background
//   node scripts/curriculum/boards.mjs check <NN>        merge a writer's patches, then the lesson gates and no 8 words from any board
//   node scripts/curriculum/boards.mjs ship [--only 01]  every clean, unshipped draft on the latest main: one publish, one rebuild
//   node scripts/curriculum/boards.mjs lesson <id>        one lesson's source, to extend it without reading its unit
//   node scripts/curriculum/boards.mjs apply               read the model's replies (ask-NN.out.txt)
//   node scripts/curriculum/boards.mjs plan                what to write: extend a lesson, or a new one, ranked by
//        how many boards need it
//   node scripts/curriculum/boards.mjs catalogue [--partial] fold the verdicts into kit/curriculum/catalogue-ai/<id>.json,
//        so every board's page lists the lessons that teach each of its sections, in the board's own order
//   node scripts/curriculum/boards.mjs status              where things stand
//
// Everything with the boards' text (state, ask and reply files, the plan) stays in data/curriculum/workbook/boards/,
// which is git-ignored: the workbook's bullets are the awarding bodies' copyright and must never be committed. Only
// `catalogue` writes to the repository, and it writes lesson ids and verdicts, never bullet text.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { propose, tokens } from "./engine.mjs";
import { lessonsOf } from "../growth/lesson-readiness.mjs";
import { SPEC_ROWS } from "../../kit/curriculum/catalogue.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const args = process.argv.slice(2), cmd = args[0], opt = (k, d = null) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; }, flag = (k) => args.includes(`--${k}`);
// one private folder per subject, so subjects can run side by side (biology's state from before moves into its own)
const BASE = path.join(root, "data/curriculum/workbook/boards"), SUBJECT = opt("subject", "biology");
const DIR = path.join(BASE, SUBJECT), STATE = path.join(DIR, "state.json");
if (SUBJECT === "biology" && fs.existsSync(path.join(BASE, "state.json")) && !fs.existsSync(STATE)) {
  fs.mkdirSync(DIR, { recursive: true });
  for (const f of fs.readdirSync(BASE)) if (fs.statSync(path.join(BASE, f)).isFile()) fs.renameSync(path.join(BASE, f), path.join(DIR, f));
}
const today = () => new Date().toISOString().slice(0, 10);
const load = () => { if (!fs.existsSync(STATE)) { console.log("no state yet: run `match <Biology tab CSV>` first (docs/handover/OTHER-BOARDS.md)"); process.exit(1); } return JSON.parse(fs.readFileSync(STATE, "utf8")); };
const save = (s) => { fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(STATE, JSON.stringify(s)); };

// ---------- the workbook tab (RFC 4180 CSV) ----------
function table(file) {
  const s = fs.readFileSync(file, "utf8").replace(/^﻿/, ""), out = []; let row = [], cell = "", q = false, head = null;
  const end = () => { row.push(cell); cell = ""; if (!head) head = row; else if (row.length > 1) out.push(Object.fromEntries(head.map((h, k) => [h, row[k] ?? ""]))); row = []; };
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (q) { if (ch === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; continue; }
    if (ch === '"') q = true; else if (ch === ",") { row.push(cell); cell = ""; } else if (ch === "\n" || ch === "\r") { if (ch === "\r" && s[i + 1] === "\n") i++; end(); } else cell += ch;
  }
  if (cell || row.length) end();
  return out;
}

// ---------- which catalogue specification a workbook row belongs to ----------
const BODY = { "AQA": "aqa", "OCR": "ocr", "Pearson Edexcel / BTEC": "pearson", "Cambridge International": "cambridge", "Eduqas": "eduqas", "WJEC": "wjec", "CCEA": "ccea", "SQA": "sqa", "International Baccalaureate": "ib" };
const words = (s) => new Set(String(s).toLowerCase().replace(/\(9\s*-\s*1\)/g, " 9-1 ").match(/[a-z0-9-]+/g) || []);
// the workbook's qualification names → the catalogue's qualification keys
const QUAL = { "GCSE": "gcse", "GCSE (Wales)": "gcse", "AS and A level": "a-level", "AS and A level (Wales)": "a-level", "A level; AS level": "a-level", "National 3": "nat3", "National 4": "nat4", "National 5": "nat5", "Higher": "higher", "Advanced Higher": "adv-higher",
  "International AS and A level": "intl-a-level", "Cambridge IGCSE": "igcse", "Cambridge O Level": "o-level", "Cambridge International AS & A Level": "cambridge-a-level", "BTEC National (Level 3)": "btec-national", "Cambridge Advanced National (Level 3)": "cambridge-advanced-national", "IB Diploma Programme (subject brief)": "ib-dp" };
function specIdOf(r, subject) {
  const body = BODY[r["Exam board / body"]], q = QUAL[r["Qualification"]], all = SPEC_ROWS.filter((x) => x[1] === body && x[7] === subject);
  const rows = q && all.some((x) => x[2] === q) ? all.filter((x) => x[2] === q) : all;
  const w = words(`${r["Qualification"]} ${r["Specification"]} ${r["Code"]}`);
  const codes = String(r["Code"] || r["Specification"]).toLowerCase().match(/[a-z]{0,3}\d{3,4}[a-z]?\d*/g) || [];
  let best = null, bs = -1;
  for (const x of rows) {
    const xw = words(`${x[0]} ${x[2]} ${x[3]} ${x[4]}`);
    let sc = [...w].filter((k) => xw.has(k)).length - 0.3 * [...xw].filter((k) => !w.has(k)).length;
    if (codes.some((c) => String(x[4]).toLowerCase().split(/[\s,]+/).includes(c))) sc += 20;
    if (sc > bs) { bs = sc; best = x[0]; }
  }
  return best;
}

// ---------- match ----------
const BOILER = /\b(higher tier|foundation tier|in bold|learning outcomes|should be able to|this (unit|topic|section) (covers|is)|see (section|appendix|page))\b/i;
// exam admin, unit blurbs, grading criteria and table debris: settled as X without a model, and listed in
// rule-x.txt for a skim (checked against a model's answers on 200 points: see docs/handover/OTHER-BOARDS.md)
const JUNK = [/Error! Bookmark/, /\b\d+\s*marks\b|% of (the )?qualification|\bwritten exam(ination)?\b/i,
  /\b(this unit (will|allows|gives|introduces)|in this unit|learning aim|synoptic|assessment (criteria|decisions?|objectives?)|specimen (question )?papers?|grade descriptors?|command words?|qualifications scotland)\b/i];
// headers and footers that PDF extraction glued onto bullets ("… syllabus for 2026, 2027 and 2028. Subject content 9 …"):
// an 8-word run found in five or more of one specification's bullets is page furniture. It is cut from either end of a
// bullet, so the point is matched, asked and paid for on its own words
const specKey = (r) => [r["Exam board / body"], r["Qualification"], r["Specification"], r["Code"]].join("|");
const W = (t) => String(t).split(/\s+/).filter(Boolean), g8 = (w, i) => w.slice(i, i + 8).join(" ").toLowerCase();
function furnitureOf(rows) {
  const grams = new Map();
  for (const r of rows) {
    const w = W(r["Specification bullet"] || ""), seen = new Set(), k = specKey(r), m = grams.get(k) || grams.set(k, new Map()).get(k);
    for (let i = 0; i + 8 <= w.length; i++) seen.add(g8(w, i));
    for (const g of seen) m.set(g, (m.get(g) || 0) + 1);
  }
  // every page header or footer wherever it falls (a bullet running over a page break carries one in its middle), plus a
  // section's introduction run on after it ("C Genetics and health Learners will understand …")
  const all = (r, text) => {
    const m = grams.get(specKey(r)), w = W(text), drop = new Set();
    for (let i = 0; i + 8 <= w.length; i++) if ((m.get(g8(w, i)) || 0) >= 5) for (let j = i; j < i + 8; j++) drop.add(j);
    return w.filter((_, i) => !drop.has(i)).join(" ").replace(/\s(?:[A-Z]\s)?[A-Z][\w ,-]{0,60}\s(?:Learners|Students|Candidates) (?:will|should)\b.*$/, "").replace(/^\d{1,3}\s+(?=[A-Z])/, "")
      // a page number then the next page's heading in capitals ("80 7: BIOMEDICAL SCIENCE …"), or a page number at the end
      .replace(/\s\d{1,3}\s+(?:\d{1,2}:\s*)?[A-Z]{4,}(?:\s[A-Z]{2,})*\b.*$/, "").replace(/\.\s\d{1,3}$/, ".").trim();
  };
  return Object.assign((r, text) => {
    const m = grams.get(specKey(r)), w = W(text), hot = (i) => (m.get(g8(w, i)) || 0) >= 5;
    let a = 0; while (a + 8 <= w.length && hot(a)) a++;
    const start = a ? a + 7 : 0;
    let b = w.length - 8; while (b >= start && hot(b)) b--;
    const end = b < w.length - 8 ? b + 1 : w.length;
    return w.slice(start, Math.max(start, end)).join(" ").replace(/^\d{1,3}\s+(?=[A-Z])/, "").trim();
  }, { all });
}
const keyOf = (t) => [...new Set(tokens(t))].sort().join(" ");
const jaccard = (a, b) => { const A = new Set(a.split(" ")), B = new Set(b.split(" ")); let n = 0; for (const x of A) if (B.has(x)) n++; return n / (A.size + B.size - n || 1); };
async function match() {
  const file = args[1], subject = opt("subject", "biology");
  if (!file || !fs.existsSync(file)) throw new Error("usage: boards.mjs match <the subject tab as CSV> [--subject biology] [--all]");
  const rows = table(file), specs = {}, ideas = new Map(), clean = furnitureOf(rows), ruled = [];
  for (const [n, r] of rows.entries()) {
    if (!flag("all") && r["Exam board / body"] === "AQA") continue;
    const kind = r["Kind"] || "Content", text = clean(r, (r["Specification bullet"] || "").trim());
    // skills are the same maths and working-scientifically everywhere; lead-ins ("… by:") and notes about tiers or
    // layout aren't points to teach
    if (kind === "Skill" || tokens(text).length < 3 || /:\s*$/.test(text) || BOILER.test(text)) continue;
    const key = [r["Exam board / body"], r["Qualification"], r["Specification"], r["Code"]].join("|");
    const spec = (specs[key] ||= { id: specIdOf(r, subject), board: r["Exam board / body"], qual: r["Qualification"], name: r["Specification"], bullets: 0 });
    spec.bullets++;
    const k = keyOf(text); if (!k) continue;
    const idea = ideas.get(k) || { key: k, text, kind, members: [], ...(JUNK.some((re) => re.test(text.slice(0, 90))) ? { junk: true } : {}) };
    idea.members.push({ spec: spec.id, ref: r["Ref"] || `row ${n + 2}`, section: r["Section"] || "", title: r["Section title"] || "" });
    ideas.set(k, idea);
  }
  // school boards are taught from the exam course (u15: AQA GCSE and A level), not the SciGradify university units
  const units = String(opt("units", "u15")).split(",");
  const lessons = (await lessonsOf([subject])).filter((x) => x.L?.objectives?.length && units.includes(x.u.id));
  const list = [...ideas.values()].map((x, i) => ({ id: `I${String(i + 1).padStart(5, "0")}`, ...x }));
  const res = propose(list.map((x) => ({ ref: x.id, text: x.text, section: `${x.members[0].spec} ${x.members[0].section}`, title: x.members[0].title })), lessons, { context: (s) => s.title || "" });
  const byRef = new Map(res.map((r) => [r.ref, r]));
  for (const x of list) {
    const c = byRef.get(x.id)?.candidates || [];
    x.cands = c.map((k) => ({ id: k.id, band: k.band, score: k.score, share: k.share }));
    // the matcher settles a strong match on its own; everything else goes to a model, or straight to the plan when no
    // lesson shares anything with it
    // anything sharing a tenth of its distinctive vocabulary with a lesson is checked: a false gap costs a lesson, a
    // check costs a line. Below that nothing teaches it, and it goes straight to the plan
    x.status = x.junk ? "rule" : c[0]?.band === "strong" ? "auto" : c[0]?.share >= 0.1 ? "ask" : "gap";
    if (x.junk) { x.verdict = { v: "X", by: "rule" }; ruled.push(`${x.id} ${x.text.slice(0, 200)}`); delete x.junk; }
    if (x.status === "auto") x.verdict = { v: "Y", lesson: c[0].id, by: "matcher" };
    // a "gap" is still asked (with no candidates): many are exam admin or skills text, which the model marks X
  }
  // a re-run keeps every answer already paid for (by the point's words), except a partly/not-taught point whose best
  // candidate is a lesson written since: that one is asked again, so the new lesson gets the credit
  const prev = fs.existsSync(STATE) ? load() : null, old = new Map((prev?.ideas || []).filter((x) => x.verdict?.by === "model").map((x) => [x.key, x.verdict])),
    written = new Set((prev?.ideas || []).filter((x) => x.written).map((x) => x.key));
  // the lessons a writer already had a point for (ship marks them): plan never offers it to those again
  const offered = new Map((prev?.ideas || []).filter((x) => x.offered).map((x) => [x.key, x.offered]));
  let kept = 0;
  for (const x of list) {
    if (offered.has(x.key)) x.offered = offered.get(x.key);
    const v = old.get(x.key); if (!v || x.status === "auto" || x.status === "rule") continue;
    if (/[PN]/.test(v.v) && x.cands[0] && !prev.lessons[x.cands[0].id]) continue;
    // written for since (ship marks a packet's points): ask again, against the extended or new lessons
    if (/[PN]/.test(v.v) && written.has(x.key)) continue;
    x.verdict = v; kept++;
  }
  if (prev) console.log(`kept ${kept} earlier answers`);
  // near-identical ideas with the same candidates are asked once: the first stands for the rest
  const asks = list.filter((x) => x.status === "ask");
  for (let i = 0; i < asks.length; i++) {
    if (asks[i].rep) continue;
    for (let j = i + 1; j < asks.length; j++) if (!asks[j].rep && asks[j].cands[0]?.id === asks[i].cands[0]?.id && jaccard(asks[i].key, asks[j].key) >= 0.7) asks[j].rep = asks[i].id;
  }
  const lessonInfo = Object.fromEntries(lessons.map((x) => [x.id, { t: x.L.title, o: x.L.objectives, u: x.u.id }]));
  save({ subject, made: today(), lessons: lessonInfo, specs: Object.values(specs), ideas: list });
  fs.writeFileSync(path.join(DIR, "rule-x.txt"), `Settled as not-content by rule (private). Skim; to ask one anyway, delete its verdict in state.json.\n${ruled.join("\n")}\n`);
  status();
}

// ---------- ask / apply ----------
const ASK_HEAD = (n) => `Gradify: do these existing lessons already teach these exam-board points? Batch ${n}.
For each item, reply with ONE line, nothing else (no preamble), in this exact form:
  <item> Y <lesson>            the lesson teaches all of the point
  <item> P <lesson> <gap>      the lesson teaches part of it; <gap> = what's missing, at most 10 words, in your own words
  <item> N <topic>             no lesson teaches it; <topic> = what a lesson would need to teach, at most 10 words
  <item> X                     not biology content (exam admin, assessment info, general skills, a heading or cross-reference)
Each item ends with its candidate lessons (- when the matcher found none: then the answer is N or X, or Y/P with any lesson listed above). Judge from the lesson objectives below; prefer Y when the point is a detail any good lesson on that topic covers.
Never copy the board's wording into <gap> or <topic>.`;
function ask() {
  // every lesson a batch's items name is described once in that batch, so batches are drawn to share as few lessons as
  // possible: items ordered by their candidate pair, cut into batches, then each item moved to the batch that already
  // describes its lessons (three passes; about 30% fewer lesson lines than cutting in order)
  const s = load(), size = Number(opt("size", 400)), two = (x) => (x.status === "gap" ? [] : x.cands.slice(0, 2).map((c) => c.id));
  const num = (id) => { const m = /u(\d+)-(\d+)/.exec(id || ""); return m ? Number(m[1]) * 1e4 + Number(m[2]) : 1e9; };
  const pair = (x) => two(x).map(num).sort((a, b) => a - b);
  const todo = s.ideas.filter((x) => (x.status === "ask" || x.status === "gap") && !x.rep && !x.verdict)
    .sort((a, b) => { const p = pair(a), q = pair(b); return (p[0] ?? 1e9) - (q[0] ?? 1e9) || (p[1] ?? 1e9) - (q[1] ?? 1e9); });
  const nb = Math.ceil(todo.length / size), at = todo.map((x, i) => Math.floor(i / size));
  for (let pass = 0; pass < 3; pass++) {
    const B = Array.from({ length: nb }, () => ({ n: 0, L: new Map() }));
    todo.forEach((x, i) => { const b = B[at[i]]; b.n++; for (const l of two(x)) b.L.set(l, (b.L.get(l) || 0) + 1); });
    todo.forEach((x, i) => {
      const cur = B[at[i]], ls = two(x), freed = ls.filter((l) => cur.L.get(l) === 1).length; let best = -1, gain = 0;
      B.forEach((b, j) => { if (j === at[i] || b.n >= size * 1.1) return; const g = freed - ls.filter((l) => !b.L.has(l)).length; if (g > gain) { gain = g; best = j; } });
      if (best < 0) return;
      for (const l of ls) { cur.L.set(l, cur.L.get(l) - 1); if (!cur.L.get(l)) cur.L.delete(l); B[best].L.set(l, (B[best].L.get(l) || 0) + 1); }
      cur.n--; B[best].n++; at[i] = best;
    });
  }
  for (const f of fs.readdirSync(DIR).filter((f) => /^ask-\d+\.req\.txt$/.test(f))) fs.rmSync(path.join(DIR, f));
  // earlier answers are already in state (apply, then match keeps them): archive their files, or send would take the new
  // questions as answered and apply would read old item ids against the new numbering
  const old = fs.readdirSync(DIR).filter((f) => /^ask-\d+\.out\.txt$/.test(f)), arch = path.join(DIR, "answered", new Date().toISOString().replace(/[:.]/g, "-"));
  if (old.length) { fs.mkdirSync(arch, { recursive: true }); for (const f of old) fs.renameSync(path.join(DIR, f), path.join(arch, f)); }
  let lines = 0;
  for (let n = 1; n <= nb; n++) {
    const batch = todo.filter((x, i) => at[i] === n - 1), ids = [...new Set(batch.flatMap(two))].sort((a, b) => num(a) - num(b));
    lines += ids.length;
    const L = ids.map((id) => { const l = s.lessons[id]; return `${id} ${l.t}: ${l.o.map((o, k) => `${k + 1}) ${o.slice(0, 90)}`).join(" ")}`; });
    const I = batch.map((x) => `${x.id} ${x.text.replace(/\s+/g, " ").slice(0, 320)} | ${two(x).join(" ") || "-"}`);
    fs.writeFileSync(path.join(DIR, `ask-${String(n).padStart(2, "0")}.req.txt`), `${ASK_HEAD(n)}\n\nLESSONS\n${L.join("\n")}\n\nITEMS\n${I.join("\n")}\n`);
  }
  console.log(`${todo.length} items in ${nb} batch files (${lines} lesson descriptions) in ${path.relative(root, DIR)}/ (ask-NN.req.txt → write ask-NN.out.txt)`);
}
function apply() {
  const s = load(), byId = new Map(s.ideas.map((x) => [x.id, x])), bad = [];
  let got = 0;
  for (const f of fs.readdirSync(DIR).filter((f) => /^ask-\d+\.out\.txt$/.test(f))) {
    for (const line of fs.readFileSync(path.join(DIR, f), "utf8").split("\n")) {
      const m = line.trim().match(/^(I\d{5})\s+([YPNX])\s*(.*)$/); if (!m) { if (line.trim()) bad.push(`${f}: ${line.trim().slice(0, 80)}`); continue; }
      const x = byId.get(m[1]), [lesson, ...rest] = m[3].split(/\s+/);
      if (!x) { bad.push(`${f}: unknown item ${m[1]}`); continue; }
      if (/[YP]/.test(m[2]) && !s.lessons[lesson]) { bad.push(`${f}: ${m[1]} names unknown lesson ${lesson}`); continue; }
      x.verdict = m[2] === "X" ? { v: "X", by: "model", on: today() } : m[2] === "N" ? { v: "N", note: m[3].trim(), by: "model", on: today() } : { v: m[2], lesson, note: rest.join(" "), by: "model", on: today() }; got++;
    }
  }
  for (const x of s.ideas) if (x.rep && byId.get(x.rep)?.verdict) x.verdict = { ...byId.get(x.rep).verdict, via: x.rep };
  save(s); console.log(`${got} replies applied`); if (bad.length) console.log(`not understood (fix and apply again):\n  ${bad.join("\n  ")}`); status();
}

// ---------- send / collect: the ask files through the Batch API (half price, no agent overhead) ----------
// Needs ANTHROPIC_API_KEY. Each ask-NN.req.txt is one request; its reply text becomes ask-NN.out.txt, then run apply.
const BATCH = path.join(DIR, "batch.json"), client = async () => { const { default: Anthropic } = await import("@anthropic-ai/sdk"); return new Anthropic(); };
async function send() {
  const model = opt("model", "claude-opus-5-5"), files = fs.readdirSync(DIR).filter((f) => /^ask-\d+\.req\.txt$/.test(f) && !fs.existsSync(path.join(DIR, f.replace(".req.", ".out."))));
  if (!files.length) return console.log("nothing to send: every ask file has an answer");
  const requests = files.map((f) => ({ custom_id: f.replace(".req.txt", ""), params: { model, max_tokens: 32000, output_config: { effort: "medium" }, messages: [{ role: "user", content: fs.readFileSync(path.join(DIR, f), "utf8") }] } }));
  const b = await (await client()).messages.batches.create({ requests: requests.map(({ round, ...r }) => r) });
  for (const r of requests) fs.writeFileSync(wf(r.custom_id.replace("write-", ""), "round"), String(r.round));
  fs.writeFileSync(BATCH, JSON.stringify({ id: b.id, model, files }, null, 2));
  console.log(`batch ${b.id}: ${files.length} requests on ${model}. Then: node scripts/curriculum/boards.mjs collect`);
}
async function collect() {
  const st = JSON.parse(fs.readFileSync(BATCH, "utf8")), c = await client();
  let b; while ((b = await c.messages.batches.retrieve(st.id)).processing_status !== "ended") { console.log(`${b.processing_status}: ${b.request_counts.processing} still processing`); await new Promise((r) => setTimeout(r, 60_000)); }
  let ok = 0;
  for await (const r of await c.messages.batches.results(st.id)) {
    const msg = r.result.type === "succeeded" ? r.result.message : null;
    if (!msg || msg.stop_reason !== "end_turn") { console.warn(`${r.custom_id}: ${msg?.stop_reason || r.result.type}: send again`); continue; }
    fs.writeFileSync(path.join(DIR, `${r.custom_id}.out.txt`), msg.content.filter((x) => x.type === "text").map((x) => x.text).join("")); ok++;
  }
  console.log(`${ok} answers written. Then: node scripts/curriculum/boards.mjs apply`);
}

// ---------- plan ----------
// Everything the writer needs, in one file, so writing costs only writing: each group names its target lesson with
// the objectives it already has, then the points to add (the model's gap note, the board's text for reference only,
// never to copy). Points no lesson is near are clustered across boards by what they're about, so one new lesson
// serves every board that needs it.
const PRIORITY = { pearson: 3, ocr: 3, cambridge: 3, eduqas: 2, wjec: 2, ccea: 2, sqa: 2, ib: 1 };
function plan() {
  const s = load(), work = s.ideas.filter((x) => x.verdict && /[PN]/.test(x.verdict.v)), groups = new Map(), loose = [];
  for (const x of work) {
    // only a point the model said a lesson partly teaches extends that lesson; a not-taught point joins a new topic (a
    // shared word or two put ECG traces in a fossils lesson)
    // a lesson a writer already had this point for, and left it out of (wrong topic or level): plan it as its own topic
    const near = x.verdict.v === "P" && !(x.offered || []).includes(x.verdict.lesson) ? x.verdict.lesson : null;
    if (!near) { loose.push(x); continue; }
    const g = groups.get(near) || groups.set(near, { target: near, items: [] }).get(near); g.items.push(x);
  }
  // cluster the loose points: greedy, by shared distinctive words in the gap note and the point
  const bag = (x) => new Set(tokens(`${x.verdict.note || ""} ${x.verdict.note || ""} ${x.text}`));
  const clusters = [];
  for (const x of loose) {
    const b = bag(x); let best = null, bs = 0.2;
    // against the cluster's first point only, and at most 12 a cluster: a growing word bag swallowed unrelated points
    for (const c of clusters) { if (c.items.length >= 12) continue; let n = 0; for (const t of b) if (c.seed.has(t)) n++; const sc = n / Math.min(b.size, c.seed.size || 1); if (sc > bs) { bs = sc; best = c; } }
    if (best) { best.items.push(x); for (const t of b) best.bag.add(t); } else clusters.push({ seed: b, bag: new Set(b), items: [x] });
  }
  for (const c of clusters) { const name = c.items.find((x) => x.verdict.note)?.verdict.note || c.items[0].text.slice(0, 60); groups.set(`new: ${name}`, { target: `new: ${name}`, items: c.items }); }
  for (const g of groups.values()) {
    g.specs = new Set(g.items.flatMap((x) => x.members.map((m) => m.spec)));
    g.weight = g.items.reduce((m, x) => m + new Set(x.members.map((mm) => mm.spec)).size, 0) * Math.max(...[...g.specs].map((id) => PRIORITY[id.split("-")[0]] || 1));
  }
  const ranked = [...groups.values()].sort((a, b) => b.weight - a.weight);
  const lines = [`# What to write so every board is covered (${today()})`, "",
    "Private: quotes board text for reference. Write in Gradify's own words; never copy it.",
    "EXTEND: print the lesson with `node scripts/curriculum/boards.mjs lesson <id>`, add what the points need (a short H section, terms, one question), republish under the same title.",
    "NEW: one lesson for the group, next to its nearest lesson. Groups are ranked by boards × points × board priority.", ""];
  for (const g of ranked) {
    const L = s.lessons[g.target], newOne = !L || g.items.filter((x) => x.verdict.v === "N").length > 6;
    lines.push(`## ${newOne ? "NEW" : "EXTEND"} ${L ? `${g.target} ${L.t}` : g.target}  (${g.items.length} points, ${g.specs.size} specifications, weight ${g.weight})`);
    if (L) lines.push(`Has: ${L.o.map((o, k) => `${k + 1}) ${o}`).join(" ")}`);
    if (!L) { const near = g.items.map((x) => x.cands[0]?.id).filter(Boolean); const top = near.sort((a, b) => near.filter((v) => v === b).length - near.filter((v) => v === a).length)[0]; if (top) lines.push(`Nearest lesson: ${top} ${s.lessons[top].t}`); }
    lines.push(`Boards: ${[...g.specs].join(", ")}`);
    for (const x of g.items) lines.push(`- ${x.verdict.v}${x.verdict.note ? ` ${x.verdict.note}` : ""} | ${x.text.replace(/\s+/g, " ").slice(0, 200)}  [${[...new Set(x.members.map((m) => m.spec.split("-")[0]))].join(" ")}]`);
    lines.push("");
  }
  fs.writeFileSync(path.join(DIR, "plan.md"), lines.join("\n"));
  fs.writeFileSync(path.join(DIR, "plan.json"), JSON.stringify(ranked.map((g) => {
    const L = s.lessons[g.target], near = g.items.map((x) => x.cands[0]?.id).filter(Boolean);
    return { kind: !L || g.items.filter((x) => x.verdict.v === "N").length > 6 ? "NEW" : "EXTEND", target: L ? g.target : null, name: L ? L.t : g.target.replace(/^new: /, ""),
      nearest: L ? g.target : near.sort((a, b) => near.filter((v) => v === b).length - near.filter((v) => v === a).length)[0] || null, specs: [...g.specs], weight: g.weight,
      items: g.items.map((x) => ({ id: x.id, v: x.verdict.v, note: x.verdict.note || "", text: x.text.replace(/\s+/g, " ").slice(0, 200), boards: [...new Set(x.members.map((m) => m.spec.split("-")[0]))] })) };
  })));
  console.log(`${work.length} points to write in ${ranked.length} groups: ${ranked.filter((g) => s.lessons[g.target]).length} lessons to extend, ${ranked.filter((g) => !s.lessons[g.target]).length} new topics. Plan: ${path.relative(root, path.join(DIR, "plan.md"))}`);
}

// ---------- lesson: one lesson's source, without reading its whole unit (u15 is about 2 MB) ----------
const unitSrc = new Map();
// lessons published since the last match aren't in the state: their title and unit come from the course's published list
let PUB;
function lessonOf(s, id) {
  if (s.lessons[id]) return s.lessons[id];
  PUB ??= (() => { try { return JSON.parse(fs.readFileSync(path.join(root, "kit/courses", s.subject, "published.js"), "utf8").match(/export const PUBLISHED = (\{[\s\S]*\});\s*$/m)[1]); } catch { return null; } })();
  return PUB?.ids?.[id] ? { t: PUB.ids[id], u: PUB.id } : null;
}
function allTitles(s) { lessonOf(s, "-"); return Object.entries({ ...Object.fromEntries(Object.entries(s.lessons).map(([k, v]) => [k, v.t])), ...(PUB?.ids || {}) }); }
function block(s, id) {
  const l = lessonOf(s, id); if (!l) return null;
  const f = path.join(root, "kit/courses", s.subject, "notes", `${l.u}.js`);
  if (!unitSrc.has(f)) unitSrc.set(f, fs.readFileSync(f, "utf8"));
  const src = unitSrc.get(f), at = src.indexOf(`\n## ${l.t}\n`); if (at < 0) return null;
  const end = src.indexOf("\n## ", at + 4);
  // the notes file is a template literal: publish escapes \\, ` and ${ (ship-lessons.mjs), so undo exactly that, or a
  // republished lesson would be escaped twice
  return src.slice(at + 1, end < 0 ? src.lastIndexOf("`") : end).replace(/\\([\\`$])/g, "$1").trimEnd();
}
function lesson() {
  const s = load(), id = args[1], b = block(s, id); if (!b) throw new Error(`usage: boards.mjs lesson <id> (unknown ${id})`);
  console.log(`# ${id} (republish the edited block under the same title)\n${b}`);
}

// ---------- packets / check / ship: writers write only what is new ----------
// An EXTEND writer sees a lesson's outline (not its ~4k-token source) and writes a patch of only the new lines; `check`
// merges the patch into the current lesson, so nothing existing can be dropped or retyped. A NEW lesson is written whole.
const HEAD = /^(TIER|S|LV|O|REQ|PRE):/, TAIL = /^(EXAM\d*|EV|T|Q|SUM|SRC)[:#@\d]/, kindOf = (x) => x.match(/^([A-Z!]+)\d*[:#@]/)?.[1] || null;
function outline(s, id) {
  const b = block(s, id); if (!b) return null; let o = 0;
  return b.split("\n").flatMap((x) => {
    if (/^O:/.test(x)) return [`O${++o}: ${x.slice(2).trim()}`];
    if (/^(## |S:|LV:|REQ:|PRE:|H:|K:|D:)/.test(x)) return [x.length > 160 ? `${x.slice(0, 160)}…` : x];
    if (/^T:/.test(x)) return [`T: ${x.slice(2).split("|")[0].trim()} | …`];
    if (/^EXAM/.test(x)) return [`${x.split(":")[0]}: ${x.split(":")[1].split("|")[0].trim().slice(0, 70)}…`];
    return [];
  }).join("\n");
}
/** the format a patch needs, from a real lesson: one whole section, then one line of each closing kind */
function sample(s, id) {
  const L = block(s, id).split("\n"), h = L.findIndex((x) => /^H:/.test(x)), end = L.findIndex((x, i) => i > h && (/^H:/.test(x) || TAIL.test(x)));
  return [...L.slice(h, end), ...["EXAM", "T", "Q", "SUM", "SRC"].map((k) => L.find((x) => new RegExp(`^${k}\\d*[:#@]`).test(x))).filter(Boolean)].join("\n");
}
const BRIEF = (n, draft, api = false) => `Gradify writer packet ${n}. The "board" text is the exam boards' copyright, for reference only: write in Gradify's
own words, never 8 words in a row from it (the checker refuses it). Match the level and voice of the lessons shown.

0. Fit comes first: add a point to a lesson only if it belongs in that lesson's topic AND level (its LV: line; A-level
   detail never goes into a GCSE lesson). A point that doesn't fit: leave it out and name it in your reply; it is
   planned again as its own lesson. Never add a sentence only to satisfy the checker: improve the real content.
1. EXTEND groups: write ONLY the new lines, as a patch headed "+++ <lesson id>". Usually one new section: an
   "O: <objective>" line (it becomes the next objective number), then "H: <heading> @<that number>" with its P:,
   bullet, D:, M1@n/MS1@n question and closing K: lines, plus any new T: terms, one Q: card, one SUM: line, and REQ:
   lines only for a statement the new lines really teach (an AQA one, or a REQ id listed with the point). To add lines inside an existing section instead, put "@@ <start of the
   existing line they follow>" before them. The script places everything; never repeat existing lines.
2. NEW groups (only these; an EXTEND point that fits no lesson is left out, rule 0): write one whole lesson per coherent topic, "## <Title>", in exactly the format of the TEMPLATE lesson
   (same line kinds, sections, terms, cards, summary, sources, and three EXAM questions with mark points). If a group
   mixes unrelated points, write a lesson per topic; if a point belongs in the nearest lesson shown, add it there as a
   patch instead (rule 1). Never repeat what the nearest lesson's outline already teaches. A new title must not be any
   existing lesson's title. REQ: lines: the nearest lesson's AQA statements it really teaches, else the REQ ids listed
   with its points (each REQ's terms must appear in the lesson). Never a REQ the lesson doesn't teach.
3. LV: "GCSE · …", "A level · …" or "Level 3 · <course>" (BTEC National, Cambridge Advanced National), spelt as in
   the lessons shown. A board specification's SRC: line: name the document and section; its link and date are filled in for you.
   Other SRC: lines: only a page you know exists at that exact link (an OpenStax section, an NHS page…); never guess a URL,
   and never cite another course's or level's specification (an AQA GCSE section in an A level lesson) to make up the count.
   Exam ids: EXAM<marks>#NEW-e1, #NEW-e2, … (real ids are given on publishing). Diagrams: reuse a D: line shown here.
${api ? `4. Reply with the draft only: every patch and lesson, one after another, and nothing else (no preamble, no code fence).
   A checker runs the lesson gates on it and sends back anything to fix.` : `4. One Write call: all patches and lessons, one after another, to ${draft}
5. Run: node scripts/curriculum/boards.mjs check ${n} --subject ${SUBJECT}
   Fix what it reports with Edit and re-run, at most 4 rounds. Reply with one line: "packet ${n}: clean" or what is left.
Read no other file. Do not publish.`}`;

function packets() {
  const sf = path.join(DIR, "sids.json"), sids = fs.existsSync(sf) ? JSON.parse(fs.readFileSync(sf, "utf8")) : {};
  if (!fs.existsSync(sf)) console.log("no statement ids yet: run boards.mjs specs <tab.csv> first, so new lessons can name the board statements they teach");
  const s = load(), idea = new Map(s.ideas.map((x) => [x.id, x]));
  const stText = new Map(), textOf = (sid) => {
    const [spec, ref] = [sid.slice(0, sid.indexOf(":")), sid.slice(sid.indexOf(":") + 1).replace(/\.i$/, "")];
    if (!stText.has(spec)) { const f = path.join(root, "data/curriculum/board-specs", `${spec}.json`); stText.set(spec, new Map(fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")).statements.map((x) => [x.ref, x.text]) : [])); }
    return stText.get(spec).get(ref) || "";
  };
  const pick = (list, text) => { if (!Array.isArray(list)) return list; if (list.length === 1) return list[0]; const w = new Set(tokens(text)); return list.map((x) => [x, tokens(textOf(x)).filter((t) => w.has(t)).length]).sort((a, b) => b[1] - a[1])[0][0]; };
  const reqIds = (id) => { const x = idea.get(id); return [...new Set((x?.members || []).map((m) => pick(sids[`${m.spec}|${m.section}|${m.ref}`], x.text)).filter(Boolean))]; };
  const only = opt("only"), per = { EXTEND: Number(opt("per", 10)), NEW: Number(opt("per-new", 5)) };
  const plan = JSON.parse(fs.readFileSync(path.join(DIR, "plan.json"), "utf8")), out = [];
  // NEW groups together and EXTEND groups together, so a packet needs at most one full template lesson
  const ext = plan.filter((g) => g.kind === "EXTEND"); for (let i = 0; i < ext.length; i += per.EXTEND) out.push(ext.slice(i, i + per.EXTEND));
  // new topics sorted by their nearest lesson, so related ones reach the same writer (no two lessons on one topic),
  // packed by points: up to 20 points, at most --per-new groups
  const nu = plan.filter((g) => g.kind === "NEW").sort((a, b) => (a.nearest || "~").localeCompare(b.nearest || "~", undefined, { numeric: true }));
  for (let cur = [], pts = 0, i = 0; i < nu.length; i++) {
    cur.push(nu[i]); pts += nu[i].items.length;
    if (pts >= 20 || cur.length >= per.NEW || i === nu.length - 1) { out.push(cur); cur = []; pts = 0; }
  }
  // new packets: every earlier draft, fix note and round count goes, except what was shipped
  // (with --only, just those packets: the plan is unchanged, so the numbering is too)
  // (a new cycle renumbers from 01: an earlier cycle's .shipped marks go too, as its points already carry x.written)
  for (const f of fs.readdirSync(DIR).filter((f) => /^write-\d+\.(md|ids\.json|draft\.txt|full\.txt|problems\.txt|round|shipped|retire\.json)$/.test(f) && (!only || only.split(",").includes(f.slice(6, 8))))) fs.rmSync(path.join(DIR, f));
  let chars = 0;
  out.forEach((gs, i) => {
    const n = String(i + 1).padStart(2, "0"); if (only && !only.split(",").includes(n)) return;
    const parts = [BRIEF(n, path.join(DIR, `write-${n}.draft.txt`), flag("api"))], outlined = new Set();
    const tpl = gs.find((g) => g.kind === "NEW" && g.nearest)?.nearest || (gs[0].kind === "NEW" ? Object.keys(s.lessons).find((id) => block(s, id)) : null);
    if (tpl) parts.push(`\n=== TEMPLATE lesson (the format to follow): ${tpl}\n${block(s, tpl)}`);
    else parts.push(`\n=== FORMAT: a section and closing lines from ${gs[0].target} (copy the syntax, not the content)\n${sample(s, gs[0].target)}`);
    for (const g of gs) {
      parts.push(`\n=== ${g.kind} ${g.kind === "EXTEND" ? `${g.target} "${g.name}"` : `"${g.name}" (goes after ${g.nearest || "the last lesson"})`}  · boards: ${g.specs.join(", ")}`);
      for (const x of g.items) { const r = reqIds(x.id); parts.push(`- ${x.v}${x.note ? `: ${x.note}` : ""}  | board: ${x.text}${r.length ? `  | REQ ids: ${r.join(" ")}` : ""}`); }
      if (g.kind === "EXTEND") parts.push(`--- outline of ${g.target} (what it already has):\n${outline(s, g.target)}`);
      else if (g.nearest && !outlined.has(g.nearest)) { outlined.add(g.nearest); parts.push(`--- nearest lesson, outline of ${g.nearest} (what it already teaches; patch it with "+++ ${g.nearest}"):\n${outline(s, g.nearest)}`); }
      else if (g.nearest) parts.push(`--- nearest lesson: ${g.nearest} (outline above)`);
    }
    const text = parts.join("\n"); chars += text.length;
    fs.writeFileSync(path.join(DIR, `write-${n}.md`), text + "\n");
    fs.writeFileSync(path.join(DIR, `write-${n}.ids.json`), JSON.stringify(gs.flatMap((g) => g.items.map((x) => x.id))));
  });
  console.log(`${plan.length} groups → ${out.length} packets, ${Math.round(chars / 4 / 1000)}k tokens to read in all (${path.relative(root, DIR)}/write-NN.md)`);
  console.log(`writer prompt: "Read ${path.relative(root, DIR)}/write-NN.md in one call and follow it exactly."  Then: boards.mjs ship`);
}

// ---------- merge: fold a duplicate lesson into the one that stays, then retire the duplicate ----------
// node boards.mjs merge u15-258:u15-198,u15-268:u15-199 [--n 91]: one writer packet of patches; ship publishes them and
// moves each duplicate's id to RETIRED (ids.js) in the same commit. Its points are re-asked next match (they carry x.written).
function merge() {
  const s = load(), pairs = String(args[1] || "").split(",").map((p) => p.split(":"));
  if (!pairs[0]?.[1]) throw new Error("usage: boards.mjs merge <duplicate>:<lesson that stays>,… [--n 91]");
  const n = String(opt("n", 91)), parts = [BRIEF(n, path.join(DIR, `write-${n}.draft.txt`), flag("api")), `
=== MERGES. Each pair: the first lesson stays, the second is a duplicate retired when this ships. Write one patch per
pair ("+++ <id of the lesson that stays>", rule 1) adding what the duplicate teaches and the kept lesson lacks: objectives,
sections (with their D: lines and questions), terms, cards, SUM: lines and an EXAM question where it tests something new.
Reuse the duplicate's own lines (they are Gradify's text, already checked), renumbering @n to the kept lesson's objectives
and exam ids to #NEW-e1, #NEW-e2…; never repeat what the kept lesson has. Carry over its REQ: lines (ids unchanged, @n
renumbered) for every statement the patched lesson then teaches, and its SRC: lines for what you carry over.
The kept lesson's LV: stays; leave out anything above that level and name it in your reply.`];
  for (const [old, keep] of pairs) {
    const a = block(s, keep), b = block(s, old); if (!a || !b) throw new Error(`no lesson ${a ? old : keep}`);
    parts.push(`\n=== MERGE ${old} into ${keep}\n--- ${keep} (stays):\n${a}\n--- ${old} (duplicate, retired):\n${b}`);
  }
  fs.writeFileSync(path.join(DIR, `write-${n}.md`), parts.join("\n") + "\n");
  fs.writeFileSync(path.join(DIR, `write-${n}.ids.json`), "[]");
  fs.writeFileSync(path.join(DIR, `write-${n}.retire.json`), JSON.stringify(Object.fromEntries(pairs)));
  console.log(`packet ${n}: ${pairs.length} merges → ${path.relative(root, DIR)}/write-${n}.md. Then: boards.mjs ship --only ${n}`);
}

/** one spelling of each level, as the published lessons use it: "A level · AS and A level", "Level 3 · BTEC National" */
const levelLine = (line) => {
  let v = line.replace(/^LV:\s*/, "").replace(/\bA-level\b/g, "A level");
  if (/^(BTEC National|Cambridge Advanced National)/.test(v)) v = `Level 3 · ${v}`;
  v = v.replace(/^A level · Level 3$/, "A level and Level 3");
  return `LV: ${v}`;
};

/** a board specification's SRC: line gets that document's real link and the date it was read (writers can't know either),
 *  matched through the lesson's own REQ: lines: by the code in the citation, else by the board */
let SRCS;
function fixSources(text) {
  SRCS ??= (() => { const f = path.join(DIR, "srcs.json"); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}; })();
  return text.split(/\n(?=## )/).map((L) => {
    const specs = [...new Set([...L.matchAll(/^REQ:\s*([^:\s]+):/gm)].map((m) => m[1]))].filter((x) => SRCS[x]);
    return L.replace(/^SRC: ([^|\n]+?) \| standard(?: \|[^\n]*)?$/gm, (line, cite) => {
      if (/^AQA\b/.test(cite)) return line;
      const low = cite.toLowerCase(), codes = (id) => id.match(/\d[a-z]{2}\d|[a-z]?\d{3,4}/g) || [];
      // by the code in the citation; else, among the board's documents the lesson links to, the one whose name it shares
      // most words with ("Salters Nuffield", "Advanced Subsidiary")
      const words = (t) => new Set(t.toLowerCase().match(/[a-z0-9]{3,}/g) || []), cw = words(cite);
      const share = (x) => [...words(SRCS[x].cite)].filter((w) => cw.has(w)).length - (/\bas\b|subsidiary/i.test(SRCS[x].cite) !== /\bas\b|subsidiary/i.test(cite) ? 2 : 0);
      const board = specs.filter((x) => low.startsWith(SRCS[x].board.split(/[\s/]/)[0].toLowerCase())).sort((a, b) => share(b) - share(a));
      const pick = specs.find((x) => codes(x).some((c) => low.includes(c))) || board[0];
      return pick ? `SRC: ${cite} | standard | ${SRCS[pick].date} | ${SRCS[pick].url}` : line;
    });
  }).join("\n");
}

/** a draft (patches and whole lessons) → whole lessons, each patch merged into the lesson's current source */
function assemble(s, draftText) {
  const out = [], problems = [];
  for (const chunk of draftText.split(/\n(?=\+\+\+ |## )/).map((c) => c.trim()).filter(Boolean)) {
    if (chunk.startsWith("## ")) {
      const t = chunk.split("\n")[0].slice(3).trim(), used = allTitles(s).find(([, x]) => x.toLowerCase() === t.toLowerCase());
      if (used) problems.push(`"${t}" is already lesson ${used[0]}'s title: publishing would replace it. Choose a new title, or patch ${used[0]}`);
      // a near-identical title is usually the same topic written twice ("The light-dependent reaction" / "…reactions")
      const key = (x) => new Set(tokens(x)), mine = key(t);
      const near = !used && allTitles(s).find(([, x]) => { const k = key(x); let n = 0; for (const w of mine) if (k.has(w)) n++; return n && n / (mine.size + k.size - n) >= 0.6; });
      if (near) problems.push(`"${t}" looks like lesson ${near[0]} "${near[1]}": if it is the same topic, patch ${near[0]} ("+++ ${near[0]}") instead`);
      out.push(chunk); continue;
    }
    const id = chunk.match(/^\+\+\+\s*(\S+)/)?.[1], base = id && block(s, id);
    if (!base) { problems.push(`patch "${chunk.split("\n")[0]}": no such lesson`); continue; }
    const L = base.split("\n"), last = (re) => L.reduce((m, x, i) => (re.test(x) ? i : m), -1);
    const nObj = L.filter((x) => /^O:/.test(x)).length, nExam = Math.max(0, ...L.map((x) => +(x.match(/#[\w-]+-e(\d+)/)?.[1] || 0)));
    const lines = chunk.split("\n").slice(1).map((x) => x.replace(/#NEW-e(\d+)/, (_, k) => `#${s.subject}-${id}-e${nExam + +k}`));
    let section = [], after = null;
    const flush = () => {
      if (!section.length) return;
      const at = after ? L.findIndex((x) => x.startsWith(after)) : L.findIndex((x, i) => i > last(/^H:/) && TAIL.test(x));
      if (after && at < 0) problems.push(`${id}: no line starts with "${after}"`);
      else L.splice(at < 0 ? L.length : after ? at + 1 : at, 0, ...section);
      section = [];
    };
    for (const x of lines) {
      if (x.startsWith("@@ ")) { flush(); after = x.slice(3).trim(); continue; }
      // "--- <exact existing line>" removes it (a wrong REQ link, say); never content the lesson still needs
      if (x.startsWith("--- ")) { const at = L.indexOf(x.slice(4)); if (at < 0) problems.push(`${id}: no line "${x.slice(4, 60)}" to remove`); else L.splice(at, 1); continue; }
      const k = kindOf(x);
      if (HEAD.test(x) || TAIL.test(x)) { const at = last(new RegExp(`^${k}\\d*[:#@]`)); L.splice(at < 0 ? (HEAD.test(x) ? last(HEAD) + 1 : L.length) : at + 1, 0, x); }
      else if (/^H:/.test(x)) { flush(); after = null; section.push(x); }
      else if (x.trim()) section.push(x);
    }
    flush();
    if (L.filter((x) => /^O:/.test(x)).length !== nObj + lines.filter((x) => /^O:/.test(x)).length) problems.push(`${id}: objectives lost`);
    out.push(L.join("\n"));
  }
  const text = fixSources(out.join("\n\n")).replace(/^LV:.*$/gm, levelLine);
  for (const m of text.matchAll(/^SRC: (?!AQA\b)([^|\n]+) \| standard(?! \| \d{4}-\d\d-\d\d \| https:)/gm)) problems.push(`"SRC: ${m[1].slice(0, 60)}…": no board document matches it; name the board and the specification as its REQ: lines do`);
  // a GCSE lesson never claims an A level or Level 3 statement: it would tell those learners the topic is covered
  for (const c of text.split(/\n(?=## )/)) if (/^LV:\s*GCSE/m.test(c)) for (const m of c.matchAll(/^REQ:\s*((\S*?)(a-level|btec|advanced-nat|higher-biology)\S*)/gm)) problems.push(`${c.split("\n")[0].slice(0, 60)}: GCSE lesson, but "REQ: ${m[1]}" is a higher level; leave that point out (rule 0)`);
  for (const m of text.matchAll(/^LV:\s*(.*)$/gm)) if (!/^(GCSE|A level|Level 3)\b/.test(m[1])) problems.push(`"LV: ${m[1]}": write GCSE · …, A level · … or Level 3 · <course>`);
  return { text, problems };
}

// ---------- check: a writer's draft passes the lesson gates and copies no board's wording ----------
// ship-lessons.mjs only compares with AQA's text (REQ lines); the boards' bullets are private, so that copy check runs
// here, on the writer's new text against the full text of every point in the packet.
async function checkDraft(n = String(args[1] || "").padStart(2, "0"), quiet = false) {
  const draft = path.join(DIR, `write-${n}.draft.txt`), full = path.join(DIR, `write-${n}.full.txt`), ids = path.join(DIR, `write-${n}.ids.json`);
  if (!fs.existsSync(draft)) throw new Error(`no draft ${path.relative(root, draft)}`);
  const { check } = await import("../content/ship-lessons.mjs"), { longestSharedRun } = await import("../knowledge/lib.mjs");
  const s = load(), text = fs.readFileSync(draft, "utf8"), a = assemble(s, text), problems = [...a.problems];
  fs.writeFileSync(full, a.text + "\n");
  // a patched lesson is held to "no new problems": what its published version already fails (often a coverage flag that
  // only filler wording would clear) is not the writer's to fix, and is listed by `boards.mjs legacy` instead
  const norm = (p) => p.replace(/\bL\d+\b/g, "L").replace(/\s+/g, " ");
  const patched = [...text.matchAll(/^\+\+\+\s*(\S+)/gm)].map((m) => m[1]).filter((id) => block(s, id));
  const before = new Set(patched.length ? (await check(patched.map((id) => block(s, id)).join("\n\n"))).problems.map(norm) : []);
  // a new lesson's #NEW-eN exam ids get real ids on publishing; checked as real ones, so its exam questions are checked too
  problems.push(...(await check(a.text.replace(/#NEW-e(\d+)/g, `#${SUBJECT}-new-e$1`))).problems.filter((p) => !before.has(norm(p))));
  const want = new Set(fs.existsSync(ids) ? JSON.parse(fs.readFileSync(ids, "utf8")) : []);
  // a citation naming the board's own document isn't copying its wording
  const prose = text.split("\n").filter((l) => !/^(SRC|REQ|LV):/.test(l)).join("\n");
  for (const x of s.ideas.filter((i) => want.has(i.id))) { const run = longestSharedRun(prose, x.text); if (run.words >= 8) problems.push(`copies ${run.words} words of a board ("${run.run}"): reword it`); }
  if (!quiet) console.log(problems.length ? `${problems.map((p) => `✗ ${p}`).join("\n")}\npacket ${n}: fix the above` : `packet ${n}: clean`);
  if (problems.length) process.exitCode = 1;
  return { ok: !problems.length, full: a.text, problems };
}

// ---------- write-send / write-collect: the writers through the Batch API (half price, no agent overhead) ----------
// Packets made with `packets --api`. Round 1 sends each packet; each later round sends only the drafts the checker refused,
// with the packet, the draft and the problems, for a whole corrected draft. After 4 rounds a packet is left to a subagent.
const WBATCH = path.join(DIR, "batch-write.json"), wf = (n, ext) => path.join(DIR, `write-${n}.${ext}`);
async function writeSend() {
  const model = opt("model", "claude-opus-5-5"), requests = [], left = [];
  for (const n of fs.readdirSync(DIR).map((f) => f.match(/^write-(\d+)\.md$/)?.[1]).filter(Boolean)) {
    if (fs.existsSync(wf(n, "shipped")) || (fs.existsSync(wf(n, "draft.txt")) && !fs.existsSync(wf(n, "problems.txt")))) continue;
    const round = fs.existsSync(wf(n, "round")) ? +fs.readFileSync(wf(n, "round"), "utf8") : 0;
    if (round >= 4) { left.push(n); continue; }
    const content = [{ type: "text", text: fs.readFileSync(wf(n, "md"), "utf8") }];
    if (round) content.push({ type: "text", text: `${fs.existsSync(wf(n, "draft.txt")) ? `Your draft:\n${fs.readFileSync(wf(n, "draft.txt"), "utf8")}\n\n` : ""}The checker reported:\n${fs.readFileSync(wf(n, "problems.txt"), "utf8")}\nReply with the whole corrected draft only.` });
    requests.push({ custom_id: `write-${n}`, params: { model, max_tokens: 64000, output_config: { effort: "high" }, messages: [{ role: "user", content }] } });
    requests.at(-1).round = round + 1;
  }
  if (left.length) console.log(`after 4 rounds, give these to a subagent (agent packets: packets --only ${left.join(",")}): ${left.join(", ")}`);
  if (!requests.length) return console.log("nothing to send");
  const b = await (await client()).messages.batches.create({ requests });
  fs.writeFileSync(WBATCH, JSON.stringify({ id: b.id, model }, null, 2));
  console.log(`batch ${b.id}: ${requests.length} packets on ${model}. Then: boards.mjs write-collect`);
}
async function writeCollect() {
  const st = JSON.parse(fs.readFileSync(WBATCH, "utf8")), c = await client();
  let b; while ((b = await c.messages.batches.retrieve(st.id)).processing_status !== "ended") await new Promise((r) => setTimeout(r, 60_000));
  const clean = [], fix = [];
  for await (const r of await c.messages.batches.results(st.id)) {
    const n = r.custom_id.replace("write-", ""), msg = r.result.type === "succeeded" ? r.result.message : null;
    if (!msg || msg.stop_reason !== "end_turn") { fs.writeFileSync(wf(n, "problems.txt"), `the reply was cut off (${msg?.stop_reason || r.result.type}): reply with a complete draft`); fix.push(n); continue; }
    fs.writeFileSync(wf(n, "draft.txt"), msg.content.filter((x) => x.type === "text").map((x) => x.text).join("").replace(/^```\w*\n|\n```\s*$/g, "").trim() + "\n");
  }
  for (const n of fs.readdirSync(DIR).map((f) => f.match(/^write-(\d+)\.draft\.txt$/)?.[1]).filter((n) => n && !fs.existsSync(wf(n, "shipped")))) {
    if (fix.includes(n)) continue;
    const r = await checkDraft(n, true);
    if (r.ok) { clean.push(n); fs.rmSync(wf(n, "problems.txt"), { force: true }); } else { fix.push(n); fs.writeFileSync(wf(n, "problems.txt"), r.problems.join("\n")); }
  }
  process.exitCode = 0;
  console.log(`clean: ${clean.length} · to fix: ${fix.length}${fix.length ? " → write-send again (only those go)" : " → ship"}`);
}

// ---------- auto: the whole loop for one subject, unattended (Batch API) ----------
// Every step's full output goes to auto.log (private); the console gets one line per step, so the session that runs it
// reads a few dozen lines instead of every command's output. Stops at the first step that needs a person.
async function auto() {
  const { execFileSync } = await import("node:child_process"), log = path.join(DIR, "auto.log"), self = fileURLToPath(import.meta.url);
  const csv = opt("csv", path.join(root, `data/curriculum/workbook/sheet/${SUBJECT[0].toUpperCase()}${SUBJECT.slice(1)}.csv`)), cycles = Number(opt("cycles", 2));
  fs.mkdirSync(DIR, { recursive: true });
  const run = (...a) => {
    let out; try { out = execFileSync("node", [self, ...a, "--subject", SUBJECT], { cwd: root, encoding: "utf8", maxBuffer: 256e6, stdio: ["ignore", "pipe", "pipe"] }); }
    catch (e) { out = `${e.stdout || ""}${e.stderr || ""}`; fs.appendFileSync(log, `\n$ ${a.join(" ")}\n${out}`); const why = out.split("\n").find((l) => /^\w*Error\b|error:/i.test(l.trim())) || out.trim().split("\n").at(-1);
      console.log(`✗ ${a[0]} stopped: ${why.trim().slice(0, 300)}\n  full output: ${path.relative(root, log)}`); process.exit(1); }
    fs.appendFileSync(log, `\n$ ${a.join(" ")}\n${out}`); return out;
  };
  const say = (step, out, re) => console.log(`${step}: ${(re ? out.match(re)?.[0] : null) || out.trim().split("\n").at(-1)}`);
  for (let cycle = 1; cycle <= cycles; cycle++) {
    console.log(`— cycle ${cycle}`);
    say("match", run("match", csv), /verdicts:.*/);
    if (cycle === 1) say("specs", run("specs", csv));
    say("ask", run("ask"), /^\d+ items in \d+ batch files/m);
    const sent = run("send"); say("send", sent);
    if (!/nothing to send/.test(sent)) { say("collect", run("collect")); say("apply", run("apply"), /verdicts:.*/); }
    const planned = run("plan"); say("plan", planned, /^\d+ points to write in \d+ groups.*/m);
    if (/^0 points to write/m.test(planned)) break;
    say("packets", run("packets", "--api"));
    for (let round = 1; round <= 5; round++) {
      const w = run("write-send"); if (/nothing to send/.test(w)) break;
      say(`write round ${round}`, run("write-collect"));
    }
    const left = fs.readdirSync(DIR).filter((f) => /^write-\d+\.problems\.txt$/.test(f)).map((f) => f.slice(6, -13));
    if (left.length) console.log(`still refused after 4 rounds, for subagents: packets ${left.join(", ")}`);
    const shipped = run("ship"); console.log(shipped.trim().split("\n").filter((l) => /^(published|✓|✗|nothing|packet)/.test(l)).join("\n"));
    if (/✗/.test(shipped)) return;
  }
  const answered = run("status"); if (/open 0\b/.test(answered)) { say("catalogue", run("catalogue")); console.log("then: node scripts/curriculum/workbook.mjs data/curriculum/workbook/sheet, commit, push"); }
  else say("status", answered, /verdicts:.*/);
}

// ---------- legacy: published lessons that fail today's gates (written before a gate or a spec import existed) ----------
async function legacy() {
  const s = load(), { check } = await import("../content/ship-lessons.mjs"), out = [];
  for (const id of Object.keys(s.lessons)) { const b = block(s, id); if (!b) continue; const r = await check(b); if (r.problems.length) out.push(`${id} ${s.lessons[id].t}\n${r.problems.map((p) => `  ${p}`).join("\n")}`); }
  fs.writeFileSync(path.join(DIR, "legacy.txt"), out.join("\n") + "\n");
  console.log(`${out.length} of ${Object.keys(s.lessons).length} published lessons fail a current gate → ${path.relative(root, path.join(DIR, "legacy.txt"))}`);
}

// ---------- ship: every clean draft, on the latest main, in one publish and one rebuild ----------
async function ship() {
  const { execSync } = await import("node:child_process"), sh = (c) => execSync(c, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 256e6 });
  sh("git fetch -q origin main");
  // a conflict only in generated pages (rebuilt below anyway) takes main's copy; anything in lessons or code stops here
  try { sh("git merge -q --no-edit origin/main"); }
  catch {
    const u = sh("git diff --name-only --diff-filter=U").split("\n").filter(Boolean), src = u.filter((f) => /^(kit\/courses|kit\/curriculum|scripts|tests|data)\//.test(f));
    if (!u.length || src.length) throw new Error(`merging main conflicts in ${(src.length ? src : ["(see git status)"]).join(", ")}: resolve, commit, then ship again`);
    sh(`git checkout --theirs -- ${u.map((f) => `'${f}'`).join(" ")}`); sh("git add -A"); sh("git commit -q --no-edit");
    console.log(`merged main: ${u.length} generated files conflicted, took main's copies (rebuilt below)`);
  }
  unitSrc.clear();
  const ns = (opt("only") ? opt("only").split(",") : fs.readdirSync(DIR).map((f) => f.match(/^write-(\d+)\.draft\.txt$/)?.[1]).filter(Boolean))
    .filter((n) => !fs.existsSync(path.join(DIR, `write-${n}.shipped`)));
  const good = [];
  const titles = new Map();
  for (const n of ns) {
    const r = await checkDraft(n, true); if (!r.ok) { console.log(`packet ${n}: not clean, skipped (boards.mjs check ${n})`); continue; }
    // two packets written in parallel can both write a lesson with one title: publishing would merge them into one id
    const twice = [...r.full.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim().toLowerCase()).filter((t) => titles.has(t) && titles.get(t) !== n);
    if (twice.length) { console.log(`packet ${n}: "${twice[0]}" is also in packet ${titles.get(twice[0])}, skipped (drop or rename one, then ship again)`); continue; }
    for (const m of r.full.matchAll(/^## (.+)$/gm)) titles.set(m[1].trim().toLowerCase(), n);
    good.push([n, r.full]);
  }
  if (!good.length) return console.log("nothing to ship");
  process.exitCode = 0;
  const { publish, rebuild } = await import("../content/ship-lessons.mjs");
  const retire = Object.assign({}, ...good.map(([n]) => path.join(DIR, `write-${n}.retire.json`)).filter((f) => fs.existsSync(f)).map((f) => JSON.parse(fs.readFileSync(f, "utf8"))));
  const r = await publish(good.map(([, t]) => t).join("\n\n"), retire);
  console.log(`published ${r.done.length}: ${r.done.join("; ")}`);
  rebuild();
  // the per-course lesson count the content test pins
  const { measure } = await import("../content/standards.mjs"), m = await measure({ courses: [SUBJECT] }), tf = path.join(root, "tests/content.test.mjs");
  const t = fs.readFileSync(tf, "utf8"), re = /assert\.equal\(m\.rows\[0\]\.lessons, \d+\); assert\.equal\(m\.lessons\.length, \d+\)/;
  if (SUBJECT === "biology" && re.test(t)) fs.writeFileSync(tf, t.replace(re, `assert.equal(m.rows[0].lessons, ${m.rows[0].lessons}); assert.equal(m.lessons.length, ${m.lessons.length})`));
  for (const [n] of good) fs.writeFileSync(path.join(DIR, `write-${n}.shipped`), new Date().toISOString());
  // the next match asks these points again, so the lessons just written get the credit (and what a writer left out is planned again)
  const st = load(), done = new Set(good.flatMap(([n]) => JSON.parse(fs.readFileSync(path.join(DIR, `write-${n}.ids.json`), "utf8"))));
  const tgt = new Map(JSON.parse(fs.readFileSync(path.join(DIR, "plan.json"), "utf8")).filter((g) => g.kind === "EXTEND").flatMap((g) => g.items.map((x) => [x.id, g.target])));
  for (const x of st.ideas) if (done.has(x.id)) { x.written = today(); if (tgt.has(x.id)) x.offered = [...new Set([...(x.offered || []), tgt.get(x.id)])]; }
  save(st);
  // commit, then test the commit the way CI does (clean-test.sh runs the whole suite too); print only what failed
  sh("git add -A"); sh(`git commit -q -m "Other boards (${SUBJECT}): ${r.done.filter((x) => !/ retired /.test(x)).length} lessons${Object.keys(retire).length ? `, ${Object.keys(retire).length} duplicates retired` : ""} from packets ${good.map(([n]) => n).join(", ")}"`);
  try { sh("bash scripts/content/clean-test.sh"); console.log("✓ clean-test (CI checks) passed → push, then merge to main"); }
  catch {
    // derived pages sometimes read a file a later step rewrites (after a merge from main most of all): rebuild once more
    console.log("clean-test failed: rebuilding derived files once more, then testing again");
    rebuild(); sh("git add -A"); try { sh(`git commit -q -m "Rebuild derived files"`); } catch { /* nothing changed */ }
    try { sh("bash scripts/content/clean-test.sh"); console.log("✓ clean-test (CI checks) passed → push, then merge to main"); return; } catch (e) { fail(e); }
  }
}
function fail(e) {
  { process.exitCode = 1; console.log(`✗ clean-test failed (the commit stays, fix and amend):\n${`${e.stdout || ""}${e.stderr || ""}`.split("\n").filter((l) => /^not ok|^\s+error:|Error:/.test(l)).slice(0, 30).join("\n")}`); }
}

// ---------- fetch: the workbook's tabs straight from the sheet (private: saved outside git) ----------
// node scripts/curriculum/boards.mjs fetch <sheet id> [--tabs Biology,Sources]. The sheet must be shared "anyone with the
// link" and docs.google.com allowed by the environment's network. The id is not stored anywhere in the repository.
async function fetchSheet() {
  const id = args[1] && !args[1].startsWith("--") ? args[1] : process.env.GRADIFY_SHEET; if (!id) throw new Error("usage: boards.mjs fetch <sheet id> [--tabs Biology,Sources]");
  const want = opt("tabs", "Biology,Sources"), dir = path.join(root, "data/curriculum/workbook/sheet"); fs.mkdirSync(dir, { recursive: true });
  const html = await (await fetch(`https://docs.google.com/spreadsheets/d/${id}/htmlview`)).text();
  const gid = new Map([...html.matchAll(/\{name: "([^"]*)"[^}]*?gid: "(\d+)"/g)].map((m) => [m[1], m[2]]));
  // "all" for workbook.mjs, which rebuilds the whole public catalogue from every subject tab
  const tabs = want === "all" ? [...gid.keys()] : want.split(",");
  for (const t of tabs) {
    const g = gid.get(t) || [...gid].find(([k]) => k.startsWith(t))?.[1]; if (!g) { console.log(`no tab "${t}" (tabs: ${[...gid.keys()].join(", ")})`); continue; }
    const csv = await (await fetch(`https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&gid=${g}`)).text();
    const f = path.join(dir, `${t.replace(/[ /,]/g, "_")}.csv`); fs.writeFileSync(f, csv); console.log(`${t}: ${Math.round(csv.length / 1024)} KB → ${path.relative(root, f)}`);
  }
}

// ---------- catalogue: each board's sections with the lessons that teach them ----------
function catalogue() {
  const s = load(), out = path.join(root, "kit/curriculum/catalogue-ai"); let changed = 0;
  // half-answered verdicts would replace the earlier, complete ones: wait for every batch unless told otherwise
  const open = s.ideas.filter((x) => !x.verdict).length;
  if (open && !process.argv.includes("--partial")) { console.log(`${open} points still unanswered: finish ask/apply first (or pass --partial)`); process.exit(1); }
  const bySpec = new Map();
  for (const x of s.ideas) for (const m of x.members) {
    const sec = (bySpec.get(m.spec) || bySpec.set(m.spec, new Map()).get(m.spec)), k = m.section || m.title;
    (sec.get(k) || sec.set(k, []).get(k)).push(x.verdict);
  }
  for (const [spec, secs] of bySpec) {
    const f = path.join(out, `${spec}.json`); if (!fs.existsSync(f)) continue;
    const j = JSON.parse(fs.readFileSync(f, "utf8"));
    for (const sec of j.sections || []) {
      const vs = [...secs].filter(([k]) => k === sec.ref || k.startsWith(`${sec.ref}.`)).flatMap(([, v]) => v).filter((v) => v?.v !== "X"); if (!vs.length) continue;
      const count = new Map(); for (const v of vs) if (v?.lesson && v.v !== "N") count.set(v.lesson, (count.get(v.lesson) || 0) + (v.v === "Y" ? 1 : 0.5));
      const top = [...count].sort((a, b) => b[1] - a[1]).slice(0, 5);
      if (!top.length) continue;
      sec.lessons = top.map(([id, n]) => ({ id, verdict: n / vs.length >= 0.6 ? "teaches" : "partly" }));
      changed++;
    }
    j.boards = { by: "scripts/curriculum/boards.mjs", on: today() };
    fs.writeFileSync(f, JSON.stringify(j));
  }
  console.log(`${changed} sections updated in kit/curriculum/catalogue-ai/. Then: node scripts/curriculum/workbook.mjs <workbook CSV folder>`);
}

// ---------- specs: each board's bullets as private specification text, so a lesson can name the statement it teaches ----------
// AQA's own text is imported from its PDFs (engine.mjs); the other boards' bullets come from the sheet. A statement id is
// <spec>:<section>.<n>, the n-th bullet of that section in sheet order. Written to data/curriculum/board-specs (git-ignored;
// apart from data/curriculum/specs, the official imports that coverage reports count).
const slug = (x) => String(x || "s").toLowerCase().replace(/[()]/g, "").trim().replace(/[^a-z0-9.]+/g, "-").replace(/^-|-$/g, "") || "s";
function boardSpecs(file = args[1]) {
  if (!file || !fs.existsSync(file)) throw new Error("usage: boards.mjs specs <the subject tab as CSV> [--subject biology]");
  const rows = table(file), clean = furnitureOf(rows), bySpec = new Map(), sids = {}, srcs = {}, n = new Map();
  for (const [i, r] of rows.entries()) {
    if (r["Exam board / body"] === "AQA") continue;
    const spec = specIdOf(r, SUBJECT), text = (r["Specification bullet"] || "").trim(); if (!spec || !text) continue;
    const sec = slug(r["Section"]), k = `${spec}|${sec}`, ref = `${sec}.${n.set(k, (n.get(k) || 0) + 1).get(k)}`;
    // numbered by the raw bullet (so ids never move), checked against it without page headers and footers
    (bySpec.get(spec) || bySpec.set(spec, []).get(spec)).push({ ref, section: r["Section"] || "", title: "", text: clean.all(r, text) || text, kind: (r["Kind"] || "content").toLowerCase() });
    // a bullet longer than a few sentences is several outcomes run together (a table or columns scraped whole): a lesson
    // teaches part of it, so it is offered as a part, "<id>.i", which needs some of its terms rather than most
    // two rows can share a section and ref (a qualification's AS and A level parts): keep both, the point's words choose
    const key = `${spec}|${r["Section"] || ""}|${r["Ref"] || `row ${i + 2}`}`;
    (sids[key] ||= []).push(`${spec}:${ref}${text.length > 600 ? ".i" : ""}`);
    // the document a source line cites: its real name, version and link from the sheet, read on the sheet's date
    if (!srcs[spec] && r["Source document"]) srcs[spec] = { board: r["Exam board / body"], cite: `${r["Exam board / body"]}, ${r["Specification"]}${r["Code"] && !r["Specification"].toLowerCase().includes(r["Code"].split(/[;,]/)[0].trim().toLowerCase()) ? ` (${r["Code"]})` : ""} specification${r["Version"] ? `, ${r["Version"]}` : ""}`, url: r["Source document"] };
  }
  const out = path.join(root, "data/curriculum/board-specs"); fs.mkdirSync(out, { recursive: true });
  for (const [spec, statements] of bySpec) fs.writeFileSync(path.join(out, `${spec}.json`), JSON.stringify({ spec, source: "the specifications sheet (private)", made: today(), statements }));
  fs.writeFileSync(path.join(DIR, "sids.json"), JSON.stringify(sids));
  fs.writeFileSync(path.join(DIR, "srcs.json"), JSON.stringify(Object.fromEntries(Object.entries(srcs).map(([k, v]) => [k, { ...v, date: today() }]))));
  console.log(`${bySpec.size} board specifications → data/curriculum/board-specs/ (private), ${Object.keys(sids).length} statement ids`);
}

// ---------- status ----------
function status() {
  const s = load(), c = (f) => s.ideas.filter(f).length, bullets = s.specs.reduce((m, x) => m + x.bullets, 0);
  console.log(`${s.subject}: ${bullets} bullets in ${s.specs.length} specifications → ${s.ideas.length} distinct points (made ${s.made})`);
  console.log(`  settled by the matcher: ${c((x) => x.verdict?.by === "matcher" && x.verdict.v === "Y")} taught, ${c((x) => x.status === "gap")} with no candidate lesson`);
  console.log(`  for a model: ${c((x) => (x.status === "ask" || x.status === "gap") && !x.rep)} to ask (${c((x) => x.status === "ask" && x.rep)} more follow those answers); answered ${c((x) => x.verdict?.by === "model")}`);
  console.log(`  verdicts: Y ${c((x) => x.verdict?.v === "Y")} · P ${c((x) => x.verdict?.v === "P")} · N ${c((x) => x.verdict?.v === "N")} · X ${c((x) => x.verdict?.v === "X")} · open ${c((x) => !x.verdict)}`);
  for (const sp of s.specs) console.log(`    ${String(sp.id).padEnd(54)} ${String(sp.bullets).padStart(5)} bullets  (${sp.board}: ${sp.name})`);
}

const CMDS = { fetch: fetchSheet, check: () => checkDraft(), ship, "write-send": writeSend, "write-collect": writeCollect, auto, legacy, specs: () => boardSpecs(), match, ask, send, collect, apply, plan, packets, merge, lesson, catalogue, status };
if (!CMDS[cmd]) { console.error("usage: boards.mjs fetch <sheet id> | match <tab.csv> | specs <tab.csv> | ask | send | collect | apply | plan | packets [--per 8] | auto | write-send | write-collect | check <NN> | ship | lesson <id> | catalogue | status   [--subject biology]"); process.exit(1); }
await CMDS[cmd]();
