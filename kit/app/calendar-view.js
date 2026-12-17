// The planner's calendar (docs/PLANNER.md): day, week, month and agenda views of plan_blocks, with drag and drop,
// an editor that opens in place, quick add by typing, routines, priorities, links to lessons, filters, clashes,
// deadlines with revision before them, missed sessions recovered without guilt, a rebuilt plan previewed before
// anything changes, and whether the calendar you exported is up to date. The logic is kit/intel/planner.js.
//
//   mountCalendar(host, ctx)   ctx: { store, intel(), saveIntel(patch), toast, complete, rerender, items() (ranked work,
//                                     for rebuilding), minutes (the learner's daily time), subjects, extraDates
//                                     ([{ day, title, kind }]: the exam date, goals), smart (Gradify Pro planning), peak ({ from, to } hours
//                                     from the Rhythm Map: Gradify's sessions outside it are "Optional review") }
//
// Nothing moves on its own here: a drag is the learner's own move (and pins a Gradify block where they put it), and
// every change Gradify proposes is shown first.
import { esc } from "../core/text.js";
import { uiIcon as ic } from "../ui/icons.js";
import { openModal } from "../ui/overlay.js";
import { toast as say } from "../ui/feedback.js";
import { DAY, dayKey, hhmm, minuteOf } from "../intel/memory.js";
import { windowsFor } from "../intel/schedule.js";
import { findDate } from "../intel/nlp.js";
import { optionalLabel } from "../intel/pace.js";
import { TYPES, REPEATS, withMeta, typeOf, subjectOf, sourceOf, monthCells, rangeOf, stepDay, agenda, sortBlocks, filterBlocks, facets, conflicts, clashesWith, moveTo, fitLength, freeMinutes, expandRoutine, repeatDays, routineLine, missedOf, recover, regenerate, diffLine, deadlinesAhead, prepFor, explain, syncStatus, exportRecord, parseQuick, addDays, DATES, IMPORTED, exportRange, exportable, orphansOf } from "../intel/planner.js";

