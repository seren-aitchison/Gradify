// Builds data/exams/eduqas-2027.json: for each study plan that a WJEC Eduqas qualification fits, its June 2027 papers
// (code, length, date and session, from the WJEC/Eduqas Summer 2027 final timetables) and each component's weighting,
// and its marks where the specification's summary gives them (from Eduqas's own specification). Nothing is typed in by
// hand but the name of a coursework component: every figure is read from the two kinds of Eduqas document.
//   node scripts/exams/eduqas-exams.mjs       fetch the PDFs (www.eduqas.co.uk), parse, write
// Needs pdftotext (poppler-utils), and python3 with pdfplumber for the timetables, which are calendar grids: see
// scripts/exams/eduqas-grid.py. CI never runs this; it reads the JSON this writes. Re-run when Eduqas reissues either.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const OUT = new URL("../../data/exams/eduqas-2027.json", import.meta.url);
const MEDIA = "https://www.eduqas.co.uk/media/";
const TIMETABLES = {
  gcse: `${MEDIA}1awnxucv/summer-2027-wales-and-eduqas-gcse-final-version-080726.pdf`,
  alevel: `${MEDIA}nwjexxw0/summer-2027-wales-and-eduqas-asplusa-level-final-version.pdf`,
};
const TIMETABLE_PAGE = "https://www.eduqas.co.uk/home/administration/key-dates-and-timetables/";
// plan → the Eduqas qualification it fits (Eduqas sets no GCSE sciences in this timetable and no A level Mathematics)
export const PLANS = {
  "maths-gcse": { level: "gcse", code: "C300", name: "GCSE Mathematics", spec: "cosjcbs1/eduqas-gcse-maths-spec-from-2015-e.pdf" },
  "computing-gcse": { level: "gcse", code: "C500", name: "GCSE Computer Science", spec: "tf3bvmxe/eduqas-gcse-computer-science-specification-10-02-2020.pdf" },
  "biology-alevel": { level: "alevel", code: "A400", name: "A Level Biology", spec: "2ltc54x1/eduqas-a-level-biology-spec-from-2015-e-0110.pdf" },
  "chemistry-alevel": { level: "alevel", code: "A410", name: "A Level Chemistry", spec: "jeonnzfj/eduqas-a-level-chemistry-spec-from-2015-e-01.pdf" },
  "physics-alevel": { level: "alevel", code: "A420", name: "A Level Physics", spec: "1gjjlldz/eduqas-a-level-physics-spec-from-2015-e-0110.pdf" },
  "computing-alevel": { level: "alevel", code: "A500", name: "A Level Computer Science", spec: "zhpapwjj/eduqas-a-level-computer-science-spec-from-2015-e-24-01-2020.pdf", nea: "Programmed solution to a problem" },
  "psychology-alevel": { level: "alevel", code: "A290", name: "A Level Psychology", spec: "dl5o1p5d/a-level-psychology-specification.pdf" },
  "sociology-alevel": { level: "alevel", code: "A200", name: "A Level Sociology", spec: "heonctwb/eduqas-a-level-sociology-spec-from-2015-e-290119.pdf" },
};

const MONTHS = { May: 5, June: 6 };
/** One qualification's components from the grid rows. A400U10-1 is component 1; a Higher paper sits beside its
 * Foundation one under a letter (C300U10-1 Foundation, C300UA0-1 Higher: component 1), and the two become one paper. */
export function timetableRows(grid, code) {
  const rows = [];
  for (const g of grid.filter((r) => r.code.startsWith(`${code}U`))) {
    const c = g.code[5], n = /\d/.test(c) ? Number(c) : c.charCodeAt(0) - 64, higher = !/\d/.test(c);
    const date = `2027-${String(MONTHS[g.month]).padStart(2, "0")}-${String(g.day).padStart(2, "0")}`;
    const same = rows.find((r) => r.n === n && r.date === date);
    if (same) { same.codes[higher ? "push" : "unshift"](g.code); same.name = `Component ${n} (Foundation or Higher tier)`; continue; }
    rows.push({ n, code: g.code, codes: [g.code], name: `Component ${n}`, duration: g.duration, date, session: g.session });
  }
  return rows.sort((a, b) => a.n - b.n).map(({ n, codes, ...r }) => ({ ...r, code: codes[0], ...(codes.length > 1 ? { codes } : {}) }));
}

