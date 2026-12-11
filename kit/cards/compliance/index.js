// The Work card (strategy minutes §10, §11, §12; roadmap P38 and P39): cards a school, college or employer assigns,
// including compliance training that has to be renewed. It appears in the learner's stack, tagged "Work", only once
// they've joined an institution with its code and something has been assigned (kit/cards/registry.js trigger
// "assigned"). Pure: no DOM, no network. The record lives in public.work_cards (supabase/migrations/
// 20261221120000_institutions.sql) and is the learner's: it stays with them after they leave the institution.
// The institution sees only the member's chosen name, the card, its status and a timestamp, and whatever the learner
// chooses to submit (they can withdraw it). Reminders before an expiry are calm facts, never a countdown.
import { face } from "../shared/face.js";
import { dayKey, daysBetween, isDay, expiringItems } from "../shared/expiry.js";

export const TAG = "Work";
export const REMIND_WITHIN = 60;          // days before an expiry date that the reminder starts to show
export const REMIND_AT = [60, 30, 7];     // the days a reminder may be sent (one each, never more)

const fmt = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const short = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

/** The learner's words for a card's status. */
export function statusText(w = {}, { now = Date.now() } = {}) {
  const today = dayKey(now);
  if (w.status === "offered") return "Waiting for your answer";
  if (w.status === "declined") return "You said not now";
  if (w.status === "accepted") return isDay(w.due_date) ? `Due ${short(w.due_date)}` : "Accepted";
  if (w.status === "done") {
    if (isDay(w.expires_on)) return daysBetween(today, w.expires_on) < 0 ? `Ran out on ${fmt(w.expires_on)}` : `Done · valid until ${fmt(w.expires_on)}`;
    return w.completed_at ? `Done ${short(dayKey(Date.parse(w.completed_at)))}` : "Done";
  }
  return "";
}

/**
 * Compliance cards whose expiry falls within REMIND_WITHIN days (or has passed), soonest first, with a calm line.
 * Only cards still in the learner's record that were completed and have an expiry date.
 */
export function renewals(cards = [], { now = Date.now(), within = REMIND_WITHIN } = {}) {
  return expiringItems(cards.filter((w) => w.status === "done" && w.kind === "compliance"), { now, within, field: "expires_on", name: "title" })
    .map((w) => ({ ...w, line: w.days < 0 ? `${w.title} ran out on ${fmt(w.expires_on)}.` : w.days === 0 ? `${w.title} runs out today.` : `${w.title} runs out on ${fmt(w.expires_on)}.`,
      why: w.days < 0 ? "Renewing it is usually quicker than the first time." : "Doing the refresher before then keeps it valid without a gap." }));
}

/**
 * Whether a reminder is due today for one card: one in each band before expiry (REMIND_AT), each sent at most once
 * (`sent` holds the "<card id>:<band>" keys already sent). Never after the expiry date: no chasing.
 */
export function reminderDue(w, { now = Date.now(), sent = [] } = {}) {
  if (w?.status !== "done" || w.kind !== "compliance" || !isDay(w.expires_on)) return null;
  const days = daysBetween(dayKey(now), w.expires_on);
  if (days < 0) return null;
  // the band it's in: 31–60 days → the 60-day reminder, 8–30 → the 30-day one, 0–7 → the 7-day one
  const at = REMIND_AT.find((d, i) => days <= d && days > (REMIND_AT[i + 1] ?? -1));
  if (at == null) return null;
  const k = `${w.id}:${at}`;
  if (sent.includes(k)) return null;
  return { key: k, title: "Work", body: days === 0 ? `${w.title} runs out today. The refresher is in your Work card.` : `${w.title} runs out on ${fmt(w.expires_on)}. The refresher is in your Work card.` };
}

/** The card's one action: an offer to answer, then something due, then a renewal, then the record. */
export function workFace({ cards = [], now = Date.now() } = {}) {
  const live = cards.filter((w) => w.visible_to_institution !== false);
  const offered = live.filter((w) => w.status === "offered");
  if (offered.length) return face(offered.length === 1 ? `${offered[0].institution} has sent you a card: ${offered[0].title}` : `${offered.length} cards from ${offered[0].institution} to look at`, "#/work", { cta: "Look at it", why: "You decide whether to take it on." });
  const today = dayKey(now);
  const due = live.filter((w) => w.status === "accepted").map((w) => ({ ...w, days: isDay(w.due_date) ? daysBetween(today, w.due_date) : null }))
    .sort((a, b) => (a.days ?? 1e9) - (b.days ?? 1e9))[0];
  const ren = renewals(cards, { now })[0];
  if (ren && (ren.days <= 30 || !due)) return face(ren.line, "#/work", { cta: "Open", why: ren.why });
  if (due) return face(due.days == null ? due.title : `${due.title}: ${due.days < 0 ? `was due ${short(due.due_date)}` : due.days === 0 ? "due today" : due.days === 1 ? "due tomorrow" : `due ${short(due.due_date)}`}`, "#/work", { cta: "Open", why: due.done_rule });
  const done = cards.filter((w) => w.status === "done").length;
  return face(done ? `${done} work ${done === 1 ? "card" : "cards"} on your record` : "Your work cards", "#/work", { cta: "Open" });
}
export { workFace as todayFace };

/** The artifact the learner chooses to submit: a short title, a note, an optional https link. Nothing else. */
export function cleanArtifact(f = {}) {
  const clean = (s, n) => String(s || "").replace(/[<>]/g, "").trim().slice(0, n);
  const out = {}, title = clean(f.title, 80), note = clean(f.note, 600), link = clean(f.link, 300);
  if (title) out.title = title;
  if (note) out.note = note;
  if (/^https:\/\/[^\s]+$/i.test(link)) out.link = link;
  return Object.keys(out).length ? out : null;
}

/** A small copy of the record kept with the learner's own state, for the card face and the stack (no artifacts). */
export function mirror(cards = []) {
  return cards.slice(0, 50).map((w) => ({ id: w.id, institution: w.institution, title: w.title, done_rule: w.done_rule, due_date: w.due_date || null, kind: w.kind,
    status: w.status, completed_at: w.completed_at || null, expires_on: w.expires_on || null, visible_to_institution: w.visible_to_institution !== false }));
}
/** The Work card shows in the stack while there's something in it the learner took on, or something to answer. */
export const hasWork = (cards = []) => cards.some((w) => w.status === "done" || w.status === "accepted" || (w.status === "offered" && w.visible_to_institution !== false));
