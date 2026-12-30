// #/papers: the paper portal. #/papers lists three timed practice papers for every subject, then the exam boards' own
// past papers. #/papers/<bank>/<a|b|c> is one paper: a cover sheet, the sitting (countdown, question map, flags), then
// marking against the scheme and the result by topic. The marks feed the exam plan like any other practice.
import { distance } from "./distance.js";
import { glassSquare, glassCss } from "../game/glass-badges.js";
import { BANKS } from "../exam-bank/index.js";
import { parseBank } from "../exam-bank/parse.js";
import { figureHtml } from "../exam-bank/figures.js";
import { buildPaper, paperMarks, paperMinutes, LETTERS } from "../exam-bank/mock.js";
import { SUBJECTS } from "../exam-bank/subjects.js";
import { loadSitting, saveSitting, saveMark } from "../data/examq-store.js";
import { PHOTO_MARK_LIVE } from "../ai/flags.js";
import { BOARDS } from "./papers-view.js";
import { SITE_COLOUR } from "./subjects-views.js";
import { esc } from "../core/text.js";

const css = () => ["../styles/course.css", "examq.css", "mock.css"].map((f) => `<link rel="stylesheet" href="${new URL(f, import.meta.url).pathname}">`).join("");
const tint = (bankId) => `--site:#${SITE_COLOUR[SUBJECTS.find((s) => s.bank === bankId)?.course] || "4641ff"}`;
const level = (b) => (b.level === "GCSE" ? "GCSE" : "A level");
const title = (b, letter) => `${level(b)} ${b.subject}: practice paper ${letter.toUpperCase()}`;
const clock = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const number = (i) => `<h2 class="xq-num"><span>${Math.floor((i + 1) / 10)}</span><span>${(i + 1) % 10}</span><em class="sr-only">Question ${i + 1}</em></h2>`;
const marksOf = (n) => `${n} mark${n === 1 ? "" : "s"}`;
const got = (sitting, q) => (sitting.points?.[q.id] || []).filter(Boolean).length;

