// Privacy-first usage counts: a page view, and a few learning events, as anonymous rows in page_events
// (supabase/migrations/20261106140000_page_events.sql). What is sent: the site, the page path (never the
// part after # or ?), the event, the referring site's host name, and phone / tablet / desktop. No cookie,
// no identifier of any kind, no time of day. Nothing is sent:
//   - until Gradify accounts are configured (gradify.config.js)
//   - on localhost
//   - when the browser asks not to be tracked (Do Not Track or Global Privacy Control)
//   - after the learner turns it off on the privacy page (stored in this browser only)
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../../gradify.config.js";

const OFF = "gradify.noanalytics";
export const EVENTS = ["view", "lesson_complete", "exam_finish", "tutor"];
// how the gentle-rhythm features are used: whether learners keep auto-next on, take the study break, and open
// the second part of a long lesson. Counted the same anonymous way. The database only accepts them once
// docs/sql/rhythm-events.sql has been run (it widens page_events' event check); set RHYTHM_LIVE to true then.
export const RHYTHM_LIVE = false;
export const RHYTHM_EVENTS = ["autonext_on", "autonext_off", "autonext_go", "autonext_stay", "break_shown", "break_taken", "part2_open"];

// what visitors do on the free tools, guides and topic pages (scripts/build-seo.mjs): use a tool, finish a quiz, open the
// app from a call to action, share, print, export. Counted the same anonymous way, once docs/sql/action-events.sql has
// been run; set ACTIONS_LIVE to true then.
export const ACTIONS_LIVE = true;   // applied to the live database on 23 Nov 2026 (supabase/migrations/20261123120000_page_events_action_events.sql)
export const ACTION_EVENTS = ["tool_use", "quiz_finish", "cta_click", "share", "print", "export"];
// real-user page speed (kit/core/vitals.js): good / needs improvement / poor for LCP, INP and CLS, one count each per
// page view. Live once supabase/migrations/20261123140000_page_events_vitals.sql is applied (done 23 Nov 2026).
export const VITALS_LIVE = true;
export const VITALS_EVENTS = ["lcp", "inp", "cls"].flatMap((m) => ["good", "ni", "poor"].map((b) => `${m}_${b}`));
// the Gradify Plus funnel (supabase/migrations/20261124190000_plus_funnel.sql): a prompt shown and pressed (its path says
// what triggered it: /plus/lesson, /plus/tool/cards…), the pricing page, checkout started, paid, cancelled. Counted the
// same anonymous way, once that migration has run on the live database; set PLUS_LIVE to true then.
export const PLUS_LIVE = false;
export const PLUS_EVENTS = ["plus_prompt", "plus_click", "pricing_view", "checkout_start", "checkout_success", "checkout_cancel"];
// whether exam practice is used, before paying for AI marking (supabase/migrations/20261203150000_page_events_exam.sql):
// exam practice opened from the lesson's Practise menu, a mark scheme shown (an answer written or done on paper), a
// mark recorded, AI marking asked for. Counted the same anonymous way, once that migration has run; set EXAM_LIVE then.
export const EXAM_LIVE = true;   // applied to the live database on 4 Dec 2026 (supabase/migrations/20261203150000_page_events_exam.sql)
export const EXAM_EVENTS = ["exam_practice_open", "exam_scheme", "exam_marked", "exam_ai"];

// production errors and missing pages (supabase/migrations/20261214120000_page_events_errors.sql), as anonymous
// counts in the same table. An error's row says only where it happened: the page, the bundle file, line and column
// (scripts/build-site.mjs publishes the source maps that turn those back into source), and the error's type. Never
// its message, which can hold what a learner typed. A missing page's row is the address asked for, so broken links
// from elsewhere can be redirected. Live once that migration is applied: set ERRORS_LIVE to true then.
export const ERRORS_LIVE = false;
export const ERROR_EVENTS = ["js_error", "not_found"];
export function analyticsAllowed(env = globalThis, configured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)) {
  const nav = env.navigator || {}, loc = env.location || {};
  if (!configured) return false;
  if (/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(loc.hostname || "")) return false;
  if (nav.doNotTrack === "1" || env.doNotTrack === "1" || nav.globalPrivacyControl === true) return false;
  try { if (env.localStorage?.getItem(OFF) === "1") return false; } catch { /* storage blocked: still anonymous */ }
  return true;
}
export function setAnalytics(on) { try { if (on) localStorage.removeItem(OFF); else localStorage.setItem(OFF, "1"); } catch { /* storage blocked */ } }
export const analyticsOptedOut = () => { try { return localStorage.getItem(OFF) === "1"; } catch { return false; } };

