// Which pictures each lesson shows: kit/diagrams/lessons.json, { course: { lessonId: [diagramId, …] } }. Only
// diagrams of things (a cell, a leaf section, apparatus, a field…), not graphs or flow charts: PICTURES below.
// Read by the specification page (kit/ui/pathways.js) to put a picture on a topic's tile without loading every
// lesson's notes. A lesson is a "## <title>" section of a unit's notes file (kit/courses/<course>/notes/uNN.js); its id
// is the one kit/courses/<course>/ids.js gives that title in that unit, and its diagrams are its "D: <id>" lines. Only diagrams in the manifest that haven't
// failed their checks, and whose SVGs exist, are listed.
//   node scripts/diagrams/lesson-index.mjs           write the index
//   node scripts/diagrams/lesson-index.mjs --check   fail if it's out of date
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));

// renderers that draw the thing itself; graphs, flow charts, trees, crosses and tables are left out
export const PICTURES = new Set([
  "cellmap", "section", "tract", "membrane", "sarcomere", "tonicity", "bilayer", "envelope", "axoneme", "germlayers", "fertilisation",
  "cleavage", "filaments", "biocycle", "ploidy", "inducedfit", "karyotype", "motors", "breakdown",
  "particles", "apparatus", "atom", "lattice", "vsepr", "orbitals", "titration", "cell", "dotcross", "lobes",
  "wave", "refraction", "rays", "field", "circuit", "nuclear", "free-body", "motion",
]);
const norm = (t) => t.trim().toLowerCase().replace(/\s+/g, " ");
export async function buildIndex() {
  const manifest = JSON.parse(readFileSync(`${ROOT}kit/diagrams/manifest.json`, "utf8"));
  const ok = (id) => manifest[id] && manifest[id].status !== "failed" && PICTURES.has(manifest[id].renderer) && existsSync(`${ROOT}kit/diagrams/svg/${id}.wide.svg`);
  const out = {};
  for (const course of readdirSync(`${ROOT}kit/courses`).sort()) {
    const dir = `${ROOT}kit/courses/${course}/notes`;
    if (!existsSync(dir) || !existsSync(`${ROOT}kit/courses/${course}/ids.js`)) continue;
    const { IDS = {} } = await import(`${ROOT}kit/courses/${course}/ids.js`);
    const idOf = new Map(Object.entries(IDS).map(([id, t]) => [`${id.split("-")[0]}|${norm(t)}`, id]));
    for (const f of readdirSync(dir).filter((x) => /^u\d+\.js$/.test(x)).sort()) {
      const unit = f.replace(/\.js$/, ""), text = readFileSync(`${dir}/${f}`, "utf8");
      for (const sec of text.split(/^## /m).slice(1)) {
        const id = idOf.get(`${unit}|${norm(sec.split("\n")[0])}`), ids = [...sec.matchAll(/^D:\s*([a-z0-9-]+)\s*$/gm)].map((m) => m[1]).filter(ok);
        if (id && ids.length) (out[course] ||= {})[id] = [...new Set(ids)];
      }
    }
  }
  return out;
}

const FILE = `${ROOT}kit/diagrams/lessons.json`;
/** rewrite the index (scripts/diagrams/build.mjs calls this after the manifest changes) */
export async function writeIndex() { const json = `${JSON.stringify(await buildIndex())}\n`; writeFileSync(FILE, json); return json; }

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = FILE, json = `${JSON.stringify(await buildIndex())}\n`;
  if (process.argv.includes("--check")) {
    if (!existsSync(file) || readFileSync(file, "utf8") !== json) { console.error("kit/diagrams/lessons.json is out of date: run node scripts/diagrams/lesson-index.mjs"); process.exit(1); }
    console.log("kit/diagrams/lessons.json is up to date");
  } else { writeFileSync(file, json); console.log(`wrote kit/diagrams/lessons.json (${json.length} bytes)`); }
}
