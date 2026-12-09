// The Studio and the small things (docs/strategy/ROADMAP.md P56, P58, P47; strategy minutes §20, §24, §25):
//   #/studio               the look: colour from one base colour, light/dark/soft, seasonal packs, app icons (all
//                          free), notification sound, each card's colour, pattern and 1-3 widget slots, Share Setup
//   #/studio/remix/<code>  someone's shared setup: one tap to use it, one tap to undo
//   #/studio/small         the delight pack, all optional: First Minute, Wildcard, Pin, One Win, Daily and Remix
//                          Puzzles, Brain Dump (with an on-device Voice Note), Snapshot, Doodle
//   #/vision/<card>        vision boards: private, per card, pictures kept on this device, a static collage to share
// Private and free: nothing is unlocked, counted or ranked. Buttons are .pp-btn. Events are consent-gated and carry
// no names, words or ids.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { cardById } from "../cards/registry.js";
import { STUDIO_KEY, PATTERNS, CURATED, SOUNDS, SLOTS, MAX_SLOTS, paletteFrom, packsNow, PACKS, setSlots, moveSlot, slotsOf, setCardLook, change, undo, encodeSetup, decodeSetup, remix, captionOf, setupImageSvg } from "../game/studio.js";
import { firstLine, firstMinuteDue, markFirstMinute, wildcard, closeWildcard, dailyPuzzle, checkWord, remixPuzzle, checkPair, solved, solvedToday, setPin, pinToday, saveWin, lastWin, dumpToTasks, keepNote, onDeviceSpeech, VOICE_MS } from "../game/delight.js";
import { newBoard, addBoard, removeBoard, addItem, removeItem, boardsFor, collage, MAX_ITEMS } from "../cards/vision.js";
import { addTasks } from "../cards/life_admin/index.js";
import { APP_ICONS, iconSvg, useIcon, currentIcon } from "../game/app-icons.js";
import { playSound } from "../game/notify-sound.js";
import { keep, kept, drop, keptIds, newId, shrink, canKeep } from "../game/keep.js";

const ev_ = (n, p) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button type="button" class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const link = (label, href, primary = false) => `<a class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" href="${esc(href)}">${label}</a>`;
const head = (ic, title, sub, back = "#/cards") => `<header class="sup-head"><a class="sup-back" href="${back}" aria-label="Back">${icon("x")}</a><span class="kicker">${icon(ic)}${esc(title)}</span>${sub ? `<p class="sup-sub">${esc(sub)}</p>` : ""}</header>`;
const svgUrl = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

// ---------- the look on this device (kit/core/theme-boot.js applies it before the first paint) ----------
/** Keep the look on this device and apply it now: the accent's solids for light and dark pages, and the sound. */
export function applyLook(studio = {}) {
  const root = document.documentElement;
  const accent = studio.accent || PACKS.find((p) => p.id === studio.pack)?.accent || null;
  const p = accent ? paletteFrom(accent) : null;
  const local = { sound: studio.sound || "none", ...(p ? { pal: { l: [p.light.solid, p.light.on], d: [p.dark.solid, p.dark.on] } } : {}) };
  try { localStorage.setItem(STUDIO_KEY, JSON.stringify(local)); } catch { /* this page only */ }
  if (p) {
    root.setAttribute("data-studio", "on");
    root.style.setProperty("--studio-l", p.light.solid); root.style.setProperty("--studio-l-on", p.light.on);
    root.style.setProperty("--studio-d", p.dark.solid); root.style.setProperty("--studio-d-on", p.dark.on);
  } else root.removeAttribute("data-studio");
}
const studioOf = (c) => c.x.learner.studio || {};

