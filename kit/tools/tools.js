// Tools: apps inside Gradify's app (app.html, #/tools), for making study material of your own.
//   #/tools                 the Studio: search, quick tools, the tools in three folders, and what you've made
//   #/tools/search          the lesson search engine: find any lesson on Gradify, pick facts from it
//   #/tools/map/<id|new>    the mind map creator: build a map from facts you toggle on, then edit it freely
//   #/tools/cards/<id|new>  the flashcard creator (RemNote-style syntax, cloze, images, spaced repetition)
//   #/tools/convert         notes in any format into a mind map, flashcards, a chant with a voice, or a cheatsheet
//   #/tools/notebook, handwriting, youtube, projects       notes and creation (notebook.js, handwriting.js, youtube.js, projects.js)
//   #/tools/explain, podcast, audio, poster, dictionary, sheets, downloads   learn (learn.js)
//   #/tools/feed, quiz[/practice|timed|adaptive|bank], games                   practise (practise.js)
// On Free each tool can be used 5 times (kit/data/limits.js), once Pro is on sale.
import { esc } from "../core/text.js";
import { wireChipbar } from "../ui/disclosure.js";
import { pref, setPref } from "../ui/prefs.js";
import { icon } from "../core/icons.js";
import { isMac } from "../ui/store.js";
import { searchLessons, loadLesson, factsOf, loadIndex } from "./search.js";
import { decks, maps, connect, status } from "./store.js";
import { gate, lockedHtml, toolUsage, limited, TOOLS } from "../data/limits.js";
export { TOOLS };
import { split } from "../maps/build.js";
export { esc };
const here = new URL(".", import.meta.url);
let cssDone = false;
export function toolsCss() {
  if (cssDone) return; cssDone = true;
  const l = document.createElement("link"); l.rel = "stylesheet"; l.href = new URL("tools.css", here).href; document.head.append(l);
}
/** The hash after #/tools/, split: "cards/abc/review" → ["cards", "abc", "review"] */
export const parts = () => location.hash.replace(/^#\/?tools\/?/, "").split(/[/?]/).filter(Boolean);
export const factKey = (hit, f) => `${hit.c.slug}/${hit.lesson}/${f.id}`;
const fmt = (n, one, many) => `${n} ${n === 1 ? one : many}`;

const TOOL_LIST = [
  { id: "search", group: "synthesize", icon: "search", href: "#/tools/search", name: "Lesson search", g3d: "search find library explore", line: "Find any lesson on Gradify, in every subject, by its title, key terms or headings. Pick the facts you want." },
  { id: "map", group: "synthesize", icon: "share", href: "#/tools/map/new", name: "Mind map creator", g3d: "map network branch idea", line: "Build your own mind map: toggle facts on from any lesson, then move, rename and add ideas of your own." },
  { id: "cards", group: "synthesize", icon: "layers", href: "#/tools/cards/new", name: "Flashcard creator", g3d: "cards layers notebook memory", line: "Type cards with >>, :: and {{cloze}}, add images, and review them with spaced repetition, as cards or inline." },
  { id: "convert", group: "capture", icon: "sparkles", href: "#/tools/convert", name: "Notes converter", g3d: "sparkles magic transform music", line: "Paste notes in any format and get a mind map, flashcards, a chant to say along to, or a cheatsheet." },
  // ways in that are screens of their own, not limited tools
  { id: "new", group: "capture", icon: "upload", href: "#/new", name: "Add notes", g3d: "notebook feather pages", line: "A photo, PDF, text or an Anki deck: flashcards checked against what you wrote." },
  { id: "explainback", group: "simulate", icon: "people", href: "#/explainback", name: "Explain it back", g3d: "bell sound voice", line: "Explain a topic, teach a classmate or write a question, checked against your own notes." },
  { id: "examtraps", group: "simulate", icon: "alert", href: "/exam-traps/", name: "Exam traps", g3d: "flame clock quiz", line: "The mistakes examiners see again and again, subject by subject." },
  // notes and creation
  { id: "notebook", group: "synthesize", icon: "feather", href: "#/tools/notebook", name: "Notebook", g3d: "notebook feather pages", line: "Linked pages of your own notes, with templates. Any line can become a flashcard." },
  { id: "handwriting", group: "capture", icon: "pencil", href: "#/tools/handwriting", name: "Handwriting to text", g3d: "pencil write hand", line: "Write by hand on a phone or tablet, or upload a photo, and get searchable text." },
  { id: "youtube", group: "capture", icon: "play", href: "#/tools/youtube", name: "YouTube to notes", g3d: "video play share", line: "Paste a YouTube link: notes in chapters, flashcards, a mind map and a chat about the video." },
  // learn
  { id: "visualise", group: "synthesize", icon: "atom", href: "#/tools/visualise", name: "Visualise", g3d: "atom molecule 3d", line: "Ask to see any concept: 3D molecules rendered in Blender, 3D models, simulations and computed diagrams." },
  { id: "explain", group: "synthesize", icon: "board", href: "#/tools/explain", name: "Explainer videos", g3d: "video film sparkles", line: "Any lesson, unit or your notes as a short narrated explainer video you can download." },
  { id: "podcast", group: "synthesize", icon: "mic", href: "#/tools/podcast", name: "Chant podcasts", g3d: "music headphones podcast", line: "Every unit of a course as a chant episode, back to back, for a walk or a commute." },
  { id: "audio", group: "simulate", icon: "sound", href: "#/tools/audio", name: "Audio questions", g3d: "bell sound voice", line: "Questions read aloud, a pause to answer out loud, then the answer. Hands-free." },
  { id: "poster", group: "synthesize", icon: "palette", href: "#/tools/poster", name: "Story posters", g3d: "palette poster art", line: "A topic told as a picture story, with a mode that hides the key words to test you." },
  { id: "dictionary", group: "synthesize", icon: "languages", href: "#/tools/dictionary", name: "Dictionaries and thesaurus", g3d: "book dictionary words", line: "Every key term on Gradify, defined, by subject. And a thesaurus for writing." },
  { id: "sheets", group: "synthesize", icon: "checklist", href: "#/tools/sheets", name: "Key-terms sheets", g3d: "checklist sheet print", line: "A printable key-terms sheet for any lesson, with or without the definitions." },
  { id: "downloads", group: "synthesize", icon: "book", href: "#/tools/downloads", name: "Downloadable resources", g3d: "download print files", line: "Notes, sheets, questions, posters and flashcards for Anki, to download and print." },
  // practise
  { id: "feed", group: "simulate", icon: "refresh", href: "#/tools/feed", name: "Flashcard feed", g3d: "layers feed scroll", line: "An endless scroll of flashcards with bonus facts and study hacks. Boost the ones you miss." },
  { id: "quiz", group: "simulate", icon: "clock", href: "#/tools/quiz", name: "Quizzes and question bank", g3d: "flame clock quiz", line: "Practice, timed and adaptive quizzes, and every practice question on Gradify in one bank." },
  { id: "games", group: "simulate", icon: "trophy", href: "#/tools/games", name: "Key-term games", g3d: "trophy game play", line: "Match, Speed round and Missing letters, for the key terms of any topic." },
  // progress
  { id: "projects", group: "simulate", icon: "briefcase", href: "#/tools/projects", name: "Projects for XP", g3d: "briefcase project portfolio", line: "Real projects, step by step, for XP and a portfolio to show." },
];
// the folders, in the order a piece of work goes: get it in, make something of it, test yourself on it
const GROUPS = [["capture", "Capture"], ["synthesize", "Synthesize"], ["simulate", "Simulate"]];
// one tap to the four things done most
const QUICK = [["upload", "Photo notes", "#/new"], ["checklist", "Paste notes", "#/tools/convert"], ["layers", "Flashcards", "#/tools/cards/new"], ["mic", "Voice quiz", "#/ai/voice"]];
let shownGroup = "all", typed = "";   // the hub as it was left, for coming back to it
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
export const backLink = (to = "#/tools", label = "Tools") => `<a class="back tl-back" href="${to}">← ${label}</a>`;

async function hub(view, ctx) {
  const [lim, docs, cards] = await Promise.all([limited(ctx.store), ctx.store.listDocuments().catch(() => []), ctx.store.listCards().catch(() => [])]);
  const ds = decks(), ms = maps();
  const counts = { cards: ds.length && fmt(ds.length, "deck", "decks"), map: ms.length && fmt(ms.length, "map", "maps") };
  const inDoc = new Map(); for (const c of cards) inDoc.set(c.document_id, (inDoc.get(c.document_id) || 0) + 1);
  const made = [
    ...docs.map((d) => ({ href: `#/deck/${d.id}`, ic: "layers", title: d.title || "Untitled deck", kind: "Deck", count: fmt(inDoc.get(d.id) || 0, "card", "cards") })),
    ...ds.map((d) => ({ href: `#/tools/cards/${d.id}`, ic: "layers", title: d.title || "Untitled deck", kind: "Flashcards", count: d.summary || "" })),
    ...ms.map((m) => ({ href: `#/tools/map/${m.id}`, ic: "share", title: m.title || "Untitled map", kind: "Mind map", count: fmt(countNodes(m.data?.nodeData) - 1, "idea", "ideas") })),
  ];
  const tile = (t) => {
    const u = lim && TOOLS[t.id] ? toolUsage(t.id) : null;
    const left = u ? (u.left > 0 ? `${u.left} of ${u.limit} free` : "Free uses done") : "";
    return `<a class="st-tile" href="${t.href}" data-find><span class="st-art" aria-hidden="true">${icon(t.icon)}</span><span class="st-front"><b>${esc(t.name)}</b><span class="st-line">${esc(t.line)}</span>${counts[t.id] || left ? `<span class="st-count">${esc(counts[t.id] || left)}</span>` : ""}</span></a>`;
  };
  view.innerHTML = `<div class="tl tl-hub">
    <header class="st-head"><h1>Studio</h1><nav aria-label="Your things"><a class="td-icon" href="#/notes" aria-label="Notes" title="Notes">${icon("feather")}</a><a class="td-icon" href="#/library" aria-label="Your library" title="Your library">${icon("book")}</a></nav></header>
    <div class="st-search"><span aria-hidden="true">${icon("search")}</span><input type="search" aria-label="Find a tool or deck" placeholder="Find a tool or deck" autocomplete="off" value="${esc(typed)}"><kbd aria-hidden="true">${isMac() ? "⌘K" : "Ctrl K"}</kbd></div>
    <nav class="st-quick" aria-label="Quick tools">${QUICK.map(([ic, label, href]) => `<a href="${href}"><span aria-hidden="true">${icon(ic)}</span>${label}</a>`).join("")}</nav>
    <div class="chipbar" role="group" aria-label="Show">${[["all", "All"], ...GROUPS, ["mine", "My work"]].map(([k, label]) => `<button type="button" data-show="${k}" aria-pressed="${k === shownGroup}">${label}</button>`).join("")}</div>
    ${GROUPS.map(([g, label]) => { const tools = TOOL_LIST.filter((t) => t.group === g); return `<details class="hub-folder st-folder" data-acc="${g}"><summary><h2>${label}</h2><span class="st-peek" aria-hidden="true">${tools.slice(0, 5).map((t) => `<i>${icon(t.icon)}</i>`).join("")}</span><span class="st-n">${fmt(tools.length, "tool", "tools")}</span></summary><div class="st-grid">${tools.map(tile).join("")}</div></details>`; }).join("")}
    <section class="st-mine" aria-labelledby="st-mine-h"><h2 id="st-mine-h">My work</h2>${made.length ? `<div class="st-list">${made.map((m) => `<a class="st-row" href="${esc(m.href)}" data-find><span class="st-art" aria-hidden="true">${icon(m.ic)}</span><span class="st-txt"><b>${esc(m.title)}</b><span class="sub">${m.kind}</span></span><span class="st-count">${esc(m.count)}</span></a>`).join("")}</div>` : `<p class="sub">Nothing yet. Decks and mind maps you make appear here.</p>`}</section>
    <p class="sub st-nomatch" role="status" hidden>Nothing matches that.</p>
    <p class="sub tl-where">${whereHtml()}</p>
  </div>`;
  wireHub(view.querySelector(".tl-hub"));
}
// the filter strip and the search box narrow what's shown; which folders are open is remembered between visits
function wireHub(root) {
  const input = root.querySelector(".st-search input"), folders = [...root.querySelectorAll(".st-folder")];
  const open = new Set(pref("studio", "open", ["capture"]));
  const paint = () => {
    const q = typed.trim().toLowerCase();
    let any = false;
    for (const part of [...folders, root.querySelector(".st-mine")]) {
      const mine = !part.dataset.acc, wanted = q || shownGroup === "all" || shownGroup === (mine ? "mine" : part.dataset.acc);
      let hits = 0;
      part.querySelectorAll("[data-find]").forEach((a) => { a.hidden = Boolean(q) && !a.textContent.toLowerCase().includes(q); hits += !a.hidden; });
      part.hidden = !wanted || Boolean(q && !hits);
      // searching, or asking for one folder, opens it; otherwise it's as the learner left it
      if (!mine) part.open = q || shownGroup === part.dataset.acc ? true : open.has(part.dataset.acc);
      any ||= !part.hidden;
    }
    root.querySelector(".st-nomatch").hidden = any;
  };
  // only the learner's own taps are remembered, not what the search or a filter opened
  folders.forEach((f) => f.querySelector("summary").addEventListener("click", () => setTimeout(() => { if (typed.trim()) return; if (f.open) open.add(f.dataset.acc); else open.delete(f.dataset.acc); setPref("studio", "open", [...open]); })));
  input.addEventListener("input", () => { typed = input.value; paint(); });
  wireChipbar(root.querySelector(".chipbar"), (show) => { shownGroup = show; paint(); });
  // ⌘K / Ctrl K goes to this box; pressed again (or from the Search buttons) it opens search across Gradify
  const onKey = (e) => {
    if (!input.isConnected) return removeEventListener("keydown", onKey, true);
    if (e.isTrusted && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && document.activeElement !== input && input.offsetParent) { e.preventDefault(); e.stopImmediatePropagation(); input.focus(); }
  };
  addEventListener("keydown", onKey, true);
  paint();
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
    <p class="tl-hint sub">Search by a lesson's title, key terms or headings.</p><ol class="tl-results" aria-live="polite"></ol>`;
  const input = el.querySelector("input"), sel = el.querySelector("select"), list = el.querySelector(".tl-results"), hint = el.querySelector(".tl-hint");
  loadIndex().then((ix) => { sel.innerHTML += ix.courses.map((c) => `<option value="${esc(c.slug)}">${esc(c.name)}</option>`).join(""); hint.textContent = `${ix.lessons.length.toLocaleString("en-GB")} lessons in ${ix.courses.length} subjects. Search by title, key terms or headings.`; }).catch((e) => { hint.textContent = e.message; });
  let timer = 0, hits = [];
  const run = async () => {
    const q = input.value.trim();
    if (q.length < 2) { list.innerHTML = ""; return; }
    hits = await searchLessons(q, { course: sel.value || null, limit: 25 });
    list.innerHTML = hits.length ? hits.map((h, i) => `<li class="tl-hit" data-i="${i}"><button type="button" class="tl-open" aria-expanded="false"><span class="tl-c" style="--c:${esc(h.c.accent || "#8b3dff")}">${esc(h.c.name)}</span><b>${esc(h.title)}</b><span class="sub">${esc([h.module, h.unitTitle].filter(Boolean).join(" · "))}</span>${h.terms.length ? `<span class="tl-terms">${h.terms.slice(0, 4).map(esc).join(" · ")}</span>` : ""}</button><div class="tl-facts" hidden></div></li>`).join("")
      : `<li class="sub tl-none">No lesson matches "${esc(q)}". Try fewer or different words.</li>`;
  };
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
    const all = e.target.closest("[data-all]");
    if (all) { const g = h.groups[+all.dataset.all]; g.facts.forEach((f) => { if (!o.isOn(factKey(h, f))) o.onToggle(h, g, f, true); }); paintFacts(box, h); }
  });
  const paintFacts = (box, h) => {
    box.innerHTML = `${o.actions ? `<div class="tl-acts">${o.actions(h)}</div>` : ""}${h.groups.map((g, gi) => `<fieldset><legend>${esc(g.section)} <button type="button" class="tl-mini" data-all="${gi}">Add all</button></legend>${g.facts.map((f, fi) => `<label class="tl-fact"><input type="checkbox" class="tl-switch" data-f="${gi}:${fi}" ${o.isOn(factKey(h, f)) ? "checked" : ""}><span><span class="tl-kind">${esc(KINDS[f.kind] || "")}</span>${esc(f.text)}</span></label>`).join("")}</fieldset>`).join("")}`;
  };
  return { refresh: () => list.querySelectorAll(".tl-hit").forEach((li) => { const box = li.querySelector(".tl-facts"); if (!box.hidden && hits[+li.dataset.i].groups) paintFacts(box, hits[+li.dataset.i]); }), focus: () => input.focus() };
}
const KINDS = { term: "Term", formula: "Formula", example: "Example", mistake: "Mistake", key: "Key", safety: "Safety", point: "" };

// ---------- the search page ----------
// picked facts travel to the map or card creator through sessionStorage
export const PICK = "gradify.tools.pick";
async function searchPage(view, ctx) {
  view.innerHTML = `<div class="tl">${backLink()}<div class="deck-head"><div><span class="kicker lo-kicker">Tools</span><h1>Lesson search</h1><p class="sub">Every lesson on Gradify in one search. Open a lesson to see its facts, pick the ones you want, and send them to a mind map or flashcards.</p></div></div>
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
