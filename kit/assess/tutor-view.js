// How the AI tutor's replies are shown (kit/course/course.js): plain text only, always escaped, so nothing
// the model returns can inject markup into the page.
import { esc } from "../core/text.js";

export const paras = (t) => String(t || "").split(/\n{2,}/).map((x) => `<p>${esc(x.trim())}</p>`).join("");
export function feedbackHtml(fb) {
  const R = { met: "Met", partly: "Partly", "not yet": "Not yet" };
  const list = (xs) => `<ul>${(xs || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  return `<div class="co-fb"><p class="co-fb-sum">${esc(fb.summary)}</p>
    <ul class="co-fb-crit">${(fb.criteria || []).map((c) => `<li class="r-${esc(String(c.rating).replace(" ", "-"))}"><span>${esc(R[c.rating] || c.rating)}</span><div><b>${esc(c.criterion)}</b><p>${esc(c.comment)}</p></div></li>`).join("")}</ul>
    <div class="co-fb-cols"><section><h4>Strengths</h4>${list(fb.strengths)}</section><section><h4>To improve</h4>${list(fb.improve)}</section></div>
    <p class="aq-note">AI feedback is provisional study feedback. It can be wrong, and a tutor or examiner may judge differently.</p></div>`;
}

/** Point-by-point coaching on a written answer (the tutor's "written" mode). Gradify's marking points, not a board's. */
export function coachingHtml(r) {
  const label = { met: "In your answer", partly: "Partly there", missed: "Not there yet" };
  return `<ol class="aq-coach">${r.points.map((p) => `<li class="aq-coach-${p.verdict}"><p><b>${label[p.verdict]}:</b> ${esc(p.point)}</p>${p.evidence ? `<blockquote>${esc(p.evidence)}</blockquote>` : ""}<p>${esc(p.coaching)}</p></li>`).join("")}</ol>${r.nextStep ? `<p><b>Practise next:</b> ${esc(r.nextStep)}</p>` : ""}<p class="aq-prov">Coached against Gradify's own marking points, not an exam board's mark scheme. It can be wrong, and your own mark is the one recorded.</p>`;
}