// ---------- #/studio ----------
export async function renderStudio(view, c, arg, more = []) {
  if (arg === "small") return renderSmall(view, c);
  if (arg === "remix") return renderRemix(view, c, more[0] || "");
  let st = studioOf(c);
  const active = c.x.states.filter((s) => s.status === "active").map((s) => cardById(s.id)).filter(Boolean);
  const save = async (next, what) => { st = next; c.x.learner = { ...c.x.learner, studio: st }; applyLook(st); await c.saveLearner({ studio: st }); if (what) ev_("studio_change", { what }); };
  const draw = () => {
    const accent = st.accent || PACKS.find((p) => p.id === st.pack)?.accent || "#6c5ce7", pal = paletteFrom(accent), ic = currentIcon();
    const theme = globalThis.gradifyTheme?.get?.() || "light", soft = globalThis.gradifyAccess?.get?.().soft === "on";
    const packs = packsNow(Date.now(), st.pack), code = encodeSetup(st), share = `${location.origin}${location.pathname}#/studio/remix/${code}`;
    view.innerHTML = `<section class="sup studio" aria-labelledby="st-h">
      ${head("palette", "Studio", "Make it yours. Everything here is free, private to you, and one tap to undo.")}
      <h1 id="st-h" class="sup-title">Studio</h1>
      <p class="sup-toast" role="status" aria-live="polite"></p>
      ${st.prev ? `<div class="sup-row">${btn(`${icon("refresh")}<span>Undo the last change</span>`, "data-undo")}</div>` : ""}
      <div class="panel glass sup-card"><h2 class="sup-h">Colour</h2><p class="sup-sub">Pick one colour; the rest of the palette is made from it, readable on light and dark pages.</p>
        <div class="st-swatches" role="group" aria-label="Colours">${CURATED.map((k) => `<button type="button" class="st-sw" style="--sw:${k.accent}" data-accent="${k.accent}" aria-pressed="${st.accent === k.accent}" aria-label="${esc(k.name)}"></button>`).join("")}
          <label class="st-own"><span>Your own</span><input type="color" value="${esc(accent)}" data-own-accent></label></div>
        <div class="st-pal" aria-hidden="true">${pal.swatches.map((s) => `<i style="background:${s}"></i>`).join("")}</div>
        ${st.accent || st.pack ? `<div class="sup-row">${btn("Back to the classic look", "data-accent-clear")}</div>` : ""}</div>
      <div class="panel glass sup-card"><h2 class="sup-h">Light, dark and soft</h2>
        <div class="sup-row" role="group" aria-label="Appearance">${[["light", "Light"], ["dark", "Dark"], ["system", "Match my device"]].map(([v, l]) => btn(l, `data-theme-pick="${v}" aria-pressed="${theme === v}"`, theme === v)).join("")}</div>
        <label class="sup-check"><input type="checkbox" data-soft ${soft ? "checked" : ""}> Soft mode: quieter colours, no glow, no celebrations, gentler haptics</label></div>
      ${packs.length ? `<div class="panel glass sup-card"><h2 class="sup-h">Seasonal packs</h2><p class="sup-sub">Free, and here for a few weeks. Pick one and it stays yours.</p>
        <div class="sup-row">${packs.map((p) => btn(`<i class="st-dot" style="background:${p.accent}"></i><span>${esc(p.name)}</span>`, `data-pack="${p.id}" aria-pressed="${st.pack === p.id}"`, st.pack === p.id)).join("")}</div>
        ${st.pack ? `<p class="sup-note">${esc(PACKS.find((p) => p.id === st.pack)?.line || "")}</p>` : ""}</div>` : ""}
      <div class="panel glass sup-card"><h2 class="sup-h">App icon</h2><p class="sup-sub">All of them, free. The tab icon changes at once; a Home Screen icon updates the next time you add Gradify to it.</p>
        <ul class="st-icons">${APP_ICONS.map((i) => `<li><button type="button" class="st-icon" data-icon="${i.id}" aria-pressed="${(ic?.id || "classic") === i.id}"><img alt="" width="56" height="56" src="${svgUrl(iconSvg(i.id, pal.light.solid, pal.swatches[4]))}"><span>${esc(i.name)}</span></button></li>`).join("")}</ul></div>
      <div class="panel glass sup-card"><h2 class="sup-h">${icon("bell")}Notification sound</h2><p class="sup-sub">Played on this device when something pops up in Gradify. "None" keeps reminders silent.</p>
        <div class="sup-row" role="radiogroup" aria-label="Sound">${SOUNDS.map((s) => btn(esc(s.name), `role="radio" data-sound="${s.id}" aria-checked="${(st.sound || "none") === s.id}"`, (st.sound || "none") === s.id)).join("")}</div></div>
      <div class="panel glass sup-card"><h2 class="sup-h">Your cards</h2><p class="sup-sub">A colour, a pattern, and up to ${MAX_SLOTS} small widgets under each card. Drag to reorder, or use the arrows.</p>
        ${active.map((card) => cardEditor(card, st)).join("")}</div>
      <div class="panel glass sup-card" id="share"><h2 class="sup-h">${icon("share")}Share your setup</h2>
        <p class="sup-sub">Only the look: colours, pattern, icon, sound and widget choices. Never your name, your wallet or anything you've written.</p>
        <img class="st-share-img" alt="${esc(captionOf(st))}" src="${svgUrl(setupImageSvg(st))}" width="240" height="240">
        <p class="sup-note">${esc(captionOf(st))}</p>
        <div class="sup-row">${btn("Copy link", `data-copy="${esc(share)}"`)}${btn("Copy code", `data-copy="${esc(code)}"`)}${btn("Save the image", "data-save-img")}</div>
        <form class="sup-row" data-remix-form><label class="sr-only" for="st-code">A setup code or link</label><input id="st-code" class="input" placeholder="Paste a setup code or link to remix it" autocomplete="off">${btn("Remix", 'type="submit"')}</form></div>
      <div class="panel glass sup-card"><h2 class="sup-h">More</h2><div class="sup-row">${link(`${icon("sparkles")}<span>Small things</span>`, "#/studio/small")}${link(`${icon("grid")}<span>Vision boards</span>`, "#/vision")}${link(`${icon("sun")}<span>Companion</span>`, "#/wellbeing")}</div></div>
    </section>`;
  };
  draw();
  const say = (t) => { const el = view.querySelector(".sup-toast"); if (el) el.textContent = t || ""; };
  const root = view.firstElementChild;
  // listeners on the view's first child are replaced with it on every draw, so wire after each one
  const wire = () => {
    const r = view.firstElementChild;
    r.addEventListener("click", async (e) => {
      const t = (s) => e.target.closest(s);
      if (t("[data-undo]")) { await save(undo(st), "undo"); return redraw(); }
      if (t("[data-accent]")) { await save(change(st, { accent: t("[data-accent]").dataset.accent, pack: undefined }), "colour"); return redraw(); }
      if (t("[data-accent-clear]")) { await save(change(st, { accent: undefined, pack: undefined }), "colour"); return redraw(); }
      if (t("[data-theme-pick]")) { globalThis.gradifyTheme?.set?.(t("[data-theme-pick]").dataset.themePick); ev_("studio_change", { what: "theme" }); return redraw(); }
      if (t("[data-pack]")) { const p = PACKS.find((x) => x.id === t("[data-pack]").dataset.pack); await save(change(st, { pack: p.id, accent: p.accent }), "pack"); return redraw(); }
      if (t("[data-icon]")) { const pal = paletteFrom(st.accent || "#6c5ce7"), id = t("[data-icon]").dataset.icon; await useIcon(id, pal.light.solid, pal.swatches[4]); await save(change(st, { icon: id }), "icon"); return redraw(); }
      if (t("[data-sound]")) { const id = t("[data-sound]").dataset.sound; playSound(id); await save(change(st, { sound: id }), "sound"); return redraw(); }
      if (t("[data-slot-move]")) { const b = t("[data-slot-move]"); await save(moveSlot(st, b.dataset.card, b.dataset.slot, Number(b.dataset.slotMove)), "slots"); return redraw(); }
      if (t("[data-pattern]")) { const b = t("[data-pattern]"); await save(change(st, setCardLook(st, b.dataset.card, { pattern: b.dataset.pattern })), "pattern"); return redraw(); }
      if (t("[data-copy]")) { try { await navigator.clipboard.writeText(t("[data-copy]").dataset.copy); say("Copied."); ev_("studio_share", { how: "copy" }); } catch { say("Copying isn't allowed here. Select the text instead."); } return; }
      if (t("[data-save-img]")) { await savePng(setupImageSvg(st), "gradify-setup.png"); ev_("studio_share", { how: "image" }); }
    });
    r.addEventListener("change", async (e) => {
      const own = e.target.closest("[data-own-accent]");
      if (own) { await save(change(st, { accent: own.value.toLowerCase(), pack: undefined }), "colour"); return redraw(); }
      if (e.target.closest("[data-soft]")) { globalThis.gradifyAccess?.set?.("soft", e.target.checked ? "on" : null); ev_("studio_change", { what: "soft" }); return; }
      const col = e.target.closest("[data-card-colour]");
      if (col) { await save(change(st, setCardLook(st, col.dataset.cardColour, { colour: col.value })), "card_colour"); return redraw(); }
      const sl = e.target.closest("[data-slot]");
      if (sl) {
        const cur = slotsOf(st, sl.dataset.card), next = sl.checked ? [...cur, sl.dataset.slot] : cur.filter((x) => x !== sl.dataset.slot);
        if (next.length > MAX_SLOTS) { sl.checked = false; say(`Three is the most for one card. Untick one first.`); return; }
        await save(setSlots(st, sl.dataset.card, next), "slots"); return redraw();
      }
    });
    r.querySelector("[data-remix-form]")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const s = decodeSetup(view.querySelector("#st-code").value);
      if (!s) { say("That doesn't look like a setup code."); return; }
      location.hash = `#/studio/remix/${encodeSetup(s)}`;
    });
    // drag to reorder a card's slots (the arrows do the same without a pointer)
    let dragged = null;
    r.addEventListener("dragstart", (e) => { const li = e.target.closest("[data-drag]"); if (li) { dragged = li; e.dataTransfer.effectAllowed = "move"; } });
    r.addEventListener("dragover", (e) => { if (dragged && e.target.closest("[data-drag]")?.dataset.card === dragged.dataset.card) e.preventDefault(); });
    r.addEventListener("drop", async (e) => {
      const to = e.target.closest("[data-drag]"); if (!dragged || !to || to === dragged || to.dataset.card !== dragged.dataset.card) return;
      e.preventDefault();
      const cur = slotsOf(st, to.dataset.card).filter((x) => x !== dragged.dataset.slot), at = cur.indexOf(to.dataset.slot);
      cur.splice(at < 0 ? cur.length : at, 0, dragged.dataset.slot); dragged = null;
      await save(setSlots(st, to.dataset.card, cur), "slots"); redraw();
    });
  };
  const redraw = () => { draw(); wire(); };
  void root; wire();
}

