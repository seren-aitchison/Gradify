// The cells of an Excel (.xlsx) workbook's first sheet, read in the browser, so a spreadsheet export (Kahoot, Quizizz,
// Blooket, a teacher's own sheet) can be imported without saving it as CSV first. An .xlsx is a zip of XML files: this
// reuses the zip reader the PowerPoint import uses (kit/notes/pptx.js) and the browser's own inflate. Nothing is uploaded.
// Pure apart from DecompressionStream (tests/importers.test.mjs). Older .xls files aren't zips and aren't supported.
import { zipEntries, entryText } from "../notes/pptx.js";

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const unxml = (s) => String(s).replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (m, k) => (k[0] === "#" ? String.fromCodePoint(k[1].toLowerCase() === "x" ? parseInt(k.slice(2), 16) : Number(k.slice(1))) : ENT[k.toLowerCase()] ?? m));
/** "C12" → column index 2 */
const col = (ref) => { let n = 0; for (const ch of /^[A-Z]+/i.exec(ref)?.[0] ?? "A") n = n * 26 + (ch.toUpperCase().charCodeAt(0) - 64); return n - 1; };
const textOf = (xml) => [...String(xml).matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((m) => unxml(m[1])).join("");

/** shared strings: each <si> is one string (rich text runs are joined) */
export const sharedStrings = (xml) => [...String(xml ?? "").matchAll(/<si>([\s\S]*?)<\/si>|<si\s[^>]*>([\s\S]*?)<\/si>/g)].map((m) => textOf(m[1] ?? m[2] ?? ""));

/** rows of cells from one sheet's XML, using the shared strings; empty cells are "" so columns line up */
export function sheetRows(xml, strings = []) {
  const rows = [];
  for (const r of String(xml).matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
    const row = [];
    for (const c of r[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attrs = c[1], body = c[2] ?? "", ref = /\br="([^"]+)"/.exec(attrs)?.[1], type = /\bt="([^"]+)"/.exec(attrs)?.[1];
      let v = "";
      if (type === "inlineStr") v = textOf(body);
      else { const raw = /<v>([\s\S]*?)<\/v>/.exec(body)?.[1]; if (raw != null) v = type === "s" ? strings[Number(raw)] ?? "" : unxml(raw); }
      row[ref ? col(ref) : row.length] = v;
    }
    const width = row.length; for (let i = 0; i < width; i++) row[i] ??= "";
    rows.push(row);
  }
  // trailing empty rows carry nothing
  while (rows.length && rows[rows.length - 1].every((c) => c === "")) rows.pop();
  return rows;
}

/** The first sheet of a workbook (bytes: Uint8Array) as rows of cells. Throws a message a learner can act on. */
export async function xlsxRows(bytes) {
  let entries;
  try { entries = zipEntries(bytes); } catch { throw new Error("That doesn't look like an Excel (.xlsx) file. Save it as .xlsx or CSV and try again."); }
  const get = (name) => entries.find((e) => e.name === name);
  const wb = get("xl/workbook.xml") ? await entryText(bytes, get("xl/workbook.xml")) : "", rels = get("xl/_rels/workbook.xml.rels") ? await entryText(bytes, get("xl/_rels/workbook.xml.rels")) : "";
  // the first sheet listed in the workbook, followed through its relationship; otherwise the lowest-numbered sheet file
  const rid = /<sheet\b[^>]*\br:id="([^"]+)"/.exec(wb)?.[1];
  const target = rid && new RegExp(`<Relationship\\b[^>]*\\bId="${rid}"[^>]*>`).exec(rels)?.[0].match(/\bTarget="([^"]+)"/)?.[1];
  const path = target ? `xl/${target.replace(/^\/?(xl\/)?/, "")}` : entries.map((e) => e.name).filter((n) => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort((a, b) => parseInt(a.match(/\d+/)[0]) - parseInt(b.match(/\d+/)[0]))[0];
  const sheet = path && get(path);
  if (!sheet) throw new Error("There's no sheet in that Excel file Gradify can read. Save it as CSV and try again.");
  const strings = get("xl/sharedStrings.xml") ? sharedStrings(await entryText(bytes, get("xl/sharedStrings.xml"))) : [];
  return sheetRows(await entryText(bytes, sheet), strings);
}

/** rows as tab-separated text, the form the importer already reads (cells' tabs and line breaks become spaces) */
export const rowsToTsv = (rows) => rows.map((r) => r.map((c) => String(c ?? "").replace(/[\t\r\n]+/g, " ")).join("\t")).join("\n");
