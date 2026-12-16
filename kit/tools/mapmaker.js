// The mind map creator (Tools): a learner's own mind map. Facts toggled on from any lesson (the lesson search on the
// left) join the map under their lesson and section; the map itself can be edited freely (Mind Elixir, editable):
// drag ideas, rename them (double-click), add a child (Tab) or a sibling (Enter), delete (Delete). Saved in this
// browser as it changes. Exports as a 4K PNG, SVG or Markdown, like the lesson maps.
import { lessonPicker, factKey, useTool, backLink, takePicked, esc } from "./tools.js";
import { map as loadMap, saveMap, deleteMap, uid } from "./store.js";
import { isTouch } from "./tools.js";
import { mindElixirLean, elixirTheme, scene, toSvg, toPng, paletteFor, recolour } from "../maps/view.js";
import { split } from "../maps/build.js";
import { branchesOf, countIdeas, statsOf, findIdeas, setExpanded, cardLines, starterBranches, STARTERS } from "./outline.js";
import { link, unlink, retitle } from "../data/links.js";
import { resource, rid } from "../core/resource.js";
import { loadIndex as lessonIndex } from "./search.js";
import { takeContext, fromBanner } from "../ui/create.js";
import { flowSignal } from "../ui/workflow.js";
import { confirmDestructive } from "../ui/overlay.js";