function cardEditor(card, st) {
  const look = st.cards?.[card.id] || {}, slots = slotsOf(st, card.id);
  return `<fieldset class="st-card" style="--card:${look.colour || card.colour}"><legend>${icon(card.icon)}${esc(card.name)}</legend>
    <div class="st-card-preview pat-${look.pattern || "plain"}" aria-hidden="true"></div>
    <label class="st-own"><span>Colour</span><input type="color" value="${esc(look.colour || card.colour)}" data-card-colour="${card.id}"></label>
    <div class="sup-row" role="group" aria-label="Pattern for ${esc(card.name)}">${PATTERNS.map((p) => btn(p[0].toUpperCase() + p.slice(1), `data-pattern="${p}" data-card="${card.id}" aria-pressed="${(look.pattern || "plain") === p}"`, (look.pattern || "plain") === p)).join("")}</div>
    <ol class="st-slots">${slots.map((id, i) => `<li draggable="true" data-drag data-card="${card.id}" data-slot="${id}"><span>${esc(SLOTS.find((s) => s.id === id).name)}</span>
      ${i ? btn("↑", `data-slot-move="-1" data-card="${card.id}" data-slot="${id}" aria-label="Move ${esc(id)} up"`) : ""}${i < slots.length - 1 ? btn("↓", `data-slot-move="1" data-card="${card.id}" data-slot="${id}" aria-label="Move ${esc(id)} down"`) : ""}</li>`).join("")}</ol>
    <div class="st-slot-pick">${SLOTS.map((s) => `<label class="sup-check"><input type="checkbox" data-slot="${s.id}" data-card="${card.id}" ${slots.includes(s.id) ? "checked" : ""}> ${esc(s.name)} <small>${esc(s.what)}</small></label>`).join("")}</div></fieldset>`;
}

