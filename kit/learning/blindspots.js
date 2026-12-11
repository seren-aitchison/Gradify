// Blind spots: what a learner got wrong, turned into something they can use.
//
//   missCard        a missed question as a 10-second flashcard: the question, the answer, and the exam trap behind it
//                   (the lesson's own "Common mistake" line that shares the most words with it, else the question's
//                   explanation). Nothing is invented: every word comes from the question or the lesson.
//   REASONS         four one-tap "why it tricked me" tags, and reasonPattern(), which names one only once it repeats
//   blindWords      the words of a lesson's missed questions and overdue cards
//   blindSpots      the nodes of a mind map those words point at, strongest match first, capped so a map never turns
//                   into a wall of tint
//
// Pure, so Node can test it (tests/blindspots.test.mjs). The records live in the course's own progress (S.miss), on
// the device and, signed in, in the learner's course_progress row: no new table.
import { plain, keyWords } from "../maps/build.js";

export const REASONS = [
  ["misread", "Misread prompt"],
  ["slip", "Rule/formula slip"],
  ["trap", "Trap option"],
  ["forgot", "Forgot detail"],
];
const LABEL = Object.fromEntries(REASONS);
const TIP = {
  misread: "Underline what the question asks before you answer.",
  slip: "Write the rule or formula out before you use it.",
  trap: "Rule out each option on purpose before you pick one.",
  forgot: "These go into your cards, so the details come back.",
};

const clip = (s, n) => { const t = plain(s); return t.length <= n ? t : `${t.slice(0, n - 1).replace(/\s+\S*$/, "")}…`; };

/** The lesson's "Common mistake" line closest to a question, or null. pits: the lesson's pitfall lines. */
export function trapFor(text, pits = []) {
  const want = new Set(keyWords(text));
  if (!want.size) return null;
  let best = null, score = 0;
  for (const p of pits) {
    const n = keyWords(p).filter((w) => want.has(w)).length;
    if (n > score) { best = p; score = n; }
  }
  return best ? plain(best) : null;
}

/**
 * A missed question as a 10-second card.
 * @param {{ q: string, answer: string, why?: string, pits?: string[] }} x
 * The back is the answer alone, so a typed answer is graded against it; the trap rides alongside.
 * @returns {{ f: string, b: string, t: string|null }}
 */
export function missCard({ q, answer, why = "", pits = [] }) {
  const t = trapFor(`${q} ${answer}`, pits) || (why ? clip(why, 160) : null);
  return { f: clip(q, 180), b: clip(answer, 160), t };
}

/** The saved cards among the miss records, as review cards: { id, lesson, front, back, trap, mine: true }. */
export function missCards(miss = {}) {
  return Object.entries(miss).filter(([, m]) => m?.card?.f).map(([key, m]) => ({ id: `miss:${key}`, lesson: m.l, front: m.card.f, back: m.card.b, trap: m.card.t || null, mine: true }));
}

/**
 * The reason that keeps coming up, once it has come up at least twice and more than any other.
 * @returns {{ id: string, label: string, n: number, of: number, line: string }|null}
 */
export function reasonPattern(miss = {}) {
  const tags = Object.values(miss).map((m) => m?.why).filter((w) => LABEL[w]);
  if (tags.length < 2) return null;
  const n = {}; for (const w of tags) n[w] = (n[w] || 0) + 1;
  const [[id, top], second] = Object.entries(n).sort((a, b) => b[1] - a[1]);
  if (top < 2 || (second && second[1] === top)) return null;
  return { id, label: LABEL[id], n: top, of: tags.length, line: `${LABEL[id]} keeps coming up (${top} of ${tags.length}). ${TIP[id]}` };
}

/** The words a lesson's blind spots are made of: its missed questions (still missed) and its overdue cards. */
export function blindWords({ misses = [], cards = [] } = {}) {
  const w = new Set();
  for (const m of misses) for (const x of keyWords(`${m.q || ""} ${m.answer || ""}`)) w.add(x);
  for (const c of cards) for (const x of keyWords(`${c.front || c[0] || ""} ${c.back || c[1] || ""}`)) w.add(x);
  return w;
}

/**
 * The nodes of one map (kit/maps/build.js) that the words point at: a node needs two shared words, or one when it
 * only has one or two of its own (a term). Strongest first, at most `max`. Groups, sections, gaps and the root are left
 * alone: a tint means "this idea", not "this branch".
 * @returns {string[]} node ids
 */
export function blindSpots(map, words, { max = 8 } = {}) {
  if (!map?.root || !words?.size) return [];
  const skip = new Set(["root", "group", "section", "gap", "limit", "lab"]);
  const hits = [];
  const walk = (n) => {
    if (!skip.has(n.kind)) {
      const own = keyWords(`${n.topic} ${n.detail || ""}`), shared = own.filter((x) => words.has(x)).length;
      if (shared >= 2 || (shared === 1 && own.length <= 2)) hits.push({ id: n.id, s: shared / Math.max(own.length, 1) + shared });
    }
    for (const k of n.children || []) walk(k);
  };
  walk(map.root);
  return hits.sort((a, b) => b.s - a.s).slice(0, max).map((h) => h.id);
}

/**
 * A tight drill set: the questions still missed (not yet answered right since), those tagged `reason` when one is
 * given, newest first, at most `limit`. Keys only; the course looks the questions up in its notes.
 * @returns {string[]}
 */
export function drillKeys(miss = {}, reason = null, { limit = 5 } = {}) {
  return Object.entries(miss)
    .filter(([, m]) => m && !m.fixed && (!reason || m.why === reason))
    .sort((a, b) => (b[1].at || 0) - (a[1].at || 0))
    .slice(0, limit).map(([k]) => k);
}

/** The label of a reason id, or null. */
export const reasonLabel = (id) => LABEL[id] || null;
