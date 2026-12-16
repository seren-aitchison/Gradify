// A small index of the checked diagrams (every one that did not fail its checks, as lessons show them) (kit/diagrams/manifest.json is 3.6 MB), so Visualise can foreshadow
// a simulation with the diagram that shows the same idea. Writes kit/visuals/diagrams.json: [id, title, lesson, course, alt, labels].
// Run: node scripts/diagram-index.mjs
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const m = JSON.parse(readFileSync(new URL("../kit/diagrams/manifest.json", import.meta.url), "utf8"));
// how many labels the wide picture has: a card is small, so only pictures with few labels read as a foreshadowing
const texts = (id) => { const f = new URL(`../kit/diagrams/svg/${id}.wide.svg`, import.meta.url); return existsSync(f) ? (readFileSync(f, "utf8").match(/<text/g) || []).length : 99; };
const rows = Object.entries(m).filter(([, d]) => d.status && d.status !== "failed").map(([id, d]) => [id, d.title, d.lesson || "", d.course || "", String(d.alt || "").slice(0, 160), texts(id)]);
writeFileSync(new URL("../kit/visuals/diagrams.json", import.meta.url), JSON.stringify(rows));
console.log(`${rows.length} diagrams indexed`);
