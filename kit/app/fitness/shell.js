// The Fitness layer's app shell (#/fitness, #/fitness/training, /nutrition, /progress, /coach): the header, the five
// tabs and the Ask bar. Each tab is its own module that draws into the shell and may return a cleanup function.
//
//   Home       today's brief: readiness, today's session, what the logs say        (home.js)
//   Training   live workout, programmes, exercise library, history                   (training.js)
//   Nutrition  targets, food and water log, what's left                              (nutrition.js)
//   Progress   the 3D body, weight, strength, stats, photos, goal                    (progress.js)
//   Coach      ask about your own training; answers come from your logs              (coach.js)
import { loadCtx, doodleStrip } from "./ui.js";

const I = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>',
  training: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  nutrition: '<path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M8 7c0-1.2 1-1.2 1-2.4M12 7c0-1.2 1-1.2 1-2.4M16 7c0-1.2 1-1.2 1-2.4"/>',
  progress: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  coach: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8Z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
};
export const svg = (n, cls = "") => `<svg class="fp-i ${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
export const TABS = [["home", "Home"], ["training", "Training"], ["nutrition", "Nutrition"], ["progress", "Progress"], ["coach", "Coach"]];
const STRIPS = { home: ["dumbbell", "shaker", "stopwatch", "sneaker", "flame", "bottle", "headphones"], training: ["barbell", "plate", "rope", "towel", "kettlebell", "bag", "stopwatch"], nutrition: ["banana", "egg", "protein", "bottle", "shaker", "flame", "scale"], coach: ["clipboard", "phone", "headphones", "trophy", "pulse", "shades", "dumbbell"] };
const TITLES = { home: "Today", training: "Training", nutrition: "Nutrition", progress: "Progress", coach: "AI Coach" };

let cleanup = null;
const drawers = { home: () => import("./home.js").then((m) => m.drawHome), training: () => import("./training.js").then((m) => m.drawTraining), nutrition: () => import("./nutrition.js").then((m) => m.drawNutrition), progress: () => import("./progress.js").then((m) => m.drawProgress), coach: () => import("./coach.js").then((m) => m.drawCoach) };

export async function renderFitnessApp(view, c, tab) {
  cleanup?.(); cleanup = null;
  if (!TABS.some(([t]) => t === tab)) tab = "home";
  document.documentElement.classList.add("fit-route");
  addEventListener("hashchange", () => { if (!location.hash.startsWith("#/fitness")) { document.documentElement.classList.remove("fit-route"); cleanup?.(); cleanup = null; } });
  view.innerHTML = `<section class="fp fp-tab-${tab}" aria-labelledby="fp-h">
    <header class="fp-top"><h1 id="fp-h">${TITLES[tab]}</h1><a class="fp-brand" href="#/today" aria-label="Back to Gradify"><b>GL</b> Gradify</a></header>
    ${STRIPS[tab] ? doodleStrip(...STRIPS[tab]) : ""}
    <div class="fp-body" tabindex="-1"><p class="fp-loading">Loading…</p></div>
    ${tab === "progress" ? `<form class="fp-ask" data-ask role="search"><input name="q" type="text" placeholder="Ask your coach …" aria-label="Ask your coach" autocomplete="off" maxlength="400"><button type="button" class="fp-ic" data-mic aria-label="Speak your question" hidden>${svg("mic")}</button></form>` : ""}
    <nav class="fp-tabs" aria-label="Fitness">${TABS.map(([id, label]) => `<a class="fp-tab ${id === tab ? "on" : ""}" href="#/fitness/${id === "home" ? "" : id}" ${id === tab ? 'aria-current="page"' : ""}>${svg(id)}<span>${label}</span></a>`).join("")}</nav>
  </section>`;
  const root = view.firstElementChild, host = root.querySelector(".fp-body");
  try {
    const ctx = await loadCtx(c);
    const draw = await drawers[tab]();
    host.innerHTML = "";
    cleanup = (await draw(host, ctx, { go: (t) => { location.hash = `#/fitness/${t === "home" ? "" : t}`; }, root })) || null;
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
