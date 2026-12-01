#!/usr/bin/env node
// local-writer: rewrite every Gradify lesson with a local model (Ollama), one lesson per call, so it runs on an
// 8 GB GPU and costs no Claude tokens. Drafts go to content/rewrite/ and never touch the live course until `apply`.
//
//   node scripts/local-writer.mjs status [--course c]                 one line per course: done / failed / left
//   node scripts/local-writer.mjs run [--course c] [--unit u03] [--limit n] [--model m] [--retry]
//                                                                      rewrite the next lessons (resumable; Ctrl-C safe);
//                                                                      failed lessons are skipped unless --retry
//   node scripts/local-writer.mjs apply --course c [--unit u03]       put finished units into kit/courses/<c>/notes/
//   node scripts/local-writer.mjs show --course c --unit u03 --lesson 4   print one draft (for checking by eye)
//
// Model: qwen2.5:3b on machines with 12 GB of memory or less (about 2 GB, so it fits beside other open apps on an
// 8 GB Mac), qwen2.5:7b otherwise. Set OLLAMA_HOST to use another machine's Ollama, LW_MODEL or --model to pick
// another model, LW_CTX for the context size. Start Ollama with OLLAMA_FLASH_ATTENTION=1 OLLAMA_KV_CACHE_TYPE=q8_0
// to halve the memory its context uses.
//
// Per lesson: the current lesson + a compressed format brief go to the model; the reply is parsed with the site's own
// parser (kit/course/notes.js) and checked against the course hard checks; if it fails, only the errors and the draft
// go back for one or two repair passes. A lesson that still fails keeps its current text and is marked failed.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { totalmem } from "node:os";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "content/rewrite");
const argv = process.argv.slice(2), cmd = argv[0] || "status";
const opt = (k, d = null) => { const i = argv.indexOf(`--${k}`); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
// 8 GB machines (a MacBook Air shares its 8 GB between macOS, open apps and the model): the 3B model (about 2 GB).
// More memory: the 7B model (about 4.7 GB), which writes better. --model or LW_MODEL overrides either.
const SMALL = totalmem() <= 12 * 2 ** 30;
const MODEL = opt("model", process.env.LW_MODEL || (SMALL ? "qwen2.5:3b" : "qwen2.5:7b"));
const HOST = (process.env.OLLAMA_HOST || "http://127.0.0.1:11434").replace(/\/$/, "").replace(/^(?!https?:)/, "http://");
const CTX = Number(process.env.LW_CTX || (SMALL ? 6144 : 8192)), TRIES = Number(opt("tries", 3));
const { parseNotes } = await import(join(ROOT, "kit/course/notes.js"));
const say = (s) => console.log(s);

// ---------- the brief: everything the model needs, as short as it can be (sent with every lesson) ----------
const BRIEF = `You rewrite the teaching text of one lesson for Gradify, a UK revision site. Output ONLY the lesson in this plain-text format, then END.
Keep every correct fact of the original; fix anything wrong; explain clearly for the level in LV. British spelling (behaviour, organise, colour).
Lines (one per line, tag then colon):
## <exact title given>
LV: <keep the original>
S: 1-2 sentence lead
O: objective (3 lines, start with a verb)
H: section heading (3-5 sections; each followed by P: paragraphs or - bullets)
P: explanation
K: one key idea (1-2 lines)
!: common mistake and the correct idea (1-2 lines)
X: worked example question, then lines starting "> " for each step, last step is the answer (only if the topic has calculations or methods)
T: term | definition (3-6 lines)
Q: flashcard question | answer (6-10 lines, one fact each)
SUM: summary point (3 lines)
Do NOT write quiz questions (M1:, M2:, M3:, TF:, MS:, SEQ:, MATCH:, SA:, NUM:) or D:, IX:, SRC: lines: they are kept from the original automatically.
No markdown except **bold**. Each line once.`;

// ---------- the course hard checks (scripts/qa-courses.mjs), for one lesson ----------
function check(text, title, origQs = null) {
  const L = parseNotes(text)[0], e = [];
  if (!L) return ["no '## Title' line"];
  if (L.title.trim() !== title.trim()) e.push(`title must be exactly "## ${title}"`);
  if (!L.lead) e.push("missing S: lead");
  if (L.objectives.length < 2) e.push("need 3 O: objectives");
  if (L.blocks.filter((b) => b.t === "h").length < 3) e.push("need at least 3 H: sections");
  if (!L.blocks.some((b) => b.t === "key")) e.push("missing K: key idea");
  if (!L.blocks.some((b) => b.t === "pit")) e.push("missing !: common mistake");
  if (L.terms.length < 3) e.push("need at least 3 T: terms (term | definition)");
  if (new Set(L.cards.map(([q]) => q.toLowerCase())).size < 6) e.push("need at least 6 different Q: flashcards (question | answer)");
  if (L.summary.length < 3) e.push("need 3 SUM: lines");
  const mcq = L.mcq;
  if (origQs !== null) return e;   // quiz questions are the original's, unchanged: the course QA already covers them
  if (mcq.length < 3) e.push("need M1:, M2: and M3: questions (question | right | wrong | wrong | wrong | why)");
  for (const m of mcq) {
    if (m.wrong.length < 3) e.push(`question "${m.q.slice(0, 40)}…" needs 3 wrong options`);
    if (!m.why || m.why.length < 20) e.push(`question "${m.q.slice(0, 40)}…" needs a full why`);
    if (m.right && m.q.toLowerCase().includes(m.right.toLowerCase()) && m.right.length > 3) e.push(`question "${m.q.slice(0, 40)}…" gives its answer away`);
  }
  if (new Set(mcq.map((m) => m.q.toLowerCase())).size < mcq.length) e.push("two M questions are the same");
  const dia = L.blocks.filter((b) => b.t === "dg" || b.t === "dia").length + L.needs.length;
  if (dia < 3) e.push("need 3 diagrams: keep D:/DIA: lines and add DNEED: lines");
  return e;
}
// what the model may write; everything else in its reply is dropped
const MODEL_TAGS = /^(## |LV:|S:|O:|H:|P:|- |K:|!:|X:|> |T:|Q:|SUM:|DNEED:|E:|DEEP:)/;
const QUESTION = /^(M[123]?|TF|MS|SEQ|MATCH|SA|NUM)[123]?(#[a-z0-9-]+)?(@[\d,]+)?:/;
const UK = [["behavior", "behaviour"], ["color", "colour"], ["favor", "favour"], ["honor", "honour"], ["labor", "labour"], ["neighbor", "neighbour"], ["center", "centre"], ["fiber", "fibre"], ["liter", "litre"], ["meter", "metre"], ["organiz", "organis"], ["recogniz", "recognis"], ["realiz", "realis"], ["analyz", "analys"], ["catalog", "catalogue"], ["defense", "defence"], ["aluminum", "aluminium"], ["sulfur", "sulphur"], ["fetus", "foetus"], ["estrogen", "oestrogen"], ["hemoglobin", "haemoglobin"], ["anemia", "anaemia"], ["esophag", "oesophag"]];
const british = (t) => UK.reduce((x, [us, uk]) => x.replace(new RegExp(`\\b${us}`, "g"), uk).replace(new RegExp(`\\b${us[0].toUpperCase()}${us.slice(1)}`, "g"), uk[0].toUpperCase() + uk.slice(1)), t);
function sanitise(reply, orig, title) {
  const seen = new Set(), out = [];
  for (let l of reply.split("\n")) {
    l = l.trim(); if (!l || !MODEL_TAGS.test(l) || QUESTION.test(l)) continue;
    if (l.startsWith("## ")) { if (out.length) break; l = `## ${title}`; }   // one lesson only, with the exact title
    const k = l.toLowerCase(); if (seen.has(k)) continue; seen.add(k); out.push(british(l));
  }
  if (!out.length || !out[0].startsWith("## ")) out.unshift(`## ${title}`);
  const lv = orig.split("\n").find((x) => x.trim().startsWith("LV:"));
  for (let i = out.length - 1; i >= 0; i--) if (out[i].startsWith("LV:")) out.splice(i, 1);
  if (lv) out.splice(1, 0, lv.trim());
  for (let i = 0; i < out.length; i++) if (out[i].startsWith("DNEED:")) out[i] = "DNEED: " + out[i].replace(/\bDNEED:\s*/g, "").replace(/^(The \w+ )?(diagram \d+:?\s*)/i, "").trim().slice(0, 220);
  // the original's quiz questions (permanent ids), diagrams, interactives and sources, verbatim and in order
  const kept = orig.split("\n").map((x) => x.trim()).filter((x) => QUESTION.test(x) || KEEP.test(x));
  return [...out, ...kept].join("\n");
}
// lines a model may not drop: diagrams, interactives, sources, requirement links
const KEEP = /^(D|DIA|IX|SRC|READ|REQ|TIER):/;
function keepLines(orig, draft) {
  const have = new Set(draft.split("\n").map((l) => l.trim()));
  const missing = orig.split("\n").map((l) => l.trim()).filter((l) => KEEP.test(l) && !have.has(l));
  return missing.length ? draft.replace(/\n*$/, "\n" + missing.join("\n") + "\n") : draft;
}

// ---------- Ollama ----------
async function ask(prompt, { label = "", max = 2200 } = {}) {
  const r = await fetch(`${HOST}/api/generate`, { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ model: MODEL, system: BRIEF, prompt, stream: true, keep_alive: "30m",
      options: { num_ctx: CTX, num_predict: max, temperature: 0.4, top_p: 0.9, repeat_penalty: 1.08, stop: ["\nEND"] } }) });
  if (!r.ok) throw new Error(`Ollama ${r.status}: ${(await r.text()).slice(0, 200)}`);
  // the reply streams one JSON object per line; show a live count so a slow machine never looks stuck
  let text = "", n = 0, last = {}, buf = "", t0 = Date.now();
  const dec = new TextDecoder();
  for await (const chunk of r.body) {
    buf += dec.decode(chunk, { stream: true });
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (!line) continue;
      const j = JSON.parse(line); text += j.response || ""; n++; if (j.done) last = j;
      if (process.stdout.isTTY && n % 10 === 0) process.stdout.write(`\r  running locally · ${label} · ${n} words-ish · ${Math.round((Date.now() - t0) / 1000)}s   `);
    }
  }
  if (process.stdout.isTTY) process.stdout.write("\r\x1b[K");
  return { text: text.replace(/^```[a-z]*\n?|```\s*$/gm, "").replace(/\nEND\s*$/, "").trim(), tokens: (last.prompt_eval_count || 0) + (last.eval_count || n), secs: (last.total_duration || (Date.now() - t0) * 1e6) / 1e9 };
}

