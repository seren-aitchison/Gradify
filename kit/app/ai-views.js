import { printHtml } from "../native/bridge.js";
// Gradify AI study tools in the app (kit/ai/tools.js, kit/ai/voice.js):
//   #/ai                the tools: summariser, exam predictor and plan, practice exam, revision podcast, notes assistant,
//                       "what's missing from my notes", and the free voice quiz
//   #/ai/<tool>         one tool: paste or record material, run it, use the result
// The six AI tools run through Gradify AI (sign-in, allowances and the owner's switch apply: until it's switched on
// they say so and nothing else changes). The voice quiz and lecture recording use the browser's own speech and are
// free. Nothing here is sent anywhere except the material the learner chose to run.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { upgradeLink } from "../data/functions.js";
import { parseBoundaries, gradeFor, minutesFor, clock } from "../ai/grades.js";
import { cardsFrom, resultMarkdown, cardsTsv, actionsFor, TOOLS, summarise, predict, makeExam, podcast, rewrite, gaps, markExam, examHtml, notesMarkdown, planIcs, speechTurns } from "../ai/tools.js";
import { EXPLAIN_BACK_LIVE } from "../ai/explainback-flag.js";
import { canListen, canSpeak, Podcast, LectureRecorder, VoiceQuiz, stopSpeaking } from "../ai/voice.js";

