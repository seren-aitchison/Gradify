// "Was this right?" for Gradify AI answers: rate or report. kit/data/functions.js shows the bar after every AI answer, so
// no screen has to remember to. It stays until dismissed or the next answer replaces it. The Account page opens the
// report on its own, for an answer seen earlier.
//
//   showAiFeedback(store, { requestId, answer });
//   openAiReport(store, { requestId, answer });
import { openModal } from "./overlay.js";
import { toast } from "./feedback.js";
import { ensureStyles } from "./store.js";
import { esc } from "../core/text.js";
import { FEEDBACK_REASONS, sendFeedback } from "../data/ai-access.js";

const thank = (ok) => toast(ok ? "Thank you. We've got it." : "That couldn't be sent just now.", { tone: ok ? "ok" : "warn", key: "ai-fb" });
const send = async (store, fields) => { try { thank(await sendFeedback(store, fields)); } catch { thank(false); } };

export function openAiReport(store, { requestId = null, answer = "" } = {}) {
  const body = `<label class="field"><span>What's wrong?</span><select data-reason>${FEEDBACK_REASONS.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join("")}</select></label>
    <label class="field"><span>Tell us more (optional)</span><textarea data-comment rows="3" maxlength="1000"></textarea></label>
    ${answer ? `<label class="gx-check"><input type="checkbox" data-include> <span>Include the answer, so we can check it</span></label>` : `<p>Paste the part that was wrong into the box above.</p>`}
    <p>Gradify's team can read what you send.</p>`;
  const m = openModal({ title: "Report an AI answer", body, actions: [{ label: "Cancel", value: null }, { label: "Send report", primary: true, run: () => {
    const q = (s) => m.box.querySelector(s);
    send(store, { requestId, kind: "report", reason: q("[data-reason]").value, comment: q("[data-comment]").value, excerpt: q("[data-include]")?.checked ? answer : null });
  } }] });
  return m;
}

export function showAiFeedback(store, { requestId = null, answer = "" } = {}) {
  ensureStyles();
  document.getElementById("gx-aifb")?.remove();
  const bar = document.createElement("div");
  bar.id = "gx-aifb";
  bar.className = "gx-aifb";
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "Rate this AI answer");
  bar.innerHTML = `<span>AI answer OK?</span><button type="button" data-fb="helpful">Yes</button><button type="button" data-fb="not_helpful">No</button><button type="button" data-fb="report">Report</button><button type="button" data-fb="close" aria-label="Dismiss">×</button>`;
  bar.addEventListener("click", (e) => {
    const kind = e.target.closest("[data-fb]")?.dataset.fb;
    if (!kind) return;
    bar.remove();
    if (kind === "report") openAiReport(store, { requestId, answer });
    else if (kind !== "close") send(store, { requestId, kind });
  });
  document.body.append(bar);
}
