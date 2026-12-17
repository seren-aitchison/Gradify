// Builds data/exams/edexcel-2027.json: for each study plan that a Pearson Edexcel qualification fits, its June 2027
// papers (code, name, length and date, from Pearson's final Summer 2027 timetables) and each paper's marks and
// weighting (from Pearson's own specification). Nothing is typed in by hand: every fact is read from the two kinds of
// Pearson document, and both are linked from each plan page with the issue and the date they were read.
//   node scripts/exams/edexcel-exams.mjs        fetch the PDFs (qualifications.pearson.com), parse, write
// Needs pdftotext (poppler-utils). Re-run when Pearson reissues a timetable or a specification.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const OUT = new URL("../../data/exams/edexcel-2027.json", import.meta.url);
const PDF = "https://qualifications.pearson.com/content/dam/pdf/";
const TIMETABLES = {
  gcse: `${PDF}Support/Examination-timetables-for-UK-Edexcel-GCSE/gcse-summer-2027final.pdf`,
  alevel: `${PDF}Support/Examination-timetables/gce-summer-2027-final.pdf`,
};
const TIMETABLE_PAGE = "https://qualifications.pearson.com/en/support/support-topics/exams/exam-timetables.html";
// plan → the Edexcel qualifications it fits (A-level Biology has two), and the specification each paper's marks come from
export const PLANS = {
  "biology-gcse": [{ level: "gcse", code: "1BI0", name: "GCSE Biology", spec: "GCSE/Science/2016/Specification/gcse-biology-spec.pdf" }],
  "chemistry-gcse": [{ level: "gcse", code: "1CH0", name: "GCSE Chemistry", spec: "GCSE/Science/2016/Specification/gcse-chemistry-spec.pdf" }],
  "maths-gcse": [{ level: "gcse", code: "1MA1", name: "GCSE Mathematics", spec: "GCSE/mathematics/2015/specification-and-sample-assesment/gcse-maths-2015-specification.pdf" }],
  "computing-gcse": [{ level: "gcse", code: "1CP2", name: "GCSE Computer Science", spec: "GCSE/Computer Science/2020/specification-and-sample-assessments/GCSE_L1_L2_Computer_Science_2020_Specification.pdf" }],
  "biology-alevel": [
    { level: "alevel", code: "9BN0", name: "A level Biology A (Salters-Nuffield)", spec: "A Level/biology-a/2015/specification-and-sample-assessment-materials/9781446930885-gce2015-a-bioa-spec.pdf" },
    { level: "alevel", code: "9BI0", name: "A level Biology B", spec: "A Level/biology-b/2015/specification-and-sample-assessment-materials/9781446930892-gce2015-a-biob-spec.pdf" },
  ],
  "chemistry-alevel": [{ level: "alevel", code: "9CH0", name: "A level Chemistry", spec: "A Level/Chemistry/2015/Specification and sample assessments/a-level-chemistry-2015-specification.pdf" }],
  "physics-alevel": [{ level: "alevel", code: "9PH0", name: "A level Physics", spec: "A Level/Physics/2015/Specification and sample assessments/pearsonedexcel-alevel-physics-spec.pdf" }],
  "maths-a-level": [{ level: "alevel", code: "9MA0", name: "A level Mathematics", spec: "A Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf" }],
  "psychology-alevel": [{ level: "alevel", code: "9PS0", name: "A level Psychology", spec: "A Level/Psychology/2015/specification-and-sample-assessments/al-specification-psychology.pdf" }],
};

const MONTHS = { May: 5, June: 6 };
// a name the timetable wraps onto a second line ("Paper 2: … (Onscreen using an"): drop the unfinished bracket
const whole = (n) => { const cut = n.match(/^(.*?)\s*\(([^)]*)$/); return cut ? `${cut[1]}${/on-?screen/i.test(cut[2]) ? " (on screen)" : ""}` : n; };
const len = (s) => s.replace(/^(\d+)h 00m$/, "$1h").replace(/^0h (\d+)m$/, "$1m");

/** One qualification's papers from the timetable's subject view: "Biology B   9BI0 01   Paper 1: …   Monday 07 June   Afternoon   1h 45m".
 * Tiers (1F, 1H) are separate rows. The week view lists the same papers again: each code and date is kept once. */
