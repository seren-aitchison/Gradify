#!/usr/bin/env node
// The Gradify quality audit: every written lesson scored on nine dimensions of teaching quality, against the Quality
// Constitution (docs/QUALITY-CONSTITUTION.md). The first project for Gradify's AI workforce, and run on every change.
//
//   node scripts/quality-audit.mjs            write docs/quality/AUDIT.md and docs/quality/baseline.json
//   node scripts/quality-audit.mjs --check    fail if any course's score has dropped since the baseline (article 7)
//
// IMPORTANT: every score is a structural proxy. It checks that what good teaching needs is present and well formed
// (outcomes, prerequisites, worked examples, application questions, dated sources, readable sentences…). It can't
// tell whether an explanation is right or whether students learn from it (article 10). Accuracy is capped at 60 for
// any lesson no subject expert has reviewed, and the report says "unverified" rather than guessing.
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { parseNotes } from "../kit/course/notes.js";
import { DIMENSIONS, scoreLesson } from "../kit/quality/score.js";
export { DIMENSIONS, scoreLesson };
import { coverageOf, summary, STATUS, QUALIFICATIONS } from "../kit/curriculum/coverage.js";
import { ARTICLES } from "../kit/quality/constitution.js";

const ROOT = new URL("../", import.meta.url);
async function courses() {
  const dir = new URL("kit/courses/", ROOT), out = [];
  for (const slug of (await readdir(dir)).sort()) {
    let cfg; try { cfg = (await import(new URL(`kit/courses/${slug}/course.js`, ROOT))).default; } catch { continue; }
    if (!cfg?.units) continue;
    out.push({ slug, cfg });
  }
  return out;
}
export async function audit() {
  const rows = [];
  for (const { slug, cfg } of await courses()) {
    const reviewedUnits = new Set(cfg.reviewed || []);
    const earlier = new Set();
    for (const u of cfg.units) {
      if (!(cfg.written || []).includes(u.id)) continue;
      let src; try { src = (await import(new URL(`kit/courses/${slug}/notes/${u.id}.js`, ROOT))).default; } catch { continue; }
      parseNotes(src).forEach((L, i) => {
        const r = scoreLesson(L, { first: i === 0, reviewed: reviewedUnits.has(u.id), earlier });
        rows.push({ course: slug, name: cfg.name, unit: u.id, lesson: L.title, ...r });
        earlier.add(L.title.toLowerCase());
      });
    }
  }
  return rows;
}
const mean = (a) => (a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0);
export function summarise(rows) {
  const by = new Map();
  for (const r of rows) (by.get(r.course) || by.set(r.course, []).get(r.course)).push(r);
  const courses = [...by.entries()].map(([slug, rs]) => ({ slug, name: rs[0].name, lessons: rs.length, overall: mean(rs.map((r) => r.overall)), dims: Object.fromEntries(DIMENSIONS.map(([k]) => [k, mean(rs.map((r) => r.scores[k]))])), coverage: coverageOf(slug) }));
  const fixCounts = new Map(); for (const r of rows) for (const f of r.fixes) { const k = f.replace(/: (?!\)).*$/, ""); fixCounts.set(k, (fixCounts.get(k) || 0) + 1); }
  return { lessons: rows.length, overall: mean(rows.map((r) => r.overall)), dims: Object.fromEntries(DIMENSIONS.map(([k]) => [k, mean(rows.map((r) => r.scores[k]))])), courses, fixes: [...fixCounts.entries()].sort((a, b) => b[1] - a[1]), reviewed: rows.filter((r) => !r.unverified).length, coverage: summary(courses.map((c) => c.slug)) };
}
function report(sum, rows, when) {
  const bar = (n) => `${"█".repeat(Math.round(n / 10))}${"░".repeat(10 - Math.round(n / 10))} ${n}`;
  const worst = [...rows].sort((a, b) => a.overall - b.overall).slice(0, 30);
  return `# Gradify quality audit

Run ${when} by \`node scripts/quality-audit.mjs\`, against the [Quality Constitution](../QUALITY-CONSTITUTION.md).

> **Read this first.** Every score is a structural proxy: it checks that what good teaching needs is present and well
> formed. It can't tell whether an explanation is right, or whether students learn from it. **${sum.lessons - sum.reviewed} of ${sum.lessons} lessons
> have not been reviewed by a subject expert**, so their accuracy is reported as unverified and capped at 60. Real
> evidence of learning will come from learners' own answers over time, with consent (constitution articles 9 and 10).

## The whole of Gradify

${sum.lessons.toLocaleString("en-GB")} written lessons in ${sum.courses.length} courses. Overall **${sum.overall}/100**.

| Dimension | Score | What it measures |
|---|---|---|
${DIMENSIONS.map(([k, n, d]) => `| ${n} | \`${bar(sum.dims[k])}\` | ${d} |`).join("\n")}

## Curriculum coverage: what Gradify can honestly claim

| Claim | Courses | Meaning |
|---|---|---|
${Object.entries(STATUS).map(([k, s]) => `| ${s.name} | ${sum.coverage[k]} | ${s.line} |`).join("\n")}

