// The learner record's account sync (kit/data/learner-state.js syncNow), against a stand-in for the account that
// behaves like the learner_state table (the newer change kept, as its trigger does): another device's changes come
// in, a sync that fails partway loses nothing and finishes next time, history over 600 lines, an inactive Free
// device, and an account without the table yet.
import { test } from "node:test";
import assert from "node:assert/strict";

const mem = new Map();
globalThis.localStorage = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) };
const LS = await import("../kit/data/learner-state.js");

// the account: rows keyed by kind|key; an older change than what's stored is ignored, as the trigger does
function account({ rows = [], failOnUpsert = new Set(), error = null } = {}) {
  const table = new Map(rows.map((r) => [`${r.kind}|${r.key}`, { ...r, updated_at: r.updated_at || new Date(Date.now() - 1000).toISOString() }]));
  let upserts = 0;
  const db = {
    from: () => ({
      select: () => { const q = { gt: () => q, order: () => q, limit: () => q, then: (ok) => ok(error ? { data: null, error } : { data: [...table.values()].sort((a, b) => a.updated_at.localeCompare(b.updated_at)), error: null }) }; return q; },
      upsert: async (list) => {
        upserts++;
        if (error) return { error };
        if (failOnUpsert.has(upserts)) return { error: { message: "network went away" } };
        for (const r of list) { const k = `${r.kind}|${r.key}`, was = table.get(k); if (!was || r.t > was.t || (r.t === was.t && r.dev > was.dev)) table.set(k, { ...r, updated_at: new Date().toISOString() }); }
        return { error: null };
      },
    }),
  };
  return { store: { mode: "cloud", db, user: async () => ({ id: "u1" }) }, table, upserts: () => upserts };
}
const fresh = () => { mem.clear(); LS.reload(); };

test("another device's changes come in, and this device's go up", async () => {
  fresh();
  LS.put("pin", "/mine", { href: "/mine", title: "Mine" });
  const a = account({ rows: [{ kind: "pin", key: "/theirs", value: { href: "/theirs", title: "From the phone" }, t: Date.now() + 10, dev: "phone", del: false }] });
  const s = await LS.attachAccount(a.store);
  assert.equal(s.state, "saved");
  assert.deepEqual(LS.list("pin").map((e) => e.key).sort(), ["/mine", "/theirs"]);
  assert.ok(a.table.has("pin|/mine"));
});

test("a sync that fails partway loses nothing, says so, and finishes next time", async () => {
  fresh();
  LS.batch((b) => { for (let i = 0; i < 450; i++) b.put("link", `k${i}`, { a: { rid: `x:${i}` }, b: { rid: "y:1" }, by: "you" }); });
  const a = account({ failOnUpsert: new Set([2]) });                     // the second batch of 200 fails
  const s = await LS.attachAccount(a.store);
  assert.equal(s.state, "failed");
  assert.ok(s.waiting > 0);
  assert.equal(LS.list("link").length, 450);                             // everything is still on the device
  const again = await LS.syncNow();                                       // the retry sends it all again; the account keeps one of each
  assert.equal(again.state, "saved");
  assert.equal([...a.table.keys()].filter((k) => k.startsWith("link|")).length, 450);
});

test("history over 600 lines: the device keeps the newest 600; the account keeps what reached it", async () => {
  fresh();
  const now = Date.now();
  LS.batch((b) => { for (let i = 0; i < 700; i++) b.put("activity", `h${i}`, { id: `h${i}`, act: "viewed", href: `/p${i}`, title: `Page ${i}`, t: now + i }); });
  assert.equal(LS.list("activity").length, 600);
  assert.equal(LS.list("activity")[0].key, "h699");                       // the newest stay
  const a = account({ rows: Array.from({ length: 50 }, (_, i) => ({ kind: "activity", key: `old${i}`, value: { id: `old${i}`, act: "viewed", href: `/o${i}`, title: `Older ${i}` }, t: now - 1e6 + i, dev: "laptop", del: false })) });
  await LS.attachAccount(a.store);
  // what was in the account stays there; nothing this device pruned is sent as a deletion
  assert.equal([...a.table.values()].filter((r) => r.kind === "activity" && r.del).length, 0);
  assert.equal([...a.table.keys()].filter((k) => k.startsWith("activity|old")).length, 50);
});

