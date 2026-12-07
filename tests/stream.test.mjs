// The dots stream's pure parts (kit/game/stream.js): what can be shared, which club a habit posts to, the 7-day strip,
// the post a check-in makes, and the cards and profiles drawn from the server's answers.
import { test } from "node:test";
import assert from "node:assert/strict";

const NOW = new Date(2026, 11, 5, 15).getTime();   // Saturday 5 Dec 2026

test("stream: private trackers are never shareable; clubs come from the habit", async () => {
  const { shareable, clubFor, audienceName } = await import("../kit/game/stream.js");
  const { TRACKERS, customTracker } = await import("../kit/game/dots.js");
  for (const id of ["mood", "cry", "period"]) assert.equal(shareable(TRACKERS[id]), false, id);
  assert.equal(shareable(TRACKERS.workout), true); assert.equal(shareable({ id: "x", sensitive: true }), false);
  assert.equal(clubFor(TRACKERS.hours), "study"); assert.equal(clubFor(TRACKERS.water), "wellness"); assert.equal(clubFor(TRACKERS.workout), "fitness");
  assert.equal(clubFor(customTracker({ id: "c:1", name: "Read 20 pages" })), "reading");
  assert.equal(clubFor(customTracker({ id: "c:2", name: "Guitar practice" })), "creative");
  assert.equal(clubFor(customTracker({ id: "c:3", name: "LeetCode" })), "coding");
  assert.equal(clubFor(customTracker({ id: "c:4", name: "Call grandma" })), null, "no guess when nothing fits");
  assert.equal(audienceName(""), "Just me"); assert.equal(audienceName("friends"), "Friends");
});

test("stream: the 7-day strip and the post a check-in makes", async () => {
  const { stripFor, stripDays, stripCount, postFor } = await import("../kit/game/stream.js");
  const { TRACKERS } = await import("../kit/game/dots.js");
  const v = new Map([["2026-12-05", 2], ["2026-12-04", 1], ["2026-11-29", 1], ["2026-11-22", 1], ["2026-11-21", 1]]);
  const s = stripFor(v, "2026-12-05");
  assert.equal(s, 0b10000001000011, "today, yesterday, six and thirteen days before; fourteen days before is off the strip");
  assert.equal(stripDays(s, "2026-12-05").length, 14); assert.equal(stripDays(s, "2026-12-05")[13].d, "2026-12-05");
  assert.deepEqual(stripDays(s, "2026-12-05").map((x) => x.on).slice(-7), [true, false, false, false, false, true, true]);
  assert.equal(stripCount(s), 4); assert.equal(stripCount(0b1000011, 7), 3, "an older 7-day strip still counts");
  assert.equal(stripFor(new Map(), "2026-12-05"), 1, "a post always marks its own day");
  const p = postFor(TRACKERS.hours, "2026-12-05", { values: v, label: "2h", caption: "  Mock tomorrow  ", lesson: false });
  assert.deepEqual({ ...p, strip: undefined }, { tracker: "hours", habit: "Study hours", icon: "clock", hue: "indigo", club: "study", day: "2026-12-05", label: "2h", caption: "Mock tomorrow", strip: undefined, proof: "tap" });
  assert.equal(postFor(TRACKERS.lessons, "2026-12-05", { lesson: true }).proof, "lesson");
  assert.equal(postFor(TRACKERS.water, "2026-12-05", { caption: "x".repeat(300) }).caption.length, 140);
});

test("stream: a card and a profile are escaped and say only what they're given", async () => {
  const { cardHtml, profileHtml, dayWord } = await import("../kit/game/stream.js");
  const p = { id: 7, user_id: "u1", name: "<b>Ann</b>", tracker: "hours", habit: "Study hours", icon: "clock", hue: "indigo", day: "2026-12-05", label: "2h", caption: "<script>x</script>", strip: 3, verified: true, kudos: 2, kudoed: false, mine: false };
  const h = cardHtml(p, { now: NOW });
  assert.ok(!h.includes("<script>") && h.includes("&lt;script&gt;") && h.includes("&lt;b&gt;Ann"), "escaped");
  assert.ok(h.includes("Verified") && h.includes('data-kudos="7"') && h.includes('aria-pressed="false"') && h.includes("<b>2</b>"));
  assert.ok(h.includes("2 of the last 14 days")); assert.ok(h.includes("Today"));
  assert.ok(h.includes('data-track="hours"') && h.includes('data-th="Study hours"'), "someone else's post: Track this");
  const mine = cardHtml({ ...p, mine: true, kudos: 0 }, { now: NOW });
  assert.ok(mine.includes("You") && mine.includes("data-del") && !mine.includes("data-report") && !mine.includes("data-kudos") && !mine.includes("data-track"), "your own: delete, not kudos, report or track");
  assert.equal(dayWord("2026-12-04", NOW), "Yesterday");

  const pr = { user_id: "u1", name: "Ann", me: false, friends: true, following: true, clubs: ["reading"], story: { "2026-12-01": 4, "2026-12-02": 2 },
    habits: [{ tracker: "hours", habit: "Study hours", icon: "clock", hue: "indigo", days: 40, week: 3, verified: 5 }], posts: [p] };
  const ph = profileHtml(pr, { now: NOW });
  assert.ok(ph.includes("Friends") && ph.includes("2026 in dots") && ph.includes("40 days this year") && ph.includes("Reading"));
  assert.equal((ph.match(/class="l4"/g) || []).length, 1); assert.equal((ph.match(/class="l2"/g) || []).length, 1);
  assert.ok(profileHtml({ ...pr, story: null }, { now: NOW }).includes("Their story isn't shared with you."));
  assert.ok(profileHtml(null).includes("isn't available"));
});

