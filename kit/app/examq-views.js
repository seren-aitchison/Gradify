// #/examq: exam practice. Pick a subject; each topic is a set of exam-style questions in numbered boxes, answered by
// typing, drawing or photographing, with the mark scheme, worked help and Retry (kit/assess/types.js "exam"). The
// best mark on each question is kept on this device and drawn as progress towards the written papers.
import { BANKS } from "../exam-bank/index.js";
import { parseBank } from "../exam-bank/parse.js";
import { renderQuestion, wireQuestions } from "../assess/questions.js";
import { PHOTO_MARK_LIVE } from "../ai/flags.js";
import { esc } from "../core/text.js";

const css = () => ["../styles/course.css", "examq.css"].map((f) => `<link rel="stylesheet" href="${new URL(f, import.meta.url).pathname}">`).join("");
const key = (id) => `gradify-examq-${id}`;
const marksOf = (id) => { try { return JSON.parse(localStorage.getItem(key(id))) || {}; } catch { return {}; } };
const keepMark = (id, qid, got) => { const m = marksOf(id); m[qid] = Math.max(got, m[qid] || 0); try { localStorage.setItem(key(id), JSON.stringify(m)); } catch { /* storage full or blocked: the mark still shows on screen */ } };
const daysTo = (date) => Math.ceil((Date.parse(`${date}T09:00:00`) - Date.now()) / 86_400_000);
const short = (date) => new Date(`${date}T09:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const totals = (questions, got) => ({ have: questions.reduce((a, q) => a + Math.min(got[q.id] || 0, q.marks), 0), of: questions.reduce((a, q) => a + q.marks, 0), done: questions.filter((q) => q.id in got).length });
const bar = (t) => `<span class="xq-bar" role="img" aria-label="${t.have} of ${t.of} marks"><i style="--p:${t.of ? Math.round((t.have / t.of) * 100) : 0}%"></i></span>`;
const topicsOf = async (bank) => parseBank((await bank.load()).default);

export async function renderExamQ(view, bankId, topicRef) {
  const bank = BANKS.find((b) => b.id === bankId);
  if (!bank) {
    view.innerHTML = `${css()}<section class="xq"><h1>Exam practice</h1><p>Original exam-style questions with mark schemes.</p><ul class="xq-list">${BANKS.map((b) => `<li><a href="#/examq/${b.id}"><b>${esc(b.level)} ${esc(b.subject)}</b><span>${esc(b.spec)}</span></a></li>`).join("")}</ul></section>`;
    return;
  }
  const topics = await topicsOf(bank), got = marksOf(bank.id), ti = topics.findIndex((t) => t.ref === topicRef);
  if (ti < 0) {
    const all = totals(topics.flatMap((t) => t.questions), got), count = topics.reduce((a, t) => a + t.questions.length, 0);
    view.innerHTML = `${css()}<section class="xq"><p class="xq-back"><a href="#/examq">All subjects</a></p><h1>${esc(bank.level)} ${esc(bank.subject)}</h1>
      <div class="xq-progress"><p><b>${all.have}</b> of ${all.of} marks · ${all.done} of ${count} questions tried</p>${bar(all)}
      ${bank.papers.length ? `<ul class="xq-papers">${bank.papers.map(([name, date]) => `<li><b>${daysTo(date) > 0 ? daysTo(date) : 0}</b><span>days to ${esc(name)} · ${short(date)}</span></li>`).join("")}</ul>` : ""}</div>
      <ul class="xq-list">${topics.map((t) => { const x = totals(t.questions, got); return `<li><a href="#/examq/${bank.id}/${esc(t.ref)}"><b>${esc(t.title)}</b><span>${x.done}/${t.questions.length} tried</span>${bar(x)}</a></li>`; }).join("")}</ul>
      <p class="xq-note">Written by Gradify and AI-checked; not yet reviewed by a teacher. Marks are kept on this device.</p></section>`;
    return;
  }
  const topic = topics[ti], next = topics[ti + 1];
  view.innerHTML = `${css()}<section class="xq"><p class="xq-back"><a href="#/examq/${bank.id}">${esc(bank.level)} ${esc(bank.subject)}</a></p><h1>${esc(topic.title)}</h1>
    ${topic.questions.map((q, i) => `<article class="xq-q"><h2 class="xq-num"><span>${ti + 1}</span><span>${i + 1}</span><em class="sr-only">Question ${i + 1}</em></h2>${renderQuestion(q, q.id)}</article>`).join("")}
    <p class="xq-next">${next ? `<a class="btn btn-light lg btn-sm" href="#/examq/${bank.id}/${esc(next.ref)}"><span>Next: ${esc(next.title)}</span></a>` : `<a href="#/examq/${bank.id}">Back to ${esc(bank.subject)}</a>`}</p></section>`;
  const byId = Object.fromEntries(topic.questions.map((q) => [q.id, q]));
  wireQuestions(view.querySelector(".xq"), (k) => byId[k], (Q, res) => keepMark(bank.id, Q.id, Math.round(res.score * Q.marks)));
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
