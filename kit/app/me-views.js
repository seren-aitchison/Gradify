// Me (#/@me): what you've shown you know, where the proof is, and your account. A short summary first; everything else
// waits in folders.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { topicProfiles } from "../learning/mastery.js";
import { CAREER_LIVE, EMPLOYER_FLOW_LIVE } from "../cards/career/flags.js";
import { wireAccordion } from "../ui/disclosure.js";
import { recentDays, dotStripHtml } from "./today-focus.js";
import { dayKey } from "../learning/insights.js";

const row = (href, label, sub, ic) => `<a class="hub-row" href="${href}">${icon(ic)}<span><b>${label}</b><small>${sub}</small></span></a>`;
const folder = (id, title, body) => `<details class="hub-folder" data-acc="${id}"><summary>${title}</summary><div class="hub-rows">${body}</div></details>`;

export async function renderMe(view, ctx) {
  const { store } = ctx;
  const [cards, reviews, acts] = await Promise.all([store.listCards(), store.listReviews(400).catch(() => []), store.listActivity(400).catch(() => [])]);
  const byDay = {};
  for (const a of acts) { const k = dayKey(a.at); byDay[k] = (byDay[k] || 0) + 1; }
  const topics = topicProfiles(cards.filter((c) => !c.suspended), reviews);
  const n = topics.reduce((a, t) => a + t.cards, 0), share = n ? Math.round((topics.reduce((a, t) => a + t.mastery * t.cards, 0) / n) * 100) : 0;
  const mastered = topics.filter((t) => t.level === "mastered").length;
  // switched-off features are named as what they are, never shown as buttons that go nowhere
  const off = [!CAREER_LIVE && "Career card", !EMPLOYER_FLOW_LIVE && "Sharing skills with employers"].filter(Boolean);
  view.innerHTML = `<section class="sup hub lg-page" aria-labelledby="me-h">
    <header class="hub-head"><span class="kicker">${icon("cap")}Me</span><h1 id="me-h">Progress and proof</h1></header>
    <dl class="hub-stats"><div><dt>Mastery</dt><dd>${n ? `${share}%` : "–"}</dd></div><div><dt>Topics</dt><dd>${mastered} / ${topics.length}<small>mastered</small></dd></div><div><dt>Answers</dt><dd>${reviews.length}</dd></div></dl>
    ${dotStripHtml(recentDays(byDay, reviews))}
    <div class="hub-rows">${row("#/progress", "Progress", "Your year and every topic", "trend")}${row("#/wallet", "Evidence wallet", "What you've earned, to check or share", "lock")}${row("#/id", "Gradify ID", "Connect with people you choose", "people")}${row("#/account", "Settings", "Sign in, sync, plan and data", "cog")}</div>
    ${folder("proof", "Evidence and exports", row("#/qualifications", "Qualifications", "Your record, in one place", "cap") + row("#/bring", "Bring a credential", "Add one you already hold", "upload") + row("#/pass", "Offline pass", "Show a signed credential with no internet", "shield") + row("#/grades", "Grade tracker", "Current against goal", "star"))}
    ${folder("more", "Insights and history", row("#/insights", "Insights", "XP and plan blocks over time", "trend") + row("#/rank", "Rank and skills", "With the breakdown", "trophy") + row("#/history", "History", "Where you've been", "clock") + row("#/life", "Gradify Life", "Tasks, focus and the rest of your week", "sparkles"))}
    ${folder("account", "Account and sync", `<button type="button" class="hub-row" data-reading>${icon("book")}<span><b>Display and reading</b><small>Theme, text and motion</small></span></button>` + row("#/prefs", "Study preferences", "How much, and which days", "clock") + row("/privacy.html", "Privacy", "What Gradify keeps, and your choices", "shield") + row("/terms.html", "Terms", "The terms of use", "checklist"))}
    ${off.length ? folder("soon", "Not switched on yet", off.map((x) => `<p class="hub-off"><b>${esc(x)}</b><small>Built, but not available. There's nothing to open yet.</small></p>`).join("")) : ""}
  </section>`;
  // the reading panel's own button is out of the phone's top bar; this is the way to it there
  view.querySelector("[data-reading]")?.addEventListener("click", (e) => { e.stopPropagation(); document.querySelector(".access-btn")?.click(); });
  wireAccordion(view.querySelector(".hub"), { key: "meFolders" });
}