// the row for an event: only these fields, cut to the database's limits
export function eventRow(event, site, env = globalThis, path = null) {
  const loc = env.location || {}, doc = env.document || {}, w = env.innerWidth || 1024;
  let referrer = null;
  try { const r = doc.referrer ? new URL(doc.referrer) : null; if (r && r.hostname !== loc.hostname) referrer = r.hostname.slice(0, 100); } catch { /* not a URL */ }
  return { site: String(site || "Gradify").slice(0, 40), path: String(path || loc.pathname || "/").slice(0, 200), event, referrer, device: w < 640 ? "phone" : w < 1024 ? "tablet" : "desktop" };
}

// the same learning and action events go to Google Analytics too, only when the visitor accepted analytics
// (kit/core/consent.js decides; it does nothing otherwise). Page views aren't forwarded: GA4 counts those itself.
// next_click: Google Analytics only (not page_events): a click on one of a free page's next steps, with block = where_next,
// resume, related or crumbs, so it's clear which kind of link takes visitors deeper into the site
export const GOOGLE_EVENTS = ["lesson_complete", "exam_finish", "tutor", "tool_use", "quiz_finish", "cta_click", "share", "print", "export", "next_click"];
export function googleEvent(name, params, env = globalThis) { try { env.gradifyConsent?.event(name, params); } catch { /* never breaks the page */ } }

// params go to Google Analytics only (short strings and numbers, e.g. the page type a click came from); the anonymous
// count stays exactly the row eventRow() describes, except params.path, which replaces the page's path in it for the
// funnel events that say what triggered them (/plus/lesson), and isn't sent to Google
export function track(event, site, params) {
  const { path = null, ...gaParams } = params || {};
  if (GOOGLE_EVENTS.includes(event)) googleEvent(event === "tutor" ? "tutor_open" : event, gaParams);
  if (!(EVENTS.includes(event) || (RHYTHM_LIVE && RHYTHM_EVENTS.includes(event)) || (ACTIONS_LIVE && ACTION_EVENTS.includes(event)) || (VITALS_LIVE && VITALS_EVENTS.includes(event)) || (PLUS_LIVE && PLUS_EVENTS.includes(event)) || (EXAM_LIVE && EXAM_EVENTS.includes(event)) || (ERRORS_LIVE && ERROR_EVENTS.includes(event))) || !analyticsAllowed()) return;
  const headers = { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json", Prefer: "return=minimal" };
  if (SUPABASE_ANON_KEY.startsWith("eyJ")) headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
  if (countsBlocked()) return;
  fetch(`${SUPABASE_URL}/rest/v1/page_events`, { method: "POST", keepalive: true, headers, body: JSON.stringify(eventRow(event, site, globalThis, path)) })
    .then((r) => { if (r.status === 401 || r.status === 403) blockCounts(); })
    .catch(() => { if (globalThis.navigator?.onLine !== false) blockCounts(); });
}
// a blocker, a firewall or an offline device refuses the first count: send no more this visit, so the
// console doesn't fill with a failed request per event (the browser logs each one, caught or not)
const BLOCKED = "gradify-counts-blocked";
let blocked = false;
function countsBlocked() {
  if (blocked) return true;
  try { blocked = sessionStorage.getItem(BLOCKED) === "1"; } catch { /* storage blocked */ }
  return blocked;
}
function blockCounts() { blocked = true; try { sessionStorage.setItem(BLOCKED, "1"); } catch { /* storage blocked */ } }
let viewed = false;
export function trackView(site) { if (!viewed) { viewed = true; track("view", site); watchErrors(site); } }

// where an error happened, from its stack's first frame on this site: "/app.html|c-AB12CD34.js:1:20456|TypeError".
// An error from elsewhere (a browser extension, another site's script) has no frame here and isn't counted.
export function errorPlace(err, { origin = globalThis.location?.origin, page = globalThis.location?.pathname || "/", file = null, line = 0, col = 0 } = {}) {
  let at = file && origin && String(file).startsWith(origin) ? { file, line, col } : null;
  if (!at && origin) {
    for (const m of String(err?.stack || "").matchAll(/(https?:\/\/[^\s()]+?):(\d+):(\d+)/g)) if (m[1].startsWith(origin)) { at = { file: m[1], line: m[2], col: m[3] }; break; }
  }
  if (!at) return null;
  const path = new URL(at.file).pathname, type = String(err?.name || "Error").replace(/[^\w]/g, "").slice(0, 30) || "Error";
  return `${page}|${path.split("/").pop()}:${at.line}:${at.col}|${type}`.slice(0, 200);
}
// three a page at most, each place once: a loop that throws doesn't send a row a frame
let watching = false;
export function watchErrors(site, env = globalThis) {
  if (watching || !env.addEventListener) return;
  watching = true;
  const sent = new Set();
  const report = (err, where) => {
    const place = errorPlace(err, where);
    if (!place || sent.has(place) || sent.size >= 3) return;
    sent.add(place);
    track("js_error", site, { path: place });
  };
  env.addEventListener("error", (e) => { if (e.error || e.message) report(e.error, { file: e.filename, line: e.lineno, col: e.colno }); });
  env.addEventListener("unhandledrejection", (e) => report(e.reason));
}
