// Practical-skill evidence (roadmap P60; strategy minutes §15, the Local Skills Exchange). Pure: no DOM, no storage.
// Practical jobs are proven by demonstrated competence, not exam accuracy, so a practical skill is a checklist of what
// a competent person can do, and someone other than the learner confirms each item by name:
//   video      a recording of the learner doing it, kept in the learner's own storage (their phone, their drive);
//              Gradify keeps only the link and, if they pick the file, its SHA-256 fingerprint, never the file
//   project    something the learner made (a photo, a file, a write-up), kept the same way
//   in_person  a peer or an assessor watches it done and ticks the list there and then
// A skill is graded "project" (kit/wallet/grade.js: "work reviewed against set criteria") only when a named checker who
// isn't the learner has confirmed every item. Until then it's self-reported. It is never "assessment": that grade is
// for course questions Gradify marked against an answer key, and nothing here is marked by Gradify.
// Gradify verifies the skill, never the person or an event: no meet-ups, no listings, no matching (rule R15).
// Generosity Intelligence: once a skill or a subject is mastered, a quiet, optional suggestion to offer to teach it
// through the tutors tab that already exists (kit/app/community.js). Never a prompt to share, never a count.
import { GRADES } from "./grade.js";

export const ROUTES = {
  video: { label: "A video of me doing it", hint: "Keep the video where you keep your own files and paste a link the checker can open.", needsLink: true },
  project: { label: "Something I made", hint: "A photo, a file or a write-up, kept in your own storage. Paste a link the checker can open.", needsLink: true },
  in_person: { label: "Someone watches me do it", hint: "A peer or an assessor watches you do it and ticks each item there and then.", needsLink: false },
};
export const ROLES = { peer: "Peer", assessor: "Assessor" };
export const ITEMS = { min: 3, max: 12 };
export const MASTERED_ACCURACY = 0.9;
const clean = (s, n) => String(s ?? "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const httpLink = (s) => { try { const u = new URL(String(s || "").trim()); return /^https?:$/.test(u.protocol) ? u.href.slice(0, 500) : null; } catch { return null; } };
const hex64 = (s) => (/^[0-9a-f]{64}$/.test(String(s || "")) ? String(s) : null);

/**
 * A new practical skill from a form: what it is, the checklist, how it'll be shown. Cleans everything.
 * @returns {{ ok: boolean, reason?: string, skill?: object }}  reasons: "title", "items", "route", "link"
 */
export function newSkill(f = {}, now = Date.now()) {
  const title = clean(f.title, 80);
  const items = (Array.isArray(f.items) ? f.items : String(f.items || "").split("\n")).map((s) => clean(s, 140)).filter(Boolean);
  const route = ROUTES[f.route] ? f.route : null, link = httpLink(f.link), hash = hex64(f.hash);
  if (title.length < 3) return { ok: false, reason: "title" };
  if (items.length < ITEMS.min || items.length > ITEMS.max) return { ok: false, reason: "items" };
  if (!route) return { ok: false, reason: "route" };
  if (ROUTES[route].needsLink && !link) return { ok: false, reason: "link" };
  return { ok: true, skill: { id: f.id || `s${now.toString(36)}`, title, items, route, link: ROUTES[route].needsLink ? link : null, hash: ROUTES[route].needsLink ? hash : null, made: new Date(now).toISOString(), check: null } };
}

/** A checker's confirmation, cleaned: a name, a role, and one yes/no per item. Null when it isn't one. */
export function cleanCheck(c = {}, items = []) {
  const name = clean(c.name, 60), role = ROLES[c.role] ? c.role : null;
  const confirmed = Array.isArray(c.confirmed) ? c.confirmed.map((x) => x === true) : [];
  if (name.length < 2 || !role || confirmed.length !== items.length) return null;
  return { name, role, confirmed, at: c.at || null, self: Boolean(c.self) };
}

/**
 * The grade a skill can honestly carry: "project" when a named checker who isn't the learner confirmed every item
 * (and the evidence the route needs is there), otherwise "self". Never "assessment".
 */
export function skillGrade(s = {}) {
  const items = Array.isArray(s.items) ? s.items : [], c = s.check ? cleanCheck(s.check, items) : null;
  if (!c || c.self || !items.length) return "self";
  if (ROUTES[s.route]?.needsLink && !httpLink(s.link)) return "self";
  return c.confirmed.every(Boolean) ? "project" : "self";
}
/** Where a skill is: "draft" (no one asked yet), "waiting" (a checker has the link), "checked", "not_yet" (some items weren't confirmed). */
export function skillState(s = {}) {
  if (skillGrade(s) === "project") return "checked";
  if (s.check?.confirmed?.length) return "not_yet";
  return s.token ? "waiting" : "draft";
}

/** A wallet evidence record (kit/wallet/evidence.js shape) for a skill. */
export function skillEvidence(s = {}) {
  const grade = skillGrade(s), at = Date.parse(s.check?.at || s.made || 0) || 0;
  return { at, card: "learn", type: "skill_checked", grade, title: clean(s.title, 80) || "Practical skill", ref: `skill:${s.id}`,
    metrics: { items: (s.items || []).length, route: s.route, checker: grade === "project" ? s.check.role : null } };
}
/** What a checked skill says, in plain words: "Checked by Sam Patel (assessor) on 3 March 2027: all 5 items." */
export function checkedLine(s = {}) {
  if (skillGrade(s) !== "project") return null;
  const d = s.check.at ? new Date(s.check.at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : null;
  return `Checked by ${clean(s.check.name, 60)} (${ROLES[s.check.role].toLowerCase()})${d ? ` on ${d}` : ""}: all ${s.items.length} items. ${GRADES.project.label}.`;
}

/** The SHA-256 fingerprint of a file the learner picks, as hex, so a checker can tell it's the same file. Browser or Node. */
export async function fingerprint(buf) {
  const d = new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256", buf));
  return [...d].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Generosity Intelligence: one quiet, optional suggestion to offer to teach something mastered, or null.
 * Mastered: a practical skill a checker confirmed, or a course subject with enough marked answers (credential-ready,
 * kit/wallet/grade.js) at MASTERED_ACCURACY or better. Nothing when the learner already tutors, or said "not now" to it.
 * @param {{ skills?: object[], subjects?: object[], tutoring?: boolean, dismissed?: string[], ready?: (s) => boolean }} o
 */
export function teachSuggestion({ skills = [], subjects = [], tutoring = false, dismissed = [], ready = () => false } = {}) {
  if (tutoring) return null;
  const no = new Set(dismissed);
  const skill = skills.find((s) => skillGrade(s) === "project" && !no.has(`skill:${s.id}`));
  if (skill) return { key: `skill:${skill.id}`, topic: skill.title, line: `${skill.title} is checked. If you'd like to, you could offer to teach it.`, href: "#/community/tutors" };
  const sub = subjects.find((s) => s && ready(s) && s.accuracy >= MASTERED_ACCURACY && !no.has(`subject:${s.subject}`));
  if (sub) return { key: `subject:${sub.subject}`, topic: sub.name, line: `${Math.round(sub.accuracy * 100)}% across ${sub.answers} marked answers in ${sub.name}. If you'd like to, you could offer to tutor it.`, href: "#/community/tutors" };
  return null;
}
