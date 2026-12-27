// Calling Gradify's server functions (supabase/functions/*) from the browser, with every failure turned into a
// message a learner can act on. Used by the course tutor (kit/course/course.js) and the notes AI
// (kit/notes/engine.js), so each behaves the same way:
//   no account or not signed in   → error.signin = true (the caller shows its sign-in prompt)
//   access token expired          → the session is refreshed once and the request retried
//   still unauthorised            → "Your sign-in has expired…"
//   offline / unreachable / slow  → a plain message; nothing the learner did is lost
//   the function's own error      → its message (daily limits, notes too long, invalid input)
//   AI permission not yet given   → ask (kit/ui/ai-consent.js) and, if allowed, send the request again
// Every AI answer also gets the rate-or-report bar (kit/ui/ai-feedback.js), so no screen has to add it.
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../../gradify.config.js";

export const TIMEOUT_MS = 90_000;
// the functions that send a learner's material to an AI model, and whose replies are answers to rate
const AI_ANSWERS = new Set(["course-tutor", "study-pack", "study-tools", "explain-back"]);
const askOnScreen = async (store) => (globalThis.document ? (await import("../ui/ai-consent.js")).askAiConsent(store) : false);
const rateOnScreen = async (store, body) => {
  if (!globalThis.document || body.reused) return;   // a saved pack isn't a new answer
  const [{ showAiFeedback }, { answerText }] = await Promise.all([import("../ui/ai-feedback.js"), import("./ai-access.js")]);
  showAiFeedback(store, { requestId: body.usage?.requestId ?? null, answer: answerText(body) });
};
const MSG = {
  signin: "Sign in to use Gradify AI.",
  expired: "Your sign-in has expired. Sign in again from Account, then try once more.",
  offline: "You're offline. Connect to the internet to use Gradify AI; your work is saved on this device.",
  unreachable: "Couldn't reach Gradify AI. Check your connection and try again in a moment.",
  slow: "Gradify AI took too long to answer. Check your connection and try again.",
};

/**
 * @param {object} store   the learner's store (kit/data/store.js): session(), refreshSession()
 * @param {string} name    the function, e.g. "course-tutor" or "study-pack"
 * @param {object} payload the JSON body
 * @param {{ fallback?: string, timeout?: number, fetch?: Function, online?: () => boolean, url?: string, anonKey?: string, askConsent?: Function, onAnswer?: Function }} [o]
 */
export async function callFunction(store, name, payload, o = {}) {
  const { fallback = "Gradify AI isn't available right now.", askConsent = askOnScreen, onAnswer = rateOnScreen, timeout = TIMEOUT_MS, fetch: f = globalThis.fetch.bind(globalThis), online = () => globalThis.navigator?.onLine !== false, url = SUPABASE_URL, anonKey = SUPABASE_ANON_KEY } = o;
  let session = store?.mode === "cloud" ? await store.session?.().catch(() => null) : null;
  if (!session || !url) throw Object.assign(new Error(MSG.signin), { signin: true });
  const once = async (token) => {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), timeout);
    try {
      return await f(`${url}/functions/v1/${name}`, { method: "POST", signal: ctl.signal, headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, apikey: anonKey }, body: JSON.stringify(payload) });
    } catch (e) {
      throw new Error(e?.name === "AbortError" ? MSG.slow : online() ? MSG.unreachable : MSG.offline);
    } finally { clearTimeout(timer); }
  };
  let res = await once(session.access_token);
  if (res.status === 401 && store.refreshSession) {
    session = await store.refreshSession().catch(() => null);
    if (session) res = await once(session.access_token);
  }
  let body = await res.json().catch(() => ({}));
  // asked once, on the first AI request: the server refuses until the learner has agreed, then the request is sent again
  if (res.status === 403 && body.reason === "consent_required" && await askConsent(store).catch(() => false)) {
    res = await once(session.access_token);
    body = await res.json().catch(() => ({}));
  }
  if (res.status === 401) throw Object.assign(new Error(MSG.expired), { expired: true });
  // Gradify AI refusals say why ({ reason, feature, plan, used, allowance, resetsAt, upgrade }: docs/APP-API.md)
  if (!res.ok) throw Object.assign(new Error(body.error || fallback), { status: res.status, reason: body.reason ?? null, upgrade: Boolean(body.upgrade), usage: body.usage ?? null, allowance: body.reason === "allowance" ? { feature: body.feature, plan: body.plan, used: body.used, allowance: body.allowance, resetsAt: body.resetsAt } : null });
  if (AI_ANSWERS.has(name)) Promise.resolve(onAnswer(store, body)).catch(() => {});
  return body;
}

/** A link to the plans, when a bigger plan would help. */
export const upgradeLink = (err, href = "/pricing.html") => (err?.upgrade ? ` <a href="${href}">See plans</a>` : "");
export { MSG as FUNCTION_MESSAGES };
