// The teacher-facing report for Gradify's nine-dimension lesson audit: the scores from kit/quality/score.js (the same
// ones the build audit uses), with each flag explained in plain words and a suggested fix. Pure and offline: used by
// the free "Audit a lesson" tool (assets/audit-lesson.js, tools/audit-a-lesson/) and tested in
// tests/quality-audit.test.mjs.
//
// What this is not: a judgement of whether the lesson is correct or whether it will work with your class (it can't
// know), and not an implementation of any published observation framework. It checks, with fixed rules, that the
// things good lesson plans usually contain are present and well formed.
import { DIMENSIONS, scoreLesson } from "./score.js";
import { lessonFromText, foundIn } from "./lesson-text.js";

/** what each dimension asks, in a teacher's words, and what a low score means for a pasted plan */
export const TEACHER_DIMENSIONS = {
  accuracy: { name: "Accuracy and sources", asks: "Does the plan say where its facts come from, and has anyone checked them?", low: "Gradify can't tell whether the content is right. This score only reflects what can be checked by rule: sources with dates, a note on how strong the evidence is, and sums or notation that don't add up. It stays at 60 or below until someone who knows the subject has checked the facts." },
  completeness: { name: "Completeness", asks: "Are the objectives stated, and is each one actually taught?", low: "Students (and observers) can't tell what the lesson is for, or an objective is promised but never taught, defined or practised." },
  clarity: { name: "Clarity", asks: "Is it written in short sentences, with a clear opening and defined terms?", low: "Long sentences, no clear opening or undefined terms make a plan (and anything you hand out from it) harder to follow, for you, a cover teacher and students." },
  progression: { name: "Progression", asks: "Does it say what it builds on, and who it is for?", low: "Without prior knowledge and a level, it is hard to check the lesson fits the sequence, or that it is pitched at the right group." },
  application: { name: "Application", asks: "Do students see a worked example, meet a likely mistake, and apply the idea?", low: "Students may be told the idea but never shown it modelled, warned about the usual error, or asked to use it." },
  assessment: { name: "Assessment", asks: "Are there enough check questions, of different kinds, with expected answers?", low: "You may not find out who has understood. Questions without expected answers are also harder for a colleague to use." },
  accessibility: { name: "Accessibility of the text", asks: "Is the plan broken into headed sections, short paragraphs and lists, with a summary?", low: "Dense, unbroken text is harder to scan, and harder for students with reading difficulties if you share it as it is. This checks the text only, not your classroom or adjustments for individual students." },
  engagement: { name: "Engagement", asks: "Is there more than one way in: examples, key points, mistakes, activities?", low: "A single mode (listen, then copy) gives students one way in. This score looks for variety in the plan, not for time on task or enjoyment." },
  retention: { name: "Retention", asks: "Is there retrieval practice, key terms and a summary to come back to?", low: "Nothing in the plan brings the learning back later (a starter quiz on earlier work, flashcards, a recap), so it may fade quickly." },
};

