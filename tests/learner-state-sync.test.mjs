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
  assert.match(body, /syncCourseMarks\(S\.marks, lessons, lessonRes, S\.marksSeen\)/);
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

test("a removal copied in with an old time (over the month tombstones are kept) still reaches the account, then goes", async () => {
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
  LS.put("pin", "/later", { href: "/later", title: "Later" });              // the next save tidies it away as usual
  assert.equal(L.bookmarkStamp(r.rid), null);
});

test("a course closed for over a month doesn't bring back a bookmark removed elsewhere once the removal has been tidied away", async () => {
  fresh();
  const L = await import("../kit/data/links.js");
  const lessons = [{ id: "u01-09", title: "Microscopy" }];
  const resOf = (l) => ({ rid: `lesson:/sci/bio/${l.id}`, kind: "lesson", title: l.title });
  const S = { marks: { "u01-09": Date.now() - 90 * 864e5 }, marksSeen: {} };   // bookmarked in the course 90 days ago
  L.syncCourseMarks(S.marks, lessons, resOf, S.marksSeen);
  assert.equal(L.isBookmarked(resOf(lessons[0]).rid), true);
  const seenAt = L.bookmarkStamp(resOf(lessons[0]).rid).t;
  assert.deepEqual(S.marksSeen, { "u01-09": seenAt });            // the folder's latest change this device has seen
  // removed elsewhere while the course was closed; a month on, that removal's record has gone from this device
  const rec = JSON.parse(globalThis.localStorage.getItem("gradify.state"));
  delete rec.entries[`collitem|bookmarks|${resOf(lessons[0]).rid}`];
  globalThis.localStorage.setItem("gradify.state", JSON.stringify(rec)); LS.reload();
  assert.equal(L.bookmarkStamp(resOf(lessons[0]).rid), null);
  // the course opens again: its old mark isn't copied back
  assert.equal(L.syncCourseMarks(S.marks, lessons, resOf, S.marksSeen), true);
  assert.equal(L.isBookmarked(resOf(lessons[0]).rid), false);
  assert.equal(S.marks["u01-09"], -(seenAt + 1), "the course records the removal, just after the last change it saw");
  assert.equal(L.syncCourseMarks(S.marks, lessons, resOf, S.marksSeen), false);   // and it's settled
  // and a new bookmark from then on works as usual
  S.marks["u01-09"] = Date.now();
  L.syncCourseMarks(S.marks, lessons, resOf, S.marksSeen);
  assert.equal(L.isBookmarked(resOf(lessons[0]).rid), true);
});

test("a removal the course works out for itself doesn't beat a bookmark made again since, still on its way", async () => {
  fresh();
  const L = await import("../kit/data/links.js");
  const lessons = [{ id: "u01-10", title: "Enzymes" }];
  const resOf = (l) => ({ rid: `lesson:/sci/bio/${l.id}`, kind: "lesson", title: l.title });
  const was = Date.now() - 90 * 864e5, S = { marks: { "u01-10": was }, marksSeen: {} };
  L.syncCourseMarks(S.marks, lessons, resOf, S.marksSeen);
  // removed elsewhere and tidied away here; meanwhile bookmarked again on the phone, through an older course (its mark)
  const rec = JSON.parse(globalThis.localStorage.getItem("gradify.state"));
  delete rec.entries[`collitem|bookmarks|${resOf(lessons[0]).rid}`];
  globalThis.localStorage.setItem("gradify.state", JSON.stringify(rec)); LS.reload();
  L.syncCourseMarks(S.marks, lessons, resOf, S.marksSeen);
  const again = Date.now() - 864e5;                                 // the phone's bookmark, a day ago
  assert.ok(Math.abs(S.marks["u01-10"]) < again);
  // the course's account copy brings the phone's mark (latest wins, as mergeProgress does)
  const { mergeProgress } = await import("../kit/course/progress.js");
  Object.assign(S, mergeProgress(S, { marks: { "u01-10": again } }));
  assert.equal(S.marks["u01-10"], again);
  L.syncCourseMarks(S.marks, lessons, resOf, S.marksSeen);
  assert.equal(L.isBookmarked(resOf(lessons[0]).rid), true);
});
