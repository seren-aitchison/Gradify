// The notification centre's rules (docs/NOTIFICATIONS.md, "In the app"): what's in it, how important each item is,
// how items group, which ones may interrupt and when, and what's kept. Pure: the page is kit/ui/inbox.js, and
// tests/inbox.test.mjs checks these.
//
// Two kinds of item:
//   · live: worked out from the learner's state each time (a deadline coming up, sessions missed, cards due, a topic
//     slipping, a session starting, sync trouble). Each has a stable key, so reading, dismissing or snoozing it sticks;
//     it goes away by itself once it no longer applies.
//   · events: things that happened (an import finished, an achievement, a pathway completed, a sync failure resolved).
//     They're kept until dismissed or until they're old (two weeks; important ones until read).
//
// Principles: actionable, not noisy. Every item opens the exact place it's about, and offers what can be done there
// and then (done, tomorrow, open, snooze, dismiss). Nothing interrupts in quiet hours, nothing interrupts more than the
// learner allows, and optional things never interrupt at all: they wait in the centre.

export const CATS = {
  important: { label: "Important", line: "Deadlines, and anything that needs you (sync problems, a session starting)." },
  info: { label: "Updates", line: "What happened: imports, plan changes, progress." },
  optional: { label: "Suggestions", line: "Nice to know: topics slipping, streaks, tips. They never pop up." },
};
export const KIND = {
  deadline: { cat: "important", icon: "flag", label: "Deadlines" },
  session: { cat: "important", icon: "clock", label: "Sessions starting" },
  sync: { cat: "important", icon: "cloud", label: "Sync problems" },
  missed: { cat: "info", icon: "route", label: "Missed sessions" },
  due: { cat: "info", icon: "cards", label: "Cards due" },
  import: { cat: "info", icon: "download", label: "Imports" },
  progress: { cat: "info", icon: "trophy", label: "Progress and achievements" },
  pathway: { cat: "info", icon: "route", label: "Pathways" },
  fading: { cat: "optional", icon: "alert", label: "Topics slipping" },
  streak: { cat: "optional", icon: "flame", label: "Streaks" },
  tip: { cat: "optional", icon: "sparkles", label: "Tips" },
};
export const catOf = (it) => it.cat || KIND[it.kind]?.cat || "info";
const DAY = 864e5, EVENT_LIFE = 14 * DAY;

/** the learner's centre settings, with defaults: which categories show, which may pop up, how often at most */
export const DEFAULTS = { show: { important: true, info: true, optional: true }, popup: { important: true, info: true, optional: false }, perHour: 3, kinds: {} };
export const settingsOf = (s) => ({ ...DEFAULTS, ...(s || {}), show: { ...DEFAULTS.show, ...(s?.show || {}) }, popup: { ...DEFAULTS.popup, ...(s?.popup || {}) }, kinds: { ...(s?.kinds || {}) } });

