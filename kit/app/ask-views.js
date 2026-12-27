// Ask (#/ask): one tutor sheet. Type or speak, or start from a chip. Uses Gradify AI (the notes assistant); nothing is sent until you tap Ask.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../native/bridge.js";
import { canListen, LectureRecorder } from "../ai/voice.js";
import { rewrite } from "../ai/tools.js";
import { CHIPS, askRequest } from "../learning/ask.js";

const STYLE = `<style>.ak .ak-chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.ak .ak-chip{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid var(--line-strong);background:transparent;color:var(--fg);font:inherit}.ak .ak-chip[aria-pressed=true]{background:var(--g-accent,#4f6bff);color:#fff;border-color:transparent}
.ak textarea{width:100%;box-sizing:border-box;min-height:110px;padding:12px 14px;border-radius:14px;border:1px solid var(--line-strong);background:var(--inset,transparent);color:var(--fg);font:inherit;font-size:16px}.ak .ak-a{white-space:pre-wrap;line-height:1.55}.ak .ak-mic[aria-pressed=true]{outline:3px solid #e5484d}.ak .ak-vis{display:flex;gap:10px;overflow-x:auto;margin-top:10px}.ak .ak-vis img{height:150px;border-radius:14px;flex:none}</style>`;

export function renderAsk(view, ctx) {
  let chip = "", rec = null;
  view.innerHTML = `${STYLE}<section class="sup ak lg-page" aria-labelledby="ak-h"><header class="sup-head"><a class="sup-back" href="#/study" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("sparkles")}Ask</span><h2 id="ak-h">What do you need?</h2><p class="sub">Type or speak. Nothing is sent until you tap Ask.</p></header>
    <div class="ak-chips" role="group" aria-label="Starting points">${CHIPS.map((c) => `<button type="button" class="ak-chip" data-chip="${c.id}" aria-pressed="false">${esc(c.label)}</button>`).join("")}</div>
    <textarea id="ak-t" aria-label="Your question" placeholder="Paste a question, a topic, or how you feel about it"></textarea>
    <p style="display:flex;gap:10px;flex-wrap:wrap">${canListen() ? `<button type="button" class="btn btn-ghost pp-btn ak-mic" id="ak-mic" aria-pressed="false">${icon("mic")} Speak</button>` : ""}<button type="button" class="btn btn-primary pp-btn" id="ak-go">Ask</button></p>
    <div class="panel glass" id="ak-out" hidden role="status"></div><div class="ak-vis" id="ak-vis" hidden></div></section>`;
  const t = view.querySelector("#ak-t"), out = view.querySelector("#ak-out");
  view.querySelectorAll("[data-chip]").forEach((b) => (b.onclick = () => { chip = chip === b.dataset.chip ? "" : b.dataset.chip; view.querySelectorAll("[data-chip]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.chip === chip))); haptic("tap"); }));
  const mic = view.querySelector("#ak-mic");
  if (mic) mic.onclick = () => {
    if (rec?.on) { t.value = rec.stop(); mic.setAttribute("aria-pressed", "false"); return; }
    rec = new LectureRecorder({ onText: (x) => { t.value = x; }, onError: (m) => { mic.setAttribute("aria-pressed", "false"); out.hidden = false; out.textContent = m; } });
    rec.start(); mic.setAttribute("aria-pressed", "true");
  };
  view.querySelector("#ak-go").onclick = async (e) => {
    if (rec?.on) { t.value = rec.stop(); mic?.setAttribute("aria-pressed", "false"); }
    const req = askRequest(chip, t.value); out.hidden = false;
    if (!req) { out.textContent = "Type or say something first, or pick a starting point."; return; }
    e.currentTarget.disabled = true; out.textContent = "Thinking…";
    try { const r = await rewrite(ctx.store, req); out.innerHTML = `<p class="ak-a">${esc(String(r?.text ?? "").trim() || "No answer came back. Try once more.")}</p>`;
      // a diagram strip under the answer, when a reply carries one (an array of { src, alt } from the tutor); text-only until then
      const vis = view.querySelector("#ak-vis"), pics = Array.isArray(r?.visuals) ? r.visuals.filter((v) => /^https:\/\//.test(v?.src || "")).slice(0, 4) : [];
      vis.hidden = !pics.length; vis.innerHTML = pics.map((v) => `<img src="${esc(v.src)}" alt="${esc(v.alt || "Diagram")}" loading="lazy">`).join(""); haptic("tap"); }
    catch (err) { out.textContent = err?.message || "Gradify AI isn't available right now."; }
    e.currentTarget.disabled = false;
  };
  addEventListener("hashchange", () => rec?.stop(), { once: true });
}