const hash = (s) => { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
const idOf = { lesson: (slug, l) => `L${hash(`${slug}/${l}`)}`, section: (slug, l, s) => `S${hash(`${slug}/${l}/${s}`)}`, fact: (key) => `F${hash(key)}` };
const walk = (n, f, parent = null) => { f(n, parent); (n.children || []).forEach((c) => walk(c, f, n)); };
const find = (root, id) => { let out = null; walk(root, (n, p) => { if (n.id === id) out = { n, p }; }); return out; };

export async function renderMapMaker(view, ctx, [id = "new"]) {
  const libP = mindElixirLean();   // start fetching the editor now; it loads while the page is built
  let m = id === "new" ? null : loadMap(id);
  if (id !== "new" && !m) { view.innerHTML = `<div class="tl">${backLink()}<article class="panel glass"><h3>That mind map isn't in this browser</h3><p class="sub">Maps you make are kept in the browser you made them in.</p></article></div>`; return; }
  if (!m) {
    const newId = uid("m");
    if (!(await useTool("map", newId, ctx, view))) return;
    // opened from a lesson's Create: named for it, its ideas already on the map (below), and where it came from kept
    const from = takeContext("map"), title = from?.lessonTitle || "My mind map";
    m = saveMap({ id: newId, title, data: { nodeData: { id: "root", topic: title, children: [] } }, ...(from ? { from } : {}) });
    if (from) flowSignal({ k: "map", coursePath: from.coursePath, lesson: from.lesson });
    history.replaceState(null, "", `#/tools/map/${m.id}`);
  }
  view.innerHTML = `<div class="tl tl-wide">${backLink()}${fromBanner(m.from)}
    <div class="tl-mhead"><input class="tl-title" value="${esc(m.title)}" aria-label="Map title"><div class="tl-bar">
      <span class="tl-seg tl-zoom" role="group" aria-label="View"><button type="button" data-act="undo" title="Undo (Ctrl+Z)" aria-label="Undo">↶</button><button type="button" data-act="redo" title="Redo (Ctrl+Shift+Z)" aria-label="Redo">↷</button><button type="button" data-act="out" title="Zoom out" aria-label="Zoom out">−</button><button type="button" data-act="in" title="Zoom in" aria-label="Zoom in">+</button><button type="button" data-act="fit" title="Fit the map to the screen">Fit</button></span>
      <button type="button" class="btn btn-ghost lg btn-sm" data-act="add"><span>+ Idea</span></button>
      <button type="button" class="btn btn-ghost lg btn-sm" data-act="png"><span>4K image</span></button>
      <button type="button" class="btn btn-ghost lg btn-sm" data-act="svg"><span>SVG</span></button>
      <button type="button" class="btn btn-ghost lg btn-sm" data-act="md"><span>Markdown</span></button>
      <button type="button" class="btn btn-ghost lg btn-sm" data-act="delete"><span>Delete</span></button></div></div>
    <div class="tl-mtools"><span class="tl-mstat" aria-live="polite"></span>
      <label class="tl-find"><input type="search" placeholder="Find an idea" aria-label="Find an idea in the map" autocomplete="off"><span class="tl-find-n" aria-live="polite"></span></label>
      <span class="tl-seg" role="group" aria-label="Show"><button type="button" data-act="fold" title="Fold every branch so only the main ideas show">Main ideas</button><button type="button" data-act="unfold" title="Open every branch">Show all</button></span>
      <span class="tl-seg" role="group" aria-label="Study this map"><button type="button" data-act="recall" aria-pressed="false" title="Hide the details and click each to check you remember it">Test myself</button><button type="button" data-act="cards" title="Turn the map into flashcards">Make flashcards</button></span>
      <button type="button" class="tl-mini" data-act="panel" aria-pressed="true" title="Show or hide the panel that adds ideas">Side panel</button>
      <span class="tl-seg" role="group" aria-label="View tools"><button type="button" data-act="layout" title="Spread the branches both sides of the centre, or all to the right">Both sides</button><button type="button" data-act="focus" title="Zoom to the selected idea and its branch">Focus</button><button type="button" data-act="copy" title="Copy the map as an indented outline">Copy outline</button><button type="button" data-act="full" aria-pressed="false" title="Fill the screen">Full screen</button><button type="button" data-act="keys" aria-expanded="false" aria-label="Keyboard shortcuts" title="Keyboard shortcuts" class="tl-kbd">?</button></span>
      <span class="tl-seg" role="group" aria-label="Edit the selected idea"><button type="button" data-edit="child" title="Add a sub-idea to the selected idea">+ Child</button><button type="button" data-edit="sibling" title="Add an idea beside the selected one">+ Sibling</button><button type="button" data-edit="rename" title="Rename the selected idea">Rename</button><button type="button" data-edit="remove" title="Remove the selected idea">Remove</button></span>
      <span class="tl-swatches" role="group" aria-label="Colour the selected branch">${paletteFor(document.documentElement.dataset.theme !== "light").map((c, i) => `<button type="button" class="tl-sw" data-colour="${i}" style="--c:${c}" aria-label="Colour ${i + 1}" title="Colour the selected branch"></button>`).join("")}</span></div>
    <div class="tl-keys" hidden role="note"><b>Keyboard</b><span><kbd>Tab</kbd> child</span><span><kbd>Enter</kbd> sibling</span><span><kbd>F2</kbd> or double-click rename</span><span><kbd>Del</kbd> remove</span><span><kbd>Ctrl</kbd>+<kbd>Z</kbd> undo</span><span><kbd>Ctrl</kbd>+<kbd>C</kbd>/<kbd>V</kbd> copy, paste</span><span><kbd>Space</kbd> fold</span><span>Arrows move around</span><span>Scroll to pan, pinch or <kbd>Ctrl</kbd>+scroll to zoom</span></div>
    <div class="tl-split"><aside class="tl-side panel glass"><div class="tl-seg tl-sidetabs" role="tablist" aria-label="Add to the map"><button type="button" role="tab" aria-selected="true" data-side="lessons">From lessons</button><button type="button" role="tab" aria-selected="false" data-side="paste">Paste notes</button></div>
      <div class="tl-pick" data-pane="lessons"></div>
      <div class="tl-paste" data-pane="paste" hidden><p class="sub">Paste an outline (Markdown headings and bullets, or indented lines) to keep its shape, or running notes to get a branch for each topic.</p>
        <textarea class="tl-text tl-paste-text" aria-label="Notes or an outline to add" placeholder="# Cells&#10;## Organelles&#10;- Nucleus&#10;  - holds the DNA&#10;- Mitochondria"></textarea>
        <div class="tl-sh"><button type="button" class="btn btn-primary lg btn-sm" data-act="paste-add" disabled><span>Add to the map</span></button><span class="tl-paste-n sub" aria-live="polite"></span></div></div></aside>
      <div class="tl-stage"><div class="tl-loading" role="status">Loading your map…</div><div class="tl-start" hidden><b>Start your map</b><span class="sub">Pick a way in. You can mix them, and move everything afterwards.</span><div class="tl-start-row"><button type="button" class="btn btn-primary lg btn-sm" data-start="lessons"><span>Pick facts from lessons</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-start="paste"><span>Paste notes</span></button></div><div class="tl-start-row"><span class="sub">Or start from a shape:</span>${Object.entries(STARTERS).map(([k, v]) => `<button type="button" class="tl-mini" data-start="${k}">${esc(v.name)}</button>`).join("")}</div></div><div class="tl-map mm-canvas" tabindex="0" aria-label="Your mind map. Double-click an idea to rename it, Tab adds a child, Enter a sibling, Delete removes it."></div>
      <p class="tl-help sub">${isTouch() ? "Tap an idea, then use Child, Sibling, Rename or Remove above · drag to move · pinch to zoom" : "Double-click to rename · Tab: add a child · Enter: add a sibling · Delete: remove · drag to move"}</p></div></div></div>`;
  const stageEl = view.querySelector(".tl-stage"), loadingEl = stageEl.querySelector(".tl-loading");
  const MindElixir = await libP;
  const dark = document.documentElement.dataset.theme !== "light";
  recolour(m.data.nodeData, dark);
  const el = view.querySelector(".tl-map");
  const mind = new MindElixir({ el, direction: MindElixir.SIDE, editable: true, contextMenu: true, toolBar: false, keypress: true, allowUndo: true, alignment: "root", scaleMin: 0.15, scaleMax: 3, theme: elixirTheme(dark) });
  mind.init(m.data); el.mind = mind; loadingEl?.remove();   // kept on the element so tests can drive the map
  const stage = view.querySelector(".tl-stage");
  const fit = () => fitTo(mind, stage);
  // after ideas are added the map re-lays itself out a frame later: bring it into view if any of it is off the stage
  let sig = "";
  const settle = (tries = 16) => setTimeout(() => {
    const now = signature(mind);
    if (now !== sig) { sig = now; if (tries > 1) settle(tries - 1); return; }   // still moving: wait until the layout is steady
    if (offstage(mind, stage) || tooSmall(mind, stage)) fit();
  }, 60);
  requestAnimationFrame(fit);
  const split0 = view.querySelector(".tl-split"), panelBtn = view.querySelector('[data-act="panel"]'), startBox = view.querySelector(".tl-start");
  const setPanel = (on) => { split0.classList.toggle("tl-split-solo", !on); panelBtn.setAttribute("aria-pressed", String(on)); try { localStorage.setItem("gradify.tools.mapPanel", on ? "1" : "0"); } catch { /* fine */ } setTimeout(fit, 140); };
  // the panel gives way to the map once there is one, unless the person chose to keep it open
  if ((() => { try { const v = localStorage.getItem("gradify.tools.mapPanel"); return v === "0" || (v === null && statsOf(m.data.nodeData).ideas >= 3); } catch { return false; } })()) { split0.classList.add("tl-split-solo"); panelBtn.setAttribute("aria-pressed", "false"); }
  // the status line, and the starting choices while the map is empty
  let savedWord = "Saved", recalling = false;
  const refreshUi = () => {
    const st = statsOf(mind.getData().nodeData);
    view.querySelector(".tl-mstat").textContent = `${st.ideas} ${st.ideas === 1 ? "idea" : "ideas"} · ${st.branches} ${st.branches === 1 ? "branch" : "branches"} · ${savedWord}`;
    startBox.hidden = st.ideas > 0;
  };
  // where the map came from: a "made from" link to each lesson it has facts from (kit/data/links.js), so the lesson
  // shows the map in its Connections and the map shows its lessons. It goes when the lesson's last fact goes.
  const mapRes = () => resource(rid("map", m.id), { title: m.title, sub: "Mind map", href: `${location.pathname}#/tools/map/${m.id}` });
  async function source(h, on) {
    let page = h.c?.page;
    if (!page && h.c?.slug) page = (await lessonIndex().catch(() => ({ courses: [] }))).courses.find((c) => c.slug === h.c.slug)?.page;
    if (!page || !h.lesson) return;
    const L = resource(rid("lesson", page, h.lesson), { title: h.title, subject: h.c.name, sub: h.c.name ? `${h.c.name} · lesson` : "Lesson", href: `${page}#/lesson/${h.lesson}` });
    if (on) link(mapRes(), L, { by: "source" }); else unlink(mapRes().rid, L.rid);
  }
  let timer = 0, linkedTitle = m.title;
  const save = () => { clearTimeout(timer); savedWord = "Saving…"; timer = setTimeout(() => {
    m = saveMap({ ...m, title: view.querySelector(".tl-title").value.trim() || "My mind map", data: mind.getData() });
    // renamed: its links say the new name
    if (m.title !== linkedTitle) { linkedTitle = m.title; retitle(mapRes().rid, m.title); }
    savedWord = "Saved"; refreshUi(); if (recalling) markRecall();
  }, 300); refreshUi(); };
  mind.bus.addListener("operation", save);
  view.querySelector(".tl-title").addEventListener("input", (e) => { const d = mind.getData(); d.nodeData.topic = e.target.value || "My mind map"; mind.refresh(d); save(); });

  // facts on and off: the map's own data, so ideas the learner added or moved stay as they are
  const has = (key) => { try { return Boolean(find(mind.getData().nodeData, idOf.fact(key))); } catch { return false; } };
  const toggle = (h, g, f, on) => {
    const d = mind.getData(), root = d.nodeData, key = factKey(h, f);
    const lid = idOf.lesson(h.c.slug, h.lesson), sid = idOf.section(h.c.slug, h.lesson, g.section), fid = idOf.fact(key);
    if (on) {
      let L = find(root, lid)?.n;
      if (!L) { L = { id: lid, topic: h.title, branchColor: paletteFor(dark)[root.children.length % 8], children: [] }; root.children.push(L); }
      let S = find(L, sid)?.n;
      if (!S) { S = { id: sid, topic: g.section, children: [] }; L.children.push(S); }
      if (!find(S, fid)) S.children.push({ id: fid, topic: f.short || split(f.title).topic, ...(f.text !== f.short ? { note: f.text } : {}) });
      source(h, true);
    } else {
      const hit = find(root, fid); if (hit) hit.p.children = hit.p.children.filter((c) => c.id !== fid);
      // an emptied section or lesson goes too
      for (const pid of [sid, lid]) { const x = find(root, pid); if (x && !x.n.children.length && x.p) x.p.children = x.p.children.filter((c) => c.id !== pid); }
      if (!find(root, lid)) source(h, false);
    }
    mind.refresh(d); save(); settle();
  };
  lessonPicker(view.querySelector('[data-pane="lessons"]'), { isOn: has, onToggle: toggle });
  // the side panel's two ways to add: facts from lessons, or notes and outlines of your own
  const pasteText = view.querySelector(".tl-paste-text"), pasteGo = view.querySelector('[data-act="paste-add"]'), pasteN = view.querySelector(".tl-paste-n");
  const pasteCount = () => { const bs = pasteText.value.trim() ? branchesOf(pasteText.value) : []; pasteGo.disabled = !bs.length; pasteN.textContent = pasteText.value.trim() ? (bs.length ? `${countIdeas(bs)} ideas found` : "Nothing to add yet: write a few lines.") : ""; };
  pasteText.addEventListener("input", pasteCount);
  pasteGo.addEventListener("click", () => {
    const bs = branchesOf(pasteText.value); if (!bs.length) return;
    // through the map's own addChild, so Undo takes the whole paste back; under the selected idea, or the centre
    const at = mind.currentNode || mind.findEle("root"), under = at.nodeObj?.topic ?? "";
    for (const x of bs) mind.addChild(at, x);
    save(); pasteText.value = ""; pasteCount();
    ctx.toast?.(`${countIdeas(bs)} ideas added${at.nodeObj?.id === "root" ? "" : ` under "${under}"`}.`);
    settle();
  });
  view.querySelector(".tl-sidetabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-side]"); if (!b) return;
    view.querySelectorAll("[data-side]").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    view.querySelectorAll("[data-pane]").forEach((p) => { p.hidden = p.dataset.pane !== b.dataset.side; });
  });
  // facts sent from the search page
  const picked = takePicked();
  if (picked.length) {
    for (const p of picked) toggle({ title: p.lesson, lesson: p.lessonId, c: { slug: p.slug, name: p.course } }, { section: p.section }, p, true);
    settle();
  }

  // ---- tools row: fold, find, test myself, flashcards, the side panel
  const foldAll = (on) => { const d = mind.getData(); setExpanded(d.nodeData, 1, !on); mind.refresh(d); save(); settle(); if (recalling) markRecall(); };
  // test myself: ideas two levels down hide behind a block; click one to check it. Editing waits until you stop.
  function markRecall() {
    mind.nodes.querySelectorAll(".me-tpc").forEach((t) => { let d = 0, p = t.nodeObj; while (p?.parent) { d++; p = p.parent; } t.classList.toggle("mm-q", recalling && d >= 2); if (!recalling) t.classList.remove("mm-shown"); });
    const left = recalling ? stage.querySelectorAll(".mm-q:not(.mm-shown)").length : 0;
    const total = stage.querySelectorAll(".mm-q").length;
    view.querySelector(".tl-help").textContent = !recalling ? HELP : !total ? "Nothing to hide yet: test mode hides the ideas under your branches. Add some sub-ideas first." : left ? `Test mode: click a hidden idea to reveal it. ${left} of ${total} still hidden.` : "You've revealed every idea. Stop testing to edit, or start again to hide them.";
  }
  const HELP = view.querySelector(".tl-help").textContent;
  stage.addEventListener("click", (e) => { const t = e.target.closest(".mm-q:not(.mm-shown)"); if (!recalling || !t) return; e.stopPropagation(); t.classList.add("mm-shown"); markRecall(); }, true);
  stage.addEventListener("dblclick", (e) => { if (recalling && e.target.closest(".me-tpc")) e.stopPropagation(); }, true);
  let found = [], at = 0;
  const findInput = view.querySelector(".tl-find input"), findN = view.querySelector(".tl-find-n");
  const showFound = () => {
    findN.textContent = found.length ? `${at + 1} of ${found.length}` : findInput.value.trim() ? "none" : "";
    if (!found.length) return;
    let ele = null; try { ele = mind.findEle(found[at]); } catch { /* folded away */ }
    if (!ele) { foldAll(false); try { ele = mind.findEle(found[at]); } catch { ele = null; } }
    if (ele) { mind.selectNode(ele); mind.scrollIntoView?.(ele); }
  };
  findInput.addEventListener("input", () => { found = findIdeas(mind.getData().nodeData, findInput.value); at = 0; showFound(); });
  findInput.addEventListener("keydown", (e) => { if (e.key === "Enter" && found.length) { e.preventDefault(); at = (at + (e.shiftKey ? found.length - 1 : 1)) % found.length; showFound(); } });
  view.querySelector(".tl-mtools").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const act = b.dataset.act;
    if (act === "panel") setPanel(b.getAttribute("aria-pressed") !== "true");
    else if (act === "fold") foldAll(true);
    else if (act === "unfold") foldAll(false);
    else if (act === "layout") {
      const right = b.dataset.dir !== "right"; b.dataset.dir = right ? "right" : "side"; b.textContent = right ? "Right only" : "Both sides";
      const d = mind.getData(); mind.direction = right ? MindElixir.RIGHT : MindElixir.SIDE; mind.refresh(d); save(); settle();
    } else if (act === "focus") {
      const t = mind.currentNode; if (t) { mind.scrollIntoView?.(t); mind.scale(Math.min(1.6, Math.max(mind.scaleVal || 1, 1))); mind.scrollIntoView?.(t); } else ctx.toast?.("Click an idea first.");
    } else if (act === "copy") {
      const text = markdownOf(mind.getData().nodeData);
      try { await navigator.clipboard.writeText(text); ctx.toast?.("Outline copied."); } catch { ctx.toast?.("Your browser blocked copying: use the Markdown download instead."); }
    } else if (act === "full") {
      const on = !view.classList.contains("tl-full"); view.classList.toggle("tl-full", on); document.documentElement.classList.toggle("tl-has-full", on);
      b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "Exit full screen" : "Full screen"; setTimeout(fit, 160);
    } else if (act === "keys") {
      const box = view.querySelector(".tl-keys"); box.hidden = !box.hidden; b.setAttribute("aria-expanded", String(!box.hidden));
    } else if (act === "recall") {
      recalling = !recalling; b.setAttribute("aria-pressed", String(recalling)); b.textContent = recalling ? "Stop testing" : "Test myself";
      stage.classList.toggle("mm-recalling", recalling); if (recalling) foldAll(false); markRecall();
    } else if (act === "cards") {
      const lines = cardLines(mind.getData().nodeData);
      if (!lines.length) { ctx.toast?.("Add a few ideas with sub-ideas first: each branch becomes a card."); return; }
      const { decks, saveDeck, uid } = await import("./store.js"), title = `${m.title}: from the map`;
      const d = decks().find((x) => x.title === title), have = new Set((d?.text || "").split("\n").map((l) => l.trim())), fresh = lines.filter((l) => !have.has(l));
      if (fresh.length) saveDeck(d ? { ...d, text: `${d.text.replace(/\s*$/, "")}\n${fresh.join("\n")}\n` } : { id: uid("d"), title, text: `# ${title}\n${fresh.join("\n")}\n`, style: "card" });
      ctx.toast?.(fresh.length ? `${fresh.length} ${fresh.length === 1 ? "card" : "cards"} saved to "${title}" in your flashcards.` : "Those cards are already in your flashcards.");
    }
  });
  // the same edits as the keyboard (Tab, Enter, F2, Delete), as buttons a finger can reach
  view.querySelector('[aria-label="Edit the selected idea"]').addEventListener("click", (e) => {
    const b = e.target.closest("[data-edit]"); if (!b) return;
    const t = mind.currentNode || (b.dataset.edit === "child" ? mind.findEle("root") : null);
    if (!t) { ctx.toast?.("Tap an idea first."); return; }
    const root = t.nodeObj?.id === "root";
    if (b.dataset.edit === "child") mind.addChild(t);
    else if (b.dataset.edit === "sibling") { if (root) mind.addChild(t); else mind.addSibling(t); }
    else if (b.dataset.edit === "rename") mind.beginEdit(t);
    else if (b.dataset.edit === "remove") { if (root) { ctx.toast?.("The centre idea stays: rename it instead."); return; } mind.removeNodes([t]); }
    save(); settle();
  });
  // colour the selected idea's whole branch: its own colour, and the ones beneath it inherit
  view.querySelector(".tl-swatches").addEventListener("click", (e) => {
    const b = e.target.closest("[data-colour]"); if (!b) return;
    const t = mind.currentNode; if (!t) { ctx.toast?.("Click an idea first, then a colour."); return; }
    const id = t.nodeObj.id, d = mind.getData(), hit = (n) => (n.id === id ? n : (n.children || []).map(hit).find(Boolean));
    const n = hit(d.nodeData); if (!n || n.id === "root") { ctx.toast?.("Pick a branch, not the centre."); return; }
    n.branchColor = b.style.getPropertyValue("--c"); mind.refresh(d); save(); settle();
  });
  document.addEventListener("keydown", function esc(e) { if (!view.isConnected) { document.removeEventListener("keydown", esc); return; } if (e.key === "Escape" && view.classList.contains("tl-full")) view.querySelector('[data-act="full"]').click(); });
  // the starting choices on an empty map
  startBox.addEventListener("click", (e) => {
    const b = e.target.closest("[data-start]"); if (!b) return;
    const k = b.dataset.start;
    if (k === "lessons" || k === "paste") {
      if (split0.classList.contains("tl-split-solo")) setPanel(true);
      view.querySelector(`[data-side="${k === "lessons" ? "lessons" : "paste"}"]`).click();
      (view.querySelector(k === "lessons" ? '[data-pane="lessons"] input' : ".tl-paste-text") || {}).focus?.();
    } else {
      const root = mind.findEle("root"); for (const x of starterBranches(k)) mind.addChild(root, x);
      save(); settle(); ctx.toast?.(`Shape added: ${isTouch() ? "tap an idea, then Rename" : "double-click any idea to rename it"}.`);
    }
  });
  mind.bus.addListener("operation", () => { refreshUi(); });
  refreshUi();
  const download = (blob, ext) => { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${(m.title || "mind-map").toLowerCase().replace(/[^a-z0-9]+/g, "-")}${ext === "png" ? "-4k" : ""}.${ext}`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
  const shot = () => { const s = scene(mind); s.title = m.title; s.map = "Mind map"; return s; };
  view.querySelector(".tl-bar").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const act = b.dataset.act;
    if (act === "fit") fit();
    else if (act === "undo") { mind.undo?.(); save(); settle(); }
    else if (act === "redo") { mind.redo?.(); save(); settle(); }
    else if (act === "in" || act === "out") { mind.scale(Math.max(0.15, Math.min(3, (mind.scaleVal || 1) * (act === "in" ? 1.2 : 1 / 1.2)))); }
    else if (act === "add") { const sel = mind.currentNode || mind.findEle("root"); mind.addChild(sel); settle(); }
    else if (act === "svg") download(new Blob([toSvg(shot())], { type: "image/svg+xml" }), "svg");
    else if (act === "png") { b.disabled = true; try { download(await toPng(shot()), "png"); } finally { b.disabled = false; } }
    else if (act === "md") download(new Blob([markdownOf(mind.getData().nodeData)], { type: "text/markdown" }), "md");
    else if (act === "delete" && (await confirmDestructive({ title: `Delete "${m.title}"?`, body: "The mind map goes for good.", confirm: "Delete the map" }))) { deleteMap(m.id); location.hash = "#/tools"; }
  });
}

/** The box round every idea on screen: { x, y, w, h } in page pixels, or null for an empty map. */
export function extent(mind) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  mind.nodes.querySelectorAll(".me-tpc").forEach((t) => { const r = t.getBoundingClientRect(); if (!r.width) return; x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom); });
  return isFinite(x0) ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null;
}
/** Where every idea is, as one string: equal twice running means the layout has stopped moving. */
export const signature = (mind) => { const out = []; mind.nodes.querySelectorAll(".me-tpc").forEach((t) => { const r = t.getBoundingClientRect(); out.push(`${Math.round(r.left)},${Math.round(r.top)}`); }); return out.join(";"); };
/** Is any idea outside the stage? */
export function offstage(mind, stage) {
  const box = stage.getBoundingClientRect(), e = extent(mind);
  return Boolean(e) && (e.x < box.left - 4 || e.x + e.w > box.right + 4 || e.y < box.top - 4 || e.y + e.h > Math.min(box.bottom, innerHeight) + 4);
}
/** Does the whole map take up under half the stage while it could be bigger? */
export function tooSmall(mind, stage) {
  const box = stage.getBoundingClientRect(), e = extent(mind);
  return Boolean(e) && e.w < box.width * 0.6 && e.h < box.height * 0.6 && (mind.scaleVal || 1) < 1.29;
}
/** Zoom a map to fill `stage` (at most 1.3×) and centre it. */
export function fitTo(mind, stage) {
  try {
    const box = stage.getBoundingClientRect(), visibleH = Math.min(box.height, Math.max(200, innerHeight - Math.max(0, box.top) - 20));
    let e = extent(mind); if (!e || !e.w) return;
    const k = mind.scaleVal || 1, n = mind.nodes.querySelectorAll(".me-tpc").length, floor = n <= 25 && box.width >= 520 ? 0.6 : 0.2,
      want = Math.max(floor, Math.min(1.3, (k * (box.width - 60)) / e.w, (k * (visibleH - 70)) / e.h));
    mind.scale(want); e = extent(mind);
    mind.move(box.left + box.width / 2 - (e.x + e.w / 2), Math.max(box.top, 0) + visibleH / 2 - (e.y + e.h / 2));
  } catch { /* an empty map */ }
}

/** A map as Markdown headings and bullets (Markmap reads it as a mind map). */
export function markdownOf(root) {
  const out = [`# ${root.topic}`, ""];
  const line = (n, d) => { out.push(d === 1 ? `## ${n.topic}` : `${"  ".repeat(d - 2)}- ${n.topic}${n.note ? `: ${n.note}` : ""}`); (n.children || []).forEach((c) => line(c, d + 1)); if (d === 1) out.push(""); };
  (root.children || []).forEach((c) => line(c, 1));
  return out.join("\n");
}
