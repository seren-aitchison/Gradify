// The Learn swipe feed (strategy minutes, "a feed that ends"): short items from course lessons or the learner's own
// checked packs, one at a time, and a clear end after 10 items or 5 minutes. Pure: no DOM.
//   course questions are auto-marked: each answer is a course attempt (context "review"), so it counts as assessed
//   own pack cards are self-rated: they count as self-reported, as every flashcard does (kit/wallet/grade.js)
//   a wrong answer opens "go deeper" sideways: the explanation and the lesson's summary, then one question to confirm
export const ENDPOINT = { items: 10, minutes: 5 };

/** Questions from parsed lessons (kit/course/notes.js parseNotes). */
export function lessonItems(lessons, { slug, unit } = {}) {
  const out = [];
  lessons.forEach((L, li) => (L.mcq || []).forEach((m) => {
    if (!m?.Q || !m.right) return;
    out.push({ kind: "q", key: m.id, Q: m.Q, q: m.q, right: m.right, wrong: m.wrong || [], why: m.why || "", d: m.d || 1, slug, unit, lesson: li, lessonTitle: L.title || "", summary: Array.isArray(L.summary) ? L.summary : L.summary ? [L.summary] : [] });
  }));
  return out;
}

/** The learner's own cards, only from packs where the checker grounded most cards (checked packs). */
export function packItems(cards, { checkedShare = 0.6 } = {}) {
  const by = new Map();
  for (const c of cards) { if (!c.front || !c.back) continue; (by.get(c.document_id) || by.set(c.document_id, []).get(c.document_id)).push(c); }
  const out = [];
  for (const list of by.values()) {
    if (list.filter((c) => c.grounded === "yes").length / list.length < checkedShare) continue;
    for (const c of list) out.push({ kind: "card", key: `card:${c.id}`, id: c.id, documentId: c.document_id, front: c.front, back: c.back, topic: c.topic || "" });
  }
  return out;
}

// a seeded shuffle, so a test (or a retry) gets the same order
function shuffle(list, seed = 1) {
  const a = [...list]; let s = seed >>> 0 || 1;
  for (let i = a.length - 1; i > 0; i--) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/**
 * The deck: up to `n` items, ones not yet answered right first, easier before harder, one per lesson before repeats.
 * @param items lessonItems or packItems
 * @param right Set of keys answered right before (from attempts)
 */
export function buildDeck(items, { right = new Set(), n = ENDPOINT.items, seed = Date.now() } = {}) {
  const fresh = shuffle(items.filter((i) => !right.has(i.key)), seed), known = shuffle(items.filter((i) => right.has(i.key)), seed + 1);
  // within each group, one per lesson before repeats
  const spread = (list) => { const seen = new Set(), first = [], rest = []; for (const i of list) { const k = `${i.unit}:${i.lesson ?? i.documentId}`; (seen.has(k) ? rest : first).push(i); seen.add(k); } return [...first, ...rest]; };
  return [...spread(fresh), ...spread(known)].slice(0, n).sort((a, b) => (a.d || 1) - (b.d || 1));
}

/** One question from the same lesson to confirm after going deeper (not the one just missed, not one in the deck). */
export function confirmFor(item, items, deck = []) {
  if (item.kind !== "q") return null;
  const used = new Set(deck.map((d) => d.key));
  return items.find((i) => i.kind === "q" && i.unit === item.unit && i.lesson === item.lesson && i.key !== item.key && !used.has(i.key)) || null;
}

/** Options for a question, in a stable shuffled order. */
export const optionsOf = (item, seed = 7) => shuffle([item.right, ...item.wrong], seed + item.key.length);

/** Whether the feed has reached its end. */
export const atEnd = ({ done = 0, startedAt = Date.now() } = {}, now = Date.now()) => done >= ENDPOINT.items || now - startedAt >= ENDPOINT.minutes * 6e4;

/** What the end screen says. results: [{ kind, correct?, rating?, deeper? }] */
export function swipeSummary(results) {
  const qs = results.filter((r) => r.kind === "q"), right = qs.filter((r) => r.correct).length, deeper = results.filter((r) => r.deeper).length;
  const cards = results.filter((r) => r.kind === "card"), knew = cards.filter((r) => r.rating === "knew").length;
  const parts = [];
  if (qs.length) parts.push(`${right} of ${qs.length} questions right`);
  if (cards.length) parts.push(`${knew} of ${cards.length} cards known`);
  if (deeper) parts.push(`${deeper} looked at more closely`);
  return { items: results.length, right, questions: qs.length, deeper, line: parts.length ? `${parts.join(", ")}.` : "Nothing answered this time.", drill: qs.length - right + (cards.length - knew) > 0 };
}
