// Shared by the Fitness screens (kit/app/fitness/*): the data they all read, and small pieces of markup.
//
//   const ctx = await loadCtx(c)     // c: { x, store, saveLearner } from the app's support screens
//   ctx.workouts / checkins / tests  // from the Body Intelligence store (this browser, or the learner's account)
//   ctx.fit                          // learner.fitness: profile, goal, weigh-ins, measurements, programme … (synced)
//   ctx.food                         // the food and water log (this device)
//   await ctx.saveFit({ goal: "glutes" });   await ctx.reload();
import { esc } from "../../core/text.js";
import { openBodyStore } from "../../sport/body-store.js";

export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
export const kg1 = (n) => (Number.isInteger(n) ? String(n) : Number(n).toFixed(1));
export const pct = (f, d = 0) => `${f > 0 ? "+" : ""}${(f * 100).toFixed(Math.abs(f) < 0.1 ? 1 : d)}%`;
export const BASIS = { calculated: "Calculated from your logs", estimated: "Estimated by a model from your logs", measured: "A measured result", none: "" };
export const tag = (b) => (b && BASIS[b] ? `<i class="fp-tag" title="${esc(BASIS[b])}">${esc(b)}</i>` : "");

// the stylesheet loads with the first Fitness screen, not with the rest of the app
export function ensureCss() {
  if (document.getElementById("fp-css")) return;
  for (const [id, f] of [["fp-css", "../fitness.css"], ["fp-dd-css", "../fitness-doodles.css"]]) { const l = document.createElement("link"); l.id = id; l.rel = "stylesheet"; l.href = new URL(f, import.meta.url).href; document.head.append(l); }
}

const FOOD = "gradify.fitness.food.v1";
const readFood = () => { try { return { log: [], water: [], ...JSON.parse(localStorage.getItem(FOOD) || "{}") }; } catch { return { log: [], water: [] }; } };

let cache = null;
export async function loadCtx(c) {
  ensureCss();
  const { store } = cache || await openBodyStore();
  const ctx = cache?.ctx || { store, food: readFood(), listeners: new Set() };
  ctx.c = c; ctx.x = c.x;
  ctx.fit = { ...(c.x.learner.fitness || {}), ...(ctx.fitLocal || {}) };
  ctx.saveFit = async (patch) => { ctx.fit = { ...ctx.fit, ...patch }; ctx.fitLocal = { ...(ctx.fitLocal || {}), ...patch }; try { await c.saveLearner({ fitness: ctx.fit }); } catch (e) { console.warn("Couldn't save fitness settings", e); } };
  ctx.saveFood = () => { try { localStorage.setItem(FOOD, JSON.stringify({ log: ctx.food.log.slice(-2000), water: ctx.food.water.slice(-800) })); } catch { /* storage blocked: lasts this visit */ } };
  ctx.reload = async () => {
    const [w, ch, t] = await Promise.all([store.listWorkouts().catch(() => []), store.listCheckins().catch(() => []), store.listTests().catch(() => [])]);
    ctx.raw = w; ctx.checkins = ch; ctx.tests = t;
    ctx.workouts = w.map((x) => ({ ...x, minutes: x.minutes ?? ctx.fit.durations?.[x.id] }));
  };
  cache = { store, ctx };
  await ctx.reload();
  return ctx;
}

/** A row of small fine-line gym doodles, decoration only: doodleStrip("dumbbell", "bottle", …) */
export const doodleStrip = (...names) => `<div class="fp-strip" aria-hidden="true">${names.map((n) => `<i style="--m:var(--dd-${n})"></i>`).join("")}</div>`;
export const kicker = (t, extra = "") => `<span class="fp-kicker">${esc(t)}${extra}</span>`;
/** A Gradify accordion row: <details> that the app remembers open or closed (wireAccordion, scope "fitness") */
export const acc = (id, title, body, { meta = "", open = false } = {}) => `<details class="gx-acc fp-acc" data-acc="${esc(id)}"${open ? " data-acc-here" : ""}><summary><span>${esc(title)}</span>${meta ? `<small>${meta}</small>` : ""}</summary><div class="fp-acc-body">${body}</div></details>`;
export const bar = (f, cls = "") => `<span class="fp-bar ${cls}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(f * 100)}"><i style="width:${Math.round(Math.max(0, Math.min(1, f)) * 100)}%"></i></span>`;
export const stat = (v, l) => `<div class="fp-stat"><b>${v}</b><span>${esc(l)}</span></div>`;
/** A small line chart: points [{ x: 0..1, y: number }] with an optional second smoothed line. Plain SVG, no library. */
export function spark(points, { w = 300, h = 90, line2 = null } = {}) {
  if (points.length < 2) return `<p class="fp-note">Two or more entries make a chart.</p>`;
  const ys = [...points.map((p) => p.y), ...(line2 || []).map((p) => p.y)], lo = Math.min(...ys), hi = Math.max(...ys), span = hi - lo || 1;
  const path = (ps) => ps.map((p, i) => `${i ? "L" : "M"}${(p.x * (w - 8) + 4).toFixed(1)} ${(h - 8 - ((p.y - lo) / span) * (h - 16) + 4).toFixed(1)}`).join("");
  return `<svg class="fp-spark" viewBox="0 0 ${w} ${h}" role="img" aria-label="Chart from ${lo.toFixed(1)} to ${hi.toFixed(1)}" preserveAspectRatio="none"><path d="${path(points)}" class="a"/>${line2 ? `<path d="${path(line2)}" class="b"/>` : ""}</svg>`;
}
export function columns(vals, { labels = [], unit = "" } = {}) {
  const mx = Math.max(1, ...vals);
  return `<div class="fp-cols" role="img" aria-label="Weekly values: ${vals.join(", ")}${unit}">${vals.map((v, i) => `<span title="${esc(labels[i] || "")}: ${v}${unit}"><i style="height:${Math.round((v / mx) * 100)}%"></i><em>${esc(labels[i] || "")}</em></span>`).join("")}</div>`;
}
export const dayLabel = (ms) => new Date(ms).toLocaleDateString(undefined, { day: "numeric", month: "short" });
