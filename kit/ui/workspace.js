// Study workspace tabs: the few things a learner is working between, a lesson, their notes, their plan, a question
// set, their flashcards, kept as tabs, each remembering exactly where they were (the place and the scroll), so
// switching between them loses nothing.
//
// Not browser tabs: one tab per kind of work in each place ("the lesson I'm on in Biology", "my notes", "my plan").
// Moving to the next lesson in Biology moves that tab along with you rather than opening another. Opening one of
// these kinds of place opens its tab; × closes it; at most six, the longest unused going first. The strip shows
// once there are two. Shared by the study app (kit/app/app-nav.js) and every course page (kit/course/course.js),
// in the learner's record (kit/data/learner-state.js, kind "tab"), so the same tabs, each at its place, are there on
// every device. Which tab is open is this device's own ("gradify.workspace.active"). The list helpers are pure
// (tests/workspace.test.mjs).
//
// Across devices: each tab also keeps which kind of device last used it (on: phone, tablet or computer) and how far
// down the page it was as a fraction (f), since a phone's pixels aren't a laptop's. Work last touched on another
// device is offered on Today ("From your phone", awayTab), and switching to it puts the page at the same point.
//
//   const ws = mountWorkspace(host, { label: "Biology" });   ws.arrived({ href, title, kind, scope, scopeLabel })
//   pickUp()   the tab to carry on with from another device, or null
import { esc, readJson, writeJson, local, session, ensureStyles } from "./store.js";
import { uiIcon } from "./icons.js";
import { shortcuts } from "./keys.js";
import * as LS from "../data/learner-state.js";
import { thisDevice } from "./responsive.js";

// the kinds of place that get a tab, what they're called and their icon
export const KINDS = { lesson: ["Lesson", "book"], notes: ["Notes", "notes"], plan: ["Plan", "clock"], questions: ["Questions", "target"], flashcards: ["Flashcards", "cards"] };
const RESTORE = "gradify.workspace.restore", MAX = 6;

// ---------- pure ----------
/** a tab's identity: its kind of work within its place (a course, or the study app) */
export const slotOf = (p) => (p?.kind && KINDS[p.kind] ? `${p.kind}:${p.scope || ""}` : null);

/** arrive at a place: it becomes (or moves) its slot's tab, and that tab is the active one */
export function openTab(ws = { tabs: [], active: null }, place, { max = MAX, now = Date.now() } = {}) {
  const slot = slotOf(place);
  if (!slot) return { ...ws, active: null };
  const tabs = [...(ws.tabs || [])], i = tabs.findIndex((t) => t.id === slot);
  const keepY = i >= 0 && tabs[i].href === place.href ? tabs[i].y || 0 : 0;
  const same = i >= 0 && tabs[i].href === place.href;
  const tab = { id: slot, href: place.href, title: place.title || KINDS[place.kind][0], kind: place.kind, scope: place.scope || "", scopeLabel: place.scopeLabel || "", y: keepY, t: now,
    ...(same && tabs[i].f != null ? { f: tabs[i].f, ...(tabs[i].w ? { w: tabs[i].w } : {}) } : {}), ...(place.on ? { on: place.on } : same && tabs[i].on ? { on: tabs[i].on } : {}),
    ...(place.by ? { by: place.by } : {}) };
  if (i >= 0) tabs[i] = tab; else tabs.push(tab);
  // too many: the longest unused tab that isn't this one goes
  while (tabs.length > max) { const old = tabs.filter((t) => t.id !== slot).sort((a, b) => a.t - b.t)[0]; tabs.splice(tabs.indexOf(old), 1); }
  return { tabs, active: slot };
}
/** close a tab; if it was the active one, the tab next to it becomes active (returned as `go`) */
export function closeTab(ws = { tabs: [], active: null }, id) {
  const i = ws.tabs.findIndex((t) => t.id === id);
  if (i < 0) return { ws, go: null };
  const tabs = ws.tabs.filter((t) => t.id !== id);
  if (ws.active !== id) return { ws: { tabs, active: ws.active }, go: null };
  const go = tabs[Math.min(i, tabs.length - 1)] || null;
  return { ws: { tabs, active: go?.id || null }, go };
}
/** remember the scroll position on the active tab: y in pixels, and f (0–1) as a share of how far the page scrolls,
 *  which is what another device goes by; on: the device it was read on */
