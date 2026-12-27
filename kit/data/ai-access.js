// What a learner agrees to before Gradify AI uses their material, their access, and their answer reports.
// The server enforces all of it (supabase/migrations/20270101090000_ai_paid_only.sql): no request is claimed without a
// paid plan and consent to the current version. This module only asks, records and reads.
//
// CONSENT_VERSION must match public.ai_settings.consent_version. Change the words below in any way that changes what's
// sent or who it's sent to, and raise both: everyone is asked again. privacy.html#ai says the same things.
export const CONSENT_VERSION = 1;

export const CONSENT_POINTS = [
  ["What's sent", "What the feature needs: your notes, files and photos, your questions and answers, the conversation so far, the lesson you're on and, for coaching, a summary of your progress and deadlines."],
  ["Who processes it", "Gradify's server sends it to Anthropic (Claude), in the United States, to write the answer. If you turn a recording into text, the audio goes to OpenAI."],
  ["What Gradify keeps", "Study packs made from your notes, and a record of each use (which feature, its size and cost). Tutor conversations aren't kept. A report you send keeps what you choose to include."],
  ["What to watch for", "Answers can be wrong: check them against your sources. Don't include personal details about other people, such as patients or clients."],
];

const db = (store) => (store?.mode === "cloud" ? store.db : null);
const rpc = async (store, fn, args) => {
  const c = db(store);
  if (!c) return null;
  const { data, error } = await c.rpc(fn, args);
  if (error) throw error;
  return data;
};

/** { plan, entitled, enabled, consented, consent_version } for the signed-in learner, or null */
export const aiAccess = (store) => rpc(store, "my_ai_access");
/** The age question asked with consent: Gradify AI is for people aged 13 and over (the server refuses anything else). */
export const AGE_BANDS = [["under13", "Under 13"], ["13-17", "13 to 17"], ["18+", "18 or over"]];
export const grantConsent = async (store, ageBand) => (await rpc(store, "grant_ai_consent", { p_version: CONSENT_VERSION, p_age_band: ageBand })) === true;
export const withdrawConsent = (store) => rpc(store, "withdraw_ai_consent");

export const FEEDBACK_REASONS = [["incorrect", "It's wrong"], ["unsupported", "It says things my material doesn't"], ["unhelpful", "It didn't help"], ["unsafe", "It's harmful or inappropriate"], ["other", "Something else"]];

/** Send a rating or a report. True if Gradify took it (false: signed out, or too many today). */
export async function sendFeedback(store, { requestId = null, kind, reason = null, comment = null, excerpt = null }) {
  return Boolean(await rpc(store, "submit_ai_feedback", { p_usage: requestId, p_kind: kind, p_reason: reason, p_comment: comment, p_excerpt: excerpt }));
}

/** Delete every rating and report this learner has sent (row-level security limits it to theirs). */
export async function deleteMyFeedback(store) {
  const c = db(store);
  if (!c) return;
  const { error } = await c.from("ai_feedback").delete().gt("id", 0);
  if (error) throw error;
}

/** The answer's own words, from a function's reply, for a report the learner chose to attach them to. */
export function answerText(body) {
  const { usage, model, cached, ...rest } = body || {};
  const out = [];
  const walk = (v) => {
    if (typeof v === "string") out.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(rest);
  return out.join("\n").slice(0, 4000);
}
