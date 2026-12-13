// Records that a person checked a unit of a course, so its lesson pages say "Checked by <name> on <date>".
//   node scripts/record-check.mjs <course> <unit> [--by "Seren Aitchison"] [--date 2026-12-13]
//   e.g. node scripts/record-check.mjs biology u02
// Then run node scripts/build-seo.mjs to rebuild the lesson pages. Only names in REVIEWERS (kit/data/checks.js) count.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { REVIEWERS } from "../kit/data/checks.js";

const file = new URL("../data/quality/checks.json", import.meta.url);
const [course, unit] = process.argv.slice(2).filter((a, i, all) => !a.startsWith("--") && !all[i - 1]?.startsWith("--"));
const opt = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const by = opt("by") || REVIEWERS[0], date = opt("date") || new Date().toISOString().slice(0, 10);
if (!course || !unit) { console.error("usage: node scripts/record-check.mjs <course> <unit> [--by name] [--date YYYY-MM-DD]"); process.exit(1); }
if (!REVIEWERS.includes(by)) { console.error(`${by} isn't a reviewer (REVIEWERS in kit/data/checks.js)`); process.exit(1); }
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { console.error("--date must be YYYY-MM-DD"); process.exit(1); }
if (!existsSync(new URL(`../kit/courses/${course}/course.js`, import.meta.url))) { console.error(`no course ${course}`); process.exit(1); }
const c = (await import(new URL(`../kit/courses/${course}/course.js`, import.meta.url))).default;
if (!c.units.some((u) => u.id === unit)) { console.error(`${course} has no unit ${unit}`); process.exit(1); }
const all = JSON.parse(readFileSync(file, "utf8")).filter((r) => !(r.course === course && r.unit === unit && r.by === by));
all.push({ course, unit, date, by });
all.sort((a, b) => a.course.localeCompare(b.course) || a.unit.localeCompare(b.unit, undefined, { numeric: true }) || a.date.localeCompare(b.date));
writeFileSync(file, `${JSON.stringify(all, null, 1)}\n`);
console.log(`Recorded: ${course} ${unit} checked by ${by} on ${date}. Now run node scripts/build-seo.mjs.`);
