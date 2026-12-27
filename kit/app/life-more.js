// Gradify Life: the screens beyond the dashboard (kit/app/life-views.js draws #/life and each area).
//   #/lifereview    the weekly life review, step by step, ending with next week's plan
//   #/focus/<id>    Focus Mode: one task, its timer, the next step; non-essential notifications wait
//   #/timeline      the significant things in a life, in order
//   #/graph         the personal knowledge graph, and links worth making
//   #/journal       daily reflection: mood, a prompt, lessons; monthly summaries
//   #/decisions     the decision log: options, why, risks, and what happened
//   #/future        the future self: who you're becoming, linked to goals, habits and skills
//   #/seasons       life seasons (months) and modes (hours)
//   #/vault         the encrypted emergency and important-information vault
//   #/automations   "when X happens, do Y", with who decides each one
//   #/balance       what you say matters against where your time goes
//   #/lifeprivacy   each area's permissions, export, delete, the full history with rollback, and the safeguards
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { startActivity, pauseActivity, resumeActivity, endActivity } from "../native/activity.js";
import { openModal, confirmDestructive } from "../ui/overlay.js";
import { DOMAINS, domainOf } from "../life/domains.js";
import { weeklyReview, timeline, balance, minutesByDomain, resetPlan, localDay } from "../life/intel.js";
import { rank, dayKey } from "../life/schedule.js";
import { graphOf, layout, suggestLinks } from "../life/graph.js";
import { TRIGGERS, ACTIONS, makeRule, tierOf, evaluate, ruleFromText, ruleTier } from "../life/automation.js";
import { SEASONS, MODES, currentSeason } from "../life/modes.js";
import { inventory, exportBundle, receipt, verifyReceipt, SAFEGUARDS } from "../life/privacy.js";
import { SECTIONS as VAULT, seal, open as unseal, passphraseProblem } from "../life/vault.js";
import { link } from "../life/model.js";
import { widget, listHtml, wireLife, when, hueOf, statusHtml, pageHead, complete } from "./life-ui.js";
import { voiceButton, wireVoice, consent } from "./life-tools.js";

const DAY = 864e5;
export const MORE_ROUTES = ["lifereview", "focus", "timeline", "graph", "journal", "decisions", "future", "seasons", "vault", "automations", "balance", "lifeprivacy"];

