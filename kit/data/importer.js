// Importing flashcards from elsewhere: a CSV or spreadsheet export, an Anki or Quizlet text export, or plain
// "question - answer" lines. Pure (tests/importer.test.mjs); the screen is kit/app/import-view.js.
//
//   const f = sniff(text, "biology.csv")        { format, delimiter, label }
//   const rows = parseRows(text, f)             [[cell, …], …]
//   const m = guessMapping(rows)                { header: bool, front, back, topic, notes: [] } (column indexes)
//   const { cards, skipped } = toCards(rows, m) what will be imported, and each line left out with why
//   const d = duplicates(cards, existingFronts) the cards already in the file twice, or already in the learner's sets
//   batches(cards, 100)                         slices for an import that shows real progress and can resume
//   fingerprint(text)                           the same file, imported before?

const norm = (s) => String(s ?? "").normalize("NFKC").replace(/\s+/g, " ").trim();
// the same question asked the same way: case, spacing and closing punctuation don't count, but symbols do (2+2 ≠ 2-2)
export const frontKey = (s) => norm(s).toLowerCase().replace(/[\s.?!:;,…]+$/u, "").replace(/^[\s"'“‘(]+|["'”’)]+$/gu, "").trim();

/** CSV/TSV with quotes ("a, b" and "say ""hi"""), any line endings. Pure. */
export function splitDelimited(text, d = ",") {
  const rows = []; let row = [], cell = "", q = false;
  const s = String(text ?? "").replace(/^﻿/, "");
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; continue; }
    if (c === '"' && cell === "") { q = true; continue; }
    if (c === d) { row.push(cell); cell = ""; continue; }
    if (c === "\r") continue;
    if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; continue; }
    cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim() !== ""));
}

