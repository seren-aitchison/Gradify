// The mind map creator's tree, as pure functions, so the outline, the importer and Node tests share one set of rules.
// A node: { id, topic, children, kind?, note?, source?, dg?, image?, expanded? } (Mind Elixir's node shape, with
// Gradify's own fields kept alongside).

export const LENSES = [
  { key: "all", name: "All" },
  { key: "topic", name: "Overview" },
  { key: "process", name: "Process", kinds: ["step", "cause", "mechanism", "formula", "equation", "safety"] },
  { key: "concepts", name: "Concepts", kinds: ["term", "concept", "principle", "key", "formula", "equation", "compare", "diagram"] },
  { key: "apply", name: "Examples", kinds: ["example", "case", "drug", "law", "lab"] },
  { key: "exam", name: "Exam", kinds: ["key", "mistake", "pitfall", "objective", "question", "term", "summary", "card"] },
];

export function walk(node, f, parent = null, depth = 0) {
  f(node, parent, depth);
  (node.children || []).forEach((c) => walk(c, f, node, depth + 1));
}
export function find(root, id) {
  let hit = null;
  walk(root, (node, parent, depth) => { if (!hit && node.id === id) hit = { node, parent, depth }; });
  return hit;
}
export const count = (root) => { let n = -1; walk(root, () => n++); return n; };
/** The nodes from the root down to `id`, both ends included. */
export function path(root, id) {
  if (root.id === id) return [root];
  for (const c of root.children || []) { const p = path(c, id); if (p.length) return [root, ...p]; }
  return [];
}

export function addChild(root, id, node) {
  const hit = find(root, id);
  if (!hit) return null;
  (hit.node.children ||= []).push(node);
  hit.node.expanded = true;
  return node;
}
export function addSibling(root, id, node) {
  const hit = find(root, id);
  if (!hit) return null;
  if (!hit.parent) return addChild(root, id, node);
  hit.parent.children.splice(hit.parent.children.indexOf(hit.node) + 1, 0, node);
  return node;
}
/** One level deeper: under the sibling above. */
export function indent(root, id) {
  const hit = find(root, id);
  if (!hit?.parent) return false;
  const at = hit.parent.children.indexOf(hit.node);
  if (at < 1) return false;
  const above = hit.parent.children[at - 1];
  hit.parent.children.splice(at, 1);
  (above.children ||= []).push(hit.node);
  above.expanded = true;
  delete hit.node.direction;
  return true;
}
/** One level up: after its parent. A main branch stays where it is. */
export function outdent(root, id) {
  const hit = find(root, id);
  if (!hit?.parent) return false;
  const up = find(root, hit.parent.id);
  if (!up.parent) return false;
  hit.parent.children.splice(hit.parent.children.indexOf(hit.node), 1);
  up.parent.children.splice(up.parent.children.indexOf(hit.parent) + 1, 0, hit.node);
  return true;
}
export function remove(root, id) {
  const hit = find(root, id);
  if (!hit?.parent) return false;
  hit.parent.children.splice(hit.parent.children.indexOf(hit.node), 1);
  return true;
}

/** The ids a lens shows: every match and the branches leading to it. null means everything. */
export function lensIds(root, key) {
  const lens = LENSES.find((l) => l.key === key);
  if (!lens || key === "all") return null;
  const keep = new Set([root.id]);
  const visit = (node, depth) => {
    // Overview is the shape of the map: its main branches and their headings
    let on = key === "topic" ? depth <= 2 : lens.kinds.includes(node.kind);
    for (const c of node.children || []) if (visit(c, depth + 1)) on = true;
    if (on) keep.add(node.id);
    return on;
  };
  (root.children || []).forEach((c) => visit(c, 1));
  return keep;
}

/** Big maps start folded below their second level, so an older phone only draws what's in view. */
export function deepBranches(root, limit = 25) {
  const out = new Set();
  if (count(root) <= limit) return out;
  walk(root, (node, _, depth) => { if (depth >= 2 && node.children?.length) out.add(node.id); });
  return out;
}

/** Which lessons the map draws on: key → source. */
export function sources(root) {
  const out = new Map();
  walk(root, (n) => { if (n.source?.lesson) out.set(`${n.source.slug}/${n.source.lesson}`, n.source); });
  return out;
}
