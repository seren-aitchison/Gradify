// "My work": the drawings and photos a learner answered exam questions with (kit/assess/types.js), shown in the app at
// #/mywork. Always kept in this browser (IndexedDB, under whoever is signed in, so a shared device doesn't mix people up),
// and in their account too once signed in (public.answer_work, 20270106090000). If the account can't be reached, or that
// table isn't there yet, the copy on this device is still kept.
import { CloudStore, hasStoredSession } from "./store.js";

const MAX = 1_400_000;   // the table's limit for one picture
const open = () => new Promise((ok, no) => {
  const r = indexedDB.open("gradify-work", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("work", { keyPath: ["owner", "id"] });
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
const tx = async (mode, f) => {
  const db = await open();
  return new Promise((ok, no) => { const t = db.transaction("work", mode), r = f(t.objectStore("work")); t.oncomplete = () => { db.close(); ok(r?.result); }; t.onerror = () => no(t.error); });
};
async function account() {
  if (!hasStoredSession()) return { owner: "device", db: null };
  const store = await CloudStore.create().catch(() => null), user = await store?.user().catch(() => null);
  return user ? { owner: user.id, db: store.db } : { owner: "device", db: null };
}
const row = ({ id, question, subject, href, image, got, marks, created_at }) => ({ id, question, subject, href, image, got, marks, created_at });

/** Keep a picture answer (or update its mark: same id). Returns "account" or "device": where it now is. */
export async function saveWork(entry) {
  const { owner, db } = await account();
  const item = row({ subject: "", href: "", got: null, created_at: new Date().toISOString(), ...entry, question: String(entry.question).slice(0, 2000) });
  await tx("readwrite", (s) => s.put({ ...item, owner }));
  if (!db || item.image.length > MAX) return "device";
  const { error } = await db.from("answer_work").upsert(item, { onConflict: "user_id,id" });
  return error ? "device" : "account";
}

/** Newest first: the account's, plus anything only on this device. */
export async function listWork() {
  const { owner, db } = await account();
  const local = ((await tx("readonly", (s) => s.getAll())) || []).filter((x) => x.owner === owner).map(row);
  let cloud = [];
  if (db) { const { data } = await db.from("answer_work").select("id, question, subject, href, image, got, marks, created_at").order("created_at", { ascending: false }).limit(200); cloud = data || []; }
  const have = new Set(cloud.map((x) => x.id));
  return [...cloud, ...local.filter((x) => !have.has(x.id))].sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function deleteWork(id) {
  const { owner, db } = await account();
  if (db) { const { error } = await db.from("answer_work").delete().eq("id", id); if (error && !/answer_work/.test(error.message)) throw new Error("Couldn't delete that just now. Please try again."); }
  await tx("readwrite", (s) => s.delete([owner, id]));
}
