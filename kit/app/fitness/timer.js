// Fitness › Timer: a rest or interval timer for the gym, and the study-recovery reset (10 minutes away from the screen).
// The reset is the original Fitness card: it speaks up after a long study day, never as a target (kit/cards/fitness/).
import { esc } from "../../core/text.js";
import { haptic } from "../../core/haptics.js";
import { recovery } from "../../cards/fitness/index.js";
import { today } from "./ui.js";

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const PRESETS = [["Rest 60s", 60], ["Rest 90s", 90], ["Rest 2 min", 120], ["Rest 3 min", 180], ["Reset 10 min", 600]];

export async function drawTimer(root, ctx) {
  const x = ctx.x, rec = recovery({ today: { hours: x.load?.todayH || 0, drop: null }, examIn: x.load?.examIn ?? null });
  let left = 90, total = 90, tick = null, endAt = 0;
  root.innerHTML = `<p class="fp-note">Never a target.</p>
    <section class="fp-card" data-dd="stopwatch" data-tone="gold"><span class="fp-kicker">Timer</span>
      <p class="fp-clock" data-clock aria-live="off">${mmss(left)}</p>
      <div class="fp-chips" role="group" aria-label="Timer length">${PRESETS.map(([l, s]) => `<button type="button" class="fp-pill ${s === 90 ? "on" : ""}" data-set="${s}">${l}</button>`).join("")}</div>
      <div class="fp-split"><button type="button" class="btn btn-primary" data-go>Start</button><button type="button" class="btn btn-ghost" data-reset>Reset</button></div>
    </section>
    <section class="fp-card" data-dd="${rec ? "pulse" : "flame"}" data-tone="sky"><span class="fp-kicker">Study recovery</span>
      <h2>${esc(rec ? rec.title : "Nothing to recover from right now")}</h2>
      <p class="fp-note">${esc(rec ? rec.body : "This card speaks up when a study day runs long or a mock is close. Never a diagnosis.")}</p>
      ${rec && rec.mins ? `<button type="button" class="btn btn-ghost" data-walk="${rec.mins * 60}">Start the ${rec.mins}-minute reset</button>` : ""}
    </section>`;
  const clock = root.querySelector("[data-clock]"), go = root.querySelector("[data-go]");
  const show = () => { clock.textContent = mmss(Math.max(0, left)); };
  const stop = () => { clearInterval(tick); tick = null; go.textContent = "Start"; };
  const run = () => { endAt = Date.now() + left * 1000; go.textContent = "Pause"; tick = setInterval(() => { left = Math.round((endAt - Date.now()) / 1000); show(); if (left <= 0) { stop(); left = total; haptic("complete"); clock.textContent = "Done"; } }, 250); };
  const choose = (s) => { stop(); left = total = s; show(); root.querySelectorAll("[data-set]").forEach((b) => b.classList.toggle("on", Number(b.dataset.set) === s)); };
  root.addEventListener("click", async (e) => {
    const s = e.target.closest("[data-set]"); if (s) return choose(Number(s.dataset.set));
    if (e.target.closest("[data-reset]")) return choose(total);
    if (e.target.closest("[data-go]")) { if (tick) { left = Math.round((endAt - Date.now()) / 1000); stop(); } else { haptic("start"); run(); } return; }
    const w = e.target.closest("[data-walk]");
    if (w && rec) { choose(Number(w.dataset.walk)); run(); const done = [...(ctx.fit.done || []), `${today()}:${rec.kind}`].slice(-60); await ctx.saveFit({ done }); }
  });
  return () => clearInterval(tick);
}
