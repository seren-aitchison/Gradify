// Gradify Life: task views, universal search and saved views (docs/product/LIFEOS.md, "Tasks" and "Search").
//
//   taskView(records, view, { now })   Today · Upcoming 7/14/30 · Overdue · Inbox · Kanban · List · Timeline · Calendar
//                                      · by priority, context, energy or area: [{ key, label, items }]
//   search(query, records, { now })    every area at once, with a type filter and plain queries: "tasks due next week",
//                                      "bills over £100", "notes about Sydney", "people I haven't contacted in 2 months",
//                                      "completed projects this year", "#tag", "in:health"
//   bulk(records, ids, op)             the same change to many records: done, archive, move area, priority, tag
// Pure (tests/life.test.mjs).
import { DOMAINS, domainOf, TYPES } from "./domains.js";
import { rank, dayKey } from "./schedule.js";

const DAY = 864e5;
const live = (r) => !r.archived;
const open = (r) => !["done", "skipped", "archived"].includes(r.status);
const dueOf = (r) => r.cutoff || r.due || (r.kind === "temporal" ? r.start : null);
const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return +x; };
/** local midnight n calendar days after d's (a daylight-saving day is 23 or 25 hours, so never d + n × 24h) */
const dayStart = (d, n = 0) => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() + n); return +x; };
export const CONTEXTS = Object.freeze(["home", "computer", "phone", "out", "work", "campus", "anywhere"]);

export const TASK_VIEWS = Object.freeze([
  ["today", "Today"], ["upcoming7", "Next 7 days"], ["upcoming14", "Next 14 days"], ["upcoming30", "Next 30 days"], ["overdue", "Overdue"], ["inbox", "Inbox"],
  ["kanban", "Kanban"], ["list", "List"], ["timeline", "Timeline"], ["calendar", "Calendar"], ["priority", "By priority"], ["context", "By context"], ["energy", "By energy"], ["area", "By area"],
]);

