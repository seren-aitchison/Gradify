// Gradify Life: the LifeOS inside the study app (docs/product/LIFEOS.md). Routes, all drawn into the app's #view:
//
//   #/life                 the dashboard: daily briefing, next best action, radar, pulse, proposals and the area deck
//                          (a grid of cards; on a phone, a stack of cards, one per area of life)
//   #/life/<area>          one area: its records, what it needs, and its own tools (habits grid, stock, people…)
//   #/life/r/<id>          one record: edit (saved as you type), connected records, history, checklist
//   #/lifeinbox            Life inbox zero: everything captured but not yet organised, and pasted emails
//   #/lifesetup/<step>     the seven-step onboarding; every step can be skipped
// The rest (review, focus, timeline, graph, journal, decisions, future, seasons, vault, automations, balance,
// lifeprivacy) are in kit/app/life-more.js. Everything reads and writes kit/life/ through lifeContext().
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { openModal } from "../ui/overlay.js";
import { DOMAINS, TYPES, domainOf, typeOf } from "../life/domains.js";
import { neighbourhood, link, unlink, RELS, filter } from "../life/model.js";
import { parseCapture, describeCapture } from "../life/capture.js";
import { briefing, radar, cardSummary, consistency, forecast, progressOf, nextBirthday, balance, localDay } from "../life/intel.js";
import { STEPS, CONNECTIONS, BASELINE, RESET, areasFrom, buildDashboard, linesFrom, BASIC, rulesFrom, layoutFrom, commitmentsFrom } from "../life/onboarding.js";
import { parseIcs, parseVcf, parseCsv, fromBankCsv, fromTaskCsv, fromHealthCsv, fromEmail, classify, dedupe } from "../life/ingest.js";
import { dayKey, rank } from "../life/schedule.js";
import { lifeContext, lifeStyles, widget, listHtml, recordForm, readForm, wireLife, when, gbp, hueOf, statusHtml, flagsHtml, pageHead, metaOf } from "./life-ui.js";
import { renderMore, MORE_ROUTES } from "./life-more.js";
import { areaDepth, wireAreaDepth } from "./life-tools.js";
import { TOOL_ROUTES, renderTool, setVoiceAllowed, voiceButton, wireVoice, consent, recordExtras, wireRecordExtras, applyA11y, refreshNotices, bioCheck } from "./life-tools.js";

const DAY = 864e5;
const todayIso = () => new Date().toISOString().slice(0, 10);

// ---------- capture: one line from anywhere ----------
/** save a captured line: the thing itself, and any prerequisites linked to it with their cutoffs */
export function saveCapture(ctx, text, { status, domain } = {}) {
  const p = parseCapture(text, { now: new Date() }); if (!p) return null;
  // nothing switches on a sensitive area without its consent: such a capture waits in the inbox instead
  const needsYes = (d) => domainOf(d)?.sensitive && !ctx.perms()[d]?.on && !ctx.settings().consent?.[d];
  if (!domain && (needsYes(p.domain) || p.prerequisites.some((x) => needsYes(x.domain || p.domain)))) { domain = "time"; status = status || "inbox"; }
  // a fallback task keeps the named date as its deadline (an appointment's start becomes the task's due)
  if (domain) { p.domain = domain; if (!p.due && p.start) p.due = p.start; p.start = null; p.type = "task"; p.prerequisites = p.prerequisites.map((x) => ({ ...x, domain })); }
  const vague = p.domain === "time" && !p.anchor && !p.amount && p.type === "task";
  const main = ctx.repo.save({ title: p.title, domain: p.domain, type: p.type, due: p.due, start: p.start, mins: p.mins, place: p.place || null, ...(p.currency && p.currency !== "GBP" ? { extra: { currency: p.currency } } : {}), amount: p.amount, recur: p.recur, tags: p.tags, status: status || (vague ? "inbox" : "todo"), source: "capture", notes: p.raw !== p.title ? p.raw : "" });
  const pre = p.prerequisites.map((x) => ctx.repo.save({ title: x.title, domain: x.domain || main.domain, type: "errand", mins: x.mins, cutoff: x.cutoff, due: x.cutoff, place: x.place, source: "capture", links: [{ to: main.id, rel: "prerequisite_for" }], extra: { leadHours: x.leadHours } }));
  // capturing into an area that's off switches it on: nothing captured should disappear from view
  const doms = [...new Set([main, ...pre].map((r) => r.domain))].filter((d) => !ctx.perms()[d]?.on);
  if (doms.length && doms.every((d) => !needsYes(d))) { const perms = ctx.settings().perms || {}; ctx.saveSettings({ perms: { ...perms, ...Object.fromEntries(doms.map((d) => [d, { ai: !domainOf(d).sensitive, share: false, ...(perms[d] || {}), on: true }])) } }); }
  return { p, main, pre, turnedOn: doms };
}
function captureBar(id = "lc") {
  return `<form class="l-cap" id="${id}" autocomplete="off"><div class="l-capture"><input name="q" aria-label="Capture anything" placeholder="Capture anything: “birthday card for Sue, Friday 2pm”, “pay rent £650 on the 1st”" maxlength="500">${voiceButton(`${id}-v`)}<button class="btn btn-light btn-sm lg" type="submit"><span>Add</span></button></div><p class="l-preview" aria-live="polite"></p></form>`;
}
function wireCapture(root, ctx, sel = ".l-cap") {
  const f = root.querySelector(sel); if (!f) return;
  const inp = f.querySelector("input"), pv = f.querySelector(".l-preview");
  wireVoice(f, `#${f.id}-v`, inp);
  inp.addEventListener("input", () => { const p = parseCapture(inp.value, { now: new Date() }); pv.textContent = p ? `${domainOf(p.domain)?.label} · ${typeOf(p.type).label} · ${describeCapture(p)}` : ""; });
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    // an area with special category data (health, money, people) needs a yes before anything lands in it
    const p0 = parseCapture(inp.value, { now: new Date() }); if (!p0) return;
    let r;
    try {
      if (domainOf(p0.domain)?.sensitive && !ctx.perms()[p0.domain]?.on && !(await consent(ctx, p0.domain))) r = saveCapture(ctx, inp.value, { status: "inbox", domain: "time" });
      else r = saveCapture(ctx, inp.value);
    } catch (x) { ctx.say(x.message); return; }
    if (!r) return;
    haptic("success"); inp.value = ""; pv.textContent = "";
    const work = [...r.pre, ...(r.main.kind === "actionable" ? [r.main] : [])];
    ctx.say(`${r.main.status === "inbox" ? "In your Life inbox" : `Added to ${domainOf(r.main.domain).label}`}: “${r.main.title}”${r.pre.length ? ` and ${r.pre.length} thing${r.pre.length === 1 ? "" : "s"} to do before it` : ""}.${r.turnedOn.length ? ` ${r.turnedOn.map((d) => domainOf(d).label).join(", ")} switched on.` : ""}`,
      { undo: () => { for (const x of [r.main, ...r.pre]) ctx.repo.remove(x.id); ctx.rerender(); }, ...(work.length ? { action: { label: "Schedule", run: () => ctx.schedule(work).then(ctx.rerender) } } : {}) });
    ctx.rerender();
  });
}

