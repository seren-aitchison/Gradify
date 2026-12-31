// Gradify Intelligence, on screen: the learning-intelligence strip and "what to do next" on the Command Centre, and
// the Intelligence, My Knowledge, Revision Centre and Smart Plan sections of LifeOS, plus Ask Gradify. Everything is
// read from one model (kit/intel/model.js), so every screen agrees, and every recommendation shows its reason and
// the evidence behind it. Styles: the "Intelligence" section of kit/app/app.css.
import { esc } from "../core/text.js";
import { art } from "../ui/art.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { complete } from "../core/complete.js";
import { LEVELS } from "../learning/mastery.js";
import { planDay, reschedule, INTEL_DEFAULTS, fmtRange } from "../intel/schedule.js";
import { answer, QUESTIONS } from "../intel/ask.js";
import { dayKey, hhmm, DAY } from "../intel/memory.js";
import { askCoach } from "../intel/coach.js";
import { record } from "../intel/ledger.js";
import { modeOf, fillFocus, FOCUS } from "../intel/autopilot.js";
import { confirmDestructive } from "../ui/overlay.js";
const pct = (v) => (v == null ? "–" : `${Math.round(v * 100)}%`);
const enc = encodeURIComponent;
const dateLabel = (d, o = { weekday: "short", day: "numeric", month: "short" }) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", o);
const ago = (iso) => { const d = Math.round((Date.now() - Date.parse(iso)) / DAY); return d <= 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`; };
const EXT = ["external", "away", "allday", "ext-exam", "ext-deadline"];
export const STAGES = [["seen", "Seen"], ["understood", "Understood"], ["retained", "Retained"], ["applied", "Applied"]];
const TAG_TONE = { "High priority": "hot", "Repeated mistake": "hot", "Deadline priority": "amber", Fading: "amber", "Due today": "blue", "New material": "green", Stretch: "violet" };
// "Why this first?": the parts of an item's ranking, as bars with the evidence behind each
export const factorsHtml = (x) => (x?.factors || x?.because ? `<details class="i-why"><summary>Why this ${x.rank === 0 ? "first" : "here"}?</summary>${x.because ? `<p class="i-because">${icon("check")}<span><b>Recommended because</b> ${esc(x.because)}</span></p>` : ""}<ul>${(x.factors || []).map((f) => `<li><span>${f.label}</span><span class="i-why-bar"><i class="f-${f.key}" style="width:${Math.round(f.value * 100)}%"></i></span><em>${esc(f.note)}</em></li>`).join("")}</ul></details>` : "");
const tag = (t) => (t ? `<span class="i-tag ${TAG_TONE[t] || ""}">${esc(t)}</span>` : "");

// ---------- the Command Centre ----------
export function intelStripHtml(m) {
  const { preds: p, concepts } = m, r = p.readiness;
  const v = p.velocity, a = p.adherence;
  return `<div class="intel-strip">
    <a class="i-profile" href="#/intel">
      <span class="kicker">${icon("sparkles")}Your learning intelligence</span>
      <div class="i-big">${concepts.length ? pct(r.value) : "–"}<small>${concepts.length ? ` likely ${pct(r.low)}–${pct(r.high)}` : ""}</small></div>
      <span class="i-sub">Demonstrated mastery across ${concepts.length} ${concepts.length === 1 ? "concept" : "concepts"} · ${r.enough ? `${r.certainty >= 0.6 ? "high" : "medium"} certainty` : "still gathering evidence"}</span>
      <div class="i-split"><span><b>${p.strong.length}</b> strong</span><span><b>${p.gaps.length}</b> need work</span><span><b>${concepts.filter((c) => c.level === "new").length}</b> not started</span></div>
      <span class="i-meter" aria-hidden="true"><i style="left:${r.low * 100}%;right:${100 - r.high * 100}%"></i><b style="left:${r.value * 100}%"></b></span>
    </a>
    <a class="cp-mini i-mini" href="#/revise"><span class="cp-label">Knowledge gaps</span><span class="cp-num">${p.gaps.length}</span><span class="cp-foot">${p.gaps.length ? esc(p.gaps.slice(0, 2).map((c) => c.name).join(", ")) : "None found in your answers"}</span></a>
    <a class="cp-mini i-mini" href="#/study"><span class="cp-label">Due for review</span><span class="cp-num">${p.dueCards}</span><span class="cp-foot">${p.forgetting.length ? `${p.forgetting.length} ${p.forgetting.length === 1 ? "concept" : "concepts"} fading this week` : "Nothing fading this week"}</span></a>
    <a class="cp-mini i-mini" href="#/plan"><span class="cp-label">Plan kept</span><span class="cp-num">${a.value == null ? "–" : pct(a.value)}</span><span class="cp-foot">${a.planned ? `${a.done} of ${a.planned} study blocks, 14 days` : "Plan a session and this tracks it"}</span></a>
    <a class="cp-mini i-mini" href="#/intel"><span class="cp-label">Learning velocity</span><span class="cp-num">${v.delta != null ? `${v.delta >= 0 ? "+" : "−"}${Math.abs(Math.round(v.delta * 100))}` : v.now != null ? pct(v.now) : "–"}<small>${v.delta != null ? " pts" : ""}</small></span><span class="cp-foot">${v.delta != null ? `${pct(v.now)} right this week vs ${pct(v.prev)}` : v.now != null ? `right this week · ${v.answers} answers` : "Answer cards on two weeks to see a trend"}</span></a>
  </div>`;
}

export function nextHtml(m) {
  const [first, ...rest] = m.prio.items;
  if (!first) return `<article class="i-next"><span class="kicker">${icon("flame")}What Gradify thinks you should do next</span><h2>You're all caught up</h2><p class="sub">Nothing is due, fading or wrong. Add your next lecture's notes while they're fresh.</p><a class="cp-pill" href="#/new">Add notes</a></article>`;
  return `<article class="i-next">
    <div class="i-next-main">
      <span class="kicker">${icon("flame")}What Gradify thinks you should do next</span>
      ${tag(first.tag)}
      <h2>${esc(first.title)}</h2>
      <p class="sub">${esc(first.why)}</p>
      ${factorsHtml({ ...first, rank: 0 })}
      <div class="row-actions"><a class="cp-pill dark i-go" href="${esc(first.href)}" data-haptic="success" data-rec="0">Start · ${first.mins} min</a><a class="i-link" href="#/revise">See everything, in order →</a></div>
    </div>
    ${rest.length ? `<ol class="i-then">${rest.slice(0, 3).map((x, k) => `<li><a href="${esc(x.href)}" data-rec="${k + 1}">${tag(x.tag)}<b>${esc(x.title)}</b><span>${esc(x.why)}</span><em>${x.mins} min</em></a></li>`).join("")}</ol>` : ""}
  </article>`;
}

