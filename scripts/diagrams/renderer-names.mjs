// Prints every diagram renderer's name as a JSON array, loading the subject renderer modules exactly as
// scripts/diagrams/build.mjs does. scripts/diagrams/specwriter.py runs it once per batch to refuse a spec whose
// renderer isn't one of these (most often a chart call missing its renderer, so the title landed in that slot).
//   node scripts/diagrams/renderer-names.mjs
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { RENDERERS } from "../../kit/diagrams/renderers.js";

const DIAGRAMS = new URL("../../kit/diagrams/", import.meta.url).pathname;
for (const f of readdirSync(DIAGRAMS).filter((f) => /^[a-z]+-renderers(-\d+)?\.js$/.test(f)).sort()) await import(join(DIAGRAMS, f));
console.log(JSON.stringify(Object.keys(RENDERERS).sort()));
