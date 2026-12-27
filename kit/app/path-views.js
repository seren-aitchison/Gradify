// Study path (#/path, #/path/<deck id>): the decks as tracks, and a deck's topics on one vertical rail, filtered by
// state. A topic opens in place (one at a time) with what to do there. "Upcoming" marks what comes later; every topic
// opens. Built from the learner's own cards (kit/learning/pathmap.js).
import { pill, ringHtml } from "./today-focus.js";
import { esc } from "../core/text.js";
import { wireChipbar } from "../ui/disclosure.js";
import { roadStops, roadHtml, wireRoad, CHEST_XP } from "./path-road.js";
import { icon } from "../core/icons.js";
import { toast } from "../ui/feedback.js";
import { topicProfiles } from "../learning/mastery.js";
import { nodesOf, tracksOf } from "../learning/pathmap.js";
import { LEVELS } from "../learning/mastery.js";

const head = (kicker, title, back, ic) => `<header class="sup-head">${back ? `<a class="sup-back" href="${back}" aria-label="Back">${icon("x")}</a>` : ""}<span class="kicker">${icon(ic)}${esc(kicker)}</span><h1 id="pm-h">${esc(title)}</h1></header>`;

const VIEW_KEY = "gradify.pathview";
export async function renderPath(view, ctx, arg) {
  const { store } = ctx;
  const [cards, reviews, docs, profile, acts] = await Promise.all([store.listCards(), store.listReviews(400).catch(() => []), store.listDocuments(), store.getProfile?.().catch(() => null), store.listActivity?.(3650).catch(() => [])]);
  const profiles = topicProfiles(cards.filter((c) => !c.suspended), reviews, { examDate: profile?.exam_date || null });
  const tracks = tracksOf(profiles, cards, docs);
  const id = arg && docs.some((d) => d.id === arg) ? arg : tracks[0]?.id || null;
  if (!id) {
    view.innerHTML = `<section class="sup pm lg-page" aria-labelledby="pm-h">${head("Path", "Your road", null, "route")}<p class="sub">Add notes to build it.</p>
      <p class="pm-links"><a class="btn btn-primary pp-btn" href="#/new">${icon("upload")}Add notes</a> <a class="btn btn-ghost pp-btn" href="#/learning">${icon("cap")}Courses</a></p></section>`;
    return;
  }
  const doc = docs.find((d) => d.id === id), n = nodesOf(profiles, cards, id);
  const byKey = new Map(profiles.map((p) => [p.key, p]));
  const road = roadStops(n.nodes, byKey, new Set((acts || []).map((a) => a.kind)), id);
  let list = false; try { list = localStorage.getItem(VIEW_KEY) === "list"; } catch { /* road */ }
  view.innerHTML = `<section class="sup pm pm-deck" aria-labelledby="pm-h">
    <header class="pm-top">${tracks.length > 1 ? `<h1 id="pm-h" class="sr-only">${esc(doc.title)}</h1><select class="pm-switch" aria-label="Choose a path">${tracks.map((t) => `<option value="${esc(t.id)}"${t.id === id ? " selected" : ""}>${esc(t.title)}</option>`).join("")}</select>` : `<h1 id="pm-h">${esc(doc.title)}</h1>`}
      <span class="pm-score" aria-label="${n.done} of ${n.total} topics done" role="img"><span class="pm-ring">${ringHtml(n.total ? n.done / n.total : 0)}</span><span class="pm-ratio" aria-hidden="true">${n.done} / ${n.total}</span></span></header>
    <div class="pm-tools"><a class="pm-tool" href="#/learning">${icon("cap")}<span>Courses</span></a><button type="button" class="pm-tool" data-view>${icon(list ? "route" : "checklist")}<span>${list ? "Road" : "List"}</span></button></div>
    ${!n.total ? `<article class="panel glass"><p>This deck has no cards yet.</p></article>` : list
      ? `<div class="chipbar" role="group" aria-label="Show topics">${FILTERS.map(([k, label], i) => `<button type="button" data-show="${k}" aria-pressed="${!i}">${label}</button>`).join("")}</div>
    <ol class="pm-rail">${n.nodes.map((nd, i) => nodeHtml(nd, i, byKey.get(nd.key), id)).join("")}</ol>
    <p class="pm-none sub" role="status" hidden></p>`
      : roadHtml(road)}</section>`;
  view.querySelector(".pm-switch")?.addEventListener("change", (e) => { location.hash = `#/path/${e.target.value}`; });
  view.querySelector("[data-view]").addEventListener("click", () => { try { localStorage.setItem(VIEW_KEY, list ? "road" : "list"); } catch { /* this visit */ } renderPath(view, ctx, id); });
  if (n.total && !list) wireRoad(view.querySelector(".pm-deck"), road, { docId: id, onClaim: async (stop) => {
    // logged once: the kind names the chest, and the account keeps one of each (supabase game rewards index)
    await store.logActivity({ site: profile?.site || "Gradify", kind: stop.chest, xp: CHEST_XP }).then(() => toast(`+${CHEST_XP} XP`)).catch(() => toast("Couldn't open it. Try again."));
    renderPath(view, ctx, id);
  } });
  wireRail(view.querySelector(".pm-rail"));
  wireFilter(view.querySelector(".pm-deck"));
}