const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const head = (title, sub, back = "#/ai") => `<header class="sup-head"><a class="sup-back" href="${back}" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("sparkles")}${esc(title)}</span>${sub ? `<p class="sub">${sub}</p>` : ""}</header>`;
const field = (id, label, extra = "") => `<label class="field" for="${id}"><span>${label}</span>${extra}</label>`;
const area = (id, label, rows = 10, ph = "") => `<div class="field">${field(id, label)}<textarea id="${id}" rows="${rows}" placeholder="${esc(ph)}" style="width:100%"></textarea></div>`;
const sel = (id, label, opts) => `<div class="field">${field(id, label)}<select id="${id}">${opts.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("")}</select></div>`;
const download = (name, text, type) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
const list = (items) => items?.length ? `<ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";

const RESULT = {
  summarise: (r) => `<h3>${esc(r.title)}</h3><p>${esc(r.summary)}</p><h4>Key points</h4>${list(r.key_points)}${(r.sections ?? []).map((s) => `<h4>${esc(s.heading)}</h4>${list(s.bullets)}`).join("")}${r.key_terms?.length ? `<h4>Key terms</h4><dl>${r.key_terms.map((t) => `<dt><b>${esc(t.term)}</b></dt><dd>${esc(t.meaning)}</dd>`).join("")}</dl>` : ""}${r.check_yourself?.length ? `<h4>Check yourself</h4>${list(r.check_yourself)}` : ""}${r.unclear?.length ? `<h4>Check these</h4>${list(r.unclear)}` : ""}<p>${btn("Download as Markdown", 'data-act="md"')}</p>`,
  predict: (r) => `<p><b>${esc(r.exam)}</b></p><p class="sub">${esc(r.caveat)}</p><h4>Likely topics</h4><table><thead><tr><th>Topic</th><th>Share</th><th>Likelihood</th><th>Why</th></tr></thead><tbody>${r.topics.map((t) => `<tr><td>${esc(t.name)}</td><td>${t.weight}%</td><td>${esc(t.likelihood)}</td><td>${esc(t.evidence)}${t.question_types.length ? `<br><small>${esc(t.question_types.join(", "))}</small>` : ""}</td></tr>`).join("")}</tbody></table><h4>Your plan</h4>${r.weeks.map((w) => `<h5>Week ${w.week}: ${esc(w.focus)}</h5>${list(w.tasks)}`).join("")}<p>${btn("Add the plan to my calendar (.ics)", 'data-act="ics"')}</p>`,
  podcast: (r) => `<h3>${esc(r.title)}</h3><p class="sub">${r.words} words · two voices</p><p>${canSpeak() ? `${btn("Play", 'data-act="play"', true)} ${btn("Pause", 'data-act="pause"')} ${btn("Back", 'data-act="back"')} ${btn("Skip", 'data-act="skip"')} ${sel("pod-rate", "Speed", [["0.9", "Slower"], ["1", "Normal"], ["1.2", "Faster"], ["1.4", "Fast"]])}` : "<i>This browser can't read aloud, so here's the script.</i>"}</p><div id="pod-now" aria-live="polite" class="sub"></div><details><summary>Script</summary>${r.turns.map((t) => `<p><b>${t.speaker === "B" ? "B" : "A"}:</b> ${esc(t.text)}</p>`).join("")}</details>${list(r.recap)}`,
  rewrite: (r) => `<div class="panel glass"><pre style="white-space:pre-wrap;font:inherit">${esc(r.text)}</pre></div>${r.changes.length ? `<h4>What changed</h4>${list(r.changes)}` : ""}${r.flagged.length ? `<h4>Left as it was</h4>${list(r.flagged)}` : ""}<p>${btn("Copy", 'data-act="copy"')}</p>`,
  gaps: (r) => `${r.missing.length ? `<h4>Not in your notes</h4>${list(r.missing)}` : ""}${r.thin.length ? `<h4>Only touched on</h4><ul>${r.thin.map((t) => `<li><b>${esc(t.point)}</b>: ${esc(t.what_is_missing)}</li>`).join("")}</ul>` : ""}${r.next_steps.length ? `<h4>Do next</h4><ol>${r.next_steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>` : ""}${r.covered.length ? `<details><summary>Covered well (${r.covered.length})</summary>${list(r.covered)}</details>` : ""}`,
};

const FORMS = {
  summarise: () => `${sel("kind", "What is it?", [["lecture", "A lecture"], ["video", "A video"], ["article", "An article"], ["document", "A document"]])}${area("text", "Paste the transcript or text", 12, "Paste it here, or record a lecture below")}${sel("length", "How much detail?", [["full", "Thorough"], ["short", "Brief"]])}${canListen() ? `<p>${btn("Record a lecture", 'data-act="rec"')} ${btn("Stop", 'data-act="stoprec"')}<span id="rec-state" class="sub" aria-live="polite"></span></p><p class="sub">Recording turns speech into text in your browser. Nothing is uploaded until you press the button below.</p>` : '<p class="sub">Your browser can\'t record speech here, but you can paste a transcript.</p>'}`,
  predict: () => `<div class="field">${field("exam", "Which exam?")}<input id="exam" placeholder="e.g. AQA A level Chemistry Paper 1"></div><div class="field">${field("examDate", "Exam date")}<input id="examDate" type="date"></div>${sel("weeks", "Weeks to revise", [4, 2, 3, 6, 8, 12].map((n) => [n, `${n} weeks`]))}${area("text", "Paste your syllabus, past papers, slides or notes", 12)}`,
  exam: () => `${sel("style", "Question types", [["mixed", "A mix"], ["mcq", "Multiple choice"], ["short", "Short answer"], ["extended", "Extended answer"]])}${sel("count", "Questions", [10, 5, 15, 20].map((n) => [n, `${n} questions`]))}${area("text", "Paste your notes", 12)}`,
  podcast: () => `${sel("minutes", "Length", [5, 3, 8, 12].map((n) => [n, `About ${n} minutes`]))}${area("text", "Paste your notes", 12)}`,
  rewrite: () => `${sel("action", "What should it do?", [["simplify", "Simplify"], ["expand", "Expand"], ["shorten", "Shorten"], ["fix", "Fix spelling and grammar"], ["structure", "Add structure"], ["custom", "Something else…"]])}<div class="field" id="instr" hidden>${field("instruction", "Your instruction")}<input id="instruction"></div>${area("text", "Paste your notes", 12)}`,
  gaps: () => `${area("syllabus", "Your syllabus or topic list", 8)}${area("text", "Your notes", 10)}`,
};
const LABEL = { summarise: "Summarise", predict: "Predict and plan", exam: "Make the exam", podcast: "Make the podcast", rewrite: "Rewrite", gaps: "Check my notes" };
const RUN = { summarise, predict, exam: makeExam, podcast, rewrite, gaps };

export async function renderAiTools(view, c, arg) {
  if (arg === "voice") return renderVoice(view, c);
  const tool = TOOLS.find((t) => t.mode === arg);
  if (!tool) return renderHub(view);
  view.innerHTML = `<section class="sup ai-tool" aria-labelledby="ai-h">${head(tool.name, esc(tool.blurb))}<form id="ai-form" class="panel glass">${FORMS[tool.mode]()}<p>${btn(LABEL[tool.mode], 'type="submit"', true)}</p></form><div id="ai-status" aria-live="polite" class="sub"></div><div id="ai-out" class="panel glass" hidden></div></section>`;
  const $ = (s) => view.querySelector(s), val = (id) => view.querySelector(`#${id}`)?.value ?? "";
  let result = null, pod = null, recorder = null;
  $("#action")?.addEventListener("change", (e) => { $("#instr").hidden = e.target.value !== "custom"; });
  view.addEventListener("click", (e) => {
    const act = e.target.closest("[data-act]")?.dataset.act; if (!act) return;
    if (act === "rec") { try { recorder = new LectureRecorder({ onText: (t) => { $("#text").value = t; $("#rec-state").textContent = ` Recording… ${t.split(/\s+/).length} words`; }, onError: (m) => { $("#rec-state").textContent = ` ${m}`; } }); recorder.start(); $("#kind").value = "lecture"; } catch (err) { $("#rec-state").textContent = ` ${err.message}`; } }
    if (act === "stoprec") { if (recorder) { $("#text").value = recorder.stop(); $("#rec-state").textContent = " Stopped. Press Summarise when you're ready."; } }
    if (act === "keep-cards" || act === "keep-notes") return keep(act, tool, result, c, $("#keep-msg"));
    if (act === "x-md") download(`${slug(result?.title || tool.name)}.md`, resultMarkdown(tool.mode, result), "text/markdown");
    if (act === "x-anki") download(`${slug(result?.title || tool.name)}-flashcards.tsv`, cardsTsv(cardsFrom(tool.mode, result)), "text/tab-separated-values");
    if (act === "x-print") { printHtml(`<!doctype html><title>${esc(result?.title || tool.name)}</title><body style="font:16px/1.5 system-ui;max-width:720px;margin:24px auto"><pre style="white-space:pre-wrap;font:inherit">${esc(resultMarkdown(tool.mode, result))}</pre>`, { title: result?.title || tool.name }); }
    if (act === "md") download("notes.md", notesMarkdown(result), "text/markdown");
    if (act === "ics") download("study-plan.ics", planIcs(result), "text/calendar");
    if (act === "copy") navigator.clipboard?.writeText(result.text);
    if (act === "play") { pod ??= new Podcast(speechTurns(result.turns), { rate: Number(val("pod-rate")) || 1, onTurn: (i, t) => { $("#pod-now").textContent = `${t.speaker === "B" ? "B" : "A"}: ${t.text}`; }, onEnd: () => { $("#pod-now").textContent = "The end."; } }); pod.play(); }
    if (act === "pause") pod?.pause(); if (act === "skip") pod?.skip(1); if (act === "back") pod?.skip(-1);
  });
  view.addEventListener("change", (e) => { if (e.target.id === "pod-rate") pod?.setRate(Number(e.target.value) || 1); });
  $("#ai-form").addEventListener("submit", async (e) => {
    e.preventDefault(); recorder?.stop(); stopSpeaking(); pod = null;
    const payload = { site: c.site || undefined, text: val("text") };
    for (const id of ["kind", "length", "exam", "examDate", "weeks", "style", "count", "minutes", "action", "instruction", "syllabus"]) if (view.querySelector(`#${id}`)) payload[id] = val(id);
    $("#ai-status").innerHTML = `<span class="t-shimmer" data-text="Working on it… long material can take a minute.">Working on it… long material can take a minute.</span>`; $("#ai-out").hidden = true;
    import("../ui/orb.js").then((m) => { if (/^Working/.test($("#ai-status")?.textContent || "")) m.orb($("#ai-status"), { state: "working", size: 64 }); }).catch(() => {});
    try {
      const out = await RUN[tool.mode](c.store, payload);
      result = out.result; $("#ai-status").textContent = out.usage?.allowance ? `${out.usage.used} of ${out.usage.allowance} AI study tool uses this month.` : "";
      $("#ai-out").hidden = false;
      if (tool.mode === "exam") drawExam($("#ai-out"), result); else $("#ai-out").innerHTML = RESULT[tool.mode](result);
      $("#ai-out").insertAdjacentHTML("beforeend", keepBar(tool.mode, result));
    } catch (err) {
      $("#ai-status").innerHTML = `${esc(err.message)}${upgradeLink(err)}`;
    }
  });
}

