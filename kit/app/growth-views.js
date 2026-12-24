// Insights (#/insights), Rank and skills (#/rank, #/rank/breakdown) and Study preferences (#/prefs). Private to the learner; nothing on
// these screens ever goes down or compares you with anyone. The numbers are in kit/learning/insights.js.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { readJson, writeJson } from "../ui/store.js";
import { haptic } from "../native/bridge.js";
import { RANGES, xpSeries, completionSeries, rankOf, skillsOf, cleanPrefs, GOAL_STEPS, hm, DAYS } from "../learning/insights.js";

export const PREFS_KEY = "gradify.study.prefs";
const STYLE = `<style>
.gw .seg{display:flex;gap:4px;padding:5px;border-radius:18px;margin:8px 0 14px}.gw .seg button{flex:1;min-height:42px;border:0;border-radius:13px;background:transparent;color:var(--mute);font:700 14px/1 var(--sans)}.gw .seg button[aria-pressed=true]{color:#fff;background:linear-gradient(135deg,#4641ff,#8b3dff 55%,#f055dd)}
.gw .big{font:700 34px/1 var(--mono,ui-monospace,monospace);letter-spacing:-.04em}.gw .cap{font:600 11px/1 var(--mono,ui-monospace,monospace);letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}
.gw .panel>svg{width:100%;height:auto;display:block}.gw .bar{height:8px;border-radius:6px;background:rgba(var(--ink-rgb),.12);overflow:hidden}.gw .bar i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#4641ff,#f055dd)}
.gw .rk{display:grid;grid-template-columns:64px 1fr;gap:14px;align-items:center;text-decoration:none;color:inherit}.gw .rk .emb{width:64px;height:64px;border-radius:20px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#4641ff,#8b3dff 55%,#f055dd);box-shadow:0 12px 26px -10px rgba(139,61,255,.8)}.gw .rk .emb svg{width:30px;height:30px}
.gw .sk{display:grid;grid-template-columns:1fr auto;gap:6px 10px;padding:12px 0;border-top:1px solid var(--line)}.gw .lvl{font:700 11px/1 var(--mono,ui-monospace,monospace);letter-spacing:.1em;padding:5px 9px;border-radius:999px;background:rgba(70,65,255,.14);color:#4641ff}.gw .sk .bar{grid-column:1/-1}.gw .sk small{grid-column:1/-1;color:var(--mute)}
.gw .days{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:10px 0}.gw .days button{min-height:46px;border-radius:14px;border:1px solid var(--line-strong);background:transparent;color:var(--fg);font:700 14px/1 var(--sans)}.gw .days button[aria-pressed=true]{border-color:transparent;color:#fff;background:linear-gradient(135deg,#4641ff,#8b3dff 55%,#f055dd);box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}
.gw .gw-ends{display:flex;justify-content:space-between;font:600 11px/1 var(--mono,ui-monospace,monospace);letter-spacing:.1em;color:var(--mute)}.gw .gw-empty{margin:10px 0 4px}.gw .gw-empty a{font-weight:700}.gw .gw-full{display:flex;width:100%;justify-content:center;margin-top:12px;box-sizing:border-box}.gw .sk-ghost{opacity:.45}.gw .sk-ghost b{font-weight:600}.gw .sk-ghost .bar{background:repeating-linear-gradient(90deg,rgba(var(--ink-rgb),.25) 0 6px,transparent 6px 12px);height:2px;align-self:center}.gw .big{margin:6px 0 10px}.gw>.panel{margin-bottom:12px}.gw{padding-bottom:96px}
.gw input[type=range]{width:100%;min-height:44px;accent-color:#8b3dff}</style>`;
const head = (kicker, title, back = "#/progress", ic = "trend") => `<header class="sup-head"><a class="sup-back" href="${back}" aria-label="Back">${icon("x")}</a><span class="kicker">${icon(ic)}${esc(kicker)}</span><h2>${esc(title)}</h2></header>`;

