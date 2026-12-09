// The Qualifications card's record (docs/STRATEGY-BUILD-PLAN.md 4.4, batch 7; strategy minutes §10): what the learner
// has earned or is working towards, with dates, UCAS tariff points and expiry dates. Pure: no DOM, no storage.
// Qualifications are typed in by the learner, so they're self-reported (kit/wallet/grade.js) unless Gradify's own
// marked answers back them: then the backing is shown next to it, graded "Verified by assessment".
// State: profiles.learner.quals = [{ id, kind, subject, grade, status, awarded, expires, issuer }]
import { face } from "../shared/face.js";
import { parseResult } from "../../curriculum/scales.js";

const DAY = 864e5;
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const between = (a, b) => Math.round((Date.parse(`${b}T12:00`) - Date.parse(`${a}T12:00`)) / DAY);

// UCAS Tariff points (the tariff introduced for entry from 2017). Check against UCAS's published tables before quoting
// them anywhere outside the app; universities may make offers in grades rather than points.
export const KINDS = {
  a_level: { label: "A level", grades: ["A*", "A", "B", "C", "D", "E"], points: { "A*": 56, A: 48, B: 40, C: 32, D: 24, E: 16 } },
  as_level: { label: "AS level", grades: ["A", "B", "C", "D", "E"], points: { A: 20, B: 16, C: 12, D: 10, E: 6 } },
  epq: { label: "Extended Project (EPQ)", grades: ["A*", "A", "B", "C", "D", "E"], points: { "A*": 28, A: 24, B: 20, C: 16, D: 12, E: 8 } },
  national_5: { label: "Scottish National 5", grades: ["A", "B", "C", "D"], points: null },   // National 5 carries no UCAS Tariff points
  higher: { label: "Scottish Higher", grades: ["A", "B", "C", "D"], points: { A: 33, B: 27, C: 21, D: 15 } },
  adv_higher: { label: "Scottish Advanced Higher", grades: ["A", "B", "C", "D"], points: { A: 56, B: 48, C: 40, D: 32 } },
  btec_ext_cert: { label: "BTEC National Extended Certificate", grades: ["D*", "D", "M", "P"], points: { "D*": 56, D: 48, M: 32, P: 16 } },
  // Frameworks beyond the UK (the scales are in kit/curriculum/scales.js). A result is kept only if it is on the scale, and
  // none of these carries UCAS points: what a score is worth is the receiving institution's call.
  ap: { label: "AP exam (United States)", grades: ["5", "4", "3", "2", "1"], points: null, scale: "ap" },
  ib_subject: { label: "IB Diploma subject", grades: ["7", "6", "5", "4", "3", "2", "1"], points: null, scale: "ib-subject" },
  ib_diploma: { label: "IB Diploma total (out of 45)", grades: null, points: null, scale: "ib-diploma" },
  sat: { label: "SAT total", grades: null, points: null, scale: "sat" },
  act: { label: "ACT composite", grades: null, points: null, scale: "act" },
  gcse: { label: "GCSE", grades: ["9", "8", "7", "6", "5", "4", "3", "2", "1"], points: null },
  degree: { label: "Degree", grades: ["First", "2:1", "2:2", "Third", "Pass"], points: null },
  certificate: { label: "Certificate or licence", grades: null, points: null, expires: true },
  other: { label: "Something else", grades: null, points: null },
};
export const STATUSES = { achieved: "Achieved", predicted: "Predicted", studying: "Working towards" };
export const EXPIRY_WARN = 60;   // days before an expiry date that it starts to show

