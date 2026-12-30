// #/examq: exam practice. Pick a subject; each topic is a set of exam-style questions in numbered boxes, answered by
// typing, drawing or photographing, with the mark scheme, worked help and Retry (kit/assess/types.js "exam"). The
// best mark on each question is kept (kit/data/examq-store.js) and drawn as progress towards the written papers.
import { BANKS } from "../exam-bank/index.js";
import { parseBank } from "../exam-bank/parse.js";
import { figureHtml } from "../exam-bank/figures.js";
import { renderQuestion, wireQuestions } from "../assess/questions.js";
import { SUBJECTS } from "../exam-bank/subjects.js";
import { loadMarks, saveMark } from "../data/examq-store.js";
import { PHOTO_MARK_LIVE } from "../ai/flags.js";
import { esc } from "../core/text.js";

const css = () => ["../styles/course.css", "examq.css"].map((f) => `<link rel="stylesheet" href="${new URL(f, import.meta.url).pathname}">`).join("");
const daysTo = (date) => Math.ceil((Date.parse(`${date}T09:00:00`) - Date.now()) / 86_400_000);
const short = (date) => new Date(`${date}T09:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const totals = (questions, got) => ({ have: questions.reduce((a, q) => a + Math.min(got[q.id] || 0, q.marks), 0), of: questions.reduce((a, q) => a + q.marks, 0), done: questions.filter((q) => q.id in got).length });
const bar = (t) => `<span class="xq-bar" role="img" aria-label="${t.have} of ${t.of} marks"><i style="--p:${t.of ? Math.round((t.have / t.of) * 100) : 0}%"></i></span>`;
const subjectOf = (bankId) => SUBJECTS.find((s) => s.bank === bankId)?.id || "";
const topicsOf = async (bank) => parseBank((await bank.load()).default);

export async function renderExamQ(view, bankId, topicRef, store) {
  const bank = BANKS.find((b) => b.id === bankId);
  if (!bank) {
    view.innerHTML = `${css()}<section class="xq"><h1>Exam practice</h1><p>Original exam-style questions with mark schemes.</p>${["GCSE", "A-level"].map((l) => `<h2>${l}</h2><ul class="xq-list">${BANKS.filter((b) => b.level === l).map((b) => `<li><a href="#/examq/${b.id}"><b>${esc(b.subject)}</b><span>${esc(b.spec)}</span></a></li>`).join("")}</ul>`).join("")}</section>`;
    return;
  }
  const topics = await topicsOf(bank), got = await loadMarks(store, bank.id), ti = topics.findIndex((t) => t.ref === topicRef);
  if (ti < 0) {
    const all = totals(topics.flatMap((t) => t.questions), got), count = topics.reduce((a, t) => a + t.questions.length, 0);
    view.innerHTML = `${css()}<section class="xq"><p class="xq-back"><a href="#/examq">All subjects</a></p><h1>${esc(bank.level)} ${esc(bank.subject)}</h1>
      <div class="xq-progress"><p><b>${all.have}</b> of ${all.of} marks · ${all.done} of ${count} questions tried</p>${bar(all)}
      ${bank.papers.length ? `<ul class="xq-papers">${bank.papers.map(([name, date]) => `<li><b>${daysTo(date) > 0 ? daysTo(date) : 0}</b><span>days to ${esc(name)} · ${short(date)}</span></li>`).join("")}</ul>` : ""}</div>
      <ul class="xq-list">${topics.map((t) => { const x = totals(t.questions, got); return `<li><a href="#/examq/${bank.id}/${esc(t.ref)}"><b>${esc(t.title)}</b><span>${x.done}/${t.questions.length} tried</span>${bar(x)}</a></li>`; }).join("")}</ul>
      <p class="xq-note">Written by Gradify and AI-checked; not yet reviewed by a teacher. Signed in, your marks are on all your devices. <a href="#/plan">See your exam plan</a>.</p></section>`;
    return;
  }
  const topic = topics[ti], next = topics[ti + 1], n = topic.questions.length;
  const first = topic.questions.findIndex((q) => !(q.id in got));
  view.innerHTML = `${css()}<section class="xq xq-focus"><header class="xf-top"><span class="xf-ring" aria-hidden="true"></span><span class="xf-count" aria-live="polite"></span><b>${esc(topic.title)}</b><a class="xf-x" href="#/examq/${bank.id}" aria-label="Close: back to ${esc(bank.subject)}">×</a></header>
    ${topic.questions.map((q, i) => `<article class="xq-q" data-i="${i}" hidden><h2 class="xq-num"><span>${Math.floor((ti + 1) / 10)}</span><span>${(ti + 1) % 10}</span><b>.</b><span>${i + 1}</span><em class="sr-only">Question ${i + 1}</em></h2>${renderQuestion(q, q.id)}</article>`).join("")}
    <footer class="xf-foot"><button type="button" class="xf-btn" data-go="-1">Back</button><button type="button" class="xf-btn main" data-go="1">Next question</button>${next ? `<a class="xf-btn main" data-topic href="#/examq/${bank.id}/${esc(next.ref)}">Next topic</a>` : `<a class="xf-btn main" data-topic href="#/subject/${subjectOf(bank.id)}">Finish</a>`}</footer></section>`;
  document.documentElement.classList.add("xq-full");
  let at = Math.max(0, first);
  const show = () => {
    view.querySelectorAll(".xq-q").forEach((el) => { el.hidden = Number(el.dataset.i) !== at; });
    view.querySelector(".xf-count").textContent = `${at + 1}/${n}`;
    view.querySelector(".xf-ring").style.setProperty("--p", `${((at + 1) / n) * 100}%`);
    view.querySelector('[data-go="-1"]').disabled = !at;
    view.querySelector('[data-go="1"]').hidden = at === n - 1;
    view.querySelector("[data-topic]").hidden = at !== n - 1;
  };
  view.querySelectorAll("[data-go]").forEach((btn) => btn.addEventListener("click", () => { at = Math.min(n - 1, Math.max(0, at + Number(btn.dataset.go))); show(); scrollTo(0, 0); }));
  show();
  const byId = Object.fromEntries(topic.questions.map((q) => [q.id, q]));
  // the question's diagram or table, between the question and the answer
  view.querySelectorAll(".aq-type-exam").forEach((box) => box.querySelector(".aq-ways").insertAdjacentHTML("beforebegin", figureHtml(byId[box.dataset.key].figure)));
  wireQuestions(view.querySelector(".xq"), (k) => byId[k], (Q, res) => saveMark(store, bank.id, Q.id, Math.round(res.score * Q.marks)));
  if (PHOTO_MARK_LIVE) view.querySelectorAll(".aq-type-exam").forEach((box) => addAiMark(box, byId[box.dataset.key], bank));
}

// Gradify Ultra: the answer marked by Gradify AI, point by point; the learner still records the mark. The server refuses
// every other plan (the "photomark" feature, 20270106090000).
function addAiMark(box, Q, bank) {
  box.querySelector(".aq-score").insertAdjacentHTML("afterend", `<div class="aq-ai"><button type="button" class="btn btn-light lg btn-sm"><span>Mark it with Gradify AI · Ultra</span></button><p class="aq-ai-out" aria-live="polite"></p></div>`);
  const btn = box.querySelector(".aq-ai button"), out = box.querySelector(".aq-ai-out");
  btn.addEventListener("click", async () => {
    const answerText = box.querySelector(".aq-text").value.trim(), images = box.aqImages?.() || [];
    if (!answerText && !images.length) { out.textContent = "Write, draw or photograph an answer first."; return; }
    btn.disabled = true; out.textContent = "Gradify AI is reading and marking your answer…";
    try {
      const [{ markPhoto }, { CloudStore }] = await Promise.all([import("../ai/photomark.js"), import("../data/store.js")]);
      const { result } = await markPhoto(await CloudStore.create(), { question: Q.q, scheme: Q.points.map((point) => ({ point, marks: 1 })), subject: bank.subject, images, answerText });
      if (result.legible) Q.points.forEach((_, i) => { const x = box.querySelector(`[data-pt="${i}"]`); x.checked = result.points[i]?.verdict === "met"; x.dispatchEvent(new Event("change")); });
      box.dataset.ai = "1"; out.textContent = result.legible ? result.feedback : "That picture couldn't be read. Try a clearer one.";
    } catch (err) { out.textContent = err.message; }
    btn.disabled = false;
  });
}
