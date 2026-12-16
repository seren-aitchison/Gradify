// Visualise (app.html#/tools/visualise): ask for a visual explanation of any concept.
// The visualisation pipeline (docs/VISUALS.md), as the learner sees it:
//   1. you ask ("benzene", "electric field", "the heart")
//   2. Gradify works out the concept and finds what it already has: a molecule made by the Blender pipeline, a labelled
//      structure in a 3D model, a course simulation, or a visual computed from the physics itself
//   3. existing, checked visuals come first; nothing is generated on the spot without checks
//   4. if nothing fits, you can ask for it: the request joins the queue the visualisation agent works from, and the
//      new visual goes through the same pipeline (structure checks, Blender render, subject review) before it's shown
//   #/tools/visualise/molecule/<id>     a molecule
//   #/tools/visualise/procedural/<id>   a computed visual
import { findVisuals, correctQuery, kindCounts, cardMeta } from "../visuals/find.js";
import { backLink, esc, toolIcon } from "./tools.js";

const here = new URL(".", import.meta.url);
let indexP = null;
const index = () => (indexP ||= fetch(new URL("../api/v1/visuals.json", here)).then((r) => r.json()).then((d) => d.visuals).catch((e) => { indexP = null; throw e; }));
const KIND = { molecule: "3D molecule", model: "3D model", interactive: "Simulation", procedural: "Computed visual" };
const REVIEW = { pending: "Checks passed · expert review pending", computed: "Computed from the equations", reviewed: "Expert reviewed" };
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* fine */ } };
const SUGGEST = ["water", "glucose", "caffeine", "benzene", "electric field", "standing wave", "projectile", "the heart", "mitochondria", "sine"];

