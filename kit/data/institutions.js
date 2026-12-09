// Institutions' calls (supabase/migrations/20261221120000_institutions.sql). Every call goes through a security-definer
// function; no table is read directly. On this device only (no account) everything answers
// { ok: false, reason: "offline" } and the screens say an account is needed.
import { rpc } from "./social.js";

const list = (r) => (Array.isArray(r) ? r : []);
/** The admin page's calls. */
export const institutionAdmin = (store) => ({
  mine: async () => list(await rpc(store, "my_admin_institutions")),
  create: (name, kind) => rpc(store, "institution_create", { p_name: name, p_kind: kind }),
  invite: (inst) => rpc(store, "institution_invite", { p_inst: inst }),
  template: (inst, t) => rpc(store, "template_create", { p_inst: inst, p_title: t.title, p_done: t.done_rule, p_due: t.due_date || null, p_kind: t.kind, p_valid_months: t.valid_months ?? null }),
  assign: (template, member = null) => rpc(store, "card_assign", { p_template: template, p_member: member }),
  dashboard: (inst) => rpc(store, "institution_dashboard", { p_inst: inst }),
  remove: (member) => rpc(store, "institution_remove", { p_member: member }),
});
/** The learner's calls (#/work). */
export const work = (store) => ({
  preview: (code) => rpc(store, "institution_preview", { p_code: code }),
  join: (code, name, consent) => rpc(store, "institution_join", { p_code: code, p_name: name, p_consent: Boolean(consent) }),
  institutions: async () => list(await rpc(store, "my_institutions")),
  cards: async () => list(await rpc(store, "my_work_cards")),
  answer: (id, accept) => rpc(store, "work_card_answer", { p_id: id, p_accept: Boolean(accept) }),
  complete: (id, artifact, share) => rpc(store, "work_card_complete", { p_id: id, p_artifact: artifact, p_share: Boolean(share) }),
  share: (id, share) => rpc(store, "work_card_share", { p_id: id, p_share: Boolean(share) }),
  leave: (inst) => rpc(store, "institution_leave", { p_inst: inst }),
});