/** an SVG string to a PNG download (or the share sheet where the device has one) */
async function savePng(svg, name, size = 1080) {
  const img = new Image(); img.src = svgUrl(svg);
  await new Promise((r) => { img.onload = r; img.onerror = r; });
  const cv = document.createElement("canvas"); cv.width = cv.height = size; cv.getContext("2d").drawImage(img, 0, 0, size, size);
  return downloadCanvas(cv, name);
}
async function downloadCanvas(cv, name) {
  const blob = await new Promise((r) => cv.toBlob(r, "image/png")); if (!blob) return;
  const file = new File([blob], name, { type: "image/png" });
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch { /* cancelled: fall back to a download */ } }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

// ---------- #/studio/remix/<code> ----------
async function renderRemix(view, c, code) {
  const s = decodeSetup(code);
  view.innerHTML = `<section class="sup studio" aria-labelledby="rx-h">${head("palette", "Remix", "", "#/studio")}
    <h1 id="rx-h" class="sup-title">${s ? "Someone shared their setup" : "That setup link doesn't work"}</h1>
    ${s ? `<img class="st-share-img" alt="${esc(captionOf(s))}" src="${svgUrl(setupImageSvg(s))}" width="240" height="240"><p class="sup-note">${esc(captionOf(s))}</p>
      <p class="sup-sub">It changes only how Gradify looks for you. Your own look is kept, so one tap undoes it.</p>
      <div class="pp-actions">${btn("Use this setup", "data-use", true)}${link("Not now", "#/studio")}</div>` : `<p class="sup-sub">It may have been cut short when it was copied.</p>${link("Open the Studio", "#/studio", true)}`}
  </section>`;
  view.firstElementChild.addEventListener("click", async (e) => {
    if (!e.target.closest("[data-use]")) return;
    const next = remix(studioOf(c), s);
    applyLook(next); await c.saveLearner({ studio: next });
    if (next.icon) { const p = paletteFrom(next.accent || "#6c5ce7"); await useIcon(next.icon, p.light.solid, p.swatches[4]).catch(() => {}); }
    ev_("studio_remix", {}); haptic("pop");
    c.toast("Setup in use. Undo is at the top of the Studio.", { tone: "ok" });
    location.hash = "#/studio";
  });
}