// ---------- the dashboard (drawn from the widget registry in kit/app/life-dash.js) ----------
async function renderDashboard({ view, ctx }) {
  const s = ctx.settings();
  if (!s.setup) {
    view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Gradify Life", title: "Your life, organised", sub: "Gradify already plans your studying. Life brings in the rest (time, health, money, people, home, travel and goals) so one plan knows about all of it, and nothing has to be tracked twice." })}
      <div class="life-grid"><div class="life-col">${widget({ icon: "sparkles", title: "Set up your LifeOS", body: `<p class="sub">Seven short steps, all optional. Start with what matters and let it grow around you.</p>`, actions: `<a class="btn btn-light lg btn-sm" href="#/lifesetup/you"><span>Set up Life</span></a><button class="btn btn-ghost lg btn-sm" type="button" id="l-basic"><span>Start with the basics</span></button>` })}</div>
      <div class="life-col">${widget({ icon: "shield", title: "Private by default", body: `<p class="sub">Health, money and people start private: never shared, never sent to an AI. Everything is yours to export or delete, area by area.</p>` })}</div></div></section>`;
    view.querySelector("#l-basic").addEventListener("click", () => { ctx.saveSettings({ setup: true, perms: Object.fromEntries(BASIC.map((d) => [d, { on: true, ai: true }])) }); haptic("success"); ctx.rerender(); });
    return;
  }
  const { renderDashboard: draw } = await import("./life-dash.js");
  return draw({ view, ctx, captureBar, wireCapture, planWeek, lighten });
}

/** "Plan my week": the best few open items into free time, shown first as one card to approve */
async function planWeek(ctx) {
  const open = ctx.records().filter((r) => r.kind === "actionable" && ["todo", "inbox"].includes(r.status) && r.type !== "habit");
  if (!open.length) { ctx.say("Nothing open to plan. Capture something first."); return; }
  const picks = rank(open, { now: new Date() }).slice(0, 8).map((x) => x.rec);
  openModal({ title: `Plan ${picks.length} into this week?`, body: `<p class="gx-confirm">Gradify finds free time around your lectures, study blocks and calendar, before each one is needed. You can move or remove any block in Smart Plan, and Undo takes them all back.</p><ul class="l-list">${picks.map((r) => `<li><span class="l-main"><b>${esc(r.title)}</b><small>${esc(domainOf(r.domain).label)} · ${esc(metaOf(r))}</small></span></li>`).join("")}</ul>`,
    actions: [{ label: "Cancel", value: false }, { label: "Plan them", primary: true, run: () => { ctx.schedule(picks).then(ctx.rerender); } }] });
}
/** a lighter day: today's heavy Life blocks move to tomorrow's free time (one Undo puts them back) */
async function lighten(ctx) {
  const heavy = ctx.records().filter((r) => r.status === "scheduled" && r.load === "high" && r.extra?.block?.day === dayKey(new Date()));
  let moved = 0, stuck = 0;
  for (const r of heavy) {
    // the record lets go of its block only once the block is gone
    if (r.extra.blockId && !(await ctx.store.deleteBlock(r.extra.blockId).then(() => true, () => false))) { stuck++; continue; }
    // still there, still planned on that block? (it may have been finished or deleted meanwhile)
    const cur = ctx.repo.get(r.id); if (!cur || cur.status !== "scheduled" || cur.extra?.blockId !== r.extra.blockId) continue;
    ctx.repo.save({ ...cur, status: "todo", extra: { ...cur.extra, blockId: null, block: null } }, { who: "suggestion", what: "moved off a low-energy day" }); moved++;
  }
  ctx.say(moved ? `Took ${moved} heavy block${moved === 1 ? "" : "s"} off today. Schedule them again when you're ready.${stuck ? ` ${stuck} couldn't be removed: try again.` : ""}` : stuck ? "Couldn't change your plan just now. Try again." : "Today has nothing heavy to move.");
}

// ---------- one area ----------
function areaTools(id, recs, now) {
  const kpi = (items) => `<div class="l-kpi">${items.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>`;
  if (id === "finance") {
    const dueWeek = recs.filter((r) => r.type === "bill" && r.status !== "done" && r.due && Date.parse(r.due) - now < 7 * DAY).reduce((a, r) => a + (r.amount || 0), 0);
    const subs = recs.filter((r) => r.type === "subscription");
    const monthly = subs.reduce((a, r) => a + (r.recur === "yearly" ? (r.amount || 0) / 12 : r.recur === "weekly" ? (r.amount || 0) * 4.33 : r.amount || 0), 0);
    const ms = new Date(now); ms.setDate(1); ms.setHours(0, 0, 0, 0);
    const spent = recs.filter((r) => r.type === "transaction" && r.created >= +ms).reduce((a, r) => a + (r.amount || 0), 0);
    return widget({ icon: "coins", title: "Money at a glance", body: kpi([[gbp(dueWeek), "bills due this week"], [gbp(Math.round(monthly * 100) / 100), `${subs.length} subscriptions a month`], [gbp(Math.round(spent * 100) / 100), "spent this month"]])
     ,
      foot: "From what you've added or imported. Gradify never moves money.", actions: `<a class="l-mini" href="#/lifesetup/import">Import a bank statement</a>` });
  }
  if (id === "habits") {
    const hs = recs.filter((r) => r.type === "habit");
    return widget({ icon: "flame", title: "Last 14 days", state: hs.length ? "ready" : "empty", empty: "Add a habit with the smallest version that still counts: “one page”, “five minutes”.", body: hs.map((h) => { const c = consistency(h, { now }); const days = [...Array(14)].map((_, i) => { const k = (() => { const d = new Date(now); d.setDate(d.getDate() - (13 - i)); return localDay(d); })(); return `<i class="${(h.log || []).some((l) => l.done && localDay(l.at) === k) ? "on" : ""}" title="${k}"></i>`; }).join(""); return `<p><b>${esc(h.title)}</b> <span class="sub">${c.pct}% (${c.kept} of ${c.due} days)</span></p><div class="l-hgrid" aria-label="${esc(h.title)}: kept ${c.kept} of ${c.due} days">${days}</div>`; }).join(""), foot: "Consistency, not streaks: one missed day doesn't undo the rest." });
  }
  if (id === "health") {
    const sl = recs.filter((r) => r.type === "sleep").sort((a, b) => a.created - b.created).slice(-14);
    const path = sl.length > 1 ? sl.map((r, i) => `${i ? "L" : "M"}${Math.round((i / (sl.length - 1)) * 300)},${Math.round(48 - (Math.min(10, r.value || 0) / 10) * 44)}`).join(" ") : "";
    return widget({ icon: "heartbeat", title: "Sleep", state: sl.length ? "ready" : "empty", empty: "Log sleep (or import it) and Gradify plans hard work for your better days.", metric: sl.length ? `${(sl.reduce((a, r) => a + (r.value || 0), 0) / sl.length).toFixed(1)}h` : null, metricLabel: `average, last ${sl.length} nights`, body: path ? `<svg class="l-spark" viewBox="0 0 300 48" preserveAspectRatio="none" aria-hidden="true"><path d="${path}"/></svg>` : "", actions: `<button class="l-mini" data-life="add" data-domain="health" data-type="sleep">Log sleep</button><button class="l-mini" data-life="add" data-domain="health" data-type="workout">Log a workout</button>`, foot: "Private. Never shared, never sent to an AI." });
  }
  if (id === "relationships") {
    const ppl = recs.filter((r) => r.type === "person");
    return widget({ icon: "people", title: "People", state: ppl.length ? "ready" : "empty", empty: "Add the people you want to keep close: birthdays, how often you'd like to be in touch, gift ideas.", body: `<ul class="l-list">${ppl.map((p) => { const b = nextBirthday(p.birthday, now), last = p.extra?.lastContact, overdue = p.every && (!last || (now - Date.parse(last)) / DAY > p.every); return `<li data-id="${esc(p.id)}"><span class="l-st ${overdue ? "caution" : "ok"}"></span><a class="l-main" href="#/life/r/${esc(p.id)}"><b>${esc(p.title)}</b><small>${[b ? `Birthday ${when(b.toISOString(), { time: false })}` : "", last ? `in touch ${when(last, { time: false })}` : "", p.every ? `every ${p.every} days` : ""].filter(Boolean).map(esc).join(" · ")}</small></a><button class="l-mini" data-life="contact">In touch today</button></li>`; }).join("")}</ul>`, foot: "Your reminders, your rules. No scores, no rankings." });
  }
  if (id === "home") {
    const items = recs.filter((r) => r.type === "item");
    return widget({ icon: "home", title: "Supplies and items", state: items.length ? "ready" : "empty", empty: "Add things you keep stocked (and appliances with warranties).", body: `<ul class="l-list">${items.map((r) => `<li data-id="${esc(r.id)}"><span class="l-st ${r.stock != null && r.stock <= (r.extra?.low ?? 1) ? "caution" : "ok"}"></span><a class="l-main" href="#/life/r/${esc(r.id)}"><b>${esc(r.title)}</b><small>${esc(metaOf(r))}</small></a>${r.stock != null ? `<button class="l-mini" data-life="stock" data-by="-1" aria-label="One fewer ${esc(r.title)}">−</button><button class="l-mini" data-life="stock" data-by="1" aria-label="One more ${esc(r.title)}">+</button>` : ""}<button class="l-mini" data-life="shop">To shopping</button></li>`).join("")}</ul>`, foot: `Shopping list: ${recs.filter((r) => r.type === "shopping" && r.status !== "done").length} items` });
  }
  if (id === "goals") {
    const gs = recs.filter((r) => r.type === "goal" || r.type === "vision");
    return widget({ icon: "trophy", title: "Progress", state: gs.length ? "ready" : "empty", empty: "Add a goal, and why it matters. Link projects, habits and tasks to it from each one's page.", body: gs.map((g) => { const f = forecast(g, { now }), p = progressOf(g); return `<p><a href="#/life/r/${esc(g.id)}"><b>${esc(g.title)}</b></a> <span class="sub">${p}%${f.eta ? ` · at this pace, ${esc(when(f.eta, { time: false }))}` : ""}</span>${f.onTrack === false ? ` ${statusHtml("caution")}` : ""} ${f.eta ? `<span class="l-tag est">Estimate</span>` : ""}</p><div class="l-bar"><i style="width:${p}%"></i></div>`; }).join(""), actions: `<a class="l-mini" href="#/future">Future self</a><a class="l-mini" href="#/goals">Learning goals</a>` });
  }
  if (id === "travel") {
    const trips = recs.filter((r) => r.type === "trip");
    return widget({ icon: "globe", title: "Trips", state: trips.length ? "ready" : "empty", empty: "Add a trip; bookings, documents and packing link to it.", body: `<ul class="l-list">${trips.map((t) => `<li data-id="${esc(t.id)}"><span class="l-st info"></span><a class="l-main" href="#/life/r/${esc(t.id)}"><b>${esc(t.title)}</b><small>${esc(metaOf(t))}${t.start && Date.parse(t.start) > now ? ` · in ${Math.ceil((Date.parse(t.start) - now) / DAY)} days` : ""}</small></a></li>`).join("")}</ul>` });
  }
  if (id === "lifestyle") {
    const days = [...Array(7)].map((_, i) => { const d = new Date(now); d.setDate(d.getDate() + i); return d; });
    const meals = recs.filter((r) => r.type === "meal");
    return widget({ icon: "palette", title: "This week's meals", body: `<ul class="l-list">${days.map((d) => { const m = meals.filter((x) => x.start && localDay(x.start) === localDay(d)); return `<li><span class="l-main"><b>${esc(d.toLocaleDateString("en-GB", { weekday: "long" }))}</b><small>${m.length ? m.map((x) => esc(x.title)).join(", ") : "Nothing planned"}</small></span></li>`; }).join("")}</ul>`, actions: `<button class="l-mini" data-life="add" data-domain="lifestyle" data-type="meal">Plan a meal</button>` });
  }
  if (id === "career") {
    const apps = recs.filter((r) => r.type === "application");
    const stages = ["Interested", "Applied", "Interview", "Offer", "Closed"];
    return widget({ icon: "briefcase", title: "Applications", state: apps.length ? "ready" : "empty", empty: "Track each application: company, role, stage, next follow-up.", body: kpi(stages.map((st) => [String(apps.filter((a) => (a.extra?.stage || "Interested") === st).length), st])) + `<ul class="l-list">${apps.map((a) => `<li data-id="${esc(a.id)}"><a class="l-main" href="#/life/r/${esc(a.id)}"><b>${esc(a.title)}</b><small>${esc(a.extra?.stage || "Interested")}${a.due ? ` · next: ${esc(when(a.due))}` : ""}</small></a></li>`).join("")}</ul>` });
  }
  if (id === "education") return widget({ icon: "cap", title: "Your studying", body: `<p class="sub">Your revision plan, flashcards and courses are Gradify itself. Anything you add here (reading, assignments, deadlines) joins the same plan.</p>`, actions: `<a class="l-mini" href="#/study">Flashcards</a><a class="l-mini" href="#/plan">Smart Plan</a><a class="l-mini" href="#/learning">Courses</a>` });
  if (id === "admin") {
    const docs = recs.filter((r) => r.type === "document").sort((a, b) => (a.expires || "~").localeCompare(b.expires || "~"));
    return widget({ icon: "shield", title: "Documents", state: docs.length ? "ready" : "empty", empty: "Add passports, licences, policies and their expiry dates. Keep the documents themselves in the emergency vault's notes, or wherever they live.", body: listHtml(docs, { actions: false }), actions: `<a class="l-mini" href="#/vault">Emergency vault</a>` });
  }
  return "";
}