// ---------- weekly review ----------
function renderReview({ view, ctx }) {
  const now = new Date(), wr = weeklyReview(ctx.records(), { now }), s = ctx.settings();
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Weekly life review", kickerIcon: "checklist", title: "Your week, reviewed", sub: `Calendar, money, goals, tasks, health, people and home, in five steps. ${s.lastReview ? `Last review ${esc(when(s.lastReview, { time: false }))}.` : "About ten minutes."}` })}
    ${wr.steps.map((st, i) => widget({ title: `${i + 1}. ${st.title}`, body: st.items.length ? `<ul class="l-notice">${st.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "", state: st.items.length ? "ready" : "empty", empty: st.empty,
      actions: st.id === "loops" && wr.staleIds.length ? `<button class="l-mini" id="rv-archive">Archive these ${wr.staleIds.length}</button><a class="l-mini" href="#/lifeinbox">Sort them</a>` : st.id === "plan" && st.items.length ? `<button class="btn btn-light lg btn-sm" id="rv-plan"><span>Put next week in the plan</span></button>` : "" })).join("")}
    <div class="row-actions"><button class="btn btn-light lg btn-sm" id="rv-done"><span>Finish the review</span></button><button class="btn btn-ghost lg btn-sm" id="rv-reset"><span>Too much? Start fresh</span></button></div></section>`;
  view.querySelector("#rv-archive")?.addEventListener("click", () => { for (const id of wr.staleIds) ctx.repo.archive(id); ctx.say(`Archived ${wr.staleIds.length}. Bring any back from its area's Archived list.`); haptic("success"); ctx.rerender(); });
  view.querySelector("#rv-plan")?.addEventListener("click", async () => { await ctx.schedule(rank(ctx.records(), { now: new Date() }).slice(0, 7).map((x) => x.rec)); ctx.rerender(); });
  view.querySelector("#rv-done").addEventListener("click", () => { ctx.saveSettings({ lastReview: new Date().toISOString() }); haptic("complete"); ctx.say("Review done. See you next week."); location.hash = "#/life"; });
  view.querySelector("#rv-reset").addEventListener("click", () => {
    const rp = resetPlan(ctx.records(), { now: new Date() });
    openModal({ title: "Start fresh?", body: `<p class="gx-confirm">${esc(rp.message)} Habits keep their history: consistency is a percentage, so a gap doesn't wipe anything.</p>`, actions: [{ label: "Not now", value: false }, { label: "Start fresh", primary: true, run: () => { for (const id of rp.archive) ctx.repo.archive(id, { who: "you" }); ctx.say(rp.message, { undo: () => { for (const id of rp.archive) ctx.repo.restore(id); ctx.rerender(); } }); haptic("success"); ctx.rerender(); } }] });
  });
}

// ---------- focus mode ----------
let focusTimer = null;
const ROUNDS = 2, dots = (n) => `${Array.from({ length: ROUNDS }, (_, i) => `<span class="${i < n ? "on" : ""}"></span>`).join("")}<em>${n}/${ROUNDS}</em>`;
function renderFocus({ view, ctx }, id) {
  // through the same visibility as every Life screen (areas that are off, the device lock)
  const rec = (id && ctx.records().find((r) => r.id === id)) || rank(ctx.records(), { now: new Date() })[0]?.rec;
  clearInterval(focusTimer);
  if (!rec) { view.innerHTML = `<section class="lifeos-page life-page">${widget({ title: "Focus", state: "empty", empty: "Nothing open to focus on. Capture something on the Life dashboard.", actions: `<a class="btn btn-light lg btn-sm" href="#/life"><span>Life</span></a>` })}</section>`; return; }
  const steps = rec.extra?.checklist || [], nextStep = steps.find((x) => !x.done)?.text || "";
  let left = (rec.mins || 25) * 60, total = left, rounds = 0, running = false, worked = 0, since = 0, onLock = false; // seconds actually spent, for planned vs actual
  const tally = () => { if (since) { worked += (Date.now() - since) / 1000; since = 0; } };
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  document.documentElement.classList.add("life-focus");
  view.innerHTML = `<div class="l-focus" role="dialog" aria-modal="true" aria-label="Focus mode"><div class="l-focus-in">
    <span class="kicker" style="justify-content:center">${icon(domainOf(rec.domain).icon)}${esc(domainOf(rec.domain).label)} · Focus</span>
    <h1>${esc(rec.title)}</h1>
    ${rec.notes ? `<p class="sub">${esc(rec.notes.slice(0, 280))}</p>` : ""}
    <div class="l-clock" aria-live="off" id="fc-clock">${fmt(left)}</div>
    <div class="l-ticks" id="fc-ticks" style="--p:0" aria-hidden="true"><i></i></div><p class="l-dots" id="fc-dots" aria-label="Rounds finished">${dots(0)}</p>
    <div class="l-chips" style="justify-content:center">${[15, 25, 50, 90].map((m) => `<button class="l-mini${(rec.mins || 25) === m ? " on" : ""}" data-m="${m}">${m} min</button>`).join("")}</div>
    <p style="text-align:center"><button type="button" class="l-note-pill" id="fc-notebtn">+ Add a note</button></p><textarea id="fc-note" class="l-note" rows="3" maxlength="500" placeholder="A thought to keep with this task" aria-label="Note" hidden></textarea>
    ${nextStep ? `<p><b>Next step:</b> ${esc(nextStep)}</p>` : ""}
    <div class="row-actions"><button class="btn btn-light lg" id="fc-go"><span>Start</span></button><button class="btn btn-ghost lg" id="fc-done" data-id="${esc(rec.id)}"><span>Done</span></button><a class="btn btn-ghost lg" href="#/life" id="fc-exit"><span>Leave Focus</span></a></div>
    <p class="sub">Notifications that can wait are held until you leave.</p></div></div>`;
  const clock = view.querySelector("#fc-clock"), go = view.querySelector("#fc-go"), ticks = view.querySelector("#fc-ticks"), dotsEl = view.querySelector("#fc-dots"), noteEl = view.querySelector("#fc-note");
  view.querySelector("#fc-notebtn").addEventListener("click", (e) => { noteEl.hidden = !noteEl.hidden; e.currentTarget.textContent = noteEl.hidden ? "+ Add a note" : "Hide the note"; if (!noteEl.hidden) noteEl.focus(); });
  const stop = () => { clearInterval(focusTimer); tally(); running = false; if (onLock) pauseActivity(left); go.querySelector("span").textContent = "Resume"; };
  go.addEventListener("click", () => {
    if (running) { stop(); return; }
    running = true; since = Date.now(); go.querySelector("span").textContent = "Pause"; haptic("tap");
    if (onLock) resumeActivity(left); else onLock = startActivity(rec.title, left);   // the Lock Screen and Dynamic Island clock (iPhone, iOS 16.1+)
    const end = Date.now() + left * 1000;
    focusTimer = setInterval(() => { left = Math.max(0, Math.round((end - Date.now()) / 1000)); clock.textContent = fmt(left); ticks.style.setProperty("--p", String(1 - left / total)); if (!left) { rounds++; dotsEl.innerHTML = dots(rounds); stop(); endActivity(); onLock = false; haptic("complete"); clock.textContent = "Time"; go.querySelector("span").textContent = "Start another"; go.disabled = true; ctx.say(`Focus block finished: ${rec.title}. Pick a length to start another.`); } }, 500);
  });
  view.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { if (running) return; endActivity(); onLock = false; left = total = Number(b.dataset.m) * 60; ticks.style.setProperty("--p", "0"); go.disabled = false; go.querySelector("span").textContent = "Start"; clock.textContent = fmt(left); view.querySelectorAll("[data-m]").forEach((x) => x.classList.toggle("on", x === b)); haptic("select"); }));
  view.querySelector("#fc-done").addEventListener("click", () => { clearInterval(focusTimer); tally(); endActivity(); const note = noteEl.value.trim(); if (note) { const c0 = ctx.repo.get(rec.id); if (c0) ctx.repo.save({ ...c0, notes: `${c0.notes ? `${c0.notes}\n` : ""}${note}`.slice(0, 4000) }, { what: "note from Focus" }); }
    const cur = ctx.repo.get(rec.id), actual = Math.round(worked / 60); if (cur && cur.status !== "done") complete(ctx, cur, { extra: actual ? { actualMins: (cur.extra?.actualMins || 0) + actual } : {}, what: actual ? `done in Focus (${actual} min)` : "done in Focus" }); haptic("complete"); ctx.say(`Done: ${rec.title}`, { undo: () => { ctx.repo.undo(); } }); location.hash = "#/life"; });
  addEventListener("hashchange", () => { clearInterval(focusTimer); endActivity(); document.documentElement.classList.remove("life-focus"); }, { once: true });
}

// ---------- timeline ----------
function renderTimeline({ view, ctx }) {
  const tl = timeline(ctx.repo.all()).reverse();
  const byYear = new Map(); for (const t of tl) { const y = t.at.slice(0, 4); (byYear.get(y) || byYear.set(y, []).get(y)).push(t); }
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Life timeline", kickerIcon: "route", title: "Your timeline", sub: "Achievements, trips, projects, milestones, decisions and memories, in order.", actions: `<button class="btn btn-light lg btn-sm" data-life="add" data-domain="goals" data-type="memory"><span>+ A moment</span></button>` })}
    ${tl.length ? [...byYear].map(([y, list]) => widget({ title: y, body: `<ol class="l-tl">${list.map((t) => `<li style="--hue:${hueOf(t.domain)}"><time>${esc(new Date(t.at).toLocaleDateString("en-GB", { day: "numeric", month: "long" }))} · ${esc(domainOf(t.domain).label)}</time><a href="#/life/r/${esc(t.id)}"><b>${esc(t.title)}</b></a> ${t.done ? statusHtml("ok") : ""}</li>`).join("")}</ol>` })).join("")
      : widget({ title: "Nothing yet", state: "empty", empty: "Finished goals and projects, trips, decisions and moments you add will build your timeline." })}</section>`;
  wireLife(view, ctx);
}

// ---------- knowledge graph ----------
function renderGraph({ view, ctx }) {
  const all = ctx.records(), g = graphOf(all), W = 800, H = 520, pos = layout(g, { w: W, h: H }), sug = suggestLinks(all);
  const byId = new Map(all.map((r) => [r.id, r]));
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Personal knowledge graph", kickerIcon: "share", title: "How your life connects", sub: "Goals, people, projects, trips, tasks and notes, and the links between them. Select one to open it." })}
    <div class="life-grid"><div class="life-col">${widget({ title: `${g.nodes.length} records · ${g.edges.length} links`, state: g.nodes.length ? "ready" : "empty", empty: "Link records from their pages (a task to the goal it moves forward, a booking to its trip) and the graph draws itself.",
      body: `<svg class="l-graph" viewBox="0 0 ${W} ${H}" role="img" aria-label="Graph of ${g.nodes.length} connected records">${g.edges.map((e) => pos[e.from] && pos[e.to] ? `<line x1="${pos[e.from].x}" y1="${pos[e.from].y}" x2="${pos[e.to].x}" y2="${pos[e.to].y}"/>` : "").join("")}
        ${g.nodes.map((n) => `<a href="#/life/r/${esc(n.id)}"><title>${esc(n.title)} (${esc(domainOf(n.domain).label)})</title><circle cx="${pos[n.id].x}" cy="${pos[n.id].y}" r="${7 + Math.min(8, n.links.length * 2)}" fill="${hueOf(n.domain)}"/><text x="${pos[n.id].x + 12}" y="${pos[n.id].y + 4}">${esc(n.title.slice(0, 26))}</text></a>`).join("")}</svg>` })}</div>
    <div class="life-col">${widget({ icon: "bulb", title: "Connections you might have missed", state: sug.length ? "ready" : "empty", empty: "Nothing obvious. Tags, places and people's names in your records suggest links here.",
      body: `<ul class="l-list">${sug.map((x, i) => `<li><span class="l-main"><b>${esc(byId.get(x.from)?.title)} ↔ ${esc(byId.get(x.to)?.title)}</b><small>${esc(x.because)}</small></span><button class="l-mini" data-sug="${i}">Link</button></li>`).join("")}</ul>` })}
      ${widget({ title: "Key", body: `<div class="l-chips">${DOMAINS.filter((d) => g.nodes.some((n) => n.domain === d.id)).map((d) => `<span class="l-tag"><span style="width:8px;height:8px;border-radius:50%;background:${hueOf(d.id)}"></span>${esc(d.label)}</span>`).join("")}</div>` })}</div></div></section>`;
  view.querySelectorAll("[data-sug]").forEach((b) => b.addEventListener("click", () => { const x = sug[b.dataset.sug]; ctx.repo.save(link(ctx.repo.get(x.from), x.to, x.rel), { who: "suggestion", what: `linked: ${x.because}` }); haptic("success"); ctx.rerender(); }));
}

// ---------- journal ----------
const PROMPTS = ["What went well today, and why?", "What drained you, and what would make it lighter?", "What did you learn today?", "Who made your day better?", "What are you looking forward to?", "What would you tell yourself a week ago?", "What's one thing you'd do differently?"];
function renderJournal({ view, ctx }) {
  const entries = ctx.repo.all().filter((r) => r.type === "journal" && !r.archived).sort((a, b) => b.created - a.created);
  const todays = entries.find((e) => localDay(e.created) === localDay(Date.now())); // the local day, not UTC's
  const prompt = PROMPTS[new Date().getDate() % PROMPTS.length];
  const months = new Map(); for (const e of entries) { const k = localDay(e.created).slice(0, 7); (months.get(k) || months.set(k, []).get(k)).push(e); }
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Journal and reflection", kickerIcon: "feather", title: "Today's reflection", sub: "Private: never shared, never sent to an AI." })}
    <div class="life-grid"><div class="life-col">${widget({ title: prompt, body: `<form id="jn" class="l-form"><label class="wide">Mood<div class="l-pulse">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-mood="${n}" aria-pressed="${todays?.value === n}">${["", "Rough", "Low", "OK", "Good", "Great"][n]}</button>`).join("")}</div></label>
      <label class="wide">Reflection ${voiceButton("jn-v")}<textarea name="notes" placeholder="Write or speak as much or as little as you like.">${esc(todays?.notes || "")}</textarea></label>
      <label class="wide">Lesson learned (optional)<input name="lesson" value="${esc(todays?.extra?.lesson || "")}"></label><button class="btn btn-light lg btn-sm"><span>Save</span></button></form>` })}</div>
    <div class="life-col">${[...months].slice(0, 6).map(([m, list]) => { const moods = list.filter((e) => e.value).map((e) => e.value); return widget({ title: new Date(`${m}-01T12:00`).toLocaleDateString("en-GB", { month: "long", year: "numeric" }), metric: String(list.length), metricLabel: `entr${list.length === 1 ? "y" : "ies"}${moods.length ? ` · average mood ${(moods.reduce((a, b) => a + b, 0) / moods.length).toFixed(1)}/5` : ""}`, body: `<ul class="l-notice">${list.filter((e) => e.extra?.lesson).slice(0, 5).map((e) => `<li>${esc(e.extra.lesson)}</li>`).join("") || "<li class=\"sub\">No lessons noted.</li>"}</ul>` }); }).join("") || widget({ title: "Your months", state: "empty", empty: "Monthly summaries appear as you write." })}</div></div></section>`;
  wireVoice(view, "#jn-v", view.querySelector("#jn textarea"), { append: true });
  let mood = todays?.value ?? null;
  view.querySelectorAll("[data-mood]").forEach((b) => b.addEventListener("click", () => { mood = Number(b.dataset.mood); view.querySelectorAll("[data-mood]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); haptic("select"); }));
  const openedOn = localDay(Date.now());
  view.querySelector("#jn").addEventListener("submit", (e) => { e.preventDefault(); const f = new FormData(e.target);
    // left open past midnight: never overwrite yesterday's entry; this one becomes today's (or joins it)
    let base = todays; if (localDay(Date.now()) !== openedOn) { base = ctx.repo.all().find((x) => x.type === "journal" && !x.archived && localDay(x.created) === localDay(Date.now())) || null; ctx.say("It's a new day, so this is saved as today's entry. Yesterday's is unchanged."); }
    ctx.repo.save({ ...(base || {}), type: "journal", domain: "goals", title: `Journal, ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`, value: mood, notes: f.get("notes"), private: true, extra: { ...(base?.extra || {}), lesson: f.get("lesson"), prompt } }); haptic("success"); ctx.say("Saved to your journal."); ctx.rerender(); });
}

// ---------- decision log ----------
function renderDecisions({ view, ctx }) {
  const list = ctx.repo.all().filter((r) => r.type === "decision" && !r.archived).sort((a, b) => b.created - a.created);
  const dueReview = list.filter((d) => d.due && Date.parse(d.due) <= Date.now() && !d.extra?.outcome);
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Decision log", kickerIcon: "scales", title: "Decisions", sub: "Record what you decided, the options, why, and the risks. Come back later to learn from your own judgement." })}
    <div class="life-grid"><div class="life-col">${widget({ title: "A new decision", body: `<form id="dc" class="l-form"><label class="wide">The decision<input name="title" required maxlength="200"></label><label class="wide">Options you considered (one per line)<textarea name="options"></textarea></label><label class="wide">Why you chose this<textarea name="why"></textarea></label><label class="wide">Risks you accepted<textarea name="risks"></textarea></label><label>Review it on<input name="due" type="date"></label><button class="btn btn-light lg btn-sm"><span>Record it</span></button></form>` })}</div>
    <div class="life-col">${dueReview.length ? widget({ icon: "bell", title: "Time to look back", status: "caution", body: dueReview.map((d) => `<form class="l-form" data-out="${esc(d.id)}"><label class="wide"><b>${esc(d.title)}</b> (decided ${esc(when(new Date(d.created).toISOString(), { time: false }))}). How did it turn out?<textarea name="o"></textarea></label><button class="l-mini">Save</button></form>`).join("") }) : ""}
      ${widget({ title: "Your decisions", state: list.length ? "ready" : "empty", empty: "None recorded yet.", body: list.map((d) => `<details><summary><b>${esc(d.title)}</b> <span class="sub">${esc(when(new Date(d.created).toISOString(), { time: false }))}</span></summary>${d.extra?.options?.length ? `<p class="sub">Options: ${esc(d.extra.options.join(" · "))}</p>` : ""}${d.why ? `<p>Why: ${esc(d.why)}</p>` : ""}${d.extra?.risks ? `<p>Risks: ${esc(d.extra.risks)}</p>` : ""}${d.extra?.outcome ? `<p>${statusHtml("ok")} Outcome: ${esc(d.extra.outcome)}</p>` : d.due ? `<p class="sub">Review on ${esc(when(d.due, { time: false }))}</p>` : ""}</details>`).join("") })}</div></div></section>`;
  view.querySelector("#dc").addEventListener("submit", (e) => { e.preventDefault(); const f = new FormData(e.target); ctx.repo.save({ type: "decision", domain: "goals", title: f.get("title"), why: f.get("why"), due: f.get("due") ? new Date(`${f.get("due")}T09:00`).toISOString() : null, extra: { options: String(f.get("options")).split("\n").map((s) => s.trim()).filter(Boolean), risks: f.get("risks") } }); haptic("success"); ctx.rerender(); });
  view.querySelectorAll("[data-out]").forEach((f) => f.addEventListener("submit", (e) => { e.preventDefault(); const d = ctx.repo.get(f.dataset.out); ctx.repo.save({ ...d, extra: { ...d.extra, outcome: e.target.o.value } }, { what: "reviewed" }); haptic("success"); ctx.rerender(); }));
}

// ---------- future self ----------
function renderFuture({ view, ctx }) {
  const all = ctx.records(), vis = all.find((r) => r.type === "vision" && !r.archived);
  const linked = vis ? all.filter((r) => r.links.some((l) => l.to === vis.id) || vis.links.some((l) => l.to === r.id)) : [];
  const cands = all.filter((r) => ["goal", "habit", "skill", "project", "trip"].includes(r.type) && !linked.includes(r));
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Future self", kickerIcon: "star", title: vis ? vis.title : "Who are you becoming?", sub: "A picture of the person you're working towards, tied to the concrete goals, habits, skills and projects that get you there." })}
    <div class="life-grid"><div class="life-col">${widget({ title: vis ? "Your vision" : "Describe them", body: `<form id="fs" class="l-form"><label class="wide">In a sentence<input name="title" value="${esc(vis?.title || "")}" placeholder="A calm, fit data scientist living in Sydney"></label><label class="wide">What their days look like, and why it matters to you<textarea name="why">${esc(vis?.why || "")}</textarea></label><label>By<input name="due" type="date" value="${esc(vis?.due ? dayKey(new Date(vis.due)) : "")}"></label><button class="btn btn-light lg btn-sm"><span>Save</span></button></form>` })}</div>
    <div class="life-col">${vis ? widget({ icon: "share", title: "What gets you there", body: `${listHtml(linked, { showDomain: true, actions: false }) || `<p class="lw-empty">Nothing linked yet.</p>`}${cands.length ? `<form id="fs-l" class="l-form" style="grid-template-columns:1fr auto"><select name="to" aria-label="Goal, habit, skill or project">${cands.map((c) => `<option value="${esc(c.id)}">${esc(c.title)} (${esc(c.type)})</option>`).join("")}</select><button class="l-mini">Link</button></form>` : `<p class="sub">Add goals, habits or skills in their areas to link them here.</p>`}` }) : ""}</div></div></section>`;
  view.querySelector("#fs").addEventListener("submit", (e) => { e.preventDefault(); const f = new FormData(e.target); if (!String(f.get("title")).trim()) return; ctx.repo.save({ ...(vis || {}), type: "vision", domain: "goals", title: f.get("title"), why: f.get("why"), due: f.get("due") ? new Date(`${f.get("due")}T09:00`).toISOString() : null }); haptic("success"); ctx.rerender(); });
  view.querySelector("#fs-l")?.addEventListener("submit", (e) => { e.preventDefault(); ctx.repo.save(link(ctx.repo.get(e.target.to.value), vis.id, "supports"), { what: "linked to your future self" }); haptic("success"); ctx.rerender(); });
}

// ---------- seasons and modes ----------
const x0 = (r) => (r.start ? Date.parse(r.start) : null);
function renderSeasons({ view, ctx }) {
  const cur = currentSeason(ctx.records(), new Date()), s = ctx.settings();
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Life seasons", kickerIcon: "leaf", title: cur.label, sub: `${esc(cur.blurb)}${cur.rec?.end ? `, until ${esc(when(cur.rec.end, { time: false }))}` : ""}.` })}
    <div class="life-grid"><div class="life-col">${widget({ title: "Declare a season", body: `<form id="ss" class="l-form"><label>Season<select name="k">${Object.entries(SEASONS).map(([k, v]) => `<option value="${k}" ${k === cur.key ? "selected" : ""}>${esc(v.label)}</option>`).join("")}</select></label><label>From<input type="date" name="start" value="${dayKey(new Date())}"></label><label>Until<input type="date" name="end"></label><button class="btn btn-light lg btn-sm"><span>Start this season</span></button></form><ul class="l-list">${Object.values(SEASONS).map((v) => `<li><span class="l-main"><b>${esc(v.label)}</b><small>${esc(v.blurb)}</small></span></li>`).join("")}</ul>` })}</div>
    <div class="life-col">${widget({ title: "Mode, for now", body: `<div class="l-picks">${Object.entries(MODES).map(([k, v]) => `<button type="button" class="l-pick" data-mode="${k}" aria-pressed="${(s.mode || "normal") === k}"><span>${esc(v.label)}<small>${esc(v.blurb || "Everything as usual")}</small></span></button>`).join("")}</div>`, foot: "Modes reorder your areas and quieten the rest. Nothing is deleted or hidden for good." })}</div></div></section>`;
  view.querySelector("#ss").addEventListener("submit", (e) => { e.preventDefault(); const f = new FormData(e.target), k = f.get("k");
    // check the new season first; the current one ends only if the new one is valid
    const st = Date.parse(`${f.get("start")}T00:00`), en = f.get("end") ? Date.parse(`${f.get("end")}T23:59`) : null;
    if (!SEASONS[k] || !Number.isFinite(st) || (en != null && !(en > st))) { ctx.say("Give the season a start date, and an end after it (or no end)."); haptic("warn"); return; }
    // the current season runs until the new one starts (no gap); one scheduled for later than that is left alone
    for (const r of ctx.repo.all().filter((x) => x.type === "season" && !x.archived && (!x.end || Date.parse(x.end) >= st) && (!x.start || Date.parse(x.start) <= st))) {
      // one that starts at the same moment is replaced; an earlier one ends just before the new one
      if (x0(r) === st) ctx.repo.archive(r.id); else ctx.repo.save({ ...r, end: new Date(st - 6e4).toISOString() }, { what: "season ended" });
    } ctx.repo.save({ type: "season", domain: "goals", title: SEASONS[k].label, start: new Date(`${f.get("start")}T00:00`).toISOString(), end: f.get("end") ? new Date(`${f.get("end")}T23:59`).toISOString() : null, extra: { season: k } }); haptic("success"); ctx.rerender(); });
  view.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { ctx.saveSettings({ mode: b.dataset.mode }); haptic("select"); if (b.dataset.mode === "focus") location.hash = "#/focus"; else ctx.rerender(); }));
}

// ---------- emergency vault ----------
let vaultPass = null, vaultOpen = null, vaultVisit = 0;
function renderVault({ view, ctx }) {
  // an unlock that finishes after the learner has left this visit is thrown away, never shown later
  const visit = ++vaultVisit, here = () => visit === vaultVisit && location.hash.startsWith("#/vault");
  addEventListener("hashchange", () => { if (!location.hash.startsWith("#/vault")) { vaultVisit++; vaultPass = null; vaultOpen = null; } }, { once: true });
  const sealed = ctx.repo.meta("_vault", null);
  const lockOnLeave = () => addEventListener("hashchange", () => { vaultPass = null; vaultOpen = null; }, { once: true });
  const head = pageHead({ kicker: "Emergency and important information", kickerIcon: "lock", title: "Your vault", sub: "Encrypted on this device with your passphrase (AES-256, PBKDF2). Gradify stores only ciphertext and can't open it. Forget the passphrase and nobody can, including Gradify." });
  if (!vaultOpen) {
    view.innerHTML = `<section class="lifeos-page life-page">${head}${widget({ icon: "lock", title: sealed ? "Unlock your vault" : "Create your vault", body: `<form id="vt" class="l-form"><label class="wide">Passphrase<input name="p" type="password" autocomplete="${sealed ? "current-password" : "new-password"}" minlength="12" required></label>${sealed ? "" : `<label class="wide">Again<input name="p2" type="password" autocomplete="new-password" required></label><p class="wide sub">Write it down somewhere safe. There's no reset.</p>`}<button class="btn btn-light lg btn-sm"><span>${sealed ? "Unlock" : "Create"}</span></button></form><p class="lw-err" id="vt-err" hidden></p>`, foot: sealed ? `Last saved ${esc(when(sealed.at))}` : "" })}</section>`;
    view.querySelector("#vt").addEventListener("submit", async (e) => {
      e.preventDefault(); const f = new FormData(e.target), p = String(f.get("p")), err = view.querySelector("#vt-err");
      try {
        let opened;
        if (!sealed) { if (p !== f.get("p2")) throw new Error("Those don't match."); const pr = passphraseProblem(p); if (pr) throw new Error(pr); const enc = await seal({}, p); if (ctx.repo.meta("_vault", null)) return; /* another submit made it first */ ctx.repo.putMeta("_vault", enc); opened = {}; }
        else opened = await unseal(sealed, p);
        if (!here()) return; // left while it was working
        vaultOpen = opened; vaultPass = p; // only once it's saved (or opened) and still this visit
        haptic("success"); renderVault({ view, ctx });
      } catch (x) { err.hidden = false; err.textContent = x.message; haptic("warn"); }
    });
    return;
  }
  lockOnLeave();
  view.innerHTML = `<section class="lifeos-page life-page l-vault">${head}<form id="vt-e">${VAULT.map(([k, t, sub]) => widget({ title: t, body: `<div class="l-form"><label class="wide">${esc(sub)}<textarea name="${k}" maxlength="1000">${esc(vaultOpen[k] || "")}</textarea></label></div>` })).join("")}
    <div class="row-actions"><button class="btn btn-light lg btn-sm"><span>Save and lock</span></button><button type="button" class="btn btn-ghost lg btn-sm" id="vt-print"><span>Print an emergency sheet</span></button><button type="button" class="btn btn-ghost lg btn-sm" id="vt-lock"><span>Lock without saving</span></button></div></form></section>`;
  view.querySelector("#vt-e").addEventListener("submit", async (e) => { e.preventDefault(); const c = Object.fromEntries(new FormData(e.target)); const sealedNow = await seal(c, vaultPass);
    // the account keeps entries under 16 KB, and encryption makes text bigger: too big would never sync
    if (JSON.stringify(sealedNow).length > 15000) { ctx.say("That's more than the vault can keep in one piece. Shorten a section (emoji and accents take more room)."); haptic("warn"); return; }
    ctx.repo.putMeta("_vault", sealedNow); vaultOpen = null; vaultPass = null; haptic("success"); ctx.say("Vault encrypted and locked."); if (here()) renderVault({ view, ctx }); }); // saved either way; redrawn only if still here
  view.querySelector("#vt-lock").addEventListener("click", () => { vaultOpen = null; vaultPass = null; renderVault({ view, ctx }); });
  // printed from this page (a print-only sheet), so no popup is needed; the sheet is removed straight after
  view.querySelector("#vt-print").addEventListener("click", () => {
    const c = Object.fromEntries(new FormData(view.querySelector("#vt-e")));
    const sheet = Object.assign(document.createElement("div"), { className: "l-print-sheet" });
    sheet.innerHTML = `<h1>Emergency information</h1>${VAULT.map(([k, t]) => `<h2>${esc(t)}</h2><p>${esc(c[k] || "–")}</p>`).join("")}`;
    document.body.append(sheet); document.documentElement.classList.add("l-printing");
    const done = () => { sheet.remove(); document.documentElement.classList.remove("l-printing"); };
    addEventListener("afterprint", done, { once: true }); print(); setTimeout(done, 60e3);
  });
}

// ---------- automations ----------
function renderAutomations({ view, ctx }) {
  const rules = ctx.rules(), hits = evaluate(rules, ctx.records(), { now: new Date(), fired: ctx.fired() });
  const tierWord = (t) => (t === 1 ? "Done quietly, logged" : t === 2 ? "Suggested for your yes" : "Never on its own: drafts only");
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Life automation builder", kickerIcon: "forge", title: "When this happens, do that", sub: "Every rule starts off. Quiet housekeeping happens by itself and is logged; changes to your plan are suggested; messages, money and deleting are never done for you." })}
    <div class="life-grid"><div class="life-col">${widget({ title: "Your rules", body: `<ul class="l-list">${rules.map((r, i) => `<li><label class="l-main" style="flex-direction:row;align-items:center;gap:10px"><input type="checkbox" data-rule="${i}" ${r.enabled ? "checked" : ""} style="width:20px;height:20px"><span><b>${esc(r.name)}</b><br><small>${esc(TRIGGERS[r.on])}${r.when?.days != null ? ` (${r.when.days} days)` : ""} → ${esc(ACTIONS[r.then.do].label)} · ${esc(tierWord(tierOf(r.then.do)))}</small></span></label><button class="l-mini" data-del="${i}" aria-label="Delete rule">×</button></li>`).join("")}</ul>`,
      foot: hits.length ? `${hits.length} would run now. They show on the Life dashboard.` : "Nothing would run right now." })}</div>
    <div class="life-col">${widget({ icon: "sparkles", title: "Describe a rule", body: `<form id="ab-say" class="l-capture"><input name="t" maxlength="200" placeholder="When a birthday is 7 days away, create a task to buy a card" aria-label="Describe a rule"><button class="l-mini">Make it</button></form><p class="sub" id="ab-say-out">Or “Every Sunday at 6pm start my weekly review”, “When a bill is 3 days away, schedule 10 minutes”.</p>` })}${widget({ title: "Build a rule", body: `<form id="ab" class="l-form"><label>When<select name="on">${Object.entries(TRIGGERS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select></label><label>N days<input name="days" type="number" min="0" max="365" value="3"></label><label>In area<select name="domain"><option value="">Any</option>${DOMAINS.map((d) => `<option value="${d.id}">${esc(d.label)}</option>`).join("")}</select></label><label>Then<select name="do">${Object.entries(ACTIONS).map(([k, v]) => `<option value="${k}">${esc(v.label)} (${esc(tierWord(v.tier))})</option>`).join("")}</select></label><label class="wide">Title ({title} is the record's name)<input name="title" value="{title}"></label><button class="btn btn-light lg btn-sm"><span>Add rule</span></button></form>` })}</div></div></section>`;
  view.querySelectorAll("[data-rule]").forEach((c) => c.addEventListener("change", () => { const list = ctx.rules(); list[c.dataset.rule] = { ...list[c.dataset.rule], enabled: c.checked }; ctx.saveRules(list); haptic("select"); }));
  view.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => { const list = ctx.rules(); const [gone] = list.splice(Number(b.dataset.del), 1); ctx.saveRules(list); ctx.say(`Deleted “${gone.name}”.`, { undo: () => { ctx.saveRules([...ctx.rules(), gone]); ctx.rerender(); } }); ctx.rerender(); }));
  view.querySelector("#ab-say").addEventListener("submit", (e) => { e.preventDefault(); const r = ruleFromText(e.target.t.value); const out = view.querySelector("#ab-say-out");
    if (!r) { out.textContent = "I couldn't turn that into a rule. Start with “When…” or “Every…”, or use the builder below."; haptic("warn"); return; }
    const tier = ruleTier(r); ctx.saveRules([...ctx.rules(), { ...r, enabled: false }]); haptic("success"); ctx.say(`Rule added, switched off: “${r.name}”. Tick it to turn it on${tier === 3 ? " (it would send or pay, so Gradify only drafts it)" : ""}.`); ctx.rerender(); });
  view.querySelector("#ab").addEventListener("submit", (e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); const r = makeRule({ on: f.on, when: { days: Number(f.days), domain: f.domain || undefined }, then: { do: f.do, title: f.title, domain: f.domain || undefined }, enabled: false }); if (!r) return; ctx.saveRules([...ctx.rules(), r]); haptic("success"); ctx.say(`Rule added, switched off. Tick it to turn it on.`); ctx.rerender(); });
}

// ---------- reality check ----------
async function renderBalance({ view, ctx }) {
  const s = ctx.settings(), on = ctx.enabled(), bl = await ctx.blocks(0, 28);
  if (ctx.current && !ctx.current()) return; // moved on while waiting
  const minutes = minutesByDomain(bl, ctx.repo.all(), { from: dayKey(Date.now() - 28 * DAY), to: dayKey(new Date()) });
  for (const r of ctx.records()) if (r.status === "done" && r.mins && r.updated > Date.now() - 28 * DAY && !r.extra?.blockId) minutes[r.domain] = (minutes[r.domain] || 0) + r.mins;
  const stated = Object.fromEntries(on.map((d) => [d, s.stated?.[d] ?? 5]));
  const bal = balance({ stated, minutes });
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Life balance and reality check", kickerIcon: "scales", title: "What matters, and where time goes", sub: "Last four weeks of your plan and finished tasks, against what you say matters. No scores and no guilt: a quiet area isn't a failure." })}
    <div class="life-grid"><div class="life-col">${widget({ title: "The comparison", body: `<div class="l-bal">${bal.map((b) => `<span>${esc(b.label)}</span><span class="l-bar" title="Said ${b.stated}%, actually ${b.actual}%"><i style="width:${b.actual}%"></i><i class="stated" style="width:${b.stated}%"></i></span><span class="sub">${b.hours}h · ${esc(b.word)}</span>`).join("")}</div>`, foot: "Filled: share of your time. Outline: share of what you said matters." })}</div>
    <div class="life-col">${widget({ title: "What matters to you", body: `<form id="bl" class="l-form">${on.map((d) => `<label>${esc(domainOf(d).label)}<input type="range" min="0" max="10" name="${d}" value="${stated[d]}"></label>`).join("")}</form>` })}</div></div></section>`;
  view.querySelector("#bl").addEventListener("change", (e) => { ctx.saveSettings({ stated: { ...ctx.settings().stated, [e.target.name]: Number(e.target.value) } }); haptic("select"); renderBalance({ view, ctx }); });
}

// ---------- privacy, data and history ----------
async function renderPrivacy({ view, ctx }) {
  const s = ctx.settings(), inv = inventory(ctx.repo.all(), s.perms), hist = ctx.repo.history().slice(-80).reverse(), receipts = s.receipts || [];
  const checked = await Promise.all(receipts.map((r) => verifyReceipt(r)));
  if (ctx.current && !ctx.current()) return; // moved on while checking receipts
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Privacy, security and trust", kickerIcon: "shield", title: "Your data, your rules", sub: "Each area has its own switches. Health, money and people start private. Your Life records sync with your account, encrypted in transit and at rest; the vault is encrypted on this device before it goes anywhere." })}
    <div class="life-grid"><div class="life-col">${widget({ title: "Each area", body: `<ul class="l-list">${inv.map((d) => `<li data-dom="${d.domain}"><span class="l-main"><b>${esc(d.label)}</b><small>${d.count} record${d.count === 1 ? "" : "s"}${d.privateCount ? ` · ${d.privateCount} private` : ""}${d.sensitive ? " · sensitive" : ""}</small></span>
        <label class="sub"><input type="checkbox" data-p="on" ${d.on ? "checked" : ""}> On</label><label class="sub" title="${d.sensitive ? "Sensitive areas never go to an AI" : "Let Gradify AI read this area's text"}"><input type="checkbox" data-p="ai" ${d.ai && !d.sensitive ? "checked" : ""} ${d.sensitive ? "disabled" : ""}> AI</label>${d.count ? `<button class="l-mini danger" data-erase="${d.domain}">Delete</button>` : ""}</li>`).join("")}</ul>`,
      foot: `<label><input type="checkbox" id="pv-ai" ${s.aiOn ? "checked" : ""}> Allow cloud AI for Life at all. Off by default: everything on these screens works on this device without it.</label>` })}
      ${widget({ icon: "shield", title: "What Gradify will never do on its own", body: `<ul class="l-notice">${SAFEGUARDS.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` })}</div>
    <div class="life-col">${widget({ icon: "upload", title: "Export or delete", body: `<p class="sub">Download everything in Life as one file (records, rules, settings, history; the vault only encrypted). Each export and deletion gets a receipt you can verify.</p>${receipts.length ? `<ul class="l-list">${receipts.slice(-6).reverse().map((r, i) => `<li><span class="l-st ${checked[receipts.length - 1 - i] ? "ok" : "critical"}"></span><span class="l-main"><b>${esc(r.op)}${r.domain ? `: ${esc(r.domain)}` : ""}</b><small>${esc(when(r.at))} · ${esc(r.id)} · ${checked[receipts.length - 1 - i] ? "verified" : "doesn't verify"}</small></span></li>`).join("")}</ul>` : ""}`, actions: `<button class="btn btn-light lg btn-sm" id="pv-exp"><span>Export everything</span></button><button class="btn btn-ghost lg btn-sm danger" id="pv-all"><span>Delete all of Life</span></button>` })}
      ${widget({ icon: "shield", title: "How your data is used", body: `<ul class="l-notice"><li><b>Stored:</b> in your Gradify account, encrypted in transit and at rest${ctx.crypt.on() ? ", and private records end-to-end encrypted with your keys" : ""}. Signed out, it's on this device only.</li><li><b>Used for:</b> your dashboard, plan, reminders and answers, worked out on your device.</li><li><b>Never:</b> sold, used for adverts, used to train AI, or shared without you choosing to.</li><li><b>AI:</b> ${s.aiOn ? "allowed for areas you've ticked, never for private records or sensitive areas" : "off: nothing from Life goes to any AI"}.</li><li><b>Kept:</b> until you delete it. Deleted records go from every device as soon as they sync${ctx.crypt.on() ? "; deleting an area also destroys its key, so any copy left in a backup can never be read" : ""}.</li></ul>`, actions: `<a class="l-mini" href="privacy.html#life">Privacy notice</a><a class="l-mini" href="#/lifesecurity">Security</a>` })}
      ${Object.keys(s.consent || {}).length ? widget({ icon: "check", title: "Your consents", body: `<ul class="l-list">${Object.entries(s.consent).map(([d, at]) => `<li><span class="l-main"><b>${esc(domainOf(d)?.label || d)}</b><small>Explicit consent given ${esc(when(at))}</small></span><button class="l-mini" data-withdraw="${esc(d)}">Withdraw</button></li>`).join("")}</ul>`, foot: "Withdrawing switches the area off. Its records stay until you delete them." }) : ""}
      ${widget({ icon: "clock", title: "History", actions: `<select id="pv-who" aria-label="Show changes by"><option value="">Everyone</option><option value="you">You</option><option value="rule">Automations</option><option value="suggestion">Suggestions you accepted</option><option value="import">Imports</option></select>`, body: hist.length ? `<ul class="l-list">${hist.map((h) => `<li data-who="${esc(h.who)}"><span class="l-main"><b>${esc(h.what)}: ${esc(h.title || "")}</b><small>${esc(when(h.at))} · ${esc(h.who === "rule" ? "an automation" : h.who === "suggestion" ? "a suggestion you accepted" : h.who)}</small></span>${h.id && h.what !== "rolled back" && h.what !== "undid" ? `<button class="l-mini" data-rb="${esc(h.key)}">Roll back</button>` : ""}</li>`).join("")}</ul>` : "", state: hist.length ? "ready" : "empty", empty: "Every change to Life, by you, an automation or a suggestion, is listed here.", foot: "Roll back puts a record back as it was before that change." })}</div></div></section>`;
  view.querySelectorAll("[data-p]").forEach((c) => c.addEventListener("change", async () => { const dom = c.closest("[data-dom]").dataset.dom, p = ctx.settings().perms || {};
    if (c.dataset.p === "on" && c.checked && !(await consent(ctx, dom))) { c.checked = false; return; } ctx.saveSettings({ perms: { ...p, [dom]: { ...(p[dom] || {}), [c.dataset.p]: c.checked } } }); haptic("select"); }));
  view.querySelector("#pv-ai").addEventListener("change", (e) => { ctx.saveSettings({ aiOn: e.target.checked }); haptic("select"); });
  const addReceipt = async (op, domain, counts) => { const r = await receipt({ op, domain, counts }); ctx.saveSettings({ receipts: [...(ctx.settings().receipts || []), r].slice(-30) }); return r; };
  view.querySelector("#pv-exp").addEventListener("click", async () => {
    const all = ctx.repo.all(), bundle = exportBundle({ records: all, rules: ctx.rules(), perms: ctx.settings().perms, prefs: ctx.settings().prefs, history: ctx.repo.history() });
    bundle.vault = ctx.repo.meta("_vault", null);
    const r = await addReceipt("export", null, { records: all.length });
    bundle.receipt = r; ctx.saveSettings({ lastBackup: new Date().toISOString() });
    if (ctx.crypt.on() && !ctx.crypt.unlocked()) bundle.note += " Private records were locked when this was made, so they aren't in it: unlock them first for a full backup.";
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" })), download: `gradify-life-${dayKey(new Date())}.json` });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60e3); haptic("success"); ctx.rerender();
  });
  // deleting needs every record visible: while private records are locked, unlock first (or they'd be missed)
  const lockedOut = () => { if (ctx.crypt.on() && !ctx.crypt.unlocked()) { ctx.say("Unlock your private records first, so nothing is missed."); haptic("warn"); return true; } return false; };
  view.querySelectorAll("[data-erase]").forEach((b) => b.addEventListener("click", async () => {
    if (lockedOut()) return;
    const dom = b.dataset.erase, n = ctx.repo.all().filter((r) => r.domain === dom).length;
    if (!(await confirmDestructive({ title: `Delete everything in ${domainOf(dom).label}?`, body: `${n} record${n === 1 ? "" : "s"} go from every device. This can't be undone. Export first if you might want them.`, confirm: `Delete ${n} record${n === 1 ? "" : "s"}` }))) return;
    await ctx.crypt.flush(); // no pending encrypted write lands after the delete
    const gone = ctx.repo.eraseDomain(dom); const shredded = ctx.crypt.shred(dom); await addReceipt("erase", dom, { records: gone, ...(shredded ? { keyShredded: 1 } : {}) });
    const c2 = { ...(ctx.settings().consent || {}) }; delete c2[dom]; ctx.saveSettings({ consent: c2 }); haptic("warn"); ctx.rerender();
  }));
  view.querySelector("#pv-all").addEventListener("click", async () => {
    if (lockedOut()) return;
    const n = ctx.repo.all().length;
    if (!(await confirmDestructive({ title: "Delete all of Life?", body: `Every Life record (${n}), rule, setting, the vault and its history go from every device. Your studying, notes and flashcards stay.`, confirm: "Delete all of Life" }))) return;
    await ctx.crypt.flush(); ctx.repo.eraseAll(); const r = await receipt({ op: "erase", domain: "all", counts: { records: n } }); ctx.saveSettings({ receipts: [r] }); haptic("warn"); location.hash = "#/life";
  });
  view.querySelectorAll("[data-withdraw]").forEach((b) => b.addEventListener("click", () => { const d = b.dataset.withdraw, c2 = { ...(ctx.settings().consent || {}) }; delete c2[d]; const p = ctx.settings().perms || {}; ctx.saveSettings({ consent: c2, perms: { ...p, [d]: { ...(p[d] || {}), on: false } } }); haptic("select"); ctx.say(`Consent withdrawn: ${domainOf(d).label} is off.`); ctx.rerender(); }));
  view.querySelector("#pv-who")?.addEventListener("change", (e) => { const who = e.target.value; view.querySelectorAll("[data-who]").forEach((li) => { li.hidden = Boolean(who) && li.dataset.who !== who; }); });
  view.querySelectorAll("[data-rb]").forEach((b) => b.addEventListener("click", () => { const h = ctx.repo.history().find((x) => x.key === b.dataset.rb); if (h && ctx.repo.rollback(h)) { haptic("success"); ctx.say(`Rolled back: ${h.title}`); ctx.rerender(); } }));
}

export function renderMore(name, arg, more, env) {
  const f = { lifereview: renderReview, focus: (e) => renderFocus(e, arg), timeline: renderTimeline, graph: renderGraph, journal: renderJournal, decisions: renderDecisions, future: renderFuture, seasons: renderSeasons, vault: renderVault, automations: renderAutomations, balance: renderBalance, lifeprivacy: renderPrivacy }[name];
  return f ? f(env) : null;
}
