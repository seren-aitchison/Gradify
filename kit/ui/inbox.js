// The notification centre on the page (docs/NOTIFICATIONS.md, "In the app"): a bell in the top bar with the unread
// count, and a drawer with what's worth knowing, grouped, each with what can be done about it there and then. The
// rules are kit/intel/inbox.js.
//
//   mountInbox(host, { where })     the bell, after `host`
//   setLive(items)                  the app's live items (deadlines, sessions, cards due…), worked out from its model
//   notify(event, { pop })          something happened (an import, an achievement, a sync failure): kept, and shown
//                                   as a toast too if it may interrupt now (category, quiet hours, frequency, studying)
//   onInboxAction(fn)               the app does the actions that need its store: done, tomorrow, plan, retry
//   inboxSettings() / saveInboxSettings(s)   what shows and what may pop up (device-local, mirrored from the account)
//
// Kept on this device (gradify.inbox), like pathways; cleared on sign-out with them.
import { esc, ensureStyles } from "./store.js";
import { uiIcon as ic } from "./icons.js";
import { openDrawer } from "./overlay.js";
import { toast } from "./feedback.js";
import { CATS, KIND, ACTIONS, visible, addEvent, mark, prune, grouped, unread, mayInterrupt, settingsOf, catOf } from "../intel/inbox.js";

const KEY = "gradify.inbox", SET = "gradify.inbox.settings", EVT = "gradify:inbox";
let memory = null, live = [], handler = null;
const read = () => { if (memory) return memory; try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } };
function write(rec) {
  const kept = prune(rec, live.map((x) => x.key));
  try { localStorage.setItem(KEY, JSON.stringify(kept)); memory = null; } catch { memory = kept; }
  dispatchEvent(new CustomEvent(EVT));
}
export function inboxSettings() { try { return settingsOf(JSON.parse(localStorage.getItem(SET) || "null")); } catch { return settingsOf(null); } }
export function saveInboxSettings(s) { try { localStorage.setItem(SET, JSON.stringify(settingsOf(s))); } catch { /* storage off */ } dispatchEvent(new CustomEvent(EVT)); }
export const onInboxAction = (fn) => { handler = fn; };
// Undo a dismissal: put back only what each item was before, in the record as it is now (anything added, read or
// popped up since is kept)
// a selector that finds the same control again after the drawer repaints
function selectorOf(el) {
  const q = (v) => CSS.escape(v);
  if (el.dataset.tab) return `[data-tab="${q(el.dataset.tab)}"]`;
  if (el.dataset.ibAll) return `[data-ib-all="${q(el.dataset.ibAll)}"]`;
  const key = el.closest("[data-key]")?.dataset.key;
  // the title link and the Open button share an action: the tag tells them apart
  if (el.dataset.ib && key) return `[data-key="${q(key)}"] ${el.localName}[data-ib="${q(el.dataset.ib)}"]`;
  // a group by its own key, not its place: groups reorder as items come and go
  if (el.matches(".ib-g > summary") && el.parentElement.dataset.group) return `.ib-g[data-group="${q(el.parentElement.dataset.group)}"] > summary`;
  if (el.closest("[data-ib-prefs]") && el.name) return `[data-ib-prefs] [name="${q(el.name)}"]`;
  if (el.matches(".ib-prefs > summary")) return ".ib-prefs > summary";
  if (el.matches("a[href]")) return `a[href="${q(el.getAttribute("href"))}"]`;
  return null;
}
// was: { key: { dismissed, item } }. An item pruned meanwhile (dismissing an old event lets it go at once) comes back
// from the copy kept when it was dismissed
function undismiss(was) {
  const rec = read(), items = { ...(rec.items || {}) };
  for (const [k, { dismissed, item }] of Object.entries(was)) items[k] = { ...(items[k] || item || { key: k }), dismissed };
  write({ ...rec, items });
}
const before = (keys) => Object.fromEntries(keys.map((k) => { const it = read().items?.[k]; return [k, { dismissed: it?.dismissed || false, item: it ? { ...it } : null }]; }));
export function clearInbox() { memory = null; live = []; for (const k of [KEY, SET]) { try { localStorage.removeItem(k); } catch { /* fine */ } } dispatchEvent(new CustomEvent(EVT)); }

