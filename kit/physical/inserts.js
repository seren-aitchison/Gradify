// Printable planner pages, made from the learner's own plan and set-up (minutes §30: the physical product mirrors the
// digital one). Pure: it takes the plan's blocks and returns a self-contained, print-ready HTML document (an @page
// stylesheet, one sheet per page, A5 or A4), so it can be printed or saved as a PDF from any browser.
//
//   buildInserts({ blocks, today, setup, pages, size, weeks, dates, includeCalendar }) -> html string
//   setupOf({ site, subjects }, sites) -> { accent, siteName, subjects }   what the pages take from the learner's set-up
//
// What it prints: only what is already in the plan. Sessions the learner imported from another calendar are left out
// unless they ask for them (includeCalendar), because they may not be Gradify's to print. Nothing is invented: no
// quotes, no stickers, no counts of days done, nothing that frames a missed session as a failure.
import { esc } from "../core/text.js";
import { lum, shade } from "../core/colour.js";
import { addDays, weekOf, monthCells, sortBlocks, sourceOf, DATES } from "../intel/planner.js";
import { hhmm } from "../intel/memory.js";

export const PAGE_KINDS = [["week", "Week on a page"], ["month", "Month"], ["dates", "Exams and deadlines"], ["dividers", "Subject dividers"]];
const DOW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const at = (day) => new Date(`${day}T12:00:00`);
const dayLine = (day) => `${DOW[at(day).getDay()]} ${at(day).getDate()} ${MON[at(day).getMonth()].slice(0, 3)}`;
const long = (day) => `${at(day).getDate()} ${MON[at(day).getMonth()]} ${at(day).getFullYear()}`;
const clip = (s, n = 70) => { s = String(s ?? ""); return s.length > n ? `${s.slice(0, n - 1)}…` : s; };

/** The paper accent: the learner's colour, darkened only as far as it takes to stay legible as ink on white (5:1). */
export function inkAccent(hex) {
  const h = /^[0-9a-f]{6}$/i.test(String(hex ?? "")) ? String(hex) : "5b5fd6";
  for (let t = 0; t < 0.9; t += 0.04) { const c = t ? shade(h, t) : `#${h}`; if (1.05 / (lum(c.slice(1)) + 0.05) >= 5) return c; }
  return shade(h, 0.9);
}

/** What the printed pages take from the learner's set-up: their main site's colour and name, and their subjects. */
export function setupOf({ site = null, subjects = [] } = {}, sites = []) {
  const s = sites.find((x) => x.n === site);
  return { siteName: s?.n || "", accent: s?.c || null, subjects: [...new Set((subjects || []).filter(Boolean))] };
}

const printable = (blocks, includeCalendar) => blocks.filter((b) => includeCalendar || sourceOf(b) !== "calendar");
const subjectOfBlock = (b) => b.m?.subject || b.subject || "";

const foot = (setup, today) => `<footer>Printed from my Gradify plan on ${esc(long(today))}${setup.siteName ? ` · ${esc(setup.siteName)}` : ""}</footer>`;

function weekPage(start, blocks, setup, today) {
  const days = weekOf(start);
  const rows = days.map((d) => {
    const list = sortBlocks(blocks.filter((b) => b.day === d && !DATES.includes(b.cal)));
    const dated = blocks.filter((b) => b.day === d && DATES.includes(b.cal));
    const items = [
      ...dated.map((b) => `<li class="dated"><span class="box"></span><b>${esc(clip(b.title))}</b></li>`),
      ...list.map((b) => `<li class="${b.done ? "done" : ""}"><span class="box">${b.done ? "✓" : ""}</span>${b.end_min - b.start_min >= 1440 || b.cal === "allday" ? "" : `<time>${hhmm(b.start_min)}</time>`}<span>${esc(clip(b.title))}</span>${subjectOfBlock(b) ? `<em>${esc(clip(subjectOfBlock(b), 24))}</em>` : ""}</li>`),
    ];
    return `<section class="day ${d === today ? "today" : ""}"><h3>${esc(dayLine(d))}</h3><ul>${items.join("")}</ul></section>`;
  }).join("");
  return `<article class="sheet week"><h2>Week of ${esc(dayLine(days[0]))}</h2>${rows}<div class="notes"><h3>Notes</h3></div>${foot(setup, today)}</article>`;
}

