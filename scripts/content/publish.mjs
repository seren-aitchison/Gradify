// Publish-to-course: AI-checked and expert-reviewed drafts become lessons in their subject's course, through the
// rolling PR (merging it is the owner's approval). Each subject gets one published unit, named for the level its lessons
// are written at ("GCSE Biology"), with one module per topic of the specification they teach ("Cell biology"): the
// library's home for them. Students reach them through a qualification track (kit/tracks/,
// docs/architecture/QUALIFICATION-TRACKS.md), never through a unit named after a specification. Two files:
//   kit/courses/<subject>/published.js   the unit's syllabus block, permanent lesson ids, blurb, track and QA record
//   kit/courses/<subject>/notes/uNN.js   the lessons, each with a TIER: label learners see
// The course files import published.js once (installHooks adds the import the first time), so the subject's own
// syllabus, ids and written list are never rewritten. Published ids are permanent: a lesson once published stays,
// in the last version that passed. Expert-required, gates-only and edited ("unchecked") drafts are never published.
import { drawnEnough, diagramsOf } from "./gates.mjs";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { at, out, fp, today, loadLedger } from "./lib.mjs";
import { splitUnit, PART } from "./shorthand.mjs";
import { loadStore, saveStore, linkPublished } from "./mapstore.mjs";
import { publishCheck, lessonCopyCheck, loadEvidence } from "./evidence.mjs";
import { loadIndex } from "../curriculum/engine.mjs";
import { checkTiers } from "./report.mjs";
import { titleKey } from "../../kit/course/syllabus.js";
import { SPECS as REGISTRY, QUAL_TYPES } from "../../kit/curriculum/uk.js";

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/**
 * Where a published lesson sits in the library, from its first requirement: the specification topic it teaches
 * (aqa-gcse-biology:4.1.1.1.a → 4.1 "Cell biology") and the level it's written at ("GCSE"). Null when the requirement
 * isn't a registered specification with an imported index (the content engine's topic title is used instead).
 */
export function placeOf(reqs = []) {
  const id = String(reqs[0] || ""), fw = id.split(":")[0], ref = id.slice(fw.length + 1), reg = REGISTRY.find((x) => x.id === fw);
  if (!reg || !ref) return null;
  // a module is the spec's 2-level section (4.1 "Cell biology"), or deeper where the registry says so (AQA A level
  // Chemistry's 3.1 is all of physical chemistry: its modules are 3.1.1 "Atomic structure" and so on)
  const top = ref.split(".").slice(0, reg.content?.modules || 2).join(".");
  const sec = loadIndex(fw)?.sections?.find((x) => x.ref === top && !/\(page \d+\)/i.test(x.title));   // not the contents page's entry
  return { level: QUAL_TYPES[reg.qual]?.name || null, ref: top, topic: sec?.title?.replace(/\s*\(A-\s?level only\)/i, "").replace(/\bK ([cp])\b/g, "K$1") || null };   // the module is named without the spec's "(A-level only)" flag
}
/** the published unit's title: its lessons' level and the subject ("GCSE Biology"), or "<Subject> lessons" if they're mixed */
export function unitTitle(subject, meta) {
  const levels = new Set(Object.values(meta).map((m) => placeOf(m.reqs)?.level || null));
  const [only] = levels;
  return levels.size === 1 && only ? `${only} ${cap(subject)}` : `${cap(subject)} lessons`;
}

export const LABEL = { "ai-verified": "AI-checked", "expert-approved": "Expert-reviewed" };
const courseFile = (subject, f) => out(`kit/courses/${subject}/${f}`);
const literal = (s) => s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
const lessonId = (uid, n) => `${uid}-${String(n).padStart(2, "0")}`;

async function current(subject) {
  const f = courseFile(subject, "published.js");
  if (!existsSync(f)) return {};
  return JSON.parse(readFileSync(f, "utf8").match(/export const PUBLISHED = (\{[\s\S]*\});\s*$/m)?.[1] || "{}");
}
/** the first unit number after the course's own units (read from its syllabus, without the published unit) */
export function nextUnitNumber(subject) {
  const text = readFileSync(courseFile(subject, "syllabus.js"), "utf8");
  return Math.max(0, ...[...text.matchAll(/^(\d+)\. /gm)].map((m) => Number(m[1]))) + 1;
}