// ---------- the specification points each lesson must teach (content/rewrite/specs.json, local only) ----------
const SPECS = existsSync(join(OUT, "specs.json")) ? JSON.parse(readFileSync(join(OUT, "specs.json"), "utf8")) : null;
const EMBED = process.env.LW_EMBED || "nomic-embed-text";
async function embed(texts) {
  const out = [];
  for (let i = 0; i < texts.length; i += 32) {
    const r = await fetch(`${HOST}/api/embed`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ model: EMBED, input: texts.slice(i, i + 32).map((t) => t.slice(0, 1500)), keep_alive: "5m" }) });
    if (!r.ok) throw new Error(`Ollama embed ${r.status}: ${(await r.text()).slice(0, 200)}`);
    out.push(...(await r.json()).embeddings);
    if (process.stdout.isTTY) process.stdout.write(`\r  running locally · matching to the spec · ${out.length}/${texts.length}   `);
  }
  if (process.stdout.isTTY) process.stdout.write("\r\x1b[K");
  return out;
}
const cos = (a, b) => { let d = 0, x = 0, y = 0; for (let i = 0; i < a.length; i++) { d += a[i] * b[i]; x += a[i] * a[i]; y += b[i] * b[i]; } return d / Math.sqrt(x * y || 1); };
const mapFile = (slug) => join(OUT, slug, "spec-map.json");
// every spec point goes to the lesson it fits best (so each is taught somewhere); a lesson keeps at most 6
async function mapCourse(slug) {
  if (existsSync(mapFile(slug))) return JSON.parse(readFileSync(mapFile(slug), "utf8"));
  const META = /^(each section|these specifications?|this specification|the codes in|the (left|right)-hand column|students will be (expected|required) to (study|cover)|overview|candidates|learners will be assessed|the content (of|in) this|this (section|unit|component) (covers|is))/i;
  const pts = (SPECS?.[slug] || []).filter((p) => !META.test(p.t) && !/\b(scheme of assessment|non-exam assessment|assessment objectives?)\b/i.test(p.t));
  if (!pts.length) return { lessons: {}, gaps: [] };
  const lessons = [];
  for (const u of await units(slug)) for (const [i, L] of split(await notesText(slug, u)).entries()) {
    const P = parseNotes(L.text)[0] || { lead: "", objectives: [], blocks: [] };
    lessons.push({ key: `${u}/${i}`, text: [L.title, P.lead, ...P.objectives, ...P.blocks.filter((b) => b.t === "h").map((b) => b.x)].join(". ") });
  }
  const le = await embed(lessons.map((l) => `search_document: ${l.text}`)), pe = await embed(pts.map((p) => `search_query: ${p.t}`));
  const by = {}, gaps = [];
  pts.forEach((p, j) => {
    let best = -1, bi = -1; le.forEach((v, i) => { const c = cos(pe[j], v); if (c > best) { best = c; bi = i; } });
    if (best < Number(process.env.LW_MIN_SIM || 0.78)) gaps.push(p.id); else (by[lessons[bi].key] ||= []).push([best, j]);
  });
  const map = { lessons: Object.fromEntries(Object.entries(by).map(([k, v]) => [k, v.sort((a, b) => b[0] - a[0]).slice(0, 6).map(([, j]) => pts[j])])), gaps };
  mkdirSync(join(OUT, slug), { recursive: true }); writeFileSync(mapFile(slug), JSON.stringify(map));
  say(`running locally · ${slug}: ${pts.length} spec points matched to ${Object.keys(map.lessons).length} lessons; ${gaps.length} with no close lesson (listed in ${mapFile(slug).replace(ROOT + "/", "")})`);
  return map;
}
// spec checks: taught (most of its key words appear) and not copied (8+ words in a row)
const STOP = new Set("the and for that with from this these those their which what when where how into onto over under about between within without should could would able know understand describe explain including include such using used use also have has been being are was were will can may must more most than then them they there other each both some many much very only just such".split(" "));
const words = (t) => t.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(Boolean);
const keyw = (t) => [...new Set(words(t).filter((w) => w.length > 4 && !STOP.has(w)))];
function specErrors(draft, pts) {
  const dw = new Set(words(draft)), e = [];
  for (const p of pts) { const k = keyw(p.t); if (k.length && k.filter((w) => dw.has(w)).length / k.length < 0.5) e.push({ kind: "cover", p }); }
  const lines = draft.split("\n");
  for (const p of pts) {
    const pw = words(p.t), grams = new Set(pw.map((_, i) => pw.slice(i, i + 8).join(" ")).filter((g) => g.split(" ").length === 8));
    for (const l of lines) { if (QUESTION.test(l) || KEEP.test(l)) continue; const lw = words(l); if (lw.some((_, i) => grams.has(lw.slice(i, i + 8).join(" ")))) e.push({ kind: "copy", line: l }); }
  }
  return e;
}