// every fix the scorer can give, in a teacher's words: [pattern, dimension, what to do, why it matters]
const FIXES = [
  [/^Cite at least two sources/, "accuracy", "Name at least two sources for the facts (a textbook, the specification, a paper).", "Sources let a colleague check the facts, and let you recheck them when the specification changes."],
  [/^Date every source/, "accuracy", "Give each source a year, or the date you last checked it.", "An undated source can't be rechecked, and facts in some subjects go out of date."],
  [/^Say how strong the evidence/, "accuracy", "Where the plan relies on research or a disputed claim, say how well established it is.", "Students and colleagues should be able to tell settled fact from open question."],
  [/^Fix the notation or arithmetic/, "accuracy", "Check the calculations and notation: a sum doesn't add up, or a bracket is missing.", "A wrong worked answer is the most expensive mistake in a lesson."],
  [/^State at least two learning objectives/, "completeness", "State at least two objectives, each as something students will be able to do.", "Objectives are what the questions and the plenary are checked against."],
  [/^Define the key terms/, "completeness", "List the key terms with a one-line definition each.", "Students need the words before they can use the idea."],
  [/^End with a summary/, "completeness", "End with a short summary or plenary that pulls the main points together.", "A summary is what students can return to, and checks the lesson landed."],
  [/^Teach every objective/, "completeness", "An objective isn't clearly taught: give each one an explanation or activity that uses its key words.", "An objective that is never taught can't be assessed fairly."],
  [/^Open with a one- or two-sentence lead/, "clarity", "Open with one or two sentences saying what the lesson is about and why it matters.", "A clear opening orients students and anyone covering the lesson."],
  [/^Define terms where they're first used/, "clarity", "Define terms where they first appear, not only in a list.", "Students meet the word and its meaning together."],
  [/^Shorten sentences/, "clarity", "Shorten the sentences: aim for about 20 words or fewer, especially in anything students will read.", "Long sentences are the quickest way to lose a reader."],
  [/^Name what this builds on/, "progression", "Say what students should already know, and which lesson this follows (\"Prior knowledge: …\").", "It shows the lesson fits the sequence, and tells a cover teacher what to check first."],
  [/^State the level/, "progression", "State the year group, key stage or qualification level.", "The same topic is taught very differently at different levels."],
  [/^Add a worked example/, "application", "Add a worked example: model a problem and the thinking behind it, step by step.", "Students learn more from a modelled example than from being told the rule."],
  [/^Add a common mistake/, "application", "Name a common mistake or misconception and how you'll address it.", "Naming the usual error in advance is the quickest way to prevent it."],
  [/^Add questions that ask learners to apply/, "application", "Add questions that ask students to explain, apply or compare, not only recall.", "Recall questions show what was remembered, not what was understood."],
  [/^Add check questions/, "assessment", "Plan at least three check questions, with the answers you expect.", "You can't adapt the lesson without checking who has understood."],
  [/^Even out answer lengths/, "assessment", "Make the right answer no longer than the wrong ones in multiple-choice questions.", "Students learn to pick the longest answer."],
  [/^Break it into headed sections/, "accessibility", "Break the plan into headed sections (for example starter, main activity, plenary).", "Headings make a plan easy to scan mid-lesson."],
  [/^Split long paragraphs/, "accessibility", "Split the long paragraphs (over 110 words) into shorter chunks or bullet points.", "Dense text is hard to read quickly, and harder still with reading difficulties."],
  [/^Add flashcards for spaced retrieval/, "retention", "Plan some retrieval practice: a starter quiz on earlier work, or flashcards students revisit over the following weeks.", "Recalling something after a gap does more for memory than re-reading it."],
];
const ENGAGEMENT_FIX = ["engagement", "Offer more than one way in: a worked example, a key-point box, a pair or group task, a demonstration, a likely mistake.", "Variety supports attention. This looks for variety in the plan, not time on task."];

/** one scorer fix, explained: { dim, plain, why }. A fix this module doesn't know is passed through unchanged. */
export function explainFix(fix) {
  const m = FIXES.find(([re]) => re.test(fix));
  if (!m) return { dim: null, plain: fix, why: "" };
  const n = fix.match(/(\d+)/)?.[1], s = n === "1" ? "" : "s";
  const plain = /^Teach every objective/.test(fix) ? `${n} of your objectives ${n === "1" ? "isn't" : "aren't"} clearly taught: give each one an explanation or activity that uses its key words.`
    : /^Shorten sentences/.test(fix) ? `Shorten the sentences: they average ${n} words. Aim for about 20 or fewer, especially in anything students will read.`
    : /^Split long paragraphs/.test(fix) ? `Split the ${n} long paragraph${s} (over 110 words) into shorter chunks or bullet points.` : m[2];
  return { dim: m[1], plain, why: m[3] };
}

export const band = (n) => (n >= 80 ? "Strong" : n >= 60 ? "Solid" : n >= 40 ? "Needs work" : "Thin or missing");
export const MIN_WORDS = 40;
export const wordCount = (s) => String(s || "").split(/\s+/).filter(Boolean).length;

/**
 * Audit a pasted lesson. `reviewed`: the teacher says someone who knows the subject has checked the facts (this lifts
 * the accuracy cap, and the report says it is their statement, not Gradify's). Returns { ok: false, reason } when
 * there is too little text, otherwise the report: { overall, band, dims: [{ key, name, asks, score, band, meaning,
 * flags: [{ plain, why }] }], fixes: [{ dim, dimName, plain, why }] (weakest dimension first), found, unverified, words }.
 */
export function auditLesson(text, { reviewed = false } = {}) {
  const words = wordCount(text);
  if (words < MIN_WORDS) return { ok: false, words, reason: `Paste a little more: at least ${MIN_WORDS} words (you have ${words}), so there is something to audit.` };
  const L = lessonFromText(text);
  const r = scoreLesson(L, { first: false, reviewed, earlier: new Set(L.prereq.map((p) => p.toLowerCase())) });
  const explained = r.fixes.map(explainFix);
  const dims = DIMENSIONS.map(([key]) => {
    const score = r.scores[key], info = TEACHER_DIMENSIONS[key];
    const flags = explained.filter((f) => f.dim === key).map(({ plain, why }) => ({ plain, why }));
    if (key === "engagement" && score < 60) flags.push({ plain: ENGAGEMENT_FIX[1], why: ENGAGEMENT_FIX[2] });
    return { key, name: info.name, asks: info.asks, score, band: band(score), meaning: score < 60 ? info.low : "", flags };
  });
  const order = [...dims].sort((a, b) => a.score - b.score);
  const fixes = order.flatMap((d) => d.flags.map((f) => ({ dim: d.key, dimName: d.name, ...f })));
  const unknown = explained.filter((f) => !f.dim).map((f) => ({ dim: null, dimName: "Other", plain: f.plain, why: "" }));
  return { ok: true, words, title: L.title, overall: r.overall, band: band(r.overall), dims, fixes: [...fixes, ...unknown], found: foundIn(L), unverified: r.unverified, reviewedByTeacher: Boolean(reviewed) };
}

/** the report as plain text, to copy into an email, a meeting note or a shared doc */
export function reportText(rep) {
  if (!rep.ok) return rep.reason;
  const lines = [`Lesson audit: ${rep.title}`, `Overall ${rep.overall}/100 (${rep.band}), on Gradify's nine dimensions of lesson quality.`, ""];
  for (const d of rep.dims) lines.push(`${d.name}: ${d.score}/100 (${d.band})${d.key === "accuracy" && rep.unverified ? ", unverified" : ""}`);
  if (rep.fixes.length) { lines.push("", "Suggested fixes, weakest area first:"); rep.fixes.forEach((f, i) => lines.push(`${i + 1}. [${f.dimName}] ${f.plain}`)); }
  lines.push("", rep.unverified ? "Accuracy is capped at 60: nobody who knows the subject has checked these facts." : "Accuracy: you said someone who knows the subject has checked the facts.",
    "This is a structural check by fixed rules, run in the browser with no AI. It shows what a plan contains, not whether it is correct or will work with your class.");
  return lines.join("\n");
}