// ---------- #/studio/small: the delight pack ----------
async function renderSmall(view, c) {
  const { x, store } = c;
  let d = x.learner.delight || {};
  const cards = x.s.cards || [], wild = wildcard(d), pin = pinToday(d), win = lastWin(d);
  const dp = dailyPuzzle(cards), rp = remixPuzzle(cards);
  const speech = await onDeviceSpeech();
  const section = (id, ic, title, body, open = false) => `<details class="panel glass sup-card sm-item" id="${id}" ${open ? "open" : ""}><summary class="sup-h">${icon(ic)}${esc(title)}</summary>${body}</details>`;
  view.innerHTML = `<section class="sup small-things" aria-labelledby="sm-h">
    ${head("sparkles", "Small things", "All optional. None of it is scored, and none of it is shared.", "#/studio")}
    <h1 id="sm-h" class="sup-title">Small things</h1>
    <p class="sup-toast" role="status" aria-live="polite"></p>
    ${wild ? `<div class="panel glass sup-card"><span class="kicker">${icon("star")}This week's wildcard</span><p>${esc(wild.line)}</p><div class="sup-row">${wild.href ? link("Try it", wild.href, true) : ""}${btn("Done", "data-wild")}${btn("Not this week", "data-wild")}</div></div>` : ""}
    ${section("pin", "flag", "Today's one thing", `<p class="sup-sub">One intention for today. It's gone tomorrow, nothing carried over.</p>${pin ? `<p class="sup-note">${esc(pin)}</p>` : ""}
      <form class="sup-row" data-pin><label class="sr-only" for="sm-pin">Today's one thing</label><input id="sm-pin" class="input" maxlength="80" placeholder="e.g. Finish the essay plan" value="${esc(pin || "")}" autocomplete="off">${btn(pin ? "Change" : "Pin it", 'type="submit"', true)}${pin ? btn("Unpin", "data-unpin") : ""}</form>`, true)}
    ${section("win", "award", "One win", `<p class="sup-sub">The most meaningful thing today, however small. Saved for you.</p>${win ? `<p class="sup-note">Last: ${esc(win.text)}</p>` : ""}
      <form class="sup-row" data-win><label class="sr-only" for="sm-win">Today's win</label><input id="sm-win" class="input" maxlength="140" placeholder="e.g. Asked a question in class" autocomplete="off">${btn("Save", 'type="submit"', true)}</form>`)}
    ${section("puzzle", "bulb", "Daily puzzle", dp ? `<p class="sup-sub">Unscramble the answer to one of your own cards. No score.</p><p class="sup-note">${esc(dp.clue)}</p>
      <p class="sm-letters" aria-label="Letters">${dp.letters.map((l) => `<span>${esc(l)}</span>`).join("")}</p>
      ${solvedToday(d, "daily") ? `<p class="sup-note">Solved today: ${esc(dp.answer)}.</p>` : `<form class="sup-row" data-daily><label class="sr-only" for="sm-word">Your answer</label><input id="sm-word" class="input" maxlength="20" autocomplete="off">${btn("Check", 'type="submit"', true)}${btn("Show me", "data-reveal")}</form>`}`
      : `<p class="sup-sub">Make a few flashcards with one-word answers and a puzzle appears here.</p>`)}
    ${section("remix", "layers", "Remix puzzle", rp ? `<p class="sup-sub">Match four of your own cards to their answers. No score.</p>
      <ol class="sm-pairs">${rp.pairs.map((p) => `<li><span>${esc(p.front)}</span><label class="sr-only" for="sm-p${p.i}">Answer</label><select id="sm-p${p.i}" class="input" data-pair="${p.i}"><option value="">Pick an answer</option>${rp.backs.map((b) => `<option value="${b}">${esc(rp.pairs[b].back)}</option>`).join("")}</select></li>`).join("")}</ol>
      ${btn("Check", "data-remix-check", true)}` : `<p class="sup-sub">Once you have four cards with short answers, they can be remixed into a puzzle here.</p>`)}
    ${section("dump", "feather", "Brain dump", `<p class="sup-sub">Empty your head. Then keep it as a note, turn each line into a Life Admin task, or delete it.</p>
      <label class="sr-only" for="sm-dump">Brain dump</label><textarea id="sm-dump" class="input sm-dump" rows="6" maxlength="2000" placeholder="Anything at all, one thing a line"></textarea>
      ${speech ? `<div class="sup-row">${btn(`${icon("mic")}<span>Speak for 10 seconds</span>`, "data-voice")}</div><p class="sup-sub">Your voice is turned into text on this device. Nothing is uploaded.</p>` : ""}
      <div class="sup-row">${btn("Keep as a note", "data-dump-note")}${btn("Make tasks", "data-dump-tasks", true)}${btn("Delete", "data-dump-clear")}</div>`)}
    ${section("snap", "share", "Snapshot", canKeep() ? `<p class="sup-sub">One photo of today: a desk, a page, a view. Kept on this device only.</p>
      <label class="btn btn-primary pp-btn sm-file">${icon("upload")}<span>Take or pick a photo</span><input type="file" accept="image/*" capture="environment" data-snap hidden></label><div class="sm-strip" data-strip="snap:"></div>` : `<p class="sup-sub">This browser can't keep pictures.</p>`)}
    ${section("doodle", "pencil", "Doodle", canKeep() ? `<p class="sup-sub">Draw anything. Kept on this device only.</p><canvas class="sm-canvas" width="600" height="400" data-canvas aria-label="Drawing space"></canvas>
      <div class="sup-row">${btn("Keep it", "data-doodle-keep", true)}${btn("Clear", "data-doodle-clear")}</div><div class="sm-strip" data-strip="doodle:"></div>` : `<p class="sup-sub">This browser can't keep pictures.</p>`)}
    <div class="panel glass sup-card"><h2 class="sup-h">First Minute</h2><label class="sup-check"><input type="checkbox" data-first ${d.firstMinute ? "checked" : ""}> Start the first visit of each day with a 2-second breath and one line</label></div>
  </section>`;
  const say = (t) => { const el = view.querySelector(".sup-toast"); if (el) el.textContent = t || ""; };
  const save = async (next, what) => { d = next; c.x.learner = { ...c.x.learner, delight: d }; await c.saveLearner({ delight: d }); if (what) ev_("delight_used", { what }); };
  const root = view.firstElementChild;
  strips(view);
  root.addEventListener("click", async (e) => {
    const t = (s) => e.target.closest(s);
    if (t("[data-wild]")) { await save(closeWildcard(d), "wildcard"); t("[data-wild]").closest(".panel").remove(); return; }
    if (t("[data-unpin]")) { await save(setPin(d, ""), "pin"); return c.rerender(); }
    if (t("[data-reveal]") && dp) { say(`It was ${dp.answer}.`); return; }
    if (t("[data-remix-check]") && rp) {
      const sel = [...view.querySelectorAll("[data-pair]")], right = sel.filter((s) => s.value !== "" && checkPair(rp, Number(s.dataset.pair), Number(s.value))).length;
      if (right === rp.pairs.length) { haptic("pop"); say("All four. Nicely done."); await save(solved(d, "remix"), "remix_puzzle"); } else say(`${right} of ${rp.pairs.length} so far. Have another go.`);
      return;
    }
    if (t("[data-dump-clear]")) { view.querySelector("#sm-dump").value = ""; say("Deleted. Nothing was kept."); return; }
    if (t("[data-dump-note]")) { const v = view.querySelector("#sm-dump").value; if (!v.trim()) return; await save(keepNote(d, v), "dump_note"); view.querySelector("#sm-dump").value = ""; say("Kept as a private note."); return; }
    if (t("[data-dump-tasks]")) {
      const tasks = dumpToTasks(view.querySelector("#sm-dump").value); if (!tasks.length) return;
      const admin = addTasks(x.learner.admin || {}, tasks); c.x.learner = { ...c.x.learner, admin }; await c.saveLearner({ admin });
      view.querySelector("#sm-dump").value = ""; ev_("delight_used", { what: "dump_tasks" });
      say(`${tasks.length} ${tasks.length === 1 ? "task" : "tasks"} in Life Admin, with dates filled in where the words had them.`); return;
    }
    if (t("[data-voice]")) return voiceNote(view, speech, say);
    if (t("[data-doodle-clear]")) { const cv = view.querySelector("[data-canvas]"); cv.getContext("2d").clearRect(0, 0, cv.width, cv.height); return; }
    if (t("[data-doodle-keep]")) {
      const cv = view.querySelector("[data-canvas]"), blob = await new Promise((r) => cv.toBlob(r, "image/png")); if (!blob) return;
      await keep(newId("doodle:"), blob); cv.getContext("2d").clearRect(0, 0, cv.width, cv.height); haptic("pop"); ev_("delight_used", { what: "doodle" }); say("Kept on this device."); strips(view); return;
    }
    const del = t("[data-drop]");
    if (del) { await drop(del.dataset.drop); strips(view); }
  });
  root.addEventListener("change", async (e) => {
    if (e.target.closest("[data-first]")) { await save({ ...d, firstMinute: e.target.checked }, "first_minute"); return; }
    const f = e.target.closest("[data-snap]");
    if (f?.files?.[0]) { const b = await shrink(f.files[0]); if (b) { await keep(newId("snap:"), b); haptic("pop"); ev_("delight_used", { what: "snapshot" }); say("Kept on this device."); strips(view); } f.value = ""; }
  });
  root.querySelector("[data-pin]")?.addEventListener("submit", async (e) => { e.preventDefault(); await save(setPin(d, view.querySelector("#sm-pin").value), "pin"); haptic("pop"); c.rerender(); });
  root.querySelector("[data-win]")?.addEventListener("submit", async (e) => { e.preventDefault(); const v = view.querySelector("#sm-win").value; if (!v.trim()) return; await save(saveWin(d, v), "win"); haptic("saved"); say("Saved."); view.querySelector("#sm-win").value = ""; });
  root.querySelector("[data-daily]")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (checkWord(dp, view.querySelector("#sm-word").value)) { haptic("pop"); say(`Yes: ${dp.answer}.`); await save(solved(d, "daily"), "daily_puzzle"); } else say("Not quite. Have another go, or tap Show me.");
  });
  doodlePad(view.querySelector("[data-canvas]"));
  const want = location.hash.split("?")[1]; if (/^[a-z]+$/.test(want || "")) view.querySelector(`#${want}`)?.setAttribute("open", "");
  void store;
}

