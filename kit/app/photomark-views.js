// Mark my answer (#/mark): type, handwrite or photograph an answer, give the question and the mark scheme, and check it
// point by point. Marking it yourself works for everyone and sends nothing. Gradify AI marking is behind PHOTO_MARK_LIVE
// (kit/ai/flags.js) and, on the server, the GRADIFY_PHOTO_MARK secret: photos are shrunk here, sent for that one request
// and not kept (docs/PHOTO-MARKING.md).
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { fxStyle } from "./fx-style.js";
import { upgradeLink } from "../data/functions.js";
import { PHOTO_MARK_LIVE } from "../ai/flags.js";
import { parseScheme, LIMITS } from "../learning/photomark.js";
import { markPhoto, shrinkPhoto, MSG } from "../ai/photomark.js";
import { drawPad } from "../learn/common.js";
import { signpost } from "../learning/safety.js";

const head = (title, sub) => `<header class="sup-head"><a class="sup-back" href="#/ai" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("sparkles")}${esc(title)}</span><h1 id="pm-h" class="fx-title">${esc(title)}</h1>${sub ? `<p class="fx-lead">${sub}</p>` : ""}</header>`;
const VERDICT = { met: ["Got it", "fx-met", "✓"], partly: ["Partly", "fx-partly", "~"], missed: ["Missing", "fx-missing", "×"] };

