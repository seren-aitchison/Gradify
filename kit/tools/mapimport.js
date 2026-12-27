// "Import from the library": a bottom sheet in the mind map creator. Pick a lesson, then add its facts and
// flashcards, its checked diagrams, or a starter skeleton from one of its five lesson maps.
import { searchLessons, loadLesson, factsOf } from "./search.js";
import { split, mapsFor, MAPS, plain } from "../maps/build.js";
import { esc } from "../core/text.js";

const KIT = new URL("../", import.meta.url);
export const diagramUrl = (id, cut = "narrow") => new URL(`diagrams/svg/${id}.${cut}.svg`, KIT).pathname;
let library = null;
const json = (p) => fetch(new URL(p, KIT)).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
const diagramLibrary = () => (library ||= Promise.all([json("diagrams/manifest.json"), json("diagrams/lessons.json")]));

/** A lesson's diagrams: the ones written into its notes and the ones matched to it, that passed their checks. */
async function diagramsOf(hit, L) {
  const [manifest, byLesson] = await diagramLibrary();
  const ids = [...L.blocks.filter((b) => b.t === "dg").map((b) => b.id), ...(byLesson[hit.c.slug]?.[hit.lesson] || [])];
  return [...new Set(ids)].filter((id) => manifest[id] && manifest[id].status !== "failed").map((id) => ({ id, title: manifest[id].title, alt: manifest[id].alt || manifest[id].title }));
}

export function zoom(url, title) {
  const d = document.createElement("dialog");
  d.className = "mmx-zoom";
  d.setAttribute("aria-label", title);
  d.innerHTML = `<header><b>${esc(title)}</b><button type="button" class="mmx-btn" data-close>Close</button></header>
    <div class="mmx-zoomart"><button type="button" aria-label="Zoom the diagram"><img src="${esc(url)}" alt="${esc(title)}"></button></div>`;
  d.addEventListener("click", (e) => {
    if (e.target === d || e.target.closest("[data-close]")) { d.close(); return; }
    if (e.target.closest(".mmx-zoomart button")) d.classList.toggle("is-big");
  });
  d.addEventListener("close", () => d.remove());
  document.body.append(d);
  d.showModal();
}

/**
 * Open the sheet. o: { target: name of the node things go under, tab, lens, hit (a lesson to start on),
 * has(kind, item, hit), onAdd({ hit, facts, cards, diagrams }), onStarter({ hit, map }) }
 */
