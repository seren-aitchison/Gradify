// Exam practice marks and chosen subjects. Kept in this browser under whoever is signed in, and, once signed in, in
// their account (public.course_progress, one row per subject: "examq-<bank>"), so every device plans from the same
// marks. The better mark for a question wins when two devices differ. No new table, and nothing here fails loudly: if
// the account can't be reached the device copy still works and is sent next time.
const key = (owner, id) => `gradify-examq:${owner}:${id}`;
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } };
const ownerOf = async (store) => (await store?.user?.().catch(() => null))?.id || null;
const best = (a = {}, b = {}) => Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((q) => [q, Math.max(a[q] ?? 0, b[q] ?? 0)]));

/** { questionId: best mark } for one bank. Marks made before signing in move into the account. */
export async function loadMarks(store, bankId) {
  const owner = await ownerOf(store);
  if (!owner) return read(key("device", bankId)) || {};
  let cloud = {}, reached = false;
  try { cloud = (await store.getCourseProgress(`examq-${bankId}`))?.marks || {}; reached = true; } catch { /* offline */ }
  const device = read(key("device", bankId)), merged = best(best(cloud, read(key(owner, bankId)) || {}), device || {});
  write(key(owner, bankId), merged);
  if (reached && JSON.stringify(best(cloud, merged)) !== JSON.stringify(best(cloud, cloud))) {
    try { await store.saveCourseProgress(`examq-${bankId}`, "Gradify", { marks: merged }); } catch { return merged; }
  }
  if (reached && device) { try { localStorage.removeItem(key("device", bankId)); } catch { /* blocked */ } }
  return merged;
}

export async function saveMark(store, bankId, questionId, got) {
  const owner = await ownerOf(store), k = key(owner || "device", bankId), marks = read(k) || {};
  marks[questionId] = Math.max(got, marks[questionId] || 0);
  write(k, marks);
  if (owner) await loadMarks(store, bankId);
}

/** The banks the learner is sitting: [] until they choose. */
export async function loadPicks(store) {
  const owner = await ownerOf(store);
  if (owner) { try { const s = await store.getCourseProgress("examq-plan"); if (s?.subjects) { write(key(owner, "plan"), s.subjects); return s.subjects; } } catch { /* offline */ } }
  return read(key(owner || "device", "plan")) || (owner && read(key("device", "plan"))) || [];
}

export async function savePicks(store, subjects) {
  const owner = await ownerOf(store);
  write(key(owner || "device", "plan"), subjects);
  if (owner) { try { await store.saveCourseProgress("examq-plan", "Gradify", { subjects }); } catch { /* kept on this device */ } }
}
