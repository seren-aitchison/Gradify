// Ship hand-written lessons into a subject's published unit, in one command (agent mode, no content queue):
//   node scripts/content/ship-lessons.mjs check   <draft.txt> [--subject biology]
//   node scripts/content/ship-lessons.mjs publish <draft.txt> [--subject biology]
//   node scripts/content/ship-lessons.mjs rebuild [--subject biology]
//   node scripts/content/ship-lessons.mjs all     <draft.txt> [--subject biology]   check, publish, rebuild, test
// The draft holds one or more lessons ("## Title" … as in kit/courses/<subject>/notes/uNN.js), each with REQ: lines.
// check   every gate the content engine runs (runGates, with the specification text: no 8-word copies, the statement's
//         terms present), the lesson standard (scripts/lesson-standard.mjs), and that each exam question's model
//         answer earns its own marks (as many mark points as marks, its model answer earning full marks: kit/assess/types.js).
//         Needs the specification text: node scripts/curriculum/engine.mjs fetch <fw> && … import <fw>.
// publish appends new lessons (or replaces a lesson with the same title) in the published unit's notes, records each in
//         published.js (permanent id, module, tier, hash, reqs) and links its REQ: statements provisionally in the map.
// rebuild regenerates every derived file, in dependency order, so CI's freshness checks pass.
// Then test from a clean clone, as CI does: scripts/content/clean-test.sh.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { runGates } from "./gates.mjs";
import { longestSharedRun } from "../knowledge/lib.mjs";
import { fp, today } from "./lib.mjs";
import { splitUnit } from "./shorthand.mjs";
import { placeOf, linkLessons, unitTitle, installHooks, nextUnitNumber, publishedJs, BLURB } from "./publish.mjs";
import { parseNotes } from "../../kit/course/notes.js";
import { examScore, usesKeyWords, COMMANDS } from "../../kit/assess/types.js";
import { lessonProblems } from "../lesson-standard.mjs";
import { titleKey } from "../../kit/course/syllabus.js";

const ROOT = new URL("../../", import.meta.url);
const args = process.argv.slice(2), cmd = args[0], file = args[1] && !args[1].startsWith("--") ? args[1] : null;
const subject = args.includes("--subject") ? args[args.indexOf("--subject") + 1] : "biology";
const rel = (p) => new URL(p, ROOT);

function specStatements(fw) {
  // official imports (engine.mjs) first; else the board's bullets from the private sheet (boards.mjs specs), kept apart so
  // coverage reports never count them as imported
  const f = [rel(`data/curriculum/specs/${fw}.json`), rel(`data/curriculum/board-specs/${fw}.json`)].find(existsSync) || rel(`data/curriculum/specs/${fw}.json`);
  if (!existsSync(f)) throw new Error(`${fw}: specification text not imported. Run node scripts/curriculum/engine.mjs fetch ${fw} && node scripts/curriculum/engine.mjs import ${fw}`);
  const s = JSON.parse(readFileSync(f, "utf8"));
  return (s.statements || s).map((x) => ({ id: `${fw}:${x.ref}`, text: x.text, title: x.section || x.title || "" }));
}

/** an exam question's mark scheme agrees with itself, as tests/exam-questions.test.mjs checks it (kit/assess/types.js) */
export function examProblems(text, at) {
  const p = [];
  for (const L of parseNotes(text)) for (const Q of L.tasks.filter((q) => q.type === "exam")) {
    const q = `${at}: "${Q.q.slice(0, 50)}"`;
    if (!Q.command) p.push(`${q} must start with an exam command word (${Object.keys(COMMANDS).join(", ")})`);
    if (Q.points.length < Q.marks) p.push(`${q} has ${Q.points.length} mark points for ${Q.marks} marks`);
    if (Q.lost.some((x) => /\blink/i.test(x)) && !Q.links.length) p.push(`${q} loses marks for not linking, so needs a linking point (→)`);
    const earned = Q.points.map((x, i) => (usesKeyWords(Q.model, x) ? i : -1)).filter((i) => i >= 0);
    if (examScore(Q, earned) !== Q.marks) p.push(`${q}: the model answer earns ${examScore(Q, earned)} of ${Q.marks} (misses: ${Q.points.filter((_, i) => !earned.includes(i)).join(" | ")})`);
  }
  return p;
}

// the course's registered interactives, so a lesson's IX: line is checked against them (without, every IX: line failed)
let ixCache = null;
const ixIdsOf = async () => ixCache ||= existsSync(rel(`kit/courses/${subject}/interactives.js`))
  ? new Set((await import(rel(`kit/courses/${subject}/interactives.js`).href)).INTERACTIVES.map((x) => x.id)) : new Set();