async function strips(view) {
  for (const el of view.querySelectorAll("[data-strip]")) {
    const ids = (await keptIds(el.dataset.strip).catch(() => [])).slice(0, 12);
    for (const u of el.querySelectorAll("img")) URL.revokeObjectURL(u.src);
    const items = await Promise.all(ids.map(async (id) => ({ id, b: await kept(id).catch(() => null) })));
    el.innerHTML = items.filter((i) => i.b).map((i) => `<figure><img alt="" src="${URL.createObjectURL(i.b)}"><button type="button" class="btn btn-ghost pp-btn" data-drop="${esc(i.id)}" aria-label="Delete this picture">${icon("x")}</button></figure>`).join("");
  }
}

function doodlePad(cv) {
  if (!cv) return;
  const g = cv.getContext("2d"); let on = false;
  const at = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * (cv.width / r.width), (e.clientY - r.top) * (cv.height / r.height)]; };
  g.lineWidth = 4; g.lineCap = g.lineJoin = "round";
  cv.addEventListener("pointerdown", (e) => { on = true; cv.setPointerCapture(e.pointerId); g.strokeStyle = getComputedStyle(cv).color || "#14151b"; g.beginPath(); g.moveTo(...at(e)); });
  cv.addEventListener("pointermove", (e) => { if (!on) return; g.lineTo(...at(e)); g.stroke(); });
  addEventListener("pointerup", () => { on = false; }, { passive: true });
}

