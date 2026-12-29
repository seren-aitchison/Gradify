// The support cards on screen (docs/STRATEGY-BUILD-PLAN.md batch 6; strategy minutes §10, §13, §25, §26, §29):
//   #/habits     the Starter Board: pre-loaded, pre-toggled, XP for the bare minimum, one suggestion at a time
//   #/wellbeing  the Weather Report (one word), Alter Ego, the companion, the Study Soundscape, Reset / Quiet / Wind Down
//   #/recovery   one recovery action when study load is high, a 10-minute walk timer, sleep before a mock
//   #/admin      Life Admin: the title is the form, a 90-day horizon, done tasks disappear, the household link
// Triggered by load, never by diagnosis. Silent capture: nothing says "saved!". Buttons are .pp-btn (44px, 15px,
// 12px corners). Events are consent-gated (globalThis.gradifyConsent).
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { qrSvg } from "../wallet/qr.js";
import { HEADER, EMPTY, board, tick, toggle, addOwn, removeOwn, boardLine, suggestions, acceptSuggestion, dismissSuggestion, habitWeek } from "../cards/habits/starter.js";
import { WEATHER_Q, WEATHER, report, todayWord, ALTER_EGOS, ALTER_SUB, alterToday, setAlter, companion, companionInsight } from "../cards/wellbeing/index.js";
import { LAYERS, PRESETS, mix, stop as stopSound, playing, soundSupported } from "../cards/wellbeing/sound.js";
import { loadToday, recovery, recoveryEvidence } from "../cards/fitness/index.js";
import { inferTask, newTask, complete, edit, addTasks, adminView, householdSnapshot, checklistFor, checklistTasks, CHECKLISTS, TYPES, HORIZON } from "../cards/life_admin/index.js";
import { rhythmMap, adminSlot, clock } from "../intel/rhythm.js";
import { toastLine } from "../ui/feedback.js";   // their status lines go to the one toast
import { screenParam, keepOnly, weekGridHtml } from "../ui/card-screens.js";

const ev_ = (n, p) => { try { globalThis.gradifyConsent?.event(n, p); } catch { /* analytics off */ } };
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const link = (label, href, primary = false) => `<a class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" href="${esc(href)}">${label}</a>`;
const DAY = 864e5;
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const fmtDay = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const head = (ic, title, sub) => `<header class="sup-head"><a class="sup-back" href="#/cards" aria-label="Back to your cards">${icon("x")}</a><span class="kicker">${icon(ic)}${esc(title)}</span>${sub ? `<p class="sup-sub">${esc(sub)}</p>` : ""}</header>`;
const answersOf = (reviews = []) => reviews.map((r) => ({ at: r.reviewed_at || r.at || r.created_at, right: r.rating !== "again" }));
const touch = (x, id) => ({ cards: { ...(x.learner.cards || {}), lastUsed: { ...(x.learner.cards?.lastUsed || {}), [id]: key(Date.now()) } } });

