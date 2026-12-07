#!/usr/bin/env node
// Every other exam board's specification for a subject, covered from the lessons Gradify already has (built for AQA),
// with new writing only where nothing teaches a point. The handover is docs/handover/OTHER-BOARDS.md.
//
//   node scripts/curriculum/boards.mjs match <tab.csv> [--subject biology] [--all]
//        reads one subject tab of the private specification workbook, merges bullets that say the same thing across
//        boards (one idea, many boards), runs the lesson matcher (engine.mjs `propose`) on each idea against every
//        current lesson, and settles the clear matches without a model. --all keeps AQA's own specifications too.
//   node scripts/curriculum/boards.mjs ask [--size 200]     batch files for a model: only the ideas the matcher
//        couldn't settle, near-identical ones merged, each with its candidate lessons' titles and objectives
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
const DIR = path.join(root, "data/curriculum/workbook/boards"), STATE = path.join(DIR, "state.json");
const args = process.argv.slice(2), cmd = args[0], opt = (k, d = null) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; }, flag = (k) => args.includes(`--${k}`);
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
const keyOf = (t) => [...new Set(tokens(t))].sort().join(" ");
const jaccard = (a, b) => { const A = new Set(a.split(" ")), B = new Set(b.split(" ")); let n = 0; for (const x of A) if (B.has(x)) n++; return n / (A.size + B.size - n || 1); };
async function match() {
  const file = args[1], subject = opt("subject", "biology");
  if (!file || !fs.existsSync(file)) throw new Error("usage: boards.mjs match <the subject tab as CSV> [--subject biology] [--all]");
  const rows = table(file), specs = {}, ideas = new Map();
  for (const [n, r] of rows.entries()) {
    if (!flag("all") && r["Exam board / body"] === "AQA") continue;
    const kind = r["Kind"] || "Content", text = (r["Specification bullet"] || "").trim();
    // skills are the same maths and working-scientifically everywhere; lead-ins ("… by:") and notes about tiers or
    // layout aren't points to teach
    if (kind === "Skill" || tokens(text).length < 3 || /:\s*$/.test(text) || BOILER.test(text)) continue;
    const key = [r["Exam board / body"], r["Qualification"], r["Specification"], r["Code"]].join("|");
    const spec = (specs[key] ||= { id: specIdOf(r, subject), board: r["Exam board / body"], qual: r["Qualification"], name: r["Specification"], bullets: 0 });
    spec.bullets++;
    const k = keyOf(text); if (!k) continue;
    const idea = ideas.get(k) || { key: k, text, kind, members: [] };
    idea.members.push({ spec: spec.id, ref: r["Ref"] || `row ${n + 2}`, section: r["Section"] || "", title: r["Section title"] || "" });
    ideas.set(k, idea);
  }
  const lessons = (await lessonsOf([subject])).filter((x) => x.L?.objectives?.length);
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
    x.status = c[0]?.band === "strong" ? "auto" : c[0]?.share >= 0.1 ? "ask" : "gap";
    if (x.status === "auto") x.verdict = { v: "Y", lesson: c[0].id, by: "matcher" };
    // a "gap" is still asked (with no candidates): many are exam admin or skills text, which the model marks X
  }
  // near-identical ideas with the same candidates are asked once: the first stands for the rest
  const asks = list.filter((x) => x.status === "ask");
  for (let i = 0; i < asks.length; i++) {
    if (asks[i].rep) continue;
    for (let j = i + 1; j < asks.length; j++) if (!asks[j].rep && asks[j].cands[0]?.id === asks[i].cands[0]?.id && jaccard(asks[i].key, asks[j].key) >= 0.7) asks[j].rep = asks[i].id;
  }
  const lessonInfo = Object.fromEntries(lessons.map((x) => [x.id, { t: x.L.title, o: x.L.objectives, u: x.u.id }]));
  save({ subject, made: today(), lessons: lessonInfo, specs: Object.values(specs), ideas: list });
  status();
}

