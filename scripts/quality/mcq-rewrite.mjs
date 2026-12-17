// Applies rewritten options to multiple-choice questions in the lesson notes, found by question id.
//   node scripts/quality/mcq-rewrite.mjs <patch.txt> [--dry]
// Patch format, one block per question (the same shape mcq-cues.mjs --list prints):
//   @art-u01-01-q2
//   = the right option            (optional: leave out to keep it)
//   - first wrong option          (one line per wrong option, in order; the count must not change)
// Each option keeps its own "::" explanation and the question keeps its overall explanation. Lines starting "?" or
// "(" are ignored, so a listing can be edited in place. A rewrite that still leaves the question cued is reported.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parseQuestion, TAG_LINE, splitParts } from "../../kit/assess/model.js";
import { cued, shown } from "./mcq-cues.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
const [patchFile, flag] = process.argv.slice(2);
const blocks = new Map(); let cur = null;
for (const raw of readFileSync(patchFile, "utf8").split("\n")) {
  const line = raw.trim();
  if (line.startsWith("@")) { cur = { right: null, wrong: [] }; blocks.set(line.slice(1).trim(), cur); }
  else if (!cur || !line || /^[?(]/.test(line)) continue;
  else if (line.startsWith("= ")) cur.right = line.slice(2).trim();
  else if (line.startsWith("- ")) cur.wrong.push(line.slice(2).trim());
}
const files = new Map(); let done = 0; const problems = [];
for (const course of readdirSync(join(ROOT, "kit/courses"))) {
  let dir; try { dir = readdirSync(join(ROOT, "kit/courses", course, "notes")); } catch { continue; }
  for (const f of dir.filter((f) => /^u\d+\.js$/.test(f))) {
    const path = join(ROOT, "kit/courses", course, "notes", f);
    const lines = readFileSync(path, "utf8").split("\n"); let changed = false;
    lines.forEach((line, i) => {
      const m = line.match(TAG_LINE); if (!m || !/^M/.test(m[1])) return;
      const id = (m[1].match(/#([a-z0-9-]+)/) || [])[1]; const p = blocks.get(id); if (!p) return;
      const parts = splitParts(m[2]); const Q = parseQuestion(m[1], m[2]);
      const nWrong = Q.options.length - 1;
      if (p.wrong.length && p.wrong.length !== nWrong) { problems.push(`${id}: ${p.wrong.length} wrong options given, question has ${nWrong}`); blocks.delete(id); return; }
      const bad = [p.right, ...p.wrong].filter(Boolean).find((t) => /\s\|\s|\s::\s/.test(t) || t.includes("`"));
      if (bad) { problems.push(`${id}: option contains a separator or backtick: ${bad}`); blocks.delete(id); return; }
      // A wrong id would put one question's options on another: the new key
      // has to share words with the key it replaces.
      if (p.right) {
        const words = (t) => new Set(String(t).replace(/<[^>]*>/g, "").toLowerCase().match(/[a-z0-9]+/g) || []);
        const A = words(p.right), B = words(Q.options.find((o) => o.correct).text);
        let n = 0; for (const w of A) if (B.has(w)) n++;
        // Keys with no Latin words (Japanese, symbols) have to match exactly, ignoring spaces.
        const bare = (t) => String(t).replace(/<[^>]*>/g, "").replace(/\s+/g, "");
        const same = !A.size || !B.size ? bare(p.right) === bare(Q.options.find((o) => o.correct).text) : n / Math.min(A.size, B.size) >= 0.4;
        if (!same) { problems.push(`${id}: new right answer does not match the old one; check the id`); blocks.delete(id); return; }
      }
      const keep = (old, text) => { const k = old.indexOf(" :: "); return k < 0 ? text : `${text}${old.slice(k)}`; };
      if (p.right) parts[1] = keep(parts[1], p.right);
      p.wrong.forEach((w, j) => { parts[2 + j] = keep(parts[2 + j], w); });
      const body = parts.join(" | "); const Q2 = parseQuestion(m[1], body);
      if (!Q2 || Q2.options.length !== Q.options.length || Q2.why !== Q.why) { problems.push(`${id}: rewrite does not parse back the same shape`); blocks.delete(id); return; }
      if (cued(Q2)) { const L = (t) => shown(t); const r = Q2.options.find((o) => o.correct).text; problems.push(`${id}: still cued: right ${L(r)} chars, longest wrong ${Math.max(...Q2.options.filter((o) => !o.correct).map((o) => L(o.text)))} (needs ≥ ${Math.ceil(L(r) / 1.3)})`); }
      lines[i] = `${m[1]}: ${body}`; changed = true; done++; blocks.delete(id);
    });
    if (changed) files.set(path, lines.join("\n"));
  }
}
for (const id of blocks.keys()) problems.push(`${id}: question not found`);
if (flag !== "--dry") for (const [p, s] of files) writeFileSync(p, s);
console.log(`${done} questions rewritten in ${files.size} files${flag === "--dry" ? " (dry run)" : ""}`);
for (const p of problems) console.log("  ! " + p);
