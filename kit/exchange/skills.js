// The Local Skills Exchange, the in-app part (strategy minutes §15 and §32; docs/STRATEGY-BUILD-PLAN.md Phase 7).
// Gradify verifies the SKILL, never the person or the event. A learner can offer or ask for a practical skill, show
// that they can do it (evidence), and a Gradify reviewer checks that evidence against set criteria. A skill that
// passes becomes a signed credential in the wallet (kit/wallet/vc.js skillCredentialFrom), graded "Verified by
// project" (kit/wallet/grade.js). Pure: no DOM, no storage. The same file runs in the browser, in Node (tests) and in
// the skill-check function (copied to supabase/functions/_shared by `npm run sync`).
//
// What this is not, on purpose (the minutes' liability warning, §15):
//   - no public directory of people, and no search: offers and requests stay in the learner's own profile and are
//     never read by anyone else;
//   - no matching, messaging, locations or meeting arrangement. Meet-ups are the users' own, at their own risk. Any of
//     those needs a moderation queue and an age check Gradify doesn't have yet (docs/strategy/BACKWARDS.md);
//   - adults only for now. Gradify can't verify an age, so the gate is the learner's own confirmation plus a refusal for
//     anyone whose learning level says they're probably under 18, and for the children's sites.
// It ships switched off: LOCAL_EXCHANGE in gradify.config.js (and the LOCAL_EXCHANGE secret on the function).

export const KINDS = { offer: "I can teach this", request: "I want to learn this" };
export const CATEGORIES = [["repair", "Repair and maintenance"], ["making", "Making and craft"], ["food", "Cooking and food"], ["garden", "Gardening and outdoors"], ["digital", "Digital and technical"], ["care", "First aid and care"], ["other", "Something else"]];
export const LEVELS = [["beginner", "Beginner"], ["some", "Some experience"], ["experienced", "Experienced"]];
export const MAX_LISTINGS = 10;

// ---------- who may use it ----------
const CHILD_SITES = /^(JuniorGradify|YouthGradify)$/;
// learning levels (kit/app/welcome.js LEVELS) that mean someone is probably under 18, and Year 12 and 13 (16 to 18)
const YOUNG_LEVELS = new Set(["gcse", "a-level"]);
const YOUNG_STAGES = new Set(["y12", "y13"]);

/**
 * Whether the Exchange is open for this learner, and if not, why. Every path through the app and the function asks this.
 * @param {{ flag?: boolean, site?: string|null, learner?: object }} o
 * @returns {{ open: boolean, why: null|"off"|"child_site"|"young"|"needs_adult" }}
 */
export function exchangeGate({ flag = false, site = null, learner = {} } = {}) {
  if (!flag) return { open: false, why: "off" };
  if (CHILD_SITES.test(site || "")) return { open: false, why: "child_site" };
  if (YOUNG_LEVELS.has(learner?.welcome?.level) || YOUNG_STAGES.has(learner?.academic?.stage) || YOUNG_STAGES.has(learner?.stage)) return { open: false, why: "young" };
  if (!learner?.exchange?.adult) return { open: false, why: "needs_adult" };
  return { open: true, why: null };
}
export const GATE_COPY = {
  off: "The Local Skills Exchange isn't switched on yet.",
  child_site: "The Local Skills Exchange isn't available on this site.",
  young: "The Local Skills Exchange is for adults only. Gradify can't check anyone's age, so it isn't offered while your level is set to GCSE or A level, or to Year 12 or 13.",
  needs_adult: "The Local Skills Exchange is for adults. Confirm you're 18 or over to go on.",
};

