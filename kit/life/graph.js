// Gradify Life: the personal knowledge graph (docs/product/LIFEOS.md, "Knowledge graph").
//
// Every record is a node and every link an edge. layout() places them with a small force simulation seeded by area,
// so the same graph draws the same way every time, and records in the same area sit together. suggestLinks() finds
// connections the learner hasn't made: records that share a tag, a place or a person's name in their text.
// Pure (tests/life.test.mjs).
import { DOMAIN_IDS } from "./domains.js";

export function graphOf(records, { limit = 160 } = {}) {
  const live = records.filter((r) => !r.archived);
  const linked = new Set(live.flatMap((r) => r.links.map((l) => l.to)).concat(live.filter((r) => r.links.length).map((r) => r.id)));
  const nodes = [...live.filter((r) => linked.has(r.id)), ...live.filter((r) => !linked.has(r.id) && ["goal", "project", "person", "trip", "season", "vision"].includes(r.type))].slice(0, limit);
  const ids = new Set(nodes.map((n) => n.id));
  const edges = nodes.flatMap((r) => r.links.filter((l) => ids.has(l.to)).map((l) => ({ from: r.id, to: l.to, rel: l.rel })));
  return { nodes, edges };
}

/** deterministic positions in a w × h box: { [id]: { x, y } } */
export function layout({ nodes, edges }, { w = 800, h = 520, steps = 220 } = {}) {
  const pos = {}, n = nodes.length || 1;
  nodes.forEach((r, i) => {
    const a = (DOMAIN_IDS.indexOf(r.domain) / DOMAIN_IDS.length) * Math.PI * 2 + i * 0.37;
    const rad = Math.min(w, h) * (0.2 + 0.22 * ((i * 7) % 10) / 10);
    pos[r.id] = { x: w / 2 + Math.cos(a) * rad, y: h / 2 + Math.sin(a) * rad };
  });
  const k = Math.sqrt((w * h) / n) * 0.55;
  for (let s = 0; s < steps; s++) {
    const temp = (1 - s / steps) * 18, disp = Object.fromEntries(nodes.map((r) => [r.id, { x: 0, y: 0 }]));
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = pos[nodes[i].id], b = pos[nodes[j].id], dx = a.x - b.x, dy = a.y - b.y, d = Math.max(1, Math.hypot(dx, dy)), f = (k * k) / d;
      disp[nodes[i].id].x += (dx / d) * f; disp[nodes[i].id].y += (dy / d) * f; disp[nodes[j].id].x -= (dx / d) * f; disp[nodes[j].id].y -= (dy / d) * f;
    }
    for (const e of edges) {
      const a = pos[e.from], b = pos[e.to]; if (!a || !b) continue;
      const dx = a.x - b.x, dy = a.y - b.y, d = Math.max(1, Math.hypot(dx, dy)), f = (d * d) / k;
      disp[e.from].x -= (dx / d) * f; disp[e.from].y -= (dy / d) * f; disp[e.to].x += (dx / d) * f; disp[e.to].y += (dy / d) * f;
    }
    for (const r of nodes) {
      const d = disp[r.id], m = Math.max(1, Math.hypot(d.x, d.y)), p = pos[r.id];
      p.x = Math.max(24, Math.min(w - 24, p.x + (d.x / m) * Math.min(m, temp) + (w / 2 - p.x) * 0.002));
      p.y = Math.max(24, Math.min(h - 24, p.y + (d.y / m) * Math.min(m, temp) + (h / 2 - p.y) * 0.002));
    }
  }
  for (const p of Object.values(pos)) { p.x = Math.round(p.x); p.y = Math.round(p.y); }
  return pos;
}

/** links the learner might want: [{ from, to, because }], strongest first, never ones that already exist */
export function suggestLinks(records, { limit = 8 } = {}) {
  const live = records.filter((r) => !r.archived), out = [];
  const has = (a, b) => a.links.some((l) => l.to === b.id) || b.links.some((l) => l.to === a.id);
  const people = live.filter((r) => r.type === "person");
  for (const p of people) {
    const first = p.title.split(" ")[0]; if (first.length < 3) continue;
    const re = new RegExp(`\\b${first.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    for (const r of live) { if (r !== p && !has(r, p) && re.test(`${r.title} ${r.notes}`)) out.push({ from: r.id, to: p.id, rel: "with", because: `mentions ${first}` }); if (out.length >= limit) return out; }
  }
  for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
    const a = live[i], b = live[j]; if (has(a, b)) continue;
    const tag = a.tags.find((x) => b.tags.includes(x));
    if (tag) out.push({ from: a.id, to: b.id, rel: "linked", because: `both tagged #${tag}` });
    else if (a.place && a.place === b.place) out.push({ from: a.id, to: b.id, rel: "linked", because: `both at ${a.place}` });
    if (out.length >= limit) return out;
  }
  return out.slice(0, limit);
}
