// The Notebook (app.html#/tools/notebook): personal notes in linked pages, like RemNote or Notion.
//   [[Page name]] links to a page (made when you open it), and every page lists the pages that link to it.
//   Pages are customisable: a colour, an emoji, and templates (lecture notes, Cornell notes, revision checklist).
//   Any line can become a flashcard: write it in the flashcard creator's syntax (Front >> Back, Term :: Definition,
//   {{cloze}}), or select a line and press "Make a card". Every card in the notebook is gathered into one deck,
//   "My notebook", scheduled with spaced repetition like every other deck.
// Kept with Tools (kit/tools/store.js): in this browser, and in the learner's account when signed in.
import { pages, page, savePage, deletePage, deck, saveDeck } from "./store.js";
import { parseDeck } from "./cards.js";
import { packOf, deckOf } from "./convert.js";
import { backLink, esc, toolIcon } from "./tools.js";
import { confirmDestructive } from "../ui/overlay.js";

const NOTEBOOK_DECK = "dnotebook";
export const TEMPLATES = {
  blank: { name: "Blank page", text: "" },
  lecture: { name: "Lecture notes", text: "# Lecture: \nDate: \nModule: \n\n## Key points\n- \n\n## Terms\nTerm :: Definition\n\n## Questions to follow up\n- \n\nLinks: [[Module overview]]" },
  cornell: { name: "Cornell notes", text: "## Cues and questions\nWhat is …? >> \n\n## Notes\n- \n\n## Summary\n" },
  checklist: { name: "Revision checklist", text: "## To revise\n- [ ] \n- [ ] \n\n## Confident\n- [x] \n" },
  daily: { name: "Daily journal", text: `# ${new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}\n\n## Studied today\n- \n\n## Tomorrow\n- [ ] ` },
};
const COLOURS = ["#4641ff", "#f055dd", "#ff5a4d", "#ffc002", "#1fae8c", "#3c78d8", "#8b3dff"];

