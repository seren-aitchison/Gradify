// Day (#/day): today's plan blocks on an hourly timeline with a now line, and an "any time" list (kit/learning/timeline.js).
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { readJson } from "../ui/store.js";
import { cleanPrefs, isStudyDay, hm } from "../learning/insights.js";
import { haptic } from "../native/bridge.js";
import { layout, nowShare, hhmm, weekOf, activeBlock } from "../learning/timeline.js";

const H = 56; // px per hour
const STYLE = `<style>.dy .dy-grid{position:relative;margin:12px 0 12px 48px;border-left:1px solid var(--line-strong)}.dy .dy-h{position:absolute;left:-48px;width:42px;text-align:right;font-size:12px;color:var(--mute);transform:translateY(-8px)}.dy .dy-ln{position:absolute;left:0;right:0;border-top:1px solid var(--line)}
.dy .dy-b{position:absolute;left:8px;right:4px;box-sizing:border-box;padding:6px 10px;border-radius:12px;background:rgba(79,107,255,.16);border-left:4px solid var(--g-accent,#4f6bff);overflow:hidden;font-size:14px;color:var(--fg);text-align:left;border-top:0;border-right:0;border-bottom:0;font-family:inherit}.dy .dy-b.done{opacity:.55;text-decoration:line-through}.dy .dy-b small{display:block;color:var(--mute)}
.dy .dy-now{position:absolute;left:-6px;right:0;border-top:2px solid #e5484d}.dy .dy-now:before{content:"";position:absolute;left:0;top:-5px;width:8px;height:8px;border-radius:50%;background:#e5484d}
.dy .dy-week{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:8px 0 12px}.dy .dy-week a{display:grid;justify-items:center;gap:4px;padding:8px 0;border-radius:14px;text-decoration:none;color:var(--fg);background:rgba(var(--ink-rgb),.06)}.dy .dy-week small{font:600 10px/1 var(--mono,ui-monospace,monospace);color:var(--mute)}.dy .dy-week .on{background:linear-gradient(135deg,#4641ff,#8b3dff 55%,#f055dd);color:#fff}.dy .dy-week .on small{color:#fff}.dy .dy-week .now:not(.on) b{color:var(--g-accent,#4f6bff)}.dy .dy-act h3{margin:6px 0 12px;font-size:20px}.dy .dy-act{margin-bottom:10px}
.dy .dy-any button{display:block;width:100%;min-height:48px;margin:6px 0;padding:0 14px;border-radius:14px;border:1px solid var(--line-strong);background:transparent;color:var(--fg);font:inherit;text-align:left}.dy .dy-any .done{opacity:.55;text-decoration:line-through}</style>`;

export async function renderDay(view, ctx, arg) {
  const { store } = ctx, q = (n) => String(n).padStart(2, "0"), n0 = new Date(), todayKey = `${n0.getFullYear()}-${q(n0.getMonth() + 1)}-${q(n0.getDate())}`, day = /^\d{4}-\d\d-\d\d$/.test(arg || "") ? arg : todayKey;
  const draw = async () => {
    const blocks = await store.listBlocks(day, day), L = layout(blocks), span = (L.hi - L.lo) / 60, now = nowShare(L);
    const hours = Array.from({ length: span + 1 }, (_, i) => `<div class="dy-ln" style="top:${i * H}px"></div><span class="dy-h" style="top:${i * H}px">${hhmm(L.lo + i * 60)}</span>`).join("");
    const prefs = cleanPrefs(readJson("gradify.study.prefs", {})), [yy, mm, dd] = day.split("-").map(Number), planned = L.timed.reduce((a, b) => a + (b.e - b.s), 0), rest = !isStudyDay(prefs, new Date(yy, mm - 1, dd));
    const act = day === todayKey ? activeBlock(L) : null;
    view.innerHTML = `${STYLE}<section class="sup dy lg-page lg-dense" aria-labelledby="dy-h"><header class="sup-head"><a class="sup-back" href="#/plan" aria-label="Back">${icon("x")}</a><span class="kicker">${icon("clock")}${day === todayKey ? "Today" : esc(day)}</span><h2 id="dy-h">Your day</h2></header>
      <nav class="dy-week" aria-label="Week">${weekOf(day).map((w) => `<a href="#/day/${w.key}" class="${w.key === day ? "on" : ""}${w.today ? " now" : ""}" ${w.key === day ? 'aria-current="date"' : ""}><small>${w.letter}</small><b>${w.n}</b></a>`).join("")}</nav>
      <p class="sub dy-goal">${rest ? "A rest day in your plan. Anything you do is a bonus." : `Goal ${hm(prefs.mins)} · ${planned ? `${hm(planned)} planned` : "nothing planned yet"}`} · <a href="#/prefs">change</a></p>
      ${act ? `<article class="panel glass dy-act"><span class="kicker">${act.s <= n0.getHours() * 60 + n0.getMinutes() ? "Now" : "Next"} · ${hhmm(act.s)} to ${hhmm(act.e)}</span><h3>${esc(act.title)}</h3><a class="btn btn-primary pp-btn" href="${/review|flashcard|revise/i.test(act.title) ? "#/study" : "#/focus"}">Start ▶</a></article>` : ""}
      <div class="dy-grid" style="height:${span * H}px">${hours}${L.timed.map((b) => `<button type="button" class="dy-b${b.done ? " done" : ""}" data-id="${esc(b.id)}" style="top:${b.top * span * H}px;height:${Math.max(30, b.height * span * H - 3)}px"><b>${esc(b.title)}</b><small>${hhmm(b.s)} to ${hhmm(b.e)}</small></button>`).join("")}${now == null ? "" : `<div class="dy-now" style="top:${now * span * H}px" aria-label="Now"></div>`}</div>
      ${L.anytime.length ? `<div class="panel glass dy-any"><h3>Any time today</h3>${L.anytime.map((b) => `<button type="button" class="${b.done ? "done" : ""}" data-id="${esc(b.id)}">${esc(b.title)}</button>`).join("")}</div>` : ""}
      ${blocks.length ? `<p class="sub">Tap a block to tick it off.</p>` : `<article class="panel glass"><p>Nothing planned today. Add blocks from the plan.</p><p><a class="btn btn-primary pp-btn" href="#/plan">Open the plan</a></p></article>`}</section>`;
    view.querySelectorAll("[data-id]").forEach((el) => (el.onclick = async () => { const b = blocks.find((x) => String(x.id) === el.dataset.id); if (!b) return; await store.saveBlock({ ...b, done: !b.done }); haptic(b.done ? "tap" : "complete"); draw(); }));
  };
  draw();
}
