// The flashcard creator's engine: a learner's own notes, written in a RemNote-style syntax, become flashcards.
// Pure (no page, no storage), so Node tests it (tests/tools.test.mjs).
//
//   Front >> Back            a card, front to back                (inline)
//   Back << Front            a card, back to front
//   Front <> Back            two cards, one each way
//   Term :: Definition       a concept: two cards, one each way
//   The {{mitochondria}} make ATP     a cloze: one card for each {{…}} (Anki's {{c1::…}} works too)
//   Question >>>             a multi-line card (rectangular): the lines indented under it are the answer
//     first line of the answer
//     second line
//   ![a label](img:abc123)   an image the learner added, on either side of any card
//
// Every card has an id from its own text, so editing one line never resets the schedule of the others.
import { esc } from "../core/text.js";

const hash = (s) => { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
const tidy = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const CLOZE = /\{\{(?:c\d+::)?([\s\S]+?)\}\}/g;
const INDENTED = /^(\s{2,}|\t)|^\s*[-•*]\s/;

/**
 * The cards in a deck's text.
 * @returns {{ id, type, front, back, line }[]}  type: "basic" | "reverse" | "concept" | "cloze" | "multi"
 */
export function parseDeck(text) {
  const lines = String(text ?? "").replace(/\r\n?/g, "\n").split("\n"), cards = [];
  const add = (type, front, back, line, k = 0) => {
    front = tidy(front); back = String(back).trim();
    if (!front || !back) return;
    cards.push({ id: `${type[0]}${hash(`${type}|${front}|${k}`)}`, type, front, back, line });
  };
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i], t = raw.trim();
    if (!t || /^#/.test(t) && !/>>|<<|::|<>|\{\{/.test(t)) continue;
    // a multi-line card: "Question >>>" and the indented lines under it
    let m = t.match(/^(.+?)\s*>>>\s*$/);
    if (m) {
      const answer = [];
      while (i + 1 < lines.length && lines[i + 1].trim() && INDENTED.test(lines[i + 1])) answer.push(lines[++i].trim().replace(/^[-•*]\s*/, "• "));
      add("multi", m[1], answer.join("\n"), i - answer.length);
      continue;
    }
    if (INDENTED.test(raw) && !/>>|<<|::|<>|\{\{/.test(t)) continue;   // an indented line on its own is a note, not a card
    const body = t.replace(/^[-•*]\s+/, "");
    if ((m = body.match(/^(.+?)\s*<>\s*(.+)$/))) { add("basic", m[1], m[2], i); add("reverse", m[2], m[1], i); continue; }
    if ((m = body.match(/^(.+?)\s*::\s*(.+)$/)) && !CLOZE.test(body)) { add("concept", m[1], m[2], i); add("concept", m[2], m[1], i, 1); continue; }
    CLOZE.lastIndex = 0;
    if ((m = body.match(/^(.+?)\s*>>\s*(.+)$/))) { add("basic", m[1], m[2], i); continue; }
    if ((m = body.match(/^(.+?)\s*<<\s*(.+)$/))) { add("reverse", m[2], m[1], i); continue; }
    const gaps = [...body.matchAll(CLOZE)];
    gaps.forEach((g, k) => {
      let n = 0;
      // this gap hidden, the others shown
      const front = body.replace(CLOZE, (_, x) => (n++ === k ? "{{…}}" : x));
      n = 0;
      const back = body.replace(CLOZE, (_, x) => (n++ === k ? `**${x}**` : x));
      add("cloze", front, back, i, k);
    });
  }
  // the same card written twice is one card
  const seen = new Set();
  return cards.filter((c) => (seen.has(c.id) ? false : (seen.add(c.id), true)));
}

/** Image ids used in a deck's text (so unused images can be tidied away). */
export const imagesIn = (text) => [...String(text ?? "").matchAll(/!\[[^\]]*\]\(img:([a-z0-9-]+)\)/gi)].map((m) => m[1]);
/**
 * A side of a card as HTML: bold, italic, line breaks, images (`src(id)` gives each image's URL) and the cloze gap.
 */
export function cardHtml(s, src = () => "") {
  return esc(s)
    .replace(/!\[([^\]]*)\]\(img:([a-z0-9-]+)\)/gi, (_, alt, id) => { const u = src(id); return u ? `<img class="tc-img" src="${esc(u)}" alt="${alt}">` : `<span class="tc-noimg">[${alt || "image"}]</span>`; })
    .replace(/\{\{…\}\}/g, '<span class="tc-gap" aria-label="hidden">…</span>')
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>")
    .replace(/\n/g, "<br>");
}

/**
 * Suggested cards for the lines of a deck that aren't cards yet (the automation: definitions become concept cards,
 * "X is Y" statements become cloze cards on X), from Gradify's browser extractor (kit/notes/studio.js analyseNotes).
 * Returns lines in the deck's own syntax, ready to add.
 */
