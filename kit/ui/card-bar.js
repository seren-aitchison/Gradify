// The bottom toolbar every card's app shares: four buttons chosen for that card, and the Gradify button (black, the
// Gradify mark) at the right, which goes back to the card stack. Fitness draws its own bar (kit/app/fitness/shell.js)
// with the same look; every other card gets this one, mounted by the router for the card's screens.
// Pure markup plus one small DOM function, so it is easy to test: CARD_BARS is data.

// card id: [ routes that belong to the card, [[route, label, icon], …four buttons] ]
export const CARD_BARS = {
  learn: [["learning", "study", "revise", "tools", "curriculum", "knowledge"], [["learning", "Courses", "cap"], ["study", "Flashcards", "layers"], ["revise", "Revise", "checklist"], ["progress", "Progress", "trend"]]],
  wallet: [["wallet", "exchange", "print", "chapter"], [["wallet", "Profile", "star"], ["chapter", "Chapter", "book"], ["exchange", "Exchange", "share"], ["print", "Print", "upload"]]],
  qualifications: [["qualifications", "bring"], [["qualifications", "Record", "badge"], ["bring", "Bring in", "upload"], ["plan", "Dates", "calendar"], ["chapter", "Chapter", "book"]]],
  habits: [["habits"], [["habits", "Today", "check"], ["plan", "Week", "calendar"], ["progress", "Progress", "trend"], ["goals", "Goals", "route"]]],
  life_admin: [["admin"], [["admin", "Tasks", "checklist"], ["plan", "Calendar", "calendar"], ["lifetasks", "Big things", "home"], ["lifeshared", "Household", "people"]]],
  wellbeing: [["wellbeing"], [["wellbeing", "Check in", "sun"], ["recovery", "Recovery", "heart"], ["journal", "Journal", "feather"], ["focus", "Focus", "clock"]]],
  career: [["career"], [["career", "Career", "briefcase"], ["qualifications", "Record", "badge"], ["chapter", "Chapter", "book"], ["goals", "Path", "route"]]],
};
/** The card whose screens include this route, or null. The first card listing it wins, so a shared button lands where its card is. */
export const cardOf = (route) => Object.entries(CARD_BARS).find(([, [routes]]) => routes.includes(route))?.[0] || null;

const MARK = '<svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true"><defs><linearGradient id="cbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4641ff"/><stop offset=".35" stop-color="#f055dd"/><stop offset=".7" stop-color="#ff5600"/><stop offset="1" stop-color="#ffc002"/></linearGradient></defs><path d="M22.9 10.9A8.6 8.6 0 1 0 24.6 16H16.4" fill="none" stroke="url(#cbg)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const glButtonHtml = () => `<a class="cbar-gl" href="#/cards" aria-label="Gradify: back to your cards">${MARK}</a>`;

export function cardBarHtml(card, route, icon) {
  const spec = CARD_BARS[card]; if (!spec) return "";
  return `<nav class="cbar" aria-label="${card.replace("_", " ")}"><div class="cbar-pill">${spec[1].map(([r, label, ic]) => `<a class="cbar-tab ${r === route ? "on" : ""}" href="#/${r}" ${r === route ? 'aria-current="page"' : ""}>${icon(ic) || ""}<span>${label}</span></a>`).join("")}</div>${glButtonHtml()}</nav>`;
}

/** Called by the router for every screen: draws the bar when the route belongs to a card, removes it otherwise. */
export function syncCardBar(route, icon) {
  document.querySelector(".cbar")?.remove();
  const card = cardOf(route), root = document.documentElement;
  root.classList.toggle("card-route", Boolean(card));
  if (card) document.body.insertAdjacentHTML("beforeend", cardBarHtml(card, route, icon));
}
