// Finds multiple-choice questions a student can answer without knowing the topic, because the right option stands
// out by length: it is more than 1.3 times as long as every wrong option. Students learn to "pick the longest", so
// those questions measure test-wiseness, and they push mastery estimates up.
//
//   node scripts/quality/mcq-cues.mjs                 counts per course
//   node scripts/quality/mcq-cues.mjs --list <course> [n] [skip]   the flagged questions, in the patch format mcq-rewrite.mjs reads
//   node scripts/quality/mcq-cues.mjs --update        rewrite the baseline (only ever downwards)
// The baseline (data/quality/mcq-cues.json) is checked by tests/mcq-cues.test.mjs: a course may not gain cued questions.
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parseQuestion, TAG_LINE } from "../../kit/assess/model.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
const COURSES = join(ROOT, "kit/courses");
export const BASELINE = join(ROOT, "data/quality/mcq-cues.json");
export const RATIO = 1.3;

// length as a student sees it: markdown and maths markup don't count
export const shown = (s) => String(s).replace(/\*\*|\*|`|\\\(|\\\)|\$/g, "").trim().length;
export const cued = (Q) => {
  const right = Q.options.filter((o) => o.correct), wrong = Q.options.filter((o) => !o.correct);
  if (right.length !== 1 || !wrong.length) return false;
  return shown(right[0].text) > RATIO * Math.max(...wrong.map((o) => shown(o.text)));
};

export function scan(only) {
  const out = {};
  for (const course of readdirSync(COURSES).sort()) {
    if (only && course !== only) continue;
    const dir = join(COURSES, course, "notes"); if (!existsSync(dir)) continue;
    const c = out[course] = { total: 0, cued: 0, longest: 0, shortest: 0, items: [] };
    for (const f of readdirSync(dir).filter((f) => /^u\d+\.js$/.test(f)).sort()) {
      const lines = readFileSync(join(dir, f), "utf8").split("\n");
      lines.forEach((line, i) => {
        const m = line.match(TAG_LINE); if (!m || !/^M/.test(m[1])) return;
        const Q = parseQuestion(m[1], m[2]); if (!Q || !Q.options) return;
        c.total++;
        const r = shown(Q.options.find((o) => o.correct)?.text || ""), w = Q.options.filter((o) => !o.correct).map((o) => shown(o.text));
        if (w.length && r > Math.max(...w)) c.longest++; if (w.length && r < Math.min(...w)) c.shortest++;
        if (cued(Q)) { c.cued++; c.items.push({ file: `kit/courses/${course}/notes/${f}`, line: i + 1, id: Q.id, q: Q.q, right: Q.options.find((o) => o.correct).text, wrong: Q.options.filter((o) => !o.correct).map((o) => o.text), why: Q.why, owhy: Q.options.map((o) => o.why).filter(Boolean) }); }
      });
    }
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  if (a[0] === "--list") {
    const r = scan(a[1]); const n = Number(a[2] || 1e9);
    for (const c of Object.values(r)) for (const it of c.items.slice(Number(a[3] || 0), Number(a[3] || 0) + n)) console.log(`@${it.id}\n? ${it.q}\n= ${it.right}\n- ${it.wrong.join("\n- ")}${it.owhy.length ? `\n  (option notes: ${it.owhy.join(" / ")})` : ""}\n  (why: ${it.why})`);
  } else {
    const r = scan();
    const base = existsSync(BASELINE) ? JSON.parse(readFileSync(BASELINE, "utf8")) : {};
    let T = 0, C = 0;
    for (const [k, c] of Object.entries(r)) { T += c.total; C += c.cued; console.log(`${k.padEnd(12)} ${String(c.cued).padStart(5)} / ${String(c.total).padEnd(5)} ${(100 * c.cued / Math.max(1, c.total)).toFixed(0)}%   right is longest ${(100 * c.longest / Math.max(1, c.total)).toFixed(0)}%, shortest ${(100 * c.shortest / Math.max(1, c.total)).toFixed(0)}%${base[k] != null ? `  (baseline ${base[k]})` : ""}`); }
    console.log(`ALL          ${C} / ${T} ${(100 * C / T).toFixed(1)}%`);
    if (a[0] === "--update") {
      const next = {}; for (const [k, c] of Object.entries(r)) next[k] = base[k] == null ? c.cued : Math.min(base[k], c.cued);
      writeFileSync(BASELINE, JSON.stringify(next, null, 1) + "\n"); console.log("baseline written");
    }
  }
}