/** The marking breakdown: the total, each scheme point with what the learner wrote for it, and the feedback. */
export function resultHtml(r) {
  if (!r.legible) return `<div class="fx-card" role="status"><h3>We couldn't read that photo</h3><p>${esc(r.concerns?.[0] || "Part of it was too blurry, dark or cropped to read.")} Try again in good light, with the whole answer in the picture and the page flat.</p>${r.concerns?.length > 1 ? `<ul>${r.concerns.slice(1).map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}</div>`;
  const pct = r.outOf ? Math.round((r.awarded / r.outOf) * 100) : 0;
  return `<div class="fx-card fx-score" role="status"><div class="fx-ring" style="--p:${pct}"><b>${r.awarded}</b></div><div><div class="fx-k">Provisional mark</div><div class="fx-big">${r.awarded} <span>out of ${r.outOf}</span></div></div></div>
    <ol class="fx-list">${r.points.map((p) => `<li class="fx-pt ${VERDICT[p.verdict][1]}"><span class="fx-mark" aria-hidden="true">${VERDICT[p.verdict][2]}</span><div><b>${esc(p.point)}</b><span class="fx-tag">${VERDICT[p.verdict][0]} · ${p.awarded}/${p.marks}</span>${p.evidence ? `<blockquote>${esc(p.evidence)}</blockquote>` : ""}${p.comment ? `<p>${esc(p.comment)}</p>` : ""}</div></li>`).join("")}</ol>
    <div class="fx-card"><h3>Feedback</h3><p>${esc(r.feedback)}</p>${r.nextStep ? `<p><b>Next:</b> ${esc(r.nextStep)}</p>` : ""}${r.concerns?.length ? `<ul>${r.concerns.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}</div>
    <details class="fx-card" open><summary>Your answer as we read it, with credited words in green</summary><p class="fx-read" style="white-space:pre-wrap">${highlight(r.transcription, r.points)}</p><p class="fx-note">If this isn't what you wrote, the marking may be wrong. Try again, or mark it yourself against the scheme.</p></details>
    <p class="fx-note">This is provisional marking by Gradify AI. It can misread handwriting and it isn't your teacher or an examiner. A point only counts when the words quoted for it are really in what we read.</p>`;
}

/** the answer, escaped, with the words that earned each credited point marked */
export function highlight(text, points) {
  const t = String(text || ""), low = t.toLowerCase();
  const spans = points.filter((p) => p.verdict !== "missed" && p.evidence).map((p) => [low.indexOf(p.evidence.toLowerCase()), p.evidence.length]).filter(([at]) => at >= 0).sort((a, b) => a[0] - b[0]);
  let out = "", done = 0;
  for (const [at, n] of spans) { if (at + n <= done) continue; const from = Math.max(at, done); out += `${esc(t.slice(done, from))}<mark style="background:#bbf7d0;color:#14532d">${esc(t.slice(from, at + n))}</mark>`; done = at + n; }
  return out + esc(t.slice(done));
}

/** marking it yourself: ticked points in green, the rest in red, and the total */
export function selfResultHtml(points, got) {
  const outOf = points.reduce((n, p) => n + p.marks, 0), awarded = points.reduce((n, p, i) => n + (got.includes(i) ? p.marks : 0), 0);
  return `<div class="fx-card fx-score" role="status"><div class="fx-ring" style="--p:${outOf ? Math.round((awarded / outOf) * 100) : 0}"><b>${awarded}</b></div><div><div class="fx-k">Your own mark</div><div class="fx-big">${awarded} <span>out of ${outOf}</span></div></div></div>
    <ol class="fx-list">${points.map((p, i) => { const v = VERDICT[got.includes(i) ? "met" : "missed"]; return `<li class="fx-pt ${v[1]}"><span class="fx-mark" aria-hidden="true">${v[2]}</span><div><b>${esc(p.point)}</b><span class="fx-tag">${v[0]} · ${got.includes(i) ? p.marks : 0}/${p.marks}</span></div></li>`; }).join("")}</ol>`;
}

const MODES = [["type", "Type"], ["write", "Handwrite"], ["scan", "Scan or photo"]];

export async function renderMark(view, c) {
  fxStyle();
  const ai = PHOTO_MARK_LIVE;
  view.innerHTML = `<section class="sup pm" aria-labelledby="pm-h">${head("Mark my answer", "Type, handwrite or photograph your answer, then check it against the mark scheme point by point.")}
    ${ai ? "" : `<p class="fx-note" role="status">AI marking isn't switched on yet, so you mark it yourself here. Nothing you add leaves this device.</p>`}
    <form id="pm-form" class="fx-card" novalidate>
      <div class="fx-field"><label for="pm-q">The question</label><textarea id="pm-q" rows="3" maxlength="${LIMITS.question}" required></textarea></div>
      <div class="fx-field"><label for="pm-s">The mark scheme: one point on each line, with its marks at the end</label><textarea id="pm-s" rows="6" placeholder="Active site changes shape (1)&#10;Substrate no longer fits (1)&#10;Fewer enzyme-substrate complexes form (2)" required></textarea><p class="fx-hint" id="pm-count" aria-live="polite"></p></div>
      <fieldset class="fx-field" style="border:0;padding:0;margin:0"><legend class="fx-label">Your answer</legend>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${MODES.map(([id, l], i) => `<button type="button" class="btn btn-ghost btn-sm" data-mode="${id}" aria-pressed="${!i}">${l}</button>`).join("")}</div></fieldset>
      <div class="fx-field" data-pane="type"><label for="pm-a">Type your answer</label><textarea id="pm-a" rows="7" maxlength="${LIMITS.answer}"></textarea></div>
      <div class="fx-field" data-pane="write" hidden><span class="fx-label">Write with your finger, pen or mouse</span><canvas id="pm-pad" width="900" height="1100" aria-label="Handwriting area" style="width:100%;touch-action:none;background:#fff;border-radius:14px;border:1px solid var(--g-edge)"></canvas><button type="button" class="btn btn-ghost btn-sm" data-wipe>Clear</button></div>
      <div class="fx-field" data-pane="scan" hidden><label class="fx-tool" for="pm-f"><span class="fx-ico">${icon("upload")}</span><span>Take or choose a photo<small id="pm-files" aria-live="polite">Up to ${LIMITS.images} photos</small></span><input id="pm-f" type="file" accept="image/*" capture="environment" multiple></label></div>
      ${ai ? `<p class="fx-note">With AI marking, your answer is sent to Gradify AI for this one marking and not kept. It is part of Gradify Ultra and counts as one marked answer.</p>
      <button type="submit" class="btn btn-primary fx-cta" id="pm-go">Mark it with Gradify AI</button>` : ""}
      <button type="button" class="btn ${ai ? "btn-ghost" : "btn-primary fx-cta"}" id="pm-self">Mark it myself</button>
    </form>
    <p id="pm-status" class="fx-note" role="status" aria-live="polite"></p><div id="pm-out" hidden></div></section>`;
  const $ = (s) => view.querySelector(s), st = $("#pm-status"), out = $("#pm-out");
  let photos = [], mode = "type", pad = null, inked = false;
  const say = (m, el) => { st.textContent = m; el?.focus(); };
  view.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => {
    mode = b.dataset.mode;
    view.querySelectorAll("[data-mode]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    view.querySelectorAll("[data-pane]").forEach((x) => { x.hidden = x.dataset.pane !== mode; });
    if (mode === "write" && !pad) { pad = drawPad($("#pm-pad")); $("#pm-pad").addEventListener("pointerdown", () => { inked = true; }); }
  }));
  $("[data-wipe]").addEventListener("click", () => { pad?.clear(); inked = false; });
  $("#pm-s").addEventListener("input", () => { const p = parseScheme($("#pm-s").value); $("#pm-count").textContent = p.points.length ? `${p.points.length} point${p.points.length === 1 ? "" : "s"}, ${p.total} mark${p.total === 1 ? "" : "s"} in all.` : ""; });
  $("#pm-f").addEventListener("change", async (e) => {
    st.textContent = "Getting your photo ready…"; photos = [];
    try {
      for (const f of [...e.target.files].slice(0, LIMITS.images)) photos.push(await shrinkPhoto(f));
      $("#pm-files").textContent = `${photos.length} photo${photos.length === 1 ? "" : "s"} ready. Tap to change.`; st.textContent = "";
    } catch (err) { photos = []; e.target.value = ""; $("#pm-files").textContent = `Up to ${LIMITS.images} photos`; st.textContent = err.message; }
  });

  /** what's been filled in, or null (and says what's missing) */
  function gather() {
    const question = $("#pm-q").value.trim(), scheme = $("#pm-s").value, points = parseScheme(scheme).points;
    if (!question) return void say("Add the question first.", $("#pm-q"));
    if (!points.length) return void say("Add the mark scheme: one marking point on each line.", $("#pm-s"));
    const answerText = mode === "type" ? $("#pm-a").value.trim() : "";
    const images = mode === "scan" ? photos : mode === "write" && inked ? [{ type: "image/png", data: pad.data().split(",")[1] }] : [];
    if (!answerText && !images.length) return void say(mode === "type" ? "Type your answer first." : mode === "write" ? "Write your answer first." : "Add a photo of your answer.", mode === "type" ? $("#pm-a") : $("#pm-f"));
    signpost(answerText);
    return { question, scheme, points, images, answerText };
  }
  const retry = () => { out.hidden = true; out.innerHTML = ""; st.textContent = ""; $("#pm-form").scrollIntoView?.({ block: "start" }); };
  const show = (html) => { out.innerHTML = `${html}<button type="button" class="btn btn-ghost" data-retry>Try again</button>`; out.hidden = false; out.querySelector("[data-retry]").addEventListener("click", retry); };

  $("#pm-self").addEventListener("click", () => {
    const a = gather(); if (!a) return;
    st.textContent = "";
    const answer = a.answerText ? `<p style="white-space:pre-wrap">${esc(a.answerText)}</p>` : a.images.map((im) => `<img alt="Your answer" style="max-width:100%;border-radius:12px" src="data:${esc(im.type)};base64,${esc(im.data)}">`).join("");
    out.innerHTML = `<div class="fx-card"><h3>Your answer</h3>${answer}</div><form class="fx-card" data-self><h3>Tick each point your answer makes</h3>${a.points.map((p, i) => `<label style="display:flex;gap:10px;align-items:start;min-height:32px"><input type="checkbox" value="${i}"> <span>${esc(p.point)} (${p.marks})</span></label>`).join("")}<button type="submit" class="btn btn-primary">Add up my marks</button></form>`;
    out.hidden = false;
    out.querySelector("[data-self]").addEventListener("submit", (e) => { e.preventDefault(); show(selfResultHtml(a.points, [...out.querySelectorAll("input:checked")].map((x) => Number(x.value)))); });
  });
  $("#pm-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!ai) return;
    const a = gather(); if (!a) return;
    const go = $("#pm-go");
    go.disabled = true; out.hidden = true; st.textContent = "Reading and marking your answer… this can take up to a minute.";
    try {
      const { result, usage } = await markPhoto(c.store, { question: a.question, scheme: a.scheme, images: a.images, answerText: a.answerText, site: c.site || undefined });
      show(resultHtml(result));
      st.textContent = usage?.allowance ? `${usage.used} of ${usage.allowance} marked answers this month.` : "";
    } catch (err) {
      st.innerHTML = `${esc(err.message)}${upgradeLink(err.cause)}`;
    } finally { go.disabled = false; }
  });
}