// ---------- courses, units, lessons ----------
const COURSES = () => readdirSync(join(ROOT, "kit/courses")).filter((s) => existsSync(join(ROOT, "kit/courses", s, "course.js"))).sort();
async function units(slug) {
  const c = (await import(join(ROOT, "kit/courses", slug, "course.js"))).default;
  return (c.written || []).filter((u) => existsSync(join(ROOT, "kit/courses", slug, "notes", `${u}.js`)));
}
const notesText = async (slug, u) => (await import(join(ROOT, "kit/courses", slug, "notes", `${u}.js`))).default;
// split a unit's text into lessons, keeping each lesson's exact lines
function split(text) {
  const out = []; let cur = null;
  for (const l of String(text).split("\n")) { if (l.startsWith("## ")) { cur = { title: l.slice(3).trim(), lines: [l] }; out.push(cur); } else if (cur) cur.lines.push(l); }
  return out.map((x) => ({ title: x.title, text: x.lines.join("\n").trim() }));
}
const stateFile = (slug, u) => join(OUT, slug, `${u}.json`);
const load = (slug, u) => (existsSync(stateFile(slug, u)) ? JSON.parse(readFileSync(stateFile(slug, u), "utf8")) : { lessons: {} });
const save = (slug, u, s) => { mkdirSync(join(OUT, slug), { recursive: true }); writeFileSync(stateFile(slug, u), JSON.stringify(s, null, 1)); };