/** ten seconds of speech to text, on the device (kit/game/delight.js onDeviceSpeech decides whether it's offered) */
function voiceNote(view, SR, say) {
  if (!SR) return;
  const r = new SR(); r.lang = "en-GB"; r.interimResults = false; r.continuous = true;
  try { r.processLocally = true; } catch { /* the check already said it can */ }
  const box = view.querySelector("#sm-dump"), b = view.querySelector("[data-voice]");
  b.disabled = true; say("Listening for 10 seconds…");
  r.onresult = (e) => { const text = [...e.results].map((x) => x[0].transcript).join(" ").trim(); if (text) box.value = `${box.value ? `${box.value}\n` : ""}${text}`; };
  r.onend = () => { b.disabled = false; say(""); ev_("delight_used", { what: "voice_note" }); };
  r.onerror = () => { b.disabled = false; say("Couldn't hear that. Typing works too."); };
  r.start(); setTimeout(() => { try { r.stop(); } catch { /* already stopped */ } }, VOICE_MS);
}

// ---------- the First Minute (Today, the first visit of the day, only if turned on) ----------
/** Show the 2-second breath and the day's line over Today, once a day. */
export function firstMinute(learner = {}, saveLearner) {
  const d = learner.delight || {};
  if (!firstMinuteDue(d) || document.querySelector(".first-minute")) return;
  const el = document.createElement("div");
  el.className = "first-minute"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "First Minute");
  el.innerHTML = `<div class="fm-box"><span class="fm-circle" aria-hidden="true"></span><p class="fm-line">${esc(firstLine())}</p>${btn("Begin", "data-fm-go", true)}</div>`;
  document.body.append(el);
  const close = () => { el.classList.add("is-done"); setTimeout(() => el.remove(), 300); };
  el.querySelector("[data-fm-go]").addEventListener("click", close);
  el.querySelector("[data-fm-go]").focus();
  setTimeout(close, 6000);
  saveLearner({ delight: markFirstMinute(d) }).catch(() => {});
  ev_("delight_used", { what: "first_minute_seen" });
}

