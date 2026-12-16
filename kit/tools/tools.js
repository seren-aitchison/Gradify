// Tools: apps inside Gradify's app (app.html, #/tools), for making study material of your own.
//   #/tools                 the four tools, and what you've made
//   #/tools/search          the lesson search engine: find any lesson on Gradify, pick facts from it
//   #/tools/map/<id|new>    the mind map creator: build a map from facts you toggle on, then edit it freely
//   #/tools/cards/<id|new>  the flashcard creator (RemNote-style syntax, cloze, images, spaced repetition)
//   #/tools/convert         notes in any format into a mind map, flashcards, a chant with a voice, or a cheatsheet
//   #/tools/notebook, handwriting, youtube, projects       notes and creation (notebook.js, handwriting.js, youtube.js, projects.js)
//   #/tools/explain, podcast, audio, poster, dictionary, sheets, downloads   learn (learn.js)
//   #/tools/feed, quiz[/practice|timed|adaptive|bank], games                   practise (practise.js)
// On Free each tool can be used 5 times (kit/data/limits.js), once Pro is on sale.
import { esc } from "../core/text.js";
import { searchInfo, loadLesson, factsOf, loadIndex } from "./search.js";
import { decks, maps, pages, connect, status } from "./store.js";
import { gate, lockedHtml, toolUsage, limited, TOOLS } from "../data/limits.js";
export { TOOLS };
import { split } from "../maps/build.js";
export { esc };
const here = new URL(".", import.meta.url);
let cssDone = false;
export function toolsCss() {
  glassify();
  if (cssDone) return; cssDone = true;
  const l = document.createElement("link"); l.rel = "stylesheet"; l.href = new URL("tools.css", here).href; document.head.append(l);
}
/** The hash after #/tools/, split: "cards/abc/review" → ["cards", "abc", "review"] */
export const parts = () => location.hash.replace(/^#\/?tools\/?/, "").split(/[/?]/).filter(Boolean);
export const factKey = (hit, f) => `${hit.c.slug}/${hit.lesson}/${f.id}`;
const fmt = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export const TOOL_LIST = [
  { id: "search", href: "#/tools/search", name: "Lesson search", g3d: "search find magnifier", line: "Find any lesson on Gradify, in every subject, by its title, key terms or headings. Pick the facts you want." },
  { id: "map", href: "#/tools/map/new", name: "Mind map creator", g3d: "map location navigation", line: "Build your own mind map: toggle facts on from any lesson, then move, rename and add ideas of your own." },
  { id: "cards", href: "#/tools/cards/new", name: "Flashcard creator", g3d: "stack pile pages sheets", line: "Type cards with >>, :: and {{cloze}}, add images, and review them with spaced repetition, as cards or inline." },
  { id: "convert", href: "#/tools/convert", name: "Notes converter", g3d: "wand wizard magic", line: "Paste notes in any format and get a mind map, flashcards, a chant to say along to, or a cheatsheet." },
  // notes and creation
  { id: "notebook", group: "create", href: "#/tools/notebook", name: "Notebook", g3d: "notebook pen notepad", line: "Linked pages of your own notes, with templates. Any line can become a flashcard." },
  { id: "handwriting", group: "create", href: "#/tools/handwriting", name: "Handwriting to text", g3d: "file txt document pdf", line: "Write by hand on a phone or tablet, or upload a photo, and get searchable text." },
  { id: "youtube", group: "create", href: "#/tools/youtube", name: "YouTube to notes", g3d: "globe world browser", line: "Paste a YouTube link: notes in chapters, flashcards, a mind map and a chat about the video." },
  // learn
  { id: "visualise", group: "learn", href: "#/tools/visualise", name: "Visualise", g3d: "atom particle physics", line: "Ask to see any concept: 3D molecules rendered in Blender, 3D models, simulations and computed diagrams." },
  { id: "explain", group: "learn", href: "#/tools/explain", name: "Explainer videos", g3d: "lightbulb idea bright", line: "Any lesson, unit or your notes as a short narrated explainer video you can download." },
  { id: "podcast", group: "learn", href: "#/tools/podcast", name: "Chant podcasts", g3d: "repeat loop arrows", line: "Every unit of a course as a chant episode, back to back, for a walk or a commute." },
  { id: "audio", group: "learn", href: "#/tools/audio", name: "Audio questions", g3d: "bell alarm sound", line: "Questions read aloud, a pause to answer out loud, then the answer. Hands-free." },
  { id: "poster", group: "learn", href: "#/tools/poster", name: "Story posters", g3d: "star bookmark favorite", line: "A topic told as a picture story, with a mode that hides the key words to test you." },
  { id: "dictionary", group: "learn", href: "#/tools/dictionary", name: "Dictionaries and thesaurus", g3d: "book open reading", line: "Every key term on Gradify, defined, by subject. And a thesaurus for writing." },
  { id: "sheets", group: "learn", href: "#/tools/sheets", name: "Key-terms sheets", g3d: "list checks todo tick", line: "A printable key-terms sheet for any lesson, with or without the definitions." },
  { id: "downloads", group: "learn", href: "#/tools/downloads", name: "Downloadable resources", g3d: "upload file", line: "Notes, sheets, questions, posters and flashcards for Anki, to download and print." },
  // practise
  { id: "feed", group: "practise", href: "#/tools/feed", name: "Flashcard feed", g3d: "flame fire spark", line: "An endless scroll of flashcards with bonus facts and study hacks. Boost the ones you miss." },
  { id: "quiz", group: "practise", href: "#/tools/quiz", name: "Quizzes and question bank", g3d: "target bullseye deadline", line: "Practice, timed and adaptive quizzes, and every practice question on Gradify in one bank." },
  { id: "games", group: "practise", href: "#/tools/games", name: "Key-term games", g3d: "puzzle piece component", line: "Match, Speed round and Missing letters, for the key terms of any topic." },
  // progress
  { id: "projects", group: "progress", href: "#/tools/projects", name: "Projects for XP", g3d: "rocket launch boost", line: "Real projects, step by step, for XP and a portfolio to show." },
];
const GROUPS = [[undefined, "Make your own", "Build revision material from lessons or your own notes."], ["create", "Notes and creation", "Write, scan and collect."], ["learn", "Learn", "See it, hear it, look it up."], ["practise", "Practise", "Test what you know."], ["progress", "Projects", "Real work for XP and a portfolio."]];
// what people want to do, and the tool for it
const GOALS = [
  { href: "#/tools/convert", t: "Turn my notes into revision", d: "Cards, a map, a quiz and a chant from anything you paste", id: "convert" },
  { href: "#/tools/quiz", t: "Test myself", d: "A quiz on any lesson, unit or your own notes", id: "quiz" },
  { href: "#/tools/podcast", t: "Listen on the go", d: "Whole units as chant episodes", id: "podcast" },
  { href: "#/tools/cards/new", t: "Write flashcards", d: "Cards with cloze, images and spaced repetition", id: "cards" },
];
/** The glass icon for a tool, by its id or its title: a rounded glass square with a symbol that fits it. Filled in by
 *  `glassify` (hydrated for anything added to the page, now or later). */
const TITLE_ID = { "explainer videos": "explain", "chant podcasts": "podcast", "audio questions": "audio", "story posters": "poster", "dictionaries and thesaurus": "dictionary", "key-terms sheets": "sheets", "downloadable resources": "downloads", "flashcard feed": "feed", "quizzes and question bank": "quiz", "key-term games": "games", "handwriting to text": "handwriting", "youtube to notes": "youtube", "notes converter": "convert", "lesson search": "search", "project portfolio": "projects", tools: "visualise" };
export function toolIcon(idOrTitle, size = 64, cls = "tl-hico") {
  const key = String(idOrTitle || "").toLowerCase(), id = TOOL_LIST.find((t) => t.id === key || t.name.toLowerCase() === key)?.id || TITLE_ID[key] || TOOL_LIST.find((t) => key.startsWith(t.name.toLowerCase().split(" ")[0]))?.id;
  const t = TOOL_LIST.find((x) => x.id === id);
  return `<span class="${cls}" data-g3d="${esc(t ? t.g3d : key === "tools" ? "compass direction north" : key)}" data-g3d-size="${size}" data-g3d-label="${esc(t ? t.name : String(idOrTitle || "Tool"))}"></span>`;
}
let glassOn = false;
/** Keep every `[data-g3d]` glass icon on the page filled in, including ones a tool adds later (results, lists). */
export function glassify() {
  if (glassOn || typeof document === "undefined") return; glassOn = true;
  let busy = 0;
  const run = () => { clearTimeout(busy); busy = setTimeout(() => import("../core/glass-icons.js").then((m) => m.hydrate(document)).catch(() => {}), 40); };
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
  run();
}
const RECENT = "gradify.tools.recent";
const readRecent = () => { try { const v = JSON.parse(localStorage.getItem(RECENT)); return Array.isArray(v) ? v : []; } catch { return []; } };
/** Note that a tool was opened (newest first, once each, the last six). */
export function recordRecent(id) {
  if (!TOOL_LIST.some((t) => t.id === id)) return;
  try { localStorage.setItem(RECENT, JSON.stringify([id, ...readRecent().filter((x) => x !== id)].slice(0, 6))); } catch { /* fine */ }
}
/** The tools named in a list of ids, in that order, skipping any that no longer exist. Pure. */
export const recentTools = (ids, list = TOOL_LIST, n = 4) => ids.map((id) => list.find((t) => t.id === id)).filter(Boolean).slice(0, n);
/** Tools that match every word typed (in the name, the description or the keywords). Pure. */
export function filterTools(list, q) {
  const ws = String(q ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  const stem = (w) => w.replace(/(ies)$/, "y").replace(/(s)$/, "");
  return ws.length ? list.filter((t) => { const hay = `${t.name} ${t.line} ${t.g3d}`.toLowerCase(); return ws.every((w) => hay.includes(w) || hay.includes(stem(w))); }) : list;
}
/** Everything the learner has made, newest first, as { kind, href, title, sub, at }. Pure. */
export function madeItems(ms = [], ds = [], ps = []) {
  const cards = (d) => String(d.text || "").split("\n").filter((l) => />>|<<|::|<>|\{\{/.test(l)).length;
  return [
    ...ms.map((m) => ({ kind: "Mind map", href: `#/tools/map/${m.id}`, title: m.title || "Untitled map", sub: fmt(Math.max(0, countNodes(m.data?.nodeData) - 1), "idea", "ideas"), at: m.updated || 0 })),
    ...ds.map((d) => ({ kind: "Flashcards", href: `#/tools/cards/${d.id}`, title: d.title || "Untitled deck", sub: d.summary || fmt(cards(d), "card", "cards"), at: d.updated || 0 })),
    ...ps.map((n) => ({ kind: "Notebook page", href: `#/tools/notebook/${n.id}`, title: n.title || "Untitled", sub: `${(String(n.text || "").match(/[\p{L}\p{N}'’-]+/gu) || []).length} words`, at: n.updated || 0 })),
  ].sort((a, b) => b.at - a.at);
}
/** "just now", "5 min ago", "3 days ago", or a date for older things. Pure. */
export function ago(ts, now = Date.now()) {
  if (!ts) return "";
  const s = Math.max(0, (now - ts) / 1000);
  if (s < 60) return "just now"; if (s < 3600) return `${Math.floor(s / 60)} min ago`; if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  if (s < 86400 * 30) { const d = Math.floor(s / 86400); return `${d} day${d === 1 ? "" : "s"} ago`; }
  return new Date(ts).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

/**
 * Draw the Tools screen for the current hash.
 * @param {HTMLElement} view @param {{ store, toast, site, pricing }} ctx
 */
export async function renderTools(view, ctx) {
  toolsCss();
  // signed in: what was made on other devices arrives first (but a slow network never holds the screen up)
  await Promise.race([connect(ctx.store).catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
  const [tool, ...rest] = parts();
  if (!tool) return hub(view, ctx);
  recordRecent(tool);
  if (tool === "search") return searchPage(view, ctx);
  if (tool === "map") return (await import("./mapmaker.js")).renderMapMaker(view, ctx, rest);
  if (tool === "cards") return (await import("./cardmaker.js")).renderCardMaker(view, ctx, rest);
  if (tool === "convert") return (await import("./converter.js")).renderConverter(view, ctx, rest);
  if (tool === "notebook") return (await import("./notebook.js")).renderNotebook(view, ctx, rest);
  if (tool === "handwriting") return (await import("./handwriting.js")).renderHandwriting(view, ctx, rest);
  if (tool === "youtube") return (await import("./youtube.js")).renderYouTube(view, ctx, rest);
  if (tool === "visualise") return (await import("./visualise.js")).renderVisualise(view, ctx, rest);
  if (tool === "projects") return (await import("./projects.js")).renderProjects(view, ctx, rest);
  const { LEARN_TOOLS } = await import("./learn.js");
  if (LEARN_TOOLS[tool]) return LEARN_TOOLS[tool](view, ctx, rest);
  const { PRACTISE_TOOLS } = await import("./practise.js");
  if (PRACTISE_TOOLS[tool]) return PRACTISE_TOOLS[tool](view, ctx, rest);
  return hub(view, ctx);
}

// a gate for making something new with a tool (opening what you've made never counts)
export async function useTool(tool, key, ctx, view) {
  const ok = await gate("tool", key, { tool, store: ctx.store, pricing: ctx.pricing });
  if (!ok && view) view.innerHTML = `${backLink()}${lockedHtml("tool", { pricing: ctx.pricing, tool: TOOLS[tool] })}`;
  return ok;
}
/** A phone or tablet (a finger, no hover): shortcuts that need a keyboard are not shown there, and touch controls are. */
export const isTouch = () => { try { return matchMedia("(hover: none) and (pointer: coarse)").matches; } catch { return false; } };
export const backLink = (to = "#/tools", label = "Tools") => `<a class="back tl-back" href="${to}">← ${label}</a>`;

async function hub(view, ctx) {
  const lim = await limited(ctx.store);
  const made = madeItems(maps(), decks(), pages()), recent = recentTools(readRecent());
  const tile = (t) => { const u = lim && TOOLS[t.id] ? toolUsage(t.id) : null;
    return `<a class="tl-tile panel glass" href="${t.href}"><span class="tl-ico" data-g3d="${esc(t.g3d)}" data-g3d-size="64" data-g3d-unique></span><b>${esc(t.name)}</b><span class="sub">${esc(t.line)}</span>${u ? `<span class="tl-left">${u.left ? `${fmt(u.left, "use", "uses")} left on Free` : "Free uses used: Pro for more"}</span>` : ""}<span class="go" aria-hidden="true">→</span></a>`; };
  const madeHtml = (all) => all.map((x) => `<a class="tl-item panel glass" href="${esc(x.href)}">${toolIcon(/map/i.test(x.kind) ? "map" : /page|note/i.test(x.kind) ? "notebook" : "cards", 40, "tl-mico")}<span class="tl-k">${esc(x.kind)}</span><b>${esc(x.title)}</b><span class="sub">${esc(x.sub)}${x.at ? ` · ${esc(ago(x.at))}` : ""}</span></a>`).join("");
  view.innerHTML = `<div class="tl tl-hub">
    <div class="deck-head tl-headrow">${toolIcon("tools", 72)}<div><span class="kicker lo-kicker">Tools</span><h1>Tools</h1><p class="sub">Make, learn, practise and build: every tool works with Gradify's lessons, your own flashcards or your own notes.</p><p class="tl-where">${whereHtml()}</p></div></div>
    <div class="tl-hubbar"><input type="search" class="tl-filter" placeholder="Find a tool: quiz, map, podcast, print…" aria-label="Find a tool" autocomplete="off"><span class="sub tl-count" aria-live="polite"></span></div>
    <div class="tl-all">
      ${recent.length ? `<section class="tl-sec"><h2 class="lo-h">Jump back in</h2><div class="tl-grid tl-recent">${recent.map(tile).join("")}</div></section>` : `<section class="tl-sec"><h2 class="lo-h">What do you want to do?</h2><div class="tl-goals">${GOALS.map((g) => `<a class="tl-goal panel glass" href="${g.href}">${toolIcon(g.id, 44, "tl-gico")}<b>${esc(g.t)}</b><span class="sub">${esc(g.d)}</span></a>`).join("")}</div></section>`}
      ${made.length ? `<section class="tl-sec tl-mine"><h2 class="lo-h">What you've made <span class="tl-n">${made.length}</span></h2><div class="tl-made">${madeHtml(made.slice(0, 6))}</div>${made.length > 6 ? `<button type="button" class="btn btn-ghost lg btn-sm tl-more"><span>Show all ${made.length}</span></button>` : ""}</section>` : ""}
      ${GROUPS.map(([g, label, line]) => `<section class="tl-sec" data-group="${g || ""}"><h2 class="lo-h">${label}</h2><p class="sub tl-gline">${line}</p><div class="tl-grid">${TOOL_LIST.filter((t) => t.group === g).map((t) => `<span class="tl-slot" data-id="${t.id}">${tile(t)}</span>`).join("")}</div></section>`).join("")}
    </div><div class="empty-state panel glass tl-nomatch" hidden><h3>No tool matches that</h3><p class="sub">Try one word, like "cards", "audio" or "print".</p></div></div>`;
  const input = view.querySelector(".tl-filter"), count = view.querySelector(".tl-count"), none = view.querySelector(".tl-nomatch");
  view.querySelector(".tl-more")?.addEventListener("click", (e) => { view.querySelector(".tl-mine .tl-made").innerHTML = madeHtml(made); e.currentTarget.remove(); });
  const apply = () => {
    const q = input.value.trim(), ok = new Set(filterTools(TOOL_LIST, q).map((t) => t.id));
    view.querySelectorAll(".tl-slot").forEach((el) => { el.hidden = !ok.has(el.dataset.id); });
    view.querySelectorAll(".tl-sec[data-group]").forEach((sec) => { sec.hidden = !sec.querySelector(".tl-slot:not([hidden])"); });
    view.querySelectorAll(".tl-sec:not([data-group])").forEach((sec) => { sec.hidden = Boolean(q); });
    none.hidden = ok.size > 0; count.textContent = q ? `${ok.size} of ${TOOL_LIST.length} tools` : "";
  };
  input.addEventListener("input", apply);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") view.querySelector(".tl-slot:not([hidden]) a")?.click(); if (e.key === "Escape") { input.value = ""; apply(); } });
}
// where what you make is kept
function whereHtml() {
  if (status.mode !== "cloud") return `Kept in this browser. <a href="#/account">Sign in</a> to keep it in your account, on every device.`;
  if (status.note === "readonly") return "Kept in your account. On Free you make changes on your study device; Gradify Pro works on every device.";
  if (status.note === "offline") return "Kept in this browser for now: it goes to your account when you're back online.";
  return "Kept in your account, on every device you sign in on.";
}
const countNodes = (n) => (n ? 1 + (n.children || []).reduce((a, c) => a + countNodes(c), 0) : 0);

// ---------- the lesson picker: search, open a lesson, toggle its facts ----------
/**
 * Mount a lesson search with fact toggles in `el`.
 * @param {{ isOn(key): boolean, onToggle(hit, group, fact, on): void, onAll?(hit, groups): void, actions?(hit): string, onOpen?(hit): Promise<boolean> }} o
 */
export function lessonPicker(el, o) {
  el.innerHTML = `<form class="tl-search" role="search"><input type="search" placeholder="Search every lesson: mitosis, contract offer, Tudors…" aria-label="Search lessons" autocomplete="off"><select aria-label="Subject"><option value="">Every subject</option></select></form>
    <p class="tl-hint sub">Search by a lesson's title, key terms or headings.</p>
    <div class="tl-try"><span class="tl-k">Try</span>${TRY.map((t) => `<button type="button" class="tl-mini" data-try="${esc(t)}">${esc(t)}</button>`).join("")}</div>
    <p class="tl-said" aria-live="polite" hidden></p><ol class="tl-results" aria-live="polite"></ol>`;
  const input = el.querySelector("input"), sel = el.querySelector("select"), list = el.querySelector(".tl-results"), hint = el.querySelector(".tl-hint");
  loadIndex().then((ix) => { sel.innerHTML += ix.courses.map((c) => `<option value="${esc(c.slug)}">${esc(c.name)}</option>`).join(""); hint.textContent = `${ix.lessons.length.toLocaleString("en-GB")} lessons in ${ix.courses.length} subjects. Search by title, key terms or headings.`; }).catch((e) => { hint.textContent = e.message; });
  let timer = 0, hits = [];
  const said = el.querySelector(".tl-said"), tryRow = el.querySelector(".tl-try");
  const run = async () => {
    const q = input.value.trim();
    if (q.length < 2) { list.innerHTML = ""; said.hidden = true; tryRow.hidden = false; return; }
    tryRow.hidden = true;
    const r = await searchInfo(q, { course: sel.value || null, limit: 25 });
    hits = r.hits;
    // what was searched for, when it isn't what was typed; the key terms that matched are marked
    const words = (r.corrected || q).toLowerCase().split(/\s+/).filter((w) => w.length > 1);
    const mark = (t) => { const e = esc(t); return words.some((w) => t.toLowerCase().includes(w)) ? `<mark>${e}</mark>` : e; };
    said.hidden = !hits.length && !r.corrected;
    said.innerHTML = r.corrected ? `Showing results for <b>${esc(r.corrected)}</b>` : hits.length ? `${hits.length === 25 ? "25+" : hits.length} ${hits.length === 1 ? "lesson" : "lessons"}` : "";
    list.innerHTML = hits.length ? hits.map((h, i) => `<li class="tl-hit" data-i="${i}"><button type="button" class="tl-open" aria-expanded="false"><span class="tl-c" style="--c:${esc(h.c.accent || "#8b3dff")}">${esc(h.c.name)}</span><b>${esc(h.title)}</b><span class="sub">${esc([h.module, h.unitTitle].filter(Boolean).join(" · "))}</span>${h.terms.length ? `<span class="tl-terms">${[...h.terms].sort((a, b) => words.some((w) => b.toLowerCase().includes(w)) - words.some((w) => a.toLowerCase().includes(w))).slice(0, 4).map(mark).join(" · ")}</span>` : ""}</button><div class="tl-facts" hidden></div></li>`).join("")
      : `<li class="tl-none"><b>No lesson matches "${esc(q)}".</b><span class="sub">Check the spelling, or try one or two key words, such as the topic's name. You can also pick a single subject above.</span></li>`;
  };
  tryRow.addEventListener("click", (e) => { const b = e.target.closest("[data-try]"); if (b) { input.value = b.dataset.try; run(); input.focus(); } });
  // the keyboard: Down from the box into the results, Up and Down between them, Escape back to the box
  el.addEventListener("keydown", (e) => {
    const opens = [...list.querySelectorAll(".tl-open")], i = opens.indexOf(document.activeElement);
    if (e.key === "ArrowDown" && (document.activeElement === input || i >= 0)) { e.preventDefault(); opens[Math.min(opens.length - 1, i + 1)]?.focus(); }
    else if (e.key === "ArrowUp" && i >= 0) { e.preventDefault(); (i ? opens[i - 1] : input).focus(); }
    else if (e.key === "Escape" && i >= 0) { input.focus(); }
  });
  input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(run, 160); });
  sel.addEventListener("change", run);
  el.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); run(); });
  list.addEventListener("click", async (e) => {
    const li = e.target.closest(".tl-hit"); if (!li) return;
    const h = hits[+li.dataset.i], box = li.querySelector(".tl-facts");
    if (e.target.closest(".tl-open")) {
      const open = box.hidden;
      li.querySelector(".tl-open").setAttribute("aria-expanded", String(open));
      if (!open) { box.hidden = true; return; }
      if (o.onOpen && !(await o.onOpen(h))) return;
      box.hidden = false; box.innerHTML = '<p class="sub">Loading the lesson…</p>';
      try {
        const L = await loadLesson(h); if (!L) throw new Error("This lesson's notes aren't written yet.");
        h.groups = factsOf(L).map((g) => ({ ...g, facts: g.facts.map((f) => ({ ...f, short: split(f.title).topic })) }));
        paintFacts(box, h);
      } catch (err) { box.innerHTML = `<p class="sub">${esc(err.message)}</p>`; }
      return;
    }
    const t = e.target.closest("input[data-f]");
    if (t) { const [gi, fi] = t.dataset.f.split(":").map(Number); o.onToggle(h, h.groups[gi], h.groups[gi].facts[fi], t.checked); return; }
    const whole = e.target.closest("[data-whole]");
    if (whole) { h.groups.forEach((g) => g.facts.forEach((f) => { if (!o.isOn(factKey(h, f))) o.onToggle(h, g, f, true); })); paintFacts(box, h); return; }
    const all = e.target.closest("[data-all]");
    if (all) { const g = h.groups[+all.dataset.all]; g.facts.forEach((f) => { if (!o.isOn(factKey(h, f))) o.onToggle(h, g, f, true); }); paintFacts(box, h); }
  });
  const paintFacts = (box, h) => {
    box.innerHTML = `<div class="tl-acts"><button type="button" class="tl-mini" data-whole>Add the whole lesson (${h.groups.reduce((a, g) => a + g.facts.length, 0)} facts)</button>${o.actions ? o.actions(h) : ""}</div>${h.groups.map((g, gi) => `<fieldset><legend>${esc(g.section)} <button type="button" class="tl-mini" data-all="${gi}">Add all</button></legend>${g.facts.map((f, fi) => `<label class="tl-fact"><input type="checkbox" class="tl-switch" data-f="${gi}:${fi}" ${o.isOn(factKey(h, f)) ? "checked" : ""}><span><span class="tl-kind">${esc(KINDS[f.kind] || "")}</span>${esc(f.text)}</span></label>`).join("")}</fieldset>`).join("")}`;
  };
  return { refresh: () => list.querySelectorAll(".tl-hit").forEach((li) => { const box = li.querySelector(".tl-facts"); if (!box.hidden && hits[+li.dataset.i].groups) paintFacts(box, hits[+li.dataset.i]); }), focus: () => input.focus() };
}
const TRY = ["Mitosis", "Supply and demand", "Macbeth", "WW1", "Pythagoras"];
const KINDS = { term: "Term", formula: "Formula", example: "Example", mistake: "Mistake", key: "Key", safety: "Safety", point: "" };

// ---------- the search page ----------
// picked facts travel to the map or card creator through sessionStorage
export const PICK = "gradify.tools.pick";
async function searchPage(view, ctx) {
  view.innerHTML = `<div class="tl">${backLink()}<div class="deck-head tl-headrow">${toolIcon("search", 72)}<div><span class="kicker lo-kicker">Tools</span><h1>Lesson search</h1><p class="sub">Every lesson on Gradify in one search. Open a lesson to see its facts, pick the ones you want, and send them to a mind map or flashcards.</p></div></div>
    <div class="tl-picked panel glass" hidden><b class="tl-pn"></b><a class="btn btn-primary lg btn-sm" data-send="map" href="#/tools/map/new"><span>Make a mind map</span></a><a class="btn btn-light lg btn-sm" data-send="cards" href="#/tools/cards/new"><span>Make flashcards</span></a><button type="button" class="btn btn-ghost lg btn-sm" data-clear><span>Clear</span></button></div>
    <div class="tl-pick"></div></div>`;
  const picked = new Map();
  const bar = view.querySelector(".tl-picked");
  const paint = () => { bar.hidden = !picked.size; bar.querySelector(".tl-pn").textContent = `${fmt(picked.size, "fact", "facts")} picked`; };
  const picker = lessonPicker(view.querySelector(".tl-pick"), {
    isOn: (k) => picked.has(k),
    onToggle: (h, g, f, on) => { const k = factKey(h, f); if (on) picked.set(k, { ...f, lesson: h.title, course: h.c.name, slug: h.c.slug, lessonId: h.lesson, section: g.section }); else picked.delete(k); paint(); },
    // each lesson opened from a search counts as a use of the tool on Free
    onOpen: (h) => gate("tool", `${h.c.slug}/${h.lesson}`, { tool: "search", store: ctx.store, pricing: ctx.pricing }),
    actions: (h) => (h.c.page ? `<a class="tl-mini" href="${esc(h.c.page)}#/lesson/${esc(h.lesson)}">Open the lesson →</a>` : ""),
  });
  view.querySelectorAll("[data-send]").forEach((a) => a.addEventListener("click", () => { try { sessionStorage.setItem(PICK, JSON.stringify([...picked.values()])); } catch { /* fine */ } }));
  view.querySelector("[data-clear]").addEventListener("click", () => { picked.clear(); paint(); picker.refresh(); });
  picker.focus();
}
/** Facts picked on the search page, once. */
export function takePicked() { try { const v = JSON.parse(sessionStorage.getItem(PICK) || "[]"); sessionStorage.removeItem(PICK); return v; } catch { return []; } }