// lines from the original that are already right: added to the draft where it has fewer than it needs
const MERGE = /^(Q|T|O|SUM):/;
function mergeOriginal(orig, draft) {
  const have = new Set(draft.split("\n").map((l) => l.trim().toLowerCase()));
  const extra = orig.split("\n").map((l) => l.trim()).filter((l) => MERGE.test(l) && !have.has(l.toLowerCase()));
  return extra.length ? draft.replace(/\n*$/, "\n" + extra.join("\n") + "\n") : draft;
}
// errors a short top-up can fix: ask for just those lines and append them
const TOPUP = [
  [/flashcards/, "6 more Q: lines (question | answer), each a different fact from the lesson"],
  [/T: terms/, "3 more T: lines (term | definition)"],
  [/SUM:/, "3 SUM: summary lines"], [/O: objectives/, "3 O: objective lines starting with a verb"],
  [/K: key idea/, "1 K: key idea line"], [/!: common mistake/, "1 !: common mistake line"],
  [/diagrams/, "DNEED: lines, one per missing diagram, saying what it must show and label"],
];
async function rewriteLesson(L, label, pts = []) {
  let tokens = 0, secs = 0, calls = 0;
  const go = async (prompt, max) => { const r = await ask(prompt, { label, max }); tokens += r.tokens; secs += r.secs; calls++; return r.text; };
  const clean = (t) => sanitise(t, L.text, L.title);
  const dia = L.text.split("\n").filter((x) => /^(D|DIA):/.test(x.trim())).length;
  const diaAsk = dia >= 3 ? "" : `\nThe original has ${dia} diagram${dia === 1 ? "" : "s"}: add ${3 - dia} DNEED: line${3 - dia === 1 ? "" : "s"} saying what each missing diagram must show and label.`;
  let draft = mergeOriginal(L.text, clean(await go(`Title: ${L.title}\nOriginal lesson:\n${L.text.split("\n").filter((x) => !QUESTION.test(x.trim())).join("\n")}\n\n${pts.length ? `Spec points this lesson must teach (in your own words, never copying 8 or more words in a row):\n${pts.map((p) => `- ${p.t}`).join("\n")}\n\n` : ""}Rewrite the teaching text now.${diaAsk}`, 1600)));
  let errs = check(draft, L.title, true);
  for (let t = 1; errs.length && t < TRIES; t++) {
    const asks = TOPUP.filter(([re]) => errs.some((e) => re.test(e))).map(([, w]) => w);
    const structural = errs.filter((e) => !TOPUP.some(([re]) => re.test(e)));
    if (!structural.length && asks.length) {
      // small, fast request: only the missing lines
      const add = await go(`Lesson "${L.title}":\n${draft}\n\nWrite ONLY these extra lines, in the same tagged format, nothing else:\n- ${asks.join("\n- ")}`, 700);
      const have = new Set(draft.split("\n").map((x) => x.trim().toLowerCase()));
      const lines = add.split("\n").map((x) => british(x.trim())).filter((x) => /^(Q|T|SUM|O|K|!|DNEED):/.test(x) && !have.has(x.toLowerCase()));
      // insert before the kept question/asset lines so the teaching text stays together
      const parts = draft.split("\n"), at = parts.findIndex((x) => QUESTION.test(x) || KEEP.test(x));
      parts.splice(at < 0 ? parts.length : at, 0, ...lines); draft = parts.join("\n");
    } else {
      draft = mergeOriginal(L.text, clean(await go(`Your lesson below fails these checks:\n- ${errs.join("\n- ")}\nReturn the whole corrected teaching text.\n\n${draft.split("\n").filter((x) => !QUESTION.test(x.trim()) && !KEEP.test(x.trim())).join("\n")}`, 1600)));
    }
    errs = check(draft, L.title, true);
  }
  // the spec: teach what's missing, rephrase anything copied (small requests), then link each point with a REQ: line
  for (let t = 0; pts.length && t < 2; t++) {
    const se = specErrors(draft, pts); if (!se.length) break;
    const miss = se.filter((x) => x.kind === "cover").map((x) => x.p.t), copied = [...new Set(se.filter((x) => x.kind === "copy").map((x) => x.line))];
    if (miss.length) {
      const add = await go(`Lesson "${L.title}" doesn't yet teach these spec points. Write ONLY new P: or - lines (2-4 per point) that teach them, in your own words:\n- ${miss.join("\n- ")}`, 600);
      const lines = add.split("\n").map((x) => british(x.trim())).filter((x) => /^(P:|- )/.test(x));
      const parts = draft.split("\n"); let at = parts.findIndex((x) => /^K:/.test(x));
      if (at < 0) at = parts.findIndex((x) => /^(!|T|Q|SUM):/.test(x) || QUESTION.test(x) || KEEP.test(x));
      parts.splice(at < 0 ? parts.length : at, 0, ...lines); draft = parts.join("\n");
    }
    for (const line of copied) {
      const re = (await go(`Rewrite this line in your own words, keeping its tag and meaning. Reply with the one line only:\n${line}`, 200)).split("\n").map((x) => x.trim()).find((x) => x.slice(0, 3) === line.slice(0, 3));
      if (re) draft = draft.replace(line, british(re));
    }
  }
  const left = pts.length ? specErrors(draft, pts) : [];
  if (left.some((x) => x.kind === "copy")) errs = [...errs, "copies 8+ words of the specification"];
  const have = new Set((draft.match(/^REQ: \S+/gm) || []).map((x) => x.slice(5)));
  const reqs = pts.filter((p) => !left.some((x) => x.kind === "cover" && x.p === p) && !have.has(p.id)).map((p) => `REQ: ${p.id}`);
  if (reqs.length) draft = draft.replace(/\n*$/, "\n" + reqs.join("\n") + "\n");
  return { ok: !errs.length, text: draft, tries: calls, errors: errs, tokens, secs, spec: `${reqs.length}/${pts.length}` };
}