test("stream: Track this adopts a habit onto your own board, never a private one", async () => {
  const { adoptHabit } = await import("../kit/game/stream.js");
  const D = { pinned: ["hours"], custom: [{ id: "c:old", name: "Read 20 pages", icon: "book", hue: "emerald", mode: "yesno" }] };
  const w = adoptHabit(D, { tracker: "workout" });
  assert.equal(w.added, true); assert.deepEqual(w.D.pinned, ["hours", "workout"]); assert.equal(D.pinned.length, 1, "the original isn't changed");
  assert.equal(adoptHabit(D, { tracker: "hours" }).added, false, "already there");
  assert.equal(adoptHabit(D, { tracker: "period" }).id, null, "a private tracker is never adopted");
  const same = adoptHabit(D, { tracker: "c:theirs", habit: "read 20 PAGES" });
  assert.equal(same.id, "c:old"); assert.deepEqual(same.D.pinned, ["hours", "c:old"], "your own by that name, pinned");
  const fresh = adoptHabit(D, { tracker: "c:x", habit: "Guitar practice", icon: "music", hue: "rose" }, { now: 1e12 });
  assert.equal(fresh.added, true); assert.deepEqual(fresh.D.custom.at(-1), { id: `c:${(1e12).toString(36)}`, name: "Guitar practice", icon: "music", hue: "rose", mode: "yesno" });
  assert.equal(adoptHabit(D, { tracker: "c:y", habit: "Odd", icon: "<svg>", hue: "neon" }).D.custom.at(-1).icon, "check", "unknown icons and colours fall back");
});

test("the board's game in words: titles by club, the ghost pace, the life shape", async () => {
  const { levelTitle, ghostPace, ghostLine, lifeShape } = await import("../kit/game/stream.js");
  assert.equal(levelTitle(1, "reading").title, "Page-turner");
  assert.deepEqual(levelTitle(6, "reading"), { title: "Bibliophile", tier: 3, next: "Librarian", nextAt: 8 });
  assert.equal(levelTitle(13, "fitness").next, null);
  assert.equal(levelTitle(4, "nope").title, "Regular", "no club: the plain titles");
  const now = new Date(2026, 11, 6, 12).getTime(), v = new Map();
  for (let d = 1; d <= 6; d++) v.set(`2026-11-0${d}`, 1);
  for (let d = 1; d <= 4; d++) v.set(`2026-12-0${d}`, 1);
  v.set("2026-11-20", 1);   // after the date: not part of the race
  const g = ghostPace(v, now);
  assert.deepEqual({ mine: g.mine, ghost: g.ghost, diff: g.diff, month: g.month }, { mine: 4, ghost: 6, diff: -2, month: "November" });
  assert.equal(ghostLine(g), "2 dots behind your November pace");
  assert.equal(ghostPace(v, new Date(2026, 11, 2, 12).getTime()), null, "too early in the month");
  assert.equal(ghostPace(new Map(), now), null);
  assert.equal(ghostLine({ diff: 1, month: "May" }), "1 dot ahead of your May pace");
  const jan = new Map([["2025-12-01", 1], ["2026-01-02", 1]]);
  assert.equal(ghostPace(jan, new Date(2026, 0, 5, 12).getTime()).month, "December", "January races last December");
  const shape = lifeShape([{ tracker: { id: "workout", name: "Workout" }, values: v }, { tracker: { id: "c:1", name: "Guitar" }, values: new Map([["2026-12-05", 1]]) },
    { tracker: { id: "mood", name: "Mood", sensitive: true }, values: v }], { now });
  const by = Object.fromEntries(shape.map((r) => [r.slug, r.days]));
  assert.equal(by.fitness, 11); assert.equal(by.creative, 1); assert.equal(by.wellness, 0, "private trackers never count");
});

