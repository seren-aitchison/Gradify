import { test } from "node:test";
import assert from "node:assert/strict";
import { withMeta, typeOf, subjectOf, sourceOf, movable, weekOf, monthCells, rangeOf, stepDay, agenda, filterBlocks, facets, conflicts, clashesWith, moveTo, resize, fitLength, expandRoutine, repeatDays, routineLine, missedOf, recover, regenerate, diffLine, deadlinesAhead, prepFor, explain, syncStatus, exportRecord, parseQuick, addDays, orphansOf } from "../kit/intel/planner.js";
import { windowsFor, INTEL_DEFAULTS } from "../kit/intel/schedule.js";
import { findDate } from "../kit/intel/nlp.js";
import { toICS } from "../kit/intel/ical.js";

// Monday 30 November 2026, 10:00 local
const NOW = new Date(2026, 10, 30, 10, 0).getTime(), TODAY = "2026-11-30";
const INTEL = { ...INTEL_DEFAULTS, weekday: [{ from: 17 * 60, to: 21 * 60 }], weekend: [{ from: 10 * 60, to: 13 * 60 }] };
const blk = (id, day, from, to, title, extra = {}) => ({ id, day, start_min: from, end_min: to, title, cal: "study", done: false, auto: false, ...extra });

test("a block's extras, its type, subject and source; only Gradify's own unpinned blocks are movable", () => {
  const [a, b, c, d] = withMeta([blk("a", TODAY, 1020, 1050, "Biology flashcards"), blk("b", TODAY, 1080, 1110, "Chemistry past paper", { auto: true }), blk("c", TODAY, 600, 660, "Busy", { cal: "external" }), blk("d", TODAY, 0, 1440, "Coursework", { cal: "deadline" })], { a: { prio: 1 } });
  assert.equal(a.m.prio, 1); assert.equal("prio" in a, false, "extras never merge into the saved block");
  assert.deepEqual([typeOf(a), typeOf(b), typeOf(c), typeOf(d)], ["review", "paper", "calendar", "date"]);
  assert.equal(subjectOf(a, ["Biology", "Chemistry"]), "Biology");
  assert.deepEqual([sourceOf(a), sourceOf(b), sourceOf(c), sourceOf(d)], ["mine", "gradify", "calendar", "dates"]);
  assert.equal(movable(a), false); assert.equal(movable(b), true);
  assert.equal(movable({ ...b, m: { pinned: true } }), false, "pinned stays");
  assert.equal(movable({ ...b, m: { prio: 1 } }), false, "a priority stays");
});

test("views: week from Monday, six-week month, ranges and steps; the agenda lists only days with something on", () => {
  assert.deepEqual(weekOf("2026-12-03"), ["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"]);
  const m = monthCells("2026-12-15"); assert.equal(m.length, 42); assert.equal(m[0], "2026-11-30"); assert.ok(m.includes("2026-12-31"));
  assert.deepEqual(rangeOf("day", TODAY), [TODAY, TODAY]);
  assert.deepEqual(rangeOf("week", "2026-12-03"), ["2026-12-03", "2026-12-09"], "the week ahead from the day shown");
  assert.equal(stepDay("month", "2026-01-31", 1).slice(0, 7), "2026-02");
  assert.equal(stepDay("week", TODAY, -1), "2026-11-23");
  const ag = agenda([blk("x", "2026-12-02", 1020, 1050, "B"), blk("y", TODAY, 1080, 1100, "A2"), blk("z", TODAY, 1020, 1040, "A1"), blk("q", "2026-12-20", 0, 60, "Later")], TODAY, "2026-12-06");
  assert.deepEqual(ag.map((g) => [g.day, g.items.map((b) => b.title)]), [[TODAY, ["A1", "A2"]], ["2026-12-02", ["B"]]]);
});

