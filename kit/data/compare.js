// What Free has and what Gradify Pro adds, row by row, for the "What's missing without Pro" table on pricing.html, and
// the exam-season line shown to a learner who has told Gradify their exam date (pricing.html, the Account card in
// kit/app/main.js). Every row describes something the code really does: the Free numbers are FREE (kit/data/limits.js)
// and the Pro rows are PLUS_FEATURES (kit/data/plan.js). tests/plans.test.mjs keeps them in step. Nothing here is a
// promise about a feature that isn't built, and nothing here pressures anyone to buy.
import { FREE } from "./limits.js";
import { PLUS_FEATURES } from "./plan.js";

/** [what, on Free, with Gradify Pro, the PLUS_FEATURES key it belongs to (or null: a Free limit)] */
export const WITHOUT_PRO = [
  ["Lessons", `${FREE.lesson} in each course you start`, "Every lesson in every course", null],
  ["Flashcard sets", `${FREE.flashcards} in all (doesn't reset)`, "Every set", null],
  ["Mind maps", `${FREE.map} in all (doesn't reset)`, "Every map", null],
  ["Tools (search, creators, converter)", `${FREE.tool} uses of each, in all (doesn't reset)`, "As often as you like", null],
  ["Study planning", "Manual: you plan your own week", "Smart Plan autopilot plans and keeps your week on track", "intelligence"],
  ["Readiness forecasts", "Not included", "How ready you are for your exam", "intelligence"],
  ["Order of your cards", "Due cards", "Ordered by what matters most and is fading first", "intelligence"],
  ["Timed exams and question bank", "Not included", "Timed exams over each part of a course and the whole course, and the complete question bank", "exams"],
  ["Calendar and reminders", "Not included", "Plan around a Google, Apple or Outlook calendar file, export your plan, and get reminders even when Gradify is closed", "calendar"],
  ["Study devices", "One at a time; your work is readable on every device", "Study on all your devices", "sync"],
];

/** The pricing table's rows, [what, on Free, with Gradify Pro]: what Free keeps in full first (the check is never paid
 *  for), then WITHOUT_PRO. The one source for pricing.html. */
export const withoutPro = () => [["Flashcards checked against your notes", "Included", "Included"], ...WITHOUT_PRO.map(([what, free, pro]) => [what, free, pro])];

/** Whole days from today to an exam date ("YYYY-MM-DD"), or null for no valid date. Negative once it has passed. */
export function daysToExam(examDate, now = new Date()) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(examDate || ""));
  if (!m) return null;
  const exam = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((exam - today) / 864e5);
}

/** The honest exam-season line for a learner with an exam date still ahead (within about six months), else null:
 *  no date, a date that has passed, or one far away gets nothing. It states the time left, not a deadline for buying. */
export function examSeasonLine(examDate, now = new Date()) {
  const days = daysToExam(examDate, now);
  if (days == null || days < 1 || days > 183) return null;
  const when = days < 14 ? `${days} ${days === 1 ? "day" : "days"}` : `${Math.round(days / 7)} weeks`;
  return `Your exam is in ${when}. Gradify Pro adds timed exams and readiness forecasts for it.`;
}

export const PRO_FEATURE_KEYS = Object.keys(PLUS_FEATURES);