async function run() {
  const only = opt("course"), unitOnly = opt("unit"), limit = Number(opt("limit", Infinity));
  try { const t = await fetch(`${HOST}/api/tags`); const tags = (await t.json()).models?.map((m) => m.name) || [];
    if (!tags.some((n) => n === MODEL || n.startsWith(MODEL + ":") || n === MODEL + ":latest")) { say(`Model ${MODEL} isn't pulled yet. Run: ollama pull ${MODEL}`); process.exit(1); } }
  catch { say(`Can't reach Ollama at ${HOST}. Start it (ollama serve, or open the Ollama app) and try again.`); process.exit(1); }
  let n = 0;
  if (!SPECS) say("No content/rewrite/specs.json: lessons are rewritten without spec points. Put the specs file there to write to the spec.");
  else { const t = await (await fetch(`${HOST}/api/tags`)).json(); if (!t.models?.some((m) => m.name.startsWith(EMBED))) { say(`To match lessons to the spec, first run: ollama pull ${EMBED}`); process.exit(1); } }
  for (const slug of only ? [only] : COURSES()) {
   const map = SPECS ? await mapCourse(slug) : { lessons: {} };
   for (const u of await units(slug)) {
    if (unitOnly && u !== unitOnly) continue;
    const lessons = split(await notesText(slug, u)), s = load(slug, u);
    for (const [i, L] of lessons.entries()) {
      if (s.lessons[i]?.ok || (s.lessons[i] && !argv.includes("--retry")) || n >= limit) continue;
      const r = await rewriteLesson(L, `${slug}/${u} ${i + 1}/${lessons.length}`, map.lessons[`${u}/${i}`] || []); n++;
      s.lessons[i] = { title: L.title, ok: r.ok, tries: r.tries, errors: r.errors, text: r.text, tokens: r.tokens };
      save(slug, u, s);
      say(`running locally · ${MODEL} · ${slug}/${u} ${i + 1}/${lessons.length} · ${r.ok ? "ok" : "FAILED"} · ${r.tries} call${r.tries === 1 ? "" : "s"} · ${Math.round(r.secs)}s · spec ${r.spec} · ${L.title.slice(0, 50)}${r.ok ? "" : " · " + r.errors[0]}`);
    }
    if (n >= limit) break;
   }
   if (n >= limit) break;
  }
  say(n ? `running locally · ${n} lesson${n === 1 ? "" : "s"} written this run` : "Nothing left to write for that selection (failed lessons are skipped: add --retry to try them again).");
}