async function renderArea({ view, ctx }, id) {
  const d = domainOf(id); if (!d) { location.hash = "#/life"; return; }
  if (!ctx.perms()[id].on) {
    view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Gradify Life", kickerIcon: d.icon, title: d.label, sub: esc(d.blurb) })}${widget({ title: "This area is off", body: `<p class="sub">Turn it on to add and see its records. What it already holds is kept.</p>`, actions: `<button class="btn btn-light lg btn-sm" id="l-on"><span>Turn on ${esc(d.label)}</span></button>` })}</section>`;
    view.querySelector("#l-on").addEventListener("click", async () => { if (!(await consent(ctx, id))) return; const p = ctx.settings().perms; ctx.saveSettings({ perms: { ...p, [id]: { ...(p[id] || {}), on: true } } }); ctx.rerender(); });
    return;
  }
  const now = Date.now(), all = ctx.repo.all().filter((r) => r.domain === id), live = all.filter((r) => !r.archived);
  const sel = view.dataset.lifeTypeArea === id && d.types.includes(view.dataset.lifeType) ? view.dataset.lifeType : ""; // per area
  const shown = filter(live, { type: sel || undefined });
  const c = cardSummary(id, live, { now: new Date(now) });
  const groups = d.types.map((t) => [t, shown.filter((r) => r.type === t)]).filter(([, x]) => x.length);
  const other = shown.filter((r) => !d.types.includes(r.type));
  const done = live.filter((r) => r.status === "done");
  view.innerHTML = `<section class="lifeos-page life-page" style="--hue:${hueOf(id)}">
    ${pageHead({ kicker: "Gradify Life", kickerIcon: d.icon, title: d.label, sub: `${esc(d.blurb)}. ${statusHtml(c.status)}`, actions: `<button class="btn btn-light lg btn-sm" data-life="add" data-domain="${id}"><span>+ Add</span></button>` })}
    <div class="l-chips" role="group" aria-label="Show"><button class="l-mini${sel ? "" : " on"}" data-type="">All (${live.length})</button>${d.types.map((t) => `<button class="l-mini${sel === t ? " on" : ""}" data-type="${t}">${esc(TYPES[t].label)} (${live.filter((r) => r.type === t).length})</button>`).join("")}</div>
    <div class="life-grid">
      <div class="life-col">
        ${groups.length || other.length ? [...groups, ...(other.length ? [["other", other]] : [])].map(([t, list]) => widget({ title: TYPES[t]?.label ? `${TYPES[t].label}s` : "Other", body: listHtml(list.filter((r) => r.status !== "done").sort((a, b) => (a.cutoff || a.due || a.start || "~").localeCompare(b.cutoff || b.due || b.start || "~"))) || `<p class="lw-empty">All done.</p>`, actions: `<button class="l-mini" data-life="add" data-domain="${id}" data-type="${TYPES[t] ? t : "task"}">+ ${esc(TYPES[t]?.label || "Add")}</button>` })).join("")
          : widget({ title: "Nothing here yet", state: "empty", empty: `Add your first ${TYPES[d.types[0]].label.toLowerCase()}, or capture it in one line from the Life dashboard.`, actions: `<button class="btn btn-light lg btn-sm" data-life="add" data-domain="${id}"><span>+ Add</span></button>` })}
        ${done.length ? `<details class="gl-archived"><summary>Done (${done.length})</summary>${listHtml(done)}</details>` : ""}
        ${all.some((r) => r.archived) ? `<details class="gl-archived"><summary>Archived (${all.filter((r) => r.archived).length})</summary><ul class="l-list">${all.filter((r) => r.archived).map((r) => `<li data-id="${esc(r.id)}"><span class="l-main"><b>${esc(r.title)}</b></span><button class="l-mini" data-life="restore">Restore</button></li>`).join("")}</ul></details>` : ""}
      </div>
      <div class="life-col">${areaTools(id, live, now)}${areaDepth(id, ctx.records(), now)}
        ${widget({ icon: "bell", title: "Coming up", body: listHtml(c.radar.map((x) => live.find((r) => r.id === x.id)).filter(Boolean), { actions: false }), state: c.radar.length ? "ready" : "empty", empty: "Nothing dated in the next two weeks." })}
      </div>
    </div></section>`;
  wireLife(view, ctx);
  wireAreaDepth(view, ctx);
  view.querySelectorAll("[data-type]").forEach((b) => b.addEventListener("click", () => { view.dataset.lifeType = b.dataset.type; view.dataset.lifeTypeArea = id; haptic("select"); renderArea({ view, ctx }, id); }));
}

