import { CAREER_LIVE } from "../cards/career/flags.js";
// The bottom toolbar every card's app shares: four buttons chosen for that card, and the Gradify button (black, the
// Gradify mark) at the right, which goes back to the card stack. Fitness draws its own bar (kit/app/fitness/shell.js)
// with the same look; every other card gets this one, mounted by the router for the card's screens.
// Pure markup plus one small DOM function, so it is easy to test: CARD_BARS is data.

// card id: [ routes that belong to the card, [[route, label, icon], …four buttons] ]
export const CARD_BARS = {
  learn: [["learning", "study", "revise", "tools", "curriculum", "knowledge", "ai", "mark", "papers", "share-progress"], [["learning", "Courses", "cap"], ["study", "Flashcards", "layers"], ["revise", "Revise", "checklist"], ["progress", "Progress", "trend"]]],
  wallet: [["wallet", "chapter"], [["wallet", "Profile", "star"], ["wallet?s=evidence", "Evidence", "badge"], ["wallet?s=seasons", "Seasons", "calendar"], ["wallet?s=sharing", "Sharing", "share"]]],
  qualifications: [["qualifications", "bring"], [["qualifications", "Record", "badge"], ["bring", "Bring in", "upload"], ["plan", "Dates", "calendar"], ["chapter", "Chapter", "book"]]],
  habits: [["habits"], [["habits", "Today", "check"], ["habits?s=week", "Week", "calendar"], ["progress", "Progress", "trend"], ["habits?s=list", "My list", "checklist"]]],
  life_admin: [["admin"], [["admin", "Tasks", "checklist"], ["admin?s=cal", "Calendar", "calendar"], ["admin?s=big", "Big things", "home"], ["admin?s=household", "Household", "people"]]],
  wellbeing: [["wellbeing"], [["wellbeing", "Check in", "sun"], ["wellbeing?s=sounds", "Sounds", "sound"], ["wellbeing?s=alter", "Alter ego", "sparkles"], ["journal", "Journal", "feather"]]],
  career: [["career"], [["career", "Next step", "flag"], ["career?s=practise", "Practise", "mic"], ["career?s=mirror", "Mirror", "sparkles"], ["qualifications", "Record", "badge"]]],
};
// the card's name, icon and colour (the same as kit/cards/registry.js) for the header over every one of its screens
export const CARD_META = { learn: ["Learn", "book", "#6c5ce7"], wallet: ["Wallet", "star", "#ec4899"], qualifications: ["Qualifications", "badge", "#0ea5e9"], habits: ["Habits", "check", "#10b981"],
  life_admin: ["Life Admin", "checklist", "#4f6ef7"], wellbeing: ["Wellbeing", "sun", "#a78bfa"], career: ["Career", "briefcase", "#f59e0b"], fitness: ["Fitness", "dumbbell", "#f2701f"] };
/** The header: back to the cards, the card's tile, its name and the screen's name. */
export function cardHeadHtml(card, route, icon) {
  const meta = CARD_META[card], screen = CARD_BARS[card]?.[1].find(([r]) => isOn(r, route, new URLSearchParams(location.hash.split("?")[1] || "").get("s") || ""))?.[1] || route.replace(/^./, (c) => c.toUpperCase());
  return `<header class="cbar-head" style="--cc:${meta[2]}"><a class="cbar-back" href="#/cards" aria-label="Back to your cards">${icon("left") || "‹"}</a><span class="cbar-badge">${GMARK}</span><h1>${meta[0]} <small>${screen}</small></h1></header>`;
}
/** The card whose screens include this route, or null. The first card listing it wins, so a shared button lands where its card is. */
export const cardOf = (route) => Object.entries(CARD_BARS).find(([, [routes]]) => routes.includes(route))?.[0] || null;

