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

// ───────── what a good card is: quality checks, automatic clozes, typed-answer marking, leeches and deck health ─────────
// All pure, so Node tests them (tests/flashcards.test.mjs).

const FILLER = new Set(("a an the and or of to in on at by for with from into is are was were be been being this that these those it its as per when which who whom whose what why how can may might will would should could does do did has have had not no than then there their they them he she his her we our you your also very more most some any each other such only just so if but because about over under between through during within without up down out off one two").split(" "));
/** The meaningful words of a string, lower-case, with a little stemming so "mitochondria"/"mitochondrion" meet. */
export const contentWords = (s) => (String(s ?? "").toLowerCase().replace(/\*\*|\{\{|\}\}|…/g, " ").match(/[a-z0-9][a-z0-9'-]*/g) || []).filter((w) => w.length > 1 && !FILLER.has(w)).map(stem);
const stem = (w) => { w = w.replace(/'s$/, ""); if (w.length > 4 && /ies$/.test(w)) return `${w.slice(0, -3)}y`; if (w.length > 4 && /[^suiy]s$/.test(w)) w = w.slice(0, -1); if (w.length > 5 && /(ing|ed)$/.test(w)) w = w.replace(/(ing|ed)$/, ""); return w; };

/**
 * What would make this card hard to learn from. Each issue: { kind, msg }.
 *   leak      the front already contains the answer
 *   list      the answer is a list of several things (one card each, or a cloze, remembers better)
 *   long      the answer runs on (over 30 words)
 *   thin      the front is a single bare word with a long answer, so it says little about what is being asked
 *   gap       a cloze that hides a filler word, or most of the sentence
 */
export function cardIssues(card) {
  const out = [], flag = (kind, msg) => out.push({ kind, msg });
  const front = String(card.front ?? ""), back = String(card.back ?? "");
  if (card.type === "cloze") {
    const hidden = back.match(/\*\*([^*]+)\*\*/)?.[1] || "";
    const hw = hidden.toLowerCase().match(/[a-z0-9]+/g) || [], all = back.replace(/\*\*/g, "").split(/\s+/).filter(Boolean);
    if (hw.length && hw.every((w) => FILLER.has(w))) flag("gap", `The hidden word "${hidden}" isn't worth testing: hide a key term instead.`);
    else if (all.length && hw.length / all.length > 0.6 && all.length > 2) flag("gap", "Most of the sentence is hidden, so there is little left to go on.");
    else if (all.length < 4) flag("gap", "This sentence is too short for a gap to mean much.");
    return out;
  }
  const fw = new Set(contentWords(front)), bw = contentWords(back);
  if (card.type !== "multi" && bw.length && bw.length <= 6 && bw.every((w) => fw.has(w))) flag("leak", "The question already contains the answer.");
  const items = back.split(/\n|;|,\s+(?:and\s+)?/).map((x) => x.trim()).filter(Boolean);
  if (items.length >= 4 && items.every((x) => x.split(/\s+/).length <= 6)) flag("list", `The answer is ${items.length} separate things: try one card each, or a cloze, so one slip doesn't fail them all.`);
  const nWords = back.split(/\s+/).filter(Boolean).length;
  if (nWords > 30) flag("long", `The answer is ${nWords} words: a card works best when the answer fits in a breath.`);
  if (/^\S+$/.test(front) && nWords > 11 && card.type === "basic") flag("thin", "The front is a single word with a long answer: ask a question instead, such as \"What is …?\".");
  return out;
}

const PROPER = /\b[A-Z][a-z]{3,}(?:\s[A-Z][a-z]{3,})*\b/g;
/**
 * The words in a sentence most worth hiding, best first: the bold ones, the term after "called", "known as" or "known as the",
 * numbers with their units, capitalised terms inside the sentence, then the longest uncommon words.
 */
export function clozeCandidates(sentence) {
  const s = String(sentence ?? "").replace(/\{\{(?:c\d+::)?([^}]+)\}\}/g, "$1"), found = new Map(), add = (w, score) => {
    w = w.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9%°)]+$/g, "");
    if (!w || FILLER.has(w.toLowerCase()) || w.length < 3 && !/\d/.test(w)) return;
    found.set(w, Math.max(found.get(w) || 0, score));
  };
  for (const m of s.matchAll(/\*\*([^*]+)\*\*/g)) add(m[1], 100);
  for (const m of s.matchAll(/\b(?:called|known as|termed|named|referred to as)\s+(?:the\s+|a\s+|an\s+)?([A-Za-z][\w-]*)(?:\s+([A-Za-z][\w-]*))?/gi)) add(m[2] && !FILLER.has(m[2].toLowerCase()) && /^[A-Z]/.test(m[2]) ? `${m[1]} ${m[2]}` : m[1], 90);
  // a definition's subject: "Osmosis is …", "The Calvin cycle refers to …"
  const subj = s.match(/^\s*(?:The\s+|An?\s+)?([A-Za-z][\w-]*(?:\s[A-Za-z][\w-]*){0,2}?)\s+(?:is|are|refers to|means|describes|can be defined as)\b/);
  if (subj && !FILLER.has(subj[1].toLowerCase())) add(subj[1], 95);
  for (const m of s.matchAll(/\b\d[\d.,]*\s?(?:%|°C|°|K|kg|g|mg|m|cm|mm|km|s|ms|Hz|J|N|W|V|A|mol|dm3|years?|days?|hours?|minutes?)?\b/g)) if (/\d/.test(m[0])) add(m[0].trim(), 80);
  const rest = s.replace(/^\W+/, "");
  for (const m of rest.matchAll(new RegExp(`${PROPER.source}(?:\\s(?:cycle|reaction|equation|law|theory|effect|process|principle|model|rule|diagram|curve|test|scale|number|constant|pathway|period|war|act|treaty)\\b)?`, "g"))) if (m.index > 0 && !/[.!?]\s*$/.test(rest.slice(0, m.index))) add(m[0], 70);
  for (const w of rest.match(/[A-Za-z][A-Za-z-]{6,}/g) || []) if (!/ly$/i.test(w)) add(w, 20 + Math.min(20, w.length));
  return [...found].sort((a, b) => b[1] - a[1]).map(([w]) => w);
}
/** A sentence with its best one or two key terms turned into {{gaps}}; unchanged if it already has gaps or has nothing worth hiding. */
export function autoCloze(sentence, max = 2) {
  const s = String(sentence ?? "");
  if (/\{\{/.test(s) || /(>>|<<|::|<>)/.test(s)) return s;
  const c = clozeCandidates(s).slice(0, max);
  if (!c.length || s.trim().split(/\s+/).length < 4) return s;
  let out = s.replace(/\*\*/g, "");
  for (const w of c) if (!/\{\{[^}]*$/.test(out.slice(0, out.indexOf(w) + 0)) && !new RegExp(`\\}\\}\\s*${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}|${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{\\{`).test(out)) out = out.replace(new RegExp(`(?<![\\w{])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w}])`), `{{${w}}}`);
  return out;
}

const lev = (a, b) => { const m = a.length, n = b.length; if (!m || !n) return Math.max(m, n); let prev = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; } return prev[n]; };
const same = (x, y) => x === y || (Math.min(x.length, y.length) >= 4 && lev(x, y) <= (Math.max(x.length, y.length) >= 8 ? 2 : 1));
/**
 * Mark a typed answer against the real one, forgiving of typos, word order, plurals and small words.
 * @returns {{ verdict: "right"|"close"|"wrong", score: number, missing: string[], rating: "easy"|"good"|"hard"|"again" }}
 */
export function checkAnswer(typed, expected) {
  const raw = new Map(); for (const w of String(expected ?? "").toLowerCase().replace(/\*\*|\{\{|\}\}|…/g, " ").match(/[a-z0-9][a-z0-9'-]*/g) || []) if (!FILLER.has(w) && w.length > 1) raw.set(stem(w), w);
  const want = [...new Set(contentWords(expected))], got = contentWords(typed);
  if (!want.length) return { verdict: "wrong", score: 0, missing: [], rating: "again" };
  if (!got.length) return { verdict: "wrong", score: 0, missing: want.map((w) => raw.get(w) || w), rating: "again" };
  const missing = want.filter((w) => !got.some((g) => same(g, w)));
  const shown = missing.map((w) => raw.get(w) || w);
  const score = (want.length - missing.length) / want.length;
  const verdict = score >= 0.85 ? "right" : score >= 0.5 ? "close" : "wrong";
  return { verdict, score: Math.round(score * 100) / 100, missing: shown, rating: verdict === "right" ? "good" : verdict === "close" ? "hard" : "again" };
}
/** The answer's shape, as a nudge: "Where aerobic respiration releases" becomes "W____ a______ r__________ r_______". */
export const hintFor = (back) => String(back ?? "").replace(/\*\*/g, "").split(/\s+/).filter(Boolean).slice(0, 12).map((w) => w.replace(/^([^A-Za-z0-9]*[A-Za-z0-9])(.*)$/, (_, head, rest) => head + rest.replace(/[A-Za-z0-9]/g, "_"))).join(" ");

/** A card that keeps being forgotten: failed three or more times. */
export const isLeech = (st) => (st?.lapses || 0) >= 3;

/**
 * Where a deck stands: new, learning (seen but not yet settled), mature (a month or more between reviews), due,
 * leeches, and the average chance of recalling the cards already learned.
 */
export function deckStats(cards, sch, now = Date.now(), recall = () => null) {
  let fresh = 0, learning = 0, mature = 0, due = 0, leeches = 0, sum = 0, n = 0;
  for (const c of cards) {
    const s = sch[c.id];
    if (!s || !s.reps) { fresh++; due++; continue; }
    if (new Date(s.due_at).getTime() <= now) due++;
    if ((s.interval_days || 0) >= 21) mature++; else learning++;
    if (isLeech(s)) leeches++;
    const r = recall(s, now); if (r != null) { sum += r; n++; }
  }
  return { total: cards.length, fresh, learning, mature, due, leeches, retention: n ? Math.round((sum / n) * 100) : null };
}

/**
 * The order to review a due queue in: what is most likely to have been forgotten first (the lowest chance of recall,
 * leeches earlier), brand-new cards spread through the session instead of all at once, and at most `newCap` of them.
 */
export function smartOrder(cards, sch, now = Date.now(), { recall = () => null, newCap = 20 } = {}) {
  const seen = [], fresh = [];
  for (const c of cards) (sch[c.id]?.reps ? seen : fresh).push(c);
  seen.sort((a, b) => ((recall(sch[a.id], now) ?? 1) - (isLeech(sch[a.id]) ? 0.15 : 0)) - ((recall(sch[b.id], now) ?? 1) - (isLeech(sch[b.id]) ? 0.15 : 0)));
  const news = fresh.slice(0, newCap), out = [], step = news.length ? Math.max(2, Math.floor(seen.length / news.length) + 1) : Infinity;
  let ni = 0;
  seen.forEach((c, i) => { out.push(c); if ((i + 1) % step === 0 && ni < news.length) out.push(news[ni++]); });
  while (ni < news.length) out.push(news[ni++]);
  return out;
}
