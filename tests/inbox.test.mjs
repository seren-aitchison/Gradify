// The notification centre (kit/intel/inbox.js): live items from the learner's state, events kept until dismissed or
// old, categories, grouping, and when anything may interrupt.
import { test } from "node:test";
import assert from "node:assert/strict";
import { liveItems, visible, addEvent, mark, prune, grouped, unread, mayInterrupt, settingsOf, catOf } from "../kit/intel/inbox.js";

const NOW = Date.UTC(2026, 11, 1, 17, 0);
const S = {
  today: "2026-12-01", nowMin: 17 * 60,
  deadlines: [{ day: "2026-12-02", title: "Chem coursework", kind: "deadline", daysLeft: 1, planned: 0 }, { day: "2026-12-06", title: "Bio mock", kind: "exam", daysLeft: 5, planned: 90 }, { day: "2026-12-30", title: "Far away", kind: "exam", daysLeft: 29, planned: 0 }],
  missed: [{ id: "m1", title: "Physics" }],
  nextSession: { id: "b9", title: "Cells", start_min: 17 * 60 + 10 },
  dueCards: 24, fading: [{ name: "Osmosis", key: "d|Osmosis" }, { name: "Mitosis", key: "d|Mitosis" }],
  streak: 4, studiedToday: false,
  sync: { state: "failed", waiting: 3, since: NOW - 10 * 60e3 },
};

