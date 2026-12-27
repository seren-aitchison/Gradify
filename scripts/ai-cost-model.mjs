// What Gradify AI is likely to cost per learner per month, against what Gradify Pro brings in.
//   node scripts/ai-cost-model.mjs [--write]      (--write saves docs/AI-COSTS.md)
// Input sizes are MEASURED: the real tutor requests (kit/assess/tutor.js buildRequest) are built for every published
// lesson of the larger courses, with the lesson notes the server would send (kit/assess/canon.js), and the real
// study-pack prompt (supabase/functions/_shared/pack.js) for notes of several lengths. Characters become tokens at
// 3.5 characters a token (English prose; newer Claude tokenizers use somewhat more tokens than older ones).
// Everything else is an ASSUMPTION, stated in the ASSUME block below and printed in the report: reply and thinking
// lengths, conversation lengths, how a tutor use splits across modes, cache hits, usage levels, the exchange rate and
// payment fees. Change them and re-run. Nothing here calls Claude.
import { readFile, readdir, writeFile } from "node:fs/promises";
import { buildRequest, MODEL } from "../kit/assess/tutor.js";
import { canonicalLesson } from "../kit/assess/canon.js";
import { SYSTEM_PROMPT, userPrompt } from "../supabase/functions/_shared/pack.js";
import { AI_ALLOWANCES, AI_LIMITS, PLAN_PRICES } from "../kit/data/billing.js";
import { MIN_OUTPUT_TOKENS } from "../supabase/functions/_shared/ai.js";

const root = new URL("../", import.meta.url);
const CHARS_PER_TOKEN = 3.5;
const tok = (s) => Math.ceil((typeof s === "string" ? s : JSON.stringify(s)).length / CHARS_PER_TOKEN);

// ---------- assumptions (edit these) ----------
export const ASSUME = {
  // which model answers each feature (public.ai_feature_models), and Anthropic's published prices per million tokens
  featureModel: { tutor: "claude-opus-5-5", explain: "claude-opus-5-5", pack: "claude-sonnet-5-5", quiz: "claude-sonnet-5-5", tools: "claude-sonnet-5-5" },
  prices: {
    "claude-opus-5-5": { input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5 },
    "claude-sonnet-5-5": { input: 2, output: 10, cacheRead: 0.1, cacheWrite: 2.5 },
  },
  price: { input: 4, output: 20, cacheRead: 0.2, cacheWrite: 5 },   // the model being costed (set per feature below)
  gbpPerUsd: 0.79,                     // exchange rate: an assumption, check before deciding (public.ai_settings.gbp_per_usd)
  cacheMinTokens: 512,                 // prompts shorter than this aren't cached (the minimum on the 5.5 models)
  // output tokens per request (visible reply + adaptive thinking at the mode's effort), typical and high; never above
  // max_tokens. Assumed the same on Sonnet as on Opus: measure both (scripts/eval-notes.mjs --compare) before relying on it.
  output: {
    explain: [600, 1500], diagnose: [700, 1500], socratic: [300, 500], examiner: [350, 500], roleplay: [180, 400],
    challenge: [1600, 3000], connect: [500, 1500], mark: [2000, 4000], debrief: [2000, 4000], director: [1200, 2000],
    card: [400, 1200], pack: [12000, 24000], questions: [6000, 12000], tools: [4000, 9000],
  },
  // one tutor "conversation" (one use) by mode: share of uses, turns per use, and words a learner types per turn
  tutorMix: { socratic: [0.30, 8], examiner: [0.15, 6], roleplay: [0.10, 10], diagnose: [0.15, 1], challenge: [0.10, 1], mark: [0.12, 1], connect: [0.04, 1], director: [0.04, 1] },
  learnerTokensPerTurn: 45,
  // an explanation use: explain or a single-card rewrite; share answered from the response cache
  explainMix: { explain: 0.85, card: 0.15 }, explainCacheHit: 0.10,
  // a learner's own notes for a study pack, in characters (about 3, 7 and 12 pages of typed notes)
  packChars: { short: 10000, typical: 25000, long: 40000 },
  // the plans' allowances, caps and prices come from kit/data/billing.js (which tests hold to the database)
  capsPence: { plus: 350, pro: 750 },          // public.ai_plan_caps.monthly_pence
  // how much of an allowance a learner uses
  usage: { light: 0.25, typical: 0.6, "every use": 1 },
  // what Gradify keeps: not VAT-registered, so no VAT; Stripe's standard UK card fee (1.5% + 20p) and Stripe Billing
  // (0.7%) on the web; a 15% store fee (the small-business rate) in the apps. Check your own rates.
  revenue: { cardPct: 0.015, cardFixed: 0.20, billingPct: 0.007, storePct: 0.15 },
};

