// Gradify Life: tasks, search, analytics, settings and security (docs/product/LIFEOS.md).
//
//   #/lifetasks/<view>   every task view (today, upcoming, overdue, inbox, kanban, list, timeline, calendar, by
//                        priority, context, energy or area), saved views, bulk changes, swipe to finish or snooze
//   #/lifesearch?q=…     one search across every area, with kinds and plain queries ("bills over £100")
//   #/lifeanalytics      time, completion, planned vs actual, money, wellbeing, busy weeks, goals, habits, home
//   #/lifesettings       notifications (per area, quiet hours, digest), accessibility, density, accent, connectors
//   #/lifesecurity       end-to-end encryption, the device lock, sessions, two-step sign-in, devices, backups
// And what other Life screens share: voice capture, the "private records are locked" banner, Article 9 consent,
// the notices fed to the notification centre, the calendar export, and each record type's own tools.
import "../native/speech.js";   // the phone app's speech recogniser, in place before window.SpeechRecognition is read below
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { openModal, confirmDestructive } from "../ui/overlay.js";
import { domainOf } from "../life/domains.js";
import { permsOf } from "../life/privacy.js";
import { makeRule } from "../life/automation.js";
import { makeRecord } from "../life/model.js";
import { taskView, TASK_VIEWS, search, SEARCH_KINDS, bulk, makeView, CONTEXTS } from "../life/views.js";
import { timeByArea, plannedVsActual, completion, money, wellbeing, busyWeeks, goalIntelligence, habitIntelligence, household, patterns } from "../life/analytics.js";
import { notices, toIcs, notifyPrefs } from "../life/notices.js";
import { collisions, returnOpen } from "../life/intel.js";
import { budgets, emergencyFund, netWorth, debtPayoff, payoffPlan, splitBalances, meterUsage, rooms, intake, TEMPLATES, fromTemplate, toTemplate, connectorHealth, leaveBy } from "../life/depth.js";
import { passphraseProblem } from "../life/vault.js";
import { dayStats, finished, minsText, timeLeft } from "../life/taskhome.js";
import { hueOf, widget, listHtml, rowHtml, wireLife, when, gbp, statusHtml, pageHead, bio, complete, settleLife } from "./life-ui.js";

const DAY = 864e5;

// ---------- voice: the browser's own speech recognition, where there is one (Safari, Chrome) ----------
const Speech = typeof window !== "undefined" ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
let voiceAllowed = true, listening = null;
/** stop any dictation that's running (leaving the screen, or Voice switched off) */
export const stopVoice = () => { try { if (listening?.abort) listening.abort(); else listening?.stop?.(); } catch { /* already stopped */ } listening = null; };
if (typeof addEventListener !== "undefined") addEventListener("hashchange", stopVoice);
/** the Voice switch in Life settings › Connections: off means no microphone button anywhere in Life, and any dictation stops */
export const setVoiceAllowed = (on) => { voiceAllowed = on !== false; if (!voiceAllowed) stopVoice(); };
export const voiceButton = (id) => (Speech && voiceAllowed ? `<button type="button" class="l-mini l-voice" id="${id}" aria-label="Speak instead of typing" aria-pressed="false">${icon("mic")}</button>` : "");
/** dictate into an input or textarea; on a phone, speech may be processed by the browser's maker (Apple, Google) */
export function wireVoice(root, sel, input, { append = false, submit = false } = {}) {
  const b = root.querySelector(sel); if (!b || !Speech || !input || !voiceAllowed) return;
  let rec = null;
  b.addEventListener("click", () => {
    if (rec) { rec.stop(); return; }
    stopVoice(); rec = new Speech(); listening = rec; rec.lang = "en-GB"; rec.interimResults = true; rec.continuous = append;
    const base = append ? `${input.value}${input.value ? " " : ""}` : "";
    rec.onresult = (e) => { input.value = base + [...e.results].map((r) => r[0].transcript).join(" "); input.dispatchEvent(new Event("input", { bubbles: true })); };
    rec.onend = () => { b.setAttribute("aria-pressed", "false"); b.classList.remove("on"); if (listening === rec) listening = null; rec = null; if (submit && input.value.trim()) input.form?.requestSubmit(); };
    rec.onerror = () => rec?.stop();
    rec.start(); b.setAttribute("aria-pressed", "true"); b.classList.add("on"); haptic("tap");
  });
}

// ---------- the locked banner (end-to-end encryption on, not unlocked yet) ----------
export function lockedBanner(ctx) {
  // changes that couldn't be encrypted yet are shown, never silently kept only in memory
  const failed = ctx.crypt.on() && ctx.crypt.unlocked() ? ctx.crypt.failures() : [];
  // a change not stored at all (kept on this screen) and a record stored in plain text because it's too long are told apart
  const unsaved = failed.filter((f) => f.kind !== "tooBig"), long = failed.filter((f) => f.kind === "tooBig");
  if (unsaved.length) return `<div class="panel glass lw l-locked"><div class="lw-head"><h3>${icon("lock")} ${unsaved.length} private change${unsaved.length === 1 ? "" : "s"} not saved yet</h3></div><p class="sub">They couldn't be encrypted (${esc(unsaved[0].error)}). They're kept on this screen until they are: try again, and keep this tab open.</p><div class="lw-acts"><button class="btn btn-light lg btn-sm" id="l-retry-seal"><span>Try again</span></button></div></div>`;
  if (long.length) return `<div class="panel glass lw l-locked"><div class="lw-head"><h3>${icon("lock")} ${long.length} private record${long.length === 1 ? " isn't" : "s aren't"} encrypted</h3></div><p class="sub">${long.length === 1 ? "It's" : "They're"} saved, but too long to encrypt, so ${long.length === 1 ? "it's" : "they're"} stored unencrypted until you shorten ${long.length === 1 ? "its" : "their"} notes: ${long.map((f) => `<a href="#/life/r/${esc(f.key)}">${esc(f.title)}</a>`).join(", ")}.</p></div>`;
  if (!ctx.crypt.on() || ctx.crypt.unlocked()) return "";
  const n = ctx.crypt.lockedCount();
  return `<form class="panel glass lw l-locked" id="l-unlock">${`<div class="lw-head"><h3>${icon("lock")} ${n} private record${n === 1 ? "" : "s"} locked</h3></div><p class="sub">They're end-to-end encrypted. Unlock them on this device with your passphrase.</p>
    <div class="l-capture"><input name="p" type="password" autocomplete="current-password" aria-label="Passphrase" placeholder="Passphrase"><button class="btn btn-light lg btn-sm"><span>Unlock</span></button></div><p class="l-err sub" hidden></p>`}</form>`;
}
export function wireLocked(view, ctx) {
  view.querySelector("#l-retry-seal")?.addEventListener("click", async () => { await ctx.crypt.flush(); const left = ctx.crypt.failures().filter((f) => f.kind !== "tooBig").length; ctx.say(left ? `${left} still couldn't be encrypted.` : "Saved."); ctx.rerender(); });
  view.querySelector("#l-unlock")?.addEventListener("submit", async (e) => {
    e.preventDefault(); const err = e.target.querySelector(".l-err");
    try { await ctx.crypt.unlock(e.target.p.value); haptic("success"); ctx.rerender(); } catch (x) { err.hidden = false; err.textContent = x.message; haptic("warn"); }
  });
}

// ---------- Article 9: health, money and people need an explicit yes ----------
const WHY = { health: "Health records (sleep, mood, weight, medication, appointments) are special category data under UK GDPR Article 9.", finance: "Money records can reveal a lot about you, so they're treated with the same care.", relationships: "Records about people include other people's details (birthdays, contact notes). Keep only what they'd expect you to." };
/** ask before an area holding special category data is switched on; remembered, and withdrawable in Privacy */
export function consent(ctx, area) {
  const d = domainOf(area);
  if (!d?.sensitive || ctx.settings().consent?.[area]) return Promise.resolve(true);
  // only an explicit yes counts: "Not now", Escape or the close button all leave the area off
  const modal = openModal({ title: `Turn on ${d.label}?`, body: `<p class="gx-confirm">${esc(WHY[area] || "This area holds sensitive information.")} Gradify keeps it private: it's never shared, never used for adverts, and never sent to an AI. It syncs to your account so it's on your other devices; turn on end-to-end encryption in Security so only you can read it. You can withdraw this, and delete everything in the area, at any time in Life privacy.</p>`,
    actions: [{ label: "Not now", value: false }, { label: `Yes, turn on ${d.label}`, primary: true, value: true }] });
  return modal.done.then((v) => { if (v !== true) return false; ctx.saveSettings({ consent: { ...(ctx.settings().consent || {}), [area]: new Date().toISOString() } }); return true; });
}

// ---------- notifications: Life's notices in the app's notification centre ----------
export async function refreshNotices(ctx) {
  try {
    const { setLifeLive } = await import("./inbox-feed.js");
    if (!ctx.settings().setup) { setLifeLive([]); return; }
    const recs = ctx.records(), now = new Date();
    const items = notices(recs, { now, prefs: ctx.settings().notify, collisions: collisions({ records: recs, blocks: [], now }) });
    // a monthly nudge to download a backup, once there's something worth keeping
    const last = ctx.settings().lastBackup, month = now.toISOString().slice(0, 7);
    if (recs.length >= 20 && (!last || now - Date.parse(last) > 30 * DAY) && notifyPrefs(ctx.settings().notify).mode !== "off") items.push({ key: `life-backup-${month}`, kind: "deadline", cat: "info", title: "Back up your Life records", body: "A copy you keep, in case you ever need it. Life privacy › Export.", href: "app.html#/lifeprivacy" });
    setLifeLive(items);
  } catch (e) { console.warn("life notices", e); }
}

/** the calendar file: every dated Life record, for Apple, Google or Outlook Calendar */
export function downloadIcs(ctx) {
  const blob = new Blob([toIcs(ctx.records())], { type: "text/calendar" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "gradify-life.ics" });
  document.body.append(a); a.click(); a.remove(); haptic("success");
}