// ---------- #/vision/<card> ----------
export async function renderVision(view, c, arg) {
  const active = c.x.states.filter((s) => s.status === "active").map((s) => cardById(s.id)).filter(Boolean);
  const card = active.find((k) => k.id === arg)?.id || active[0]?.id || "learn";
  let v = c.x.learner.vision || {};
  const save = async (next, action) => { v = next; c.x.learner = { ...c.x.learner, vision: v }; await c.saveLearner({ vision: v }); if (action) ev_("vision_board", { action }); };
  const draw = async () => {
    const boards = boardsFor(v, card);
    view.innerHTML = `<section class="sup vision" aria-labelledby="vb-h">${head("grid", "Vision boards", "Private, always. Pictures stay on this device; only you see a board.", "#/studio")}
      <h1 id="vb-h" class="sup-title">Vision boards</h1>
      <div class="sup-row" role="group" aria-label="Card">${active.map((k) => link(esc(k.name), `#/vision/${k.id}`, k.id === card)).join("")}</div>
      <p class="sup-toast" role="status" aria-live="polite"></p>
      ${boards.map((b) => `<article class="panel glass sup-card" data-board="${b.id}"><h2 class="sup-h">${icon("lock")}${esc(b.title)}</h2>
        <ul class="vb-grid">${(b.items || []).map((i) => `<li>${i.kind === "image" ? `<img alt="" data-img="${esc(i.img)}">` : `<p>${esc(i.text)}</p>`}<button type="button" class="btn btn-ghost pp-btn" data-rm="${esc(i.id)}" aria-label="Remove">${icon("x")}</button></li>`).join("")}</ul>
        ${(b.items || []).length < MAX_ITEMS ? `<div class="sup-row"><label class="btn btn-ghost pp-btn">${icon("upload")}<span>Add a picture or screenshot</span><input type="file" accept="image/*" data-add-img hidden></label>
          <form class="sup-row" data-add-words><label class="sr-only" for="vw-${b.id}">A few words</label><input id="vw-${b.id}" class="input" maxlength="120" placeholder="A few words" autocomplete="off">${btn("Add", 'type="submit"')}</form></div>` : ""}
        <label class="sup-check"><input type="checkbox" data-with-title> Put the title on the collage</label>
        <div class="sup-row">${btn("Make a collage image", "data-collage", true)}${btn("Delete board", "data-del-board")}</div></article>`).join("")}
      <form class="panel glass sup-card sup-row" data-new><label class="sr-only" for="vb-new">New board</label><input id="vb-new" class="input" maxlength="60" placeholder="Name a new board, e.g. Year 13" autocomplete="off">${btn("New board", 'type="submit"', true)}</form>
      <p class="sup-sub">A collage is an image you save or send yourself. There's no link to it and nothing is posted.</p></section>`;
    for (const img of view.querySelectorAll("[data-img]")) { const b = await kept(img.dataset.img).catch(() => null); if (b) img.src = URL.createObjectURL(b); }
    wire();
  };
  const say = (t) => { const el = view.querySelector(".sup-toast"); if (el) el.textContent = t || ""; };
  const wire = () => {
    const r = view.firstElementChild;
    r.querySelector("[data-new]").addEventListener("submit", async (e) => { e.preventDefault(); await save(addBoard(v, newBoard(card, view.querySelector("#vb-new").value)), "new"); draw(); });
    r.addEventListener("submit", async (e) => {
      const f = e.target.closest("[data-add-words]"); if (!f) return; e.preventDefault();
      await save(addItem(v, f.closest("[data-board]").dataset.board, { text: f.querySelector("input").value }), "words"); draw();
    });
    r.addEventListener("change", async (e) => {
      const f = e.target.closest("[data-add-img]"); if (!f?.files?.[0]) return;
      const bid = f.closest("[data-board]").dataset.board, blob = await shrink(f.files[0]); if (!blob) { say("That picture couldn't be read."); return; }
      const id = newId(`vision:${bid}:`); await keep(id, blob); await save(addItem(v, bid, { img: id }), "image"); draw();
    });
    r.addEventListener("click", async (e) => {
      const art = e.target.closest("[data-board]"); if (!art) return;
      const bid = art.dataset.board, board = (v.boards || []).find((b) => b.id === bid);
      const rm = e.target.closest("[data-rm]");
      if (rm) { const it = board.items.find((i) => i.id === rm.dataset.rm); if (it?.img) await drop(it.img).catch(() => {}); await save(removeItem(v, bid, rm.dataset.rm), "remove"); return draw(); }
      if (e.target.closest("[data-del-board]")) { for (const it of board.items || []) if (it.img) await drop(it.img).catch(() => {}); await save(removeBoard(v, bid), "delete"); return draw(); }
      if (e.target.closest("[data-collage]")) { await collageImage(board, art.querySelector("[data-with-title]").checked); ev_("vision_board", { action: "collage" }); }
    });
  };
  await draw();
}

async function collageImage(board, withTitle) {
  const L = collage(board, { withTitle }), cv = document.createElement("canvas"); cv.width = cv.height = L.size;
  const g = cv.getContext("2d"); g.fillStyle = "#f6f6fb"; g.fillRect(0, 0, L.size, L.size);
  if (L.title) { g.fillStyle = "#14151b"; g.font = "600 56px system-ui, sans-serif"; g.textAlign = "center"; g.fillText(L.title, L.size / 2, 84); }
  for (const t of L.tiles) {
    if (t.kind === "image") {
      const b = await kept(t.img).catch(() => null); if (!b) continue;
      const bmp = await createImageBitmap(b), k = Math.max(t.w / bmp.width, t.h / bmp.height), sw = t.w / k, sh = t.h / k;
      g.drawImage(bmp, (bmp.width - sw) / 2, (bmp.height - sh) / 2, sw, sh, t.x, t.y, t.w, t.h);
    } else {
      g.fillStyle = "#e9e8f5"; g.fillRect(t.x, t.y, t.w, t.h); g.fillStyle = "#14151b"; g.font = "500 34px system-ui, sans-serif"; g.textAlign = "center";
      const words = t.text.split(" "), lines = []; let line = "";
      for (const w of words) { if (g.measureText(`${line} ${w}`).width > t.w - 40 && line) { lines.push(line); line = w; } else line = line ? `${line} ${w}` : w; }
      lines.push(line); lines.forEach((l, i) => g.fillText(l, t.x + t.w / 2, t.y + t.h / 2 + (i - (lines.length - 1) / 2) * 42));
    }
  }
  await downloadCanvas(cv, "vision-board.png");
}