/**
 * Add the published unit's import to a course's syllabus, ids, course and QA files, once. Returns the files changed.
 * A course that doesn't have the expected shape is reported, not guessed at.
 */
export function installHooks(subject) {
  // each edit names the hook it must add; the import alone isn't enough, so a file without the expected shape is refused
  const changed = [], edit = (f, fn, hook) => { const u = courseFile(subject, f), s = readFileSync(u, "utf8"); if (s.includes("./published.js")) { if (!s.includes(hook)) throw new Error(`kit/courses/${subject}/${f}: imports published.js without its hook (${hook}), wire it by hand (see docs/CONTENT-ENGINE.md)`); return; } const t = fn(s); if (t === s || !t.includes(hook) || s.includes(hook)) throw new Error(`kit/courses/${subject}/${f}: unexpected shape, wire published.js by hand (see docs/CONTENT-ENGINE.md)`); writeFileSync(u, t); changed.push(f); };
  const imp = 'import { PUBLISHED } from "./published.js";   // lessons published by the content engine (scripts/content/publish.mjs)\n';
  const firstImport = (s) => s.replace(/^(import [^\n]+\n)/m, `$1${imp}`);
  if (!existsSync(courseFile(subject, "published.js"))) writeFileSync(courseFile(subject, "published.js"), publishedJs({}));
  edit("syllabus.js", (s) => firstImport(s)
    .replace(/export const UNITS = parseSyllabus\(SYLLABUS, IDS, RETIRED\);/, "export const UNITS = parseSyllabus(PUBLISHED.syllabus ? `${SYLLABUS.trim()}\\n${PUBLISHED.syllabus}` : SYLLABUS, IDS, RETIRED);\nfor (const u of UNITS) if (u.id === PUBLISHED.id) u.published = true;\nif (PUBLISHED.track) TRACKS.push(PUBLISHED.track);\nif (PUBLISHED.n) BLURBS[PUBLISHED.n] = PUBLISHED.blurb;"), "parseSyllabus(PUBLISHED.syllabus");
  edit("ids.js", (s) => `${imp}${s}`.replace(/\nexport const RETIRED/, "\nObject.assign(IDS, PUBLISHED.ids || {});\nexport const RETIRED"), "Object.assign(IDS, PUBLISHED.ids");
  edit("qa.js", (s) => `${imp}${s.trimEnd()}\nif (PUBLISHED.id) QA[PUBLISHED.id] = PUBLISHED.qa;\n`, "QA[PUBLISHED.id]");
  edit("course.js", (s) => firstImport(s).replace(/(\n\s*written: \[[^\]]*)\]/, "$1, ...(PUBLISHED.id ? [PUBLISHED.id] : [])]"), "...(PUBLISHED.id ? [PUBLISHED.id]");
  return changed;
}
export const BLURB = "Lessons written at exam level, each teaching the requirements of the qualifications that need it, and checked against cited sources. Each one says whether AI or a subject expert checked it.";
export const publishedJs = (P) => `// Generated by scripts/content/publish.mjs (gradify publish): the course's published unit. Don't edit by hand:
// lesson ids here are permanent (saved progress depends on them), and the next publish rewrites this file.
export const PUBLISHED = ${JSON.stringify(P, null, 1)};
`;

/** publish every eligible lesson of a subject; returns what was added or updated. preview (gradify preview, into a
 * scratch copy only): every filed lesson of the topic given, whatever its tier and whether its diagrams are drawn,
 * labelled "Preview" */
