// The lesson search engine for Tools: finds a lesson anywhere on Gradify by its title, module, unit, key terms and
// section headings (kit/api/v1/lessons.json, built by scripts/build-api.mjs), then reads that lesson's own notes and
// lists its facts, each one a line of the notes a learner can pick for a mind map or a flashcard.
import { parseNotes, norm } from "../course/notes.js";

const here = new URL(".", import.meta.url);
let index = null;

/** The index, loaded once. In Node (tests) it is read from disk. */
export function loadIndex() {
  if (!index) index = (typeof window === "undefined"
    ? import("node:fs/promises").then((fs) => fs.readFile(new URL("../api/v1/lessons.json", here), "utf8")).then(JSON.parse)
    : fetch(new URL("../api/v1/lessons.json", here)).then((r) => { if (!r.ok) throw new Error("The lesson index didn't load."); return r.json(); }))
    .then((d) => ({ courses: d.courses.map(([slug, name, site, page, accent]) => ({ slug, name, site, page, accent })), lessons: d.lessons.map(row) }))
    .catch((e) => { index = null; throw e; });
  return index;
}
function row([course, unit, lesson, title, module, unitTitle, terms, headings]) {
  const words = (s) => fold(s).split(" ").filter(Boolean);
  return { course, unit, lesson, title, module, unitTitle, terms: terms ? terms.split("|") : [], headings: headings ? headings.split("|") : [],
    // what the search matches, by weight
    _t: words(title), _k: words(`${terms} ${headings}`.replace(/\|/g, " ")), _m: words(`${module} ${unitTitle}`) };
}
// lower case, accents off, punctuation to spaces: "Mitosis, Meiosis" and "mitosis meiosis" search alike
const fold = (s) => String(s ?? "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const STOP = new Set(["the", "a", "an", "and", "of", "in", "on", "to", "for", "what", "how", "why", "is", "are", "with"]);

// Short forms and numerals the lessons spell out: "WW1" finds "The First World War…"
const ALIASES = [
  [/\b(?:ww ?1|wwi|world war (?:1|one|i))\b/g, "first world war"], [/\b(?:ww ?2|wwii|world war (?:2|two|ii))\b/g, "second world war"],
  [/\bmaths?\b/g, "mathematics"], [/\bpe\b/g, "physical education"], [/\bcs\b/g, "computer science"], [/\bpsych\b/g, "psychology"],
  [/\becon\b/g, "economics"], [/\bbio\b/g, "biology"], [/\bchem\b/g, "chemistry"], [/\bstats\b/g, "statistics"],
];
const expand = (q) => ALIASES.reduce((s, [re, to]) => s.replace(re, to), fold(q));

// every word the index knows, with how many lessons use it: what a mistyped word is corrected to
let vocab = null;
const vocabOf = (ix) => (vocab ||= (() => { const v = new Map(); for (const L of ix.lessons) for (const w of new Set([...L._t, ...L._k])) v.set(w, (v.get(w) || 0) + 1); return v; })());
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let low = i;
    for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); low = Math.min(low, cur[j]); }
    if (low > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}
/** A word the index doesn't know, as the word it most likely meant: a typo (one or two letters out), or its stem ("pythagoras" → "pythagorean"). */
function correct(w, v) {
  if (w.length < 4 || /\d/.test(w) || v.has(w)) return w;
  for (const k of v.keys()) if (k.startsWith(w)) return w;   // the start of a word: search handles it
  const max = w.length >= 8 ? 2 : 1;
  let best = null;
  for (const [k, n] of v) { const d = distance(w, k, max); if (d <= max && (!best || d < best.d || (d === best.d && n > best.n))) best = { k, d, n }; }
  if (best) return best.k;
  if (w.length >= 6) { const stem = w.slice(0, -2); let top = null; for (const [k, n] of v) if (k.startsWith(stem) && (!top || n > top.n)) top = { k, n }; if (top) return stem; }
  return w;
}

/**
 * Lessons that match a query, best first, and what the query was understood as. A word matches a whole word (full
 * marks) or the start of one (most of them), in the title, key terms and headings, or the module and unit; every word
 * of the query must match somewhere. Nothing found: a mistyped word is corrected from the index, and short forms
 * ("WW1") are spelled out. `corrected` is the query as searched, when it isn't the query as typed.
 * @param {string} q @param {{ course?: string, limit?: number }} o
 * @returns {Promise<{ hits: object[], corrected: string|null }>}
 */
