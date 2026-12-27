// The mind map creator (Tools): a learner's own mind map, in two views of the same tree. List (the default) is a
// branch stack edited in place (kit/tools/mapoutline.js); Map is the free canvas (Mind Elixir) for linking and
// looking. Facts, flashcards, diagrams and starter skeletons come from any lesson (kit/tools/mapimport.js). Saved in
// this browser as it changes. Exports as a 4K PNG, SVG or Markdown, like the lesson maps.
import { factKey, useTool, backLink, takePicked, esc } from "./tools.js";
import { map as loadMap, saveMap, deleteMap, uid } from "./store.js";
import { mindElixir, elixirTheme, scene, toSvg, toPng, PALETTE } from "../maps/view.js";
import { split } from "../maps/build.js";
import { LENSES, walk, find, count, sources, lensIds } from "./mapmodel.js";
import { outlineView } from "./mapoutline.js";
import { openImport, diagramUrl, zoom } from "./mapimport.js";
import { link, unlink, retitle } from "../data/links.js";
import { resource, rid } from "../core/resource.js";
import { loadIndex as lessonIndex } from "./search.js";
import { takeContext, fromBanner } from "../ui/create.js";
import { flowSignal } from "../ui/workflow.js";
import { confirmDestructive } from "../ui/overlay.js";

