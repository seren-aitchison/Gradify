// Reading a lesson: the learner's own layer on the page (docs/LESSON-MECHANICS.md). Mounted by kit/course/course.js
// for each lesson; the pure parts (anchors, merging, formulas) are kit/course/reading.js.
//
//   Highlights        select text in the notes: a small toolbar offers a colour, a note, a flashcard, a question,
//                     a folder and Listen. A highlight is kept as its words (not positions), so edits to the lesson
//                     don't lose it. Tapping one offers the same, and Remove.
//   Notes             the lesson's own note (the same one its ••• menu edits) and every highlight, note and
//                     bookmarked section, in one drawer, each a jump back to its place
//   Section tools     each section's heading: a bookmark, and a menu (Copy link, Listen from here, Add a note,
//                     Report a problem with this section)
//   Listen            the lesson read aloud, a section at a time, with a small player (pause, back, next, speed)
//   Diagram notes     a note under any diagram, from its own buttons
//
// mountReading(ctx) → { stop, openNotes, listen, count }

import { esc } from "./notes.js";
import { uiIcon as ic } from "../ui/icons.js";
import { openModal, openDrawer } from "../ui/overlay.js";
import { anchorOf, locate, highlightsOf, putHighlight, dropHighlight, sectionMarksOf, sectionMarked, markSection, COLOURS } from "./reading.js";