const minuteNow = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
// studying: a lesson, a review or a quiz is open, focus mode is on, or Gradify Life's Focus Mode (#/focus) is open.
// Only important things interrupt then
const studying = () => /#\/(lesson|study|review|target|tools\/quiz|tools\/cards\/[^/]+\/review)/.test(location.hash) || document.documentElement.classList.contains("co-reading") || document.documentElement.dataset.aFocus === "on" || document.documentElement.classList.contains("life-focus"); // Life Focus: only while a session is open
function maybePop(it) {
  // cards due are already on Today and behind the bell: they never float over the screen
  if (it.kind === "due") return;
  // points, levels and Momentum hidden (the reading panel): achievements wait quietly in the centre, never pop up
  if (it.kind === "progress" && document.documentElement.dataset.aGame === "hide") return;
  const s = inboxSettings(), rec = read();
  if (!mayInterrupt(it, { settings: s, quiet: s.quiet || null, minute: minuteNow(), focus: studying(), popped: rec.popped || [] })) return;
  // the hourly limit counts only what it limits: an important pop-up isn't recorded against it
  if (catOf(it) !== "important") write({ ...rec, popped: [...(rec.popped || []), Date.now()] });
  // the notification sound picked in the Studio (none until picked)
  import("../game/notify-sound.js").then((m) => m.playSound()).catch(() => {});
  toast({ html: `<b>${esc(it.title)}</b>${it.body ? ` ${esc(it.body)}` : ""}` }, { key: `inbox:${it.key}`, tone: it.cat === "important" ? "warn" : "info", icon: KIND[it.kind]?.icon, timeout: 7000, ...(it.href ? { action: { label: "Open", run: () => open(it) } } : {}) });
}

/** the app's live items: new important ones (a session about to start, a deadline tomorrow) may pop up once */
export function setLive(items = []) {
  const rec = read(), seen = new Set(rec.seen || []);
  live = items;
  const fresh = items.filter((x) => !seen.has(x.key));
  if (fresh.length) {
    write({ ...rec, seen: [...seen, ...fresh.map((x) => x.key)].slice(-200) });
    const st = read().items || {};
    for (const it of fresh) if (!st[it.key]?.read && !st[it.key]?.dismissed) maybePop({ ...it, cat: it.cat || KIND[it.kind]?.cat });
  } else dispatchEvent(new CustomEvent(EVT));
}
/** something happened: keep it in the centre, and tell the learner now if it may interrupt */
export function notify(ev, { pop = true } = {}) {
  const rec = addEvent(read(), ev);
  write(rec);
  const key = ev.key || Object.keys(rec.items).at(-1);
  if (pop) maybePop({ ...rec.items[key], cat: ev.cat || KIND[ev.kind]?.cat });
}
export const listNow = () => visible(read(), live, inboxSettings());

function open(it) {
  write(mark(read(), it.key, { read: true }));
  if (!it.href) return;
  const u = new URL(it.href, location.href);
  if (u.pathname === location.pathname) location.hash = u.hash; else location.href = u.href;
}