const slug = (s) => String(s ?? "notes").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "notes";
/** the row under every result: keep it in Gradify, or take it away */
function keepBar(mode, r) {
  const a = actionsFor(mode, r);
  return `<div class="panel glass ai-keep"><b>Keep this</b><p>${a.cards ? btn(`Save ${a.cards} flashcards`, 'data-act="keep-cards"', true) : ""} ${a.notes ? btn("Save as notes", 'data-act="keep-notes"') : ""}</p><p class="sub">Take it with you: ${btn("Markdown", 'data-act="x-md"')} ${a.cards ? btn("Anki / Quizlet file", 'data-act="x-anki"') : ""} ${btn("Print or PDF", 'data-act="x-print"')}</p><p id="keep-msg" class="sub" aria-live="polite"></p></div>`;
}
async function keep(act, tool, result, c, msg) {
  try {
    const title = String(result?.title || result?.exam || tool.name).slice(0, 80), cards = act === "keep-cards" ? cardsFrom(tool.mode, result) : [];
    const doc = await c.store.addDocument({ title, site: c.site || null, file_name: null, pages: null, text: act === "keep-notes" ? resultMarkdown(tool.mode, result) : "" });
    if (cards.length) await c.store.addCards(cards.map((k) => ({ document_id: doc.id, front: k.front, back: k.back, topic: k.topic, edited: true })));
    msg.innerHTML = cards.length ? `Saved ${cards.length} flashcards to <b>${esc(title)}</b>. <a href="#/library">Open your library</a>` : `Saved as <b>${esc(title)}</b>. <a href="#/library">Open your library</a>`;
  } catch { msg.textContent = "Couldn't save that. Try again, or download it instead."; }
}

