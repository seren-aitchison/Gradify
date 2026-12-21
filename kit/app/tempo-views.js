// Tempo timer (#/tempo): a set counted for you, with time under tension and your own range-of-motion rating (kit/sport/tempo.js).
// It calls "Lower, Pause, Lift" aloud and by haptic so you can keep your eyes on the bar. Sets are kept on this device only.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { readJson, writeJson } from "../ui/store.js";
import { haptic, keepAwake } from "../native/bridge.js";
import { canSpeak, speak, stopSpeaking } from "../ai/voice.js";
import { PRESETS, ROM, parseTempo, phaseAt, tutSeconds, setRecord, summary } from "../sport/tempo.js";

const KEY = "gradify.tempo.sets";
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs) ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const STYLE = `<style>.tp .field{display:grid;gap:6px;margin:10px 0}.tp input,.tp select{min-height:48px;padding:0 14px;border-radius:12px;border:1px solid var(--line-strong);background:var(--inset,transparent);color:var(--fg);font:16px var(--sans);width:100%;box-sizing:border-box}.tp .tp-big{font:800 64px var(--sans);letter-spacing:-.03em;margin:0;text-align:center}.tp .tp-rep{text-align:center;color:var(--mute);margin:0}.tp .tp-rom{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}@media(prefers-reduced-motion:reduce){.tp *{transition:none!important}}</style>`;
let stop = () => {};

export async function renderTempo(view) {
  stop(); const sets = readJson(KEY, []) || [];
  const s = summary(sets);
  view.innerHTML = `${STYLE}<section class="sup tp" aria-labelledby="tp-h"><header class="sup-head"><a class="sup-back" href="#/fitness" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("clock")}Tempo timer</span><h1 id="tp-h">Count a set</h1><p class="sub">Pick a tempo and the reps. Gradify calls each phase, so you can keep your eyes on the bar. Afterwards, rate how far you moved. That rating is yours: no camera or sensor is used.</p></header>
    <div class="panel glass"><label class="field"><span>Tempo (down, pause, up, pause)</span><select id="tp-preset">${PRESETS.map((p) => `<option value="${p.tempo}">${esc(p.name)} (${p.tempo})</option>`).join("")}<option value="custom">Your own…</option></select></label>
      <label class="field" id="tp-own" hidden><span>Your tempo, four numbers in seconds</span><input id="tp-tempo" value="3-1-1-0" inputmode="numeric" autocomplete="off"></label>
      <label class="field"><span>Reps</span><input id="tp-reps" type="number" min="1" max="30" value="8" inputmode="numeric"></label>
      <p id="tp-info" class="sub" aria-live="polite"></p><p>${btn("Start the set", 'id="tp-go"', true)}</p></div>
    <div id="tp-run" class="panel glass" hidden></div>
    <div class="panel glass"><h3>This week</h3><p class="sub">${s.sets ? `${s.sets} set${s.sets === 1 ? "" : "s"}, ${s.avgTut} seconds under tension on average${s.fullShare == null ? "" : `, full range on ${s.fullShare}% of the sets you rated`}.` : "No sets counted yet this week."} Kept on this device only.</p></div></section>`;
  const $ = (q) => view.querySelector(q);
  const tempo = () => parseTempo($("#tp-preset").value === "custom" ? $("#tp-tempo").value : $("#tp-preset").value);
  const reps = () => Math.max(1, Math.min(30, Math.floor(Number($("#tp-reps").value) || 0)));
  const info = () => { const t = tempo(); $("#tp-own").hidden = $("#tp-preset").value !== "custom"; $("#tp-info").textContent = t ? `${tutSeconds(t, reps())} seconds under tension over ${reps()} reps.` : "A tempo is four whole numbers from 0 to 10, like 3-1-1-0."; $("#tp-go").disabled = !t; };
  ["#tp-preset", "#tp-tempo", "#tp-reps"].forEach((q) => $(q).addEventListener("input", info)); info();

  $("#tp-go").addEventListener("click", async () => {
    const t = tempo(), n = reps(); if (!t) return;
    const run = $("#tp-run"); run.hidden = false; $("#tp-go").disabled = true;
    let release = null; try { release = await keepAwake(); } catch { /* optional */ }
    const t0 = Date.now() + 3000; let last = "", timer = null;   // a 3-second countdown first
    const say = (text) => { if (canSpeak()) speak(text, { rate: 1.15 }).catch(() => {}); };
    const finish = () => {
      clearInterval(timer); stopSpeaking(); try { release?.(); } catch { /* ok */ }
      run.innerHTML = `<h3>Set done: ${n} reps, ${tutSeconds(t, n)} seconds under tension</h3><p>How far did you move?</p><div class="tp-rom">${ROM.map(([k, l]) => btn(l, `data-rom="${k}"`)).join("")}${btn("Skip", 'data-rom=""')}</div>`;
      run.querySelectorAll("[data-rom]").forEach((b) => b.addEventListener("click", () => { const all = readJson(KEY, []) || []; all.push(setRecord({ tempo: t.join("-"), reps: n, rom: b.dataset.rom || null })); writeJson(KEY, all.slice(-300)); haptic("success"); renderTempo(view); }));
    };
    stop = () => { clearInterval(timer); stopSpeaking(); try { release?.(); } catch { /* ok */ } };
    run.innerHTML = `<p class="tp-rep" id="tp-rep"></p><p class="tp-big" id="tp-phase" role="timer" aria-live="off"></p><p class="tp-rep" id="tp-left"></p><p>${btn("Stop", 'id="tp-stop"')}</p>`;
    $("#tp-stop").addEventListener("click", () => { stop(); renderTempo(view); });
    say("Get ready");
    timer = setInterval(() => {
      const sec = (Date.now() - t0) / 1000;
      if (sec < 0) { $("#tp-phase").textContent = String(Math.ceil(-sec)); $("#tp-rep").textContent = "Get ready"; $("#tp-left").textContent = ""; return; }
      const p = phaseAt(t, n, sec); if (!p || p.done) { finish(); return; }
      $("#tp-rep").textContent = `Rep ${p.rep} of ${n}`; $("#tp-phase").textContent = p.phase; $("#tp-left").textContent = `${p.left}`;
      const key = `${p.rep}-${p.phase}`; if (key !== last) { last = key; haptic("tap"); say(p.phase === "Lower" ? `${p.rep}. Lower` : p.phase); }
    }, 200);
  });
}