test("studying now: you first, friends after, names escaped, nothing when no one is", async () => {
  const { liveHtml } = await import("../kit/game/stream.js");
  assert.equal(liveHtml([]), "");
  const now = new Date(2026, 11, 6, 15).getTime(), at = new Date(now - 12 * 60000).toISOString();
  const h = liveHtml([{ user_id: "b", display_name: "<Ben>", what: "Vectors", started_at: at }, { user_id: "a", display_name: "Ann", what: "", started_at: at, me: true }], { now });
  assert.ok(h.includes("1 friend") && h.includes("&lt;Ben&gt;") && !h.includes("<Ben>"));
  assert.ok(h.indexOf("You") < h.indexOf("&lt;Ben&gt;"), "you first");
  assert.ok(h.includes('<a class="st-topic" href="#/search?q=Vectors"') && h.includes("Vectors</a> · 12 min"), "a friend's topic links into search");
});

test("studying now: the everyone count shows from five up, as a number only", async () => {
  const { liveHtml } = await import("../kit/game/stream.js");
  assert.equal(liveHtml([], { total: 4 }), "");
  assert.match(liveHtml([], { total: 1234 }), /1,234 studying on Gradify right now/);
  const at = new Date().toISOString();
  assert.ok(!liveHtml([{ user_id: "a", display_name: "Ann", started_at: at, me: true }], { total: 3 }).includes("studying on Gradify"));
  assert.ok(liveHtml([{ user_id: "a", display_name: "Ann", started_at: at, me: true }], { total: 12 }).includes("12 studying on Gradify"));
});

test("club blocks: six-week seasons and four-week mosaics from the year's first Monday", async () => {
  const { blockOf, seasonHtml, mosaicOf, emblemArt } = await import("../kit/game/stream.js");
  const s = blockOf(new Date(2026, 11, 7, 12).getTime(), 6);
  assert.equal(s.mondays.length, 6); assert.ok(s.mondays.includes("2026-12-07")); assert.equal(s.mondays.indexOf("2026-12-07") + 1, s.week);
  assert.equal(blockOf(new Date(2026, 0, 1, 12).getTime(), 6).index, 1);
  const weeks = [{ week: "2026-12-07", days: 30, members: 5 }, { week: "2026-11-30", days: 25, members: 6 }];
  assert.match(seasonHtml(weeks, { now: new Date(2026, 11, 7, 12).getTime() }), /Season \d+/);
  const m = mosaicOf(weeks, { now: new Date(2026, 11, 7, 12).getTime(), club: "study" });
  assert.equal(m.tiles.length, 100); assert.equal(m.target, 120); assert.equal(m.tiles.filter((t) => t.shown).length, m.shown);
  assert.ok(m.shown > 0 && m.shown <= 100);
  for (const n of ["snowflake", "heart", "leaf", "sun", "star", "wave", "mountain", "book", "flame", "apple", "pumpkin", "moon", "tree"]) { const a = emblemArt(n); assert.equal(a.length, 100); const on = [...a].filter((c) => c === "#").length; assert.ok(on > 12 && on < 85, `${n}: ${on}`); }
});

test("the Pacer: its days so far this week, slotted into the board after anyone level with it", async () => {
  const { pacerDays, withPacer } = await import("../kit/game/stream.js");
  const wed = new Date(2026, 11, 9, 12).getTime(), sun = new Date(2026, 11, 13, 12).getTime();
  assert.equal(pacerDays(5, wed), 2); assert.equal(pacerDays(5, sun), 5); assert.equal(pacerDays(7, wed), 3);
  const b = withPacer([{ id: 1, days_week: 3 }, { id: 2, days_week: 2 }, { id: 3, days_week: 1 }], 5, wed);
  assert.deepEqual(b.map((r) => r.pacer ? "P" : r.id), [1, 2, "P", 3]);
  assert.equal(withPacer([{ id: 1, days_week: 3 }], 0, wed).length, 1, "no pacer");
});

test("hybrid titles: both sides kept up; the closest one next", async () => {
  const { hybridBadges } = await import("../kit/game/stream.js");
  const r = hybridBadges({ study: 12, fitness: 9, coding: 3 });
  assert.deepEqual(r.got.map((x) => x.name), ["Scholar-Athlete"]);
  assert.equal(r.next.name, "Builder-Scholar"); assert.equal(r.next.need, 5);
  assert.deepEqual(hybridBadges({}).got, []); assert.equal(hybridBadges({}).next, null);
});

