// Explain it back (#/explain). One screen: what you're explaining, your notes (hidden until you ask), a recorder, and the
// check. Nothing is sent unless EXPLAIN_BACK_LIVE is on and the learner presses Check; docs/EXPLAIN-IT-BACK.md.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { fxStyle } from "./fx-style.js";
import { upgradeLink } from "../data/functions.js";
import { checkRequest, LIMITS } from "../learning/explainback.js";
import { canListen, LectureRecorder } from "../ai/voice.js";
import { EXPLAIN_BACK_LIVE } from "../ai/explainback-flag.js";
import { explainBack, takeReference, clearReference, startRecording, recordingToText, saveCards, MSG } from "../ai/explainback.js";

const VERDICT = { covered: ["Covered", "fx-met", "✓"], partly: ["Partly", "fx-partly", "~"], missing: ["Not yet", "fx-missing", "×"] };

export function resultHtml(r) {
  const pct = r.of ? Math.round((r.covered / r.of) * 100) : 0;
  const pts = r.points.map((p) => `<li class="fx-pt ${VERDICT[p.verdict][1]}"><span class="fx-mark" aria-hidden="true">${VERDICT[p.verdict][2]}</span><div><b>${esc(p.point)}</b><span class="fx-tag">${VERDICT[p.verdict][0]}</span>${p.evidence ? `<blockquote>${esc(p.evidence)}</blockquote>` : ""}${p.comment ? `<p>${esc(p.comment)}</p>` : ""}</div></li>`).join("");
  return `<div class="fx-card fx-score" role="status"><div class="fx-ring" style="--p:${pct}"><b>${r.covered}</b></div><div><div class="fx-k">You covered</div><div class="fx-big">${r.covered} <span>of ${r.of} points${r.partly ? `, ${r.partly} partly` : ""}</span></div></div></div>
  <ul class="fx-list">${pts}</ul>
  ${r.missingTerms.length ? `<div class="fx-card"><h3>Words you didn't use</h3><p class="fx-chips">${r.missingTerms.map((t) => `<span>${esc(t)}</span>`).join("")}</p></div>` : ""}
  ${r.misconceptions.length ? `<div class="fx-card"><h3>Worth another look</h3>${r.misconceptions.map((m) => `<p><i>“${esc(m.said)}”</i><br>${esc(m.why)} <b>${esc(m.fix)}</b></p>`).join("")}</div>` : ""}
  ${r.feedback ? `<div class="fx-card"><h3>Feedback</h3><p>${esc(r.feedback)}</p>${r.nextStep ? `<p><b>Next:</b> ${esc(r.nextStep)}</p>` : ""}</div>` : ""}
  ${r.cards.length ? `<form class="fx-card eb-cards" data-cards><h3>Cards to keep?</h3><p class="fx-note">Suggested from what you missed. Tick the ones you want. Saving adds cards only; it doesn't change what Gradify thinks you know.</p>${r.cards.map((c, i) => `<label class="eb-card"><input type="checkbox" name="c" value="${i}" checked><span><b>${esc(c.front)}</b><br>${esc(c.back)}</span></label>`).join("")}<button type="submit" class="btn btn-primary fx-cta">Save cards</button><p data-saved role="status" class="fx-note"></p></form>` : ""}
  <p class="fx-note">This is Gradify AI comparing what you said with the points above. It can mishear and it isn't your teacher. A point only counts when your own words for it are really in what you said.</p>`;
}