function monthPage(day, blocks, setup, today) {
  const month = day.slice(0, 7), cells = monthCells(`${month}-01`);
  const head = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => `<span class="mh">${d}</span>`).join("");
  const grid = cells.map((d) => {
    const inMonth = d.startsWith(month), list = inMonth ? sortBlocks(blocks.filter((b) => b.day === d)) : [];
    return `<div class="cell ${inMonth ? "" : "out"}"><b>${at(d).getDate()}</b>${list.slice(0, 3).map((b) => `<i>${esc(clip(b.title, 22))}</i>`).join("")}${list.length > 3 ? `<i class="more">+${list.length - 3} more</i>` : ""}</div>`;
  }).join("");
  return `<article class="sheet month"><h2>${esc(MON[at(day).getMonth()])} ${at(day).getFullYear()}</h2><div class="mgrid">${head}${grid}</div>${foot(setup, today)}</article>`;
}

function datesPage(blocks, extra, setup, today) {
  const all = [...blocks.filter((b) => DATES.includes(b.cal)).map((b) => ({ day: b.day, title: b.title })), ...extra.map((e) => ({ day: e.day, title: e.title }))]
    .filter((d) => d.day >= today && d.title).sort((a, b) => a.day.localeCompare(b.day) || a.title.localeCompare(b.title));
  const seen = new Set(), list = all.filter((d) => { const k = `${d.day}|${d.title}`; return seen.has(k) ? false : (seen.add(k), true); });
  const rows = list.map((d) => { const n = Math.round((at(d.day) - at(today)) / 864e5); return `<li><time>${esc(dayLine(d.day))}</time><span>${esc(clip(d.title))}</span><em>${n === 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`}</em></li>`; }).join("");
  return `<article class="sheet dates"><h2>Exams and deadlines</h2>${list.length ? `<ul class="dl">${rows}</ul>` : `<p class="none">Nothing with a date in your plan yet.</p>`}<div class="notes"><h3>Notes</h3></div>${foot(setup, today)}</article>`;
}

const divider = (name, setup, today) => `<article class="sheet divider"><div class="tab"><h2>${esc(clip(name, 40))}</h2></div>${foot(setup, today)}</article>`;

const CSS = (accent, size) => `
@page { size: ${size}; margin: 9mm; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font: 10pt/1.35 Inter, "Helvetica Neue", Arial, sans-serif; color: #111; background: #e9e9ee; }
.bar { position: sticky; top: 0; display: flex; gap: 12px; align-items: center; justify-content: space-between; padding: 10px 16px; background: #fff; border-bottom: 1px solid #ccc; font-size: 14px; }
.bar button { font: inherit; min-height: 44px; padding: 0 18px; border-radius: 10px; border: 0; background: ${accent}; color: #fff; cursor: pointer; }
.sheet { position: relative; background: #fff; margin: 16px auto; padding: 9mm; width: ${size === "A4" ? "210mm" : "148mm"}; min-height: ${size === "A4" ? "297mm" : "210mm"}; page-break-after: always; break-after: page; }
.sheet h2 { margin: 0 0 4mm; font-size: 15pt; color: ${accent}; border-bottom: 1.2pt solid ${accent}; padding-bottom: 2mm; }
.sheet h3 { margin: 0; font-size: 8.5pt; text-transform: uppercase; letter-spacing: .06em; color: ${accent}; }
.day { border-bottom: .5pt solid #999; padding: 1.6mm 0; min-height: ${size === "A4" ? "29mm" : "17mm"}; }
.day.today h3::after { content: " · today"; text-transform: none; letter-spacing: 0; }
ul { list-style: none; margin: 1mm 0 0; padding: 0; }
.day li { display: flex; gap: 2mm; align-items: baseline; font-size: 9pt; }
.day li time, .dl time { color: #444; font-variant-numeric: tabular-nums; min-width: 11mm; }
.day li em, .dl em { margin-left: auto; font-style: normal; color: #555; font-size: 7.5pt; }
.box { display: inline-block; width: 3mm; height: 3mm; border: .7pt solid #333; border-radius: .6mm; font-size: 7pt; line-height: 3mm; text-align: center; flex: none; }
.done span:not(.box) { color: #555; }
.notes { margin-top: 4mm; min-height: ${size === "A4" ? "30mm" : "16mm"}; background: repeating-linear-gradient(transparent 0 6mm, #bbb 6mm calc(6mm + .4pt)); }
.mgrid { display: grid; grid-template-columns: repeat(7, 1fr); border-top: .5pt solid #999; border-left: .5pt solid #999; }
.mh { font-size: 7.5pt; text-transform: uppercase; color: ${accent}; padding: 1mm; border-right: .5pt solid #999; border-bottom: .5pt solid #999; }
.cell { min-height: ${size === "A4" ? "34mm" : "22mm"}; padding: 1mm; border-right: .5pt solid #999; border-bottom: .5pt solid #999; font-size: 6.5pt; overflow: hidden; }
.cell b { display: block; font-size: 8pt; } .cell i { display: block; font-style: normal; color: #333; } .cell.out { background: #f3f3f3; } .cell .more { color: #666; }
.dl li { display: flex; gap: 3mm; padding: 2mm 0; border-bottom: .5pt solid #bbb; font-size: 10pt; } .dl time { min-width: 32mm; }
.none { color: #444; }
.divider { display: grid; align-items: center; }
.divider .tab { border-left: 6mm solid ${accent}; padding-left: 6mm; } .divider h2 { border: 0; font-size: 26pt; margin: 0; }
footer { position: absolute; left: 9mm; right: 9mm; bottom: 5mm; font-size: 6.5pt; color: #666; }
@media print { body { background: #fff; } .bar { display: none; } .sheet { margin: 0; width: auto; min-height: 0; padding: 0; } footer { bottom: 0; } }
`;

/**
 * The printable document.
 * @param {object} o
 * @param {object[]} o.blocks the plan's blocks (as store.listBlocks returns them; extras on b.m optional)
 * @param {string} o.today "YYYY-MM-DD"
 * @param {object} [o.setup] from setupOf(): { accent, siteName, subjects }
 * @param {string[]} [o.pages] any of PAGE_KINDS ids; default week, month and dates
 * @param {string} [o.size] "A5" (default, the common ring-planner page) or "A4"
 * @param {number} [o.weeks] weeks of "week on a page" to print, from this week: 1 to 12 (default 4)
 * @param {{day:string,title:string}[]} [o.dates] extra dated items (the learner's exam date, goals)
 * @param {boolean} [o.includeCalendar] also print sessions imported from another calendar (default false)
 */
export function buildInserts({ blocks = [], today, setup = {}, pages = ["week", "month", "dates"], size = "A5", weeks = 4, dates = [], includeCalendar = false } = {}) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(today))) throw new Error("buildInserts needs today as YYYY-MM-DD");
  size = size === "A4" ? "A4" : "A5";
  const n = Math.max(1, Math.min(12, Math.round(Number(weeks)) || 4));
  const S = { siteName: "", accent: null, subjects: [], ...setup };
  const use = printable(blocks, includeCalendar), accent = inkAccent(S.accent), out = [];
  if (pages.includes("week")) { const mon = weekOf(today)[0]; for (let k = 0; k < n; k++) out.push(weekPage(addDays(mon, k * 7), use, S, today)); }
  if (pages.includes("month")) { const first = `${today.slice(0, 7)}-01`, next = addDays(first, 32).slice(0, 7); out.push(monthPage(first, use, S, today), monthPage(`${next}-01`, use, S, today)); }
  if (pages.includes("dates")) out.push(datesPage(use, dates, S, today));
  if (pages.includes("dividers")) for (const s of S.subjects) out.push(divider(s, S, today));
  const body = out.length ? out.join("") : `<article class="sheet"><p class="none">Choose at least one page to print.</p></article>`;
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>My Gradify planner pages</title><style>${CSS(accent, size)}</style></head><body><div class="bar"><span>${out.length} ${out.length === 1 ? "page" : "pages"}, ${size}. Print them, or save as PDF from the print window.</span><button type="button" onclick="window.print()">Print</button></div>${body}</body></html>`;
}
