// Reading a lesson, the learner's own layer on it (docs/LESSON-MECHANICS.md): highlights and the notes on them,
// section bookmarks, the exact place they stopped reading, and the lesson's formulas in one place. Pure: the page
// wiring is kit/course/reading-ui.js, and tests/reading.test.mjs checks these.
//
//   anchorOf(text, start, end)      a highlight kept as words, not positions: { q, pre, post }
//   locate(text, anchor)            where those words are now, even if the lesson around them changed: [start, end]
//   formulasOf(N)                   the lesson's equations, with the section each is in
//   placeIn(top, height, y)         how far through a section the reader is (0–1), to come back to the same line
//   highlightsOf(S, id)             one lesson's live highlights, oldest first
//   sectionMarksOf(S, id)           one lesson's bookmarked sections

const CONTEXT = 32;
const squash = (s) => String(s ?? "").replace(/\s+/g, " ");

/** a highlight as the words it covers and a little on each side, so it can be found again after small edits */
export function anchorOf(text, start, end) {
  const t = String(text ?? ""), a = Math.max(0, Math.min(start, end)), b = Math.min(t.length, Math.max(start, end));
  return { q: squash(t.slice(a, b)).trim(), pre: squash(t.slice(Math.max(0, a - CONTEXT), a)), post: squash(t.slice(b, b + CONTEXT)) };
}

/**
 * Where an anchor's words are in a text now: the occurrence whose surroundings match best, or null if the words have
 * gone. Spacing doesn't count (the page and the stored copy may wrap differently). Returns [start, end] in `text`.
 */
export function locate(text, anchor) {
  const q = squash(anchor?.q).trim(); if (!q) return null;
  const t = String(text ?? "");
  // positions in the squashed text map back to the original through this index
  const map = []; let flat = "";
  for (let i = 0; i < t.length; i++) { if (/\s/.test(t[i]) && /\s$/.test(flat)) continue; flat += /\s/.test(t[i]) ? " " : t[i]; map.push(i); }
  const hits = []; for (let i = flat.indexOf(q); i > -1; i = flat.indexOf(q, i + 1)) hits.push(i);
  if (!hits.length) return null;
  const score = (i) => tailMatch(flat.slice(Math.max(0, i - CONTEXT), i), squash(anchor.pre)) + headMatch(flat.slice(i + q.length, i + q.length + CONTEXT), squash(anchor.post));
  const best = hits.reduce((a, b) => (score(b) > score(a) ? b : a));
  return [map[best], map[best + q.length - 1] + 1];
}
const tailMatch = (a, b) => { let n = 0; while (n < a.length && n < b.length && a[a.length - 1 - n] === b[b.length - 1 - n]) n++; return n; };
const headMatch = (a, b) => { let n = 0; while (n < a.length && n < b.length && a[n] === b[n]) n++; return n; };

/** the lesson's equations (its E: lines), with the section each belongs to, for the formula reference */
export function formulasOf(N) {
  const out = []; let sec = null, k = 0;
  for (const b of N?.blocks || []) {
    if (b.t === "h") { k++; sec = { id: `co-s${k}`, title: b.x }; continue; }
    if (b.t === "eq") for (const [x, note] of b.rows) out.push({ x, note: note || "", sec });
  }
  return out;
}

/** how far through a section the top of the screen is, 0 at its heading and 1 at its end */
export const placeIn = (top, height, y) => (height > 0 ? Math.max(0, Math.min(1, (y - top) / height)) : 0);

// ---------- the learner's layer, kept in the course state (S.hl, S.secmarks) and synced with their account ----------
// S.hl: { "<lesson>/<id>": { lesson, sec, q, pre, post, note, c, t } }, and { del: true, t } once removed, so the
// removal wins over an older copy on another device (kit/course/progress.js mergeProgress)
// S.secmarks: { "<lesson>/<section>": +time when bookmarked, −time when removed }

export const COLOURS = [["yellow", "Yellow"], ["green", "Green"], ["blue", "Blue"], ["pink", "Pink"]];

export function highlightsOf(S, lesson) {
  return Object.entries(S?.hl || {}).filter(([k, v]) => k.startsWith(`${lesson}/`) && v && !v.del).map(([k, v]) => ({ id: k.slice(lesson.length + 1), ...v })).sort((a, b) => a.t - b.t);
}
export function putHighlight(S, lesson, id, value, now = Date.now()) {
  S.hl ||= {}; S.hl[`${lesson}/${id}`] = { ...S.hl[`${lesson}/${id}`], ...value, lesson, t: now }; delete S.hl[`${lesson}/${id}`].del;
  return S.hl[`${lesson}/${id}`];
}
export function dropHighlight(S, lesson, id, now = Date.now()) { S.hl ||= {}; S.hl[`${lesson}/${id}`] = { del: true, t: now }; }

export const sectionMarksOf = (S, lesson) => Object.entries(S?.secmarks || {}).filter(([k, t]) => k.startsWith(`${lesson}/`) && t > 0).map(([k, t]) => ({ sec: k.slice(lesson.length + 1), t })).sort((a, b) => a.t - b.t);
export const sectionMarked = (S, lesson, sec) => (S?.secmarks?.[`${lesson}/${sec}`] || 0) > 0;
export function markSection(S, lesson, sec, on, now = Date.now()) { S.secmarks ||= {}; S.secmarks[`${lesson}/${sec}`] = on ? now : -now; }

/** the newer of two records of the same thing (a highlight or its removal) */
export const newer = (x, y) => ((y?.t || 0) > (x?.t || 0) ? y : x);
/**
 * The highlight record as kept. A removal is kept for good (a few bytes each): a device that's been offline for months
 * must still see it, or its old copy would bring the highlight back. Only empty entries are dropped.
 */
export function trimHighlights(hl = {}) {
  return Object.fromEntries(Object.entries(hl).filter(([, v]) => v && typeof v === "object"));
}
