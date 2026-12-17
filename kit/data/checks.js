// The checks a person has made of Gradify's lessons: data/quality/checks.json, one record per unit checked
// ({ course, unit, date, by }), written by scripts/record-check.mjs. A lesson page says "Checked by <name>, <date>"
// only when its unit has a record here: an AI review (kit/courses/<slug>/qa.js `reviewed`) never counts as one.
//
//   checkFor(checks, course, unit)   the latest record for that unit, or null
//   checkLine(check)                 "Checked by Seren Aitchison on 13 December 2026"
export const REVIEWERS = ["Seren Aitchison"];

export function checkFor(checks, course, unit) {
  const mine = (checks || []).filter((c) => c.course === course && c.unit === unit && REVIEWERS.includes(c.by) && /^\d{4}-\d{2}-\d{2}$/.test(c.date));
  return mine.sort((a, b) => a.date.localeCompare(b.date)).at(-1) || null;
}

export const longDate = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const checkLine = (c) => `Checked by ${c.by} on ${longDate(c.date)}`;

/** A mailto link for reporting a mistake on a page: its title and address in the subject and body. */
export function reportHref(title, url) {
  const q = (s) => encodeURIComponent(s);
  return `mailto:hello@getgradify.com?subject=${q(`Mistake on: ${title}`)}&body=${q(`Page: ${url}\n\nWhat's wrong (and what it should say, if you know):\n`)}`;
}