// ---------- tasks ----------
const hashQuery = () => new URLSearchParams(location.hash.split("?")[1] || "");
let selected = new Set();
let seg = "todo";   // the phone task list: To do or Done
const cardHtml = (r, sel) => { const d = domainOf(r.domain), done = r.status === "done", tl = done ? "" : timeLeft(r); return `<li class="l-swipe l-card lg-glass" data-id="${esc(r.id)}" style="--h:${hueOf(r.domain)}"><input type="checkbox" class="l-sel" aria-label="Select ${esc(r.title)}" ${sel.has(r.id) ? "checked" : ""}><button type="button" class="l-done" data-life="done" aria-pressed="${done}" aria-label="${done ? "Mark not done" : "Mark done"}: ${esc(r.title)}">${done ? icon("check") : ""}</button><a class="l-main l-card-main" href="#/life/r/${esc(r.id)}"><span class="l-tag">${esc(d?.label || "Task")}</span><b>${esc(r.title)}</b>${r.notes ? `<small>${esc(String(r.notes).slice(0, 90))}</small>` : ""}${tl ? `<span class="l-tl">${icon("clock")} ${esc(tl)}</span>` : ""}</a><span class="l-chev" aria-hidden="true">›</span></li>`; };
async function renderTasks({ view, ctx }, which) {
  const s = ctx.settings(), saved = s.views || [];
  const sv = saved.find((v) => v.id === which), viewName = sv?.view || (TASK_VIEWS.some(([k]) => k === which) ? which : "today");
  const recs = ctx.records();
  // a saved view with a base view keeps that view's groups and dates, filtered by its query; a query alone is a search
  const matching = sv?.q ? new Set(search(sv.q, recs, { kind: sv.kind === "all" ? null : sv.kind }).items.map((r) => r.id)) : null;
  const groups = sv?.q && !sv.view ? [{ key: "q", label: sv.name, items: recs.filter((r) => matching.has(r.id) && r.kind === "actionable") }]
    : taskView(recs, viewName, { now: new Date() }).map((g) => (matching ? { ...g, items: g.items.filter((r) => matching.has(r.id)) } : g)).filter((g) => g.items.length || viewName === "kanban");
  const ids = new Set(groups.flatMap((g) => g.items.map((r) => r.id))); selected = new Set([...selected].filter((id) => ids.has(id)));
  const kanban = viewName === "kanban" && !sv?.q;
  const row = (r) => `<li class="l-swipe" data-id="${esc(r.id)}"><input type="checkbox" class="l-sel" aria-label="Select ${esc(r.title)}" ${selected.has(r.id) ? "checked" : ""}>${rowHtml(r, { showDomain: true }).replace(/^<li[^>]*>|<\/li>$/g, "")}</li>`;
  const phone = !kanban && !sv?.q, st = dayStats(ctx.records(), groups.flatMap((g) => g.items), new Date());
  const today = new Date().toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
  view.innerHTML = `<section class="lifeos-page life-page${phone ? " lt-page lg-page" : ""}">${phone ? `<div class="lt-head"><div><h1 class="lg-title">Your tasks</h1><p class="sub">${esc(today)}</p></div><button class="btn btn-ghost lg btn-sm" type="button" data-life="add" data-domain="time"><span>+ Task</span></button></div>
      <div class="lt-seg lg-glass" role="group" aria-label="Show">${[["todo", "To do"], ["done", "Done"]].map(([k, l]) => `<button type="button" data-seg="${k}" aria-pressed="${seg === k}">${l}</button>`).join("")}</div>
      <div class="lt-stats lg-glass" role="group" aria-label="Today"><div><b>${st.done}/${st.total}</b><span>Done today</span></div><div><b>${st.left}</b><span>Left</span></div><div><b>${minsText(st.mins)}</b><span>Planned</span></div></div>
      ${st.focused ? `<p class="lt-focused">${minsText(st.focused)} focused today</p>` : ""}
      <p class="lt-tools"><button class="l-mini" type="button" id="lt-tpl">From a template</button><button class="l-mini" type="button" id="lt-save">Save this view</button></p>` : pageHead({ kicker: "Gradify Life", kickerIcon: "checklist", title: sv?.name || TASK_VIEWS.find(([k]) => k === viewName)?.[1] || "Tasks", sub: "Every task from every area. On a phone, swipe right to finish and left to snooze a day; press and hold to edit.",
      actions: `<button class="btn btn-ghost lg btn-sm" type="button" data-life="add" data-domain="time"><span>+ Task</span></button><button class="btn btn-ghost lg btn-sm" type="button" id="lt-tpl"><span>From a template</span></button><button class="btn btn-ghost lg btn-sm" type="button" id="lt-save"><span>Save this view</span></button>` })}
    <nav class="l-tabs" aria-label="Task views">${TASK_VIEWS.map(([k, l]) => `<a href="#/lifetasks/${k}" ${k === viewName && !sv ? 'aria-current="page"' : ""}>${esc(l)}</a>`).join("")}${saved.map((v) => `<a href="#/lifetasks/${esc(v.id)}" ${sv?.id === v.id ? 'aria-current="page"' : ""}>${icon("star")} ${esc(v.name)}</a>`).join("")}</nav>
    <div class="l-bulk" ${selected.size ? "" : "hidden"} role="toolbar" aria-label="Change selected"><b>${selected.size} selected</b>
      <button class="l-mini" data-bulk="done">Done</button><button class="l-mini" data-bulk="snoozeTo" data-v="1">Tomorrow</button><button class="l-mini" data-bulk="snoozeTo" data-v="7">Next week</button>
      <select data-bulk="area" aria-label="Move to area"><option value="">Move to…</option>${ctx.enabled().map((d) => `<option value="${d}">${esc(domainOf(d).label)}</option>`).join("")}</select>
      <select data-bulk="priority" aria-label="Priority"><option value="">Priority…</option>${[1, 2, 3, 4].map((p) => `<option value="${p}">${["", "Most important", "High", "Normal", "Low"][p]}</option>`).join("")}</select>
      <button class="l-mini" data-bulk="schedule">Schedule</button><button class="l-mini" data-bulk="archive">Archive</button><button class="l-mini" data-bulk="clear">Clear</button></div>
    ${kanban ? `<div class="l-kanban">${groups.map((g) => `<section class="panel glass lw" data-col="${g.key}"><div class="lw-head"><h3>${esc(g.label)}</h3><span class="sub">${g.items.length}</span></div><ul class="l-list">${g.items.map(row).join("")}</ul></section>`).join("")}</div>`
      : phone && seg === "done" ? (() => { const f = finished(ctx.records()); return f.length ? `<ul class="l-list lt-cards">${f.map((r) => cardHtml(r, selected)).join("")}</ul>` : widget({ title: "Nothing finished yet", state: "empty", empty: "Tasks you finish show up here." }); })()
      : phone && groups.length ? `<div class="lt-groups">${groups.map((g) => { const left = g.items.filter((r) => r.status !== "done").length; return `<section class="lt-group"><div class="lt-gh"><h3>${esc(g.label)}</h3><span>${left} left</span></div><ul class="l-list lt-cards">${g.items.map((r) => cardHtml(r, selected)).join("")}</ul></section>`; }).join("")}</div>`
      : groups.length ? `<div class="life-col">${groups.map((g) => widget({ title: g.label, metric: null, body: `<ul class="l-list">${g.items.map(row).join("")}</ul>` })).join("")}</div>` : widget({ title: "Nothing here", state: "empty", empty: "Nothing in this view. Capture something on the Life dashboard." })}
    ${sv ? `<p><button class="l-mini danger" id="lt-del">Delete this saved view</button></p>` : ""}
  </section>`;
  wireLife(view, ctx);
  view.querySelector("#lt-tpl").addEventListener("click", () => templatePicker(ctx));
  view.querySelectorAll("[data-seg]").forEach((b) => b.addEventListener("click", () => { seg = b.dataset.seg; haptic("select"); renderTasks({ view, ctx }, which); }));
  const sel = () => [...selected];
  view.querySelectorAll(".l-sel").forEach((c) => c.addEventListener("change", async () => {
    const id = c.closest("[data-id]").dataset.id; c.checked ? selected.add(id) : selected.delete(id); haptic("select");
    await renderTasks({ view, ctx }, which);
    view.querySelector(`[data-id="${CSS.escape(id)}"] .l-sel`)?.focus(); // keyboard users keep their place
  }));
  const applyBulk = async (op, v) => {
    if (!selected.size) return;
    if (op === "clear") { selected.clear(); return renderTasks({ view, ctx }, which); }
    if (op === "schedule") { await ctx.schedule(sel().map((id) => ctx.repo.get(id)).filter(Boolean)); selected.clear(); return ctx.rerender(); }
    const before = sel().map((id) => ctx.repo.get(id)).filter(Boolean);
    // done goes the one way every screen does it (a repeating task moves on to its next date)
    if (op === "done") { for (const r of before) if (r.status !== "done") complete(ctx, r, { what: "bulk: done", onlyDone: true }); }
    else for (const r of bulk(before, sel(), op, v)) ctx.repo.save(r, { what: `bulk: ${op}` });
    haptic("success"); ctx.say(`Changed ${before.length}.`, { undo: () => { for (const r of before) ctx.repo.save(r, { what: "undid bulk change" }); ctx.rerender(); } });
    selected.clear(); ctx.rerender();
  };
  view.querySelectorAll("button[data-bulk]").forEach((b) => b.addEventListener("click", () => applyBulk(b.dataset.bulk, b.dataset.v)));
  view.querySelectorAll("select[data-bulk]").forEach((s2) => s2.addEventListener("change", () => s2.value && applyBulk(s2.dataset.bulk, s2.value)));
  view.querySelector("#lt-save").addEventListener("click", () => openModal({ title: "Save this view", body: `<form class="l-form" id="lt-sv"><label class="wide">Name<input name="n" maxlength="40" required value="${esc(sv?.name || TASK_VIEWS.find(([k]) => k === viewName)?.[1] || "")}"></label><label class="wide">Only things matching (optional)<input name="q" maxlength="200" placeholder="e.g. #uni, in:home, due this week"></label></form>`,
    actions: [{ label: "Cancel", value: false }, { label: "Save", primary: true, run: () => { const f = document.querySelector("#lt-sv"); const v = makeView({ name: f.n.value, view: viewName, q: f.q.value }); ctx.saveSettings({ views: [...saved, v].slice(-20) }); haptic("success"); location.hash = `#/lifetasks/${v.id}`; } }] }));
  view.querySelector("#lt-del")?.addEventListener("click", () => { ctx.saveSettings({ views: saved.filter((v) => v.id !== sv.id) }); location.hash = "#/lifetasks/today"; });
  // kanban: drag a card to another column
  if (kanban) {
    view.querySelectorAll(".l-kanban li").forEach((li) => { li.draggable = true; li.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", li.dataset.id)); });
    view.querySelectorAll("[data-col]").forEach((col) => { col.addEventListener("dragover", (e) => e.preventDefault()); col.addEventListener("drop", (e) => { e.preventDefault(); const r = ctx.repo.get(e.dataTransfer.getData("text/plain")); if (!r) return; ctx.repo.save({ ...r, status: col.dataset.col }, { what: `moved to ${col.dataset.col}` }); haptic("select"); ctx.rerender(); }); });
  }
  wireSwipe(view, ctx);
}
/** swipe right: done; swipe left: snooze a day; press and hold: open it */
function wireSwipe(view, ctx) {
  view.querySelectorAll(".l-swipe").forEach((li) => {
    let x0 = null, y0 = 0, hold = 0;
    li.addEventListener("pointerdown", (e) => { if (e.pointerType !== "touch") return; x0 = e.clientX; y0 = e.clientY; hold = setTimeout(() => { haptic("heavy"); location.hash = `#/life/r/${li.dataset.id}`; }, 600); }, { passive: true });
    li.addEventListener("pointermove", (e) => { if (x0 == null) return; const dx = e.clientX - x0; if (Math.abs(dx) > 8 || Math.abs(e.clientY - y0) > 8) clearTimeout(hold); if (Math.abs(dx) > Math.abs(e.clientY - y0)) li.style.transform = `translateX(${Math.max(-90, Math.min(90, dx))}px)`; }, { passive: true });
    const end = (e) => {
      clearTimeout(hold); if (x0 == null) return; const dx = e.clientX - x0; x0 = null; li.style.transform = "";
      const r = ctx.repo.get(li.dataset.id); if (!r || Math.abs(dx) < 80) return;
      const before = { ...r };
      if (dx > 0) { if (r.status !== "done") complete(ctx, r, { onlyDone: true }); haptic("complete"); ctx.say(`Done: ${r.title}`, { undo: () => { ctx.repo.save(before); ctx.rerender(); } }); }
      else { ctx.repo.save(bulk([r], [r.id], "snoozeTo", 1)[0], { what: "snoozed" }); haptic("tap"); ctx.say(`Snoozed to tomorrow: ${r.title}`, { undo: () => { ctx.repo.save(before); ctx.rerender(); } }); }
      ctx.rerender();
    };
    li.addEventListener("pointerup", end); li.addEventListener("pointercancel", () => { clearTimeout(hold); x0 = null; li.style.transform = ""; });
  });
}

// ---------- search ----------
function renderSearch({ view, ctx }) {
  const q = hashQuery().get("q") || "", kind = hashQuery().get("kind") || "all";
  const res = q ? search(q, ctx.records(), { kind: kind === "all" ? null : kind }) : null;
  const understood = res ? Object.entries(res.query).filter(([k, v]) => k !== "words" && v != null && v !== "all" && v !== false).map(([k, v]) => `${k}: ${v}`).join(" · ") : "";
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Gradify Life", kickerIcon: "search", title: "Search everything", sub: "Tasks, events, notes, people, documents, projects and money, at once. Plain questions work: “bills over £100”, “notes about Sydney”, “people I haven't contacted in 2 months”, “completed projects this year”, “#uni”, “in:health”." })}
    <form id="ls-f" class="l-capture" role="search"><input name="q" value="${esc(q)}" aria-label="Search Life" placeholder="Search Life" autofocus>${voiceButton("ls-v")}<select name="kind" aria-label="Only">${SEARCH_KINDS.map(([k, l]) => `<option value="${k}" ${k === kind ? "selected" : ""}>${esc(l)}</option>`).join("")}</select><button class="l-mini">Search</button></form>
    ${res ? widget({ title: `${res.items.length} result${res.items.length === 1 ? "" : "s"}`, body: listHtml(res.items.slice(0, 100), { showDomain: true }), state: res.items.length ? "ready" : "empty", empty: `Nothing matches “${q}”.`, foot: understood ? `Understood as ${esc(understood)}${res.query.words.length ? ` · words: ${esc(res.query.words.join(", "))}` : ""}` : "" }) : ""}
    ${q ? `<p><button class="l-mini" id="ls-save">Save as a task view</button></p>` : ""}
  </section>`;
  wireLife(view, ctx);
  const f = view.querySelector("#ls-f");
  wireVoice(view, "#ls-v", f.q, { submit: true });
  f.addEventListener("submit", (e) => { e.preventDefault(); location.hash = `#/lifesearch?q=${encodeURIComponent(f.q.value)}&kind=${f.kind.value}`; });
  view.querySelector("#ls-save")?.addEventListener("click", () => { const v = makeView({ name: q, q, kind }); ctx.saveSettings({ views: [...(ctx.settings().views || []), v].slice(-20) }); location.hash = `#/lifetasks/${v.id}`; });
}

// ---------- analytics ----------
async function renderAnalytics({ view, ctx }) {
  const now = new Date(), recs = ctx.records(), bl = await ctx.blocks(28, 28);
  if (ctx.current && !ctx.current()) return; // moved on while waiting
  const t = timeByArea(bl, recs, { now }), c = completion(recs, { now }), pv = plannedVsActual(recs), m = money(recs, { now }), w = wellbeing(recs, { now });
  const bw = busyWeeks(bl, ctx.prefs(), { now }), gi = goalIntelligence(recs, { now }), hi = habitIntelligence(recs, { now }), hh = household(recs, { now }), pat = patterns(recs, bl, { now });
  const areas = [...new Set(t.flatMap((x) => Object.keys(x.areas)))];
  const maxW = Math.max(1, ...t.map((x) => Object.values(x.areas).reduce((a, b) => a + b, 0)));
  const bars = (obj) => { const mx = Math.max(1, ...Object.values(obj)); return `<div class="l-bal">${Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `<span>${esc(k)}</span><span class="l-bar"><i style="width:${Math.round((v / mx) * 100)}%"></i></span><span class="sub">${gbp(v)}</span>`).join("")}</div>`; };
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Gradify Life", kickerIcon: "trend", title: "Analytics and forecasts", sub: "Worked out on this device from your records and plan. Facts are counts; anything forward-looking is labelled an estimate." })}
    <div class="life-grid"><div class="life-col">
      ${widget({ icon: "clock", title: "Time by area", body: areas.length ? `<div class="l-stack">${t.map((wk) => `<div class="l-stackrow"><span class="sub">w/c ${esc(new Date(wk.from).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}</span><span class="l-stackbar">${Object.entries(wk.areas).map(([a, v]) => `<i style="width:${(v / maxW) * 100}%;background:#${domainOf(a)?.hue || "999"}" title="${esc(domainOf(a)?.label || a)}: ${Math.round(v / 6) / 10}h"></i>`).join("")}</span></div>`).join("")}</div><p class="sub">${areas.map((a) => `<span class="l-key" style="--hue:#${domainOf(a)?.hue || "999"}"></span>${esc(domainOf(a)?.label || a)}`).join(" ")}</p>` : "", state: areas.length ? "ready" : "empty", empty: "Plan some time first: this fills in from your Smart Plan." })}
      ${widget({ icon: "check", title: "Getting things done", metric: c.rate != null ? `${c.rate}%` : "–", metricLabel: "of what you added in 4 weeks is done", body: `<p>${c.done} finished${c.best ? `, mostly in the ${esc(c.best)}` : ""}.</p><p class="sub">${esc(pv.line)}</p>` })}
      ${widget({ icon: "calendar", title: "The next four weeks", body: `<ul class="l-list">${bw.map((x) => `<li>${statusHtml(x.status)}<span class="l-main"><b>w/c ${esc(new Date(x.from).toLocaleDateString("en-GB", { day: "numeric", month: "short" }))}</b><small>${x.committedH}h planned · ${x.freeH}h free${x.overloadedDays.length ? ` · ${x.overloadedDays.length} overloaded day${x.overloadedDays.length === 1 ? "" : "s"}` : ""}</small></span></li>`).join("")}</ul>`, foot: `<span class="l-tag est">Estimate</span> From what's planned so far.` })}
      ${widget({ icon: "bulb", title: "Patterns", body: pat.length ? `<ul class="l-notice">${pat.map((p) => `<li>${esc(p.text)} <span class="l-tag">${esc(p.confidence)} confidence</span></li>`).join("")}</ul>` : "", state: pat.length ? "ready" : "empty", empty: "Patterns appear after a couple of weeks of records." })}
    </div><div class="life-col">
      ${widget({ icon: "coins", title: "Money", metric: gbp(m.spent || 0), metricLabel: "spent this month", body: `<div class="l-stats"><div><b>${m.projected != null ? gbp(m.projected) : "–"}</b><span>projected this month <span class="l-tag est">Estimate</span></span></div><div><b>${gbp(m.essential.essential)}</b><span>essential</span></div><div><b>${gbp(m.essential.discretionary)}</b><span>everything else</span></div><div><b>${m.savingsRate != null ? `${m.savingsRate}%` : "–"}</b><span>saved of income</span></div></div>${Object.keys(m.categories).length ? bars(m.categories) : ""}
        ${m.rises.length ? `<p>${statusHtml("caution")} Price rises: ${m.rises.map((r) => `${esc(r.title)} ${gbp(r.extra.previousAmount)} → ${gbp(r.amount)}`).join(", ")}</p>` : ""}${m.waste.length ? `<p>${statusHtml("info")} Paying for but not using: ${m.waste.map((r) => `${esc(r.title)} (${gbp(r.amount)})`).join(", ")}</p>` : ""}`, foot: "Private: worked out here, never sent anywhere." })}
      ${widget({ icon: "heartbeat", title: "Wellbeing", body: w.nights ? `<div class="l-stats"><div><b>${w.sleepAvg}h</b><span>average sleep</span></div><div><b>${w.sleepConsistency ?? "–"}${w.sleepConsistency != null ? "%" : ""}</b><span>consistency</span></div><div><b>${w.sleepDebt}h</b><span>short of 7.5h, 2 weeks</span></div><div><b>${esc(w.moodTrend || "–")}</b><span>mood</span></div></div>${w.burnout ? `<p>${statusHtml("caution")} Short sleep and low mood for a while. Lighten the week if you can; if it keeps up, talk to someone you trust or your GP. Gradify isn't a medical service.</p>` : ""}` : "", state: w.nights ? "ready" : "empty", empty: "Log sleep (“log 7h sleep” in Ask) to see this." })}
      ${widget({ icon: "trophy", title: "Goals", body: gi.goals.length ? `${listHtml(gi.goals.map((x) => x.g))}${gi.noActions.length ? `<p>${statusHtml("caution")} No next step: ${gi.noActions.map((g) => esc(g.title)).join(", ")}</p>` : ""}${gi.behind.length ? `<p>${statusHtml("critical")} Behind: ${gi.behind.map((g) => esc(g.title)).join(", ")}</p>` : ""}${gi.stale.length ? `<p>${statusHtml("info")} Untouched for 6 weeks: ${gi.stale.map((g) => esc(g.title)).join(", ")}</p>` : ""}${gi.clash.map(([a, b]) => `<p>${statusHtml("caution")} ${esc(a.title)} and ${esc(b.title)} land close together and both need a lot of time.</p>`).join("")}` : "", state: gi.goals.length ? "ready" : "empty", empty: "No active goals." })}
      ${widget({ icon: "flame", title: "Habits", body: hi.length ? `<ul class="l-list">${hi.map((x) => `<li><span class="l-main"><b>${esc(x.h.title)}</b><small>${x.pct}% kept${x.trend ? ` · ${x.trend > 0 ? "up" : "down"} ${Math.abs(x.trend)} points` : ""}${x.best ? ` · best on ${esc(x.best)}` : ""}${x.abandoned ? " · not kept in 2 weeks" : ""}</small>${x.suggestion ? `<small>${esc(x.suggestion)}</small>` : ""}</span></li>`).join("")}</ul>` : "", state: hi.length ? "ready" : "empty", empty: "No habits yet." })}
      ${widget({ icon: "home", title: "Home", body: [...hh.service, ...hh.warranty].length || hh.restock.length ? `${listHtml([...hh.service, ...hh.warranty].map((x) => ({ ...x.r, notes: x.line })))}${hh.restock.map((x) => `<p>${statusHtml("info")} ${esc(x.title)}: ${esc(x.line)} <span class="l-tag est">Estimate</span></p>`).join("")}` : "", state: [...hh.service, ...hh.warranty, ...hh.restock].length ? "ready" : "empty", empty: "Add appliances (with how often they need a service) and warranties in Home." })}
    </div></div></section>`;
  wireLife(view, ctx);
}

// ---------- settings: notifications, accessibility, look, connectors ----------
const CONNECTORS = [["calendar", "Calendar files (.ics)", "Import and export events"], ["contacts", "Contacts (.vcf)", "Birthdays and people"], ["bank", "Bank statements (.csv)", "Spending and subscriptions, read here"], ["tasks", "Task lists (.csv)", "From Todoist, Things, Microsoft To Do"], ["health", "Health exports (.csv)", "Sleep, steps, workouts"], ["email", "Pasted emails", "Bookings, bills, receipts"], ["weather", "Weather (Open-Meteo)", "Your rounded location, once an hour"], ["voice", "Voice (your browser)", "Speech may be processed by your browser's maker"]];
const ACCENTS = [["forest", "Forest"], ["teal", "Teal"], ["sage", "Sage"], ["blue", "Blue"], ["amber", "Amber"]];
function renderSettings({ view, ctx }) {
  const s = ctx.settings(), np = notifyPrefs(s.notify), a = s.a11y || {}, conn = s.connectors || {}, health = connectorHealth(s.imports || {});
  const hmv = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Gradify Life", kickerIcon: "cog", title: "Life settings", sub: "Notifications, how Life looks and reads, and what it connects to. Every change saves at once." })}
    <div class="life-grid"><div class="life-col">
      ${widget({ icon: "bell", title: "Notifications", body: `<form id="st-n" class="l-form">
        <label class="wide">How much<select name="mode">${[["all", "Everything worth knowing"], ["important", "Only important things"], ["digest", "One daily digest"], ["off", "Nothing from Life"]].map(([k, l]) => `<option value="${k}" ${np.mode === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label>Quiet from<input type="time" name="quietFrom" value="${hmv(np.quietFrom)}"></label><label>Until<input type="time" name="quietTo" value="${hmv(np.quietTo)}"></label>
        <label class="wide">At most at once<input type="number" name="cap" min="1" max="20" value="${np.cap}"></label>
        <fieldset class="wide"><legend class="sub">From these areas</legend><div class="l-chips">${ctx.enabled().map((d) => `<label class="l-mini"><input type="checkbox" name="area" value="${d}" ${np.areas[d] !== false ? "checked" : ""}> ${esc(domainOf(d).label)}</label>`).join("")}</div></fieldset></form>`,
        foot: "Quiet hours hold everything but important items. Focus mode holds everything until the session ends." })}
      ${widget({ icon: "calendar", title: "Calendar", body: `<p class="sub">Download your Life events, appointments and dated tasks as a calendar file for Apple, Google or Outlook Calendar.</p>`, actions: `<button class="l-mini" id="st-ics">Download .ics</button><a class="l-mini" href="#/lifesetup/import">Import</a>` })}
      ${widget({ icon: "share", title: "Connections", body: `<ul class="l-list">${CONNECTORS.map(([k, l, sub]) => { const h = health.find((x) => x.id === k); return `<li><label class="l-main" style="flex-direction:row;gap:10px;align-items:center"><input type="checkbox" data-conn="${k}" ${conn[k] !== false ? "checked" : ""} style="width:20px;height:20px"><span><b>${esc(l)}</b><br><small>${esc(sub)}</small>${h ? `<br><small>${statusHtml(h.status)} ${esc(h.line)}</small>` : ""}${k === "calendar" ? `<br><small>Live calendar links are managed in <a href="#/plan">Smart Plan</a>.</small>` : ""}</span></label></li>`; }).join("")}</ul>`, foot: "Each connection's last import, what it added and any problem. Switching one off turns off its import, voice or weather in Life. Nothing connects to your accounts: imports are files you choose." })}
    </div><div class="life-col">
      ${widget({ icon: "feather", title: "Reading and motion", body: `<form id="st-a" class="l-form">
        <label class="wide"><input type="checkbox" name="large" ${a.large ? "checked" : ""}> Larger text</label>
        <label class="wide"><input type="checkbox" name="contrast" ${a.contrast ? "checked" : ""}> Higher contrast</label>
        <label class="wide"><input type="checkbox" name="calm" ${a.calm ? "checked" : ""}> Calm motion (no movement or glass effects)</label>
        <label class="wide"><input type="checkbox" name="haptics" ${a.haptics !== false ? "checked" : ""}> Haptics on tap</label>
        <label class="wide">Density<select name="density">${[["compact", "Compact: more on screen"], ["comfortable", "Comfortable: more space"]].map(([k, l]) => `<option value="${k}" ${(a.density || "compact") === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>
        <label class="wide">Accent<select name="accent">${ACCENTS.map(([k, l]) => `<option value="${k}" ${(a.accent || "forest") === k ? "selected" : ""}>${l}</option>`).join("")}</select></label></form>`,
        foot: "These apply to Life. Your system's reduced-motion and contrast settings are always respected too." })}
      ${widget({ icon: "people", title: "Shared spaces", body: `<p class="sub">Share a shopping list, chores and plans with the people you live with. Only what you put in a space is shared.</p>`, actions: `<a class="l-mini" href="#/lifeshared">Shared spaces</a>` })}
      ${widget({ icon: "lock", title: "Security", body: `<p class="sub">End-to-end encryption, the device lock, signed-in devices and two-step sign-in.</p>`, actions: `<a class="l-mini" href="#/lifesecurity">Security</a><a class="l-mini" href="#/lifeprivacy">Privacy</a>` })}
    </div></div></section>`;
  const mins = (v) => { const [h, m] = String(v).split(":").map(Number); return (h || 0) * 60 + (m || 0); };
  view.querySelector("#st-n").addEventListener("change", (e) => { const f = e.currentTarget; const areas = Object.fromEntries(ctx.enabled().map((d) => [d, [...f.querySelectorAll("[name=area]")].find((x) => x.value === d)?.checked !== false])); ctx.saveSettings({ notify: { mode: f.mode.value, quietFrom: mins(f.quietFrom.value), quietTo: mins(f.quietTo.value), cap: Number(f.cap.value) || 5, areas } }); haptic("select"); refreshNotices(ctx); });
  view.querySelector("#st-a").addEventListener("change", (e) => { const f = e.currentTarget; ctx.saveSettings({ a11y: { large: f.large.checked, contrast: f.contrast.checked, calm: f.calm.checked, haptics: f.haptics.checked, density: f.density.value, accent: f.accent.value } }); applyA11y(ctx.settings().a11y); haptic("select"); });
  view.querySelector("#st-ics").addEventListener("click", () => downloadIcs(ctx));
  view.querySelectorAll("[data-conn]").forEach((c) => c.addEventListener("change", () => { if (c.dataset.conn === "voice") setVoiceAllowed(c.checked); ctx.saveSettings({ connectors: { ...(ctx.settings().connectors || {}), [c.dataset.conn]: c.checked }, ...(c.dataset.conn === "weather" && !c.checked ? { weather: false } : {}) }); haptic("select"); }));
}
/** Life's reading and motion settings, as attributes life.css reads (scoped to .life-page, so the rest of the app is unchanged) */
export function applyA11y(a = {}) {
  const el = document.documentElement;
  el.dataset.lifeLarge = a.large ? "1" : ""; el.dataset.lifeContrast = a.contrast ? "1" : ""; el.dataset.lifeCalm = a.calm ? "1" : ""; el.dataset.lifeAccent = a.accent || "";
  try { localStorage.setItem("gradify.life.haptics", a.haptics === false ? "0" : "1"); } catch { /* fine */ }
}

// ---------- security ----------
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
/** the device lock: Face ID, Touch ID, Windows Hello or a passkey, via WebAuthn (user verification required) */
export async function bioCheck(ctx) {
  const lock = ctx.settings().bioLock; if (!lock) return true;
  try {
    await navigator.credentials.get({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), allowCredentials: [{ type: "public-key", id: unb64u(lock.id) }], userVerification: "required", timeout: 60000 } });
    bio.ok = true; haptic("success"); return true;
  } catch { haptic("warn"); return false; }
}
function deviceLine() {
  const ua = navigator.userAgent, os = /iPhone|iPad/.test(ua) ? "iPhone or iPad" : /Android/.test(ua) ? "Android" : /Mac/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : /Linux/.test(ua) ? "Linux" : "this device";
  const br = /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "a browser";
  return `${br} on ${os}`;
}
async function renderSecurity({ view, ctx }) {
  const s = ctx.settings(), auth = ctx.store.db?.auth, session = ctx.store.current || null;
  // "Off" only after a lookup that worked; a failed one says so (a verified factor may well exist)
  let factors = [], mfaKnown = !auth?.mfa;
  try { if (auth?.mfa) { const { data, error } = await auth.mfa.listFactors(); if (!error) { factors = data?.totp || []; mfaKnown = true; } } } catch { /* offline */ }
  if (ctx.current && !ctx.current()) return; // moved on while waiting
  const e2ee = ctx.crypt.on(), unlocked = ctx.crypt.unlocked();
  const backupAge = s.lastBackup ? Math.floor((Date.now() - Date.parse(s.lastBackup)) / DAY) : null;
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Gradify Life", kickerIcon: "lock", title: "Security", sub: "Who can read your Life records, which devices are signed in, and how you'd get back in. Changes here never touch your studying." })}
    <div class="life-grid"><div class="life-col">
      ${widget({ icon: "lock", title: "End-to-end encryption", status: e2ee ? (unlocked ? "ok" : "caution") : "neutral",
        body: e2ee ? `<p>On. Private records (health, money, people, and anything marked private) are encrypted on this device with keys only you hold, one per area, before they sync. Gradify's servers store ciphertext padded to fixed sizes, so even their length is hidden.</p>
            <p class="sub">${unlocked ? "Unlocked on this device." : `${ctx.crypt.lockedCount()} records locked.`} It locks itself after ${s.lockAfter || 10} minutes without use.</p>
            ${unlocked ? `<form id="sc-cp" class="l-form"><label class="wide">New passphrase<input name="p" type="password" autocomplete="new-password" minlength="12" required></label><button class="l-mini">Change passphrase</button></form>
              <label class="sub">Lock after <select id="sc-after">${[5, 10, 30, 60, 0].map((m) => `<option value="${m}" ${(s.lockAfter ?? 10) === m ? "selected" : ""}>${m ? `${m} minutes` : "never (not recommended)"}</option>`).join("")}</select></label>` : `<form id="sc-un" class="l-form"><label class="wide">Passphrase, or your recovery code<input name="p" type="password" autocomplete="current-password" required></label><label class="wide"><input type="checkbox" name="rec"> It's the recovery code</label><button class="btn btn-light lg btn-sm"><span>Unlock</span></button><p class="l-err sub wide" hidden></p></form>`}`
          : `<p>Off. Life records are encrypted in transit and at rest by the database, which means Gradify could technically read them. Turn this on and private records are encrypted on your devices first, so only you can.</p>
            <form id="sc-on" class="l-form"><label class="wide">Passphrase (12 characters or more)<input name="p" type="password" autocomplete="new-password" minlength="12" required></label><label class="wide">Again<input name="p2" type="password" autocomplete="new-password" required></label><button class="btn btn-light lg btn-sm"><span>Turn on encryption</span></button><p class="l-err sub wide" hidden></p></form>
            <p class="sub">You'll get a recovery code once. Lose both and nobody, including Gradify, can read those records.</p>`,
        actions: e2ee && unlocked ? `<button class="btn btn-ghost lg btn-sm" id="sc-panic"><span>${icon("lock")} Lock now</span></button>` : "" })}
      ${widget({ icon: "shield", title: "Device lock", body: `<p class="sub">Ask for Face ID, Touch ID, Windows Hello or your device passcode before Health, Money and People open on this device.</p>${s.bioLock ? `<p>${statusHtml("ok")} On for this device since ${esc(when(s.bioLock.at))}.</p>` : ""}`,
        actions: typeof PublicKeyCredential !== "undefined" ? (s.bioLock ? `<button class="l-mini" id="sc-bio-test">Test it</button><button class="l-mini danger" id="sc-bio-off">Turn off</button>` : `<button class="l-mini" id="sc-bio-on">Turn on</button>`) : `<span class="sub">This browser can't do this.</span>`,
        foot: "This is a lock on this device's screen. It sits on top of your account sign-in and your encryption passphrase, not instead of them." })}
      ${widget({ icon: "upload", title: "Backup and recovery", status: backupAge == null || backupAge > 30 ? "caution" : "ok", body: `<p>${backupAge == null ? "You haven't downloaded a backup yet." : `Last backup ${backupAge === 0 ? "today" : `${backupAge} day${backupAge === 1 ? "" : "s"} ago`}.`} Your records also sync to your account, so a lost phone loses nothing.</p>
          <p class="sub">Restore puts back records from a Life export. Records that already exist and are newer here are kept.</p><label class="l-mini">Restore from an export<input type="file" id="sc-restore" accept="application/json,.json" hidden></label>`,
        actions: `<a class="l-mini" href="#/lifeprivacy">Download a backup</a>`, foot: "A monthly reminder appears in your notifications when a backup is over a month old." })}
    </div><div class="life-col">
      ${widget({ icon: "people", title: "Signed in", body: auth ? `<ul class="l-list"><li>${statusHtml("ok")}<span class="l-main"><b>This device: ${esc(deviceLine())}</b><small>${session?.user?.last_sign_in_at ? `Signed in ${esc(when(session.user.last_sign_in_at))}` : "Signed in"}${session?.user?.email ? ` · ${esc(session.user.email.replace(/^(.).*(@.*)$/, "$1…$2"))}` : ""}</small></span></li></ul>` : `<p class="sub">You're using Gradify without an account, so everything is on this device only (${esc(deviceLine())}).</p>`,
        actions: auth ? `<button class="l-mini" id="sc-out-others">Sign out other devices</button><button class="l-mini danger" id="sc-out-all">Sign out everywhere</button>` : "" })}
      ${!mfaKnown ? widget({ icon: "shield", title: "Two-step sign-in", status: "neutral", body: `<p class="sub">Couldn't check your two-step sign-in just now (offline, or the server didn't answer).</p>`, actions: `<button class="l-mini" id="sc-mfa-retry">Try again</button>` }) : widget({ icon: "shield", title: "Two-step sign-in", status: factors.some((f) => f.status === "verified") ? "ok" : "caution", body: auth?.mfa ? (factors.some((f) => f.status === "verified") ? `<p>On: you'll be asked for a code from your authenticator app when you sign in.</p>` : `<p>Off. Add an authenticator app (Apple Passwords, Google Authenticator, 1Password) so a stolen password isn't enough.</p><div id="sc-mfa"></div>`) : `<p class="sub">Available when you're signed in to an account.</p>`,
        actions: auth?.mfa ? (factors.some((f) => f.status === "verified") ? `<button class="l-mini danger" id="sc-mfa-off" data-f="${esc(factors.find((f) => f.status === "verified").id)}">Turn off</button>` : `<button class="l-mini" id="sc-mfa-on">Set up</button>`) : "" })}
      ${widget({ icon: "alert", title: "Security monitoring", body: `<ul class="l-notice"><li>Every change to Life is in the history, with who made it (you, an automation or a suggestion), and can be rolled back.</li><li>Gradify signs you out after a long time away and refreshes sign-in tokens automatically.</li><li>Unusual sign-ins are checked by our authentication provider; if you notice anything odd, sign out everywhere above and change your password.</li></ul>`, actions: `<a class="l-mini" href="#/lifeprivacy">History</a>` })}
    </div></div></section>`;
  view.querySelector("#sc-mfa-retry")?.addEventListener("click", () => renderSecurity({ view, ctx }));
  const err = (form, x) => { const p = form.querySelector(".l-err"); if (p) { p.hidden = false; p.textContent = x.message; } haptic("warn"); };
  view.querySelector("#sc-on")?.addEventListener("submit", async (e) => {
    e.preventDefault(); const f = e.target, p = f.p.value;
    try {
      if (p !== f.p2.value) throw new Error("Those don't match."); const pr = passphraseProblem(p); if (pr) throw new Error(pr);
      f.querySelector("button").disabled = true; f.querySelector("button span").textContent = "Encrypting…";
      const { recovery: code, problem } = await ctx.crypt.enable(p); haptic(problem ? "warn" : "success");
      openModal({ title: "Your recovery code", body: `<p class="gx-confirm">Write this down or keep it in a password manager. It's shown once. With it you can get in if you forget your passphrase.</p><p class="l-code">${esc(code)}</p>${problem ? `<p class="l-err">${esc(problem)}</p>` : ""}`, actions: [{ label: "I've kept it safe", primary: true, run: () => ctx.rerender() }] });
    } catch (x) { err(f, x); f.querySelector("button").disabled = false; }
  });
  view.querySelector("#sc-un")?.addEventListener("submit", async (e) => { e.preventDefault(); try { await ctx.crypt.unlock(e.target.rec.checked ? e.target.p.value.trim() : e.target.p.value, { recovery: e.target.rec.checked }); haptic("success"); ctx.rerender(); } catch (x) { err(e.target, x); } });
  view.querySelector("#sc-cp")?.addEventListener("submit", async (e) => { e.preventDefault(); const pr = passphraseProblem(e.target.p.value); if (pr) { ctx.say(pr); return; } await ctx.crypt.changePassphrase(e.target.p.value); haptic("success"); ctx.say("Passphrase changed. Your recovery code still works."); e.target.reset(); });
  view.querySelector("#sc-after")?.addEventListener("change", (e) => { ctx.saveSettings({ lockAfter: Number(e.target.value) }); try { localStorage.setItem("gradify.life.lockAfter", e.target.value); } catch { /* fine */ } haptic("select"); });
  view.querySelector("#sc-panic")?.addEventListener("click", async () => { haptic("heavy"); const lost = await ctx.crypt.lock(); bio.ok = false; if (!lost) ctx.say("Locked."); ctx.rerender(); }); // "Locked" once it is (a lost change says so itself)
  view.querySelector("#sc-bio-on")?.addEventListener("click", async () => {
    try {
      const cred = await navigator.credentials.create({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), rp: { name: "Gradify", id: location.hostname }, user: { id: crypto.getRandomValues(new Uint8Array(16)), name: "Gradify Life", displayName: "Gradify Life lock" }, pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }], authenticatorSelection: { authenticatorAttachment: "platform", userVerification: "required", residentKey: "discouraged" }, timeout: 60000 } });
      ctx.saveSettings({ bioLock: { id: b64u(cred.rawId), at: new Date().toISOString() } }); bio.ok = true; haptic("success"); ctx.rerender();
    } catch { ctx.say("The device lock wasn't set up. Your browser or device may not support it."); }
  });
  view.querySelector("#sc-bio-test")?.addEventListener("click", async () => ctx.say((await bioCheck(ctx)) ? "That's you." : "Not confirmed."));
  view.querySelector("#sc-bio-off")?.addEventListener("click", async () => { if (await bioCheck(ctx)) { ctx.saveSettings({ bioLock: null }); ctx.rerender(); } });
  view.querySelector("#sc-out-others")?.addEventListener("click", async () => { const { error } = await auth.signOut({ scope: "others" }).catch((x) => ({ error: x })); ctx.say(error ? "Couldn't reach the server. Try again when you're online." : "Signed out of every other device."); haptic(error ? "warn" : "success"); });
  view.querySelector("#sc-out-all")?.addEventListener("click", async () => { if (!(await confirmDestructive({ title: "Sign out everywhere?", body: "Every device, including this one. Anything not yet synced on other devices waits there until they sign in again.", confirm: "Sign out everywhere" }))) return; // as the normal sign-out: once Life is safely in the account, this browser forgets its copy
    try {
      await settleLife();
      const st = await import("../data/learner-state.js"); await st.syncNow();
      const left = st.pendingOf("life");
      if (left && !(await confirmDestructive({ title: "Remove unsynced Life changes too?", body: `${left} Life change${left === 1 ? " hasn't" : "s haven't"} reached your account yet. Signing out removes ${left === 1 ? "it" : "them"} from this browser.`, confirm: "Sign out and remove" }))) return;
      // no sync may start (or still be running) once the copy is cleared, or it could pull Life straight back in
      const sync = await st.pauseSync();
      try { st.forgetLocal("life"); } catch (x) { sync.resume(); throw x; }
    } catch { ctx.say("Couldn't clear Life from this browser, so you're still signed in. Try again."); return; }
    await auth.signOut({ scope: "global" }).catch(() => {}); location.href = "index.html"; });
  view.querySelector("#sc-mfa-on")?.addEventListener("click", async () => {
    const box = view.querySelector("#sc-mfa");
    try {
      const { data, error } = await auth.mfa.enroll({ factorType: "totp", friendlyName: `Gradify ${new Date().toISOString().slice(0, 10)}` }); if (error) throw error;
      box.innerHTML = `<p class="sub">Scan this with your authenticator app, or type the key, then enter the 6-digit code it shows.</p><img class="l-qr" alt="QR code for your authenticator app" src="${esc(data.totp.qr_code)}"><p class="l-code">${esc(data.totp.secret)}</p><form id="sc-mfa-v" class="l-capture"><input name="c" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" aria-label="Code" placeholder="123456" required><button class="l-mini">Verify</button></form>`;
      box.querySelector("#sc-mfa-v").addEventListener("submit", async (e) => { e.preventDefault(); const { error: er } = await auth.mfa.challengeAndVerify({ factorId: data.id, code: e.target.c.value }); if (er) { ctx.say("That code didn't match. Check the time on your phone and try again."); haptic("warn"); return; } haptic("success"); ctx.say("Two-step sign-in is on."); ctx.rerender(); });
    } catch { ctx.say("Two-step sign-in isn't available right now."); }
  });
  view.querySelector("#sc-mfa-off")?.addEventListener("click", async (e) => { if (!(await confirmDestructive({ title: "Turn off two-step sign-in?", body: "Your password alone will be enough to sign in.", confirm: "Turn it off" }))) return; await auth.mfa.unenroll({ factorId: e.target.dataset.f }).catch(() => {}); ctx.rerender(); });
  view.querySelector("#sc-restore")?.addEventListener("change", async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const b = JSON.parse(await f.text()); if (b.format !== "gradify-life/1" || !Array.isArray(b.records)) throw new Error("That isn't a Gradify Life export.");
      // consent first: records for a sensitive area the learner declines are never written
      const perms = b.permissions ? permsOf(b.permissions) : null, mine = ctx.settings().perms || {}, declined = new Set();
      // each record as it would be saved (a sleep record with no area is Health), so consent is asked about the real area
      b.records = b.records.filter((r) => r && typeof r === "object").map((r) => makeRecord(r));
      const sens = new Set(b.records.map((r) => r.domain).filter((d) => domainOf(d)?.sensitive && !mine[d]?.on));
      for (const d of sens) if (!(await consent(ctx, d))) { declined.add(d); if (perms?.[d]) perms[d] = { ...perms[d], on: false }; }
      let added = 0, kept = 0;
      for (const r of b.records.filter((x) => x && !declined.has(x.domain))) { const cur = ctx.repo.get(r.id); if (cur && cur.updated >= r.updated) { kept++; continue; } try { ctx.repo.save(r, { who: "import", what: "restored" }); added++; } catch { kept++; } }
      if (Array.isArray(b.rules) && b.rules.length) ctx.saveRules(b.rules.map((r) => makeRule(r)).filter(Boolean).map((r) => ({ ...r, enabled: false })));
      if (perms) {
        // only known areas and switches; a sensitive area stays off unless this device has its consent
        for (const d of Object.keys(perms)) if (domainOf(d)?.sensitive && perms[d].on && !mine[d]?.on && !ctx.settings().consent?.[d]) perms[d] = { ...perms[d], on: false };
        ctx.saveSettings({ perms, prefs: { ...ctx.settings().prefs, ...(b.preferences && typeof b.preferences === "object" ? b.preferences : {}) }, setup: true });
      }
      // the vault comes back sealed, exactly as exported (Gradify can't open it); an existing one is replaced only on a yes
      if (b.vault?.ct && b.vault?.iv && b.vault?.salt) {
        const has = ctx.repo.meta("_vault", null);
        if (!has || await confirmDestructive({ title: "Replace your vault?", body: "This device already has an emergency vault. The one in the backup will replace it, and the current one can't be got back.", confirm: "Replace it" })) ctx.repo.putMeta("_vault", { v: b.vault.v, salt: b.vault.salt, iv: b.vault.iv, ct: b.vault.ct, iterations: b.vault.iterations, at: b.vault.at });
      }
      haptic("success"); ctx.say(`Restored ${added} record${added === 1 ? "" : "s"}${kept ? `; kept ${kept} newer here` : ""}${declined.size ? `; skipped ${[...declined].map((d) => domainOf(d).label).join(", ")} (not switched on)` : ""}.`); ctx.rerender();
    } catch (x) { ctx.say(x.message || "Couldn't read that file."); haptic("warn"); }
  });
}