const FILTERS = [["all", "All"], ["active", "Active"], ["completed", "Completed"], ["upcoming", "Upcoming"]];
const GROUP = { done: "completed", current: "active", next: "upcoming" };
const STATE_WORDS = { done: "done", current: "in progress", next: "upcoming" };
/** one topic: its mark, title and figures, and where it stands; opened, what to do there */
export function nodeHtml(nd, i, p, docId) {
  const open = nd.state === "current", key = encodeURIComponent(nd.key), pid = `pm-n${i}`;
  const seen = p?.lastSeen ? new Date(p.lastSeen).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "Not yet";
  const tag = nd.state === "done" ? (p?.due > 0 ? "review" : "done") : nd.state === "current" ? "progress" : p?.due > 0 ? "due" : "upcoming";
  const mark = nd.state === "done" ? icon("check") : nd.state === "current" ? ringHtml(nd.pct / 100) : "";
  return `<li class="pm-node pm-is-${nd.state}" data-group="${GROUP[nd.state]}">
    <button type="button" class="pm-head" aria-expanded="${open}" aria-controls="${pid}"><span class="pm-ic" aria-hidden="true">${icon("layers")}</span><span class="pm-txt"><span class="pm-t">${esc(nd.topic)}<span class="sr-only">, ${STATE_WORDS[nd.state]}</span></span><span class="pm-sub"><span>${nd.cards} ${nd.cards === 1 ? "card" : "cards"} · ${nd.pct}%</span>${pill(tag)}</span></span><span class="pm-mark" aria-hidden="true">${mark}</span></button>
    <div class="pm-body" id="${pid}"><div class="pm-inner">
      <div class="pm-acts"><a class="btn btn-primary pp-btn" href="#/topic/${key}">Continue</a><a class="pm-link" href="#/study/t:${key}">Drill</a><a class="pm-link" href="#/sheet/${encodeURIComponent(docId)}">Notes</a></div>
      <details class="pm-more"><summary>Details</summary><dl><div><dt>Mastery</dt><dd>${nd.pct}%</dd></div><div><dt>Level</dt><dd>${esc(LEVELS[p?.level]?.label || "Not started")}</dd></div><div><dt>Last practised</dt><dd>${seen}</dd></div></dl></details>
    </div></div></li>`;
}
function wireFilter(root) {
  wireChipbar(root?.querySelector(".chipbar"), (show, label) => {
    let shown = 0;
    root.querySelectorAll(".pm-node").forEach((li) => { li.hidden = show !== "all" && li.dataset.group !== show; shown += !li.hidden; });
    const none = root.querySelector(".pm-none"); none.hidden = shown > 0; none.textContent = shown ? "" : `No ${label.toLowerCase()} topics here.`;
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
