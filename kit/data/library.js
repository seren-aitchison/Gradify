// The public resource library (docs/LIBRARY.md; supabase/migrations/20261202120000_public_library.sql).
// Students submit a study pack; a human moderator approves it before it's public or indexed. The pure checks run in
// the browser before anything is sent (and in tests); the database enforces the same rules and the moderation.
export const LEVELS = [["gcse", "GCSE"], ["a-level", "A level"], ["university", "University"], ["other", "Other"]];
export const MIN_CARDS = 5, MAX_CARDS = 60;
export const RULES_URL = "/library/rules/";

// personal details that must never appear in a public resource
const EMAIL = /[^\s@]+@[^\s@]+\.[a-z]{2,}/i, PHONE = /(?:\+44\s?|\b0)(?:\d[\s-]?){9,10}\b/, HANDLE = /(^|\s)@[a-z0-9_.]{3,}/i;
// signs of material a student may not have the right to share
const COPYRIGHT = /(©|\(c\)\s*\d{4}|all rights reserved|mark scheme|past paper|specimen paper|save my exams|cgp|isbn)/i;

const clip = (s, n) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);
/** The cards as the library stores them: [front, back, topic], trimmed, with blank ones dropped. Pure. */
export const libraryCards = (cards) => (cards || []).filter((c) => !c.suspended).map((c) => [clip(c.front, 400), clip(c.back, 600), clip(c.topic, 60) || "Cards"]).filter(([f, b]) => f && b).slice(0, MAX_CARDS);

/**
 * What stops a submission, in plain words (empty when it can go to review). Checks the things a moderator would
 * reject anyway, so students fix them first: too few cards, personal details, and signs of copied material.
 */
export function submissionProblems({ title, subject, level, description = "", cards = [], rightsConfirmed = false }) {
  const out = [], rows = libraryCards(cards), text = [title, description, ...rows.flat()].join("\n");
  if (clip(title, 200).length < 3 || clip(title, 200).length > 90) out.push("Give it a title of 3 to 90 characters.");
  if (!/^[a-z0-9-]{1,40}$/.test(subject || "")) out.push("Choose a subject.");
  if (!LEVELS.some(([v]) => v === level)) out.push("Choose a level.");
  if (rows.length < MIN_CARDS) out.push(`Public packs need at least ${MIN_CARDS} cards with a question and an answer.`);
  if (EMAIL.test(text) || PHONE.test(text) || HANDLE.test(text)) out.push("Remove email addresses, phone numbers and social handles: public packs can't contain anyone's contact details.");
  if (COPYRIGHT.test(text)) out.push("It looks as if it includes copyrighted material (a past paper, mark scheme or paid revision guide). Only share what you wrote yourself.");
  if (new Set(rows.map(([f]) => f.toLowerCase())).size < rows.length * 0.8) out.push("Too many cards repeat the same question.");
  if (!rightsConfirmed) out.push("Confirm that you wrote it yourself and have the right to share it.");
  return out;
}

/** A readable, unique-looking address for an approved resource: subject, level and title (the moderator can edit it). */
export function slugFor({ title, subject, level }) {
  const words = (s) => String(s || "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const parts = [words(level === "other" ? "" : level), words(subject), words(title)].filter(Boolean);
  const slug = [...new Set(parts.join("-").split("-"))].join("-").slice(0, 70).replace(/-+$/, "");
  return slug.length >= 3 ? slug : `pack-${Date.now().toString(36)}`;
}

const db = (store) => { if (!store?.db) throw new Error("Sign in to use the library."); return store.db; };
const q = async (p) => { const { data, error } = await p; if (error) throw new Error(error.message); return data; };

export const submitToLibrary = (store, s) => q(db(store).from("library_submissions").insert({ title: clip(s.title, 90), subject: s.subject, level: s.level, description: clip(s.description, 300) || null, cards: libraryCards(s.cards), rights_confirmed: Boolean(s.rightsConfirmed), status: "pending" }).select("id, status").single());
export const mySubmissions = (store) => q(db(store).from("library_submissions").select("id, title, subject, level, status, review_note, submitted_at, updated_at").order("created_at", { ascending: false }).limit(50));
export const withdrawSubmission = (store, id) => q(db(store).rpc("withdraw_library_resource", { p_id: id }));
export const isModerator = (store) => q(db(store).rpc("is_library_moderator")).catch(() => false);
// the queue: everything waiting or taken down, plus published packs someone has reported (they stay public until reviewed)
export async function reviewQueue(store) {
  const waiting = await q(db(store).from("library_submissions").select("*").in("status", ["pending", "unpublished"]).order("submitted_at", { ascending: true }).limit(100));
  const reported = [...new Set((await q(db(store).from("library_reports").select("resource_id").order("at", { ascending: false }).limit(200))).map((r) => r.resource_id))];
  const live = reported.length ? await q(db(store).from("library_submissions").select("*").eq("status", "approved").in("id", reported)) : [];
  // only reports made since a moderator last approved it
  const audit = live.length ? await q(db(store).from("library_audit").select("resource_id, action, at").in("resource_id", live.map((r) => r.id)).in("action", ["approved", "reported"]).order("at", { ascending: true })) : [];
  const open = (id) => { let o = false; for (const a of audit.filter((x) => x.resource_id === id)) o = a.action === "reported"; return o; };
  return [...waiting, ...live.filter((r) => open(r.id))];
}
export const reportsFor = (store, ids) => (ids.length ? q(db(store).from("library_reports").select("resource_id, reason, details, at").in("resource_id", ids).order("at", { ascending: false })) : Promise.resolve([]));
export const moderate = (store, id, action, { note = null, slug = null } = {}) => q(db(store).rpc("moderate_library_resource", { p_id: id, p_action: action, p_note: note, p_slug: slug }));
export const STATUS_TEXT = { draft: "Draft", pending: "Waiting for review", approved: "Published", changes_requested: "Changes requested", rejected: "Not accepted", withdrawn: "Withdrawn", unpublished: "Taken down for review" };
