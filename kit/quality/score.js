// The nine-dimension lesson score, as a pure module (no files, no network), so the same scoring runs in the build audit
// (scripts/quality-audit.mjs, every written lesson) and in the browser (assets/audit-lesson.js, the free "Audit a
// lesson" tool for teachers). Input is a parsed lesson (kit/course/notes.js, or kit/quality/lesson-text.js for pasted
// plain text).
//
// IMPORTANT: every score is a structural proxy. It checks that what good teaching needs is present and well formed.
// It can't tell whether an explanation is right or whether students learn from it (constitution article 10).
// Accuracy is capped at 60 for any lesson no subject expert has reviewed.
import { notation, arithmetic } from "./content-checks.js";

export const DIMENSIONS = [
  ["accuracy", "Accuracy", "Dated sources, evidence labels, no mechanical errors. Capped at 60 until a subject expert reviews it."],
  ["completeness", "Completeness", "Objectives stated, each one taught in the body, key terms and a summary."],
  ["clarity", "Clarity", "Sentence length, long-sentence share, a clear lead, terms defined."],
  ["progression", "Progression", "Prerequisites named (or first in its unit) and a stated level."],
  ["application", "Application", "Worked examples, common mistakes, and questions above recall level."],
  ["assessment", "Assessment", "Enough questions, more than one type, each explained, no giveaway answer lengths."],
  ["accessibility", "Accessibility", "Headed sections, digestible paragraphs, lists, a summary to return to."],
  ["engagement", "Engagement", "Variety of ways in: examples, key points, interactives, pitfalls. Supports attention, not clicks."],
  ["retention", "Retention", "Flashcards for spaced retrieval, key terms and a summary."],
];
const clamp = (x) => Math.max(0, Math.min(100, Math.round(x)));
const words = (s) => String(s).replace(/\*\*|`|_\{|\^\{|[{}]/g, "").split(/\s+/).filter(Boolean);
const STOP = new Set("the a an and or of to in on for with by from into is are be as at that this these those your you can how what why which their its it using use explain describe identify state".split(" "));
const keyWords = (s) => words(s.toLowerCase()).map((w) => w.replace(/[^a-z0-9]/g, "")).filter((w) => w.length > 3 && !STOP.has(w));

/**
 * One lesson's scores. L: a parsed lesson; ctx: { first: is it the first lesson of its unit, reviewed: has an expert
 * signed it off, earlier: titles of the lessons before it }. Returns { scores, overall, fixes, unverified }. Pure.
 */
export function scoreLesson(L, { first = false, reviewed = false, earlier = new Set() } = {}) {
  const fixes = [], S = {};
  const text = [L.lead, ...L.blocks.map((b) => b.x || (b.items || []).join(" ") || (b.rows || []).map((r) => r.join(" ")).join(" ") || (b.steps || []).join(" ")), ...L.summary].join(" \n");
  const blocks = (t) => L.blocks.filter((b) => b.t === t);
  const qs = [...L.mcq.map((m) => m.Q || { type: "sba", d: m.d, why: m.why }), ...L.tasks];
  const want = (ok, fix) => { if (!ok) fixes.push(fix); return ok ? 1 : 0; };

  // accuracy: what can be checked mechanically, never more than 60 without an expert
  const dated = L.sources.filter((s) => /\d{4}/.test(s.date)).length;
  const mech = text.split("\n").filter((l) => notation(l)).length + arithmetic(text).length;
  S.accuracy = clamp((reviewed ? 40 : 0) + 25 * want(L.sources.length >= 2, "Cite at least two sources (SRC:)") + 15 * want(L.sources.length && dated === L.sources.length, "Date every source, so it can be rechecked")
    + 10 * want(L.evidence.length >= 1 || L.authorities.length >= 1, "Say how strong the evidence is (EV:)") + 10 * want(!mech, "Fix the notation or arithmetic errors the checker found"));
  if (!reviewed) S.accuracy = Math.min(60, S.accuracy);

  // completeness: every objective taught somewhere in the lesson
  const body = new Set(keyWords(`${text} ${L.terms.map((t) => t.join(" ")).join(" ")}`));
  const taught = L.objectives.filter((o) => { const k = keyWords(o); return k.length && k.filter((w) => body.has(w)).length / k.length >= 0.5; });
  S.completeness = clamp(30 * want(L.objectives.length >= 2, "State at least two learning objectives (O:)") + 35 * (L.objectives.length ? taught.length / L.objectives.length : 0)
    + 15 * want(L.terms.length >= 2, "Define the key terms (T:)") + 20 * want(L.summary.length >= 1, "End with a summary (SUM:)"));
  if (L.objectives.length && taught.length < L.objectives.length) fixes.push(`Teach every objective: ${L.objectives.length - taught.length} isn't clearly covered in the notes`);

  // clarity: sentences a learner can hold in mind
  const sentences = text.split(/(?<=[.!?])\s+/).map(words).filter((w) => w.length > 2);
  const avg = sentences.reduce((a, w) => a + w.length, 0) / Math.max(1, sentences.length), long = sentences.filter((w) => w.length > 35).length / Math.max(1, sentences.length);
  S.clarity = clamp(40 * (avg <= 20 ? 1 : avg >= 32 ? 0 : (32 - avg) / 12) + 30 * (1 - Math.min(1, long * 4)) + 15 * want(L.lead.length > 40, "Open with a one- or two-sentence lead (S:)") + 15 * want(L.terms.length >= 1, "Define terms where they're first used (T:)"));
  if (avg > 24) fixes.push(`Shorten sentences: ${avg.toFixed(0)} words on average`);

  // progression
  const preOk = L.prereq.length ? L.prereq.some((p) => earlier.has(p.toLowerCase())) : first;
  S.progression = clamp(55 * (L.prereq.length || first ? 1 : 0) + 15 * (preOk ? 1 : 0) + 30 * want(Boolean(L.level), "State the level (LV:)"));
  if (!L.prereq.length && !first) fixes.push("Name what this builds on (PRE:)");

  // application
  const higher = qs.filter((q) => (q.d || 1) >= 2 || ["short", "num", "seq", "match", "ms"].includes(q.type)).length;
  S.application = clamp(40 * Math.min(1, blocks("ex").length) + 20 * want(blocks("pit").length >= 1, "Add a common mistake (!:)") + 40 * Math.min(1, higher / 2));
  if (!blocks("ex").length) fixes.push("Add a worked example (X:)");
  if (higher < 2) fixes.push("Add questions that ask learners to apply it, not just recall it (M2/M3, SA:, NUM:)");

  // assessment
  const types = new Set(qs.map((q) => q.type)), explained = qs.filter((q) => (q.why || "").length > 10 || (q.type === "exam" && (q.model || "").length > 10)).length;   // an exam question is explained by its model answer and mark scheme
  const mcq = L.mcq.filter((m) => m.wrong?.length), giveaway = mcq.filter((m) => m.right.length > 1.6 * Math.max(...m.wrong.map((w) => w.length))).length;
  S.assessment = clamp(35 * Math.min(1, qs.length / 3) + 20 * Math.min(1, (types.size - 1) / 1) + 30 * (qs.length ? explained / qs.length : 0) + 15 * (mcq.length ? 1 - giveaway / mcq.length : 1));
  if (qs.length < 3) fixes.push("Add check questions: at least three");
  if (giveaway) fixes.push(`Even out answer lengths: the right answer is the longest in ${giveaway}`);

  // accessibility (of the text itself; the page's own is checked in the browser)
  const paras = blocks("p").map((b) => words(b.x).length), heavy = paras.filter((n) => n > 110).length;
  S.accessibility = clamp(30 * want(blocks("h").length >= 2, "Break it into headed sections (H:)") + 35 * (paras.length ? 1 - heavy / paras.length : 1) + 15 * (blocks("ul").length ? 1 : 0) + 20 * (L.summary.length ? 1 : 0));
  if (heavy) fixes.push(`Split long paragraphs: ${heavy} over 110 words`);

  // engagement: ways in, not time on page
  const kinds = ["ex", "key", "pit", "ix", "eq", "ul"].filter((t) => blocks(t).length).length;
  S.engagement = clamp(Math.min(100, kinds * 20 + (blocks("ix").length ? 20 : 0)));

  // retention
  S.retention = clamp(50 * Math.min(1, L.cards.length / 4) + 25 * (L.terms.length >= 2 ? 1 : 0) + 25 * (L.summary.length ? 1 : 0));
  if (L.cards.length < 4) fixes.push("Add flashcards for spaced retrieval (Q:): at least four");

  const overall = Math.round(DIMENSIONS.reduce((a, [k]) => a + S[k], 0) / DIMENSIONS.length);
  return { scores: S, overall, fixes: [...new Set(fixes)], unverified: !reviewed };
}

