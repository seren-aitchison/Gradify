// Explain It Back, Teach a Classmate, Question Author (#/explain): check what you say or write against your own flashcard
// set. On the device; nothing is sent anywhere and no AI is used (kit/learning/explain-back.js). It shows what you covered and
// what you left out. It can't tell whether you understood, and the page says so.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { pointsFromCards, checkExplanation, checkQuestion, teachSummary } from "../learning/explain-back.js";

const MODES = [["back", "Explain it back"], ["teach", "Teach a classmate"], ["author", "Write a question"]];
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs) ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const STYLE = `<style>.eb .field{display:grid;gap:6px;margin:10px 0}.eb textarea,.eb input,.eb select{min-height:48px;padding:12px 14px;border-radius:12px;border:1px solid var(--line-strong);background:var(--inset,transparent);color:var(--fg);font:16px/1.5 var(--sans);width:100%;box-sizing:border-box}.eb .eb-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.eb .eb-tabs button[aria-pressed=true]{background:var(--fg);color:var(--bg)}.eb ul.eb-list{list-style:none;padding:0;display:grid;gap:8px}.eb .eb-ok::before{content:"✓ ";color:#19a35f;font-weight:800}.eb .eb-no::before{content:"○ ";font-weight:800}</style>`;

export async function renderExplainBack(view, c) {
  const docs = (await c.store.listDocuments().catch(() => [])).filter((d) => d.title);
  let mode = "back", cards = [], doc = docs[0] || null, topic = "";
  view.innerHTML = `${STYLE}<section class="sup eb" aria-labelledby="eb-h"><header class="sup-head"><a class="sup-back" href="#/cards" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("sparkles")}Say it in your own words</span><h1 id="eb-h">Explain it back</h1><p class="sub">Explaining something is one of the best ways to find what you don't know yet. Pick a set, say it in your own words, and see what your notes had that you left out. It checks your words against your notes on this device. It can't tell whether you understood: you're the judge of that.</p></header>
    ${docs.length ? `<div class="panel glass"><label class="field"><span>Flashcard set</span><select id="eb-set">${docs.map((d) => `<option value="${esc(d.id)}">${esc(d.title)}</option>`).join("")}</select></label><label class="field"><span>Topic</span><select id="eb-topic"></select></label>
    <div class="eb-tabs" role="group" aria-label="What to do">${MODES.map(([k, l]) => `<button type="button" class="btn btn-ghost pp-btn" data-mode="${k}" aria-pressed="${k === mode}">${l}</button>`).join("")}</div>
    <div id="eb-body"></div></div>` : `<div class="panel glass"><p>You need a flashcard set first. <a href="#/new">Make one from your notes</a>.</p></div>`}</section>`;
  if (!docs.length) return;
  const $ = (s) => view.querySelector(s), body = $("#eb-body");
  async function load() {
    cards = await c.store.listCards({ documentId: $("#eb-set").value }).catch(() => []);
    const topics = [...new Set(cards.map((x) => x.topic).filter(Boolean))];
    $("#eb-topic").innerHTML = `<option value="">Everything in the set</option>${topics.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join("")}`;
    draw();
  }
  function draw() {
    view.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
    topic = $("#eb-topic").value; doc = docs.find((d) => String(d.id) === $("#eb-set").value) || doc;
    const points = pointsFromCards(cards, { topic: topic || null });
    if (mode === "author") {
      body.innerHTML = `<p class="sub">Write an exam-style question and its answer. Gradify checks the answer is in your notes, so you don't practise something wrong.</p><label class="field"><span>Your question</span><input id="eb-q" autocomplete="off"></label><label class="field"><span>Your answer</span><input id="eb-a" autocomplete="off"></label><p>${btn("Check against my notes", 'id="eb-go"', true)}</p><div id="eb-out" aria-live="polite"></div>`;
      $("#eb-go").addEventListener("click", () => {
        const r = checkQuestion({ question: $("#eb-q").value, answer: $("#eb-a").value }, cards), out = $("#eb-out");
        out.innerHTML = r.reason === "empty" ? `<p>Write a question and an answer first.</p>` : r.supported
          ? `<p><b>Your notes agree.</b> The closest card:</p><blockquote>${esc(r.source.front)}<br><b>${esc(r.source.back)}</b></blockquote>`
          : `<p><b>Not in your notes.</b> These words aren't there: ${r.unsupported.map(esc).join(", ")}. Check the answer, or add it to your notes first.</p>`;
      });
      return;
    }
    if (!points.length) { body.innerHTML = `<p>This set has nothing to explain yet. Pick another, or add cards.</p>`; return; }
    const teach = mode === "teach";
    body.innerHTML = `<p class="sub">${teach ? "Imagine a friend who missed the lesson. Teach them this topic, step by step, as if they know nothing." : "Close your notes. Explain this topic in your own words, as completely as you can."} (${points.length} points to cover)</p>
      <label class="field"><span>${teach ? "Your lesson" : "Your explanation"}</span><textarea id="eb-text" rows="6" placeholder="Type, or use your keyboard's microphone to speak it."></textarea></label><p>${btn("Check it", 'id="eb-go"', true)}</p><div id="eb-out" aria-live="polite"></div>`;
    $("#eb-go").addEventListener("click", () => {
      const r = checkExplanation($("#eb-text").value, points), out = $("#eb-out");
      if (!$("#eb-text").value.trim()) { out.innerHTML = `<p>Write or say something first, even a rough version.</p>`; return; }
      out.innerHTML = `<h3>${r.covered.length} of ${points.length} points covered</h3>
        ${r.covered.length ? `<ul class="eb-list">${r.covered.map((p) => `<li class="eb-ok">${esc(p.label)}</li>`).join("")}</ul>` : ""}
        ${r.missing.length ? `<h4>Not in your explanation yet</h4><ul class="eb-list">${r.missing.map((p) => `<li class="eb-no">${esc(p.ask)} <small>(your notes: ${esc(p.label)})</small></li>`).join("")}</ul>` : `<p>You covered everything in your notes. Now try it again without looking.</p>`}
        ${teach ? `<p>${btn("Share this with a classmate", 'id="eb-share"')}</p>` : ""}<p class="sub">This compares your words with your notes. It can't tell whether you understood.</p>`;
      $("#eb-share")?.addEventListener("click", async () => {
        const text = teachSummary(doc?.title || "this topic", r);
        try { if (navigator.share) { await navigator.share({ title: "Study notes", text }); return; } } catch { return; }
        try { await navigator.clipboard.writeText(text); $("#eb-share").textContent = "Copied"; } catch { /* no clipboard */ }
      });
    });
  }
  $("#eb-set").addEventListener("change", load); $("#eb-topic").addEventListener("change", draw);
  view.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { mode = b.dataset.mode; draw(); }));
  await load();
}