export async function renderMock(view, bankId, letter, store) {
  const bank = BANKS.find((b) => b.id === bankId);
  if (!bank || !LETTERS.includes(letter)) return portal(view, store);
  const paper = buildPaper(parseBank((await bank.load()).default), letter), total = paperMarks(paper), minutes = paperMinutes(total);
  const id = `${bank.id}-${letter}`;
  let sitting = await loadSitting(store, id);
  const save = () => saveSitting(store, id, sitting);
  const root = (html) => { view.innerHTML = `${css()}<section class="xq xm" style="${tint(bank.id)}"><h1 class="sr-only">${esc(title(bank, letter))}</h1>${html}</section>`; scrollTo(0, 0); return view.querySelector(".xm"); };
  const full = (on) => document.documentElement.classList.toggle("xq-full", on);
  const begin = () => { sitting = { phase: "sitting", answers: {}, flags: [], at: 0, ends: Date.now() + minutes * 60_000 }; save(); sit(); };

  function cover() {
    full(false);
    const done = sitting?.phase === "done";
    const el = root(`<p class="xq-back"><a href="#/papers">All papers</a></p>
      <div class="xm-cover"><p class="xm-board">Gradify practice paper · AQA-style ${esc(level(bank))} ${esc(bank.subject)}</p><h1>Paper ${letter.toUpperCase()}</h1>
        <dl><div><dt>Time</dt><dd>${minutes} min</dd></div><div><dt>Marks</dt><dd>${total}</dd></div><div><dt>Questions</dt><dd>${paper.length}</dd></div></dl>
        <h2>Instructions</h2><ul><li>Answer all questions.</li><li>The marks for each question are shown beside it.</li><li>Type your answers here, or print the paper and write on it.</li><li>You mark it afterwards against the mark scheme.</li></ul>
        <p class="xm-note">Written by Gradify and AI-checked, not yet reviewed by a teacher. It is not an AQA paper.</p></div>
      <div class="xm-actions">${done ? `<button type="button" class="xf-btn main" data-do="result">See your result</button><button type="button" class="xf-btn" data-do="begin">Sit it again</button>` : `<button type="button" class="xf-btn main" data-do="begin">Start the paper</button>`}<button type="button" class="xf-btn" data-do="print">Print</button></div>
      <div class="xm-print" aria-hidden="true">${paper.map(({ q }, i) => `<div>${number(i)}<p>${esc(q.q)} <b>[${marksOf(q.marks)}]</b></p>${figureHtml(q.figure)}${"<i></i>".repeat(Math.min(10, q.marks * 2))}</div>`).join("")}</div>`);
    el.querySelector('[data-do="begin"]').addEventListener("click", begin);
    el.querySelector('[data-do="print"]').addEventListener("click", () => window.print());
    el.querySelector('[data-do="result"]')?.addEventListener("click", result);
  }

  function sit() {
    full(true);
    const el = root(`<header class="xm-top"><button type="button" class="xm-time" data-do="time" aria-label="Time left: tap to hide or show"></button><button type="button" class="xm-mapbtn" data-do="map" aria-expanded="false"></button><a class="xf-x" href="#/papers" aria-label="Leave the paper: your answers are kept">×</a></header>
      <div class="xm-bar"><i></i></div><p class="xm-up" role="status" hidden>Time is up. Finish now, or carry on and note how much longer you needed.</p>
      <nav class="xm-map" aria-label="Questions" hidden></nav><div class="xm-q"></div>
      <footer class="xf-foot"><button type="button" class="xf-btn" data-do="back">Back</button><button type="button" class="xf-btn" data-do="flag"></button><button type="button" class="xf-btn main" data-do="next"></button></footer>`);
    const map = el.querySelector(".xm-map"), mapBtn = el.querySelector(".xm-mapbtn"), body = el.querySelector(".xm-q");
    const toggleMap = (open) => { map.hidden = !open; body.hidden = open; el.querySelector(".xf-foot").hidden = open; mapBtn.setAttribute("aria-expanded", String(open)); };
    const tick = () => {
      if (!el.isConnected) return clearInterval(timer);
      const left = sitting.ends - Date.now();
      const time = el.querySelector(".xm-time");
      time.textContent = sitting.hideTime ? "Show time" : clock(left);
      time.classList.toggle("low", left < 5 * 60_000);
      el.querySelector(".xm-up").hidden = left > 0;
    };
    function show() {
      const i = sitting.at, { q } = paper[i], answered = paper.filter((x) => sitting.answers[x.q.id]?.trim()).length;
      body.innerHTML = `<article>${number(i)}<span class="xm-marks">${marksOf(q.marks)}</span><p class="xm-text">${esc(q.q)}</p>${figureHtml(q.figure)}
        <div class="xm-hint"><ol aria-live="polite">${q.steps.slice(0, sitting.hints?.[q.id] || 0).map((s) => `<li>${esc(s)}</li>`).join("")}</ol>${(sitting.hints?.[q.id] || 0) < q.steps.length ? `<button type="button" data-do="hint">${sitting.hints?.[q.id] ? "Another hint" : "Hint"}</button>` : ""}</div>
        <label><span class="sr-only">Your answer to question ${i + 1}</span><textarea class="xm-answer" rows="${Math.min(12, q.marks * 2 + 2)}">${esc(sitting.answers[q.id] || "")}</textarea></label></article>`;
      body.querySelector("textarea").addEventListener("input", (e) => { sitting.answers[q.id] = e.target.value; save(); });
      mapBtn.textContent = `Question ${i + 1} of ${paper.length}`;
      el.querySelector(".xm-bar i").style.width = `${(answered / paper.length) * 100}%`;
      el.querySelector('[data-do="back"]').disabled = !i;
      el.querySelector('[data-do="flag"]').textContent = sitting.flags.includes(q.id) ? "Unflag" : "Flag";
      el.querySelector('[data-do="next"]').textContent = i === paper.length - 1 ? "Finish" : "Next";
      map.innerHTML = `<ol>${paper.map((x, n) => `<li><button type="button" data-n="${n}" class="${sitting.answers[x.q.id]?.trim() ? "done" : ""}${sitting.flags.includes(x.q.id) ? " flag" : ""}" ${n === i ? 'aria-current="step"' : ""}>${n + 1}</button></li>`).join("")}</ol>
        <p><span class="k done"></span>Answered <span class="k flag"></span>Flagged</p><p>${answered} of ${paper.length} answered.</p><button type="button" class="xf-btn main" data-do="finish">Finish and mark</button>`;
    }
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.n) { sitting.at = Number(b.dataset.n); toggleMap(false); }
      else if (b.dataset.do === "map") return toggleMap(map.hidden);
      else if (b.dataset.do === "time") { sitting.hideTime = !sitting.hideTime; save(); return tick(); }
      else if (b.dataset.do === "back") sitting.at--;
      else if (b.dataset.do === "next" && sitting.at < paper.length - 1) sitting.at++;
      else if (b.dataset.do === "next") { show(); return toggleMap(true); }
      else if (b.dataset.do === "hint") { const q = paper[sitting.at].q.id; sitting.hints = { ...sitting.hints, [q]: (sitting.hints?.[q] || 0) + 1 }; }
      else if (b.dataset.do === "flag") { const q = paper[sitting.at].q.id; sitting.flags = sitting.flags.includes(q) ? sitting.flags.filter((x) => x !== q) : [...sitting.flags, q]; }
      else if (b.dataset.do === "finish") { sitting.phase = "marking"; sitting.at = 0; sitting.points = {}; sitting.used = Math.round((Date.now() - (sitting.ends - minutes * 60_000)) / 60_000); save(); return mark(); }
      else return;
      save(); show(); if (b.dataset.do !== "hint") scrollTo(0, 0);
    });
    const timer = setInterval(tick, 1000);
    show(); tick();
  }

  function mark() {
    full(true);
    const i = sitting.at, { q } = paper[i], last = i === paper.length - 1, ticked = sitting.points[q.id] || [];
    const el = root(`<header class="xm-top"><b>Mark question ${i + 1} of ${paper.length}</b><a class="xf-x" href="#/papers" aria-label="Leave: your marking is kept">×</a></header>
      <article>${number(i)}<span class="xm-marks">${marksOf(q.marks)}</span><p class="xm-text">${esc(q.q)}</p>${figureHtml(q.figure)}
      <h3>Your answer</h3><p class="xm-yours">${esc(sitting.answers[q.id]?.trim() || "Nothing typed.")}</p>
      <h3>Mark scheme: tick what you got</h3><ul class="xm-points">${q.points.map((p, n) => `<li><label><input type="checkbox" data-pt="${n}" ${ticked[n] ? "checked" : ""}><span>${esc(p)}</span></label></li>`).join("")}</ul>
      <p class="xm-model"><b>Model answer</b> ${esc(q.model)}</p>
      ${PHOTO_MARK_LIVE && sitting.answers[q.id]?.trim() ? `<button type="button" class="xf-btn" data-do="ai">Mark it with Gradify AI · Ultra</button><p class="xm-ai" aria-live="polite"></p>` : ""}</article>
      <footer class="xf-foot"><button type="button" class="xf-btn" data-do="back" ${i ? "" : "disabled"}>Back</button><button type="button" class="xf-btn main" data-do="next">${last ? "See your result" : "Next"}</button></footer>`);
    const keep = () => { sitting.points[q.id] = [...el.querySelectorAll("[data-pt]")].map((x) => x.checked); save(); };
    el.querySelectorAll("[data-pt]").forEach((x) => x.addEventListener("change", keep));
    el.querySelector('[data-do="back"]').addEventListener("click", () => { keep(); sitting.at--; mark(); });
    el.querySelector('[data-do="next"]').addEventListener("click", async (e) => {
      keep();
      if (!last) { sitting.at++; save(); return mark(); }
      e.currentTarget.disabled = true;
      sitting.phase = "done"; save(); result();
      for (const x of paper) await saveMark(store, bank.id, x.q.id, got(sitting, x.q));
    });
    el.querySelector('[data-do="ai"]')?.addEventListener("click", async (e) => {
      const btn = e.currentTarget, out = el.querySelector(".xm-ai");
      btn.disabled = true; out.textContent = "Gradify AI is reading and marking your answer…";
      try {
        const [{ markPhoto }, { CloudStore }] = await Promise.all([import("../ai/photomark.js"), import("../data/store.js")]);
        const { result: r } = await markPhoto(await CloudStore.create(), { question: q.q, scheme: q.points.map((point) => ({ point, marks: 1 })), subject: bank.subject, images: [], answerText: sitting.answers[q.id].trim() });
        el.querySelectorAll("[data-pt]").forEach((x, n) => { x.checked = r.points[n]?.verdict === "met"; });
        keep(); out.textContent = r.feedback;
      } catch (err) { out.textContent = err.message; btn.disabled = false; }
    });
  }

  function result() {
    full(false);
    const have = paper.reduce((a, x) => a + got(sitting, x.q), 0), pct = Math.round((have / total) * 100);
    const topics = [...new Set(paper.map((x) => x.ref))].map((ref) => {
      const qs = paper.filter((x) => x.ref === ref), of = paperMarks(qs);
      return { ref, title: qs[0].topic, of, have: qs.reduce((a, x) => a + got(sitting, x.q), 0) };
    }).sort((a, b) => a.have / a.of - b.have / b.of);
    const el = root(`<p class="xq-back"><a href="#/papers">All papers</a></p>
      <div class="xm-result dist-host">${distance("glass")}${glassCss()}<div class="xm-score" role="img" aria-label="${pct}%">${glassSquare(100, pct >= 70 ? "green" : pct >= 40 ? "amber" : "pink", "count", `${pct}%`)}</div><h1>${have} of ${total} marks</h1><p>${esc(title(bank, letter))}${sitting.used ? ` · ${sitting.used} min of ${minutes}` : ""}</p></div>
      <h2>By topic, weakest first</h2><ul class="xm-topics">${topics.map((t) => `<li><a href="#/examq/${bank.id}/${esc(t.ref)}"><span><b>${esc(t.title)}</b><em>${t.have}/${t.of}</em></span><span class="xq-bar" role="img" aria-label="${t.have} of ${t.of} marks"><i style="--p:${Math.round((t.have / t.of) * 100)}%"></i></span></a></li>`).join("")}</ul>
      <h2>Why each answer is the answer</h2>
      ${paper.map(({ q }, i) => { const ticked = sitting.points?.[q.id] || [], n = got(sitting, q), used = sitting.hints?.[q.id]; return `<details class="xm-why" ${n < q.marks ? "open" : ""}><summary><b>Question ${i + 1}</b><span class="${n >= q.marks ? "full" : ""}">${n}/${marksOf(q.marks)}${used ? " · hint used" : ""}</span></summary>
        <p class="xm-text">${esc(q.q)}</p>${figureHtml(q.figure)}
        <h3>Your answer</h3><p class="xm-yours">${esc(sitting.answers[q.id]?.trim() || "Nothing typed.")}</p>
        <h3>The marks</h3><ul class="xm-got">${q.points.map((x, k) => `<li class="${ticked[k] ? "yes" : "no"}"><span class="sr-only">${ticked[k] ? "Got: " : "Missed: "}</span>${esc(x)}</li>`).join("")}</ul>
        <p class="xm-model"><b>Answer</b> ${esc(q.model)}</p>
        ${q.why ? `<p class="xm-reason"><b>Why</b> ${esc(q.why)}</p>` : `<p class="xm-reason"><b>How to get there</b> ${esc(q.steps.join(" "))}</p>`}</details>`; }).join("")}
      <div class="xm-actions"><a class="xf-btn main" href="#/examq/${bank.id}/${esc(topics[0].ref)}">Practise ${esc(topics[0].title)}</a><button type="button" class="xf-btn" data-do="review">Review the marking</button><button type="button" class="xf-btn" data-do="begin">Sit it again</button></div>`);
    el.querySelector('[data-do="review"]').addEventListener("click", () => { sitting.phase = "marking"; sitting.at = 0; save(); mark(); });
    el.querySelector('[data-do="begin"]').addEventListener("click", begin);
  }

  if (sitting?.phase === "sitting") sit();
  else if (sitting?.phase === "marking") mark();
  else cover();
}

