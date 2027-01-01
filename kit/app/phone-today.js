// Today's top on the phone shell (docs/PHONE-SHELL.md): the date with the level ring, three numbers, the one thing to do
// next, this week, and today's schedule. Built from what renderToday has already worked out; it reads and writes nothing.
// Everything below it on Today (the daily loop, the plan, widgets) is the existing Today.
import { esc } from "../core/text.js";
import { toolArt } from "./tool-art.js";
import { diagram } from "./subject-motifs.js";
import { topicArt, TOPIC_ART_KEYS } from "../ui/topic-art.js";

// every subject illustration the site has, and the course each one opens (none: the Subjects screen)
const SUBJECTS = [["biology", "Biology"], ["chemistry", "Chemistry"], ["physics", "Physics"], ["maths", "Maths"], ["psychology", "Psychology"], ["sociology", "Sociology"], ["history", "History"], ["literature", "Literature"], ["geography", "Geography"], ["law", "Law"], ["economics", "Economics"], ["business", "Business"], ["finance", "Finance"], ["computing", "Computing"], ["engineering", "Engineering"], ["design", "Design"], ["art", "Art"], ["music", "Music"], ["sport", "Sport"], ["health", "Health"], ["ecology", "Ecology"], ["spanish", "Spanish"], ["french", "French"], ["german", "German"]];
const plain = (k) => k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

const DAY = 864e5;
const key = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Days with any study out of the last n (today included), and the last 7 as [label, studied]. */
export function weekOf(byDay = {}, now = Date.now(), n = 14) {
  const days = Array.from({ length: n }, (_, i) => now - (n - 1 - i) * DAY);
  return { of: n, studied: days.filter((t) => byDay[key(t)]).length, last7: days.slice(-7).map((t) => [new Date(t).toLocaleDateString("en-GB", { weekday: "narrow" }), Boolean(byDay[key(t)])]) };
}

/**
 * @param {{ now?: number, lv: number, into: number, need: number, due: number, reviewed?: number, courses?: object, topics?: {level:string}[], byDay?: object,
 *   next: { t: string, d: string, href: string, cta: string }, nextRaw?: boolean, blocks?: { title: string, start_min: number, done?: boolean, auto?: boolean }[] }} o
 * art: the page's own illustration (heroArt), drawn by kit/ui/art.js. next.t and next.d are already escaped by the caller (renderToday builds them with esc).
 */
export function phoneTodayHtml(o) {
  const now = o.now ?? Date.now(), topics = o.topics || [], mastered = topics.filter((t) => t.level === "mastered").length, wk = weekOf(o.byDay, now);
  const hour = new Date(now).getHours(), pct = o.need ? Math.max(0, Math.min(100, Math.round((o.into / o.need) * 100))) : 0;
  const blocks = (o.blocks || []).slice().sort((a, b) => a.start_min - b.start_min);
  return `<div class="pt-top">
    <div class="pt-hero"><div><p>${hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"}</p><h1 class="ph-title">One topic at a time.</h1>
      <span class="pt-lv" style="--p:${pct}" role="img" aria-label="Level ${o.lv}, ${pct}% to the next"><b>Level ${o.lv}</b><i></i></span></div><span class="pt-sheets" aria-hidden="true"><i>${diagram("maths")}</i><i>${diagram("biology")}</i></span>${o.art || ""}</div>
    ${!(o.reviewed || mastered || wk.studied) ? `<a class="pt-ghost" href="#/lesson-today"><svg viewBox="0 0 120 32" aria-hidden="true"><path d="M2 28C22 28 28 18 44 20S70 8 86 12s22-8 32-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 6"/></svg><b>Your progress line starts with one card</b><span>Pick a topic ›</span></a>` : `<div class="ph-stats pt-stats">${[["reviews", "cards", o.reviewed || 0, "Done today"], ["mastery", "progress", mastered, mastered === 1 ? "Topic mastered" : "Topics mastered"], ["days", "calendar", wk.studied, `Days of ${wk.of}`]].map(([to, art, n, label]) => `<a class="ph-stat" href="#/stats/${to}">${toolArt(art)}<b>${n}</b><span>${label}</span><em aria-hidden="true">›</em></a>`).join("")}</div>`}
    <div class="ph-sec pt-next"><i class="pt-art" aria-hidden="true">${toolArt(o.due ? "cards" : "upload")}</i><span class="pt-badge">Next</span><h2>${o.next.t}</h2><p>${o.next.d}</p><a class="btn btn-primary ph-cta" href="${esc(o.next.href)}">${esc(o.next.cta)}</a></div>
    <nav class="mini-folders pt-jump" aria-label="Jump in">${[["Flashcards", "#/study", "cards", "#4f46e5"], ["Exam papers", "#/papers", "papers", "#db2777"], ["Subjects", "#/subjects", "folders", "#0f766e"]].map(([n, h, a, c]) => `<a href="${h}" style="--c:${c}"><i aria-hidden="true">${toolArt(a)}</i><b>${n}</b></a>`).join("")}</nav>
    <h2 class="pt-h">Explore subjects</h2>
    <nav class="pt-explore" aria-label="Explore subjects">${SUBJECTS.map(([k, n]) => `<a href="${esc(o.courses?.[k] || "#/subjects")}"><i aria-hidden="true">${diagram(k)}</i><b>${n}</b></a>`).join("")}</nav>
    <h2 class="pt-h">Science in pictures</h2>
    <nav class="pt-explore" aria-label="Science in pictures">${TOPIC_ART_KEYS.map((k) => `<a href="#/subjects"><i aria-hidden="true">${topicArt(k)}</i><b>${plain(k)}</b></a>`).join("")}</nav>
  </div>
  <div class="pt-more">
    <details class="ph-sec pt-week" open><summary>This week <span>${wk.last7.filter((x) => x[1]).length} / 7 d</span></summary><p class="pt-days">${wk.last7.map(([l, on]) => `<span class="${on ? "on" : ""}" title="${on ? "Studied" : "No study"}">${l}</span>`).join("")}</p></details>
    <div class="ph-sec pt-sched"><h2>Schedule</h2>${blocks.length ? `<ul>${blocks.map((b) => `<li class="${b.done ? "done" : ""}"><span>${esc(b.title)}</span><time>${hhmm(b.start_min)}</time></li>`).join("")}</ul>` : `<p class="ph-note">Nothing planned today.</p>`}</div>
  </div>`;
}
