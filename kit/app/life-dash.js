// Gradify Life: the dashboard, drawn from the widget registry (kit/life/widgets.js).
//
// Every widget is one function here, keyed by its id in WIDGETS, and every one returns kit/app/life-ui.js widget(),
// so header, title, status, metric, content, actions and footer (and the loading, empty and error states) are the
// same everywhere. The learner's layout (order, size, collapsed, pinned, hidden) is saved in Life settings; a preset
// replaces it in one tap, with Undo. "Customise" shows each widget's controls: drag (or ↑ ↓ on a keyboard or phone)
// to reorder, resize, collapse, pin, hide, or open its full page. A widget that throws shows its error state, not a
// broken dashboard. The trip widget appears only when a trip is coming.
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { openModal } from "../ui/overlay.js";
import { domainOf } from "../life/domains.js";
import { localDay, briefing, radar, cardSummary, consistency, ask, minutesByDomain, balance } from "../life/intel.js";
import { evaluate, plan as planHit, ACTIONS } from "../life/automation.js";
import { currentSeason, arrange, MODES } from "../life/modes.js";
import { dayKey, freeMinutes, rank } from "../life/schedule.js";
import { WIDGETS, PRESETS, normaliseLayout, visibleWidgets, moveWidget, patchWidget, cycleSize, filterWidget } from "../life/widgets.js";
import { DOMAINS } from "../life/domains.js";
import { money as moneyOf, goalIntelligence } from "../life/analytics.js";
import { interpret, draftMessage, prepare, ingredientsFor } from "../life/assistant.js";
import { search } from "../life/views.js";
import { travelClashes, leaveBy, widgetRecords, RANGES } from "../life/depth.js";
import { widget, listHtml, wireLife, when, gbp, hueOf, statusHtml, flagsHtml, pageHead } from "./life-ui.js";
import { voiceButton, wireVoice, lockedBanner, wireLocked } from "./life-tools.js";

const DAY = 864e5;
const todayIso = () => localDay(Date.now()); // the local calendar day (a UTC date would merge two evenings' entries)
const hm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const LINKS = { briefing: "#/lifereview", next: "#/lifetasks", nextup: "#/timeline", plan: "#/plan", radar: "#/lifetasks/upcoming30", pulse: "#/life/health", proposals: "#/automations", ask: "#/lifesearch", scorecard: "#/lifeanalytics", goals: "#/life/goals", money: "#/life/finance", habits: "#/life/habits", inbox: "#/lifeinbox", trip: "#/life/travel", balance: "#/balance", today: "#/plan" };

// ---------- automations: tier 1 runs, tiers 2 and 3 wait ----------
function runRules(ctx, { energy } = {}) {
  const hits = evaluate(ctx.rules(), ctx.records(), { now: new Date(), fired: ctx.fired(), energy });
  const quiet = hits.filter((h) => h.tier === 1), done = [], applied = [];
  for (const h of quiet) {
    const pl = planHit(h);
    // fired only once its work is done: a save that fails (a private record while locked) is tried again next time
    try { for (const s of pl.saves || []) ctx.repo.save(s, { who: "rule", what: `${h.rule.name}` }); } catch { continue; }
    for (const n of pl.notices || []) notifyLife({ key: n.key || `life-rule-${h.key}`, kind: "deadline", cat: "info", title: n.title || h.rule.name, body: n.body || "", href: n.href || "app.html#/life" });
    done.push(h.key); applied.push(h);
  }
  if (done.length) ctx.addFired(done);
  return { applied, pending: hits.filter((h) => h.tier > 1) };
}

const notifyLife = (ev) => import("../ui/inbox.js").then((m) => m.notify(ev)).catch(() => {});

