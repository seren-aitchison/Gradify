#!/usr/bin/env node
// Adds sources (SRC:) and an evidence line (EV:) to a unit's lessons from a drafted JSON file. A draft names each
// source by its id in a catalogue of real references (data/sources/: OpenStax sections built from OpenStax's own book
// sources by openstax-catalogue.mjs, and a curated list of standard texts and standards), and this script writes the
// citation, so a source can't be invented, misnumbered or given a broken link.
//   node scripts/content/lesson-sources.mjs check <course> <unit> <draft.json>   problems only, changes nothing
//   node scripts/content/lesson-sources.mjs write <course> <unit> <draft.json>   checks, then writes the notes file
// The draft is { "<lesson title>": { "SRC": ["university-physics-volume-1:4.3", "taylor-mech"], "EV": "established |
// <a claim the lesson makes, in its words>" } }. Lessons that already have two sources keep their own. With PARTIAL=1,
// lessons with no draft are left as they are. Exits 1 on any problem (and then writes nothing).
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { parseNotes, lessonText } from "../../kit/course/notes.js";
import { usesKeyWords } from "../../kit/assess/types.js";

const [cmd, course, unit, file] = process.argv.slice(2);
if (!["check", "write"].includes(cmd) || !course || !unit || !file) { console.error("usage: node scripts/content/lesson-sources.mjs check|write <course> <unit> <draft.json>"); process.exit(2); }
const root = new URL("../../", import.meta.url);
const path = new URL(`kit/courses/${course}/notes/${unit}.js`, root);
const src = readFileSync(path, "utf8");
const draft = JSON.parse(readFileSync(file, "utf8"));

// every catalogue in data/sources/: id → { line, words } (words: what the source is about, to check it's relevant)
export function catalogue() {
  const cat = new Map(), dir = new URL("data/sources/", root);
  for (const f of readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    for (const s of JSON.parse(readFileSync(new URL(f, dir), "utf8"))) {
      if (s.book) {   // an OpenStax section
        const where = s.section ? `section ${s.section} "${s.title}"` : `chapter ${s.chapter} "${s.chapterTitle}"`;
        cat.set(s.id, { line: `OpenStax, ${s.book}, ${where} | secondary | ${s.year}${s.url ? ` | ${s.url}` : ""}`, about: `${s.title} ${s.chapterTitle}`, openstax: true });
      } else cat.set(s.id, { line: `${s.cite} | ${s.kind} | ${s.year}${s.url ? ` | ${s.url}` : ""}`, about: null, openstax: false });
    }
  }
  return cat;
}
const CAT = catalogue();
// loose word overlap: a shared word of 4+ letters, compared on its first five letters (field/fields, rotate/rotation)
const STOP = new Set("with from that this their into than then them they what when where which while about between using under over also more most some such only other these those your have been were will would could should introduction".split(" "));
const stems = (t) => new Set(String(t).toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/[\s-]+/).filter((w) => w.length >= 4 && !STOP.has(w)).map((w) => w.slice(0, 5)));
const overlaps = (a, b) => { const B = stems(b); return [...stems(a)].some((w) => B.has(w)); };

const lines = src.split("\n");
const starts = lines.map((l, i) => (l.startsWith("## ") ? i : -1)).filter((i) => i >= 0);
const lessons = parseNotes(src);
const problems = [], out = [...lines];
let offset = 0;
const ASSESS = /^(Q|READ|M\d|TF\d|SA\d?|NUM\d?|EXAM\d?|MS\d?|SEQ\d?|MATCH\d?|ORDER\d?|MULTI\d?|SBA\d?|MCQ\d?)[#:@\d]/;

lessons.forEach((L, li) => {
  const d = draft[L.title];
  if (L.sources.length >= 2) return;
  if (!d) { if (!process.env.PARTIAL) problems.push(`${L.title}: no draft`); return; }
  const say = (m) => problems.push(`${L.title}: ${m}`);
  const text = `${lessonText(L)} ${L.terms.map((t) => t.join(" ")).join(" ")}`;
  const ids = d.SRC || [];
  if (ids.length < 2 || ids.length > 3) say(`${ids.length} sources: give 2 or 3`);
  if (new Set(ids).size !== ids.length) say("a source is named twice");
  for (const id of ids) if (!CAT.has(id)) say(`source "${id}" isn't in the catalogue (data/sources/)`);
  const os = ids.filter((id) => CAT.get(id)?.openstax);
  for (const id of os) if (!overlaps(`${L.title} ${text}`, CAT.get(id).about)) say(`source "${id}" (${CAT.get(id).about}) shares no key word with the lesson`);
  const add = ids.filter((id) => CAT.has(id)).map((id) => `SRC: ${CAT.get(id).line}`);
  if (!L.evidence.length && d.EV) {
    const [kind, claim = ""] = d.EV.split(" | ").map((x) => x.trim());
    if (!["established", "contested", "hypothetical"].includes(kind)) say(`EV kind "${kind}" isn't established, contested or hypothetical`);
    if (!claim || !usesKeyWords(text, claim)) say(`EV claim isn't in the lesson's words: "${claim}"`);
    add.unshift(`EV: ${kind} | ${claim}`);
  }
  // before the lesson's questions (after its summary), as in the other courses
  const s0 = starts[li] + offset, s1 = (li + 1 < starts.length ? starts[li + 1] : lines.length) + offset;
  const block = out.slice(s0, s1);
  const at = block.findIndex((l, i) => i > 0 && ASSESS.test(l));
  let endAt = at > 0 ? at : block.length;
  while (endAt > 1 && /^\s*$|^`/.test(block[endAt - 1])) endAt--;
  const next = [...block.slice(0, endAt), ...add, ...block.slice(endAt)];
  out.splice(s0, s1 - s0, ...next);
  offset += next.length - block.length;
});

for (const p of problems) console.log(`✗ ${p}`);
console.log(problems.length ? `${problems.length} problem(s) in ${course}/${unit}` : `✓ ${course}/${unit}: ${lessons.length} lessons ready`);
if (problems.length) process.exit(1);
if (cmd === "write") { writeFileSync(path, out.join("\n")); console.log(`wrote kit/courses/${course}/notes/${unit}.js`); }