export function timetableRows(t, code) {
  const rows = [];
  for (const l of t.split("\n")) {
    const m = l.match(new RegExp(`^\\S.*?\\s{2,}${code} (\\S+)\\s{2,}(.+?)\\s{2,}\\w+day (\\d{2}) (May|June)\\s{2,}(Morning|Afternoon)\\s{2,}(\\d+h \\d{2}m)\\s*$`));
    if (!m || rows.some((r) => r.code === `${code}/${m[1]}`)) continue;
    rows.push({ code: `${code}/${m[1]}`, name: whole(m[2].replace(/\s+(Foundation|Higher) Tier$/i, "").trim()), duration: len(m[6]), date: `2027-${String(MONTHS[m[4]]).padStart(2, "0")}-${m[3]}`, session: m[5] === "Morning" ? "am" : "pm" });
  }
  return rows;
}

/** Each paper's marks and weighting from the specification's "Qualification at a glance": every "Paper code: 9MA0/01"
 * up to the next one is that paper's box, and a box with no figures ("Paper 1 …, Paper 2 …, Each paper is: …") shares
 * the next box's. The first time each code appears is the overview; it appears again later in the assessment details. */
export function specPapers(raw) {
  const heads = [...raw.matchAll(/Paper codes?: ([^\n)]+)/g)], out = new Map(), waiting = [];
  heads.forEach((h, i) => {
    const codes = h[1].match(/[19][A-Z]{2}\d\/\w+/g) || []; if (!codes.length || codes.every((c) => out.has(c))) return;
    const start = h.index + h[0].length, box = raw.slice(start, Math.min(heads[i + 1]?.index ?? Infinity, start + 2500));
    const weight = box.match(/(\d+(?:\.\d+)?)% (?:of\s+(?:the\s+)?|the\s+)/)?.[1];
    const marks = box.match(/(?:consists of|out of|^) ?(\d+) marks(?: available)?\.?$/m)?.[1];
    waiting.push(...codes);
    if (!weight) return;
    for (const c of waiting.splice(0)) if (!out.has(c)) out.set(c, { marks: marks ? Number(marks) : null, weight });
  });
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const dir = mkdtempSync(join(tmpdir(), "edexcel-")), today = new Date().toISOString().slice(0, 10);
  const pdf = (url, name, layout) => { const f = join(dir, `${name}.pdf`); execFileSync("curl", ["-sSfL", "-o", f, encodeURI(url)]); return execFileSync("pdftotext", [...(layout ? ["-layout"] : []), f, "-"], { maxBuffer: 64 << 20 }).toString(); };
  const tt = Object.fromEntries(Object.entries(TIMETABLES).map(([k, u]) => [k, pdf(u, `tt-${k}`, true)]));
  const plans = {};
  for (const [plan, quals] of Object.entries(PLANS)) {
    plans[plan] = quals.map((q) => {
      const raw = pdf(PDF + q.spec, q.code), structure = specPapers(raw);
      const issue = raw.match(/Specification\s*[–-]\s*(Issue \d+)/)?.[1] || null;
      const rows = timetableRows(tt[q.level], q.code);
      if (!rows.length) throw new Error(`${plan}: no timetable rows for ${q.code}`);
      return {
        qualification: `Pearson Edexcel ${q.name} (${q.code})`, board: "Pearson Edexcel", series: "May/June 2027",
        papers: rows.map((r) => ({ ...r, ...(structure.get(r.code) || {}) })),
        sources: [
          { what: `Pearson Edexcel ${q.level === "gcse" ? "GCSE" : "GCE"} Summer 2027 examination timetable (final)`, url: encodeURI(TIMETABLES[q.level]), page: TIMETABLE_PAGE, read: today },
          { what: `Pearson Edexcel ${q.name} specification${issue ? `, ${issue.toLowerCase()}` : ""}`, url: encodeURI(PDF + q.spec), read: today },
        ],
      };
    });
  }
  writeFileSync(OUT, `${JSON.stringify({ about: "Pearson Edexcel's June 2027 exams for Gradify's study plans: dates from Pearson's final timetables, marks and weightings from Pearson's specifications (scripts/exams/edexcel-exams.mjs). Check the board's own documents before the exam: timetables can change.", plans }, null, 1)}\n`);
  for (const [k, v] of Object.entries(plans)) for (const q of v) console.log(`${k} ${q.qualification}: ${q.papers.map((p) => `${p.code} ${p.date} ${p.duration} ${p.marks ?? "?"}m ${p.weight ?? "?"}%`).join(" | ")}`);
}
