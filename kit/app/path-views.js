// Study path (#/path, #/path/<deck id>): the decks as tracks, and a deck's topics on one vertical rail, filtered by
// state. A topic opens in place (one at a time) with what to do there. "Locked" marks what comes later; every topic
// still opens. Built from the learner's own cards (kit/learning/pathmap.js).
import { pill, ringHtml } from "./today-focus.js";
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { topicProfiles } from "../learning/mastery.js";
import { nodesOf, tracksOf } from "../learning/pathmap.js";
import { LEVELS } from "../learning/mastery.js";

const head = (kicker, title, back, ic) => `<header class="sup-head">${back ? `<a class="sup-back" href="${back}" aria-label="Back">${icon("x")}</a>` : ""}<span class="kicker">${icon(ic)}${esc(kicker)}</span><h1 id="pm-h">${esc(title)}</h1></header>`;

export async function renderPath(view, ctx, arg) {
  const { store } = ctx;
  const [cards, reviews, docs, profile] = await Promise.all([store.listCards(), store.listReviews(400).catch(() => []), store.listDocuments(), store.getProfile?.().catch(() => null)]);
  const profiles = topicProfiles(cards.filter((c) => !c.suspended), reviews, { examDate: profile?.exam_date || null });
  const id = arg && docs.some((d) => d.id === arg) ? arg : null, tracks = tracksOf(profiles, cards, docs);
  if (!id) {
    view.innerHTML = `<section class="sup pm lg-page" aria-labelledby="pm-h">${head("Path", "Your mastery spine", null, "route")}
      ${tracks.length ? `<div class="pm-tracks">${tracks.map((t) => `<a class="pm-card" href="#/path/${esc(t.id)}"><span class="pm-ic" aria-hidden="true">${icon("book")}</span><span class="pm-txt"><b class="pm-t">${esc(t.title)}</b><span class="pm-sub"><span>${t.done} / ${t.total} topics · ${t.pct}%</span></span></span><span class="pm-mark" aria-hidden="true">${ringHtml(t.total ? t.done / t.total : 0)}</span></a>`).join("")}</div>` : `<article class="panel glass"><p>No tracks yet. Add notes and each deck becomes a track here.</p><p><a class="btn btn-primary pp-btn" href="#/new">Add notes</a></p></article>`}
      <p class="pm-links"><a class="btn btn-ghost pp-btn" href="#/learning">Courses</a> <a class="btn btn-ghost pp-btn" href="#/progress">Progress</a></p></section>`;
    return;
  }
  const doc = docs.find((d) => d.id === id), n = nodesOf(profiles, cards, id);
  const byKey = new Map(profiles.map((p) => [p.key, p]));
  view.innerHTML = `<section class="sup pm pm-deck" aria-labelledby="pm-h">
    <header class="pm-top"><a class="pm-back" href="#/path" aria-label="Back to all paths">${icon("left")}</a><h1 id="pm-h">${esc(doc.title)}</h1>
      <span class="pm-score" aria-label="${n.done} of ${n.total} topics done" role="img"><span class="pm-ring">${ringHtml(n.total ? n.done / n.total : 0)}</span><span class="pm-ratio" aria-hidden="true">${n.done} / ${n.total}</span></span></header>
    ${n.total ? `<div class="pm-filter" role="group" aria-label="Show topics">${FILTERS.map(([k, label], i) => `<button type="button" data-show="${k}" aria-pressed="${!i}">${label}</button>`).join("")}</div>
    <ol class="pm-rail">${n.nodes.map((nd, i) => nodeHtml(nd, i, byKey.get(nd.key), id)).join("")}</ol>
    <p class="pm-none sub" role="status" hidden></p>` : `<article class="panel glass"><p>This deck has no cards yet.</p></article>`}</section>`;
  wireRail(view.querySelector(".pm-rail"));
  wireFilter(view.querySelector(".pm-deck"));
}

const FILTERS = [["all", "All"], ["active", "Active"], ["completed", "Completed"], ["locked", "Locked"]];
const GROUP = { done: "completed", current: "active", next: "locked" };
const STATE_WORDS = { done: "done", current: "in progress", next: "upcoming" };
/** one topic: its mark, title and figures, and where it stands; opened, what to do there */
export function nodeHtml(nd, i, p, docId) {
  const open = nd.state === "current", key = encodeURIComponent(nd.key), pid = `pm-n${i}`;
  const seen = p?.lastSeen ? new Date(p.lastSeen).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "Not yet";
  const tag = nd.state === "done" ? (p?.due > 0 ? "review" : "done") : nd.state === "current" ? "progress" : p?.due > 0 ? "due" : "locked";
  const mark = nd.state === "done" ? icon("check") : nd.state === "current" ? ringHtml(nd.pct / 100) : icon("lock");
  return `<li class="pm-node pm-is-${nd.state}" data-group="${GROUP[nd.state]}">
    <button type="button" class="pm-head" aria-expanded="${open}" aria-controls="${pid}"><span class="pm-ic" aria-hidden="true">${icon("layers")}</span><span class="pm-txt"><span class="pm-t">${esc(nd.topic)}<span class="sr-only">, ${STATE_WORDS[nd.state]}</span></span><span class="pm-sub"><span>${nd.cards} ${nd.cards === 1 ? "card" : "cards"} · ${nd.pct}%</span>${pill(tag)}</span></span><span class="pm-mark" aria-hidden="true">${mark}</span></button>
    <div class="pm-body" id="${pid}"><div class="pm-inner">
      <div class="pm-acts"><a class="btn btn-primary pp-btn" href="#/topic/${key}">Continue</a><a class="pm-link" href="#/study/t:${key}">Drill</a><a class="pm-link" href="#/sheet/${encodeURIComponent(docId)}">Notes</a></div>
      <details class="pm-more"><summary>Details</summary><dl><div><dt>Mastery</dt><dd>${nd.pct}%</dd></div><div><dt>Level</dt><dd>${esc(LEVELS[p?.level]?.label || "Not started")}</dd></div><div><dt>Last practised</dt><dd>${seen}</dd></div></dl></details>
    </div></div></li>`;
}
function wireFilter(root) {
  const bar = root?.querySelector(".pm-filter"); if (!bar) return;
  // the fade says there's more to scroll to, so it's only there when there is
  const fade = () => bar.classList.toggle("more", bar.scrollWidth - bar.clientWidth - bar.scrollLeft > 4);
  bar.addEventListener("scroll", fade, { passive: true }); fade();
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("[data-show]"); if (!b) return;
    bar.querySelectorAll("[data-show]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    let shown = 0;
    root.querySelectorAll(".pm-node").forEach((li) => { li.hidden = b.dataset.show !== "all" && li.dataset.group !== b.dataset.show; shown += !li.hidden; });
    const none = root.querySelector(".pm-none"); none.hidden = shown > 0; none.textContent = shown ? "" : `No ${b.textContent.toLowerCase()} topics here.`;
  });
}
// opening a stage shuts the one that was open, so the thumb never has to hunt for where it was
function wireRail(rail) {
  rail?.addEventListener("click", (e) => {
    const b = e.target.closest(".pm-head"); if (!b) return;
    const opening = b.getAttribute("aria-expanded") !== "true";
    rail.querySelectorAll(".pm-head").forEach((x) => x.setAttribute("aria-expanded", "false"));
    b.setAttribute("aria-expanded", String(opening));
  });
}
