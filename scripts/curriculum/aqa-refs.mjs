// A specification laid out as numbered references (AQA Mathematics: N1, A1 … at GCSE; OT1.1, B1 … at A level), which
// scripts/curriculum/aqa.mjs (the science layout) can't read. Statements come from the official PDF's text layout:
// each reference at the start of a line opens one, and its text runs until the next reference or section heading.
//   node scripts/curriculum/aqa-refs.mjs <spec id>
// Needs the spec registered in kit/curriculum/uk.js with its document, and the PDF at data/curriculum/sources/<id>.pdf
// (engine.mjs fetch). Writes the statement text locally (data/curriculum/specs/, git-ignored) and the committed index
// (kit/curriculum/specs/), as `engine.mjs import` does. Refs are the section number then AQA's own reference:
// "3.1.1.N1", "3.3.B2". Higher tier: a GCSE reference whose text is only in the "Higher content only" column.
import { writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { SPECS } from "../../kit/curriculum/uk.js";
import { indexOf } from "./engine.mjs";

const [id] = process.argv.slice(2);
const s = SPECS.find((x) => x.id === id); if (!s?.document) throw new Error(`${id}: register it in kit/curriculum/uk.js with its document first`);
const pages = execFileSync("pdftotext", ["-layout", `data/curriculum/sources/${id}.pdf`, "-"], { encoding: "utf8", maxBuffer: 1 << 26 }).split("\f");
const HEAD = /^\s{0,3}(3(?:\.\d+){1,2})\s+([A-Z][^]*?)\s*$/, REF = /^\s{0,2}((?:OT\d\.\d+)|[A-Z]\d{1,2})(?:\s{2,}(\S.*))?\s*$/;
const NOISE = /^\s*(Content|Basic foundation content.*|content|Visit for the most up-to-date.*|\d+\s+Visit for.*|AQA (GCSE|A-level|AS) .*)\s*$/;
const sections = new Map(), statements = [];
let sec = null, cur = null, started = false;
pages.forEach((page, p) => page.split("\n").forEach((line) => {
  const h = line.match(HEAD);
  if (h && !/\s\d+$/.test(line.trimEnd())) {                // a heading in the body, not a contents-page line
    if (h[1] === "3.1") started = true;
    if (!started) return;
    if (/^4(\.|\s)/.test(h[1])) { started = false; return; }
    sec = h[1]; if (!sections.has(sec)) sections.set(sec, { ref: sec, title: h[2].replace(/\s+/g, " ").replace(/\(\s*x\s*,\s*y\s*\)/, "(x, y)"), page: p + 1 });
    cur = null; return;
  }
  if (!started || !sec) return;
  if (/^\s*4\s+Scheme of assessment/.test(line)) { started = false; return; }
  const r = line.match(REF);
  if (r) { cur = { ref: `${sec}.${r[1]}`, section: sec, kind: "content", text: r[2] || "", lines: [], page: p + 1, status: "official", type: "spec-bullet" }; statements.push(cur); return; }
  if (cur && line.trim() && !NOISE.test(line)) { cur.lines.push(line); cur.text += ` ${line.trim()}`; }
}));
for (const x of statements) {
  const ind = x.lines.filter((l) => /[a-z]{3}/.test(l)).map((l) => l.search(/\S/));
  if (id.includes("gcse") && ind.length && ind.every((i) => i >= 70)) x.higherTier = true;
  x.text = x.text.replace(/\s+/g, " ").trim(); x.topic = x.section.split(".").map((_, i, a) => a.slice(0, i + 1).join(".")).slice(1); delete x.lines;
}
const seen = new Set(); const uniq = statements.filter((x) => !seen.has(x.ref) && seen.add(x.ref));
const d = s.document;
const doc = { spec: id, title: s.title, code: s.code, version: s.version, versionDate: d.versionDate, published: d.versionDate, applies: s.applies, source: d.url, sha1: d.sha1, checkedOn: d.checkedOn, pages: d.pages,
  extractedBy: "scripts/curriculum/aqa-refs.mjs from the PDF's text layout (pdftotext -layout)", sections: [...sections.values()], statements: uniq };
writeFileSync(`data/curriculum/specs/${id}.json`, JSON.stringify(doc, null, 1) + "\n");
writeFileSync(`kit/curriculum/specs/${id}.json`, JSON.stringify(indexOf(doc), null, 1) + "\n");
console.log(`${id}: ${uniq.length} statements (${uniq.filter((x) => x.higherTier).length} higher tier) in ${sections.size} sections`);
console.log(uniq.map((x) => x.ref.split(".").pop()).join(" "));
console.log([...sections.values()].filter((x) => /^\d+\.\d+$/.test(x.ref)).map((x) => `${x.ref} ${x.title}`).join(" | "));
