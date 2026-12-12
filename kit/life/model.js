// Gradify Life: one data model for every area of a life (docs/product/LIFEOS.md).
//
// Five primitives, one link table:
//   actionable  something with a state, a due date or a duration: tasks, bills, habits, chores, applications
//   temporal    something anchored in time: events, appointments, workouts, bookings, meals, memories
//   container   something that groups others towards an outcome: goals, projects, trips, budgets, seasons
//   entity      a lasting thing: people, documents, household items, subscriptions, decisions
//   metric      a data point over time: sleep, mood, weight, spending, journal entries
// Links (record.links: [{ to, rel }]) connect any two records the same way, so a flight (temporal) belongs to a trip
// (container), needs a passport (entity) and is paid by a transaction (metric). The knowledge graph, the timeline,
// "connected records" on every record and search all read the same links.
//
// Records live in the learner's record (kit/data/learner-state.js, kind "life"), so they work offline, sync to the
// account, are in "Your data" exports, and merge entry by entry between devices. createRepo() takes that backend (or
// an in-memory one in tests), and adds what every screen needs: autosave, undo, archive, and a history of every
// change with who made it (the learner, a rule, or a suggestion they accepted).
// Pure apart from the injected backend (tests/life.test.mjs).
import { DOMAIN_IDS, TYPES, typeOf, isSensitive } from "./domains.js";

export const KINDS = Object.freeze(["actionable", "temporal", "container", "entity", "metric"]);
export const RELS = Object.freeze({
  part_of: "Part of", supports: "Moves forward", blocks: "Blocks", prerequisite_for: "Needed before",
  about: "About", with: "With", paid_by: "Paid by", needs: "Needs", inferred_from: "Came from", linked: "Linked to",
});
export const STATES = Object.freeze(["inbox", "todo", "scheduled", "doing", "done", "skipped", "archived"]);
export const PRIORITIES = Object.freeze([1, 2, 3, 4]); // 1 is most important

let seq = 0;
export const newId = (now = Date.now()) => `l${now.toString(36)}${(seq++ % 1296).toString(36).padStart(2, "0")}${Math.floor(Math.random() * 1296).toString(36).padStart(2, "0")}`;
const clampStr = (s, n) => String(s ?? "").trim().slice(0, n);
const num = (v) => (v === "" || v == null || Number.isNaN(Number(v)) ? null : Number(v));
const iso = (v) => { if (!v) return null; const t = Date.parse(v); return Number.isNaN(t) ? null : new Date(t).toISOString(); };

/**
 * A record from any partial input, with every field checked: unknown types become tasks, unknown areas "time",
 * text is trimmed and capped, numbers and dates are parsed or dropped. Health, money and people records are private
 * (never shared, never sent to an AI) unless the learner says otherwise. Pure.
 */
export function makeRecord(input = {}, { now = Date.now(), id } = {}) {
  const t = TYPES[input.type] ? input.type : "task";
  const def = typeOf(t);
  const domain = DOMAIN_IDS.includes(input.domain) ? input.domain : (def.kind === "metric" && t === "sleep" ? "health" : "time");
  const created = input.created || now;
  const rec = {
    id: input.id || id || newId(now),
    kind: def.kind, // always the type's: a note filed as shopping becomes actionable
    type: t,
    domain,
    title: clampStr(input.title, 200) || def.label,
    notes: clampStr(input.notes, 4000),
    status: STATES.includes(input.status) ? input.status : "todo",
    priority: PRIORITIES.includes(Number(input.priority)) ? Number(input.priority) : 3,
    load: ["low", "medium", "high"].includes(input.load) ? input.load : "medium",
    mins: num(input.mins) != null ? Math.max(5, Math.min(1440, Math.round(num(input.mins)))) : null,
    due: iso(input.due),
    cutoff: iso(input.cutoff),
    start: iso(input.start),
    end: iso(input.end),
    recur: ["daily", "weekdays", "weekly", "fortnightly", "monthly", "yearly"].includes(input.recur) ? input.recur : null,
    amount: num(input.amount),
    value: num(input.value),
    target: num(input.target),
    stock: num(input.stock),
    place: clampStr(input.place, 120) || null,
    ref: clampStr(input.ref, 120) || null,
    why: clampStr(input.why, 1000) || null,
    birthday: input.birthday ? clampStr(input.birthday, 10) : null,
    every: num(input.every),
    expires: iso(input.expires),
    renews: iso(input.renews),
    tags: [...new Set((input.tags || []).map((x) => clampStr(x, 40).toLowerCase()).filter(Boolean))].slice(0, 12),
    links: (input.links || []).filter((l) => l && l.to && RELS[l.rel]).map((l) => ({ to: String(l.to), rel: l.rel })).slice(0, 50),
    log: Array.isArray(input.log) ? input.log.slice(-200).filter((x) => x && typeof x.at === "string") : [],
    source: clampStr(input.source, 40) || "you",
    // what the learner should know about where this came from: an AI suggestion is labelled, an estimate is not a fact
    ai: Boolean(input.ai),
    estimate: Boolean(input.estimate),
    private: input.private != null ? Boolean(input.private) : isSensitive(domain, t),
    extra: input.extra && typeof input.extra === "object" ? input.extra : {},
    created,
    updated: input.updated || now,
    archived: input.archived || null,
  };
  if (rec.status === "archived" && !rec.archived) rec.archived = now;
  return rec;
}