test("filters and the facets they're chosen from", () => {
  const list = withMeta([blk("a", TODAY, 1020, 1050, "Biology flashcards"), blk("b", TODAY, 1080, 1110, "Chemistry questions", { auto: true }), blk("c", TODAY, 1110, 1130, "Biology reading", { done: true })]);
  const S = ["Biology", "Chemistry"];
  assert.deepEqual(filterBlocks(list, { subject: "Biology" }, S).map((b) => b.id), ["a", "c"]);
  assert.deepEqual(filterBlocks(list, { subject: "Biology", done: false }, S).map((b) => b.id), ["a"]);
  assert.deepEqual(filterBlocks(list, { source: "gradify" }, S).map((b) => b.id), ["b"]);
  assert.deepEqual(filterBlocks(list, { type: "practice" }, S).map((b) => b.id), ["b"]);
  assert.deepEqual(facets(list, S).subjects, [["Biology", 2], ["Chemistry", 1]]);
});

test("conflicts: overlapping timed blocks, not done ones, all-day ones or two calendar events", () => {
  const c = conflicts([blk("a", TODAY, 1020, 1080, "A"), blk("b", TODAY, 1050, 1110, "B"), blk("c", TODAY, 1100, 1120, "C", { done: true }), blk("d", TODAY, 0, 1440, "Away", { cal: "allday" }),
    blk("e", "2026-12-01", 600, 660, "Lecture", { cal: "external" }), blk("f", "2026-12-01", 630, 700, "Lab", { cal: "external" }), blk("g", "2026-12-01", 650, 680, "Study")]);
  assert.deepEqual(c.get("a"), ["b"]); assert.deepEqual(c.get("b"), ["a"]);
  assert.equal(c.has("c"), false); assert.equal(c.has("d"), false);
  assert.deepEqual(c.get("e"), ["g"]); assert.deepEqual(c.get("f"), ["g"]); assert.deepEqual(c.get("g").sort(), ["e", "f"]);
  assert.deepEqual(clashesWith(blk("n", TODAY, 1060, 1070, "N"), [blk("a", TODAY, 1020, 1080, "A")]).map((x) => x.id), ["a"]);
});

test("moving keeps the length and stays in the day; resizing and fitting into the free time", () => {
  const b = blk("a", TODAY, 1020, 1065, "A");
  assert.deepEqual(moveTo(b, { day: "2026-12-02" }), { id: "a", day: "2026-12-02", start_min: 1020, end_min: 1065 });
  assert.deepEqual(moveTo(b, { start: 1430 }), { id: "a", day: TODAY, start_min: 1395, end_min: 1440 });
  assert.deepEqual(moveTo(b, { start: 1033 }), { id: "a", day: TODAY, start_min: 1035, end_min: 1080 }, "to five minutes");
  assert.equal(resize(b, 25).end_min, 1045);
  assert.equal(resize(b, 2).end_min, 1025, "at least five minutes");
  // something at 17:30 leaves 30 of the 45 minutes
  assert.equal(fitLength(b, { intel: INTEL, blocks: [b, blk("x", TODAY, 1050, 1110, "X")], now: NOW }), 30);
  assert.equal(fitLength(b, { intel: INTEL, blocks: [b, blk("x", TODAY, 1025, 1110, "X")], now: NOW }), null, "under ten minutes: no room");
});

test("routines make each day's block once, skip deleted days, and say what they are", () => {
  const r = { id: "r1", title: "Flashcards", days: repeatDays("weekdays", TODAY), start_min: 17 * 60, mins: 20, from: TODAY, skip: ["2026-12-02"] };
  const existing = withMeta([blk("a", TODAY, 1020, 1040, "Flashcards")], { a: { rule: "r1" } });
  const made = expandRoutine(r, existing, TODAY, "2026-12-06");
  assert.deepEqual(made.map((b) => b.day), ["2026-12-01", "2026-12-03", "2026-12-04"], "not today (already there), not the 2nd (skipped), not the weekend");
  assert.equal(made[0].m.rule, "r1");
  assert.deepEqual(expandRoutine(r, withMeta([...existing, ...made.map((b, i) => ({ ...b, id: `n${i}` }))], { a: { rule: "r1" }, n0: { rule: "r1" }, n1: { rule: "r1" }, n2: { rule: "r1" } }), TODAY, "2026-12-06"), [], "nothing twice");
  assert.equal(routineLine(r), "Weekdays at 17:00 for 20 min");
  assert.equal(routineLine({ ...r, days: repeatDays("weekly", "2026-12-03") }), "Thursdays at 17:00 for 20 min");
});