// ---------- one record ----------
async function renderRecord({ view, ctx }, id) {
  const r = ctx.repo.get(id);
  if (!r) { view.innerHTML = `<section class="lifeos-page life-page">${widget({ title: "Not found", state: "empty", empty: "This record was deleted, or is on another device that hasn't synced yet.", actions: `<a class="btn btn-light lg btn-sm" href="#/life"><span>Back to Life</span></a>` })}</section>`; return; }
  // while the device lock is on, sensitive records stay out of these lists too (ctx.records() applies it)
  const d = domainOf(r.domain), all = ctx.bioLocked() ? [r, ...ctx.records().filter((x) => x.id !== r.id)] : ctx.repo.all(), n = neighbourhood(id, all), hist = ctx.repo.history().filter((h) => h.id === id).slice(-12).reverse();
  const checklist = r.extra?.checklist || [];
  const others = all.filter((x) => x.id !== id && !x.archived).sort((a, b) => a.title.localeCompare(b.title));
  view.innerHTML = `<section class="lifeos-page life-page" style="--hue:${hueOf(r.domain)}">
    ${pageHead({ kicker: `${d.label} · ${typeOf(r.type).label}`, kickerIcon: d.icon, title: r.title, sub: `${esc(metaOf(r))} ${flagsHtml(r)}${r.private ? ` <span class="l-tag private">${icon("lock")} Private</span>` : ""}`,
      actions: `${r.kind === "actionable" && r.status !== "done" ? `<button class="btn btn-light lg btn-sm" data-life="focus" data-id="${esc(id)}"><span>Focus on it</span></button><button class="btn btn-ghost lg btn-sm" data-life="schedule" data-id="${esc(id)}"><span>Schedule</span></button>` : ""}<a class="btn btn-ghost lg btn-sm" href="#/life/${r.domain}"><span>${esc(d.label)}</span></a>` })}
    <div class="life-grid">
      <div class="life-col">
        ${widget({ title: "Details", body: `<form id="l-rec" class="setup-form" style="max-width:none">${recordForm(r)}</form>`, foot: `<span id="l-saved">Saved as you type.</span> Created ${esc(when(new Date(r.created).toISOString()))} · from ${esc(r.source)}`,
          actions: `${r.type === "application" ? `<label class="sub">Stage <select id="l-stage">${["Interested", "Applied", "Interview", "Offer", "Closed"].map((s) => `<option ${(r.extra?.stage || "Interested") === s ? "selected" : ""}>${s}</option>`).join("")}</select></label>` : ""}<button class="l-mini" data-life="archive" data-id="${esc(id)}">Archive</button><button class="l-mini danger" data-life="delete" data-id="${esc(id)}">Delete</button>` })}
        ${["task", "errand", "trip", "project", "goal", "routine"].includes(r.type) || checklist.length ? widget({ icon: "checklist", title: r.type === "goal" ? "Milestones" : "Checklist", body: `${(r.type === "goal" ? r.extra?.milestones || [] : checklist).map((c, i) => `<label class="l-check"><input type="checkbox" data-ci="${i}" ${c.done ? "checked" : ""}> <span>${esc(c.text)}</span></label>`).join("")}<form id="l-ci" class="l-capture"><input name="t" placeholder="Add a step" aria-label="Add a step"><button class="l-mini">Add</button></form>` }) : ""}
      </div>
      <div class="life-col">
        ${widget({ icon: "share", title: "Connected", body: `${n.related.length ? `<ul class="l-list">${[...n.out.map((l) => [l, "out"]), ...n.in.map((l) => [l, "in"])].map(([l, dir]) => `<li><a class="l-main" href="#/life/r/${esc(l.rec.id)}"><b>${esc(l.rec.title)}</b><small>${esc(dir === "out" ? RELS[l.rel] : `${RELS[l.rel]} this`)} · ${esc(domainOf(l.rec.domain).label)}</small></a>${dir === "out" ? `<button class="l-mini" data-unlink="${esc(l.rec.id)}" data-rel="${l.rel}" aria-label="Remove link">×</button>` : ""}</li>`).join("")}</ul>` : `<p class="lw-empty">Link this to a goal it moves forward, a person, a trip, a bill: anything.</p>`}
          <form id="l-link" class="l-form" style="grid-template-columns:1fr 1fr auto"><select name="rel" aria-label="How they're connected">${Object.entries(RELS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select><select name="to" aria-label="Record">${others.map((o) => `<option value="${esc(o.id)}">${esc(o.title)} (${esc(domainOf(o.domain).label)})</option>`).join("")}</select><button class="l-mini">Link</button></form>`, actions: `<a class="l-mini" href="#/graph">See the graph</a>` })}
        ${r.extra?.image ? widget({ icon: "upload", title: "Picture", body: `<img class="l-photo" src="${esc(r.extra.image)}" alt="${esc(r.title)}">` }) : ""}
        ${recordExtras(r, ctx)}
        ${widget({ icon: "clock", title: "History", body: hist.length ? `<ul class="l-list">${hist.map((h) => `<li><span class="l-main"><b>${esc(h.what)}</b><small>${esc(when(h.at))} · by ${esc(h.who === "you" ? "you" : h.who === "rule" ? "an automation" : h.who)}</small></span></li>`).join("")}</ul>` : "", state: hist.length ? "ready" : "empty", empty: "No changes yet." })}
      </div>
    </div></section>`;
  wireLife(view, ctx);
  wireRecordExtras(view, ctx, id);
  const form = view.querySelector("#l-rec"); let tm = 0;
  // a pending edit is saved now, before anything redraws the form; a form that's gone never writes
  const flush = () => { if (!tm) return; clearTimeout(tm); tm = 0; if (!form.isConnected) return; const next = readForm(form, ctx.repo.get(id)); if (!String(next.title || "").trim()) return; try { ctx.repo.save(next, { what: "edited" }); } catch (x) { ctx.say(x.message); } };
  const rerender0 = ctx.rerender; ctx.rerender = () => { flush(); rerender0(); };
  form.addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(() => { tm = 1; flush(); const sv = view.querySelector("#l-saved"); if (sv) sv.textContent = "Saved."; }, 450); });
  addEventListener("hashchange", flush, { once: true });
  // a type or area change saves once, with any pending edits, and the form is rebuilt from what was saved (so an older
  // copy can't then clear the private flag); an area that's off is switched on only with consent, else nothing moves
  form.addEventListener("change", async (e) => {
    if (!["type", "domain"].includes(e.target.name)) return;
    clearTimeout(tm); tm = 0;
    const next = readForm(form, ctx.repo.get(id)), was = ctx.repo.get(id);
    if (next.domain !== was.domain && !ctx.perms()[next.domain]?.on) {
      if (!(await consent(ctx, next.domain))) { e.target.value = was.domain; return; }
      const p = ctx.settings().perms || {}; ctx.saveSettings({ perms: { ...p, [next.domain]: { ai: !domainOf(next.domain).sensitive, share: false, ...(p[next.domain] || {}), on: true } } });
    }
    try { ctx.repo.save(next); } catch (x) { ctx.say(x.message); return; }
    rerender0();
  });
  form.addEventListener("submit", (e) => e.preventDefault());
  view.querySelector("#l-stage")?.addEventListener("change", (e) => { const cur = ctx.repo.get(id); ctx.repo.save({ ...cur, extra: { ...cur.extra, stage: e.target.value }, status: e.target.value === "Closed" ? "done" : cur.status }, { what: `stage: ${e.target.value}` }); haptic("select"); });
  const key = r.type === "goal" ? "milestones" : "checklist";
  view.querySelector("#l-ci")?.addEventListener("submit", (e) => { e.preventDefault(); const t = e.target.t.value.trim(); if (!t) return; const cur = ctx.repo.get(id); ctx.repo.save({ ...cur, extra: { ...cur.extra, [key]: [...(cur.extra?.[key] || []), { text: t, done: false }] } }); ctx.rerender(); });
  view.querySelectorAll("[data-ci]").forEach((b) => b.addEventListener("change", () => { const cur = ctx.repo.get(id), list = [...(cur.extra?.[key] || [])]; list[b.dataset.ci] = { ...list[b.dataset.ci], done: b.checked }; ctx.repo.save({ ...cur, extra: { ...cur.extra, [key]: list } }); haptic(b.checked ? "success" : "tap"); }));
  view.querySelector("#l-link").addEventListener("submit", (e) => { e.preventDefault(); const to = e.target.to.value; if (!to) return; ctx.repo.save(link(ctx.repo.get(id), to, e.target.rel.value), { what: "linked" }); haptic("success"); ctx.rerender(); });
  view.querySelectorAll("[data-unlink]").forEach((b) => b.addEventListener("click", () => { ctx.repo.save(unlink(ctx.repo.get(id), b.dataset.unlink, b.dataset.rel), { what: "unlinked" }); ctx.rerender(); }));
}

