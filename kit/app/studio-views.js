// The Studio on screen (docs/STRATEGY-BUILD-PLAN.md "the Studio and delight"; strategy minutes §24): #/studio.
// A quiet room, not a shop window: a playground with a live preview and undo, every option curated, every option free.
//   curated themes · a palette from one colour (with its contrast checks) · light, dark and Soft · card colour, pattern, texture
//   widget slots and the widget library · app icon styles · notification sound · the opening moment · seasonal packs
//   Widget Garden preview · Share Setup (an image with no name, photo or wallet data) · Remix (#/studio/r~<code>)
// The model is kit/studio/studio.js; this file only draws it and saves it (learner.studio, and this device for first paint).
// Buttons are .pp-btn (44px tap targets, 15px text, 12px corners). Events are consent-gated (globalThis.gradifyConsent).
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { cardById } from "../cards/registry.js";
import { THEMES, PATTERNS, TEXTURES, SOUNDS, GRIDS, MAX_SLOTS, CARD_IDS, PACKS, packsAt, normalise, resolve, baseOf, slotsFor, setSlots, moveSlot, encode, decode, remix, caption, shareSvg, remixNote, DEFAULT } from "../studio/studio.js";
import { checkPalette } from "../studio/palette.js";
import { ICON_STYLES, styleIconSvg } from "../studio/icons.js";
import { WIDGETS, WIDGET_IDS, renderWidget, widgetData } from "../studio/widgets.js";
import { GARDEN_KINDS, gardenWidget, HOME_SCREEN_WIDGET } from "../studio/garden.js";
import { persistLocal, playCue } from "../studio/apply.js";
import { registerSetup, noteRemix, remixCount, STUDIO_REMIX_NOTES } from "../studio/remote.js";
import { iconPng, svgUrl, ICON_KEY } from "../game/app-icons.js";

const ev_ = (n, p) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button type="button" class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const cardName = (id) => cardById(id)?.name || id;
const sel = (name, opts, cur, label) => `<label class="st-field"><span>${esc(label)}</span><select class="input" ${name}>${opts.map((o) => `<option value="${esc(o.id)}" ${o.id === cur ? "selected" : ""}>${esc(o.name)}</option>`).join("")}</select></label>`;
const styleOf = (vars) => Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(";");
const nowTheme = () => (globalThis.gradifyTheme?.resolved?.() === "dark" ? "dark" : "light");

/** On every boot: keep this device's copy of the Studio in step with the account's (no draw, no soft toggle). */
export function syncStudio(learner) { try { persistLocal(learner?.studio); } catch { /* fine */ } }

function previewHtml(cur) {
  const r = resolve(cur), theme = nowTheme(), v = r.vars[theme], s = r.studio, demo = { learner: {}, s: { due: new Array(12).fill(0) }, reviews: [], now: Date.now() };
  return `<div class="st-preview" style="${esc(styleOf(v))}" aria-label="Preview">
    <div class="st-pv-card" data-pattern="${esc(s.pattern)}" data-texture="${esc(s.texture)}" style="--card:${esc(r.palettes[theme].accent)}">
      <span class="st-pv-kicker">${icon("book")}Learn</span><b class="st-pv-h">Twelve cards. About five minutes.</b>
      <span class="st-pv-sub">A small thing, done.</span><span class="st-pv-btn">Start</span></div>
    <div class="sw-grid" data-cols="2">${renderWidget("today_drill", demo)}${renderWidget("exam_countdown", { examIn: 41 })}</div></div>`;
}
function contrastHtml(cur) {
  const r = resolve(cur), lines = ["light", "dark"].map((m) => ({ m, c: checkPalette(r.palettes[m]) }));
  const total = lines.reduce((a, l) => a + l.c.checks.length, 0), pass = lines.reduce((a, l) => a + l.c.checks.filter((c) => c.pass).length, 0);
  return `<details class="st-contrast"><summary>${pass === total ? `All ${total} colour checks pass.` : `${total - pass} of ${total} colour checks need a look.`}</summary>
    ${lines.map((l) => `<table class="st-table"><caption>${l.m === "light" ? "Light" : "Dark"}${cur.soft ? ", soft" : ""}</caption><tbody>${l.c.checks.map((c) => `<tr><th scope="row">${esc(c.name)}</th><td>${c.ratio}:1</td><td>${c.pass ? "Passes" : `Needs ${c.min}:1`}</td></tr>`).join("")}</tbody></table>`).join("")}
    <p class="small muted">Gradify nudges any colour you pick until body text is at least 7:1 and everything else at least 4.5:1 (the two companion colours, 3:1).</p></details>`;
}