export function noteScroll(ws, y, { f = null, on = null, w = null } = {}) {
  if (!ws?.active) return ws;
  const extra = { ...(f != null && Number.isFinite(f) ? { f: Math.round(Math.min(1, Math.max(0, f)) * 1000) / 1000 } : {}), ...(on ? { on } : {}), ...(w ? { w: Math.round(w) } : {}) };
  return { ...ws, tabs: ws.tabs.map((t) => (t.id === ws.active ? { ...t, y: Math.max(0, Math.round(y)), ...extra } : t)) };
}
/**
 * Where to carry on from another device: the most recently used tab, if another device used it last and not too
 * long ago. entries: the record's tab entries ({ value, t, dev }); me: this device's id. Pure.
 */
export function awayTab(entries = [], me, { now = Date.now(), days = 7 } = {}) {
  // a tab's visit (its own t, and by: the device that opened it), not the record's last write: closing a tab on one
  // device re-saves the others' places in the strip, which isn't using them
  const when = (e) => e.value.t || e.t, who = (e) => e.value.by || e.dev;
  const newest = [...entries].filter((e) => e?.value?.href).sort((a, b) => when(b) - when(a))[0];
  if (!newest || !who(newest) || who(newest) === me || now - when(newest) > days * 864e5) return null;
  return { ...newest.value, at: when(newest) };
}
/** where to put the page on arrival: the same pixels on a screen of the same width (w: the width the position was
 *  read at), else the same share of the page: two phones, or a laptop and a tablet, lay the page out differently.
 *  An older record without the width goes by the kind of device (on), and one without a share by its pixels. */
export function restoreY(r, { here, w = null, max }) {
  if (!r) return 0;
  const moved = r.w && w ? Math.round(r.w) !== Math.round(w) : Boolean(r.on && r.on !== here);
  if (r.f != null && moved && max > 0) return Math.round(r.f * max);
  return r.y || 0;
}
/** the tab `step` along from the active one, wrapping round */
export function stepTab(ws, step) {
  if (!ws?.tabs?.length) return null;
  const i = ws.tabs.findIndex((t) => t.id === ws.active);
  return ws.tabs[((i < 0 ? 0 : i + step) % ws.tabs.length + ws.tabs.length) % ws.tabs.length];
}

// ---------- this device ----------
const ACTIVE = "gradify.workspace.active";
export const workspace = () => ({ tabs: LS.list("tab").map((e) => e.value).sort((a, b) => (a.pos ?? 0) - (b.pos ?? 0)).map(({ pos, ...t }) => t), active: readJson(ACTIVE, null, local()) });
// one change to the record: the tabs that changed (a scroll moves one tab's y), and those closed
function saveWs(ws) {
  const before = new Map(LS.list("tab").map((e) => [e.key, e.value]));
  const keep = new Set(ws.tabs.map((t) => t.id));
  const changed = ws.tabs.map((t, i) => ({ ...t, pos: i })).filter((t) => JSON.stringify(before.get(t.id)) !== JSON.stringify(t));
  const gone = [...before.keys()].filter((k) => !keep.has(k));
  if (changed.length || gone.length) LS.batch((b) => { changed.forEach((t) => b.put("tab", t.id, t)); gone.forEach((k) => b.del("tab", k)); });
  writeJson(ACTIVE, ws.active, local());
}

const scrolled = () => { const max = document.documentElement.scrollHeight - innerHeight; return { f: max > 0 ? scrollY / max : 0, on: thisDevice(), w: innerWidth }; };
/** the tab to carry on with, last used on another device (Today's "From your phone") */
export const pickUp = () => awayTab(LS.list("tab"), LS.deviceId());

/** go to a tab: where it was, put back at its scroll position once the page has drawn (see arrived) */
export function switchTo(tab) {
  if (!tab) return;
  // the page being left keeps its place, if it's the active tab (after closing the active tab, the neighbour that took
  // over isn't the page on screen, and mustn't be given its position)
  const ws = workspace(), here = `${location.pathname}${location.hash}`;
  if (ws.tabs.find((t) => t.id === ws.active)?.href === here) saveWs(noteScroll(ws, scrollY, scrolled()));
  writeJson(RESTORE, { href: tab.href, y: tab.y || 0, f: tab.f ?? null, on: tab.on || null, w: tab.w || null }, session());
  const [path, hash = ""] = tab.href.split("#");
  if (tab.href === here) { scrollTo({ top: restoreY(tab, { here: thisDevice(), w: innerWidth, max: document.documentElement.scrollHeight - innerHeight }), behavior: "instant" }); writeJson(RESTORE, null, session()); return; }
  if (path === location.pathname) location.hash = hash; else location.href = tab.href;
}

