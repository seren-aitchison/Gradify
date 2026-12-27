// Mark my answer (#/mark): photograph a handwritten answer, give it the question and the mark scheme, and Gradify AI marks
// it point by point. Provisional and formative: the page says so. Behind PHOTO_MARK_LIVE (kit/ai/flags.js) and, on the
// server, the GRADIFY_PHOTO_MARK secret. Without them it explains and sends nothing. The photo is shrunk here, sent for
// this one request and not kept (docs/PHOTO-MARKING.md).
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { fxStyle } from "./fx-style.js";
import { upgradeLink } from "../data/functions.js";
import { PHOTO_MARK_LIVE } from "../ai/flags.js";
import { parseScheme, LIMITS } from "../learning/photomark.js";
import { markPhoto, shrinkPhoto, MSG } from "../ai/photomark.js";

const head = (title, sub) => `<header class="sup-head"><a class="sup-back" href="#/ai" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("sparkles")}${esc(title)}</span><h1 id="pm-h" class="fx-title">${esc(title)}</h1>${sub ? `<p class="fx-lead">${sub}</p>` : ""}</header>`;
const VERDICT = { met: ["Got it", "fx-met", "✓"], partly: ["Partly", "fx-partly", "~"], missed: ["Missing", "fx-missing", "×"] };

/** The marking breakdown: the total, each scheme point with what the learner wrote for it, and the feedback. */
export function resultHtml(r) {
  if (!r.legible) return `<div class="fx-card" role="status"><h3>We couldn't read that photo</h3><p>${esc(r.concerns?.[0] || "Part of it was too blurry, dark or cropped to read.")} Try again in good light, with the whole answer in the picture and the page flat.</p>${r.concerns?.length > 1 ? `<ul>${r.concerns.slice(1).map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}</div>`;
  const pct = r.outOf ? Math.round((r.awarded / r.outOf) * 100) : 0;
  return `<div class="fx-card fx-score" role="status"><div class="fx-ring" style="--p:${pct}"><b>${r.awarded}</b></div><div><div class="fx-k">Provisional mark</div><div class="fx-big">${r.awarded} <span>out of ${r.outOf}</span></div></div></div>
    <ol class="fx-list">${r.points.map((p) => `<li class="fx-pt ${VERDICT[p.verdict][1]}"><span class="fx-mark" aria-hidden="true">${VERDICT[p.verdict][2]}</span><div><b>${esc(p.point)}</b><span class="fx-tag">${VERDICT[p.verdict][0]} · ${p.awarded}/${p.marks}</span>${p.evidence ? `<blockquote>${esc(p.evidence)}</blockquote>` : ""}${p.comment ? `<p>${esc(p.comment)}</p>` : ""}</div></li>`).join("")}</ol>
    <div class="fx-card"><h3>Feedback</h3><p>${esc(r.feedback)}</p>${r.nextStep ? `<p><b>Next:</b> ${esc(r.nextStep)}</p>` : ""}${r.concerns?.length ? `<ul>${r.concerns.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}</div>
    <details class="fx-card"><summary>What we read from your photo</summary><pre class="fx-read">${esc(r.transcription)}</pre><p class="fx-note">If this isn't what you wrote, the marking may be wrong. Retake the photo, or mark it yourself against the scheme.</p></details>
    <p class="fx-note">This is provisional marking by Gradify AI. It can misread handwriting and it isn't your teacher or an examiner. A point only counts when the words quoted for it are really in what we read.</p>`;
}

export async function renderMark(view, c) {
  fxStyle();
  if (!PHOTO_MARK_LIVE) {
    view.innerHTML = `<section class="sup" aria-labelledby="pm-h">${head("Mark my answer")}<div class="fx-card" role="status"><p>${esc(MSG.off)}</p><p><a class="btn btn-ghost" href="#/ai">Back to the AI tools</a></p></div></section>`;
    return;
  }
  view.innerHTML = `<section class="sup pm" aria-labelledby="pm-h">${head("Mark my answer", "Photograph your handwritten answer, add the question and the mark scheme, and see which marking points you hit.")}
    <form id="pm-form" class="fx-card" novalidate>
      <div class="fx-field"><label for="pm-q">The question</label><textarea id="pm-q" rows="3" maxlength="${LIMITS.question}" required></textarea></div>
      <div class="fx-field"><label for="pm-s">The mark scheme: one point on each line, with its marks at the end</label><textarea id="pm-s" rows="6" placeholder="Active site changes shape (1)&#10;Substrate no longer fits (1)&#10;Fewer enzyme-substrate complexes form (2)" required></textarea><p class="fx-hint" id="pm-count" aria-live="polite"></p></div>
      <div class="fx-field"><span class="fx-label">Your answer</span><label class="fx-tool" for="pm-f"><span class="fx-ico">${icon("upload")}</span><span>Take or choose a photo<small id="pm-files" aria-live="polite">Up to ${LIMITS.images} photos</small></span><input id="pm-f" type="file" accept="image/*" capture="environment" multiple></label></div>
      <p class="fx-note">The photo is shrunk on your device, sent to Gradify AI for this one marking and not kept. Marking counts as one AI tutor use.</p>
      <button type="submit" class="btn btn-primary fx-cta" id="pm-go">Mark my answer</button>
    </form>
    <p id="pm-status" class="fx-note" role="status" aria-live="polite"></p><div id="pm-out" hidden></div></section>`;
  const $ = (s) => view.querySelector(s);
  let photos = [];
  $("#pm-s").addEventListener("input", () => { const p = parseScheme($("#pm-s").value); $("#pm-count").textContent = p.points.length ? `${p.points.length} point${p.points.length === 1 ? "" : "s"}, ${p.total} mark${p.total === 1 ? "" : "s"} in all.` : ""; });
  $("#pm-f").addEventListener("change", async (e) => {
    $("#pm-status").textContent = "Getting your photo ready…"; photos = [];
    try {
      for (const f of [...e.target.files].slice(0, LIMITS.images)) photos.push(await shrinkPhoto(f));
      $("#pm-files").textContent = `${photos.length} photo${photos.length === 1 ? "" : "s"} ready. Tap to change.`; $("#pm-status").textContent = "";
    } catch (err) { photos = []; e.target.value = ""; $("#pm-files").textContent = `Up to ${LIMITS.images} photos`; $("#pm-status").textContent = err.message; }
  });
  $("#pm-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const question = $("#pm-q").value.trim(), scheme = $("#pm-s").value, st = $("#pm-status"), out = $("#pm-out"), go = $("#pm-go");
    if (!question) { st.textContent = "Add the question first."; return $("#pm-q").focus(); }
    if (!parseScheme(scheme).points.length) { st.textContent = "Add the mark scheme: one marking point on each line."; return $("#pm-s").focus(); }
    if (!photos.length) { st.textContent = "Add a photo of your answer."; return $("#pm-f").focus(); }
    go.disabled = true; out.hidden = true; st.textContent = "Reading and marking your answer… this can take up to a minute.";
    try {
      const { result, usage } = await markPhoto(c.store, { question, scheme, images: photos, site: c.site || undefined });
      out.innerHTML = resultHtml(result); out.hidden = false; out.focus?.();
      st.textContent = usage?.allowance ? `${usage.used} of ${usage.allowance} AI tutor uses this month.` : "";
    } catch (err) {
      st.innerHTML = `${esc(err.message)}${upgradeLink(err.cause)}`;
    } finally { go.disabled = false; }
  });
}
