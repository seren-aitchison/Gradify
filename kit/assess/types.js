// Gradify assessment question types. Each type is a handler:
//   label, auto (machine-markable?)
//   parse(body) → type fields                     from the text format (model.js)
//   render(Q, ctx) → html                         the answer area (render.js wraps it in the shell)
//   wire(box, Q, emit, ctx)                       interaction; calls emit(response) when answered
//   restore(box, Q, response)                     show a saved response (exams)
//   mark(Q, response) → { score 0..1, correct, detail, status }
//   feedback(Q, response, result, { reveal }) → html   explanation of the learner's specific answer; with reveal
//                                                 false (a wrong first try in practice) it says why that answer
//                                                 isn't right without giving the right one away
//   paint(box, Q, response, result, { reveal })   marks the answer area; the right answer only with reveal
//   hint(Q, response, result) → text              a nudge for the second try (optional), never the answer
//   answer(Q) → text                              the correct answer, for results pages
// To add a type: add a handler here and a tag in model.js. Nothing else changes.
import { esc, inline } from "../core/text.js";
import { option, splitParts, splitList } from "./model.js";
import { wireAnswerInput } from "./answer-input.js";

const seeded = (seed) => { let s = [...String(seed)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7); return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
// a typed number: commas and spaces ignored; "3.2e-4", "3.2 × 10^-4", "3.2x10-4" and a unicode minus accepted
export function numberOf(v) {
  if (v == null) return null;
  const s = String(v).trim().replace(/[\s,]/g, "").replace(/−/g, "-").replace(/(?:×|x|\*)10\^?\(?(-?\d+)\)?/i, "e$1");
  if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(s)) return null;
  return Number(s);
}
const fmtNum = (n) => (Math.abs(n) >= 1e5 || (Math.abs(n) < 1e-3 && n !== 0) ? n.toExponential(3).replace(/\.?0+e/, "e") : String(+n.toPrecision(6)));
export const shuffle = (a, seed) => { const r = seeded(seed); a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// single choice from options (single best answer, multiple choice, true or false)
const choice = {
  render(Q, ctx) {
    const opts = Q.type === "tf" ? Q.options : shuffle(Q.options, ctx.key);
    return `<div class="aq-opts" role="group" aria-label="Answer options">${opts.map((o) => `<button type="button" data-v="${esc(o.text)}" aria-pressed="false"><span class="aq-ot">${inline(o.text)}</span></button>`).join("")}</div>`;
  },
  wire(box, Q, emit) {
    box.querySelectorAll(".aq-opts button").forEach((b) => b.addEventListener("click", () => {
      box.querySelectorAll(".aq-opts button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      emit(b.dataset.v);
    }));
  },
  restore(box, Q, v) { box.querySelectorAll(".aq-opts button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === v))); },
  mark(Q, v) { const ok = Q.options.some((o) => o.correct && o.text === v); return { score: ok ? 1 : 0, correct: ok }; },
  feedback(Q, v, res, { reveal = true } = {}) {
    const picked = Q.options.find((o) => o.text === v), right = Q.options.find((o) => o.correct);
    return `${!res.correct && picked?.why ? `<p class="aq-optwhy"><b>Why not “${inline(picked.text)}”:</b> ${inline(picked.why)}</p>` : ""}${!res.correct && reveal ? `<p><b>Answer:</b> ${inline(right.text)}</p>` : ""}`;
  },
  paint(box, Q, v, res, { reveal = true } = {}) { box.querySelectorAll(".aq-opts button").forEach((b) => { if (b.dataset.v === v) b.classList.add(res.correct ? "right" : "wrong"); if (reveal && !res.correct && Q.options.some((o) => o.correct && o.text === b.dataset.v)) b.classList.add("right"); }); },
  // the second try: the option already tried is crossed out, and with four or more, one more wrong one goes too
  hint(Q, v) {
    const wrong = Q.options.filter((o) => !o.correct && o.text !== v);
    return Q.options.length >= 4 && wrong.length > 1 ? { text: `It isn't “${wrong[0].text}” either.`, rule: [v, wrong[0].text] } : { text: "One option is ruled out. Have another look at the rest.", rule: [v] };
  },
  answer: (Q) => Q.options.find((o) => o.correct).text,
};

export const TYPES = {
  choice: {
    label: "Multiple choice", auto: true,
    parse(body) {
      const [q, right, ...rest] = splitParts(body);
      const why = rest.length > 3 ? rest.pop() : "";
      if (!q || !right || !rest.length) return null;
      return { type: rest.length >= 4 ? "sba" : "mcq", q, why, options: [option(right, true), ...rest.map((w) => option(w, false))] };
    },
    ...choice,
  },
  tf: {
    label: "True or false", auto: true,
    parse(body) { const [q, ans, why = ""] = splitParts(body); if (!q || !/^(true|false)$/i.test(ans || "")) return null; const t = /^true$/i.test(ans); return { type: "tf", q, why, options: [{ text: "True", correct: t, why: "" }, { text: "False", correct: !t, why: "" }] }; },
    ...choice,
  },
  multi: {
    label: "Choose all that apply", auto: true,
    parse(body) { const [q, r, w, why = ""] = splitParts(body); if (!q || !r || !w) return null; return { type: "multi", q, why, options: [...splitList(r).map((x) => option(x, true)), ...splitList(w).map((x) => option(x, false))] }; },
    render(Q, ctx) { return `<fieldset class="aq-checks"><legend class="sr-only">Choose all that apply</legend>${shuffle(Q.options, ctx.key).map((o, i) => `<label><input type="checkbox" value="${esc(o.text)}" id="${esc(ctx.key)}-o${i}"><span>${inline(o.text)}</span></label>`).join("")}</fieldset><button type="button" class="btn btn-ghost lg btn-sm aq-submit"><span>Check answer</span></button>`; },
    wire(box, Q, emit, ctx) {
      const read = () => [...box.querySelectorAll(".aq-checks input:checked")].map((x) => x.value);
      if (ctx.mode === "exam") box.querySelector(".aq-checks").addEventListener("change", () => emit(read(), { silent: true }));
      box.querySelector(".aq-submit").addEventListener("click", () => emit(read()));
    },
    restore(box, Q, v) { box.querySelectorAll(".aq-checks input").forEach((x) => { x.checked = (v || []).includes(x.value); }); },
    mark(Q, v) {
      const chosen = new Set(v || []), right = Q.options.filter((o) => o.correct);
      const hits = right.filter((o) => chosen.has(o.text)).length, wrong = [...chosen].filter((x) => !right.some((o) => o.text === x)).length;
      return { score: Math.max(0, (hits - wrong) / right.length), correct: hits === right.length && !wrong, detail: `${hits} of ${right.length} correct options${wrong ? `, ${wrong} incorrect chosen` : ""}` };
    },
    hint(Q) { const n = Q.options.filter((o) => o.correct).length; return { text: `${n} of the ${Q.options.length} options apply.` }; },
    feedback(Q, v, res, { reveal = true } = {}) { if (!reveal) return ""; const chosen = new Set(v || []); return `<ul class="aq-optlist">${Q.options.map((o) => `<li class="${o.correct ? "ok" : ""}">${o.correct ? "Applies" : "Doesn't apply"}: ${inline(o.text)}${chosen.has(o.text) ? " <small>(you chose this)</small>" : ""}${o.why ? `<br><small>${inline(o.why)}</small>` : ""}</li>`).join("")}</ul>`; },
    paint(box, Q, v, res, { reveal = true } = {}) { if (!reveal) return; box.querySelectorAll(".aq-checks label").forEach((l) => { const val = l.querySelector("input").value, ok = Q.options.some((o) => o.correct && o.text === val); l.classList.toggle("right", ok); l.classList.toggle("wrong", !ok && l.querySelector("input").checked); }); },
    answer: (Q) => Q.options.filter((o) => o.correct).map((o) => o.text).join("; "),
  },
  order: {
    label: "Put in order", auto: true,
    parse(body) { const [q, s, why = ""] = splitParts(body); const steps = s ? splitList(s) : []; return q && steps.length >= 3 ? { type: "order", q, steps, why } : null; },
    render(Q, ctx) {
      let opts = shuffle(Q.steps, ctx.key); if (opts.every((s, i) => s === Q.steps[i])) opts = [...opts.slice(1), opts[0]];
      return `<p class="aq-hint">Use the move buttons (or Tab then Enter) to reorder.</p><ol class="aq-steps">${opts.map((o) => `<li data-v="${esc(o)}"><span>${inline(o)}</span><button type="button" data-up aria-label="Move up: ${esc(o)}">↑</button><button type="button" data-down aria-label="Move down: ${esc(o)}">↓</button></li>`).join("")}</ol><p class="sr-only aq-moved" aria-live="polite"></p><button type="button" class="btn btn-ghost lg btn-sm aq-submit"><span>Check order</span></button>`;
    },
    wire(box, Q, emit, ctx) {
      const ol = box.querySelector(".aq-steps"), read = () => [...ol.children].map((x) => x.dataset.v);
      ol.addEventListener("click", (e) => {
        const li = e.target.closest("li"); if (!li) return;
        const up = e.target.closest("[data-up]"), down = e.target.closest("[data-down]");
        if (up && li.previousElementSibling) ol.insertBefore(li, li.previousElementSibling);
        else if (down && li.nextElementSibling) ol.insertBefore(li.nextElementSibling, li);
        else return;
        (up ? li.querySelector("[data-up]") : li.querySelector("[data-down]")).focus();
        box.querySelector(".aq-moved").textContent = `${li.dataset.v}: now position ${[...ol.children].indexOf(li) + 1} of ${ol.children.length}`;
        if (ctx.mode === "exam") emit(read(), { silent: true });
      });
      box.querySelector(".aq-submit").addEventListener("click", () => emit(read()));
    },
    restore(box, Q, v) { const ol = box.querySelector(".aq-steps"); for (const s of v || []) { const li = [...ol.children].find((x) => x.dataset.v === s); if (li) ol.append(li); } },
    mark(Q, v) { const ok = (v || []).filter((s, i) => s === Q.steps[i]).length; return { score: ok / Q.steps.length, correct: ok === Q.steps.length, detail: `${ok} of ${Q.steps.length} in the right place` }; },
    hint() { return { text: "Steps marked as right are already in place. Move the others." }; },
    feedback(Q, v, res, { reveal = true } = {}) { return res.correct || !reveal ? "" : `<p><b>Correct order:</b></p><ol>${Q.steps.map((s) => `<li>${inline(s)}</li>`).join("")}</ol>`; },
    paint(box, Q) { box.querySelectorAll(".aq-steps li").forEach((li, i) => li.classList.toggle("right", li.dataset.v === Q.steps[i])); },
    answer: (Q) => Q.steps.map((s, i) => `${i + 1}. ${s}`).join("  "),
  },
  match: {
    label: "Match the pairs", auto: true,
    parse(body) { const [q, s, why = ""] = splitParts(body); const pairs = s ? splitList(s).map((p) => p.split(" = ").map((x) => x.trim())).filter((p) => p.length === 2) : []; return q && pairs.length >= 3 ? { type: "match", q, pairs, why } : null; },
    render(Q, ctx) { const rights = shuffle(Q.pairs.map((p) => p[1]), ctx.key); return `<div class="aq-match">${Q.pairs.map(([left], i) => `<label><span id="${esc(ctx.key)}-m${i}">${inline(left)}</span><select data-left="${esc(left)}" aria-labelledby="${esc(ctx.key)}-m${i}"><option value="">Choose…</option>${rights.map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select></label>`).join("")}</div><button type="button" class="btn btn-ghost lg btn-sm aq-submit"><span>Check matches</span></button>`; },
    wire(box, Q, emit, ctx) {
      const read = () => Object.fromEntries([...box.querySelectorAll(".aq-match select")].map((s) => [s.dataset.left, s.value]));
      if (ctx.mode === "exam") box.querySelector(".aq-match").addEventListener("change", () => emit(read(), { silent: true }));
      box.querySelector(".aq-submit").addEventListener("click", () => emit(read()));
    },
    restore(box, Q, v) { box.querySelectorAll(".aq-match select").forEach((s) => { s.value = v?.[s.dataset.left] || ""; }); },
    mark(Q, v) { const ok = Q.pairs.filter(([l, r]) => v?.[l] === r).length; return { score: ok / Q.pairs.length, correct: ok === Q.pairs.length, detail: `${ok} of ${Q.pairs.length} matched` }; },
    hint() { return { text: "Pairs marked as right are already matched. Change the others." }; },
    feedback(Q, v, res, { reveal = true } = {}) { return res.correct || !reveal ? "" : `<ul>${Q.pairs.map(([l, r]) => `<li>${inline(l)} → ${inline(r)}${v?.[l] && v[l] !== r ? ` <small>(you chose ${esc(v[l])})</small>` : ""}</li>`).join("")}</ul>`; },
    paint(box, Q) { box.querySelectorAll(".aq-match select").forEach((s) => s.parentElement.classList.toggle("right", Q.pairs.find(([l]) => l === s.dataset.left)?.[1] === s.value)); },
    answer: (Q) => Q.pairs.map(([a, b]) => `${a} → ${b}`).join("; "),
  },
  num: {
    // a calculation: "question | answer | tolerance | unit | why"; tolerance is absolute ("0.05") or relative ("2%").
    // Answers may be typed with commas, spaces, "e" notation or "× 10^"; the unit is shown, not typed
    label: "Calculation", auto: true,
    parse(body) {
      const [q, ans, tol = "0", unit = "", why = ""] = body.split(" | ").map((x) => x.trim());
      const answer = Number(ans); if (!q || !Number.isFinite(answer)) return null;
      return { type: "num", q, answer, tol: tol.endsWith("%") ? { rel: Number(tol.slice(0, -1)) / 100 } : { abs: Number(tol) || 0 }, unit, why };
    },
    render(Q, ctx) { return `<div class="aq-num"><label class="sr-only" for="${esc(ctx.key)}-num">Your answer</label><input id="${esc(ctx.key)}-num" type="text" inputmode="decimal" autocomplete="off" placeholder="Your answer">${Q.unit ? `<span>${inline(Q.unit)}</span>` : ""}</div><button type="button" class="btn btn-ghost lg btn-sm aq-submit"><span>Check answer</span></button>`; },
    wire(box, Q, emit, ctx) {
      const inp = box.querySelector(".aq-num input"), read = () => inp.value;
      if (ctx.mode === "exam") inp.addEventListener("input", () => emit(read(), { silent: true }));
      box.querySelector(".aq-submit").addEventListener("click", () => emit(read()));
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") emit(read()); });
    },
    restore(box, Q, v) { box.querySelector(".aq-num input").value = v || ""; },
    mark(Q, v) {
      const x = numberOf(v); if (x == null) return { score: 0, correct: false, detail: "Not a number" };
      const tol = Q.tol.rel != null ? Math.abs(Q.answer) * Q.tol.rel : Q.tol.abs, ok = Math.abs(x - Q.answer) <= tol + (1e-9 * Math.abs(Q.answer) || 1e-12);   // slack for floating-point rounding only, scaled to the answer so tiny answers keep their tolerance
      return { score: ok ? 1 : 0, correct: ok, detail: ok ? "Within tolerance" : `You gave ${v}` };
    },
    // the second try: too high or too low, and a power of ten out says so
    hint(Q, v) {
      const x = numberOf(v); if (x == null) return { text: `Give a number${Q.unit ? ` in ${Q.unit}` : ""}.` };
      const r = Q.answer ? x / Q.answer : null, pow = r && r > 0 ? Math.log10(r) : null;
      if (pow != null && Math.abs(pow) >= 0.9 && Math.abs(pow - Math.round(pow)) < 0.02) return { text: `You're out by a factor of ten or more: check powers of ten and units${Q.unit ? ` (the answer is in ${Q.unit})` : ""}.` };
      if (Q.answer && Math.sign(x) !== Math.sign(Q.answer) && x !== 0) return { text: "Check the sign of your answer." };
      return { text: `Your answer is too ${x > Q.answer ? "high" : "low"}.` };
    },
    feedback(Q, v, res, { reveal = true } = {}) { return res.correct || !reveal ? "" : `<p><b>Answer:</b> ${esc(fmtNum(Q.answer))}${Q.unit ? ` ${inline(Q.unit)}` : ""}${Q.tol.rel ? ` (within ${+(Q.tol.rel * 100).toFixed(2)}%)` : Q.tol.abs ? ` (± ${Q.tol.abs})` : ""}</p>`; },
    paint(box, Q, v, res) { box.querySelector(".aq-num input").classList.toggle(res.correct ? "right" : "wrong", true); },
    answer: (Q) => `${fmtNum(Q.answer)}${Q.unit ? ` ${Q.unit}` : ""}`,
  },
  short: {
    // not machine-marked: the learner compares with the model answer and ticks the points covered.
    // The result is "provisional" until confirmed by a human marker; an AI-assisted suggestion, if one
    // is ever added, is also provisional and never replaces the learner's or a marker's judgement.
    label: "Short answer", auto: false,
    parse(body) { const [q, model, pts = ""] = splitParts(body); return q && model ? { type: "short", q, model, points: splitList(pts), why: "" } : null; },
    render(Q, ctx) {
      return `<label class="sr-only" for="${esc(ctx.key)}-sa">Your answer</label><textarea id="${esc(ctx.key)}-sa" class="aq-text" rows="4" placeholder="Write your answer, then compare it with the model answer."></textarea>
        <button type="button" class="btn btn-ghost lg btn-sm aq-submit"><span>Show model answer</span></button>
        <div class="aq-model" hidden><b>Model answer</b><p>${inline(Q.model)}</p>${Q.points.length ? `<fieldset><legend class="aq-tick">Tick the points your answer covered:</legend>${Q.points.map((p, i) => `<label><input type="checkbox" data-pt="${i}"><span>${inline(p)}</span></label>`).join("")}</fieldset><button type="button" class="btn btn-ghost lg btn-sm aq-self"><span>Record my self-assessment</span></button>` : ""}</div>`;
    },
    wire(box, Q, emit) {
      box.querySelector(".aq-submit").addEventListener("click", () => { box.querySelector(".aq-model").hidden = false; box.querySelector(".aq-submit").hidden = true; box.querySelector(".aq-model b").setAttribute("tabindex", "-1"); box.querySelector(".aq-model b").focus(); if (!Q.points.length) emit({ text: box.querySelector(".aq-text").value, points: [] }); });
      box.querySelector(".aq-self")?.addEventListener("click", () => emit({ text: box.querySelector(".aq-text").value, points: [...box.querySelectorAll("[data-pt]:checked")].map((x) => Number(x.dataset.pt)) }));
    },
    restore(box, Q, v) { if (v?.text) box.querySelector(".aq-text").value = v.text; },
    mark(Q, v) { const pts = Array.isArray(v) ? v : v?.points || []; const n = Q.points.length ? pts.length / Q.points.length : 0; return { score: n, correct: n >= 0.7, detail: "Self-assessed against the model answer", self: true, status: "provisional", method: "self" }; },
    feedback() { return `<p class="aq-note">Self-assessment is provisional: it helps you revise, and a tutor or examiner may mark differently.</p>`; },
    paint() {},
    answer: (Q) => Q.model,
  },
  exam: {
    // An exam-style written question: the marks, the command word and what it asks for, a box to write in, then the
    // mark scheme (one mark a point), a model answer and how marks are usually lost. Marked by the learner against
    // the scheme, so the result is provisional, as for short answers. Who wrote and checked it is always shown.
    //   EXAM[d][#id][@objectives]: question | marks | model answer | point ; → linking point ; … | how marks are lost ; … | checked by | why
    // "why" (optional) says what the marks reward and why, in a sentence or two, shown with the mark scheme.
    // A point written "→ …" is a linking point, as in a real mark scheme: full marks need it, and without it the score
    // stops one short of full ("acid pH" and "neutral cytosol" alone are 1 of 2; "so the leaked enzymes do little" links them).
    label: "Exam-style question", auto: false,
    parse(body) {
      const [q, marksRaw, model, pts = "", lost = "", checked = "", why = ""] = body.split(" | ").map((x) => x.trim());
      const marks = Number(String(marksRaw || "").match(/\d+/)?.[0]), raw = splitList(pts);
      if (!q || !model || !(marks > 0) || !raw.length) return null;
      const links = raw.map((p, i) => (/^→\s*/.test(p) ? i : -1)).filter((i) => i >= 0), points = raw.map((p) => p.replace(/^→\s*/, ""));
      const word = q.split(/\s+/)[0].replace(/[^A-Za-z]/g, "");
      return { type: "exam", q, marks, command: COMMANDS[word.toLowerCase()] ? word : "", model, points, links, lost: splitList(lost), checked, why };
    },
    render(Q, ctx) {
      const k = esc(ctx.key), cmd = Q.command ? COMMANDS[Q.command.toLowerCase()] : "", links = Q.links || [];
      const way = (id, label, on) => `<button type="button" data-way="${id}" aria-pressed="${on}">${label}</button>`;
      return `<p class="aq-exam-meta">${cmd ? `<span class="aq-cmd"><b>${esc(Q.command)}</b> ${esc(cmd)}</span>` : ""}<span class="aq-marks">${Q.marks} mark${Q.marks === 1 ? "" : "s"}</span></p>
        <div class="aq-ways" role="group" aria-label="How to answer">${way("type", "Type", true)}${way("draw", "Draw", false)}${way("photo", "Photo", false)}</div>
        <div data-pane="type"><label class="sr-only" for="${k}-ex">Your answer</label><textarea id="${k}-ex" class="aq-text" rows="5" placeholder="Write your answer as you would in the exam."></textarea></div>
        <div data-pane="draw" class="aq-draw" hidden><canvas width="900" height="520" role="img" aria-label="Drawing area: write or draw your answer with a finger, pen or mouse. Type instead if you can't draw."></canvas><button type="button" class="aq-clear">Clear</button></div>
        <div data-pane="photo" class="aq-photo" hidden><label>Photo of your handwritten answer<input type="file" class="aq-file" accept="image/*"></label><img class="aq-photo-view" alt="Your photo" hidden><p class="aq-photo-note" role="status"></p></div>
        ${Q.steps?.length ? `<div class="aq-help"><ol class="aq-steps-list" aria-live="polite"></ol><button type="button" class="aq-step">Help me step by step</button></div>` : ""}
        <label class="aq-paper"><input type="checkbox" class="aq-onpaper"> I answered on paper</label>
        <button type="button" class="btn btn-ghost lg btn-sm aq-submit" disabled><span>Check answer</span></button>
        <div class="aq-model aq-scheme" hidden>
          <b>Mark scheme</b>
          <div class="aq-yours" hidden><span>Your answer</span><p></p><div class="aq-yours-img"></div></div>
          <fieldset><legend class="aq-tick">Tick each point your answer makes (1 mark each, up to ${Q.marks}). <span class="aq-pre" hidden>Points are ticked where your answer uses their key words: check each one.</span></legend>${Q.points.map((p, i) => `<label${links.includes(i) ? ' class="aq-link"' : ""}><input type="checkbox" data-pt="${i}"><span>${inline(p)}${links.includes(i) ? ` <em>Linking mark: needed for full marks</em>` : ""}</span></label>`).join("")}</fieldset>
          <div class="aq-tally"><span class="aq-dots" aria-hidden="true"></span><p class="aq-score" aria-live="polite">0 out of ${Q.marks} marks</p></div>
          <button type="button" class="btn btn-ghost lg btn-sm aq-self"><span>Record my mark</span></button>
          <button type="button" class="btn btn-ghost lg btn-sm aq-retry"><span>Retry</span></button>
          <p class="aq-kept" hidden>Saved to <a href="/app.html#/mywork">My work</a>.</p>
          ${Q.why ? `<p class="aq-scheme-why"><b>Why these marks</b> ${inline(Q.why)}</p>` : ""}
          <details class="aq-more"><summary>Model answer</summary><p>${inline(Q.model)}</p></details>
          ${Q.lost.length ? `<details class="aq-more"><summary>How marks are lost</summary><ul>${Q.lost.map((x) => `<li>${inline(x)}</li>`).join("")}</ul></details>` : ""}
          <p class="aq-prov">Written by Gradify${Q.checked === "ai" ? " · AI-checked, not yet reviewed by a teacher" : Q.checked ? ` · checked by ${esc(Q.checked)}` : " · not yet checked by a teacher"}</p>
        </div>`;
    },
    wire(box, Q, emit) {
      const text = box.querySelector(".aq-text"), paper = box.querySelector(".aq-onpaper"), show = box.querySelector(".aq-submit");
      const ticked = () => [...box.querySelectorAll("[data-pt]:checked")].map((x) => Number(x.dataset.pt));
      const paint = () => { const n = examScore(Q, ticked()), capped = (Q.links || []).length && !ticked().some((i) => Q.links.includes(i)) && Math.min(Q.marks, ticked().length) >= Q.marks;
        box.querySelector(".aq-dots").innerHTML = Array.from({ length: Q.marks }, (_, i) => `<i class="${i < n ? "got" : ""}">${i < n ? "✓" : "×"}</i>`).join("");
        box.querySelectorAll("[data-pt]").forEach((x) => { x.parentElement.classList.toggle("got", x.checked); x.parentElement.classList.toggle("miss", !x.checked); });
        box.dataset.result = n >= Q.marks ? "full" : n ? "part" : "none";   // the answer is edged green, amber or red (course.css)
        box.querySelector(".aq-score").textContent = `${n} out of ${Q.marks} mark${Q.marks === 1 ? "" : "s"}${capped ? ": full marks need the linking point" : ""}`; };
      // nothing to mark until there's an answer: typed, drawn, photographed or on paper
      let input = null;
      const ready = () => { show.disabled = !(text.value.trim() || paper.checked || input?.has()); };
      // an answer changed after the scheme is open: "Your answer" beside the points follows it
      const yours = () => {
        const said = text.value.trim(), urls = input?.urls() || [], y = box.querySelector(".aq-yours");
        if (box.querySelector(".aq-scheme").hidden) return;
        y.hidden = !said && !urls.length; y.querySelector("p").textContent = said;
        y.querySelector(".aq-yours-img").innerHTML = urls.map((u) => `<img src="${u}" alt="Your answer as a picture">`).join("");
      };
      input = wireAnswerInput(box, () => { ready(); yours(); });
      box.aqImages = input.images;
      text.addEventListener("input", () => { ready(); yours(); }); paper.addEventListener("change", ready);
      show.addEventListener("click", () => {
        box.querySelector(".aq-scheme").hidden = false; show.hidden = true;
        // mark against evidence: the answer beside the points, and a point pre-ticked only where the answer uses its key words
        const said = text.value.trim();
        yours();
        if (said) {
          let any = false;
          box.querySelectorAll("[data-pt]").forEach((x) => { if (usesKeyWords(said, Q.points[Number(x.dataset.pt)])) { x.checked = true; any = true; } });
          box.querySelector(".aq-pre").hidden = !any;
        }
        paint();
        const b = box.querySelector(".aq-scheme > b"); b.setAttribute("tabindex", "-1"); b.focus();
      });
      box.querySelectorAll("[data-pt]").forEach((x) => x.addEventListener("change", paint));
      // a drawn or photographed answer is kept in "My work" (kit/data/work.js) when it's checked, and its mark when recorded
      const newId = () => `w${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
      let workId = newId();
      const keep = (got) => {
        const urls = input.urls();
        if (!urls.length) return;
        box.querySelector(".aq-kept").hidden = false;
        const at = location.pathname + location.hash, subject = location.pathname.split("/").filter(Boolean).slice(0, 2).join(" ").slice(0, 60);
        import("../data/work.js").then(({ saveWork }) => Promise.all(urls.map((image, i) => saveWork({ id: `${workId}-${i}`, question: Q.q, subject, href: at.slice(0, 300), image, got, marks: Q.marks }))))
          .catch(() => {});
      };
      show.addEventListener("click", () => keep(null));
      box.querySelector(".aq-self").addEventListener("click", () => keep(examScore(Q, ticked())));
      // worked help, one step at a time, for a learner who is stuck
      const step = box.querySelector(".aq-step");
      step?.addEventListener("click", () => {
        const list = box.querySelector(".aq-steps-list");
        list.insertAdjacentHTML("beforeend", `<li>${inline(Q.steps[list.children.length])}</li>`);
        if (list.children.length >= Q.steps.length) step.hidden = true; else step.textContent = "Next step";
      });
      box.querySelector(".aq-retry").addEventListener("click", () => {
        text.value = ""; paper.checked = false; input.reset(); workId = newId();
        box.querySelectorAll("[data-pt]").forEach((x) => { x.checked = false; x.parentElement.classList.remove("got", "miss"); });
        delete box.dataset.result; delete box.dataset.ai;
        box.querySelector(".aq-scheme").hidden = true; box.querySelector(".aq-kept").hidden = true; show.hidden = false; ready(); text.focus();
      });
      // marked with Gradify AI (kit/course/course.js wireExam): the learner still records the mark, as AI-assisted
      box.querySelector(".aq-self").addEventListener("click", () => emit({ text: text.value, onPaper: paper.checked, points: ticked(), ...(box.dataset.ai ? { ai: true } : {}) }));
    },
    restore(box, Q, v) { if (v?.text) { box.querySelector(".aq-text").value = v.text; box.querySelector(".aq-submit").disabled = false; } },
    mark(Q, v) { const pts = Array.isArray(v) ? v : v?.points || [], got = examScore(Q, pts), ai = Boolean(v?.ai); return { score: got / Q.marks, correct: got >= Q.marks, detail: `${got} out of ${Q.marks} marks, ${ai ? "marked with Gradify AI and checked by you" : "self-marked"} against the mark scheme`, self: true, status: "provisional", method: ai ? "ai-assisted" : "self" }; },
    feedback() { return `<p class="aq-note">Self-marked, so provisional: it shows you what to revise, and an examiner may mark differently. Anything short of full marks comes back in Revise.</p>`; },
    paint() {},
    answer: (Q) => Q.model,
  },

};

/** An exam answer's marks from the points ticked: one a point, up to the question's marks, and one short of full
 *  marks when the scheme has a linking point and none of them is ticked. */
export function examScore(Q, ticked = []) {
  const got = Math.min(Q.marks, ticked.length);
  return (Q.links || []).length && !ticked.some((i) => Q.links.includes(i)) ? Math.min(got, Q.marks - 1) : got;
}
// whether an answer uses a marking point's key words (most of its longer words, matched on their stems)
const STEM = (w) => w.toLowerCase().replace(/[.–-]+$/, "").replace(/(ing|ed|es|s|ly)$/, "").replace(/e$/, "");   // "neutral." is "neutral"; "4.5" stays
const KEYSTOP = new Set("about which their there these those with from into they them than then that this have does being much less more very also only each".split(" "));
// Two long words that share their first 7 letters are one word ("bacteria", "bacterial", "bacterium"; "prokaryote",
// "prokaryotic"), so a student isn't marked down for the form of a word; 7 keeps "chloroplast" and "chlorophyll" apart.
const SAME_ROOT = 7;
export function usesKeyWords(answer, point) {
  const words = new Set(String(answer).toLowerCase().match(/[a-z0-9.–-]{3,}/g)?.map(STEM) || []);
  const keys = [...new Set((String(point).replace(/\([^)]*\)/g, " ").toLowerCase().match(/[a-z0-9.–-]{4,}/g) || []).filter((w) => !KEYSTOP.has(w)).map(STEM))];
  if (!keys.length) return false;
  const roots = new Set([...words].filter((w) => w.length >= SAME_ROOT).map((w) => w.slice(0, SAME_ROOT)));
  const has = (k) => words.has(k) || (k.length >= SAME_ROOT && roots.has(k.slice(0, SAME_ROOT)));
  return keys.filter(has).length / keys.length >= 0.6;
}
// exam command words and what each asks for (the common ground of the UK exam boards' command word lists)
export const COMMANDS = {
  state: "give a short answer, with no explanation", name: "give the name, with no explanation", give: "give a short answer, with no explanation",
  identify: "pick out the right one", define: "say exactly what the term means", outline: "set out the main points briefly",
  describe: "say what something is like or what happens, in order", explain: "give the reasons why or how something happens",
  suggest: "use what you know to give a sensible answer to something new", compare: "give similarities and differences, both sides at once",
  evaluate: "weigh up the evidence for and against, then judge", discuss: "set out different points of view, then conclude",
  calculate: "work out a value and show your working", predict: "say what will happen, with a reason", justify: "give evidence that supports your answer",
};
// the handler for a question's type ("sba" and "mcq" share the choice handler)
export const handlerFor = (Q) => TYPES[Q.type === "sba" || Q.type === "mcq" ? "choice" : Q.type];
export const LABELS = { sba: "Single best answer", mcq: "Multiple choice", tf: "True or false", multi: "Choose all that apply", order: "Put in order", match: "Match the pairs", short: "Short answer", num: "Calculation", exam: "Exam-style question" };
