// What the study app puts in the notification centre (kit/ui/inbox.js): live items worked out from its model, sync
// trouble from the learner-state sync, and the actions that change the plan. Rules: kit/intel/inbox.js.
//
//   feedInbox(m, { extraDates })   from the model: deadlines this week, sessions missed and starting, cards due,
//                                  topics slipping, the streak
//   watchSync()                    sync failing or offline for a while becomes an important item; recovering is noted
//   inboxActions({ store, rerender, intel })   done, tomorrow, plan, retry
import { setLive, notify, onInboxAction } from "../ui/inbox.js";
import { liveItems } from "../intel/inbox.js";
import { withMeta, missedOf, deadlinesAhead, addDays } from "../intel/planner.js";
import { onSyncStatus, syncNow } from "../data/learner-state.js";
import { dayKey } from "../intel/memory.js";
import { summaryOf } from "./notify-views.js";

let lifeLive = [], studyLive = [];
/** Gradify Life's notices (kit/life/notices.js), kept alongside the study app's own live items */
export function setLifeLive(items = []) { lifeLive = items; setLive([...studyLive, ...lifeLive]); }
let last = null, sync = { state: "local", waiting: 0, since: null }, timer = 0, lastArgs = {}, builtAt = 0;
// the model is rebuilt (fresh cards, sessions and day) when the day changes, or every five minutes; between those the
// minute tick reuses it with the current time, so it doesn't read the store every minute
const REBUILD_EVERY = 5 * 60e3;

/** recompute the live items from a model (called whenever the app builds one, and every minute after) */
export function feedInbox(m, { extraDates = [], rebuild = null } = {}) {
  if (!m) return;
  if (m !== last) builtAt = Date.now();
  last = m; lastArgs = { extraDates, rebuild: rebuild || lastArgs.rebuild || null };
  const now = Date.now(), nowMin = new Date().getHours() * 60 + new Date().getMinutes();
  const sum = summaryOf(m), blocks = withMeta(m.blocks || [], m.intel?.bmeta || {});
  const missed = missedOf(blocks, now, 3);
  const items = liveItems({
    today: m.today, nowMin,
    deadlines: deadlinesAhead(blocks, { now, days: 8, extra: extraDates }),
    missed: missed.map((b) => ({ id: b.id, title: b.title, day: b.day })),
    nextSession: sum.nextSession ? { id: sum.nextSession.id, title: sum.nextSession.title, start_min: sum.nextSession.start_min, href: blocks.find((b) => b.id === sum.nextSession.id)?.m?.link?.href || "app.html#/today" } : null,
    dueCards: sum.dueCards, fading: sum.fading, streak: sum.streak, studiedToday: sum.studiedToday,
    sync,
  }, now);
  studyLive = items;
  setLive([...items, ...lifeLive]);
  clearInterval(timer);
  timer = setInterval(() => {
    const stale = dayKey(Date.now()) !== last?.today || Date.now() - builtAt >= REBUILD_EVERY;
    if (stale && lastArgs.rebuild) Promise.resolve(lastArgs.rebuild()).catch(() => feedInbox(last, lastArgs));
    else feedInbox(last, lastArgs);
  }, 60e3);
}

/** sync failing (or offline with changes waiting) for five minutes becomes an item; getting back says so, quietly */
export function watchSync() {
  return onSyncStatus((s) => {
    const bad = s.state === "failed" || (s.state === "offline" && s.waiting > 0);
    const was = sync;
    // a retry passes through "saving": the failure's start is kept through it, so a long outage still shows (and its end is noticed)
    sync = { state: s.state, waiting: s.waiting || 0, since: bad ? was.since || Date.now() : s.state === "saving" ? was.since : null };
    if (!bad && was.since && Date.now() - was.since >= 5 * 60e3 && s.state === "saved")
      notify({ kind: "sync", key: `sync-ok:${dayKey(Date.now())}`, cat: "info", title: "Everything's synced again", body: "The changes saved on this device have reached your account.", href: "app.html#/account" }, { pop: false });
    if (last) feedInbox(last, lastArgs);
  });
}

/** the actions that change things: the app's store does them */
export function inboxActions({ store, rerender, onDone = null }) {
  onInboxAction(async (a, it) => {
    if (a === "retry") { await syncNow(); return true; }
    if (a === "plan") { location.hash = "#/plan"; return true; }
    const blocks = a === "done" || a === "tomorrow" ? await store.listBlocks(addDays(dayKey(Date.now()), -7), addDays(dayKey(Date.now()), 7)) : [];
    if (a === "done" && it.kind === "session") {
      const b = blocks.find((x) => x.id === it.ref?.id); if (!b) return false;
      await store.saveBlock({ ...b, done: true }); await onDone?.(b); rerender?.(); return true;
    }
    if (a === "tomorrow") {
      const ids = it.kind === "session" ? [it.ref?.id] : (it.ref || []).map((x) => x.id);
      const tomorrow = addDays(dayKey(Date.now()), 1);
      for (const id of ids) { const b = blocks.find((x) => x.id === id); if (b) await store.saveBlock({ ...b, day: tomorrow }); }
      rerender?.(); return true;
    }
    return false;
  });
}
