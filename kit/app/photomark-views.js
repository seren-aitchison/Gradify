// Mark my answer (#/mark): photograph a handwritten answer, give it the question and the mark scheme, and Gradify AI marks
// it point by point. Provisional and formative: the page says so. Behind PHOTO_MARK_LIVE (kit/ai/flags.js) and, on the
// server, the GRADIFY_PHOTO_MARK secret. Without them it explains and sends nothing. The photo is shrunk here, sent for
// this one request and not kept (docs/PHOTO-MARKING.md).
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { upgradeLink } from "../data/functions.js";
import { PHOTO_MARK_LIVE } from "../ai/flags.js";
import { parseScheme, LIMITS } from "../learning/photomark.js";
import { markPhoto, shrinkPhoto, MSG } from "../ai/photomark.js";

const head = (title, sub) => `<header class="sup-head"><a class="sup-back" href="#/ai" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("sparkles")}${esc(title)}</span><h1 id="pm-h">${esc(title)}</h1>${sub ? `<p class="sub">${sub}</p>` : ""}</header>`;
const VERDICT = { met: ["Got it", "pm-met"], partly: ["Partly", "pm-partly"], missed: ["Missing", "pm-missed"] };

/** The marking breakdown: the total, each scheme point with what the learner wrote for it, and the feedback. */
export function resultHtml(r) {
  if (!r.legible) return `<div class="panel glass" role="status"><h3>We couldn't read that photo</h3><p>${esc(r.concerns?.[0] || "Part of it was too blurry, dark or cropped to read.")} Try again in good light, with the whole answer in the picture and the page flat.</p>${r.concerns?.length > 1 ? `<ul>${r.concerns.slice(1).map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}</div>`;
  return `<div class="panel glass pm-total" role="status"><p class="kicker">Provisional mark</p><p class="pm-score"><b>${r.awarded}</b> <span>out of ${r.outOf}</span></p></div>
    <ol class="pm-points">${r.points.map((p) => `<li class="${VERDICT[p.verdict][1]}"><div class="pm-row"><b>${esc(p.point)}</b><span class="pm-badge">${VERDICT[p.verdict][0]} · ${p.awarded}/${p.marks}</span></div>${p.evidence ? `<blockquote>${esc(p.evidence)}</blockquote>` : ""}${p.comment ? `<p class="sub">${esc(p.comment)}</p>` : ""}</li>`).join("")}</ol>
    <div class="panel glass"><h3>Feedback</h3><p>${esc(r.feedback)}</p>${r.nextStep ? `<p><b>Next:</b> ${esc(r.nextStep)}</p>` : ""}${r.concerns?.length ? `<ul>${r.concerns.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}</div>
    <details class="panel glass"><summary>What we read from your photo</summary><pre class="pm-read">${esc(r.transcription)}</pre><p class="sub">If this isn't what you wrote, the marking may be wrong. Retake the photo, or mark it yourself against the scheme.</p></details>
    <p class="sub">This is provisional marking by Gradify AI. It can misread handwriting and it isn't your teacher or an examiner. A point only counts when the words quoted for it are really in what we read.</p>`;
}

export async function renderMark(view, c) {
  if (!PHOTO_MARK_LIVE) {
    view.innerHTML = `<section class="sup" aria-labelledby="pm-h">${head("Mark my answer")}<div class="panel glass" role="status"><p>${esc(MSG.off)}</p><p><a class="btn btn-ghost" href="#/ai">Back to the AI tools</a></p></div></section>`;
    return;
  }
  view.innerHTML = `<section class="sup pm" aria-labelledby="pm-h">${head("Mark my answer", "Photograph your handwritten answer, add the question and the mark scheme, and see which marking points you hit.")}
    <form id="pm-form" class="panel glass" novalidate>
      <div class="field"><label for="pm-q"><span>The question</span></label><textarea id="pm-q" rows="3" maxlength="${LIMITS.question}" required></textarea></div>
      <div class="field"><label for="pm-s"><span>The mark scheme: one point on each line, with its marks at the end</span></label><textarea id="pm-s" rows="6" placeholder="Active site changes shape (1)&#10;Substrate no longer fits (1)&#10;Fewer enzyme-substrate complexes form (2)" required></textarea><p class="sub" id="pm-count" aria-live="polite"></p></div>
      <div class="field"><label for="pm-f"><span>A photo of your answer (up to ${LIMITS.images})</span></label><input id="pm-f" type="file" accept="image/*" capture="environment" multiple><p class="sub" id="pm-files" aria-live="polite"></p></div>
      <p class="sub">The photo is shrunk on your device, sent to Gradify AI for this one marking and not kept. Marking counts as one AI tutor use.</p>
      <p><button type="submit" class="btn btn-primary" id="pm-go">Mark my answer</button></p>
    </form>
    <p id="pm-status" class="sub" role="status" aria-live="polite"></p><div id="pm-out" hidden></div></section>`;
  const $ = (s) => view.querySelector(s);
  let photos = [];
  $("#pm-s").addEventListener("input", () => { const p = parseScheme($("#pm-s").value); $("#pm-count").textContent = p.points.length ? `${p.points.length} point${p.points.length === 1 ? "" : "s"}, ${p.total} mark${p.total === 1 ? "" : "s"} in all.` : ""; });
  $("#pm-f").addEventListener("change", async (e) => {
    $("#pm-status").textContent = "Getting your photo ready…"; photos = [];
    try {
      for (const f of [...e.target.files].slice(0, LIMITS.images)) photos.push(await shrinkPhoto(f));
      $("#pm-files").textContent = `${photos.length} photo${photos.length === 1 ? "" : "s"} ready.`; $("#pm-status").textContent = "";
    } catch (err) { photos = []; e.target.value = ""; $("#pm-files").textContent = ""; $("#pm-status").textContent = err.message; }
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