export async function suggestCards(text) {
  const { analyseNotes } = await import("../notes/studio.js");
  const loose = String(text ?? "").split("\n").filter((l) => l.trim() && !/>>|<<|::|<>|\{\{/.test(l) && !/^\s*#/.test(l)).join("\n");
  if (loose.trim().length < 12) return [];
  const a = analyseNotes(loose), out = [], have = new Set(parseDeck(text).map((c) => c.front.toLowerCase()));
  for (const f of a.facts) {
    if (f.term && f.def) { const line = `${f.term} :: ${tidy(f.def).replace(/\.$/, "")}`; if (!have.has(f.term.toLowerCase())) out.push(line); }
    else if (f.card?.q && f.card?.a) out.push(`${tidy(f.card.q)} >> ${tidy(f.card.a)}`);
  }
  return [...new Set(out)].slice(0, 40);
}

/** Wrap the selection [a, b) of `text` in a cloze. */
export const clozeAt = (text, a, b) => (a < b ? `${text.slice(0, a)}{{${text.slice(a, b)}}}${text.slice(b)}` : text);

/**
 * What's wrong with a deck's text, line by line, so a typo isn't silently a missing card.
 * Plain notes and "#" headings are fine; only a line that tried to be a card can be wrong.
 * @returns {{ line: number, kind: string, msg: string }[]}  line is 1-based
 */
export function lintDeck(text) {
  const lines = String(text ?? "").replace(/\r\n?/g, "\n").split("\n"), out = [], fronts = new Map();
  const flag = (i, kind, msg) => out.push({ line: i + 1, kind, msg });
  for (let i = 0; i < lines.length; i++) {
    const t = lines[i].trim();
    if (!t || (/^#/.test(t) && !/>>|<<|::|<>|\{\{/.test(t))) continue;
    if (INDENTED.test(lines[i]) && !/>>|<<|::|<>|\{\{/.test(t)) continue;
    const body = t.replace(/^[-•*]\s+/, "");
    const open = (body.match(/\{\{/g) || []).length, close = (body.match(/\}\}/g) || []).length;
    if (open !== close) { flag(i, "cloze", "A {{ gap }} isn't closed."); continue; }
    if (/\{\{\s*\}\}/.test(body)) { flag(i, "cloze", "This {{ }} gap is empty."); continue; }
    let m;
    if ((m = body.match(/^(.*?)\s*>>>\s*$/))) {
      if (!m[1]) flag(i, "front", "The question is missing before >>>.");
      else if (!(i + 1 < lines.length && lines[i + 1].trim() && INDENTED.test(lines[i + 1]))) flag(i, "back", "Indent the answer lines under this question.");
      continue;
    }
    const pair = body.match(/^(.*?)\s*(<>|::|>>|<<)\s*(.*)$/);
    if (pair && !/\{\{/.test(body)) {
      const [, a, op, b] = pair;
      if (!a.trim()) flag(i, "front", `Nothing before ${op}.`);
      else if (!b.trim()) flag(i, "back", `Nothing after ${op}: this line makes no card.`);
      else {
        const key = (op === "<<" ? b : a).trim().toLowerCase();
        if (fronts.has(key) && fronts.get(key) !== (op === "<<" ? a : b).trim().toLowerCase()) flag(i, "dupe", `"${(op === "<<" ? b : a).trim().slice(0, 40)}" is asked twice with different answers (line ${fronts.get(key + "|line")}).`);
        else { fronts.set(key, (op === "<<" ? a : b).trim().toLowerCase()); fronts.set(key + "|line", i + 1); }
        if ((op === "<<" ? a : b).trim().length > 280) flag(i, "long", "A long answer is hard to recall: try splitting it into smaller cards.");
      }
    }
  }
  return out;
}

// one CSV/TSV row set, with "quoted, fields" and "quoted\nnewlines"
function table(raw, sep) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < raw.length; i++) {
    const c = raw[i];
    if (q) { if (c === '"') { if (raw[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"' && !cell) q = true;
    else if (c === sep) { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && raw[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
/**
 * Cards from another app, in this deck's syntax: a Quizlet or Anki export (tab between the sides), a CSV, or
 * "term - definition" lines. Short fronts become two-way concept cards; anything else goes front to back.
 * @returns {{ lines: string[], skipped: number }}
 */
export function importCards(raw) {
  raw = String(raw ?? "").replace(/^﻿/, "").trim();
  if (!raw) return { lines: [], skipped: 0 };
  const rowsOf = raw.split("\n").filter((l) => l.trim());
  const sep = rowsOf.filter((l) => l.includes("\t")).length >= rowsOf.length / 2 ? "\t" : rowsOf.filter((l) => /,/.test(l)).length >= rowsOf.length * 0.5 && !rowsOf.some((l) => /::|>>/.test(l)) ? "," : null;
  const clean = (s) => String(s).replace(/<br\s*\/?>/gi, " / ").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  let pairs;
  if (sep) pairs = table(raw, sep).map((r) => [clean(r[0] ?? ""), clean(r.slice(1).join(sep === "," ? ", " : " "))]);
  else pairs = rowsOf.map((l) => { const m = l.match(/^(.+?)\s+(?:[-–—]|:)\s+(.+)$/) || l.match(/^(.+?)\s*[:=]\s*(.+)$/); return m ? [clean(m[1]), clean(m[2])] : [clean(l), ""]; });
  // a header row ("Front,Back", "Term,Definition")
  if (pairs.length > 1 && /^(front|term|question|word)$/i.test(pairs[0][0]) && /^(back|definition|answer|meaning)$/i.test(pairs[0][1])) pairs.shift();
  const lines = []; let skipped = 0;
  for (const [a, b] of pairs) {
    if (!a || !b) { skipped++; continue; }
    lines.push(a.split(" ").length <= 5 && a.length <= 40 && !/[?]$/.test(a) && !/^(define|what|why|how|explain|describe|state|name|list|give|outline|compare|when|which|who)\b/i.test(a) ? `${a} :: ${b}` : `${a} >> ${b}`);
  }
  return { lines, skipped };
}