function renderHub(view) {
  view.innerHTML = `<section class="sup ai-hub" aria-labelledby="ai-h">${head("Gradify AI study tools", "Turn what you have (lectures, slides, notes, past papers) into things you can revise from. Everything answers from your material, not from memory.", "#/cards")}<div class="grid">${TOOLS.map((t) => `<a class="panel glass" href="#/ai/${t.mode}"><h3>${esc(t.name)}</h3><p class="sub">${esc(t.blurb)}</p></a>`).join("")}${EXPLAIN_BACK_LIVE ? `<a class="panel glass" href="#/explain"><h3>Explain it back</h3><p class="sub">Say a lesson from memory and see which points you covered. Part of Gradify Ultra.</p></a>` : ""}<a class="panel glass" href="#/mark"><h3>Mark my answer</h3><p class="sub">Type, handwrite or photograph an answer and check it against the mark scheme, point by point.</p></a><a class="panel glass" href="#/ai/voice"><h3>Voice quiz</h3><p class="sub">Have your flashcards read to you, answer out loud and hear the right answer. Free, and runs in your browser.</p></a></div></section>`;
  import("../ui/orb.js").then((m) => { const h = view.querySelector(".ai-hub h1"); if (h && !view.querySelector(".ai-hub .g-orb")) m.orb(h.parentElement, { state: "breathing", size: 64 }); }).catch(() => {});
}