// ---------- text that must never carry contact or location details ----------
const UNSAFE = [
  ["an email address", /[^\s@]+@[^\s@]+\.[^\s@]{2,}/],
  ["a link", /\bhttps?:\/\/|\bwww\.|\b[a-z0-9-]+\.(com|co\.uk|org|net|io|me|ly)\b/i],
  ["a phone number", /(?:\+?\d[\s().-]?){7,}/],
  ["a postcode", /\b[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}\b/i],
  ["an address", /\b\d{1,4}[a-z]?\s+(?:[a-z']+\s+){0,2}(?:street|st|road|rd|lane|ln|avenue|ave|close|drive|dr|way|court|place|crescent|terrace|gardens|grove)\b/i],
  ["a username or app name", /(?:^|\s)@\w{2,}|\b(?:whatsapp|snapchat|snap|instagram|insta|telegram|discord|signal|kik|tiktok|facebook|messenger)\b/i],
  ["an arrangement to meet", /\b(?:meet (?:me|up|at)|come to my|my (?:house|flat|place|home)|dm me|message me|text me|call me|add me)\b/i],
];
/** What a piece of free text carries that it mustn't (contact details, an address, an arrangement to meet), or null. */
export function unsafeText(s) {
  const t = String(s || "");
  for (const [what, re] of UNSAFE) if (re.test(t)) return what;
  return null;
}
const clean = (s, n) => String(s ?? "").replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);

// ---------- offers and requests: private, in the learner's own profile ----------
/**
 * A new offer or request, cleaned, or { error } saying what to change. It's only ever read by its owner.
 * @param {{ kind?, skill?, category?, level?, note? }} f
 */
export function newListing(f = {}, { now = Date.now() } = {}) {
  const kind = KINDS[f.kind] ? f.kind : null, skill = clean(f.skill, 60), note = clean(f.note, 200);
  if (!kind) return { error: "Choose whether you can teach this or want to learn it." };
  if (skill.length < 2) return { error: "Say which skill, in a few words." };
  const bad = unsafeText(skill) || unsafeText(note);
  if (bad) return { error: `That has ${bad} in it. Leave contact details and places out: this list is private, and Gradify never arranges meetings.` };
  return { listing: { id: `x${now.toString(36)}${Math.random().toString(36).slice(2, 5)}`, kind, skill, category: CATEGORIES.some(([k]) => k === f.category) ? f.category : "other",
    level: LEVELS.some(([k]) => k === f.level) ? f.level : "beginner", note, at: new Date(now).toISOString().slice(0, 10) } };
}
export const addListing = (list = [], l) => [...list.filter((x) => x.id !== l.id), l].slice(-MAX_LISTINGS);
export const removeListing = (list = [], id) => list.filter((x) => x.id !== id);
/** A skill the learner can teach and has not yet shown, for a gentle prompt after a mastered skill (minutes §15). */
export const suggestSkill = (list = [], verified = []) => list.find((l) => l.kind === "offer" && !verified.includes(l.skill.toLowerCase())) || null;

// ---------- the practical assessment ----------
// Criteria are the same for every skill: Gradify doesn't pretend to have a trade syllabus. A reviewer decides, for the
// skill named, whether each is met by the evidence shown. (A skill-specific set would come from an industry partner.)
export const CRITERIA = [
  { id: "outcome", text: "The finished result matches what the skill is meant to produce." },
  { id: "steps", text: "The main steps are done in a sensible order, start to finish." },
  { id: "safe", text: "Safe working practice is visible (for example the right tool, protection or care for the job)." },
  { id: "own", text: "The work is the learner's own, done by them in the evidence shown." },
  { id: "explain", text: "The learner explains in their own words why the key steps are done that way." },
];
export const EVIDENCE_KINDS = { video: "A video of you doing it", artifact: "A photo or file of what you made or fixed", checklist: "A checklist a second adult ticked off" };
export const MAX_EVIDENCE = 3;
const httpsUrl = (u) => { try { const x = new URL(String(u || "").trim()); return x.protocol === "https:" && !x.username && !x.password && x.hostname.includes(".") ? x.href.slice(0, 300) : null; } catch { return null; } };

/**
 * A submission for review, cleaned, or { error }. Links are https only and are the learner's own (Gradify stores no
 * files); the reviewer opens them knowing they're untrusted. Someone else appearing in the evidence needs their consent.
 * @param {{ skill?, account?, items?: { kind, url?, note?, name?, met?: string[] }[], consentOthers?: boolean }} f
 */
export function newSubmission(f = {}) {
  const skill = clean(f.skill, 60), account = clean(f.account, 600);
  if (skill.length < 2) return { error: "Say which skill you're showing." };
  const bad = unsafeText(skill);
  if (bad) return { error: `The skill name has ${bad} in it. Keep it to the skill.` };
  if (account.length < 40) return { error: "Describe what you did and how, in a few sentences (at least 40 characters)." };
  const items = [];
  for (const it of (f.items || []).slice(0, MAX_EVIDENCE)) {
    if (!EVIDENCE_KINDS[it?.kind]) continue;
    if (it.kind === "checklist") {
      const met = (it.met || []).filter((id) => CRITERIA.some((c) => c.id === id)), name = clean(it.name, 60);
      if (!name || !met.length) return { error: "A checklist needs the second adult's first name and what they ticked off." };
      if (unsafeText(name)) return { error: "Use a first name only for the second adult, with no contact details." };
      items.push({ kind: "checklist", name, met });
    } else {
      const url = httpsUrl(it.url); if (!url) return { error: "Links must start with https:// and be ones you can share." };
      const note = clean(it.note, 200); if (unsafeText(note)) return { error: "Keep the note about the evidence free of contact details." };
      items.push({ kind: it.kind, url, ...(note ? { note } : {}) });
    }
  }
  if (!items.some((i) => i.kind !== "checklist")) return { error: "Add a video, or a photo or file, of the work. A checklist alone isn't enough." };
  if (!f.consentOthers) return { error: "Confirm that no one else is identifiable in your evidence, or that they've agreed to it." };
  return { submission: { skill, account, items } };
}

/**
 * A reviewer's decision. Verified only when every criterion is met; anything less is "not yet", with a plain note on
 * what's missing, and the learner can show more. A second adult's checklist is recorded, but never decides.
 * @returns {{ status: "verified"|"not_yet", met: string[], missing: string[] }}
 */
export function decide(metIds = []) {
  const ids = CRITERIA.map((c) => c.id), met = ids.filter((id) => (metIds || []).includes(id)), missing = ids.filter((id) => !met.includes(id));
  return { status: missing.length ? "not_yet" : "verified", met, missing };
}
export const criterionText = (id) => CRITERIA.find((c) => c.id === id)?.text || id;

/** The evidence-ledger row a verified skill leaves behind, as the wallet reads it (kit/wallet/evidence.js). */
export const skillEvidence = (check) => ({ event: "skill_verified", card: "exchange", grade: "project", ref: `skill:${check.id}`, source: "review",
  metrics: { criteria: CRITERIA.length, met: CRITERIA.length }, detail: { title: check.skill } });

export const STATUS_LINES = {
  submitted: "With a reviewer. They check the evidence against the criteria; it can take a few days.",
  verified: "Checked. It's in your wallet as a signed credential.",
  not_yet: "Not yet. The reviewer's note says what to show.",
};