test("an inactive device on Free keeps its copy and stops asking the account", async () => {
  fresh();
  LS.put("pin", "/here", { href: "/here", title: "Here" });
  const a = account({ error: { code: "42501", message: 'new row violates row-level security policy for table "learner_state"' } });
  const s = await LS.attachAccount(a.store);
  assert.equal(s.state, "local");
  assert.match(s.note, /other device is the one that saves/);
  const n = a.upserts(); await LS.syncNow();
  assert.equal(a.upserts(), n);                                           // no retrying
  assert.equal(LS.list("pin").length, 1);
});

test("an account without the table yet: the device's copy is the record, and nothing is lost", async () => {
  fresh();
  LS.put("pin", "/x", { href: "/x", title: "X" });
  const a = account({ error: { code: "42P01", message: 'relation "public.learner_state" does not exist' } });
  const s = await LS.attachAccount(a.store);
  assert.equal(s.state, "local");
  assert.match(s.note, /isn't switched on yet/);
  assert.equal(LS.get("pin", "/x").title, "X");
});

test("sign-out: once sync is paused, a pull can't bring a forgotten Life copy back", async () => {
  fresh();
  const row = { kind: "life", key: "r1", value: { id: "r1", title: "Dentist" }, t: Date.now() + 10, dev: "phone", del: false, updated_at: new Date().toISOString() };
  let pulls = 0, slow = false;
  const db = { from: () => ({
    select: () => { const q = { gt: () => q, order: () => q, limit: () => q, then: (ok) => { pulls++; const done = () => ok({ data: [row], error: null }); if (slow) setTimeout(done, 50); else done(); } }; return q; },
    upsert: async () => ({ error: null }),
  }) };
  await LS.attachAccount({ mode: "cloud", db, user: async () => ({ id: "u1" }) });
  assert.equal(LS.list("life").length, 1);
  slow = true;
  const late = LS.syncNow();                              // a pull already on its way when sign-out starts
  const sync = await LS.pauseSync();                      // waits for it to land…
  LS.forgetLocal("life");                                 // …so clearing after it really clears
  await late;
  const n = pulls; await LS.syncNow();
  assert.equal(pulls, n, "no new pull while paused");
  assert.equal(LS.list("life").length, 0, "the copy stays forgotten");
  sync.resume(); await LS.syncNow();                      // sign-out didn't go ahead: syncing carries on
  assert.equal(LS.list("life").length, 1);
});

test("sign-out in one tab: another tab's sync still on its way doesn't write the forgotten Life copy back", async () => {
  fresh();
  const other = await import("../kit/data/learner-state.js?tab=2");     // a second tab: its own module, the same storage
  other.reload();
  const row = { kind: "life", key: "r1", value: { id: "r1", title: "Dentist" }, t: Date.now() + 10, dev: "phone", del: false, updated_at: new Date().toISOString() };
  let release; const gate = new Promise((ok) => { release = ok; });
  let slow = false;
  const db = () => ({ from: () => ({
    select: () => { const q = { gt: () => q, order: () => q, limit: () => q, then: (ok) => { const done = () => ok({ data: [row], error: null }); if (slow) gate.then(done); else done(); } }; return q; },
    upsert: async () => ({ error: null }),
  }) });
  await LS.attachAccount({ mode: "cloud", db: db(), user: async () => ({ id: "u1" }) });
  await other.attachAccount({ mode: "cloud", db: db(), user: async () => ({ id: "u1" }) });
  assert.equal(LS.list("life").length, 1);
  slow = true;
  const late = other.syncNow();                                         // tab 2's pull is still on its way…
  const sync = await LS.pauseSync(); LS.forgetLocal("life");            // …when tab 1 signs out and forgets Life
  release(); await late;
  LS.reload(); other.reload();
  assert.equal(LS.list("life").length, 0, "the late sync didn't write Life back");
  assert.equal(other.list("life").length, 0);
  sync.resume();
});

test("sign-out from a tab holding no Life still tells the others, so a late pull elsewhere can't write it back", async () => {
  fresh();
  const other = await import("../kit/data/learner-state.js?tab=3"); other.reload();
  const row = { kind: "life", key: "r9", value: { id: "r9", title: "Payslip" }, t: Date.now() + 10, dev: "phone", del: false, updated_at: new Date().toISOString() };
  let release, pulling; const gate = new Promise((ok) => { release = ok; }), asked = new Promise((ok) => { pulling = ok; });
  const db = { from: () => ({ select: () => { const q = { gt: () => q, order: () => q, limit: () => q, then: (ok) => { pulling(); gate.then(() => ok({ data: [row], error: null })); } }; return q; }, upsert: async () => ({ error: null }) }) };
  const attaching = other.attachAccount({ mode: "cloud", db, user: async () => ({ id: "u1" }) });
  await asked;                                                            // its first pull is on its way
  assert.equal(LS.list("life").length, 0, "this tab has no Life at all");
  assert.equal(LS.forgetLocal("life"), 0);
  release(); await attaching;
  LS.reload(); other.reload();
  assert.equal(LS.list("life").length, 0); assert.equal(other.list("life").length, 0);
});

test("if the other tabs can't be told, the copy isn't reported forgotten (and sign-out stops)", () => {
  fresh();
  LS.put("life", "r1", { id: "r1", title: "Dentist" });
  const set0 = globalThis.localStorage.setItem;
  globalThis.localStorage.setItem = (k, v) => { if (k === "gradify.state.forgot") throw new Error("quota"); return set0(k, v); };
  try { assert.throws(() => LS.forgetLocal("life"), /Couldn't clear/); } finally { globalThis.localStorage.setItem = set0; }
  LS.reload(); assert.equal(LS.list("life").length, 1, "nothing half-done: the copy is still there, and the caller knows");
});

test("sign-out clears what another tab wrote just before, though this tab hasn't heard about it yet", async () => {
  fresh();
  const other = await import("../kit/data/learner-state.js?tab=4"); other.reload();
  LS.list("life");                                                         // this tab has its (empty) copy in memory
  other.put("life", "r2", { id: "r2", title: "GP appointment" });          // another tab writes; no storage event here
  LS.forgetLocal("life");
  LS.reload(); other.reload();
  assert.equal(LS.list("life").length, 0, "the other tab's record is gone too");
});

test("a tab with Life still in memory can't write it back after another tab signed out", async () => {
  fresh();
  const other = await import("../kit/data/learner-state.js?tab=5"); other.reload();
  LS.put("life", "r3", { id: "r3", title: "Therapy notes" });            // this tab has Life in memory
  other.reload(); other.forgetLocal("life");                              // another tab signs out; no storage event here
  LS.put("pin", "/x", { href: "/x", title: "X" });                        // a later, unrelated change in this tab
  LS.reload();
  assert.equal(LS.list("life").length, 0, "Life stays forgotten");
  assert.equal(LS.get("pin", "/x").title, "X", "the unrelated change is kept");
});

test("a tab that reads the record mid-sign-out (after the first marker, before the clear) can't write Life back", async () => {
  fresh();
  const other = await import("../kit/data/learner-state.js?tab=6"); other.reload();
  LS.put("life", "r4", { id: "r4", title: "Bank statement" });
  // the other tab loads exactly when the first marker has been written but Life hasn't been cleared yet
  const set0 = globalThis.localStorage.setItem; let once = true;
  globalThis.localStorage.setItem = (k, v) => { set0(k, v); if (once && k === "gradify.state.forgot") { once = false; other.reload(); other.list("life"); } };
  try { LS.forgetLocal("life"); } finally { globalThis.localStorage.setItem = set0; }
  assert.equal(other.list("life").length, 1, "the other tab read the old copy");
  other.put("pin", "/y", { href: "/y", title: "Y" });                      // it saves before its storage event arrives
  LS.reload();
  assert.equal(LS.list("life").length, 0, "Life stays forgotten"); assert.equal(LS.get("pin", "/y").title, "Y");
});

test("if the closing marker can't be written, sign-out stops (a tab caught between could still write Life back)", () => {
  fresh();
  LS.put("life", "r5", { id: "r5", title: "Prescription" });
  const set0 = globalThis.localStorage.setItem; let n = 0;
  globalThis.localStorage.setItem = (k, v) => { if (k === "gradify.state.forgot" && ++n === 2) throw new Error("quota"); return set0(k, v); };
  try { assert.throws(() => LS.forgetLocal("life"), /Couldn't clear/); } finally { globalThis.localStorage.setItem = set0; }
});

test("a course's older bookmark copied into the folder keeps its own time: a later removal from the account still wins, and it's still sent", async () => {
  fresh();
  const L = await import("../kit/data/links.js");
  const r = { rid: "lesson:/sci/bio/u01-03", kind: "lesson", title: "Cells" };
  LS.put("pin", "/x", { href: "/x", title: "X" });
  await LS.attachAccount(account().store);                                // pushed once: later changes are compared with that
  const marked = Date.now() - 60_000, removed = marked + 1000;            // bookmarked in the course a minute ago, removed on the phone after
  L.setBookmark(r, true, { at: marked });                                 // the course copies its mark in before the account's removal arrives
  assert.deepEqual(L.bookmarkStamp(r.rid), { on: true, t: marked });
  // it reaches the account even though it's older than the last push
  const a = account();
  await LS.attachAccount(a.store);
  assert.equal(a.table.get(`collitem|bookmarks|${r.rid}`)?.t, marked);
  // the phone's later removal arrives: it wins, the copied bookmark doesn't come back
  const b = account({ rows: [{ kind: "collitem", key: `bookmarks|${r.rid}`, value: null, t: removed, dev: "phone", del: true }] });
  await LS.attachAccount(b.store);
  assert.equal(L.isBookmarked(r.rid), false);
  assert.equal(b.table.get(`collitem|bookmarks|${r.rid}`).del, true);
});

test("the built-in Bookmarks folder keeps its name, whichever way it's edited; its description can change", async () => {
  fresh();
  const L = await import("../kit/data/links.js"), O = await import("../kit/data/organise.js");
  L.setBookmark({ rid: "lesson:/sci/bio/u01-01", kind: "lesson", title: "Cells" }, true);
  O.updateFolder("bookmarks", { name: "Mine now", desc: "Lessons to come back to" });
  L.renameCollection("bookmarks", "Also mine");
  const c = LS.get("collection", "bookmarks");
  assert.equal(c.name, "Bookmarks");
  assert.equal(c.builtin, true);
  assert.equal(c.desc, "Lessons to come back to");
});

test("a course's mark reconciled with the folder (syncMarks): the account's later removal, arriving after, wins in both", async () => {
  fresh();
  const L = await import("../kit/data/links.js");
  const r = { rid: "lesson:/sci/bio/u01-04", kind: "lesson", title: "Tissues" };
  const marked = Date.now() - 60_000, marks = { l4: marked };            // bookmarked in an older course a minute ago
  await LS.attachAccount(account().store);
  // the course opens before the account's removal has been pulled: the mark goes into the folder with its own time
  assert.equal(L.syncMark(r, marks.l4), undefined);
  assert.deepEqual(L.bookmarkStamp(r.rid), { on: true, t: marked });
  // the phone removed it after: the pull brings that in, and the next reconciliation takes it into the course
  await LS.attachAccount(account({ rows: [{ kind: "collitem", key: `bookmarks|${r.rid}`, value: null, t: marked + 1000, dev: "phone", del: true }] }).store);
  assert.equal(L.isBookmarked(r.rid), false);
  const next = L.syncMark(r, marks.l4); if (next !== undefined) marks.l4 = next;
  assert.equal(marks.l4, -(marked + 1000), "the course's mark now says removed, at the phone's time");
  assert.equal(L.isBookmarked(r.rid), false);                             // and the folder still does
  // the other way: a bookmark made on the phone after the course's removal comes into the course
  assert.deepEqual(L.reconcileMark(-1000, { on: true, t: 2000 }), { mark: 2000 });
  assert.deepEqual(L.reconcileMark(3000, { on: false, t: 2000 }), { folder: { on: true, at: 3000 } });
  assert.deepEqual(L.reconcileMark(3000, { on: true, t: 2000 }), { folder: { on: true, at: 3000 } });   // agree, but the course's is later: the folder takes its time
  assert.equal(L.reconcileMark(1000, { on: true, t: 2000 }), null);                                    // agree, and the folder's is later
  assert.equal(L.reconcileMark(-3000, null), null);                                                    // a removal the folder never had
});

test("a course's marks (syncMarks): reconciled when it opens, then again once the account's later removal arrives", async () => {
  fresh();
  const L = await import("../kit/data/links.js");
  const lessons = [{ id: "u01-05", title: "Organs" }, { id: "u01-06", title: "Systems" }];
  const resOf = (l) => ({ rid: `lesson:/sci/bio/${l.id}`, kind: "lesson", title: l.title });
  const marked = Date.now() - 60_000;
  const S = { marks: { "u01-05": marked, "u01-06": marked + 10 } };   // both bookmarked in an older course
  await LS.attachAccount(account().store);
  // the course opens before the account's copy has been pulled: both go into the folder, each with its own time
  assert.equal(L.syncCourseMarks(S.marks, lessons, resOf), false);   // the course's marks didn't need to change
  assert.deepEqual(lessons.map((l) => L.bookmarkStamp(resOf(l).rid)), [{ on: true, t: marked }, { on: true, t: marked + 10 }]);
  // the phone removed u01-05 after: the account's copy arrives, then the course reconciles again (as after pullProgress)
  await LS.attachAccount(account({ rows: [{ kind: "collitem", key: `bookmarks|${resOf(lessons[0]).rid}`, value: null, t: marked + 1000, dev: "phone", del: true }] }).store);
  assert.equal(L.syncCourseMarks(S.marks, lessons, resOf), true);
  assert.equal(S.marks["u01-05"], -(marked + 1000));                  // the course says removed, at the phone's time
  assert.equal(S.marks["u01-06"], marked + 10);                       // the other is untouched
  assert.equal(L.isBookmarked(resOf(lessons[0]).rid), false);         // and the folder agrees
  assert.equal(L.isBookmarked(resOf(lessons[1]).rid), true);
  // and kit/course/course.js reconciles its own marks this way: when it opens, after the account's copy, and when the folder changes
  const { readFileSync } = await import("node:fs");
  const src = readFileSync("kit/course/course.js", "utf8"), body = src.slice(src.indexOf("function syncMarks()"), src.indexOf("function syncMarks()") + 400);
  assert.match(body, /syncCourseMarks\(S\.marks, lessons, lessonRes\)/);
  assert.match(src, /Object\.assign\(S, mergeProgress\(S, cloud\)\);[\s\S]{0,200}if \(cloud\) syncMarks\(\);/);
  assert.match(src, /\n  syncMarks\(\);\n  onConnections\(\(\) => syncMarks\(\)\);/);
});

test("the course's later bookmark is the folder's latest change too: an older removal arriving from the account doesn't win", async () => {
  fresh();
  const L = await import("../kit/data/links.js");
  const r = { rid: "lesson:/sci/bio/u01-07", kind: "lesson", title: "Specialised cells" };
  const t1 = Date.now() - 90_000, t2 = t1 + 1000, t3 = t1 + 2000;     // folder add, a removal elsewhere, the course's add
  L.setBookmark(r, true, { at: t1 });
  await LS.attachAccount(account().store);
  assert.equal(L.syncMark(r, t3), undefined);
  assert.deepEqual(L.bookmarkStamp(r.rid), { on: true, t: t3 });
  await LS.attachAccount(account({ rows: [{ kind: "collitem", key: `bookmarks|${r.rid}`, value: null, t: t2, dev: "phone", del: true }] }).store);
  assert.equal(L.isBookmarked(r.rid), true);
});

test("a removal copied in with an old time (over the month tombstones are kept) still reaches the account", async () => {
  fresh();
  const L = await import("../kit/data/links.js");
  const r = { rid: "lesson:/sci/bio/u01-08", kind: "lesson", title: "Stem cells" };
  const added = Date.now() - 50 * 864e5, removed = Date.now() - 40 * 864e5;   // bookmarked 50 days ago, removed in the course 40 days ago
  L.setBookmark(r, true, { at: added });
  const a = account();
  await LS.attachAccount(a.store);
  assert.equal(a.table.get(`collitem|bookmarks|${r.rid}`).del, false);
  assert.equal(L.syncMark(r, -removed), undefined);
  assert.equal(L.isBookmarked(r.rid), false);
  assert.deepEqual(L.bookmarkStamp(r.rid), { on: false, t: removed });   // kept on the device until it's sent
  await LS.syncNow();
  assert.equal(a.table.get(`collitem|bookmarks|${r.rid}`).del, true);    // the account has the removal
  LS.put("pin", "/later", { href: "/later", title: "Later" });              // and, as a bookmark's removal, it's kept after that too
  assert.deepEqual(L.bookmarkStamp(r.rid), { on: false, t: removed });
});

test("a bookmark's removal is kept for good: a course closed for months, or holding a mark made before the removal, doesn't bring it back", async () => {
  fresh();
  const L = await import("../kit/data/links.js");
  const lessons = [{ id: "u01-09", title: "Microscopy" }];
  const resOf = (l) => ({ rid: `lesson:/sci/bio/${l.id}`, kind: "lesson", title: l.title });
  const day = 864e5, now = Date.now();
  const seen = now - 120 * day, marked = now - 100 * day, removed = now - 90 * day;   // folder seen, then a course mark, then the removal
  L.setBookmark(resOf(lessons[0]), true, { at: seen });
  const a = account();
  await LS.attachAccount(a.store);
  // removed elsewhere 90 days ago; it arrives here
  await LS.attachAccount(account({ rows: [{ kind: "collitem", key: `bookmarks|${resOf(lessons[0]).rid}`, value: null, t: removed, dev: "phone", del: true }] }).store);
  LS.put("pin", "/later", { href: "/later", title: "Later" });       // later saves tidy up old records, but not this one
  assert.deepEqual(L.bookmarkStamp(resOf(lessons[0]).rid), { on: false, t: removed });
  // the course, closed all this time, has a mark from before the removal (from its account copy): the removal wins
  const S = { marks: { "u01-09": marked } };
  assert.equal(L.syncCourseMarks(S.marks, lessons, resOf), true);
  assert.equal(S.marks["u01-09"], -removed);
  assert.equal(L.isBookmarked(resOf(lessons[0]).rid), false);
  // and a bookmark made again since the removal still wins
  const again = now - day;
  S.marks["u01-09"] = again;
  L.syncCourseMarks(S.marks, lessons, resOf);
  assert.deepEqual(L.bookmarkStamp(resOf(lessons[0]).rid), { on: true, t: again });
});

test("other removals are still tidied away after a month", () => {
  const old = Date.now() - 40 * 864e5;
  const kept = LS.prune({ "pin|/x": LS.tombstone("pin", "/x", { t: old }), "collitem|mine|a": LS.tombstone("collitem", "mine|a", { t: old }), "collitem|bookmarks|a": LS.tombstone("collitem", "bookmarks|a", { t: old }) });
  assert.deepEqual(Object.keys(kept), ["collitem|bookmarks|a"]);
});
