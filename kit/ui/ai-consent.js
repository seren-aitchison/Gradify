// The one place Gradify AI asks permission. kit/data/functions.js opens it when the server says consent_required, so
// every AI feature, today's and later ones, asks the same way.
//
//   const ok = await askAiConsent(store);   // true once the learner has agreed and it's recorded
import { openModal } from "./overlay.js";
import { toast } from "./feedback.js";
import { esc } from "../core/text.js";
import { CONSENT_POINTS, grantConsent } from "../data/ai-access.js";

export const consentHtml = () => `<p>Before Gradify AI uses anything of yours:</p>
  <dl class="gx-terms">${CONSENT_POINTS.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl>
  <p>You can withdraw permission at any time on your Account page. <a href="/privacy.html#ai" target="_blank" rel="noopener">How Gradify uses AI</a></p>`;

let open = null;
export function askAiConsent(store) {
  // two requests refused at once share one question
  open ??= (async () => {
    const m = openModal({ title: "Allow Gradify AI?", body: consentHtml(), actions: [{ label: "Not now", value: false }, { label: "Allow", value: true, primary: true }] });
    if ((await m.done) !== true) return false;
    try {
      if (await grantConsent(store)) return true;
      toast("Refresh the page to see the latest terms, then try again.", { tone: "warn" });
    } catch { toast("Your choice couldn't be saved. Please try again.", { tone: "warn" }); }
    return false;
  })().finally(() => { open = null; });
  return open;
}