let wiredKeys = false;
export function mountWorkspace(host, { where = "beforebegin" } = {}) {
  if (!host) return { arrived() {} };
  ensureStyles();
  const strip = document.createElement("nav");
  strip.className = "gx-ws"; strip.setAttribute("aria-label", "Your workspace"); strip.hidden = true;
  host.insertAdjacentElement(where, strip);
  const here = () => `${location.pathname}${location.hash}`;
  function paint() {
    const ws = workspace();
    strip.hidden = ws.tabs.length < 2;
    if (strip.hidden) { strip.innerHTML = ""; return; }
    strip.innerHTML = `<span class="gx-wsl">Workspace</span><ul>${ws.tabs.map((t) => {
      const [kind, icon] = KINDS[t.kind] || ["", "grid"], on = t.id === ws.active;
      return `<li class="${on ? "on" : ""}"><a href="${esc(t.href)}" data-tab="${esc(t.id)}" ${on ? 'aria-current="page"' : ""} title="${esc(`${kind}${t.scopeLabel ? ` · ${t.scopeLabel}` : ""}: ${t.title}`)}">${uiIcon(icon)}<span>${t.title !== kind || t.scopeLabel ? `<small>${esc(kind)}${t.scopeLabel ? ` · ${esc(t.scopeLabel)}` : ""}</small>` : ""}${esc(t.title)}</span></a><button type="button" data-close="${esc(t.id)}" aria-label="Close ${esc(kind)}: ${esc(t.title)}" title="Close">${uiIcon("close")}</button></li>`;
    }).join("")}</ul>`;
    // more tabs than fit: they scroll sideways (a swipe, a trackpad, Shift+wheel), with a fade on the side that has more
    const ul = strip.querySelector("ul");
    const edges = () => { const max = ul.scrollWidth - ul.clientWidth; strip.classList.toggle("more-l", ul.scrollLeft > 4); strip.classList.toggle("more-r", ul.scrollLeft < max - 4); };
    ul.addEventListener("scroll", edges, { passive: true });
    const on = ul.querySelector("li.on");
    if (on && (on.offsetLeft < ul.scrollLeft || on.offsetLeft + on.offsetWidth > ul.scrollLeft + ul.clientWidth)) ul.scrollLeft = on.offsetLeft - 12;
    edges();
  }
  strip.addEventListener("click", (e) => {
    const c = e.target.closest("[data-close]");
    if (c) {
      const { ws, go } = closeTab(workspace(), c.dataset.close);
      saveWs(ws); paint();
      if (go) switchTo(go); else strip.querySelector("a")?.focus();
      return;
    }
    const a = e.target.closest("[data-tab]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    switchTo(workspace().tabs.find((t) => t.id === a.dataset.tab));
  });
  // the scroll position is kept as the learner reads, so a tab switched away from by any route comes back to it
  let timer = 0;
  addEventListener("scroll", () => { clearTimeout(timer); timer = setTimeout(() => { const ws = workspace(); if (ws.active && ws.tabs.find((t) => t.id === ws.active)?.href === here()) saveWs(noteScroll(ws, scrollY, scrolled())); }, 250); }, { passive: true });
  LS.subscribe((kinds) => { if (!kinds || kinds.includes("tab")) paint(); });
  addEventListener("resize", () => strip.querySelector("ul")?.dispatchEvent(new Event("scroll")), { passive: true });
  if (!wiredKeys) {
    wiredKeys = true;
    shortcuts([
      { keys: "w n", label: "Next workspace tab", group: "Workspace", run: () => switchTo(stepTab(workspace(), 1)) },
      { keys: "w p", label: "Previous workspace tab", group: "Workspace", run: () => switchTo(stepTab(workspace(), -1)) },
    ]);
  }
  paint();
  return {
    /** after a place has drawn: open or move its tab, and if we came here by switching tabs, put the page back */
    arrived(place) {
      const href = place.href || here();
      saveWs(openTab(workspace(), { ...place, href, on: thisDevice(), by: LS.deviceId() }));
      const r = readJson(RESTORE, null, session());
      if (r?.href === href) {
        writeJson(RESTORE, null, session());
        requestAnimationFrame(() => requestAnimationFrame(() => scrollTo({ top: restoreY(r, { here: thisDevice(), w: innerWidth, max: document.documentElement.scrollHeight - innerHeight }), behavior: "instant" })));
      }
      paint();
    },
    paint,
  };
}