const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const dl = (d) => new Date(`${d}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

// ---------- live items, from the learner's state ----------
/**
 * s: { today, nowMin, deadlines: [{ day, title, kind, daysLeft, planned }], missed: [{ id, title, day }],
 *      nextSession: { id, title, start_min } | null, dueCards, fading: [{ name, key }], streak, studiedToday,
 *      sync: { state, waiting, since } }
 * Returns items: { key, kind, title, body, href, at, actions: [ids], group, ref }
 */
export function liveItems(s = {}, now = Date.now()) {
  const out = [], today = s.today;
  for (const d of (s.deadlines || []).filter((x) => x.daysLeft <= 7)) {
    out.push({ key: `deadline:${d.day}:${d.title}`, kind: "deadline", title: d.daysLeft === 0 ? `Today: ${d.title}` : d.daysLeft === 1 ? `Tomorrow: ${d.title}` : `${d.title} in ${d.daysLeft} days`,
      body: d.planned ? `${d.planned >= 60 ? `${Math.floor(d.planned / 60)} h${d.planned % 60 ? ` ${d.planned % 60} min` : ""}` : `${d.planned} min`} of study planned before it.` : "Nothing planned before it yet: plan some revision?", href: "app.html#/plan", at: now, actions: d.planned ? ["open"] : ["plan", "open"], group: "deadline", ref: d,
      cat: d.daysLeft <= 2 ? "important" : "info" });
  }
  if (s.nextSession && s.nextSession.start_min - s.nowMin <= 15 && s.nextSession.start_min >= s.nowMin)
    out.push({ key: `session:${today}:${s.nextSession.id}`, kind: "session", title: `${s.nextSession.title} at ${hhmm(s.nextSession.start_min)}`, body: "Your planned session starts soon.", href: s.nextSession.href || "app.html#/today", at: now, actions: ["open", "done", "tomorrow"], group: "session", ref: s.nextSession });
  if (s.missed?.length)
    out.push({ key: `missed:${s.missed.map((m) => m.id).sort().join(",")}`, kind: "missed", title: s.missed.length === 1 ? `“${s.missed[0].title}” didn't happen` : `${s.missed.length} sessions didn't happen`, body: "That's fine. Give them a new time, or let them go.", href: "app.html#/plan", at: now, actions: ["open", "tomorrow"], group: "missed", ref: s.missed });
  if (s.dueCards > 0)
    out.push({ key: `due:${today}`, kind: "due", title: `${s.dueCards} ${s.dueCards === 1 ? "card" : "cards"} due today`, body: `About ${Math.max(1, Math.round((s.dueCards * 25) / 60))} min.`, href: "app.html#/study", at: now, actions: ["open"], group: "due" });
  for (const f of (s.fading || []).slice(0, 5))
    out.push({ key: `fading:${today}:${f.key}`, kind: "fading", title: `${f.name} is slipping`, body: "A 3-minute review now saves relearning it.", href: `app.html#/study/t:${encodeURIComponent(f.key)}`, at: now, actions: ["open", "snooze"], group: "fading" });
  if (!s.studiedToday && (s.streak || 0) >= 2 && s.nowMin >= 18 * 60)
    out.push({ key: `streak:${today}`, kind: "streak", title: `Keep your ${s.streak}-day streak`, body: s.dueCards ? `${Math.min(s.dueCards, 10)} quick cards are enough.` : "Any lesson or review counts.", href: "app.html#/study", at: now, actions: ["open"], group: "streak" });
  // sync: only worth saying when it's been failing a while, or offline with changes waiting a long time
  const sy = s.sync;
  if (sy && (sy.state === "failed" || (sy.state === "offline" && sy.waiting > 0)) && now - (sy.since || now) >= 5 * 60e3)
    out.push({ key: `sync:${sy.state}`, kind: "sync", title: sy.state === "failed" ? "Your changes haven't synced" : "You're offline", body: `${sy.waiting ? `${sy.waiting} ${sy.waiting === 1 ? "change is" : "changes are"} saved on this device and ` : "Everything is saved on this device and "}will sync when it can.${sy.state === "failed" ? " Try now, or check your connection." : ""}`, href: "app.html#/account", at: now, actions: sy.state === "failed" ? ["retry", "open"] : ["open"], group: "sync" });
  return out;
}

// ---------- the record: live items plus events, with what the learner did to them ----------
/**
 * rec: { items: { key: { ...event, read, dismissed, snoozed (until), at } }, popped: [times] }
 * Returns the centre's list: live items (with their stored state) and stored events, newest first, without the
 * dismissed, the snoozed (until their time), expired events, or what the settings hide.
 */
export function visible(rec = {}, live = [], settings, now = Date.now()) {
  const st = settingsOf(settings), items = rec.items || {};
  const withState = (it) => ({ ...it, ...pick(items[it.key]), cat: catOf(it) });
  const liveKeys = new Set(live.map((x) => x.key));
  const events = Object.values(items).filter((x) => x.event && !liveKeys.has(x.key));
  return [...live.map(withState), ...events.map((x) => ({ ...x, cat: catOf(x) }))]
    .filter((x) => !x.dismissed && !(x.snoozed && x.snoozed > now) && st.show[x.cat] !== false && st.kinds[x.kind] !== false)
    .filter((x) => !x.event || now - x.at < EVENT_LIFE || (x.cat === "important" && !x.read))
    .sort((a, b) => rank(a) - rank(b) || b.at - a.at);
}
const pick = (s) => (s ? { read: s.read, dismissed: s.dismissed, snoozed: s.snoozed } : {});
const rank = (x) => (x.read ? 3 : 0) + { important: 0, info: 1, optional: 2 }[x.cat];