const usd = (inp, out, cr = 0, cw = 0) => (inp * ASSUME.price.input + out * ASSUME.price.output + cr * ASSUME.price.cacheRead + cw * ASSUME.price.cacheWrite) / 1e6;
const gbp = (u) => u * ASSUME.gbpPerUsd;
const median = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const p90 = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * 0.9)]; };

// ---------- measure: real lessons, real prompts ----------
async function lessons() {
  const out = [];
  for (const subject of ["law", "maths", "nursing", "pharmacy", "history", "psychology", "sociology"]) {
    const ids = await readFile(new URL(`kit/courses/${subject}/ids.js`, root), "utf8").catch(() => null);
    if (!ids) continue;
    const read = (p) => readFile(new URL(p, root), "utf8").catch(() => null);
    for (const [, id] of ids.matchAll(/"(u\d{2}-[a-z0-9-]+)"\s*:/gi)) {
      const lesson = await canonicalLesson({ subject, lesson: { id } }, read).catch(() => null);
      if (lesson) out.push({ subject, lesson });
    }
  }
  return out;
}

function sizeOf(body) { const r = buildRequest(body); return { system: tok(r.system), messages: tok(r.messages), max: r.maxTokens }; }

export async function measure() {
  const all = await lessons();
  const sample = all.filter((_, i) => i % 3 === 0);   // every third lesson: plenty, and fast
  const sizes = { explain: [], socratic: [], examiner: [], challenge: [], connect: [], diagnose: [] };
  const say = "Can you explain why this happens and how it links to the earlier idea in the notes?";
  for (const { subject, lesson } of sample) {
    sizes.explain.push(sizeOf({ mode: "explain", subject, lesson, question: say }));
    sizes.socratic.push(sizeOf({ mode: "socratic", subject, lesson, turns: [{ role: "learner", text: say }] }));
    sizes.examiner.push(sizeOf({ mode: "examiner", subject, lesson, turns: [{ role: "learner", text: "Ready." }] }));
    sizes.challenge.push(sizeOf({ mode: "challenge", subject, lesson, focus: "apply" }));
    sizes.connect.push(sizeOf({ mode: "connect", subject, lesson, candidates: all.filter((x) => x.subject === subject).slice(0, 40).map((x) => ({ id: x.lesson.id, title: x.lesson.title })) }));
    sizes.diagnose.push(sizeOf({ mode: "diagnose", subject, lesson, question: { q: "Which statement is correct?", options: [{ text: "A plausible but wrong statement about the lesson", correct: false }, { text: "The correct statement from the lesson", correct: true }, { text: "Another distractor", correct: false }, { text: "A fourth option", correct: false }], chosen: 0, why: "Because the notes explain it." } }));
  }
  const notesTokens = sample.map((x) => tok(x.lesson.text));
  const pack = Object.fromEntries(Object.entries(ASSUME.packChars).map(([k, n]) => [k, tok(SYSTEM_PROMPT) + tok(userPrompt({ title: "Lecture 4", site: "Gradify", level: "undergraduate", text: "x".repeat(n), today: "2026-11-11" }))]));
  return { lessons: all.length, sampled: sample.length, notesTokens: { median: median(notesTokens), p90: p90(notesTokens) }, sizes, pack, packSystem: tok(SYSTEM_PROMPT) };
}

// ---------- cost of one use of each kind ----------
// A conversation: the system prompt (instructions + lesson notes) is written to the cache on the first turn and read
// from it on later turns (if long enough to cache); the history grows by the learner's message and the visible reply.
function conversationUsd(systemTok, firstMsgTok, turns, outTok, cacheable) {
  let total = 0, history = firstMsgTok;
  const visibleReply = Math.min(outTok, 160);
  for (let t = 1; t <= turns; t++) {
    const sys = cacheable ? (t === 1 ? usd(0, 0, 0, systemTok) : usd(0, 0, systemTok, 0)) : usd(systemTok, 0);
    total += sys + usd(history, outTok);
    history += visibleReply + ASSUME.learnerTokensPerTurn;
  }
  return total;
}

