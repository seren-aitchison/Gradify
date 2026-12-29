import { art } from "./art.js";
import { spots, artsFor } from "./spot.js";
// Screens inside a card (the card bar's buttons): the same page, showing only the part that screen is about.
// A route's own renderer calls screenParam() and then keepOnly(); nothing here touches data.
export const screenParam = () => new URLSearchParams(location.hash.split("?")[1] || "").get("s") || "";
/** Hide every direct child of `host` that `keep` does not match (a selector, or a function of the element). */
export function keepOnly(host, keep) {
  for (const el of [...host.children]) { const ok = typeof keep === "function" ? keep(el) : el.matches(keep); el.hidden = !ok; el.style.display = ok ? "" : "none"; }
}
/** The Habits week grid: one row per habit that is on, a column per day (oldest left), filled where it was done. */
export function weekGridHtml(rows, done, esc, now = Date.now()) {
  const days = Array.from({ length: 7 }, (_, i) => new Date(now - (6 - i) * 864e5));
  const k = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return `<div class="hab-week" role="table" aria-label="Habits this week"><div class="hw-row hw-head" role="row"><span></span>${days.map((d) => `<b role="columnheader">${"SMTWTFS"[d.getDay()]}</b>`).join("")}</div>
    ${rows.map((h) => `<div class="hw-row" role="row"><span class="hw-name" role="rowheader">${esc(h.label)}</span>${days.map((d) => `<i role="cell" class="${(done?.[k(d)] || []).includes(h.id) ? "on" : ""}" aria-label="${(done?.[k(d)] || []).includes(h.id) ? "Done" : "Not done"}"></i>`).join("")}</div>`).join("")}</div>`;
}

// Where a card screen is short, the empty stretch above the bar gets a quiet spot illustration (kit/ui/art.js) and a line.
// [illustration, line] per screen, keyed by "route" or "route?s=screen"; anything else gets the default.
const GAP = {
  habits: ["done", "streak", "Small things, ticked at your own pace."], "habits?s=week": ["progress", "search", "Your week fills in as you tick things off."], "habits?s=list": ["modules", "plan", "Your list, your rules."],
  admin: ["plan", "book", "One thing at a time. Done tasks disappear."], "admin?s=cal": ["plan", "bell", "Dated tasks gather here."], "admin?s=big": ["path", "plan", "Big events become a short, dated list."], "admin?s=household": ["people", "house", "Share a list with the people you live with."],
  wellbeing: ["sun", "moon", "No score. Just a check in."], "wellbeing?s=sounds": ["music", "drop", "Made on your device as you listen."], "wellbeing?s=alter": ["tutor", "brain", "Be as you are today."],
  wallet: ["progress", "search", "Everything here is worked out from what you've done."], "wallet?s=evidence": ["done", "streak", "Every item says how it was proven."], "wallet?s=seasons": ["path", "plan", "Focus for a stretch, then rest."], "wallet?s=sharing": ["people", "mail", "Nothing is shared unless you make a link."],
  qualifications: ["book", "lesson", "Your record, kept in one place."], bring: ["upload", "mail", "Bring in a credential and it joins your record."], plan: ["plan", "book", "Plan a little, then begin."], chapter: ["book", "journal", "Your year, one page at a time."],
  learning: ["course", "cards", "Courses you start show up here."], study: ["cards", "target", "Flashcards from your own notes."], revise: ["target", "progress", "The most useful things first."], progress: ["progress", "search", "Your progress builds here."],
  journal: ["book", "lesson", "Private. Never shared."], focus: ["target", "progress", "One thing in focus."], goals: ["path", "plan", "Goals that update themselves."], career: ["course", "cards", "The next move, when you are ready."],
  "ln-home": ["backpack", "teaching", "One class, three ways in."], "ln-student": ["backpack", "star", "Your points and work live here."], "ln-teacher": ["teaching", "people", "A class takes a minute to set up."], "ln-parent": ["house", "chat", "See how they're getting on."], "ln-revision": ["progress", "cards", "Every question you answer counts."],
  fitness: ["dumbbell", "sun", "Train, eat, recover."], training: ["dumbbell", "stopwatch", "Log a set and it all counts."], nutrition: ["bowl", "drop", "Food and water, no judgement."], coach: ["tutor", "brain", "Ask about your own training."], timer: ["stopwatch", "moon", "Rest well between sets."], history: ["sport", "search", "Your workouts collect here."],
};
export function fillCardGap(host, key, { reserve = 110, viewport = true } = {}) {
  if (!host) return;
  if (/flex|grid/.test(getComputedStyle(host).display)) host = host.closest("#view") || host; // never squeeze a row of the screen's own
  host.querySelector(":scope > .cb-gap")?.remove();
  requestAnimationFrame(() => {
    const last = [...host.children].filter((e) => e.offsetParent !== null && !e.classList.contains("cb-gap")).pop(); if (!last) return;
    const bottom = last.getBoundingClientRect().bottom, room = viewport ? innerHeight - reserve : host.getBoundingClientRect().bottom - reserve;
    const gap = room - bottom;
    if (gap < 140) return;
    const [a1, a2, line] = GAP[key] || GAP[key.split("?")[0]] || ["lesson", "search", "Nothing more here for now."], taken = new Set([...document.querySelectorAll(".cb-sp[data-art]")].map((e) => e.dataset.art)), name = taken.has(a1) ? a2 : a1;
    host.insertAdjacentHTML("beforeend", `<div class="cb-gap" style="min-height:${Math.floor(gap - 24)}px;--gh:${Math.floor(Math.min(gap - 70, 190))}px">${art(name)}<p>${line}</p></div>`);
  });
}

// Small drawings dotted about every screen (kit/ui/spot.js picks each from the words beside it). A card's own screens fall
// back to a drawing of that card only where the words give none.
const POOL = { habits: ["streak", "done"], life_admin: ["plan"], wellbeing: ["sun", "brain"], wallet: ["shield"], qualifications: ["book"], learn: ["course"], career: ["business"], fitness: ["dumbbell"] };
export function decorateCard(host, route = "") {
  if (!host) return 0;
  const card = document.documentElement.classList.contains("card-route") ? document.documentElement.dataset.card : "";
  // a screen's title block is a <header>, which spots() leaves alone: it gets its own drawing, picked from its words
  const head = host.querySelector(".sup-head");
  if (head && !head.querySelector(".g-art")) head.insertAdjacentHTML("afterbegin", `<span class="cb-sp sup-art" aria-hidden="true">${art(artsFor(head.querySelector("h1")?.textContent)[0] || artsFor(head.textContent)[0] || "lesson")}</span>`);
  return spots(host, { max: card ? 12 : 18, pool: POOL[card] || [] });
}