export async function check(draftText) {
  const lessons = splitUnit(draftText), problems = [], reqCache = new Map();
  for (const l of lessons) {
    // a new lesson's exam ids (#NEW-e1) are given at publishing, and the notes parser skips EXAM lines without a real id,
    // so a stand-in id is put in for checking: without it no exam question in a new lesson was ever checked
    l.text = l.text.replace(/#NEW-e(\d+)/g, `#${subject}-u00-00-e$1`);
    const fws = [...new Set([...l.text.matchAll(/^REQ:\s*([a-z0-9-]+):/gm)].map((m) => m[1]))];
    const reqs = fws.flatMap((fw) => reqCache.get(fw) || (reqCache.set(fw, specStatements(fw)), reqCache.get(fw)));
    const g = await runGates(l.text.split("\n").filter((x) => !/^\s*TIER:/.test(x)).join("\n"), { reqs });
    for (const r of g.results) for (const i of r.issues || []) problems.push(`${l.title}: [${r.gate || r.name || "gate"}] ${i.code || ""} ${i.line ? `L${i.line} ` : ""}${i.note || i.msg || i.message || JSON.stringify(i)}`);
    if (!g.ok && !(g.failed.issues || []).length) problems.push(`${l.title}: gate ${g.failed.gate || g.failed.name} failed`);
    // name each copied run, so the writer sees exactly what to reword
    for (const m of l.text.matchAll(/^REQ:\s*(\S+)/gm)) { const r = reqs.find((x) => x.id === m[1]), run = r && longestSharedRun(l.text, r.text);
      if (run?.words >= 8) problems.push(`${l.title}: ${m[1]} shares ${run.words} words: "${run.run}"`); }
    const L = parseNotes(l.text)[0];
    problems.push(...lessonProblems(L, l.title, { ixIds: await ixIdsOf() }), ...examProblems(l.text, l.title));
  }
  return { lessons: lessons.map((l) => l.title), problems };
}

const pubFile = () => rel(`kit/courses/${subject}/published.js`);
async function readPublished() {
  // a subject's first published lessons: its exam unit is the first number after the course's own units, as the content
  // engine's publish makes it (scripts/content/publish.mjs); publish wires it into the course files (installHooks)
  if (!existsSync(pubFile())) {
    const n = nextUnitNumber(subject), id = `u${String(n).padStart(2, "0")}`;
    writeFileSync(pubFile(), publishedJs({ n, id, title: "", syllabus: "", ids: {}, lessons: {}, blurb: BLURB, track: { name: "", units: [n], from: "#64748b", to: "#0ea5a4" }, qa: { standard: 3, reviewed: null, sources: null, signoff: null } }));
    writeFileSync(rel(`kit/courses/${subject}/notes/${id}.js`), "export default `\n`;\n");
  }
  const src = readFileSync(pubFile(), "utf8");
  return { src, P: JSON.parse(src.match(/export const PUBLISHED = (\{[\s\S]*\});\s*$/m)[1]) };
}

// a lesson whose statements aren't AQA's (another board's) has no AQA place: it joins the module of the published lesson
// that shares the most of its words, so it never lands in a module of its own
function nearestModule(text, P, texts, self) {
  const words = (t) => new Set(String(t).toLowerCase().match(/[a-z]{4,}/g) || []), me = words(text);
  let best = null, bs = 0;
  for (const [id, t] of texts) {
    if (!id || id === self || !P.lessons[id]?.module || P.lessons[id].module === "Other") continue;
    const w = words(t); let n = 0; for (const x of me) if (w.has(x)) n++;
    const sc = n / Math.sqrt(w.size || 1); if (sc > bs) { bs = sc; best = P.lessons[id].module; }
  }
  return best || "Other";
}
/** retire: { duplicate id: id it was merged into }. Its id moves to RETIRED in ids.js (reserved forever) */
export async function publish(draftText, retire = {}) {
  const { src, P } = await readPublished(), notes = rel(`kit/courses/${subject}/notes/${P.id}.js`);
  const mod = await import(`${pathToFileURL(notes.pathname).href}?t=${Date.now()}`);
  const existing = splitUnit(mod.default), byKey = new Map(Object.entries(P.ids).map(([id, t]) => [titleKey(t), id]));
  const texts = new Map(existing.map((l) => [byKey.get(titleKey(l.title)), l.text]));
  // retired ids are reserved forever, so they count too
  const retired = Object.keys(JSON.parse(readFileSync(rel(`kit/courses/${subject}/ids.js`), "utf8").match(/export const RETIRED = (\{[\s\S]*?\});\s*$/)?.[1] || "{}"));
  let next = Math.max(...[...Object.keys(P.ids), ...retired].filter((id) => id.startsWith(`${P.id}-`)).map((id) => Number(id.slice(4)))) + 1;
  const linked = [], done = [];
  for (const l of splitUnit(draftText)) {
    const text = l.text.split("\n").filter((x, i) => i === 0 || !/^\s*TIER:/.test(x));
    const id = byKey.get(titleKey(l.title)) || `${P.id}-${String(next++).padStart(2, "0")}`;
    // writers working in parallel can't know the lesson id, so they write EXAM3#NEW-e1; give those their real id here
    const withTier = [text[0], "TIER: AI-checked", ...text.slice(1)].join("\n").replace(/#NEW-e(\d+)/g, `#${subject}-${id}-e$1`);
    const reqs = [...withTier.matchAll(/^REQ:\s*(\S+)/gm)].map((m) => m[1]);
    P.ids[id] = l.title; byKey.set(titleKey(l.title), id); texts.set(id, withTier);
    P.lessons[id] = { topic: `${subject}/${titleKey(l.title).replace(/\s+/g, "-")}`, module: placeOf(reqs)?.topic || nearestModule(withTier, P, texts, id), tier: "AI-checked", hash: fp(withTier), reqs, publishedOn: P.lessons[id]?.publishedOn || today() };
    linked.push({ id, reqs, text: withTier, by: "claude-code (agent mode)" }); done.push(`${id} ${l.title}`);
  }
  const gone = {};
  for (const [old, keep] of Object.entries(retire)) {
    if (!P.ids[old] || !P.ids[keep]) throw new Error(`retire ${old} into ${keep}: no such lesson`);
    gone[old] = { title: P.ids[old], retired: new Date().toISOString().slice(0, 10), reason: `merged into ${keep}` };
    delete P.ids[old]; delete P.lessons[old]; texts.delete(old); done.push(`${old} retired (merged into ${keep})`);
  }
  if (Object.keys(gone).length) {
    const f = rel(`kit/courses/${subject}/ids.js`), src = readFileSync(f, "utf8"), m = src.match(/export const RETIRED = (\{[\s\S]*?\});\s*$/);
    if (!m) throw new Error("ids.js: no RETIRED object");
    writeFileSync(f, src.replace(m[0], `export const RETIRED = ${JSON.stringify({ ...JSON.parse(m[1]), ...gone }, null, 2)};\n`));
  }
  // modules by level (GCSE before A level), then in specification order (4.1 before 4.2); lessons in id order within each
  const byModule = new Map();
  for (const id of Object.keys(P.ids).sort()) { const m = P.lessons[id].module; if (!byModule.has(m)) byModule.set(m, []); byModule.get(m).push(id); }
  const LEVELS = ["GCSE", "AS level", "A level"];
  const rank = (ids) => ids.map((id) => placeOf(P.lessons[id].reqs)).filter(Boolean).map((p) => [LEVELS.indexOf(p.level), ...p.ref.split(".").map(Number)])
    .reduce((best, r) => (!best || cmp(r, best) < 0 ? r : best), null) || [Infinity];
  const cmp = (x, y) => { for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? -1) !== (y[i] ?? -1)) return (x[i] ?? -1) - (y[i] ?? -1); return 0; };
  const modules = new Map([...byModule].sort((a, b) => cmp(rank(a[1]), rank(b[1]))));
  P.title = unitTitle(subject, P.lessons); if (P.track) P.track.name = P.title;
  P.syllabus = `${P.n}. ${P.title}\n${[...modules].map(([m, ids]) => `> ${m}\n${ids.map((id) => `* ${P.ids[id]}`).join("\n")}`).join("\n")}`;
  const body = [...modules.values()].flat().map((id) => texts.get(id)).join("\n\n").replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  const head = readFileSync(notes, "utf8").split("export default `")[0];
  writeFileSync(notes, `${head}export default \`\n${body}\n\`;\n`);
  writeFileSync(pubFile(), src.replace(/export const PUBLISHED = \{[\s\S]*\};\s*$/m, `export const PUBLISHED = ${JSON.stringify(P, null, 1)};\n`));
  const hooks = installHooks(subject), links = await linkLessons(linked);
  return { done, links, hooks };
}