/** what kind of file it is, from its name and its first lines. Pure. */
export function sniff(text, name = "") {
  const t = String(text ?? ""), lines = t.split(/\r?\n/).filter((l) => l.trim()).slice(0, 30), ext = (/\.([a-z0-9]+)$/i.exec(name)?.[1] || "").toLowerCase();
  if (/^#separator:/im.test(t) || /^#html:/im.test(t)) {
    const sep = /^#separator:(\w+)/im.exec(t)?.[1]?.toLowerCase();
    return { format: "anki", delimiter: sep === "comma" ? "," : sep === "semicolon" ? ";" : sep === "pipe" ? "|" : "\t", label: "Anki export" };
  }
  if (ext === "json" || /^\s*[[{]/.test(t)) return { format: "json", delimiter: null, label: "JSON" };
  const count = (ch) => lines.reduce((a, l) => a + (l.split(ch).length - 1 > 0 ? 1 : 0), 0);
  if (ext === "tsv" || count("\t") >= Math.max(1, lines.length * 0.6)) return { format: "tsv", delimiter: "\t", label: ext === "tsv" ? "Tab-separated" : "Tab-separated (Quizlet, Anki or a spreadsheet)" };
  if (ext === "csv" || count(",") >= Math.max(1, lines.length * 0.6)) return { format: "csv", delimiter: ",", label: "Comma-separated (CSV)" };
  if (count(";") >= Math.max(1, lines.length * 0.6)) return { format: "csv", delimiter: ";", label: "Semicolon-separated" };
  return { format: "lines", delimiter: null, label: "Lines of text" };
}

const LINE_SEPS = [" :: ", " | ", " — ", " – ", " - ", ": ", " = ", "\t"];
/** rows of cells from the file, whatever its kind. Pure. */
export function parseRows(text, f = sniff(text)) {
  const t = String(text ?? "");
  if (f.format === "json") {
    try {
      const j = JSON.parse(t), list = Array.isArray(j) ? j : j.cards || j.items || j.terms || [];
      if (!list.length || typeof list[0] !== "object") return [];
      const keys = [...new Set(list.flatMap((x) => Object.keys(x)))];
      return [keys, ...list.map((x) => keys.map((k) => (x[k] == null ? "" : typeof x[k] === "object" ? JSON.stringify(x[k]) : String(x[k]))))];
    } catch { return []; }
  }
  if (f.format === "lines") {
    // "Q: … / A: …" pairs, or one card per line split at the first separator that every line has
    const lines = t.split(/\r?\n/).map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s+/, "")).filter((l) => l.trim());
    if (lines.some((l) => /^q(uestion)?\s*[:.]/i.test(l))) {
      const out = []; let q = null;
      for (const l of lines) { if (/^q(uestion)?\s*[:.]/i.test(l)) q = l.replace(/^q(uestion)?\s*[:.]\s*/i, ""); else if (q != null && /^a(nswer)?\s*[:.]/i.test(l)) { out.push([q, l.replace(/^a(nswer)?\s*[:.]\s*/i, "")]); q = null; } }
      return out;
    }
    const sep = LINE_SEPS.find((s) => lines.filter((l) => l.includes(s)).length >= lines.length * 0.7);
    return sep ? lines.map((l) => { const i = l.indexOf(sep); return i < 0 ? [l] : [l.slice(0, i), l.slice(i + sep.length)]; }) : lines.map((l) => [l]);
  }
  return splitDelimited(t.split(/\r?\n/).filter((l) => !/^#(separator|html|tags column|deck column|notetype column|guid column|columns):/i.test(l)).join("\n"), f.delimiter);
}

const FRONT = /^(front|question|q|term|prompt|word|side ?1|recto)$/i, BACK = /^(back|answer|a|definition|meaning|response|side ?2|verso)$/i, TOPIC = /^(topic|tags?|deck|category|chapter|section|unit|subject)$/i;
/**
 * Which column is the question, which the answer, and which (if any) the topic. A first row of names ("Front, Back")
 * is a header; without one, the first column is the question and the second the answer. Pure.
 */
export function guessMapping(rows = []) {
  const first = (rows[0] || []).map((x) => norm(x));
  const named = first.some((h) => FRONT.test(h) || BACK.test(h) || TOPIC.test(h));
  const header = named && rows.length > 1;
  const width = Math.max(0, ...rows.slice(0, 50).map((r) => r.length));
  let front = header ? first.findIndex((h) => FRONT.test(h)) : -1, back = header ? first.findIndex((h) => BACK.test(h)) : -1, topic = header ? first.findIndex((h) => TOPIC.test(h)) : -1;
  if (front < 0) front = [0, 1, 2].find((i) => i !== back && i !== topic && i < width) ?? 0;
  if (back < 0) back = [1, 0, 2, 3].find((i) => i !== front && i !== topic && i < width) ?? -1;
  const notes = [];
  if (width < 2) notes.push("Every line has one part, so there's no answer side: add answers, or choose which part is the answer.");
  if (!header && width > 2) notes.push(`${width} columns: the first is taken as the question and the second as the answer. Change it below if not.`);
  return { header, front, back, topic: topic >= 0 ? topic : null, columns: header ? first : Array.from({ length: width }, (_, i) => `Column ${i + 1}`), width };
}

// HTML from Anki or Quizlet becomes text; only real tags are removed ("<b>", "</div>"), so "2 < 3 and 5 > 4" stays as written
const strip = (s) => norm(String(s ?? "").replace(/<br\s*\/?>/gi, "\n").replace(/<\/?[a-z][a-z0-9-]*(?:\s[^<>]*)?\/?>/gi, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'"));
const topicOf = (v, tags) => (tags ? v.split(/[\s,;]+/)[0] || "" : v).replace(/::/g, " › ");
/** the cards the mapping gives, and each line left out with the reason. Pure. */
export function toCards(rows = [], m = guessMapping(rows), { maxFront = 500, maxBack = 2000 } = {}) {
  const cards = [], skipped = [];
  // a tags column (Anki's, or one headed "Tags") gives its first tag; a topic column is kept whole ("Cell structure")
  const tags = m.topic != null && (/^tags?$/i.test(String(m.columns?.[m.topic] ?? "").trim()) || m.tags === true);
  rows.slice(m.header ? 1 : 0).forEach((r, i) => {
    const line = i + 1 + (m.header ? 1 : 0), front = strip(r[m.front]), back = m.back >= 0 ? strip(r[m.back]) : "", topic = m.topic != null ? topicOf(strip(r[m.topic]), tags) : "";
    if (!front && !back) return;
    if (!front) { skipped.push({ line, why: "No question" }); return; }
    if (!back) { skipped.push({ line, why: "No answer", front }); return; }
    cards.push({ front: front.slice(0, maxFront), back: back.slice(0, maxBack), topic: topic.slice(0, 80) || null, line, trimmed: front.length > maxFront || back.length > maxBack });
  });
  return { cards, skipped };
}

/** cards in the file twice, and cards already in the learner's sets (by their question). Pure. */
export function duplicates(cards = [], existing = []) {
  const have = new Set(existing.map(frontKey)), seen = new Map(), inFile = [], already = [];
  for (const c of cards) {
    const k = frontKey(c.front);
    if (seen.has(k)) inFile.push({ ...c, first: seen.get(k) }); else seen.set(k, c.line);
    if (have.has(k)) already.push(c);
  }
  return { inFile, already, keep: (skip) => { const out = [], s = new Set(); for (const c of cards) { const k = frontKey(c.front); if (s.has(k) || (skip && have.has(k))) continue; s.add(k); out.push(c); } return out; } };
}

/** slices of n, for a progress bar that reports real work and an import that can carry on where it stopped. Pure. */
export const batches = (list, n = 100) => Array.from({ length: Math.ceil(list.length / n) }, (_, i) => list.slice(i * n, i * n + n));

/** a short fingerprint of a file's content (FNV-1a), to notice the same file imported again. Pure. */
export function fingerprint(text) {
  let h = 0x811c9dc5; const s = norm(text);
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return `${h.toString(16)}-${s.length}`;
}