// ---------- Life inbox zero ----------
async function renderInbox({ view, ctx }) {
  const items = (ctx.bioLocked() ? ctx.records() : ctx.repo.all()).filter((r) => r.status === "inbox" && !r.archived);
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Gradify Life", kickerIcon: "upload", title: "Life inbox", sub: "Thoughts, tasks, receipts, bookings, ideas: capture first, organise later. Gradify suggests where each one goes." })}
    ${captureBar("li-cap")}
    <div class="life-grid"><div class="life-col">
      ${widget({ icon: "checklist", title: items.length ? `${items.length} to sort` : "Inbox zero", metric: items.length ? String(items.length) : null, metricLabel: "waiting", state: items.length ? "ready" : "empty", empty: "Nothing waiting. Everything you've captured has a home.",
        body: `<ul class="l-list">${items.map((r) => { const thumb = r.extra?.image ? `<img class="l-thumb" src="${esc(r.extra.image)}" alt="">` : ""; const p = parseCapture(r.notes || r.title, { now: new Date() }); const sug = p && p.domain !== "time" ? p.domain : null; return `<li data-id="${esc(r.id)}">${thumb}<a class="l-main" href="#/life/r/${esc(r.id)}"><b>${esc(r.title)}</b><small>${esc(sug ? `Looks like ${domainOf(sug).label}` : "No area yet")} · from ${esc(r.source)}</small></a>${sug ? `<button class="l-mini" data-file="${sug}">File in ${esc(domainOf(sug).label)}</button>` : ""}<select class="l-mini" data-move aria-label="Move to"><option value="">Move to…</option>${DOMAINS.map((d) => `<option value="${d.id}">${esc(d.label)}</option>`).join("")}</select><button class="l-mini" data-life="schedule">Schedule</button><button class="l-mini" data-life="archive">Let it go</button></li>`; }).join("")}</ul>`,
        actions: items.length ? `<button class="l-mini" id="li-all">File every suggestion</button>` : "" })}
    </div><div class="life-col">
      ${widget({ icon: "feather", title: "Paste an email", body: `<form id="li-mail" class="l-form"><label class="wide">A booking, bill, receipt or delivery email<textarea name="t" placeholder="Paste it here. It's read on this device; nothing is sent."></textarea></label><button class="btn btn-light lg btn-sm"><span>Read it</span></button></form><div id="li-mail-out"></div>` })}
      ${widget({ icon: "checklist", title: "Start from a template", body: `<p class="sub">A trip, a project, a weekly reset, moving house, an interview, exam prep, or one you've saved.</p>`, actions: `<button class="l-mini" id="li-tpl">Choose a template</button>` })}
      ${widget({ icon: "upload", title: "A screenshot or receipt", body: `<p class="sub">Snap a receipt, ticket or screenshot. A small preview is kept with it (shrunk on this device) so you can sort it later.</p><label class="btn btn-ghost lg btn-sm"><span>Add a picture</span><input type="file" id="li-img" accept="image/*" capture="environment" hidden></label>` })}
      ${widget({ icon: "upload", title: "Import files", body: `<p class="sub">Calendars, contacts, bank statements, tasks and health data.</p>`, actions: `<a class="l-mini" href="#/lifesetup/import">Import</a>` })}
      ${widget({ icon: "share", title: "Capture from anywhere", body: `<p class="sub">On iPhone, add Gradify to your Home Screen, then share text or a link to it. On a computer, drag this to your bookmarks bar and click it on any page:</p><p><a class="l-mini" href="javascript:void(open('${location.origin}${location.pathname}#/lifeinbox?add='+encodeURIComponent((getSelection()+'')||document.title+' '+location.href)))">Add to Gradify Life</a></p>` })}
    </div></div></section>`;
  wireCapture(view, ctx, "#li-cap");
  wireLife(view, ctx);
  // filing into an area that's off switches it on (asking first for health, money and people); declining keeps it here
  const file = async (id, domain) => {
    if (!ctx.perms()[domain]?.on) { if (!(await consent(ctx, domain))) return false; const p = ctx.settings().perms || {}; ctx.saveSettings({ perms: { ...p, [domain]: { ai: !domainOf(domain).sensitive, share: false, ...(p[domain] || {}), on: true } } }); }
    const r = ctx.repo.get(id), p = parseCapture(r.notes || r.title, { now: new Date() });
    // filed as an appointment or event, the captured time goes back to its start (so it reserves its time)
    const type = p?.domain === domain ? p.type : r.type, timed = typeOf(type).kind === "temporal";
    try { ctx.repo.save({ ...r, domain, status: "todo", type, ...(timed && !r.start && (r.due || p?.start) ? { start: p?.start || r.due, due: null } : {}) }, { what: `filed in ${domainOf(domain).label}` }); return true; } catch (x) { ctx.say(x.message); return false; }
  };
  view.querySelectorAll("[data-file]").forEach((b) => b.addEventListener("click", async () => { if (await file(b.closest("[data-id]").dataset.id, b.dataset.file)) { haptic("success"); ctx.rerender(); } }));
  view.querySelectorAll("[data-move]").forEach((s) => s.addEventListener("change", async () => { if (!s.value) return; if (await file(s.closest("[data-id]").dataset.id, s.value)) { haptic("success"); ctx.rerender(); } }));
  view.querySelector("#li-all")?.addEventListener("click", async () => { let n = 0; for (const b of view.querySelectorAll("[data-file]")) if (await file(b.closest("[data-id]").dataset.id, b.dataset.file)) n++; ctx.say(`Filed ${n}.`); ctx.rerender(); });
  view.querySelector("#li-tpl").addEventListener("click", async () => (await import("./life-tools.js")).templatePicker(ctx));
  view.querySelector("#li-img").addEventListener("change", async (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    try {
      const image = await thumbnail(f);
      ctx.repo.save({ title: f.name.replace(/\.[a-z]+$/i, "").replace(/[_-]+/g, " ").slice(0, 80) || "Picture", status: "inbox", source: "capture", extra: { image } }, { what: "picture added" });
      haptic("success"); ctx.rerender();
    } catch { ctx.say("Couldn't read that picture."); }
  });
  view.querySelector("#li-mail").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (ctx.settings().connectors?.email === false) { ctx.say("Pasted emails are switched off in Life settings › Connections."); return; }
    const read = fromEmail(e.target.t.value, { now: new Date() }), got = dedupe(read, ctx.repo.all()), out = view.querySelector("#li-mail-out");
    // fromEmail always finds something (a note at worst): nothing left means it's already here
    if (!got.length) { out.innerHTML = `<p class="sub">${statusHtml("info")} That's already in Life.</p>`; return; }
    const dom = got[0].domain;
    if (dom && !ctx.perms()[dom]?.on) { if (!(await consent(ctx, dom))) return; const p = ctx.settings().perms || {}; ctx.saveSettings({ perms: { ...p, [dom]: { ai: !domainOf(dom).sensitive, share: false, ...(p[dom] || {}), on: true } } }); }
    let r;
    try { r = ctx.repo.save({ ...got[0], status: got[0].status || "todo" }, { who: "import", what: "read from an email" }); } catch (x) { ctx.say(x.message); return; }
    // logged once it's saved, so the connection's health says what really happened
    import("../life/depth.js").then(({ logImport }) => ctx.saveSettings({ imports: logImport(ctx.settings().imports, "email", { found: read.length, added: 1, ...(r.type === "note" ? { note: "kept as a note: no booking, bill or delivery found" } : {}) }) }));
    const shownOut = view.querySelector("#li-mail-out"); if (!shownOut) return; // moved on while the consent prompt was open
    shownOut.innerHTML = `<p>${statusHtml("info")} Found a <b>${esc(typeOf(r.type).label.toLowerCase())}</b>: <a href="#/life/r/${esc(r.id)}">${esc(r.title)}</a> ${esc(metaOf(r))}. Check the details: an email can be read wrongly.</p>`;
    e.target.reset?.(); haptic("success");
  });
}

