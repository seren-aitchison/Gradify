// Voice memo dots: a ten-second voice note pinned to a day of the story, kept in this browser (IndexedDB) and nowhere
// else: never synced, never on a card or a post. An audio time capsule beside the notes.
//   recordMemo({ maxMs }) → { stop(), done: Promise<Blob> }    saveMemo(day, blob)  getMemo(day)  deleteMemo(day)
export const MEMO_MS = 10000;
const DB = "gradify-voice", STORE = "memos";
const open = () => new Promise((res, rej) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(STORE); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const tx = async (mode, f) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction(STORE, mode), q = f(t.objectStore(STORE)); t.oncomplete = () => res(q?.result); t.onerror = () => rej(t.error); }); };
export const saveMemo = (day, blob) => tx("readwrite", (s) => s.put(blob, day));
export const getMemo = (day) => tx("readonly", (s) => s.get(day));
export const deleteMemo = (day) => tx("readwrite", (s) => s.delete(day));
export const canRecord = () => typeof window !== "undefined" && !!window.MediaRecorder && !!navigator.mediaDevices?.getUserMedia && !!window.indexedDB;
/** start recording from the microphone; stops itself at maxMs. done resolves with the audio. */
export async function recordMemo({ maxMs = MEMO_MS, onTick = () => {} } = {}) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const type = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm"].find((t) => MediaRecorder.isTypeSupported?.(t)) || "";
  const rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined), parts = [];
  rec.ondataavailable = (e) => e.data.size && parts.push(e.data);
  const t0 = Date.now(), tick = setInterval(() => onTick(Math.min(1, (Date.now() - t0) / maxMs)), 100), cap = setTimeout(() => stop(), maxMs);
  const done = new Promise((res) => { rec.onstop = () => { clearInterval(tick); clearTimeout(cap); stream.getTracks().forEach((t) => t.stop()); res(new Blob(parts, { type: rec.mimeType || "audio/webm" })); }; });
  function stop() { if (rec.state !== "inactive") rec.stop(); }
  rec.start();
  return { stop, done };
}
