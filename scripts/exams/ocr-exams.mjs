// Builds data/exams/ocr-2027.json: for each study plan that an OCR qualification fits, its June 2027 papers (code,
// name, length and date, from OCR's final June 2027 timetables) and each paper's marks and weighting (from the
// "Assessment Overview" of OCR's own specification). Nothing is typed in by hand but the name of a coursework
// component: every figure is read from the two kinds of OCR document, and both are linked from each plan page.
//   node scripts/exams/ocr-exams.mjs        fetch the PDFs (www.ocr.org.uk), parse, write
// Needs pdftotext (poppler-utils). Re-run when OCR reissues a timetable or a specification.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const OUT = new URL("../../data/exams/ocr-2027.json", import.meta.url);
const IMG = "https://www.ocr.org.uk/Images/";
const TIMETABLES = {
  gcse: `${IMG}758618-june-2027-final-exam-timetable-gcse-and-cambridge-nationals.pdf`,
  alevel: `${IMG}758622-june-2027-final-exam-timetable-as-a-level-core-maths-and-fsmq.pdf`,
};
const TIMETABLE_PAGE = "https://www.ocr.org.uk/administration/key-dates-and-timetables/";
// plan → the OCR qualification it fits; `nea` names a coursework component that counts towards the grade
export const PLANS = {
  "biology-gcse": { level: "gcse", code: "J247", name: "GCSE Gateway Biology A", spec: "234594-specification-accredited-gcse-gateway-science-suite-biology-a-j247.pdf" },
  "chemistry-gcse": { level: "gcse", code: "J248", name: "GCSE Gateway Chemistry A", spec: "234598-specification-accredited-gcse-gateway-science-suite-chemistry-a-j248.pdf" },
  "maths-gcse": { level: "gcse", code: "J560", name: "GCSE Mathematics", spec: "168982-specification-gcse-mathematics.pdf" },
  "computing-gcse": { level: "gcse", code: "J277", name: "GCSE Computer Science", spec: "558027-specification-gcse-computer-science-j277.pdf" },
  "biology-alevel": { level: "alevel", code: "H420", name: "A Level Biology A", spec: "687834-download-a-level-specification.pdf" },
  "chemistry-alevel": { level: "alevel", code: "H432", name: "A Level Chemistry A", spec: "171720-specification-accredited-a-level-gce-chemistry-a-h432.pdf" },
  "physics-alevel": { level: "alevel", code: "H556", name: "A Level Physics A", spec: "171726-specification-accredited-a-level-gce-physics-a-h556.pdf" },
  "maths-a-level": { level: "alevel", code: "H240", name: "A Level Mathematics A", spec: "308723-specification-accredited-a-level-gce-mathematics-a-h240.pdf" },
  "computing-alevel": { level: "alevel", code: "H446", name: "A Level Computer Science", spec: "170844-specification-accredited-a-level-gce-computer-science-h446.pdf", nea: "Programming project" },
  "psychology-alevel": { level: "alevel", code: "H567", name: "A Level Psychology", spec: "171732-specification-accredited-a-level-gce-psychology-h567.pdf" },
  "sociology-alevel": { level: "alevel", code: "H580", name: "A Level Sociology", spec: "170212-specification-accredited-a-level-gce-sociology.pdf" },
};

const MONTHS = { May: 5, June: 6 };
const len = (s) => s.replace(/(\d+) ?h/, "$1h").replace(/(\d+) min/, "$1m");

/** One qualification's papers from the timetable's subject view: "H420/01   Biological processes   2 h 15 min   Mon   7 June pm".
 * Foundation and Higher papers sit at the same time under different numbers (J247/01 and J247/03): they become one
 * paper, "Paper 1 (Foundation) or Paper 3 (Higher)", with both codes. */
