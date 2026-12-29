// The Fitness layer's app shell (#/fitness, #/fitness/training, /nutrition, /progress, /coach): the header, the five
// tabs and the Ask bar. Each tab is its own module that draws into the shell and may return a cleanup function.
//
//   Home       today's brief: readiness, today's session, what the logs say        (home.js)
//   Training   live workout, programmes, exercise library, history                   (training.js)
//   Nutrition  targets, food and water log, what's left                              (nutrition.js)
//   Progress   the 3D body, weight, strength, stats, photos, goal                    (progress.js)
//   Coach      ask about your own training; answers come from your logs              (coach.js)
import { loadCtx } from "./ui.js";

const I = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>',
  training: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  nutrition: '<path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M8 7c0-1.2 1-1.2 1-2.4M12 7c0-1.2 1-1.2 1-2.4M16 7c0-1.2 1-1.2 1-2.4"/>',
  progress: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  coach: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8Z"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.5M9.5 3h5M12 3v3"/>',
  history: '<path d="M4 12a8 8 0 1 0 2.6-5.9L4 8.5"/><path d="M4 4v4.5h4.5M12 8v4.2l2.8 1.8"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
};
export const svg = (n, cls = "") => `<svg class="fp-i ${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
export const TABS = [["home", "Today"], ["training", "Training"], ["nutrition", "Food"], ["progress", "Progress"]];
// Coach, Timer and History are not on the bar: they open from Today and sit under the tab they belong to
const PARENT = { coach: "home", plan: "home", timer: "training", history: "training" }, ROUTES = new Set([...TABS.map(([t]) => t), "coach", "plan", "timer", "history"]);
const TITLES = { home: "Today", training: "Training", nutrition: "Nutrition", progress: "Progress", plan: "Your plan", coach: "AI Coach", timer: "Timer", history: "History" };

import { glButtonHtml, GMARK } from "../../ui/card-bar.js";
import { fillCardGap, decorateCard } from "../../ui/card-screens.js";
const GLMARK = glButtonHtml().replace(/^<a[^>]*>|<\/a>$/g, "");
let cleanup = null;
const drawers = { plan: () => import("./plan.js").then((m) => m.drawPlan), timer: () => import("./timer.js").then((m) => m.drawTimer), history: () => import("./history.js").then((m) => m.drawHistory), home: () => import("./home.js").then((m) => m.drawHome), training: () => import("./training.js").then((m) => m.drawTraining), nutrition: () => import("./nutrition.js").then((m) => m.drawNutrition), progress: () => import("./progress.js").then((m) => m.drawProgress), coach: () => import("./coach.js").then((m) => m.drawCoach) };

export async function renderFitnessApp(view, c, tab) {
  cleanup?.(); cleanup = null;
  if (!ROUTES.has(tab)) tab = "home";
  const on = PARENT[tab] || tab;
  document.documentElement.classList.add("fit-route");
  addEventListener("hashchange", () => { if (!location.hash.startsWith("#/fitness")) { document.documentElement.classList.remove("fit-route"); cleanup?.(); cleanup = null; } });
  view.innerHTML = `<section class="fp fp-tab-${tab}" aria-labelledby="fp-h">
    <header class="fp-top"><a class="fp-back" href="#/cards" aria-label="Back to your cards"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></a><span class="fp-badge" aria-hidden="true">${GMARK}</span><h1 id="fp-h">Fitness <small>${TITLES[tab]}</small></h1></header>
    <div class="fp-main"><div class="fp-body" tabindex="-1"><p class="fp-loading">Loading…</p></div></div>
    <nav class="fp-tabs" aria-label="Fitness"><div class="fp-tabpill">${TABS.map(([id, label]) => `<a class="fp-tab ${id === on ? "on" : ""}" href="#/fitness/${id === "home" ? "" : id}" ${id === on ? 'aria-current="page"' : ""}>${svg(id)}<span>${label}</span></a>`).join("")}</div><a class="fp-gl" href="#/cards" aria-label="Gradify: back to your cards">${GLMARK}</a></nav>
    ${tab === "progress" ? `<form class="fp-ask" data-ask role="search"><input name="q" type="text" placeholder="Ask your coach …" aria-label="Ask your coach" autocomplete="off" maxlength="400"><button type="button" class="fp-ic" data-mic aria-label="Speak your question" hidden>${svg("mic")}</button></form>` : ""}
    
  </section>`;
  const root = view.firstElementChild, host = root.querySelector(".fp-body");
  try {
    const ctx = await loadCtx(c);
    const draw = await drawers[tab]();
    host.innerHTML = "";
    cleanup = (await draw(host, ctx, { go: (t) => { location.hash = `#/fitness/${t === "home" ? "" : t}`; }, root })) || null;
    decorateCard(host);
    if (tab !== "progress") fillCardGap(host, tab === "home" ? "fitness" : tab, { viewport: false, reserve: 96 });
  } catch (e) { host.innerHTML = `<p class="fp-note">Something went wrong loading Fitness. Reload the page and try again.</p>`; console.error(e); }

  const ask = root.querySelector("[data-ask]");
  ask?.addEventListener("submit", (e) => { e.preventDefault(); const q = new FormData(ask).get("q").toString().trim(); if (q) sessionStorage.setItem("fp-q", q); location.hash = "#/fitness/coach"; });
  const SR = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition, mic = root.querySelector("[data-mic]");
  if (SR && mic) {
    mic.hidden = false;
    mic.addEventListener("click", () => {
      const r = new SR(); r.lang = document.documentElement.lang || "en-GB"; r.interimResults = false; mic.classList.add("on");
      r.onresult = (ev) => { const i = ask.querySelector("input"); i.value = ev.results[0][0].transcript; i.focus(); };
      r.onend = r.onerror = () => mic.classList.remove("on");
      try { r.start(); } catch { mic.classList.remove("on"); }
    });
  }
}