// ---------- #/habits: the Starter Board ----------
export async function renderHabits(view, c) {
  const { x, store } = c, today = key(Date.now());
  const st = x.learner.habits || {}, alter = alterToday(x.learner.wellbeing || {});
  const rows = board(st, { day: today, alter: Boolean(alter) });
  const on = rows.filter((h) => h.on), off = rows.filter((h) => !h.on);
  const line = boardLine(st);
  const sug = suggestions(st, { activity: (x.s.acts || []).map((a) => a.at || a.created_at) })[0] || null;
  const wk = habitWeek(st);
  const item = (h) => `<li class="hab${h.done ? " is-done" : ""}"><button type="button" class="hab-tick" data-tick="${esc(h.id)}" aria-pressed="${h.done}"><span class="hab-box" aria-hidden="true">${h.done ? icon("check") : ""}</span><span class="hab-label">${esc(h.label)}</span><span class="hab-xp">+${h.xp} XP</span></button></li>`;
  view.innerHTML = `<section class="sup" aria-labelledby="hab-h">
    ${head("checklist", "Starter Board")}
    <h1 id="hab-h" class="sup-title">${esc(HEADER)}</h1>
    ${alter ? `<p class="sup-note">${esc(alter.line)} Just these three today.</p>` : ""}
    ${line ? `<p class="sup-note" data-line="${line.id}">${esc(line.line)}</p>` : ""}
    ${on.length ? `<ul class="hab-list">${on.map(item).join("")}</ul>` : `<p class="sup-sub">${esc(EMPTY)}</p>`}
    ${sug ? `<div class="panel glass sup-card"><p>${esc(sug.line)}</p><div class="sup-row">${btn("Add it", `data-sug-yes="${sug.id}"`, true)}${btn(sug.id === "sunday" ? "Stop suggesting it" : "No thanks", `data-sug-no="${sug.id}"`)}</div></div>` : ""}
    ${wk.ticks ? `<p class="sup-sub">This week: ${wk.ticks} small ${wk.ticks === 1 ? "thing" : "things"} on ${wk.days} ${wk.days === 1 ? "day" : "days"}, ${wk.xp} XP.</p>` : ""}
    <details class="sup-more"><summary>Turn some off, or add your own</summary>
      <ul class="hab-edit">${rows.map((h) => `<li><label><input type="checkbox" data-toggle="${esc(h.id)}" ${h.on ? "checked" : ""}> ${esc(h.label)}</label>${h.own ? btn("Remove", `data-remove="${esc(h.id)}"`) : ""}</li>`).join("")}</ul>
      <form class="sup-row" data-own><label class="sr-only" for="hab-own">Your own small habit</label><input id="hab-own" class="input" maxlength="60" placeholder="e.g. Opened the window" autocomplete="off">${btn("Add", 'type="submit"')}</form>
      ${off.length ? `<p class="sup-sub">${off.length} turned off. They'll stay off.</p>` : ""}
    </details>
  </section>`;
  { const sc = screenParam(), sec = view.firstElementChild;
    if (sc === "week") { keepOnly(sec, ".sup-head"); sec.insertAdjacentHTML("beforeend", `<h1 class="sup-title">Your week</h1>${weekGridHtml(on, st.done, esc)}<p class="sup-sub">${wk.ticks ? `${wk.ticks} small ${wk.ticks === 1 ? "thing" : "things"} on ${wk.days} ${wk.days === 1 ? "day" : "days"}, ${wk.xp} XP.` : "Nothing ticked yet this week. That is fine."}</p>`); }
    if (sc === "list") { keepOnly(sec, ".sup-head, .sup-more"); sec.querySelector(".sup-more")?.setAttribute("open", ""); sec.insertAdjacentHTML("afterbegin", ""); } }
  const say = (t) => { const el = toastLine(); if (el) el.textContent = t || ""; };
  const live = () => c.x.learner.habits || st;
  const save = async (habits, extra = {}) => { c.x.learner = { ...c.x.learner, habits }; await c.saveLearner({ habits, ...touch(x, "habits"), ...extra }); };
  if (line) save({ ...st, seen: { ...(st.seen || {}), [line.id]: today } }).catch(() => {});
  view.firstElementChild.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-tick]");
    if (t) {
      const cur = live(), id = t.dataset.tick;
      const r = tick(cur, id, { day: today, awarded: cur.awarded || [] });
      const nowDone = (r.state.done?.[today] || []).includes(id);
      t.setAttribute("aria-pressed", String(nowDone)); t.closest(".hab").classList.toggle("is-done", nowDone);
      t.querySelector(".hab-box").innerHTML = nowDone ? icon("check") : "";
      const next = r.xp ? { ...r.state, awarded: [...(cur.awarded || []), `${today}:${id}`].slice(-400) } : r.state;
      if (nowDone) { haptic("pop"); say(r.line); }
      await save(next);
      if (r.xp) {
        await store.logActivity({ site: x.profile.site, kind: "habit", xp: r.xp, detail: { habit: id } }).catch(() => {});
        store.logEvidence?.({ event: "habit_done", site: x.profile.site, card: "life_admin", grade: "self", ref: `habit:${today}:${id}`, metrics: { xp: r.xp }, detail: { title: (rows.find((h) => h.id === id)?.label || id).slice(0, 120) } });
        ev_("habit_ticked", { own: id.startsWith("own_") });
      }
      return;
    }
    const y = e.target.closest("[data-sug-yes]"), n = e.target.closest("[data-sug-no]");
    if (y && sug) { await save(acceptSuggestion(live(), sug)); ev_("habit_suggestion", { id: sug.id, accepted: true }); return c.rerender(); }
    if (n && sug) { await save(dismissSuggestion(live(), sug.id)); ev_("habit_suggestion", { id: sug.id, accepted: false }); return c.rerender(); }
    const rm = e.target.closest("[data-remove]");
    if (rm) { await save(removeOwn(live(), rm.dataset.remove)); return c.rerender(); }
  });
  view.firstElementChild.addEventListener("change", async (e) => {
    const t = e.target.closest("[data-toggle]"); if (!t) return;
    await save(toggle(live(), t.dataset.toggle)); c.rerender();
  });
  view.querySelector("[data-own]")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const r = addOwn(live(), view.querySelector("#hab-own").value);
    if (r.added) { await save(r.state); ev_("habit_added", {}); c.toast(r.line, { tone: "ok" }); return c.rerender(); }
    if (r.line) say(r.line);
  });
}

// ---------- #/wellbeing ----------
const FACE = {
  sleeping: '<path d="M38 52q6 4 12 0M70 52q6 4 12 0" /><path d="M52 76q8 3 16 0" /><text x="92" y="34" font-size="14" fill="currentColor" stroke="none">z</text>',
  waking: '<path d="M38 52q6-3 12 0M70 52q6-3 12 0" /><path d="M52 76q8 4 16 0" />',
  tired: '<path d="M38 50h12M70 50h12" /><path d="M54 78h12" />',
  bright: '<circle cx="44" cy="50" r="4" fill="currentColor" /><circle cx="76" cy="50" r="4" fill="currentColor" /><path d="M48 72q12 10 24 0" />',
  calm: '<circle cx="44" cy="52" r="3" fill="currentColor" /><circle cx="76" cy="52" r="3" fill="currentColor" /><path d="M52 74q8 5 16 0" />',
};
const companionSvg = (mood) => `<svg class="companion companion-${mood}" viewBox="0 0 120 110" width="120" height="110" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path class="companion-body" d="M60 10c28 0 46 20 46 48s-16 44-46 44S14 86 14 58 32 10 60 10z" />${FACE[mood] || FACE.calm}</svg>`;

/** Start the learner's chosen soundscape with a session (kit/app/main.js renderStudy), if they turned that on. */
export function sessionSound(learner, on) {
  const s = learner?.wellbeing?.sound || {};
  if (!s.withSessions || !soundSupported()) return;
  if (on) mix(PRESETS[s.preset]?.mix || s.levels || PRESETS.focus.mix, { fade: 3, volume: s.volume ?? 0.6 }); else if (playing()) stopSound({ fade: 4 });
}

export async function renderWellbeing(view, c) {
  const { x } = c, wb = x.learner.wellbeing || {}, word = todayWord(wb), alter = alterToday(wb);
  const L = x.load || {}, sound = wb.sound || {};
  const days14 = Object.keys(x.s.byDay || {}).filter((d) => Date.parse(`${d}T12:00`) > Date.now() - 14 * DAY).length;
  const last = Object.keys(x.s.byDay || {}).sort().at(-1);
  const away = last ? Math.floor((Date.parse(`${key(Date.now())}T12:00`) - Date.parse(`${last}T12:00`)) / DAY) : 0;
  const sig = { ...L, days14, quiet: Boolean(c.intel?.()?.notify?.quietDay === key(Date.now())), away }, comp = companion(sig);
  const levels = sound.levels || PRESETS[sound.preset || "focus"].mix;
  view.innerHTML = `<section class="sup" aria-labelledby="wb-h">
    ${head("sun", "Wellbeing", "Small talk, not data entry. None of this is an assessment, and none of it leaves your account.")}
    <div class="wb-companion"><button type="button" class="wb-comp-btn" data-companion aria-expanded="false" aria-controls="wb-insight" aria-label="The companion: tap for one line about your rhythm">${companionSvg(comp.mood)}</button><div><p class="sup-note">${esc(comp.line)}</p><p class="sup-sub" id="wb-insight" role="status" aria-live="polite" hidden></p></div></div>
    <div class="panel glass sup-card" aria-labelledby="wb-h"><h1 id="wb-h" class="sup-h">${esc(WEATHER_Q)}</h1>
      <div class="wb-words" role="group" aria-label="One word">${WEATHER.map((w) => `<button type="button" class="btn ${w === word ? "btn-primary" : "btn-ghost"} pp-btn" data-word="${w}" aria-pressed="${w === word}">${esc(w)}</button>`).join("")}</div>
      <p class="sup-reply" role="status" aria-live="polite"></p></div>
    <div class="panel glass sup-card"><h2 class="sup-h">Alter Ego</h2><p class="sup-sub">${esc(ALTER_SUB)} It lasts until tonight, and only you see it.</p>
      <div class="sup-row">${ALTER_EGOS.map((a) => btn(esc(a.name), `data-alter="${a.id}" aria-pressed="${alter?.id === a.id}"`, alter?.id === a.id)).join("")}${alter ? btn("Back to normal", 'data-alter=""') : ""}</div>
      ${alter ? `<p class="sup-note">${esc(alter.line)}</p>` : ""}</div>
    <div class="panel glass sup-card"><h2 class="sup-h">${icon("sound")}Study Soundscape</h2>
      ${soundSupported() ? `<div class="sup-row" role="group" aria-label="Presets">${Object.entries(PRESETS).map(([id, p]) => btn(esc(p.label), `data-preset="${id}"`, sound.preset === id)).join("")}${btn(`${icon("stop")}<span>Stop</span>`, "data-sound-stop")}</div>
      <div class="wb-mixer">${LAYERS.map((l) => `<label class="wb-layer"><span>${esc(l.label)}</span><input type="range" min="0" max="100" step="5" value="${Math.round((levels[l.id] || 0) * 100)}" data-layer="${l.id}"></label>`).join("")}</div>
      <label class="sup-check"><input type="checkbox" data-with-sessions ${sound.withSessions ? "checked" : ""}> Start it with my study sessions, and fade it out at the end</label>
      <p class="sup-sub">Made on this device as you listen: nothing is streamed or downloaded.</p>` : `<p class="sup-sub">This browser can't play the soundscape.</p>`}</div>
    <div class="panel glass sup-card"><h2 class="sup-h">When it's a lot</h2><div class="sup-row">${link(`${icon("heart")}<span>Reset</span>`, "#/today?reset")}${link(`${icon("moon")}<span>Quiet Mode</span>`, "#/today?quiet")}${new Date().getHours() >= 21 ? link(`${icon("moon")}<span>Wind Down</span>`, "#/today?wind") : ""}</div>
      ${new Date().getHours() >= 21 ? "" : '<p class="sup-sub">Wind Down appears on Today from 9pm.</p>'}
      <p class="sup-sub">If things feel bigger than study, talk to someone: in the UK, Samaritans answer any time on <a href="tel:116123">116 123</a>, and NHS 111 can advise.</p></div>
  </section>`;
  { const sc = screenParam(), sec = view.firstElementChild, panels = [...sec.querySelectorAll(":scope > .panel")];
    if (sc === "sounds") keepOnly(sec, (el) => el.matches(".sup-head") || el === panels[2]);
    else if (sc === "alter") keepOnly(sec, (el) => el.matches(".sup-head") || el === panels[1]);
    else keepOnly(sec, (el) => !panels.slice(1, 3).includes(el)); }
  const saveWb = (next, extra = {}) => c.saveLearner({ wellbeing: next, ...touch(x, "wellbeing"), ...extra });
  let cur = wb;
  view.firstElementChild.addEventListener("click", async (e) => {
    const cb = e.target.closest("[data-companion]");
    if (cb) {
      const out = view.querySelector("#wb-insight"), open = out.hidden;
      out.textContent = open ? companionInsight(sig) : ""; out.hidden = !open; cb.setAttribute("aria-expanded", String(open));
      if (open) { haptic("pop"); ev_("companion_insight", { mood: comp.mood }); }
      return;
    }
    const w = e.target.closest("[data-word]");
    if (w) {
      const r = report(cur, w.dataset.word); cur = r.state;
      view.querySelectorAll("[data-word]").forEach((b) => { const on = b === w; b.classList.toggle("btn-primary", on); b.classList.toggle("btn-ghost", !on); b.setAttribute("aria-pressed", String(on)); });
      view.querySelector(".sup-reply").textContent = r.reply || ""; haptic("pop");
      await saveWb(cur); ev_("weather_report", { heavy: ["foggy", "scattered", "restless", "heavy", "stormy"].includes(w.dataset.word) });
      return;
    }
    const a = e.target.closest("[data-alter]");
    if (a) {
      const id = a.dataset.alter || null; cur = setAlter(cur, id);
      await saveWb(cur);
      const ego = ALTER_EGOS.find((g) => g.id === id);
      await c.setAlter?.(ego ? { day: key(Date.now()), line: ego.line } : null);
      ev_("alter_ego", { id: id || "off" });
      return c.rerender();
    }
    const p = e.target.closest("[data-preset]");
    if (p) {
      const pr = PRESETS[p.dataset.preset]; mix(pr.mix, { volume: sound.volume ?? 0.6 });
      view.querySelectorAll("[data-layer]").forEach((r) => { r.value = Math.round((pr.mix[r.dataset.layer] || 0) * 100); });
      cur = { ...cur, sound: { ...(cur.sound || {}), preset: p.dataset.preset, levels: pr.mix } }; await saveWb(cur);
      ev_("soundscape_play", { preset: p.dataset.preset });
      return;
    }
    if (e.target.closest("[data-sound-stop]")) stopSound();
  });
  view.firstElementChild.addEventListener("input", (e) => {
    const r = e.target.closest("[data-layer]"); if (!r) return;
    const lv = Object.fromEntries([...view.querySelectorAll("[data-layer]")].map((i) => [i.dataset.layer, Number(i.value) / 100]));
    mix(lv, { fade: 0.3, volume: sound.volume ?? 0.6 });
    cur = { ...cur, sound: { ...(cur.sound || {}), preset: null, levels: lv } };
  });
  view.firstElementChild.addEventListener("change", async (e) => {
    if (e.target.closest("[data-layer]")) return saveWb(cur);
    const t = e.target.closest("[data-with-sessions]"); if (!t) return;
    cur = { ...cur, sound: { ...(cur.sound || {}), withSessions: t.checked, preset: cur.sound?.preset ?? "focus" } }; await saveWb(cur);
  });
  addEventListener("hashchange", () => { if (!location.hash.startsWith("#/study")) stopSound({ fade: 1 }); }, { once: true });
}

// ---------- #/recovery (the Fitness screen is kit/app/fitness-progress.js) ----------
/** The recovery to offer now, from the study data the app already loaded. */
export function recoveryNow(x, reviews = []) {
  const done = new Set((x.learner.fitness?.done || []).filter((d) => d.startsWith(key(Date.now()))));
  const daysSince = (() => { const last = Object.keys(x.s.byDay || {}).sort().at(-1); return last ? Math.floor((Date.parse(`${key(Date.now())}T12:00`) - Date.parse(`${last}T12:00`)) / DAY) : null; })();
  const r = recovery({ today: loadToday(answersOf(reviews)), examIn: x.load?.examIn ?? null, daysSince, mockAt: mockAt(x) });
  return r && !done.has(`${key(Date.now())}:${r.kind}`) ? r : null;
}
// a mock in the planner (a deadline titled "mock") counts as tomorrow's mock
function mockAt(x) {
  const d = (x.m?.deadlines || []).find((t) => /\bmock\b/i.test(t.title || "") && Date.parse(`${t.day}T09:00`) > Date.now());
  return d ? Date.parse(`${d.day}T09:00`) : null;
}

/** Today's recovery card (Today screen, kit/app/main.js), or "". */
export const recoveryCardHtml = (r) => !r ? "" : `<article class="panel glass sup-card recovery" aria-labelledby="rec-h"><span class="kicker">${icon("dumbbell")}Recovery</span>
  <h2 id="rec-h" class="sup-h">${esc(r.title)}</h2><p class="sup-sub">${esc(r.body)}</p><div class="sup-row">${link(esc(r.cta), r.href || "#/recovery", true)}</div></article>`;

export async function renderFitness(view, c) {
  const { x, store } = c, r = recoveryNow(x, c.reviews);
  const weekAgo = key(Date.now() - 7 * DAY), resets = (x.learner.fitness?.done || []).filter((d) => d.slice(0, 10) >= weekAgo).length;
  const today = loadToday(answersOf(c.reviews));
  view.innerHTML = `<section class="sup" aria-labelledby="fit-h">
    ${head("dumbbell", "Fitness", "Your body, for your study. Not a step counter, and never a target.")}
    ${r ? `<div class="panel glass sup-card"><h1 id="fit-h" class="sup-h">${esc(r.title)}</h1><p>${esc(r.body)}</p>
      ${r.kind === "stop" || r.kind === "walk" ? `<div class="fit-timer" hidden><p class="fit-clock" aria-live="off">10:00</p><p class="sup-sub">Leave your phone if you can. This screen will wait.</p></div>` : ""}
      <div class="sup-row">${r.kind === "sleep" ? link(esc(r.cta), "#/today?wind", true) : r.href ? link(esc(r.cta), r.href, true) : btn(esc(r.cta), "data-walk", true)}${btn("Not now", "data-skip")}</div></div>`
      : `<div class="panel glass sup-card"><h1 id="fit-h" class="sup-h">Nothing to recover from right now</h1><p class="sup-sub">This card speaks up when a study day runs past ${4} hours, your accuracy slips late in a session, a mock is close, or you've been away a while before an exam.</p></div>`}
    <p class="sup-sub">Today: ${today.hours ? `${today.hours} hours of studying` : "no study yet"}.${resets ? ` ${resets} recovery ${resets === 1 ? "reset" : "resets"} this week.` : ""}</p>
  </section>`;
  const mark = async () => {
    const fitness = { ...(x.learner.fitness || {}), done: [...(x.learner.fitness?.done || []), `${key(Date.now())}:${r.kind}`].slice(-60) };
    await c.saveLearner({ fitness, ...touch(x, "fitness") });
    store.logEvidence?.({ ...recoveryEvidence(r), site: x.profile.site });
  };
  let timer = null;
  view.firstElementChild.addEventListener("click", async (e) => {
    if (e.target.closest("[data-skip]")) { ev_("recovery_skipped", { kind: r.kind }); location.hash = "#/today"; return; }
    if (!e.target.closest("[data-walk]") || timer) return;
    const box = view.querySelector(".fit-timer"), clock = view.querySelector(".fit-clock"), end = Date.now() + r.mins * 6e4;
    box.hidden = false; e.target.closest("[data-walk]").disabled = true; haptic("start"); ev_("recovery_started", { kind: r.kind });
    timer = setInterval(async () => {
      const left = Math.max(0, end - Date.now()), m = Math.floor(left / 6e4), s = Math.floor((left % 6e4) / 1e3);
      clock.textContent = `${m}:${String(s).padStart(2, "0")}`;
      if (!left) { clearInterval(timer); haptic("complete"); clock.textContent = "Done."; await mark(); ev_("recovery_done", { kind: r.kind }); view.querySelector(".fit-timer .sup-sub").textContent = "Welcome back. The next session will stick better."; }
    }, 1000);
    addEventListener("hashchange", () => clearInterval(timer), { once: true });
  });
}

// ---------- #/admin: Life Admin ----------
const TYPE_NAMES = Object.keys(TYPES);
const preview = (inf) => `<div class="adm-preview" data-preview>
  <label>What<input class="input" data-f="title" value="${esc(inf.title)}" maxlength="120"></label>
  <label>Kind<select class="input" data-f="type">${TYPE_NAMES.map((t) => `<option value="${t}" ${t === inf.type ? "selected" : ""}>${t}</option>`).join("")}</select></label>
  <label>When<input class="input" type="date" data-f="due" value="${esc(inf.due)}"></label>
  <label>Time${inf.timeNeeded ? ' <em class="adm-need">needs a time</em>' : ""}<input class="input" type="time" data-f="time" value="${inf.time != null ? hhmm(inf.time) : ""}"></label>
  <label>Minutes${inf.estimated ? " (estimated)" : ""}<input class="input" type="number" min="1" max="600" data-f="mins" value="${inf.mins}"></label>
  <label>£<input class="input" type="number" min="0" step="0.01" data-f="cost" value="${inf.cost ?? ""}"></label>
  ${inf.prep ? `<p class="sup-sub adm-prep">Before you start: ${esc(inf.prep)}</p>` : ""}
  <label class="sup-check"><input type="checkbox" data-f="share"> Show on the household link</label>
  <div class="sup-row">${btn("Add it", "data-accept", true)}${btn("Cancel", "data-cancel")}</div></div>`;

export async function renderAdmin(view, c) {
  const { x, store } = c, signedIn = store.mode === "cloud";
  let admin = x.learner.admin || {}, link_ = null;
  if (signedIn) { try { const { data } = await store.db.from("household_links").select("token, claims, revoked_at").maybeSingle(); link_ = data && !data.revoked_at ? data : null; } catch { link_ = null; } }
  const claims = link_?.claims || {}, v = adminView(admin, { claims });
  const url = link_ ? `${location.origin}/household.html#t=${link_.token}` : null;
  const shared = (admin.tasks || []).filter((t) => t.share).length;
  // the Rhythm Map places Life Admin in low-energy gaps (kit/intel/rhythm.js): a suggested time for the next few
  // un-timed tasks, outside the learner's sharpest hours, rest days and anything already planned. Never automatic.
  const today = key(Date.now()), rhythm = rhythmMap({ reviews: c.reviews || [] });
  const ahead = rhythm ? await store.listBlocks?.(today, key(Date.now() + 7 * DAY)).catch(() => []) ?? [] : [];
  const rest = x.learner.intel?.rest || [], slots = {};
  for (const t of v.tasks.filter((y) => y.time == null && !y.claimedBy && !(y.slot?.day >= today) && y.days <= 14).slice(0, 3)) {
    const sl = adminSlot({ rhythm, task: t, blocks: ahead, rest }); if (sl) slots[t.id] = sl;
  }
  const planned = (t) => (t.slot?.day >= today ? `${t.slot.day === today ? "Today" : new Date(`${t.slot.day}T12:00`).toLocaleDateString("en-GB", { weekday: "long" })} at ${clock(t.slot.start_min)}` : null);
  view.innerHTML = `<section class="sup" aria-labelledby="adm-h">
    ${head("checklist", "Life Admin")}
    <h1 id="adm-h" class="sup-title">${v.empty ? "Type one thing you've been putting off." : "Everything in the next 90 days."}</h1>
    <form class="adm-add" data-add><label class="sr-only" for="adm-in">A task, in your own words</label>
      <input id="adm-in" class="input" maxlength="120" autocomplete="off" placeholder="e.g. Pay council tax £65 by Friday">${btn("Add", 'type="submit"', true)}</form>
    <div data-slot></div>
    ${v.overload ? `<p class="sup-note">${esc(v.overload)}${shared ? "" : " Tick \"show on the household link\" on a task to share it."}</p>` : ""}
    ${v.tasks.length ? `<ul class="adm-list">${v.tasks.map((t) => `<li class="adm-task${t.days < 0 ? " is-late" : ""}" data-id="${esc(t.id)}">
      <button type="button" class="adm-done" data-done="${esc(t.id)}" aria-label="Done: ${esc(t.title)}"><span class="hab-box" aria-hidden="true"></span></button>
      <div class="adm-body"><strong>${esc(t.title)}</strong><span class="adm-meta">${esc(t.when)}${t.time != null ? ` at ${hhmm(t.time)}` : ""} · ${t.mins} min${t.estimated ? " (est.)" : ""}${t.cost ? ` · £${t.cost}` : ""}${t.claimedBy ? ` · ${esc(t.claimedBy)} has this` : ""}</span>
        ${t.prep ? `<span class="adm-meta">Before you start: ${esc(t.prep)}</span>` : ""}${t.link ? `<a class="adm-meta" href="${esc(t.link)}" target="_blank" rel="noopener">Official guidance</a>` : ""}
        ${t.nudge ? `<span class="adm-nudge">${esc(t.nudge)}</span>` : ""}
        ${planned(t) ? `<span class="adm-meta">${icon("calendar")}Planned: ${esc(planned(t))} ${btn("Unplan", `data-unslot="${esc(t.id)}"`)}</span>`
          : slots[t.id] ? `<span class="adm-slot"><span>Good time: ${esc(slots[t.id].line)}</span> ${btn("Plan it", `data-plan-slot="${esc(t.id)}"`)}</span><span class="adm-meta">${esc(slots[t.id].why)}</span>` : ""}</div>
      <label class="adm-share"><input type="checkbox" data-share="${esc(t.id)}" ${t.share ? "checked" : ""}><span class="sr-only">Show ${esc(t.title)} on the household link</span>${icon("share")}</label>
      ${t.claimedBy ? btn("Clear claim", `data-unclaim="${esc(t.id)}"`) : ""}</li>`).join("")}</ul>` : ""}
    ${v.clearedThisWeek ? `<p class="sup-sub">${v.clearedThisWeek} cleared this week. They're gone: that's the point.</p>` : ""}
    <details class="sup-more"><summary>Something big coming up?</summary>
      <form class="adm-add" data-life><label class="sr-only" for="adm-life">What's happening</label><input id="adm-life" class="input" maxlength="80" placeholder="e.g. Moving house" autocomplete="off">
      <label class="sr-only" for="adm-life-day">When</label><input id="adm-life-day" class="input" type="date" value="${key(Date.now() + 30 * DAY)}">${btn("Make the list", 'type="submit"')}</form>
      <p class="sup-sub">One of: ${Object.values(CHECKLISTS).map((l) => esc(l.label.toLowerCase())).join(", ")}. Each comes as dated tasks you can edit or delete.</p></details>
    <div class="panel glass sup-card" id="household"><h2 class="sup-h">${icon("home")}The household link</h2>
      ${!signedIn ? `<p class="sup-sub">Sign in to share a link with the people you live with. Everything else here works on this device.</p>`
        : `<p class="sup-sub">One link for the people you live with: the tasks you mark ${icon("share")} for this week and next, and who's handling what. They can claim one by name, without an account. Amounts only if you choose.</p>
        <label class="sup-check"><input type="checkbox" data-cost ${admin.showCost ? "checked" : ""}> Show amounts</label>
        <div class="sup-row">${btn(link_ ? "Refresh the link" : "Make the link", "data-publish", true)}${link_ ? btn("Copy link", "data-copy") + btn("Switch it off", "data-revoke") : ""}</div>
        ${url ? `<div class="adm-qr">${qrSvg(url, { label: "QR code for the household link", size: 148 })}<p class="sup-sub">Stick it on the fridge. ${shared} ${shared === 1 ? "task is" : "tasks are"} shared.</p></div>` : ""}`}
    </div>
  </section>`;
  { const sc = screenParam(), sec = view.firstElementChild;
    if (sc === "household") keepOnly(sec, ".sup-head, #household");
    else if (sc === "big") { keepOnly(sec, ".sup-head, .sup-more"); sec.querySelector(".sup-more")?.setAttribute("open", ""); }
    else if (sc === "cal") {
      const byDay = {}; for (const t of v.tasks) (byDay[t.when || "Someday"] ||= []).push(t);
      keepOnly(sec, ".sup-head"); sec.insertAdjacentHTML("beforeend", `<h1 class="sup-title">Calendar</h1>${v.tasks.length ? Object.entries(byDay).map(([d, ts]) => `<div class="panel glass sup-card adm-day"><h2 class="sup-h">${esc(d)}</h2>${ts.map((t) => `<p class="adm-cal"><b>${esc(t.title)}</b><span class="adm-meta">${t.time != null ? `${hhmm(t.time)} · ` : ""}${t.mins} min</span></p>`).join("")}</div>`).join("") : `<p class="sup-sub">Nothing dated yet. Add a task in Tasks.</p>`}`);
    } else keepOnly(sec, (el) => el.id !== "household" && !el.matches(".sup-more")); }
  const say = (t) => { const el = toastLine(); if (el) el.textContent = t || ""; };
  const save = async (next) => { admin = next; c.x.learner = { ...c.x.learner, admin }; await c.saveLearner({ admin, ...touch(x, "life_admin") }); };
  const history = () => (admin.cleared || []).filter((h) => !h.estimated);
  const slot = view.querySelector("[data-slot]");
  let inf = null;
  view.querySelector("[data-add]").addEventListener("submit", (e) => {
    e.preventDefault();
    inf = inferTask(view.querySelector("#adm-in").value, { history: history() }); if (!inf) return;
    if (inf.card === "learn") { say("That sounds like study. It's better on your plan."); slot.innerHTML = `<div class="sup-row">${link("Open the plan", "#/plan", true)}${btn("Add it here anyway", "data-anyway")}</div>`; return; }
    slot.innerHTML = preview(inf); slot.querySelector("[data-accept]").focus();
  });
  const read = () => {
    const f = (k) => slot.querySelector(`[data-f="${k}"]`);
    const tm = f("time").value, [h, m] = tm ? tm.split(":").map(Number) : [];
    const mins = Number(f("mins").value) || inf.mins;
    return { ...inf, title: f("title").value.trim().slice(0, 120) || inf.title, type: f("type").value, due: f("due").value || inf.due, time: tm ? h * 60 + m : null,
      mins, estimated: inf.estimated && mins === inf.mins, cost: f("cost").value ? Number(f("cost").value) : null, share: f("share").checked };
  };
  view.firstElementChild.addEventListener("click", async (e) => {
    if (e.target.closest("[data-anyway]")) { inf = { ...inf, type: "errand", card: "life_admin" }; slot.innerHTML = preview(inf); return; }
    if (e.target.closest("[data-cancel]")) { slot.innerHTML = ""; inf = null; return; }
    if (e.target.closest("[data-accept]") && inf) {
      const r = read(); await save(addTasks(admin, [newTask(r, { share: r.share })]));
      ev_("admin_task_added", { type: r.type, edited: r.title !== inf.title || r.type !== inf.type || r.due !== inf.due, dated: inf.dated });
      haptic("saved"); return c.rerender();
    }
    const d = e.target.closest("[data-done]");
    if (d) {
      const li = d.closest(".adm-task"); li.classList.add("is-going"); haptic("complete");
      const t = (admin.tasks || []).find((y) => y.id === d.dataset.done);
      await save(complete(admin, d.dataset.done));
      store.logEvidence?.({ event: "habit_done", site: x.profile.site, card: "life_admin", grade: "self", ref: `admin:${d.dataset.done}`, metrics: { duration_s: (t?.mins || 0) * 60 }, detail: { title: (t?.type || "task") } });
      ev_("admin_task_done", { type: t?.type || null });
      setTimeout(() => li.remove(), 260); return;
    }
    const sl = e.target.closest("[data-plan-slot]");
    if (sl && slots[sl.dataset.planSlot]) {
      const p = slots[sl.dataset.planSlot]; await save(edit(admin, sl.dataset.planSlot, { slot: { day: p.day, start_min: p.start_min } }));
      ev_("admin_task_slotted", { offset_days: Math.round((Date.parse(`${p.day}T12:00`) - Date.parse(`${today}T12:00`)) / DAY) }); haptic("saved"); return c.rerender();
    }
    const us = e.target.closest("[data-unslot]");
    if (us) { await save(edit(admin, us.dataset.unslot, { slot: null })); return c.rerender(); }
    const u = e.target.closest("[data-unclaim]");
    if (u) { await store.db.rpc("household_unclaim", { p_task: u.dataset.unclaim }); return c.rerender(); }
    if (e.target.closest("[data-publish]")) {
      const snap = householdSnapshot(admin, { showCost: Boolean(admin.showCost) });
      const { data, error } = await store.db.rpc("household_publish", { p_snapshot: snap });
      if (error || !data?.ok) { say("The household link isn't available yet. Try again later."); return; }
      ev_("household_published", { tasks: snap.tasks.length }); return c.rerender();
    }
    if (e.target.closest("[data-copy]") && url) { try { await navigator.clipboard.writeText(url); say("Copied."); } catch { say(url); } return; }
    if (e.target.closest("[data-revoke]")) { await store.db.rpc("household_revoke"); ev_("household_revoked", {}); return c.rerender(); }
  });
  view.firstElementChild.addEventListener("change", async (e) => {
    const s = e.target.closest("[data-share]");
    if (s) { await save(edit(admin, s.dataset.share, { share: s.checked })); return; }
    if (e.target.closest("[data-cost]")) await save({ ...admin, showCost: e.target.checked });
  });
  view.querySelector("[data-life]").addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = checklistFor(view.querySelector("#adm-life").value), day = view.querySelector("#adm-life-day").value;
    if (!id || !day) { say(`I don't have a list for that yet. Try: ${Object.values(CHECKLISTS).map((l) => l.label.toLowerCase()).join(", ")}.`); return; }
    const tasks = checklistTasks(id, day).filter((t) => Math.round((Date.parse(`${t.due}T12:00`) - Date.now()) / DAY) <= HORIZON);
    await save(addTasks(admin, tasks)); ev_("admin_checklist", { id, tasks: tasks.length }); c.toast(`${CHECKLISTS[id].label}: ${tasks.length} tasks added, dated from ${fmtDay(day)}.`, { tone: "ok" }); c.rerender();
  });
}
