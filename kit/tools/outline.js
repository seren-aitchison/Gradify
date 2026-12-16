// Notes or an outline into branches for the mind map creator: the reverse of its Markdown export. Pure, so Node tests it
// (tests/tools-more.test.mjs).
//   - An outline (Markdown "#" headings, "-" or "*" bullets, or lines indented under each other) keeps its own shape.
//   - Anything else (sentences, "term: definition" lines) goes through Gradify's notes reader (kit/tools/convert.js):
//     a branch per topic, a bubble per fact.
import { packOf, mapOf } from "./convert.js";

const tidy = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const clip = (s, n) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, "")}…`);
let n = 0;
const nid = () => `o${Date.now().toString(36)}${(n++).toString(36)}`;
const node = (topic, children = []) => ({ id: nid(), topic, children });

/** Is this text an outline (a shape worth keeping) rather than running notes? */
export function isOutline(text) {
  const lines = String(text ?? "").split("\n").filter((l) => l.trim());
  if (lines.length < 2) return false;
  const marked = lines.filter((l) => /^\s*(#{1,6}\s|[-*•+]\s|\d{1,2}[.)]\s)/.test(l) || /^(\s{2,}|\t)\S/.test(l)).length;
  return marked >= lines.length * 0.6 && lines.some((l) => /^(\s{2,}|\t)\S|^\s*#{2,6}\s/.test(l) || /^\s*[-*•+]\s/.test(l));
}

/**
 * Branches from text. An outline's depth is its indentation (two spaces or a tab a level) or its heading level.
 * @returns {{ id: string, topic: string, children: object[] }[]}  top-level branches, ready to add to a map
 */
export function branchesOf(text) {
  text = String(text ?? "").replace(/\r\n?/g, "\n").replace(/\t/g, "  ");
  if (!isOutline(text)) {
    const p = packOf(text, "Notes");
    return p.topics.length ? (mapOf(p).children || []).map(function rid(c) { return { ...c, id: nid(), children: (c.children || []).map(rid) }; }) : [];
  }
  const root = node("root"), stack = [{ d: -1, n: root }];
  let under = -1;   // the depth of the last heading: bullets sit one level below it
  for (const raw of text.split("\n")) {
    if (!raw.trim()) continue;
    const h = raw.match(/^\s*(#{1,6})\s+(.*)$/);
    let depth, body;
    if (h) { depth = under = h[1].length - 1; body = h[2]; }
    else { const m = raw.match(/^(\s*)(?:[-*•+]|\d{1,2}[.)])?\s*(.*)$/); depth = under + 1 + Math.floor(m[1].length / 2); body = m[2]; }
    body = tidy(body);
    if (!body) continue;
    while (stack.length > 1 && stack[stack.length - 1].d >= depth) stack.pop();
    // "Term: a long definition" keeps the term as the idea and the definition under it
    const kv = body.match(/^(.{2,40}?):\s+(.{40,})$/);
    const item = kv ? node(clip(kv[1], 60), [node(clip(kv[2], 120))]) : node(clip(body, 120));
    stack[stack.length - 1].n.children.push(item);
    stack.push({ d: depth, n: item });
  }
  // a single "# Title" over everything is the map's own title, not a branch
  return root.children.length === 1 && root.children[0].children.length > 1 && /^#\s/.test(text.trim()) ? root.children[0].children : root.children;
}

/** How many ideas a set of branches holds (so the button can say "Add 12 ideas"). */
export const countIdeas = (bs) => bs.reduce((a, b) => a + 1 + countIdeas(b.children || []), 0);
