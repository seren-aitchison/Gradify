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
  const v = new Map([["2026-12-05", 2], ["2026-12-04", 1], ["2026-11-29", 1], ["2026-11-28", 1]]);
  const s = stripFor(v, "2026-12-05");
  assert.equal(s, 0b1000011, "today, yesterday and six days before; eight days before is off the strip");
  assert.deepEqual(stripDays(s, "2026-12-05").map((x) => x.on), [true, false, false, false, false, true, true]);
  assert.equal(stripDays(s, "2026-12-05")[6].d, "2026-12-05"); assert.equal(stripCount(s), 3);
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
  assert.ok(h.includes("2 of the last 7 days")); assert.ok(h.includes("Today"));
  const mine = cardHtml({ ...p, mine: true, kudos: 0 }, { now: NOW });
  assert.ok(mine.includes("You") && mine.includes("data-del") && !mine.includes("data-report") && !mine.includes("data-kudos"), "your own: delete, not kudos or report");
  assert.equal(dayWord("2026-12-04", NOW), "Yesterday");

  const pr = { user_id: "u1", name: "Ann", me: false, friends: true, following: true, clubs: ["reading"], story: { "2026-12-01": 4, "2026-12-02": 2 },
    habits: [{ tracker: "hours", habit: "Study hours", icon: "clock", hue: "indigo", days: 40, week: 3, verified: 5 }], posts: [p] };
  const ph = profileHtml(pr, { now: NOW });
  assert.ok(ph.includes("Friends") && ph.includes("2026 in dots") && ph.includes("40 days this year") && ph.includes("Reading"));
  assert.equal((ph.match(/class="l4"/g) || []).length, 1); assert.equal((ph.match(/class="l2"/g) || []).length, 1);
  assert.ok(profileHtml({ ...pr, story: null }, { now: NOW }).includes("Their story isn't shared with you."));
  assert.ok(profileHtml(null).includes("isn't available"));
});
