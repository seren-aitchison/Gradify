// What a student is studying: the specifications they picked ("AQA GCSE Biology", "SQA Higher Chemistry"), so every
// Gradify page can put them first: the home page and Explore show "Your courses", a course page shows "Your course:
// AQA GCSE Biology · Change", and lessons say when they go beyond it.
//   studying()             → [{ spec, name, board, qual, level, subject, course, cat, at }], newest first (at most 6)
//   current(course?)       → the one in use (for a Gradify course: the newest that course teaches), or null
//   choose(entry)          → adds it (or moves it first); fires "gradify:studying"
//   forget(spec)           → removes it (and remembers when, so another device can't bring it back)
//   snapshot()             → { list, removed } as kept on the account (learner.studying, kit/data/profile.js)
//   mergeStudying(a, b)    → two snapshots joined: newest change wins per specification (pure)
//   syncStudying(store)    → this device and the signed-in account brought into step, both ways
// The list lives on the device for pages anyone can open, and on the learner's profile for a signed-in learner, so
// it follows them to every device. Storage can be blocked: every read and write is guarded.
const KEY = "gradify.studying", GONE = "gradify.studying.removed";
const MAX = 6;

const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v ?? d; } catch { return d; } };
const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* blocked storage: the choice lasts this page only */ } };
function read() { const v = get(KEY, []); return Array.isArray(v) ? v.filter((x) => x && x.spec) : []; }
function write(list, removed = get(GONE, {})) {
  put(KEY, list.slice(0, MAX)); put(GONE, removed);
  try { dispatchEvent(new CustomEvent("gradify:studying", { detail: list })); } catch { /* not in a browser */ }
}

export const studying = () => read();
export function current(course = null) {
  const list = read();
  return (course ? list.find((x) => x.course === course) : list[0]) || null;
}
export function choose(entry) {
  if (!entry?.spec) return;
  const list = read().filter((x) => x.spec !== entry.spec), removed = { ...get(GONE, {}) };
  delete removed[entry.spec];
  list.unshift({ ...entry, at: Date.now() });
  write(list, removed);
}
export function forget(spec) { write(read().filter((x) => x.spec !== spec), { ...get(GONE, {}), [spec]: Date.now() }); }

export const snapshot = () => ({ list: read().slice(0, MAX), removed: get(GONE, {}) });

/** two snapshots joined: each specification's newest choice, unless it was removed after that; newest first (pure) */
export function mergeStudying(a = {}, b = {}) {
  const removed = { ...(a.removed || {}) };
  for (const [k, t] of Object.entries(b.removed || {})) removed[k] = Math.max(removed[k] || 0, t);
  const best = new Map();
  for (const x of [...(a.list || []), ...(b.list || [])]) if (x?.spec && (!best.has(x.spec) || (x.at || 0) > (best.get(x.spec).at || 0))) best.set(x.spec, x);
  const list = [...best.values()].filter((x) => (x.at || 0) > (removed[x.spec] || 0)).sort((x, y) => (y.at || 0) - (x.at || 0)).slice(0, MAX);
  // a removal older than every choice of it is spent: keep the record small
  for (const k of Object.keys(removed)) if (!best.has(k) && Date.now() - removed[k] > 180 * 864e5) delete removed[k];
  return { list, removed };
}
const same = (a, b) => JSON.stringify(a.list.map((x) => [x.spec, x.at])) === JSON.stringify(b.list.map((x) => [x.spec, x.at])) && JSON.stringify(a.removed) === JSON.stringify(b.removed);

/**
 * bring this device and the account into step: the account's list (learner.studying) and this device's are merged,
 * and each side gets the result if it differs. Then every later choice or removal on this page is saved to the
 * account too. `store` is a data store with getProfile/saveProfile (kit/data/store.js); nothing happens without one.
 */
export async function syncStudying(store) {
  if (!store?.getProfile) return null;
  const { learnerOf, saveLearner } = await import("../data/profile.js");
  const push = async () => { try { const remote = learnerOf(await store.getProfile()).studying || {}; const m = mergeStudying(remote, snapshot()); if (!same(m, { list: remote.list || [], removed: remote.removed || {} })) await saveLearner(store, { studying: m }); } catch { /* offline or signed out: kept on this device */ } };
  try {
    const remote = learnerOf(await store.getProfile()).studying || {}, local = snapshot(), m = mergeStudying(remote, local);
    if (!same(m, local)) { put(KEY, m.list); put(GONE, m.removed); try { dispatchEvent(new CustomEvent("gradify:studying-synced", { detail: m.list })); } catch { /* not in a browser */ } }
    if (!same(m, { list: remote.list || [], removed: remote.removed || {} })) await saveLearner(store, { studying: m });
  } catch { /* offline or signed out: this device's list stands */ }
  try { addEventListener("gradify:studying", () => { push(); }); } catch { /* not in a browser */ }
  return snapshot();
}