test("live items: what's worth knowing now, each with where to go and what can be done", () => {
  const L = liveItems(S, NOW), by = (k) => L.filter((x) => x.kind === k);
  assert.equal(by("deadline").length, 2, "only the next week's deadlines");
  assert.equal(by("deadline")[0].cat, "important", "tomorrow's is important");
  assert.equal(by("deadline")[1].cat, "info", "a week off is an update");
  assert.deepEqual(by("deadline")[0].actions, ["plan", "open"], "nothing planned before it: plan revision");
  assert.deepEqual(by("session")[0].actions, ["open", "done", "tomorrow"]);
  assert.match(by("missed")[0].title, /didn't happen/);
  assert.equal(by("due")[0].href, "app.html#/study");
  assert.equal(by("fading").length, 2);
  // the "keep your streak" item is retired: not at 18:30, not with a long streak, never
  for (const nowMin of [9 * 60, 18 * 60 + 30, 22 * 60]) assert.equal(liveItems({ ...S, streak: 40, nowMin }, NOW).filter((x) => x.kind === "streak").length, 0, `no streak item at ${nowMin}`);
  assert.deepEqual(by("sync")[0].actions, ["retry", "open"]);
  assert.equal(liveItems({ ...S, sync: { state: "failed", waiting: 1, since: NOW - 60e3 } }, NOW).some((x) => x.kind === "sync"), false, "a brief blip isn't worth saying");
  assert.equal(liveItems({ ...S, nextSession: { ...S.nextSession, start_min: 19 * 60 } }, NOW).some((x) => x.kind === "session"), false);
});

test("the centre: stored state sticks to live items, events are kept, dismissed and snoozed ones go", () => {
  const L = liveItems({ ...S, nowMin: 18 * 60 + 30, nextSession: null }, NOW);
  let rec = addEvent({}, { kind: "import", title: "Imported 40 cards", href: "app.html#/deck/x" }, NOW - 3600e3);
  rec = mark(rec, `fading:${S.today}:d|Osmosis`, { dismissed: true }, NOW);
  rec = mark(rec, `due:${S.today}`, { snoozed: NOW + 3600e3 }, NOW);
  rec = mark(rec, `streak:${S.today}`, { read: true }, NOW);   // state saved by an older version, for an item that no longer exists
  const V = visible(rec, L, null, NOW);
  assert.ok(V.some((x) => x.kind === "import" && x.event));
  assert.equal(V.some((x) => x.kind === "due"), false, "snoozed");
  assert.equal(V.some((x) => x.key === `fading:${S.today}:d|Osmosis`), false, "dismissed");
  assert.equal(V.some((x) => x.kind === "streak"), false, "no streak item is ever shown");
  assert.equal(visible(rec, L, null, NOW + 2 * 3600e3).some((x) => x.kind === "due"), true, "back after the snooze");
  assert.equal(V[0].cat, "important", "important first");
  assert.equal(unread(V), V.length);
  const R = visible(mark(rec, V[0].key, { read: true }, NOW), L, null, NOW);
  assert.equal(R.at(-1).read, true, "read ones last");
  assert.equal(unread(R), R.length - 1);
});

test("settings hide categories and kinds; old events go, unread important ones stay", () => {
  const L = liveItems(S, NOW);
  assert.equal(visible({}, L, { show: { optional: false } }, NOW).some((x) => x.cat === "optional"), false);
  assert.equal(visible({}, L, { kinds: { due: false } }, NOW).some((x) => x.kind === "due"), false);
  let rec = addEvent({}, { kind: "progress", title: "Level 5" }, NOW - 20 * 864e5);
  rec = addEvent(rec, { kind: "sync", key: "sync-lost", title: "Changes couldn't sync", cat: "important" }, NOW - 20 * 864e5);
  const V = visible(rec, [], null, NOW);
  assert.deepEqual(V.map((x) => x.key), ["sync-lost"]);
  // the old progress event goes; the unread important one stays until it's read, then it goes too
  const pr = prune(rec, [], NOW + 30 * 864e5);
  assert.deepEqual(Object.keys(pr.items), ["sync-lost"]);
  assert.equal(Object.keys(prune(mark(pr, "sync-lost", { read: true }), [], NOW + 30 * 864e5).items).length, 0);
});

test("grouping: related items together, with one title", () => {
  const G = grouped(visible({}, liveItems(S, NOW), null, NOW));
  const f = G.find((g) => g.group === "fading");
  assert.equal(f.items.length, 2); assert.equal(f.title, "2 topics slipping");
  assert.equal(G.find((g) => g.group === "due").title, null, "a single item needs no group title");
  assert.equal(new Set(G.map((g) => g.group)).size, G.length);
  let rec = addEvent({}, { kind: "progress", title: "Achievement: A" }, NOW - 2); rec = addEvent(rec, { kind: "progress", title: "Achievement: B" }, NOW - 1);
  const P = grouped(visible(rec, [], null, NOW)).find((g) => g.kind === "progress");
  assert.equal(P.items.length, 2); assert.equal(P.title, "2 achievements", "events of a kind group too");
});

test("interrupting: never in quiet hours, not optional ones, not while studying unless important, and not too often", () => {
  const imp = { kind: "deadline", cat: "important" }, info = { kind: "import" }, opt = { kind: "fading" };
  const q = { from: 21 * 60 + 30, to: 8 * 60 };
  assert.equal(catOf(opt), "optional");
  assert.equal(mayInterrupt(opt, { minute: 600 }), false);
  assert.equal(mayInterrupt(info, { minute: 600 }), true);
  assert.equal(mayInterrupt(imp, { minute: 23 * 60, quiet: q }), false, "quiet hours");
  assert.equal(mayInterrupt(imp, { minute: 7 * 60, quiet: q }), false, "still quiet before 8");
  assert.equal(mayInterrupt(info, { minute: 600, focus: true }), false, "studying");
  assert.equal(mayInterrupt(imp, { minute: 600, focus: true }), true);
  const popped = [NOW - 60e3, NOW - 120e3, NOW - 180e3];
  assert.equal(mayInterrupt(info, { minute: 600, popped, now: NOW }), false, "three this hour already");
  assert.equal(mayInterrupt(info, { minute: 600, popped, now: NOW, settings: { perHour: 5 } }), true);
  assert.equal(mayInterrupt(info, { settings: { popup: { info: false } } }), false);
  assert.equal(settingsOf({ show: { info: false } }).show.important, true);
});

test("suggestions and turned-off kinds never pop up; important ones aren't counted; unread important events are kept", async () => {
  const { mayInterrupt, prune } = await import("../kit/intel/inbox.js");
  const now = Date.UTC(2026, 10, 30, 12);
  const opt = { key: "f", kind: "fading", cat: "optional" };
  assert.equal(mayInterrupt(opt, { settings: { popup: { optional: true } }, now }), false);
  const sess = { key: "s", kind: "session", cat: "info" };
  assert.equal(mayInterrupt(sess, { settings: { kinds: { session: false } }, now }), false);
  assert.equal(mayInterrupt(sess, { settings: {}, now }), true);
  // three recent pop-ups use up the hourly limit for informational ones; important ones still may
  assert.equal(mayInterrupt(sess, { settings: {}, popped: [now - 1e3, now - 2e3, now - 3e3], now }), false);
  assert.equal(mayInterrupt({ key: "i", kind: "import", cat: "important" }, { settings: {}, popped: [now - 1e3, now - 2e3, now - 3e3], now }), true);
  // a 60-day-old unread important event stays; a read one, or an old informational one, goes
  const old = now - 60 * 864e5;
  const rec = prune({ items: { a: { key: "a", event: true, at: old, cat: "important", read: false }, b: { key: "b", event: true, at: old, cat: "important", read: true }, c: { key: "c", event: true, at: old, cat: "info", read: false } } }, [], now);
  assert.deepEqual(Object.keys(rec.items), ["a"]);
});
