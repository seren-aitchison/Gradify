// Builds data/exams/aqa-2027.json: for each study plan in the first batch, AQA's exam papers for June 2027 (code,
// name, length and date, from AQA's own final timetables) and each paper's marks and weighting (from AQA's own
// specification). Nothing is typed in by hand: every fact is read from the two kinds of AQA document, and both are
// linked from each plan page with the version and the date they were read.
//   node scripts/exams/aqa-exams.mjs           fetch the PDFs (www.aqa.org.uk, filestore.aqa.org.uk), parse, write
// Needs pdftotext (poppler-utils). Re-run when AQA publishes a new timetable version.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const OUT = new URL("../../data/exams/aqa-2027.json", import.meta.url);
const TIMETABLES = {
  alevel: "https://www.aqa.org.uk/files/f8837da9-1846-4e7f-89a3-fb265c42f2e5/0ada6c345d4c272c8a4a42e48a5986983bfb0d56.pdf",
  gcse: "https://www.aqa.org.uk/files/449f89fe-eb10-43c4-9f7f-d94906b16007/7e84a1d0831354cf3946b90ad0ce80bc06741ef0.pdf",
};
const TIMETABLE_PAGE = "https://www.aqa.org.uk/exams-administration/dates-and-timetables";
// plan → the AQA qualification it describes, and the specification the paper structure comes from
export const PLANS = {
  "biology-gcse": { level: "gcse", qual: "Biology 8461", spec: "aqa-gcse-biology" },
  "chemistry-gcse": { level: "gcse", qual: "Chemistry 8462", spec: "aqa-gcse-chemistry" },
  "maths-gcse": { level: "gcse", qual: "Mathematics 8300", spec: "aqa-gcse-maths" },
  "biology-alevel": { level: "alevel", qual: "Biology A-level 7402", spec: "aqa-a-level-biology" },
  "chemistry-alevel": { level: "alevel", qual: "Chemistry A-level 7405", spec: "aqa-a-level-chemistry" },
  "physics-alevel": { level: "alevel", qual: "Physics A-level 7408", spec: "aqa-a-level-physics" },
  "maths-a-level": { level: "alevel", qual: "Mathematics A-level 7357", spec: "aqa-a-level-maths" },
};

const dir = mkdtempSync(join(tmpdir(), "aqa-"));
const text = (url, name) => {
  const pdf = join(dir, `${name}.pdf`);
  execFileSync("curl", ["-sSfL", "-o", pdf, url]);
  return execFileSync("pdftotext", ["-layout", pdf, "-"], { maxBuffer: 64 << 20 }).toString();
};
const version = (t) => t.match(/All rights reserved\. Version ([\d.]+)/)?.[1] || null;
const MONTHS = { January: 1, February: 2, March: 3, April: 4, May: 5, June: 6, July: 7 };
const iso = (d) => { const [day, mon, yr] = d.split(" "); return `${yr}-${String(MONTHS[mon]).padStart(2, "0")}-${day.padStart(2, "0")}`; };

/** The rows under one qualification's heading in the "subjects and components" pages of a timetable. */
export function timetableRows(t, qual) {
  const lines = t.split("\n"), rows = [];
  const head = new RegExp(`^\\s{4,14}${qual.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:\\s|$)`);
  let i = lines.findIndex((l) => head.test(l)); if (i < 0) return rows;
  for (i++; i < lines.length; i++) {
    const l = lines[i];
    const m = l.match(/^\s+(?:\S.{0,12}?\s{2,})?(\d{4}[A-Z]?\/\S+)\s{2,}(.+?)\s{2,}(?:(\S[^]*?)\s{2,})?(\d+h(?: \d+m)?|\d+m)\s{2,}(\d{2} [A-Z][a-z]+ \d{4})\s+(am|pm)\s*$/);
    if (m) { rows.push({ code: m[1], name: m[2].trim(), duration: m[4], date: iso(m[5]), session: m[6] }); continue; }
    if (/^\s+(?:\S.{0,12}?\s{2,})?\d{4}[A-Z]?\/\S+/.test(l)) continue;   // a non-exam component (submit by …)
    if (rows.length || /^\s{4,14}\S/.test(l)) break;                   // the next qualification's heading
  }
  return rows;
}

