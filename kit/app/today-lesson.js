// #/lesson-today[/<subject>]: "I had a lesson today". Pick the subject, then the topic: read it or practise it. Two taps
// from Today to either. Where Gradify holds the specification's map (AQA GCSE Biology so far), Read lists the points
// of the topic and opens the lesson for the one covered; elsewhere it opens the subject's lessons.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { SUBJECTS } from "../exam-bank/subjects.js";
import { BANKS } from "../exam-bank/index.js";
import { parseBank } from "../exam-bank/parse.js";
import { readMirror } from "../data/profile.js";

const LAST = "gradify.lessonSubject";
/** Lessons finished on this device (the course keeps them), so the list shows what's left. */
const finished = (course) => { try { return JSON.parse(localStorage.getItem(`gradify.course.${course}`))?.done || {}; } catch { return {}; } };
const recall = () => { try { return localStorage.getItem(LAST); } catch { return null; } };

/** The subjects to offer first: the last one used, then the ones chosen at set-up, at their level. */
export function mine(learner = readMirror(), last = recall()) {
  const w = learner?.welcome || {}, level = w.level === "a-level" ? "A level" : "GCSE";
  const chosen = (w.subjects || []).map((slug) => SUBJECTS.find((s) => s.course === slug && s.level === level)).filter(Boolean);
  const out = [SUBJECTS.find((s) => s.id === last), ...chosen].filter(Boolean);
  if (!out.length) out.push(...["biology", "chemistry", "physics", "mathematics"].map((n) => SUBJECTS.find((s) => s.id === `gcse-${n}`)));
  return [...new Set(out)].slice(0, 4);
}

/** The card on Today. */
export const cardHtml = () => `<section class="tl-card" aria-labelledby="tl-h"><h2 id="tl-h">Had a lesson today?</h2><p>Read it again, then test yourself.</p>
  <nav aria-label="Your subjects">${mine().map((s) => `<a href="#/lesson-today/${s.id}">${esc(s.name)}</a>`).join("")}<a class="more" href="#/lesson-today">Other</a></nav></section>`;

/** A sheet from the bottom: drag it down, tap outside or press Escape to put it away. */
function sheet(html) {
  const d = document.createElement("dialog"); d.className = "tl-sheet";
  d.innerHTML = `<div class="grab"><i></i><button type="button" aria-label="Close">×</button></div>${html}`;
  document.body.append(d); d.showModal(); document.documentElement.classList.add("sheet-open");
  const shut = () => { document.documentElement.classList.remove("sheet-open"); d.close(); d.remove(); removeEventListener("hashchange", shut); };
  addEventListener("hashchange", shut);
  d.addEventListener("cancel", (e) => { e.preventDefault(); shut(); });
  d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("button, a")) shut(); });
  let from = null, by = 0;
  const grab = d.querySelector(".grab");
  grab.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; from = e.clientY; by = 0; grab.setPointerCapture(e.pointerId); d.style.transition = "none"; });
  grab.addEventListener("pointermove", (e) => { if (from === null) return; by = Math.max(0, e.clientY - from); d.style.translate = `0 ${by}px`; });
  grab.addEventListener("pointerup", () => { from = null; d.style.transition = ""; if (by > 90) shut(); else d.style.translate = ""; });
}

async function specFor(subject) {
  if (subject.id !== "gcse-biology") return null;
  return (await import("../specs/aqa-gcse-biology-8461.js")).default;
}

export async function renderLessonToday(view, id) {
  const subject = SUBJECTS.find((s) => s.id === id);
  if (!subject) {
    const first = mine();
    const row = (s) => `<a href="#/lesson-today/${s.id}" data-name="${esc(`${s.level} ${s.name}`.toLowerCase())}"><b>${esc(s.name)}</b><span>${s.level}</span></a>`;
    view.innerHTML = `<section class="tl"><h1>Which subject?</h1>
      <input type="search" class="tl-find" aria-label="Find a subject" placeholder="Find a subject">
      <div class="tl-list">${[...first, ...SUBJECTS.filter((s) => !first.includes(s))].map(row).join("")}</div></section>`;
    view.querySelector(".tl-find").addEventListener("input", (e) => { const q = e.target.value.trim().toLowerCase(); view.querySelectorAll(".tl-list a").forEach((a) => { a.hidden = !a.dataset.name.includes(q); }); });
    return;
  }
  try { localStorage.setItem(LAST, subject.id); } catch { /* storage blocked */ }
  const bank = BANKS.find((b) => b.id === subject.bank);
  const topics = parseBank((await bank.load()).default), spec = await specFor(subject);
  const points = (t) => (spec?.topics[Number(t.ref) - 1]?.groups || []).flatMap((g) => g.points).filter((p) => p.lessons.length);
  const done = finished(subject.course);
  const read = (t) => {
    const list = points(t);
    if (list.length && subject.lessons) return `<button type="button" class="tl-read" data-sheet="${esc(t.ref)}">${icon("book")}<span>Read</span></button><template data-for="${esc(t.ref)}"><h2>${esc(t.title)}</h2><p>Which part did you cover? ${list.filter((p) => done[p.lessons[0]]).length} of ${list.length} done.</p><ul>${list.map((p) => `<li${done[p.lessons[0]] ? ' class="done"' : ""}><a href="${subject.lessons}#/lesson/${p.lessons[0]}">${esc(p.title)}<span class="sr-only">, ${done[p.lessons[0]] ? "done" : "not done yet"}</span><i aria-hidden="true">›</i></a></li>`).join("")}</ul><small>Lessons matched to the specification by AI, not yet checked by a person.</small></template>`;
    return subject.lessons ? `<a class="tl-read" href="${subject.lessons}">${icon("book")}<span>Read</span></a>` : "";
  };
  view.innerHTML = `<section class="tl"><h1>${esc(subject.name)}</h1><p class="tl-sub">Which topic was your lesson?</p>
    <ul class="tl-topics">${topics.map((t) => `<li><b>${esc(t.title)}</b><div>${read(t)}<a class="tl-do" href="#/examq/${bank.id}/${esc(t.ref)}">${icon("checklist")}<span>Practise</span></a></div></li>`).join("")}</ul>
    <p class="tl-sub"><a href="#/lesson-today">Another subject</a></p></section>`;
  view.querySelectorAll("[data-sheet]").forEach((b) => b.addEventListener("click", () => sheet(view.querySelector(`template[data-for="${CSS.escape(b.dataset.sheet)}"]`).innerHTML)));
}