export async function renderVisualise(view, ctx, [kind, id, extra]) {
  if (kind === "molecule" && id) {
    view.innerHTML = `<div class="tl">${backLink("#/tools/visualise", "Visualise")}<div class="vz-one"></div></div>`;
    const { mountMolecule } = await import("../visuals/molecule.js"), { speak } = await import("./voice.js");
    return mountMolecule(view.querySelector(".vz-one"), id, { speak, review: extra === "review" });
  }
  if (kind === "procedural" && id) {
    const { PROCEDURAL, mountProcedural } = await import("../visuals/procedural.js");
    const p = PROCEDURAL.find((x) => x.id === id);
    view.innerHTML = `<div class="tl">${backLink("#/tools/visualise", "Visualise")}<div class="deck-head tl-headrow">${toolIcon("visualise", 72)}<div><span class="kicker lo-kicker">Computed visual</span><h1>${esc(p?.title || "Visual")}</h1><p class="sub">${esc(p?.sub || "")}</p></div></div><div class="panel glass pv"></div></div>`;
    return mountProcedural(view.querySelector(".pv"), id);
  }
  view.innerHTML = `<div class="tl">${backLink()}<div class="deck-head tl-headrow">${toolIcon("visualise", 72)}<div><span class="kicker lo-kicker">Learn</span><h1>Visualise</h1><p class="sub">Ask to see any concept. Gradify finds the best checked visual it has: a 3D molecule built from a verified structure and rendered in Blender, a part of one of its 3D models, a course simulation, or a diagram computed from the physics itself. If it hasn't got one, ask for it and it joins the queue to be made, checked and reviewed.</p></div></div>
    <form class="tl-search panel glass vz-form" role="search"><input type="search" placeholder="What do you want to see? caffeine, electric field, the heart…" aria-label="Concept to visualise" autocomplete="off"><button class="btn btn-primary lg btn-sm"><span>Visualise</span></button></form>
    <p class="sub vz-try">Try: ${SUGGEST.map((s) => `<button type="button" class="tl-mini" data-s="${esc(s)}">${esc(s)}</button>`).join(" ")}</p>
    <div class="seg-chips vz-kinds" role="group" aria-label="Kind of visual"></div>
    <div class="vz-out"></div>
    <h2 class="lo-h vz-browse-h">Everything Gradify can show</h2><div class="vz-grid"></div><div class="vz-more"></div></div>`;
  const input = view.querySelector("input"), out = view.querySelector(".vz-out");
  // requests kept on this device (signed out, or before the queue opened) go to the queue once they can
  const waiting = read("gradify.visual.requests", []);
  if (waiting.length && ctx.store?.mode === "cloud" && ctx.store.db) {
    const { error } = await ctx.store.db.from("visual_requests").insert(waiting.slice(0, 10).map((r) => ({ concept: r.concept, purpose: r.why || "", site: ctx.site || "Gradify" })));
    if (!error) write("gradify.visual.requests", waiting.slice(10));
  }
  let ix = [];
  try { ix = await index(); } catch { out.innerHTML = `<p class="sub">The visual library didn't load. Check your connection.</p>`; return; }
  const grid = view.querySelector(".vz-grid"), kindsEl = view.querySelector(".vz-kinds"), title = view.querySelector(".vz-browse-h");
  const KINDS = [["", "All"], ["molecule", "3D molecules"], ["model", "3D models"], ["interactive", "Simulations"], ["procedural", "Computed"]];
  let kindSel = "", shown = 24, last = null;
  const chips = (counts) => { kindsEl.innerHTML = KINDS.filter(([k]) => !k || counts[k]).map(([k, l]) => `<button type="button" class="chip" data-k="${k}" aria-pressed="${k === kindSel}">${l} <small>${k ? counts[k] : Object.values(counts).reduce((a, b) => a + b, 0)}</small></button>`).join(""); };
  const more = (n) => (n > shown ? `<div class="bk-more"><span class="sub">Showing ${shown} of ${n}.</span><button type="button" class="btn btn-light lg btn-sm" data-vzmore><span>Show 24 more</span></button></div>` : "");
  const run = () => {
    const q = input.value.trim();
    if (!q) {
      last = null; out.innerHTML = ""; title.hidden = false; title.textContent = kindSel ? KINDS.find(([k]) => k === kindSel)[1] : "Everything Gradify can show";
      const order = { molecule: 0, procedural: 1, interactive: 2, model: 3 }, list = (kindSel ? ix.filter((v) => v.kind === kindSel) : [...ix].sort((a, b) => order[a.kind] - order[b.kind]));
      chips(kindCounts(ix)); grid.innerHTML = list.slice(0, shown).map(card).join("") + "";
      view.querySelector(".vz-more").innerHTML = more(list.length); return;
    }
    title.hidden = true;
    const fixed = findVisuals(ix, q, 1).length ? null : correctQuery(ix, q), use = fixed || q;
    const all = findVisuals(ix, use, 400), hits = kindSel ? all.filter((v) => v.kind === kindSel) : all;
    last = { q, hits };
    chips(kindCounts(all));
    out.innerHTML = hits.length ? `<p class="sub vz-said" aria-live="polite">${fixed ? `Showing results for <b>${esc(fixed)}</b>. ` : ""}${all.length} ${all.length === 1 ? "visual" : "visuals"}${kindSel ? `, ${hits.length} of that kind` : ""}.</p>`
      : all.length ? `<p class="sub">Nothing of that kind for "${esc(use)}". Choose All to see the other ${all.length}.</p>`
      : `<div class="panel glass vz-none"><h3>Gradify hasn't got a visual of "${esc(q)}" yet</h3><p class="sub">Ask for it, and say what you want to understand. It joins the queue for Gradify's visualisation team: the structure or process is checked against sources, made (in Blender where 3D helps), checked again, and reviewed by a subject expert before anyone sees it.</p>
          <form class="vz-req"><label><span class="sub">What do you want to understand about it?</span><textarea rows="2" maxlength="400" placeholder="e.g. how the shape of the enzyme fits its substrate"></textarea></label><button class="btn btn-light lg btn-sm"><span>Ask for this visual</span></button></form></div>`;
    grid.innerHTML = hits.slice(0, shown).map(card).join("");
    view.querySelector(".vz-more").innerHTML = hits.length ? `${more(hits.length)}<p class="sub">Not what you meant? <button type="button" class="tl-mini" data-req>Ask for a visual of "${esc(q)}"</button></p>` : "";
  };
  kindsEl.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; kindSel = b.dataset.k; shown = 24; run(); });
  view.querySelector(".vz-more").addEventListener("click", (e) => { if (e.target.closest("[data-vzmore]")) { const was = grid.children.length; shown += 24; run(); grid.children[was]?.scrollIntoView({ block: "center" }); } else if (e.target.closest("[data-req]")) { out.insertAdjacentHTML("beforeend", `<div class="panel glass vz-none"><form class="vz-req"><label><span class="sub">What do you want to understand about "${esc(input.value)}"?</span><textarea rows="2" maxlength="400"></textarea></label><button class="btn btn-light lg btn-sm"><span>Ask for this visual</span></button></form></div>`); view.querySelector(".vz-more").innerHTML = ""; } });
  run();
  view.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); run(); });
  input.addEventListener("input", () => { clearTimeout(run.t); shown = 24; run.t = setTimeout(run, 200); });
  view.querySelector(".vz-try").addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (b) { input.value = b.dataset.s; shown = 24; run(); } });
  out.addEventListener("submit", async (e) => {
    const f = e.target.closest(".vz-req"); if (!f) return; e.preventDefault();
    const concept = input.value.trim().slice(0, 120), why = f.querySelector("textarea").value.trim().slice(0, 400);
    let saved = false;
    if (ctx.store?.mode === "cloud" && ctx.store.db) { const { error } = await ctx.store.db.from("visual_requests").insert({ concept, purpose: why, site: ctx.site || "Gradify" }); saved = !error; }
    if (!saved) write("gradify.visual.requests", [...read("gradify.visual.requests", []), { concept, why, at: new Date().toISOString() }].slice(-50));
    const signedIn = ctx.store?.mode === "cloud";
    f.outerHTML = `<p><b>Thanks.</b> ${saved ? "Your request is in the queue." : signedIn ? "It's saved on this device for now, and Gradify's queue will pick it up once it's open." : "It's saved on this device; sign in so it reaches Gradify's queue."} New visuals are checked and reviewed before they appear here, so it won't be instant.</p>`;
  });
}
// which glass symbol suits a visual: the first subject whose words appear in its title or description (names from kit/icons3d/gradify.js)
const ICON_RULES = [
  [/heart|cardiac|blood|pulse|ecg/i, "heart"], [/neuron|nerve|brain|cognit|memory|psycholog|illusion|percept|attention|reaction time|conduction/i, "brain"],
  [/ecolog|food web|population|photosynth|plant|nature|biodivers|evolution|natural selection|drift|gene|dna|inherit/i, "leaf"],
  [/lens|optic|light|ray|reflect|refract|colour|spectrum|contrast/i, "sun"], [/orbit|planet|gravit|space|star|satellite|solar/i, "orbit"],
  [/atom|molecul|chemi|reaction|bond|electron|periodic|nuclear/i, "atom"], [/electric|circuit|current|voltage|magnet|charge|field/i, "zap"],
  [/regression|correlation|statistic|data|probab|distribution|graph|chart/i, "chart column"], [/equation|algebra|calculus|function|trig|sine|cosine|vector|maths?\b|geometry/i, "infinity"],
  [/heat|energy|temperature|thermo|combust|fire/i, "flame"], [/wave|sound|frequency|oscillat|pendulum|spring/i, "repeat loop"],
  [/force|motion|projectile|velocity|momentum|speed|kinematic|acceleration/i, "gauge dashboard"], [/market|econom|money|financ|supply|demand|price/i, "trending up"],
  [/climate|geograph|plate|earth|tectonic|ocean|weather|map/i, "globe"], [/histor|timeline|war|empire/i, "calendar days"], [/law|ethic|right|justice/i, "shield check"],
  [/language|word|grammar|text|poem|novel/i, "book open"], [/time|clock|period|rate|half-life/i, "clock"],
];
/** The words that make the glass-icon picker choose a symbol that fits this visual. */
export function iconWords(v, m = {}) {
  const text = `${v.title || ""} ${m.what || ""}`;
  for (const [re, w] of ICON_RULES) if (re.test(text)) return w;
  return v.kind === "procedural" ? "chart column" : v.kind === "interactive" ? "puzzle piece" : "atom particle";
}
const card = (v) => { const m = cardMeta(v); return `<a class="vz-card panel glass vz-${v.kind}" href="${esc(v.href)}">${v.still ? `<img src="${esc(v.still)}" alt="" loading="lazy">` : `<span class="vz-ico" aria-hidden="true"><span data-g3d="${esc(iconWords(v, m))}" data-g3d-size="68"></span><small>${esc((m.from.split(" · ")[1] || KIND[v.kind]))}</small></span>`}<span class="tl-k">${KIND[v.kind]}</span><b>${esc(v.title)}</b>${m.from && v.kind !== "interactive" ? `<span class="vz-from">${esc(m.from)}</span>` : v.kind === "interactive" && m.from ? `<span class="vz-from">${esc(m.from)}</span>` : ""}${m.what ? `<span class="sub vz-what">${esc(m.what)}</span>` : ""}<span class="vz-rev">${REVIEW[v.review] || ""}</span></a>`; };