// ---------- each record type's own tools (the record page) ----------
/** an instant as a datetime-local value, from its own local date and time (not today's offset) */
const localInput = (iso) => { const d = new Date(iso), p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`; };
const cpw = (r) => (r.amount && r.extra?.wears ? gbp(Math.round((r.amount / r.extra.wears) * 100) / 100) : null);
export function recordExtras(r, ctx) {
  const all = ctx.repo.all(), linked = all.filter((x) => !x.archived && (x.links.some((l) => l.to === r.id) || r.links.some((l) => l.to === x.id)));
  const tasks = linked.filter((x) => x.kind === "actionable"), done = tasks.filter((x) => x.status === "done").length;
  const field = (k, label, type = "text", v = r.extra?.[k] ?? "") => `<label>${esc(label)}<input data-x="${k}" type="${type}" value="${esc(type === "date" && v ? String(v).slice(0, 10) : v)}"></label>`;
  const area = (k, label) => `<label class="wide">${esc(label)}<textarea data-x="${k}" maxlength="2000">${esc(r.extra?.[k] || "")}</textarea></label>`;
  const out = [];
  // every actionable: reminders, delegation, start date, dependencies, context
  if (r.kind === "actionable") out.push(widget({ icon: "bell", title: "Planning", body: `<div class="l-form">${field("remindAt", "Remind me", "datetime-local", r.extra?.remindAt ? localInput(r.extra.remindAt) : "")}${field("startDate", "Don't start before", "date")}
    <label>Where<select data-x="context"><option value="">Anywhere</option>${CONTEXTS.filter((c) => c !== "anywhere").map((c) => `<option ${r.extra?.context === c ? "selected" : ""}>${c}</option>`).join("")}</select></label>${field("delegate", "Waiting on / delegated to")}
    <label class="wide">Can't start until<select data-x="after"><option value="">Nothing</option>${all.filter((x) => x.kind === "actionable" && x.id !== r.id && x.status !== "done" && !x.archived).map((x) => `<option value="${esc(x.id)}" ${r.extra?.after === x.id ? "selected" : ""}>${esc(x.title)}</option>`).join("")}</select></label></div>`, foot: r.extra?.actualMins ? `Took ${r.extra.actualMins} min in Focus${r.mins ? ` (estimated ${r.mins})` : ""}.` : "" }));
  if (r.type === "project") {
    const ms = r.extra?.milestones || [], spent = linked.filter((x) => x.type === "transaction").reduce((a, x) => a + Number(x.amount || 0), 0);
    const next = tasks.filter((x) => x.status !== "done").sort((a, b) => (a.due || "~").localeCompare(b.due || "~"))[0];
    out.push(widget({ icon: "board", title: "Project", metric: tasks.length ? `${Math.round((done / tasks.length) * 100)}%` : null, metricLabel: `of ${tasks.length} linked tasks done`,
      body: `${next ? `<p><b>Next action:</b> <a href="#/life/r/${esc(next.id)}">${esc(next.title)}</a></p>` : `<p class="sub">No open tasks linked. Link some below, or capture one.</p>`}
        <p class="sub">${ms.filter((m) => m.done).length}/${ms.length} milestones${r.amount ? ` · budget ${gbp(r.amount)}, spent ${gbp(spent)}${spent > r.amount ? " · over" : ""}` : ""}</p>
        <div class="l-form">${area("risks", "Risks and blockers")}${area("decisions", "Decisions made")}</div>${tasks.length ? listHtml(tasks) : ""}` }));
  }
  if (r.type === "trip") {
    const days = r.start ? Math.ceil((Date.parse(r.start) - Date.now()) / DAY) : null, list = r.extra?.checklist || [];
    const docs = all.filter((x) => x.type === "document" && !x.archived), cost = linked.filter((x) => ["booking", "transaction"].includes(x.type)).reduce((a, x) => a + Number(x.amount || 0), 0);
    out.push(widget({ icon: "route", title: "Trip", metric: days != null ? (days > 0 ? `${days} days` : days === 0 ? "Today" : "Done") : null, metricLabel: days > 0 ? "to go" : "",
      body: `<p class="sub">${list.filter((c) => c.done).length}/${list.length} packed${r.amount ? ` · budget ${gbp(r.amount)}, booked ${gbp(cost)}` : cost ? ` · booked ${gbp(cost)}` : ""}</p>
        ${linked.filter((x) => x.type === "booking" || x.kind === "temporal").length ? `<h4 class="kicker">Itinerary</h4>${listHtml(linked.filter((x) => x.type === "booking" || x.kind === "temporal").sort((a, b) => (a.start || "").localeCompare(b.start || "")))}` : `<p class="sub">Link bookings and events to build the itinerary.</p>`}
        ${docs.length ? `<h4 class="kicker">Documents</h4><ul class="l-list">${docs.map((d) => `<li>${statusHtml(d.expires && r.end && Date.parse(d.expires) < Date.parse(r.end) + 180 * DAY ? "critical" : "ok")}<a class="l-main" href="#/life/r/${esc(d.id)}"><b>${esc(d.title)}</b><small>${d.expires ? `expires ${esc(when(d.expires, { time: false }))}` : "no expiry set"}</small></a></li>`).join("")}</ul>` : ""}`,
      actions: list.length ? "" : `<button class="l-mini" data-x-pack>Add a packing list</button>` }));
  }
  if (r.type === "person") {
    const gifts = r.extra?.gifts || [];
    out.push(widget({ icon: "people", title: "About them", body: `<div class="l-form">${area("interests", "Interests and things they love")}${area("memories", "Memories and things to remember")}${area("ask", "Ask them about next time")}</div>
      <h4 class="kicker">Gift ideas</h4><ul class="l-list">${gifts.map((g, i) => `<li><span class="l-main"><b>${esc(g)}</b></span><button class="l-mini" data-gift-del="${i}" aria-label="Remove">×</button></li>`).join("")}</ul><form id="rx-gift" class="l-capture"><input name="g" placeholder="A gift idea" maxlength="120" aria-label="Gift idea"><button class="l-mini">Add</button></form>`,
      actions: `<button class="l-mini" data-life="contact" data-id="${esc(r.id)}">I was in touch today</button>`, foot: r.extra?.lastContact ? `Last in touch ${esc(when(r.extra.lastContact, { time: false }))}` : "" }));
  }
  if (r.type === "wardrobe") out.push(widget({ icon: "palette", title: "Wardrobe", metric: cpw(r), metricLabel: cpw(r) ? "cost per wear" : "", body: `<p>Worn ${r.extra?.wears || 0} time${r.extra?.wears === 1 ? "" : "s"}${r.extra?.lastWorn ? `, last ${esc(when(r.extra.lastWorn, { time: false }))}` : ""}.</p><div class="l-form">${field("outfits", "Goes with")}${field("season", "Season")}</div>`, actions: `<button class="l-mini" data-x-wear>Wore it today</button>` }));
  if (r.type === "recipe") out.push(widget({ icon: "leaf", title: "Recipe", body: `<p class="sub">One ingredient per line in the notes. “Build a shopping list” in Ask adds what you need for this week's meals.</p>`, actions: `<button class="l-mini" data-x-shop>Add ingredients to the shopping list</button>` }));
  if (r.type === "item") out.push(widget({ icon: "cog", title: "Looking after it", body: `<div class="l-form">${field("serviceEvery", "Service every (days)", "number")}${field("serviced", "Last serviced", "date")}${field("model", "Model or serial")}${field("supplier", "Bought from")}</div>`, actions: `<button class="l-mini" data-x-serviced>Serviced today</button>` }));
  if (r.type === "subscription") out.push(widget({ icon: "coins", title: "Is it worth it?", body: `<div class="l-form">${field("lastUsed", "Last used", "date")}${field("previousAmount", "Previous price", "number")}</div>`, actions: `<button class="l-mini" data-x-used>Used it today</button>` }));
  if (r.type === "debt") { const p = debtPayoff(r); out.push(widget({ icon: "trend", title: "Paying it off", metric: p.months != null ? `${p.months} months` : "–", metricLabel: p.months != null ? "to clear at this payment" : "", body: `<p class="sub">${esc(p.line || "Set the interest rate and monthly payment.")}</p>`, foot: "An estimate: rates and payments change. Gradify never makes payments." })); }
  if (["event", "trip", "booking"].includes(r.type)) {
    const ex = r.extra?.split || [], ppl = [...new Set(ex.flatMap((e) => [e.who]).concat(r.extra?.people || []))], sb = ex.length ? splitBalances(ex, ppl.length ? ppl : null) : null;
    out.push(widget({ icon: "people", title: r.type === "trip" ? "Who's coming, and shared costs" : "RSVP and shared costs", body: `${r.type !== "trip" ? `<label class="sub">Your reply <select data-x="rsvp">${[["", "Not replied"], ["yes", "Going"], ["maybe", "Maybe"], ["no", "Not going"]].map(([k, l]) => `<option value="${k}" ${(r.extra?.rsvp || "") === k ? "selected" : ""}>${l}</option>`).join("")}</select></label>` : ""}
      <label class="sub">People (comma separated) <input data-x="peopleText" value="${esc((r.extra?.people || []).join(", "))}" placeholder="You, Sam, Priya"></label>
      ${ex.length ? `<ul class="l-list">${ex.map((e, i) => `<li><span class="l-main"><b>${esc(e.what || "Cost")}: ${gbp(e.amount)}</b><small>paid by ${esc(e.who)}</small></span><button class="l-mini" data-split-del="${i}" aria-label="Remove">×</button></li>`).join("")}</ul>` : ""}
      <form id="rx-split" class="l-form" style="grid-template-columns:1fr 90px 1fr auto"><input name="what" placeholder="What" maxlength="60" aria-label="What"><input name="amount" type="number" step="any" min="0" placeholder="£" aria-label="Amount" required><input name="who" placeholder="Paid by" maxlength="40" aria-label="Paid by" required><button class="l-mini">Add</button></form>
      ${sb ? `<h4 class="kicker">To settle up</h4>${sb.payments.length ? `<ul class="l-notice">${sb.payments.map((p) => `<li>${esc(p.from)} pays ${esc(p.to)} ${gbp(p.amount)}</li>`).join("")}</ul>` : `<p class="sub">All square.</p>`}` : ""}`,
      foot: "Split evenly between everyone listed. Gradify never moves money: this is who owes whom." }));
  }
  if (r.type === "order" && (r.extra?.tracking || r.extra?.returnBy)) out.push(widget({ icon: "upload", title: "Delivery", body: `<p class="sub">${r.extra?.carrier ? esc(r.extra.carrier) : "Courier"}${r.extra?.tracking ? ` · ${esc(r.extra.tracking)}` : ""}${r.extra?.returnBy ? ` · return by ${esc(when(r.extra.returnBy, { time: false }))}` : ""}</p>`, actions: trackUrl(r) ? `<a class="l-mini" href="${esc(trackUrl(r))}" target="_blank" rel="noopener">Track it</a>` : "" }));
  if (r.place || leaveBy(r)) out.push(widget({ icon: "route", title: "Getting there", body: `${leaveBy(r) ? `<p><b>Leave by ${esc(new Date(leaveBy(r)).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }))}</b> <span class="sub">(${r.extra.travel} min each way; the planner keeps that time free)</span></p>` : `<p class="sub">Add a travel time and Gradify keeps it free before and after.</p>`}`, actions: r.place ? `<a class="l-mini" href="https://maps.apple.com/?q=${encodeURIComponent(r.place)}" target="_blank" rel="noopener">Apple Maps</a><a class="l-mini" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.place)}" target="_blank" rel="noopener">Google Maps</a>` : "", foot: r.place ? "Opens the map in a new tab; Gradify doesn't send your location anywhere." : "" }));
  if (r.type === "budget") out.push(widget({ icon: "coins", title: "Budget settings", body: `<label class="sub"><input type="checkbox" data-x-bool="rollover" ${r.extra?.rollover ? "checked" : ""}> Roll what's left over into next month</label>` }));
  out.push(`<p class="sub"><button type="button" class="l-mini" data-x-tpl>Save as a template</button></p>`);
  if (r.type === "routine") {
    const steps = r.extra?.checklist || [];
    out.push(widget({ icon: "flame", title: "Run this routine", body: steps.length ? `<p class="sub">${steps.length} steps${r.mins ? `, about ${r.mins} min` : ""}. Start it to tick them off one at a time; finishing logs the routine.</p>` : `<p class="sub">Add steps in the checklist, then run it.</p>`, actions: steps.length ? `<button class="btn btn-light lg btn-sm" data-x-run><span>Start</span></button>` : "" }));
  }
  return out.join("");
}
export function wireRecordExtras(view, ctx, id) {
  const cur = () => ctx.repo.get(id);
  const put = (patch, what = "edited") => { const r = cur(); ctx.repo.save({ ...r, extra: { ...r.extra, ...patch } }, { what }); };
  view.querySelectorAll("[data-x-bool]").forEach((c) => c.addEventListener("change", () => { put({ [c.dataset.xBool]: c.checked }); haptic("select"); }));
  view.querySelector("#rx-split")?.addEventListener("submit", (e) => { e.preventDefault(); const f = e.target; put({ split: [...(cur().extra?.split || []), { what: f.what.value.trim(), amount: Number(f.amount.value), who: f.who.value.trim() }] }, "shared cost"); haptic("success"); ctx.rerender(); });
  view.querySelectorAll("[data-split-del]").forEach((b) => b.addEventListener("click", () => { const x = [...(cur().extra?.split || [])]; x.splice(Number(b.dataset.splitDel), 1); put({ split: x }); ctx.rerender(); }));
  view.querySelector("[data-x-tpl]")?.addEventListener("click", () => {
    // templates live in plain settings: a private record's content mustn't go there
    if (cur().private) { ctx.say("Private records can't be templates: their content would leave Life's encryption. Untick “Private” first if it's fine to share."); haptic("warn"); return; }
    const t = toTemplate(cur()); ctx.saveSettings({ templates: [...(ctx.settings().templates || []), t].slice(-30) }); haptic("success"); ctx.say(`Saved “${t.name}” as a template.`); });
  view.querySelectorAll("[data-x]").forEach((el) => el.addEventListener("change", () => {
    let v = el.value; const k = el.dataset.x, prevAfter = cur().extra?.after || "";
    // redraw after the event that caused it (a change fires on blur; redrawing during it removes the field mid-blur)
    if (k === "peopleText") { put({ people: v.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 20) }); haptic("select"); setTimeout(ctx.rerender); return; }
    if (el.type === "number") v = v === "" ? null : Number(v);
    if (k === "remindAt") v = v ? new Date(v).toISOString() : null;
    if (["serviced", "lastUsed", "startDate"].includes(k)) v = v ? new Date(`${v}T12:00`).toISOString() : null;
    put({ [k]: v || (v === 0 ? 0 : null) }); haptic("select");
    if (k === "after") { /* the link this picker owns follows it: the old one goes, the new one comes */ const r = cur(), prev = prevAfter; const links = r.links.filter((l) => !(l.rel === "depends_on" && l.to === prev)); if (v && !links.some((l) => l.to === v && l.rel === "depends_on")) links.push({ to: v, rel: "depends_on" }); ctx.repo.save({ ...r, links }, { what: v ? "depends on" : "unlinked" }); }
    view.querySelector("#l-saved") && (view.querySelector("#l-saved").textContent = "Saved.");
  }));
  view.querySelector("#rx-gift")?.addEventListener("submit", (e) => { e.preventDefault(); const g = e.target.g.value.trim(); if (!g) return; put({ gifts: [...(cur().extra?.gifts || []), g] }); ctx.rerender(); });
  view.querySelectorAll("[data-gift-del]").forEach((b) => b.addEventListener("click", () => { const g = [...(cur().extra?.gifts || [])]; g.splice(Number(b.dataset.giftDel), 1); put({ gifts: g }); ctx.rerender(); }));
  view.querySelector("[data-x-wear]")?.addEventListener("click", () => { put({ wears: (cur().extra?.wears || 0) + 1, lastWorn: new Date().toISOString() }, "worn"); haptic("success"); ctx.rerender(); });
  view.querySelector("[data-x-serviced]")?.addEventListener("click", () => { put({ serviced: new Date().toISOString() }, "serviced"); haptic("success"); ctx.rerender(); });
  view.querySelector("[data-x-used]")?.addEventListener("click", () => { put({ lastUsed: new Date().toISOString() }, "used"); haptic("success"); ctx.rerender(); });
  view.querySelector("[data-x-pack]")?.addEventListener("click", () => { put({ checklist: ["Passport and documents", "Chargers and adaptor", "Medication", "Clothes", "Toiletries", "Travel insurance details", "Bank cards"].map((text) => ({ text, done: false })) }); ctx.rerender(); });
  view.querySelector("[data-x-shop]")?.addEventListener("click", () => {
    const r = cur(), have = new Set(ctx.repo.all().filter((x) => x.type === "shopping" && x.status !== "done").map((x) => x.title.toLowerCase()));
    const lines = String(r.notes || "").split("\n").map((x) => x.replace(/^[-•*]\s*/, "").trim()).filter((x) => x && !have.has(x.toLowerCase()));
    const made = lines.map((t) => ctx.repo.save({ type: "shopping", domain: "home", title: t, links: [{ to: r.id, rel: "about" }] }));
    haptic("success"); ctx.say(made.length ? `Added ${made.length} to the shopping list.` : "They're all on the list already (or the notes are empty).", made.length ? { undo: () => { made.forEach((m) => ctx.repo.remove(m.id)); ctx.rerender(); } } : {});
  });
  view.querySelector("[data-x-run]")?.addEventListener("click", () => runRoutine(ctx, cur()));
}
/** a routine, one step at a time; the last step logs the routine as done today */
function runRoutine(ctx, r) {
  const steps = (r.extra?.checklist || []).map((c) => c.text); let i = 0;
  const step = () => openModal({ title: `${r.title}: ${i + 1} of ${steps.length}`, body: `<p class="l-step">${esc(steps[i])}</p>`, actions: [{ label: "Stop", value: false }, { label: i === steps.length - 1 ? "Finish" : "Next", primary: true, run: () => { haptic("success"); i++; if (i < steps.length) setTimeout(step, 50); else { const now = ctx.repo.get(r.id); if (now) ctx.repo.save({ ...now, log: [...(now.log || []), { at: new Date().toISOString(), done: true }] }, { what: "routine done" }); haptic("complete"); ctx.say(`${r.title}: done.`); ctx.rerender(); } } }] });
  step();
}