const hash = (s) => { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
const idOf = { lesson: (slug, l) => `L${hash(`${slug}/${l}`)}`, section: (slug, l, s) => `S${hash(`${slug}/${l}/${s}`)}`, fact: (key) => `F${hash(key)}` };
const cardId = (hit, front) => `C${hash(`${hit.c.slug}/${hit.lesson}/${front}`)}`;
const diagramId = (id) => `D${hash(id)}`;
const VIEW = "gradify.mapview";
const readView = () => { try { return localStorage.getItem(VIEW) === "map" ? "map" : "list"; } catch { return "list"; } };
const IC = {
  back: '<path d="m15 5-7 7 7 7"/>', import: '<path d="M12 3v11M7 10l5 5 5-5M5 20h14"/>', more: '<path d="M5 12h.01M12 12h.01M19 12h.01"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;

export async function renderMapMaker(view, ctx, [id = "new"]) {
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
  view.innerHTML = `<div class="tl tl-wide mmx"><h1 class="sr-only">Mind map</h1>
    <header class="mmx-head">
      <a class="mmx-icon" href="#/tools" aria-label="Back to Studio">${icon("back")}</a>
      <input class="tl-title mmx-title" value="${esc(m.title)}" aria-label="Map title" enterkeyhint="done">
      <div class="mmx-seg" role="group" aria-label="View"><button type="button" data-view="list">List</button><button type="button" data-view="map">Map</button></div>
      <button type="button" class="mmx-icon" data-act="import" aria-label="Import from the library">${icon("import")}</button>
      <details class="mmx-more"><summary class="mmx-icon" aria-label="Export and delete">${icon("more")}</summary><div>
        <button type="button" data-act="png">4K image</button><button type="button" data-act="svg">SVG</button><button type="button" data-act="md">Markdown</button><button type="button" data-act="delete">Delete map</button></div></details>
    </header>
    ${fromBanner(m.from)}
    <div class="mmx-lenses" role="group" aria-label="Show">${LENSES.map((l) => `<button type="button" data-lens="${l.key}" aria-pressed="${l.key === "all"}">${l.name}</button>`).join("")}</div>
    <div class="mmo"></div>
    <div class="tl-stage mmx-stage" hidden><div class="tl-map mm-canvas" tabindex="0" aria-label="Your mind map. Drag to move, pinch or scroll to zoom. Use the List view to edit with a keyboard."></div>
      <div class="mmx-float"><button type="button" class="mmx-btn" data-act="add">+ Idea</button><button type="button" class="mmx-btn" data-act="fit">Auto-layout</button></div></div>
    <div class="mmo-bar" hidden></div></div>`;
  const $ = (s) => view.querySelector(s);
  const stage = $(".mmx-stage"), listEl = $(".mmo");
  let lens = "all", mode = "list", mind = null, timer = 0, linkedTitle = m.title, linked = sources(m.data.nodeData);
  const data = () => m.data.nodeData;

  // where the map came from: a "made from" link to each lesson it draws on (kit/data/links.js), so the lesson
  // shows the map in its Connections and the map shows its lessons. It goes when the lesson's last idea goes.
  const mapRes = () => resource(rid("map", m.id), { title: m.title, sub: "Mind map", href: `${location.pathname}#/tools/map/${m.id}` });
  async function source(src, on) {
    let page = src.page;
    if (!page && src.slug) page = (await lessonIndex().catch(() => ({ courses: [] }))).courses.find((c) => c.slug === src.slug)?.page;
    if (!page) return;
    const L = resource(rid("lesson", page, src.lesson), { title: src.title, subject: src.course, sub: src.course ? `${src.course} · lesson` : "Lesson", href: `${page}#/lesson/${src.lesson}` });
    if (on) link(mapRes(), L, { by: "source" }); else unlink(mapRes().rid, L.rid);
  }
  const persist = () => {
    clearTimeout(timer);
    timer = 0;
    m = saveMap({ ...m, title: $(".mmx-title")?.value.trim() || m.title || "My mind map" });
    // renamed: its links say the new name
    if (m.title !== linkedTitle) { linkedTitle = m.title; retitle(mapRes().rid, m.title); }
    const now = sources(m.data.nodeData);
    for (const [k, s] of now) if (!linked.has(k)) source(s, true);
    for (const [k, s] of linked) if (!now.has(k)) source(s, false);
    linked = now;
  };
  const save = () => { clearTimeout(timer); timer = setTimeout(persist, 300); };

  // ---------- the canvas ----------
  // a copy goes to Mind Elixir; its edits come back into the map's own tree
  const canvasData = () => {
    const d = structuredClone(m.data), keep = lensIds(d.nodeData, lens), big = count(d.nodeData) > 25;
    walk(d.nodeData, (n, _, depth) => {
      if (keep) n.children = (n.children || []).filter((c) => keep.has(c.id));
      if (big && !keep && depth >= 2 && n.children?.length && n.expanded === undefined) n.expanded = false;
    });
    return d;
  };
  async function draw() {
    const MindElixir = await mindElixir();
    const el = $(".tl-map");
    if (!el || mode !== "map") return;
    el.innerHTML = "";
    // a filtered map is for looking: editing it would drop what the filter hides
    const editable = lens === "all";
    mind = new MindElixir({ el, direction: MindElixir.SIDE, editable, contextMenu: editable, toolBar: false, keypress: editable, allowUndo: editable, alignment: "root", scaleMin: 0.15, scaleMax: 3, theme: elixirTheme(document.documentElement.dataset.theme === "dark") });
    mind.init(canvasData());
    mind.bus.addListener("operation", () => { if (lens !== "all") return; m.data = mind.getData(); save(); });
    $("[data-act='add']").hidden = !editable;
    requestAnimationFrame(() => { sizeStage(); fit(); readable(); });
  }
  // the canvas fills what's left above the tab bar
  const sizeStage = () => {
    const tabs = document.querySelector(".tabbar"), below = tabs?.offsetHeight ? innerHeight - tabs.getBoundingClientRect().top : 16;
    stage.style.height = `${Math.max(320, innerHeight - stage.getBoundingClientRect().top - below - 10)}px`;
  };
  // a map too wide for a phone opens at a size that can be read, to be panned (Auto-layout shows it all): as much of
  // it as fits, with the centre idea still in view
  const readable = () => {
    const root = mind?.findEle(data().id);
    if (!root || mind.scaleVal >= 0.6) return;
    mind.scale(0.6);
    const all = [...mind.nodes.querySelectorAll(".me-tpc")].map((t) => t.getBoundingClientRect()).filter((r) => r.width);
    const box = stage.getBoundingClientRect(), r = root.getBoundingClientRect();
    const mid = (lo, hi) => (lo + hi) / 2, within = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
    const dx = mid(box.left, box.right) - mid(Math.min(...all.map((a) => a.left)), Math.max(...all.map((a) => a.right)));
    const dy = mid(box.top, box.bottom) - mid(Math.min(...all.map((a) => a.top)), Math.max(...all.map((a) => a.bottom)));
    mind.move(within(dx, box.left + 16 - r.left, box.right - 16 - r.right), within(dy, box.top + 60 - r.top, box.bottom - 80 - r.bottom));
  };
  const fit = () => mind && fitTo(mind, stage);
  // a tapped idea glides to the upper middle, clear of anything that opens over the bottom of the screen
  let press = null;
  stage.addEventListener("pointerdown", (e) => { press = { x: e.clientX, y: e.clientY }; }, true);
  stage.addEventListener("pointerup", (e) => {
    const t = e.target.closest(".me-tpc");
    if (!t || !mind || !press || Math.hypot(e.clientX - press.x, e.clientY - press.y) > 8) return;
    const node = t.nodeObj;
    setTimeout(() => {
      if (node?.dg) return zoom(diagramUrl(node.dg, "wide"), node.topic);
      const box = stage.getBoundingClientRect(), r = t.getBoundingClientRect();
      if (r.width) mind.move(box.left + box.width / 2 - (r.left + r.width / 2), box.top + box.height * 0.32 - (r.top + r.height / 2));
    }, 60);
  }, true);

  // ---------- the two views ----------
  const makeNode = () => ({ id: uid("n"), topic: "", children: [] });
  const outline = outlineView({
    el: listEl, bar: $(".mmo-bar"), data, change: save, makeNode, lens: () => lens,
    importUnder: (nodeId, tab) => importSheet(nodeId, tab),
    emptyLens: (key) => `<div class="mmo-empty"><p>Nothing under ${esc(LENSES.find((l) => l.key === key).name)} yet.</p><button type="button" class="mmx-btn mmx-primary" data-starter>Add a starter</button></div>`,
  });
  function show(next, remember = true) {
    mode = next;
    if (remember) try { localStorage.setItem(VIEW, mode); } catch { /* fine */ }
    view.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === mode)));
    listEl.hidden = mode !== "list"; stage.hidden = mode !== "map";
    document.documentElement.classList.toggle("mm-mapping", mode === "map");
    if (mode === "map") { outline.hide(); draw(); } else { mind = null; $(".tl-map").innerHTML = ""; outline.render(); }
  }

  // ---------- from the library ----------
  // what goes onto the tree: under the chosen idea, or grouped by lesson and section at the top
  function place(hit, targetId) {
    const root = data(), added = [];
    const src = { slug: hit.c.slug, lesson: hit.lesson, unit: hit.unit, title: hit.title, course: hit.c.name, page: hit.c.page || "" };
    const target = targetId && targetId !== root.id ? find(root, targetId)?.node : null;
    const lessonNode = () => {
      const lid = idOf.lesson(hit.c.slug, hit.lesson);
      let L = find(root, lid)?.node;
      if (!L) root.children.push(L = { id: lid, topic: hit.title, branchColor: PALETTE[root.children.length % PALETTE.length], source: src, children: [] });
      return L;
    };
    const under = (section) => {
      if (target) return target;
      const L = lessonNode(), sid = idOf.section(hit.c.slug, hit.lesson, section);
      let S = find(L, sid)?.node;
      if (!S) L.children.push(S = { id: sid, topic: section, children: [] });
      return S;
    };
    const put = (parent, node) => { if (find(root, node.id)) return; (parent.children ||= []).push(node); parent.expanded = true; added.push(node.id); };
    return { src, under, put, added, target, lessonNode };
  }
  const factNode = (hit, f, src) => ({ id: idOf.fact(factKey(hit, f)), topic: f.short || split(f.title).topic, kind: f.kind, source: src, children: [], ...(f.text !== f.short ? { note: f.text } : {}) });
  function landed(added) {
    if (!added.length) return;
    persist();
    if (mode === "map") draw(); else outline.reveal(added);
  }
  function addFromLesson(targetId, { hit, facts, cards, diagrams }) {
    const p = place(hit, targetId);
    for (const { section, fact } of facts) p.put(p.under(section), factNode(hit, fact, p.src));
    for (const c of cards) p.put(p.under("Flashcards"), { id: cardId(hit, c.front), topic: c.front, note: c.back, kind: "card", source: p.src, children: [] });
    for (const x of diagrams) p.put(p.under("Diagrams"), { id: diagramId(x.id), topic: x.title, kind: "diagram", dg: x.id, source: p.src, image: { url: diagramUrl(x.id), width: 220, height: 180, fit: "contain" }, children: [] });
    landed(p.added);
  }
  function addStarter(targetId, { hit, map }) {
    const p = place(hit, targetId), prefix = `${hash(`${hit.c.slug}/${hit.lesson}/${map.key}`)}-`;
    const copy = (n) => ({ id: `${prefix}${n.id}`, topic: n.topic, kind: n.kind, source: p.src, children: n.children.map(copy) });
    const parent = p.target || p.lessonNode();
    for (const branch of map.root.children) p.put(parent, copy(branch));
    landed(p.added);
  }
  function importSheet(targetId, tab) {
    const root = data(), target = targetId && targetId !== root.id ? find(root, targetId)?.node : null;
    // start on the lesson the map already draws on
    const last = target?.source || [...sources(root).values()].at(-1);
    openImport({
      target: target ? `“${target.topic.slice(0, 24) || "idea"}”` : "the map", tab, lens,
      hit: last?.unit ? { title: last.title, lesson: last.lesson, unit: last.unit, c: { slug: last.slug, name: last.course, page: last.page } } : null,
      // already on the map: ticked and left alone
      has: (set, item, hit) => Boolean(find(root, set === "facts" ? idOf.fact(factKey(hit, item)) : set === "cards" ? cardId(hit, item) : diagramId(item))),
      onAdd: (got) => addFromLesson(targetId, got),
      onStarter: (got) => addStarter(targetId, got),
    });
  }

  $(".mmx-title").addEventListener("input", (e) => { data().topic = e.target.value || "My mind map"; if (mode === "map") draw(); save(); });
  view.querySelector(".mmx").addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b || b.closest(".mmo, .mmo-bar")) return;
    if (b.dataset.view) return show(b.dataset.view);
    if (b.dataset.lens) {
      lens = b.dataset.lens;
      view.querySelectorAll("[data-lens]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      return mode === "map" ? draw() : outline.render();
    }
    const act = b.dataset.act;
    if (!act) return;
    b.closest("details")?.removeAttribute("open");
    if (act === "import") importSheet(outline.focused());
    else if (act === "add" && mind) mind.addChild(mind.currentNode || mind.findEle("root"));
    else if (act === "fit" && mind) {
      data().children.forEach((c) => delete c.direction);
      save(); await draw(); requestAnimationFrame(() => requestAnimationFrame(fit));
    } else if (act === "md") download(new Blob([markdownOf(data())], { type: "text/markdown" }), "md");
    else if (act === "svg" || act === "png") {
      // pictures are drawn from the canvas, so go there first
      if (mode !== "map") { show("map", false); await new Promise((r) => setTimeout(r, 500)); }
      if (!mind) return;
      const shot = scene(mind); shot.title = m.title; shot.map = "Mind map";
      if (act === "svg") download(new Blob([toSvg(shot)], { type: "image/svg+xml" }), "svg");
      else download(await toPng(shot), "png");
    } else if (act === "delete" && (await confirmDestructive({ title: `Delete "${m.title}"?`, body: "The mind map goes for good.", confirm: "Delete the map" }))) { clearTimeout(timer); timer = 0; deleteMap(m.id); location.hash = "#/tools"; }
  });
  const download = (blob, ext) => { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `${(m.title || "mind-map").toLowerCase().replace(/[^a-z0-9]+/g, "-")}${ext === "png" ? "-4k" : ""}.${ext}`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };

  // the keyboard's height, so the bar sits on top of it
  const vv = window.visualViewport;
  const inset = () => document.documentElement.style.setProperty("--mm-kb", `${Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop))}px`);
  vv?.addEventListener("resize", inset); vv?.addEventListener("scroll", inset);
  // leaving: save what's pending and give the app its bars back
  document.documentElement.classList.add("mm-page");
  addEventListener("hashchange", function leave() {
    if (location.hash === `#/tools/map/${m.id}`) return;
    removeEventListener("hashchange", leave);
    if (timer) persist();
    vv?.removeEventListener("resize", inset); vv?.removeEventListener("scroll", inset);
    document.documentElement.classList.remove("mm-page", "mm-mapping", "mm-typing");
    document.querySelectorAll("dialog.mmx-sheet, dialog.mmx-zoom").forEach((d) => d.remove());
  });

  show(readView(), false);
  // facts sent from the search page
  const picked = takePicked();
  if (picked.length) {
    const added = [], index = await lessonIndex().catch(() => ({ courses: [], lessons: [] }));
    for (const f of picked) {
      const at = index.courses.findIndex((c) => c.slug === f.slug);
      const unit = index.lessons.find((l) => l.course === at && l.lesson === f.lessonId)?.unit;
      const hit = { title: f.lesson, lesson: f.lessonId, unit, c: { slug: f.slug, name: f.course, page: index.courses[at]?.page } }, p = place(hit);
      p.put(p.under(f.section), factNode(hit, f, p.src)); added.push(...p.added);
    }
    landed(added);
  }
}