export async function renderExplain(view, c) {
  fxStyle();
  const head = `<header class="sup-head"><a class="sup-back" href="#/ai" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("sparkles")}Explain it back</span><h1 id="eb-h" class="fx-title">Explain it back</h1><p class="fx-lead">Say what you remember, then see which points you covered.</p></header>`;
  if (!EXPLAIN_BACK_LIVE) { view.innerHTML = `<section class="sup" aria-labelledby="eb-h">${head}<div class="fx-card" role="status"><p>${esc(MSG.off)}</p><p><a class="btn btn-ghost pp-btn" href="#/ai">Back to the AI tools</a></p></div></section>`; return; }
  const draft = takeReference();
  const ref = { topic: draft?.topic ?? "", points: draft?.points ?? [], terms: draft?.terms ?? [], pitfalls: draft?.pitfalls ?? [] };
  const fromLesson = Boolean(ref.topic && ref.points.length);
  const setup = fromLesson ? `<h3 class="eb-topic">${esc(ref.topic)}</h3>` : `<div class="fx-field"><label for="eb-topic">What are you explaining?</label><input id="eb-topic" maxlength="${LIMITS.topic}" autocomplete="off"></div>
    <div class="fx-field"><label for="eb-points">The points it should cover, one a line</label><textarea id="eb-points" rows="4"></textarea></div>`;
  view.innerHTML = `<section class="sup eb" aria-labelledby="eb-h">${head}
    <div class="fx-card">${setup}
      <button type="button" class="btn btn-ghost pp-btn" id="eb-notes-t" aria-expanded="false" aria-controls="eb-notes" ${fromLesson ? "" : "hidden"}>Show my notes</button>
      <ol id="eb-notes" class="eb-notes" hidden>${ref.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>
      <button type="button" class="fx-tool" id="eb-mic"><span class="fx-ico">${icon("mic")}</span><span><span id="eb-mic-l">Explain it out loud</span><small id="eb-state" role="status">${canListen() ? "Your browser turns speech into text. Gradify only receives the text." : "A short recording (up to 3 minutes) is turned into text by Gradify."}</small></span></button>
      <div class="fx-field"><label for="eb-said">Or type it</label><textarea id="eb-said" rows="6" maxlength="${LIMITS.said}"></textarea></div>
      <button type="button" class="btn btn-primary fx-cta" id="eb-go">Check my explanation</button>
    </div>
    <p id="eb-status" class="fx-note" role="status" aria-live="polite"></p><div id="eb-out" aria-live="polite"></div></section>`;
  const $ = (s) => view.querySelector(s), status = $("#eb-status"), said = $("#eb-said");
  let rec = null, live = null, last = null;
  $("#eb-notes-t").onclick = (e) => { const open = $("#eb-notes").hidden; $("#eb-notes").hidden = !open; e.target.setAttribute("aria-expanded", String(open)); e.target.textContent = open ? "Hide my notes" : "Show my notes"; };
  const reference = () => fromLesson ? ref : { topic: $("#eb-topic").value, points: $("#eb-points").value.split("\n"), terms: [], pitfalls: [] };
  const HINT = $("#eb-state").textContent, state = (t) => { $("#eb-state").textContent = t || HINT; }, label = (t) => { $("#eb-mic-l").textContent = t; };
  $("#eb-mic").onclick = async () => {
    if (live || rec) { // stop
      const was = live; live = null;
      if (was) { said.value = was.stop(); state(""); } else { const r = rec; rec = null; state("Turning it into text…"); try { said.value = await recordingToText(c.store, await r.stop()); state(""); } catch (e) { state(""); status.textContent = e.message; } }
      label("Explain it out loud"); return;
    }
    status.textContent = "";
    label("Stop");
    try {
      if (canListen()) { live = new LectureRecorder({ onText: (t) => { said.value = t; }, onError: (m) => { live = null; state(""); status.textContent = m; label("Explain it out loud"); } }); live.start(); state("Listening…"); }
      else { rec = await startRecording(); state("Recording…"); }
    } catch (e) { live = rec = null; label("Explain it out loud"); status.textContent = e.message; }
  };
  $("#eb-go").onclick = async () => {
    const out = $("#eb-out"); out.innerHTML = ""; status.textContent = "";
    let req; try { req = checkRequest({ reference: reference(), said: said.value }); } catch (e) { status.textContent = e.message; return; }
    $("#eb-go").disabled = true; status.textContent = "Comparing it with the lesson…";
    try { last = { req, result: await explainBack(c.store, req) }; status.textContent = ""; out.innerHTML = resultHtml(last.result); clearReference(); out.scrollIntoView?.({ block: "start" }); }
    catch (e) { status.innerHTML = `${esc(e.message)}${e.kind === "plan" || e.upgrade ? upgradeLink({ upgrade: true }) : ""}`; }
    finally { $("#eb-go").disabled = false; }
  };
  view.addEventListener("submit", async (e) => {
    const f = e.target.closest("[data-cards]"); if (!f || !last) return; e.preventDefault();
    const picked = [...f.querySelectorAll("input:checked")].map((i) => last.result.cards[Number(i.value)]);
    try { const n = await saveCards(c.store, last.req.reference.topic, picked); f.querySelector("[data-saved]").innerHTML = n ? `Saved ${n}. <a href="#/library">Open your library</a>` : "Nothing ticked."; }
    catch { f.querySelector("[data-saved]").textContent = "Couldn't save those. Try again."; }
  });
}