function drawExam(out, exam) {
  const answers = {}; let lastGot = null, timer = null;
  out.innerHTML = `<h3>${esc(exam.title)}</h3><p class="sub">${exam.questions.length} questions · ${exam.totalMarks} marks</p><p class="ex-time"><label><input type="checkbox" id="ex-timed"> Time it: ${minutesFor(exam.totalMarks)} minutes (about a mark a minute)</label> <b id="ex-clock" aria-live="off"></b></p><ol>${exam.questions.map((q, i) => `<li><p><b>${esc(q.question)}</b> <small>[${q.marks}]</small></p>${q.options?.length ? q.options.map((o) => `<label style="display:block"><input type="radio" name="q${i}" value="${esc(o)}"> ${esc(o)}</label>`).join("") : `<textarea rows="${q.kind === "extended" ? 6 : 3}" style="width:100%" data-w="${i}" placeholder="Write your answer"></textarea>`}<div class="mark" data-m="${i}" hidden></div></li>`).join("")}</ol><p>${btn("Check my answers", 'data-act="check"', true)} ${btn("Print the test", 'data-act="print"')} ${btn("Print with mark scheme", 'data-act="printms"')}</p><div id="score" aria-live="polite"></div><details class="ex-grade"><summary>Turn my marks into a grade</summary><p class="sub">Paste your exam board's grade boundaries for the paper you're practising, e.g. <code>9: 168, 8: 150, 7: 132</code>, and what the real paper is out of. Gradify doesn't guess boundaries: they change every year.</p><label>Boundaries <input id="ex-bounds" placeholder="9: 168, 8: 150, 7: 132, 6: 114, 5: 96, 4: 78"></label> <label>Real paper marks <input id="ex-total" type="number" min="1" value="" style="width:5em"></label><div id="ex-grade" aria-live="polite"></div></details>`;
  const pr = (ms) => { printHtml(`<!doctype html><title>${esc(exam.title)}</title><body style="font:15px system-ui;max-width:720px;margin:24px auto">${examHtml(exam, { markScheme: ms })}`, { title: exam.title }); };
  const showGrade = () => {
    const box = out.querySelector("#ex-grade"); if (!box || lastGot == null) return;
    const b = parseBoundaries(out.querySelector("#ex-bounds").value), g = gradeFor(b, lastGot, { total: Number(out.querySelector("#ex-total").value) || 0, of: exam.totalMarks });
    box.innerHTML = !b.length ? "" : `<p><b>Likely grade: ${esc(g.grade)}</b>${g.next ? ` · ${g.next.marks} more mark${g.next.marks === 1 ? "" : "s"} for a ${esc(g.next.grade)}` : " · top grade"}${g.scaled ? `<br><small>Boundaries scaled from a ${esc(out.querySelector("#ex-total").value)}-mark paper to this ${exam.totalMarks}-mark mock.</small>` : ""}</p><p class="sub">A guide only: a mock isn't a real paper and you marked it yourself.</p>`;
  };
  out.addEventListener("input", (ev) => { if (ev.target.id === "ex-bounds" || ev.target.id === "ex-total") showGrade(); });
  // the optional timer: counts down, and checks the answers when it reaches zero
  out.addEventListener("change", (ev) => {
    if (ev.target.id !== "ex-timed") return;
    clearInterval(timer); const el = out.querySelector("#ex-clock"); if (!ev.target.checked) { el.textContent = ""; return; }
    const end = Date.now() + minutesFor(exam.totalMarks) * 60000;
    timer = setInterval(() => { const left = (end - Date.now()) / 1000; el.textContent = clock(left); el.classList.toggle("low", left < 300);
      if (left <= 0) { clearInterval(timer); el.textContent = "Time's up"; out.querySelector('[data-act="check"]')?.click(); } }, 500);
  });
  out.addEventListener("click", (e) => {
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (act === "print") pr(false); if (act === "printms") pr(true);
    if (act === "check") {
      clearInterval(timer);
      exam.questions.forEach((q, i) => { if (q.kind === "multiple_choice") answers[i] = out.querySelector(`input[name=q${i}]:checked`)?.value ?? ""; });
      // free-text answers are marked by the learner against the mark scheme (never guessed at by the app)
      exam.questions.forEach((q, i) => {
        const box = out.querySelector(`[data-m="${i}"]`); box.hidden = false;
        if (q.kind === "multiple_choice") box.innerHTML = answers[i] && answers[i].toLowerCase() === q.answer.toLowerCase() ? `✓ Correct. ${esc(q.explanation)}` : `✗ The answer is ${esc(q.answer)}. ${esc(q.explanation)}`;
        else if (!box.dataset.set) { box.dataset.set = "1"; box.innerHTML = `<p><b>Mark scheme</b></p>${list(q.mark_scheme)}<label>Marks you'd give yourself (0–${q.marks}): <input type="number" min="0" max="${q.marks}" value="0" data-self="${i}" style="width:4em"></label>`; }
      });
      const tally = () => { exam.questions.forEach((q, i) => { if (q.kind !== "multiple_choice") answers[i] = out.querySelector(`[data-self="${i}"]`)?.value ?? 0; }); const r = markExam(exam, answers); out.querySelector("#score").innerHTML = `<h4>${r.got} / ${r.total} (${r.percent}%)</h4>`; lastGot = r.got; showGrade(); };
      tally(); out.addEventListener("input", (ev) => { if (ev.target.dataset.self != null) tally(); });
    }
  });
}

