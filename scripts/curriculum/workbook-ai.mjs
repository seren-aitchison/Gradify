#!/usr/bin/env node
// Claude's pass over the specification workbook (Claude Sonnet 5.5, through the Message Batches API at half price):
//   - each section of a specification gets a short summary of what a student must know, in Gradify's own words, so a
//     student sees what's on the course without the board's copyrighted text being published
//   - each suggested lesson is checked: does it actually teach this section? ("teaches", "partly" or "no")
//   - a heading the PDF reader cut off is rewritten so it reads as a heading
//   - a specification whose document has no usable headings gets topics of its own, built from its bullets
//
//   node scripts/curriculum/workbook.mjs <csv folder>      first: writes the private work files this reads
//   node scripts/curriculum/workbook-ai.mjs estimate        requests, tokens and cost, without calling the API
//   node scripts/curriculum/workbook-ai.mjs submit [--only <id,id>] [--course <slug>]   sends the batch(es)
//   node scripts/curriculum/workbook-ai.mjs collect         waits for the batches, writes kit/curriculum/catalogue-ai/
//   node scripts/curriculum/workbook.mjs <csv folder>      again: folds Claude's results into the catalogue
//
// Needs ANTHROPIC_API_KEY (or an `ant auth login` profile). Reads data/curriculum/workbook/work/ (private: bullet
// text) and writes kit/curriculum/catalogue-ai/<id>.json (public: Gradify's own words and lesson verdicts only).
// The prompt tells the model not to copy the board's wording; collect also rejects any summary that shares eight or
// more consecutive words with the bullets, so nothing verbatim reaches the repository.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { propose, tokens } from "./engine.mjs";
import { lessonsOf } from "../growth/lesson-readiness.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const WORK = path.join(root, "data/curriculum/workbook/work"), STATE = path.join(root, "data/curriculum/workbook/batches.json");
const OUT = path.join(root, "kit/curriculum/catalogue-ai");
const MODEL = "claude-sonnet-5-5";
const PRICE = { in: 2 / 1e6 / 2, out: 10 / 1e6 / 2 };   // Sonnet 5.5, $ per token, halved for the Batch API
const CHUNK = 40;                                       // sections per request
const args = process.argv.slice(2), cmd = args[0], opt = (k) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : null; };

const SYSTEM = `You write revision guidance for Gradify, a free study site for students in the UK and beyond.
You are given part of an exam board's specification (its section headings and the bullet points under each) and some
Gradify lessons that might teach each section. The bullet text is the exam board's copyright: never copy it. Write in
your own plain UK English, for a student, as if explaining what the section asks of them.`;

const SECTION_SCHEMA = { type: "object", additionalProperties: false, required: ["sections"], properties: { sections: { type: "array", items: {
  type: "object", additionalProperties: false, required: ["ref", "heading", "summary", "lessons"], properties: {
    ref: { type: "string" },
    heading: { type: "string", description: "The section's heading, cleaned up: complete, at most 8 words. Keep the document's heading when it is already clear." },
    summary: { type: "string", description: "1 to 3 sentences, at most 60 words, in your own words: what a student must know or be able to do. No phrase of more than six words copied from the bullets." },
    lessons: { type: "array", items: { type: "object", additionalProperties: false, required: ["id", "verdict"], properties: {
      id: { type: "string" }, verdict: { type: "string", enum: ["teaches", "partly", "no"] } } } },
  } } } } };
const TOPIC_SCHEMA = { type: "object", additionalProperties: false, required: ["topics"], properties: { topics: { type: "array", items: {
  type: "object", additionalProperties: false, required: ["heading", "summary", "bullets"], properties: {
    heading: { type: "string", description: "A topic heading in your own words, at most 8 words." },
    summary: { type: "string", description: "1 to 3 sentences, at most 60 words, in your own words. No phrase of more than six words copied from the bullets." },
    bullets: { type: "array", items: { type: "integer" }, description: "The numbers of the bullets that belong to this topic." },
  } } } } };