export async function searchInfo(q, { course = null, limit = 30 } = {}) {
  const ix = await loadIndex();
  const run = (text) => {
    const qs = text.split(" ").filter((w) => w && !STOP.has(w));
    if (!qs.length) return [];
    const out = [];
    for (const L of ix.lessons) {
      const c = ix.courses[L.course];
      if (course && c.slug !== course) continue;
      let score = 0, all = true;
      for (const w of qs) {
        const hit = (arr, full, part) => (arr.includes(w) ? full : arr.some((x) => x.startsWith(w)) ? part : w.length >= 4 && arr.some((x) => x.includes(w)) ? part / 3 : 0);
        const s = Math.max(hit(L._t, 10, 7), hit(L._k, 6, 4), hit(L._m, 3, 2), hit(fold(c.name).split(" "), 2, 1));
        if (!s) { all = false; break; }
        score += s;
      }
      if (!all) continue;
      if (fold(L.title).includes(text)) score += 8;
      out.push({ ...L, c, score });
    }
    return out.sort((a, b) => b.score - a.score || a.title.length - b.title.length).slice(0, limit)
      .map(({ _t, _k, _m, ...L }) => L);
  };
  const typed = fold(q), spelled = expand(q);
  let hits = run(spelled);
  if (hits.length) return { hits, corrected: spelled !== typed ? spelled : null };
  const v = vocabOf(ix), fixed = spelled.split(" ").map((w) => correct(w, v)).join(" ");
  if (fixed !== spelled) { hits = run(fixed); if (hits.length) return { hits, corrected: fixed }; }
  return { hits: [], corrected: null };
}
/** Lessons that match a query, best first (see searchInfo). */
export const searchLessons = async (q, o) => (await searchInfo(q, o)).hits;

const notesCache = new Map();
/** A found lesson's own notes, parsed (kit/course/notes.js). */
export async function loadLesson(hit) {
  const key = `${hit.c.slug}/${hit.unit}`;
  if (!notesCache.has(key)) notesCache.set(key, import(new URL(`../courses/${hit.c.slug}/notes/${hit.unit}.js`, here)).then((m) => parseNotes(m.default)).catch((e) => { notesCache.delete(key); throw e; }));
  const lessons = await notesCache.get(key);
  return lessons.find((L) => norm(L.title) === norm(hit.title)) || null;
}

const plain = (s) => String(s ?? "").replace(/\*\*|__|`/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\s+/g, " ").trim();
/**
 * A lesson's facts: one per line of its notes, grouped by section, each with a kind and a short title.
 * [{ section, facts: [{ id, kind, text, title, detail }] }]
 */
export function factsOf(L) {
  const groups = [], add = (section) => { const g = { section, facts: [] }; groups.push(g); return g; };
  let cur = add("Overview");
  const fact = (kind, text, extra = {}) => {
    const t = plain(text), bold = String(text).match(/^\s*\*\*([^*]{2,80})\*\*\s*[:–—-]?\s*/);
    cur.facts.push({ id: `${groups.length - 1}.${cur.facts.length}`, kind, text: t, title: bold ? plain(bold[1]) : t.length > 80 ? `${t.slice(0, 78).replace(/\s+\S*$/, "")}…` : t, ...extra });
  };
  if (L.lead) fact("point", L.lead);
  for (const b of L.blocks) {
    if (b.t === "h") { cur = add(plain(b.x)); continue; }
    if (b.t === "p" || b.t === "key") fact(b.t === "key" ? "key" : "point", b.x);
    else if (b.t === "ul") b.items.forEach((x) => fact("point", x));
    else if (b.t === "eq") b.rows.forEach(([x, n]) => fact("formula", n ? `${x}: ${n}` : x, { title: plain(x) }));
    else if (b.t === "ex") fact("example", `${b.x}${b.steps.length ? ` ${b.steps.map((s, i) => `(${i + 1}) ${s}`).join(" ")}` : ""}`, { title: plain(b.x).slice(0, 80), steps: b.steps.map(plain) });
    else if (b.t === "pit") fact("mistake", b.x);
    else if (b.t === "safe") fact("safety", b.x);
  }
  if (L.terms?.length) { cur = add("Key terms"); L.terms.forEach(([t, d]) => fact("term", `${t}: ${d}`, { title: plain(t), detail: plain(d) })); }
  if (L.summary?.length) { cur = add("Summary"); L.summary.forEach((x) => fact("key", x)); }
  return groups.filter((g) => g.facts.length);
}