const SKIP = "button:not(.co-term), svg, figure, .co-ixslot, .aq, .cx-sectools, .co-tip, .gd-acts, script, style, .cx-hlnote";
const plain = (s) => String(s ?? "").replace(/\*\*|`/g, "").trim();
const short = (s, n = 90) => { const t = String(s ?? "").replace(/\s+/g, " ").trim(); return t.length > n ? `${t.slice(0, n - 1)}…` : t; };
const newId = () => Math.random().toString(36).slice(2, 9);
/** a hint shown the first time something happens on this device, then never again (the change speaks for itself) */
const once = (key, show) => { try { if (localStorage.getItem(`gradify.hint.${key}`)) return; localStorage.setItem(`gradify.hint.${key}`, "1"); } catch { /* storage off: show it */ } show(); };

/** the text of a section as the walker sees it, and its text nodes with their offsets */
function textOf(sec) {
  const nodes = []; let text = "";
  const walk = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement?.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  for (let n = walk.nextNode(); n; n = walk.nextNode()) { nodes.push([n, text.length]); text += n.nodeValue; }
  return { text, nodes };
}
/** a point in the page (node, offset) as an offset into the section's text, or -1 if it isn't in its text */
function offsetOf(sec, node, off) {
  const { nodes } = textOf(sec);
  if (node.nodeType === 3) { const hit = nodes.find(([n]) => n === node); return hit ? hit[1] + off : -1; }
  // a point between elements: the length of all the text before it
  const r = document.createRange(); r.setStart(node, off); let n = 0;
  for (const [t, at] of nodes) if (r.comparePoint(t, 0) < 0) n = at + t.nodeValue.length;
  return n;
}
/** wrap [a, b) of a section's text in <mark> elements (one per text node it crosses) */
function wrap(sec, a, b, make) {
  const { nodes } = textOf(sec), out = [];
  for (const [n, at] of nodes) {
    const s = Math.max(a, at), e = Math.min(b, at + n.nodeValue.length); if (s >= e) continue;
    let mid = n; if (s > at) mid = n.splitText(s - at);
    if (e - s < mid.nodeValue.length) mid.splitText(e - s);
    const m = make(); mid.replaceWith(m); m.append(mid); out.push(m);
  }
  return out;
}
const unwrap = (m) => { const p = m.parentNode; if (!p) return; while (m.firstChild) p.insertBefore(m.firstChild, m); m.remove(); p.normalize(); };

export function mountReading(ctx) {
  const { main, S, save, lesson: l, N, res, store, toast, organise, report, addCards, href, onChange = () => {} } = ctx;
  const id = l.id, stops = [];
  const prose = main.querySelector(".co-prose"); if (!prose) return { stop() {}, openNotes() {}, listen() {}, count: () => 0 };
  const sections = () => [...prose.querySelectorAll("section[id^='co-s']")];
  const secTitle = (sec) => plain(sec?.querySelector("h2, h3")?.firstChild?.textContent || sec?.querySelector("h2, h3")?.textContent || "");
  const changed = () => { save(); onChange(); paintCount(); };

  // ---------- highlights on the page ----------
  function paintHighlights() {
    prose.querySelectorAll("mark.cx-hl").forEach(unwrap);
    prose.querySelectorAll(".cx-hlnote").forEach((x) => x.remove());
    for (const h of highlightsOf(S, id)) {
      const sec = document.getElementById(h.sec); if (!sec || !prose.contains(sec) || !h.q) continue;
      const at = locate(textOf(sec).text, h); if (!at) continue;
      const marks = wrap(sec, at[0], at[1], () => { const m = document.createElement("mark"); m.className = `cx-hl c-${h.c || "yellow"}${h.note ? " has-note" : ""}`; m.dataset.hl = h.id; m.tabIndex = -1; return m; });
      if (!marks.length) continue;
      marks[0].tabIndex = 0; marks[0].setAttribute("role", "button"); marks[0].setAttribute("aria-label", `Your highlight${h.note ? ", with a note" : ""}: ${short(h.q, 60)}`);
      // an annotation: the note sits in the margin beside the passage it's about, a tap away
      if (h.note) marks.at(-1).insertAdjacentHTML("afterend", `<button type="button" class="cx-hlnote" data-hlnote="${esc(h.id)}" title="${esc(short(h.note, 200))}" aria-label="Your note: ${esc(short(h.note, 200))}">${ic("notes")}</button>`);
    }
  }

  // ---------- the selection toolbar ----------
  const bar = document.createElement("div");
  bar.className = "cx-selbar"; bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", "Highlight and use this passage"); bar.hidden = true;
  const tools = (forMark) => `<span class="cx-selc">${COLOURS.map(([c, n]) => `<button type="button" class="cx-swatch c-${c}" data-c="${c}" aria-label="${forMark ? `Make it ${n.toLowerCase()}` : `Highlight in ${n.toLowerCase()}`}" title="${n}"></button>`).join("")}</span>
    <button type="button" data-do="note" aria-label="Add a note">${ic("notes")}<span>Note</span></button>
    <button type="button" data-do="card" aria-label="Make a flashcard">${ic("cards")}<span>Flashcard</span></button>
    <button type="button" data-do="ask" aria-label="Make a practice question">${ic("target")}<span>Question</span></button>
    <button type="button" data-do="save" aria-label="Save to a folder">${ic("inbox")}<span>Save</span></button>
    <button type="button" data-do="listen" aria-label="Listen to it" ${globalThis.speechSynthesis ? "" : "hidden"}>${ic("listen")}<span>Listen</span></button>
    ${forMark ? `<button type="button" data-do="remove" class="cx-seldel" aria-label="Remove the highlight">${ic("trash")}<span>Remove</span></button>` : ""}`;
  document.body.append(bar);
  let pending = null;   // { sec, a, b } for a fresh selection, or { hl } for a tapped highlight
  const place = (rect) => {
    const coarse = matchMedia("(pointer: coarse)").matches, w = bar.offsetWidth, h = bar.offsetHeight;
    const left = Math.min(Math.max(8, rect.left + rect.width / 2 - w / 2), innerWidth - w - 8);
    // on a phone the browser's own menu sits above a selection, so this goes below it
    const above = !coarse && rect.top - h - 10 > 64;
    bar.style.left = `${Math.round(left)}px`; bar.style.top = `${Math.round(above ? rect.top - h - 10 : rect.bottom + 12)}px`;
  };
  const hideBar = () => { bar.hidden = true; pending = null; };
  function showForSelection() {
    const sel = getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) { if (pending && !pending.hl) hideBar(); return; }
    const r = sel.getRangeAt(0), sec = r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer.closest("section[id^='co-s']") : r.commonAncestorContainer.parentElement?.closest("section[id^='co-s']");
    if (!sec || !prose.contains(sec) || String(sel).trim().length < 2) { hideBar(); return; }
    const a = offsetOf(sec, r.startContainer, r.startOffset), b = offsetOf(sec, r.endContainer, r.endOffset);
    if (a < 0 || b <= a) { hideBar(); return; }
    pending = { sec, a, b };
    bar.innerHTML = tools(false); bar.hidden = false; place(r.getBoundingClientRect());
  }
  function showForMark(m) {
    const h = highlightsOf(S, id).find((x) => x.id === m.dataset.hl); if (!h) return;
    pending = { hl: h };
    bar.innerHTML = tools(true); bar.hidden = false; place(m.getBoundingClientRect());
    bar.querySelector(`[data-c="${h.c || "yellow"}"]`)?.setAttribute("aria-pressed", "true");
  }
  let selT = 0;
  const onSel = () => { clearTimeout(selT); selT = setTimeout(showForSelection, 180); };
  document.addEventListener("selectionchange", onSel); stops.push(() => document.removeEventListener("selectionchange", onSel));
  const onDown = (e) => { if (!bar.hidden && !bar.contains(e.target) && !e.target.closest?.("mark.cx-hl")) { if (pending?.hl) hideBar(); } };
  document.addEventListener("pointerdown", onDown); stops.push(() => document.removeEventListener("pointerdown", onDown));
  const onKey = (e) => { if (e.key === "Escape" && !bar.hidden) { hideBar(); getSelection()?.removeAllRanges(); } };
  addEventListener("keydown", onKey); stops.push(() => removeEventListener("keydown", onKey));
  // scrolling moves the toolbar with the selection (a tapped highlight's toolbar just closes)
  const onScroll = () => { if (bar.hidden) return; if (pending?.hl) { hideBar(); return; } const sel = getSelection(); if (sel?.rangeCount && !sel.isCollapsed) place(sel.getRangeAt(0).getBoundingClientRect()); else hideBar(); };
  addEventListener("scroll", onScroll, { passive: true }); stops.push(() => removeEventListener("scroll", onScroll));
  bar.addEventListener("mousedown", (e) => e.preventDefault());   // keep the selection while a button is pressed
  prose.addEventListener("click", (e) => {
    const n = e.target.closest("[data-hlnote]"); if (n) { const h = highlightsOf(S, id).find((x) => x.id === n.dataset.hlnote); if (h) noteFor(h); return; }
    const m = e.target.closest("mark.cx-hl"); if (m && getSelection()?.isCollapsed !== false) showForMark(m);
  });
  prose.addEventListener("keydown", (e) => { const m = e.target.closest?.("mark.cx-hl"); if (m && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); showForMark(m); bar.querySelector("button")?.focus(); } });

  /** the selection kept as a highlight (or the tapped one), in a colour */
  function commit(colour) {
    if (pending?.hl) { const h = putHighlight(S, id, pending.hl.id, { c: colour || pending.hl.c || "yellow" }); changed(); paintHighlights(); return { id: pending.hl.id, ...h }; }
    if (!pending?.sec) return null;
    const { sec, a, b } = pending, an = anchorOf(textOf(sec).text, a, b), hid = newId();
    const h = putHighlight(S, id, hid, { sec: sec.id, ...an, c: colour || "yellow" });
    getSelection()?.removeAllRanges(); changed(); paintHighlights();
    return { id: hid, ...h };
  }
  bar.addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.c) { commit(b.dataset.c); hideBar(); return; }
    const what = b.dataset.do, wasMark = Boolean(pending?.hl);
    if (what === "remove" && pending?.hl) { const h = pending.hl; dropHighlight(S, id, h.id); changed(); paintHighlights(); hideBar(); toast("Highlight removed.", { undo: () => { putHighlight(S, id, h.id, { sec: h.sec, q: h.q, pre: h.pre, post: h.post, c: h.c, note: h.note, ask: h.ask }); changed(); paintHighlights(); } }); return; }
    if (what === "listen") { const t = wasMark ? pending.hl.q : String(getSelection()); hideBar(); speakText(t); return; }
    const h = commit(wasMark ? null : "yellow"); hideBar(); if (!h) return;
    if (what === "note") noteFor(h);
    else if (what === "card") cardFor(h, "card");
    else if (what === "ask") cardFor(h, "ask");
    else if (what === "save") organise(hlResource(h), "folders");
  });
  stops.push(() => bar.remove());

  // a highlight as something Gradify can keep in a folder or link to: it opens the lesson at that passage
  const hlResource = (h) => ctx.resource({ rid: `page:${href(h.sec)}?hl=${h.id}`, title: `“${short(h.q, 70)}”`, sub: `Highlight · ${l.title}`, href: `${href(h.sec)}?hl=${h.id}` });

  // ---------- notes and cards from a passage ----------
  function noteFor(h) {
    const m = openModal({ title: h.note ? "Your note" : "Add a note", body: `<form class="cx-noteform"><blockquote class="cx-quote c-${esc(h.c || "yellow")}">${esc(short(h.q, 280))}</blockquote>
      <label><span class="sr-only">Your note</span><textarea name="note" rows="4" maxlength="2000" placeholder="In your own words: what it means, why it matters, what to remember">${esc(h.note || "")}</textarea></label></form>`,
      actions: [...(h.note ? [{ label: "Delete note", run: () => { putHighlight(S, id, h.id, { note: "" }); changed(); paintHighlights(); paintFigureNotes(); } }] : []), { label: "Cancel" }, { label: "Save note", primary: true, run: () => { const v = m.box.querySelector("textarea").value.trim(); putHighlight(S, id, h.id, { note: v }); changed(); paintHighlights(); paintFigureNotes(); if (v) once("hl-note", () => toast("Note kept with the passage. All your notes are under Notes.", { key: "hl-note" })); } }] });
    setTimeout(() => m.box.querySelector("textarea")?.focus(), 40);
  }
  // a flashcard (question → the passage) or a practice question (explain it → the passage), into the learner's own
  // set for this lesson, so it's reviewed with the rest
  function cardFor(h, kind) {
    const q = short(h.q, 500), words = q.split(/\s+/).length, title = secTitle(document.getElementById(h.sec)) || l.title;
    const front = kind === "ask" ? (words <= 6 ? `Explain ${q.replace(/[.:;,]$/, "")}, and why it matters in ${title.toLowerCase()}.` : `In your own words: ${title}. What does this passage tell you?`) : (words <= 6 ? `What is ${q.replace(/[.:;,]$/, "")}?` : `${title}: what's the key point here?`);
    const m = openModal({ title: kind === "ask" ? "Make a practice question" : "Make a flashcard", body: `<form class="cx-cardform"><label><span>${kind === "ask" ? "Question" : "Front"}</span><textarea name="front" rows="2" maxlength="500">${esc(front)}</textarea></label>
      <label><span>${kind === "ask" ? "What a good answer includes" : "Back"}</span><textarea name="back" rows="3" maxlength="2000">${esc(q)}</textarea></label>
      <p class="gx-note">It goes into <b>${esc(l.title)}: your cards</b>, reviewed with your other flashcards${kind === "ask" ? ", and appears under Check yourself in this lesson" : ""}.</p></form>`,
      actions: [{ label: "Cancel" }, { label: kind === "ask" ? "Add the question" : "Add the flashcard", primary: true, run: () => {
        const f = m.box.querySelector("[name=front]").value.trim(), b = m.box.querySelector("[name=back]").value.trim();
        if (!f || !b) { m.box.querySelector(f ? "[name=back]" : "[name=front]").focus(); return false; }
        if (kind === "ask") { putHighlight(S, id, h.id, { ask: { q: f, a: b } }); changed(); paintAsks(); }
        addCards([{ front: f, back: b, topic: title, kind: kind === "ask" ? "why" : "definition", source_quote: h.q }]).then((n) => toast(n ? `${kind === "ask" ? "Question" : "Flashcard"} added to <b>${esc(l.title)}: your cards</b>.` : "Kept on this device.", { key: "hl-card" })).catch(() => toast("Couldn't add it just now. Try again in a moment.", { tone: "warn" }));
      } }] });
    setTimeout(() => m.box.querySelector("[name=front]")?.select(), 40);
  }

  // ---------- your questions, in Check yourself ----------
  function paintAsks() {
    main.querySelector(".cx-asks")?.remove();
    const asks = highlightsOf(S, id).filter((h) => h.ask?.q); if (!asks.length) return;
    const at = main.querySelector("#co-check") || main.querySelector(".co-finish"); if (!at) return;
    at.insertAdjacentHTML(at.id === "co-check" ? "beforeend" : "beforebegin", `<section class="cx-asks" aria-label="Your own questions"><h4>${ic("target")} Your own questions</h4><ol>${asks.map((h) => `<li><p>${esc(h.ask.q)}</p><details><summary>Show what a good answer includes</summary><p>${esc(h.ask.a)}</p></details></li>`).join("")}</ol></section>`);
  }

  // ---------- section tools: a bookmark and a small menu on each heading ----------
  function paintSectionTools() {
    for (const sec of sections()) {
      const h = sec.querySelector("h2, h3"); if (!h || h.querySelector(".cx-sectools")) continue;
      h.querySelector(".cx-seclink")?.remove();
      const on = sectionMarked(S, id, sec.id), t = secTitle(sec);
      h.insertAdjacentHTML("beforeend", `<span class="cx-sectools"><button type="button" class="cx-secb" data-secmark="${sec.id}" aria-pressed="${on}" aria-label="Bookmark this section: ${esc(t)}" title="Bookmark this section">${ic(on ? "bookmarked" : "bookmark")}</button><button type="button" class="cx-secb" data-secmenu="${sec.id}" aria-haspopup="menu" aria-expanded="false" aria-label="More for this section: ${esc(t)}" title="More for this section">${ic("more")}</button></span>`);
    }
  }
  const menu = document.createElement("div"); menu.className = "gx-ram cx-secmenu"; menu.setAttribute("role", "menu"); menu.hidden = true; document.body.append(menu); stops.push(() => menu.remove());
  let menuFor = null, menuBtn = null;
  const closeMenu = (refocus) => { if (menu.hidden) return; menu.hidden = true; menuBtn?.setAttribute("aria-expanded", "false"); if (refocus) menuBtn?.focus(); };
  function openMenu(btn, sec) {
    menuFor = sec; menuBtn = btn;
    const item = (k, icon, b, s = "") => `<button type="button" role="menuitem" data-sm="${k}">${ic(icon)}<span><b>${b}</b>${s ? `<small>${s}</small>` : ""}</span></button>`;
    const on = sectionMarked(S, id, sec.id);
    menu.innerHTML = `<p class="gx-ram-h">${esc(secTitle(sec))}</p>${item("mark", on ? "bookmarked" : "bookmark", on ? "Remove the bookmark" : "Bookmark this section", "Find it again under Notes")}${item("note", "notes", "Add a note", "On the whole section")}${globalThis.speechSynthesis ? item("listen", "listen", "Listen from here") : ""}${item("link", "link", "Copy a link to it")}${item("card", "cards", "Flashcard from it", "Its heading and first lines")}<hr class="gx-ram-sep">${item("report", "alert", "Report a problem", "Something wrong or unclear here")}`;
    const r = btn.getBoundingClientRect(); menu.hidden = false;
    menu.style.position = "fixed"; menu.style.top = `${Math.round(r.bottom + 6 + menu.offsetHeight > innerHeight - 8 ? Math.max(8, r.top - menu.offsetHeight - 6) : r.bottom + 6)}px`; menu.style.left = `${Math.round(Math.max(8, Math.min(r.right - menu.offsetWidth, innerWidth - menu.offsetWidth - 8)))}px`;
    btn.setAttribute("aria-expanded", "true"); menu.querySelector("[role=menuitem]")?.focus();
  }
  menu.addEventListener("keydown", (e) => {
    const xs = [...menu.querySelectorAll("[role=menuitem]")], i = xs.indexOf(document.activeElement);
    if (e.key === "Escape") { e.preventDefault(); closeMenu(true); } else if (e.key === "ArrowDown") { e.preventDefault(); xs[(i + 1) % xs.length]?.focus(); } else if (e.key === "ArrowUp") { e.preventDefault(); xs[(i - 1 + xs.length) % xs.length]?.focus(); } else if (e.key === "Tab") closeMenu();
  });
  menu.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sm]"); if (!b || !menuFor) return;
    const sec = menuFor, t = secTitle(sec); closeMenu();
    if (b.dataset.sm === "mark") prose.querySelector(`[data-secmark="${CSS.escape(sec.id)}"]`)?.click();
    else if (b.dataset.sm === "link") ctx.copyLink(href(sec.id), "Link to this section copied");
    else if (b.dataset.sm === "listen") listen(sec);
    else if (b.dataset.sm === "report") report(t);
    else if (b.dataset.sm === "note") {
      // a note on the whole section: kept like a highlight of its heading
      const { text } = textOf(sec), at = locate(text, { q: t, pre: "", post: "" }) || [0, Math.min(text.length, t.length)];
      let h = highlightsOf(S, id).find((x) => x.sec === sec.id && x.whole);
      if (!h) { const hid = newId(); h = { id: hid, ...putHighlight(S, id, hid, { sec: sec.id, ...anchorOf(text, at[0], at[1]), c: "none", whole: true }) }; }
      noteFor(h);
    } else if (b.dataset.sm === "card") {
      const p = sec.querySelector("p"); const back = short(p?.textContent || "", 400);
      cardFor({ id: newId(), sec: sec.id, q: back || t }, "card");
    }
  });
  const onDocClick = (e) => { if (!menu.hidden && !menu.contains(e.target) && !e.target.closest("[data-secmenu]")) closeMenu(); };
  document.addEventListener("click", onDocClick); stops.push(() => document.removeEventListener("click", onDocClick));
  prose.addEventListener("click", (e) => {
    const m = e.target.closest("[data-secmark]");
    if (m) { const on = !sectionMarked(S, id, m.dataset.secmark); markSection(S, id, m.dataset.secmark, on); changed(); m.setAttribute("aria-pressed", String(on)); m.innerHTML = ic(on ? "bookmarked" : "bookmark"); if (on) once("secmark", () => toast("Section bookmarked. Find it under Notes.", { key: "secmark" })); return; }
    const b = e.target.closest("[data-secmenu]"); if (b) { e.stopPropagation(); if (!menu.hidden && menuBtn === b) closeMenu(); else openMenu(b, document.getElementById(b.dataset.secmenu)); }
  });

  // ---------- notes on diagrams ----------
  function paintFigureNotes() {
    main.querySelectorAll(".co-prose figure.gd, .co-prose .gd").forEach((fig, k) => {
      const key = fig.id || fig.dataset.dg || `fig${k + 1}`, sec = fig.closest("section[id^='co-s']"); if (!sec) return;
      const h = highlightsOf(S, id).find((x) => x.fig === key);
      fig.querySelector(".cx-fignote")?.remove();
      const acts = fig.querySelector(".gd-acts");
      if (acts && !acts.querySelector("[data-fignote]")) acts.insertAdjacentHTML("beforeend", `<button type="button" class="gd-btn gd-ghost" data-fignote="${esc(key)}">Your note</button>`);
      if (h?.note) (fig.querySelector("figcaption") || fig).insertAdjacentHTML("afterend", `<p class="cx-fignote"><b>Your note</b> ${esc(h.note)} <button type="button" class="gx-link" data-fignote="${esc(key)}">Edit</button></p>`);
    });
  }
  const onFigNote = (e) => {
    const b = e.target.closest("[data-fignote]"); if (!b) return;
    const fig = b.closest(".gd") || b.closest("figure"), sec = fig?.closest("section[id^='co-s']"); if (!sec) return;
    const key = b.dataset.fignote, cap = short(fig.querySelector("figcaption")?.textContent || "This diagram", 140);
    const was = highlightsOf(S, id).find((x) => x.fig === key);
    if (was) { noteFor(was); return; }
    const hid = newId(); putHighlight(S, id, hid, { sec: sec.id, fig: key, q: cap, c: "none" });
    noteFor({ id: hid, q: cap, c: "none" });
  };
  main.addEventListener("click", onFigNote); stops.push(() => main.removeEventListener("click", onFigNote));   // main outlives the lesson

  // ---------- listen: the lesson read aloud, a section at a time ----------
  let player = null, speaking = null, rate = Number(ctx.pref?.("listenRate") || 1);
  const sayable = (sec) => { const c = sec.cloneNode(true); c.querySelectorAll(SKIP).forEach((x) => x.remove()); return c.textContent.replace(/\s+/g, " ").trim(); };
  function speakText(text, onend) {
    const synth = globalThis.speechSynthesis; if (!synth || !text) return;
    synth.cancel(); if (synth.paused) synth.resume();   // speech queued while paused would never start
    const u = new SpeechSynthesisUtterance(text.slice(0, 6000)); u.lang = "en-GB"; u.rate = rate; if (onend) u.onend = onend; synth.speak(u);
  }
  function listen(from = sections()[0]) {
    if (!globalThis.speechSynthesis || !from) { toast("This browser can't read aloud."); return; }
    stopListening();
    player = document.createElement("div"); player.className = "cx-player"; player.setAttribute("role", "region"); player.setAttribute("aria-label", "Listening to this lesson");
    document.body.append(player);
    const all = sections(); let i = Math.max(0, all.indexOf(from)), paused = false;
    const paint = () => {
      player.innerHTML = `${ic("listen")}<span class="cx-pl-t"><small>Listening · ${i + 1} of ${all.length}</small><b>${esc(secTitle(all[i]) || l.title)}</b></span>
        <button type="button" data-pl="prev" aria-label="Previous section" ${i ? "" : "disabled"}>${ic("left")}</button>
        <button type="button" data-pl="pause" aria-label="${paused ? "Carry on" : "Pause"}">${paused ? ic("play") : `<svg class="gx-ic co-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h3v12H8zM13 6h3v12h-3z" fill="currentColor"/></svg>`}</button>
        <button type="button" data-pl="next" aria-label="Next section" ${i < all.length - 1 ? "" : "disabled"}>${ic("right")}</button>
        <button type="button" data-pl="rate" aria-label="Reading speed ${rate} times">${rate}×</button>
        <button type="button" data-pl="stop" aria-label="Stop listening">${ic("close")}</button>`;
    };
    const play = () => {
      speaking?.classList.remove("cx-speaking"); speaking = all[i]; speaking.classList.add("cx-speaking");
      speaking.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      paused = false; paint();
      speakText(`${secTitle(all[i])}. ${sayable(all[i]).replace(secTitle(all[i]), "")}`, () => { if (player && !paused) { if (i < all.length - 1) { i++; play(); } else stopListening(); } });
    };
    player.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pl]"); if (!b) return;
      const synth = globalThis.speechSynthesis;
      if (b.dataset.pl === "stop") stopListening();
      else if (b.dataset.pl === "pause") { if (paused) { paused = false; synth.resume(); } else { paused = true; synth.pause(); } paint(); player.querySelector("[data-pl=pause]").focus(); }
      else if (b.dataset.pl === "next" && i < all.length - 1) { i++; play(); }
      else if (b.dataset.pl === "prev" && i > 0) { i--; play(); }
      else if (b.dataset.pl === "rate") { rate = rate >= 1.5 ? 0.8 : Math.round((rate + 0.25) * 100) / 100; ctx.setPref?.("listenRate", rate); play(); player.querySelector("[data-pl=rate]").focus(); }
    });
    play();
  }
  function stopListening() { globalThis.speechSynthesis?.cancel(); speaking?.classList.remove("cx-speaking"); speaking = null; player?.remove(); player = null; }
  stops.push(stopListening);

  // ---------- Notes: everything the learner has added to this lesson ----------
  const count = () => highlightsOf(S, id).filter((h) => h.c !== "none" || h.note).length + sectionMarksOf(S, id).length + (ctx.noteOf() ? 1 : 0);
  function paintCount() {
    const c = count();
    main.querySelectorAll("[data-strip-notes]").forEach((b) => { b.setAttribute("aria-label", c ? `Your notes (${c})` : "Your notes"); const n = b.querySelector(".cx-sa-n"); if (n) { n.textContent = c || ""; n.hidden = !c; } });
  }
  function openNotes() {
    const hs = highlightsOf(S, id), marks = sectionMarksOf(S, id), bySec = new Map();
    // in reading order: by where each passage is in its section (a diagram's or a section's note first)
    const at = (h) => { const sec = document.getElementById(h.sec); if (!sec || h.fig || h.whole) return -1; return locate(textOf(sec).text, h)?.[0] ?? 1e9; };
    for (const h of [...hs].sort((a, b) => at(a) - at(b))) { if (!bySec.has(h.sec)) bySec.set(h.sec, []); bySec.get(h.sec).push(h); }
    const order = sections().map((s) => s.id).filter((s) => bySec.has(s) || marks.some((m) => m.sec === s));
    const row = (h) => `<li class="cx-nrow"><button type="button" class="cx-njump" data-go-hl="${esc(h.id)}"><span class="cx-nsw c-${esc(h.c || "yellow")}" aria-hidden="true"></span><span>${h.fig ? `<b>Diagram</b> ` : h.whole ? `<b>The whole section</b> ` : ""}${esc(short(h.q, 160))}${h.note ? `<em>${esc(h.note)}</em>` : ""}</span></button><button type="button" class="cx-ndel" data-del-hl="${esc(h.id)}" aria-label="Remove this highlight" title="Remove">${ic("trash")}</button></li>`;
    const body = `<section class="cx-nmine"><h3>Your note on this lesson</h3><textarea class="cx-nlesson" rows="4" maxlength="4000" placeholder="Anything about the lesson as a whole: what to come back to, what clicked">${esc(ctx.noteOf())}</textarea><p class="gx-note">Kept with the lesson, and in Gradify wherever it's linked. <a href="${esc(ctx.notesHref)}">Write longer notes in Gradify Notes</a></p></section>
      ${order.length ? order.map((s) => `<section class="cx-nsec"><h3><a href="#${esc(s)}" data-go-sec="${esc(s)}">${esc(secTitle(document.getElementById(s)))}</a>${marks.some((m) => m.sec === s) ? ` <span class="cx-nmark">${ic("bookmarked")} Bookmarked</span>` : ""}</h3>${bySec.has(s) ? `<ul>${bySec.get(s).map(row).join("")}</ul>` : ""}</section>`).join("")
        : `<p class="cx-nempty">${ic("highlight")}<span><b>Nothing highlighted yet.</b> Select any words in the lesson to highlight them, add a note, or turn them into a flashcard or a question.</span></p>`}
      ${hs.some((h) => h.c !== "none") ? `<p class="cx-nfoot"><button type="button" class="gx-link cx-nall" data-all-cards>${ic("cards")} Make flashcards from all your highlights</button></p>` : ""}`;
    const d = openDrawer({ title: "Your notes", side: "right", label: `Your notes: ${l.title}`, body });
    const box = d.box || d.el;
    const ta = box.querySelector(".cx-nlesson"); let t = 0;
    ta.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { ctx.setNote(ta.value); paintCount(); }, 400); });
    d.done?.then(() => { clearTimeout(t); ctx.setNote(ta.value); paintCount(); });
    box.addEventListener("click", (e) => {
      const g = e.target.closest("[data-go-hl]");
      if (g) { e.preventDefault(); d.close(); setTimeout(() => goTo(g.dataset.goHl), 120); return; }
      const s = e.target.closest("[data-go-sec]");
      if (s) { e.preventDefault(); d.close(); setTimeout(() => ctx.jumpTo(document.getElementById(s.dataset.goSec)), 120); return; }
      const del = e.target.closest("[data-del-hl]");
      if (del) { dropHighlight(S, id, del.dataset.delHl); changed(); paintHighlights(); paintFigureNotes(); paintAsks(); del.closest("li").remove(); return; }
      if (e.target.closest("[data-all-cards]")) {
        const cards = highlightsOf(S, id).filter((h) => h.c !== "none" && h.q).map((h) => ({ front: `${secTitle(document.getElementById(h.sec)) || l.title}: ${h.q.split(/\s+/).length <= 6 ? `what is ${h.q}?` : "what's the key point here?"}`, back: h.q, topic: secTitle(document.getElementById(h.sec)) || l.title, kind: "definition", source_quote: h.q }));
        addCards(cards).then((n) => toast(`${n} flashcard${n === 1 ? "" : "s"} added to <b>${esc(l.title)}: your cards</b>.`)).catch(() => toast("Couldn't add them just now.", { tone: "warn" }));
      }
    });
  }
  /** scroll to a highlight and make it flash, so the eye finds it */
  function goTo(hid) {
    const m = prose.querySelector(`mark[data-hl="${CSS.escape(hid)}"]`) || prose.querySelector(`[data-fignote="${CSS.escape(hid)}"]`);
    const h = highlightsOf(S, id).find((x) => x.id === hid);
    if (!m) { if (h?.sec) ctx.jumpTo(document.getElementById(h.sec)); return; }
    for (let x = m.closest("details"); x; x = x.parentElement?.closest("details")) x.open = true;
    ctx.jumpTo(m); m.classList.add("cx-flash"); setTimeout(() => m.classList.remove("cx-flash"), 2200);
  }

  paintHighlights(); paintSectionTools(); paintFigureNotes(); paintAsks(); paintCount();
  // a link to a highlight (#/lesson/x/co-s2?hl=abc), from a folder or the notes list elsewhere
  { const m = /[?&]hl=([\w-]+)/.exec(location.hash); if (m) setTimeout(() => goTo(m[1]), 450); }
  return {
    stop() { stops.forEach((f) => f()); },
    openNotes, listen: (sec) => listen(sec), count,
    /** H: the selected words highlighted in yellow, without the toolbar */
    highlight() { showForSelection(); if (pending?.sec) { commit("yellow"); hideBar(); toast("Highlighted. Select it again for a note, a flashcard or a question.", { key: "hl-key" }); } }, refresh() { paintHighlights(); paintFigureNotes(); paintAsks(); paintCount(); },
  };
}