/** Each component's weighting, in order, and its marks where printed beside it ("100 marks" on its own line just
 * after it, or "2 hours 30 minutes (120 marks)" just before). A specification names each component's weighting first in its summary of
 * assessment; Sociology's are spread through the document, so the first `count` mentions are the components'. */
export function specPapers(raw, count) {
  const hits = [...raw.matchAll(/(\d+(?:\.\d+)?⅓?) ?% of (?:the )?qualification/g)].slice(0, count);
  return hits.map((h, i) => {
    // "(120 marks)" on the line just before the weighting, or "100 marks" on a line just after it (and before the next)
    const before = raw.slice(0, h.index).split("\n").slice(-3).join("\n"), end = h.index + h[0].length;
    const after = raw.slice(end, Math.min(end + 200, hits[i + 1]?.index ?? Infinity)).split("\n").slice(0, 4).join("\n");
    const m = before.match(/\((\d+) marks\)/) || after.match(/^\s*(\d+) marks\s*$/m);
    return { weight: h[1], marks: m ? Number(m[1]) : null };
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const dir = mkdtempSync(join(tmpdir(), "eduqas-")), today = new Date().toISOString().slice(0, 10);
  const get = (url, name) => { const f = join(dir, `${name}.pdf`); execFileSync("curl", ["-sSfL", "-o", f, url]); return f; };
  const grid = Object.fromEntries(Object.entries(TIMETABLES).map(([k, u]) => [k, JSON.parse(execFileSync("python3", ["-I", new URL("eduqas-grid.py", import.meta.url).pathname, get(u, `tt-${k}`)], { maxBuffer: 64 << 20 }).toString())]));
  const plans = {};
  for (const [plan, q] of Object.entries(PLANS)) {
    const rows = timetableRows(grid[q.level], q.code);
    if (!rows.length) throw new Error(`${plan}: no timetable rows for ${q.code}`);
    const raw = execFileSync("pdftotext", [get(MEDIA + q.spec, q.code), "-"], { maxBuffer: 64 << 20, stdio: ["ignore", "pipe", "ignore"] }).toString();
    const comps = specPapers(raw, rows.length + (q.nea ? 1 : 0));
    const papers = rows.map((r, i) => ({ ...r, ...(comps[i]?.marks ? { marks: comps[i].marks } : {}), weight: comps[i]?.weight }));
    if (q.nea) papers.push({ code: `${q.code}U30-1`, name: q.nea, nea: true, due: null, ...(comps[rows.length].marks ? { marks: comps[rows.length].marks } : {}), weight: comps[rows.length].weight });
    plans[plan] = {
      qualification: `WJEC Eduqas ${q.name} (${q.code})`, board: "WJEC Eduqas", series: "May/June 2027", papers,
      sources: [
        { what: `WJEC and Eduqas Summer 2027 final examination timetable (${q.level === "gcse" ? "GCSE" : "GCE AS and A level"})`, url: TIMETABLES[q.level], page: TIMETABLE_PAGE, read: today },
        { what: `Eduqas ${q.name} specification`, url: MEDIA + q.spec, read: today },
      ],
    };
  }
  writeFileSync(OUT, `${JSON.stringify({ about: "WJEC Eduqas's June 2027 exams for Gradify's study plans: dates from the WJEC/Eduqas final timetables, weightings and marks from Eduqas's specifications (scripts/exams/eduqas-exams.mjs). Check the board's own documents before the exam: timetables can change.", plans }, null, 1)}\n`);
  for (const [k, q] of Object.entries(plans)) console.log(`${k}: ${q.papers.map((p) => `${(p.codes || [p.code]).join("+")} "${p.name}" ${p.date ?? "NEA"} ${p.session ?? ""} ${p.duration ?? ""} ${p.marks ?? "–"}m ${p.weight ?? "?"}%`).join(" | ")}`);
}
