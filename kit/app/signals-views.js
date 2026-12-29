// The quiet offers on Today (kit/intel/signals.js; strategy minutes §29). One offer at a time, never a list.
// An inferred offer is a question with "Tap and tell me I'm wrong"; the numbers behind it show only under "Why?".
// Answers are saved on the learner (intel.signals), nothing is sent anywhere new, and no events are logged.
// Buttons are .pp-btn (44px tap targets).
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { answerOffer, dayOf, DAY, sessionsOf } from "../intel/offers.js";
import { signalsOf } from "../intel/signals.js";
import { microProgress } from "../intel/pace.js";
import { prefsOf } from "../intel/nudges.js";
import { savePrefs } from "../core/push.js";

const btn = (label, attrs, primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${esc(label)}</button>`;

// Kinds kit/intel/state.js already asks about on Today (Load Balance, Time Debt, Friction, Unblock, Recovery, drill
// length): those come from there, so the same question is never asked twice in two wordings.
const OWNED = /^(load:|friction|unblock|recovery:|pace:drill)/;

/**
 * The signals for Today from what Today already loaded (M: kit/intel/model.js; X: the spine context). One offer at most,
 * and only when kit/intel/state.js has nothing to ask (`taken`), so Today still shows a single question.
 */
export function todaySignals(X, M, { taken = false, now = Date.now() } = {}) {
  const sg = signalsOf({ cards: M.cards, reviews: M.reviews, activity: M.activity, blocks: M.blocks, ledger: M.ledger, concepts: M.concepts, docs: M.docs,
    profile: M.profile, learner: M.learner, intel: M.intel, ramp: M.ramp, states: X.states, primary: X.primary, dailyMinutes: M.dailyMinutes, now });
  const offers = sg.offers.filter((o) => !OWNED.test(o.id)), one = taken || sg.state === "flow" ? null : [...offers].sort((a, b) => b.rank - a.rank)[0] || null;
  const saved = M.intel?.signals?.microGoal, progress = saved && sg.microGoal && saved.week === sg.microGoal.week ? microProgress(saved, sessionsOf(M.reviews || [])) : null;
  return { ...sg, offers, offer: one, stateLine: null, progress };
}

/** The one offer (and the state's kind word), or "". */
export function signalsHtml(sg) {
  if (!sg || (!sg.offer && !sg.stateLine)) return "";
  const o = sg.offer;
  const state = sg.stateLine ? `<p class="signal-state">${esc(sg.stateLine)}</p>` : "";
  if (!o) return `<article class="panel glass daily signal">${state}<div class="pp-actions"><a class="btn btn-ghost pp-btn" href="#/today?reset">Reset</a></div></article>`;
  return `<article class="panel glass daily signal" data-offer="${esc(o.id)}">${state}<p class="signal-line">${esc(o.line)}</p>
    <div class="pp-actions">${btn(o.yes, 'data-sig="yes"', true)}${o.alt ? btn(o.alt.label, 'data-sig="alt"') : ""}${btn(o.no, 'data-sig="no"')}</div>
    ${o.wrong ? `<p class="small"><button type="button" class="signal-wrong" data-sig="wrong">${esc(o.wrong)}</button></p>` : ""}
    ${o.basis ? `<details class="signal-why"><summary>Why?</summary><p class="small muted">${esc(o.basis)}</p></details>` : ""}</article>`;
}

/** The One Thing Filter's whole of Today: one priority, and a way back. */
export function oneThingHtml(top) {
  return `<article class="panel glass daily signal one-thing-day"><span class="kicker">${icon("sparkles")}Just one thing today</span>
    <h2>${esc(top?.title || "Whatever feels easiest")}</h2><p class="sub">Everything else can wait.</p>
    <div class="pp-actions">${top?.href ? `<a class="btn btn-primary pp-btn" href="${esc(top.href)}">Start</a>` : ""}${btn("Show everything", 'data-sig-off="one-thing"')}</div></article>`;
}

/** This week's micro-goal (only while a Season runs), with how far it's got. */
export function microGoalHtml(goal, progress) {
  if (!goal) return "";
  return `<aside class="daily ten-win micro-goal"><span class="ten-win-ico" aria-hidden="true">${icon("sparkles")}</span>
    <div><b>${esc(goal.line)}</b>${progress?.done ? `<span class="small muted">${progress.done} of ${goal.n} so far.</span>` : ""}</div>
    <a class="btn btn-ghost pp-btn" href="#/study" data-micro="${esc(goal.week)}">Start</a></aside>`;
}

/**
 * @param {Element} view
 * @param {{ sg: object, intel: () => object, saveIntel: (p: object) => Promise<void>, store: object, rerender: () => void, minutes: number, goal?: object|null }} ctx
 */
export function wireSignals(view, ctx) {
  const sg = ctx.sg, now = () => Date.now();
  const sig = () => ctx.intel().signals || {};
  const put = (patch) => ctx.saveIntel({ signals: { ...sig(), ...patch } });
  const notify = async (fn) => { const cur = ctx.intel().notify; if (!cur) return; const n = fn(prefsOf(cur)); await ctx.saveIntel({ notify: n }); if (n.on) await savePrefs(ctx.store, n).catch(() => {}); };
  const day = (n = 0) => dayOf(now() + n * DAY);
  const doAct = async (a) => {
    if (!a) return;
    const cur = sig();
    switch (a.kind) {
      case "dose": case "shorten": return put({ dose: { from: a.from || ctx.minutes, minutes: a.minutes, start: now() } });
      case "dose-result": return put({ dose: a.keep ? { ...cur.dose, judged: true } : null });
      case "door": return notify((n) => ({ ...n, doorMinute: a.minute }));
      case "fade": await notify((n) => ({ ...n, kinds: { ...n.kinds, fading: false, session: false } })); return put({ fade: { since: now() } });
      // Recalibration's yes: the study windows follow the new time (shifted, kept between 6am and 11:30pm), and the
      // Morning Door with them. The learner can change either back in Settings.
      case "recal-time": {
        const it = ctx.intel(), move = (ws) => (ws || []).map((w) => { const len = w.to - w.from, from = Math.max(360, Math.min(1410 - len, w.from + a.shift)); return { from, to: from + len }; });
        await ctx.saveIntel({ weekday: move(it.weekday), weekend: move(it.weekend) });
        return notify((n) => ({ ...n, doorMinute: a.minute }));
      }
      case "pause-card": return put({ paused: { ...(cur.paused || {}), [a.card]: day(a.days) } });
      case "light-day": return put({ light: { day: day() } });
      case "one-thing": return put({ oneThing: { day: day() } });
      case "careful": return put({ careful: true });
      case "told-focus": return put({ told: { ...(cur.told || {}), focus: { subject: a.subject, at: now() } } });
      case "calibration": await put({ calibration: { startedAt: now() } }); location.hash = a.href.replace(/^#/, ""); return;
      case "profile": return put({ calibration: { ...(cur.calibration || {}), done: true, profile: a.profile }, dose: { from: ctx.minutes, minutes: a.profile.drill === 5 ? 5 : 2, start: now() } });
      case "experiment": {
        await put({ experiment: { exp: a.exp, hour: a.hour, day: day(1) } });
        if (a.exp !== "energy") return;
        // move tomorrow's own (Gradify's) study block to the hour, or add one: the learner said yes, and it says so on the plan
        const tomorrow = day(1), blocks = await ctx.store.listBlocks(tomorrow, tomorrow).catch(() => []);
        const own = blocks.find((b) => b.auto && (b.cal || "study") === "study" && !b.done), len = Math.max(5, Math.min(ctx.minutes, 30)), start = a.hour * 60;
        const clash = blocks.some((b) => b !== own && b.cal !== "allday" && b.start_min < start + len && b.end_min > start);
        if (clash) return;
        if (own) await ctx.store.saveBlock({ ...own, start_min: start, end_min: start + (own.end_min - own.start_min) });
        else await ctx.store.saveBlock({ day: tomorrow, start_min: start, end_min: start + len, title: "Drill (trying this time)", cal: "study", auto: true });
        return;
      }
      case "unblock": ctx.toast?.(a.done); location.hash = "#/plan"; return;
      case "study": case "source": location.hash = a.href.replace(/^#/, ""); return;
      default: return;
    }
  };
  view.addEventListener("click", async (e) => {
    const off = e.target.closest("[data-sig-off]");
    if (off) { haptic("swipe"); await put({ oneThing: null }); ctx.rerender(); return; }
    const m = e.target.closest("[data-micro]");
    if (m && sg.microGoal) { await put({ microGoal: sg.microGoal }); return; }
    const t = e.target.closest("[data-sig]"), card = t?.closest("[data-offer]"); if (!t || !card) return;
    const o = sg.offer; if (!o || o.id !== card.dataset.offer) return;
    const how = t.dataset.sig; haptic(how === "yes" ? "saved" : "swipe");
    let answered = answerOffer(sig().answered, o.id, how === "alt" ? "yes" : how, now());
    await put({ answered });
    if (o.id === "calibration:result") { const c = sig().calibration || {}; await put({ calibration: { ...c, done: true } }); }
    if (how === "yes") await doAct(o.act); else if (how === "alt") await doAct(o.alt?.act);
    if (!["calibration", "study", "source", "unblock"].includes((how === "alt" ? o.alt?.act : o.act)?.kind) || how === "no" || how === "wrong") ctx.rerender();
  });
}