/**
 * A small menu under a button (the design system's .gx-ram look): items [{ icon, label, sub, pressed, run }], or
 * "-" for a divider. Arrow keys move, Escape closes and returns to the button. Returns { stop }.
 */
export function popMenu(btn, title, items) {
  const menu = document.createElement("div"); menu.className = "gx-ram cx-popmenu"; menu.setAttribute("role", "menu"); menu.hidden = true;
  menu.setAttribute("aria-label", title || btn.getAttribute("aria-label") || "Menu");
  document.body.append(menu);
  const list = () => (typeof items === "function" ? items() : items).filter(Boolean);
  const close = (refocus) => { if (menu.hidden) return; menu.hidden = true; btn.setAttribute("aria-expanded", "false"); if (refocus) btn.focus(); };
  const open = () => {
    const xs = list();
    // "-" is a divider; a string is a group's heading; a key shows as the ••• menu shows its keys
    menu.innerHTML = `${title ? `<p class="gx-ram-h">${esc(title)}</p>` : ""}${xs.map((x, i) => (x === "-" ? `<hr class="gx-ram-sep">` : typeof x === "string" ? `<p class="gx-ram-h cx-pm-h" role="presentation">${esc(x)}</p>` : `<button type="button" role="${x.pressed == null ? "menuitem" : "menuitemcheckbox"}" ${x.pressed == null ? "" : `aria-checked="${x.pressed}"`} ${x.key ? `aria-keyshortcuts="${esc(x.key)}"` : ""} data-i="${i}">${ic(x.icon)}<span><b>${esc(x.label)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ""}</span>${x.pressed ? `<span class="cx-pm-on" aria-hidden="true">${ic("check")}</span>` : x.key ? `<kbd aria-hidden="true">${esc(x.key.toUpperCase())}</kbd>` : ""}</button>`)).join("")}`;
    menu.hidden = false; const r = btn.getBoundingClientRect();
    menu.style.position = "fixed"; menu.style.top = `${Math.round(r.bottom + 6 + menu.offsetHeight > innerHeight - 8 ? Math.max(8, r.top - menu.offsetHeight - 6) : r.bottom + 6)}px`; menu.style.left = `${Math.round(Math.max(8, Math.min(r.right - menu.offsetWidth, innerWidth - menu.offsetWidth - 8)))}px`;
    btn.setAttribute("aria-expanded", "true"); menu.querySelector("[data-i]")?.focus();
    menu.onclick = (e) => { const b = e.target.closest("[data-i]"); if (!b) return; close(true); xs[Number(b.dataset.i)]?.run?.(); };
  };
  btn.setAttribute("aria-haspopup", "menu"); btn.setAttribute("aria-expanded", "false");
  const onBtn = () => (menu.hidden ? open() : close());
  btn.addEventListener("click", onBtn);
  menu.addEventListener("keydown", (e) => {
    const xs = [...menu.querySelectorAll("[data-i]")], i = xs.indexOf(document.activeElement);
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(true); } else if (e.key === "ArrowDown") { e.preventDefault(); xs[(i + 1) % xs.length]?.focus(); } else if (e.key === "ArrowUp") { e.preventDefault(); xs[(i - 1 + xs.length) % xs.length]?.focus(); } else if (e.key === "Tab") close();
  });
  const away = (e) => { if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) close(); };
  document.addEventListener("click", away);
  return { stop() { document.removeEventListener("click", away); btn.removeEventListener("click", onBtn); menu.remove(); } };
}