const works = () => fs.readdirSync(WORK).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(path.join(WORK, f), "utf8")))
  .filter((w) => fs.existsSync(path.join(root, "kit/curriculum/catalogue", `${w.id}.json`)) || w.mode === "topics");
const lessonCache = new Map();
const lessonsFor = async (slug) => { if (!slug) return []; if (!lessonCache.has(slug)) lessonCache.set(slug, await lessonsOf([slug]).catch(() => [])); return lessonCache.get(slug); };

/** the requests for one specification: sections in chunks of 40, or one request to build topics (pure apart from lessons) */
async function requestsFor(w) {
  const base = { model: MODEL, max_tokens: 16000, output_config: { effort: "medium" }, system: SYSTEM };
  if (w.mode === "topics") {
    if (w.bullets.length < 3) return [];
    const text = `Specification: ${w.name} (${w.years})\n\nIts bullet points, numbered. The document's own headings didn't survive, so group the bullets into 4 to 20 topics a student would recognise, each with a heading and a summary in your own words. Leave out bullets about assessment, administration or the document itself.\n\n${w.bullets.map((b, i) => `${i}. ${b}`).join("\n")}`;
    return [{ custom_id: `${w.id}~t`, params: { ...base, output_config: { ...base.output_config, format: { type: "json_schema", schema: TOPIC_SCHEMA } }, messages: [{ role: "user", content: text }] } }];
  }
  const lessons = new Map((await lessonsFor(w.course)).map((x) => [x.id, x]));
  const out = [];
  for (let i = 0; i < w.sections.length; i += CHUNK) {
    const part = w.sections.slice(i, i + CHUNK);
    const ids = [...new Set(part.flatMap((x) => x.candidates))].filter((id) => lessons.has(id));
    const text = `Specification: ${w.name} (${w.years})

Lessons that might teach these sections (id: title; what the lesson teaches):
${ids.map((id) => { const L = lessons.get(id).L; return `${id}: ${L.title}; ${(L.objectives || []).slice(0, 4).join("; ")}`; }).join("\n") || "(none)"}

For every section below: clean up its heading if it is cut off or unclear; write the summary; and for each of its candidate lessons say whether the lesson teaches the section ("teaches": a student could learn this section's content from it), teaches part of it ("partly"), or doesn't ("no"). Judge from what the lesson teaches, not from shared words. Return every section, in order, with its ref unchanged.

${part.map((x) => `## ${x.ref} ${x.title}\nCandidate lessons: ${x.candidates.filter((id) => lessons.has(id)).join(", ") || "none"}\n${x.bullets.map((b) => `- ${b}`).join("\n") || "- (no bullets were read for this section)"}`).join("\n\n")}`;
    out.push({ custom_id: `${w.id}~${i / CHUNK}`, params: { ...base, output_config: { ...base.output_config, format: { type: "json_schema", schema: SECTION_SCHEMA } }, messages: [{ role: "user", content: text }] } });
  }
  return out;
}

async function allRequests() {
  let list = works();
  if (opt("only")) { const ids = new Set(opt("only").split(",")); list = list.filter((w) => ids.has(w.id)); }
  if (opt("course")) list = list.filter((w) => w.course === opt("course"));
  const reqs = []; for (const w of list) reqs.push(...await requestsFor(w));
  return { list, reqs };
}

const ADMIN = /\b(editions?|course titles?|qualification titles?|assessment (objectives|arrangements|overview)|entry (codes|requirements)|administration|introduction to (the|this) (specification|qualification)|how (it|this) is assessed|weightings?|grading|resits?|key dates)\b/i;
/** eight consecutive words shared with the bullets means copied, not summarised */
const copied = (summary, bullets) => {
  const w = summary.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(Boolean), src = ` ${bullets.join(" ").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ")} `;
  for (let i = 0; i + 8 <= w.length; i++) if (src.includes(` ${w.slice(i, i + 8).join(" ")} `)) return true;
  return false;
};