export function timetableRows(t, code) {
  const rows = [];
  for (const l of t.split("\n")) {
    const m = l.match(new RegExp(`^\\s*(${code}/\\d{2})\\s{2,}(.+?)\\s{2,}(\\d+ ?h(?: \\d+ min)?|\\d+ min)\\s+\\w{3}\\s+(\\d{1,2}) (May|June) (am|pm)\\s*$`));
    if (!m || rows.some((r) => r.codes.includes(m[1]))) continue;
    const date = `2027-${String(MONTHS[m[5]]).padStart(2, "0")}-${m[4].padStart(2, "0")}`, name = m[2].trim();
    const tier = name.match(/^(Paper \d+) \((Foundation|Higher)(?: tier)?(?: – ([^)]+))?\)$/i);
    const pair = tier && rows.find((r) => r.tier && r.date === date && r.session === m[6] && r.tier.other === tier[3]);
    if (pair) { pair.codes.push(m[1]); pair.name = `${pair.tier.paper} (Foundation) or ${tier[1]} (Higher)${tier[3] ? `, ${tier[3]}` : ""}`; continue; }
    rows.push({ code: m[1], codes: [m[1]], name, duration: len(m[3]), date, session: m[6], ...(tier ? { tier: { paper: tier[1], other: tier[3] } } : {}) });
  }
  return rows.map(({ tier, codes, ...r }) => ({ ...r, ...(codes.length > 1 ? { codes } : {}) }));
}

/** Each component's marks and weighting from the specification's "Assessment Overview": the components, their marks
 * and their shares of the grade come in the same order. Marks count only where they stand in the overview's own column
 * ("in two sections of approximately 50 marks each" is prose). A component reported separately (the science Practical
 * Endorsement) has no marks or share, and is left out by having none. */
export function specPapers(layout) {
  const a = layout.indexOf("Assessment Overview"), sec = layout.slice(a, layout.indexOf("©", a));
  const comps = [...new Set([...sec.matchAll(/\((0\d)\*?\)|[JH]\d{3}\/(0\d)/g)].map((m) => m[1] || m[2]))];
  const marks = [...sec.matchAll(/(?:^|\s{3,})(\d+) [Mm]arks(?=\s{3,}|\s*$)/gm)].map((m) => Number(m[1]));
  const weights = [...sec.matchAll(/(\d+(?:\.\d+)?⅓?|33 13–) ?%/g)].map((m) => m[1].replace("33 13–", "33⅓"));
  return { comps, marks, weights };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const dir = mkdtempSync(join(tmpdir(), "ocr-")), today = new Date().toISOString().slice(0, 10);
  const pdf = (url, name) => { const f = join(dir, `${name}.pdf`); execFileSync("curl", ["-sSfL", "-o", f, url]); return execFileSync("pdftotext", ["-layout", f, "-"], { maxBuffer: 64 << 20 }).toString(); };
  const tt = Object.fromEntries(Object.entries(TIMETABLES).map(([k, u]) => [k, pdf(u, `tt-${k}`)]));
  const plans = {};
  for (const [plan, q] of Object.entries(PLANS)) {
    const layout = pdf(IMG + q.spec, q.code), { comps, marks, weights } = specPapers(layout);
    const version = layout.match(/Version (\d+(?:\.\d+)?) © (?:Cambridge )?OCR/)?.[1] || null;
    const rows = timetableRows(tt[q.level], q.code);
    if (!rows.length) throw new Error(`${plan}: no timetable rows for ${q.code}`);
    const papers = rows.map((r) => { const i = comps.indexOf(r.code.split("/")[1]); return { ...r, ...(i >= 0 && marks[i] ? { marks: marks[i], weight: weights[i] } : {}) }; });
    // a coursework component: the figures after the written papers' (OCR's timetables give it no date)
    if (q.nea) papers.push({ code: `${q.code}/03`, codes: [`${q.code}/03`, `${q.code}/04`], name: q.nea, nea: true, due: null, marks: marks[rows.length], weight: weights[rows.length] });
    plans[plan] = {
      qualification: `OCR ${q.name} (${q.code})`, board: "OCR", series: "May/June 2027", papers,
      sources: [
        { what: `OCR June 2027 final exam timetable (${q.level === "gcse" ? "GCSE" : "AS and A Level"})`, url: TIMETABLES[q.level], page: TIMETABLE_PAGE, read: today },
        { what: `OCR ${q.name} specification${version ? `, version ${version}` : ""}`, url: IMG + q.spec, read: today },
      ],
    };
  }
  writeFileSync(OUT, `${JSON.stringify({ about: "OCR's June 2027 exams for Gradify's study plans: dates from OCR's final timetables, marks and weightings from OCR's specifications (scripts/exams/ocr-exams.mjs). Check the board's own documents before the exam: timetables can change.", plans }, null, 1)}\n`);
  for (const [k, q] of Object.entries(plans)) console.log(`${k}: ${q.papers.map((p) => `${(p.codes || [p.code]).join("+")} "${p.name}" ${p.date ?? "NEA"} ${p.duration ?? ""} ${p.marks ?? "?"}m ${p.weight ?? "?"}%`).join(" | ")}`);
}