/** Each paper's marks and weighting from the specification's scheme of assessment (A-level or GCSE, not AS), in paper
 * order. `raw` is the PDF's text in reading order (side-by-side columns come out one after another); `layout` keeps
 * the columns, and gives "What's assessed" when a paper's box isn't set beside another. */
export function specPapers(raw, layout, level) {
  const lvl = level === "alevel" ? "A-level" : "GCSE";
  const re = new RegExp(`(\\d+) marks[^\\n]*\\n(?:(?![^\\n]*(?:% of|\\d+ marks))[^\\n]*\\n){0,3}?[^\\n]*?(\\d+(?:\\.\\d+)?⅓?|\\d+) ?% of (?:the )?${lvl}\\b`, "g");
  const hits = [...raw.matchAll(re)];
  if (!hits.length) return [];
  // the scheme of assessment is the first run of them: stop at a gap (later mentions are elsewhere in the document)
  const run = [hits[0]];
  for (const h of hits.slice(1)) { if (h.index - run.at(-1).index > 1500) break; run.push(h); }
  const what = (n) => {
    // the box for this paper of the full qualification (an A-level spec also has AS papers 1 and 2)
    for (const m of layout.matchAll(new RegExp(`^\\s*Paper ${n}(?::[^\\n]*)?\\n([\\s\\S]{0,900}?)(?=^\\s*Paper \\d|$(?![\\s\\S]))`, "gm"))) {
      if (!new RegExp(`% of (?:the )?${lvl}\\b`).test(m[1])) continue;
      const t = m[1].match(/What's assessed\s*\n([\s\S]*?)\n\s*(?:How it's assessed|Assessed)/)?.[1];
      if (!t || / {6,}\S/.test(t.replace(/^\s+/gm, ""))) return null;   // two papers' columns share these lines
      return t.replace(/•/g, "").replace(/\s+/g, " ").trim();
    }
    return null;
  };
  return run.map((h, i) => ({ n: i + 1, marks: Number(h[1]), weight: h[2].replace(/(\\d+)⅓/, "$1⅓"), assesses: what(i + 1) }));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const today = new Date().toISOString().slice(0, 10);
  const tt = Object.fromEntries(Object.entries(TIMETABLES).map(([k, u]) => [k, text(u, k)]));
  const plans = {};
  for (const [plan, p] of Object.entries(PLANS)) {
    const meta = JSON.parse(readFileSync(new URL(`../../kit/curriculum/specs/${p.spec}.json`, import.meta.url), "utf8"));
    const pdf = join(dir, `${p.spec}.pdf`); execFileSync("curl", ["-sSfL", "-o", pdf, meta.source]);
    const raw = execFileSync("pdftotext", [pdf, "-"], { maxBuffer: 64 << 20 }).toString(), layout = execFileSync("pdftotext", ["-layout", pdf, "-"], { maxBuffer: 64 << 20 }).toString();
    const structure = specPapers(raw, layout, p.level);
    const rows = timetableRows(tt[p.level], p.qual);
    if (!rows.length) throw new Error(`${plan}: no timetable rows for ${p.qual}`);
    plans[plan] = {
      qualification: `AQA ${p.level === "gcse" ? "GCSE " : ""}${p.qual}`, board: "AQA", series: "May/June 2027",
      papers: rows.map((r) => { const n = Number(r.code.match(/\/(\d)/)?.[1]); const s = structure.find((x) => x.n === n); return { ...r, ...(s ? { marks: s.marks, weight: s.weight, assesses: s.assesses } : {}) }; }),
      sources: [
        { what: `AQA exam timetable, May/June 2027 (${p.level === "gcse" ? "GCSE" : "AS and A-level"}), version ${version(tt[p.level])}`, url: TIMETABLES[p.level], page: TIMETABLE_PAGE, read: today },
        { what: `${meta.title} specification, version ${meta.version}`, url: meta.source, read: today },
      ],
    };
  }
  writeFileSync(OUT, `${JSON.stringify({ about: "AQA's June 2027 exams for Gradify's study plans: dates from AQA's final timetables, marks and weightings from AQA's specifications (scripts/exams/aqa-exams.mjs). Check the board's own documents before the exam: timetables can change.", plans }, null, 1)}\n`);
  console.log(Object.entries(plans).map(([k, v]) => `${k}: ${v.papers.length} papers, ${v.papers.filter((x) => x.marks).length} with marks`).join("\n"));
}