/** add a link from one record to another (once per relation); returns a new record */
export function link(rec, to, rel = "linked") {
  if (!to || to === rec.id || !RELS[rel]) return rec;
  if (rec.links.some((l) => l.to === to && l.rel === rel)) return rec;
  return { ...rec, links: [...rec.links, { to, rel }] };
}
export const unlink = (rec, to, rel) => ({ ...rec, links: rec.links.filter((l) => !(l.to === to && (!rel || l.rel === rel))) });

/** a record and everything one link away from it, in both directions: { node, out, in, related } */
export function neighbourhood(id, records) {
  const byId = new Map(records.map((r) => [r.id, r]));
  const node = byId.get(id); if (!node) return null;
  const out = node.links.map((l) => ({ ...l, rec: byId.get(l.to) })).filter((l) => l.rec);
  const inn = records.flatMap((r) => r.links.filter((l) => l.to === id).map((l) => ({ to: r.id, rel: l.rel, rec: r })));
  const related = [...new Map([...out, ...inn].map((l) => [l.rec.id, l.rec])).values()];
  return { node, out, in: inn, related };
}

/** records live (not archived), in an area, of a type: the one filter every screen uses */
export function filter(records, { domain, type, kind, status, q, includeArchived = false, tag } = {}) {
  const needle = q ? String(q).toLowerCase() : "";
  return records.filter((r) => (includeArchived || !r.archived)
    && (!domain || r.domain === domain) && (!type || r.type === type) && (!kind || r.kind === kind)
    && (!status || (Array.isArray(status) ? status.includes(r.status) : r.status === status))
    && (!tag || r.tags.includes(tag))
    && (!needle || `${r.title} ${r.notes} ${r.tags.join(" ")} ${r.place || ""} ${r.ref || ""}`.toLowerCase().includes(needle)));
}

// ---------- the repository ----------
/**
 * A repository over a backend { list(): [{ key, value }], put(key, value), del(key), batch?(fn) }: the learner's
 * record in the browser (lifeBackend below), a Map in tests. Every change is saved at once (autosave), can be undone,
 * and is written to the action history: { at, who: "you" | "rule" | "suggestion" | "import", what, id, title, before }.
 */