export function perUse(m, level = 0) {
  const med = (k, f) => median(m.sizes[k].map(f));
  const out = (k) => ASSUME.output[k][level];
  const single = (k) => { const s = med(k, (x) => x.system), msg = med(k, (x) => x.messages); return usd(s + msg, out(k)); };
  const conv = (k, turns) => { const s = med(k, (x) => x.system), msg = med(k, (x) => x.messages); return conversationUsd(s, msg, turns, out(k), s >= ASSUME.cacheMinTokens); };
  const modes = {
    socratic: conv("socratic", ASSUME.tutorMix.socratic[1]), examiner: conv("examiner", ASSUME.tutorMix.examiner[1]),
    // role-play case files are short (no lesson notes): about 1,200 tokens of instructions and case
    roleplay: conversationUsd(1200, 60, ASSUME.tutorMix.roleplay[1], out("roleplay"), false),
    diagnose: single("diagnose"), challenge: single("challenge"), connect: single("connect"),
    // marking: instructions, task, rubric, model answer and the learner's answer, about 3,500 tokens
    mark: usd(3500, out("mark")),
    director: usd(2500, out("director")),
  };
  const tutor = Object.entries(ASSUME.tutorMix).reduce((n, [k, [share]]) => n + share * modes[k], 0);
  const explainOne = single("explain"), cardOne = usd(tok(SYSTEM_PROMPT) + 1800, out("card"));
  const explain = (1 - ASSUME.explainCacheHit) * (ASSUME.explainMix.explain * explainOne) + ASSUME.explainMix.card * cardOne;
  const pack = usd(m.pack.typical, out("pack"));
  const quiz = usd(m.pack.typical + 200, out("questions"));
  // a study tool (summary, practice exam, predictions, podcast script…) reads about as much as a pack
  const tools = usd(m.pack.typical, out("tools"));
  return { modes, tutor, explain, explainOne, cardOne, pack, packShort: usd(m.pack.short, out("pack")), packLong: usd(m.pack.long, out("pack")), quiz, tools };
}

// ---------- costs by model, and the hybrid ----------
// perUse() prices every feature at ASSUME.price; run it once per model and pick each feature's row from its model
function withPrice(model, fn) { const saved = ASSUME.price; ASSUME.price = ASSUME.prices[model]; try { return fn(); } finally { ASSUME.price = saved; } }
export function costs(m, level = 0) {
  const by = Object.fromEntries(Object.keys(ASSUME.prices).map((model) => [model, withPrice(model, () => perUse(m, level))]));
  const pick = (f, key) => by[ASSUME.featureModel[f]][key];
  return { by, hybrid: Object.fromEntries(Object.entries(ASSUME.featureModel).map(([f]) => [f, pick(f, f)])) };
}
/** A month's cost in pounds for a plan, using this share of every allowance. */
export const monthOf = (plan, share, c) => gbp(AI_ALLOWANCES.reduce((n, a) => n + a[plan] * share * c[a.feature], 0));

export function revenue(plan) {
  const R = ASSUME.revenue, gross = PLAN_PRICES[plan].month / 100;
  return { gross, web: gross - (gross * (R.cardPct + R.billingPct) + R.cardFixed), store: gross * (1 - R.storePct) };
}

const money = (x) => `${x < 0 ? "–" : ""}£${Math.abs(x).toFixed(2)}`;
const p = (x) => `${(x * 100).toFixed(1)}p`;
const pct = (a, b) => `${Math.round((a / b) * 100)}%`;
const short = (model) => model.replace("claude-", "").replace(/-(\d)-(\d)$/, " $1.$2").replace(/^./, (c) => c.toUpperCase());