async function writeResult(w, list) {
    if (!w) return 0; const id = w.id; let rejected = 0;
    const prev = fs.existsSync(path.join(OUT, `${id}.json`)) ? JSON.parse(fs.readFileSync(path.join(OUT, `${id}.json`), "utf8")) : {};
    if (w.mode === "topics") {
      const topics = list.find(([p]) => p === "t")?.[1].topics || [];
      const lessons = await lessonsFor(w.course), titleOf = new Map(lessons.map((x) => [x.id, new Set(tokens(x.L.title))]));
      const clean = [];
      for (const t of topics) {
        const bullets = t.bullets.map((i) => w.bullets[i]).filter(Boolean);
        if (copied(t.summary, w.bullets)) { rejected++; continue; }
        // a topic about the course's administration isn't something to learn ("Choosing editions for study", "Course titles")
        if (ADMIN.test(t.heading)) continue;
        let ls = [];
        if (lessons.length && bullets.length) {
          const p = propose(bullets.map((text, k) => ({ ref: `t#${k}`, section: "t", title: t.heading, text })), lessons, { top: 3, context: () => t.heading });
          const score = new Map(); for (const x of p) for (const cnd of x.candidates.filter((y) => y.band !== "weak")) score.set(cnd.id, (score.get(cnd.id) || 0) + cnd.score);
          const head = new Set(tokens(`${t.heading} ${t.summary}`));
          ls = [...score].sort((a, b) => b[1] - a[1]).filter(([lid]) => [...(titleOf.get(lid) || [])].some((x) => head.has(x))).slice(0, 3).map(([lid]) => ({ id: lid, band: "moderate" }));
        }
        clean.push({ heading: t.heading.slice(0, 90), summary: t.summary.slice(0, 600), lessons: ls });
      }
      fs.writeFileSync(path.join(OUT, `${id}.json`), JSON.stringify({ id, model: MODEL, at: new Date().toISOString().slice(0, 10), topics: clean }) + "\n");
    } else {
      const bulletsOf = new Map(w.sections.map((x) => [x.ref, x.bullets])), refs = new Set(w.sections.map((x) => x.ref));
      const got = new Map((prev.sections || []).map((x) => [x.ref, x]));
      // a subagent may return the whole "## <ref> <heading>" line as the ref: map it back to the longest ref it starts with
      const byLength = [...refs].sort((a, b) => b.length - a.length);
      const refOf = (r) => { r = String(r).trim(); return refs.has(r) ? r : byLength.find((x) => r.startsWith(`${x} `)) || null; };
      for (const [, data] of list) for (const x of data.sections || []) {
        x.ref = refOf(x.ref); if (!x.ref) continue;
        if (copied(x.summary, bulletsOf.get(x.ref) || [])) { rejected++; x.summary = ""; }
        if (!(bulletsOf.get(x.ref) || []).length) x.summary = "";   // nothing was read for it: a summary would be a guess
        const cand = new Set(w.sections.find((y) => y.ref === x.ref)?.candidates || []);
        got.set(x.ref, { ref: x.ref, heading: x.heading.slice(0, 90), summary: x.summary.slice(0, 600), lessons: x.lessons.filter((l) => cand.has(l.id)) });
      }
      fs.writeFileSync(path.join(OUT, `${id}.json`), JSON.stringify({ id, model: MODEL, at: new Date().toISOString().slice(0, 10), sections: w.sections.map((x) => got.get(x.ref)).filter(Boolean) }) + "\n");
    }
    return rejected;
}

const client = async () => { const { default: Anthropic } = await import("@anthropic-ai/sdk"); return new Anthropic(); };

