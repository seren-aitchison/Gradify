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

// ---------- reading a finished map (the editor's status line, find, collapse, study tools) ----------
/** How big a map is: ideas (without the centre), branches off the centre, and how deep it goes. Pure. */
export function statsOf(root) {
  let ideas = 0, depth = 0;
  const walk = (n, d) => { if (d > 0) ideas++; depth = Math.max(depth, d); (n.children || []).forEach((c) => walk(c, d + 1)); };
  walk(root || { children: [] }, 0);
  return { ideas, branches: (root?.children || []).length, depth };
}
/** The ids of ideas whose words (or note) contain every word of `q`, in map order. Pure. */
export function findIdeas(root, q) {
  const ws = String(q || "").toLowerCase().split(/\s+/).filter(Boolean), out = [];
  if (!ws.length) return out;
  const walk = (n, d) => { const t = `${n.topic || ""} ${n.note || ""}`.toLowerCase(); if (d > 0 && ws.every((w) => t.includes(w))) out.push(n.id); (n.children || []).forEach((c) => walk(c, d + 1)); };
  walk(root, 0);
  return out;
}
/** Fold (or unfold) every idea at depth `from` or deeper that has sub-ideas (1 = the branches themselves, so folding shows only branches). Mutates; returns how many changed. */
export function setExpanded(root, from, on) {
  let n = 0;
  const walk = (x, d) => { if (d >= from && (x.children || []).length && (x.expanded !== false) === !on) { x.expanded = on; n++; } (x.children || []).forEach((c) => walk(c, d + 1)); };
  walk(root, 0);
  return n;
}
const flat = (s) => String(s || "").replace(/\s+/g, " ").replace(/\s*(>>|::)\s*/g, " ").trim();
/** Flashcard lines from a map: an idea with sub-ideas becomes "idea >> a; b; c", a leaf with a note becomes "idea :: note". Pure. */
export function cardLines(root) {
  const out = [];
  const walk = (n, trail) => {
    const kids = (n.children || []).filter((c) => flat(c.topic));
    if (trail.length && kids.length) out.push(`${`${flat(trail[trail.length - 1])}: `}${flat(n.topic)} >> ${kids.map((c) => flat(c.topic)).join("; ")}`);
    else if (trail.length && n.note && flat(n.note) !== flat(n.topic)) out.push(`${flat(n.topic)} :: ${flat(n.note)}`);
    if (!trail.length && kids.length) out.push(`${flat(n.topic)}: the main branches >> ${kids.map((c) => flat(c.topic)).join("; ")}`);
    kids.forEach((c) => walk(c, [...trail, n.topic]));
  };
  walk(root, []);
  return out;
}
/** Starter shapes for an empty map: branches ready to add. */
export const STARTERS = {
  topic: { name: "A topic and its parts", branches: ["Definition", "Key terms", "How it works", "Examples", "Common mistakes"] },
  compare: { name: "Compare two things", branches: [{ t: "Thing A", c: ["What it is", "Strengths", "Weaknesses"] }, { t: "Thing B", c: ["What it is", "Strengths", "Weaknesses"] }, { t: "Similarities", c: [] }, { t: "Differences", c: [] }] },
  cause: { name: "Causes and effects", branches: [{ t: "Causes", c: ["Cause 1", "Cause 2", "Cause 3"] }, { t: "The event", c: [] }, { t: "Effects", c: ["Short term", "Long term"] }] },
};
export function starterBranches(kind) {
  const s = STARTERS[kind]; if (!s) return [];
  return s.branches.map((b) => (typeof b === "string" ? node(b) : node(b.t, b.c.map((x) => node(x)))));
}
