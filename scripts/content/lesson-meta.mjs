#!/usr/bin/env node
// Adds what a lesson needs around its teaching (kit/course/notes.js): its level (LV:), two to four objectives (O:),
// what it builds on (PRE:), its key terms (T:) and a short summary (SUM:), from a drafted JSON file, after checking
// every line against the lesson's own text so nothing is added that the lesson doesn't teach.
//   node scripts/content/lesson-meta.mjs check <course> <unit> <draft.json>   problems only, changes nothing
//   node scripts/content/lesson-meta.mjs write <course> <unit> <draft.json>   checks, then writes the notes file
// The draft is { "<lesson title>": { "LV": "A level · Application", "O": ["Explain …", …], "PRE": ["<an earlier
// lesson's exact title>"], "T": [["Term", "Definition"], …], "SUM": ["…", …] } }. A lesson that already has a kind of
// line keeps its own: the draft only fills what's missing. Exits 1 on any problem (and then writes nothing). With
// PARTIAL=1, lessons with no draft are left as they are (for working through a unit in parts).
import { readFileSync, writeFileSync } from "node:fs";
import { parseNotes, lessonText } from "../../kit/course/notes.js";
import { scoreLesson } from "../quality-audit.mjs";
import { usesKeyWords } from "../../kit/assess/types.js";

const [cmd, course, unit, file] = process.argv.slice(2);
if (!["check", "write"].includes(cmd) || !course || !unit || !file) { console.error("usage: node scripts/content/lesson-meta.mjs check|write <course> <unit> <draft.json>"); process.exit(2); }
const root = new URL("../../", import.meta.url);
const path = new URL(`kit/courses/${course}/notes/${unit}.js`, root);
const src = readFileSync(path, "utf8");
const draft = JSON.parse(readFileSync(file, "utf8"));
const cfg = (await import(new URL(`kit/courses/${course}/course.js`, root))).default;

// the titles of every lesson before this unit, in course order (what PRE: may name)
const before = new Set();
for (const u of cfg.units) {
  if (u.id === unit) break;
  try { parseNotes((await import(new URL(`kit/courses/${course}/notes/${u.id}.js`, root))).default).forEach((L) => before.add(L.title.toLowerCase())); } catch { /* not written */ }
}

const LEVELS = [...["GCSE", "A level"].flatMap((y) => ["Foundation", "Application"].map((k) => `${y} · ${k}`)), ...["Year 1", "Year 2", "Year 3", "Year 4"].flatMap((y) => ["Foundation", "Application", "Evaluation"].map((k) => `${y} · ${k}`)), "Postgraduate · Core", "Postgraduate · Application"];
const VERBS = /^(State|Name|Define|Describe|Explain|Calculate|Use|Apply|Compare|Derive|Sketch|Interpret|Identify|Distinguish|Evaluate|Outline|Recall|Relate|Predict|Estimate|Solve|Analyse|Determine|Show|Recognise|Choose|Plan|Justify|Discuss|Summarise|Convert|Rearrange|Draw|Measure|Model)\b/;

