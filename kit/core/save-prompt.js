// The free-tool-to-account flow's one number: of the people shown a save prompt ("save these cards to your free
// account"), how many then make an account. The 1 February gate (scripts/growth/tracking.mjs conversionGate) reads it
// per landing page and for the whole cohort.
//
//   save_prompt_view    sent when a save prompt is actually on screen (half of it visible), once per prompt per page
//   save_prompt_signup  sent with sign_up when this browser was shown a save prompt in the last 30 days
//
// Both carry `where` (which prompt) and `landing` (the page the visitor first arrived on, from kit/core/attribution.js,
// or the page this visit entered on, or this page). They go through Google Analytics with consent like every other
// event, so the two are counted on the same people. The first prompt is also kept in this browser
// (gradify.saveprompt) and written once to the new account (user_metadata.save_prompt), so sign-ups after a prompt can
// be counted in the database whatever the cookie choice.
import { readFirstTouch, readEntry } from "./attribution.js";

const KEY = "gradify.saveprompt";
const KEEP = 30 * 864e5;
const ev = (name, p) => { try { globalThis.gradifyConsent?.event(name, p); } catch { /* analytics off */ } };

/** the landing page that counts for this visitor: their first-touch page, else the page this visit entered on, else this one */
export function landingPath(loc = globalThis.location) {
  return String(readFirstTouch()?.landing || readEntry() || loc?.pathname || "/").slice(0, 80);
}

/** the first save prompt this browser saw, if it was in the last 30 days */
export function readSavePrompt(now = Date.now()) {
  try { const p = JSON.parse(localStorage.getItem(KEY) || "null"); return p && now - p.at < KEEP ? p : null; } catch { return null; }
}

const sent = new Set();
/** a save prompt is on screen: count it once per prompt per page, and remember the first one */
export function savePromptShown(where, now = Date.now()) {
  const w = String(where || "unknown").slice(0, 40);
  if (sent.has(w)) return false;
  sent.add(w);
  const landing = landingPath();
  ev("save_prompt_view", { where: w, landing });
  try { if (!readSavePrompt(now)) localStorage.setItem(KEY, JSON.stringify({ where: w, landing, at: now, day: new Date(now).toISOString().slice(0, 10) })); } catch { /* storage blocked */ }
  return true;
}

/**
 * call when the prompt's element is rendered: it counts once half of it has stayed on screen for a second (or at once
 * without IntersectionObserver). The second matters: a new screen can open at the previous screen's scroll position
 * for a frame or two before it moves to the top, which would otherwise count a prompt nobody saw.
 */
export const DWELL_MS = 1000;
export function watchSavePrompt(el, where) {
  if (!el) return;
  if (typeof IntersectionObserver !== "function") { savePromptShown(where); return; }
  let timer = null;
  const io = new IntersectionObserver((entries) => {
    const visible = entries.at(-1)?.isIntersecting;
    if (visible && !timer) timer = setTimeout(() => { if (!el.isConnected) return; io.disconnect(); savePromptShown(where); }, DWELL_MS);
    else if (!visible && timer) { clearTimeout(timer); timer = null; }
  }, { threshold: 0.5 });
  io.observe(el);
}

/** with sign_up: credit the prompt this browser saw. The record stays until the account has it (savePromptFor). */
export function savePromptSignup(now = Date.now()) {
  const p = readSavePrompt(now);
  if (!p) return null;
  ev("save_prompt_signup", { where: p.where, landing: p.landing, days: Math.floor((now - p.at) / 864e5) });
  return p;
}

/** the record to write to a new account once: { where, landing, day }, or null */
export function savePromptFor(user, now = Date.now()) {
  const p = readSavePrompt(now);
  if (!p || !user || user.user_metadata?.save_prompt) return null;
  // only an account made after the prompt counts: an existing account signing back in isn't a conversion
  if (new Date(user.created_at || 0).getTime() < p.at) return null;
  return { where: p.where, landing: p.landing, day: p.day };
}

/** for tests */
export function _resetSent() { sent.clear(); }

/** after sign-in: keep the prompt on the new account once, for the database count (docs/ANALYTICS.md) */
export async function recordSavePrompt(db, user, now = Date.now()) {
  const p = savePromptFor(user, now);
  if (!p) return;
  try { await db.auth.updateUser({ data: { save_prompt: p } }); localStorage.removeItem(KEY); } catch { /* not important enough to bother the learner */ }
}