// every derived file, in dependency order (each step reads what the steps before it wrote)
export const REBUILD = [
  // first: the course copies the report, search, preview-image and SEO steps read (run later, they counted the old lessons)
  "node scripts/sync-kit.mjs",
  "node scripts/ix-manifest.mjs",
  `node scripts/diagrams/build.mjs ${{ biology: "bio-gcse-", chemistry: "chem-gcse-" }[subject] || ""}`,   // all specs need rdkit (chemistry); a subset merges into the manifest
  `node scripts/curriculum/engine.mjs refresh aqa-gcse-${subject}`,
  ...(existsSync(new URL(`kit/curriculum/maps/aqa-a-level-${subject}.json`, ROOT)) ? [`node scripts/curriculum/engine.mjs refresh aqa-a-level-${subject}`] : []),
  `node scripts/curriculum/engine.mjs report ${subject}`,
  "node scripts/visual/inventory.mjs",
  "node scripts/build-search-index.mjs",
  "node scripts/og/build-og.mjs",
  "node scripts/build-seo.mjs",
  "node scripts/build-sitemap.mjs",
  "git add -A -N",   // new pages (terms/<new>/) must be tracked, or seo-audit (git ls-files) leaves them out of the inventory
  "node scripts/seo-audit.mjs",
  "node scripts/sync-kit.mjs",   // again, for anything the steps above wrote
  "node scripts/preload-modules.mjs",   // a course that gains a unit (its first publish) imports published.js: its pages preload it
  "node scripts/build-seo.mjs",   // again: its pages read files the steps above rewrote (stale pages were the commonest CI failure)
  "git add -A -N", "node scripts/seo-audit.mjs",   // and its inventory, which reads those pages
  "node scripts/build-api.mjs",
];
export function rebuild() {
  for (const c of REBUILD) { process.stdout.write(`→ ${c}\n`); execSync(c, { cwd: ROOT, stdio: ["ignore", "ignore", "inherit"] }); }
  knowledgeLessons();
}

