// Study path (#/path, #/path/<deck id>): the decks as tracks, and a deck's topics as a winding trail with a Continue callout.
// One vertical rail; a node opens in place (one at a time) with what to do there. Built from the learner's own cards
// (kit/learning/pathmap.js).
import { pill } from "./today-focus.js";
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
      ${tracks.length ? tracks.map((t) => `<a class="panel glass pm-card" href="#/path/${esc(t.id)}"><div class="pm-row"><b>${esc(t.title)}</b><span class="pm-mono">${t.pct}%</span></div><div class="pm-bar" role="img" aria-label="${t.pct} percent"><i style="width:${t.pct}%"></i></div><div class="pm-row"><span class="pm-mono">Section</span><span class="pm-mono">${t.done}/${t.total}</span></div></a>`).join("") : `<article class="panel glass"><p>No tracks yet. Add notes and each deck becomes a track here.</p><p><a class="btn btn-primary pp-btn" href="#/new">Add notes</a></p></article>`}
      <p class="pm-links"><a class="btn btn-ghost pp-btn" href="#/learning">Courses</a> <a class="btn btn-ghost pp-btn" href="#/progress">Progress</a></p></section>`;
    return;
  }
  const doc = docs.find((d) => d.id === id), n = nodesOf(profiles, cards, id), share = n.total ? Math.round((n.done / n.total) * 100) : 0;
  const byKey = new Map(profiles.map((p) => [p.key, p]));
  view.innerHTML = `<section class="sup pm lg-page" aria-labelledby="pm-h">${head("Study path", doc.title, "#/path", "book")}
    <div class="pm-banner"><div><span class="pm-mono">${n.current >= 0 ? `Stage ${n.current + 1} of ${n.total}` : "All stages done"}</span><h2>${esc(n.current >= 0 ? n.nodes[n.current].topic : doc.title)}</h2></div><div class="pm-ring" style="--p:${share}"><span>${share}%</span></div></div>
    ${n.total ? `<ol class="pm-rail">${n.nodes.map((nd, i) => nodeHtml(nd, i, byKey.get(nd.key), id)).join("")}</ol>` : `<article class="panel glass"><p>This deck has no cards yet.</p></article>`}
    <p class="sub">Every stage opens whenever you like. Nothing is locked.</p></section>`;
  wireRail(view.querySelector(".pm-rail"));
}

const STATE_WORDS = { done: "done", current: "continue here", next: "next" };
/** one stage: its mark and title; opened, what to do there, with the numbers behind "Details" */
export function nodeHtml(nd, i, p, docId) {
  const open = nd.state === "current", key = encodeURIComponent(nd.key), pid = `pm-n${i}`;
  const seen = p?.lastSeen ? new Date(p.lastSeen).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "Not yet";
  return `<li class="pm-node pm-is-${nd.state}">
    <button type="button" class="pm-head" aria-expanded="${open}" aria-controls="${pid}"><span class="pm-dot" style="--p:${nd.pct}" aria-hidden="true">${nd.state === "done" ? icon("check") : nd.state === "current" ? icon("play") : i + 1}</span><span class="pm-t">${esc(nd.topic)}<span class="sr-only">, ${STATE_WORDS[nd.state]}</span></span>${pill(nd.state === "done" ? (p?.due > 0 ? "review" : "done") : nd.state === "current" ? "progress" : p?.due > 0 ? "due" : "")}</button>
    <div class="pm-body" id="${pid}"><div class="pm-inner">
      <div class="pm-acts"><a class="btn btn-primary pp-btn" href="#/study/t:${key}">Drill</a><a class="btn btn-ghost pp-btn" href="#/topic/${key}">Open topic</a><a class="btn btn-ghost pp-btn" href="#/sheet/${encodeURIComponent(docId)}">Study sheet</a></div>
      <details class="pm-more"><summary>Details</summary><dl><div><dt>Mastery</dt><dd>${nd.pct}%</dd></div><div><dt>Cards</dt><dd>${nd.cards}</dd></div><div><dt>Level</dt><dd>${esc(LEVELS[p?.level]?.label || "Not started")}</dd></div><div><dt>Last practised</dt><dd>${seen}</dd></div></dl></details>
    </div></div></li>`;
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
