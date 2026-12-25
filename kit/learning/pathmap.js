// Study path: a deck's topics as a winding trail of nodes (done, current, next), and the decks as tracks with a stage count.
// Built only from the learner's own cards and the mastery profiles already computed; nothing is locked, every node opens.
// Tested in Node (tests/pathmap.test.mjs).
export const DONE_AT = 0.8;
const pct = (x) => Math.round(Math.max(0, Math.min(1, x || 0)) * 100);

/** topics of one deck in the order their cards were made, with a state each */
export function nodesOf(profiles = [], cards = [], docId) {
  const order = []; for (const c of cards) if (c.document_id === docId && !c.suspended) { const t = c.topic || "Cards"; if (!order.includes(t)) order.push(t); }
  const by = new Map(profiles.filter((p) => p.documentId === docId).map((p) => [p.topic, p]));
  let current = -1;
  const nodes = order.map((topic, i) => { const p = by.get(topic), mastery = p?.mastery || 0, done = mastery >= DONE_AT; if (!done && current < 0) current = i; return { topic, key: p?.key || `${docId}|${topic}`, mastery, pct: pct(mastery), cards: p?.cards ?? 0, done }; });
  return { nodes: nodes.map((n, i) => ({ ...n, state: n.done ? "done" : i === current ? "current" : "next" })), current, done: nodes.filter((n) => n.done).length, total: nodes.length };
}
/** each deck as a track: stages done out of stages, and the average mastery */
export function tracksOf(profiles = [], cards = [], docs = []) {
  return docs.map((d) => { const n = nodesOf(profiles, cards, d.id); return { id: d.id, title: d.title, done: n.done, total: n.total, pct: n.total ? Math.round(n.nodes.reduce((a, x) => a + x.pct, 0) / n.total) : 0 }; }).filter((t) => t.total).sort((a, b) => (b.done < b.total) - (a.done < a.total) || b.pct - a.pct);
}
/** x position (0..1) of node i on a winding trail */
export const swing = (i) => [0.5, 0.78, 0.5, 0.22][i % 4];
