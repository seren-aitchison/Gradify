// Me (#/@me): who you are here, three figures, your milestones, where the proof is, and your account. There is no
// leaderboard: nobody is ranked against anyone.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { topicProfiles } from "../learning/mastery.js";
import { CAREER_LIVE, EMPLOYER_FLOW_LIVE } from "../cards/career/flags.js";
import { wireAccordion } from "../ui/disclosure.js";
import { recentDays, dotStripHtml } from "./today-focus.js";
import { dayKey } from "../learning/insights.js";

const row = (href, label, sub, ic) => `<a class="hub-row" href="${href}">${icon(ic)}<span><b>${label}</b><small>${sub}</small></span></a>`;
const folder = (id, title, body) => `<details class="hub-folder" data-acc="${id}"><summary>${title}</summary><div class="hub-rows">${body}</div></details>`;

// badges shown before "Show all": three rows on a phone, two on a wider screen
const firstRows = () => (globalThis.matchMedia?.("(min-width: 700px)").matches ? 8 : 9);
const count = (x) => (x >= 1000 ? `${x / 1000}k` : String(x));
/** one badge: earned ones are crisp and dated when the date is known; the rest sit back, with a lock and how far along */
export function badgeHtml(a) {
  const mark = a.of > 1 ? count(a.of) : icon(a.icon) || icon("award");
  const when = a.at ? new Date(a.at).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "Earned";
  const foot = a.done ? `<small>${when}</small>` : `<small class="me-lock">${icon("lock")}<span>${count(a.n)} / ${count(a.of)}</span></small><span class="me-bar" aria-hidden="true"><i style="width:${Math.round((100 * a.n) / a.of)}%"></i></span>`;
  return `<li class="me-badge ${a.done ? "is-earned" : "is-locked"}" title="${esc(a.d)}"><span class="me-mark" aria-hidden="true">${mark}</span><b>${esc(a.name)}</b><span class="sr-only">${esc(a.d)} ${a.done ? "Earned" : "Locked"}.</span>${foot}</li>`;
}
/** earned first, then whatever is closest */
export const byNearest = (list) => [...list].sort((a, b) => b.done - a.done || (a.done ? (b.at || 0) - (a.at || 0) : b.n / b.of - a.n / a.of));