export async function renderStudio(view, c, arg = "") {
  const { x, store } = c;
  let cur = normalise(x.learner.studio), cardSel = CARD_IDS[0], slotCard = x.primary && CARD_IDS.includes(x.primary) ? x.primary : "learn", gardenKind = "next", note = "", shareCode = null, pending = arg?.startsWith("r~") ? decode(arg.slice(2)) : null;
  const undo = [];
  view.innerHTML = '<div class="st-wrap"></div>'; const wrap = view.firstElementChild;
  const remixes = STUDIO_REMIX_NOTES ? await remixCount(store) : 0;
  const data = widgetData(x, c.reviews || []);
  const trees = (x.s.acts || []).filter((a) => a.kind === "session").length;

  const persist = async (prev) => {
    c.x.learner = { ...c.x.learner, studio: cur };
    persistLocal(cur);
    if (prev.soft !== cur.soft) globalThis.gradifyAccess?.set?.("soft", cur.soft ? "on" : null);
    try { await c.saveLearner({ studio: cur }); } catch { /* kept on this device */ }
  };
  const commit = async (next, what) => { const prev = cur; undo.push(prev); if (undo.length > 30) undo.shift(); cur = normalise(next); haptic("swipe"); note = ""; await persist(prev); ev_("studio_change", { what }); draw(); };

  function draw() {
    const r = resolve(cur), pk = packsAt(), si = cur.iconStyle, slots = slotsFor(cur, slotCard), cc = cur.cards[cardSel] || {};
    const iconA = cur.iconA || r.palettes.light.accent, iconB = cur.iconB || r.palettes.light.accent2;
    const g = gardenWidget(gardenKind, { next: { title: x.s.due?.length ? `${x.s.due.length} cards` : "A small thing", mins: x.s.due?.length ? Math.max(1, Math.ceil(x.s.due.length * 25 / 60)) : 0 }, trees, resting: false });
    wrap.innerHTML = `<section class="sup st" aria-labelledby="st-h">
      <header class="sup-head"><a class="sup-back" href="#/today" aria-label="Back to Today">${icon("x")}</a><span class="kicker">${icon("palette")}Studio</span>
        <p class="sup-sub">Yours alone. Nothing here is shared unless you share it, and everything in it is free.</p></header>
      <h1 id="st-h" class="sup-title">Make it feel like yours.</h1>
      ${pending ? `<div class="panel glass sup-card st-remix" role="region" aria-label="A shared setup"><p>Someone shared a setup with you. It will load as your own, and you can change any of it.</p>
        <div class="sup-row">${btn("Load it", "data-remix-load", true)}${btn("No thanks", "data-remix-skip")}</div></div>` : ""}
      <p class="sup-toast" role="status" aria-live="polite">${esc(note)}</p>
      <div class="st-top">${previewHtml(cur)}${contrastHtml(cur)}
        <div class="sup-row">${btn("Undo", `data-undo ${undo.length ? "" : "disabled"}`)}${btn("Back to Gradify's own look", "data-reset")}</div></div>

      <section class="panel glass st-sec" aria-labelledby="st-theme"><h2 id="st-theme">Theme</h2>
        <div class="st-themes" role="group" aria-label="Curated themes">${THEMES.map((t) => `<button type="button" class="st-theme" data-theme="${t.id}" aria-pressed="${!cur.base && cur.theme === t.id}"><i style="background:${t.base}" aria-hidden="true"></i><b>${esc(t.name)}</b><span>${esc(t.mood)}</span></button>`).join("")}</div>
        <div class="st-row"><label class="st-field"><span>Or start from one colour</span><span class="st-colour"><input type="color" data-base value="${esc(baseOf(cur))}" aria-label="Base colour"><code>${esc(baseOf(cur))}</code></span></label>
          ${cur.base ? btn("Back to the theme's colour", "data-base-clear") : ""}</div>
        <p class="small muted">Pick any colour. Gradify builds the rest around it, and keeps the text readable.</p>
        <fieldset class="st-set"><legend>Light, dark or soft</legend><div class="sup-row" role="radiogroup" aria-label="Appearance">${[["light", "Light"], ["dark", "Dark"], ["system", "Match my device"]].map(([v, l]) => `<button type="button" class="btn ${(globalThis.gradifyTheme?.get?.() || "light") === v ? "btn-primary" : "btn-ghost"} pp-btn" role="radio" aria-checked="${(globalThis.gradifyTheme?.get?.() || "light") === v}" data-mode="${v}">${l}</button>`).join("")}</div>
          <label class="st-check"><input type="checkbox" data-soft ${cur.soft ? "checked" : ""}><span><b>Soft mode</b> Quieter colours, no background glow, no celebrations, gentler haptics.</span></label></fieldset></section>

      <section class="panel glass st-sec" aria-labelledby="st-cards"><h2 id="st-cards">Cards</h2>
        <div class="st-row">${sel("data-pat", PATTERNS, cur.pattern, "Pattern on every card")}${sel("data-tex", TEXTURES, cur.texture, "Texture on every card")}</div>
        <div class="st-row">${sel("data-card-pick", CARD_IDS.map((id) => ({ id, name: cardName(id) })), cardSel, "Change one card")}
          <label class="st-field"><span>Colour</span><input type="color" data-card-colour value="${esc(cc.colour || cardById(cardSel)?.colour || "#6c5ce7")}" aria-label="Colour for ${esc(cardName(cardSel))}"></label>
          ${sel("data-card-pat", [{ id: "", name: "Same as all" }, ...PATTERNS], cc.pattern || "", "Pattern")}${sel("data-card-tex", [{ id: "", name: "Same as all" }, ...TEXTURES], cc.texture || "", "Texture")}
          ${cur.cards[cardSel] ? btn("Reset this card", "data-card-reset") : ""}</div></section>

      <section class="panel glass st-sec" aria-labelledby="st-w"><h2 id="st-w">Widgets</h2>
        <p class="sup-sub">One to three on a card, from the library below. The same widget can sit on several cards. Cards start with none.</p>
        <div class="st-row">${sel("data-slot-card", CARD_IDS.map((id) => ({ id, name: cardName(id) })), slotCard, "Card")}${sel("data-slot-grid", GRIDS, slots.grid, "Grid")}</div>
        <ol class="st-slots" aria-label="Widgets on ${esc(cardName(slotCard))}">${slots.slots.map((id, i) => `<li><span>${esc(WIDGETS[id].name)}</span>
          ${btn("Up", `data-slot-up="${i}" ${i ? "" : "disabled"} aria-label="Move ${esc(WIDGETS[id].name)} up"`)}${btn("Down", `data-slot-down="${i}" ${i < slots.slots.length - 1 ? "" : "disabled"} aria-label="Move ${esc(WIDGETS[id].name)} down"`)}${btn("Remove", `data-slot-rm="${i}" aria-label="Remove ${esc(WIDGETS[id].name)}"`)}</li>`).join("") || `<li class="muted">None yet.</li>`}</ol>
        <div class="st-lib" role="group" aria-label="Widget library">${WIDGET_IDS.map((id) => `<button type="button" class="st-lib-item" data-slot-add="${id}" ${slots.slots.length >= MAX_SLOTS || slots.slots.includes(id) ? "disabled" : ""}><b>${esc(WIDGETS[id].name)}</b><span>${esc(WIDGETS[id].what)}</span></button>`).join("")}</div></section>

      <section class="panel glass st-sec" aria-labelledby="st-icon"><h2 id="st-icon">App icon</h2>
        <div class="st-icons" role="group" aria-label="Icon styles">${ICON_STYLES.map((s) => `<button type="button" class="st-icon" data-icon-style="${s.id}" aria-pressed="${si === s.id}"><img src="${svgUrl(styleIconSvg(s.id, iconA, iconB))}" alt="" width="64" height="64"><b>${esc(s.name)}</b><span>${esc(s.line)}</span></button>`).join("")}</div>
        <div class="sup-row">${btn("Use this icon", "data-icon-use", true)}</div>
        <p class="small muted">This sets the icon on browser tabs now. A web app can't change an installed Home Screen icon by itself: add Gradify to your Home Screen again to pick it up.</p></section>

      <section class="panel glass st-sec" aria-labelledby="st-sound"><h2 id="st-sound">Sounds</h2>
        <div class="sup-row" role="radiogroup" aria-label="Sound">${SOUNDS.map((s) => `<button type="button" class="btn ${cur.sound === s.id ? "btn-primary" : "btn-ghost"} pp-btn" role="radio" aria-checked="${cur.sound === s.id}" data-sound="${s.id}">${esc(s.name)}</button>`).join("")}</div>
        <p class="small muted">The sound Gradify itself makes for a small celebration. Your device decides the sound of its own notifications. The soundscape for studying is on the Wellbeing card.</p>
        <label class="st-check"><input type="checkbox" data-ritual ${cur.ritual ? "checked" : ""}><span><b>Opening moment</b> A two-second hello the first time you open Gradify each day. Skippable.</span></label></section>

      <section class="panel glass st-sec" aria-labelledby="st-packs"><h2 id="st-packs">Seasonal packs</h2>
        <p class="sup-sub">Free, for a few months at a time. Apply one as it is, or use it as a starting point. Whatever you apply stays yours after the season.</p>
        <div class="st-packs">${pk.open.map((p) => `<article class="st-pack"><b>${esc(p.name)}</b><span>${esc(p.line)}</span>${btn("Apply", `data-pack="${p.id}"`, true)}</article>`).join("") || `<p class="muted">No pack is in season today.</p>`}</div>
        ${pk.archived.length ? `<p class="small muted">Resting until their season comes round: ${pk.archived.map((p) => esc(p.name)).join(", ")}.</p>` : ""}</section>

      <section class="panel glass st-sec" aria-labelledby="st-garden"><h2 id="st-garden">Widget Garden</h2>
        <p class="sup-sub">What a Home Screen widget would show: a mirror, not a nag. No run to keep up, no badge, nothing about days away.</p>
        <div class="st-row">${sel("data-garden", GARDEN_KINDS, gardenKind, "Show")}<div class="st-garden" aria-live="polite"><span>${esc(g.title)}</span><b>${esc(g.big)}</b><span>${esc(g.line)}</span></div></div>
        ${HOME_SCREEN_WIDGET ? "" : `<p class="small muted">This is a preview. Putting it on your phone's Home Screen needs the Gradify app; a web app can't do it.</p>`}</section>

      <section class="panel glass st-sec" aria-labelledby="st-share"><h2 id="st-share">Share this setup</h2>
        <p class="sup-sub">${esc(caption(cur))}</p>
        <p class="small muted">The image and link carry colours, icon style, patterns and widget names. No name, no photo, nothing from your wallet or your studying.</p>
        <div class="sup-row">${btn("Make an image and link", "data-share-make", true)}</div>
        ${shareCode ? `<img class="st-share-img" src="${svgUrl(shareSvg(cur, styleIconSvg(cur.iconStyle, iconA, iconB)))}" alt="${esc(caption(cur))}" width="270" height="338">
          <div class="sup-row">${btn("Copy link", "data-share-copy")}${btn("Save image", "data-share-save")}${navigator.share ? btn("Share", "data-share-send") : ""}</div>` : ""}
        ${remixes ? `<p class="sup-note">${esc(remixNote(remixes))}</p>` : ""}
        <form class="sup-row" data-remix-form><label class="sr-only" for="st-code">A shared setup's link</label><input id="st-code" class="input" placeholder="Paste a shared setup's link" autocomplete="off">${btn("Load it", 'type="submit"')}</form></section>
    </section>`;
  }

  const linkOf = () => `${location.origin}${location.pathname}#/studio/r~${shareCode}`;
  const root = () => wrap;
  const onClick = async (e) => {
    const t = e.target.closest("button"); if (!t || !root()?.contains(t) || t.disabled) return;
    const d = t.dataset;
    if (d.theme) return commit({ ...cur, theme: d.theme, base: null }, "theme");
    if ("baseClear" in d) return commit({ ...cur, base: null }, "base");
    if (d.mode) { globalThis.gradifyTheme?.set?.(d.mode); persistLocal(cur); ev_("studio_change", { what: "mode" }); return draw(); }
    if ("undo" in d) { if (!undo.length) return; const prev = cur; cur = undo.pop(); await persist(prev); return draw(); }
    if ("reset" in d) return commit({ ...DEFAULT, ritual: cur.ritual, sound: cur.sound }, "reset");
    if (d.iconStyle) return commit({ ...cur, iconStyle: d.iconStyle }, "icon_style");
    if ("iconUse" in d) {
      const r = resolve(cur), a = cur.iconA || r.palettes.light.accent, b = cur.iconB || r.palettes.light.accent2, svg = styleIconSvg(cur.iconStyle, a, b), png = await iconPng(svg);
      try { localStorage.setItem(ICON_KEY, JSON.stringify({ id: `style-${cur.iconStyle}`, colours: [a, b], svg: svgUrl(svg), png })); } catch { /* this page only */ }
      globalThis.gradifyAppIcon?.(); haptic("saved"); note = "Icon set for this browser."; ev_("studio_icon", { style: cur.iconStyle }); return draw();
    }
    if (d.sound) { playCue(d.sound); return commit({ ...cur, sound: d.sound }, "sound"); }
    if (d.pack) { const p = PACKS.find((k) => k.id === d.pack); if (p) { await commit({ ...cur, ...p.setup, from: p.id }, `pack:${p.id}`); note = `${p.name} applied. Change any of it.`; draw(); } return; }
    if (d.slotAdd) { const s = slotsFor(cur, slotCard); return commit(setSlots(cur, slotCard, { grid: s.grid, slots: [...s.slots, d.slotAdd] }), "widget_add"); }
    if (d.slotRm != null) { const s = slotsFor(cur, slotCard); return commit(setSlots(cur, slotCard, { grid: s.grid, slots: s.slots.filter((_, i) => i !== Number(d.slotRm)) }), "widget_remove"); }
    if (d.slotUp != null) return commit(moveSlot(cur, slotCard, Number(d.slotUp), Number(d.slotUp) - 1), "widget_move");
    if (d.slotDown != null) return commit(moveSlot(cur, slotCard, Number(d.slotDown), Number(d.slotDown) + 1), "widget_move");
    if ("cardReset" in d) { const cards = { ...cur.cards }; delete cards[cardSel]; return commit({ ...cur, cards }, "card_reset"); }
    if ("remixLoad" in d) { const m = remix(arg.slice(2)); if (m) { await commit(m.studio, "remix"); await noteRemix(store, m.id); pending = null; note = "Loaded. It's yours now: change any of it."; draw(); } return; }
    if ("remixSkip" in d) { pending = null; return draw(); }
    if ("shareMake" in d) { const id = await registerSetup(store); shareCode = encode(cur, { id }); ev_("studio_share", {}); return draw(); }
    if ("shareCopy" in d) { try { await navigator.clipboard.writeText(linkOf()); note = "Link copied."; } catch { note = linkOf(); } return draw(); }
    if ("shareSend" in d) { try { await navigator.share({ title: "A Gradify setup", text: caption(cur), url: linkOf() }); } catch { /* cancelled */ } return; }
    if ("shareSave" in d) {
      const r = resolve(cur), svg = shareSvg(cur, styleIconSvg(cur.iconStyle, cur.iconA || r.palettes.light.accent, cur.iconB || r.palettes.light.accent2));
      const png = await iconPng(svg, 1080); if (!png) { note = "Your browser couldn't make the image."; return draw(); }
      const a = document.createElement("a"); a.href = png; a.download = "my-gradify-setup.png"; document.body.append(a); a.click(); a.remove(); return;
    }
  };
  const onChange = async (e) => {
    const t = e.target, d = t.dataset; if (!root()?.contains(t)) return;
    if ("base" in d) return commit({ ...cur, base: t.value }, "base");
    if ("soft" in d) return commit({ ...cur, soft: t.checked }, "soft");
    if ("ritual" in d) return commit({ ...cur, ritual: t.checked }, "ritual");
    if ("pat" in d) return commit({ ...cur, pattern: t.value }, "pattern");
    if ("tex" in d) return commit({ ...cur, texture: t.value }, "texture");
    if ("cardPick" in d) { cardSel = t.value; return draw(); }
    const setCard = (patch) => { const c0 = { ...(cur.cards[cardSel] || {}), ...patch }; for (const k of Object.keys(c0)) if (!c0[k]) delete c0[k]; return commit({ ...cur, cards: { ...cur.cards, [cardSel]: c0 } }, "card_visual"); };
    if ("cardColour" in d) return setCard({ colour: t.value });
    if ("cardPat" in d) return setCard({ pattern: t.value });
    if ("cardTex" in d) return setCard({ texture: t.value });
    if ("slotCard" in d) { slotCard = t.value; return draw(); }
    if ("slotGrid" in d) { const s = slotsFor(cur, slotCard); return commit(setSlots(cur, slotCard, { grid: t.value, slots: s.slots }), "widget_grid"); }
    if ("garden" in d) { gardenKind = t.value; return draw(); }
  };
  // a colour being dragged previews live without saving; letting go (change) saves
  const onInput = (e) => { const t = e.target; if (t.matches?.("[data-base]")) { const pv = view.querySelector(".st-preview"); if (pv) pv.setAttribute("style", styleOf(resolve({ ...cur, base: t.value }).vars[nowTheme()])); } };
  const onSubmit = (e) => {
    if (!e.target.matches?.("[data-remix-form]")) return; e.preventDefault();
    const raw = e.target.querySelector("input").value.trim(), code = raw.includes("r~") ? raw.split("r~").pop() : raw, m = remix(code);
    if (!m) { note = "That doesn't look like a Gradify setup link."; return draw(); }
    commit(m.studio, "remix").then(() => noteRemix(store, m.id)).then(() => { note = "Loaded. It's yours now: change any of it."; draw(); });
  };
  draw();
  const el = root(); el.addEventListener("click", onClick); el.addEventListener("change", onChange); el.addEventListener("input", onInput); el.addEventListener("submit", onSubmit);
  ev_("studio_open", {});
}