/**
 * The knowledge engine's AQA lessons (scripts/knowledge/batch.json) pick diagrams from the library, so a new diagram can
 * change one. tests/knowledge.test.mjs compares them with the committed notes, but only where the AQA text is imported,
 * so CI never sees the drift. Rebuild them all, and keep only the lessons whose notes changed (a rebuild also reorders
 * candidate lists that nothing reads).
 */
export function knowledgeLessons() {
  if (!existsSync(rel("data/curriculum/specs/aqa-gcse-biology.json"))) { process.stdout.write("  (knowledge lessons skipped: AQA text not imported)\n"); return; }
  process.stdout.write("→ knowledge lessons (scripts/knowledge/batch.json)\n");
  const batch = JSON.parse(readFileSync(rel("scripts/knowledge/batch.json"), "utf8")).requirements.filter((x) => x.id.startsWith("aqa"));
  for (const { id } of batch) execSync(`node scripts/knowledge/pipeline.mjs build ${id}`, { cwd: ROOT, stdio: "ignore" });
  const changed = execSync("git status --short data/knowledge/lessons", { cwd: ROOT, encoding: "utf8" }).split("\n").filter(Boolean).map((l) => l.slice(3).split("/").slice(0, 4).join("/"));
  for (const dir of new Set(changed)) {
    const notes = execSync(`git status --short ${dir}/notes.txt`, { cwd: ROOT, encoding: "utf8" }).trim();
    if (notes) process.stdout.write(`  rebuilt ${dir.split("/").pop()} (its notes changed)\n`);
    else execSync(`git checkout -- ${dir}`, { cwd: ROOT });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const draft = file && readFileSync(file, "utf8");
  if (["check", "all"].includes(cmd)) {
    const r = await check(draft);
    console.log(`checked: ${r.lessons.join(", ")}`);
    if (r.problems.length) { console.log(r.problems.map((x) => `  ✗ ${x}`).join("\n")); process.exit(1); }
    console.log("  ✓ gates, lesson standard and exam mark schemes");
  }
  if (["publish", "all"].includes(cmd)) { const r = await publish(draft); console.log(`published: ${r.done.join("; ")}\n${r.links.map((x) => `  ${x}`).join("\n")}`); }
  if (["rebuild", "all"].includes(cmd)) rebuild();
  if (cmd === "all") execSync("npm test", { cwd: ROOT, stdio: "inherit" });
  if (!["check", "publish", "rebuild", "all"].includes(cmd)) { console.log("usage: ship-lessons.mjs check|publish|all <draft.txt> [--subject s] | rebuild"); process.exit(2); }
}