async function status() {
  const only = opt("course"); let T = [0, 0, 0];
  for (const slug of only ? [only] : COURSES()) {
    let done = 0, bad = 0, left = 0;
    for (const u of await units(slug)) {
      const n = split(await notesText(slug, u)).length, s = load(slug, u), v = Object.values(s.lessons);
      done += v.filter((x) => x.ok).length; bad += v.filter((x) => !x.ok).length; left += n - v.length;
    }
    T = [T[0] + done, T[1] + bad, T[2] + left];
    if (done || bad || only) say(`${slug.padEnd(13)} done ${String(done).padStart(4)} · failed ${String(bad).padStart(3)} · left ${left}`);
  }
  say(`all          done ${T[0]} · failed ${T[1]} · left ${T[2]}`);
}

// ---------- apply: finished units into the live course files ----------
const esc = (s) => s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
async function apply() {
  const slug = opt("course"), unitOnly = opt("unit");
  if (!slug) { say("Which course? --course biology"); process.exit(1); }
  let applied = 0, skipped = [];
  for (const u of await units(slug)) {
    if (unitOnly && u !== unitOnly) continue;
    const lessons = split(await notesText(slug, u)), s = load(slug, u);
    if (!lessons.every((_, i) => s.lessons[i]?.ok)) { skipped.push(`${u} (${lessons.filter((_, i) => s.lessons[i]?.ok).length}/${lessons.length})`); continue; }
    const f = join(ROOT, "kit/courses", slug, "notes", `${u}.js`), head = readFileSync(f, "utf8").split("\n").filter((l) => l.startsWith("//"));
    const body = lessons.map((_, i) => s.lessons[i].text.trim()).join("\n\n");
    writeFileSync(f, `${head.join("\n")}${head.length ? "\n" : ""}// Rewritten with a local model (scripts/local-writer.mjs, ${MODEL}), checked by the course hard checks.\nexport default \`\n${esc(body)}\n\`;\n`);
    // read it back through the real loader: the same titles, in the same order
    const back = parseNotes((await import(f + `?v=${Date.now()}`)).default).map((L) => L.title), want = lessons.map((L) => L.title);
    if (back.join("\n") !== want.join("\n")) { say(`${slug}/${u}: titles changed on the way in. Stopping; restore with: git checkout -- ${f.replace(ROOT + "/", "")}`); process.exit(1); }
    applied++;
  }
  say(`${slug}: ${applied} unit${applied === 1 ? "" : "s"} applied${skipped.length ? `; not finished yet: ${skipped.join(", ")}` : ""}. Next: npm run qa, then commit.`);
}

function show() {
  const s = load(opt("course"), opt("unit")), L = s.lessons[Number(opt("lesson", 1)) - 1];
  say(L ? `${L.ok ? "ok" : "FAILED: " + (L.errors || []).join("; ")}\n\n${L.text}` : "No draft for that lesson yet.");
}

const C = { run, status, apply, show };
if (!C[cmd]) { say(`Commands: ${Object.keys(C).join(", ")}`); process.exit(1); }
await C[cmd]();