test("stream flow: topic links into search, haptics stay quiet without a device", async () => {
  const { topicHref, haptic, HAPTICS } = await import("../kit/game/stream.js");
  assert.equal(topicHref("Vectors"), "#/search?q=Vectors");
  assert.equal(topicHref("  Organic   chemistry "), "#/search?q=Organic%20chemistry");
  assert.equal(topicHref("x"), ""); assert.equal(topicHref(""), "");
  assert.equal(haptic("light"), false); assert.deepEqual(HAPTICS.success, [10, 40, 14]);
  const { shelfHtml, sessionHtml } = await import("../kit/game/rivals.js");
  assert.match(shelfHtml("study", {}), /What are you studying right now\?/);
  assert.match(shelfHtml("study", { mine: { title: "Vectors", progress: 40 } }), /href="#\/search\?q=Vectors"/);
  const now = Date.now(), live = sessionHtml({ name: "Deep Work", from: now - 6e5, to: now + 36e5, live: true }, { now });
  assert.match(live, /journey\.html#focus=1/); assert.doesNotMatch(sessionHtml({ name: "Deep Work", from: now - 6e5, to: now + 36e5, live: true }, { now, me: true }), /focus=1/);
});

test("craft: shelf titles put it on yours, with a study link on Study only; a session's Focus carries its club", async () => {
  const { shelfHtml, sessionHtml } = await import("../kit/game/rivals.js");
  const st = shelfHtml("study", { titles: [{ title: "Vectors", kind: "topic", readers: 3 }] });
  assert.match(st, /data-shelfpick="Vectors"/); assert.match(st, /3 on it/); assert.match(st, /class="st-tsearch" href="#\/search\?q=Vectors"/);
  assert.doesNotMatch(shelfHtml("reading", { titles: [{ title: "Dune", kind: "book", readers: 2 }] }), /st-tsearch/);
  const now = Date.now(), to = now + 36e5, h = sessionHtml({ name: "Deep Work", from: now - 6e5, to, live: true }, { now, club: "study" });
  assert.ok(h.includes(`#focus=1&amp;club=study&amp;until=${to}`) || h.includes(`#focus=1&club=study&until=${to}`));
});

test("hand: your club title shows as on (tap again to take it off), search is its own target; friends on your topic say so", async () => {
  const { shelfHtml } = await import("../kit/game/rivals.js");
  const { liveHtml } = await import("../kit/game/stream.js");
  const titles = [{ title: "Vectors", kind: "topic", readers: 4 }, { title: "Organic chemistry", kind: "topic", readers: 2 }];
  const st = shelfHtml("study", { mine: { title: "vectors", kind: "topic", progress: 10 }, titles });
  assert.match(st, /class="st-tchip on"><button type="button" class="st-tadd" data-shelfpick="Vectors"[^>]*aria-pressed="true"/);
  assert.match(st, /data-shelfpick="Organic chemistry"[^>]*aria-pressed="false"/);
  assert.match(st, /aria-label="Search Vectors in Gradify"/);
  const at = new Date(Date.now() - 6e5).toISOString(), rows = [{ user_id: "b", display_name: "Ben", what: "Vectors ", started_at: at }, { user_id: "c", display_name: "Cy", what: "Poetry", started_at: at }];
  const h = liveHtml(rows, { topics: new Set(["vectors"]) });
  assert.equal((h.match(/st-same/g) || []).length, 1);
  assert.doesNotMatch(liveHtml(rows), /st-same/);
});

test("hand 2: the stream keeps taps made offline, carries a topic into search and Focus, and has an exam-crunch board", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(new URL("../kit/app/stream.js", import.meta.url), "utf8");
  assert.match(src, /gradify\.stream\.queue/); assert.match(src, /addEventListener\("online"/);
  assert.match(src, /gradify\.back/); assert.match(src, /gradify\.topic/); assert.match(src, /data-crunch/);
  const dv = fs.readFileSync(new URL("../kit/game/dots-view.js", import.meta.url), "utf8");
  assert.match(dv, /Done for today\./); assert.match(dv, /Pick back up/); assert.match(dv, /gradify\.topic/);
  const main = fs.readFileSync(new URL("../kit/app/main.js", import.meta.url), "utf8");
  assert.match(main, /back-chip/);
});

test("reach: effort shading with rest days, one-tap repeats, the board filter remembered", async () => {
  const fs = await import("node:fs");
  const dv = fs.readFileSync(new URL("../kit/game/dots-view.js", import.meta.url), "utf8");
  assert.match(dv, /data-shade="effort"/); assert.match(dv, /" rest"/); assert.match(dv, /data-frep/); assert.match(dv, /data-samecap/); assert.match(dv, /D\.flast = /);
  const st = fs.readFileSync(new URL("../kit/app/stream.js", import.meta.url), "utf8");
  assert.match(st, /gradify\.stream\.verified/);
  const css = fs.readFileSync(new URL("../kit/styles/stream.css", import.meta.url), "utf8");
  assert.match(css, /@media \(pointer: coarse\)/);
});