const MARK = '<svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><defs><linearGradient id="cbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4641ff"/><stop offset=".35" stop-color="#f055dd"/><stop offset=".7" stop-color="#ff5600"/><stop offset="1" stop-color="#ffc002"/></linearGradient></defs><path d="M22.9 10.9A8.6 8.6 0 1 0 24.6 16H16.4" fill="none" stroke="url(#cbg)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// the Gradify mark on its own (its own colours, with a white edge so it holds on any card colour), for the card tile in the header (the tile takes the card's colour)
export const GMARK = '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="cbgm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4641ff"/><stop offset=".35" stop-color="#f055dd"/><stop offset=".7" stop-color="#ff5600"/><stop offset="1" stop-color="#ffc002"/></linearGradient></defs><path d="M22.9 10.9A8.6 8.6 0 1 0 24.6 16H16.4" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M22.9 10.9A8.6 8.6 0 1 0 24.6 16H16.4" fill="none" stroke="url(#cbgm)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const glButtonHtml = () => `<a class="cbar-gl" href="#/cards" aria-label="Gradify: back to your cards">${MARK}</a>`;

const isOn = (r, route, sc) => { const [name, q] = r.split("?s="); return name === route && (q || "") === sc; };
export function cardBarHtml(card, route, icon) {
  const sc = new URLSearchParams(location.hash.split("?")[1] || "").get("s") || "";
  const spec = CARD_BARS[card]; if (!spec) return "";
  return `<nav class="cbar" aria-label="${card.replace("_", " ")}"><div class="cbar-pill">${spec[1].map(([r, label, ic]) => `<a class="cbar-tab ${isOn(r, route, sc) ? "on" : ""}" href="#/${r}${r.includes("?") ? "&" : "?"}card=${card}" ${isOn(r, route, sc) ? 'aria-current="page"' : ""}>${icon(ic) || ""}<span>${label}</span></a>`).join("")}</div>${glButtonHtml()}</nav>`;
}

// the fine-line doodles are masks (kit/app/fitness-doodles.css), loaded once when a card screen first opens
function ensureDoodles() { if (document.getElementById("cb-dd")) return; const l = Object.assign(document.createElement("link"), { id: "cb-dd", rel: "stylesheet", href: new URL("../app/fitness-doodles.css", import.meta.url).href }); document.head.append(l); }

/** Called by the router for every screen: draws the bar when the route belongs to a card, removes it otherwise. */
export function syncCardBar(route, icon) {
  document.querySelector(".cbar")?.remove(); document.querySelector(".cbar-head")?.remove();
  const asked = new URLSearchParams((location.hash.split("?")[1] || "")).get("card"), card = CARD_BARS[asked] ? asked : cardOf(route), root = document.documentElement;
  const live = card && (card !== "career" || CAREER_LIVE);
  root.classList.toggle("card-route", Boolean(live));
  if (live) { root.dataset.card = card; root.style.setProperty("--cc", CARD_META[card][2]); ensureDoodles(); } else { delete root.dataset.card; root.style.removeProperty("--cc"); }
  if (live) document.body.insertAdjacentHTML("beforeend", cardBarHtml(card, route, icon));
  brandFor(live ? card : /^#\/fitness(\/|\?|$)/.test(location.hash) ? "fitness" : null);
}

/** The standard Gradify header on every card screen: its brand becomes a coloured G and the card's name (back to the cards). */
const GCOLOUR = (c) => `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x=".75" y=".75" width="30.5" height="30.5" rx="9" fill="#0b0b0b" stroke="rgba(255,255,255,.22)" stroke-width="1.5"/><path d="M22.9 10.9A8.6 8.6 0 1 0 24.6 16H16.4" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function brandFor(card) {
  const b = document.querySelector(".app-bar .brand"); if (!b) return;
  if (b.dataset.sub) return; // a sub-site keeps its own name
  if (!b.dataset.home) { b.dataset.home = b.innerHTML; b.dataset.href = b.getAttribute("href") || ""; b.dataset.title = b.getAttribute("title") || ""; }
  if (card) { b.innerHTML = `${GCOLOUR(CARD_META[card][2])}<span class="brand-card">${CARD_META[card][0]}</span>`; b.setAttribute("href", "#/cards"); b.setAttribute("title", "Back to your cards"); b.classList.add("is-card"); }
  else if (b.classList.contains("is-card")) { b.innerHTML = b.dataset.home; b.setAttribute("href", b.dataset.href); b.setAttribute("title", b.dataset.title); b.classList.remove("is-card"); }
}
