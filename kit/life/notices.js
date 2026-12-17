// Gradify Life: proactive notifications and calendar export (docs/product/LIFEOS.md, "Notifications").
//
//   notices(records, { now, prefs, collisions })   what's worth telling the learner now, as notification-centre items
//                                                 (kit/ui/inbox.js setLive): reminders that are due, things overdue,
//                                                 bills and birthdays coming, collisions. Per-area switches, quiet hours
//                                                 and digest mode apply; never more than `cap` at once, important first.
//   toIcs(records)                                Life events, appointments, bookings and dated tasks as an .ics file
// Pure (tests/life.test.mjs).
import { radar } from "./intel.js";
import { domainOf } from "./domains.js";

export const NOTIFY_DEFAULTS = Object.freeze({ mode: "important", quietFrom: 21 * 60 + 30, quietTo: 8 * 60, areas: {}, cap: 5 });
export const notifyPrefs = (p = {}) => ({ ...NOTIFY_DEFAULTS, ...p, areas: { ...(p.areas || {}) } });
const inQuiet = (mins, q) => (q.quietFrom > q.quietTo ? mins >= q.quietFrom || mins < q.quietTo : mins >= q.quietFrom && mins < q.quietTo);

export function notices(records, { now = new Date(), prefs = {}, collisions = [] } = {}) {
  const p = notifyPrefs(prefs), t = +new Date(now), d = new Date(now), mins = d.getHours() * 60 + d.getMinutes(), out = [];
  if (p.mode === "off") return [];
  const allowed = (dom) => p.areas[dom] !== false;
  // reminders: "remind me" tasks whose time has come
  for (const r of records) if (!r.archived && r.status !== "done" && r.extra?.remindAt && Date.parse(r.extra.remindAt) <= t && allowed(r.domain))
    out.push({ key: `life-remind-${r.id}-${r.extra.remindAt}`, kind: "deadline", cat: "important", title: r.title, body: "Reminder", href: `app.html#/life/r/${r.id}` });
  for (const x of radar(records, { now, horizon: 3 })) {
    if (!allowed(x.domain)) continue;
    const important = x.status === "critical" || (x.status === "caution" && ["bill", "due", "birthday"].includes(x.kind));
    out.push({ key: `life-${x.kind}-${x.id}-${x.date?.slice(0, 10) || ""}`, kind: "deadline", cat: important ? "important" : "info", title: x.title, body: `${domainOf(x.domain)?.label}: ${x.line}`, href: `app.html#/life/r/${x.id}` });
  }
  for (const c of collisions.filter((x) => x.status === "critical")) out.push({ key: `life-col-${c.id}-${d.toISOString().slice(0, 10)}`, kind: "deadline", cat: "important", title: c.headline, body: c.detail, href: "app.html#/life" });
  let list = out.sort((a, b) => (a.cat === "important" ? 0 : 1) - (b.cat === "important" ? 0 : 1));
  if (p.mode === "important") list = list.filter((x) => x.cat === "important");
  if (inQuiet(mins, p)) list = list.map((x) => ({ ...x, cat: x.cat === "important" ? "important" : "quiet" }));
  if (p.mode === "digest") return list.length ? [{ key: `life-digest-${d.toISOString().slice(0, 10)}`, kind: "deadline", cat: "info", title: `Today in Life: ${list.length} thing${list.length === 1 ? "" : "s"} worth a look`, body: list.slice(0, 3).map((x) => x.title).join(" · "), href: "app.html#/life" }] : [];
  return list.slice(0, p.cap);
}

const icsDate = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const icsEsc = (s) => String(s || "").replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
export function toIcs(records, { now = new Date() } = {}) {
  const ev = records.filter((r) => !r.archived && (r.start || r.due || r.extra?.block) && r.status !== "done");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gradify//Life//EN", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Gradify Life"];
  for (const r of ev) {
    const startIso = r.start || (r.extra?.block ? new Date(new Date(`${r.extra.block.day}T00:00`).getTime() + r.extra.block.start * 6e4).toISOString() : r.due);
    const end = r.end || new Date(Date.parse(startIso) + (r.mins || 30) * 6e4).toISOString();
    lines.push("BEGIN:VEVENT", `UID:${r.id}@life.getgradify.com`, `DTSTAMP:${icsDate(now)}`, `DTSTART:${icsDate(startIso)}`, `DTEND:${icsDate(end)}`, `SUMMARY:${icsEsc(r.title)}`, ...(r.place ? [`LOCATION:${icsEsc(r.place)}`] : []), ...(r.private ? ["CLASS:PRIVATE"] : []), "END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}
