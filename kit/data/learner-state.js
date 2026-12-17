// The learner's state: one record of what the learner is doing across Gradify, which every tool reads and writes
// through this module and nothing else (docs/product/LEARNER-STATE.md). It works offline and signed out, and when
// the account has the learner_state table (supabase/migrations/20261126120000_learner_state.sql) it syncs, so the
// same record follows the learner to every device.
//
//   put("link", key, value)   get("pin", key)   list("activity")   del("collection", key)   subscribe(f)
//   attachAccount(store)      // signed in: pull, merge, push, and keep doing so as things change
//   syncStatus()              // { state: "local" | "saving" | "saved" | "offline" | "failed", at, waiting }
//
// Each entry is { kind, key, value, t, dev, del }: t is when it last changed (ms), dev the device that changed it.
// Two copies merge entry by entry, the newer change winning (the device id breaks a tie), and a deletion is kept as a
// tombstone with its own time, so an older copy can't bring something back. Nothing in the record is the content
// of notes, answers or documents: those stay in their own tables.
//
// Kinds: pin, tab (workspace tabs), activity (history, including quiz and test states), link (a connection between
// two resources, kit/core/resource.js ids), collection and collitem, note (the learner's own note on a resource),
// mistake (a question got wrong, until it's got right), sched (a resource scheduled as a plan block), tag (the learner's
// own labels on a resource, kit/data/organise.js), life (a Gradify Life record, its rules, settings and the sealed
// emergency vault: kit/life/model.js; the vault is stored only as ciphertext, kit/life/vault.js).
// merge, the entry helpers and importLegacy are pure (tests/learner-state.test.mjs).

const KEY = "gradify.state", DEV = "gradify.device";
// set when this browser forgets a kind (signing out): every tab stops syncing, and a sync still running in any tab
// doesn't write its older copy back
const FORGOT = "gradify.state.forgot";
export const SYNCED = new Set(["pin", "tab", "activity", "link", "collection", "collitem", "note", "mistake", "sched", "tag", "life"]);
const id = (kind, key) => `${kind}|${key}`;

// ---------- pure ----------
/** the newer of two copies of one entry: later t wins, then the larger device id, so every device agrees */
export const newer = (a, b) => (!a ? b : !b ? a : (b.t > a.t || (b.t === a.t && String(b.dev) > String(a.dev))) ? b : a);
/** merge two records (maps of "kind|key" → entry); returns the merged map and the entries the second one changed */
export function merge(mine = {}, theirs = {}) {
  const out = { ...mine }, changed = [];
  for (const [k, e] of Object.entries(theirs)) { const w = newer(out[k], e); if (w !== out[k]) { out[k] = w; changed.push(w); } }
  return { entries: out, changed };
}
export const entry = (kind, key, value, { t = Date.now(), dev = "?" } = {}) => ({ kind, key: String(key), value, t, dev, del: false });
export const tombstone = (kind, key, { t = Date.now(), dev = "?" } = {}) => ({ kind, key: String(key), value: null, t, dev, del: true });
/** the live values of one kind, newest first: [{ key, value, t }] */
export const valuesOf = (entries, kind) => Object.values(entries).filter((e) => e.kind === kind && !e.del).sort((a, b) => b.t - a.t);

/**
 * The record from what this device kept before it existed: pins, workspace tabs and history each had their own key.
 * They become entries once; the old keys are left as they were (nothing is deleted).
 */
