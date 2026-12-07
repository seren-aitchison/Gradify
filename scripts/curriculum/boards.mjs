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
//   node scripts/curriculum/boards.mjs packets [--per 8] [--only 01,02]   one self-contained file per writer (brief, points,
//        the sources of the lessons to extend, a template for new ones): a writer reads one file and writes one draft
//   node scripts/curriculum/boards.mjs check <NN>        a writer's draft: the lesson gates, and no 8 words copied from any board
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
  return (r, text) => {
    const m = grams.get(specKey(r)), w = W(text), hot = (i) => (m.get(g8(w, i)) || 0) >= 5;
    let a = 0; while (a + 8 <= w.length && hot(a)) a++;
    const start = a ? a + 7 : 0;
    let b = w.length - 8; while (b >= start && hot(b)) b--;
    const end = b < w.length - 8 ? b + 1 : w.length;
    return w.slice(start, Math.max(start, end)).join(" ").replace(/^\d{1,3}\s+(?=[A-Z])/, "").trim();
  };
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
  const prev = fs.existsSync(STATE) ? load() : null, old = new Map((prev?.ideas || []).filter((x) => x.verdict?.by === "model").map((x) => [x.key, x.verdict]));
  let kept = 0;
  for (const x of list) {
    const v = old.get(x.key); if (!v || x.status === "auto" || x.status === "rule") continue;
    if (/[PN]/.test(v.v) && x.cands[0] && !prev.lessons[x.cands[0].id]) continue;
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
  const b = await (await client()).messages.batches.create({ requests });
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
    const near = x.verdict.lesson || (x.cands[0]?.share >= 0.15 ? x.cands[0].id : null);
    if (!near) { loose.push(x); continue; }
    const g = groups.get(near) || groups.set(near, { target: near, items: [] }).get(near); g.items.push(x);
  }
  // cluster the loose points: greedy, by shared distinctive words in the gap note and the point
  const bag = (x) => new Set(tokens(`${x.verdict.note || ""} ${x.verdict.note || ""} ${x.text}`));
  const clusters = [];
  for (const x of loose) {
    const b = bag(x); let best = null, bs = 0.2;
    for (const c of clusters) { let n = 0; for (const t of b) if (c.bag.has(t)) n++; const sc = n / Math.min(b.size, c.seed.size || 1); if (sc > bs) { bs = sc; best = c; } }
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
function block(s, id) {
  const l = s.lessons[id]; if (!l) return null;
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

// ---------- packets: one self-contained file per writer ----------
// A writer reads its packet in one call and writes one draft: the brief, then each group's points, with the current
// source of every lesson to extend (so it never opens a 2 MB unit file) and, for new lessons, the nearest lesson as the
// format to follow. Groups go to packets in plan order, about `--per` lessons each.
const BRIEF = (n, draft) => `Gradify writer packet ${n}. Write in Gradify's own words: the "board" text below is the exam boards' copyright, for
reference only; never copy 8 words in a row from it (the checker refuses it).

Do exactly this:
1. For each EXTEND group: copy the lesson's source shown, keep its "## Title" line and everything that is right, and add
   what the points need: a short H: section (or bullets in the nearest one), any new T: terms, and one question that
   checks the new material. Keep the lesson's level and voice. Do not renumber or drop existing exam questions.
2. For each NEW group: write one lesson that teaches the points, in exactly the format of the template lesson shown
   (the same line prefixes, sections, terms, summary, questions and three EXAM questions with mark points). Give it
   REQ: lines copied from the nearest lesson. New exam question ids are written as EXAM<marks>#NEW-e1, #NEW-e2, …:
   publishing gives them real ids. Diagrams: reuse an existing D: line from a related lesson; don't invent new ones.
3. Put every lesson, one after another, in ${draft} with ONE Write call.
4. Run: node scripts/curriculum/boards.mjs check ${n} --subject ${SUBJECT}   (the lesson gates, plus no copying of the boards)
   Fix what it reports with Edit, and run it again, until it reports no problems (at most 4 rounds).
5. Reply with one line only: "packet ${n}: N lessons, check clean" (or the problems you could not fix).
Read no other file. Do not publish.`;
function packets() {
  const s = load(), per = Number(opt("per", 8)), only = opt("only");
  const plan = JSON.parse(fs.readFileSync(path.join(DIR, "plan.json"), "utf8")), out = [];
  let cur = [];
  for (const g of plan) { cur.push(g); if (cur.length >= per) { out.push(cur); cur = []; } }
  if (cur.length) out.push(cur);
  for (const f of fs.readdirSync(DIR).filter((f) => /^write-\d+\.(md|ids\.json)$/.test(f))) fs.rmSync(path.join(DIR, f));
  let chars = 0;
  out.forEach((gs, i) => {
    const n = String(i + 1).padStart(2, "0"); if (only && !only.split(",").includes(n)) return;
    const draft = path.join(DIR, `write-${n}.draft.txt`), parts = [BRIEF(n, draft)], shown = new Set();
    const tpl = gs.find((g) => g.kind === "NEW" && g.nearest)?.nearest;
    if (tpl && !gs.some((g) => g.kind === "EXTEND")) { parts.push(`\n=== TEMPLATE lesson (format to follow): ${tpl}\n${block(s, tpl)}`); shown.add(tpl); }
    for (const g of gs) {
      parts.push(`\n=== ${g.kind} ${g.kind === "EXTEND" ? `${g.target} "${g.name}"` : `"${g.name}" (place it after ${g.nearest || "the end of the unit"})`}  · boards: ${g.specs.join(", ")}`);
      for (const x of g.items) parts.push(`- ${x.v}${x.note ? `: ${x.note}` : ""}  | board: ${x.text}  [${x.boards.join(" ")}]`);
      if (g.kind === "EXTEND" && !shown.has(g.target)) { parts.push(`--- current source of ${g.target}:\n${block(s, g.target)}`); shown.add(g.target); }
      else if (g.kind === "NEW" && g.nearest && !shown.has(g.nearest)) parts.push(`--- nearest lesson ${g.nearest}: "${s.lessons[g.nearest]?.t}" (its REQ: lines: ${(block(s, g.nearest)?.match(/^REQ:.*$/gm) || []).slice(0, 3).join(" · ")})`);
    }
    if (!tpl && !gs.some((g) => g.kind === "EXTEND")) parts.push("\n(no template: copy the format of any lesson printed by node scripts/curriculum/boards.mjs lesson <id>)");
    const text = parts.join("\n"); chars += text.length;
    fs.writeFileSync(path.join(DIR, `write-${n}.md`), text + "\n");
    fs.writeFileSync(path.join(DIR, `write-${n}.ids.json`), JSON.stringify(gs.flatMap((g) => g.items.map((x) => x.id))));
  });
  console.log(`${plan.length} groups in ${out.length} packets (${Math.round(chars / 4 / 1000)}k tokens to read in all) in ${path.relative(root, DIR)}/write-NN.md`);
  console.log(`writer prompt: "Read <packet> in one call and follow it exactly." Then publish each clean draft in turn: node scripts/content/ship-lessons.mjs publish <draft> --subject ${SUBJECT}`);
}

// ---------- check: a writer's draft passes the lesson gates and copies no board's wording ----------
// ship-lessons.mjs only compares a draft with AQA's text (its REQ lines); the other boards' bullets are private, so the
// copy check against them runs here, on the full text of every point in the packet.
async function checkDraft() {
  const n = String(args[1] || "").padStart(2, "0"), draft = path.join(DIR, `write-${n}.draft.txt`), ids = path.join(DIR, `write-${n}.ids.json`);
  if (!fs.existsSync(draft)) throw new Error(`no draft ${path.relative(root, draft)}`);
  const { execFileSync } = await import("node:child_process"), { longestSharedRun } = await import("../knowledge/lib.mjs");
  let ok = true;
  try { process.stdout.write(execFileSync("node", [path.join(root, "scripts/content/ship-lessons.mjs"), "check", draft, "--subject", SUBJECT], { encoding: "utf8" })); }
  catch (e) { ok = false; process.stdout.write(`${e.stdout || ""}${e.stderr || ""}`); }
  const want = new Set(fs.existsSync(ids) ? JSON.parse(fs.readFileSync(ids, "utf8")) : []), text = fs.readFileSync(draft, "utf8");
  for (const x of load().ideas.filter((i) => want.has(i.id))) {
    const run = longestSharedRun(text, x.text);
    if (run.words >= 8) { ok = false; console.log(`copies ${run.words} words of a board's wording ("${run.run}"): say it in Gradify's own words`); }
  }
  console.log(ok ? `packet ${n}: clean` : `packet ${n}: fix the problems above`); if (!ok) process.exitCode = 1;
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

// ---------- status ----------
function status() {
  const s = load(), c = (f) => s.ideas.filter(f).length, bullets = s.specs.reduce((m, x) => m + x.bullets, 0);
  console.log(`${s.subject}: ${bullets} bullets in ${s.specs.length} specifications → ${s.ideas.length} distinct points (made ${s.made})`);
  console.log(`  settled by the matcher: ${c((x) => x.verdict?.by === "matcher" && x.verdict.v === "Y")} taught, ${c((x) => x.status === "gap")} with no candidate lesson`);
  console.log(`  for a model: ${c((x) => (x.status === "ask" || x.status === "gap") && !x.rep)} to ask (${c((x) => x.status === "ask" && x.rep)} more follow those answers); answered ${c((x) => x.verdict?.by === "model")}`);
  console.log(`  verdicts: Y ${c((x) => x.verdict?.v === "Y")} · P ${c((x) => x.verdict?.v === "P")} · N ${c((x) => x.verdict?.v === "N")} · X ${c((x) => x.verdict?.v === "X")} · open ${c((x) => !x.verdict)}`);
  for (const sp of s.specs) console.log(`    ${String(sp.id).padEnd(54)} ${String(sp.bullets).padStart(5)} bullets  (${sp.board}: ${sp.name})`);
}

const CMDS = { fetch: fetchSheet, check: checkDraft, match, ask, send, collect, apply, plan, packets, lesson, catalogue, status };
if (!CMDS[cmd]) { console.error("usage: boards.mjs fetch <sheet id> | match <tab.csv> | ask | send | collect | apply | plan | packets [--per 8] | check <NN> | lesson <id> | catalogue | status   [--subject biology]"); process.exit(1); }
await CMDS[cmd]();
