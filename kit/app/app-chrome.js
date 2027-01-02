// Inside the phone app, a course page is a screen of the app, not a visit to a website: the website's header,
// breadcrumbs and bottom bar step aside (kit/styles/base.css) and the app's own top bar and four tabs take their place.
// The course engine is unchanged; only what's around it differs. Loaded by kit/core/site.js when native.
import { icon } from "../core/icons.js";
import { esc } from "../core/text.js";

const APP = "/app.html";
const TABS = [["Today", "home", "today"], ["Path", "route", "goals"], ["Studio", "forge", "make"], ["Me", "cap", "me"]];
const G = `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="ac-gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4641ff"/><stop offset=".35" stop-color="#f055dd"/><stop offset=".7" stop-color="#ff5600"/><stop offset="1" stop-color="#ffc002"/></linearGradient></defs><rect x=".75" y=".75" width="30.5" height="30.5" rx="9" fill="#0b0b0b"/><path d="M22.9 10.9A8.6 8.6 0 1 0 24.6 16H16.4" fill="none" stroke="url(#ac-gg)" stroke-width="3.6" stroke-linecap="round"/></svg>`;
// the course's own screens, as one segmented control
const VIEWS = [["Overview", "#/"], ["Revise", "#/revise"], ["Progress", "#/me"]];

export function mountAppChrome(doc = document, win = window) {
  if (doc.body.classList.contains("app-body") || doc.querySelector(".ac-top")) return false;
  const course = doc.getElementById("course"), model = doc.getElementById("model");
  if (!course && !model) return false;
  const name = model ? "3D model" : doc.title.replace(/^Free\s+|\s+Course.*$|\s+[:|·–-].*$/g, "").trim() || "Lessons";
  doc.documentElement.classList.add("ac");
  doc.body.insertAdjacentHTML("afterbegin", `<header class="ac-top"><button type="button" class="ac-back" aria-label="Back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><b>${esc(name)}</b><a href="${APP}#/${model ? "3d" : "lesson-today"}" aria-label="${model ? "All 3D models" : "All topics"}">${icon(model ? "cube" : "book")}</a></header>
    ${model ? "" : `<nav class="ac-seg" aria-label="${esc(name)}">${VIEWS.map(([l, h]) => `<a href="${h}">${l}</a>`).join("")}</nav>`}`);
  doc.body.insertAdjacentHTML("beforeend", `<nav class="ac-dock" aria-label="Gradify">${TABS.map(([l, ic, r]) => `<a href="${APP}#/${r}">${icon(ic)}<span>${l}</span></a>`).join("")}<a class="ac-g" href="${APP}#/cards" aria-label="Your Gradify">${G}</a></nav>`);
  doc.querySelector(".ac-back").addEventListener("click", () => { if (win.history.length > 1) win.history.back(); else win.location.href = `${APP}#/today`; });
  const mark = () => {
    const at = win.location.hash || "#/";
    doc.querySelectorAll(".ac-seg a").forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === "#/" ? !/^#\/(revise|me)\b/.test(at) : at.startsWith(a.getAttribute("href")))));
  };
  mark(); win.addEventListener("hashchange", mark);
  return true;
}