export function importLegacy({ pins = [], workspace = null, history = [] } = {}, { dev = "?", now = Date.now() } = {}) {
  const out = {};
  pins.forEach((p, i) => { if (p?.href) out[id("pin", p.href)] = entry("pin", p.href, { ...p, order: i }, { t: p.t || now, dev }); });
  for (const tab of workspace?.tabs || []) if (tab?.id) out[id("tab", tab.id)] = entry("tab", tab.id, tab, { t: tab.t || now, dev });
  history.forEach((h, i) => { if (h?.href && h.act) { const key = h.id || `${h.t || now}-${i}`; out[id("activity", key)] = entry("activity", key, { ...h, id: key }, { t: h.t || now, dev }); } });
  return out;
}
/** keep the record a sensible size: activity older than a year, and beyond the newest `cap`, goes (this device only) */
const isBookmarkRecord = (e) => e.kind === "collitem" && String(e.key).startsWith("bookmarks|");
export function prune(entries, { now = Date.now(), cap = 600, days = 365, keep = null } = {}) {
  const acts = Object.values(entries).filter((e) => e.kind === "activity").sort((a, b) => b.t - a.t);
  const drop = new Set(acts.filter((e, i) => i >= cap || now - e.t > days * 864e5).map((e) => id(e.kind, e.key)));
  // tombstones are kept for a month, long enough for every device to have seen them; one copied in with its own
  // earlier time (`keep`) stays until the account has had it, however old that time is. A bookmark's removal is
  // kept for good: a course closed for longer still holds its own older mark of it, and needs the removal's real
  // time to know which came last (one small record per lesson ever bookmarked).
  for (const e of Object.values(entries)) if (e.del && now - e.t > 30 * 864e5 && !keep?.has(id(e.kind, e.key)) && !isBookmarkRecord(e)) drop.add(id(e.kind, e.key));
  if (!drop.size) return entries;
  return Object.fromEntries(Object.entries(entries).filter(([k]) => !drop.has(k)));
}

