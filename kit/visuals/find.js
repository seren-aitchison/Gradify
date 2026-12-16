// Matching a request for a visual to what Gradify already has (kit/api/v1/visuals.json, scripts/visual-index.mjs).
const words = (...s) => [...new Set(s.join(" ").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]+/g, " ").split(" ").filter((w) => w.length > 2))];
export { words };
/** A word without a plural or "-ing" ending, so "lungs" finds "lung" and "enzymes" finds "enzyme". Pure. */
export const stem = (w) => String(w).replace(/ies$/, "y").replace(/([sxz]|[cs]h)es$/, "$1").replace(/([^s])s$/, "$1");
const hit = (k, w) => k === w || k.startsWith(w) || (w.length > 4 && w.startsWith(k)) || stem(k) === stem(w);
/** Visuals matching a query, best first: every query word must match a key (whole, start of word, or its singular/plural). Pure. */
const ALIASES = { dna: "double helix", ecg: "cardiac cycle", neuron: "action potential", nerve: "action potential", genetics: "punnett", inheritance: "punnett", co2: "carbon dioxide", h2o: "water", engine: "piston", brain: "cerebrum" };
function core(index, q, limit, kind) {
  const qs = words(q); if (!qs.length) return [];
  const rank = { molecule: 3, procedural: 3, model: 2, interactive: 2 }, name = qs.join(" ");
  return index.filter((v) => (!kind || v.kind === kind) && qs.every((w) => v.keys.some((k) => hit(k, w))))
    .map((v) => { const t = words(v.title); return { v, s: qs.reduce((a, w) => a + (v.keys.includes(w) ? 2 : 1), 0) + (t.some((x) => qs.includes(x)) ? 3 : 0) + (t.join(" ") === name || stem(t.join(" ")) === stem(name) ? 6 : t.join(" ").startsWith(name) ? 2 : 0) + rank[v.kind] / 10 }; })
    .sort((a, b) => b.s - a.s).slice(0, limit).map((x) => x.v);
}
export function findVisuals(index, q, limit = 20, kind = "") {
  const name = words(q).join(" "), alias = ALIASES[name];
  const own = core(index, q, limit, kind);
  if (!alias || alias === name) return own;
  const first = core(index, alias, limit, kind), seen = new Set(first);
  return [...first, ...own.filter((v) => !seen.has(v))].slice(0, limit);
}
const distance = (a, b) => {
  if (Math.abs(a.length - b.length) > 3) return 9;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
};
/** The query with misspelt words put right from the words the visuals use ("benzine" → "benzene"), or null if nothing changed or nothing fits. Pure. */
export function correctQuery(index, q) {
  const qs = words(q); if (!qs.length) return null;
  const vocab = new Map(); for (const v of index) for (const k of [...v.keys, ...words(v.title)]) if (k.length > 3) vocab.set(k, (vocab.get(k) || 0) + 1);
  let changed = false;
  const fixed = qs.map((w) => {
    if (w.length < 4 || [...vocab.keys()].some((k) => hit(k, w))) return w;
    const max = w.length > 7 ? 2 : 1; let best = null;
    for (const [k, n] of vocab) { const d = distance(w, k); if (d <= max && (!best || d < best.d || (d === best.d && n > best.n))) best = { k, d, n }; }
    if (best) { changed = true; return best.k; }
    return w;
  });
  const out = fixed.join(" ");
  return changed && findVisuals(index, out, 1).length ? out : null;
}
/** How many of these visuals there are of each kind. Pure. */
export const kindCounts = (list) => list.reduce((a, v) => ({ ...a, [v.kind]: (a[v.kind] || 0) + 1 }), {});
/** What to show under a visual's title: where it comes from, and what it does. Pure. */
export function cardMeta(v) {
  const p = String(v.sub || "").split(" · ");
  if (v.kind === "interactive") return { from: [p[0], p[1]].filter(Boolean).join(" · "), what: p.slice(2).join(" · ") };
  if (v.kind === "model") return { from: p[1] || "", what: p[0] || "" };
  return { from: "", what: v.sub || "" };
}