/** Zoom a map to fill `stage` (at most 1.3×) and centre it. */
export function fitTo(mind, stage) {
  try {
    const box = stage.getBoundingClientRect(), ext = () => { let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; mind.nodes.querySelectorAll(".me-tpc").forEach((t) => { const r = t.getBoundingClientRect(); if (!r.width) return; x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom); }); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; };
    let e = ext(); if (!isFinite(e.w) || !e.w) return;
    const k = mind.scaleVal || 1, want = Math.max(0.2, Math.min(1.3, k * (box.width - 60) / e.w, k * (box.height - 70) / e.h));
    mind.scale(want); e = ext();
    mind.move(box.left + box.width / 2 - (e.x + e.w / 2), box.top + box.height / 2 - (e.y + e.h / 2));
  } catch { /* an empty map */ }
}

/** A map as Markdown headings and bullets (Markmap reads it as a mind map). */
export function markdownOf(root) {
  const out = [`# ${root.topic}`, ""];
  const line = (n, d) => { out.push(d === 1 ? `## ${n.topic}` : `${"  ".repeat(d - 2)}- ${n.topic}${n.note ? `: ${n.note}` : ""}`); (n.children || []).forEach((c) => line(c, d + 1)); if (d === 1) out.push(""); };
  (root.children || []).forEach((c) => line(c, 1));
  return out.join("\n");
}