// ---------- ask / apply ----------
const ASK_HEAD = (n) => `Gradify: do these existing lessons already teach these exam-board points? Batch ${n}.
For each item, reply with ONE line, nothing else (no preamble), in this exact form:
  <item> Y <lesson>            the lesson teaches all of the point
  <item> P <lesson> <gap>      the lesson teaches part of it; <gap> = what's missing, at most 10 words, in your own words
  <item> N <topic>             no lesson teaches it; <topic> = what a lesson would need to teach, at most 10 words
  <item> X                     not biology content (exam admin, assessment info, general skills, a heading or cross-reference)
Each item ends with its candidate lessons; [n] is how many specifications share it. Judge from the lesson objectives below; prefer Y when the point is a detail any good lesson on that topic covers.
Never copy the board's wording into <gap> or <topic>.`;
function ask() {
  // sorted by first candidate, so each batch carries as few lesson descriptions as possible
  const s = load(), size = Number(opt("size", 150)), todo = s.ideas.filter((x) => (x.status === "ask" || x.status === "gap") && !x.rep && !x.verdict).sort((a, b) => (a.cands[0]?.id || "~").localeCompare(b.cands[0]?.id || "~", "en", { numeric: true }));
  for (const f of fs.readdirSync(DIR).filter((f) => /^ask-\d+\.req\.txt$/.test(f))) fs.rmSync(path.join(DIR, f));
  let n = 0;
  for (let i = 0; i < todo.length; i += size) {
    const batch = todo.slice(i, i + size), two = (x) => (x.status === "gap" ? [] : x.cands.slice(0, 2)), ids = [...new Set(batch.flatMap((x) => two(x).map((c) => c.id)))];
    const L = ids.map((id) => { const l = s.lessons[id]; return `${id} ${l.t}: ${l.o.map((o, k) => `${k + 1}) ${o.slice(0, 90)}`).join(" ")}`; });
    const I = batch.map((x) => `${x.id} [${new Set(x.members.map((m) => m.spec)).size}] ${x.text.replace(/\s+/g, " ").slice(0, 320)} | ${two(x).map((c) => c.id).join(" ") || "-"}`);
    n++; fs.writeFileSync(path.join(DIR, `ask-${String(n).padStart(2, "0")}.req.txt`), `${ASK_HEAD(n)}\n\nLESSONS\n${L.join("\n")}\n\nITEMS\n${I.join("\n")}\n`);
  }
  console.log(`${todo.length} items in ${n} batch files in ${path.relative(root, DIR)}/ (ask-NN.req.txt → write ask-NN.out.txt)`);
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

// ---------- plan ----------
const PRIORITY = { pearson: 3, ocr: 3, cambridge: 3, eduqas: 2, wjec: 2, ccea: 2, sqa: 2, ib: 1 };
function plan() {
  const s = load(), work = s.ideas.filter((x) => x.verdict && /[PN]/.test(x.verdict.v)), groups = new Map();
  for (const x of work) {
    const near = x.verdict.lesson || (x.cands[0]?.share >= 0.15 ? x.cands[0].id : null);
    const target = x.verdict.v === "P" || (near && x.verdict.v === "N") ? near : `new: ${x.members[0].spec.split("-")[0]} ${x.members[0].section || x.members[0].title || "unplaced"}`;
    const g = groups.get(target) || { target, items: [], specs: new Set(), weight: 0 };
    g.items.push(x); for (const m of x.members) g.specs.add(m.spec); groups.set(target, g);
  }
  for (const g of groups.values()) g.weight = [...g.specs].reduce((m, id) => m + (PRIORITY[id.split("-")[0]] || 1), 0) * g.items.length;
  const ranked = [...groups.values()].sort((a, b) => b.weight - a.weight);
  const lines = [`# What to write so every board is covered (${today()})`, "",
    "Private: lists board references. EXTEND = add a section (or a few lines and a question) to the lesson; NEW = write a lesson next to it.", ""];
  for (const g of ranked) {
    const L = s.lessons[g.target], newOne = !L || g.items.filter((x) => x.verdict.v === "N").length > 6;
    lines.push(`## ${newOne ? "NEW" : "EXTEND"} ${L ? `${g.target} ${L.t}` : g.target}  (${g.items.length} points, ${g.specs.size} specifications)`);
    lines.push(`Specifications: ${[...g.specs].join(", ")}`);
    for (const x of g.items) lines.push(`- ${x.verdict.v} ${x.verdict.note ? `${x.verdict.note} | ` : ""}${x.text.replace(/\s+/g, " ").slice(0, 160)}  ·  ${x.members.map((m) => `${m.spec} ${m.ref}`).slice(0, 4).join("; ")}${x.members.length > 4 ? "; …" : ""}`);
    lines.push("");
  }
  fs.writeFileSync(path.join(DIR, "plan.md"), lines.join("\n"));
  console.log(`${work.length} points to write in ${ranked.length} groups: ${ranked.filter((g) => s.lessons[g.target]).length} existing lessons to extend or neighbour, ${ranked.filter((g) => !s.lessons[g.target]).length} new topics. Plan: ${path.relative(root, path.join(DIR, "plan.md"))}`);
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

const CMDS = { match, ask, apply, plan, catalogue, status };
if (!CMDS[cmd]) { console.error("usage: boards.mjs match <tab.csv> | ask | apply | plan | catalogue | status"); process.exit(1); }
await CMDS[cmd]();