export async function report() {
  const m = await measure(), T = costs(m, 0), H = costs(m, 1);
  const opus = "claude-opus-5-5", son = "claude-sonnet-5-5";
  const NAME = { plus: "Gradify Pro", pro: "Gradify Ultra" };
  const out = [];
  out.push(`# Gradify AI: estimated Anthropic cost per learner

Generated by \`node scripts/ai-cost-model.mjs --write\` on ${new Date().toISOString().slice(0, 10)}. **Estimates, not measurements of real use: no request has been sent to Claude, because no API key is set.** Input sizes are measured from Gradify's real prompts and lesson notes. Reply and thinking lengths, conversation lengths, usage, the exchange rate (${ASSUME.gbpPerUsd} £/$) and fees are assumptions, listed at the end.

## Cost of one use

| Use | Model | Typical | Long replies |
|---|---|---|---|
${AI_ALLOWANCES.map((a) => `| ${a.one} | ${short(ASSUME.featureModel[a.feature])} | ${p(gbp(T.hybrid[a.feature]))} | ${p(gbp(H.hybrid[a.feature]))} |`).join("\n")}

Tutor conversation by mode on Opus 5.5 (typical): ${Object.entries(T.by[opus].modes).map(([k, v]) => `${k} ${p(gbp(v))}`).join(", ")}. The same tutor use on Sonnet 5.5 would be ${p(gbp(T.by[son].tutor))} against ${p(gbp(T.by[opus].tutor))}.

## A month, by plan

| Plan | ${AI_ALLOWANCES.map((a) => a.feature).join(" / ")} | Learner | AI cost, typical replies | AI cost, long replies | Fair-use cap |
|---|---|---|---|---|---|
${["plus", "pro"].flatMap((plan) => Object.entries(ASSUME.usage).map(([name, share]) => `| ${NAME[plan]} | ${AI_ALLOWANCES.map((a) => a[plan]).join(" / ")} | ${name} | ${money(monthOf(plan, share, T.hybrid))} | ${money(monthOf(plan, share, H.hybrid))} | ${money(ASSUME.capsPence[plan] / 100)} |`)).join("\n")}

The cap is the most one learner can cost between one allowance reset and the next, in estimated spend. A learner who uses every allowance with typical replies stays under it; with long replies the cap stops them before the counts do.

## What's left of the price

| Plan | Price | Kept on the web | Kept in the apps | Left after a typical learner's AI (web / app) | Left after the cap (web / app) |
|---|---|---|---|---|---|
${["plus", "pro"].map((plan) => { const r = revenue(plan), t = monthOf(plan, ASSUME.usage.typical, T.hybrid), c = ASSUME.capsPence[plan] / 100; return `| ${NAME[plan]} | ${money(r.gross)} | ${money(r.web)} | ${money(r.store)} | ${money(r.web - t)} / ${money(r.store - t)} | ${money(r.web - c)} / ${money(r.store - c)} |`; }).join("\n")}

Recording-to-text counts towards the same fair-use cap and budgets. At $0.006 a minute (OpenAI's listed price for whisper-1, checked 27 December 2026), all of the ${AI_LIMITS.plus.audioMinutes} and ${AI_LIMITS.pro.audioMinutes} minutes would add up to ${money(gbp(AI_LIMITS.plus.audioMinutes * 0.006))} and ${money(gbp(AI_LIMITS.pro.audioMinutes * 0.006))}.

Not included: Supabase, hosting, email, refunds, chargebacks and tax on profits.

## What can make these wrong

- **Thinking is billed as output.** It can't be turned off on these models, and its length on Gradify's prompts has not been measured. Short tutor turns are the most exposed.
- **PDFs and photos** of notes are set aside at a generous estimate before the request and recorded at real cost after it. The estimate is from file size and page count, so a densely compressed scan can still cost more than was set aside.
- **Quality on the cheaper model** hasn't been compared. Run \`node scripts/eval-notes.mjs --compare --long\` with \`ANTHROPIC_API_KEY\` set.

## The measured inputs

${m.lessons} lessons with published notes; every third one (${m.sampled}) measured. Lesson notes sent to the tutor: median ${m.notesTokens.median.toLocaleString()} tokens, 90th percentile ${m.notesTokens.p90.toLocaleString()}.

| Mode | Instructions + notes (median tokens) | Message (median) | max_tokens in the request |
|---|---|---|---|
${Object.entries(m.sizes).map(([k, v]) => `| ${k} | ${median(v.map((x) => x.system)).toLocaleString()} | ${median(v.map((x) => x.messages)).toLocaleString()} | ${Math.max(v[0].max, MIN_OUTPUT_TOKENS).toLocaleString()} |`).join("\n")}

Study pack prompt (instructions + notes): ${Object.entries(m.pack).map(([k, v]) => `${k} ${v.toLocaleString()} tokens`).join(", ")}; max_tokens 32,000.

## Assumptions

\`\`\`json
${JSON.stringify({ ...ASSUME, price: undefined }, null, 2)}
\`\`\`
`);
  return { md: out.join("\n"), m, T, H };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const r = await report();
  if (process.argv.includes("--write")) { await writeFile(new URL("docs/AI-COSTS.md", root), r.md); console.error("Wrote docs/AI-COSTS.md"); }
  else console.log(r.md);
}