if (cmd === "estimate") {
  const { list, reqs } = await allRequests();
  const inTok = reqs.reduce((a, r) => a + (r.params.system.length + r.params.messages[0].content.length) / 3.6, 0);
  const sections = list.reduce((a, w) => a + (w.mode === "topics" ? 10 : w.sections.length), 0);
  const outTok = sections * 140 + reqs.length * 1500;   // ~140 tokens a section, plus thinking per request
  console.log(`${list.length} specifications, ${reqs.length} requests, ~${Math.round(inTok / 1e6 * 10) / 10}M input tokens, ~${Math.round(outTok / 1e6 * 10) / 10}M output tokens`);
  console.log(`Estimated cost on ${MODEL} through the Batch API: about $${Math.round(inTok * PRICE.in + outTok * PRICE.out)}`);
} else if (cmd === "submit") {
  const { reqs } = await allRequests(), c = await client(), ids = [];
  // a batch holds up to 100,000 requests or 256 MB: send in slices well under both
  for (let i = 0; i < reqs.length; i += 2000) {
    const b = await c.messages.batches.create({ requests: reqs.slice(i, i + 2000) });
    ids.push(b.id); console.log(`batch ${b.id}: ${Math.min(2000, reqs.length - i)} requests`);
  }
  const state = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, "utf8")) : { batches: [] };
  state.batches.push(...ids.map((id) => ({ id, at: new Date().toISOString(), model: MODEL })));
  fs.writeFileSync(STATE, JSON.stringify(state, null, 2));
  console.log(`Sent ${reqs.length} requests. Run \`node scripts/curriculum/workbook-ai.mjs collect\` (usually done within an hour; at most 24).`);
} else if (cmd === "collect") {
  const c = await client(), state = JSON.parse(fs.readFileSync(STATE, "utf8")), byWork = new Map(works().map((w) => [w.id, w]));
  fs.mkdirSync(OUT, { recursive: true });
  const parts = new Map(); let ok = 0, bad = 0, rejected = 0;
  for (const s of state.batches.filter((x) => !x.collected)) {
    let b; while ((b = await c.messages.batches.retrieve(s.id)).processing_status !== "ended") { console.log(`${s.id}: ${b.processing_status}, ${b.request_counts.processing} still processing`); await new Promise((r) => setTimeout(r, 60_000)); }
    for await (const r of await c.messages.batches.results(s.id)) {
      if (r.result.type !== "succeeded") { bad++; console.warn(`${r.custom_id}: ${r.result.type}`); continue; }
      const msg = r.result.message;
      if (msg.stop_reason === "refusal" || msg.stop_reason === "max_tokens") { bad++; console.warn(`${r.custom_id}: ${msg.stop_reason}`); continue; }
      const text = msg.content.filter((x) => x.type === "text").map((x) => x.text).join("");
      let data; try { data = JSON.parse(text); } catch { bad++; console.warn(`${r.custom_id}: not JSON`); continue; }
      const [id, part] = r.custom_id.split("~"); if (!parts.has(id)) parts.set(id, []); parts.get(id).push([part, data]); ok++;
    }
    s.collected = new Date().toISOString();
  }
  for (const [id, list] of parts) rejected += await writeResult(byWork.get(id), list);
  fs.writeFileSync(STATE, JSON.stringify(state, null, 2));
  console.log(`${ok} requests read, ${bad} failed (re-run submit with --only for those), ${rejected} summaries rejected as too close to the board's wording. Now run workbook.mjs again to fold them in.`);
} else if (cmd === "jobs") {
  // the same work for Claude in this session (subagents) instead of the API: the prompts in job files of about 50,000
  // tokens each, Gradify's own courses first. Each subagent reads one job file and writes one raw result per request
  // to data/curriculum/workbook/raw/<custom_id>.json; `ingest` checks and imports them
  const JOBS = path.join(root, "data/curriculum/workbook/jobs"), RAW = path.join(root, "data/curriculum/workbook/raw");
  fs.rmSync(JOBS, { recursive: true, force: true }); fs.mkdirSync(JOBS, { recursive: true }); fs.mkdirSync(RAW, { recursive: true });
  const done = new Set(fs.readdirSync(RAW).map((f) => f.replace(/\.json$/, "")));
  // requests already imported (in catalogue-ai/) are done too, so a fresh checkout doesn't redo them: a topics request
  // once its specification has a result, a sections request once every one of its sections has one
  const imported = (cid) => {
    const [id, part] = cid.split("~"), f = path.join(OUT, `${id}.json`); if (!fs.existsSync(f)) return false;
    if (part === "t") return true;
    const have = new Set((JSON.parse(fs.readFileSync(f, "utf8")).sections || []).map((x) => x.ref)), w = list.find((x) => x.id === id);
    return !!w && w.sections.slice(Number(part) * CHUNK, (Number(part) + 1) * CHUNK).every((x) => have.has(x.ref));
  };
  let { list, reqs } = await allRequests();
  reqs = reqs.filter((r) => !imported(r.custom_id));
  const course = new Map(list.map((w) => [w.id, w.course]));
  reqs = reqs.filter((r) => !done.has(r.custom_id)).sort((a, b) => Number(!course.get(a.custom_id.split("~")[0])) - Number(!course.get(b.custom_id.split("~")[0])));
  const budget = Number(opt("chars") || 180000), jobs = []; let cur = [], size = 0;
  for (const r of reqs) { const n = r.params.messages[0].content.length; if (cur.length && size + n > budget) { jobs.push(cur); cur = []; size = 0; } cur.push(r); size += n; }
  if (cur.length) jobs.push(cur);
  jobs.forEach((j, i) => {
    const schema = (r) => JSON.stringify(r.params.output_config.format.schema);
    fs.writeFileSync(path.join(JOBS, `job-${String(i + 1).padStart(3, "0")}.md`), `# Job ${i + 1} of ${jobs.length}: ${j.length} requests\n\n${SYSTEM}\n\nFor each request below, write ONLY a JSON object matching its schema to the file named, with the Write tool. One file per request.\n\n${j.map((r) => `---\n## Request ${r.custom_id}\nWrite to: ${path.join(RAW, `${r.custom_id}.json`)}\nSchema: ${schema(r)}\n\n${r.params.messages[0].content}`).join("\n\n")}\n`);
  });
  console.log(`${reqs.length} requests left in ${jobs.length} job files (${JOBS}); the first ${jobs.findIndex((j) => j.some((r) => !course.get(r.custom_id.split("~")[0]))) + 1 || jobs.length} cover Gradify's own courses`);
} else if (cmd === "ingest") {
  // check and import what the subagents wrote: every result is validated, copied wording is rejected, and lesson
  // verdicts are kept only for lessons that were offered
  const RAW = path.join(root, "data/curriculum/workbook/raw"), byWork = new Map(works().map((w) => [w.id, w])), parts = new Map();
  let ok = 0, bad = 0, rejected = 0;
  for (const f of fs.readdirSync(RAW).filter((x) => x.endsWith(".json"))) {
    // a subagent may still be writing a file from the last two minutes: leave it for the next ingest
    if (Date.now() - fs.statSync(path.join(RAW, f)).mtimeMs < 120_000) continue;
    const cid = f.replace(/\.json$/, ""), [id, part] = cid.split("~");
    let data; try { data = JSON.parse(fs.readFileSync(path.join(RAW, f), "utf8")); } catch { bad++; console.warn(`${cid}: not JSON`); fs.unlinkSync(path.join(RAW, f)); continue; }
    const valid = part === "t" ? Array.isArray(data.topics) && data.topics.every((t) => typeof t.heading === "string" && typeof t.summary === "string" && Array.isArray(t.bullets))
      : Array.isArray(data.sections) && data.sections.every((x) => typeof x.ref === "string" && typeof x.heading === "string" && typeof x.summary === "string" && Array.isArray(x.lessons));
    if (!valid) { bad++; console.warn(`${cid}: wrong shape`); fs.unlinkSync(path.join(RAW, f)); continue; }
    if (!parts.has(id)) parts.set(id, []); parts.get(id).push([part, data]); ok++;
  }
  fs.mkdirSync(OUT, { recursive: true });
  for (const [id, list] of parts) rejected += await writeResult(byWork.get(id), list);
  console.log(`${ok} results imported for ${parts.size} specifications, ${bad} removed (re-run jobs for them), ${rejected} summaries rejected as too close to the board's wording.`);
} else {
  console.log("Usage: workbook-ai.mjs estimate | submit [--only <ids>] [--course <slug>] | collect");
}
