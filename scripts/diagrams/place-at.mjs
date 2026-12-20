// Place a diagram in a lesson: node scripts/diagrams/place-at.mjs <placements.tsv>
// Each line: course <tab> lessonId <tab> diagramId <tab> anchor regex
// The D: line goes straight after the paragraph or list whose text first matches the anchor (case-insensitive), so
// the picture sits beside the words it illustrates. When the diagram belongs to another course's lesson (an existing
// spec), the lesson is added to the spec's `also` list, so the build checks the placement too.
import { readFileSync, writeFileSync } from "node:fs";
const ROOT = new URL("../../", import.meta.url);
const read = (p) => readFileSync(new URL(p, ROOT), "utf8");
const ids = {};
const idsOf = async (course) => (ids[course] ||= (await import(new URL(`kit/courses/${course}/ids.js`, ROOT))).IDS);
let placed = 0, problems = 0;
for (const line of read(process.argv[2]).split("\n").filter((l) => l.trim() && !l.startsWith("#"))) {
  const [course, lesson, diagram, anchor] = line.split("\t");
  const title = (await idsOf(course))[lesson];
  if (!title) { console.log(`✗ ${course} ${lesson}: no such lesson`); problems++; continue; }
  const file = `kit/courses/${course}/notes/${lesson.slice(0, 3)}.js`;
  const src = read(file), L = src.split("\n");
  const start = L.indexOf(`## ${title}`);
  if (start < 0) { console.log(`✗ ${course} ${lesson}: "${title}" not in ${file}`); problems++; continue; }
  let end = L.findIndex((l, i) => i > start && l.startsWith("## ")); if (end < 0) end = L.length;
  if (L.slice(start, end).some((l) => l.trim() === `D: ${diagram}`)) { continue; }
  const re = new RegExp(anchor, "i");
  const hit = L.findIndex((l, i) => i > start && i < end && /^(P:|- |\d+\. |H:)/.test(l) && re.test(l));
  if (hit < 0) { console.log(`✗ ${course} ${lesson} ${diagram}: anchor /${anchor}/ not found`); problems++; continue; }
  let at = hit + 1;
  while (at < end && /^(P:|- |\d+\. |\s)/.test(L[at])) at++;
  while (at < end && L[at].startsWith("D: ")) at++; // after diagrams already placed here, so a batch keeps its order
  L.splice(at, 0, `D: ${diagram}`);
  writeFileSync(new URL(file, ROOT), L.join("\n"));
  // a diagram from another course's lesson: record this placement in its spec
  const specPath = new URL(`kit/diagrams/specs/${diagram}.json`, ROOT);
  const spec = JSON.parse(readFileSync(specPath, "utf8"));
  if (spec.course !== course || spec.lesson !== title) {
    spec.also = (spec.also || []).filter((a) => !(a.course === course && a.lesson === title));
    spec.also.push({ course, lesson: title, unit: lesson.slice(0, 3) });
    writeFileSync(specPath, `${JSON.stringify(spec, null, 1)}\n`);
  }
  placed++;
}
console.log(`${placed} placed, ${problems} problems`);
process.exit(problems ? 1 : 0);
