// The daily loop on Today (docs/STRATEGY-BUILD-PLAN.md batch 4; strategy minutes §17, §24, §26):
//   the Morning Door   one card a morning: today's one thing, or a day off when nothing's urgent
//   Restart            after 3+ days away (and the Return Loop's one line after 30+), replacing any "catch up"
//   10-second win      the smallest real thing to do, on a day with nothing done yet
//   Wind Down          from 21:00: two minutes of breathing and tomorrow's preview, nothing to do tonight
//   Quiet Mode / rest  a day with nothing expected: no notifications, no cards, no drills; back to normal tomorrow
//   Reset              "I need 2 minutes", "I need to vent", "I need to do nothing"
// Buttons are .pp-btn (44px tap targets, 15px text, 12px corners). Events go through gradifyConsent (consent-gated).
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { morningDoor, prefsOf } from "../intel/nudges.js";
import { restart, tenSecondWin, windDownNow, tomorrowPreview, isToday, RESET } from "../intel/daily.js";
import { savePrefs } from "../core/push.js";

const DAY_KEY = "gradify.day", DOOR_KEY = "gradify.door";
const local = (t = Date.now()) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* this visit only */ } };
const ev = (name, params) => globalThis.gradifyConsent?.event(name, params);
const btn = (label, attrs, primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const link = (label, href, primary = false, attrs = "") => `<a class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" href="${esc(href)}" ${attrs}>${label}</a>`;

/** "quiet", "rest" or null for today: this device's choice, or the one saved with notification settings. */
export function dayMode(intel, now = Date.now()) {
  const d = read(DAY_KEY), today = local(now), n = intel?.notify || {};
  if (d?.day === today && d.mode) return d.mode;
  if (isToday(n.quietDay, now) || n.quietDay === today) return "quiet";
  if (isToday(n.restDay, now) || n.restDay === today) return "rest";
  return null;
}

/** The whole of Today on a quiet day. */
export function quietHtml() {
  return `<section class="today quiet-day" aria-labelledby="quiet-h">
    <div class="quiet-box"><span class="quiet-moon" aria-hidden="true">${icon("moon")}</span>
      <h1 id="quiet-h">Quiet mode.</h1><p class="quiet-line">Nothing is expected of you today.</p>
      <p class="sub">No notifications, no cards, no drills. Tomorrow is back to normal, with nothing piled up.</p>
      <div class="pp-actions">${btn("Turn quiet mode off", "data-day-off")}</div></div>
  </section>`;
}

/**
 * The daily loop's cards for the top of Today, in order of what the moment needs.
 * @param {{ s: object, m: object|null, ahead: object[], missedCards: object[], accuracy: number|null, now?: number }} c
 */
export function dailyLoopHtml({ s, m, ahead = [], missedCards = [], accuracy = null, now = Date.now() }) {
  const mode = dayMode(m?.intel, now), today = local(now), minute = new Date(now).getHours() * 60 + new Date(now).getMinutes();
  const days = Object.keys(s.byDay || {}), studied = Boolean(s.byDay?.[today]);
  const out = [];
  // Wind Down takes the evening, whatever else is going on
  if (windDownNow(minute)) {
    const t = tomorrowPreview(ahead, { usual: m?.dailyMinutes || 20, now });
    out.push(`<article class="panel glass daily wind-down" aria-labelledby="wd-h"><span class="kicker">${icon("moon")}Wind Down</span>
      <h2 id="wd-h">Tomorrow's plan is ready. You don't have to think about it tonight.</h2>
      <p class="sub">${esc(t.line)}</p>
      <div class="breathe" data-breathe hidden><span class="breathe-dot" aria-hidden="true"></span><p class="breathe-say" aria-live="polite">Breathe in</p></div>
      <div class="pp-actions">${btn("Breathe for 2 minutes", "data-breathe-go", true)}${t.heavy ? link("Move something", "#/plan") : ""}</div></article>`);
    return wrap(out.join("") + resetHtml(mode));
  }
  if (mode === "rest") return wrap(`<p class="daily-rest">${icon("moon")}<span>Resting today. That's part of the plan, not a break from it.</span>${btn("Undo", "data-day-off")}</p>` + resetHtml(mode));
  // after a gap: Restart, with the Return Loop's one line after a month (replaces the Morning Door)
  const back = restart({ days, packs: s.docs?.length || 0, accuracy, now });
  const dismissed = read(DOOR_KEY) === today;
  if (back && !dismissed && !studied) {
    out.push(`<article class="panel glass daily restart" aria-labelledby="rs-h"><h2 id="rs-h">${esc(back.title)}</h2>
      <p>${esc(back.line)}</p><p class="sub">${esc(back.note)}</p>
      <div class="pp-actions">${link("Pick up where I left off", s.due?.length ? "#/study/min:5" : "#/library", true, 'data-restart="pick"')}${link("Start something new", "#/start", false, 'data-restart="new"')}${btn("Just look around", "data-door-close")}</div></article>`);
  } else if (!dismissed && !studied && minute < 14 * 60 && m) {
    // the Morning Door, in the app: the same words as the notification
    const top = m.prio?.items?.[0];
    const d = morningDoor({ dueCards: m.preds?.dueCards || s.due?.length || 0, top: top ? { title: top.title, mins: top.mins } : null,
      todayBlocks: ahead.filter((b) => b.day === today && !b.done && (b.cal || "study") === "study"), fading: [], awayDays: 0,
      examIn: m.profile?.exam_date ? Math.round((Date.parse(`${m.profile.exam_date}T12:00`) - Date.parse(`${today}T12:00`)) / 864e5) : null, minutes: m.dailyMinutes });
    const start = d.state === "stable" ? link("Explore something new", "#/start", true, 'data-door-go="explore"') : link("Start", top?.href || (s.due?.length ? "#/study" : "#/plan"), true, 'data-door-go="start"');
    out.push(`<article class="panel glass daily door door-${d.state}" aria-labelledby="door-h"><span class="kicker">${icon("sun")}Morning Door</span>
      <h2 id="door-h">${esc(d.title)}</h2><p class="sub">${esc(d.body)}</p>
      <div class="pp-actions">${start}${btn(d.state === "stable" ? "Take the day off" : "Rest today", "data-day-rest")}</div></article>`);
  }
  // the 10-second win, on a day with nothing done yet
  if (!studied && !back) {
    const w = tenSecondWin({ missed: missedCards, due: s.due || [], topics: (s.topics || []).map((t) => t.topic) });
    if (w) out.push(`<aside class="daily ten-win" aria-labelledby="tw-h"><span class="ten-win-ico" aria-hidden="true">${icon("sparkles")}</span>
      <div><b id="tw-h">Today's 10-second win</b><span class="small muted">${esc(w.title)}: ${esc(w.line)}</span></div>
      ${link(esc(w.cta), w.href, false, `data-win="${w.kind}"`)}</aside>`);
  }
  return wrap(out.join("") + resetHtml(mode));
}
const wrap = (h) => `<div class="daily-loop">${h}</div>`;

// the Reset pill and Quiet Mode switch: always there, never in the way
function resetHtml(mode) {
  return `<div class="daily-tools" role="group" aria-label="Take a moment">
    ${btn(`${icon("heart")}<span>Reset</span>`, 'data-reset-open aria-expanded="false" aria-controls="reset-panel"')}
    ${btn(`${icon("moon")}<span>${mode === "quiet" ? "Quiet mode is on" : "Quiet mode"}</span>`, "data-day-quiet")}
  </div>
  <div class="panel glass reset-panel" id="reset-panel" hidden>
    <h2 class="reset-h">What do you need?</h2>
    <div class="pp-actions">${RESET.map((r) => btn(esc(r.label), `data-reset="${r.id}"`)).join("")}</div>
    <div class="reset-body" aria-live="polite"></div>
  </div>`;
}

/**
 * @param {Element} view
 * @param {{ intel: () => object, saveIntel: (patch) => Promise<void>, store: object, rerender: () => void }} ctx
 */
export function wireDailyLoop(view, ctx) {
  view = view.querySelector(".daily-loop, .quiet-day"); if (!view) return;
  const today = local();
  // arriving from the Wellbeing card (#/today?reset, ?quiet, ?wind): open or point at the one thing asked for
  const ask = (location.hash.split("?")[1] || "").split("&")[0];
  if (ask === "reset") { const p = view.querySelector("#reset-panel"), b = view.querySelector("[data-reset-open]"); if (p && b) { p.hidden = false; b.setAttribute("aria-expanded", "true"); p.scrollIntoView({ block: "center" }); } }
  else if (ask === "quiet") view.querySelector("[data-day-quiet]")?.focus({ preventScroll: false });
  else if (ask === "wind") view.querySelector(".wind-down")?.scrollIntoView({ block: "start" });
  // a day mode: saved on this device, and with the notification settings so the server sends nothing either
  const setDay = async (mode) => {
    write(DAY_KEY, mode ? { day: today, mode } : null);
    const cur = ctx.intel()?.notify;
    if (cur) {
      const n = { ...prefsOf(cur), quietDay: mode === "quiet" ? today : null, restDay: mode === "rest" ? today : null };
      try { await ctx.saveIntel({ notify: n }); if (n.on) await savePrefs(ctx.store, n); } catch { /* this device still knows */ }
    }
    ev("daily_mode", { mode: mode || "off" });
    ctx.rerender();
  };
  view.addEventListener("click", async (e) => {
    const t = e.target.closest("button, a"); if (!t || !view.contains(t)) return;
    if (t.matches("[data-day-rest]")) { haptic("saved"); await setDay("rest"); }
    else if (t.matches("[data-day-quiet]")) { haptic("winddown"); await setDay(dayMode(ctx.intel()) === "quiet" ? null : "quiet"); }
    else if (t.matches("[data-day-off]")) { haptic("swipe"); await setDay(null); }
    else if (t.matches("[data-door-close]")) { write(DOOR_KEY, today); t.closest(".daily")?.remove(); }
    else if (t.matches("[data-door-go]")) { haptic("start"); write(DOOR_KEY, today); ev("morning_door_open", { choice: t.dataset.doorGo }); }
    else if (t.matches("[data-restart]")) { haptic("restart"); write(DOOR_KEY, today); ev("restart_choice", { choice: t.dataset.restart }); }
    else if (t.matches("[data-win]")) { haptic("start"); ev("ten_second_win", { kind: t.dataset.win }); }
    else if (t.matches("[data-breathe-go]")) { breathe(t.closest(".daily")?.querySelector("[data-breathe]"), t); }
    else if (t.matches("[data-reset-open]")) { const p = view.querySelector("#reset-panel"); p.hidden = !p.hidden; t.setAttribute("aria-expanded", String(!p.hidden)); haptic("swipe"); }
    else if (t.matches("[data-reset]")) resetChoice(view.querySelector(".reset-body"), t.dataset.reset);
  });
}

// two minutes of breathing: in for four, out for six, twelve times. The dot grows and shrinks (still, in soft mode
// and with reduced motion: the words do the work).
let breathing = null;
function breathe(box, go) {
  if (!box) return;
  clearInterval(breathing); box.hidden = false; go?.setAttribute("disabled", "");
  haptic("winddown");
  const say = box.querySelector(".breathe-say"), end = Date.now() + 120e3;
  let inhale = true;
  const step = () => {
    if (Date.now() >= end || !box.isConnected) { clearInterval(breathing); say.textContent = "That's two minutes. Goodnight."; box.classList.remove("in", "out"); go?.removeAttribute("disabled"); return; }
    say.textContent = inhale ? "Breathe in" : "Breathe out"; box.classList.toggle("in", inhale); box.classList.toggle("out", !inhale);
    clearInterval(breathing); breathing = setTimeout(() => { inhale = !inhale; step(); }, inhale ? 4000 : 6000);
  };
  step();
}

function resetChoice(body, id) {
  const r = RESET.find((x) => x.id === id); if (!body || !r) return;
  haptic("pop");
  ev("reset_choice", { choice: id });
  if (id === "breathe") {
    body.innerHTML = `<p>${esc(r.line)}</p><div class="breathe" data-breathe hidden><span class="breathe-dot" aria-hidden="true"></span><p class="breathe-say" aria-live="polite">Breathe in</p></div>`;
    breathe(body.querySelector("[data-breathe]"));
  } else if (id === "vent") {
    // private: never stored, never sent, never analysed. Closing it clears it.
    body.innerHTML = `<label class="vent"><span>${esc(r.line)}</span><textarea rows="5" maxlength="4000" autocomplete="off" spellcheck="false"></textarea></label>
      <p class="small muted">It isn't saved anywhere. When you leave this screen, it's gone.</p>
      <div class="pp-actions">${btn("Clear it", "data-vent-clear")}</div>`;
    const ta = body.querySelector("textarea"); ta.focus();
    body.querySelector("[data-vent-clear]").addEventListener("click", () => { ta.value = ""; haptic("swipe"); ta.focus(); });
  } else body.innerHTML = `<p class="reset-nothing">${esc(r.line)}</p>`;
}
