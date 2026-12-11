// A specification's statements from the curriculum workbook's transcription of its official document, for the many
// layouts the PDF readers (aqa.mjs for the sciences, aqa-refs.mjs for maths) don't cover.
//   node scripts/curriculum/sheet-spec.mjs <spec id> [<spec id> …]
// The spec must be registered in kit/curriculum/uk.js with its document; the workbook's rows are matched by awarding
// body and code. Writes the statement text locally (data/curriculum/specs/, git-ignored) and the committed index
// (kit/curriculum/specs/), as `engine.mjs import` does. A statement's ref is its section number, then the document's
// own reference where it has one, else a letter in document order: "3.2.1.a", "3.1.1.N1". The workbook folder is
// private and local (data/curriculum/workbook/, git-ignored).
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { SPECS } from "../../kit/curriculum/uk.js";
import { indexOf } from "./engine.mjs";

const DIR = "data/curriculum/workbook/sheet/";
function csv(text) {   // RFC 4180
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) { const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(f); f = ""; } else if (c === "\n") { row.push(f); rows.push(row); row = []; f = ""; } else if (c !== "\r") f += c; }
  if (f || row.length) { row.push(f); rows.push(row); }
  const [h, ...rest] = rows; return rest.map((r) => Object.fromEntries(h.map((k, i) => [k, r[i] ?? ""])));
}
let ALL = null;
const allRows = () => ALL ||= readdirSync(DIR).filter((f) => f.endsWith(".csv")).flatMap((f) => { const r = csv(readFileSync(DIR + f, "utf8")); return r[0] && "Specification bullet" in r[0] ? r : []; });
const BODY = { aqa: "AQA" }, QUAL = { gcse: "GCSE", "a-level": "A level" };
const words = (t) => t.replace(/\s+/g, " ").trim();

for (const id of process.argv.slice(2)) {
  const s = SPECS.find((x) => x.id === id); if (!s?.document) throw new Error(`${id}: register it in kit/curriculum/uk.js with its document first`);
  const rows = allRows().filter((r) => r["Exam board / body"] === BODY[s.body] && r.Qualification === QUAL[s.qual] && r.Code.split(/;\s*/).includes(s.code) && /^\d+(\.\d+)+$/.test(r.Section) && words(r["Specification bullet"]));
  const sections = new Map(), statements = [], seen = new Set();
  for (const r of rows) {
    const sec = r.Section;
    for (let p = sec.split("."), i = 2; i <= p.length; i++) { const ref = p.slice(0, i).join("."); if (!sections.has(ref)) sections.set(ref, { ref, title: ref === sec ? words(r["Section title"]) : "", page: Number(r.Page) || undefined }); }
    if (!sections.get(sec).title) sections.get(sec).title = words(r["Section title"]);
    const own = words(r.Ref).replace(/[^A-Za-z0-9.]/g, "");
    let ref = own ? `${sec}.${own}` : null;
    const text = words(r["Specification bullet"]);
    if (ref && seen.has(ref)) { statements.find((x) => x.ref === ref).text += ` ${text}`; continue; }
    if (!ref) { let n = statements.filter((x) => x.section === sec && /\.[a-z]+$/.test(x.ref)).length, l = ""; do { l = String.fromCharCode(97 + (n % 26)) + l; n = Math.floor(n / 26) - 1; } while (n >= 0); ref = `${sec}.${l}`; }
    seen.add(ref);
    statements.push({ ref, section: sec, kind: /practical|skill/i.test(r.Kind) ? "skill" : "content", text, page: Number(r.Page) || undefined, topic: sec.split(".").map((_, i, a) => a.slice(0, i + 1).join(".")).slice(1), status: "official", type: "spec-bullet" });
  }
  // untitled sections take their heading from the document's contents pages
  const pdf = `data/curriculum/sources/${id}.pdf`;
  if (existsSync(pdf) && [...sections.values()].some((x) => !x.title)) {
    const toc = new Map();
    for (const m of execFileSync("pdftotext", ["-layout", "-l", "8", pdf, "-"], { encoding: "utf8" }).matchAll(/^\s*(\d+(?:\.\d+)+)\s+([A-Z][^\n]*?)\s+\d+\s*$/gm)) if (!toc.has(m[1])) toc.set(m[1], words(m[2]));
    for (const x of sections.values()) if (!x.title && toc.has(x.ref)) x.title = toc.get(x.ref);
  }
  const d = s.document;
  const doc = { spec: id, title: s.title, code: s.code, version: s.version, versionDate: d.versionDate, published: d.versionDate, applies: s.applies, source: d.url, sha1: d.sha1, checkedOn: d.checkedOn, pages: d.pages,
    extractedBy: "scripts/curriculum/sheet-spec.mjs from the curriculum workbook's transcription of the document", sections: [...sections.values()].sort((a, b) => a.ref.localeCompare(b.ref, "en", { numeric: true })), statements };
  writeFileSync(`data/curriculum/specs/${id}.json`, JSON.stringify(doc, null, 1) + "\n");
  writeFileSync(`kit/curriculum/specs/${id}.json`, JSON.stringify(indexOf(doc), null, 1) + "\n");
  const tops = doc.sections.filter((x) => /^\d+\.\d+$/.test(x.ref));
  console.log(`${id}: ${statements.length} statements, ${sections.size} sections, ${tops.length} topics${tops.some((x) => !x.title) ? " (some untitled)" : ""}`);
}
