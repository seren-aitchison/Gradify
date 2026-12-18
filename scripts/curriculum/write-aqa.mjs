#!/usr/bin/env node
// A subject's AQA lessons, written from the specification by many cheap writers at once: the brief, one template lesson,
// the statements of each lesson and the diagrams that fit them, in one self-contained packet per writer. The writer
// checks its own draft with the full lesson gates; `ship` publishes every clean draft in one publish and one rebuild.
// The handover is docs/handover/CHEMISTRY.md.
//
//   node scripts/curriculum/write-aqa.mjs plan    [--subject chemistry] [--fw aqa-gcse-chemistry,aqa-a-level-chemistry]
//        every statement no published lesson teaches yet (no REQ: line names it), grouped into lessons: consecutive
//        subsections of one AQA section, 5–9 statements a lesson
//   node scripts/curriculum/write-aqa.mjs packets [--per 3] [--only 01,02]   write-NN.md, one per writer
//   node scripts/curriculum/write-aqa.mjs status   which packets have a clean draft
//   node scripts/curriculum/write-aqa.mjs ship    [--only 01,02]   check every draft, publish the clean ones once, rebuild
//
// The statements are AQA's text (copyright), so plans, packets and drafts stay in git-ignored
// data/curriculum/workbook/aqa/<subject>/. Writer prompt (one subagent per packet):
//   "Read <path>/write-NN.md in one call and follow it exactly."
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { tokens } from "./engine.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const args = process.argv.slice(2), cmd = args[0], opt = (k, d = null) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const SUBJECT = opt("subject", "chemistry"), FWS = opt("fw", `aqa-gcse-${SUBJECT},aqa-a-level-${SUBJECT}`).split(",");
const DIR = path.join(root, "data/curriculum/workbook/aqa", SUBJECT), rel = (p) => path.relative(root, p);
const P = (n, ext) => path.join(DIR, `write-${n}.${ext}`);
fs.mkdirSync(DIR, { recursive: true });

const published = async () => (await import(`../../kit/courses/${SUBJECT}/published.js?t=${Date.now()}`).catch(() => ({ PUBLISHED: {} }))).PUBLISHED;
const notesOf = async (P) => (P.id ? fs.readFileSync(path.join(root, `kit/courses/${SUBJECT}/notes/${P.id}.js`), "utf8") : "");

// ---------- plan ----------
async function plan() {
  const Pub = await published(), notes = await notesOf(Pub), taught = new Set([...notes.matchAll(/^REQ:\s*(\S+)/gm)].map((m) => m[1]));
  const lessons = [];
  for (const fw of FWS) {
    const f = path.join(root, `data/curriculum/specs/${fw}.json`);
    if (!fs.existsSync(f)) throw new Error(`${fw}: import its text first (docs/handover/CHEMISTRY.md)`);
    const st = JSON.parse(fs.readFileSync(f, "utf8")).statements.filter((x) => !taught.has(`${fw}:${x.ref}`))
      .filter((x) => x.section.split(".").length > 2);   // a top-level "3.1" statement is the contents list, not content
    // by AQA section (three levels, "4.1.1"), then subsection (four levels): a lesson takes whole subsections in order
    const secs = new Map();
    for (const x of st) { const k = x.topic?.[1] || x.ref.split(".").slice(0, 3).join("."), s = secs.get(k) || secs.set(k, new Map()).get(k); (s.get(x.section) || s.set(x.section, []).get(x.section)).push(x); }
    for (const subs of secs.values()) {
      const out = []; let cur = null;
      for (const items of subs.values()) {
        if (cur && cur.items.length >= 5) { out.push(cur); cur = null; }
        if (cur && cur.items.length + items.length > 9) { out.push(cur); cur = null; }
        cur ||= { fw, items: [] }; cur.items.push(...items);
      }
      if (cur) { const last = out.at(-1); if (last && cur.items.length < 3 && last.items.length + cur.items.length <= 11) last.items.push(...cur.items); else out.push(cur); }
      lessons.push(...out);
    }
  }
  const L = lessons.map((l, i) => ({ n: i + 1, fw: l.fw, titles: [...new Set(l.items.map((x) => `${x.section} ${x.title}`))], refs: l.items.map((x) => x.ref) }));
  fs.writeFileSync(path.join(DIR, "plan.json"), JSON.stringify(L));
  const by = (fw) => L.filter((l) => l.fw === fw);
  console.log(`${L.length} lessons to write (${FWS.map((fw) => `${fw}: ${by(fw).length} lessons, ${by(fw).reduce((m, l) => m + l.refs.length, 0)} statements`).join("; ")}); ${taught.size} statements already taught`);
}