/** The [[links]] in a page's text. Pure. */
export const linksIn = (text) => [...new Set([...String(text ?? "").matchAll(/\[\[([^\]\n]{1,120})\]\]/g)].map((m) => m[1].trim()))];
/** Pages that link to `title`. Pure. */
export const backlinks = (all, title) => all.filter((p) => linksIn(p.text).some((l) => l.toLowerCase() === String(title).toLowerCase()));
/** A line turned into a card: "Term: definition" → "Term :: definition", a question → "Question >> ", anything else a cloze on its longest word. Pure. */
export function lineToCard(line) {
  const t = line.replace(/^\s*[-•*]\s+/, "").trim();
  if (!t || />>|<<|::|<>|\{\{/.test(t)) return line;
  const m = t.match(/^(.{2,80}?)\s*[:–—-]\s+(.+)$/);
  if (m) return `${m[1]} :: ${m[2]}`;
  if (/\?$/.test(t)) return `${t} >> `;
  const w = t.split(/\s+/).filter((x) => x.replace(/[^a-z]/gi, "").length > 4).sort((a, b) => b.length - a.length)[0];
  return w ? t.replace(w, `{{${w.replace(/[.,;:!?]+$/, "")}}}${w.match(/[.,;:!?]+$/)?.[0] || ""}`) : `${t} >> `;
}
/** Every card line in every page, as one deck's text, a heading per page. Pure. */
export function notebookDeckText(all) {
  return all.map((p) => { const lines = String(p.text || "").split("\n").filter((l) => />>|<<|::|<>|\{\{/.test(l)); return lines.length ? `# ${p.title}\n${lines.join("\n")}` : ""; }).filter(Boolean).join("\n\n");
}
/** Enter at the end of a list item starts the next item (an empty item ends the list). Returns the new text and caret, or null. Pure. */
export function continueList(value, pos) {
  const a = value.lastIndexOf("\n", pos - 1) + 1, line = value.slice(a, pos);
  const m = line.match(/^(\s*)(?:([-•*])(\s+\[[ xX]\])?|(\d+)([.)]))\s+(.*)$/);
  if (!m) return null;
  if (!m[6].trim()) { const v = value.slice(0, a) + value.slice(pos); return { value: v, pos: a }; }   // an empty item: leave the list
  const marker = m[4] ? `${+m[4] + 1}${m[5]}` : `${m[2]}${m[3] ? " [ ]" : ""}`, add = `\n${m[1]}${marker} `;
  return { value: value.slice(0, pos) + add + value.slice(pos), pos: pos + add.length };
}
/** Tick or untick the checkbox on line `n` (0-based). Pure. */
export function toggleCheck(text, n) {
  const ls = String(text).split("\n");
  if (!/^\s*[-•*]\s+\[[ xX]\]/.test(ls[n] ?? "")) return text;
  ls[n] = ls[n].replace(/\[( |x|X)\]/, (_, c) => (c === " " ? "[x]" : "[ ]"));
  return ls.join("\n");
}
/** Pages whose [[links]] named `from`, rewritten to name `to` (the pages that changed). Pure. */
export function relink(all, from, to) {
  const f = String(from).trim().toLowerCase();
  return all.map((p) => { const t = String(p.text || "").replace(/\[\[([^\]\n]{1,120})\]\]/g, (m, x) => (x.trim().toLowerCase() === f ? `[[${to}]]` : m)); return t === p.text ? null : { ...p, text: t }; }).filter(Boolean);
}
/** Page titles that start with, or contain, what's typed after [[. Pure. */
export function suggestTitles(all, typed, self = "") {
  const q = String(typed).trim().toLowerCase();
  return all.filter((p) => p.title && p.title !== self && (!q || p.title.toLowerCase().includes(q))).sort((a, b) => (+b.title.toLowerCase().startsWith(q)) - (+a.title.toLowerCase().startsWith(q)) || a.title.localeCompare(b.title)).slice(0, 6).map((p) => p.title);
}
/** Card lines for the plain notes on a page (lines that aren't cards already), using the notes converter. Pure. */
export function cardsFromPage(text) {
  const plain = String(text ?? "").split("\n").filter((l) => !/>>|<<|::|<>|\{\{/.test(l)).map((l) => l.replace(/^(\s*[-•*]\s+)\[[ xX]\]\s*/, "$1")).join("\n");
  const have = new Set(String(text ?? "").split("\n").map((l) => l.trim().toLowerCase()));
  return deckOf(packOf(plain, "Page")).split("\n").filter((l) => l.trim() && !/^#/.test(l) && !have.has(l.trim().toLowerCase()));
}
export const wordCount = (text) => (String(text ?? "").match(/[\p{L}\p{N}'’-]+/gu) || []).length;

/** A page's text as HTML: headings, lists, checkboxes, bold, italic, [[links]], and cards marked as cards. */
export function pageHtml(text, exists = () => true) {
  const inline = (s) => esc(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*]+)\*/g, "$1<i>$2</i>").replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[\[([^\]]+)\]\]/g, (_, t) => `<a href="#/tools/notebook/open/${encodeURIComponent(t.trim())}" class="nb-link ${exists(t.trim()) ? "" : "new"}">${t}</a>`);
  const out = []; let list = ""; const close = () => { if (list) out.push(`</${list}>`); list = ""; };
  String(text ?? "").split("\n").forEach((raw, n) => {
    const l = raw.trimEnd(), card = />>|<<|::|<>|\{\{/.test(l);
    const li = l.match(/^\s*[-•*]\s+(.*)$/), ol = l.match(/^\s*\d+[.)]\s+(.*)$/), want = li ? "ul" : ol ? "ol" : "";
    if (want !== list) { close(); if (want) { out.push(`<${want}>`); list = want; } }
    if (card && !ol) { const c = parseDeck(l)[0]; if (c) { out.push(`<div class="nb-card"><span class="tl-k">Card</span><b>${inline(c.front.replace(/\{\{…\}\}/g, "___"))}</b><span>${inline(c.back.replace(/\*\*/g, ""))}</span></div>`); return; } }
    if (li) { const box = li[1].match(/^\[( |x)\]\s*(.*)$/i); out.push(box ? `<li class="nb-check"><label><input type="checkbox" data-line="${n}" ${box[1].trim() ? "checked" : ""}> <span>${inline(box[2])}</span></label></li>` : `<li>${inline(li[1])}</li>`); return; }
    if (ol) { out.push(`<li>${inline(ol[1])}</li>`); return; }
    const h = l.match(/^(#{1,3})\s+(.*)$/);
    if (h) out.push(`<h${h[1].length + 1}>${inline(h[2])}</h${h[1].length + 1}>`);
    else if (/^\s*(-{3,}|\*{3,})\s*$/.test(l)) out.push("<hr>");
    else if (/^>\s?/.test(l)) out.push(`<blockquote>${inline(l.replace(/^>\s?/, ""))}</blockquote>`);
    else if (l.trim()) out.push(`<p>${inline(l)}</p>`);
  });
  close();
  return out.join("");
}

export async function renderNotebook(view, ctx, [act, arg]) {
  if (act === "open" && arg) {
    // open a page by its title, making it if it's new
    const title = decodeURIComponent(arg), p = pages().find((x) => x.title.toLowerCase() === title.toLowerCase()) || savePage({ title, text: "", colour: COLOURS[pages().length % COLOURS.length], emoji: "📄" });
    location.replace(`#/tools/notebook/${p.id}`); return;
  }
  const all = pages();
  let cur = act && act !== "new" ? page(act) : null;
  if (act === "new") { cur = savePage({ title: "Untitled", text: TEMPLATES[arg]?.text || "", colour: COLOURS[all.length % COLOURS.length], emoji: "📄" }); location.replace(`#/tools/notebook/${cur.id}`); return; }
  if (!cur && all.length) { location.replace(`#/tools/notebook/${all[0].id}`); return; }
  view.innerHTML = `<div class="tl tl-wide">${backLink()}<div class="deck-head tl-headrow">${toolIcon("notebook", 72)}<div><span class="kicker lo-kicker">Notes and creation</span><h1>Notebook</h1><p class="sub">Your own notes, as linked pages. Type <code>[[</code> a page name <code>]]</code> to link pages. Any line can become a flashcard: write <code>Front &gt;&gt; Back</code> or <code>Term :: Definition</code>, or put the cursor on a line and press <b>Make a card</b>.</p></div></div>
    <div class="nb">
      <aside class="nb-side panel glass"><input type="search" class="nb-find" placeholder="Search your notebook" aria-label="Search your notebook">
        <div class="nb-new"><select aria-label="Template">${Object.entries(TEMPLATES).map(([k, t]) => `<option value="${k}">${t.name}</option>`).join("")}</select><button type="button" class="btn btn-primary lg btn-sm" data-new><span>+ New page</span></button></div>
        <ul class="nb-pages"></ul>
        <button type="button" class="btn btn-light lg btn-sm" data-review><span>Review my notebook cards</span></button><p class="sub nb-count"></p></aside>
      <section class="nb-main">${cur ? `<div class="nb-head panel glass" style="--c:${esc(cur.colour || COLOURS[0])}"><button type="button" class="nb-emoji" aria-label="Change the page's emoji">${esc(cur.emoji || "📄")}</button><input class="tl-title" value="${esc(cur.title)}" aria-label="Page title">
          <div class="nb-colours">${COLOURS.map((c) => `<button type="button" style="background:${c}" data-colour="${c}" aria-label="Colour ${c}" aria-pressed="${c === cur.colour}"></button>`).join("")}</div>
          <div class="tl-bar"><button type="button" class="btn btn-ghost lg btn-sm" data-card><span>Make a card</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-auto title="Make suggested cards from the plain notes on this page"><span>Suggest cards</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-mode><span>Preview</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-md title="Download this page as a Markdown file"><span>Download .md</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-del><span>Delete</span></button></div></div>
        <div class="nb-edit"><textarea class="nb-text" spellcheck="true" aria-label="Page">${esc(cur.text || "")}</textarea><div class="nb-suggest" role="listbox" aria-label="Pages to link" hidden></div></div><div class="nb-view panel glass" hidden></div><p class="sub nb-status" aria-live="polite"></p>
        <div class="nb-back panel glass"></div>` : `<div class="empty-state panel glass"><h3>Your notebook is empty</h3><p class="sub">Start a page: pick a template on the left and press New page.</p></div>`}</section></div></div>`;
  const list = view.querySelector(".nb-pages"), find = view.querySelector(".nb-find");
  const paintList = () => { const q = find.value.trim().toLowerCase(), ps = pages().filter((p) => !q || p.title.toLowerCase().includes(q) || String(p.text).toLowerCase().includes(q)); list.innerHTML = ps.map((p) => `<li><a href="#/tools/notebook/${esc(p.id)}" aria-current="${p.id === cur?.id}" style="--c:${esc(p.colour || COLOURS[0])}"><span>${esc(p.emoji || "📄")}</span>${esc(p.title || "Untitled")}</a></li>`).join("") || `<li class="sub">No pages match.</li>`; const n = parseDeck(notebookDeckText(pages())).length; view.querySelector(".nb-count").textContent = `${pages().length} page${pages().length === 1 ? "" : "s"} · ${n} card${n === 1 ? "" : "s"}`; };
  find.addEventListener("input", paintList); paintList();
  view.querySelector("[data-new]").addEventListener("click", () => { location.hash = `#/tools/notebook/new/${view.querySelector(".nb-new select").value}`; });
  view.querySelector("[data-review]").addEventListener("click", () => {
    const text = notebookDeckText(pages());
    if (!parseDeck(text).length) { ctx.toast("No cards in your notebook yet. Write a line like Term :: Definition."); return; }
    const d = deck(NOTEBOOK_DECK); saveDeck({ ...(d || {}), id: NOTEBOOK_DECK, title: "My notebook", text, style: d?.style || "card" });
    location.hash = `#/tools/cards/${NOTEBOOK_DECK}/review`;
  });
  if (!cur) return;
  const ta = view.querySelector(".nb-text"), title = view.querySelector(".tl-title"), pv = view.querySelector(".nb-view");
  let timer = 0;
  const exists = (t) => pages().some((p) => p.title.toLowerCase() === t.toLowerCase());
  const paintBack = () => { const b = backlinks(pages(), cur.title).filter((p) => p.id !== cur.id), out = linksIn(cur.text); view.querySelector(".nb-back").innerHTML = `<h3>Linked here from</h3>${b.length ? `<ul>${b.map((p) => `<li><a href="#/tools/notebook/${esc(p.id)}">${esc(p.emoji || "📄")} ${esc(p.title)}</a></li>`).join("")}</ul>` : `<p class="sub">No pages link here yet. Write [[${esc(cur.title)}]] on another page.</p>`}${out.length ? `<h3>Links from this page</h3><p>${out.map((t) => `<a class="nb-link ${exists(t) ? "" : "new"}" href="#/tools/notebook/open/${encodeURIComponent(t)}">${esc(t)}</a>`).join(" · ")}</p>` : ""}`; };
  const status = view.querySelector(".nb-status");
  const stat = (saved) => { const n = parseDeck(ta.value).length; status.textContent = `${wordCount(ta.value)} words · ${n} card${n === 1 ? "" : "s"}${saved ? " · Saved" : ""}`; };
  const save = () => { clearTimeout(timer); status.textContent = "Saving…"; timer = setTimeout(() => {
    const t = title.value.trim() || "Untitled", old = cur.title;
    cur = savePage({ ...cur, title: t, text: ta.value });
    // renaming a page keeps the [[links]] to it working
    if (old && old.toLowerCase() !== t.toLowerCase()) { const ch = relink(pages().filter((p) => p.id !== cur.id), old, t); ch.forEach((p) => savePage(p)); if (ch.length) ctx.toast(`Updated the links to it on ${ch.length} page${ch.length === 1 ? "" : "s"}.`); }
    paintList(); paintBack(); stat(true);
  }, 300); };
  ta.addEventListener("input", save); title.addEventListener("input", save); stat(false);
  // typing [[ offers the pages to link to
  const sug = view.querySelector(".nb-suggest"); let sugList = [];
  const closeSug = () => { sug.hidden = true; sugList = []; };
  const typed = () => ta.value.slice(0, ta.selectionStart).match(/\[\[([^\]\n]*)$/);
  const openSug = () => { const m = typed(); if (!m) return closeSug(); sugList = suggestTitles(pages(), m[1], cur.title); const make = m[1].trim() && !pages().some((p) => p.title.toLowerCase() === m[1].trim().toLowerCase()); sug.innerHTML = sugList.map((t, i) => `<button type="button" role="option" data-pick="${i}">${esc(t)}</button>`).join("") + (make ? `<button type="button" role="option" data-pick="new" class="new">New page “${esc(m[1].trim())}”</button>` : ""); sug.hidden = !sug.innerHTML; };
  const pick = (t) => { const m = typed(); if (!m) return; const s = ta.selectionStart, from = s - m[1].length, after = ta.value.slice(s).replace(/^\]\]/, ""); ta.value = `${ta.value.slice(0, from)}${t}]]${after}`; ta.selectionStart = ta.selectionEnd = from + t.length + 2; closeSug(); save(); ta.focus(); };
  sug.addEventListener("mousedown", (e) => e.preventDefault());
  sug.addEventListener("click", (e) => { const b = e.target.closest("[data-pick]"); if (!b) return; pick(b.dataset.pick === "new" ? typed()[1].trim() : sugList[+b.dataset.pick]); });
  ta.addEventListener("input", openSug); ta.addEventListener("blur", () => setTimeout(closeSug, 120));
  const wrap = (mark) => { const s = ta.selectionStart, e = ta.selectionEnd; ta.value = `${ta.value.slice(0, s)}${mark}${ta.value.slice(s, e)}${mark}${ta.value.slice(e)}`; ta.selectionStart = s + mark.length; ta.selectionEnd = e + mark.length; save(); };
  ta.addEventListener("keydown", (e) => {
    if (!sug.hidden && sugList.length && (e.key === "Enter" || e.key === "Tab")) { e.preventDefault(); pick(sugList[0]); return; }
    if (e.key === "Escape") { closeSug(); return; }
    if ((e.ctrlKey || e.metaKey) && /^[bi]$/i.test(e.key)) { e.preventDefault(); wrap(e.key.toLowerCase() === "b" ? "**" : "*"); return; }
    if (e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.metaKey && ta.selectionStart === ta.selectionEnd) { const r = continueList(ta.value, ta.selectionStart); if (r) { e.preventDefault(); ta.value = r.value; ta.selectionStart = ta.selectionEnd = r.pos; save(); } return; }
    if (e.key === "Tab" && !e.ctrlKey && !e.metaKey) {   // indent or outdent the lines selected
      e.preventDefault(); const v = ta.value, s = ta.selectionStart, en = ta.selectionEnd, a = v.lastIndexOf("\n", s - 1) + 1;
      const block = v.slice(a, en).split("\n").map((l) => (e.shiftKey ? l.replace(/^( {1,2}|\t)/, "") : `  ${l}`)).join("\n");
      ta.value = v.slice(0, a) + block + v.slice(en); ta.selectionStart = Math.max(a, s + (e.shiftKey ? -Math.min(2, (v.slice(a).match(/^ {1,2}/) || [""])[0].length) : 2)); ta.selectionEnd = a + block.length; save();
    }
  });
  pv.addEventListener("change", (e) => { const c = e.target.closest("[data-line]"); if (!c) return; ta.value = toggleCheck(ta.value, +c.dataset.line); save(); });
  view.querySelector("[data-auto]").addEventListener("click", () => {
    const lines = cardsFromPage(ta.value).slice(0, 12);
    if (!lines.length) { ctx.toast("Nothing to suggest yet. Write a few full sentences, or definitions like Term: meaning."); return; }
    ta.value = `${ta.value.replace(/\s*$/, "")}\n\n## Suggested cards\n${lines.join("\n")}\n`; save(); ta.focus(); ctx.toast(`Added ${lines.length} suggested cards at the end. Delete any you don't want.`);
  });
  view.querySelector("[data-md]").addEventListener("click", () => { const a = document.createElement("a"), u = URL.createObjectURL(new Blob([`# ${title.value.trim() || "Untitled"}\n\n${ta.value}\n`], { type: "text/markdown" })); a.href = u; a.download = `${(title.value.trim() || "page").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "page"}.md`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); });
  paintBack();
  view.querySelector("[data-mode]").addEventListener("click", (e) => { const on = pv.hidden; pv.hidden = !on; ta.hidden = on; if (on) pv.innerHTML = pageHtml(ta.value, exists) || `<p class="sub">Nothing on this page yet.</p>`; e.currentTarget.querySelector("span").textContent = on ? "Edit" : "Preview"; });
  view.querySelector("[data-card]").addEventListener("click", () => {
    const v = ta.value, s = ta.selectionStart, a = v.lastIndexOf("\n", s - 1) + 1, b = v.indexOf("\n", s) < 0 ? v.length : v.indexOf("\n", s);
    if (ta.selectionEnd > s && !v.slice(s, ta.selectionEnd).includes("\n")) { ta.value = `${v.slice(0, s)}{{${v.slice(s, ta.selectionEnd)}}}${v.slice(ta.selectionEnd)}`; }
    else { const line = v.slice(a, b); if (!line.trim()) { ctx.toast("Put the cursor on a line of notes first."); return; } ta.value = v.slice(0, a) + lineToCard(line) + v.slice(b); }
    save(); ctx.toast("Made a card. It joins your notebook deck.");
  });
  view.querySelector(".nb-colours").addEventListener("click", (e) => { const b = e.target.closest("[data-colour]"); if (!b) return; cur = savePage({ ...cur, colour: b.dataset.colour }); view.querySelector(".nb-head").style.setProperty("--c", cur.colour); view.querySelectorAll("[data-colour]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); paintList(); });
  view.querySelector(".nb-emoji").addEventListener("click", (e) => { const E = ["📄", "📘", "🧪", "🧠", "⚖️", "🩺", "📐", "🎵", "🌍", "💡", "✅", "⭐"], i = (E.indexOf(cur.emoji) + 1) % E.length; cur = savePage({ ...cur, emoji: E[i] }); e.currentTarget.textContent = E[i]; paintList(); });
  view.querySelector("[data-del]").addEventListener("click", async () => { if (!(await confirmDestructive({ title: `Delete "${cur.title}"?`, body: "The page goes for good.", confirm: "Delete the page" }))) return; deletePage(cur.id); location.hash = "#/tools/notebook"; });
  ta.focus();
}