// the source split into lessons, each a list of lines (the file's header and backtick lines stay where they are)
const lines = src.split("\n");
const starts = lines.map((l, i) => (l.startsWith("## ") ? i : -1)).filter((i) => i >= 0);
const lessons = parseNotes(src);
const problems = [], out = [...lines];
let seenInUnit = new Set(), offset = 0;
const ASSESS = /^(Q|SRC|READ|EV|M\d|TF\d|SA\d?|NUM\d?|EXAM\d?|MS\d?|SEQ\d?|MATCH\d?|ORDER\d?|MULTI\d?|SBA\d?|MCQ\d?)[#:@\d]/;

lessons.forEach((L, li) => {
  const d = draft[L.title];
  const earlier = new Set([...before, ...seenInUnit]);
  seenInUnit.add(L.title.toLowerCase());
  if (!d) { if (!process.env.PARTIAL) problems.push(`${L.title}: no draft`); return; }
  const text = `${lessonText(L)} ${L.terms.map((t) => t.join(" ")).join(" ")}`, low = text.toLowerCase();
  const say = (m) => problems.push(`${L.title}: ${m}`);
  const add = { LV: [], O: [], PRE: [], T: [], SUM: [] };
  if (!L.level) { if (!LEVELS.includes(d.LV)) say(`LV "${d.LV}" isn't one of: ${LEVELS.join(", ")}`); else add.LV.push(d.LV); }
  if (L.objectives.length < 2) {
    const os = d.O || [];
    if (os.length < 2 || os.length > 4) say(`${os.length} objectives: give 2 to 4`);
    for (const o of os) {
      if (!VERBS.test(o)) say(`objective doesn't start with a measurable verb: "${o}"`);
      if (/[.;]$/.test(o)) say(`objective ends with punctuation: "${o}"`);
    }
    add.O.push(...os);
  }
  if (!L.prereq.length && li > 0) {
    const ps = d.PRE || [];
    if (!ps.length) say("PRE: name an earlier lesson it builds on");
    for (const p of ps) if (!earlier.has(p.toLowerCase())) say(`PRE "${p}" isn't the exact title of an earlier lesson`);
    add.PRE.push(...ps);
  } else if (!L.prereq.length && li === 0 && (d.PRE || []).length) {
    for (const p of d.PRE) if (!earlier.has(p.toLowerCase())) say(`PRE "${p}" isn't the exact title of an earlier lesson`);
    add.PRE.push(...d.PRE.filter((p) => earlier.has(p.toLowerCase())));
  }
  if (L.terms.length < 2) {
    const ts = d.T || [];
    if (ts.length < 2 || ts.length > 4) say(`${ts.length} key terms: give 2 to 4`);
    for (const t of ts) {
      if (!Array.isArray(t) || t.length !== 2 || !t[0] || !t[1]) { say(`a term must be ["Term", "Definition"]: ${JSON.stringify(t)}`); continue; }
      if (!low.includes(t[0].toLowerCase().replace(/s$/, ""))) say(`term "${t[0]}" doesn't appear in the lesson`);
      if (t[1].length > 200) say(`definition of "${t[0]}" is over 200 characters`);
      if (/\|/.test(t.join(""))) say(`term or definition contains "|": "${t[0]}"`);
    }
    add.T.push(...ts);
  }
  if (!L.summary.length) {
    const ss = d.SUM || [];
    if (ss.length < 2 || ss.length > 4) say(`${ss.length} summary lines: give 2 to 4`);
    for (const s of ss) if (!usesKeyWords(text, s)) say(`summary line not grounded in the lesson: "${s}"`);
    add.SUM.push(...ss);
  }
  // the lesson as it would be, scored as the quality audit scores it: every objective must be taught in the notes
  const top = [...add.LV.map((x) => `LV: ${x}`), ...add.O.map((x) => `O: ${x}`), ...add.PRE.map((x) => `PRE: ${x}`)];
  const end = [...add.T.map(([a, b]) => `T: ${a} | ${b}`), ...add.SUM.map((x) => `SUM: ${x}`)];
  const s0 = starts[li] + offset, s1 = (li + 1 < starts.length ? starts[li + 1] : lines.length) + offset;
  const block = out.slice(s0, s1);
  const at = block.findIndex((l, i) => i > 0 && ASSESS.test(l));
  let endAt = at > 0 ? at : block.length;
  while (endAt > 1 && /^\s*$|^`/.test(block[endAt - 1])) endAt--;   // before the blank line or the closing backtick
  const sAt = block.findIndex((l) => /^S: /.test(l));
  const next = [...block.slice(0, endAt), ...end, ...block.slice(endAt)];
  next.splice((sAt >= 0 ? sAt : 0) + 1, 0, ...top);
  const [NL] = parseNotes(`\n${next.join("\n")}\n`);
  if (NL) {
    const r = scoreLesson(NL, { first: li === 0, earlier });
    if (r.scores.completeness < 100) say(`completeness would be ${r.scores.completeness}: ${r.fixes.filter((f) => /objective|term|summary/i.test(f)).join("; ")}`);
  }
  out.splice(s0, s1 - s0, ...next);
  offset += next.length - block.length;
});

for (const p of problems) console.log(`✗ ${p}`);
console.log(problems.length ? `${problems.length} problem(s) in ${course}/${unit}` : `✓ ${course}/${unit}: ${lessons.length} lessons ready`);
if (problems.length) process.exit(1);
if (cmd === "write") { writeFileSync(path, out.join("\n")); console.log(`wrote kit/courses/${course}/notes/${unit}.js`); }