test("missed sessions: found without the ones let go, and moved into free time without overloading a day", () => {
  const list = withMeta([blk("m1", "2026-11-28", 600, 630, "Missed one"), blk("m2", "2026-11-29", 600, 645, "Missed two"), blk("ok", "2026-11-29", 700, 730, "Done", { done: true }), blk("lg", "2026-11-27", 600, 630, "Let go"), blk("t", TODAY, 1020, 1050, "Tonight")], { lg: { letgo: true } });
  const missed = missedOf(list, NOW);
  assert.deepEqual(missed.map((b) => b.id), ["m1", "m2"]);
  const r = recover(missed, { blocks: list, intel: INTEL, minutes: 60, now: NOW });
  assert.equal(r.moves.length, 2);
  assert.equal(r.moves[0].to.day, TODAY); assert.equal(r.moves[0].to.start_min, 1050, "after tonight's block");
  assert.equal(r.moves[1].to.day, "2026-12-01", "today would go past 75 minutes");
  const t = recover(missed, { blocks: list, intel: INTEL, minutes: 60, now: NOW, tomorrow: true });
  assert.equal(t.moves[0].to.day, "2026-12-01");
});

test("rest days have no study time, and nothing is planned on them", () => {
  const intel = { ...INTEL, rest: [3] };
  assert.deepEqual(windowsFor("2026-12-02", intel), []);
  assert.equal(windowsFor("2026-12-01", intel).length, 1);
  const r = regenerate({ blocks: [], items: [{ id: "x", title: "X", mins: 30 }, { id: "y", title: "Y", mins: 30 }, { id: "z", title: "Z", mins: 30 }], intel, minutes: 30, now: NOW, days: 4 });
  assert.equal(r.add.some((b) => b.day === "2026-12-02"), false);
});

