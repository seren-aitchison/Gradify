// Studying now (supabase/migrations/20261207120000_dots_social_more.sql, dot_live): while a planned study session
// runs (#/session, kit/app/session-views.js), a learner who has switched it on shows as studying to their friends,
// people who follow them and whom they follow back, and no one else. Off until switched on (gradify.live), never for
// someone signed out, and the server ends it at the session's end time (three hours at most) even if the tab closes.
import { cloudConfigured, hasStoredSession, CloudStore } from "../data/store.js";

const KEY = "gradify.live";
export const liveOn = () => { try { return localStorage.getItem(KEY) === "1"; } catch { return false; } };
export const canLive = () => cloudConfigured() && hasStoredSession();
let db = null;
async function client() {
  if (db || !canLive()) return db;
  try { const s = await CloudStore.create(); db = s?.db || null; } catch { db = null; }
  return db;
}
/** switch it on or off; switching off ends a live session straight away */
export async function setLive(on) {
  try { if (on) localStorage.setItem(KEY, "1"); else localStorage.removeItem(KEY); } catch { /* fine */ }
  if (!on) await endLive();
}
/** show as studying until `minutes` from now, if switched on. what: a few words (the step being studied) */
export async function goLive({ what = "", minutes = 25 } = {}) {
  if (!liveOn()) return false;
  const c = await client(); if (!c) return false;
  const { data: { session } = {} } = await c.auth.getSession(); if (!session) return false;
  const { error } = await c.from("dot_live").upsert({ user_id: session.user.id, what: String(what).slice(0, 60), until_at: new Date(Date.now() + Math.max(1, minutes) * 60000).toISOString() });
  return !error;
}
export async function endLive() {
  const c = await client(); if (!c) return;
  try { const { data: { session } = {} } = await c.auth.getSession(); if (session) await c.from("dot_live").delete().eq("user_id", session.user.id); } catch { /* fine */ }
}
/** the cheers friends have sent this session (the third migration): a number, or 0 if none or not there yet */
export async function myCheers() {
  if (!liveOn()) return 0;
  const c = await client(); if (!c) return 0;
  try { const { data, error } = await c.rpc("dot_live_cheers_now"); if (error) return 0; const { data: { session } = {} } = await c.auth.getSession(); return (data || []).find((r) => r.user_id === session?.user.id)?.cheers || 0; } catch { return 0; }
}
