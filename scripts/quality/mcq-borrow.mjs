// Several courses share lessons (for example Design reuses Art's visual-language units). When a cued question has
// the same wording as a question elsewhere that has already been rewritten, this writes a patch that copies that
// rewrite across, so the shared lessons stay identical.   node scripts/quality/mcq-borrow.mjs > patch.txt
import { readdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parseQuestion, TAG_LINE } from "../../kit/assess/model.js";
import { cued } from "./mcq-cues.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
const all = [];
for (const course of readdirSync(join(ROOT, "kit/courses"))) {
  let dir; try { dir = readdirSync(join(ROOT, "kit/courses", course, "notes")); } catch { continue; }
  for (const f of dir.filter((f) => /^u\d+\.js$/.test(f)))
    for (const line of readFileSync(join(ROOT, "kit/courses", course, "notes", f), "utf8").split("\n")) {
      const m = line.match(TAG_LINE); if (!m || !/^M/.test(m[1])) continue;
      const Q = parseQuestion(m[1], m[2]); if (!Q?.options || !Q.id) continue;
      all.push(Q);
    }
}
const key = (Q) => Q.options.find((o) => o.correct).text;
const words = (s) => new Set(s.toLowerCase().match(/[a-z0-9]+/g) || []);
function overlap(a, b) {
  const A = words(a), B = words(b); let n = 0;
  for (const w of A) if (B.has(w)) n++;
  return n / Math.max(1, Math.min(A.size, B.size));
}
const good = new Map();
for (const Q of all) if (!cued(Q)) good.set(Q.q, Q);
for (const Q of all) {
  if (!cued(Q)) continue;
  const D = good.get(Q.q); if (!D || D.options.length !== Q.options.length) continue;
  // Same wording can mean a different question in another course ("Which is a testable hypothesis?"), so only
  // borrow when the two keys clearly say the same thing.
  if (overlap(key(Q), key(D)) < 0.5) continue;
  console.log(`@${Q.id}\n= ${D.options.find((o) => o.correct).text}\n${D.options.filter((o) => !o.correct).map((o) => `- ${o.text}`).join("\n")}`);
}