function wireMilestones(root, list) {
  if (!root) return;
  const grid = root.querySelector(".me-grid"), more = root.querySelector(".me-more"), none = root.querySelector(".me-none");
  let show = "all", open = false;
  const FIRST = firstRows();
  const paint = () => {
    const rows = list.filter((a) => show === "all" || a.done);
    grid.innerHTML = rows.slice(0, open ? rows.length : FIRST).map(badgeHtml).join("");
    none.hidden = rows.length > 0;
    more.hidden = rows.length <= FIRST;
    more.textContent = open ? "Show fewer" : `Show all ${rows.length}`;
    more.setAttribute("aria-expanded", String(open));
  };
  root.querySelector(".me-seg").addEventListener("click", (e) => {
    const b = e.target.closest("[data-show]"); if (!b) return;
    show = b.dataset.show; open = false;
    root.querySelectorAll("[data-show]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    paint();
  });
  more.addEventListener("click", () => { open = !open; paint(); });
  paint();
}

export async function renderMe(view, ctx) {
  const { store } = ctx;
  const [cards, reviews, acts, profile, list] = await Promise.all([store.listCards(), store.listReviews(400).catch(() => []), store.listActivity(400).catch(() => []),
    store.getProfile?.().catch(() => null), import("../game/journey.js").then((j) => j.milestones({ store })).then(byNearest).catch(() => [])]);
  const name = String(profile?.display_name || "").trim();
  const week = reviews.filter((r) => Date.now() - Date.parse(r.reviewed_at) < 7 * 864e5).length;
  const earned = list.filter((a) => a.done).length;
  const byDay = {};
  for (const a of acts) { const k = dayKey(a.at); byDay[k] = (byDay[k] || 0) + 1; }
  const topics = topicProfiles(cards.filter((c) => !c.suspended), reviews);
  const n = topics.reduce((a, t) => a + t.cards, 0), share = n ? Math.round((topics.reduce((a, t) => a + t.mastery * t.cards, 0) / n) * 100) : 0;
  const mastered = topics.filter((t) => t.level === "mastered").length;
  // switched-off features are named as what they are, never shown as buttons that go nowhere
  const off = [!CAREER_LIVE && "Career card", !EMPLOYER_FLOW_LIVE && "Sharing skills with employers"].filter(Boolean);
  view.innerHTML = `<section class="sup hub lg-page" aria-labelledby="me-h">
    <header class="me-head"><span class="me-av" aria-hidden="true">${name ? esc(name[0].toUpperCase()) : icon("people")}</span><div><h1 id="me-h">${esc(name || "Your progress")}</h1><a href="#/id">Gradify ID<span aria-hidden="true"> ›</span></a></div></header>
    <dl class="hub-stats"><div><dt>Mastery</dt><dd>${n ? `${share}%` : "–"}<small>${n ? `of ${n} ${n === 1 ? "card" : "cards"}` : "no cards yet"}</small></dd></div><div><dt>Topics</dt><dd>${mastered} / ${topics.length}<small>mastered</small></dd></div><div><dt>Answers</dt><dd>${reviews.length}<small>${week} this week</small></dd></div></dl>
    <section class="me-mile" aria-labelledby="me-mile-h">
      ${list.length ? `<header><div><h2 id="me-mile-h">Milestones</h2><p>${earned} of ${list.length} earned</p></div><div class="me-seg" role="group" aria-label="Show milestones"><button type="button" data-show="earned" aria-pressed="false">Earned</button><button type="button" data-show="all" aria-pressed="true">All</button></div></header>
      <ul class="me-grid"></ul>
      <p class="sub me-none" hidden>Nothing earned yet. The closest ones are under All.</p>
      <button type="button" class="me-more" hidden></button>` : `<header><div><h2 id="me-mile-h">Last 14 days</h2></div></header>`}
      ${dotStripHtml(recentDays(byDay, reviews))}
    </section>
    <div class="hub-rows">${row("#/progress", "Progress", "Your year and every topic", "trend")}${row("#/wallet", "Evidence wallet", "What you've earned, to check or share", "lock")}${row("#/account", "Settings", "Sign in, sync, plan and data", "cog")}</div>
    ${folder("proof", "Evidence &amp; exports", row("#/qualifications", "Qualifications", "Your record, in one place", "cap") + row("#/bring", "Bring a credential", "Add one you already hold", "upload") + row("#/pass", "Offline pass", "Show a signed credential with no internet", "shield") + row("#/grades", "Grade tracker", "Current against goal", "star"))}
    ${folder("more", "Insights and history", row("#/insights", "Insights", "XP and plan blocks over time", "trend") + row("#/rank", "Rank and skills", "With the breakdown", "trophy") + row("#/history", "History", "Where you've been", "clock") + row("#/life", "Gradify Life", "Tasks, focus and the rest of your week", "sparkles"))}
    ${folder("account", "Account &amp; sync", `<button type="button" class="hub-row" data-reading>${icon("book")}<span><b>Display and reading</b><small>Theme, text and motion</small></span></button>` + row("#/prefs", "Study preferences", "How much, and which days", "clock") + row("/privacy.html", "Privacy", "What Gradify keeps, and your choices", "shield") + row("/terms.html", "Terms", "The terms of use", "checklist"))}
    ${off.length ? folder("soon", "Not switched on yet", off.map((x) => `<p class="hub-off"><b>${esc(x)}</b><small>Built, but not available. There's nothing to open yet.</small></p>`).join("")) : ""}
  </section>`;
  // the reading panel's own button is out of the phone's top bar; this is the way to it there
  view.querySelector("[data-reading]")?.addEventListener("click", (e) => { e.stopPropagation(); document.querySelector(".access-btn")?.click(); });
  wireAccordion(view.querySelector(".hub"), { key: "meFolders" });
  wireMilestones(list.length ? view.querySelector(".me-mile") : null, list);
}
