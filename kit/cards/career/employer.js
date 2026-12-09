// Reverse Verification (strategy minutes §14): an employer publishes the skills a role asks for, the candidate sees what
// in their own wallet matches and the shortest path to what's missing, and chooses exactly which evidence to share.
// Pure: no DOM, no storage, no network. The match is worked out in the learner's browser from their own evidence; the
// employer never sees it, and nothing leaves the device until the learner picks items and makes a Proof link
// (supabase/migrations/20261230130000_reverse_verification.sql). A profile describes a role, never a candidate.
//   validateProfile(raw)          a profile cleaned for publishing, or what's wrong with it
//   matchProfile(profile, items)  per skill: met | self_only | gap, with the evidence that matches
//   pathLine(match)               "This role needs X, Y, Z. You have X and Y. Here's the shortest path to Z."
//   shareItems(match, chosenIds)  only the items the learner ticked, ready for a Proof link
import { isVerified, gradeLabel } from "../../wallet/grade.js";

export const MAX_SKILLS = 12;
const clean = (s, n) => String(s ?? "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const norm = (s) => String(s ?? "").toLowerCase().replace(/[^a-z0-9+#.\s-]/g, " ").replace(/\s+/g, " ").trim();

/**
 * A skills profile as an employer writes it: { role, summary, skills: [{ label, terms?, need, proof }] }.
 *   need   "must" | "nice"        what the role needs and what would help
 *   proof  "any" | "assessed"     "assessed" means only answers Gradify marked count; "any" accepts self-reported too
 *   terms  words in the learner's evidence that show the skill (defaults to the label)
 * @returns {{ ok: boolean, errors: string[], profile: object|null }}
 */
export function validateProfile(raw = {}) {
  const errors = [], role = clean(raw.role, 80), summary = clean(raw.summary, 280);
  if (role.length < 2) errors.push("Say what the role is.");
  const seen = new Set(), skills = [];
  for (const s of Array.isArray(raw.skills) ? raw.skills : []) {
    const label = clean(s?.label, 60); if (!label || seen.has(norm(label))) continue; seen.add(norm(label));
    const terms = [...new Set((Array.isArray(s.terms) ? s.terms : String(s.terms || "").split(",")).map((t) => norm(clean(t, 30))).filter((t) => t.length >= 2))].slice(0, 6);
    skills.push({ label, terms: terms.length ? terms : [norm(label)], need: s.need === "nice" ? "nice" : "must", proof: s.proof === "assessed" ? "assessed" : "any" });
  }
  if (!skills.length) errors.push("Add at least one skill.");
  if (skills.length > MAX_SKILLS) errors.push(`Keep it to ${MAX_SKILLS} skills or fewer.`);
  if (!skills.some((s) => s.need === "must") && skills.length) errors.push("Mark at least one skill as needed.");
  return errors.length ? { ok: false, errors, profile: null } : { ok: true, errors: [], profile: { role, summary, skills: skills.slice(0, MAX_SKILLS) } };
}

const hits = (skill, item) => { const hay = norm(`${item.title || ""} ${item.subject || ""} ${item.line || ""}`); return skill.terms.some((t) => hay.includes(t)); };

/**
 * What in the wallet matches each skill. Matching is by the words in the evidence, so it can miss: the learner can
 * always add an item by hand when they share. A skill that asks for assessed proof and only has self-reported
 * evidence is "self_only", never "met".
 * @param {{ role, skills: object[] }} profile
 * @param {object[]} items  careerEvidence() items
 */
export function matchProfile(profile, items = []) {
  const skills = (profile?.skills || []).map((skill) => {
    const found = items.filter((i) => hits(skill, i)), good = found.filter((i) => skill.proof === "any" || isVerified(i.grade));
    return { skill, items: found, status: good.length ? "met" : found.length ? "self_only" : "gap" };
  });
  const must = skills.filter((m) => m.skill.need === "must");
  return { role: profile?.role || "", skills, mustMet: must.filter((m) => m.status === "met").length, mustTotal: must.length };
}

const list = (xs) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);

/** The next step for one skill that isn't met yet. */
export function pathFor(m) {
  if (m.status === "met") return null;
  if (m.status === "self_only") return { label: m.skill.label, action: `Back ${m.skill.label} with marked answers`, href: "#/academic", why: "This role asks for proof Gradify has marked. What you have is self-reported, so it won't count on its own. Marked answers come from Gradify's course questions, where there's a course on it." };
  return { label: m.skill.label, action: `Make a pack on ${m.skill.label}`, href: "#/new", why: "Nothing in your record mentions it yet. Paste notes on it, check the pack, and it starts to show." };
}

/**
 * "This role needs X, Y and Z. You have X and Y. Here's the shortest path to Z." The needs come first, the nice-to-haves
 * after, and the path is to the first need that's missing.
 */
export function pathLine(match) {
  const must = match.skills.filter((m) => m.skill.need === "must");
  if (!must.length) return "";
  const have = must.filter((m) => m.status === "met"), miss = must.filter((m) => m.status !== "met");
  const needs = `This role needs ${list(must.map((m) => m.skill.label))}.`;
  if (!miss.length) return `${needs} Your record shows all of it.`;
  const first = pathFor(miss[0]);
  return `${needs} ${have.length ? `You have ${list(have.map((m) => m.skill.label))}.` : "Nothing in your record matches yet."} Shortest path to ${first.label}: ${first.action.charAt(0).toLowerCase()}${first.action.slice(1)}.`;
}

/** The shortest path as one item, or null when every need is met. */
export function shortestPath(match) {
  const m = match.skills.filter((x) => x.skill.need === "must").find((x) => x.status !== "met") || match.skills.find((x) => x.status !== "met");
  return m ? pathFor(m) : null;
}

/**
 * Only what the learner ticked. Nothing is ever shared by default: with nothing ticked this is empty, and an empty
 * list can't be shared. Each item carries its Evidence Grade, and self-reported stays labelled as such.
 * @param {{ skills: { skill, items }[] }} match
 * @param {Set<string>|string[]} chosen  keys from shareKey()
 */
export const shareKey = (skillLabel, itemId) => `${skillLabel}::${itemId}`;
export function shareItems(match, chosen = []) {
  const want = new Set(chosen), out = [];
  for (const m of match.skills) for (const i of m.items) if (want.has(shareKey(m.skill.label, i.id))) out.push({ skill: m.skill.label.slice(0, 60), line: String(i.line).slice(0, 300), grade: i.grade });
  return out.slice(0, 20);
}
export const canShare = (items) => Array.isArray(items) && items.length > 0;

/** What the learner is told before they share: what goes, to whom, and what doesn't. */
export function consentLine({ employer, role, items }) {
  const n = items.length, self = items.filter((i) => !isVerified(i.grade)).length;
  return `You're sharing ${n} ${n === 1 ? "item" : "items"} with ${employer} for ${role}${self ? `, ${self} of them marked ${gradeLabel("self").toLowerCase()}` : ""}. They see only what's ticked, no name or email, and you can switch the link off any time.`;
}
