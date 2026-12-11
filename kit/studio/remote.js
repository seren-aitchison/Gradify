// Remix notes: the one part of the Studio that needs the server (supabase/migrations/20261218120200_studio_remix.sql).
// OFF until the owner has run that migration and turned this on. While it is off, no share link carries an id, nothing is
// sent anywhere, and the Studio shows no remix line. Counts only: never who, never which setup, never a ranking.
export const STUDIO_REMIX_NOTES = false;

/** A random 12-hex id for one shared setup, registered for the creator. Returns null when notes are off or signed out. */
export async function registerSetup(store, flag = STUDIO_REMIX_NOTES) {
  if (!flag || !store?.db?.rpc) return null;
  const id = Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => b.toString(16).padStart(2, "0")).join("");
  try { const { data } = await store.db.rpc("studio_register_setup", { p_id: id }); return data ? id : null; } catch { return null; }
}
export async function noteRemix(store, id, flag = STUDIO_REMIX_NOTES) {
  if (!flag || !id || !store?.db?.rpc) return false;
  try { const { data } = await store.db.rpc("studio_note_remix", { p_id: id }); return Boolean(data); } catch { return false; }
}
export async function remixCount(store, flag = STUDIO_REMIX_NOTES) {
  if (!flag || !store?.db?.rpc) return 0;
  try { const { data } = await store.db.rpc("studio_my_remix_count"); return Number(data) || 0; } catch { return 0; }
}