// ---------- the older keys, kept in step (rollback safety) ----------
// Until this record has proven itself, the keys the previous version read are kept current in their old formats:
// "gradify.pins" (the pins, in order), "gradify.workspace" ({ tabs, active }) and "gradify.history" (newest first,
// the old 500 limit). So if the app is rolled back to that version, it finds every pin, tab and history line made
// since. And if that older version changes them, coming forward again brings its changes in (reconcile).
export const LEGACY = { pin: "gradify.pins", tab: "gradify.workspace", activity: "gradify.history" };
const strip = (o, k) => { const { [k]: _, ...rest } = o || {}; return rest; };
/** what the older keys should hold now, from the record. Pure. */
export function mirrorOf(entries, { active = null, historyCap = 500 } = {}) {
  return {
    pin: valuesOf(entries, "pin").map((e) => e.value).sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).map((p) => strip(p, "order")),
    tab: { tabs: valuesOf(entries, "tab").map((e) => e.value).sort((a, b) => (a.pos ?? 0) - (b.pos ?? 0)).map((t) => strip(t, "pos")), active },
    activity: valuesOf(entries, "activity").map((e) => e.value).slice(0, historyCap),
  };
}
export const fingerprint = (v) => { let h = 2166136261; for (const ch of JSON.stringify(v ?? null)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
/**
 * Bring in what an older version of the app changed in the older keys. For each kind whose key no longer matches
 * what this record last wrote there (fingerprints), that key is the newer truth: its items become entries (newer
 * than what the record has), and what it no longer holds is removed (pins, tabs; history only gains lines, since its
 * older key holds just the newest 500). Kinds nobody else touched are left alone. Pure.
 */
export function reconcile(entries, legacy, written = {}, { dev = "?", now = Date.now() } = {}) {
  const out = { ...entries }, kinds = [];
  for (const kind of Object.keys(LEGACY)) {
    if (!written[kind] || legacy[kind] === undefined || fingerprint(legacy[kind]) === written[kind]) continue;
    kinds.push(kind);
    const src = kind === "pin" ? { pins: legacy.pin || [] } : kind === "tab" ? { workspace: legacy.tab || { tabs: [] } } : { history: legacy.activity || [] };
    const fresh = importLegacy(src, { dev, now });
    let i = 0;
    for (const [k, e] of Object.entries(fresh)) out[k] = { ...e, t: now + (i++) };            // the older version's change is the newer one
    // history only ever gains lines here: the older key holds at most 500, so a line missing from it isn't one the
    // older version deleted
    if (kind !== "activity") for (const [k, e] of Object.entries(out)) if (e.kind === kind && !e.del && !fresh[k]) out[k] = tombstone(kind, e.key, { dev, t: now + (i++) });
  }
  return { entries: out, kinds };
}

// ---------- this device ----------
const ls = () => { try { return globalThis.localStorage || null; } catch { return null; } };
const read = (k, d) => { try { const v = ls()?.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
const write = (k, v) => { try { ls()?.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
export function deviceId() {
  let d = null; try { d = ls()?.getItem(DEV); } catch { /* none */ }
  if (!d) { d = (globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`).slice(0, 12); try { ls()?.setItem(DEV, d); } catch { /* private mode */ } }
  return d;
}
// the forget marker as it was when this tab read the record: a different one means a tab has since forgotten a kind
let seenForgot = null;
let cache = null, status = { state: "local", at: null, waiting: 0 };
const listeners = new Set(), statusListeners = new Set();
const emit = (kinds) => listeners.forEach((f) => { try { f(kinds); } catch { /* a listener's own problem */ } });
const readLegacy = () => ({ pin: read(LEGACY.pin, []), tab: read(LEGACY.tab, null), activity: read(LEGACY.activity, []) });
// write the older keys from the record, and remember what was written there
function writeMirror(rec) {
  const m = mirrorOf(rec.entries, { active: read("gradify.workspace.active", null) });
  rec.written = {};
  for (const kind of Object.keys(LEGACY)) { write(LEGACY[kind], m[kind]); rec.written[kind] = fingerprint(m[kind]); }
}
function load() {
  if (cache) return cache;
  seenForgot = JSON.stringify(read(FORGOT, null));
  const rec = read(KEY, null);
  if (rec?.entries) {
    cache = rec;
    // an older version of the app wrote the older keys since this record last did (a rollback, then forward again)
    if (rec.written) { const r = reconcile(rec.entries, readLegacy(), rec.written, { dev: deviceId(), now: stamp() }); if (r.kinds.length) { rec.entries = r.entries; last = Math.max(last, ...Object.values(rec.entries).map((e) => e.t)); } }
    writeMirror(rec); write(KEY, rec);
    return cache;
  }
  // first run on this device: bring in what the older keys held (they're kept, and kept current from now on)
  cache = { v: 1, entries: importLegacy({ pins: read("gradify.pins", []), workspace: read("gradify.workspace", null), history: read("gradify.history", []) }, { dev: deviceId() }), pushed: 0, pulled: null };
  writeMirror(cache); write(KEY, cache);
  return cache;
}
/** forget the copy in memory (another tab or version changed the record): the next read loads it again */
export function reload() { cache = null; }
function save(kinds) {
  // another tab forgot a kind (signing out) since this tab read the record: this tab's copy of it mustn't be written
  // back (its storage event may not have arrived yet); a change of that kind made here meanwhile goes with it
  const forgot = JSON.stringify(read(FORGOT, null));
  if (forgot !== seenForgot) { const f = JSON.parse(forgot); if (f?.kind) for (const [k, e] of Object.entries(cache.entries)) if (e.kind === f.kind) delete cache.entries[k]; seenForgot = forgot; cache.pulled = null; }
  cache.entries = prune(cache.entries, { keep: new Set(cache.backdated || []) });
  writeMirror(cache);
  write(KEY, cache);
  emit(kinds);
  if (account) { setStatus({ ...status, waiting: pendingCount() }); soon(); }
}
export const get = (kind, key) => { const e = load().entries[id(kind, key)]; return e && !e.del ? e.value : null; };
export const list = (kind) => valuesOf(load().entries, kind);
/** when an entry last changed, and whether that change removed it (null if it was never there): for reconciling with an older store */
export const stampOf = (kind, key) => { const e = load().entries[id(kind, key)]; return e ? { t: e.t, del: Boolean(e.del) } : null; };
// `at`: when the change was really made, for one copied in late from an older store (a course's own bookmarks), so a
// later change made elsewhere still wins over it. It's sent to the account on the next sync all the same.
const when = (kind, key, at) => { if (!(at > 0) || at >= Date.now()) return stamp(); const rec = load(), k = id(kind, key); rec.backdated = [...new Set([...(rec.backdated || []), k])]; return at; };
export function put(kind, key, value, { at } = {}) { load().entries[id(kind, key)] = entry(kind, key, value, { dev: deviceId(), t: when(kind, key, at) }); save([kind]); return value; }
export function del(kind, key, { at } = {}) { if (!load().entries[id(kind, key)]) return; load().entries[id(kind, key)] = tombstone(kind, key, { dev: deviceId(), t: when(kind, key, at) }); save([kind]); }
/** several changes as one save */
export function batch(fn) { const kinds = new Set(); fn({ put: (k, key, v) => { kinds.add(k); load().entries[id(k, key)] = entry(k, key, v, { dev: deviceId(), t: stamp() }); }, del: (k, key) => { kinds.add(k); load().entries[id(k, key)] = tombstone(k, key, { dev: deviceId(), t: stamp() }); } }); save([...kinds]); }
export function subscribe(f) { listeners.add(f); return () => listeners.delete(f); }
// times only go forwards on one device, even within a millisecond, so "newer" is never ambiguous here
let last = 0; const stamp = () => (last = Math.max(Date.now(), last + 1));
// another tab changed the record: read it again and tell this one
globalThis.addEventListener?.("storage", (e) => {
  if (e.key === KEY) { cache = null; emit(null); }
  // another tab is signing out and forgot a copy: this tab stops syncing too (or it would pull the copy straight back)
  if (e.key === FORGOT && e.newValue) { account = null; clearTimeout(timer); cache = null; emit(null); }
});
/** this device's changes of one kind not yet in the account */
export const pendingOf = (kind) => unsent(load()).filter((e) => e.kind === kind).length;
/**
 * This device forgets its copy of one kind (the account keeps it), e.g. Life on sign-out, so the next person on a shared
 * browser doesn't see it. No tombstones are written, so nothing is deleted anywhere; the next pull fetches it all again.
 */
export function forgetLocal(kind) {
  // told to the other tabs first (even when this tab holds none: another tab's pull may be on its way), so a sync of
  // theirs that's still running sees it before it writes; if they can't be told, the forgetting hasn't happened
  if (!write(FORGOT, { kind, at: stamp() })) throw new Error("Couldn't clear this browser's copy");
  // read from storage, not this tab's copy in memory: another tab may have written since (its storage event not here yet)
  cache = null;
  const rec = load(); let n = 0;
  for (const [k, e] of Object.entries(rec.entries)) if (e.kind === kind) { delete rec.entries[k]; n++; }
  if (n) {
    rec.pulled = null;
    // only reported as forgotten once it's really written; otherwise the old copy would come back on reload
    if (!write(KEY, rec)) { cache = null; throw new Error("Couldn't clear this browser's copy"); }
  }
  // and a second marker once it's done: a tab that read the record between the two (old copy, first marker) sees a
  // different marker when it next saves, so it drops its copy too
  // (if it can't be written, a tab caught between could still write its copy back: sign-out stops, as for a failed clear)
  if (!write(FORGOT, { kind, at: stamp(), done: true })) throw new Error("Couldn't clear this browser's copy");
  seenForgot = JSON.stringify(read(FORGOT, null));
  if (n) emit([kind]);
  return n;
}
/** everything kept, for the learner's own "Your data" (export) */
export const exportState = () => ({ device: deviceId(), entries: Object.values(load().entries).filter((e) => !e.del) });

// ---------- the account ----------
// signed in, the record syncs with public.learner_state: pull what changed since last time, merge, push what this
// device changed. Until the table exists (the migration isn't applied yet) it stays on the device and says so.
let account = null, timer = 0, busy = false, paused = false;
// this device's changes the account hasn't had: newer than the last push, or copied in with their earlier time since
const unsent = (rec) => { const late = new Set(rec.backdated || []); return Object.entries(rec.entries).filter(([k, e]) => SYNCED.has(e.kind) && e.dev === deviceId() && (e.t > (rec.pushed || 0) || late.has(k))).map(([, e]) => e); };
const pendingCount = () => unsent(load()).length;
const setStatus = (s) => { status = { ...status, ...s }; statusListeners.forEach((f) => { try { f(status); } catch { /* */ } }); };
export const syncStatus = () => status;
export function onSyncStatus(f) { statusListeners.add(f); f(status); return () => statusListeners.delete(f); }
const soon = (ms = 1500) => { if (paused) return; clearTimeout(timer); timer = setTimeout(syncNow, ms); timer?.unref?.(); };
/**
 * Stop syncing, and wait for a sync already running to finish: after this nothing can pull records back in, so a copy
 * forgotten on sign-out stays forgotten. resume() starts again (when sign-out didn't go ahead).
 */
export async function pauseSync() {
  paused = true; clearTimeout(timer); timer = 0;
  while (inflight) await inflight.catch(() => {});
  return { resume() { paused = false; soon(200); } };
}

export async function attachAccount(store) {
  const db = store?.db || store?.cloud?.db;
  if (!db || store.mode !== "cloud") { account = null; setStatus({ state: "local", waiting: 0 }); return status; }
  const user = await store.user?.().catch(() => null);
  if (!user?.id) { account = null; setStatus({ state: "local", waiting: 0 }); return status; }
  // the record remembers whose it is: if a different account signs in on this browser, the last one's Life entries that
  // never reached their account are dropped here, never uploaded under the new account
  { const rec = load(); if (rec.owner && rec.owner !== user.id) { for (const [k, e] of Object.entries(rec.entries)) if (e.kind === "life") delete rec.entries[k]; rec.pulled = null; } rec.owner = user.id; write(KEY, rec); }
  account = { db, user };
  globalThis.addEventListener?.("online", () => soon(200));
  globalThis.document?.addEventListener?.("visibilitychange", () => { if (document.visibilityState === "hidden") syncNow(); else soon(200); });
  await syncNow();
  return status;
}
let inflight = null;
/** sync now; if one is already running, wait for that one (so "sync, then forget" can't be overtaken by a pull) */
export async function syncNow() {
  if (busy && inflight) return inflight;
  if (!account || paused) return status;
  inflight = doSync(); try { return await inflight; } finally { inflight = null; }
}
async function doSync() {
  if (!account || busy) return status;
  if (globalThis.navigator?.onLine === false) { setStatus({ state: "offline", waiting: pendingCount() }); return status; }
  busy = true; setStatus({ state: "saving" });
  // a copy forgotten in any tab while this sync was waiting on the network mustn't be written back
  const forgot0 = JSON.stringify(read(FORGOT, null)), forgotten = () => JSON.stringify(read(FORGOT, null)) !== forgot0;
  try {
    const rec = load(), since = rec.pulled || "1970-01-01T00:00:00Z";
    // pull: everything that reached the account since the last pull, by the server's own clock (a device whose clock
    // is behind still has its changes picked up); which change wins is still decided by t
    const { data, error } = await account.db.from("learner_state").select("kind,key,value,t,dev,del,updated_at").gt("updated_at", since).order("updated_at", { ascending: true }).limit(5000);
    if (error) throw error;
    const theirs = Object.fromEntries((data || []).map((r) => [id(r.kind, r.key), { kind: r.kind, key: r.key, value: r.value, t: Number(r.t), dev: r.dev, del: r.del }]));
    if (forgotten()) { cache = null; account = null; return status; }
    const { entries, changed } = merge(rec.entries, theirs);
    rec.entries = entries;
    if (data?.length) rec.pulled = data.at(-1).updated_at;
    writeMirror(rec);
    // push: what this device changed since its last push (the server keeps the newer of two changes: see the migration)
    const mine = unsent(rec);
    for (let i = 0; i < mine.length; i += 200) {
      const rows = mine.slice(i, i + 200).map((e) => ({ user_id: account.user.id, kind: e.kind, key: e.key, value: e.value, t: e.t, dev: e.dev, del: e.del }));
      const r = await account.db.from("learner_state").upsert(rows, { onConflict: "user_id,kind,key" });
      if (r.error) throw r.error;
    }
    if (mine.length) rec.pushed = Math.max(rec.pushed || 0, ...mine.map((e) => e.t));
    // the copied-in changes are sent, unless one changed again while this push was on its way
    if (rec.backdated?.length) { const sent = new Set(mine); rec.backdated = rec.backdated.filter((k) => rec.entries[k] && !sent.has(rec.entries[k])); }
    if (forgotten()) { cache = null; account = null; return status; }
    write(KEY, rec);
    if (changed.length) emit([...new Set(changed.map((e) => e.kind))]);
    setStatus({ state: "saved", at: Date.now(), waiting: 0 });
  } catch (err) {
    // the table isn't there yet: this device's copy is the record, and nothing is lost
    const text = `${err?.code || ""} ${err?.message || ""}`;
    const missing = /42P01|PGRST20[0-9]|schema cache|relation .*learner_state.* does not exist/i.test(text);
    // on Free, only the active study device writes to the account (public.may_write): this one keeps its copy
    const readOnly = /42501|row-level security/i.test(text);
    if (missing || readOnly) {
      setStatus({ state: "local", waiting: 0, note: missing ? "Account sync for your workspace isn't switched on yet." : "On Free, your other device is the one that saves to your account. Changes here stay on this device." });
      account = null;
    } else { setStatus({ state: globalThis.navigator?.onLine === false ? "offline" : "failed", waiting: pendingCount() }); soon(30000); }
  } finally { busy = false; }
  return status;
}
