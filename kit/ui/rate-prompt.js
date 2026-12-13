// "How is Gradify working for you?": asked once, after a learner's fifth finished lesson on this device, as a small
// card in the corner that never blocks the lesson. A rating goes to analytics only with consent (gradifyConsent,
// docs/ANALYTICS.md `app_rating`); 1–3 stars offer an email to say what would help.
//
//   noteLessonDone()        call when a lesson is finished; shows the card on the fifth
//   shouldAsk(state, n)     pure: whether to ask now (tests/rate-prompt.test.mjs)
import { esc, readJson, writeJson } from "./store.js";

export const ASK_AFTER = 5;
const KEY = "gradify.rate";
export const shouldAsk = (state, n = ASK_AFTER) => !state.asked && (state.lessons || 0) >= n;

export function noteLessonDone() {
  const st = readJson(KEY, {}) || {};
  st.lessons = (st.lessons || 0) + 1;
  const ask = shouldAsk(st) && typeof document !== "undefined";
  if (ask) st.asked = new Date().toISOString().slice(0, 10);
  writeJson(KEY, st);
  if (ask) setTimeout(show, 1200);   // after the lesson's own "done" moment
}

function show() {
  if (document.querySelector(".gx-rate")) return;
  const box = document.createElement("aside");
  box.className = "gx-rate"; box.setAttribute("aria-label", "Rate Gradify");
  box.innerHTML = `<style>.gx-rate{position:fixed;right:16px;bottom:calc(16px + var(--gc-h,0px));z-index:2147483000;max-width:320px;padding:14px 34px 14px 16px;border-radius:12px;background:#fff;background:light-dark(#fff,#1c1c21);color:var(--fg,#151826);border:1px solid var(--line,rgba(0,0,0,.12));box-shadow:0 12px 32px rgba(0,0,0,.18);font:14px/1.45 var(--sans,inherit)}.gx-rate p{margin:0 0 10px}.gx-rate .gx-stars{display:flex;gap:4px}.gx-rate .gx-stars button{flex:1;min-height:40px;border-radius:8px;border:1px solid var(--line,rgba(0,0,0,.15));background:transparent;color:inherit;font:inherit;font-weight:600;cursor:pointer}.gx-rate .gx-stars button:hover,.gx-rate .gx-stars button:focus-visible{border-color:var(--accent,#4641ff)}.gx-rate .gx-x{position:absolute;top:6px;right:8px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;opacity:.6}.gx-rate a{color:inherit;font-weight:600}</style>
    <button type="button" class="gx-x" aria-label="Not now">×</button>
    <p><b>Five lessons done.</b> How is Gradify working for you?</p>
    <div class="gx-stars" role="group" aria-label="Your rating, 1 to 5">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-n="${n}" aria-label="${n} out of 5">${n}★</button>`).join("")}</div>`;
  document.body.append(box);
  box.querySelector(".gx-x").addEventListener("click", () => box.remove());
  box.querySelector(".gx-stars").addEventListener("click", (e) => {
    const b = e.target.closest("[data-n]"); if (!b) return;
    const n = Number(b.dataset.n);
    globalThis.gradifyConsent?.event("app_rating", { rating: n });
    writeJson(KEY, { ...(readJson(KEY, {}) || {}), rating: n });
    const mail = `mailto:hello@getgradify.com?subject=${encodeURIComponent(`Gradify feedback (${n} of 5)`)}&body=${encodeURIComponent("What would make Gradify better for you?\n")}`;
    box.querySelector("p").innerHTML = n >= 4 ? "<b>Thank you.</b> Glad it's helping." : `<b>Thank you.</b> What would make it better? <a href="${esc(mail)}">Tell us</a>; every message is read.`;
    box.querySelector(".gx-stars").remove();
    setTimeout(() => box.remove(), n >= 4 ? 4000 : 15000);
  });
}
