// Adds WJEC Eduqas's June 2027 papers to data/subjects/exams-2027.json (the GCSE and A level subject hubs), read from
// the WJEC/Eduqas final timetables with scripts/exams/eduqas-grid.py. Re-run when Eduqas reissues either timetable.
//   node scripts/exams/eduqas-hub-exams.mjs      needs curl and python3 with pdfplumber
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const OUT = new URL("../../data/subjects/exams-2027.json", import.meta.url);
const MEDIA = "https://www.eduqas.co.uk/media/";
const TIMETABLES = {
  gcse: `${MEDIA}1awnxucv/summer-2027-wales-and-eduqas-gcse-final-version-080726.pdf`,
  alevel: `${MEDIA}nwjexxw0/summer-2027-wales-and-eduqas-asplusa-level-final-version.pdf`,
};
const CODES = { gcse: ["C300", "C500", "C720", "C100", "C200", "C510"], alevel: ["A400", "A410", "A420", "A500", "A720", "A290", "A200", "A510"] };
// GCSE History's components each have eight study options, sat together; the grid has no length beside them, so it is
// taken from the timetable's "Component 1/2 (Studies A to H) 2h"
const HISTORY = { code: "C100", length: "2h" };

const dir = mkdtempSync(join(tmpdir(), "eduqas-"));
const data = JSON.parse(readFileSync(OUT, "utf8")), exams = {};
for (const [level, url] of Object.entries(TIMETABLES)) {
  const pdf = join(dir, `${level}.pdf`);
  execFileSync("curl", ["-sSfL", "-o", pdf, url]);
  const grid = JSON.parse(execFileSync("python3", ["-I", new URL("eduqas-grid.py", import.meta.url).pathname, pdf], { maxBuffer: 64 << 20 }).toString());
  for (const code of CODES[level]) {
    const papers = new Map(); // date and session → row: tiers and options of one component sit at the same time
    for (const g of grid.filter((r) => r.code.startsWith(`${code}U`))) {
      const date = `2027-${g.month === "May" ? "05" : "06"}-${String(g.day).padStart(2, "0")}`, key = `${date} ${g.session}`;
      if (!papers.has(key)) papers.set(key, [date, g.session, g.duration ?? (code === HISTORY.code ? HISTORY.length : null)]);
    }
    const rows = [...papers.values()].sort((a, b) => a[0].localeCompare(b[0])).map(([date, sess, len], i) => [`Component ${i + 1}${code === HISTORY.code ? " (study options A to H)" : ""}`, date, sess, len]);
    if (rows.length < 2 || rows.some((r) => !r[3])) throw new Error(`${code}: incomplete timetable rows ${JSON.stringify(rows)}`);
    exams[code] = rows;
  }
}
data.exams["WJEC Eduqas"] = exams;
data.meta.sources["WJEC Eduqas"] = ["https://www.eduqas.co.uk/home/administration/key-dates-and-timetables/", "WJEC and Eduqas Summer 2027 final examination timetables: GCSE; AS and A level"];
writeFileSync(OUT, `${JSON.stringify(data, null, 1)}\n`);
for (const [code, rows] of Object.entries(exams)) console.log(code, rows.map((r) => `${r[1]} ${r[2]} ${r[3]}`).join(" | "));