async function renderVoice(view, c) {
  const cards = (await c.store.listCards?.({}).catch(() => []) ?? []).filter((k) => k.front && k.back).slice(0, 200);
  view.innerHTML = `<section class="sup ai-voice" aria-labelledby="ai-h">${head("Voice quiz", "Your flashcards, out loud. Free: it uses your browser's own speech, so nothing is sent anywhere.")}${!cards.length ? `<p>You don't have any flashcards yet. <a href="#/new">Make some from your notes</a> first.</p>` : !canSpeak() ? "<p>This browser can't read aloud. Try Chrome, Edge or Safari.</p>" : `<div class="panel glass"><p id="vq-q" aria-live="polite">${cards.length} cards ready.</p><p>${btn("Start", 'data-act="start"', true)} ${btn("Stop", 'data-act="stop"')}</p><label class="field"><span>Or type your answer</span><input id="vq-type" placeholder="Type, then press Enter"></label><div id="vq-res" aria-live="polite"></div></div>`}</section>`;
  if (!cards.length || !canSpeak()) return;
  const $ = (s) => view.querySelector(s); let quiz = null, running = false;
  const shuffled = () => [...cards].sort(() => Math.random() - 0.5).slice(0, 10);
  const finish = () => { running = false; const s = quiz.summary(); $("#vq-q").textContent = `Done: ${s.right} right, ${s.partly} partly, out of ${s.asked}.`; };
  const turn = async (typed) => {
    if (!running || quiz.done) return finish();
    $("#vq-q").textContent = quiz.current.front;
    let said = typed;
    if (said == null) { const r = await quiz.ask(); if (!running) return; if (r?.error) { $("#vq-res").textContent = `${r.error} Type your answer instead.`; return; } said = r.said ?? ""; }
    else await (await import("../ai/voice.js")).speak(quiz.current.front).catch(() => {});
    const res = await quiz.answer(said); $("#vq-res").innerHTML = `${res.verdict === "right" ? "✓" : res.verdict === "partly" ? "~" : "✗"} You said: ${esc(said || "(nothing)")}. Answer: ${esc(res.back)}`;
    if (quiz.done) finish(); else turn();
  };
  view.addEventListener("click", (e) => { const a = e.target.closest("[data-act]")?.dataset.act; if (a === "start") { quiz = new VoiceQuiz(shuffled()); running = true; turn(); } if (a === "stop") { running = false; stopSpeaking(); } });
  $("#vq-type")?.addEventListener("keydown", async (e) => { if (e.key === "Enter" && running && quiz) { const v = e.target.value; e.target.value = ""; stopSpeaking(); const res = await quiz.answer(v); $("#vq-res").innerHTML = `${res.verdict === "right" ? "✓" : "✗"} Answer: ${esc(res.back)}`; if (quiz.done) finish(); else turn(); } });
}