test("regenerate: a preview that replaces only Gradify's unpinned blocks and plans around everything else", () => {
  const blocks = withMeta([blk("g1", "2026-12-01", 1020, 1050, "Old Gradify", { auto: true }), blk("g2", "2026-12-01", 1060, 1090, "Pinned Gradify", { auto: true }), blk("me", TODAY, 1020, 1050, "Mine"), blk("gd", "2026-12-02", 1020, 1050, "Done Gradify", { auto: true, done: true })], { g2: { pinned: true } });
  const items = [{ id: "i1", title: "Topic one", mins: 30, why: "Weakest topic" }, { id: "i2", title: "Topic two", mins: 30 }];
  const r = regenerate({ blocks, items, intel: INTEL, minutes: 60, now: NOW, days: 3 });
  assert.deepEqual(r.remove.map((b) => b.id), ["g1"]);
  assert.deepEqual(r.keep.map((b) => b.id).sort(), ["g2", "gd", "me"]);
  assert.equal(r.add.length, 2);
  assert.ok(r.add.every((b) => !(b.day === TODAY && b.start_min < 1050)), "planned around your own block");
  assert.ok(r.add.every((b) => b.auto && b.m));
  assert.equal(r.add[0].m.why, "Weakest topic");
  assert.match(diffLine(r), /new session.*1 of Gradify's replaced.*2 of yours kept/);
});

test("deadlines: nearest first, with the study planned before them; revision spaced before one", () => {
  const blocks = withMeta([blk("d1", "2026-12-09", 0, 1440, "Chemistry coursework", { cal: "deadline" }), blk("e1", "2026-12-04", 0, 1440, "Biology mock", { cal: "ext-exam" }), blk("s", "2026-12-01", 1020, 1050, "Study")]);
  const dl = deadlinesAhead(blocks, { now: NOW, extra: [{ day: "2026-12-20", title: "Physics exam", kind: "exam" }] });
  assert.deepEqual(dl.map((x) => [x.title, x.daysLeft, x.planned]), [["Biology mock", 4, 30], ["Chemistry coursework", 9, 30], ["Physics exam", 20, 30]]);
  assert.equal(dl[0].kind, "exam");
  const prep = prepFor(dl[1], { blocks, intel: INTEL, minutes: 60, now: NOW, sessions: 3, mins: 30 });
  assert.equal(prep.length, 3);
  assert.ok(prep.every((b) => b.day < "2026-12-09" && b.m.prio === 1 && /Deadline on/.test(b.m.why)));
  assert.ok(new Set(prep.map((b) => b.day)).size === 3, "spaced out");
});

test("why a block is there, in one sentence", () => {
  assert.match(explain({ ...blk("a", TODAY, 0, 30, "A", { auto: true }), m: {} }), /Planned by Gradify/);
  assert.match(explain({ ...blk("a", TODAY, 0, 30, "A"), m: { prio: 1 } }), /priority/);
  assert.match(explain({ ...blk("a", TODAY, 0, 30, "A"), m: { rule: "r" } }, { routines: [{ id: "r", days: [1, 2, 3, 4, 5], start_min: 1020, mins: 20 }] }), /routine: weekdays at 17:00/);
  assert.match(explain({ ...blk("a", TODAY, 0, 30, "Busy", { cal: "external" }), m: {} }), /never moves it/);
  assert.equal(explain({ ...blk("a", TODAY, 0, 30, "A"), m: { why: "Because." } }), "Because.");
});

test("sync status: what's changed since the last export, and removed blocks sent as cancelled", () => {
  const blocks = [blk("a", TODAY, 1020, 1050, "A"), blk("b", "2026-12-01", 1020, 1050, "B"), blk("x", TODAY, 600, 660, "Busy", { cal: "external" })];
  assert.equal(syncStatus(blocks, null, TODAY).exported, false);
  const rec = exportRecord(blocks, TODAY, NOW);
  assert.deepEqual(Object.keys(rec.sig).sort(), ["a", "b"], "imported events aren't exported");
  assert.equal(syncStatus(blocks, rec, TODAY).upToDate, true);
  const later = [{ ...blocks[0], start_min: 1080, end_min: 1110 }, blk("c", "2026-12-02", 1020, 1050, "C")];
  const st = syncStatus(later, rec, TODAY);
  assert.deepEqual([st.added, st.changed, st.removed], [1, 1, ["b"]]);
  assert.deepEqual(syncStatus(later, rec, "2026-12-05").removed, [], "once its day has gone, a session isn't cancelled");
  const ics = toICS(later, { now: new Date(NOW), cancelled: st.removed });
  assert.match(ics, /UID:b@getgradify\.com[\s\S]*STATUS:CANCELLED/);
  assert.equal((ics.match(/UID:a@getgradify\.com/g) || []).length, 1, "one event per block: no duplicates");
  assert.match(ics, /SEQUENCE:\d+/);
});

test("quick add reads a day, a time and a length, and keeps the rest as the title", () => {
  const q = (s) => parseQuick(s, { findDate, now: NOW });
  assert.deepEqual(q("Biology flashcards tomorrow 5pm 30m"), { title: "Biology flashcards", day: "2026-12-01", start: 1020, mins: 30 });
  assert.deepEqual(q("past paper at 17:30 for 1.5 hours"), { title: "Past paper", day: null, start: 1050, mins: 90 });
  assert.deepEqual(q("chemistry reading on friday 45 min"), { title: "Chemistry reading", day: "2026-12-04", start: null, mins: 45 });
  assert.deepEqual(q("revise cells"), { title: "Revise cells", day: null, start: null, mins: null });
  assert.equal(q("Essay at 7").start, 19 * 60, "an evening hour, said briefly");
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
});

test("no day goes past its limit for one long session, and revision before a deadline ends the day before it", () => {
  const long = withMeta([blk("big", "2026-11-28", 600, 690, "A 90-minute session")]);
  const r = recover(missedOf(long, NOW), { blocks: long, intel: INTEL, minutes: 30, now: NOW });
  assert.equal(r.moves.length, 0); assert.equal(r.unplaced.length, 1, "too long for any day at 30 minutes: left for the learner");
  const dl = { day: "2026-12-20", title: "Physics exam", kind: "exam", daysLeft: 20 };
  const prep = prepFor(dl, { blocks: [], intel: { ...INTEL, weekend: INTEL.weekday }, minutes: 60, now: NOW, sessions: 4, mins: 30 });
  assert.equal(prep.length, 4);
  assert.equal(prep.at(-1).day, "2026-12-19", "the last session the day before");
  assert.equal(prep[0].day, TODAY);
  assert.equal(prepFor({ ...dl, daysLeft: 3, day: "2026-12-03" }, { blocks: [], intel: INTEL, minutes: 60, now: NOW, sessions: 1, mins: 30 })[0].day, "2026-12-02", "one session: the day before");
});

test("reschedule leaves pinned, priority and routine sessions where they are", async () => {
  const { reschedule } = await import("../kit/intel/schedule.js");
  const now = Date.parse("2026-03-04T20:00:00"), y = "2026-03-03";
  const mk = (id, m) => ({ id, day: y, start_min: 600, end_min: 630, title: id, auto: true, done: false, m });
  const r = reschedule({ blocks: [mk("a", {}), mk("p", { pinned: true }), mk("q", { prio: true }), mk("r", { rule: "x" })], minutes: 120, now });
  assert.deepEqual(r.missed.map((b) => b.id), ["a"]);
});

test("an exported session moved far ahead is still read, so it isn't cancelled", async () => {
  const { exportRange } = await import("../kit/intel/planner.js");
  const today = "2026-03-04", [lo, hi] = exportRange(today);
  const far = { id: "f", day: "2028-06-01", start_min: 600, end_min: 630, title: "Far", cal: "study", done: false };
  const exp = { at: "2026-03-01T00:00:00Z", sig: exportRecord([{ ...far, day: "2026-03-10" }], today).sig };
  const read = [far].filter((b) => b.day >= lo && b.day <= hi);
  assert.equal(lo, "2026-02-25");
  assert.deepEqual(syncStatus(read, exp, today).removed, []);
});

test("a routine isn't expanded again over an unlinked copy left by an interrupted load", () => {
  const r = { id: "r1", title: "Spanish", days: [1, 2, 3, 4, 5], start_min: 1020, mins: 30, from: "2026-03-02" };
  const all = expandRoutine(r, [], "2026-03-02", "2026-03-06");
  assert.equal(all.length, 5);
  // the metadata save failed and so did the clean-up: Tuesday's row is there, unlinked
  const orphan = { id: "x", day: "2026-03-03", start_min: 1020, end_min: 1050, title: "Spanish", cal: "study", m: {} };
  const again = expandRoutine(r, [orphan], "2026-03-02", "2026-03-06");
  assert.deepEqual(again.map((b) => b.day), ["2026-03-02", "2026-03-04", "2026-03-05", "2026-03-06"]);
  // something else at another time, or for a different length, doesn't count
  assert.equal(expandRoutine(r, [{ ...orphan, start_min: 600 }], "2026-03-02", "2026-03-06").length, 5);
  assert.equal(expandRoutine(r, [{ ...orphan, end_min: 1030 }], "2026-03-02", "2026-03-06").length, 5);
  // and the copy is found, to be linked back to the routine
  assert.deepEqual(orphansOf(r, [orphan, { ...orphan, id: "y", end_min: 1030 }], "2026-03-02", "2026-03-06").map((b) => b.id), ["x"]);
  // a session outside the routine's own dates is never claimed by it (stopping the routine would delete it)
  assert.deepEqual(orphansOf({ ...r, from: "2026-03-04" }, [orphan], "2026-03-02", "2026-03-06"), []);
  assert.deepEqual(orphansOf({ ...r, until: "2026-03-02" }, [orphan], "2026-03-02", "2026-03-06"), []);
});

test("the cloud store reads a whole plan, whatever the server caps a page at, even with rows removed mid-read", async () => {
  const { CloudStore } = await import("../kit/data/store.js");
  const make = (n) => Array.from({ length: n }, (_, i) => ({ id: `b${String(i).padStart(4, "0")}`, day: i < n / 2 ? "2026-12-01" : "2026-12-02" }));
  // a fake client: filters by day range and the keyset, sorts by (day, id), and caps each page
  const store = (rows, cap, onPage) => {
    const s = Object.create(CloudStore.prototype);
    s.db = { from: () => {
      const f = { lo: "", hi: "", after: null, n: Infinity };
      const q = { select() { return q; }, gte(_, v) { f.lo = v; return q; }, lte(_, v) { f.hi = v; return q; }, order() { return q; }, limit(n) { f.n = n; return q; },
        or(expr) { const [, d, id] = expr.match(/day\.gt\.([^,]+),and\(day\.eq\.[^,]+,id\.gt\.([^)]+)\)/); f.after = { d, id }; return q; },
        then(r) { onPage?.(); const page = rows.filter((x) => x.day >= f.lo && x.day <= f.hi && (!f.after || x.day > f.after.d || (x.day === f.after.d && x.id > f.after.id))).sort((x, y) => (x.day + x.id).localeCompare(y.day + y.id)).slice(0, Math.min(f.n, cap)); r({ data: page, error: null }); } };
      return q; } };
    return s;
  };
  assert.equal((await store(make(1234), 250).listBlocks("2026-01-01", "9999-12-31")).length, 1234);
  assert.equal((await store(make(1234), 1000).listBlocks("2026-01-01", "9999-12-31")).length, 1234);
  // a row already read is deleted on another device between pages: nothing after it is skipped
  const rows = make(501); let pages = 0;
  const got = await store(rows, 1000, () => { if (++pages === 2) rows.splice(0, 1); }).listBlocks("2026-01-01", "9999-12-31");
  assert.equal(got.length, 501);
  assert.ok(got.some((b) => b.id === "b0500"));
  assert.deepEqual(await store([], 250).listBlocks("2026-01-01", "9999-12-31"), []);
});

