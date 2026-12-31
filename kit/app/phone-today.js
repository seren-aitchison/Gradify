// Today's top on the phone shell (docs/PHONE-SHELL.md): the date with the level ring, three numbers, the one thing to do
// next, this week, and today's schedule. Built from what renderToday has already worked out; it reads and writes nothing.
// Everything below it on Today (the daily loop, the plan, widgets) is the existing Today.
import { esc } from "../core/text.js";
import { toolArt } from "./tool-art.js";

const DAY = 864e5;
const key = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Days with any study out of the last n (today included), and the last 7 as [label, studied]. */
export function weekOf(byDay = {}, now = Date.now(), n = 14) {
  const days = Array.from({ length: n }, (_, i) => now - (n - 1 - i) * DAY);
  return { of: n, studied: days.filter((t) => byDay[key(t)]).length, last7: days.slice(-7).map((t) => [new Date(t).toLocaleDateString("en-GB", { weekday: "narrow" }), Boolean(byDay[key(t)])]) };
}

/**
 * @param {{ now?: number, lv: number, into: number, need: number, due: number, topics?: {level:string}[], byDay?: object,
 *   next: { t: string, d: string, href: string, cta: string }, nextRaw?: boolean, blocks?: { title: string, start_min: number, done?: boolean, auto?: boolean }[] }} o
 * art: the page's own illustration (heroArt), drawn by kit/ui/art.js. next.t and next.d are already escaped by the caller (renderToday builds them with esc).
 */
export function phoneTodayHtml(o) {
  const now = o.now ?? Date.now(), topics = o.topics || [], mastered = topics.filter((t) => t.level === "mastered").length, wk = weekOf(o.byDay, now);
  const d = new Date(now), pct = o.need ? Math.max(0, Math.min(100, Math.round((o.into / o.need) * 100))) : 0;
  const blocks = (o.blocks || []).slice().sort((a, b) => a.start_min - b.start_min);
  return `<div class="pt-top">
    <div class="pt-date"><h1 class="ph-title">${d.getDate()} ${d.toLocaleDateString("en-GB", { month: "short" })} <small>${d.toLocaleDateString("en-GB", { weekday: "long" })}</small></h1>
      <span class="pt-lv" style="--p:${pct}" role="img" aria-label="Level ${o.lv}, ${pct}% to the next"><b>Level ${o.lv}</b><i></i></span>
      ${o.art || ""}</div>
    <div class="ph-stats pt-stats"><div class="ph-stat">${toolArt("cards")}<b>${o.due}</b><span>Cards due</span></div><div class="ph-stat">${toolArt("progress")}<b>${mastered} / ${topics.length}</b><span>Mastered</span></div><div class="ph-stat">${toolArt("calendar")}<b>${wk.studied}</b><span>Days of ${wk.of}</span></div></div>
    <div class="ph-sec pt-next"><i class="pt-art" aria-hidden="true">${toolArt(o.due ? "cards" : "upload")}</i><span class="pt-badge">${o.due ? "Due" : "Next"}</span><h2>${o.next.t}</h2><p>${o.next.d}</p><a class="btn btn-primary ph-cta" href="${esc(o.next.href)}">${esc(o.next.cta)}</a></div>
    <nav class="mini-folders pt-jump" aria-label="Jump in">${[["Flashcards", "#/study", "cards", "#2c3454"], ["Exam papers", "#/papers", "papers", "#5d2e3a"], ["Subjects", "#/subjects", "folders", "#2e4841"]].map(([n, h, a, c]) => `<a href="${h}" style="--c:${c}"><i aria-hidden="true">${toolArt(a)}</i><b>${n}</b></a>`).join("")}</nav>
  </div>
  <div class="pt-more">
    <details class="ph-sec pt-week" open><summary>This week <span>${wk.last7.filter((x) => x[1]).length} / 7 d</span></summary><p class="pt-days">${wk.last7.map(([l, on]) => `<span class="${on ? "on" : ""}" title="${on ? "Studied" : "No study"}">${l}</span>`).join("")}</p></details>
    <div class="ph-sec pt-sched"><h2>Schedule</h2>${blocks.length ? `<ul>${blocks.map((b) => `<li class="${b.done ? "done" : ""}"><span>${esc(b.title)}</span><time>${hhmm(b.start_min)}</time></li>`).join("")}</ul>` : `<p class="ph-note">Nothing planned today.</p>`}</div>
  </div>`;
}
