// A file or notes chosen on a landing page (/pdf-to-flashcards/ …), carried into the app's "Bring your notes"
// (#/new) so the learner doesn't have to choose it twice. Kept in this browser's IndexedDB, which can hold the File
// itself, for 10 minutes, and read once. Nothing leaves the device.
const DB = "gradify-handoff", STORE = "h", KEY = "next", TTL = 10 * 60 * 1000;

function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
function tx(db, mode, fn) {
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode), s = t.objectStore(STORE), out = fn(s);
    t.oncomplete = () => resolve(out?.result);
    t.onerror = () => reject(t.error);
  });
}

/** keep { file?, text?, title?, from } for the app; resolves true when it's stored */
export async function putHandoff({ file = null, text = "", title = "", from = "" }) {
  if (typeof indexedDB === "undefined") return false;
  try {
    const db = await open();
    await tx(db, "readwrite", (s) => s.put({ file, text: String(text).slice(0, 200000), title: String(title).slice(0, 120), from: String(from).slice(0, 60), at: Date.now() }, KEY));
    db.close(); return true;
  } catch { return false; }
}

/** the waiting hand-off, removed as it's read; null when there's none or it's older than 10 minutes */
export async function takeHandoff(now = Date.now()) {
  if (typeof indexedDB === "undefined") return null;
  try {
    const db = await open();
    const h = await tx(db, "readonly", (s) => s.get(KEY));
    if (h) await tx(db, "readwrite", (s) => s.delete(KEY));
    db.close();
    return h && now - h.at < TTL ? h : null;
  } catch { return null; }
}
