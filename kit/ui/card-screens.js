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