/** a picture shrunk to a small JPEG data URL (≤ ~10 KB, under the account's 16 KB per-entry limit) */
async function thumbnail(file) {
  const img = await createImageBitmap(file);
  for (const [w, q] of [[320, 0.6], [240, 0.5], [160, 0.45]]) {
    const scale = Math.min(1, w / Math.max(img.width, img.height)), c = Object.assign(document.createElement("canvas"), { width: Math.round(img.width * scale), height: Math.round(img.height * scale) });
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const url = c.toDataURL("image/jpeg", q); if (url.length < 10500) return url;
  }
  throw new Error("too big");
}

// ---------- setup: seven steps ----------
async function renderSetup({ view, ctx }, stepId = "you") {
  const i = Math.max(0, STEPS.findIndex((s) => s.id === stepId)), step = STEPS[i], s = ctx.settings(), prefs = s.prefs || {};
  const nextHref = i < STEPS.length - 1 ? `#/lifesetup/${STEPS[i + 1].id}` : "#/life";
  const on = DOMAINS.filter((d) => s.perms?.[d.id]?.on).map((d) => d.id);
  let body = "";
  if (step.id === "you") body = `<form id="ls-f" class="l-form">
    <label>Name or nickname<input name="name" value="${esc(prefs.name || "")}" autocomplete="nickname"></label>
    <label>Timezone<input name="tz" value="${esc(prefs.tz || Intl.DateTimeFormat().resolvedOptions().timeZone)}"></label>
    <label>Week starts<select name="weekStart"><option value="1" ${prefs.weekStart !== 0 ? "selected" : ""}>Monday</option><option value="0" ${prefs.weekStart === 0 ? "selected" : ""}>Sunday</option></select></label>
    <label>Wake up<input name="wake" type="time" value="${hm(prefs.wake ?? 420)}"></label><label>Go to sleep<input name="sleep" type="time" value="${hm(prefs.sleep ?? 1380)}"></label>
    <label>Work or lectures from<input name="workFrom" type="time" value="${hm(prefs.workFrom ?? 540)}"></label><label>until<input name="workTo" type="time" value="${hm(prefs.workTo ?? 1020)}"></label>
    <label>Keep those hours free of Life tasks?<select name="work"><option value="0">No: use my calendar instead</option><option value="1" ${prefs.work ? "selected" : ""}>Yes, on weekdays</option></select></label>
    <label>Hard thinking goes best<select name="peak">${["morning", "afternoon", "evening"].map((x) => `<option ${prefs.peak === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>
    <label>Notifications<select name="notify"><option value="digest">One daily digest</option><option value="important" ${prefs.notify === "important" ? "selected" : ""}>Only what's important</option><option value="all" ${prefs.notify === "all" ? "selected" : ""}>As things happen</option></select></label>
    <label>Density<select name="density"><option value="compact">Compact</option><option value="comfortable" ${s.dashboard?.density === "comfortable" ? "selected" : ""}>Comfortable</option></select></label>
    <fieldset class="wide"><legend class="sub">Accessibility (your device's reduced-motion and contrast settings always apply too)</legend><div class="l-chips">${[["large", "Larger text"], ["contrast", "Higher contrast"], ["calm", "Calm motion"]].map(([k, l]) => `<label class="l-mini"><input type="checkbox" name="a11y_${k}" ${s.a11y?.[k] ? "checked" : ""}> ${l}</label>`).join("")}</div></fieldset></form>`;
  if (step.id === "areas") body = `<div class="l-picks" role="group" aria-label="Areas">${DOMAINS.map((d) => `<button type="button" class="l-pick" data-area="${d.id}" aria-pressed="${on.includes(d.id)}" style="--hue:${hueOf(d.id)}">${icon(d.icon)}<span>${esc(d.label)}<small>${esc(d.blurb)}${d.sensitive ? " · private by default" : ""}</small></span></button>`).join("")}</div>`;
  if (step.id === "connect") body = `<ul class="l-list">${CONNECTIONS.map((c) => `<li><span class="l-main"><b>${esc(c.label)}</b><small>${esc(c.how)}</small></span><a class="l-mini" href="${c.route}">Set up</a></li>`).join("")}</ul><p class="sub">Live sign-in to banks, email and health accounts needs each provider's approval; until then every connection reads files you choose, on this device.</p>`;
  if (step.id === "import") body = `<div class="l-form">${[["ics", "Calendar (.ics)", ".ics,text/calendar"], ["vcf", "Contacts (.vcf)", ".vcf,text/vcard"], ["bank", "Bank statement (.csv)", ".csv,text/csv"], ["tasks", "Tasks (.csv)", ".csv,text/csv"], ["health", "Health or wearable (.csv)", ".csv,text/csv"], ["notes", "Notes or goals (.txt, one per line)", ".txt,text/plain"], ["docs", "Documents list (.csv: name, expiry, number)", ".csv,text/csv"], ["habits", "Habits (.txt, one per line)", ".txt,text/plain"]].map(([k, l, a]) => `<label>${l}<input type="file" data-imp="${k}" accept="${a}"></label>`).join("")}</div><p><button type="button" class="l-mini" id="ls-goals">Bring in my Gradify study goals</button></p><div id="ls-imp"></div>`;
  if (step.id === "baseline") body = `<form id="ls-f" class="l-form">${BASELINE.map(([k, q]) => `<label class="wide">${esc(q)}<textarea name="${k}">${esc(s.baseline?.[k] || "")}</textarea></label>`).join("")}</form><p class="sub">Goals and priorities go into your Life inbox, one per line, ready to sort. Commitments with days and times (“lectures Mon–Fri 9–5; football Wed 6pm”) become weekly events Gradify plans around. What you'd like handled switches on the matching automations, which you can change later.</p>`;
  if (step.id === "dashboard") { const dsh = buildDashboard({ areas: areasFrom(on), baseline: s.baseline || {} }); body = `<p>Your deck will lead with <b>${esc(dsh.order.slice(0, 3).map((d) => domainOf(d).label).join(", "))}</b>, in <b>${esc(dsh.density)}</b> density, with ${esc(dsh.widgets.join(", "))}.</p><ul class="life-deck">${dsh.order.map((d, n) => `<li class="lc panel glass lw" style="--hue:${hueOf(d)};--n:${n}"><div class="lc-spine"><h3>${icon(domainOf(d).icon)}${esc(domainOf(d).label)}</h3></div><p class="lw-empty">${esc(domainOf(d).blurb)}</p></li>`).join("")}</ul>`; }
  if (step.id === "reset") body = `<div>${RESET.map(([k, t, sub]) => `<label class="l-check"><input type="checkbox" data-reset="${k}" ${(s.resetDone || []).includes(k) ? "checked" : ""}><span><b>${esc(t)}</b><br><span class="sub">${esc(sub)}</span>${resetFor(k, ctx.records())}${k === "forgotten" ? `<form class="l-cap" id="ls-cap"><div class="l-capture"><input name="q" placeholder="What's on your mind?"><button class="l-mini">Add</button></div><p class="l-preview"></p></form>` : ""}</span></label>`).join("")}</div>`;
  view.innerHTML = `<section class="lifeos-page life-page setup">
    <div class="l-steps" aria-label="Step ${i + 1} of ${STEPS.length}">${STEPS.map((_, n) => `<i class="${n <= i ? "on" : ""}"></i>`).join("")}</div>
    ${pageHead({ kicker: `Step ${i + 1} of ${STEPS.length}`, title: step.title, sub: esc(step.sub) })}
    ${widget({ title: step.title, body })}
    <div class="row-actions">${i ? `<a class="btn btn-ghost lg btn-sm" href="#/lifesetup/${STEPS[i - 1].id}"><span>Back</span></a>` : ""}<a class="btn btn-ghost lg btn-sm" href="${nextHref}" id="ls-skip"><span>Skip</span></a><a class="btn btn-light lg btn-sm" href="${nextHref}" id="ls-next"><span>${step.id === "reset" ? "Make the plan and finish" : "Continue"}</span></a></div>
  </section>`;
  const finish = () => { if (!ctx.settings().setup) ctx.saveSettings({ setup: true, perms: { ...ctx.settings().perms, ...Object.fromEntries((on.length ? [] : BASIC).map((d) => [d, { on: true }])) } }); };
  view.querySelector("#ls-skip").addEventListener("click", () => { if (step.id === "reset") finish(); });
  let planning = false;
  view.querySelector("#ls-next").addEventListener("click", async (e) => {
    const f = view.querySelector("#ls-f");
    if (step.id === "you" && f) { const v = Object.fromEntries(new FormData(f)); ctx.saveSettings({ prefs: { ...prefs, name: v.name.trim().slice(0, 40), tz: v.tz, weekStart: Number(v.weekStart), wake: mins(v.wake), sleep: mins(v.sleep), workFrom: mins(v.workFrom), workTo: mins(v.workTo), work: v.work === "1", peak: v.peak, notify: v.notify }, dashboard: { ...(s.dashboard || {}), density: v.density }, notify: { ...(s.notify || {}), mode: v.notify }, a11y: { ...(s.a11y || {}), density: v.density, large: Boolean(v.a11y_large), contrast: Boolean(v.a11y_contrast), calm: Boolean(v.a11y_calm) } }); const { applyA11y } = await import("./life-tools.js"); applyA11y(ctx.settings().a11y); }
    if (step.id === "baseline" && f) { const v = Object.fromEntries(new FormData(f)); ctx.saveSettings({ baseline: v }); for (const k of ["goals", "priorities", "improve"]) for (const line of linesFrom(v[k])) if (!ctx.repo.all().some((r) => r.title === line)) ctx.repo.save({ title: line, type: k === "goals" ? "goal" : "task", domain: k === "goals" ? "goals" : "time", status: "inbox", source: "setup" });
      for (const ev of commitmentsFrom(v.commitments, { now: new Date() })) {
        if (ctx.repo.all().some((r) => r.title === ev.title && r.start === ev.start)) continue;
        // a commitment in an area that's off and sensitive (football → Health) asks first; declined, it goes under Time
        if (domainOf(ev.domain)?.sensitive && !ctx.perms()[ev.domain]?.on && !(await consent(ctx, ev.domain))) ev.domain = "time";
        else if (!ctx.perms()[ev.domain]?.on) { const p = ctx.settings().perms || {}; ctx.saveSettings({ perms: { ...p, [ev.domain]: { ai: !domainOf(ev.domain).sensitive, share: false, ...(p[ev.domain] || {}), on: true } } }); }
        ctx.repo.save(ev, { what: "from setup" });
      }
      const turnOn = new Set(rulesFrom(v.automatic)); if (turnOn.size) { ctx.saveRules(ctx.rules().map((r) => (turnOn.has(r.id) ? { ...r, enabled: true } : r))); ctx.say(`Switched on ${turnOn.size} automation${turnOn.size === 1 ? "" : "s"}. Change them in Automations.`); } }
    if (step.id === "dashboard") { const dsh = buildDashboard({ areas: areasFrom(on), baseline: s.baseline || {} }); ctx.saveSettings({ dashboard: dsh, layout: layoutFrom(dsh), a11y: { ...(s.a11y || {}), density: s.a11y?.density || dsh.density } }); }
    if (step.id === "reset") { e.preventDefault(); if (planning) return; planning = true; finish(); try { const open = ctx.records().filter((r) => r.kind === "actionable" && r.status === "todo"); if (open.length) await ctx.schedule(rank(open, { now: new Date() }).slice(0, 5).map((x) => x.rec)); location.hash = "#/life"; } finally { planning = false; } }
    haptic("tap");
  });
  view.querySelectorAll("[data-area]").forEach((b) => b.addEventListener("click", async () => {
    const id = b.dataset.area, p = ctx.settings().perms || {}, now = b.getAttribute("aria-pressed") !== "true", d = domainOf(id);
    if (now && d.sensitive) { const { consent } = await import("./life-tools.js"); if (!(await consent(ctx, id))) return; }
    ctx.saveSettings({ setup: true, perms: { ...p, [id]: { ai: !d.sensitive, share: false, ...(p[id] || {}), on: now } } });
    b.setAttribute("aria-pressed", String(now)); haptic("select");
  }));
  view.querySelectorAll("[data-reset]").forEach((c) => c.addEventListener("change", () => { const set = new Set(ctx.settings().resetDone || []); c.checked ? set.add(c.dataset.reset) : set.delete(c.dataset.reset); ctx.saveSettings({ resetDone: [...set] }); haptic("tap"); }));
  wireCapture(view, ctx, "#ls-cap");
  view.querySelector("#ls-goals")?.addEventListener("click", async () => {
    const goals = await ctx.store.listGoals().catch(() => []), have = new Set(ctx.repo.all().map((r) => r.extra?.gradifyGoal).filter(Boolean));
    const made = goals.filter((g) => g.status !== "archived" && !have.has(g.id)).map((g) => ctx.repo.save({ type: "goal", domain: "education", title: g.title, due: g.target_date ? new Date(`${g.target_date}T12:00`).toISOString() : null, why: g.why || "", source: "import", extra: { gradifyGoal: g.id } }, { who: "import", what: "from your study goals" }));
    view.querySelector("#ls-imp").innerHTML = `<p>${statusHtml(made.length ? "ok" : "info")} ${made.length ? `Brought in ${made.length} study goal${made.length === 1 ? "" : "s"}. They stay in Goals too.` : "No new study goals to bring in."}</p>`; haptic(made.length ? "success" : "tap");
  });
  view.querySelectorAll("[data-imp]").forEach((inp) => inp.addEventListener("change", async () => {
    const f = inp.files?.[0]; if (!f) return;
    if (f.size > 5e6) { ctx.say("That file is over 5 MB. Export a shorter date range."); return; }
    const text = await f.text(), k = inp.dataset.imp, conn = { ics: "calendar", vcf: "contacts" }[k] || k;
    if (ctx.settings().connectors?.[conn] === false) { ctx.say("That connection is switched off in Life settings › Connections."); inp.value = ""; return; }
    const { logImport } = await import("../life/depth.js");
    let got;
    try { got = k === "ics" ? parseIcs(text) : k === "vcf" ? parseVcf(text) : k === "bank" ? fromBankCsv(parseCsv(text)) : k === "tasks" ? fromTaskCsv(parseCsv(text)) : k === "health" ? fromHealthCsv(parseCsv(text)) : k === "docs" ? docsFrom(parseCsv(text)) : k === "habits" ? fileLines(text).map((t) => ({ type: "habit", domain: "habits", title: t, recur: "daily", source: "import" })) : fileLines(text).map((t) => ({ title: t, status: "inbox", source: "import" }));
      if (!got.length) throw new Error("nothing Gradify could read in it");
    } catch (x) { ctx.saveSettings({ imports: logImport(ctx.settings().imports, conn, { found: 0, added: 0, error: String(x.message || x).slice(0, 120) }) }); view.querySelector("#ls-imp").innerHTML = `<p>${statusHtml("critical")} ${esc(f.name)}: ${esc(x.message || "couldn't read it")}. Check it's the right kind of file.</p>`; haptic("warn"); return; }
    let fresh = dedupe(got, ctx.repo.all()); const dupes = got.length - fresh.length; // before any area is declined
    // sensitive areas that are off need an explicit yes before anything is imported into them; declined, they're skipped
    let declined = 0;
    for (const d of new Set(fresh.map((r) => r.domain).filter((d) => domainOf(d)?.sensitive && !ctx.perms()[d]?.on))) if (!(await consent(ctx, d))) { declined += fresh.filter((r) => r.domain === d).length; fresh = fresh.filter((r) => r.domain !== d); }
    const c = classify(fresh);
    let saved = 0;
    for (const r of c.auto) { try { ctx.repo.save(r, { who: "import", what: `imported from ${f.name}` }); saved++; } catch { /* private while locked: not counted */ } }
    ctx.saveSettings({ imports: logImport(ctx.settings().imports, conn, { found: got.length, added: saved, skipped: dupes, declined, staged: c.staged.length + c.held.length }) });
    const doms = [...new Set(fresh.map((r) => r.domain).filter(Boolean))];
    const p = ctx.settings().perms || {}; ctx.saveSettings({ perms: { ...p, ...Object.fromEntries(doms.map((d) => [d, { ...(p[d] || {}), on: true }])) } });
    const out = view.querySelector("#ls-imp");
    out.innerHTML = `<p>${statusHtml("ok")} ${esc(f.name)}: ${got.length} found, ${dupes} already here. <b>${saved}</b> added${saved < c.auto.length ? ` (${c.auto.length - saved} private ones need your records unlocked first)` : ""}.${declined ? ` ${declined} skipped: their area is off.` : ""}</p>${c.staged.length ? `<p>${c.staged.length} would change your plan or lists: add them?</p><ul class="l-list">${c.staged.slice(0, 12).map((r) => `<li><span class="l-main"><b>${esc(r.title)}</b><small>${esc(typeOf(r.type).label)} ${esc(metaOf({ ...r, extra: {} }))}</small></span></li>`).join("")}</ul><button class="btn btn-light lg btn-sm" id="ls-stage"><span>Add ${c.staged.length}</span></button>` : ""}${c.held.length ? `<p class="sub">${c.held.length} look like payments to make. Gradify never pays anything: they're listed in Finances for you to act on.</p>` : ""}`;
    out.querySelector("#ls-stage")?.addEventListener("click", () => { for (const r of c.staged) ctx.repo.save(r, { who: "import", what: `imported from ${f.name}` }); for (const r of c.held) ctx.repo.save({ ...r, notes: `${r.notes || ""} (Gradify won't pay this: it's here so you can.)`.trim() }, { who: "import" }); ctx.say(`Added ${c.staged.length + c.held.length}.`); out.querySelector("#ls-stage").remove(); haptic("success"); });
    haptic("success");
  }));
}
/** a text file's lines (all of them: the 12-line cap is only for the setup questions) */
const fileLines = (text) => String(text || "").split(/\r?\n/).map((s) => s.trim()).filter((s) => s.length > 2).slice(0, 2000);
/** a documents CSV (name, expiry, number) → document records */
function docsFrom(rows) {
  return rows.map((r) => { const k = Object.fromEntries(Object.entries(r).map(([a, b]) => [a.toLowerCase().trim(), String(b || "").trim()])); const title = k.name || k.document || k.title; if (!title) return null; const raw = k.expiry || k.expires || k["expiry date"] || "", exp = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? Date.parse(`${raw}T12:00`) : Date.parse(raw); return { type: "document", domain: /passport|visa/i.test(title) ? "travel" : "admin", title, expires: Number.isFinite(exp) ? new Date(exp).toISOString() : null, ref: k.number || k.ref || "", private: true, source: "import" }; }).filter(Boolean);
}
/** the reset session: what's actually there for each step */
function resetFor(k, recs) {
  const now = Date.now(), soon = (d, days) => d && Date.parse(d) > now - DAY && Date.parse(d) < now + days * DAY, open = (r) => !["done", "archived"].includes(r.status) && !r.archived;
  const pick = {
    calendar: () => recs.filter((r) => r.kind === "temporal" && soon(r.start, 14) && !recs.some((x) => x.links.some((l) => l.to === r.id && l.rel === "prerequisite_for"))),
    tasks: () => recs.filter((r) => r.kind === "actionable" && open(r) && r.created < now - 7 * DAY),
    finances: () => recs.filter((r) => ["bill", "subscription"].includes(r.type) && open(r) && (soon(r.due, 31) || soon(r.renews, 31))),
    goals: () => recs.filter((r) => r.type === "goal" && open(r)),
    home: () => recs.filter((r) => r.domain === "home" && open(r) && ((r.stock != null && r.stock <= (r.extra?.low ?? 1)) || r.type === "item")),
    commitments: () => recs.filter((r) => (["appointment", "trip", "booking"].includes(r.type) && soon(r.start, 31)) || (r.type === "person" && r.birthday && nextBirthday(r.birthday) && +nextBirthday(r.birthday) - now < 31 * DAY)),
  }[k];
  if (!pick) return "";
  const list = pick();
  return list.length ? `<ul class="l-list">${list.slice(0, 6).map((r) => `<li><a class="l-main" href="#/life/r/${esc(r.id)}"><b>${esc(r.title)}</b><small>${esc(metaOf(r))}</small></a></li>`).join("")}</ul>${list.length > 6 ? `<span class="sub">and ${list.length - 6} more</span>` : ""}` : `<br><span class="sub">${icon("check")} Nothing here.</span>`;
}
const hm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const mins = (s) => { const [h, m] = String(s || "0:0").split(":").map(Number); return (h || 0) * 60 + (m || 0); };

// ---------- the router's door ----------
export const LIFE_ROUTES = ["life", "lifeinbox", "lifesetup", ...MORE_ROUTES, ...TOOL_ROUTES];
const SENSITIVE_ROUTES = new Set(["health", "finance", "relationships"]);
/** draw a Life route into the app's view: (name, arg, more) as kit/app/main.js passes them */
let generation = 0;
export async function renderLife(name, arg, more, { view, store, toast, rerender }) {
  lifeStyles();
  const ctx = lifeContext({ store, toast, rerender });
  // a render that finishes after the learner has moved on must not write (or run automations): ctx.current()
  const gen = ++generation, nav = globalThis.__gradifyRoute; ctx.current = () => gen === generation && nav === globalThis.__gradifyRoute;
  setVoiceAllowed(ctx.settings().connectors?.voice !== false);
  const env = { view, ctx };
  applyA11y(ctx.settings().a11y);
  refreshNotices(ctx);
  // "Add to Gradify Life" from the share sheet, a bookmarklet or a shortcut: #/lifeinbox?add=…
  const add = new URLSearchParams(location.hash.split("?")[1] || "").get("add");
  // a link can't save anything by itself: it fills the capture box, and you press Add
  const shared = add && name === "lifeinbox" ? Array.from(add).slice(0, 500).join("") : null;
  if (add) history.replaceState(null, "", "#/lifeinbox");
  // the device lock: sensitive areas, and records in them, need Face ID / Touch ID / a passkey first on this device
  const target = name === "life" && arg === "r" ? ctx.repo.get(more[0])?.domain : name === "life" ? arg : null;
  if (ctx.bioLocked() && target && SENSITIVE_ROUTES.has(target)) {
    view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Gradify Life", kickerIcon: "lock", title: `${domainOf(target).label} is locked`, sub: "This device asks for Face ID, Touch ID or your passcode before showing private areas." })}${widget({ icon: "lock", title: "Confirm it's you", body: `<p class="sub">Change this in Life security.</p>`, actions: `<button class="btn btn-light lg btn-sm" id="l-bio"><span>Unlock</span></button>` })}</section>`;
    view.querySelector("#l-bio").addEventListener("click", async () => { if (await bioCheck(ctx)) rerender(); });
    return;
  }
  if (name === "life" && arg === "r" && more[0]) return renderRecord(env, more[0]);
  if (name === "life" && arg && domainOf(arg)) return renderArea(env, arg);
  if (name === "life") return renderDashboard(env);
  if (name === "lifeinbox") { await renderInbox(env); if (shared) { const i = view.querySelector("#li-cap input"); if (i) { i.value = shared; i.dispatchEvent(new Event("input", { bubbles: true })); i.focus(); } } return; }
  if (name === "lifesetup") return renderSetup(env, arg || "you");
  if (TOOL_ROUTES.includes(name)) return renderTool(name, arg, more, env);
  return renderMore(name, arg, more, env);
}