${sum.coverage.verified ? "" : "**No course is yet verified against an official specification.** Gradify doesn't claim to cover any qualification until it is (article 3). Verifying the SQE and NMC mappings against the published documents is the first coverage task.\n"}
| Course | Serves | Claim |
|---|---|---|
${sum.courses.map((c) => `| ${c.name} | ${c.coverage.serves.map((s) => (s.q ? QUALIFICATIONS[s.q].name : "Gradify's own curriculum")).join("; ")} | ${c.coverage.serves.map((s) => STATUS[s.status].name).join("; ")} |`).join("\n")}

## By course, weakest first

| Course | Lessons | Overall | ${DIMENSIONS.map(([, n]) => n).join(" | ")} |
|---|---|---|${DIMENSIONS.map(() => "---").join("|")}|
${[...sum.courses].sort((a, b) => a.overall - b.overall).map((c) => `| ${c.name} | ${c.lessons} | **${c.overall}** | ${DIMENSIONS.map(([k]) => c.dims[k]).join(" | ")} |`).join("\n")}

## What would help most, across every lesson

| Fix | Lessons |
|---|---|
${sum.fixes.slice(0, 15).map(([f, n]) => `| ${f} | ${n.toLocaleString("en-GB")} |`).join("\n")}

## The 30 lessons to improve first

| Course | Lesson | Overall | Fixes |
|---|---|---|---|
${worst.map((r) => `| ${r.name} | ${r.lesson.replace(/\|/g, "/")} | ${r.overall} | ${r.fixes.slice(0, 4).join("; ").replace(/\|/g, "/")} |`).join("\n")}

## The constitution, article by article

${ARTICLES.map((a) => `- **${a.id}. ${a.title}.** ${a.measured}`).join("\n")}
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const rows = await audit(), sum = summarise(rows), when = new Date().toISOString().slice(0, 10);
  const basePath = new URL("docs/quality/baseline.json", ROOT);
  if (process.argv.includes("--check")) {
    const base = JSON.parse(await readFile(basePath, "utf8"));
    const drops = sum.courses.filter((c) => base.courses[c.slug] != null && c.overall < base.courses[c.slug] - 1).map((c) => `${c.name}: ${base.courses[c.slug]} → ${c.overall}`);
    if (drops.length) { console.error(`Quality dropped (constitution article 7, no silent degradation):\n${drops.join("\n")}\nImprove the lessons, or explain the change and run node scripts/quality-audit.mjs to set a new baseline.`); process.exit(1); }
    console.log(`Quality audit: ${sum.lessons} lessons, overall ${sum.overall}/100, no course below its baseline.`);
  } else {
    await mkdir(new URL("docs/quality/", ROOT), { recursive: true });
    await writeFile(new URL("docs/quality/AUDIT.md", ROOT), report(sum, rows, when));
    await writeFile(basePath, `${JSON.stringify({ at: when, overall: sum.overall, courses: Object.fromEntries(sum.courses.map((c) => [c.slug, c.overall])) }, null, 1)}\n`);
    // kit/api/v1/quality.json, for the public quality page, is written by scripts/build-api.mjs from this baseline
    console.log(`Quality audit: ${sum.lessons} lessons, overall ${sum.overall}/100. Written docs/quality/AUDIT.md. Run node scripts/build-api.mjs to update the public page's data.`);
  }
}

/** What the public quality page shows (kit/api/v1/quality.json, written by scripts/build-api.mjs): course averages and
 * coverage only, dated by the baseline so the file only changes when the content does. */
export async function qualityJson() {
  const sum = summarise(await audit());
  const base = JSON.parse(await readFile(new URL("docs/quality/baseline.json", ROOT), "utf8"));
  // units a person has checked (data/quality/checks.json, scripts/record-check.mjs), out of the units in these courses
  const { checkFor } = await import("../kit/data/checks.js");
  const checks = JSON.parse(await readFile(new URL("data/quality/checks.json", ROOT), "utf8"));
  let units = 0, checked = 0, latest = null;
  for (const c of sum.courses) {
    const api = await readFile(new URL(`kit/api/v1/courses/${c.slug}.json`, ROOT), "utf8").then(JSON.parse, () => null);
    for (const u of api?.units || []) { units++; const k = checkFor(checks, c.slug, u.id); if (k) { checked++; if (!latest || k.date > latest) latest = k.date; } }
  }
  const checkedBy = { units, checked, latest, by: "Seren Aitchison" };
  return { checkedBy, api: 1, about: "Gradify's quality audit: structural scores for every written lesson (scripts/quality-audit.mjs). Not proof that students learn; see docs/QUALITY-CONSTITUTION.md.", at: base.at, lessons: sum.lessons, reviewed: sum.reviewed, overall: sum.overall, dims: sum.dims, coverage: sum.coverage,
    courses: sum.courses.map((c) => ({ slug: c.slug, name: c.name, lessons: c.lessons, overall: c.overall, dims: c.dims, serves: c.coverage.serves.map((x) => ({ q: x.q, status: x.status })) })) };
}