/** an event to keep (import done, achievement, pathway finished…): it's stored with its own key */
export function addEvent(rec = {}, ev, now = Date.now()) {
  const key = ev.key || `${ev.kind}:${now}`;
  return { ...rec, items: { ...(rec.items || {}), [key]: { ...ev, key, event: true, at: ev.at || now, read: false } } };
}
/** read / dismissed / snoozed, for one key or many */
export function mark(rec = {}, keys, patch, now = Date.now()) {
  const items = { ...(rec.items || {}) };
  for (const k of [].concat(keys)) items[k] = { ...(items[k] || { key: k }), ...patch, t: now };
  return { ...rec, items };
}
/** keep the record small: events past their life go, and state kept for live items that are long gone */
export function prune(rec = {}, liveKeys = [], now = Date.now()) {
  const keep = new Set(liveKeys), items = {};
  for (const [k, v] of Object.entries(rec.items || {})) {
    // an important event stays until it's been read, however old (a failed import mustn't vanish unseen)
    if (v.event ? now - v.at < EVENT_LIFE * 2 || (!v.read && !v.dismissed && catOf(v) === "important") : keep.has(k) || now - (v.t || 0) < 3 * DAY) items[k] = v;
  }
  return { ...rec, items, popped: (rec.popped || []).filter((t) => now - t < 3600e3) };
}

// ---------- grouping ----------
/** items of the same group shown together: [{ group, kind, items, title }], one entry per group, in list order */
export function grouped(list) {
  const out = [], at = new Map();
  for (const it of list) {
    // live items say their group; events of a kind group together (two achievements, three imports)
    const g = it.group || (it.event ? `ev:${it.kind}` : it.key);
    if (!at.has(g)) { at.set(g, out.length); out.push({ group: g, kind: it.kind, cat: it.cat, items: [] }); }
    out[at.get(g)].items.push(it);
  }
  for (const g of out) g.title = g.items.length > 1 ? groupTitle(g) : null;
  return out;
}
function groupTitle(g) {
  const n = g.items.length;
  return { fading: `${n} topics slipping`, deadline: `${n} deadlines this week`, import: `${n} imports`, progress: `${n} achievements`, pathway: `${n} pathways` }[g.kind] || `${n} ${KIND[g.kind]?.label.toLowerCase() || "notifications"}`;
}
export const unread = (list) => list.filter((x) => !x.read).length;

// ---------- interrupting: only what's worth it, never in quiet hours, never too often ----------
/**
 * May this item pop up (a toast) now? Only new unread items of a category allowed to pop up, outside quiet hours
 * (quiet: { from, to } minutes; overnight ranges wrap), not while the learner is studying (focus), and no more than
 * perHour in the last hour (important ones always may, unless in quiet hours).
 */
export function mayInterrupt(it, { settings, quiet = null, minute = 0, focus = false, popped = [], now = Date.now() } = {}) {
  const st = settingsOf(settings), cat = catOf(it);
  // suggestions never pop up, whatever the settings say; a kind turned off doesn't either
  if (cat === "optional" || st.kinds[it.kind] === false) return false;
  if (it.read || it.dismissed || !st.popup[cat]) return false;
  if (quiet && inQuiet(minute, quiet)) return false;
  if (focus && cat !== "important") return false;
  // only pop-ups that count towards the hourly limit are recorded in popped (important ones aren't)
  const recent = popped.filter((t) => now - t < 3600e3).length;
  return cat === "important" || recent < st.perHour;
}
export const inQuiet = (minute, q) => (q.from > q.to ? minute >= q.from || minute < q.to : minute >= q.from && minute < q.to);

// ---------- what an action is called ----------
export const ACTIONS = {
  open: "Open", done: "Mark done", tomorrow: "Tomorrow", snooze: "Later", plan: "Plan revision", retry: "Try now", dismiss: "Dismiss",
};
export { dl as dateLabel };
