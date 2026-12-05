// Where a learner first came from, so a launch can see which post or channel brought its signups.
// On the first visit to any Gradify page, the utm_* tags in the link (and the referring site's host name)
// are kept in this browser. When the learner later makes an account, they're written once to the account's
// user_metadata.first_touch (see recordFirstTouch, called by the app after sign-in).
// Kept: utm_source, utm_medium, utm_campaign, utm_content, ref, the referrer's host, the landing path, and the day,
// and, when that referrer is an AI assistant (ChatGPT, Perplexity, Gemini, Claude, Copilot), which one ("ai").
const KEY = "gradify.firsttouch";
export const ENTRY = "gradify.entry";
const TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "ref"];

// AI assistants that send visitors, by the referring host (or utm_source, which ChatGPT adds to links it cites)
export const AI_SOURCES = [[/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$/, "chatgpt"], [/(^|\.)perplexity\.ai$/, "perplexity"], [/(^|\.)gemini\.google\.com$/, "gemini"], [/(^|\.)claude\.ai$/, "claude"], [/(^|\.)copilot\.microsoft\.com$/, "copilot"], [/(^|\.)(you\.com|phind\.com)$/, "other-ai"]];
/** "chatgpt", "perplexity", … for a referring host or utm_source that is an AI assistant, otherwise null */
export function aiSource(host) {
  const h = String(host || "").toLowerCase().replace(/^www\./, "");
  if (h === "chatgpt.com" || h === "chatgpt") return "chatgpt";
  return AI_SOURCES.find(([re]) => re.test(h))?.[1] || null;
}

/** the page this tab entered the site on, this visit */
export function readEntry() {
  try { return sessionStorage.getItem(ENTRY); } catch { return null; }
}

export function readFirstTouch() {
  try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; }
}

// the first-touch record for this visit, or null when there's nothing worth keeping
export function touchFrom(loc = globalThis.location, doc = globalThis.document) {
  const params = new URLSearchParams(loc?.search || "");
  const t = {};
  for (const k of TAGS) { const v = params.get(k); if (v) t[k] = v.slice(0, 100); }
  try {
    const r = doc?.referrer ? new URL(doc.referrer) : null;
    if (r && r.hostname !== loc?.hostname) t.referrer = r.hostname.slice(0, 100);
  } catch { /* not a URL */ }
  if (!Object.keys(t).length) return null;
  const ai = aiSource(t.referrer) || aiSource(t.utm_source);
  if (ai) t.ai = ai;
  t.landing = String(loc?.pathname || "/").slice(0, 200);
  t.day = new Date().toISOString().slice(0, 10);
  return t;
}

// a friend's invite code (?ref=, kit/data/referrals.js) is kept on its own, latest link first, for 30 days: someone who
// visited before may still join through a friend. The account claims it after sign-up (claim_referral, server-side).
const REF = "gradify.ref";
export const refCode = (v) => (/^[a-z0-9]{8}$/i.test(String(v || "")) ? String(v).toLowerCase() : null);
export function readReferral(now = Date.now()) {
  try { const r = JSON.parse(localStorage.getItem(REF) || "null"); return r && now - r.at < 30 * 864e5 ? r.code : null; } catch { return null; }
}
function captureReferral(loc = globalThis.location) {
  const code = refCode(new URLSearchParams(loc?.search || "").get("ref"));
  if (!code) return;
  try { localStorage.setItem(REF, JSON.stringify({ code, at: Date.now() })); } catch { /* storage blocked */ }
  try { globalThis.gradifyConsent?.event("referral_click", { page: String(loc?.pathname || "/").slice(0, 80) }); } catch { /* analytics off */ }
}

// call on every page load: keeps the first record only (tagged links win over a bare referrer)
export function captureFirstTouch() {
  captureReferral();
  // the page this tab arrived on, for this visit only: credits a save prompt to the page that brought the visitor
  // when there's no first-touch record (no referrer, no tags), e.g. /pdf-to-flashcards/ → the app (kit/core/save-prompt.js)
  try { if (!sessionStorage.getItem(ENTRY)) sessionStorage.setItem(ENTRY, String(globalThis.location?.pathname || "/").slice(0, 200)); } catch { /* storage blocked */ }
  try {
    const t = touchFrom();
    if (!t) return;
    const had = readFirstTouch();
    if (!had || (!had.utm_source && t.utm_source)) localStorage.setItem(KEY, JSON.stringify(t));
  } catch { /* storage blocked */ }
}

// after sign-in: save the record to the account once (works for email links and Google alike)
export async function recordFirstTouch(db, user) {
  const t = readFirstTouch();
  if (!t || !user || user.user_metadata?.first_touch) return;
  try { await db.auth.updateUser({ data: { first_touch: t } }); } catch { /* not important enough to bother the learner */ }
}