// ---------- weather: off unless switched on; one request an hour, the browser's own location, nothing stored ----------
async function weather(allowed = () => true) {
  try {
    const cached = JSON.parse(sessionStorage.getItem("gradify.life.wx") || "null");
    if (cached && Date.now() - cached.at < 36e5) return cached;
  } catch { /* storage blocked */ }
  const pos = await new Promise((ok, no) => navigator.geolocation ? navigator.geolocation.getCurrentPosition(ok, no, { maximumAge: 36e5, timeout: 8000 }) : no(new Error("no geolocation")));
  if (!allowed()) throw new Error("weather switched off"); // turned off while the browser was finding the location
  const lat = pos.coords.latitude.toFixed(2), lon = pos.coords.longitude.toFixed(2); // ~1km: enough for weather
  const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=1`);
  if (!r.ok) throw new Error("weather");
  const j = await r.json();
  const out = { at: Date.now(), t: Math.round(j.current.temperature_2m), code: j.current.weather_code, hi: Math.round(j.daily.temperature_2m_max[0]), lo: Math.round(j.daily.temperature_2m_min[0]), rain: j.daily.precipitation_probability_max[0] };
  try { sessionStorage.setItem("gradify.life.wx", JSON.stringify(out)); } catch { /* fine */ }
  return out;
}
const WX = (c) => (c === 0 ? "Clear" : c <= 3 ? "Partly cloudy" : c <= 48 ? "Fog" : c <= 67 ? "Rain" : c <= 77 ? "Snow" : c <= 82 ? "Showers" : "Storms");

// ---------- the widgets ----------
const W = {
  today({ now, s, free }) {
    const mins = now.getHours() * 60 + now.getMinutes(), wake = 7 * 60, bed = 23 * 60, pct = Math.max(0, Math.min(100, Math.round(((mins - wake) / (bed - wake)) * 100)));
    return { icon: "globe", metric: now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }), metricLabel: now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }),
      body: `<div class="l-dayprog" role="img" aria-label="${pct}% of your waking day gone"><i style="width:${pct}%"></i></div><p class="sub">${Math.max(0, Math.floor((bed - mins) / 60))}h ${Math.max(0, (bed - mins) % 60)}m of today left · ${Math.floor(free / 60)}h ${free % 60}m of it free</p>
        <div id="l-wx" class="sub">${s.connectors?.weather === false ? `Weather is off in <a href="#/lifesettings">Life settings › Connections</a>.` : s.weather ? "Checking the weather…" : `<button type="button" class="l-mini" id="l-wx-on">Show the weather</button> <small>Uses your location once an hour, rounded to about 1km, sent to Open-Meteo. Nothing is stored.</small>`}</div>` };
  },
  briefing({ brief }) {
    return { icon: "sparkles", status: brief.collisions.some((c) => c.status === "critical") ? "critical" : brief.headline === "On track" ? "ok" : "caution",
      body: `<p><b>${esc(brief.headline)}.</b> ${esc(brief.focus)}</p>
        <div class="l-stats">${brief.stats.map((x) => `<div><b>${esc(x.value)}</b><span>${esc(x.label)}</span></div>`).join("")}</div>
        ${brief.notice.length ? `<h4 class="kicker">Things you might not have noticed</h4><ul class="l-notice">${brief.notice.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
        <div class="l-split"><div><h4>${icon("check")} Facts</h4>${brief.facts.length ? `<ul>${brief.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : `<p class="sub">Nothing dated this week.</p>`}</div>
        <div><h4>${icon("trend")} Estimates</h4><ul>${brief.estimates.map((f) => `<li>${esc(f)} <span class="l-tag est">Estimate</span></li>`).join("")}</ul></div></div>
        ${brief.collisions.map((c) => `<p>${statusHtml(c.status)} <b>${esc(c.headline)}</b><br><span class="sub">${esc(c.detail)}</span></p>`).join("")}`,
      foot: "Built on this device from your records and plan. Facts are what's in them; estimates are labelled." };
  },
  next({ brief }) {
    const next = brief.next;
    return { icon: "route", state: next ? "ready" : "empty", empty: "Nothing open. Capture what's on your mind above.",
      body: next ? `<div class="l-next" data-id="${esc(next.rec.id)}"><b>${esc(next.rec.title)}</b><span class="sub">${esc(domainOf(next.rec.domain).label)}${next.rec.mins ? ` · ${next.rec.mins} min` : ""} ${flagsHtml(next.rec)}</span><span class="l-why">Because: ${esc(next.why.join(", "))}</span>
        <div class="lw-acts"><button type="button" class="btn btn-light lg btn-sm" data-life="focus"><span>Start in Focus</span></button><button type="button" class="l-mini" data-life="schedule">Schedule</button><button type="button" class="l-mini" data-life="done">Done</button></div></div>
        ${brief.daily3.length > 1 ? `<h4 class="kicker">Your daily 3</h4>${listHtml(brief.daily3, { showDomain: true })}` : ""}` : "" };
  },
  nextup({ now, records }) {
    const ev = records.filter((r) => r.kind === "temporal" && r.start && Date.parse(r.start) > +now && !r.archived).sort((a, b) => a.start.localeCompare(b.start))[0];
    if (!ev) return { icon: "calendar", state: "empty", empty: "No events coming up. Add one, or import your calendar." };
    const ms = Date.parse(ev.start) - now, h = Math.floor(ms / 36e5), d = Math.floor(h / 24);
    const prep = prepare(records, { now, target: "week" }).find((p) => p.rec.id === ev.id);
    const needs = prep ? [...prep.needs, ...prep.docs] : [];
    return { icon: "calendar", metric: d >= 1 ? `${d}d ${h % 24}h` : `${h}h ${Math.floor(ms / 6e4) % 60}m`, metricLabel: `until ${ev.title}`,
      body: `<p class="sub" data-countdown="${esc(ev.start)}">${esc(when(ev.start))}${ev.place ? ` · ${esc(ev.place)}` : ""}</p>${leaveBy(ev) ? `<p><b>Leave by ${esc(new Date(leaveBy(ev)).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }))}</b></p>` : ""}${needs.length ? `<h4 class="kicker">To get ready</h4>${listHtml(needs.slice(0, 4))}` : prep?.checklist.length ? `<p class="sub">${prep.checklist.length} checklist item${prep.checklist.length === 1 ? "" : "s"} left</p>` : ""}`,
      actions: `<a class="l-mini" href="#/life/r/${esc(ev.id)}">Open</a>` };
  },
  plan({ todayBlocks, free }) {
    return { icon: "calendar", metric: `${Math.floor(free / 60)}h ${free % 60}m`, metricLabel: "free today, outside your plan and sleep", state: todayBlocks.length ? "ready" : "empty", empty: "Nothing planned today.",
      body: todayBlocks.length ? `<ul class="l-list">${[...todayBlocks].sort((a, b) => a.start_min - b.start_min).map((b) => `<li><span class="l-st ${b.cal === "life" ? "info" : "ok"}"></span><span class="l-main"><b>${esc(b.title)}</b><small>${hm(b.start_min)}–${hm(b.end_min)} · ${b.cal === "life" ? "Life" : b.cal === "study" ? "Study" : "Calendar"}</small></span></li>`).join("")}</ul>` : "",
      actions: `<a class="l-mini" href="#/plan">Smart Plan</a><a class="l-mini" href="#/lifereview">Weekly review</a>` };
  },
  radar({ rad }) {
    return { icon: "bell", metric: rad.length ? String(rad.length) : null, metricLabel: "coming up or overdue, next 14 days", state: rad.length ? "ready" : "empty", empty: "Bills, renewals, expiring documents, birthdays and deadlines will show here.",
      body: rad.length ? `<ul class="l-list">${rad.map((x) => `<li data-id="${esc(x.id)}">${statusHtml(x.status)}<a class="l-main" href="#/life/r/${esc(x.id)}"><b>${esc(x.title)}</b><small>${esc(domainOf(x.domain).label)} · ${esc(x.line)}</small></a></li>`).join("")}</ul>` : "" };
  },
  pulse({ mood, habits, brief }) {
    return { icon: "heartbeat", body: `<p class="sub">How's your energy? It shapes what Gradify suggests today.</p><div class="l-pulse" role="group" aria-label="Energy">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-energy="${n}" aria-pressed="${mood?.value === n}">${["", "Drained", "Low", "OK", "Good", "Great"][n]}</button>`).join("")}</div>
      ${habits.length ? `<h4 class="kicker">Habits today</h4>${habitRows(habits)}` : ""}`, foot: `Capacity today: ${brief.capacity}/100 <span class="l-tag est">Estimate</span>` };
  },
  proposals({ applied, pending }) {
    return { icon: "bulb", title: pending.length ? `Review ${pending.length} smart adjustment${pending.length === 1 ? "" : "s"}` : "Smart adjustments", state: pending.length || applied.length ? "ready" : "empty", empty: "Nothing to adjust. Automations you switch on suggest changes here.",
      body: `${pending.map((h) => `<div class="l-check" data-key="${esc(h.key)}"><span class="l-main" style="flex:1"><b>${esc(h.title || h.rec?.title || h.rule.name)}</b><small>${esc(h.rule.name)} · ${h.tier === 3 ? "Needs your yes: Gradify only drafts this" : "A suggestion"}</small></span><button class="l-mini" data-hit="yes">${h.tier === 3 ? "Review" : "Yes"}</button><button class="l-mini" data-hit="no">Dismiss</button></div>`).join("")}
        ${applied.length ? `<p class="sub">Done quietly just now: ${applied.map((h) => esc(h.summary)).join("; ")}. <a href="#/lifeprivacy">History</a></p>` : ""}`, actions: `<a class="l-mini" href="#/automations">Automations</a>` };
  },
  ask({ ans }) {
    return { icon: "search", title: "Ask or tell your LifeOS", body: `<form id="l-ask" class="l-capture"><input name="q" aria-label="Ask a question or give a command" placeholder="What's due this week? · plan my week · log 7h sleep · find my passport" value="${esc(ans)}">${voiceButton("l-ask-v")}<button class="l-mini" type="submit">Go</button></form><div id="l-ans" aria-live="polite"></div>`,
      foot: "Answered on this device from your records. Commands that change things show what they'll do; Gradify never sends, pays or deletes for you." };
  },
  scorecard({ enabled, records, now, brief, todayBlocks }) {
    return { icon: "layers", body: `<ul class="l-score">${enabled.map((id) => { const c = cardSummary(id, records, { now, capacity: brief.capacity, blocks: todayBlocks }); return `<li style="--hue:${hueOf(id)}"><a href="#/life/${id}"><span>${icon(domainOf(id).icon)} ${esc(domainOf(id).label)}</span>${statusHtml(c.status)}<small>${esc(c.metric)} ${esc(c.metricLabel)}</small></a></li>`; }).join("")}</ul>`,
      actions: `<a class="l-mini" href="#/lifeanalytics">Analytics</a>` };
  },
  goals({ records, now }) {
    const gi = goalIntelligence(records, { now });
    return { icon: "trophy", metric: gi.goals.length ? String(gi.goals.length) : null, metricLabel: "active goals", state: gi.goals.length ? "ready" : "empty", empty: "No goals yet. Try “create a goal to save £1,000 by June” in Ask.",
      body: `<ul class="l-list">${gi.goals.slice(0, 5).map(({ g, pct, f }) => `<li data-id="${esc(g.id)}"><a class="l-main" href="#/life/r/${esc(g.id)}"><b>${esc(g.title)}</b><small>${pct != null ? `${pct}%` : "No measure yet"}${f.onTrack === false ? " · behind" : f.onTrack ? " · on track" : ""}</small><span class="l-bar"><i style="width:${pct || 0}%"></i></span></a></li>`).join("")}</ul>
        ${gi.noActions.length ? `<p class="sub">${statusHtml("caution")} ${gi.noActions.length} goal${gi.noActions.length === 1 ? " has" : "s have"} no next step.</p>` : ""}` };
  },
  money({ records, now }) {
    const m = moneyOf(records, { now }), week = records.filter((r) => r.type === "bill" && r.status !== "done" && r.due && Date.parse(r.due) - now < 7 * DAY).reduce((a, r) => a + Number(r.amount || 0), 0);
    const any = m.spent || week || m.billsLeft || m.balance != null || m.monthlySubs;
    return { icon: "coins", metric: gbp(m.spent || 0), metricLabel: "spent this month", state: any ? "ready" : "empty", empty: "Add an account or import a bank statement to see this.",
      body: `<div class="l-stats"><div><b>${gbp(week)}</b><span>bills this week</span></div><div><b>${gbp(m.billsLeft)}</b><span>bills left this month</span></div><div><b>${gbp(m.monthlySubs)}</b><span>subscriptions a month</span></div>${m.endOfMonth != null ? `<div><b>${gbp(m.endOfMonth)}</b><span>end of month <span class="l-tag est">Estimate</span></span></div>` : ""}</div>
        ${m.unusual.length ? `<p class="sub">${statusHtml("caution")} Unusual: ${m.unusual.map((r) => `${esc(r.title)} ${gbp(r.amount)}`).join(", ")}</p>` : ""}${m.waste.length ? `<p class="sub">${statusHtml("info")} Not used lately: ${m.waste.map((r) => esc(r.title)).join(", ")}</p>` : ""}`, foot: "Private: never sent to an AI." };
  },
  habits({ habits }) {
    return { icon: "flame", state: habits.length ? "ready" : "empty", empty: "No habits yet. Add one in Habits.", body: habitRows(habits) };
  },
  inbox({ records }) {
    const n = records.filter((r) => r.status === "inbox" && !r.archived).length;
    return { icon: "upload", metric: String(n), metricLabel: n === 1 ? "thing to sort" : "things to sort", body: n ? `<p class="sub">Captured but not yet given a home.</p>` : `<p class="sub">Inbox zero.</p>`, actions: `<a class="l-mini" href="#/lifeinbox">Sort them</a>` };
  },
  trip({ trip, records, now }) {
    const days = Math.ceil((Date.parse(trip.start) - now) / DAY), list = trip.extra?.checklist || [], left = list.filter((c) => !c.done).length;
    const docs = records.filter((r) => r.type === "document" && r.expires && trip.end && Date.parse(r.expires) < Date.parse(trip.end) + 180 * DAY);
    return { icon: "route", metric: days <= 0 ? "Today" : `${days} day${days === 1 ? "" : "s"}`, metricLabel: `until ${trip.title}`,
      body: `<p class="sub">${esc(when(trip.start, { time: false }))}${trip.end ? ` to ${esc(when(trip.end, { time: false }))}` : ""}${trip.place ? ` · ${esc(trip.place)}` : ""}</p>${list.length ? `<p>${left ? `${left} of ${list.length} to pack` : "All packed"}</p>` : ""}${docs.length ? `<p class="sub">${statusHtml("critical")} ${docs.map((d) => esc(d.title)).join(", ")} expires within 6 months of the trip</p>` : ""}`,
      actions: `<a class="l-mini" href="#/life/r/${esc(trip.id)}">Trip</a>` };
  },
  balance({ bal }) {
    return { icon: "scales", title: "Reality check", state: bal.length ? "ready" : "empty", empty: "Say what matters to you in Balance to compare it with where your time goes.",
      body: `<div class="l-bal">${bal.map((b) => `<span>${esc(b.label)}</span><span class="l-bar" title="Stated ${b.stated}%, actual ${b.actual}%"><i style="width:${b.actual}%"></i><i class="stated" style="width:${b.stated}%"></i></span><span class="sub">${esc(b.word)}</span>`).join("")}</div>`,
      actions: `<a class="l-mini" href="#/balance">See it all</a>`, foot: "Filled bar: where your planned time went in the last 14 days. Outline: what you said matters." };
  },
};
function habitRows(habits) {
  return `<ul class="l-list">${habits.map((h) => { const k = (h.log || []).some((l) => l.done && localDay(l.at) === todayIso()), c = consistency(h); return `<li data-id="${esc(h.id)}"><button type="button" class="l-done" data-life="done" aria-pressed="${k}" aria-label="${esc(h.title)}">${k ? icon("check") : ""}</button><span class="l-main"><b>${esc(h.title)}</b><small>${c.due ? `${c.pct}% kept, last 14 days` : "New: tick it off when it's done"}${h.extra?.minimum ? ` · smallest version: ${esc(h.extra.minimum)}` : ""}</small></span></li>`; }).join("")}</ul>`;
}

/** one widget, safely: its own error state if it throws; its customise controls when editing */
function drawWidget(w, data, { editing, i, total }) {
  const meta = WIDGETS[w.id], link = LINKS[w.id];
  let spec;
  // the widget's own data source and timeframe, if it has them
  const scoped = w.area || w.days ? { ...data, records: widgetRecords(data.records, { area: w.area, days: w.days, now: data.now }) } : data;
  if (w.id === "radar" && (w.area || w.days)) scoped.rad = radar(scoped.records, { now: data.now, horizon: w.days || 14 }).slice(0, 12);
  if (w.id === "next" && w.area) { const rk = rank(scoped.records.filter((r) => r.kind === "actionable" && ["todo", "inbox"].includes(r.status) && r.type !== "habit"), { now: data.now }); scoped.brief = { ...data.brief, next: rk[0] ? { rec: rk[0].rec, why: rk[0].why?.length ? rk[0].why : ["the most pressing in this area"] } : null, daily3: rk.slice(0, 3).map((x) => x.rec) }; }
  try { spec = w.id === "deck" ? null : W[w.id](scoped); } catch (e) { console.warn("life widget", w.id, e); spec = { state: "error", error: "Couldn't draw this. Your records are fine: try reloading." }; }
  const tools = editing ? `<div class="lw-edit" role="toolbar" aria-label="${esc(meta.title)} controls">
      <span class="lw-grip" aria-hidden="true">⋮⋮</span>
      <button type="button" class="l-mini" data-w="up" ${i === 0 ? "disabled" : ""} aria-label="Move ${esc(meta.title)} up">↑</button><button type="button" class="l-mini" data-w="down" ${i === total - 1 ? "disabled" : ""} aria-label="Move ${esc(meta.title)} down">↓</button>
      ${meta.sizes.length > 1 ? `<button type="button" class="l-mini" data-w="size">${esc(w.size[0].toUpperCase() + w.size.slice(1))}</button>` : ""}
      <button type="button" class="l-mini" data-w="pin" aria-pressed="${w.pinned}">${w.pinned ? "Pinned" : "Pin"}</button><button type="button" class="l-mini" data-w="hide">Hide</button>
      ${(meta.filters || []).includes("area") ? `<select class="l-wsel" data-wf="area" aria-label="${esc(meta.title)}: which area"><option value="">All areas</option>${DOMAINS.filter((d) => data.enabled.includes(d.id)).map((d) => `<option value="${d.id}" ${w.area === d.id ? "selected" : ""}>${esc(d.label)}</option>`).join("")}</select>` : ""}
      ${(meta.filters || []).includes("days") ? `<select class="l-wsel" data-wf="days" aria-label="${esc(meta.title)}: how far ahead"><option value="">Default</option>${RANGES.map(([n, l]) => `<option value="${n}" ${w.days === n ? "selected" : ""}>${l}</option>`).join("")}</select>` : ""}</div>` : "";
  const collapse = `<button type="button" class="lw-fold" data-w="fold" aria-expanded="${!w.collapsed}" aria-label="${w.collapsed ? "Expand" : "Collapse"} ${esc(meta.title)}">${w.collapsed ? "▾" : "▴"}</button>`;
  if (w.id === "deck") return `<div class="lw-slot size-${w.size}${w.collapsed ? " folded" : ""}" data-wid="deck" ${editing ? 'draggable="true"' : ""}>${tools}<h2 class="lo-h">Your areas ${collapse}</h2>${w.collapsed ? "" : data.deckHtml}</div>`;
  const scope = [w.area ? domainOf(w.area)?.label : null, w.days ? `next ${w.days} days` : null].filter(Boolean).join(" · ");
  if (scope) spec.foot = `${spec.foot ? `${spec.foot} · ` : ""}Showing ${esc(scope)}`;
  const actions = `${spec.actions || ""}${link && !editing ? `<a class="l-mini lw-expand" href="${link}" aria-label="Open ${esc(meta.title)} in full">↗</a>` : ""}`;
  return `<div class="lw-slot size-${w.size}${w.collapsed ? " folded" : ""}" data-wid="${w.id}" ${editing ? 'draggable="true"' : ""}>${tools}${widget({ title: spec.title || meta.title, ...spec, body: w.collapsed ? "" : spec.body, foot: w.collapsed ? "" : spec.foot, actions: `${actions}${collapse}`, cls: `w-${w.id}` })}</div>`;
}

const skeleton = () => `<section class="lifeos-page life-page" aria-busy="true"><div class="life-grid"><div class="life-col">${[1, 2, 3].map(() => widget({ title: " ", state: "loading" })).join("")}</div><div class="life-col">${[1, 2].map(() => widget({ title: " ", state: "loading" })).join("")}</div></div></section>`;

export async function renderDashboard({ view, ctx, captureBar, wireCapture, planWeek, lighten }) {
  if (!view.querySelector(".life-page")) view.innerHTML = skeleton(); // loading state first, while the plan is read
  const s = ctx.settings(), now = new Date(), records = ctx.records(), bl = await ctx.blocks(14, 14);
  if (ctx.current && !ctx.current()) return; // the learner moved on while the plan was read: no automations, no drawing
  const todayBlocks = bl.filter((b) => b.day === dayKey(now));
  const free = freeMinutes(dayKey(now), bl, ctx.prefs(), { now });
  const latest = (type) => records.filter((r) => r.type === type).sort((a, b) => b.created - a.created)[0];
  const sleep = latest("sleep"), mood = records.find((r) => r.type === "mood" && localDay(r.created) === todayIso() && !r.extra?.metric);
  const season = currentSeason(records, now), mode = MODES[s.mode] || MODES.normal;
  const cash = records.filter((r) => r.type === "account" && r.amount != null).reduce((a, r) => a + r.amount, 0) || null;
  const { applied, pending } = runRules(ctx, { energy: mood?.value });
  const recs = ctx.records();
  const brief = briefing({ records: recs, blocks: todayBlocks, now, freeMins: free, sleepHours: sleep && (now - sleep.created) < 1.5 * DAY ? sleep.value : null, energy: mood?.value ?? null, cash, season: season.label });
  brief.collisions.push(...travelClashes(recs.filter((r) => r.start && Date.parse(r.start) > +now - DAY && Date.parse(r.start) < +now + 7 * DAY)));
  const rad = radar(recs, { now, horizon: 14 }).slice(0, 8);
  const enabled = ctx.enabled();
  const urgent = [...new Set(rad.filter((x) => x.status === "critical").map((x) => x.domain))];
  const order = arrange(enabled, { season, mode, urgent }), dash = s.dashboard;
  const deckOrder = dash?.order ? [...new Set([...urgent, ...dash.order.filter((d) => enabled.includes(d) && !order.quiet.has(d)), ...order.order])] : order.order;
  const habits = recs.filter((r) => r.type === "habit" && !r.archived);
  const bal = balance({ stated: s.stated, minutes: minutesByDomain(bl.filter((b) => b.day >= dayKey(now - 14 * DAY) && b.day <= dayKey(now)), recs) }).filter((x) => x.stated || x.actual).slice(0, 4);
  const trip = recs.filter((r) => r.type === "trip" && r.start && Date.parse(r.start) > now - DAY && Date.parse(r.start) - now < 30 * DAY && !r.archived).sort((a, b) => a.start.localeCompare(b.start))[0];

  const card = (id, i) => {
    const d = domainOf(id), c = cardSummary(id, recs, { now, capacity: brief.capacity, blocks: todayBlocks });
    return `<li class="lc panel glass lw${order.quiet.has(id) ? " quiet" : ""}" style="--hue:${hueOf(id)};--n:${i}" data-domain="${id}">
      <button type="button" class="lc-spine" data-spine="${id}" aria-label="${esc(d.label)}: ${esc(c.metric)} ${esc(c.metricLabel)}"><h3>${icon(d.icon)}${esc(d.label)}</h3>${statusHtml(c.status)}</button>
      <div class="lw-metric">${esc(c.metric)}<small>${esc(c.metricLabel)}</small></div>
      ${c.next.length ? listHtml(c.next, { actions: false }) : `<p class="lw-empty">${esc(d.blurb)}</p>`}
      <div class="lw-acts"><a class="l-mini" href="#/life/${id}">Open</a><button type="button" class="l-mini" data-life="add" data-domain="${id}">+ Add</button></div>
      ${c.impact ? `<div class="lw-foot lc-impact">${esc(c.impact)}</div>` : ""}
    </li>`;
  };
  const deckHtml = `<ul class="life-deck" aria-label="Areas of your life">${deckOrder.map(card).join("")}</ul><p class="sub"><a href="#/lifesetup/areas">Add or remove areas</a> · <a href="#/lifeprivacy">Privacy for each area</a></p>`;

  const layout = normaliseLayout(s.layout || dash?.layout, s.preset || "balanced");
  const shown = visibleWidgets(layout, { situations: { trip: Boolean(trip) } });
  const editing = view.dataset.editing === "1";
  const data = { now, s, free, brief, rad, mood, habits, applied, pending, ans: view.dataset.ask || "", enabled, records: recs, todayBlocks, bal, trip, deckHtml };
  // two columns on a wide screen: the briefing and execution zones left, the rest right; the deck spans
  const left = new Set(["today", "briefing", "next", "nextup", "plan"]);
  const draw = (list) => list.map((w, i) => drawWidget(w, data, { editing, i, total: list.length })).join(""); // arrows within the column
  const deckW = shown.find((w) => w.id === "deck"), rest = shown.filter((w) => w.id !== "deck");
  const colA = rest.filter((w) => left.has(w.id) || w.pinned), colB = rest.filter((w) => !colA.includes(w));
  const hidden = layout.filter((w) => w.hidden);

  view.innerHTML = `<section class="lifeos-page life-page" data-density="${esc(s.a11y?.density || dash?.density || "compact")}">
    ${pageHead({ kicker: now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }), kickerIcon: "home", title: s.prefs?.name ? `Hey, ${s.prefs.name}` : "Your life today",
      sub: `<span class="l-season">${icon("leaf")} ${esc(season.label)}${season.rec?.end ? ` until ${esc(when(season.rec.end, { time: false }))}` : ""} · ${esc(mode.label)} mode <a class="l-mini" href="#/seasons">Change</a></span>`,
      actions: `<button class="btn btn-ghost lg btn-sm" type="button" id="l-edit" aria-pressed="${editing}"><span>${editing ? "Done" : "Customise"}</span></button><a class="btn btn-ghost lg btn-sm" href="#/focus"><span>${icon("clock")} Focus</span></a><button class="btn btn-light lg btn-sm" type="button" id="l-plan"><span>Plan my week</span></button>` })}
    ${lockedBanner(ctx)}
    ${captureBar()}
    ${editing ? `<div class="panel glass lw l-custom">${`<div class="lw-head"><h3>Layout</h3></div><div class="l-chips" role="group" aria-label="Presets">${Object.entries(PRESETS).map(([k, p]) => `<button type="button" class="l-mini" data-preset="${k}" aria-pressed="${(s.preset || "balanced") === k && !s.layout}" title="${esc(p.about)}">${esc(p.label)}</button>`).join("")}</div>
      <p class="sub">Drag a widget, or use ↑ ↓, to reorder. Hiding a widget never deletes anything.</p>
      ${hidden.length ? `<h4 class="kicker">Hidden</h4><div class="l-chips">${hidden.map((w) => `<button type="button" class="l-mini" data-show="${w.id}" title="${esc(WIDGETS[w.id].about)}">+ ${esc(WIDGETS[w.id].title)}</button>`).join("")}</div>` : ""}`}</div>` : ""}
    ${order.note ? `<p class="sub">${esc(order.note)}</p>` : ""}
    <div class="life-grid l-dash${editing ? " editing" : ""}"><div class="life-col">${draw(colA)}</div><div class="life-col">${draw(colB)}</div></div>
    ${deckW ? draw([deckW]) : ""}
  </section>`;
  wireCapture(view, ctx);
  wireLife(view, ctx);
  wireLocked(view, ctx);
  wireVoice(view, "#l-ask-v", view.querySelector("#l-ask input"));
  wireWidgets({ view, ctx, layout, pending, free, planWeek, lighten });
  if (s.weather && s.connectors?.weather !== false) weather(() => ctx.settings().weather && ctx.settings().connectors?.weather !== false).then((x) => { const el = view.querySelector("#l-wx"); if (el) el.innerHTML = `${esc(WX(x.code))}, ${x.t}° · high ${x.hi}°, low ${x.lo}°${x.rain >= 40 ? ` · ${x.rain}% chance of rain: take a coat` : ""}`; }).catch(() => { const el = view.querySelector("#l-wx"); if (el) el.textContent = "Weather unavailable (location off, or offline)."; });
}

function wireWidgets({ view, ctx, layout, pending, free, planWeek, lighten }) {
  const save = (next, { undoable = false } = {}) => {
    const prev = ctx.settings().layout;
    ctx.saveSettings({ layout: next }); haptic("select");
    if (undoable) ctx.say("Layout changed.", { undo: () => { ctx.saveSettings({ layout: prev }); ctx.rerender(); } });
    ctx.rerender();
  };
  view.querySelector("#l-edit").addEventListener("click", () => { view.dataset.editing = view.dataset.editing === "1" ? "" : "1"; haptic("tap"); ctx.rerender(); });
  view.querySelector("#l-wx-on")?.addEventListener("click", () => { ctx.saveSettings({ weather: true, connectors: { ...(ctx.settings().connectors || {}), weather: true } }); ctx.rerender(); });
  view.querySelectorAll("[data-preset]").forEach((b) => b.addEventListener("click", () => { const prev = { layout: ctx.settings().layout, preset: ctx.settings().preset }; ctx.saveSettings({ preset: b.dataset.preset, layout: null }); haptic("success"); ctx.say(`${PRESETS[b.dataset.preset].label} layout.`, { undo: () => { ctx.saveSettings(prev); ctx.rerender(); } }); ctx.rerender(); }));
  view.querySelectorAll("[data-show]").forEach((b) => b.addEventListener("click", () => save(patchWidget(layout, b.dataset.show, { hidden: false }))));
  view.querySelectorAll("[data-wf]").forEach((sel) => sel.addEventListener("change", () => save(filterWidget(layout, sel.closest("[data-wid]").dataset.wid, { [sel.dataset.wf]: sel.value }))));
  view.querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", (e) => {
    e.preventDefault(); const id = b.closest("[data-wid]").dataset.wid, w = layout.find((x) => x.id === id);
    const op = b.dataset.w;
    // past the next widget you can see (hidden ones in between don't count), within the same column
    // within the column it's drawn in, past the next widget you can see there
    if (op === "up" || op === "down") { const col = b.closest(".life-col"), vis = [...(col || view).querySelectorAll(".lw-slot")].map((x) => x.dataset.wid).filter((x) => x !== "deck"), at = vis.indexOf(id), other = vis[at + (op === "up" ? -1 : 1)]; if (id === "deck" || !other) return; const rest = layout.filter((x) => x.id !== id), j = rest.findIndex((x) => x.id === other); save(moveWidget(layout, id, op === "up" ? j : j + 1)); }
    else if (op === "size") save(cycleSize(layout, id));
    else if (op === "pin") save(patchWidget(layout, id, { pinned: !w.pinned }));
    else if (op === "hide") save(patchWidget(layout, id, { hidden: true }), { undoable: true });
    else if (op === "fold") save(patchWidget(layout, id, { collapsed: !w.collapsed }));
  }));
  // drag and drop (pointer devices); keyboard and touch use ↑ ↓
  let dragging = null;
  view.querySelectorAll(".l-dash [draggable], .lw-slot[draggable]").forEach((el) => {
    el.addEventListener("dragstart", (e) => { dragging = el.dataset.wid; el.classList.add("dragging"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", dragging); });
    el.addEventListener("dragend", () => { el.classList.remove("dragging"); dragging = null; });
    el.addEventListener("dragover", (e) => { if (dragging && dragging !== el.dataset.wid) { e.preventDefault(); el.classList.add("drop"); } });
    el.addEventListener("dragleave", () => el.classList.remove("drop"));
    el.addEventListener("drop", (e) => { e.preventDefault(); el.classList.remove("drop"); if (dragging && dragging !== el.dataset.wid) save(moveWidget(layout, dragging, el.dataset.wid)); });
  });
  // the deck on a phone: tapping a card's header brings it to the top of the pile
  view.querySelector(".life-deck")?.addEventListener("click", (e) => {
    const sp = e.target.closest("[data-spine]"); if (!sp) return;
    const li = sp.closest(".lc"); haptic("select");
    if (matchMedia("(max-width: 700px)").matches) { view.querySelectorAll(".lc.open").forEach((x) => x !== li && x.classList.remove("open")); li.classList.toggle("open"); li.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); }
    else location.hash = `#/life/${sp.dataset.spine}`;
  });
  view.querySelectorAll("[data-energy]").forEach((b) => b.addEventListener("click", () => {
    const v = Number(b.dataset.energy), mood = ctx.records().find((r) => r.type === "mood" && localDay(r.created) === todayIso() && !r.extra?.metric);
    try { if (mood) ctx.repo.save({ ...mood, value: v }); else ctx.repo.save({ type: "mood", domain: "health", title: "Energy", value: v, private: true }); } catch (x) { ctx.say(x.message); return; }
    haptic("select"); ctx.rerender();
  }));
  view.querySelector("#l-plan").addEventListener("click", () => planWeek(ctx));
  view.querySelector("#l-ask")?.addEventListener("submit", (e) => { e.preventDefault(); command(ctx, e.target.q.value, view.querySelector("#l-ans"), { free, planWeek }); });
  view.querySelectorAll("[data-hit]").forEach((b) => b.addEventListener("click", async () => {
    const key = b.closest("[data-key]").dataset.key, h = pending.find((x) => x.key === key);
    if (b.dataset.hit === "no") { ctx.addFired([key]); ctx.rerender(); return; }
    const pl = planHit(h);
    if (pl.needsConfirm) {
      openModal({ title: "Gradify won't do this on its own", body: `<p class="gx-confirm">“${esc(h.rule.name)}” would ${esc(ACTIONS[h.action]?.label.toLowerCase() || "act")}. Sending messages, moving money and deleting records are always yours to do.${h.action === "message" ? " Gradify can open a draft in your email app for you to check and send, or" : " Gradify can"} make you a task to do it yourself.</p>`, actions: [{ label: "Not now", value: false }, ...(h.action === "message" || pl.draft ? [{ label: "Open a draft", run: () => { const d = draftMessage({ to: h.rec?.title || "", about: h.title || h.rule.name, from: ctx.settings().prefs?.name || "" }); ctx.addFired([key]); location.href = d.href; } }] : []), { label: "Make me a task", primary: true, run: () => { ctx.repo.save({ type: "task", domain: h.rec?.domain || "time", title: h.title || h.rec?.title || h.rule.name, links: h.rec?.id ? [{ to: h.rec.id, rel: "about" }] : [], source: "rule" }, { who: "suggestion" }); ctx.addFired([key]); ctx.rerender(); } }] });
      return;
    }
    try { for (const sv of pl.saves || []) ctx.repo.save(sv, { who: "suggestion", what: h.rule.name }); } catch (x) { ctx.say(x.message); return; }
    // still on offer if the plan couldn't be changed (nothing scheduled), so it can be tried again
    if (pl.schedule?.length) { const res = await ctx.schedule(pl.schedule); if (!res.made.length) return; }
    if (pl.lighten) await lighten(ctx);
    for (const n of pl.notices || []) notifyLife({ key: n.key || `life-rule-${key}`, kind: "deadline", cat: "info", title: n.title || h.rule.name, body: n.body || "", href: n.href || "app.html#/life" });
    ctx.addFired([key]); haptic("success");
    if (pl.review) location.hash = "#/lifereview"; else ctx.rerender();
  }));
}

