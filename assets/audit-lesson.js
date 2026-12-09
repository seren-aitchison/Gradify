// "Audit a lesson" (getgradify.com/tools/audit-a-lesson/, page written by scripts/seo/tools2.mjs): a teacher pastes a
// lesson plan or notes and gets Gradify's nine-dimension audit as a readable report, or checks it against their own
// criteria. It runs here in the browser with fixed rules: no AI, no request, nothing leaves the device.
// The scoring is kit/quality/score.js (the same code as the build audit); reading and wording are
// kit/quality/lesson-text.js and kit/quality/teacher-report.js. Pure functions first (tests/quality-audit.test.mjs).
import { esc, formTool, setNext } from "./study-tools.js";
import { coverage } from "./tools-write.js";
import { auditLesson, reportText } from "../kit/quality/teacher-report.js";

const out = (root) => root.querySelector(".result");

/** your own criteria, one per line, each marked as found or not in the text: word matching, not judgement */
export function criteriaReport(criteria, text) {
  const rows = coverage(criteria, text, 0.5);
  return { rows, found: rows.filter((r) => r.covered).length, total: rows.length };
}
export function criteriaText(c) {
  return [`Checked against my own criteria: ${c.found} of ${c.total} found in the plan.`, ...c.rows.map((r) => `${r.covered ? "[found]" : "[not found]"} ${r.point}${!r.covered && r.miss.length ? ` (missing words: ${r.miss.join(", ")})` : ""}`),
    "This matches words, so a tick means the plan mentions it, not that it is done well."].join("\n");
}
export function criteriaHtml(c) {
  if (!c.total) return `<p>Write your criteria in the box, one per line.</p>`;
  return `<h3>Your own criteria</h3><p><span class="big">${c.found} of ${c.total}</span>of your criteria appear in the plan.</p><ul class="cov">${c.rows.map((r) => `<li class="${r.covered ? "ok" : "gap"}"><b>${r.covered ? "✓" : "✗"}</b> <span class="sr-only">${r.covered ? "Found:" : "Not found:"}</span> ${esc(r.point)}${r.miss.length && !r.covered ? ` <small>missing words: ${r.miss.map(esc).join(", ")}</small>` : ""}</li>`).join("")}</ul><p class="small">This matches words, so a tick means the plan mentions it, not that it is done well. A criterion like "pupils talk in pairs" is found by those words, so write it the way you'd write it in the plan.</p>`;
}

const bar = (n) => `<span class="audit-bar" aria-hidden="true"><span style="width:${n}%"></span></span>`;
const list = (items) => (items.length ? `<ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul>` : "");

/** the nine-dimension report as HTML. Every score is also in words, never colour or bar alone. */
export function reportHtml(rep) {
  if (!rep.ok) return `<p>${esc(rep.reason)}</p>`;
  const f = rep.found;
  const read = [
    [f.objectives, `${f.objectives} objective${f.objectives === 1 ? "" : "s"}`], [f.terms, `${f.terms} defined key term${f.terms === 1 ? "" : "s"}`], [f.workedExamples, "a worked example"],
    [f.misconceptions, "a common mistake"], [f.activities, `${f.activities} activit${f.activities === 1 ? "y" : "ies"}`], [f.questions, `${f.questions} question${f.questions === 1 ? "" : "s"} (${f.answered} with an answer)`],
    [f.retrieval, "retrieval practice"], [f.summary, "a summary"], [f.sources, `${f.sources} source${f.sources === 1 ? "" : "s"} (${f.datedSources} dated)`], [f.level, `level: ${esc(f.level)}`],
  ].filter(([n]) => n).map(([, t]) => t);
  return `<h3>${esc(rep.title)}</h3>
    <p><span class="big">${rep.overall}<small> / 100</small></span>${esc(rep.band)} overall, across Gradify's nine dimensions of lesson quality.</p>
    ${rep.unverified ? `<p class="small"><b>Accuracy is capped at 60.</b> Gradify can't tell whether a lesson is correct, and nobody who knows the subject has checked this one. If someone has, tick the box above and the cap is lifted.</p>` : `<p class="small">Accuracy is not capped because you said someone who knows the subject has checked the facts. That is your statement; Gradify hasn't checked it.</p>`}
    <ul class="audit-dims">${rep.dims.map((d) => `<li><div class="audit-head"><b>${esc(d.name)}</b> <span>${d.score}/100 · ${esc(d.band)}</span></div>${bar(d.score)}<p class="small">${esc(d.asks)}</p>${d.meaning ? `<p class="audit-low"><b>Why this is low:</b> ${esc(d.meaning)}</p>` : ""}${list(d.flags.map((x) => `<b>${esc(x.plain)}</b>${x.why ? ` <small>${esc(x.why)}</small>` : ""}`))}</li>`).join("")}</ul>
    ${rep.fixes.length ? `<h3>Suggested fixes, weakest area first</h3><ol>${rep.fixes.map((x) => `<li><b>${esc(x.dimName)}:</b> ${esc(x.plain)}</li>`).join("")}</ol>` : `<h3>No fixes suggested</h3><p>Everything the audit looks for is in the plan.</p>`}
    <details><summary>How your plan was read</summary><p class="small">${read.length ? `Found: ${read.join(", ")}.` : "Nothing in the text matched the parts of a lesson the audit looks for."} If a part was missed, give it a heading (such as "Learning objectives", "Key vocabulary", "Starter" or "Plenary") or write it the usual way (such as "Students will be able to…" or "Answer: …"), and the report will update.</p></details>
    <p class="small">A structural check by fixed rules: it shows what a plan contains, not whether it is correct or will work with your class. It isn't an observation framework or a grade.</p>`;
}

export function mount(root) {
  const copyBtn = root.querySelector("[data-copy-report]"), printBtn = root.querySelector("[data-print-report]"), crit = root.querySelector("[data-criteria]"), msg = root.querySelector("[data-audit-msg]");
  let last = "";
  formTool(root, "auditlesson", (f) => {
    const mode = f.mode || "gradify", own = mode !== "gradify";
    if (crit) crit.hidden = !own;
    const parts = [], texts = [];
    if (!String(f.plan || "").trim()) { out(root).textContent = "Paste a lesson plan or your notes above, and the audit appears here."; last = ""; if (copyBtn) copyBtn.disabled = true; setNext(root, ""); return; }
    if (mode !== "own") { const rep = auditLesson(f.plan, { reviewed: f.reviewed }); parts.push(reportHtml(rep)); texts.push(reportText(rep)); }
    if (own) { const c = criteriaReport(f.criteria || "", f.plan); parts.push(criteriaHtml(c)); if (c.total) texts.push(criteriaText(c)); }
    out(root).innerHTML = parts.join("<hr>");
    last = texts.join("\n\n");
    if (copyBtn) copyBtn.disabled = !last;
    if (msg) msg.textContent = "";
    setNext(root, `<a href="/app.html#/new">turn the lesson notes into checked flashcards for your class</a> (free, no account).`);
  });
  copyBtn?.addEventListener("click", () => { navigator.clipboard?.writeText(last).then(() => { if (msg) msg.textContent = "Report copied. Nothing was sent anywhere."; }, () => { if (msg) msg.textContent = "Couldn't copy: select the report and copy it."; }); });
  printBtn?.addEventListener("click", () => window.print());
  root.querySelector("[data-clear]")?.addEventListener("click", () => { const p = root.querySelector("[name=plan]"); p.value = ""; p.dispatchEvent(new Event("input", { bubbles: true })); p.focus(); });
}