const VIEWS = [["day", "Day"], ["week", "Week"], ["month", "Month"], ["agenda", "Agenda"]];
const SOURCES = [["mine", "Yours"], ["gradify", "Gradify's"], ["calendar", "Your calendar"], ["dates", "Exams and deadlines"]];
const LENGTHS = [15, 25, 30, 45, 60, 90];
const PREF = "gradify.cal";
const readPref = () => { try { return JSON.parse(localStorage.getItem(PREF)) || {}; } catch { return {}; } };
const writePref = (p) => { try { localStorage.setItem(PREF, JSON.stringify(p)); } catch { /* storage off: the view resets */ } };
const dl = (d, o = { weekday: "short", day: "numeric", month: "short" }) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", o);
const mins = (n) => (n >= 60 ? `${Math.floor(n / 60)} h${n % 60 ? ` ${n % 60} min` : ""}` : `${n} min`);
const len = (b) => b.end_min - b.start_min;
const allDay = (b) => len(b) >= 1440 || b.cal === "allday";
const rid = () => `r${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
/** what a block can be linked to: the lessons and courses the learner has been in, and the study screens */
function linkOptions() {
  let rec = []; try { rec = JSON.parse(localStorage.getItem("gradify.recent") || "[]"); } catch { /* none */ }
  const seen = new Set(), out = [];
  for (const r of rec) { if (!r?.href || seen.has(r.href)) continue; seen.add(r.href); out.push({ href: r.href, title: r.title ? `${r.title}${r.course && r.course !== r.title ? ` · ${r.course}` : ""}` : r.course || r.href }); if (out.length >= 12) break; }
  return [...out, { href: "#/review", title: "Flashcards due" }, { href: "#/revise", title: "Revision Centre" }];
}

// rebuild state outlives one calendar: a rebuild in progress, or a recovery still to finish, holds across visits to Plan
const REBUILD = { busy: 0, retry: null, owner: null, retryOf: null, notice: null };

export async function mountCalendar(host, ctx) {
  const pref = readPref(), phone = matchMedia("(max-width: 700px)").matches;
  const today = dayKey(Date.now());
  const S = { view: pref.view || (phone ? "agenda" : "week"), day: today, f: { done: true, ...(pref.f || {}) }, blocks: [], all: [] };
  const intel = () => ctx.intel();
  const bmeta = () => intel().bmeta || {};
  const routines = () => intel().routines || [];
  // Gradify's own sessions outside the learner's best window (ctx.peak, from the Rhythm Map) are "Optional review": they
  // carry that label and never count as missed. The learner's own sessions are theirs and are never relabelled.
  const optional = (b) => (b.auto && !b.done ? optionalLabel(b, ctx.peak || null) : null);
  const missedNow = () => missedOf(S.all.filter((b) => !b.m.letgo && !optional(b)), Date.now());

  // ---------- data ----------
  // one load at a time: two at once could each make the same routine session before either records it
  let loading = Promise.resolve();
  function load() { const run = loading.then(loadNow); loading = run.catch(() => {}); return run; }
  async function loadNow() {
    const [from, to] = rangeOf(S.view, S.day);
    // the whole export window too, so what's shown, what's exported and the sync status all see the same plan
    const [elo, ehi] = exportRange(today), lo = [from, elo].sort()[0], hi = [to, ehi].sort().reverse()[0];
    // a failed read is not an empty plan: the last good copy stays, marked stale, and nothing is exported from it
    let raw;
    try { raw = await ctx.store.listBlocks(lo, hi); S.stale = false; }
    catch (e) { S.stale = true; throw e; }
    // routines: the next two weeks of each are always in the plan (made once; a day deleted from one stays deleted)
    const made = [];
    // a copy an interrupted load made but couldn't link gets its link back, so moving or deleting it works as usual
    const orphans = routines().flatMap((r) => orphansOf(r, withMeta(raw, bmeta()), today, addDays(today, 13)).map((b) => [b.id, { rule: r.id, type: r.type, link: r.link, d: b.day }]));
    if (orphans.length) await setMetaMany(orphans).catch(() => {});
    for (const r of routines()) for (const b of expandRoutine(r, withMeta(raw, bmeta()), today, addDays(today, 13))) {
      const { m, ...row } = b; const saved = await ctx.store.saveBlock(row).catch(() => null);
      if (saved) { made.push([saved.id, { ...m, d: saved.day }]); raw.push(saved); }
    }
    // if the routine links can't be kept, the new sessions go again: unlinked, the next load would make them twice
    if (made.length) {
      try { await setMetaMany(made); }
      catch (e) { for (const [id] of made) await ctx.store.deleteBlock(id).catch(() => {}); throw e; }
    }
    S.all = withMeta(raw, bmeta());
    S.blocks = S.all.filter((b) => b.day >= from && b.day <= to);
  }
  // a block's extras, kept in the learner's planning settings (with its day, so old ones can be dropped)
  async function setMetaMany(pairs) {
    const cur = { ...bmeta() }, cut = addDays(today, -90);
    for (const [id, patch] of pairs) { const next = { ...cur[id], ...patch }; for (const k of Object.keys(next)) if (next[k] == null || next[k] === false || next[k] === "") delete next[k]; if (Object.keys(next).filter((k) => k !== "d").length) cur[id] = next; else delete cur[id]; }
    for (const [id, v] of Object.entries(cur)) if (v.d && v.d < cut) delete cur[id];
    await ctx.saveIntel({ bmeta: cur });
  }
  const setMeta = (id, patch) => setMetaMany([[id, patch]]);
  const strip = (b) => { const { m, ...row } = b; return row; };
  async function saveRow(b, patch) { return ctx.store.saveBlock({ ...strip(b), ...patch }); }
  const refresh = async () => {
    try { await load(); }
    catch { say("Couldn't load your plan just now. You're seeing the last copy; nothing has changed.", { key: "pc-load", tone: "warn", action: { label: "Try again", run: () => refresh() } }); }
    paint();
  };

  // ---------- painting ----------
  const subjects = () => [...new Set([...(ctx.subjects || []), ...Object.values(bmeta()).map((m) => m.subject).filter(Boolean)])];
  const visible = () => filterBlocks(S.blocks, S.f, subjects());
  const clash = () => conflicts(S.all.filter((b) => b.day >= today));
  function card(b, { compact = false } = {}) {
    const src = sourceOf(b), t = typeOf(b), cl = clash().get(b.id), wd = allDay(b);
    const badges = [b.m.prio ? `<span class="pc-b prio" title="Priority: never moved">${ic("flag")}</span>` : "", b.m.rule ? `<span class="pc-b" title="Part of a routine">${ic("repeat")}</span>` : "", b.m.link ? `<span class="pc-b" title="Linked to ${esc(b.m.link.title)}">${ic("link")}</span>` : "", b.m.pinned ? `<span class="pc-b" title="Pinned where you put it">${ic("pin")}</span>` : "", src === "gradify" ? `<span class="pc-b" title="Planned by Gradify">${ic("sparkles")}</span>` : "", cl ? `<span class="pc-b warn" title="Overlaps something else">${ic("alert")}</span>` : ""].join("");
    const when = wd ? "All day" : `${hhmm(b.start_min)}–${hhmm(b.end_min)}`;
    const label = `${b.title}, ${dl(b.day, { weekday: "long", day: "numeric", month: "long" })}, ${when}${wd ? "" : `, ${mins(len(b))}`}${b.done ? ", done" : ""}${opt ? `, ${opt.toLowerCase()}` : ""}${b.m.prio ? ", priority" : ""}${cl ? ", overlaps something else" : ""}`;
    const canDone = (b.cal || "study") === "study", opt = optional(b);
    return `<div class="pc-card src-${src} ty-${t}${b.done ? " done" : ""}${cl ? " clash" : ""}${compact ? " compact" : ""}" data-id="${esc(b.id)}" ${src === "calendar" || src === "dates" ? "" : 'draggable="true"'}>
      ${canDone ? `<button type="button" class="pc-tick" data-tick aria-pressed="${b.done}" aria-label="${b.done ? "Mark not done" : "Mark done"}: ${esc(b.title)}">${ic("check")}</button>` : ""}
      <button type="button" class="pc-main" aria-label="${esc(label)}. Open to edit${src === "calendar" || src === "dates" ? "" : "; Alt and arrow keys move it"}"><b>${esc(b.title)}</b>${compact ? "" : `<small><span>${when}</span>${wd ? "" : `<span>${mins(len(b))}</span>`}${opt ? `<span class="pc-opt" title="Outside the time your answers usually go best. Do it if it suits you; skipping it isn't a miss.">${esc(opt)}</span>` : ""}${badges}</small>`}</button></div>`;
  }
  const freeLine = (d) => { if (!windowsFor(d, intel()).length) return `<span class="pc-rest">Rest day</span>`; const f = freeMinutes(d, intel(), S.all, Date.now()); return d < today ? "" : `<span>${f ? `${mins(f)} free` : "No free time"}</span>`; };
  const planned = (list) => list.filter((b) => (b.cal || "study") === "study").reduce((a, b) => a + len(b), 0);

  function weekHtml() {
    const vis = visible();
    const [w0] = rangeOf("week", S.day);
    return `<div class="pc-week">${Array.from({ length: 7 }, (_, k) => addDays(w0, k)).map((d) => { const list = sortBlocks(vis.filter((b) => b.day === d)), p = planned(list);
      return `<section class="pc-day${d === today ? " today" : ""}${d < today ? " past" : ""}" data-drop-day="${d}" aria-label="${esc(dl(d, { weekday: "long", day: "numeric", month: "long" }))}">
        <header><button type="button" class="pc-dname" data-goto="${d}" title="Open this day"><b>${dl(d, { weekday: "short" })}</b><span>${dl(d, { day: "numeric", month: "short" })}</span></button>
          <button type="button" class="pc-add" data-add="${d}" aria-label="Add on ${esc(dl(d, { weekday: "long" }))}" title="Add">${ic("plus")}</button></header>
        <p class="pc-meta">${p ? `<span>${mins(p)} planned</span>` : ""}${freeLine(d)}</p>
        <div class="pc-list">${list.map((b) => card(b)).join("") || `<button type="button" class="pc-empty" data-add="${d}">${d < today ? "" : "Free: add something, or leave it"}</button>`}</div></section>`; }).join("")}</div>`;
  }
  function dayHtml() {
    const d = S.day, list = sortBlocks(visible().filter((b) => b.day === d)), timed = list.filter((b) => !allDay(b)), whole = list.filter(allDay);
    const wins = windowsFor(d, intel());
    const from = Math.min(7 * 60, ...timed.map((b) => b.start_min), ...wins.map((w) => w.from)), to = Math.max(22 * 60, ...timed.map((b) => b.end_min), ...wins.map((w) => w.to));
    const a = Math.floor(from / 60) * 60, z = Math.ceil(to / 60) * 60, H = 26; // px per half hour
    // side-by-side lanes for blocks that overlap
    const lanes = []; const laneOf = new Map();
    for (const b of timed) { let i = lanes.findIndex((end) => end <= b.start_min); if (i < 0) { lanes.push(0); i = lanes.length - 1; } lanes[i] = b.end_min; laneOf.set(b.id, i); }
    const n = Math.max(1, lanes.length), nowMin = minuteOf(Date.now());
    const slots = []; for (let t = a; t < z; t += 30) slots.push(t);
    return `<div class="pc-dayview">
      <header class="pc-dvh"><button type="button" class="cp-pill" data-add="${d}">${ic("plus")} Add</button><div><b>${dl(d, { weekday: "long", day: "numeric", month: "long" })}</b><p class="pc-meta">${planned(list) ? `<span>${mins(planned(list))} planned</span>` : ""}${freeLine(d)}${wins.length ? `<span>Study time ${wins.map((w) => `${hhmm(w.from)}–${hhmm(w.to)}`).join(", ")}</span>` : ""}</p></div></header>
      ${whole.length ? `<div class="pc-allday">${whole.map((b) => card(b, { compact: true })).join("")}</div>` : ""}
      <div class="pc-grid" style="--rows:${slots.length};--h:${H}px">
        ${slots.map((t) => `<button type="button" class="pc-slot${t % 60 ? "" : " hour"}${wins.some((w) => t >= w.from && t < w.to) ? " avail" : ""}" data-slot="${t}" data-drop-day="${d}" tabindex="-1" aria-hidden="true"><span>${t % 60 ? "" : hhmm(t)}</span></button>`).join("")}
        ${d === today && nowMin >= a && nowMin < z ? `<i class="pc-now" style="top:${((nowMin - a) / 30) * H}px" aria-hidden="true"></i>` : ""}
        <div class="pc-lanes">${timed.map((b) => `<div class="pc-pos" style="top:${((b.start_min - a) / 30) * H}px;height:${Math.max(H - 2, (len(b) / 30) * H - 2)}px;left:calc(${(laneOf.get(b.id) / n) * 100}% + 2px);width:calc(${100 / n}% - 4px)">${card(b, { compact: len(b) < 40 })}</div>`).join("")}</div>
      </div>
      ${list.length ? "" : `<p class="pc-calm">Nothing planned${wins.length ? ". Click a time to add something, or keep the day free." : ": a rest day."}</p>`}</div>`;
  }
  function monthHtml() {
    const vis = visible(), mon = S.day.slice(0, 7);
    return `<div class="pc-month" role="group" aria-label="${esc(dl(S.day, { month: "long", year: "numeric" }))}">
      ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((w) => `<span class="pc-wd" aria-hidden="true">${w}</span>`).join("")}
      ${monthCells(S.day).map((d) => { const list = sortBlocks(vis.filter((b) => b.day === d)), shown = list.slice(0, 3);
        const dates = list.filter((b) => DATES.includes(b.cal));
        return `<div class="pc-cell${d.slice(0, 7) === mon ? "" : " out"}${d === today ? " today" : ""}${d < today ? " past" : ""}" data-drop-day="${d}">
          <button type="button" class="pc-num" data-goto="${d}" aria-label="${esc(dl(d, { weekday: "long", day: "numeric", month: "long" }))}${list.length ? `, ${list.length} planned` : ""}${dates.length ? `, ${esc(dates.map((x) => x.title).join(", "))}` : ""}">${Number(d.slice(8))}</button>
          ${shown.map((b) => `<div class="pc-chip src-${sourceOf(b)}${b.done ? " done" : ""}" data-id="${esc(b.id)}" ${sourceOf(b) === "calendar" || sourceOf(b) === "dates" ? "" : 'draggable="true"'} tabindex="0" role="button" aria-label="${esc(`${b.title}, ${allDay(b) ? "all day" : hhmm(b.start_min)}`)}">${allDay(b) ? "" : `<time>${hhmm(b.start_min)}</time>`}${esc(b.title)}</div>`).join("")}
          ${list.length > 3 ? `<button type="button" class="pc-more" data-goto="${d}">+${list.length - 3} more</button>` : ""}</div>`; }).join("")}</div>`;
  }
  function agendaHtml() {
    const [from, to] = rangeOf("agenda", S.day), groups = agenda(visible(), from, to);
    if (!groups.length) return `<p class="pc-calm">Nothing in the next four weeks${S.f.subject || S.f.type || S.f.source ? " that matches the filters" : ""}. That's allowed: add something when you want to.</p>`;
    return `<ol class="pc-agenda">${groups.map((g) => `<li data-drop-day="${g.day}"><h3><button type="button" data-goto="${g.day}">${g.day === today ? "Today" : g.day === addDays(today, 1) ? "Tomorrow" : dl(g.day, { weekday: "long" })} <span>${dl(g.day, { day: "numeric", month: "long" })}</span></button><em>${planned(g.items) ? mins(planned(g.items)) : ""}</em></h3>
      <div class="pc-list">${g.items.map((b) => card(b)).join("")}</div></li>`).join("")}</ol>`;
  }

  // gentle notices: missed sessions (never "overdue"), deadlines, clashes
  function noticesHtml() {
    const missed = missedNow();
    const dls = deadlinesAhead(S.all, { now: Date.now(), extra: ctx.extraDates || [] }).slice(0, 4);
    const nClash = [...clash().keys()].filter((id) => S.blocks.some((b) => b.id === id)).length;
    return `${missed.length ? `<div class="pc-note calm" role="status"><span class="pc-ni">${ic("route")}</span><div><b>${missed.length === 1 ? `“${esc(missed[0].title)}” didn't happen` : `${missed.length} sessions didn't happen`}. That's fine.</b><p>Give ${missed.length === 1 ? "it" : "them"} a new time, or let ${missed.length === 1 ? "it" : "them"} go. Nothing else in your plan changes.</p></div>
      <div class="pc-nact"><button type="button" class="cp-pill dark" data-recover>Find new times</button><button type="button" class="cp-pill" data-recover-tomorrow>Tomorrow</button><button type="button" class="cp-pill" data-letgo>Let ${missed.length === 1 ? "it" : "them"} go</button></div></div>` : ""}
      ${dls.length ? `<div class="pc-dls" aria-label="Exams and deadlines">${dls.map((x, i) => `<div class="pc-dl ${x.daysLeft <= 7 ? "near" : ""}"><span class="pc-dln">${x.daysLeft === 0 ? "Today" : x.daysLeft === 1 ? "Tomorrow" : `${x.daysLeft} days`}</span><b>${esc(x.title)}</b><small>${esc(x.kind === "exam" ? "Exam" : x.kind === "goal" ? "Goal" : "Deadline")} · ${dl(x.day)} · ${x.planned ? `${mins(x.planned)} of study planned before it` : "nothing planned before it yet"}</small>${x.daysLeft >= 2 ? `<button type="button" class="cp-pill" data-prep="${i}">Plan revision for it</button>` : ""}</div>`).join("")}</div>` : ""}
      ${nClash ? `<p class="pc-clashline">${ic("alert")} ${nClash} ${nClash === 1 ? "session overlaps" : "sessions overlap"} something else here. Open ${nClash === 1 ? "it" : "one"} to move it, or leave it if that's fine.</p>` : ""}`;
  }
  function toolbarHtml() {
    const [from, to] = rangeOf(S.view, S.day), F = facets(S.all.filter((b) => b.day >= addDays(today, -7)), subjects());
    const title = S.view === "day" ? dl(S.day, { weekday: "long", day: "numeric", month: "long" }) : S.view === "month" ? dl(S.day, { month: "long", year: "numeric" }) : S.view === "week" ? `${dl(from, { day: "numeric", month: "short" })} – ${dl(to, { day: "numeric", month: "short" })}` : `From ${dl(from, { day: "numeric", month: "long" })}`;
    const nf = ["subject", "type", "source"].filter((k) => S.f[k]).length + (S.f.done === false ? 1 : 0);
    const sync = intel().calExport && !S.stale ? syncStatus(S.all.filter((b) => b.day >= exportRange(today)[0]), intel().calExport, today) : null;
    return `<div class="pc-bar">
      <div class="pc-nav"><button type="button" class="pc-ib" data-step="-1" aria-label="Earlier">${ic("left")}</button><button type="button" class="cp-pill" data-today>Today</button><button type="button" class="pc-ib" data-step="1" aria-label="Later">${ic("right")}</button><h3 class="pc-title" aria-live="polite">${esc(title)}</h3></div>
      <div class="gx-seg pc-views" role="group" aria-label="Calendar view">${VIEWS.map(([v, l]) => `<button type="button" data-view="${v}" aria-pressed="${S.view === v}">${l}</button>`).join("")}</div>
      <div class="pc-tools">
        <details class="pc-filter"><summary class="cp-pill">${ic("grid")} Filter${nf ? ` <em>${nf}</em>` : ""}</summary><div class="pc-fbox">
          <label><span>Subject</span><select data-f="subject"><option value="">Any</option>${F.subjects.map(([s]) => `<option ${S.f.subject === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></label>
          <label><span>Task</span><select data-f="type"><option value="">Any</option>${TYPES.filter(([t]) => F.types.some(([x]) => x === t)).map(([t, l]) => `<option value="${t}" ${S.f.type === t ? "selected" : ""}>${l}</option>`).join("")}${F.types.some(([x]) => x === "date") ? `<option value="date" ${S.f.type === "date" ? "selected" : ""}>Exams and deadlines</option>` : ""}</select></label>
          <label><span>Whose</span><select data-f="source"><option value="">Everything</option>${SOURCES.map(([s, l]) => `<option value="${s}" ${S.f.source === s ? "selected" : ""}>${l}</option>`).join("")}</select></label>
          <label class="pc-chk"><input type="checkbox" data-f="done" ${S.f.done !== false ? "checked" : ""}> Show what's done</label>
          ${nf ? `<button type="button" class="cp-pill" data-fclear>Clear filters</button>` : ""}</div></details>
        ${ctx.print ? `<button type="button" class="cp-pill" data-print-pages title="Print your plan as planner pages, or save a PDF">${ic("book")} Print pages</button>` : ""}
        ${ctx.smart ? `<button type="button" class="cp-pill" data-replan title="Rebuild Gradify's sessions, with a preview first">${ic("sparkles")} Rebuild plan</button>` : ""}
        ${sync ? `<button type="button" class="pc-sync ${sync.upToDate ? "ok" : ""}" data-export-now title="${sync.upToDate ? "Your exported calendar matches this plan" : "Export again to bring your calendar up to date"}">${ic(sync.upToDate ? "check" : "cloud")} ${sync.upToDate ? "Calendar up to date" : `${sync.added + sync.changed + sync.removed.length} ${sync.added + sync.changed + sync.removed.length === 1 ? "change" : "changes"} not in your calendar`}</button>` : ""}
      </div></div>
      <form class="pc-quick" data-quick autocomplete="off"><label class="sr-only" for="pc-q">Add to your plan</label><span class="pc-qi" aria-hidden="true">${ic("plus")}</span><input id="pc-q" name="q" maxlength="120" placeholder="Add: e.g. Biology flashcards tomorrow 5pm 30m"><output class="pc-qp" data-qp></output><button type="submit" class="cp-pill dark">Add</button></form>`;
  }
  function paint() {
    const body = S.view === "day" ? dayHtml() : S.view === "month" ? monthHtml() : S.view === "agenda" ? agendaHtml() : weekHtml();
    const focus = document.activeElement?.closest?.("[data-id]")?.dataset.id;
    host.innerHTML = `${toolbarHtml()}<div class="pc-notes">${noticesHtml()}</div><div class="pc-body view-${S.view}">${body}</div>`;
    if (focus) { const el = host.querySelector(`[data-id="${CSS.escape(focus)}"]`); (el?.querySelector(".pc-main") || el)?.focus(); }
    host.querySelector(".pc-dayview .pc-grid")?.querySelector(".pc-slot.avail")?.scrollIntoView?.({ block: "nearest" });
  }
  const remember = () => writePref({ view: S.view, f: S.f });

  // ---------- changing things (each with undo) ----------
  const byId = (id) => S.all.find((b) => b.id === id);
  // a routine's session moved to another day: its own day is marked done-with, or the routine would make it again
  async function leaveDay(b, newDay) {
    if (!b.m?.rule || !newDay || newDay === b.day) return;
    await ctx.saveIntel({ routines: routines().map((r) => (r.id === b.m.rule ? { ...r, skip: [...new Set([...(r.skip || []), b.day])].slice(-60) } : r)) });
  }
  async function place(b, move, { why = "Moved", pin = true } = {}) {
    const { id: _id, ...patch } = move;
    await leaveDay(b, patch.day);
    const before = { day: b.day, start_min: b.start_min, end_min: b.end_min };
    const next = { ...b, ...patch }, clashes = clashesWith(next, S.all);
    await saveRow(b, patch);
    // a Gradify session the learner moved is theirs now: it stays where they put it
    if (pin && b.auto && !b.m.pinned) await setMeta(b.id, { pinned: true, d: next.day });
    else if (b.m && Object.keys(b.m).length) await setMeta(b.id, { d: next.day });
    await refresh();
    say({ html: `${why}: <b>${esc(b.title)}</b> → ${esc(dl(next.day))}${allDay(next) ? "" : ` ${hhmm(next.start_min)}`}${clashes.length ? `. It overlaps ${esc(clashes[0].title)}` : ""}.` }, { key: "pc", undo: async () => { await saveRow({ ...b, ...patch }, before); await refresh(); } });
  }
  // a second click while the first is saving does nothing (so completion is never recorded twice)
  const ticking = new Set();
  async function tick(b) {
    if (ticking.has(b.id)) return;
    ticking.add(b.id);
    try {
      const was = b.done;
      await saveRow(b, { done: !was });
      // the saved state is kept here at once, so a reload that fails can't leave it looking undone (and countable again)
      for (const x of [S.all, S.blocks]) { const y = x.find((z) => z.id === b.id); if (y) y.done = !was; }
      if (!was) { if (ctx.onDone) await ctx.onDone(strip(b)); else ctx.complete?.("Session done", { sub: b.title }); }
      await refresh();
    } finally { ticking.delete(b.id); }
  }
  async function remove(b) {
    await ctx.store.deleteBlock(b.id);
    // deleting one day of a routine keeps that day free (the routine doesn't put it back)
    if (b.m.rule) await ctx.saveIntel({ routines: routines().map((r) => (r.id === b.m.rule ? { ...r, skip: [...(r.skip || []), b.day].slice(-60) } : r)) });
    await refresh();
    say({ html: `Deleted <b>${esc(b.title)}</b>.` }, { key: "pc", undo: async () => { const { id: _i, ...row } = strip(b); const back = await ctx.store.saveBlock(row); if (Object.keys(b.m).length) await setMeta(back.id, { ...b.m, d: b.day }); await refresh(); } });
  }

  // ---------- the editor: everything about a block, in place ----------
  function editor(b, { create = null } = {}) {
    const isNew = !b, src = b ? sourceOf(b) : "mine", fixed = src === "calendar" || src === "dates";
    const v = b ? { title: b.title, day: b.day, start: b.start_min, mins: len(b), prio: Boolean(b.m.prio), type: b.m.type || "", link: b.m.link?.href || "", repeat: "", done: b.done } : { title: "", day: S.day < today ? today : S.day, start: 17 * 60, mins: 30, prio: false, type: "", link: "", repeat: "", done: false, ...create };
    const links = linkOptions(); if (b?.m.link && !links.some((l) => l.href === b.m.link.href)) links.unshift(b.m.link);
    const routine = b?.m.rule ? routines().find((r) => r.id === b.m.rule) : null;
    const cl = b ? clashesWith(b, S.all) : [];
    const body = `<form class="pc-ed" data-ed>
      ${b ? `<p class="pc-why">${ic("sparkles")}<span><b>Why it's here.</b> ${esc(explain(b, { routines: routines() }))}</span></p>` : ""}
      ${cl.length ? `<p class="pc-why warn">${ic("alert")}<span>Overlaps ${cl.map((x) => `${esc(x.title)} (${hhmm(x.start_min)}–${hhmm(x.end_min)})`).join(", ")}.</span></p>` : ""}
      <label class="pc-f"><span>What</span><input name="title" required maxlength="120" value="${esc(v.title)}" ${fixed ? "readonly" : ""} placeholder="e.g. Biology flashcards"></label>
      ${fixed ? `<p class="small muted">${src === "calendar" ? "From your calendar file: change it in your own calendar, then import it again." : "An exam or deadline: Gradify plans revision before it."}</p>` : `
      <div class="pc-row"><label class="pc-f"><span>Day</span><input type="date" name="day" value="${v.day}" required></label><label class="pc-f"><span>At</span><input type="time" name="start" value="${hhmm(v.start)}" step="300" required></label></div>
      <div class="pc-f"><span>How long</span><div class="gx-seg" role="group" aria-label="How long">${LENGTHS.map((n) => `<button type="button" data-len="${n}" aria-pressed="${v.mins === n}">${mins(n)}</button>`).join("")}</div><input type="hidden" name="mins" value="${v.mins}"><button type="button" class="pc-link" data-fit>Fit it to the free time</button><output class="small muted" data-fitout></output></div>
      <div class="pc-quickmove">${b ? `<span>Move:</span><button type="button" class="cp-pill" data-mv="later">Later today</button><button type="button" class="cp-pill" data-mv="tomorrow">Tomorrow</button><button type="button" class="cp-pill" data-mv="free">Next free time</button>` : ""}</div>
      <div class="pc-row"><label class="pc-f"><span>Task</span><select name="type"><option value="">${esc(TYPES.find(([t]) => t === typeOf({ title: v.title, m: {} }))?.[1] || "Study")} (from its name)</option>${TYPES.map(([t, l]) => `<option value="${t}" ${v.type === t ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label class="pc-f"><span>Linked to</span><select name="link"><option value="">Nothing</option>${links.map((l) => `<option value="${esc(l.href)}" ${v.link === l.href ? "selected" : ""}>${esc(l.title)}</option>`).join("")}</select></label></div>
      <label class="pc-chk"><input type="checkbox" name="prio" ${v.prio ? "checked" : ""}> <span><b>Priority</b> · Gradify plans around it and never moves it</span></label>
      ${routine ? `<p class="pc-why">${ic("repeat")}<span>${esc(routineLine(routine))}. <button type="button" class="pc-link" data-stoprule>Stop the routine</button> (sessions already done stay)</span></p>`
        : `<label class="pc-f"><span>Repeat</span><select name="repeat">${REPEATS.map(([k, l]) => `<option value="${k}">${k === "weekly" ? `Every ${esc(dl(v.day, { weekday: "long" }))}` : l}</option>`).join("")}</select></label>`}
      ${b?.m.link ? `<p><a class="pc-link" href="${esc(b.m.link.href)}">${ic("link")} Open ${esc(b.m.link.title)}</a></p>` : ""}`}
    </form>`;
    const actions = fixed ? [{ label: "Close" }] : [
      ...(b ? [{ label: "Delete", danger: true, run: () => { remove(b); } }, { label: b.done ? "Not done" : "Done", run: () => { tick(b); } }] : []),
      { label: "Cancel" }, { label: isNew ? "Add it" : "Save", primary: true, run: () => { save(); return false; } }];
    const dlg = openModal({ title: isNew ? "Add to your plan" : fixed ? b.title : "Edit", body, actions, size: "md" });
    const form = dlg.box.querySelector("[data-ed]");
    form.addEventListener("submit", (e) => { e.preventDefault(); save(); });
    const toMin = (t) => { const [h, m] = String(t).split(":").map(Number); return h * 60 + m; };
    const cur = () => ({ day: form.day.value, start_min: toMin(form.start.value), end_min: Math.min(1440, toMin(form.start.value) + Number(form.mins.value)) });
    form.addEventListener("click", async (e) => {
      const L = e.target.closest("[data-len]");
      if (L) { form.mins.value = L.dataset.len; form.querySelectorAll("[data-len]").forEach((x) => x.setAttribute("aria-pressed", String(x === L))); return; }
      if (e.target.closest("[data-fit]")) {
        const n = fitLength({ ...(b || {}), id: b?.id || "new", ...cur() }, { intel: intel(), blocks: S.all, now: Date.now() });
        const out = form.querySelector("[data-fitout]");
        if (n == null) { out.textContent = "No free time at that start. Try another time."; return; }
        form.mins.value = n; form.querySelectorAll("[data-len]").forEach((x) => x.setAttribute("aria-pressed", String(Number(x.dataset.len) === n)));
        out.textContent = n === Number(v.mins) ? "It fits as it is." : `${mins(n)}: as much as fits before the next thing.`; return;
      }
      const mv = e.target.closest("[data-mv]")?.dataset.mv;
      if (mv && b) {
        const c = cur(); let to = null;
        if (mv === "tomorrow") to = { day: addDays(c.day < today ? today : c.day, 1) };
        if (mv === "later") { const nowM = Math.ceil(minuteOf(Date.now()) / 15) * 15 + 15; to = { day: today, start: Math.max(nowM, c.day === today ? c.start_min + 60 : 0) }; }
        if (mv === "free") { const r = recover([{ ...b, ...c }], { blocks: S.all, intel: intel(), minutes: ctx.minutes, now: Date.now() }); if (!r.moves.length) { say("No free time in the next week. Try another day or time.", { key: "pc" }); return; } const t = r.moves[0].to; to = { day: t.day, start: t.start_min }; }
        if (to) { dlg.close(); place(b, moveTo({ ...b, ...c }, to)); }
        return;
      }
      if (e.target.closest("[data-stoprule]") && routine) {
        await ctx.saveIntel({ routines: routines().map((r) => (r.id === routine.id ? { ...r, until: addDays(today, -1) } : r)) });
        // the routine's sessions still to come go; done ones and past ones stay
        for (const x of S.all.filter((y) => y.m.rule === routine.id && y.day >= today && !y.done)) await ctx.store.deleteBlock(x.id);
        dlg.close(); await refresh(); say({ html: `Stopped <b>${esc(routine.title)}</b>. The sessions you've done are kept.` }, { key: "pc" });
      }
    });
    async function save() {
      if (!form.reportValidity()) return;
      const c = cur(); if (!(c.end_min > c.start_min)) return;
      const title = form.title.value.trim(), link = links.find((l) => l.href === form.link.value) || null;
      const m = { prio: form.prio.checked ? 1 : null, type: form.type.value || null, link: link ? { href: link.href, title: link.title } : null };
      const repeat = form.repeat?.value || "";
      dlg.close();
      if (b) {
        const moved = c.day !== b.day || c.start_min !== b.start_min;
        await leaveDay(b, c.day);
        await saveRow(b, { ...c, title });
        await setMeta(b.id, { ...m, d: c.day, ...(moved && b.auto ? { pinned: true } : {}) });
        if (repeat) await addRoutine({ title, day: c.day, start: c.start_min, mins: c.end_min - c.start_min, repeat, m, first: b.id });
        await refresh(); say({ html: `Saved <b>${esc(title)}</b>.` }, { key: "pc" });
        return;
      }
      await add({ title, ...c }, m, repeat);
    }
  }
  async function addRoutine({ title, day, start, mins: n, repeat, m, first }) {
    const r = { id: rid(), title, days: repeatDays(repeat, day), start_min: start, mins: n, type: m.type || undefined, link: m.link || undefined, from: day };
    await ctx.saveIntel({ routines: [...routines(), r] });
    if (first) await setMeta(first, { rule: r.id, d: day });
    return r;
  }
  async function add(row, m = {}, repeat = "") {
    // the same thing at the same time on the same day already? don't add it twice
    const dupe = S.all.find((b) => b.day === row.day && b.start_min === row.start_min && b.title.trim().toLowerCase() === row.title.trim().toLowerCase());
    if (dupe) { say({ html: `<b>${esc(row.title)}</b> is already in your plan then.` }, { key: "pc" }); return; }
    const saved = await ctx.store.saveBlock({ ...row, cal: "study" });
    const clean = Object.fromEntries(Object.entries(m).filter(([, x]) => x != null));
    if (Object.keys(clean).length) await setMeta(saved.id, { ...clean, d: row.day });
    const routine = repeat ? await addRoutine({ title: row.title, day: row.day, start: row.start_min, mins: row.end_min - row.start_min, repeat, m, first: saved.id }) : null;
    await refresh();
    const cl = clashesWith(saved, S.all);
    const undo = async () => {
      if (routine) {
        await ctx.saveIntel({ routines: routines().filter((r) => r.id !== routine.id) });
        for (const x of S.all.filter((y) => y.m.rule === routine.id)) await ctx.store.deleteBlock(x.id);
      }
      await ctx.store.deleteBlock(saved.id).catch(() => {});
      await refresh();
    };
    say({ html: `Added <b>${esc(row.title)}</b>: ${esc(dl(row.day))} ${hhmm(row.start_min)}, ${mins(row.end_min - row.start_min)}${repeat ? `, ${esc(REPEATS.find(([k]) => k === repeat)[1].toLowerCase())}` : ""}${cl.length ? `. It overlaps ${esc(cl[0].title)}` : ""}.` }, { key: "pc", undo });
  }

  // ---------- proposals: shown first, applied only when the learner says ----------
  function proposal({ title, intro, rows, apply, applyLabel = "Make these changes" }) {
    openModal({ title, body: `<div class="pc-prop"><p class="sub">${intro}</p><ul class="pc-diff">${rows.join("") || `<li class="small muted">Nothing to change.</li>`}</ul></div>`, actions: [{ label: "Cancel" }, ...(rows.length ? [{ label: applyLabel, primary: true, run: () => { apply(); } }] : [])] });
  }
  const row = (kind, b, extra = "") => `<li class="pc-dr ${kind}"><span class="pc-dk">${kind === "add" ? "New" : kind === "remove" ? "Replaced" : kind === "move" ? "Move" : "Keep"}</span><span><b>${esc(b.title)}</b><small>${esc(dl(b.day))}${allDay(b) ? "" : ` · ${hhmm(b.start_min)}–${hhmm(b.end_min)}`}${extra}</small>${b.m?.why ? `<small class="pc-dwhy">${esc(b.m.why)}</small>` : ""}</span></li>`;
  async function recoverFlow(tomorrow = false) {
    const missed = missedNow();
    const r = recover(missed, { blocks: S.all, intel: intel(), minutes: ctx.minutes, now: Date.now(), tomorrow });
    const rows = r.moves.map((x) => row("move", { ...byId(x.id), ...x.to }, ` (was ${dl(x.from.day)})`));
    proposal({ title: "New times for what you missed", intro: `Each one goes in your free time${tomorrow ? " from tomorrow" : ""}, without making any day longer than you study. Nothing else moves.${r.unplaced.length ? ` ${r.unplaced.length} didn't fit this week: ${esc(r.unplaced.map((x) => x.title).join(", "))}. You can let ${r.unplaced.length === 1 ? "it" : "them"} go.` : ""}`, rows,
      apply: async () => { const undo = []; for (const x of r.moves) { const b = byId(x.id); undo.push([b, { day: b.day, start_min: b.start_min, end_min: b.end_min }]); await leaveDay(b, x.to.day); await saveRow(b, x.to); } await refresh(); say(`Moved ${r.moves.length} ${r.moves.length === 1 ? "session" : "sessions"}.`, { key: "pc", undo: async () => { for (const [b, p] of undo) await saveRow(b, p); await refresh(); } }); } });
  }
  async function letGo() {
    const missed = missedNow();
    await setMetaMany(missed.map((b) => [b.id, { letgo: true, d: b.day }]));
    await refresh();
    say({ html: `Let go. ${missed.length === 1 ? "It's" : "They're"} still in your history, and nothing's counted against you.` }, { key: "pc", undo: async () => { await setMetaMany(missed.map((b) => [b.id, { letgo: null }])); await refresh(); } });
  }
  function prepFlow(i) {
    const x = deadlinesAhead(S.all, { now: Date.now(), extra: ctx.extraDates || [] })[i]; if (!x) return;
    const adds = prepFor(x, { blocks: S.all, intel: intel(), minutes: ctx.minutes, now: Date.now(), sessions: x.daysLeft >= 10 ? 4 : x.daysLeft >= 5 ? 3 : 2, mins: 30 });
    proposal({ title: `Revision for ${x.title}`, intro: `Spaced out before ${dl(x.day, { weekday: "long", day: "numeric", month: "long" })}, in your free time, each marked a priority so it isn't moved. Change or remove any of them afterwards.${adds.length ? "" : " There's no free time before it: add study time in your hours, or plan it yourself."}`, rows: adds.map((b) => row("add", b)), applyLabel: "Add these sessions",
      apply: async () => { const made = []; for (const b of adds) { const { m, ...r } = b; const s = await ctx.store.saveBlock(r); made.push(s); await setMeta(s.id, { ...m, d: s.day }); } await refresh(); say(`Added ${made.length} revision ${made.length === 1 ? "session" : "sessions"}.`, { key: "pc", undo: async () => { for (const s of made) await ctx.store.deleteBlock(s.id); await refresh(); } }); } });
  }
  function replanFlow() {
    // one rebuild at a time, and none while a failed one still has sessions to put back (kept across visits to Plan);
    // the recovery's Try again is offered again here, in case its notice was dismissed
    if (REBUILD.busy) { say("Your plan is still being rebuilt. One moment.", { key: "pc" }); return; }
    if (REBUILD.retry) { REBUILD.notice?.close(true); REBUILD.notice = say("Some sessions from the last rebuild haven't been put back yet.", { key: "pc-recover", tone: "warn", timeout: Infinity, action: { label: "Try again", run: () => REBUILD.retry?.() } }); return; }
    let rest = [...(intel().rest || [])], days = 7;
    const names = [[1, "Mon"], [2, "Tue"], [3, "Wed"], [4, "Thu"], [5, "Fri"], [6, "Sat"], [0, "Sun"]];
    const dlg = openModal({ title: "Rebuild Gradify's plan", size: "lg", body: `<div class="pc-prop">
      <p class="sub">Gradify plans its sessions again from what's most worth doing now. <b>Yours stay exactly where they are</b>, and so do priorities, routines, pinned sessions, your calendar and anything done. Nothing changes until you say.</p>
      <div class="pc-prefs"><div class="pc-f"><span>Rest days (nothing planned)</span><div class="gx-seg" role="group" aria-label="Rest days">${names.map(([d, l]) => `<button type="button" data-rest="${d}" aria-pressed="${rest.includes(d)}">${l}</button>`).join("")}</div></div>
        <div class="pc-f"><span>How far ahead</span><div class="gx-seg" role="group" aria-label="How far ahead">${[[3, "3 days"], [7, "A week"], [14, "Two weeks"]].map(([n, l]) => `<button type="button" data-days="${n}" aria-pressed="${n === days}">${l}</button>`).join("")}</div></div>
        <p class="small muted">Up to ${mins(ctx.minutes)} a day, in your study hours (${esc((intel().weekday || []).map((w) => `${hhmm(w.from)}–${hhmm(w.to)}`).join(", ") || "none")} on weekdays). <a href="#/intel">Change your hours</a>.</p></div>
      <h4 class="brief-h">What would change</h4><p class="pc-sum" data-sum></p><ul class="pc-diff" data-diff></ul></div>`,
      actions: [{ label: "Cancel" }, { label: "Make these changes", primary: true, run: () => { apply(); } }] });
    let diff = null, seen = "";
    // what the preview was built from: if the plan changes before it's applied, it's shown again instead
    const planSig = () => S.all.map((b) => `${b.id}:${b.day}:${b.start_min}:${b.end_min}:${b.done ? 1 : 0}`).sort().join("|");
    const show = () => {
      const intel2 = { ...intel(), rest }; seen = planSig();
      diff = regenerate({ blocks: S.all, items: ctx.items(), intel: intel2, minutes: ctx.minutes, now: Date.now(), days });
      dlg.box.querySelector("[data-sum]").textContent = `${diffLine(diff)}.`;
      const all = [...diff.remove.map((b) => ["remove", b]), ...diff.add.map((b) => ["add", b])].sort((x, y) => (x[1].day + String(x[1].start_min).padStart(4, "0")).localeCompare(y[1].day + String(y[1].start_min).padStart(4, "0")));
      dlg.box.querySelector("[data-diff]").innerHTML = all.map(([k, b]) => row(k, b)).join("") || `<li class="small muted">Nothing would change: your plan already fits.</li>`;
    };
    dlg.box.addEventListener("click", (e) => {
      const r = e.target.closest("[data-rest]"), d = e.target.closest("[data-days]");
      if (r) { const n = Number(r.dataset.rest); rest = rest.includes(n) ? rest.filter((x) => x !== n) : [...rest, n]; r.setAttribute("aria-pressed", String(rest.includes(n))); show(); }
      if (d) { days = Number(d.dataset.days); dlg.box.querySelectorAll("[data-days]").forEach((x) => x.setAttribute("aria-pressed", String(x === d))); show(); }
    });
    show();
    // the preview can stay open while something else starts, so it checks again when applied
    const me = {};
    async function apply() {
      if (REBUILD.busy || REBUILD.retry) return replanFlow();
      // the lock is taken before the plan is read again, so no Undo can start between the check and the changes
      REBUILD.busy++; REBUILD.owner = me;
      try {
        // the plan is read again first (an Undo elsewhere may have changed it); if it can't be read, nothing is applied
        try { await load(); } catch { say("Couldn't check your plan just now, so nothing has changed. Try again in a moment.", { key: "pc", tone: "warn" }); return; }
        if (planSig() !== seen) { say("Your plan changed since this preview, so here it is again with the changes.", { key: "pc" }); setTimeout(replanFlow); return; }
        await applyNow();
      } finally { REBUILD.busy--; if (REBUILD.owner === me) REBUILD.owner = null; }
    }
    async function applyNow() {
      const prevRest = [...(intel().rest || [])];
      const removed = [], made = [], metaLeft = [];
      // putting a removed session back keeps its extras (link, task type, why) under its new id. Each step that
      // works is crossed off, so if one fails the learner is told and can try again for just what's left.
      const rollBack = async () => {
        for (const s of [...made]) { await ctx.store.deleteBlock(s.id); made.splice(made.indexOf(s), 1); }
        for (const b of [...removed]) {
          const { id: _i, ...row } = strip(b); const s = await ctx.store.saveBlock(row);
          removed.splice(removed.indexOf(b), 1);
          if (Object.keys(b.m || {}).length) metaLeft.push([s.id, { ...b.m, d: s.day }]);
        }
        if (metaLeft.length) { await setMetaMany(metaLeft); metaLeft.length = 0; }
      };
      // undoing, after a failure or on request: if it can't finish, say so and keep a way to finish it
      // (it resolves to "failed" then, so the Undo notice doesn't claim it was undone)
      // one recovery at a time: Undo and Try again share it, so a removed session is never put back twice
      let running = null, finished = false;
      // an undo running counts as busy too, so no rebuild starts until it's finished
      const restore = (then) => {
        // another rebuild (or another one's recovery) in progress: this one waits, and says so
        // (on its own key, so this rebuild's Undo notice stays); a different rebuild's unfinished recovery goes first too
        if (!running && ((REBUILD.busy && REBUILD.owner !== me) || (REBUILD.retry && REBUILD.retryOf !== me))) {
          say(REBUILD.busy ? "Your plan is still being rebuilt. Try again in a moment." : "Finish putting back the other rebuild first.", { key: "gx-undone", tone: "warn", ...(REBUILD.busy ? {} : { action: { label: "Try again", run: () => REBUILD.retry?.() } }) });
          return Promise.resolve("busy");
        }
        if (finished) return Promise.resolve();
        return (running ||= (async () => {
        REBUILD.busy++;
        let ok = true;
        // once it has all gone back, it's finished: its notice goes, and any later Try again or Undo does nothing
        try { await rollBack(); await then?.(); finished = true; REBUILD.notice?.close(true); REBUILD.notice = null; REBUILD.retry = null; REBUILD.retryOf = null; }
        catch { ok = false; REBUILD.retry = () => restore(then); REBUILD.retryOf = me; REBUILD.notice?.close(true); REBUILD.notice = say("Couldn't put your plan back just now. Some sessions may be missing until it finishes.", { key: "pc-recover", tone: "warn", timeout: Infinity, action: { label: "Try again", run: () => restore(then) } }); }
        await refresh().catch(() => {});
        return ok ? undefined : "failed";
      })().finally(() => { running = null; REBUILD.busy--; }));
      };
      try {
        // the new sessions first, then the old ones go: a failure part-way leaves the plan as it was
        for (const b of diff.add) { const { m, ...r } = b; const s = await ctx.store.saveBlock(r); made.push(s); if (m?.why || m?.link) await setMeta(s.id, { why: m.why, link: m.link, d: s.day }); }
        for (const b of diff.remove) { await ctx.store.deleteBlock(b.id); removed.push(b); }
        // the rest days are kept only once the plan has changed, so a failure leaves them as they were too
        await ctx.saveIntel({ rest });
      } catch {
        // the rest days go back too, in case they were saved before the failure (a write that landed but didn't reload)
        await restore(async () => { await ctx.saveIntel({ rest: prevRest }); say("Couldn't rebuild the plan just now, so nothing has changed. Try again in a moment.", { key: "pc", tone: "warn", action: { label: "Try again", run: () => replanFlow() } }); });
        return;
      }
      await refresh();
      say({ html: `Plan rebuilt: ${esc(diffLine(diff))}.` }, { key: "pc", undo: () => restore(() => ctx.saveIntel({ rest: prevRest })) });
    }
  }
  async function exportNow() {
    if (S.stale) { say("Your plan didn't load, so it can't be exported yet. Try again in a moment.", { key: "pc", tone: "warn", action: { label: "Try again", run: () => refresh() } }); return; }
    try { await exportPlan(ctx.store, { intel: intel(), saveIntel: ctx.saveIntel, today }); }
    catch { say("Couldn't read your plan to export it, so nothing was exported. Try again in a moment.", { key: "pc", tone: "warn" }); return; }
    paint();
    say("Exported. Open the file to update your calendar: each session keeps the same entry, so nothing is duplicated.", { key: "pc" });
  }

  // ---------- events ----------
  host.addEventListener("click", async (e) => {
    const t = e.target;
    if (t.closest("[data-tick]")) { e.stopPropagation(); const b = byId(t.closest("[data-id]").dataset.id); if (b) tick(b); return; }
    const v = t.closest("[data-view]"); if (v) { S.view = v.dataset.view; remember(); await refresh(); return; }
    const st = t.closest("[data-step]"); if (st) { S.day = stepDay(S.view, S.day, Number(st.dataset.step)); await refresh(); return; }
    if (t.closest("[data-today]")) { S.day = today; await refresh(); return; }
    const go = t.closest("[data-goto]"); if (go) { S.day = go.dataset.goto; S.view = "day"; remember(); await refresh(); return; }
    const addD = t.closest("[data-add]"); if (addD) { editor(null, { create: { day: addD.dataset.add } }); return; }
    const slot = t.closest("[data-slot]"); if (slot) { editor(null, { create: { day: S.day, start: Number(slot.dataset.slot) } }); return; }
    if (t.closest("[data-fclear]")) { S.f = { done: true }; remember(); paint(); return; }
    if (t.closest("[data-recover]")) return recoverFlow(false);
    if (t.closest("[data-recover-tomorrow]")) return recoverFlow(true);
    if (t.closest("[data-letgo]")) return letGo();
    const pr = t.closest("[data-prep]"); if (pr) return prepFlow(Number(pr.dataset.prep));
    if (t.closest("[data-replan]")) return replanFlow();
    if (t.closest("[data-export-now]")) return exportNow();
    if (t.closest("[data-print-pages]")) { const { openPrintPanel } = await import("../physical/print-view.js"); openPrintPanel({ store: ctx.store, today, ...ctx.print }); return; }
    const c = t.closest("[data-id]"); if (c) { const b = byId(c.dataset.id); if (b) editor(b); }
  });
  host.addEventListener("change", (e) => {
    const f = e.target.closest("[data-f]"); if (!f) return;
    const k = f.dataset.f; S.f = { ...S.f, [k]: k === "done" ? f.checked : f.value || undefined }; remember(); paint();
    host.querySelector(".pc-filter")?.setAttribute("open", "");
  });
  // quick add: typed, read as you type, added on Enter (the editor has everything else)
  host.addEventListener("input", (e) => {
    if (!e.target.matches("#pc-q")) return;
    const q = parseQuick(e.target.value, { findDate, now: Date.now() }), out = host.querySelector("[data-qp]");
    out.textContent = q.title ? `${dl(q.day || (S.day < today ? today : S.day))} · ${q.start != null ? hhmm(q.start) : "pick a time"} · ${mins(q.mins || 30)}` : "";
  });
  host.addEventListener("submit", async (e) => {
    if (!e.target.matches("[data-quick]")) return;
    e.preventDefault();
    const q = parseQuick(e.target.q.value, { findDate, now: Date.now() }); if (!q.title) return;
    const day = q.day || (S.day < today ? today : S.day), n = q.mins || 30;
    if (q.start == null) { editor(null, { create: { title: q.title, day, mins: n } }); e.target.q.value = ""; return; }
    await add({ title: q.title, day, start_min: q.start, end_min: Math.min(1440, q.start + n) });
    host.querySelector("#pc-q")?.focus();
  });
  // keyboard: Enter opens; Alt+←/→ a day, Alt+↑/↓ fifteen minutes
  host.addEventListener("keydown", (e) => {
    const c = e.target.closest?.("[data-id]"); if (!c || e.target.closest("[data-tick]")) return;
    const b = byId(c.dataset.id); if (!b) return;
    if ((e.key === "Enter" || e.key === " ") && e.target.tagName !== "BUTTON") { e.preventDefault(); editor(b); return; }
    if (!e.altKey || sourceOf(b) === "calendar" || sourceOf(b) === "dates") return;
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -15], ArrowDown: [0, 15] }[e.key]; if (!step) return;
    e.preventDefault();
    place(b, moveTo(b, { day: addDays(b.day, step[0]), start: b.start_min + step[1] }));
  });
  // drag and drop: onto a day keeps the time; onto a time in the day view sets it
  let dragId = null;
  host.addEventListener("dragstart", (e) => { const c = e.target.closest?.("[data-id][draggable]"); if (!c) return; dragId = c.dataset.id; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", dragId); c.classList.add("dragging"); });
  host.addEventListener("dragend", () => { dragId = null; host.querySelectorAll(".dragging, .drop-on").forEach((x) => x.classList.remove("dragging", "drop-on")); });
  host.addEventListener("dragover", (e) => { const z = e.target.closest?.("[data-drop-day]"); if (!z || !dragId) return; e.preventDefault(); host.querySelectorAll(".drop-on").forEach((x) => x !== z && x.classList.remove("drop-on")); z.classList.add("drop-on"); });
  host.addEventListener("dragleave", (e) => { const z = e.target.closest?.("[data-drop-day]"); if (z && !z.contains(e.relatedTarget)) z.classList.remove("drop-on"); });
  host.addEventListener("drop", async (e) => {
    const z = e.target.closest?.("[data-drop-day]"); const id = dragId || e.dataTransfer.getData("text/plain"); if (!z || !id) return;
    e.preventDefault(); const b = byId(id); if (!b) return;
    const to = { day: z.dataset.dropDay, ...(z.dataset.slot ? { start: Number(z.dataset.slot) } : {}) };
    if (to.day === b.day && (to.start == null || to.start === b.start_min)) return;
    place(b, moveTo(b, to));
  });

  await load(); paint();
  return { refresh };
}


/**
 * Export the plan as an .ics file: every session in the export window (the same one the calendar and the sync status
 * use), with sessions removed since the last export sent as cancelled. A failed read throws before anything is
 * downloaded or recorded, so it can never look like everything was removed.
 */
export async function exportPlan(store, { intel, saveIntel, today }) {
  const { toICS } = await import("../intel/ical.js");
  const all = await store.listBlocks(...exportRange(today));
  // a session is cancelled only once it's confirmed gone: each one the read didn't return is looked up by id, so a
  // session moved (or added) elsewhere mid-read is kept, not cancelled
  let st = syncStatus(all, intel.calExport, today);
  if (st.removed.length && store.blocksById) {
    const back = (await store.blocksById(st.removed)).filter((b) => b.day >= exportRange(today)[0] && !all.some((x) => x.id === b.id));
    if (back.length) { all.push(...back); st = syncStatus(all, intel.calExport, today); }
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([toICS(exportable(all, today), { cancelled: st.removed })], { type: "text/calendar" }));
  a.download = "gradify-plan.ics"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  await saveIntel({ calExport: exportRecord(all, today) });
  return st;
}