/** UCAS Tariff points for one qualification, or null when it doesn't carry any. */
export function ucasPoints(q = {}) {
  const k = KINDS[q.kind]; if (!k?.points) return null;
  return k.points[String(q.grade || "").toUpperCase().replace("STAR", "*")] ?? null;
}
/** Total points, achieved and predicted kept apart (a prediction never counts as achieved). */
export function tariff(quals = []) {
  const sum = (st) => quals.filter((q) => q.status === st).reduce((a, q) => a + (ucasPoints(q) || 0), 0);
  return { achieved: sum("achieved"), predicted: sum("achieved") + sum("predicted"), any: quals.some((q) => ucasPoints(q) != null) };
}
/** A new record from a form, cleaned. */
export function newQual(f = {}, now = Date.now()) {
  const clean = (s, n) => String(s || "").replace(/[<>]/g, "").trim().slice(0, n);
  const kind = KINDS[f.kind] ? f.kind : "other", d = (s) => (/^\d{4}-\d{2}-\d{2}$/.test(s || "") ? s : null);
  let grade = clean(f.grade, 20) || null;
  if (grade && KINDS[kind].scale) grade = parseResult(KINDS[kind].scale, grade).value;   // off the scale: left blank, never guessed
  return { id: f.id || `q${now.toString(36)}`, kind, subject: clean(f.subject, 80), grade, status: STATUSES[f.status] ? f.status : "achieved",
    awarded: d(f.awarded), expires: d(f.expires), issuer: clean(f.issuer, 80) || null };
}
/** Expired, or expiring within EXPIRY_WARN days, soonest first. */
export function expiring(quals = [], { now = Date.now(), within = EXPIRY_WARN } = {}) {
  const today = key(now);
  return quals.filter((q) => q.expires).map((q) => ({ ...q, days: between(today, q.expires) })).filter((q) => q.days <= within)
    .sort((a, b) => a.days - b.days).map((q) => ({ ...q, line: q.days < 0 ? `${q.subject} expired ${-q.days === 1 ? "yesterday" : `${-q.days} days ago`}` : q.days === 0 ? `${q.subject} expires today` : `${q.subject} expires in ${q.days} ${q.days === 1 ? "day" : "days"}` }));
}
/** The record sorted for show: achieved (newest first), then predicted, then working towards. */
export function sorted(quals = []) {
  const o = { achieved: 0, predicted: 1, studying: 2 };
  return [...quals].sort((a, b) => (o[a.status] ?? 3) - (o[b.status] ?? 3) || String(b.awarded || "").localeCompare(String(a.awarded || "")) || a.subject.localeCompare(b.subject));
}
/** Gradify's marked answers that back a qualification, matched by subject (kit/wallet/grade.js assessedSummary). */
export function backing(q, subjects = []) {
  const s = String(q.subject || "").toLowerCase().trim(); if (!s) return null;
  return subjects.find((x) => { const n = String(x.name || x.subject || "").toLowerCase(); return n && (n === s || n.includes(s) || s.includes(n)); }) || null;
}

/** Today's one action: an expiry first, then a deadline, then the record. */
export function recordFace({ quals = [], deadline = null, offering = null, now = Date.now() } = {}) {
  const ex = expiring(quals, { now })[0];
  if (ex && (ex.days <= 30 || !deadline)) return face(ex.line, "#/qualifications", { cta: "Open", why: ex.days < 0 ? "Renewing it is usually quicker than it looks." : "Worth booking the renewal now." });
  if (deadline) return face(`${deadline.title}: ${deadline.days === 0 ? "today" : deadline.days === 1 ? "tomorrow" : `in ${deadline.days} days`}`, "#/plan", { cta: "Open the plan" });
  if (quals.length) { const t = tariff(quals); return face(t.any ? `${t.achieved ? `${t.achieved} UCAS points so far` : `${t.predicted} UCAS points predicted`}` : `${quals.length} ${quals.length === 1 ? "qualification" : "qualifications"} on your record`, "#/qualifications", { cta: "Open" }); }
  if (offering) return face(`Your ${offering}`, "#/qualifications", { cta: "Add your grades" });
  return face("Add what you've earned, or what you're working towards", "#/qualifications", { cta: "Add it" });
}
