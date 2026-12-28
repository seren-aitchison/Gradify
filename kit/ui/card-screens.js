import { art, artFor } from "./art.js";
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
  habits: ["done", "Small things, ticked at your own pace."], "habits?s=week": ["progress", "Your week fills in as you tick things off."], "habits?s=list": ["modules", "Your list, your rules."],
  admin: ["plan", "One thing at a time. Done tasks disappear."], "admin?s=cal": ["plan", "Dated tasks gather here."], "admin?s=big": ["path", "Big events become a short, dated list."], "admin?s=household": ["modules", "Share a list with the people you live with."],
  wellbeing: ["brain", "No score. Just a check in."], "wellbeing?s=sounds": ["music", "Made on your device as you listen."], "wellbeing?s=alter": ["tutor", "Be as you are today."],
  wallet: ["progress", "Everything here is worked out from what you've done."], "wallet?s=evidence": ["done", "Every item says how it was proven."], "wallet?s=seasons": ["path", "Focus for a stretch, then rest."], "wallet?s=sharing": ["upload", "Nothing is shared unless you make a link."],
  qualifications: ["book", "Your record, kept in one place."], bring: ["upload", "Bring in a credential and it joins your record."], plan: ["plan", "Plan a little, then begin."], chapter: ["book", "Your year, one page at a time."],
  learning: ["course", "Courses you start show up here."], study: ["cards", "Flashcards from your own notes."], revise: ["target", "The most useful things first."], progress: ["progress", "Your progress builds here."],
  journal: ["feather", "Private. Never shared."], focus: ["target", "One thing in focus."], goals: ["path", "Goals that update themselves."], career: ["course", "The next move, when you are ready."],
  fitness: ["sport", "Train, eat, recover."], training: ["sport", "Log a set and it all counts."], nutrition: ["ecology", "Food and water, no judgement."], coach: ["tutor", "Ask about your own training."], timer: ["sport", "Rest well between sets."], history: ["sport", "Your workouts collect here."],
};
export function fillCardGap(host, key, { reserve = 110, viewport = true } = {}) {
  if (!host) return;
  host.querySelector(":scope > .cb-gap")?.remove();
  requestAnimationFrame(() => {
    const last = [...host.children].filter((e) => e.offsetParent !== null && !e.classList.contains("cb-gap")).pop(); if (!last) return;
    const bottom = last.getBoundingClientRect().bottom, room = viewport ? innerHeight - reserve : host.getBoundingClientRect().bottom - reserve;
    const gap = room - bottom;
    if (gap < 140) return;
    const [name, line] = GAP[key] || GAP[key.split("?")[0]] || ["lesson", "Nothing more here for now."];
    host.insertAdjacentHTML("beforeend", `<div class="cb-gap" style="min-height:${Math.floor(gap - 24)}px;--gh:${Math.floor(Math.min(gap - 70, 190))}px">${art(name)}<p>${line}</p></div>`);
  });
}

// Small drawings dotted about: beside a panel's heading (left), tucked into its first line (right), above it (up) or below
// it (down), each picked from the words next to it. Calm and decorative; at most six a screen, and none on short panels.
const DEFAULT_ART = { habits: "done", life_admin: "plan", wellbeing: "brain", wallet: "progress", qualifications: "book", learn: "course", career: "business", fitness: "sport" };
const SPREAD = { fitness: ["target", "cards", "plan", "progress", "sport"], habits: ["done", "plan", "progress"], wellbeing: ["brain", "music", "tutor"], wallet: ["progress", "path", "upload"] };
export function decorateCard(host) {
  if (!host) return;
  const card = document.documentElement.dataset.card || "fitness", slots = ["l", "r", "u", "d"];
  let n = 0;
  const panels = [...host.querySelectorAll(".panel, .fp-card, .sup-card")].filter((e) => !e.parentElement.closest(".panel, .fp-card, .sup-card, .cb-gap") && !e.dataset.cb && !e.matches(".fp-brief, .fp-askbox") && e.offsetHeight > 96 && e.offsetParent !== null);
  for (const el of panels) {
    if (n >= (card === "fitness" ? 3 : 6)) break;
    const head = el.querySelector("h1, h2, h3"), text = `${head?.textContent || ""} ${el.querySelector("p")?.textContent || ""}`;
    const base = DEFAULT_ART[card] || "lesson", name = artFor(text, (SPREAD[card] || [base])[n % (SPREAD[card] || [base]).length]), svg = art(name), slot = slots[n % 4]; n++;
    el.dataset.cb = slot;
    const p = [...el.querySelectorAll("p")].find((x) => x.textContent.trim().length > 30);
    if (slot === "l" && head) head.insertAdjacentHTML("afterbegin", `<span class="cb-sp cb-l">${svg}</span>`);
    else if (slot === "r" && p) p.insertAdjacentHTML("afterbegin", `<span class="cb-sp cb-r">${svg}</span>`);
    else if (slot === "d") el.insertAdjacentHTML("beforeend", `<span class="cb-sp cb-d">${svg}</span>`);
    else el.insertAdjacentHTML("afterbegin", `<span class="cb-sp cb-u">${svg}</span>`);
  }
}
