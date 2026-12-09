// The social layer's calls (supabase/migrations/20261218130000_social_layer.sql). Every call goes through a
// security-definer function; no table is read directly. On this device only (no account) everything answers
// { ok: false, reason: "offline" } and the screens say the layer needs an account.
const off = { ok: false, reason: "offline" };
export async function rpc(store, name, args = {}) {
  if (store?.mode !== "cloud" || !store.db?.rpc) return off;
  try {
    const { data, error } = await store.db.rpc(name, args);
    if (error) return { ok: false, reason: /jwt|auth/i.test(error.message || "") ? "signed out" : "error", error: error.message };
    return data;
  } catch (e) { return { ok: false, reason: "error", error: e.message }; }
}
const list = (r) => (Array.isArray(r) ? r : []);
export const social = (store) => ({
  me: () => rpc(store, "social_me"),
  save: (p) => rpc(store, "social_save", { p_name: p.name || "", p_mask: p.mask || {}, p_status: p.status || "closed", p_mode: p.mode || "anonymous", p_rules: p.rules || {}, p_age_ok: Boolean(p.age_ok), p_policy: Boolean(p.policy) }),
  token: () => rpc(store, "connect_token"),
  preview: (token) => rpc(store, "connect_preview", { p_token: token }),
  request: (token) => rpc(store, "connect_request", { p_token: token }),
  answer: (id, accept) => rpc(store, "connect_answer", { p_id: id, p_accept: accept }),
  remove: (id) => rpc(store, "connect_remove", { p_id: id }),
  connections: async () => list(await rpc(store, "my_connections")),
  giveProp: (id, tag, reveal) => rpc(store, "give_prop", { p_id: id, p_tag: tag, p_reveal: Boolean(reveal) }),
  props: async () => list(await rpc(store, "my_props")),
  circleCreate: (name, goal, target, days) => rpc(store, "circle_create", { p_name: name, p_goal: goal, p_target: target, p_days: days }),
  circleJoin: (code) => rpc(store, "circle_join", { p_code: code }),
  circle: (id) => rpc(store, "circle_view", { p_id: id }),
  circles: async () => list(await rpc(store, "my_circles")),
  circleLeave: (id) => rpc(store, "circle_leave", { p_id: id }),
  post: (card, artifact, photo) => rpc(store, "proof_post", { p_card: card, p_artifact: artifact, p_photo: photo || null }),
  feed: async () => list(await rpc(store, "proof_feed")),
  deletePost: (id) => rpc(store, "proof_delete", { p_id: id }),
  shield: (kind, ref) => rpc(store, "shield", { p_kind: kind, p_ref: String(ref) }),
});
