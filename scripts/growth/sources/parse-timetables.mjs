// Turns the exam boards' published June 2027 final timetables (text from pdftotext -layout) into
// { board: { code: [{ paper, date, session, length }] } }. Used once to build data/subjects/exams-2027.json, which is
// checked in with its sources; rerun when a board reissues a timetable.
//   node scripts/growth/sources/parse-timetables.mjs <aqa-gcse.txt> <aqa-al.txt> <pearson-gcse.txt> <pearson-gce.txt> <ocr-gcse.txt> <ocr-al.txt>
import { readFileSync } from "node:fs";
const [aqaG, aqaA, peG, peA, ocG, ocA] = process.argv.slice(2).map((p) => readFileSync(p, "utf8").split("\n"));
const out = { AQA: {}, "Pearson Edexcel": {}, OCR: {} };
const add = (board, code, row) => {
  const list = (out[board][code] ||= []);
  if (!list.some((r) => r.paper === row.paper && r.date === row.date)) list.push(row);
};
const MONTHS = { May: 5, June: 6, Jun: 6 };
const iso = (d, m) => `2027-${String(MONTHS[m]).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const len = (s) => s.replace(/(\d+) ?h/, "$1h").replace(/(\d+) ?min/, "$1m").replace(/ each$/, "").replace(/\s+/g, " ").trim();
const clean = (p) => p.replace(/\s*\((Foundation|Higher) tier\)/i, "").replace(/\s+(Foundation|Higher) Tier$/i, "").replace(/\s{2,}/g, " ").trim();

// AQA: "8461/1F   Paper 1   1h 45m   11 May 2027   am" (subject view; an optional "Day" column of numbers before length)
for (const line of [...aqaG, ...aqaA]) {
  const m = line.match(/^\s*(?:\S+\s+)?(\d{4})\/(\S+)\s+(.+?)\s{2,}(?:[\d& ]+\s{2,})?(\d+h(?: \d+m)?|\d+m)\s+(\d{1,2}) (May|June) 2027\s+(am|pm)\s*$/);
  if (m) add("AQA", m[1], { comp: m[2], paper: clean(m[3]), date: iso(m[5], m[6]), session: m[7], length: len(m[4]) });
}
// Pearson: "Biology  1BI0 1F  Paper 1 Foundation Tier   Tuesday 11 May   Morning   1h 45m" (subject view)
for (const line of [...peG, ...peA]) {
  const m = line.match(/^\S.*?\s{2,}([19][A-Z]{2}\d) (\S+)\s+(.+?)\s{2,}\w+day (\d{2}) (May|June)\s+(Morning|Afternoon)\s+(\S+(?: \S+)?)\s*$/);
  if (m) add("Pearson Edexcel", m[1], { comp: m[2], paper: clean(m[3]), date: iso(m[4], m[5]), session: m[6] === "Morning" ? "am" : "pm", length: len(m[7]) });
}
// OCR: "J247/01   Paper 1 (Foundation tier)   1 h 45 min   Tue   11 May am" (subject view)
for (const line of [...ocG, ...ocA]) {
  const m = line.match(/^\s*([JH]\d{3})\/(\S+)\s+(.+?)\s{2,}(\d+ h(?: \d+ min)?(?: each)?|\d+ min(?: each)?)\s+\w{3}\s+(\d{1,2}) (May|June) (am|pm)\s*$/);
  if (m) add("OCR", m[1], { comp: m[2], paper: clean(m[3]), date: iso(m[5], m[6]), session: m[7], length: len(m[4]) });
}
console.log(JSON.stringify(out, null, 1));