// ---------- shared spaces: a household's shopping list, chores and plans (supabase/migrations/20261130130000_life_spaces.sql) ----------
async function renderShared({ view, ctx }, spaceId) {
  const db = ctx.store.db, me = ctx.store.current?.user?.id;
  const head = pageHead({ kicker: "Gradify Life", kickerIcon: "people", title: "Shared spaces", sub: "A space for a household, a couple or a flat: a shopping list, chores and plans everyone in it can see and change. Nothing else in your Life is shared." });
  if (!db) { view.innerHTML = `<section class="lifeos-page life-page">${head}${widget({ title: "Sign in to share", state: "empty", empty: "Shared spaces need an account, so the others can see the same list." })}</section>`; return; }
  const q = async (p) => { const { data, error } = await p; if (error) throw error; return data; };
  let spaces = [];
  try { spaces = await q(db.from("life_spaces").select("id, name, owner, invite, created_at").order("created_at")); }
  catch { if (ctx.current && !ctx.current()) return; view.innerHTML = `<section class="lifeos-page life-page">${head}${widget({ title: "Shared spaces", state: "error", error: "Couldn't reach your account. Check your connection and try again." })}</section>`; return; }
  if (ctx.current && !ctx.current()) return; // moved on while waiting
  const sp = spaces.find((x) => x.id === spaceId) || null;
  if (!sp) {
    view.innerHTML = `<section class="lifeos-page life-page">${head}<div class="life-grid"><div class="life-col">
      ${widget({ icon: "people", title: "Your spaces", state: spaces.length ? "ready" : "empty", empty: "You're not in any shared space yet.", body: `<ul class="l-list">${spaces.map((x) => `<li><a class="l-main" href="#/lifeshared/${esc(x.id)}"><b>${esc(x.name)}</b><small>${x.owner === me ? "You made this" : "Shared with you"}</small></a></li>`).join("")}</ul>` })}
    </div><div class="life-col">
      ${widget({ icon: "sparkles", title: "Make a space", body: `<form id="sh-new" class="l-capture"><input name="n" maxlength="60" required placeholder="e.g. Flat 4, Home, Us" aria-label="Name"><button class="l-mini">Make it</button></form>` })}
      ${widget({ icon: "share", title: "Join one", body: `<form id="sh-join" class="l-capture"><input name="c" maxlength="64" required placeholder="Invite code" aria-label="Invite code" autocomplete="off"><button class="l-mini">Join</button></form><p class="l-err sub" hidden></p>` })}
    </div></div></section>`;
    view.querySelector("#sh-new").addEventListener("submit", async (e) => { e.preventDefault(); try { const [x] = await q(db.from("life_spaces").insert({ name: e.target.n.value.trim() }).select("id")); haptic("success"); location.hash = `#/lifeshared/${x.id}`; } catch { ctx.say("Couldn't make the space. Try again."); } });
    view.querySelector("#sh-join").addEventListener("submit", async (e) => { e.preventDefault(); const { data, error } = await db.rpc("join_life_space", { code: e.target.c.value.trim() }); if (error) { const p = e.target.nextElementSibling; p.hidden = false; p.textContent = /full/.test(error.message) ? "That space is full." : "No space has that code."; haptic("warn"); return; } haptic("success"); location.hash = `#/lifeshared/${data}`; });
    return;
  }
  // a failed read says so (with a retry), never shows as an empty list
  const [items, members] = await Promise.all([q(db.from("life_space_items").select("id, value, updated_at, updated_by").eq("space_id", sp.id).order("updated_at", { ascending: false })).catch(() => null), q(db.from("life_space_members").select("user_id, role").eq("space_id", sp.id)).catch(() => null)]);
  if (ctx.current && !ctx.current()) return; // moved on while waiting
  if (!items || !members) { view.innerHTML = `<section class="lifeos-page life-page">${head}${widget({ title: sp.name, state: "error", error: "Couldn't load this space just now.", actions: `<button class="l-mini" id="sh-retry">Try again</button>` })}</section>`; view.querySelector("#sh-retry").addEventListener("click", () => renderShared({ view, ctx }, sp.id)); return; }
  const owner = sp.owner === me, open = items.filter((i) => !i.value.done), done = items.filter((i) => i.value.done).slice(0, 20);
  const li = (i) => `<li data-sid="${esc(i.id)}"><button type="button" class="l-done" data-sh="tick" aria-pressed="${Boolean(i.value.done)}" aria-label="${esc(i.value.title)}">${i.value.done ? icon("check") : ""}</button><span class="l-main"><b>${esc(i.value.title)}</b><small>${esc(i.value.kind || "Shopping")}${i.updated_by === me ? " · you" : ""} · ${esc(when(i.updated_at))}</small></span><button class="l-mini" data-sh="del" aria-label="Remove">×</button></li>`;
  view.innerHTML = `<section class="lifeos-page life-page">${pageHead({ kicker: "Shared space", kickerIcon: "people", title: sp.name, sub: `${members.length} member${members.length === 1 ? "" : "s"}. Everyone here sees and changes these, and nothing else of yours.`, actions: `<a class="btn btn-ghost lg btn-sm" href="#/lifeshared"><span>All spaces</span></a>` })}
    <div class="life-grid"><div class="life-col">
      ${widget({ icon: "checklist", title: "To get or do", metric: String(open.length), metricLabel: "open", body: `<form id="sh-add" class="l-form" style="grid-template-columns:1fr auto auto"><input name="t" maxlength="120" required placeholder="Milk, bin day, book the plumber" aria-label="Add"><select name="k" aria-label="Kind"><option>Shopping</option><option>Chore</option><option>Plan</option></select><button class="l-mini">Add</button></form><ul class="l-list">${open.map(li).join("")}</ul>` })}
      ${done.length ? widget({ title: "Done", body: `<ul class="l-list">${done.map(li).join("")}</ul>` }) : ""}
    </div><div class="life-col">
      ${widget({ icon: "share", title: "Invite someone", body: `<p class="sub">Send them this code. Anyone with it can join, up to 12 people.</p><p class="l-code">${esc(sp.invite)}</p>`, actions: owner ? `<button class="l-mini" id="sh-copy">Copy</button><button class="l-mini" id="sh-new-code">New code</button>` : `<button class="l-mini" id="sh-copy">Copy</button>` })}
      ${widget({ icon: "people", title: "Members", body: `<ul class="l-list">${members.map((m) => `<li><span class="l-main"><b>${m.user_id === me ? "You" : "A member"}</b><small>${m.role === "owner" ? "Made this space" : "Member"}</small></span>${owner && m.role !== "owner" ? `<button class="l-mini danger" data-kick="${esc(m.user_id)}">Remove</button>` : ""}</li>`).join("")}</ul>`, actions: owner ? `<button class="l-mini danger" id="sh-delete">Delete the space</button>` : `<button class="l-mini danger" id="sh-leave">Leave</button>` })}
    </div></div></section>`;
  const reload = () => renderShared({ view, ctx }, sp.id);
  // every write is checked: a failure keeps the screen and says so, never reports success it didn't have
  const write = async (p, ok) => { const { error } = await p; if (error) { ctx.say("That didn't save: check your connection and try again."); haptic("warn"); return false; } if (ok) ctx.say(ok); return true; };
  view.querySelector("#sh-add").addEventListener("submit", async (e) => { e.preventDefault(); const t = e.target.t.value.trim(); if (!t) return; if (await write(db.from("life_space_items").insert({ space_id: sp.id, id: `i${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, value: { title: t, kind: e.target.k.value } }))) { haptic("success"); reload(); } });
  view.querySelectorAll("[data-sh]").forEach((b) => b.addEventListener("click", async () => { const id = b.closest("[data-sid]").dataset.sid, it = items.find((x) => x.id === id); if (!(await write(b.dataset.sh === "del" ? db.from("life_space_items").delete().eq("space_id", sp.id).eq("id", id) : db.from("life_space_items").update({ value: { ...it.value, done: !it.value.done } }).eq("space_id", sp.id).eq("id", id)))) return; haptic(b.dataset.sh === "del" ? "tap" : "complete"); reload(); }));
  view.querySelector("#sh-copy").addEventListener("click", () => { navigator.clipboard?.writeText(sp.invite); ctx.say("Code copied."); });
  view.querySelector("#sh-new-code")?.addEventListener("click", async () => { if (await write(db.from("life_spaces").update({ invite: crypto.randomUUID().replace(/-/g, "") }).eq("id", sp.id), "New code made: the old one no longer works.")) reload(); });
  view.querySelectorAll("[data-kick]").forEach((b) => b.addEventListener("click", async () => { if (!(await confirmDestructive({ title: "Remove them from the space?", body: "They'll stop seeing this list straight away.", confirm: "Remove" }))) return; // removal and a new invite code in one transaction (a removed member can't rejoin with the old code)
    if (await write(db.rpc("remove_life_member", { s: sp.id, member: b.dataset.kick }), "Removed. The invite code has changed, so share the new one with anyone still to join.")) reload(); }));
  view.querySelector("#sh-leave")?.addEventListener("click", async () => { if (!(await confirmDestructive({ title: `Leave ${sp.name}?`, body: "You'll need the space's current invite code to come back.", confirm: "Leave" }))) return; if (await write(db.from("life_space_members").delete().eq("space_id", sp.id).eq("user_id", me))) location.hash = "#/lifeshared"; });
  view.querySelector("#sh-delete")?.addEventListener("click", async () => { if (!(await confirmDestructive({ title: `Delete ${sp.name}?`, body: "Its list goes for everyone in it. This can't be undone.", confirm: "Delete the space" }))) return; if (await write(db.from("life_spaces").delete().eq("id", sp.id))) location.hash = "#/lifeshared"; });
}

// ---------- each area's deeper tools (kit/life/depth.js) ----------
const pct = (a, b) => (b ? Math.max(0, Math.min(100, Math.round((a / b) * 100))) : 0);
export function areaDepth(id, recs, now) {
  const mine = recs.filter((r) => !r.archived), out = [];
  if (id === "finance") {
    const bs = budgets(mine, { now }), ef = emergencyFund(mine, { now }), nw = netWorth(mine), debts = mine.filter((r) => r.type === "debt"), plan = debts.length > 1 ? payoffPlan(mine) : null;
    out.push(widget({ icon: "coins", title: "Budgets", state: bs.length ? "ready" : "empty", empty: "Add a budget (Groceries £200 a month); spending tagged or named the same counts towards it. Tick “roll over” on its page to carry what's left into next month.",
      body: bs.map((x) => `<p>${statusHtml(x.status)} <a href="#/life/r/${esc(x.b.id)}"><b>${esc(x.b.title)}</b></a> <span class="sub">${gbp(x.spent)} of ${gbp(x.limit)}${x.rolled ? ` (incl. ${gbp(x.rolled)} rolled over)` : ""} · ${x.left >= 0 ? `${gbp(x.left)} left` : `${gbp(-x.left)} over`}${x.projected != null ? ` · heading for ${gbp(x.projected)} <span class="l-tag est">Estimate</span>` : ""}</span></p><span class="l-bar"><i style="width:${x.pct > 100 ? 100 : x.pct}%"></i></span>`).join("") }));
    out.push(widget({ icon: "shield", title: "Net worth and safety net", body: `<div class="l-stats"><div><b>${gbp(nw.net)}</b><span>net worth</span></div><div><b>${gbp(nw.assets)}</b><span>accounts and assets</span></div><div><b>${gbp(nw.debts)}</b><span>owed</span></div><div><b>${ef.months != null ? `${ef.months} months` : "–"}</b><span>emergency fund covers <span class="l-tag est">Estimate</span></span></div></div>${ef.monthly ? `<p class="sub">Three months of essentials is about ${gbp(ef.target)}. Tag a savings account “emergency” to count it.</p>` : ""}`, foot: "Private. Add accounts, savings, assets and debts as records." }));
    if (debts.length) out.push(widget({ icon: "trend", title: "Paying off debt", body: `<ul class="l-list">${debts.map((d) => { const p = debtPayoff(d); return `<li><a class="l-main" href="#/life/r/${esc(d.id)}"><b>${esc(d.title)}: ${gbp(d.amount)}</b><small>${d.extra?.rate ?? "?"}% APR · ${d.extra?.payment ? `${gbp(d.extra.payment)} a month` : "no payment set"} · ${esc(p.line || "")}</small></a></li>`; }).join("")}</ul>${plan ? (plan.months != null ? `<p class="sub">Clear the highest rate first (${plan.order.map((x) => esc(x.title)).join(" → ")}): all done in ${plan.months} months, ${gbp(plan.interest)} interest. <span class="l-tag est">Estimate</span></p>` : `<p class="sub">Set a monthly payment on each debt (one that covers its interest) to see when they'd all be clear.</p>`) : ""}`, foot: "Gradify never makes payments. For help with debt, StepChange and MoneyHelper are free." }));
  }
  if (id === "health") {
    const w = intake(mine, "water", { now }), c = intake(mine, "caffeine", { now }), latest = (t) => mine.filter((r) => r.type === t && r.value != null).sort((a, b) => b.created - a.created)[0];
    const hr = latest("heartrate"), st = latest("steps"), allergies = mine.filter((r) => r.type === "allergy"), symptoms = mine.filter((r) => r.type === "symptom").sort((a, b) => b.created - a.created).slice(0, 5);
    out.push(widget({ icon: "heartbeat", title: "Today", body: `<div class="l-stats"><div><b>${w.today}</b><span>glasses of water</span></div><div><b>${c.today}</b><span>caffeinated drinks</span></div><div><b>${st ? Number(st.value).toLocaleString("en-GB") : "–"}</b><span>steps${st ? `, ${esc(new Date(st.created).toLocaleDateString("en-GB", { weekday: "short" }))}` : ""}</span></div><div><b>${hr ? `${hr.value}` : "–"}</b><span>resting heart rate</span></div></div>
      <div class="lw-acts"><button class="l-mini" data-intake="water">+ Water</button><button class="l-mini" data-intake="caffeine">+ Coffee or tea</button></div>${c.today >= 4 ? `<p class="sub">${statusHtml("info")} That's ${c.today} caffeinated drinks today; it can make sleep harder.</p>` : ""}`, foot: `7-day average: ${w.avg} glasses, ${c.avg} caffeinated drinks. “log 8000 steps” or “log resting heart rate 62” in Ask.` }));
    if (allergies.length || symptoms.length) out.push(widget({ icon: "cross", title: "Allergies, conditions and symptoms", body: `${allergies.length ? `<p><b>${allergies.map((a) => esc(a.title)).join(", ")}</b></p>` : ""}${symptoms.length ? listHtml(symptoms) : ""}`, foot: "Private. Not medical advice: if a symptom worries you, call NHS 111 or your GP." }));
  }
  if (id === "home") {
    const rm = rooms(mine), mu = meterUsage(mine), orders = mine.filter((r) => r.type === "order" && (r.status !== "done" || returnOpen(r, now)));
    if (rm.length) out.push(widget({ icon: "home", title: "Rooms", body: rm.map((x) => `<details><summary><b>${esc(x.room)}</b> <span class="sub">${x.items.length} item${x.items.length === 1 ? "" : "s"}${x.value ? ` · ${gbp(x.value)}` : ""}</span></summary>${listHtml(x.items, { actions: false })}</details>`).join(""), foot: "Set an item's room on its page. Useful for insurance and moving." }));
    out.push(widget({ icon: "trend", title: "Meter readings", state: mu.length ? "ready" : "empty", empty: "Add a meter reading now and then; Gradify works out what you use a day.", body: mu.map((u) => `<p><b>${esc(u.utility)}</b> <span class="sub">${u.perDay != null ? `${u.perDay} units a day lately` : "one reading so far"}${u.change != null ? ` · ${u.change > 0 ? "up" : "down"} ${Math.abs(u.change)}% on before` : ""} · last ${esc(when(u.latest.start || new Date(u.latest.created).toISOString(), { time: false }))}</span></p>`).join(""), actions: `<button class="l-mini" data-life="add" data-domain="home" data-type="meter">+ Reading</button>` }));
    if (orders.length) out.push(widget({ icon: "upload", title: "Deliveries and returns", body: orderRows(orders) }));
  }
  if (id === "lifestyle") {
    const prods = mine.filter((r) => r.type === "product"), wish = mine.filter((r) => r.type === "wish"), orders = mine.filter((r) => r.type === "order" && (r.status !== "done" || returnOpen(r, now)));
    if (prods.length) out.push(widget({ icon: "sparkles", title: "Products", body: `<ul class="l-list">${prods.sort((a, b) => (a.expires || "~").localeCompare(b.expires || "~")).map((p) => { const left = p.expires ? Math.ceil((Date.parse(p.expires) - now) / DAY) : null; return `<li data-id="${esc(p.id)}">${statusHtml(left == null ? "neutral" : left < 0 ? "critical" : left < 30 ? "caution" : "ok")}<a class="l-main" href="#/life/r/${esc(p.id)}"><b>${esc(p.title)}</b><small>${left == null ? "Set when you opened it" : left < 0 ? "Past its use-by: time for a new one" : `Use within ${left} days`}${p.stock != null ? ` · ${p.stock} spare` : ""}</small></a><button class="l-mini" data-life="shop">Restock</button></li>`; }).join("")}</ul>` }));
    out.push(widget({ icon: "star", title: "Wishlist", state: wish.length ? "ready" : "empty", empty: "Things you'd like, with prices: handy for birthdays, and for waiting a week before buying.", body: `<ul class="l-list">${wish.map((w) => `<li data-id="${esc(w.id)}"><a class="l-main" href="#/life/r/${esc(w.id)}"><b>${esc(w.title)}</b><small>${w.amount != null ? gbp(w.amount) : ""}${w.place ? ` · ${esc(w.place)}` : ""} · added ${Math.floor((now - w.created) / DAY)} days ago</small></a></li>`).join("")}</ul>`, actions: `<button class="l-mini" data-life="add" data-domain="lifestyle" data-type="wish">+ Wish</button>` }));
    if (orders.length) out.push(widget({ icon: "upload", title: "Deliveries and returns", body: orderRows(orders) }));
  }
  return out.join("");
}
const trackUrl = (o) => (o.extra?.tracking ? `https://www.google.com/search?q=${encodeURIComponent(`${o.extra.carrier || ""} tracking ${o.extra.tracking}`.trim())}` : null);
const orderRows = (orders) => `<ul class="l-list">${orders.sort((a, b) => (a.due || "~").localeCompare(b.due || "~")).map((o) => `<li data-id="${esc(o.id)}">${o.status === "done" ? `<button type="button" class="l-mini" data-x-returned="${esc(o.id)}">Returned</button>` : `<button type="button" class="l-done" data-life="done" aria-label="Arrived: ${esc(o.title)}"></button>`}<a class="l-main" href="#/life/r/${esc(o.id)}"><b>${esc(o.title)}</b><small>${o.due ? `Expected ${esc(when(o.due, { time: false }))}` : "No date"}${o.extra?.carrier ? ` · ${esc(o.extra.carrier)}` : ""}${o.extra?.returnBy ? ` · return by ${esc(when(o.extra.returnBy, { time: false }))}` : ""}</small></a>${trackUrl(o) ? `<a class="l-mini" href="${esc(trackUrl(o))}" target="_blank" rel="noopener">Track</a>` : ""}</li>`).join("")}</ul>`;
export function wireAreaDepth(view, ctx) {
  // arrived orders stay listed for their return window; "Returned" closes it
  view.querySelectorAll("[data-x-returned]").forEach((b) => b.addEventListener("click", () => { const r = ctx.repo.get(b.dataset.xReturned); if (!r) return; ctx.repo.save({ ...r, extra: { ...r.extra, returned: new Date().toISOString() } }, { what: "returned" }); haptic("success"); ctx.rerender(); }));
  view.querySelectorAll("[data-intake]").forEach((b) => b.addEventListener("click", () => {
    const type = b.dataset.intake;
    try { ctx.repo.save({ type, domain: "health", title: type === "water" ? "Water" : "Caffeine", value: 1, start: new Date().toISOString(), private: true }, { what: "logged" }); } catch (x) { ctx.say(x.message); return; }
    haptic("tap"); ctx.rerender();
  }));
}

// ---------- templates ----------
export function templatePicker(ctx, { onMade } = {}) {
  const mine = ctx.settings().templates || [];
  const row = (t, own) => `<li><span class="l-main"><b>${esc(t.name)}</b><small>${esc(domainOf(t.rec.domain)?.label || "")}${t.rec.extra?.checklist?.length ? ` · ${t.rec.extra.checklist.length} steps` : t.rec.extra?.milestones?.length ? ` · ${t.rec.extra.milestones.length} milestones` : ""}${own ? " · yours" : ""}</small></span><button type="button" class="l-mini" data-tpl="${esc(t.id)}">Use</button>${own ? `<button type="button" class="l-mini danger" data-tpl-del="${esc(t.id)}" aria-label="Delete template">×</button>` : ""}</li>`;
  openModal({ title: "Start from a template", body: `<ul class="l-list" id="tpl-list">${[...mine.map((t) => row(t, true)), ...TEMPLATES.map((t) => row(t, false))].join("")}</ul><p class="sub">Save any record as a template from its page.</p>`, actions: [{ label: "Close", value: false }] });
  const list = document.querySelector("#tpl-list");
  list?.addEventListener("click", (e) => {
    const use = e.target.closest("[data-tpl]"), del = e.target.closest("[data-tpl-del]");
    if (del) { ctx.saveSettings({ templates: (ctx.settings().templates || []).filter((t) => t.id !== del.dataset.tplDel) }); del.closest("li").remove(); return; } // the current list each time
    if (!use) return;
    const t = [...mine, ...TEMPLATES].find((x) => x.id === use.dataset.tpl);
    try { const r = ctx.repo.save(fromTemplate(t, { now: new Date() }), { what: `from template: ${t.name}` }); haptic("success"); document.querySelector(".gx-dfoot button")?.click(); onMade ? onMade(r) : (location.hash = `#/life/r/${r.id}`); } catch (x) { ctx.say(x.message); }
  });
}

// ---------- the router's door for these screens ----------
export const TOOL_ROUTES = ["lifetasks", "lifesearch", "lifeanalytics", "lifesettings", "lifesecurity", "lifeshared"];
export function renderTool(name, arg, more, env) {
  const f = { lifetasks: (e) => renderTasks(e, arg || "today"), lifesearch: renderSearch, lifeanalytics: renderAnalytics, lifesettings: renderSettings, lifesecurity: renderSecurity, lifeshared: (e) => renderShared(e, arg) }[name];
  return f ? f(env) : null;
}
