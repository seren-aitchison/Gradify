// Gradify Intelligence on screen (roadmap P49 and P54; strategy minutes §27 and §29):
//   the offer card   one question on Today from kit/intel/state.js (Load Balance, Time Debt, Recovery, Unblock,
//                    Cross-Card, Friction, Pace), at most one at a time; nothing changes until the learner says yes
//   the insight      the week's one "aha" from kit/intel/insight.js, inside the existing Compass (Today on Sunday
//                    evening, the wallet all week), asked as a question, with "Yes, sounds right" and "Not really"
// The evidence ("why") is hidden until tapped. Buttons are .pp-btn. Events go through gradifyConsent, with the kind of
// offer and the answer only: never the line, a card's text or a habit's name.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { offers, pick, applyOffer, resumeCard } from "../intel/state.js";
import { insights, weeklyInsight, remember, reply } from "../intel/insight.js";
import { CARDS } from "../cards/registry.js";
import { board } from "../cards/habits/starter.js";
import { adminView } from "../cards/life_admin/index.js";

const ev = (n, p) => globalThis.gradifyConsent?.event(n, p);
const btn = (label, attrs = "", primary = false) => `<button ${/\btype=/.test(attrs ?? "") ? "" : 'type="button" '}class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" ${attrs}>${label}</button>`;
const link = (label, href, primary = false, attrs = "") => `<a class="btn ${primary ? "btn-primary" : "btn-ghost"} pp-btn" href="${esc(href)}" ${attrs}>${label}</a>`;
const why = (text) => (text ? `<details class="io-why"><summary>Why?</summary><p class="small muted">${esc(text)}</p></details>` : "");
const ICON = { drift: "layers", whisper: "checklist", angle: "sparkles", interview: "award", load: "layers", debt: "moon", hard: "moon", loop: "heart", late: "moon", bill: "checklist", unblock: "play", pace: "route", pace_up: "route", wrong: "pencil", weekday: "check" };

/** The habit names the engines may quote (only those switched on). */
const habitLabels = (habits = {}) => Object.fromEntries(board(habits).filter((h) => h.on).map((h) => [h.id, h.label]));

/** Today's one offer, from what Today already loaded: the model (M) and the spine context (X). */
export function todayOffer(X, M, { now = Date.now() } = {}) {
  const L = X.learner || {}, top = M?.prio?.items?.[0];
  return pick(offers({
    reviews: M?.reviews || [], ledger: M?.ledger || [], blocks: M?.blocks || [], cards: X.s?.cards || [],
    habits: L.habits || {}, habitLabels: habitLabels(L.habits), learner: L,
    active: (X.states || []).filter((s) => s.status === "active").map((s) => s.id), primary: X.primary, lastUsed: X.lastUsed || {},
    names: Object.fromEntries(CARDS.map((c) => [c.id, c.name])), admin: adminView(L.admin || {}).tasks,
    career: (X.states || []).some((s) => s.id === "career" && s.status === "active"),
    top: top ? { title: top.title, href: top.href, kind: top.kind === "lesson" ? "lesson" : null } : null,
    basicsHref: X.s?.topics?.find((t) => t.level === "shaky") ? "#/revise" : "#/study/min:5", dailyMinutes: M?.dailyMinutes || 20, now,
  }));
}

/** What the card says after a yes (by the action it took). */
const SAID = {
  pause: "Paused. It comes back on its own in 2 weeks, or resume it any time from your cards.",
  lighter: "Done. Today is lighter. Tomorrow goes back to normal without a word.",
  primary: "Done. It's your primary card now. Switch back any time from your cards.",
  keep: "Kept. It stays on your board.",
  "habit-off": "Let go. It's off your board; add it back any time from Habits.",
};

/** The offer card, or "". */
export function offerHtml(o) {
  if (!o) return "";
  const yes = o.yes.action === "link" ? link(esc(o.yes.label), o.yes.href, true, 'data-io="yes"') : btn(esc(o.yes.label), 'data-io="yes"', true);
  return `<article class="panel glass daily intel-offer" data-offer="${esc(o.kind)}" aria-labelledby="io-h"><span class="kicker">${icon(ICON[o.kind] || "sparkles")}${esc(o.title)}</span>
    <h2 id="io-h">${esc(o.line)}</h2><p class="sub">${esc(o.ask)}</p>${why(o.why)}
    <div class="pp-actions">${yes}${o.alt ? btn(esc(o.alt.label), 'data-io="alt"') : ""}${btn(esc(o.no.label), 'data-io="no"')}</div><p class="small muted io-said" aria-live="polite"></p></article>`;
}