export function openImport(o) {
  const d = document.createElement("dialog");
  d.className = "mmx-sheet";
  d.setAttribute("aria-label", "Import from the library");
  let tab = o.tab || "facts", hit = null, L = null, groups = [], diagrams = [], timer = 0, hits = [];
  const picked = { facts: new Map(), cards: new Map(), diagrams: new Map() };
  const total = () => picked.facts.size + picked.cards.size + picked.diagrams.size;
  d.innerHTML = `<header><b>Import</b><button type="button" class="mmx-btn" data-close>Close</button></header>
    <div class="mmx-tabs" role="tablist" aria-label="What to import">${[["facts", "Facts"], ["diagrams", "Diagrams"], ["starter", "Starter"]].map(([k, n]) => `<button type="button" role="tab" data-tab="${k}">${n}</button>`).join("")}</div>
    <div class="mmx-pick"><input type="search" placeholder="Search lessons" aria-label="Search lessons" autocomplete="off" enterkeyhint="search"></div>
    <div class="mmx-body"></div>
    <footer hidden><button type="button" class="mmx-btn mmx-primary" data-add></button></footer>`;
  const body = d.querySelector(".mmx-body"), input = d.querySelector("input"), foot = d.querySelector("footer");
  const close = () => d.close();

  const footer = () => {
    const n = total();
    foot.hidden = !n;
    foot.querySelector("button").textContent = `Add ${n} to ${o.target}`;
  };
  const check = (set, key, item, label, sub) => `<li><label><input type="checkbox" data-set="${set}" data-k="${esc(key)}" ${picked[set].has(key) ? "checked" : ""}${o.has(set, item, hit) ? " checked disabled" : ""}><span>${esc(label)}${sub ? `<small>${esc(sub)}</small>` : ""}</span></label></li>`;
  const paint = () => {
    d.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === tab)));
    footer();
    if (!hit) {
      body.innerHTML = hits.length
        ? `<ul class="mmx-list">${hits.map((h, i) => `<li><button type="button" data-hit="${i}"><small>${esc(h.c.name)}</small>${esc(h.title)}</button></li>`).join("")}</ul>`
        : `<p class="mmx-empty">${input.value.trim().length > 1 ? "No lesson matches." : "Search for a lesson."}</p>`;
      return;
    }
    const head = `<div class="mmx-lesson"><span><small>${esc(hit.c.name)}</small><b>${esc(hit.title)}</b></span><button type="button" class="mmx-btn" data-change>Change</button></div>`;
    if (!L) { body.innerHTML = `${head}<p class="mmx-empty">Loading…</p>`; return; }
    if (tab === "facts") {
      body.innerHTML = head + groups.map((g, gi) => `<fieldset><legend>${esc(g.section)}</legend><ul class="mmx-checks">${g.facts.map((f, fi) => check("facts", `${gi}:${fi}`, f, f.short, f.kind === "point" ? "" : f.kind)).join("")}</ul></fieldset>`).join("")
        + (L.cards.length ? `<fieldset><legend>Flashcards</legend><ul class="mmx-checks">${L.cards.map(([q], i) => check("cards", String(i), plain(q), plain(q))).join("")}</ul></fieldset>` : "");
    } else if (tab === "diagrams") {
      body.innerHTML = head + (diagrams.length ? `<ul class="mmx-diagrams">${diagrams.map((x) => `<li>
          <button type="button" class="mmx-thumb" data-zoom="${esc(x.id)}" aria-label="Enlarge: ${esc(x.title)}"><img src="${esc(diagramUrl(x.id))}" alt="${esc(x.alt)}" loading="lazy"></button>
          <label><input type="checkbox" data-set="diagrams" data-k="${esc(x.id)}" ${picked.diagrams.has(x.id) ? "checked" : ""}${o.has("diagrams", x.id, hit) ? " checked disabled" : ""}><span>${esc(x.title)}</span></label></li>`).join("")}</ul>`
        : `<p class="mmx-empty">This lesson has no diagram yet.</p>`);
    } else {
      const maps = mapsFor(L, { id: `${hit.c.slug}/${hit.lesson}` }).maps;
      body.innerHTML = `${head}<ul class="mmx-list">${MAPS.map((m, i) => `<li><button type="button" data-starter="${i}" class="${o.lens === m.key ? "is-on" : ""}" ${maps[i].root.children.length ? "" : "disabled"}><small>${maps[i].root.children.length} ${maps[i].root.children.length === 1 ? "branch" : "branches"}</small>${esc(m.title)}</button></li>`).join("")}</ul>`;
    }
  };

  const choose = async (h) => {
    hit = h; L = null; groups = []; diagrams = [];
    Object.values(picked).forEach((m) => m.clear());
    d.querySelector(".mmx-pick").hidden = true;
    paint();
    try {
      const got = await loadLesson(h);
      if (hit !== h) return;
      if (!got) throw new Error("This lesson's notes aren't written yet.");
      L = got;
      groups = factsOf(L).map((g) => ({ section: g.section, facts: g.facts.map((f) => ({ ...f, short: split(f.title).topic })) }));
      diagrams = await diagramsOf(h, L);
      paint();
    } catch (e) { body.innerHTML = `<p class="mmx-empty">${esc(e.message)}</p>`; }
  };

  d.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (e.target === d || b?.matches("[data-close]")) return close();
    if (!b) return;
    if (b.dataset.tab) { tab = b.dataset.tab; paint(); }
    else if (b.dataset.hit) choose(hits[+b.dataset.hit]);
    else if (b.matches("[data-change]")) { hit = null; d.querySelector(".mmx-pick").hidden = false; Object.values(picked).forEach((m) => m.clear()); paint(); input.focus(); }
    else if (b.dataset.zoom) zoom(diagramUrl(b.dataset.zoom, "wide"), diagrams.find((x) => x.id === b.dataset.zoom).title);
    else if (b.dataset.starter) { const i = +b.dataset.starter; o.onStarter({ hit, map: mapsFor(L, { id: `${hit.c.slug}/${hit.lesson}` }).maps[i] }); close(); }
    else if (b.matches("[data-add]")) {
      o.onAdd({ hit, facts: [...picked.facts.values()], cards: [...picked.cards.values()], diagrams: [...picked.diagrams.values()] });
      close();
    }
  });
  d.addEventListener("change", (e) => {
    const t = e.target.closest("input[data-set]");
    if (!t) return;
    const set = t.dataset.set, key = t.dataset.k;
    if (!t.checked) picked[set].delete(key);
    else if (set === "facts") { const [gi, fi] = key.split(":").map(Number); picked.facts.set(key, { key, section: groups[gi].section, fact: groups[gi].facts[fi] }); }
    else if (set === "cards") { const [q, a] = L.cards[+key]; picked.cards.set(key, { key, front: plain(q), back: plain(a) }); }
    else picked.diagrams.set(key, diagrams.find((x) => x.id === key));
    footer();
  });
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(async () => { const q = input.value.trim(); hits = q.length < 2 ? [] : await searchLessons(q, { limit: 20 }); if (!hit) paint(); }, 160);
  });
  d.addEventListener("close", () => d.remove());
  document.body.append(d);
  d.showModal();
  paint();
  if (o.hit) choose(o.hit);
  return d;
}