// ---------- the drawer ----------
const rel = (t) => { const m = Math.round((Date.now() - t) / 60e3); return m < 1 ? "now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`; };
const itemHtml = (it) => `<li class="ib-it ${it.read ? "read" : ""} cat-${it.cat}" data-key="${esc(it.key)}">
  <span class="ib-ic" aria-hidden="true">${ic(KIND[it.kind]?.icon || "bell")}</span>
  <div class="ib-main"><b>${it.href ? `<a href="${esc(it.href)}" data-ib="open">${esc(it.title)}</a>` : esc(it.title)}</b>${it.body ? `<span>${esc(it.body)}</span>` : ""}
    <small>${esc(CATS[it.cat]?.label || "")}${it.event ? ` · ${rel(it.at)}` : ""}</small>
    <div class="ib-acts">${(it.actions || (it.href ? ["open"] : [])).map((a) => `<button type="button" class="ib-a${a === "open" ? " ib-open" : ""}" data-ib="${a}">${esc(ACTIONS[a] || a)}</button>`).join("")}
      ${it.read ? "" : `<button type="button" class="ib-a quiet" data-ib="read">Mark read</button>`}<button type="button" class="ib-a quiet" data-ib="dismiss" aria-label="Dismiss: ${esc(it.title)}">Dismiss</button></div></div></li>`;
function bodyHtml(tab) {
  const all = listNow(), list = tab === "all" ? all : all.filter((x) => x.cat === tab), G = grouped(list);
  const counts = Object.fromEntries(Object.keys(CATS).map((c) => [c, unread(all.filter((x) => x.cat === c))]));
  return `<div class="ib">
    <div class="gx-seg ib-tabs" role="group" aria-label="Show">${[["all", "All"], ...Object.entries(CATS).map(([k, v]) => [k, v.label])].map(([k, l]) => `<button type="button" data-tab="${k}" aria-pressed="${tab === k}">${esc(l)}${k !== "all" && counts[k] ? ` <em>${counts[k]}</em>` : ""}</button>`).join("")}</div>
    ${list.length ? `<div class="ib-top"><button type="button" class="ib-a quiet" data-ib-all="read">Mark all read</button><button type="button" class="ib-a quiet" data-ib-all="dismiss">Clear the read ones</button></div>
      <div class="ib-groups">${G.map((g) => g.title ? `<details class="ib-g" data-group="${esc(g.group)}" open><summary><b>${esc(g.title)}</b></summary><ul class="ib-list">${g.items.map(itemHtml).join("")}</ul></details>` : `<ul class="ib-list">${g.items.map(itemHtml).join("")}</ul>`).join("")}</div>`
    : `<p class="ib-empty">${ic("check")}<span><b>You're all caught up.</b> Deadlines, imports, sync problems and what's due will show here, and only the important ones pop up.</span></p>`}
    <details class="ib-prefs"><summary>${ic("bell")} What shows here, and what pops up</summary>${prefsHtml()}</details></div>`;
}
function prefsHtml() {
  const s = inboxSettings();
  return `<form class="ib-pf" data-ib-prefs>
    <table><thead><tr><th scope="col">Kind</th><th scope="col">Show</th><th scope="col">Pop up</th></tr></thead><tbody>
    ${Object.entries(CATS).map(([k, v]) => `<tr><th scope="row"><b>${esc(v.label)}</b><small>${esc(v.line)}</small></th><td><input type="checkbox" name="show-${k}" aria-label="Show ${esc(v.label)}" ${s.show[k] ? "checked" : ""}></td><td><input type="checkbox" name="popup-${k}" aria-label="Pop up ${esc(v.label)}" ${s.popup[k] && k !== "optional" ? "checked" : ""} ${k === "optional" ? "disabled title=\"Suggestions never pop up\"" : ""}></td></tr>`).join("")}
    </tbody></table>
    <label class="ib-row"><span>At most</span><select name="perHour">${[1, 2, 3, 5].map((n) => `<option value="${n}" ${s.perHour === n ? "selected" : ""}>${n}</option>`).join("")}</select><span>pop-ups an hour (important ones aren't counted)</span></label>
    <fieldset class="ib-kinds"><legend>Turn off a kind altogether</legend>${Object.entries(KIND).map(([k, v]) => `<label><input type="checkbox" name="kind-${k}" ${s.kinds[k] === false ? "" : "checked"}> ${esc(v.label)}</label>`).join("")}</fieldset>
    <p class="small muted">Nothing pops up in your quiet hours${s.quiet ? ` (${String(Math.floor(s.quiet.from / 60)).padStart(2, "0")}:${String(s.quiet.from % 60).padStart(2, "0")}–${String(Math.floor(s.quiet.to / 60)).padStart(2, "0")}:${String(s.quiet.to % 60).padStart(2, "0")})` : ""}, or while you're studying unless it's important. Phone and desktop notifications have their own settings in <a href="app.html#/intel">Intelligence › Controls</a>.</p>
  </form>`;
}

export function openInbox() {
  ensureStyles();
  let tab = "all";
  let body = null;
  const paint = () => {
    if (!body) return;
    const open = body.querySelector(".ib-prefs")?.open;
    // a repaint replaces the drawer's controls: keep focus on the same one (a tab, an item's action, a preference), or
    // if that one has gone (its item was dismissed), on the list's first control, so the keyboard doesn't lose its place
    const f = document.activeElement, inside = f && body.contains(f) ? f : null, sel = inside && selectorOf(inside);
    body.innerHTML = bodyHtml(tab);
    if (open) body.querySelector(".ib-prefs").open = true;
    // each in turn: a comma list would take whichever comes first on the page, and the tabs come before the items
    if (inside) [sel, ".ib-it [data-ib]", "[data-tab][aria-pressed='true']", "[data-tab]"].map((x) => x && body.querySelector(x)).find(Boolean)?.focus();
  };
  // however it closes (×, Escape, the backdrop), it stops listening
  const d = openDrawer({ title: "Notifications", body: bodyHtml(tab), onClose: () => removeEventListener(EVT, paint) });
  body = d.box.querySelector(".gx-body") || d.box;
  addEventListener(EVT, paint);
  body.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-tab]"); if (t) { tab = t.dataset.tab; paint(); return; }
    const all = e.target.closest("[data-ib-all]")?.dataset.ibAll;
    if (all) {
      const L = listNow(), keys = (all === "read" ? L : L.filter((x) => x.read)).map((x) => x.key);
      if (!keys.length) return;
      const was = before(keys);
      write(mark(read(), keys, all === "read" ? { read: true } : { dismissed: true }));
      if (all === "dismiss") toast(`Cleared ${keys.length}.`, { key: "ib", undo: () => undismiss(was) });
      return;
    }
    const b = e.target.closest("[data-ib]"); if (!b) return;
    const li = b.closest("[data-key]"), it = listNow().find((x) => x.key === li?.dataset.key); if (!it) return;
    const a = b.dataset.ib;
    if (a === "open") { e.preventDefault(); d.close(); open(it); return; }
    if (a === "read") { write(mark(read(), it.key, { read: true })); return; }
    if (a === "dismiss") { const was = before([it.key]); write(mark(read(), it.key, { dismissed: true })); toast("Dismissed.", { key: "ib", undo: () => undismiss(was) }); return; }
    if (a === "snooze") { write(mark(read(), it.key, { snoozed: Date.now() + 3 * 3600e3 })); toast("Back in three hours.", { key: "ib" }); return; }
    // done, tomorrow, plan, retry: the app does these (they change the plan or sync)
    if (!handler) { open(it); return; }
    b.disabled = true;
    await act(a, it.key, () => { b.disabled = false; });
  });
  // an app action on an item, found by its key each time (a retry works even if the drawer has repainted meanwhile)
  async function act(a, key, onFail = () => {}) {
    const it = listNow().find((x) => x.key === key); if (!it) return;
    try { const ok = await handler(a, it); if (ok !== false) write(mark(read(), key, a === "retry" ? { read: true } : { read: true, dismissed: a !== "plan" })); }
    catch (err) { onFail(); toast(`Couldn't do that just now: ${err?.message || "try again"}.`, { tone: "warn", key: "ib", action: { label: "Try again", run: () => act(a, key) } }); }
  }
  body.addEventListener("change", (e) => {
    const f = e.target.closest("[data-ib-prefs]"); if (!f) return;
    const s = inboxSettings(), fd = new FormData(f);
    for (const k of Object.keys(CATS)) { s.show[k] = fd.has(`show-${k}`); s.popup[k] = fd.has(`popup-${k}`); }
    s.perHour = Number(fd.get("perHour")) || 3;
    s.kinds = Object.fromEntries(Object.keys(KIND).filter((k) => !fd.has(`kind-${k}`)).map((k) => [k, false]));
    saveInboxSettings(s);
    toast("Saved.", { key: "ib", tone: "ok" });
  });
  return d;
}

/** the bell: after `host` in the top bar, with the unread count; opens the centre */
export function mountInbox(host, { where = "afterend" } = {}) {
  if (!host) return null;
  ensureStyles();
  const b = document.createElement("button");
  b.type = "button"; b.className = "ib-bell";
  host.insertAdjacentElement(where, b);
  const paint = () => {
    const n = unread(listNow()), imp = listNow().some((x) => !x.read && x.cat === "important");
    b.innerHTML = `${ic("bell")}${n ? `<em class="${imp ? "imp" : ""}">${n > 9 ? "9+" : n}</em>` : ""}`;
    b.setAttribute("aria-label", n ? `Notifications: ${n} unread${imp ? ", some important" : ""}` : "Notifications");
    b.title = "Notifications";
  };
  paint();
  addEventListener(EVT, paint);
  addEventListener("storage", (e) => { if (e.key === KEY || e.key === SET) paint(); });
  b.addEventListener("click", () => openInbox());
  return b;
}
