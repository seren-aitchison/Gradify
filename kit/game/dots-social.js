// The dots board's link to the stream (supabase/migrations/20261206120000_dots_social.sql): who sees each habit,
// posting a check-in, and sharing the story. Nothing loads for someone signed out: the board stays local, and only a
// signed-in learner with a community profile can share. Pure rules and cards: kit/game/stream.js.
import { cloudConfigured, hasStoredSession, CloudStore } from "../data/store.js";

/** state: "off" (signed out, or not set up) | "loading" | "noprofile" | "ready" | "down" (the tables aren't there yet) */
export function createSocial({ onChange = () => {} } = {}) {
  const S = { state: "off", db: null, me: null, aud: {}, story: "private" };
  const set = (k) => { S.state = k; onChange(S); };
  S.start = async () => {
    if (!cloudConfigured() || !hasStoredSession()) return set("off");
    set("loading");
    try {
      const store = await CloudStore.create(); if (!store?.db) return set("off");
      S.db = store.db;
      const { data: { session } = {} } = await S.db.auth.getSession(); if (!session) return set("off");
      const { data: me, error } = await S.db.from("community_profiles").select("user_id, display_name, story_audience").maybeSingle();
      if (error) return set("down");
      if (!me) return set("noprofile");
      S.me = me; S.story = me.story_audience || "private";
      const { data: rows, error: e2 } = await S.db.from("dot_sharing").select("tracker, audience");
      if (e2) return set("down");
      S.aud = Object.fromEntries((rows || []).map((r) => [r.tracker, r.audience]));
      set("ready");
    } catch { set("off"); }
  };
  /** share a habit with "friends" or "community", or "" for just you (which deletes its posts) */
  S.setAudience = async (tracker, a) => {
    const was = S.aud[tracker] || "";
    if (a) S.aud[tracker] = a; else delete S.aud[tracker];
    onChange(S);
    const r = a ? await S.db.from("dot_sharing").upsert({ user_id: S.me.user_id, tracker, audience: a, updated_at: new Date().toISOString() })
      : await S.db.from("dot_sharing").delete().eq("tracker", tracker);
    if (r.error) { if (was) S.aud[tracker] = was; else delete S.aud[tracker]; onChange(S); throw r.error; }
  };
  S.post = async (row) => {
    // the slipstream columns arrive with the third migration; before it, ask for what's there
    let { data, error } = await S.db.from("dot_posts").insert(row).select("id, verified, slip_name").single();
    if (error && /slip_name|42703|schema cache/.test(`${error.code} ${error.message}`)) {
      const again = await S.db.from("dot_posts").select("id, verified").eq("user_id", S.me.user_id).eq("tracker", row.tracker).eq("day", row.day).maybeSingle();
      if (again.data) return again.data;
      ({ data, error } = await S.db.from("dot_posts").insert(row).select("id, verified").single());
    }
    if (error) throw error;
    return data;
  };
  /** share the story (one level a day) with an audience, sending the year's levels; "private" deletes it */
  S.setStory = async (a, levels = {}) => {
    const { error } = await S.db.from("community_profiles").update({ story_audience: a }).eq("user_id", S.me.user_id);
    if (error) throw error;
    S.story = a; onChange(S);
    if (a !== "private") await S.syncStory(levels);
  };
  S.syncStory = async (levels = {}) => {
    if (S.state !== "ready" || S.story === "private") return;
    const rows = Object.entries(levels).filter(([, l]) => l > 0).map(([day, lvl]) => ({ user_id: S.me.user_id, day, lvl }));
    if (rows.length) { const { error } = await S.db.from("dot_story").upsert(rows); if (error) throw error; }
  };
  return S;
}