// ---------- packets ----------
// the chemistry diagram library, ranked against a lesson's statements by shared distinctive words
function diagrams() {
  const dir = path.join(root, "kit/diagrams/specs"), pre = { chemistry: "chem-", biology: "bio-", physics: "phys-" }[SUBJECT];
  return fs.readdirSync(dir).filter((f) => f.startsWith(pre)).map((f) => { const j = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")); return { id: j.id, line: `${j.id}: ${j.title}. ${j.caption}`.replace(/\s+/g, " "), w: new Set(tokens(`${j.title} ${j.lesson} ${j.caption}`)) }; });
}
// the open textbook a subject's SRC: line cites
const BOOK = { chemistry: "an OpenStax Chemistry 2e", biology: "an OpenStax Biology 2e", physics: "an OpenStax College Physics 2e (or University Physics)" }[SUBJECT] || "an OpenStax";
const SOURCE_NOTE = `
Where a lesson has SOURCE lines, they are Gradify's own published ${SUBJECT} lessons that already teach those statements
(written for university, so often deeper than needed): reuse their facts, worked examples and D: diagram ids wherever
they fit this level, rewriting them for this exam course. Reusing them is the point: write new material only
for what they don't cover. Their text is Gradify's, so copying their sentences is fine.`;
const BRIEF = (n, fw, draft, template, titles) => `Gradify writer packet ${n}: write the ${fw.includes("gcse") ? "GCSE" : "A level"} ${SUBJECT} lessons below, one lesson per LESSON block.

The STATEMENTS are AQA's specification text (copyright): teach every one, in Gradify's own words, never 8 words in a row
from them (the checker refuses it). Write to the standard and in exactly the format of the TEMPLATE lesson: same line
kinds in the same order, the same depth, voice and level of care. Keep the template's own topic out of yours.${SOURCE_NOTE}

Every lesson has:
- "## <Title>": a plain topic title, new (not one of these: ${titles.join("; ")}).
- S: (3–4 sentences), LV: ${fw.includes("gcse") ? '"GCSE · Foundation and Higher" ("GCSE · Higher" if every statement is Higher tier only)' : '"A level · AS and A level"'}, 2–4 O: objectives.
- One "REQ: ${fw}:<ref> @<objective numbers>" line for EVERY statement ref listed, naming the objectives that teach it.
- 3–5 H: sections (each "H: <heading> @<objective>"): P: paragraphs, "- **term**: ..." lists, X: worked examples with ">"
  steps, !: misconceptions, a HOOK: in one or two sections, and a K: line closing every section.${fw.includes("gcse") ? " Higher tier only\n  statements go in their own section headed \"... (Higher tier)\"." : " A level only statements are\n  marked in the text (\"A level only: ...\")."}
- Questions tagged with objectives, every objective tested, at least 6 across the lesson: M<level>@<obj> (one right
  answer then three wrong ones of similar length, then an explanation), MS (right ones ; wrong ones), SA (model answer |
  mark points), NUM (answer | tolerance | unit | explanation whose working recomputes, written "a × b = c").
- Exactly three EXAM<marks>#NEW-e1, #NEW-e2, #NEW-e3 questions, as in the template: the question starts with a command
  word (state, name, give, identify, define, outline, describe, explain, suggest, compare, evaluate, discuss, calculate,
  predict, justify); as many mark points as marks; the model answer uses the key words of every mark point; "→" marks
  a linking point.
- Diagrams: at least 3 distinct D: lines, each on its own line after the paragraph it illustrates. Use only ids from
  DIAGRAMS below, and only where the caption fits your text and level. If fewer than 3 fit, add at most one
  "DNEED: <exactly what to draw, with every label and value>" line per lesson.
- EV: 1–3 lines, T: 5–9 terms, Q: 6–8 cards, SUM: 5–6 lines, and two SRC: lines: the AQA section, as in the template
  (with this specification's title, code, section and URL), and ${BOOK} section with its real page URL.
- Every calculation and every number you state must be right: the checker recomputes them.

Then:
1. One Write call: every lesson, one after another, to ${draft}
2. Run: node scripts/content/ship-lessons.mjs check ${draft} --subject ${SUBJECT}
   Fix each reported problem with Edit and run it again, until it prints "✓ gates, lesson standard and exam mark schemes".
   At most 6 rounds.
3. Reply with one line only: "packet ${n}: clean" or "packet ${n}: <what is left>".
Read no other file. Do not publish, commit or change anything else.`;

async function packets() {
  const Pub = await published(), notes = await notesOf(Pub), plan = JSON.parse(fs.readFileSync(path.join(DIR, "plan.json"), "utf8"));
  const per = Number(opt("per", 3)), only = opt("only")?.split(","), lib = diagrams();
  // a subject without its exam unit yet takes the format from chemistry's first exam lesson
  const tnotes = notes || fs.readFileSync(path.join(root, "kit/courses/chemistry/notes/u21.js"), "utf8");
  const template = tnotes.slice(tnotes.indexOf("\n## ") + 1).split(/\n(?=## )/)[0].replace(/\\([\\`$])/g, "$1").replace(/^TIER:.*\n/m, "").trim();
  const titles = Object.values(Pub.ids || {});
  const spec = Object.fromEntries(FWS.map((fw) => [fw, new Map(JSON.parse(fs.readFileSync(path.join(root, `data/curriculum/specs/${fw}.json`), "utf8")).statements.map((x) => [x.ref, x]))]));
  // a packet takes lessons of one specification only, so its brief and level are one
  const groups = []; for (const l of plan) { const g = groups.at(-1); if (g && g.length < per && g[0].fw === l.fw) g.push(l); else groups.push([l]); }
  const src = await sources();
  let chars = 0;
  groups.forEach((gs, i) => {
    const n = String(i + 1).padStart(2, "0"); if (only && !only.includes(n)) return;
    if (fs.existsSync(P(n, "draft.txt"))) return;   // a draft is never overwritten: delete it to write the packet again
    const parts = [BRIEF(n, gs[0].fw, P(n, "draft.txt"), template, titles), `\n=== TEMPLATE lesson (format and standard; not its content)\n${template}`];
    for (const l of gs) {
      const items = l.refs.map((r) => spec[l.fw].get(r)), w = new Set(items.flatMap((x) => tokens(`${x.title} ${x.text}`)));
      const D = lib.map((d) => ({ d, s: [...d.w].filter((t) => w.has(t)).length / Math.sqrt(d.w.size + 1) })).sort((a, b) => b.s - a.s).slice(0, 10).map((x) => x.d.line.slice(0, 200));
      parts.push(`\n=== LESSON ${l.n} (${l.fw}: ${l.titles.join("; ")})`, "STATEMENTS:", ...items.map((x) => `- ${x.ref}${x.higherTier ? " (Higher tier only)" : ""}${x.aLevelOnly ? " (A level only)" : ""} [${x.kind}]: ${x.text.replace(/\s+/g, " ")}`),
        "DIAGRAMS (id: title. caption):", ...D.map((x) => `- ${x}`), ...src(l.fw, l.refs));
    }
    const text = parts.join("\n") + "\n"; chars += text.length;
    fs.writeFileSync(P(n, "md"), text);
  });
  console.log(`${plan.length} lessons → ${groups.length} packets, about ${Math.round(chars / 4000)}k tokens to read in all, in ${rel(DIR)}/`);
  console.log(`writer prompt: "Read ${rel(DIR)}/write-NN.md in one call and follow it exactly."`);
}

// the subject's existing lessons (kit/courses/<subject>/reqs.js links them to AQA statements): the two that teach most
// of a lesson's statements, cut to their teaching lines, so the writer adapts Gradify's own text and diagrams
async function sources() {
  const f = path.join(root, `kit/courses/${SUBJECT}/reqs.js`); if (!fs.existsSync(f)) return () => [];
  const { REQS } = await import(`../../kit/courses/${SUBJECT}/reqs.js`), { splitUnit } = await import("../content/shorthand.mjs");
  const units = new Map();
  for (const id of new Set(Object.keys(REQS).map((x) => x.split("-")[0]))) {
    try { units.set(id, splitUnit((await import(`../../kit/courses/${SUBJECT}/notes/${id}.js`)).default)); } catch { units.set(id, []); }
  }
  const text = (id) => { const [u, k] = id.split("-"); return units.get(u)?.[+k - 1]; };
  return (fw, refs) => {
    const want = new Set(refs.map((r) => `${fw}:${r}`));
    const best = Object.entries(REQS).map(([id, v]) => [id, v.reqs.filter((r) => want.has(r)).length]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 2);
    const out = [];
    for (const [id] of best) {
      const l = text(id); if (!l) continue;
      const lines = l.text.split("\n").filter((x) => /^(P:|- |X:|> |D:|!:|K:)/.test(x)).join("\n").slice(0, 2500);
      out.push(`SOURCE ${id} "${l.title}":`, lines);
    }
    return out;
  };
}

// ---------- status / ship ----------
const drafts = () => fs.readdirSync(DIR).map((f) => f.match(/^write-(\d+)\.draft\.txt$/)?.[1]).filter(Boolean).filter((n) => !fs.existsSync(P(n, "shipped")));
const check = (file) => { try { return { ok: true, out: execFileSync("node", ["scripts/content/ship-lessons.mjs", "check", file, "--subject", SUBJECT], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }) }; } catch (e) { return { ok: false, out: `${e.stdout || ""}${e.stderr || ""}` }; } };
function status() {
  const all = fs.readdirSync(DIR).map((f) => f.match(/^write-(\d+)\.md$/)?.[1]).filter(Boolean), d = new Set(drafts()), shipped = all.filter((n) => fs.existsSync(P(n, "shipped")));
  console.log(`${all.length} packets: ${shipped.length} shipped, ${d.size} drafted and waiting, ${all.length - shipped.length - d.size} not written (${all.filter((n) => !d.has(n) && !shipped.includes(n)).join(",")})`);
}
async function ship() {
  const Pub = await published(), known = new Set(Object.values(Pub.ids || {}).map((t) => t.toLowerCase()));
  const ns = opt("only")?.split(",") || drafts(), good = [], seen = new Set();
  for (const n of ns) {
    const r = check(P(n, "draft.txt")), titles = [...fs.readFileSync(P(n, "draft.txt"), "utf8").matchAll(/^## (.+)$/gm)].map((m) => m[1].trim().toLowerCase());
    // publish replaces a lesson with the same title: a draft may never reuse a published title, or another draft's
    const clash = titles.find((t) => known.has(t) || seen.has(t));
    if (!r.ok || clash) { console.log(`packet ${n}: not shipped (${clash ? `title "${clash}" is taken` : r.out.split("\n").filter((l) => /✗/.test(l)).slice(0, 2).join(" · ")})`); continue; }
    titles.forEach((t) => seen.add(t)); good.push(n);
  }
  if (!good.length) return console.log("nothing to ship");
  const all = path.join(DIR, "ship.txt"); fs.writeFileSync(all, good.map((n) => fs.readFileSync(P(n, "draft.txt"), "utf8").trim()).join("\n\n") + "\n");
  const run = (...a) => execFileSync("node", ["scripts/content/ship-lessons.mjs", ...a, "--subject", SUBJECT], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"], maxBuffer: 256e6 });
  console.log(run("publish", all).split("\n")[0]);
  run("rebuild");
  for (const n of good) fs.writeFileSync(P(n, "shipped"), new Date().toISOString());
  console.log(`shipped packets ${good.join(", ")}. Then: npm test, commit, bash scripts/content/clean-test.sh, push`);
}

const CMDS = { plan, packets, status, ship };
if (!CMDS[cmd]) { console.error("usage: write-aqa.mjs plan | packets [--per 3] | status | ship  [--subject chemistry]"); process.exit(1); }
await CMDS[cmd]();