// what the rest of today looks like: blocks already in the calendar, then Gradify's suggestions to fill the time
export function upcomingHtml(m) {
  const nowMin = new Date(m.now).getHours() * 60 + new Date(m.now).getMinutes();
  const planned = m.blocks.filter((b) => b.day === m.today && b.end_min > nowMin).map((b) => ({ ...b, kind: b.cal, planned: true }));
  const suggested = m.plan.blocks.map((b) => ({ ...b, suggested: true }));
  const rows = [...planned, ...suggested].sort((a, b) => a.start_min - b.start_min);
  return `<article class="cp-card i-upcoming" aria-labelledby="i-up-h">
    <div class="cp-head"><h2 id="i-up-h">Your upcoming learning</h2><a class="cp-chip link" href="#/plan">Smart Plan</a></div>
    ${!rows.length ? `<p class="cp-empty">${m.plan.free?.length ? "Nothing planned for the rest of today." : "No study time left in today's availability."} <a href="#/plan">Plan tomorrow</a>.</p>`
    : `<ol class="i-timeline">${rows.map((b) => `<li class="${b.kind === "break" ? "is-break" : ""} ${b.suggested ? "is-suggested" : ""} ${b.done ? "is-done" : ""}">
        <time>${hhmm(b.start_min)}</time><span class="i-dot" aria-hidden="true"></span>
        <span class="i-tl-main"><b>${esc(b.title)}</b><em>${b.suggested ? esc(b.why || "") : b.done ? "Done" : b.title === FOCUS && b.auto ? `Now: <a href="${esc(fillFocus(m, b)?.href || "#/revise")}">${esc(fillFocus(m, b)?.title || "your top priority")}</a>` : "In your calendar"}</em></span>
        <span class="i-tl-len">${b.end_min - b.start_min} min</span></li>`).join("")}</ol>
      ${suggested.filter((b) => b.kind !== "break").length ? `<div class="row-actions"><button type="button" class="cp-pill dark" data-accept-today>Add suggestions to today</button><span class="small muted">Only Gradify's own blocks are ever moved.</span></div>` : ""}`}
  </article>`;
}

// Missed sessions (strategy minutes §17): a move that keeps every day within the learner's time happens silently (Today
// applies it, nothing is announced); one that would make a day longer is asked, with the numbers, never decided for
// them. "Leave it for later" changes nothing and isn't asked again today.
export const ASK_KEY = "gradify.replan.left";
const leftToday = (today) => { try { const v = JSON.parse(localStorage.getItem(ASK_KEY) || "{}"); return v.day === today ? v.ids || [] : []; } catch { return []; } };
export function leaveAsk(id, today) { const ids = [...leftToday(today), id]; try { localStorage.setItem(ASK_KEY, JSON.stringify({ day: today, ids })); } catch { /* this visit only */ } }
export function rescheduleHtml(m) {
  const asks = (m.missed.asks || []).filter((a) => !leftToday(m.today).includes(a.id)).slice(0, 1);
  if (!asks.length) return "";
  const a = asks[0];
  return `<article class="i-resched replan-ask" data-ask="${esc(a.id)}" aria-labelledby="ask-h">
    <span class="i-resched-ico" aria-hidden="true">${icon("route")}</span>
    <div><b id="ask-h">${esc(a.title)}</b><p>${esc(a.line)}</p>
      <div class="row-actions"><button type="button" class="btn btn-primary pp-btn" data-ask-do>Do it</button><button type="button" class="btn btn-ghost pp-btn" data-ask-later>Leave it for later</button></div></div>
  </article>`;
}

export function forecastWidget(m) {
  const f = m.preds.forgetting.slice(0, 5);
  return `<article class="cp-card widget" aria-labelledby="w-fc">
    <div class="cp-row"><h2 id="w-fc" class="widget-title">${icon("clock")} Forgetting forecast</h2><span class="small muted">next 7 days</span></div>
    ${!f.length ? `<p class="small muted">Nothing is forecast to drop below 70% recall this week.</p>` : `<ul class="widget-list fc-list">${f.map((x) => `<li><a class="widget-row" href="#/study/t:${enc(x.key)}"><span class="widget-row-main"><b class="small truncate">${esc(x.name)}</b><span class="fc-bar"><i style="width:${Math.max(4, 100 - x.days * 14)}%"></i></span></span><span class="small ${x.days <= 1 ? "warn-text" : "muted"}">${x.days === 0 ? "now" : `${x.days}d`}</span></a></li>`).join("")}</ul>`}
  </article>`;
}

export function askWidget() {
  return `<article class="cp-card widget i-askw" aria-labelledby="w-ask">
    <h2 id="w-ask" class="widget-title">${icon("sparkles")} Ask Gradify</h2>
    <form class="widget-ask" data-ask-go><label class="sr-only" for="w-ask-q">Ask about your learning</label><input id="w-ask-q" placeholder="e.g. I've got 2 hours free" maxlength="140" autocomplete="off"><button class="cp-pill dark" type="submit">Ask</button></form>
    <div class="i-chips">${QUESTIONS.slice(0, 4).map((q) => `<a class="i-chip" href="#/ai/${enc(q)}">${esc(q)}</a>`).join("")}</div>
  </article>`;
}

// the concept pile: one card per concept, with its stage of learning
const DECKC = ["dk-indigo", "dk-pink", "dk-orange", "dk-teal", "dk-violet", "dk-sun"];
export function conceptPileWidget(m) {
  return `<article class="cp-card widget" aria-labelledby="w-cp">
    <div class="cp-row"><h2 id="w-cp" class="widget-title">${icon("layers")} Your concepts</h2><a class="cp-chip link" href="#/knowledge">My Knowledge</a></div>
    ${!m.concepts.length ? `<p class="small muted">Each concept you study becomes a card here, with how far you've got: seen, understood, retained, applied.</p>` : `<div class="pile pile-sm" data-cpile></div><div class="pile-controls"><button type="button" class="cp-pill" data-cshuffle ${m.concepts.length < 2 ? "disabled" : ""}>↻ Shuffle</button><span class="small muted" data-cnote></span></div>`}
  </article>`;
}
function ladder(c) { return `<span class="ladder">${STAGES.map(([k, l]) => `<i class="${c.stages[k] ? "on" : ""}" title="${l}">${l}</i>`).join("")}</span>`; }
function drawConceptPile(el, list, order) {
  const shown = order.slice(0, 4).map((i) => list[i]);
  el.style.setProperty("--n", shown.length);
  el.innerHTML = [...shown].reverse().map((c, ri) => {
    const depth = shown.length - 1 - ri, col = DECKC[list.indexOf(c) % DECKC.length];
    return depth === 0
      ? `<a class="pile-card front ${col}" href="#/topic/${enc(c.key)}"><span class="dc-top"><span class="dc-name">${esc(c.name)}</span><span class="dc-score">${esc(LEVELS[c.level].label)}</span></span>
          <span class="dc-num">${pct(c.mastery)}<small> mastery</small></span>${ladder(c)}
          <span class="dc-bottom"><span>${c.certaintyLabel} certainty</span><span>${c.forgetInDays == null ? "Not tested" : c.forgetInDays === 0 ? "Review now" : `Fades in ${c.forgetInDays}d`}</span></span></a>`
      : `<button type="button" class="pile-card behind ${col}" style="--d:${depth}" data-cbring="${esc(c.key)}" aria-label="Bring ${esc(c.name)} forward" ${depth > 2 ? 'tabindex="-1"' : ""}><span class="dc-peek"><span class="dc-name">${esc(c.name)}</span><span>${pct(c.mastery)}</span></span></button>`;
  }).join("");
}

/** Handlers for the Command Centre's intelligence parts. ctx: { store, toast, rerender } */
export function wireIntel(view, m, ctx) {
  const pile = view.querySelector("[data-cpile]");
  if (pile) {
    let order = m.concepts.map((_, i) => i);
    const note = view.querySelector("[data-cnote]");
    const draw = () => { drawConceptPile(pile, m.concepts, order); note.textContent = `${m.concepts.length} ${m.concepts.length === 1 ? "concept" : "concepts"} · most urgent first`; };
    draw();
    view.querySelector("[data-cshuffle]")?.addEventListener("click", () => { haptic("shuffle"); pile.querySelector(".front")?.classList.add("leaving"); setTimeout(() => { order = [...order.slice(1), order[0]]; draw(); }, 240); });
    pile.addEventListener("click", (e) => { const b = e.target.closest("[data-cbring]"); if (!b) return; haptic("select"); const k = order.findIndex((i) => m.concepts[i].key === b.dataset.cbring); order = [order[k], ...order.filter((_, j) => j !== k)]; draw(); });
  }
  view.querySelector("[data-ask-go]")?.addEventListener("submit", (e) => { e.preventDefault(); const q = e.target.querySelector("input").value.trim(); if (q) { haptic("tap"); location.hash = `#/ai/${enc(q)}`; } });
  view.querySelector("[data-accept-today]")?.addEventListener("click", async (e) => {
    e.target.disabled = true; haptic("success");
    for (const b of m.plan.blocks.filter((x) => x.kind !== "break" && x.kind !== "wrap")) await ctx.store.saveBlock({ day: b.day, start_min: b.start_min, end_min: b.end_min, title: b.title, cal: "study", auto: true });
    complete("Added to today", { sub: "Missed one? Gradify moves it for you." }); ctx.rerender();
  });
  view.querySelector("[data-ask-do]")?.addEventListener("click", async (e) => {
    const card = e.target.closest("[data-ask]"), a = m.missed.asks.find((x) => String(x.id) === card.dataset.ask), b = a && m.blocks.find((x) => x.id === a.id);
    e.target.disabled = true; haptic("saved");
    if (b) await ctx.store.saveBlock({ ...b, ...a.to, done: false });
    globalThis.gradifyConsent?.event("replan_answered", { choice: "do" });
    ctx.rerender();
  });
  view.querySelector("[data-ask-later]")?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-ask]"); leaveAsk(card.dataset.ask, m.today); haptic("swipe");
    globalThis.gradifyConsent?.event("replan_answered", { choice: "later" }); card.remove();
  });
  view.querySelectorAll("[data-haptic]").forEach((a) => a.addEventListener("click", () => haptic(a.dataset.haptic)));
  // following a recommendation is evidence about how good Gradify's recommendations are
  view.querySelectorAll("[data-rec]").forEach((a) => a.addEventListener("click", () => { const ix = Number(a.dataset.rec), x = m.prio.items[ix]; if (x) record(ctx.store, { event: "recommendation_followed", source: x.kind, concept: x.id.split(":").slice(1).join(":") || null, detail: { rank: ix + 1, title: x.title.slice(0, 120) } }); }));
}
export async function applyMoves(m, store) {
  for (const mv of m.missed.moves) { const b = m.blocks.find((x) => x.id === mv.id); if (b) await store.saveBlock({ ...b, ...mv.to, done: false }); }
}

