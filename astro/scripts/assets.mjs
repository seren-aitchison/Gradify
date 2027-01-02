// Copies the files the built pages point at (font, icon, diagrams, model picture) from the repository into dist, and
// fails if one is missing.
import { readdir, readFile, mkdir, copyFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname, repo = new URL("../../", import.meta.url).pathname;
const wanted = new Set(["/assets/fonts/Inter-Variable.woff2"]);
for (const f of await readdir(dist, { recursive: true })) {
  if (!/\.(html|css)$/.test(f)) continue;
  for (const m of (await readFile(join(dist, f), "utf8")).matchAll(/(?:src|srcset|href)="(\/(?:assets|kit)\/[^"#?\s]+\.[a-z0-9]+)"/g)) wanted.add(m[1]);
}
for (const path of wanted) { await mkdir(dirname(join(dist, path)), { recursive: true }); await copyFile(join(repo, path), join(dist, path)); }
console.log(`${wanted.size} assets copied`);
