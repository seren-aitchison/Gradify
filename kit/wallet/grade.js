// The Evidence Grade (strategy minutes §14; docs/STRATEGY-BUILD-PLAN.md 4.1, batch 7): every wallet item, Proof page
// and credential says how it was proven. Pure: no DOM, no storage.
//   assessment  marked by Gradify: course questions with an answer key, marked automatically as they were answered
//   project     work reviewed against criteria (none yet)
//   partner     co-signed by an employer or professional body (none yet)
//   self        recorded by the learner: packs they made, habits, and flashcard reviews (the learner rates their own
//               recall: "again", "hard", "good", "easy"), so they are never shown as verified
// Self-reported items are never shown as verified, and nothing here ranks anyone.
export const GRADES = {
  assessment: { label: "Verified by assessment", short: "Assessed", how: "Course questions marked by Gradify as they were answered" },
  project: { label: "Verified by project", short: "Project", how: "Work reviewed against set criteria" },
  partner: { label: "Verified by an industry partner", short: "Partner", how: "Co-signed by an employer or professional body" },
  self: { label: "Self-reported", short: "Self-reported", how: "Recorded by the learner, not checked by anyone else" },
};
export const ORDER = ["partner", "project", "assessment", "self"];
export const VERIFIED = new Set(["assessment", "project", "partner"]);

/**
 * The grade an item can honestly carry. A flashcard review session is the learner's own rating of their recall, so
 * it's self-reported whatever an older record says (batch 5 called it "assessment"); anything unknown is self.
 */
export function gradeOf(e = {}) {
  if (e.type === "drill_completed" || e.event === "drill_completed") return "self";
  return GRADES[e.grade] ? e.grade : "self";
}
export const gradeLabel = (g) => (GRADES[g] || GRADES.self).label;
export const isVerified = (g) => VERIFIED.has(g);

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const monthYear = (t) => { const d = new Date(t); return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`; };
/** Course names for the slugs attempts carry ("law" → "Law"), unless the caller knows better. */
const nameOf = (slug, names = {}) => names[slug] || String(slug || "").replace(/[-_]+/g, " ").replace(/^\w/, (c) => c.toUpperCase());

/** Attempts that count as assessed: marked automatically against an answer key, final, not a practice run. */
export const assessedAttempt = (a) => (a.marking?.method ?? a.marking_method ?? "auto") === "auto" && (a.marking?.status ?? a.marking_status ?? "final") === "final"
  && (a.context ?? "lesson") !== "practice" && Number.isFinite(Number(a.score));

/**
 * What course assessments show, by subject and in all: questions, distinct questions, accuracy (mean score),
 * days, first and last answer. Used by the wallet and, with the same numbers, by the credential the server signs.
 * @param {{ at|created_at, subject, score, correct, question?: { id }, question_id?, marking?, context? }[]} attempts
 * @returns {{ all: Summary|null, subjects: Summary[] }}  Summary = { subject, name, answers, questions, accuracy, days, from, to, line }
 */
export function assessedSummary(attempts = [], { names = {}, subject = null } = {}) {
  const rows = attempts.filter(assessedAttempt).map((a) => ({ t: Date.parse(a.at || a.created_at), subject: a.subject, score: Number(a.score), q: a.question?.id || a.question_id }))
    .filter((r) => r.t && (!subject || r.subject === subject));
  const sum = (xs, s) => {
    if (!xs.length) return null;
    const answers = xs.length, accuracy = xs.reduce((a, r) => a + r.score, 0) / answers;
    const days = new Set(xs.map((r) => new Date(r.t).toDateString())).size, from = Math.min(...xs.map((r) => r.t)), to = Math.max(...xs.map((r) => r.t));
    const name = s ? nameOf(s, names) : null, questions = new Set(xs.map((r) => r.q).filter(Boolean)).size;
    const span = monthYear(from) === monthYear(to) ? `in ${monthYear(to)}` : `from ${monthYear(from)} to ${monthYear(to)}`;
    return { subject: s, name, answers, questions, accuracy: Math.round(accuracy * 1000) / 1000, days, from, to,
      line: `${Math.round(accuracy * 100)}% across ${answers.toLocaleString("en-GB")} marked ${answers === 1 ? "answer" : "answers"}${name ? ` in ${name}` : ""}, on ${days} ${days === 1 ? "day" : "days"} ${span}.` };
  };
  const by = new Map(); for (const r of rows) { if (!by.has(r.subject)) by.set(r.subject, []); by.get(r.subject).push(r); }
  return { all: sum(rows, subject), subjects: [...by.entries()].map(([s, xs]) => sum(xs, s)).sort((a, b) => b.answers - a.answers) };
}

/** Enough to put in a signed credential: 30 marked answers on 3 different days. */
export const CREDENTIAL_MIN = { answers: 30, days: 3 };
export const credentialReady = (s) => Boolean(s && s.answers >= CREDENTIAL_MIN.answers && s.days >= CREDENTIAL_MIN.days);