test("cloud export: a session past the first capped page isn't cancelled; a failed page downloads and records nothing", async () => {
  const { CloudStore } = await import("../kit/data/store.js");
  const today = "2026-12-01";
  const rows = Array.from({ length: 700 }, (_, i) => ({ id: `b${String(i).padStart(4, "0")}`, day: "2026-12-05", start_min: 600, end_min: 630, title: `S${i}`, cal: "study", done: false, auto: true }));
  const store = (failAt, onPage) => {
    let pages = 0; const s = Object.create(CloudStore.prototype);
    s.db = { from: () => {
      const f = { after: null, ids: null };
      const q = { select() { return q; }, gte() { return q; }, lte() { return q; }, order() { return q; }, limit() { return q; }, in(_, ids) { f.ids = ids; return q; }, eq(_, id) { f.ids = [id]; return q; },
        or(e) { const [, d, id] = e.match(/day\.gt\.([^,]+),and\(day\.eq\.[^,]+,id\.gt\.([^)]+)\)/); f.after = { d, id }; return q; },
        then(r) {
          if (f.ids) return r({ data: rows.filter((x) => f.ids.includes(x.id)), error: null });
          if (++pages === failAt) return r({ data: null, error: new Error("network") });
          onPage?.(pages);
          const sorted = [...rows].sort((x, y) => (x.day + x.id).localeCompare(y.day + y.id));
          r({ data: sorted.filter((x) => !f.after || x.day > f.after.d || (x.day === f.after.d && x.id > f.after.id)).slice(0, 250), error: null });
        } };
      return q; } };
    return s;
  };
  // a browser just enough for the download
  const files = [];
  globalThis.document = { createElement: () => ({ click() { files.push(this.href); } }) };
  const origURL = globalThis.URL.createObjectURL; globalThis.URL.createObjectURL = (b) => { files.push(b); return "blob:x"; }; globalThis.URL.revokeObjectURL = () => {};
  try {
    const { exportPlan } = await import("../kit/app/calendar-view.js");
    const prev = { at: "2026-11-30T00:00:00Z", sig: exportRecord(rows, today).sig };
    let saved = null; const saveIntel = async (p) => { saved = p; };
    const st = await exportPlan(store(0), { intel: { calExport: prev }, saveIntel, today });
    assert.deepEqual(st.removed, []);
    assert.ok(saved.calExport.sig.b0699, "the last session, on the third page, is still in the record");
    files.length = 0; saved = null;
    await assert.rejects(exportPlan(store(2), { intel: { calExport: prev }, saveIntel, today }));
    assert.equal(files.length, 0, "nothing downloaded");
    assert.equal(saved, null, "nothing recorded");
    // another device moves an unread session to a day before the cursor mid-read: the read misses it, but the export
    // looks it up by id before cancelling, so it stays
    const moved = rows.find((x) => x.id === "b0600");
    const st2 = await exportPlan(store(0, (n) => { if (n === 2) moved.day = "2026-12-02"; }), { intel: { calExport: prev }, saveIntel, today });
    assert.deepEqual(st2.removed, []);
    assert.ok(saved.calExport.sig.b0600, "the moved session is still in the record");
  } finally { delete globalThis.document; globalThis.URL.createObjectURL = origURL; }
});