export function taskView(records, view = "today", { now = new Date() } = {}) {
  const t = +new Date(now), d0 = startOfDay(now);
  const tasks = records.filter((r) => live(r) && r.kind === "actionable");
  const openTasks = tasks.filter(open);
  const within = (n) => openTasks.filter((r) => dueOf(r) && Date.parse(dueOf(r)) < dayStart(now, n + 1));
  const byDue = (a, b) => (dueOf(a) || "~").localeCompare(dueOf(b) || "~");
  const group = (fn, order) => { const m = new Map(order.map((k) => [k[0], { key: k[0], label: k[1], items: [] }])); for (const r of openTasks) { const k = fn(r); (m.get(k) || m.set(k, { key: k, label: String(k), items: [] }).get(k)).items.push(r); } return [...m.values()].filter((g) => g.items.length).map((g) => ({ ...g, items: g.items.sort(byDue) })); };
  switch (view) {
    case "today": {
      const due = openTasks.filter((r) => (dueOf(r) && Date.parse(dueOf(r)) < dayStart(now, 1)) || r.extra?.block?.day === dayKey(now) || (r.type === "habit"));
      const best = rank(openTasks.filter((r) => !due.includes(r)), { now }).slice(0, 3).map((x) => x.rec);
      return [{ key: "today", label: "Due or planned today", items: due.sort(byDue) }, { key: "suggested", label: "If there's time", items: best }].filter((g) => g.items.length);
    }
    case "upcoming7": case "upcoming14": case "upcoming30": {
      const n = Number(view.slice(8)), items = within(n);
      const days = new Map(); for (const r of items) { const k = new Date(Math.max(Date.parse(dueOf(r)), d0)).toDateString(); (days.get(k) || days.set(k, []).get(k)).push(r); }
      return [...days].sort((a, b) => Date.parse(a[0]) - Date.parse(b[0])).map(([k, items]) => ({ key: k, label: new Date(k).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" }), items: items.sort(byDue) }));
    }
    case "overdue": return [{ key: "overdue", label: "Overdue", items: openTasks.filter((r) => dueOf(r) && Date.parse(dueOf(r)) < t).sort(byDue) }].filter((g) => g.items.length);
    case "inbox": return [{ key: "inbox", label: "Not sorted yet", items: tasks.filter((r) => r.status === "inbox") }].filter((g) => g.items.length);
    case "kanban": {
      const cols = [["todo", "To do"], ["scheduled", "Planned"], ["doing", "Doing"], ["done", "Done this week"]];
      return cols.map(([key, label]) => ({ key, label, items: tasks.filter((r) => (key === "todo" ? ["todo", "inbox"].includes(r.status) : r.status === key) && (key !== "done" || r.updated > t - 7 * DAY)).sort(byDue) }));
    }
    case "timeline": return [{ key: "timeline", label: "In date order", items: openTasks.filter(dueOf).sort(byDue) }, { key: "nodate", label: "No date", items: openTasks.filter((r) => !dueOf(r)) }].filter((g) => g.items.length);
    case "calendar": {
      const out = []; for (let i = 0; i < 7; i++) { const s = dayStart(now, i), e = dayStart(now, i + 1); out.push({ key: `d${i}`, label: new Date(s).toLocaleDateString("en-GB", { weekday: "short", day: "numeric" }), items: openTasks.filter((r) => { const xs = [dueOf(r) ? Date.parse(dueOf(r)) : null, r.extra?.block ? Date.parse(`${r.extra.block.day}T12:00`) : null]; return xs.some((x) => x != null && x >= s && x < e); }).sort(byDue) }); } // due or planned that day, once
      return out;
    }
    case "priority": return group((r) => r.priority, [[1, "Most important"], [2, "High"], [3, "Normal"], [4, "Low"]]);
    case "context": return group((r) => r.extra?.context || "anywhere", CONTEXTS.map((c) => [c, c[0].toUpperCase() + c.slice(1)]));
    case "energy": return group((r) => r.load, [["high", "Hard thinking"], ["medium", "Medium"], ["low", "Light"]]);
    case "area": return group((r) => r.domain, DOMAINS.map((d) => [d.id, d.label]));
    default: return [{ key: "all", label: "Everything open", items: openTasks.sort(byDue) }];
  }
}

export const SEARCH_KINDS = Object.freeze([["all", "Everything"], ["tasks", "Tasks"], ["events", "Events"], ["notes", "Notes"], ["people", "People"], ["documents", "Documents"], ["projects", "Projects"], ["money", "Money"]]);
const KIND_OF = { tasks: (r) => r.kind === "actionable", events: (r) => r.kind === "temporal", notes: (r) => ["note", "journal", "decision"].includes(r.type), people: (r) => r.type === "person", documents: (r) => r.type === "document", projects: (r) => ["project", "goal", "trip"].includes(r.type), money: (r) => ["bill", "subscription", "transaction", "budget", "account"].includes(r.type) };

/** a plain query, understood: { kind, words, dueWithin, after, overAmount, underAmount, notContactedDays, done, thisYear, tag, area } */
export function parseQuery(q, { now = new Date() } = {}) {
  let s = ` ${String(q || "").toLowerCase().trim()} `; const out = { kind: "all", words: [] };
  const take = (re, fn) => { const m = s.match(re); if (m) { fn(m); s = s.replace(re, " "); } };
  // explicit filters first, so "#project" is a tag, not the kind "projects"
  take(/#([\w-]+)/, (m) => { out.tag = m[1]; });
  take(/\bin:(\w+)/, (m) => { out.area = DOMAINS.find((d) => d.id.startsWith(m[1]) || d.label.toLowerCase().startsWith(m[1]))?.id; });
  take(/\b(tasks?|events?|notes?|people|persons?|documents?|docs?|projects?|bills?|money|spending)\b/, (m) => { const w = m[1]; out.kind = /task/.test(w) ? "tasks" : /event/.test(w) ? "events" : /note/.test(w) ? "notes" : /people|person/.test(w) ? "people" : /doc/.test(w) ? "documents" : /project/.test(w) ? "projects" : "money"; if (/bill/.test(w)) out.type = "bill"; });
  take(/\b(over|above|more than) £?(\d+(?:\.\d+)?)/, (m) => { out.overAmount = Number(m[2]); });
  take(/\b(under|below|less than) £?(\d+(?:\.\d+)?)/, (m) => { out.underAmount = Number(m[2]); });
  // this week: today to Sunday; next week: the Monday after to the Sunday after (UK weeks)
  take(/\b(due )?this week\b/, () => { const dow = (new Date(now).getDay() + 6) % 7; out.dueFrom = 0; out.dueWithin = 6 - dow; });
  take(/\b(due )?next week\b/, () => { const dow = (new Date(now).getDay() + 6) % 7; out.dueFrom = 7 - dow; out.dueWithin = 13 - dow; });
  take(/\b(due )?(today)\b/, () => { out.dueWithin = 0; });
  take(/\b(due )?(tomorrow)\b/, () => { out.dueFrom = 1; out.dueWithin = 1; });
  take(/\b(due )?this month\b/, () => { out.dueWithin = 31; });
  take(/\bhaven'?t (contacted|seen|spoken to|talked to)( in)? (\d+) (day|week|month)s?\b/, (m) => { out.notContactedDays = Number(m[3]) * ({ day: 1, week: 7, month: 30 })[m[4]]; out.kind = "people"; });
  take(/\b(completed|finished|done)\b/, () => { out.done = true; });
  take(/\bthis year\b/, () => { out.thisYear = new Date(now).getFullYear(); });
  take(/\b(about|for|with|mentioning)\b/, () => {});
  out.words = s.split(/\s+/).filter((w) => w.length > 1 && !["i", "me", "my", "the", "a", "an", "all", "show", "find", "and", "of", "due"].includes(w));
  return out;
}

/** search every area: records that match a query, best first */
export function search(query, records, { now = new Date(), kind = null } = {}) {
  const q = parseQuery(query, { now }), want = kind || q.kind, t = +new Date(now), d0 = startOfDay(now);
  const hits = records.filter(live).filter((r) => {
    if (want !== "all" && !KIND_OF[want]?.(r)) return false;
    if (q.type && r.type !== q.type) return false;
    if (q.area && r.domain !== q.area) return false;
    if (q.tag && !r.tags.includes(q.tag)) return false;
    if (q.overAmount != null && !(Number(r.amount) > q.overAmount)) return false;
    if (q.underAmount != null && !(r.amount != null && Number(r.amount) < q.underAmount)) return false;
    if (q.dueWithin != null) { const d = dueOf(r) || r.renews || r.expires; if (!d || Date.parse(d) >= dayStart(now, q.dueWithin + 1) || (q.dueFrom && Date.parse(d) < dayStart(now, q.dueFrom)) || (open(r) === false)) return false; }
    if (q.notContactedDays != null) { const last = r.extra?.lastContact ? Date.parse(r.extra.lastContact) : r.created; if ((t - last) / DAY < q.notContactedDays) return false; }
    if (q.done && r.status !== "done") return false;
    if (q.thisYear && new Date(q.done ? (r.extra?.doneAt ? Date.parse(r.extra.doneAt) : r.updated) : r.updated).getFullYear() !== q.thisYear) return false;
    const hay = `${r.title} ${r.notes} ${r.tags.join(" ")} ${r.place || ""} ${r.ref || ""} ${r.why || ""} ${JSON.stringify(r.extra?.checklist || "")} ${domainOf(r.domain)?.label || ""} ${TYPES[r.type]?.label || ""}`.toLowerCase();
    return q.words.every((w) => hay.includes(w));
  });
  const score = (r) => (q.words.some((w) => r.title.toLowerCase().includes(w)) ? 2 : 0) + (open(r) ? 1 : 0);
  return { query: q, items: hits.sort((a, b) => score(b) - score(a) || b.updated - a.updated) };
}

/** the same change to many records, returned (nothing saved here) */
export function bulk(records, ids, op, value, { now = Date.now() } = {}) {
  const set = new Set(ids);
  return records.filter((r) => set.has(r.id)).map((r) => {
    switch (op) {
      case "done": return { ...r, status: "done" };
      case "todo": return { ...r, status: "todo" };
      case "archive": return { ...r, archived: Date.now(), status: "archived" };
      case "area": return { ...r, domain: value };
      case "priority": return { ...r, priority: Number(value) };
      case "tag": return { ...r, tags: [...new Set([...r.tags, String(value).toLowerCase()])] };
      // n days from today, or from its due date if that's still ahead (an overdue task must not stay overdue)
      // to a day counted from today (the "Tomorrow" and "Next week" buttons), keeping its time of day
      case "snoozeTo": { const due = dueOf(r) ? new Date(dueOf(r)) : null, d = new Date(now); d.setDate(d.getDate() + (Number(value) || 1)); if (due) d.setHours(due.getHours(), due.getMinutes(), 0, 0); else d.setHours(17, 0, 0, 0); return { ...r, due: d.toISOString(), cutoff: r.cutoff ? d.toISOString() : null }; }
      case "snooze": { const due = dueOf(r) ? new Date(dueOf(r)) : null, base = due && +due > +new Date(now) ? due : new Date(now); if (due && base !== due) base.setHours(due.getHours(), due.getMinutes(), 0, 0); base.setDate(base.getDate() + (Number(value) || 1)); return { ...r, due: base.toISOString(), cutoff: r.cutoff ? base.toISOString() : null }; }
      default: return r;
    }
  });
}

/** a saved view: a name and what to show (a task view, or a search with its kind) */
export const makeView = ({ name, view = null, q = "", kind = "all" }) => ({ id: `v${Date.now().toString(36)}`, name: String(name || "My view").slice(0, 40), view, q: String(q).slice(0, 200), kind });
