// Exam days on a month grid: one month for each month with a paper, its days filled. Used on a subject's Papers tab
// (kit/app/subjects-views.js) and on the public subject pages (scripts/seo/ws5.mjs).
import { esc } from "../core/text.js";

const pad = (n) => String(n).padStart(2, "0");
/** `papers` is a list of [name, "YYYY-MM-DD"]. */
export function examCalendar(papers) {
  const on = new Map();
  for (const [name, date] of papers) on.set(date, [...(on.get(date) || []), name]);
  const months = [...new Set([...on.keys()].map((d) => d.slice(0, 7)))].sort();
  return `<div class="cal">${months.map((m) => {
    const [y, mo] = m.split("-").map(Number), first = (new Date(Date.UTC(y, mo - 1, 1)).getUTCDay() + 6) % 7, length = new Date(Date.UTC(y, mo, 0)).getUTCDate();
    const title = new Date(Date.UTC(y, mo - 1, 1)).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
    const days = Array.from({ length }, (_, i) => { const names = on.get(`${m}-${pad(i + 1)}`); return names ? `<li class="on" title="${esc(names.join(", "))}"><b>${i + 1}</b><span class="sr-only">: ${esc(names.join(", "))}</span></li>` : `<li>${i + 1}</li>`; });
    return `<section aria-label="${title}"><h3 class="cal-h">${title}</h3><p aria-hidden="true">${["M", "T", "W", "T", "F", "S", "S"].map((d) => `<span>${d}</span>`).join("")}</p><ol style="--first:${first + 1}">${days.join("")}</ol></section>`;
  }).join("")}</div>`;
}