export async function publish(subject, { preview = false, topic = null, fetcher = undefined } = {}) {
  checkTiers(subject);
  const led = loadLedger(subject), P = await current(subject), added = [], updated = [], skipped = [];
  const n = P.n || nextUnitNumber(subject), uid = P.id || `u${String(n).padStart(2, "0")}`;
  const ids = { ...(P.ids || {}) }, meta = { ...(P.lessons || {}) };
  const notesFile = courseFile(subject, `notes/${uid}.js`);
  const existing = existsSync(notesFile) ? splitUnit((await import(`${pathToFileURL(notesFile.pathname).href}?t=${Date.now()}`)).default) : [];
  // titles are identified as the syllabus parser identifies them (case and punctuation ignored), so two lessons can
  // never share an id there; texts are keyed by lesson id
  const byKey = new Map(Object.entries(ids).map(([id, t]) => [titleKey(t), id]));
  const texts = new Map(existing.map((l) => [byKey.get(titleKey(l.title)), l.text]).filter(([id]) => id));
  let next = Math.max(0, ...Object.keys(ids).map((id) => Number(id.slice(4)))) + 1;
  const claimed = new Set();   // ids given a lesson in this publish: a second lesson with the same title key waits for a rename
  const linked = [];           // lessons published in this run, for their provisional links in the mapping store
  for (const [topicId, e] of Object.entries(led.topics)) {
    if (topic && topicId !== topic) continue;
    // nothing is published unless the evidence approval still holds and every publishing check passes: sources
    // re-retrieved and current, copying checks run, review identity verified, expert where needed (evidence.mjs)
    // the topic's requirements as filed (statement ids; a lesson naming one part of a statement doesn't widen them)
    const filedIds = String(e.reqHash || "").split(",").map((x) => x.split(":").slice(0, -1).join(":")).filter(Boolean);
    const reqIds = filedIds.length ? filedIds : [...new Set((e.lessons || []).flatMap((l) => l.reqs || []))];
    const pc = publishCheck(topicId, { reqIds, fw: e.fw, ...(fetcher ? { fetcher } : {}) });
    if (!pc.ok) { for (const l of e.lessons || []) skipped.push(`${l.title} (not published: ${pc.reasons.join("; ")})`); continue; }
    const evidence = loadEvidence(topicId);
    const draft = e.file && out(e.file); if (!draft || !existsSync(draft)) continue;
    const lessons = new Map(splitUnit(readFileSync(draft, "utf8")).map((l) => [l.title, l.text]));
    for (const l of e.lessons || []) {
      const label = preview ? (l.superseded ? null : `Preview · ${LABEL[l.tier] || l.tier}`) : LABEL[l.tier]; if (!label) { skipped.push(`${l.title} (${l.tier})`); continue; }
      const text = lessons.get(l.title); if (!text || fp(text) !== l.hash) { skipped.push(`${l.title} (text changed since it was checked)`); continue; }
      // a DNEED: diagram counts towards filing, but a lesson is published only once its diagrams are drawn (config.standards)
      if (!preview && !drawnEnough(text)) { skipped.push(`${l.title} (its diagrams aren't all drawn yet: ${diagramsOf(text).needed.length} DNEED)`); continue; }
      // copying is checked again at publishing, against the corpus as it is now; a check that can't run blocks
      const cc = lessonCopyCheck(text, e.fw, evidence, l.reqs || []);
      if (cc.status !== "PASS") { skipped.push(`${l.title} (copying check ${cc.status}: ${cc.detail})`); continue; }
      const known = byKey.get(titleKey(l.title));
      // titles are unique in a unit: a second topic's lesson with the same title waits for a rename, and gets no id
      if (known && meta[known]?.topic && meta[known].topic !== topicId) { skipped.push(`${l.title} (${meta[known].topic} already published a lesson with this title)`); continue; }
      if (known && claimed.has(known)) { skipped.push(`${l.title} (another lesson in this publish has the same title)`); continue; }
      const id = known || lessonId(uid, next++), was = meta[id]; claimed.add(id);
      if (was?.hash === l.hash && was?.tier === label) continue;   // already published, unchanged
      ids[id] = l.title; byKey.set(titleKey(l.title), id);
      // every TIER: line in the draft goes; the only label is the one the ledger's tier gives
      const lines = text.split("\n").filter((x) => !/^\s*TIER:/.test(x));
      texts.set(id, [lines[0], `TIER: ${label}`, ...lines.slice(1)].join("\n"));
      meta[id] = { topic: topicId, module: placeOf(l.reqs)?.topic || e.title || topicId.split("/")[1], tier: label, hash: l.hash, reqs: l.reqs, publishedOn: today(), ...(l.approvedBy ? { approvedBy: l.approvedBy } : {}) };
      (was ? updated : added).push(`${id} ${l.title} · ${label}`);
      if (!preview) linked.push({ id, reqs: l.reqs || [], text, by: l.built?.models?.review || "content-engine" });
    }
  }
  if (!Object.keys(ids).length) return { added, updated, skipped, unit: null };
  // module membership comes from each lesson's final record, so a lesson moved to another topic appears once
  const modules = new Map();
  for (const [id, m] of Object.entries(meta)) if (texts.has(id)) { if (!modules.has(m.module)) modules.set(m.module, []); modules.get(m.module).push(id); }
  // modules in the specification's order (4.1 before 4.2), then any without one
  const rank = (idsIn) => placeOf(meta[idsIn[0]].reqs)?.ref.split(".").map(Number) || [Infinity];
  const order = [...modules].map(([m, idsIn]) => ({ m, idsIn })).sort((a, b) => { const x = rank(a.idsIn), y = rank(b.idsIn); for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? -1) !== (y[i] ?? -1)) return (x[i] ?? -1) - (y[i] ?? -1); return 0; });
  const title = unitTitle(subject, Object.fromEntries([...texts.keys()].map((id) => [id, meta[id]])));
  const syllabus = `${n}. ${title}\n${order.map(({ m, idsIn }) => `> ${m}\n${idsIn.map((id) => `* ${ids[id]}`).join("\n")}`).join("\n")}`;
  const next_P = {
    n, id: uid, title, syllabus, ids, lessons: meta,
    blurb: BLURB,
    track: { name: title, units: [n], from: "#64748b", to: "#0ea5a4" },
    qa: { standard: 3, reviewed: null, sources: null, signoff: null },
  };
  const body = order.flatMap(({ idsIn }) => idsIn.map((id) => texts.get(id))).join("\n\n");
  writeFileSync(notesFile, `// ${title}: generated by scripts/content/publish.mjs from the content engine's checked drafts
// (content/drafts/, content/ledger/${subject}.json). Each lesson's TIER: line is the label learners see. Edit the draft and
// run it back through the engine rather than editing here: the next publish replaces this file.
export default \`
${literal(body)}
\`;
`);
  writeFileSync(courseFile(subject, "published.js"), publishedJs(next_P));
  const hooks = installHooks(subject);
  const links = await linkLessons(linked);
  return { added, updated, skipped, unit: uid, hooks, links };
}

