// Tempo timer (#/tempo): a set counted for you, with time under tension and your own range-of-motion rating (kit/sport/tempo.js).
// It calls "Lower, Pause, Lift" aloud and by haptic so you can keep your eyes on the bar. Sets are kept on this device only.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { readJson, writeJson } from "../ui/store.js";
import { haptic, keepAwake } from "../native/bridge.js";
import { canSpeak, speak, stopSpeaking } from "../ai/voice.js";
const PH = ["Lower", "Pause", "Lift", "Squeeze"];
import { PRESETS, ROM, parseTempo, phaseAt, tutSeconds, setRecord, summary } from "../sport/tempo.js";

const KEY = "gradify.tempo.sets";
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs) ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const STYLE = `<style>.tp .field{display:grid;gap:6px;margin:10px 0}.tp input,.tp select{min-height:48px;padding:0 14px;border-radius:12px;border:1px solid var(--line-strong);background:var(--inset,transparent);color:var(--fg);font:16px var(--sans);width:100%;box-sizing:border-box}
.tp .tp-chips{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.tp .tp-chip{padding:10px 14px;border-radius:999px;border:1px solid var(--line-strong);background:transparent;color:var(--fg);font:600 14px var(--sans);cursor:pointer}.tp .tp-chip[aria-pressed=true]{background:var(--fg);color:var(--bg)}.tp .tp-chip small{display:block;font-weight:500;opacity:.7}
.tp .tp-step{display:flex;align-items:center;justify-content:center;gap:22px;margin:14px 0}.tp .tp-step button{width:56px;height:56px;border-radius:50%;border:1px solid var(--line-strong);background:transparent;color:var(--fg);font:700 26px var(--sans);cursor:pointer}.tp .tp-step output{font:800 56px var(--sans);min-width:90px;text-align:center;letter-spacing:-.03em}.tp .tp-cap{text-align:center;color:var(--mute);margin:0}
.tp .tp-stage{display:grid;place-items:center;gap:6px;padding:26px 10px;border-radius:24px;transition:background .25s}.tp .tp-stage[data-p=Lower]{background:rgba(59,130,246,.16)}.tp .tp-stage[data-p=Pause]{background:rgba(232,163,23,.18)}.tp .tp-stage[data-p=Lift]{background:rgba(25,163,95,.18)}.tp .tp-stage[data-p=Squeeze]{background:rgba(229,72,77,.16)}
.tp .tp-ring{position:relative;width:220px;height:220px}.tp .tp-ring svg{transform:rotate(-90deg)}.tp .tp-ring .bg{stroke:var(--line-strong)}.tp .tp-ring .fg{stroke:var(--fg)}.tp .tp-ring div{position:absolute;inset:0;display:grid;place-content:center;text-align:center}.tp .tp-big{font:800 44px var(--sans);letter-spacing:-.03em;margin:0}.tp .tp-num{font:800 64px var(--sans);margin:0;line-height:1}.tp .tp-rep{text-align:center;color:var(--mute);margin:0;font-weight:600}.tp .tp-rom{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.tp .tp-bar{height:8px;border-radius:9px;background:var(--line-strong);overflow:hidden;width:min(260px,80%)}.tp .tp-bar i{display:block;height:100%;background:var(--fg);width:0}@media(prefers-reduced-motion:reduce){.tp *{transition:none!important}}</style>`;
let stop = () => {};