/** smooth XP area with a dashed daily average */
function areaChart(s) {
  const W = 320, H = 130, P = 8, n = s.pts.length, x = (i) => P + (i * (W - 2 * P)) / Math.max(1, n - 1), y = (v) => H - P - (v / s.max) * (H - 2 * P - 10);
  const line = s.pts.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.xp).toFixed(1)}`).join(" ");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="XP per day, averaging ${s.avg} a day"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b3dff" stop-opacity=".45"/><stop offset="1" stop-color="#8b3dff" stop-opacity="0"/></linearGradient></defs>
    <g stroke="currentColor" stroke-opacity=".12">${[0.25, 0.5, 0.75].map((f) => `<line x1="${P}" x2="${W - P}" y1="${(H - P - f * (H - 2 * P - 10)).toFixed(1)}" y2="${(H - P - f * (H - 2 * P - 10)).toFixed(1)}"/>`).join("")}</g><path d="${line} L${x(n - 1).toFixed(1)} ${H - P} L${x(0).toFixed(1)} ${H - P} Z" fill="url(#ga)"/><path d="${line}" fill="none" stroke="#6a4bff" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    <line x1="${P}" x2="${W - P}" y1="${y(s.avg).toFixed(1)}" y2="${y(s.avg).toFixed(1)}" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="4 4"/></svg>`;
}
function barChart(c) {
  const W = 320, H = 130, P = 8, n = c.pts.length, bw = Math.max(2, ((W - 2 * P) / n) * 0.6), top = 14;
  const bars = c.pts.map((p, i) => p.pct == null ? "" : `<rect x="${(P + (i * (W - 2 * P)) / n + ((W - 2 * P) / n - bw) / 2).toFixed(1)}" width="${bw.toFixed(1)}" y="${(H - P - (p.pct / 100) * (H - P - top)).toFixed(1)}" height="${Math.max(2, (p.pct / 100) * (H - P - top)).toFixed(1)}" rx="${Math.min(4, bw / 2)}" fill="#6a4bff"/>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan blocks done each day"><line x1="${P}" x2="${W - P}" y1="${top}" y2="${top}" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="4 4"/>${bars}</svg>`;
}

export async function renderInsights(view, ctx) {
  const { store } = ctx; let n = 7;
  const [acts, blocks] = await Promise.all([store.listActivity(400).catch(() => []), store.listBlocks(new Date(Date.now() - 91 * 864e5).toISOString().slice(0, 10), new Date().toISOString().slice(0, 10)).catch(() => [])]);
  const draw = () => {
    const s = xpSeries(acts, n), c = completionSeries(blocks, n);
    view.innerHTML = `${STYLE}<section class="sup gw lg-page" aria-labelledby="in-h">${head("Insights", "How it's going")}
      <div class="seg lg-glass" role="group" aria-label="Range">${RANGES.map(([l, d]) => `<button type="button" data-n="${d}" aria-pressed="${d === n}">${l}</button>`).join("")}</div>
      <article class="panel glass"><span class="cap">XP over time</span><p class="big">${s.total}<small class="cap"> total · avg ${s.avg}/day</small></p>${s.total ? areaChart(s) : `<p class="sub gw-empty">No XP in this range yet. <a href="#/study">Review a short deck</a> or <a href="#/focus">run a focus block</a> and it shows here.</p>`}</article>
      <article class="panel glass"><span class="cap">Plan blocks done</span><p class="big">${c.pct == null ? "–" : `${c.pct}%`}</p>${c.planned ? barChart(c) : `<p class="sub gw-empty">Nothing planned in this range. <a href="#/day">Plan your day</a> and the blocks you finish show here.</p>`}</article>
      <a class="btn btn-ghost pp-btn gw-full" href="#/rank">Your rank and skills</a></section>`;
    view.querySelectorAll("[data-n]").forEach((b) => (b.onclick = () => { n = Number(b.dataset.n); haptic("select"); draw(); }));
  };
  draw();
}

async function totals(store) {
  const [acts, reviews, cards, docs, profile] = await Promise.all([store.listActivity(400).catch(() => []), store.listReviews(400).catch(() => []), store.listCards().catch(() => []), store.listDocuments().catch(() => []), store.getProfile?.().catch(() => null)]);
  const xp = Number(profile?.xp) || acts.reduce((a, x) => a + (Number(x.xp) || 0), 0);
  return { acts, xp, skills: skillsOf(reviews, cards, docs) };
}
export async function renderRank(view, ctx, arg) {
  const { acts, xp, skills } = await totals(ctx.store), r = rankOf(xp);
  if (arg === "breakdown") {
    const by = {}; for (const a of acts) by[a.kind || "other"] = (by[a.kind || "other"] || 0) + (Number(a.xp) || 0);
    const rows = Object.entries(by).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    view.innerHTML = `${STYLE}<section class="sup gw lg-page" aria-labelledby="rb-h">${head("Rank breakdown", r.name, "#/rank", "trophy")}
      <article class="panel glass"><span class="cap">${r.next ? `Next rank · ${esc(r.next.name)}` : "Top rank"}</span><p class="big">${r.xp}${r.next ? ` / ${r.next.at}` : ""} <small class="cap">XP</small></p><div class="bar"><i style="width:${Math.round(r.share * 100)}%"></i></div></article>
      <article class="panel glass"><span class="cap">Where your XP came from</span>${rows.length ? rows.map(([k, v]) => `<div class="sk"><b style="text-transform:capitalize">${esc(k)}</b><span class="lvl">${v} XP</span><div class="bar"><i style="width:${Math.round((v / r.xp) * 100) || 0}%"></i></div></div>`).join("") : `<p class="sub">Study something and it shows up here.</p>`}</article>
      <article class="panel glass"><span class="cap">Skill contributions</span>${skills.slice(0, 6).map((k) => `<div class="sk"><b>${esc(k.name)}</b><span class="lvl">${k.xp} XP</span></div>`).join("") || `<p class="sub">Review some cards and your subjects appear here.</p>`}</article>
      <p class="sub">Rank only goes up. A quiet week takes nothing away.</p></section>`;
    return;
  }
  view.innerHTML = `${STYLE}<section class="sup gw lg-page" aria-labelledby="rk-h">${head("Rank", "Your rank", "#/progress", "trophy")}
    <a class="panel glass rk" href="#/rank/breakdown" aria-label="Open the rank breakdown"><span class="emb">${icon("trophy")}</span><div><span class="cap">Rank ${r.index + 1}</span><p class="big" style="font-size:26px;margin:6px 0">${esc(r.name)}</p><p class="sub" style="margin:0 0 8px">${esc(r.line)}</p><div class="bar"><i style="width:${Math.round(r.share * 100)}%"></i></div><small class="cap">${r.next ? `${r.into} / ${r.span} XP to ${esc(r.next.name)}` : "Top rank reached"}</small></div></a>
    <article class="panel glass"><span class="cap">Your skills</span>${skills.length ? skills.slice(0, 12).map((k) => `<div class="sk"><b>${esc(k.name)}</b><span class="lvl">LVL ${k.lvl}</span><div class="bar"><i style="width:${Math.round(k.share * 100)}%"></i></div><small>${k.into} / 500 XP</small></div>`).join("") : `<p class="sub">Review some flashcards and each subject becomes a skill here.</p>${[1, 2, 3].map(() => `<div class="sk sk-ghost" aria-hidden="true"><b>Your next subject</b><span class="lvl">LVL 1</span><div class="bar"></div></div>`).join("")}`}</article>
    <a class="btn btn-ghost pp-btn gw-full" href="#/insights">See insights</a></section>`;
}

export function renderPrefs(view) {
  let p = cleanPrefs(readJson(PREFS_KEY, {}));
  const save = () => writeJson(PREFS_KEY, p);
  const draw = () => {
    view.innerHTML = `${STYLE}<section class="sup gw lg-page" aria-labelledby="sp-h">${head("Study preferences", "How much, and when", "#/study", "clock")}
      <article class="panel glass"><span class="cap">Duration per day</span><p class="big" id="sp-v">${hm(p.mins)}</p><input type="range" id="sp-r" min="0" max="${GOAL_STEPS.length - 1}" step="1" value="${GOAL_STEPS.indexOf(p.mins)}" aria-label="Minutes per day" aria-valuetext="${hm(p.mins)}"><div class="gw-ends"><span>15m</span><span>6h</span></div></article>
      <article class="panel glass"><span class="cap">Preferred days</span><div class="days" role="group" aria-label="Preferred days">${DAYS.map((l, i) => `<button type="button" data-d="${i}" aria-pressed="${p.days.includes(i)}" aria-label="${["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i]}">${l}</button>`).join("")}</div><p class="sub">The Day timeline shows your goal on these days and a calm rest day on the others. Change it whenever you like.</p></article></section>`;
    const r = view.querySelector("#sp-r");
    r.oninput = () => { p = { ...p, mins: GOAL_STEPS[Number(r.value)] }; view.querySelector("#sp-v").textContent = hm(p.mins); r.setAttribute("aria-valuetext", hm(p.mins)); save(); };
    view.querySelectorAll("[data-d]").forEach((b) => (b.onclick = () => { const d = Number(b.dataset.d); p = { ...p, days: p.days.includes(d) ? p.days.filter((x) => x !== d) : [...p.days, d].sort() }; save(); haptic("select"); draw(); }));
  };
  draw();
}