/**
 * @param {Element} view  @param {object} o the offer shown
 * @param {{ x, saveLearner, rerender, toast? }} ctx
 */
export function wireOffer(view, o, ctx) {
  const card = view.querySelector(".intel-offer"); if (!card || !o) return;
  card.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-io]"); if (!b) return;
    const answer = b.dataset.io, patch = applyOffer(ctx.x.learner, o, answer);
    ev("intel_offer_answered", { kind: o.kind.split(":")[0], answer });
    if (answer === "yes" && o.yes.action === "link") { if (o.yes.after) ctx.toast?.(esc(o.yes.after)); if (Object.keys(patch).length) ctx.saveLearner(patch).catch(() => {}); return; }
    e.preventDefault(); haptic(answer === "yes" ? "saved" : "swipe");
    card.querySelectorAll("[data-io]").forEach((x) => { x.disabled = true; });
    if (Object.keys(patch).length) await ctx.saveLearner(patch);
    const did = (answer === "alt" ? o.alt : answer === "yes" ? o.yes : null)?.action;
    card.querySelector(".io-said").textContent = SAID[did] || "Fair enough. Your word wins: this won't come up again for a month.";
    if (did && did !== "keep") setTimeout(() => ctx.rerender?.(), 1200);
  });
}

// ---------- the week's insight, inside the Compass ----------
/** The week's insight record for this learner (frozen once shown), or null. */
export function insightFor(x, reviews = [], { now = Date.now() } = {}) {
  const L = x.learner || {};
  return weeklyInsight(insights({ reviews, habits: L.habits || {}, habitLabels: habitLabels(L.habits), fitness: L.fitness || {}, examDate: x.profile?.exam_date || null, now }), L.insights || [], { now });
}

/** The question under a Compass line that came from an insight, or "". */
export function insightAskHtml(c) {
  if (!c || c.kind !== "insight") return "";
  const said = c.reply === "yes" ? `<p class="small">${esc(c.try)}${c.href ? ` <a href="${esc(c.href)}">Open your plan</a>` : ""}</p>` : c.reply === "no" ? `<p class="small muted">Noted. Your word wins.</p>` : "";
  return `<div class="w-insight" data-insight="${esc(c.week)}"><p class="small">${esc(c.ask)}</p>${why(c.why)}
    ${c.reply ? said : `<div class="pp-actions">${btn("Yes, sounds right", 'data-ins="yes"')}${btn("Not really", 'data-ins="no"')}</div><div class="w-insight-said" aria-live="polite"></div>`}</div>`;
}

/** Keeps this week's insight the same all week (saved once, quietly) and records the learner's answer. */
export function wireInsight(view, rec, ctx) {
  if (!rec) return;
  let history = ctx.x.learner.insights || [];
  if (rec.fresh) { history = remember(history, rec); ctx.saveLearner({ insights: history }).catch(() => {}); }
  view.querySelectorAll(".w-insight").forEach((box) => box.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-ins]"); if (!b) return;
    const answer = b.dataset.ins; history = reply(history, rec.week, answer);
    box.querySelectorAll("[data-ins]").forEach((x) => x.remove());
    box.querySelector(".w-insight-said").innerHTML = answer === "yes" ? `<p class="small">${esc(rec.try)}${rec.href ? ` <a href="${esc(rec.href)}">Open your plan</a>` : ""}</p>` : `<p class="small muted">Noted. Your word wins, and this one won't come back for a while.</p>`;
    haptic(answer === "yes" ? "saved" : "swipe"); ev("insight_answered", { kind: rec.kind, answer });
    await ctx.saveLearner({ insights: history });
  }));
}

/** A paused card's line in the stack, with Resume. */
export const pausedHtml = (id, until) => `<p class="small muted">Paused until ${esc(new Date(`${until}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}. Nothing in it is lost.</p><div class="pp-actions">${btn("Resume", `data-resume="${esc(id)}"`)}</div>`;
/** Resume a paused card: the cards pref without the pause. */
export const resumed = (cards, id) => resumeCard(cards || {}, id);
