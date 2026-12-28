// Fitness › AI Coach: ask about your own training. Answers are worked out from the logs (kit/sport/coach.js) and say how
// they were got. A question the logs can't answer goes to Gradify AI, which doesn't see your fitness data.
import { esc } from "../../core/text.js";
import { toast } from "../../ui/feedback.js";
import { answer, insights, programme, programmeRequest, KIT_NAMES } from "../../sport/coach.js";
import { tag, today } from "./ui.js";

const CHIPS = ["What should I train today?", "Am I training my back enough?", "Why has my glute growth stalled?", "I've only got 30 minutes. What should I do?", "Am I progressing at the rate I should be?", "Can you redesign my programme for better shoulder development?"];

export function programmeHtml(p) {
  return `<div class="fp-prog"><h3>${esc(p.goalName)} · ${p.days.length} days</h3><p class="fp-note">${esc(p.note)} Equipment: ${esc(KIT_NAMES[p.kit])}.</p>${p.days.map((d) => `<details class="gx-acc fp-acc"><summary><span>${esc(d.name)}</span><small>${d.exercises.length} exercises</small></summary><ol class="fp-ex">${d.exercises.map((e) => `<li><span>${esc(e.name)}</span><b>${e.sets}×${esc(String(e.reps))}</b></li>`).join("")}</ol></details>`).join("")}</div>`;
}

export async function drawCoach(root, ctx) {
  const ins = insights(ctx.workouts, ctx.checkins);
  root.innerHTML = `<div class="fp-chat" aria-live="polite" data-log></div>
    <section class="fp-card fp-start" data-dd="mirror" data-tone="violet"><span class="fp-kicker">Ask about your own training</span><p class="fp-sub">The coach reads your logged workouts, so answers use your numbers, not generic advice. It can't see sleep, food or heart rate unless you enter them.</p>
      <p class="fp-chips">${CHIPS.map((c) => `<button type="button" class="gx-chip" data-chip>${esc(c)}</button>`).join("")}</p></section>
    ${ins.length ? `<section class="fp-card"><span class="fp-kicker">What stands out</span><ul class="fp-ins">${ins.slice(0, 5).map((i) => `<li class="k-${i.kind}"><span>${esc(i.text)}</span>${tag(i.basis)}</li>`).join("")}</ul></section>` : ""}
    <form class="fp-composer" data-form><input name="q" type="text" placeholder="Ask anything about your training …" aria-label="Your question" autocomplete="off" maxlength="400"><button class="btn btn-primary pp-btn" type="submit">Ask</button></form>
    <p class="fp-note fp-fine">Coaching help from your logs, not medical advice. Stop if something hurts.</p>`;
  const log = root.querySelector("[data-log]");
  const add = (who, html) => { log.insertAdjacentHTML("beforeend", `<div class="fp-msg ${who}">${html}</div>`); log.lastElementChild.scrollIntoView({ block: "nearest", behavior: "smooth" }); return log.lastElementChild; };
  function ask(q) {
    q = q.trim(); if (!q) return;
    add("me", esc(q));
    const pr = programmeRequest(q);
    if (pr) { const p = programme({ ...pr, kit: ctx.fit.kit || "gym" }); const m = add("ai", `<p>Here's a ${p.days.length}-day plan built for "${esc(p.goalName)}". It's rule-based and uses the exercises in Gradify's library, so adjust it to how you feel.</p>${programmeHtml(p)}<p class="fp-row2"><button type="button" class="btn btn-ghost pp-btn" data-save-prog>Save as my programme</button></p>`); m.querySelector("[data-save-prog]").onclick = async () => { await ctx.saveFit({ programme: p }); toast("Saved in Training."); }; return; }
    const a = answer(q, { workouts: ctx.workouts, checkins: ctx.checkins, daily: ctx.fit.daily?.[today()], kit: ctx.fit.kit || "gym", minutes: ctx.fit.minutes });
    if (!a) { add("ai", `<p>I can't work that out from your logs. Gradify AI can talk it through in general terms (it doesn't see your workouts).</p><p class="fp-row2"><a class="btn btn-ghost pp-btn" href="#/ai/${encodeURIComponent(q)}">Ask Gradify AI</a></p>`); return; }
    const m = add("ai", `${a.lines.map((l) => `<p>${esc(l)}</p>`).join("")}${a.basis !== "none" ? tag(a.basis) : ""}${a.plan && !a.plan.rest ? `<p class="fp-row2"><button type="button" class="btn btn-primary pp-btn" data-go>Start this workout</button></p>` : ""}`);
    const go = m.querySelector("[data-go]"); if (go) go.onclick = () => { sessionStorage.setItem("fp-start", JSON.stringify(a.plan)); location.hash = "#/fitness/training"; };
  }
  root.addEventListener("click", (e) => { const c = e.target.closest("[data-chip]"); if (c) ask(c.textContent); });
  root.querySelector("[data-form]").addEventListener("submit", (e) => { e.preventDefault(); const i = e.target.q; ask(i.value); i.value = ""; });
  const q = sessionStorage.getItem("fp-q"); if (q) { sessionStorage.removeItem("fp-q"); ask(q); }
}
