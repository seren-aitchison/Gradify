// The app's and the admin page's calls to the institutions functions (supabase/migrations/20261218120000_institutions.sql).
// Every call returns { ok:false, reason:"off" } while the flag is off, without touching the network. `db` is a Supabase
// client (store.db). Nothing here sends anything beyond what each function takes.
import { institutionsOn } from "./flag.js";
import { wantedBlocks, reconcile } from "./ingest.js";

const OFF = { ok: false, reason: "off" };
const call = async (db, fn, args, { on } = {}) => {
  if (!institutionsOn(on) || !db) return OFF;
  const { data, error } = await Promise.resolve(db.rpc(fn, args)).catch((e) => ({ error: e }));
  return error ? { ok: false, reason: "error" } : (data && typeof data === "object" && !Array.isArray(data) ? data : { ok: true, data });
};
// the person
export const joinGroup = (db, code, name, o) => call(db, "join_group", { p_code: code, p_name: name }, o);
export const accept = (db, id, o) => call(db, "accept_assignment", { p_id: id }, o);
export const decline = (db, id, o) => call(db, "decline_assignment", { p_id: id }, o);
export const complete = (db, id, o) => call(db, "complete_assignment", { p_id: id }, o);
export const revokeGrant = (db, id, o) => call(db, "revoke_institution_grant", { p_id: id }, o);
export const leave = (db, institutionId, o) => call(db, "leave_institution", { p_inst: institutionId }, o);
export async function myWork(db, o) { const r = await call(db, "my_work", {}, o); return r.ok === false ? [] : Array.isArray(r.data) ? r.data : []; }
export async function myRecords(db, o) {
  if (!institutionsOn(o?.on) || !db) return [];
  const { data } = await Promise.resolve(db.from("completion_records").select("*").order("completed_at", { ascending: false })).catch(() => ({ data: [] }));
  return data || [];
}
// the institution
export const createTemplate = (db, inst, t, o) => call(db, "admin_create_template", { p_inst: inst, p_name: t.name, p_rule: t.rule, p_audience: t.audience }, o);
export const createGroup = (db, inst, g, o) => call(db, "admin_create_group", { p_inst: inst, p_name: g.name, p_kind: g.kind }, o);
export const assign = (db, template, group, due, o) => call(db, "admin_assign", { p_template: template, p_group: group, p_due: due }, o);
export const archiveTemplate = (db, id, o) => call(db, "admin_archive_template", { p_template: id }, o);
export async function completions(db, inst, o) { const r = await call(db, "admin_completions", { p_inst: inst }, o); return r.ok ? r.rows || [] : []; }

/**
 * Put the person's accepted institutional deadlines in their plan, and keep the Work card's assignment current.
 * `store` is a LocalStore or CloudStore (listBlocks, saveBlock, deleteBlock); `setWork({ assigned, work })` records which
 * cards are assigned (learner.cards.assigned) and a short summary for the Work card's face. A plain no-op while the flag is off. Never touches a block without an
 * institution source.
 */
export async function syncWork({ db, store, setWork, today = new Date().toISOString().slice(0, 10), on } = {}) {
  if (!institutionsOn(on)) return { skipped: true };
  const work = await myWork(db, { on });
  const open = work.some((w) => w.status === "invited" || w.status === "accepted" || w.status === "completed");
  await setWork?.({ assigned: open ? ["compliance"] : [], work: work.map((w) => ({ id: w.id, institution: w.institution, card: w.card, due: w.due, status: w.status })) });
  const horizon = new Date(Date.parse(`${today}T12:00:00Z`) + 800 * 864e5).toISOString().slice(0, 10);
  const existing = await store.listBlocks(today, horizon).catch(() => []);
  const { add, update, remove } = reconcile(existing, wantedBlocks(work, { today }));
  for (const b of add) await store.saveBlock(b);
  for (const b of update) await store.saveBlock(b);
  for (const id of remove) await store.deleteBlock(id);
  return { work: work.length, added: add.length, updated: update.length, removed: remove.length };
}