export async function renderTempo(view) {
  stop(); const sets = readJson(KEY, []) || [];
  const s = summary(sets);
  view.innerHTML = `${STYLE}<section class="sup tp" aria-labelledby="tp-h"><header class="sup-head"><a class="sup-back" href="#/fitness" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("clock")}Tempo timer</span><h1 id="tp-h">Count a set</h1><p class="sub">Pick a tempo and the reps. Gradify calls each phase, so you can keep your eyes on the bar. Afterwards, rate how far you moved. That rating is yours: no camera or sensor is used.</p></header>
    <div class="panel glass"><span class="tp-cap">Tempo</span><div class="tp-chips" role="group" aria-label="Tempo">${PRESETS.map((p, i) => `<button type="button" class="tp-chip" data-t="${p.tempo}" aria-pressed="${i === 0}">${esc(p.name)}<small>${p.tempo}</small></button>`).join("")}<button type="button" class="tp-chip" data-t="custom" aria-pressed="false">Your own</button></div>
      <label class="field" id="tp-own" hidden><span>Your tempo, four numbers in seconds (down, pause, up, pause)</span><input id="tp-tempo" value="3-1-1-0" inputmode="numeric" autocomplete="off"></label>
      <div class="tp-step"><button type="button" id="tp-minus" aria-label="Fewer reps">−</button><output id="tp-reps" aria-live="polite">8</output><button type="button" id="tp-plus" aria-label="More reps">+</button></div><p class="tp-cap">reps</p>
      <p id="tp-info" class="tp-cap" aria-live="polite" style="margin:10px 0"></p><p style="text-align:center">${btn("Start the set", 'id="tp-go"', true)}</p></div>
    <div id="tp-run" class="panel glass" hidden></div>
    <div class="panel glass"><h3>This week</h3><p class="sub">${s.sets ? `${s.sets} set${s.sets === 1 ? "" : "s"}, ${s.avgTut} seconds under tension on average${s.fullShare == null ? "" : `, full range on ${s.fullShare}% of the sets you rated`}.` : "No sets counted yet this week."} Kept on this device only.</p></div></section>`;
  const $ = (q) => view.querySelector(q);
  let sel = PRESETS[0].tempo, nreps = 8;
  const tempo = () => parseTempo(sel === "custom" ? $("#tp-tempo").value : sel);
  const reps = () => nreps;
  const info = () => { const t = tempo(); $("#tp-reps").textContent = nreps; $("#tp-own").hidden = sel !== "custom"; $("#tp-info").textContent = t ? `${tutSeconds(t, reps())} seconds under tension over ${reps()} reps.` : "A tempo is four whole numbers from 0 to 10, like 3-1-1-0."; $("#tp-go").disabled = !t; };
  $("#tp-tempo").addEventListener("input", info);
  view.querySelectorAll(".tp-chip").forEach((c) => c.addEventListener("click", () => { sel = c.dataset.t; view.querySelectorAll(".tp-chip").forEach((x) => x.setAttribute("aria-pressed", String(x === c))); info(); }));
  $("#tp-minus").addEventListener("click", () => { nreps = Math.max(1, nreps - 1); info(); }); $("#tp-plus").addEventListener("click", () => { nreps = Math.min(30, nreps + 1); info(); }); info();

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
    const R = 96, C = 2 * Math.PI * R, total = tutSeconds(t, n);
    run.innerHTML = `<div class="tp-stage" id="tp-stage"><p class="tp-rep" id="tp-rep"></p><div class="tp-ring"><svg width="220" height="220" viewBox="0 0 220 220" aria-hidden="true"><circle class="bg" cx="110" cy="110" r="${R}" fill="none" stroke-width="12"/><circle class="fg" id="tp-arc" cx="110" cy="110" r="${R}" fill="none" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg><div role="timer" aria-live="off"><p class="tp-big" id="tp-phase"></p><p class="tp-num" id="tp-left"></p></div></div><span class="tp-bar" aria-hidden="true"><i id="tp-bar"></i></span></div><p style="text-align:center">${btn("Stop", 'id="tp-stop"')}</p>`;
    $("#tp-stop").addEventListener("click", () => { stop(); renderTempo(view); });
    say("Get ready");
    timer = setInterval(() => {
      const sec = (Date.now() - t0) / 1000;
      if (sec < 0) { $("#tp-phase").textContent = "Get ready"; $("#tp-rep").textContent = ""; $("#tp-left").textContent = String(Math.ceil(-sec)); $("#tp-stage").removeAttribute("data-p"); return; }
      const p = phaseAt(t, n, sec); if (!p || p.done) { finish(); return; }
      $("#tp-rep").textContent = `Rep ${p.rep} of ${n}`; $("#tp-phase").textContent = p.phase; $("#tp-left").textContent = `${p.left}`; $("#tp-stage").dataset.p = p.phase; $("#tp-bar").style.width = `${Math.min(100, (sec / total) * 100)}%`; { const per = (t[PH.indexOf(p.phase)] || 1), within = per - p.left + (sec % 1); $("#tp-arc").style.strokeDashoffset = C * (1 - Math.min(1, within / per)); }
      const key = `${p.rep}-${p.phase}`; if (key !== last) { last = key; haptic("tap"); say(p.phase === "Lower" ? `${p.rep}. Lower` : p.phase); }
    }, 200);
  });
}