// ---------- Intelligence: the whole picture, why Gradify recommends what it does, and the controls ----------
export function renderIntelPage(view, m, ctx) {
  const log = (m.intel.log || []).map((e, ix) => ({ ...e, ix })).reverse().slice(0, 10);
  const p = m.preds, r = p.readiness, i = m.chosen || m.intel;
  const win = (w) => (w || []).map((x) => `${hhmm(x.from)}–${hhmm(x.to)}`).join(", ") || "none";
  view.innerHTML = `<section class="intel-page">
    <span class="kicker lo-kicker">${icon("sparkles")}Gradify Intelligence</span>
    <h1>What Gradify knows about your learning</h1>
    <p class="sub">One model, updated by every answer, lesson, pack and plan block on every Gradify site. Each figure below links to the evidence behind it, and you're in control of how it plans for you.</p>
    ${intelStripHtml(m)}
    <div class="i-grid" data-pane="overview">
      <article class="panel glass"><div class="panel-head"><h3>Exam readiness</h3><span class="pill-dark">${r.enough ? "Enough evidence" : "Gathering evidence"}</span></div>
        <div class="i-ready"><b>${pct(r.value)}</b><span>likely between ${pct(r.low)} and ${pct(r.high)}</span></div>
        <p class="sub">${esc(r.note)} The range narrows as Gradify sees more answers of more kinds. Readiness weighs recall, explanation, application and how well memory lasts, not just scores.</p>
        ${p.requirement.perDay != null ? `<p class="sub"><b>To reach ${pct(p.requirement.target)} by your exam:</b> about ${p.requirement.perDay} min a day for ${p.requirement.examIn} days (${p.requirement.status === "on-track" ? "within" : "more than"} your ${m.dailyMinutes} min).</p>` : `<p class="sub">Set an exam date in <a href="#/account">Settings</a> and Gradify will work out the daily time you need.</p>`}
      </article>
      <article class="panel glass"><div class="panel-head"><h3>How Gradify decides</h3></div>
        <ol class="i-how">
          <li><b>Evidence in.</b> Every answer, with how sure you were and how long it took; lessons, packs, quizzes and plan blocks.</li>
          <li><b>Learner memory.</b> Per concept: mastery, certainty, retention, errors, and stage (seen → understood → retained → applied).</li>
          <li><b>Predictions.</b> FSRS memory models (stability, difficulty) give what you'll forget and when, readiness with a range, time needed, plan kept, velocity.</li>
          <li><b>Priorities.</b> Misconceptions first, then fading memory, deadlines, due cards and new material, always with a reason.</li>
          <li><b>Your plan.</b> Fitted to your free time and energy, with breaks; missed sessions are moved without cramming.</li>
        </ol>
        <p class="small muted">Mastery only changes when you show it. Gradify AI can write cards, but a card isn't evidence you know something.</p>
      </article>
    </div>
    <article class="panel glass" data-pane="evidence"><div class="panel-head"><h3>Every concept, with its evidence</h3><a class="see" href="#/knowledge">My Knowledge</a></div>
      ${!m.concepts.length ? `<p class="sub">Nothing yet. Add notes and answer a few cards.</p>` : `<div class="i-table" role="table" aria-label="Concepts">
        <div class="i-tr i-th" role="row"><span role="columnheader">Concept</span><span role="columnheader">Mastery</span><span role="columnheader">Certainty</span><span role="columnheader">Retention</span><span role="columnheader">Errors</span><span role="columnheader">Next review</span></div>
        ${m.concepts.map((c) => `<details class="i-tr-wrap"><summary class="i-tr" role="row"><span role="cell"><b>${esc(c.name)}</b>${ladder(c)}</span><span role="cell">${pct(c.mastery)}</span><span role="cell">${c.certaintyLabel}</span><span role="cell">${pct(c.retention)}</span><span role="cell">${c.errors.confident ? `<b class="warn-text">${c.errors.confident} sure-wrong</b>` : c.errors.recent ? `${c.errors.recent} wrong` : "–"}</span><span role="cell">${c.nextReview ? new Date(c.nextReview).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "–"}</span></summary>
          <div class="i-ev"><p class="small muted">${esc(c.next.why)}</p>${c.evidence.length ? `<ul>${c.evidence.map((e) => `<li><span class="ev-r ${e.rating}">${esc(e.rating)}</span><span class="truncate">${esc(e.front)}</span><em>${e.confidence ? esc(e.confidence) : ""}${e.ms ? ` · ${Math.round(e.ms / 1000)}s` : ""} · ${ago(e.at)}</em></li>`).join("")}</ul>` : `<p class="small muted">No answers yet.</p>`}</div></details>`).join("")}
      </div>`}
    </article>
      <article class="panel glass" data-pane="timeline"><div class="panel-head"><h3>Recent evidence</h3><span class="pill-dark">${m.events.length} events</span></div>
        <ul class="i-events">${m.events.slice(0, 12).map((e) => `<li><span class="ev-dot ${e.event}"></span><span><b>${esc(eventLabel(e))}</b><em>${ago(e.at)}</em></span></li>`).join("") || `<li class="sub">Nothing yet.</li>`}</ul></article>
      <form class="panel glass i-controls" id="intel-controls" data-pane="control"><div class="panel-head"><h3>You're in control</h3></div>
        <span class="i-label">How much Gradify does for you</span>${ctx.modes || ""}
        <label><span>Your energy</span><select name="energy"><option value="none" ${i.energy === "none" ? "selected" : ""}>Just go by priority</option><option value="morning" ${i.energy === "morning" ? "selected" : ""}>Hardest work first</option><option value="evening" ${i.energy === "evening" ? "selected" : ""}>Warm up with lighter work</option></select></label>
        <div class="i-two"><label><span>Weekdays, free from</span><input type="time" name="wd_from" value="${hhmm(i.weekday[0]?.from ?? 1020)}" step="900"></label><label><span>to</span><input type="time" name="wd_to" value="${hhmm(i.weekday[0]?.to ?? 1260)}" step="900"></label></div>
        <div class="i-two"><label><span>Weekends, free from</span><input type="time" name="we_from" value="${hhmm(i.weekend[0]?.from ?? 600)}" step="900"></label><label><span>to</span><input type="time" name="we_to" value="${hhmm(i.weekend[0]?.to ?? 780)}" step="900"></label></div>
        <label><span>How much to remember (FSRS)</span><select name="retention">${[[0.85, "85%: fewer reviews"], [0.9, "90%: balanced (recommended)"], [0.95, "95%: more reviews, before big exams"]].map(([v, l]) => `<option value="${v}" ${Number(i.retention || 0.9) === v ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label><span>A break after</span><select name="breakEvery">${[25, 45, 60, 90].map((n) => `<option value="${n}" ${i.breakEvery === n ? "selected" : ""}>${n} minutes of focus</option>`).join("")}</select></label>
        <p class="small muted">Now: weekdays ${win(i.weekday)}, weekends ${win(i.weekend)}. Outside these times is protected: Gradify never plans there. Your own blocks and appointments are never moved.</p>
        <button class="cp-pill dark" type="submit">Save</button>
      </form>
    ${learnedPanel(m)}
    <article class="panel glass" data-pane="log"><div class="panel-head"><h3>Activity log</h3><span class="pill-dark">Everything Gradify changed</span></div>
      ${log.length ? `<ul class="ap-log">${log.map((e) => `<li class="${e.undone ? "undone" : ""}"><span>${icon(e.undone ? "x" : "check")}${esc(e.what)} <em>${new Date(e.at).toLocaleString("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit" })}${e.undone ? " · undone" : ""}</em></span>${e.undone ? "" : `<button type="button" class="ap-undo" data-undo="${e.ix}">Undo</button>`}</li>`).join("")}</ul>` : `<p class="sub">Nothing yet. In Adaptive and Autopilot, every change Gradify makes is listed here, with an undo.</p>`}</article>
    <article class="panel glass" data-pane="log"><div class="panel-head"><h3>Your data</h3></div><p class="sub">Gradify stores your answers, packs, plan and progress, and works everything on this page out from them in your browser. Nothing here is sold or shared. You can download or delete everything in <a href="#/account">Settings</a>. When you use Gradify AI, the text it needs is sent to Anthropic's Claude API.</p></article>
  </section>`;
  view.querySelector("#intel-controls").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(e.target), t = (v) => { const [h, mm] = String(v).split(":").map(Number); return h * 60 + mm; };
    const wd = { from: t(f.get("wd_from")), to: t(f.get("wd_to")) }, we = { from: t(f.get("we_from")), to: t(f.get("we_to")) };
    if (wd.to <= wd.from || we.to <= we.from) { ctx.toast("Each window needs to end after it starts."); return; }
    await ctx.saveIntel({ retention: Number(f.get("retention")) || 0.9, energy: f.get("energy"), weekday: [wd], weekend: [we], breakEvery: Number(f.get("breakEvery")) });
    complete("Saved", { sub: "Your plan now follows these settings." });
  });
}
function eventLabel(e) {
  if (e.event === "flashcard_answered") return `${e.result === "correct" ? "Right" : "Wrong"}${e.confidence === 1 ? " (sure)" : e.confidence === 0 ? " (guess)" : ""}: ${e.card || "a card"}`;
  if (e.event === "plan_block_missed") return `Missed: ${e.title}`;
  const d = e.detail && typeof e.detail === "object" ? e.detail : {};
  const name = d.name ? `: ${d.name}` : "";
  const ledger = { session_abandoned: `Stopped a session after ${d.answered ?? "some"} of ${d.of ?? "?"} cards`, forgotten: "Forgot a card you'd learned", stage_reached: `Reached “${d.stage}”${name}`, misconception_fixed: `Fixed a misconception${name}`,
    recommendation_followed: `Followed a recommendation${d.title ? `: ${d.title}` : ""}`, mode_changed: `Switched to ${e.source}`, autopilot_change: d.what || "Gradify changed the plan", change_undone: `Undid: ${d.what || "a change"}`, plan_accepted: d.what || "Accepted a plan", calendar_synced: "Synced calendars" };
  if (ledger[e.event]) return ledger[e.event];
  return { study_pack_made: `Made a study pack${d.title ? `: ${d.title}` : ""}`, study_session: `Study session${d.cards ? `: ${d.cards} cards` : ""}`, plan_block_done: `Finished: ${d.title || "a plan block"}`, quiz_finished: `Quiz${d.quiz ? `: ${d.quiz}` : ""}`, lesson_completed: "Finished a lesson", tutor_used: "Used the tutor" }[e.event] || e.event.replace(/_/g, " ");
}

// ---------- My Knowledge: every concept and its stage, grouped by where it came from ----------
export function renderKnowledgePage(view, m, { courses = [] } = {}) {
  const groups = new Map();
  for (const c of m.concepts) { const k = `${c.pack || "Your notes"}${c.site ? ` · ${c.site}` : ""}`; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(c); }
  const count = (k) => m.concepts.filter((c) => c.stage === k || (k === "seen" && c.stage === "seen")).length;
  view.innerHTML = `<section class="knowledge-page">
    <span class="kicker lo-kicker">${icon("brain")}My Knowledge</span>
    <h1>Everything you know, and how well</h1>
    <p class="sub">Each concept moves through four stages, and only on evidence: <b>seen</b> (you've been tested), <b>understood</b> (right, and no misconceptions), <b>retained</b> (still right after time has passed), <b>applied</b> (used on a new problem).</p>
    <div class="k-funnel">${[["new", "Not started"], ...STAGES].map(([k, l], ix) => { const n = m.concepts.filter((c) => c.stage === k).length; return `<div class="k-step s${ix}"><b>${n}</b><span>${l}</span></div>`; }).join("")}</div>
    ${debtPanel(m)}
    ${!m.concepts.length ? `<article class="panel glass"><p class="sub">No concepts yet. <a href="#/new">Add notes</a> and answer a few cards.</p></article>` : [...groups.entries()].map(([g, list]) => `<article class="panel glass"><div class="panel-head"><h3>${esc(g)}</h3><span class="pill-dark">${list.length}</span></div>
      <div class="k-grid">${list.map((c) => `<a class="k-card lvl-${c.level}" href="#/topic/${enc(c.key)}"><span class="k-top"><b>${esc(c.name)}</b><span class="i-tag ${c.level === "shaky" ? "hot" : c.level === "fading" ? "amber" : c.level === "mastered" || c.level === "strong" ? "green" : ""}">${esc(LEVELS[c.level].label)}</span></span>
        ${ladder(c)}<span class="k-bar"><i style="width:${Math.round(c.mastery * 100)}%"></i></span>
        <span class="k-meta"><span>${pct(c.mastery)} mastery · ${c.certaintyLabel} certainty</span><span>${c.forgetInDays == null ? "Not tested" : c.forgetInDays === 0 ? "Review now" : `Fades in ${c.forgetInDays}d`}</span></span></a>`).join("")}</div></article>`).join("")}
    ${courses.length ? `<article class="panel glass" data-pane="courses"><div class="panel-head"><h3>Your courses</h3><a class="see" href="#/earth">See it on Earth</a></div><ul class="lo-courses">${courses.map((c) => { const p = c.written ? Math.round((100 * c.done) / c.written) : 0; return `<li><a href="${esc(c.href || "#/learning")}"><span><b>${esc(c.name)}</b><em>${c.done} of ${c.written} lessons${c.six?.mastery != null ? ` · ${pct(c.six.mastery)} mastery` : ""}</em></span><span class="goal-bar"><i style="width:${p}%"></i></span><em>${p}%</em></a></li>`; }).join("")}</ul></article>` : ""}
  </section>`;
}

// ---------- Revision Centre: everything, in learning-priority order ----------
export function renderRevisePage(view, m, arg) {
  const kinds = [["all", "Everything"], ["fix", "Fix"], ["review", "Review"], ["new", "New"], ["stretch", "Stretch"]];
  const of = (x) => (x.kind === "misconception" || x.kind === "weak" ? "fix" : x.kind === "review" ? "review" : x.kind === "stretch" ? "stretch" : x.isNew ? "new" : x.kind === "deadline" ? "fix" : "review");
  const pick = kinds.some(([k]) => k === arg) ? arg : "all";
  const list = m.prio.items.filter((x) => pick === "all" || of(x) === pick);
  const total = list.reduce((a, x) => a + x.mins, 0);
  view.innerHTML = `<section class="revise-page">
    <span class="kicker lo-kicker">${icon("checklist")}Revision Centre</span>
    <h1>Everything worth doing, best first</h1>
    <p class="sub">Cards, lessons, deadlines and stretch questions from every Gradify site, ranked by how much each will move your learning. About ${total} min in all.</p>
    <div class="seg-chips">${kinds.map(([k, l]) => `<a class="chip" href="#/revise/${k}"${k === pick ? ' aria-current="page"' : ""}>${l} <small>${k === "all" ? m.prio.items.length : m.prio.items.filter((x) => of(x) === k).length}</small></a>`).join("")}</div>
    ${list.length ? `<ol class="r-list">${list.map((x, ix) => `<li><a href="${esc(x.href)}" data-haptic="tap"><span class="r-n">${ix + 1}</span><span class="r-main">${tag(x.tag)}<b>${esc(x.title)}</b><span>${esc(x.why)}</span></span><span class="r-min">${x.mins} min</span></a>${factorsHtml({ ...x, rank: ix })}</li>`).join("")}</ol>` : `<article class="panel glass cb-empty">${art("done", { size: 84 })}<p class="sub">Nothing here right now.</p></article>`}
    ${m.prio.stop.length ? `<article class="panel glass" data-pane="ease"><div class="panel-head"><h3>You can ease off these</h3><span class="pill-dark">${m.prio.stop.length}</span></div><p class="sub">Strong and lasting. Gradify brings each back before you'd forget, so time is better spent elsewhere.</p><div class="i-chips">${m.prio.stop.map((c) => `<span class="i-chip static">${esc(c.name)}</span>`).join("")}</div></article>` : ""}
  </section>`;
  view.querySelectorAll("[data-haptic]").forEach((a) => a.addEventListener("click", () => haptic(a.dataset.haptic)));
}

// ---------- Ask Gradify, inside Gradify AI ----------
export function askHtml(initial) {
  return `<article class="panel glass i-ask">
    <div class="panel-head"><h3>${icon("sparkles")} Ask Gradify about your learning</h3><span class="pill-dark">From your evidence</span></div>
    <form class="widget-ask" id="ask-form"><label class="sr-only" for="ask-q">Your question</label><input id="ask-q" value="${esc(initial || "")}" placeholder="e.g. What am I most likely to forget?" maxlength="160" autocomplete="off"><button class="cp-pill dark" type="submit">Ask</button></form>
    <div class="i-chips">${QUESTIONS.map((q) => `<button type="button" class="i-chip" data-q="${esc(q)}">${esc(q)}</button>`).join("")}</div>
    <div class="i-answer" id="ask-out" aria-live="polite"></div>
  </article>`;
}
export function wireAsk(view, m, ctx = {}) {
  const out = view.querySelector("#ask-out"), input = view.querySelector("#ask-q");
  const turns = [];
  const run = (q) => {
    if (!q) return;
    haptic("tap");
    const a = answer(q, { concepts: m.concepts, preds: m.preds, prio: m.prio, intel: m.intel, dailyMinutes: m.dailyMinutes, existing: m.blocks, now: Date.now() });
    out.innerHTML = `<p class="i-q">${esc(q)}</p><p class="i-lead">${esc(a.lead)}</p>${a.items.length ? `<ol>${a.items.map((x) => `<li>${x.href ? `<a href="${esc(x.href)}">` : "<span>"}<b>${esc(x.title)}</b>${x.detail ? `<em>${esc(x.detail)}</em>` : ""}${x.href ? "</a>" : "</span>"}</li>`).join("")}</ol>` : ""}${a.note ? `<p class="small muted">${esc(a.note)}</p>` : ""}`;
    out.classList.remove("in"); void out.offsetWidth; out.classList.add("in");
    import("./motion.js").then((m) => m.stream(out.querySelector(".i-lead"))).catch(() => {});
    // Gradify AI (Claude) on top, when signed in: it sees the same model and can only point to the actions above
    if (!ctx.ai) { out.insertAdjacentHTML("beforeend", `<p class="small muted">${ctx.signin ? `<a href="#/account">Sign in</a> and Gradify AI will add its own answer, worked out from this same data.` : ""}</p>`); return; }
    const box = document.createElement("div");
    box.className = "i-coach"; box.innerHTML = `<span class="kicker">${icon("sparkles")}Gradify AI</span><p class="i-thinking"><i></i><i></i><i></i> Reading your learning data…</p>`;
    out.append(box);
    askCoach(ctx.store, m, q, turns.slice(-6)).then((r) => {
      turns.push({ role: "learner", text: q }, { role: "coach", text: r.answer });
      box.innerHTML = `<span class="kicker">${icon("sparkles")}Gradify AI</span><p class="i-coach-a">${esc(r.answer)}</p>${r.actions.length ? `<ol class="i-coach-acts">${r.actions.map((a) => `<li><a href="${esc(a.item.href)}" data-haptic="tap"><b>${esc(a.item.title)}</b><em>${esc(a.why)}</em><span>${a.item.mins} min →</span></a></li>`).join("")}</ol>` : ""}<p class="small muted">Gradify AI answers only from your data above, and can't change your plan: it can only suggest what Gradify already offered.</p>`;
      import("./motion.js").then((m) => m.stream(box.querySelector(".i-coach-a"))).catch(() => {});
      box.querySelectorAll("[data-haptic]").forEach((x) => x.addEventListener("click", () => haptic("tap")));
    }).catch((e) => { box.innerHTML = `<span class="kicker">${icon("sparkles")}Gradify AI</span><p class="small muted">${esc(e.message)}${e.upgrade ? ' <a href="/pricing.html">See plans</a>' : ""}</p>`; });
  };
  view.querySelector("#ask-form").addEventListener("submit", (e) => { e.preventDefault(); run(input.value.trim()); });
  view.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => { input.value = b.dataset.q; run(b.dataset.q); }));
  if (input.value.trim()) run(input.value.trim());
}

