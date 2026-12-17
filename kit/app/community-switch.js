// Whether Gradify's community features are open: the owners' one switch in the database (public.community_open(),
// supabase/migrations/20261231120000_community_switch.sql; docs/compliance/online-safety-act.md says why). While it's
// closed the database refuses every new post, message, group, connection and request; this lets the app say so
// before anyone starts typing, instead of showing the screens.
let cache = null;

/** true unless the switch is set to closed. Signed out, before the switch exists, or offline: open, as before. */
export async function communityOpen(db) {
  if (!db?.rpc) return true;
  if (cache && Date.now() - cache.at < 120000) return cache.open;
  const { data, error } = await db.rpc("community_open").then((r) => r, (e) => ({ error: e }));
  const open = error ? true : data !== false;
  cache = { at: Date.now(), open };
  return open;
}

/** What a community screen shows while the switch is closed. */
export const pausedPanel = () => `<article class="panel glass cm-paused"><h3>Community is paused</h3><p class="sub">Chats, study groups, tutors, mentors, connections and shared posts are switched off for now while we finish our safety checks. Everything you do on your own still works: your notes, flashcards, courses and plans.</p></article>`;
