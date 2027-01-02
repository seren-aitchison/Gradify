// The builders' bar check: node content/drafts/builders/check.mjs <lesson.txt> [--png <dir>]
// One lesson per file, in the notes format. Runs the engine's deterministic gates that need no spec index,
// then the bar taken from the exemplar (docs/LESSON-BAR.md). Exit 1 on any problem. --png saves each DIA: drawing.
import { readFileSync, mkdirSync } from "node:fs";
import { parseGate, qaGate, standardsGate, mathsDiagramGate, flashcardsOf, diagramsOf } from "../../../scripts/content/gates.mjs";
import { renderer } from "../../../scripts/knowledge/assemble.mjs";
import { legibility } from "../../../scripts/content/legible.mjs";

const [file, flag, dir] = process.argv.slice(2);
const text = readFileSync(file, "utf8").replace(/^(#(?!#)[^\n]*\n|\s*\n)+/, "");
// TIER: is added at publish, so the parser gate does not know it

const clean = text.replace(/^TIER:.*\n/m, "");
const render = await renderer(), legible = await legibility();
const out = [], p = parseGate(clean), L = p.lesson;
for (const g of [p, qaGate(L, text), standardsGate(L, text), await mathsDiagramGate(L, text, { render: (s) => render(s), legible })])
  for (const i of g.issues || []) out.push(`${g.gate} L${i.line ?? "-"}: ${i.note}`);
const count = (re) => (text.match(re) || []).length;
for (const [what, n, need] of [
  ["flashcards (Q:)", flashcardsOf(text).length, 10], ["drawn diagrams (D:/DIA:)", diagramsOf(text).drawn, 3],
  ["exam questions (EXAM)", count(/^EXAM\d/gm), 3], ["misconceptions (!:)", count(/^!:/gm), 5], ["hooks (HOOK:)", count(/^HOOK:/gm), 2],
  ["key terms (T:)", count(/^T:/gm), 8], ["summary lines (SUM:)", count(/^SUM:/gm), 5], ["key points (K:)", count(/^K:/gm), 4],
  ["quick questions (M/MS/NUM/SA)", count(/^(M|MS|NUM|SA|TF|SEQ|MATCH)\d?[#@:]/gm), 8],
]) if (n < need) out.push(`bar: ${n} ${what}; needs at least ${need}`);
if (flag === "--png") {
  mkdirSync(dir, { recursive: true });
  const { chromium } = await import("playwright"), b = await chromium.launch(), page = await b.newPage({ viewport: { width: 1000, height: 600 } });
  let n = 0;
  for (const d of L.blocks.filter((x) => x.t === "dia" && x.spec)) {
    const r = await render({ renderer: d.renderer, course: "content", ...d.spec });
    for (const [size, svg] of [["wide", r.wide], ["narrow", r.narrow]]) {
      await page.setContent(`<body style="margin:0;background:#fff;width:${size === "wide" ? 900 : 380}px">${svg}</body>`);
      await page.locator("svg").first().screenshot({ path: `${dir}/dia${n}-${size}.png` });
    }
    n++;
  }
  await b.close();
}
await legible.close();
console.log(out.length ? out.join("\n") : "PASS");
process.exit(out.length ? 1 : 0);