/** the Ask box: a question is answered; a command says what it will do, and does it (consequential ones are confirmed) */
let asked = 0;
export async function command(ctx, text, out, { free = 0, planWeek } = {}) {
  const it = interpret(text, { now: new Date() }); if (!it || !out) return;
  // only the latest question writes its answer (an older one finishing later mustn't replace it)
  const mine = ++asked;
  const show = (html) => { if (mine === asked && out.isConnected) out.innerHTML = html; };
  const save = (r, what) => { try { return ctx.repo.save(r, { what }); } catch (x) { ctx.say(x.message); return null; } };
  // a command that writes into an area holding special category data asks first, as capture does
  const area = it.record?.domain || it.parsed?.domain;
  if (area && domainOf(area)?.sensitive && !ctx.perms()[area]?.on) {
    const { consent } = await import("./life-tools.js");
    if (!(await consent(ctx, area))) { show(`<p class="sub">Nothing saved: ${esc(domainOf(area).label)} is off.</p>`); return; }
    const p = ctx.settings().perms || {}; ctx.saveSettings({ perms: { ...p, [area]: { ai: false, share: false, ...(p[area] || {}), on: true } } });
  }
  switch (it.intent) {
    case "plan": show(`<p>${esc(it.say)}</p>`); return planWeek(ctx);
    case "focus": { const hit = it.target ? search(it.target, ctx.records(), { kind: "tasks" }).items[0] : null; location.hash = hit ? `#/focus/${hit.id}` : "#/focus"; return; }
    case "log": { const r = save(it.record, "logged"); if (r) { haptic("success"); show(`<p>${esc(it.say)} <a href="#/life/r/${esc(r.id)}">Open</a></p>`); ctx.say(it.say, { undo: () => { ctx.repo.remove(r.id); ctx.rerender(); } }); } return; }
    case "remind": { const p = it.parsed; const r = save({ title: p?.title || it.capture, domain: p?.domain || "time", type: "task", due: p?.due || p?.anchor || null, extra: { remindAt: p?.anchor || new Date(Date.now() + 36e5).toISOString() } }, "reminder"); if (r) { haptic("success"); show(`<p>${esc(it.say)} It'll be in your notifications.</p>`); } return; }
    case "schedule": { const r = save({ ...it.record, domain: it.record.domain || "time", status: "todo" }, "to schedule"); if (r) { show(`<p>${esc(it.say)}</p>`); await ctx.schedule([r]); ctx.rerender(); } return; }
    case "goal": { const r = save(it.record, "goal"); if (r) { haptic("success"); show(`<p>${esc(it.say)} <a href="#/life/r/${esc(r.id)}">Open the goal</a></p>`); } return; }
    case "checklist": { const r = save(it.record, "checklist"); if (r) location.hash = `#/life/r/${r.id}`; return; }
    case "shopping": {
      const items = ingredientsFor(ctx.records(), { now: new Date() });
      if (!items.length) { show(`<p class="sub">No meals with recipes planned this week. Add meals linked to recipes (a line per ingredient) and try again.</p>`); return; }
      const made = items.map((t) => save({ type: "shopping", domain: "home", title: t }, "from meals")).filter(Boolean);
      haptic("success"); show(`<p>Added ${made.length} to your shopping list: ${made.map((r) => esc(r.title)).join(", ")}.</p>`);
      ctx.say(`Added ${made.length} to the shopping list.`, { undo: () => { made.forEach((r) => ctx.repo.remove(r.id)); ctx.rerender(); } }); return;
    }
    case "prepare": {
      const list = prepare(ctx.records(), { now: new Date(), target: it.target });
      show(list.length ? `<p>${esc(it.say)}</p><ul class="l-list">${list.map((p) => `<li><a class="l-main" href="#/life/r/${esc(p.rec.id)}"><b>${esc(p.rec.title)}</b><small>${esc(when(p.rec.start || p.rec.due))}${p.needs.length ? ` · first: ${p.needs.map((n) => esc(n.title)).join(", ")}` : ""}${p.docs.length ? ` · bring: ${p.docs.map((n) => esc(n.title)).join(", ")}` : ""}${p.checklist.length ? ` · ${p.checklist.length} to tick` : ""}</small></a></li>`).join("")}</ul>` : `<p class="sub">Nothing dated for ${esc(it.target)}.</p>`);
      return;
    }
    case "draft": {
      const d = draftMessage({ to: it.to, about: it.about, from: ctx.settings().prefs?.name || "" });
      openModal({ title: `A draft to ${it.to}`, body: `<p class="gx-confirm">${esc(it.say)} It opens in your email app; nothing is sent until you press send there.</p><p><b>${esc(d.subject)}</b></p><pre class="l-draft">${esc(d.body)}</pre>`, actions: [{ label: "Cancel", value: false }, { label: "Open in my email app", primary: true, run: () => { location.href = d.href; } }] });
      return;
    }
    case "search": { const r = search(it.q, ctx.records()); show(r.items.length ? listHtml(r.items.slice(0, 8), { showDomain: true }) + `<p class="sub"><a href="#/lifesearch?q=${encodeURIComponent(it.q)}">All ${r.items.length} results</a></p>` : `<p class="sub">Nothing matches “${esc(it.q)}”.</p>`); return; }
    case "capture": { const { saveCapture } = await import("./life-views.js"); const r = saveCapture(ctx, it.capture); if (r) { haptic("success"); show(`<p>Added “${esc(r.main.title)}” to ${esc(domainOf(r.main.domain).label)}.</p>`); } return; }
    default: {
      const a = ask(it.q, ctx.records(), { now: new Date(), freeToday: free, freeTomorrow: await ctx.freeOn(1) });
      show(a ? `<p>${esc(a.answer)}</p>${listHtml(a.items.filter(Boolean).slice(0, 8), { showDomain: true })}` : `<p class="sub">Try a question (“bills over £50”, “what can I do in 20 minutes?”) or a command (“plan my week”, “log 7h sleep”, “remind me to call mum at 6pm”, “draft an email to Sue about Friday”).</p>`);
    }
  }
}