export function createRepo(backend, { now = () => Date.now(), historyCap = 300 } = {}) {
  const undoStack = [];
  const read = () => backend.list().filter((e) => !String(e.key).startsWith("_")).map((e) => e.value).filter((v) => v && v.id);
  const meta = (key, d) => backend.list().find((e) => e.key === key)?.value ?? d;
  const putMeta = (key, v) => backend.put(key, v);
  // each change is its own small entry ("_h…"), since the account keeps entries under 16 KB each; the oldest go
  const history = () => backend.list().filter((e) => String(e.key).startsWith("_h")).map((e) => e.value).filter(Boolean).sort((a, b) => a.at.localeCompare(b.at) || a.n - b.n);
  let n = 0;
  // a history copy must fit the account's 16 KB entries: long notes are cut, and such a copy is marked so it can't
  // be rolled back over the full record
  const slim = (r) => (r ? { ...r, log: (r.log || []).slice(-60), notes: String(r.notes || "").slice(0, 1500), ...(String(r.notes || "").length > 1500 || (r.log || []).length > 60 ? { truncated: true } : {}) } : null);
  function record(entry) {
    const at = new Date(now()).toISOString(), key = `_h${now().toString(36)}${(n++).toString(36)}`;
    let value = { at, n, key, ...entry, before: slim(entry.before) };
    // one history entry must fit the account's 16 KB per-entry limit (or it would hold up syncing): a big copy is
    // replaced by a marked stub, which rollback refuses rather than deleting the record
    if (new TextEncoder().encode(JSON.stringify(value)).length > 14000) value = { ...value, before: value.before ? { id: value.before.id, title: String(value.before.title || "").slice(0, 200), domain: value.before.domain, truncated: true } : null };
    backend.put(key, value);
    const all = backend.list().filter((e) => String(e.key).startsWith("_h"));
    if (all.length > historyCap) all.map((e) => e.value).sort((a, b) => a.at.localeCompare(b.at)).slice(0, all.length - historyCap).forEach((v) => backend.del(v.key));
  }

  function save(input, { who = "you", what } = {}) {
    const before = read().find((r) => r.id === input.id) || null;
    const merged = { ...(before || {}), ...input, updated: now() };
    // moving into a sensitive area makes a record private (so it's sealed when encryption is on); moving out keeps it
    if (before && merged.domain !== before.domain && isSensitive(merged.domain, merged.type)) merged.private = true;
    // when it was finished (for "completed this year"), kept apart from when it was last edited
    if (merged.status === "done" && before?.status !== "done") merged.extra = { ...(merged.extra || {}), doneAt: new Date(now()).toISOString() };
    const rec = makeRecord(merged, { now: now() });
    backend.put(rec.id, rec);
    undoStack.push({ id: rec.id, before });
    record({ who, what: what || (before ? "changed" : "added"), id: rec.id, title: rec.title, domain: rec.domain, private: Boolean(rec.private || before?.private), before });
    return rec;
  }
  function remove(id, { who = "you" } = {}) {
    const before = read().find((r) => r.id === id); if (!before) return false;
    backend.del(id);
    undoStack.push({ id, before });
    record({ who, what: "deleted", id, title: before.title, domain: before.domain, private: Boolean(before.private), before });
    return true;
  }
  const archive = (id, opts) => { const r = read().find((x) => x.id === id); return r ? save({ ...r, archived: now(), status: "archived" }, { ...opts, what: "archived" }) : null; };
  const restore = (id, opts) => { const r = read().find((x) => x.id === id); return r ? save({ ...r, archived: null, status: r.status === "archived" ? "todo" : r.status }, { ...opts, what: "restored" }) : null; };
  function undo() {
    const last = undoStack.pop(); if (!last) return null;
    if (last.before) backend.put(last.id, last.before); else backend.del(last.id);
    record({ who: "you", what: "undid", id: last.id, title: last.before?.title || "", domain: last.before?.domain, private: Boolean(last.before?.private) });
    return last;
  }
  /** put a record back as it was before one history entry (rollback of a rule or suggestion) */
  function rollback(entry) {
    if (!entry?.id || entry.before?.truncated) return false; // a shortened copy would lose text: refuse
    if (entry.before) backend.put(entry.id, entry.before); else backend.del(entry.id);
    record({ who: "you", what: "rolled back", id: entry.id, title: entry.title || "", domain: entry.domain, private: Boolean(entry.private) });
    return true;
  }
  return {
    all: read, list: (f) => filter(read(), f), get: (id) => read().find((r) => r.id === id) || null,
    save, remove, archive, restore, undo, rollback, canUndo: () => undoStack.length > 0,
    history, meta, putMeta,
    /** everything this area holds goes (the learner's "delete this area"); returns how many records */
    eraseDomain(domain) {
      const gone = read().filter((r) => r.domain === domain);
      for (const r of gone) backend.del(r.id);
      // and their history, so nothing in the area can be rolled back or read again
      const ids = new Set(gone.map((r) => r.id));
      for (const e of backend.list()) if (String(e.key).startsWith("_h") && (e.value?.domain === domain || ids.has(e.value?.id))) backend.del(e.key);
      for (let i = undoStack.length - 1; i >= 0; i--) if (ids.has(undoStack[i].id) || undoStack[i].before?.domain === domain) undoStack.splice(i, 1);
      record({ who: "you", what: `erased ${gone.length} records`, id: "", title: domain, domain });
      return gone.length;
    },
    // every entry, including ones the backend can't show (sealed while locked)
    eraseAll() { for (const k of backend.keys ? backend.keys() : backend.list().map((e) => e.key)) backend.del(k); undoStack.length = 0; return true; },
    clearHistory() { for (const e of backend.list()) if (String(e.key).startsWith("_h")) backend.del(e.key); },
  };
}

/** a Map backend, for tests and for trying Life before anything is saved */
export function memoryBackend(seed = []) {
  const m = new Map(seed.map((r) => [r.id, r]));
  return { list: () => [...m].map(([key, value]) => ({ key, value })), put: (k, v) => { m.set(k, v); }, del: (k) => { m.delete(k); } };
}

/** the learner's record (kit/data/learner-state.js) as a backend: kind "life", synced with the account */
export function lifeBackend(state) {
  return {
    list: () => state.list("life").map((e) => ({ key: e.key, value: e.value })),
    put: (k, v) => state.put("life", k, v),
    del: (k) => state.del("life", k),
  };
}
