// The phone shell: which tab a screen belongs to, the four-tab dock with the G button, and the "Your Gradify" card stack.
// Pure helpers at the top (tests/phone-shell.test.mjs); mountPhoneDock draws into the existing .tabbar, only on a phone.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";

/** [id, label, icon, first route]. Studio is #/make: #/studio is the appearance screen (colours, app icon). */
export const TABS = [["today", "Today", "home", "today"], ["path", "Path", "route", "path"], ["studio", "Studio", "forge", "make"], ["me", "Me", "cap", "me"]];

const OF = {
  today: ["today", "plan", "search", "start", "welcome"],
  path: ["path", "classroom", "future", "goals", "learning", "curriculum", "knowledge", "earth", "deck", "topic", "revise", "review"],
  studio: ["make", "new", "tools", "ai", "explain", "mark", "examq", "subjects", "subject", "papers", "study", "cards", "notes", "library", "vault", "collections", "print", "live", "live-host", "swipe"],
  me: ["me", "my", "seasons", "automations", "progress", "account", "share-progress", "recovery", "studio", "intel", "history", "wallet", "habits", "wellbeing", "fitness", "admin", "work", "mywork", "life", "community", "social", "id", "connect", "people", "circles"],
};
/** The tab a route belongs to; unknown routes stay on whatever the learner was on (null). */
const LIFE = /^life|^(focus|balance|timeline|graph|journal|decisions|reality)$/;   // Gradify Life
export const tabOf = (route) => { const r = String(route || "today").split(/[/?]/)[0]; return Object.keys(OF).find((t) => OF[t].includes(r)) || (LIFE.test(r) ? "me" : null); };

/** Where each card in the stack goes. */
export const CARD_ROUTE = { learn: "/learn.html", qualifications: "#/cards", habits: "#/habits", career: "#/cards", fitness: "#/fitness", wellbeing: "#/wellbeing", life_admin: "#/admin", compliance: "#/work" };

/** The card stack's rows from the learner's card states: the active cards, then the ones to add, then the rest ("N for later"). */
export function stackRows(states = []) {
  const live = states.filter((s) => s.status === "active"), add = states.filter((s) => s.status === "available");
  const later = states.filter((s) => s.status === "locked" || s.status === "coming_soon");
  return { live, add, later, laterCount: later.length };
}

export const isPhone = () => globalThis.matchMedia?.("(max-width: 700px)").matches ?? false;

/** Replace the section tabs with the four, and add the G button. getStates() → the learner's card states. */
export function mountPhoneDock({ getStates = () => [], haptic = () => {}, doc = document } = {}) {
  const nav = doc.querySelector(".tabbar");
  if (!nav || !isPhone()) return null;
  doc.documentElement.classList.add("ph-shell");
  nav.classList.add("ph-dock");
  nav.innerHTML = TABS.map(([id, label, ic, r]) => `<a href="#/${r}" data-tab="${id}">${icon(ic)}<span>${esc(label)}</span></a>`).join("") + `<button type="button" class="ph-g" aria-haspopup="dialog" aria-label="Your Gradify: cards"><svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="ph-gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4641ff"/><stop offset=".35" stop-color="#f055dd"/><stop offset=".7" stop-color="#ff5600"/><stop offset="1" stop-color="#ffc002"/></linearGradient></defs><path d="M22.9 10.9A8.6 8.6 0 1 0 24.6 16H16.4" fill="none" stroke="url(#ph-gg)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  const mark = () => { const t = tabOf(location.hash.replace(/^#\/?/, "")); if (t) nav.querySelectorAll("a[data-tab]").forEach((a) => a.setAttribute("aria-current", String(a.dataset.tab === t))); };
  mark(); addEventListener("hashchange", mark);
  liftAboveBanner(doc);
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) haptic("tap");
    if (e.target.closest(".ph-g")) { haptic("tap"); Promise.resolve(getStates()).catch(() => []).then((st) => openStack(st, doc)); }
  });
  return { mark };
}

/** The cookie banner is fixed to the bottom of the screen and sits above everything, so while it shows the dock stands on it. */
export function liftAboveBanner(doc = document) {
  const root = doc.documentElement, set = () => { const b = doc.querySelector(".gc-banner"); root.style.setProperty("--ph-lift", b ? `${Math.ceil(b.getBoundingClientRect().height)}px` : "0px"); };
  set();
  const ro = typeof ResizeObserver === "function" ? new ResizeObserver(set) : null;
  new MutationObserver(() => { set(); const b = doc.querySelector(".gc-banner"); if (ro && b) ro.observe(b); }).observe(doc.body, { childList: true });
  const b = doc.querySelector(".gc-banner"); if (ro && b) ro.observe(b);
  addEventListener("resize", set);
}

export function stackHtml(states) {
  const { live, add, later, laterCount } = stackRows(states);
  const card = (tag, s, note, cls = "") => `<${tag[0]} class="ph-row ${cls}"${tag[1]} style="--c:${esc(s.colour || "#6c5ce7")}"><span class="ph-tile">${icon(s.icon || "book")}</span><b>${esc(s.name)}</b><span class="ph-note">${esc(note)}</span></${tag[0]}>`;
  const link = (s) => ["a", ` href="${CARD_ROUTE[s.id] || "#/cards"}"`];
  return `<div class="ph-stack-head"><b>Your Gradify</b><button type="button" class="ph-x" data-close aria-label="Close">${icon("x")}</button></div>
    ${live.map((s) => card(["a", ` href="${CARD_ROUTE[s.id] || "#/today"}"`], s, "Open", "ph-main")).join("")}
    <div class="ph-grid">${add.map((s) => card(link(s), s, "Add")).join("")}${card(["a", ' href="#/wallet"'], { name: "Wallet", icon: "badge", colour: "#e0409f" }, "Proofs")}</div>
    ${laterCount ? `<details class="ph-later"><summary>${laterCount} for later</summary><div class="ph-grid">${later.map((s) => card(["div", ""], s, s.status === "coming_soon" ? "Coming soon" : "Locked", "ph-off")).join("")}</div></details>` : ""}`;
}

function openStack(states, doc) {
  doc.querySelector(".ph-sheet")?.remove();
  const el = Object.assign(doc.createElement("div"), { className: "ph-sheet", role: "dialog" });
  el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Your Gradify");
  el.innerHTML = `<div class="ph-scrim" data-close></div><div class="ph-stack">${stackHtml(states)}</div>`;
  const close = () => { el.remove(); doc.removeEventListener("keydown", esc_); };
  const esc_ = (e) => { if (e.key === "Escape") close(); };
  el.addEventListener("click", (e) => { if (e.target.closest("[data-close], a")) close(); });
  doc.addEventListener("keydown", esc_);
  doc.body.append(el); el.querySelector(".ph-x")?.focus();
}
