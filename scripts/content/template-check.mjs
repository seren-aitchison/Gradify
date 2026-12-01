// The lesson template (prompts/lesson-template.md), as code: every rule a rebuilt lesson must pass, so a writing model's
// output (a cloud model, or a local one through Ollama) is checked before it is published, and the problems go back
// to it as a fix list. Content standard 2 (scripts/lesson-standard.mjs) first, then the template's own rules: the
// teaching sequence (concept blocks, each with its check), questions the topic check can ask
// (kit/learning/topic-check.js), a final check, and a lead that works as a search snippet.
//
//   node scripts/content/template-check.mjs <notes file or example .txt> [more files…]   lists problems, exit 1 if any
//
// "fail" problems block publishing; "warn" ones are worth a look (a person decides).
import { readFile } from "node:fs/promises";
import { parseNotes } from "../../kit/course/notes.js";
import { lessonFlow, conceptBlocks } from "../../kit/course/blocks.js";
import { lessonProblems } from "../lesson-standard.mjs";

const words = (s) => String(s || "").trim().split(/\s+/).filter(Boolean).length;
const plain = (s) => String(s || "").replace(/\*\*|\*|`/g, "");
// the lead's first sentence: it is also the search snippet (scripts/seo/lessons.mjs), so it must fit one
const firstSentence = (s) => (plain(s).match(/^.{20,}?[.!?](\s|$)/)?.[0] || plain(s)).trim();

/** problems with one parsed lesson against the template: [{ level: "fail" | "warn", msg }] */
export function templateProblems(L, { ixIds } = {}) {
  const out = [], fail = (ok, msg) => { if (!ok) out.push({ level: "fail", msg }); }, warn = (ok, msg) => { if (!ok) out.push({ level: "warn", msg }); };
  for (const p of lessonProblems(L, "", { ixIds: ixIds || new Set(L.blocks.filter((b) => b.t === "ix").map((b) => b.id)) })) out.push({ level: "fail", msg: p.replace(/^: /, "") });

  // orient
  const s1 = firstSentence(L.lead);
  fail(!/^this (lesson|topic|page)\b/i.test(plain(L.lead)), "the lead (S:) starts with \"This lesson\": say what the topic is");
  fail(s1.length <= 160, `the lead's first sentence is ${s1.length} characters: it is the search snippet, so 160 at most`);
  fail(L.objectives.length >= 2 && L.objectives.length <= 6, `${L.objectives.length} objectives (O:): 2 to 6`);

  // teach: concept blocks
  const F = lessonFlow(L), blocks = conceptBlocks(L), heads = L.blocks.filter((b) => b.t === "h");
  fail(heads.length >= 2 && heads.length <= 7, `${heads.length} concept blocks (H:): 2 to 7`);
  heads.forEach((h, i) => fail(h.obj?.length, `block ${i + 1} "${h.x}" isn't tagged with the objective it teaches (H: Title @n)`));
  L.objectives.forEach((o, k) => fail(heads.some((h) => h.obj?.includes(k + 1)), `objective ${k + 1} ("${plain(o).slice(0, 50)}") isn't taught by any block`));
  F.blocks.forEach((B, i) => {
    const name = `block ${i + 1} "${B.title || ""}"`;
    fail(B.checks.length && B.checks[0].basis === "placed", `${name} has no check question inside it (put an M1 or M2 line straight after its teaching)`);
    if (B.checks[0]) fail((B.checks[0].d || 2) <= 2, `${name}: its check is level 3; a block's check is level 1 or 2 (keep level 3 for the final check)`);
    fail(B.parts.some((p) => p.t === "key"), `${name} has no key point (K:)`);
    const teach = B.parts.filter((p) => p.t === "p" || p.t === "ul").map((p) => p.x || (p.items || []).join(" ")).join(" ");
    warn(words(teach) <= 260, `${name} teaches ${words(teach)} words: over about 250, split it or move detail to MORE:`);
    warn(words(teach) >= 40, `${name} teaches only ${words(teach)} words`);
    // a worked example and a problem like it: the block's check after an X: applies the method (level 2)
    if (B.parts.some((p) => p.t === "ex") && B.checks[0]) warn((B.checks[0].d || 2) >= 2, `${name} has a worked example, but its check is level 1: make it a level 2 problem using the same method`);
  });
  fail(blocks.some((B) => B.hook), "no HOOK: line: at least one block opens with a prediction or question");
  warn(blocks.filter((B) => B.hook).length >= Math.ceil(blocks.length / 2), "fewer than half the blocks open with a HOOK:");
  fail(blocks.some((B) => B.alts.length), "no ALT: line: give at least one other way to explain the hardest idea");
  fail(L.blocks.filter((b) => b.t === "pit").length >= Math.min(2, heads.length), "fewer than two misconceptions (!:)");

  // questions: every one tagged, options that teach, a ladder of levels for the topic check
  const mcqs = L.mcq.map((m) => m.Q || m);
  for (const Q of mcqs) {
    const wrong = (Q.options || []).filter((o) => !o.correct), right = (Q.options || []).filter((o) => o.correct);
    fail(wrong.every((o) => o.why && o.why.length >= 25), `"${plain(Q.q).slice(0, 50)}": every wrong option needs its own reason (wrong option :: why it is wrong)`);
    const longest = Math.max(...wrong.map((o) => o.text.length)), r = Math.max(...right.map((o) => o.text.length));
    fail(r <= longest * 1.3, `"${plain(Q.q).slice(0, 50)}": the right answer is much the longest option (${r} vs ${longest} characters)`);
  }
  L.objectives.forEach((o, k) => fail(mcqs.some((Q) => (Q.d || 2) === 2 && Q.objectives?.includes(k + 1)), `objective ${k + 1} has no level 2 (M2@${k + 1}) question: the topic check asks one for each`));
  fail(F.prove.length >= 2, `${F.prove.length} final-check question(s): write 2 or 3 at level 3`);
  fail(F.practise.length >= 1, "no practice question beyond the blocks' checks and the final check: add at least one M2 that links two ideas");

  // consolidate
  fail(L.summary.length >= Math.min(heads.length, 3), `${L.summary.length} summary points (SUM:): about one per block`);
  for (const x of L.summary) warn(words(x) >= 8, `summary point "${plain(x).slice(0, 40)}" is a label, not a sentence`);
  fail(L.cards.length >= 4, `${L.cards.length} flashcards (Q:): at least 4`);
  for (const [q, a] of L.cards) fail(words(plain(a)) <= 40, `flashcard "${plain(q).slice(0, 40)}": answer over 40 words`);
  fail(new Set(L.cards.map(([q]) => plain(q).toLowerCase())).size === L.cards.length, "two flashcards ask the same question");

  // key terms, bold where first taught, so the app can show each one's definition when it's tapped
  const bolds = new Set([...L.blocks.map((b) => [b.x, ...(b.items || [])].join(" ")).join(" ").matchAll(/\*\*([^*]+)\*\*/g)].map((m) => m[1].trim().toLowerCase()));
  for (const [t] of L.terms) { const k = plain(t).trim().toLowerCase(); warn(bolds.has(k) || bolds.has(`${k}s`), `key term "${plain(t)}" isn't in bold, spelled the same, where it's taught (so it can't be tapped for its definition)`); }

  // diagrams: the content standard asks for three distinct ones where the topic is a structure, process or mechanism
  const dg = new Set(L.blocks.filter((b) => ["dg", "dia", "dneed"].includes(b.t)).map((b) => b.id || b.x || JSON.stringify(b))).size + L.needs.length;
  warn(dg >= 1, "no diagram (D:, DIA: or DNEED:)");
  return out;
}

/** every lesson in a notes text (a unit file, or an example with a "# …" first line) */
export function checkText(text) {
  const src = text.replace(/^export default `|`;?\s*$/g, "");
  return parseNotes(src).map((L) => ({ title: L.title, problems: templateProblems(L) }));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  let bad = 0;
  for (const f of process.argv.slice(2)) {
    const text = f.endsWith(".js") ? (await import(new URL(f, `file://${process.cwd()}/`))).default : await readFile(f, "utf8");
    for (const { title, problems } of checkText(text)) {
      const fails = problems.filter((p) => p.level === "fail");
      bad += fails.length;
      console.log(`${fails.length ? "✗" : "✓"} ${title}${problems.length ? "" : " — meets the template"}`);
      for (const p of problems) console.log(`   ${p.level === "fail" ? "FIX " : "look"} ${p.msg}`);
    }
  }
  process.exit(bad ? 1 : 0);
}
