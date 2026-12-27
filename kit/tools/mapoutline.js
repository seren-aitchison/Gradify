// The mind map as a branch stack: the default view. Trunk → branch → leaf, joined by 1px rails, edited in place.
// Return adds the next idea, the bar above the keyboard does the rest, and a swipe moves an idea in a level or opens
// its menu. The tree itself is the creator's (kit/tools/mapmaker.js); changes go through `o.change`.
import { find, path, count, walk, addChild, addSibling, indent, outdent, remove, lensIds, deepBranches } from "./mapmodel.js";
import { zoom, diagramUrl } from "./mapimport.js";
import { esc } from "../core/text.js";

const SWIPE = 56;
const ICON = {
  fold: '<path d="m9 6 6 6-6 6"/>', plus: '<path d="M12 5v14M5 12h14"/>', focus: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
  up: '<path d="m6 15 6-6 6 6"/>', down: '<path d="m6 9 6 6 6-6"/>', more: '<path d="M5 12h.01M12 12h.01M19 12h.01"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

/** o: { el, bar, data(): nodeData, change(), makeNode(), lens(): key, importUnder(id), emptyLens(key) } */
export function outlineView(o) {
  const { el, bar } = o;
  let focus = null, active = null, menu = false;
  const open = new Set(), shut = new Set();
  let folded = deepBranches(o.data());
  const isShut = (id) => shut.has(id) || (folded.has(id) && !open.has(id));

  const row = (node, depth, keep, from) => {
    if (keep && !keep.has(node.id)) return "";
    const kids = (node.children || []).filter((c) => !keep || keep.has(c.id));
    const closed = kids.length && isShut(node.id);
    // the lesson is named once, where its branch starts
    const src = node.source, tag = src?.page && src.lesson !== from ? src : null;
    // a note that opens with the idea's own words only adds the rest
    const note = node.note?.toLowerCase().startsWith(node.topic.toLowerCase().replace(/…$/, "")) ? node.note.slice(node.topic.replace(/…$/, "").length).replace(/^[\s:.,;–—-]+/, "") : node.note;
    return `<li class="mmo-item" data-id="${esc(node.id)}">
      <div class="mmo-row${active === node.id ? " is-active" : ""}" data-depth="${Math.min(depth, 3)}">
        ${kids.length ? `<button type="button" class="mmo-fold" aria-expanded="${!closed}" aria-label="${closed ? "Open" : "Close"} this branch">${icon("fold")}</button>` : `<span class="mmo-dot" aria-hidden="true"></span>`}
        <div class="mmo-main">
          ${node.dg ? `<button type="button" class="mmo-dg" data-dg="${esc(node.dg)}" aria-label="Enlarge the diagram: ${esc(node.topic)}"><img src="${esc(diagramUrl(node.dg))}" alt="" loading="lazy"></button>` : ""}
          <textarea class="mmo-text" rows="1" aria-label="Idea" enterkeyhint="enter" spellcheck="true">${esc(node.topic)}</textarea>
          ${note ? `<p class="mmo-note">${esc(note)}</p>` : ""}
          ${tag ? `<a class="mmo-src" href="${esc(`${tag.page}#/lesson/${tag.lesson}`)}">From ${esc(tag.title)}</a>` : ""}
        </div>
        ${closed ? `<span class="mmo-count">${count(node)}</span>` : ""}
        <button type="button" class="mmo-add" aria-label="Add a child">${icon("plus")}</button>
      </div>
      ${kids.length && !closed ? `<ul>${kids.map((c) => row(c, depth + 1, keep, src?.lesson || from)).join("")}</ul>` : ""}
    </li>`;
  };

  const grow = (t) => { t.style.height = "auto"; t.style.height = `${t.scrollHeight}px`; };
  function render(select) {
    const root = o.data();
    if (focus && !find(root, focus)) focus = null;
    const trunk = focus ? find(root, focus).node : root;
    const keep = lensIds(root, o.lens());
    const trail = focus ? path(root, focus).slice(0, -1) : [];
    const kids = (trunk.children || []).filter((c) => !keep || keep.has(c.id));
    el.innerHTML = `
      ${trail.length ? `<nav class="mmo-trail" aria-label="Branch">${trail.map((n) => `<button type="button" data-go="${esc(n.id)}">${esc(n.topic)}</button>`).join("")}</nav>` : ""}
      ${focus ? `<ul class="mmo-tree is-trunk">${row({ ...trunk, children: [] }, 0, null)}</ul>` : ""}
      ${kids.length ? `<ul class="mmo-tree">${kids.map((c) => row(c, focus ? 2 : 1, keep)).join("")}</ul>`
        : o.lens() !== "all" && (trunk.children || []).length ? o.emptyLens(o.lens()) : ""}
      <div class="mmo-foot"><button type="button" class="mmx-btn" data-new>${icon("plus")} Idea</button><button type="button" class="mmx-btn" data-import>Import</button></div>`;
    el.querySelectorAll(".mmo-text").forEach(grow);
    if (select) {
      const t = el.querySelector(`[data-id="${CSS.escape(select)}"] > .mmo-row .mmo-text`);
      if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); t.scrollIntoView({ block: "nearest" }); }
    }
  }

  // the bar above the keyboard (or above the tab bar), for the idea being worked on
  function paintBar() {
    const hit = active && find(o.data(), active);
    bar.hidden = !hit;
    if (!hit) { bar.innerHTML = ""; return; }
    bar.innerHTML = `${menu ? `<div class="mmo-menu" role="group" aria-label="More for this idea">
        ${[["in", "Move in"], ["out", "Move out"], ["focus", "Focus"], ["attach", "Attach"], ...(hit.node.source ? [["unlink", "Unlink source"]] : []), ...(hit.parent ? [["delete", "Delete"]] : [])].map(([k, n]) => `<button type="button" data-do="${k}">${n}</button>`).join("")}</div>` : ""}
      <div class="mmo-strip" role="toolbar" aria-label="This idea">
        <button type="button" data-do="prev" aria-label="Previous idea">${icon("up")}</button>
        <button type="button" data-do="next" aria-label="Next idea">${icon("down")}</button>
        <button type="button" data-do="child">Child</button>
        <button type="button" data-do="sibling">Sibling</button>
        <button type="button" data-do="import">Import</button>
        <button type="button" data-do="more" aria-label="More" aria-expanded="${menu}">${icon("more")}</button>
        <button type="button" data-do="done">Done</button>
      </div>`;
  }
  function select(id) {
    if (active !== id) menu = false;
    active = id;
    el.querySelectorAll(".mmo-row").forEach((r) => r.classList.toggle("is-active", r.parentElement.dataset.id === id));
    paintBar();
  }
  const commit = (focusId) => { o.change(); render(focusId); if (focusId) select(focusId); else paintBar(); };
  const add = (how, id) => {
    const node = o.makeNode();
    (how === "child" ? addChild : addSibling)(o.data(), id, node);
    shut.delete(id); open.add(id);
    commit(node.id);
  };
  function act(k) {
    const root = o.data(), hit = find(root, active);
    if (!hit) return;
    const id = active;
    if (k === "more") { menu = !menu; paintBar(); return; }
    menu = false;
    if (k === "child") add("child", id);
    else if (k === "sibling") add(id === focus ? "child" : "sibling", id);
    else if (k === "prev" || k === "next") {
      const all = [...el.querySelectorAll(".mmo-text")], at = all.findIndex((t) => t.closest(".mmo-item").dataset.id === id);
      all[at + (k === "next" ? 1 : -1)]?.focus();
    } else if (k === "in" || k === "out") { if ((k === "in" ? indent : outdent)(root, id)) { open.add(find(root, id).parent.id); commit(id); } else paintBar(); }
    else if (k === "focus") { focus = hit.parent ? id : null; select(null); render(); el.scrollIntoView({ block: "start" }); }
    else if (k === "unlink") { delete hit.node.source; commit(id); }
    else if (k === "delete") { const next = hit.parent.children[hit.parent.children.indexOf(hit.node) - 1] || hit.parent; remove(root, id); active = null; commit(); select(find(root, next.id) && next !== root ? next.id : null); }
    else if (k === "import" || k === "attach") { o.importUnder(id); }
    else if (k === "done") { document.activeElement?.blur(); select(null); }
  }

  el.addEventListener("focusin", (e) => { const t = e.target.closest(".mmo-text"); if (t) { select(t.closest(".mmo-item").dataset.id); document.documentElement.classList.add("mm-typing"); } });
  el.addEventListener("focusout", () => document.documentElement.classList.remove("mm-typing"));
  el.addEventListener("input", (e) => {
    const t = e.target.closest(".mmo-text"); if (!t) return;
    const hit = find(o.data(), t.closest(".mmo-item").dataset.id);
    hit.node.topic = t.value.replace(/\n/g, " ");
    grow(t); o.change();
  });
  el.addEventListener("keydown", (e) => {
    const t = e.target.closest(".mmo-text"); if (!t || e.isComposing) return;
    const id = t.closest(".mmo-item").dataset.id;
    if (e.key === "Enter") { e.preventDefault(); active = id; add(e.shiftKey || id === focus ? "child" : "sibling", id); }
    else if (e.key === "Escape") { t.blur(); select(null); }
    else if (e.altKey && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); active = id; act(e.key === "ArrowRight" ? "in" : "out"); }
  });
  el.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const id = b.closest(".mmo-item")?.dataset.id;
    if (b.matches(".mmo-fold")) {
      if (isShut(id)) { shut.delete(id); open.add(id); } else { shut.add(id); open.delete(id); }
      render();
    } else if (b.matches(".mmo-add")) { active = id; add("child", id); }
    else if (b.matches(".mmo-dg")) zoom(diagramUrl(b.dataset.dg, "wide"), find(o.data(), id).node.topic);
    else if (b.dataset.go) { focus = b.dataset.go === o.data().id ? null : b.dataset.go; select(null); render(); }
    else if (b.matches("[data-new]")) { const node = o.makeNode(); addChild(o.data(), focus || o.data().id, node); commit(node.id); }
    else if (b.matches("[data-import]")) o.importUnder(focus || o.data().id);
    else if (b.dataset.starter !== undefined) o.importUnder(focus || o.data().id, "starter");
  });
  // the bar keeps the keyboard up: its buttons never take the focus from the text
  bar.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) e.preventDefault(); });
  bar.addEventListener("click", (e) => { const b = e.target.closest("[data-do]"); if (b) act(b.dataset.do); });

  // swipes: right moves an idea in a level, left opens its menu. Vertical movement stays the page's own scroll.
  let drag = null;
  el.addEventListener("pointerdown", (e) => {
    const r = e.target.closest(".mmo-row");
    drag = r && e.pointerType !== "mouse" ? { r, x: e.clientX, y: e.clientY, dx: 0 } : null;
  });
  el.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.on && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
    if (!drag.on && Math.abs(dx) < 16) return;
    drag.on = true; drag.dx = dx;
    drag.r.style.transform = `translateX(${Math.max(-72, Math.min(72, dx))}px)`;
  });
  const drop = (e) => {
    if (!drag) return;
    const { r, dx, on } = drag; drag = null;
    r.style.transform = "";
    if (!on || e.type === "pointercancel" || Math.abs(dx) < SWIPE) return;
    active = r.parentElement.dataset.id;
    if (dx > 0) act("in"); else { select(active); menu = true; paintBar(); }
  };
  el.addEventListener("pointerup", drop);
  el.addEventListener("pointercancel", drop);

  return {
    render,
    /** After an import: open the branches it landed in. */
    reveal(ids) {
      folded = deepBranches(o.data());
      walk(o.data(), (n) => { if (ids.includes(n.id)) path(o.data(), n.id).forEach((p) => { open.add(p.id); shut.delete(p.id); }); });
      render();
    },
    focused: () => focus,
    hide() { select(null); document.documentElement.classList.remove("mm-typing"); },
  };
}