// ---------- Smart Plan: the intelligent day, the week, and missed-session rescheduling ----------
export function smartPlanHtml(m, dayArg) {
  const target = dayArg === "tomorrow" ? dayKey(m.now + DAY) : m.today;
  const plan = target === m.today ? m.plan : planDay({ items: m.prio.items, day: target, minutes: m.dailyMinutes, intel: m.intel, existing: m.blocks.filter((b) => b.day === target), now: m.now });
  const existing = m.blocks.filter((b) => b.day === target).map((b) => ({ ...b, kind: b.cal, mine: true }));
  const rows = [...existing, ...plan.blocks.map((b) => ({ ...b, suggested: true }))].sort((a, b) => a.start_min - b.start_min);
  const focus = plan.blocks.filter((b) => b.kind !== "break" && b.kind !== "wrap").reduce((a, b) => a + b.end_min - b.start_min, 0);
  return `<article class="i-dayplan">
    <div class="i-dp-head"><div><span class="kicker">${icon("sparkles")}${target === m.today ? "Today's" : "Tomorrow's"} intelligent plan</span><h2>${dateLabel(target, { weekday: "long", day: "numeric", month: "long" })}</h2>
      <p class="sub">${focus ? `${focus} min of focused study, fitted to your free time (${(target === m.today || ![0, 6].includes(new Date(`${target}T12:00:00`).getDay()) ? m.intel.weekday : m.intel.weekend).map((w) => `${hhmm(w.from)}–${hhmm(w.to)}`).join(", ")}) and your ${m.dailyMinutes}-minute day.` : "No study time left in this day's availability. Change your hours in Intelligence."}</p></div>
      <div class="seg-chips"><a class="chip" href="#/plan"${target === m.today ? ' aria-current="page"' : ""}>Today</a><a class="chip" href="#/plan/tomorrow"${target !== m.today ? ' aria-current="page"' : ""}>Tomorrow</a></div></div>
    ${rows.length ? `<ol class="i-timeline big">${rows.map((b) => `<li class="${EXT.includes(b.cal) ? "is-external" : ""} ${b.kind === "break" ? "is-break" : ""} ${b.suggested ? "is-suggested" : ""} ${b.done ? "is-done" : ""}">
      <time>${fmtRange(b)}</time><span class="i-dot" aria-hidden="true"></span>
      <span class="i-tl-main"><b>${esc(b.title)}</b>${b.tag && b.suggested ? tag(b.tag) : ""}<em>${b.suggested ? esc(b.why || "") : b.done ? "Done" : b.title === FOCUS && b.auto ? `Gradify picks the task when you start · now: <a href="${esc(fillFocus(m, b)?.href || "#/revise")}">${esc(fillFocus(m, b)?.title || "your top priority")}</a>` : b.auto ? "Planned by Gradify" : EXT.includes(b.cal) ? (b.cal === "away" ? "Away: nothing planned today" : "From your calendar · never moved") : "Yours: never moved"}</em></span>
      <span class="i-tl-len">${b.end_min - b.start_min} min</span></li>`).join("")}</ol>` : ""}
    <div class="row-actions">${plan.blocks.some((b) => b.kind !== "break") ? `<button type="button" class="cp-pill dark" data-accept-day="${target}">Add this plan to my calendar</button>` : ""}<button type="button" class="cp-pill" data-focus title="Time is reserved now; Gradify chooses the task when you start">Reserve flexible focus blocks</button><span class="small muted">Suggestions only appear in your calendar when you add them.</span></div>
    ${plan.left.length ? `<p class="small muted">Didn't fit: ${esc(plan.left.slice(0, 3).map((x) => x.title).join(", "))}${plan.left.length > 3 ? ` and ${plan.left.length - 3} more` : ""}. They roll into the next day.</p>` : ""}
  </article>`;
}
export function wireSmartPlan(view, m, ctx, dayArg) {
  view.querySelector("[data-accept-day]")?.addEventListener("click", async (e) => {
    const day = e.target.dataset.acceptDay; e.target.disabled = true;
    const plan = day === m.today ? m.plan : planDay({ items: m.prio.items, day, minutes: m.dailyMinutes, intel: m.intel, existing: m.blocks.filter((b) => b.day === day), now: m.now });
    for (const b of plan.blocks.filter((x) => x.kind !== "break" && x.kind !== "wrap")) await ctx.store.saveBlock({ day, start_min: b.start_min, end_min: b.end_min, title: b.title, cal: "study", auto: true });
    complete("Plan added", { sub: "If you miss a session, Gradify moves it." }); ctx.rerender();
  });
  view.querySelector("[data-apply-resched]")?.addEventListener("click", async (e) => { e.target.disabled = true; await applyMoves(m, ctx.store); complete("Rescheduled"); ctx.rerender(); });
}
// the week: each day's due reviews, plus the ranked work spread across days, so nothing is planned twice
export async function planWeek(m, store, cards) {
  let queue = m.prio.items.filter((x) => x.id !== "due");
  let made = 0;
  for (let k = 1; k <= 6; k++) {
    const day = dayKey(m.now + k * DAY), end = Date.parse(`${day}T23:59:59`);
    if (m.blocks.some((b) => b.day === day && b.auto)) continue;
    const due = cards.filter((c) => !c.suspended && c.reps > 0 && Date.parse(c.due_at) <= end && Date.parse(c.due_at) > end - DAY).length;
    const items = [...(due ? [{ id: `due:${day}`, title: `Review about ${due} due ${due === 1 ? "card" : "cards"}`, mins: Math.max(5, Math.ceil((due * 25) / 60)), weight: "light", kind: "review" }] : []), ...queue];
    const plan = planDay({ items, day, minutes: m.dailyMinutes, intel: m.intel, existing: m.blocks.filter((b) => b.day === day), now: m.now });
    const used = new Set(plan.blocks.map((b) => b.id));
    queue = queue.filter((x) => !used.has(x.id));
    for (const b of plan.blocks.filter((x) => x.kind !== "break" && x.kind !== "wrap")) { await store.saveBlock({ day, start_min: b.start_min, end_min: b.end_min, title: b.title, cal: "study", auto: true }); made++; }
  }
  return made;
}
export { reschedule, INTEL_DEFAULTS };

// ---------- Your calendars: a calendar file in, Gradify's plan out ----------
// Files only: a calendar's feed link works like a password, so Gradify doesn't take links (links saved before
// November 2026 were removed; see retiredIntel in kit/intel/calsync.js). The file is read on this device and only busy
// time is kept, plus the exams and deadlines the learner ticks.
const PROVIDERS = [
  ["Google Calendar", "On a computer: Settings → Import & export → Export. Unzip the download and choose the calendar's .ics file."],
  ["Apple Calendar", "On a Mac: choose the calendar, then File → Export → Export…"],
  ["Outlook", "Outlook on the web can't export a file; in Outlook for Windows, File → Save Calendar saves an .ics file."],
  ["University timetable, Moodle, Canvas, Blackboard", "Look for “Export calendar” or “Download .ics”. Download the file rather than copying a link."],
];
const RETIRED_TEXT = (n) => `Gradify no longer keeps calendar links, because a link works like a password to your calendar. ${n === 1 ? "The link you added has" : `The ${n} links you added have`} been removed from Gradify and ${n === 1 ? "isn't" : "aren't"} syncing any more. Events already imported are still in your plan. To bring your calendar up to date, import a fresh .ics file.`;
export function calendarPanelHtml(m) {
  const imported = m.blocks.filter((b) => ["external", "away", "allday", "ext-exam", "ext-deadline"].includes(b.cal) && b.day >= m.today).length;
  const retired = m.intel.calendars_retired;
  return `<article class="panel glass cal-sync" id="calendars">
    <div class="panel-head"><div><h3>${icon("calendar")} Your calendars</h3><p class="sub">Import a calendar file and Gradify plans around your lectures, shifts and plans. They're never moved.</p></div><span class="pill-dark">${imported} upcoming ${imported === 1 ? "event" : "events"}</span></div>
    ${retired?.count && !retired.seen ? `<div class="cal-retired" role="status"><span class="sq">${icon("shield")}</span><div><b>Calendar links have stopped syncing</b><p>${RETIRED_TEXT(retired.count)}</p><button type="button" class="cp-pill" data-retired-ok>Got it</button></div></div>` : ""}
    <div class="row-actions">
      <label class="cp-pill file-pill">${icon("upload")} Import an .ics file<input type="file" accept=".ics,text/calendar" data-ics-file hidden></label>
      <button type="button" class="cp-pill dark" data-export>Export my Gradify plan</button>
      ${imported ? `<button type="button" class="cp-pill dark" data-cal-clear>Remove imported events</button>` : ""}
    </div>
    <p class="cal-syncline small" data-sync-line aria-live="polite"></p>
    <div data-cal-review></div>
    <p class="small muted cal-keep">Your file is read on this device and isn't uploaded. Gradify keeps only when you're busy, labelled “Busy”, plus the exams and deadlines you tick. Titles of other events, locations, notes and guests aren't kept, and you can remove imported events at any time.</p>
    <details class="howto"><summary>Where do I find my calendar file?</summary><ul>${PROVIDERS.map(([n, d]) => `<li><b>${n}</b><span>${d}</span></li>`).join("")}</ul>
      <p class="small muted">To see Gradify's plan in your own calendar, export it and open the file: Apple Calendar, Outlook and Google Calendar (Settings → Import) all accept it.</p></details>
  </article>`;
}
export function wireCalendar(view, m, ctx) {
  const box = view.querySelector("[data-cal-review]");
  let pending = null;
  const fmtWhen = (c) => c.start.toLocaleString("en-GB", c.allDay ? { weekday: "short", day: "numeric", month: "short" } : { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const finish = async (confirmed) => {
    const { importIcsText } = await import("../intel/calsync.js");
    const r = await importIcsText(ctx.store, pending.text, { confirmed });
    const name = pending.name; pending = null; box.innerHTML = "";
    ctx.complete?.(r.added ? `Imported ${r.added} busy ${r.added === 1 ? "time" : "times"} from ${esc(name)}.` : "Nothing new in that file.");
    ctx.rerender();
  };
  view.querySelector("[data-retired-ok]")?.addEventListener("click", async () => {
    await ctx.saveIntel({ calendars_retired: { ...m.intel.calendars_retired, seen: true } }); ctx.rerender();
  });
  view.querySelector("[data-ics-file]")?.addEventListener("change", async (e) => {
    const file = e.target.files[0]; e.target.value = ""; if (!file) return;
    const { readIcsFile, previewIcs } = await import("../intel/calsync.js");
    let text;
    try { text = await readIcsFile(file); } catch (err) { ctx.toast(esc(err.message)); return; }
    const { candidates } = previewIcs(text);
    pending = { text, name: file.name, candidates };
    if (!candidates.length) { await finish(new Map()); return; }
    // possible exams and deadlines: the learner ticks the ones that are (nothing is decided on a keyword alone)
    box.innerHTML = `<div class="cal-review"><p><b>Are any of these exams or deadlines?</b> Tick the ones that are, and Gradify keeps their names and plans revision before them. Anything unticked is kept as “Busy”.</p>
      <ul>${candidates.slice(0, 40).map((c, i) => `<li><label><input type="checkbox" data-cand="${i}"><span><b>${esc(c.title)}</b><em>${esc(fmtWhen(c))}</em></span></label><select data-cand-kind="${i}" aria-label="What is ${esc(c.title)}?"><option value="ext-deadline"${c.kind === "ext-deadline" ? " selected" : ""}>Deadline</option><option value="ext-exam"${c.kind === "ext-exam" ? " selected" : ""}>Exam</option></select></li>`).join("")}</ul>
      ${candidates.length > 40 ? `<p class="small muted">Showing the first 40. The rest are kept as “Busy”.</p>` : ""}
      <div class="row-actions"><button type="button" class="cp-pill" data-cand-go>Import</button><button type="button" class="cp-pill dark" data-cand-cancel>Cancel</button></div></div>`;
  });
  box?.addEventListener("click", async (e) => {
    if (e.target.closest("[data-cand-cancel]")) { pending = null; box.innerHTML = ""; ctx.toast("Nothing was imported."); return; }
    if (!e.target.closest("[data-cand-go]") || !pending) return;
    const confirmed = new Map();
    box.querySelectorAll("[data-cand]").forEach((cb) => { if (cb.checked) { const i = Number(cb.dataset.cand); confirmed.set(pending.candidates[i].id, box.querySelector(`[data-cand-kind="${i}"]`).value); } });
    await finish(confirmed);
  });
  view.querySelector("[data-cal-clear]")?.addEventListener("click", async () => {
    if (!(await confirmDestructive({ title: "Remove the imported events?", body: "Every event imported from a calendar file goes (import the file again to bring them back). Gradify's own sessions and yours stay.", confirm: "Remove them" }))) return;
    const { removeImported } = await import("../intel/calsync.js");
    const n = await removeImported(ctx.store);
    ctx.toast(`Removed ${n} imported ${n === 1 ? "event" : "events"}.`); ctx.rerender();
  });
  // whether the calendar you exported matches the plan (kit/intel/planner.js syncStatus); exporting again sends the
  // changes, with removed sessions as cancelled, and every session keeps its id so nothing is duplicated
  const syncLine = view.querySelector("[data-sync-line]");
  // the same window the calendar and its export use (kit/app/calendar-view.js exportPlan); a failed read says so
  const range = async () => { const { exportRange } = await import("../intel/planner.js"); return ctx.store.listBlocks(...exportRange(m.today)); };
  const showSync = async () => {
    if (!syncLine) return;
    const { syncStatus } = await import("../intel/planner.js");
    let all; try { all = await range(); } catch { syncLine.textContent = "Couldn't check your exported calendar just now."; return; }
    const exp = (ctx.intel?.() || m.intel).calExport, st = syncStatus(all, exp, m.today), n = st.added + st.changed + st.removed.length;
    syncLine.innerHTML = !st.exported ? `${icon("calendar")} Not exported yet: export your plan to see it in your own calendar.`
      : st.upToDate ? `${icon("check")} Your exported calendar is up to date (exported ${esc(ago(new Date(st.at).toISOString()))}).`
      : `${icon("clock")} ${n} ${n === 1 ? "change" : "changes"} since you last exported (${esc(ago(new Date(st.at).toISOString()))}): ${[st.added && `${st.added} new`, st.changed && `${st.changed} moved or renamed`, st.removed.length && `${st.removed.length} removed`].filter(Boolean).join(", ")}. Export again to bring your calendar up to date.`;
  };
  showSync().catch(() => {});
  view.querySelector("[data-export]")?.addEventListener("click", async () => {
    const { exportPlan } = await import("./calendar-view.js");
    // a failed read stops here: nothing downloaded, the last export record kept as it was
    try { await exportPlan(ctx.store, { intel: ctx.intel?.() || m.intel, saveIntel: ctx.saveIntel || (async () => {}), today: m.today }); }
    catch { ctx.toast("Couldn't read your plan to export it, so nothing was exported. Try again in a moment."); return; }
    haptic("tap");
    showSync().catch(() => {});
  });
}

// ---------- knowledge debt ----------
export function debtPanel(m) {
  const d = m.debts || [];
  return `<article class="panel glass k-debt" data-pane="debt"><div class="panel-head"><div><h3>${icon("route")} Knowledge debt</h3><p class="sub">Foundations you haven't secured that are making later topics harder. Fixing the root is quicker than repeating what rests on it.</p></div><span class="pill-dark">${d.length ? `${d.length} root ${d.length === 1 ? "cause" : "causes"}` : "None found"}</span></div>
    ${!d.length ? `<p class="sub">No root causes in your answers: your weak spots don't rest on other weak topics. Gradify checks again after every session.</p>` : `<ul class="debt-list">${d.map((x) => `<li><a href="${esc(x.href)}"><span class="debt-root"><span class="i-tag hot">Root</span><b>${esc(x.name)}</b>${x.site ? `<em>${esc(x.site)}</em>` : ""}</span>
      <span class="debt-arrow" aria-hidden="true">→</span><span class="debt-sym">${x.symptoms.slice(0, 4).map((y) => `<span class="i-chip static">${esc(y.name)}</span>`).join("")}</span>
      <span class="debt-why">${esc(x.why)}${x.because ? ` <i>${esc(x.because)}</i>` : ""}</span><span class="r-min">${x.mins} min</span></a></li>`).join("")}</ul>`}
  </article>`;
}

// ---------- what Gradify has learned about how this learner studies ----------
export function learnedPanel(m) {
  const c = m.cal;
  if (!c) return "";
  const bar = (b) => `<li><span>${esc(b.label)}</span><span class="i-why-bar"><i style="width:${b.rate == null ? 0 : Math.round(b.rate * 100)}%"></i></span><em>${b.n ? `${b.done} of ${b.n} done` : "no plans yet"}</em></li>`;
  return `<article class="panel glass learned" data-pane="learning"><div class="panel-head"><div><h3>${icon("brain")} What Gradify has learned about how you study</h3><p class="sub">From ${c.planned} planned sessions and ${c.answers} timed answers. Gradify changes how it plans only once there's enough evidence.</p></div><span class="pill-dark">${c.enough ? "Learning from you" : "Still watching"}</span></div>
    ${c.notes.length ? `<ul class="learned-notes">${c.notes.map((n) => `<li>${icon("check")}${esc(n)}</li>`).join("")}</ul>` : `<p class="sub">Nothing to change yet. As you complete (or skip) planned sessions, Gradify learns which lengths and times work for you.</p>`}
    <div class="i-grid"><div><h4 class="brief-h">Sessions done, by length</h4><ul class="i-why-list">${c.byLength.map(bar).join("")}</ul></div><div><h4 class="brief-h">Sessions done, by time of day</h4><ul class="i-why-list">${c.byTime.map(bar).join("")}</ul></div></div>
  </article>`;
}
