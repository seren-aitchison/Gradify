// Pictures kept on this device only (IndexedDB), like the voice memos in kit/game/voice.js: Snapshots, Doodles and
// vision-board images (kit/app/studio-views.js). Never uploaded, never synced, never on a card or a post. Clearing the
// browser's site data removes them, and the screens that use them say so.
//   keep(id, blob)  kept(id) → Blob|undefined  drop(id)  keptIds(prefix) → ids, newest first  canKeep()
const DB = "gradify-keep", STORE = "images";
const open = () => new Promise((res, rej) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(STORE); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const tx = async (mode, f) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction(STORE, mode), q = f(t.objectStore(STORE)); t.oncomplete = () => res(q?.result); t.onerror = () => rej(t.error); }); };
export const canKeep = () => typeof indexedDB !== "undefined";
export const keep = (id, blob) => tx("readwrite", (s) => s.put(blob, id));
export const kept = (id) => tx("readonly", (s) => s.get(id));
export const drop = (id) => tx("readwrite", (s) => s.delete(id));
/** ids that start with prefix ("snap:", "doodle:", "vision:<board>:"), newest first (ids end in a time). */
export const keptIds = async (prefix = "") => ((await tx("readonly", (s) => s.getAllKeys())) || []).filter((k) => String(k).startsWith(prefix)).sort().reverse();
/** an id for a new picture: prefix plus a sortable time */
export const newId = (prefix, now = Date.now()) => `${prefix}${now.toString(36).padStart(9, "0")}${Math.floor(Math.random() * 1296).toString(36).padStart(2, "0")}`;

/** shrink an image file to at most `max` px on its long side, as a JPEG blob (keeps the device's storage small) */
export function shrink(file, max = 1280) {
  return new Promise((resolve) => {
    try {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        c.toBlob((b) => resolve(b || file), "image/jpeg", 0.85);
      };
      img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
      img.src = url;
    } catch { resolve(null); }
  });
}
