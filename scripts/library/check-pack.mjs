// Check a pack of library sets before importing it: node scripts/library/check-pack.mjs pack.json [more.json …]
// Runs the same checks the Classes screen runs (kit/data/quiz-quality.js). Exit code 1 if anything blocks the import.
import { readFile } from "node:fs/promises";
import { checkPack, blocking } from "../../kit/data/quiz-quality.js";

let bad = 0;
for (const f of process.argv.slice(2)) {
  let items; try { items = JSON.parse(await readFile(f, "utf8")); } catch (e) { console.log(`${f}: not valid JSON (${e.message})`); bad++; continue; }
  const ps = checkPack(Array.isArray(items) ? items : [items]);
  for (const p of ps) console.log(`${f}${p.item ? ` set ${p.item}` : ""}: ${p.level === "block" ? "FIX" : "check"}: ${p.text}`);
  if (blocking(ps).length) bad++; else console.log(`${f}: ok to import (${Array.isArray(items) ? items.length : 1} set${items.length === 1 ? "" : "s"})`);
}
process.exit(bad ? 1 : 0);
