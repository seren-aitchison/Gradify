#!/usr/bin/env node
// Check drafted exam questions before they go into a course's notes (kit/assess/types.js "exam").
//   node scripts/exam/check-draft.mjs <course> <unit> <draft-file>           check only, changes nothing
//   node scripts/exam/check-draft.mjs <course> <unit> <draft-file> --write   check, then add the questions to the notes
// With --write every lesson that has no exam questions yet must get at least two (PARTIAL=1 allows a part of a unit);
// they go after the lesson's other questions.
// The draft file is lesson titles ("## Title") each followed by its EXAM lines, exactly as they will sit in the notes.
// Every question must: parse; start with an exam command word; have a marking point for every mark; have a linking
// point (→) wherever "how marks are lost" mentions linking; really cost a mark for each "Leaving out …"; earn full
// marks for its own model answer; use an id <course>-<unit>-NN-eN that is new; and be grounded: every marking point's
// key words appear in the lesson's own notes, so nothing is marked against content the lesson doesn't teach.
// Prints one line per problem and exits 1 if there are any.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parseNotes, lessonText } from "../../kit/course/notes.js";
import { parseQuestion, TAG_LINE } from "../../kit/assess/model.js";
import { examScore, usesKeyWords, COMMANDS } from "../../kit/assess/types.js";

const [course, unit, file] = process.argv.slice(2);
if (!course || !unit || !file) { console.error("usage: node scripts/exam/check-draft.mjs <course> <unit> <draft-file>"); process.exit(2); }
const root = new URL("../../", import.meta.url);
const src = (await import(new URL(`kit/courses/${course}/notes/${unit}.js`, root))).default;
const lessons = parseNotes(src);
const ids = (await import(new URL(`kit/courses/${course}/ids.js`, root)).catch(() => ({}))).IDS || {};
// titles can repeat across units (Physics has two "Dimensional analysis" lessons), so look only in this unit
const idOf = Object.fromEntries(Object.entries(ids).filter(([id]) => id.startsWith(`${unit}-`)).map(([id, t]) => [t, id]));
const taken = new Set([...src.matchAll(/#([a-z0-9-]+)[@:]/g)].map((m) => m[1]));

export function checkQuestion(Q, L, { id = "", lessonId = "" } = {}) {
  const out = [];
  if (!Q) return ["doesn't parse (question | marks | model | point ; point | lost ; lost)"];
  if (!Q.command) out.push(`doesn't start with a command word (${Object.keys(COMMANDS).join(", ")})`);
  if (Q.marks < 1 || Q.marks > 6) out.push(`${Q.marks} marks: keep to 1–6`);
  if (Q.points.length < Q.marks) out.push(`${Q.points.length} points for ${Q.marks} marks`);
  if (Q.lost.some((x) => /\blink/i.test(x)) && !Q.links.length) out.push("marks are lost for not linking, but no point is a linking point (→)");
  for (const lost of Q.lost.filter((x) => /^leaving out\b/i.test(x))) {
    const missing = Q.points.map((p, i) => [p, i]).filter(([p]) => usesKeyWords(lost, p)).map(([, i]) => i);
    if (missing.length && examScore(Q, Q.points.map((_, i) => i).filter((i) => !missing.includes(i))) >= Q.marks) out.push(`"${lost}" doesn't cost a mark: full marks are still possible without it`);
  }
  const earned = Q.points.map((p, i) => (usesKeyWords(Q.model, p) ? i : -1)).filter((i) => i >= 0);
  if (examScore(Q, earned) < Q.marks) out.push(`its model answer earns ${examScore(Q, earned)} of ${Q.marks} against its own scheme (points matched: ${earned.join(", ") || "none"})`);
  const text = lessonText(L);
  for (const p of Q.points) if (!usesKeyWords(text, p)) out.push(`point not grounded in the lesson's notes: "${p}"`);
  if (Q.checked) out.push("leave \"checked by\" empty: only a teacher fills it in");
  if (lessonId && id && !new RegExp(`^${lessonId}-e\\d+$`).test(id)) out.push(`id ${id} should be ${lessonId}-eN`);
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  let cur = null, n = 0, problems = 0;
  const add = new Map();   // lesson title → its drafted EXAM lines
  for (const line of readFileSync(file, "utf8").split("\n")) {
    if (line.startsWith("## ")) { cur = lessons.find((l) => l.title === line.slice(3).trim()); if (!cur) { console.log(`✗ no lesson called "${line.slice(3).trim()}" in ${course}/${unit}`); problems++; } continue; }
    const m = line.match(TAG_LINE); if (!m || !cur) continue;
    n++;
    add.set(cur.title, [...(add.get(cur.title) || []), line.trim()]);
    const tag = m[1], id = tag.match(/#([a-z0-9-]+)/)?.[1] || "", Q = parseQuestion(tag, m[2]);
    const lessonId = idOf[cur.title] ? `${course}-${idOf[cur.title]}` : "";
    const errs = checkQuestion(Q, cur, { id, lessonId });
    if (!id) errs.push("needs an id: EXAM2#<course>-<unit>-NN-eN@objectives");
    else if (taken.has(id)) errs.push(`id ${id} is already used`);
    taken.add(id);
    if (errs.length) { problems += errs.length; console.log(`✗ ${cur.title}: "${Q?.q || m[2].slice(0, 60)}"\n   - ${errs.join("\n   - ")}`); }
  }
  if (process.argv.includes("--write")) {
    for (const L of lessons) {
      const has = L.tasks.some((q) => q.type === "exam"), got = (add.get(L.title) || []).length;
      if (!has && got < 2 && !process.env.PARTIAL) { problems++; console.log(`✗ ${L.title}: ${got} exam question(s): give at least 2`); }
    }
  }
  console.log(problems ? `${problems} problem(s) in ${n} question(s)` : `✓ ${n} question(s), no problems`);
  if (problems) process.exit(1);
  if (process.argv.includes("--write")) {
    const path = new URL(`kit/courses/${course}/notes/${unit}.js`, root), lines = readFileSync(path, "utf8").split("\n");
    const starts = lines.map((l, i) => (l.startsWith("## ") ? i : -1)).filter((i) => i >= 0);
    // from the last lesson up, so earlier line numbers stay right: after the lesson's last non-blank line
    for (let li = starts.length - 1; li >= 0; li--) {
      const title = lines[starts[li]].slice(3).trim(), xs = add.get(title);
      if (!xs) continue;
      let end = li + 1 < starts.length ? starts[li + 1] : lines.length;
      while (end > starts[li] + 1 && /^\s*$|^`/.test(lines[end - 1])) end--;
      lines.splice(end, 0, ...xs);
    }
    writeFileSync(path, lines.join("\n"));
    console.log(`wrote kit/courses/${course}/notes/${unit}.js`);
  }
}