/**
 * A published lesson was written for its REQ: statements and AI-reviewed against them, so each becomes a provisional
 * link in the mapping store (owner, 26 Nov 2026): learners see "Provisionally mapped — awaiting verification", and
 * it never counts as coverage until a person verifies it. A lesson naming one part of a statement (4.1.1.1.b.ii) links
 * to that statement in part. A person's verification is never touched. The specification pages are refreshed.
 */
export async function linkLessons(lessons, { on = today() } = {}) {
  const byFw = new Map();
  for (const x of lessons) for (const id of x.reqs) {
    const fw = id.split(":")[0], ref = id.slice(fw.length + 1);
    if (!byFw.has(fw)) byFw.set(fw, []);
    const objectives = (x.text.match(new RegExp(`^\\s*REQ:\\s*${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*@([\\d,]+)`, "m"))?.[1] || "").split(",").filter(Boolean).map(Number);
    byFw.get(fw).push({ lesson: x.id, ref, objectives, by: x.by });
  }
  const out_ = [];
  for (const [fw, rows] of byFw) {
    const idx = loadIndex(fw); if (!idx) continue;
    const hash = new Map(idx.statements.map((x) => [x.ref, x.hash])), M = loadStore(fw);
    for (const r of rows) {
      const tail = r.ref.slice(r.ref.lastIndexOf(".") + 1), base = r.ref.slice(0, r.ref.lastIndexOf("."));
      const [ref, coverage] = hash.has(r.ref) ? [r.ref, "full"] : PART.test(tail) && hash.has(base) ? [base, "partial"] : [null];
      if (!ref) continue;
      const l = linkPublished(M, ref, { lesson: r.lesson, coverage, objectives: r.objectives, hash: hash.get(ref), by: r.by, on });
      out_.push(`${fw}:${ref} → ${r.lesson} (${l.status === "verified" ? "a person's verification kept" : `provisional, ${coverage}`})`);
    }
    saveStore(fw, M);
    // the map is saved: if the pages can't be rewritten, say so loudly rather than leave them showing old links
    try { const { refreshLinks } = await import("../curriculum/spec-view.mjs"); await refreshLinks(fw); }
    catch (e) { throw new Error(`STALE COVERAGE: provisional links for ${fw} are recorded, but the specification pages weren't rewritten (${e.message}). Fix the cause, then run: node scripts/curriculum/engine.mjs refresh ${fw}`); }
  }
  return out_;
}