async function portal(view, store) {
  const state = async (id) => {
    const s = await loadSitting(store, id);
    if (!s) return "Start";
    if (s.phase !== "done") return "Carry on";
    return `${Object.values(s.points || {}).flat().filter(Boolean).length} marks`;
  };
  const card = async (b) => `<li class="xm-subject" style="${tint(b.id)}"><h3>${esc(b.subject)}</h3><p>${(await Promise.all(LETTERS.map(async (x) => { const s = await state(`${b.id}-${x}`); return `<a href="#/papers/${b.id}/${x}" class="${s === "Start" ? "" : "on"}"><b>Paper ${x.toUpperCase()}</b><span>${s}</span></a>`; }))).join("")}</p></li>`;
  const groups = await Promise.all(["GCSE", "A-level"].map(async (l) => `<h2 data-level="${l === "GCSE" ? "GCSE" : "A level"}">${l === "GCSE" ? "GCSE" : "A level"}</h2><ul class="xm-grid">${(await Promise.all(BANKS.filter((b) => b.level === l).map(card))).join("")}</ul>`));
  view.innerHTML = `${css()}<section class="xq xm"><header class="xm-hero dist-host">${distance("papers")}<p aria-hidden="true">${["666666", "8c27ca", "69bbff", "6aa84f", "ffc002"].map((c, i) => `<i style="--c:#${c};--i:${i}"></i>`).join("")}<i class="top"></i></p><h1>Exam papers</h1><span>Timed practice papers with mark schemes for every GCSE and A level subject. Written by Gradify and AI-checked.</span><nav aria-label="Level"><a href="#/papers" data-to="GCSE">GCSE</a><a href="#/papers" data-to="A level">A level</a></nav></header>
    ${groups.join("")}
    <h2>Past papers from the exam boards</h2><p>These open the board's own website.</p><ul class="xm-boards">${BOARDS.map(([name, what, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer"><b>${esc(name)}</b><span>${esc(what)}</span></a></li>`).join("")}</ul></section>`;
  view.querySelectorAll("[data-to]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); view.querySelector(`h2[data-level="${a.dataset.to}"]`)?.scrollIntoView({ behavior: "smooth" }); }));
}
