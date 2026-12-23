// Study sheet (#/sheet or #/sheet/<deck id>): a deck's cards as a short numbered sheet, with a reading time, a Listen button and a
// study mode that hides the numbers or the answers until you tap them (kit/learning/study-sheet.js).
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../native/bridge.js";
import { canSpeak, speak, stopSpeaking } from "../ai/voice.js";
import { sheetOf, segments, readAloud } from "../learning/study-sheet.js";

const STYLE = `<style>
.ss .ss-sum{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}.ss .ss-sum div{padding:12px;border-radius:16px;background:var(--inset,rgba(127,127,127,.1));text-align:center}.ss .ss-sum b{display:block;font-size:24px}.ss .ss-sum small{color:var(--mute)}
.ss .ss-modes{display:flex;gap:6px;padding:4px;border-radius:14px;background:var(--inset,rgba(127,127,127,.12));margin:8px 0}.ss .ss-modes button{flex:1;min-height:44px;border:0;border-radius:11px;background:transparent;color:var(--fg);font:inherit;font-size:15px}.ss .ss-modes button[aria-pressed=true]{background:var(--bg);box-shadow:0 1px 4px rgba(0,0,0,.18);font-weight:600}
.ss .ss-pt{display:grid;grid-template-columns:34px 1fr;gap:10px;padding:14px 0;border-top:1px solid var(--line)}.ss .ss-pt>span{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--inset,rgba(127,127,127,.14));font-size:13px;font-weight:700}
.ss .ss-pt h4{margin:0 0 4px;font-size:16px}.ss .ss-pt p{margin:0;line-height:1.55}
.ss .mask{border:0;border-radius:8px;padding:0 6px;background:rgba(127,127,127,.35);color:transparent;font:inherit;min-width:34px;cursor:pointer}.ss .mask.on{background:transparent;color:inherit}
.ss .mask-all{display:block;width:100%;text-align:left;min-height:44px;border:1px dashed var(--line-strong);border-radius:12px;padding:8px 12px;background:transparent;color:var(--mute);font:inherit}
</style>`;

export async function renderSheet(view, ctx, id) {
  const { store } = ctx;
  const docs = await store.listDocuments();
  const doc = id && docs.find((d) => d.id === id);
  if (!doc) {
    view.innerHTML = `${STYLE}<section class="sup ss lg-page lg-dense"><header class="sup-head"><a class="sup-back" href="#/study" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("book")}Study sheet</span><h2>Pick a deck to read</h2><p class="sub">Your cards, as one short sheet you can read, listen to, or test yourself on.</p></header>
      ${docs.length ? docs.map((d) => `<a class="panel glass" style="display:block;margin-top:10px;padding:16px;border-radius:18px" href="#/sheet/${esc(d.id)}"><b>${esc(d.title)}</b></a>`).join("") : `<article class="panel glass"><p>No decks yet. Add notes first and they appear here.</p><p><a class="btn btn-primary pp-btn" href="#/new">Add notes</a></p></article>`}</section>`;
    return;
  }
  const sheet = sheetOf(await store.listCards({ documentId: doc.id }));
  let mode = "off";
  const body = () => sheet.points.map((p) => {
    const back = mode === "answers" ? `<button type="button" class="mask-all" data-reveal>Tap to show the answer</button><p hidden>${esc(p.back)}</p>`
      : `<p>${segments(p.back).map((s) => (s.figure && mode === "numbers" ? `<button type="button" class="mask" data-fig aria-label="Hidden number, tap to show">${esc(s.t)}</button>` : esc(s.t))).join("")}</p>`;
    return `<div class="ss-pt"><span>${p.n}</span><div><h4>${esc(p.front)}</h4>${back}</div></div>`;
  }).join("");
  const draw = () => {
    view.innerHTML = `${STYLE}<section class="sup ss lg-page lg-dense" aria-labelledby="ss-h"><header class="sup-head"><a class="sup-back" href="#/sheet" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("book")}Study sheet</span><h2 id="ss-h">${esc(doc.title)}</h2></header>
      <div class="ss-sum"><div><b>${sheet.points.length}</b><small>points</small></div><div><b>${sheet.figures}</b><small>figures</small></div><div><b>~${sheet.minutes} min</b><small>to read</small></div></div>
      <div class="ss-modes" role="group" aria-label="Study mode">${[["off", "Read"], ["numbers", "Hide numbers"], ["answers", "Hide answers"]].map(([k, l]) => `<button type="button" data-mode="${k}" aria-pressed="${mode === k}">${l}</button>`).join("")}</div>
      ${canSpeak() && sheet.points.length ? `<p><button type="button" class="btn btn-ghost pp-btn" id="ss-listen">${icon("sparkles")} Listen</button> <a class="btn btn-primary pp-btn" href="#/deck/${esc(doc.id)}">Edit cards</a></p>` : ""}
      <div class="panel glass" style="padding:6px 16px">${sheet.points.length ? body() : `<p>This deck has no cards yet.</p>`}</div></section>`;
    view.querySelectorAll("[data-mode]").forEach((b) => (b.onclick = () => { mode = b.dataset.mode; haptic("tap"); draw(); }));
    view.querySelectorAll("[data-fig]").forEach((b) => (b.onclick = () => { b.classList.toggle("on"); haptic("tap"); }));
    view.querySelectorAll("[data-reveal]").forEach((b) => (b.onclick = () => { b.hidden = true; b.nextElementSibling.hidden = false; haptic("tap"); }));
    const ls = view.querySelector("#ss-listen"); let on = false;
    if (ls) ls.onclick = async () => { if (on) { stopSpeaking(); on = false; return; } on = true; try { await speak(readAloud(sheet)); } catch { /* stopped */ } on = false; };
  };
  draw();
  addEventListener("hashchange", stopSpeaking, { once: true });
}
