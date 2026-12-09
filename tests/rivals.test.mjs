// The together helpers: open sessions in UK time, duel scoring, the hall of fame, the shelf and partners (kit/game/rivals.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { OPEN_SESSIONS, ukTime, nextSession, sessionAt, duelScore, duelLine, duelHtml, hallHtml, shelfHtml, partnersHtml, canRipple } from "../kit/game/rivals.js";

test("open sessions follow UK time through the clock change", () => {
  assert.equal(new Date(ukTime(2026, 1, 11, 10)).toISOString(), "2026-01-11T10:00:00.000Z");   // GMT
  assert.equal(new Date(ukTime(2026, 7, 12, 10)).toISOString(), "2026-07-12T09:00:00.000Z");   // BST
  // a Saturday in December: study's is tomorrow (Sunday 10 to 12), creative's is today at 3pm
  const sat = Date.parse("2026-12-12T11:00:00Z");
  const st = nextSession("study", sat), cr = nextSession("creative", sat);
  assert.equal(new Date(st.from).toISOString(), "2026-12-13T10:00:00.000Z");
  assert.equal(st.live, false); assert.equal(st.soon, true);
  assert.equal(new Date(cr.from).toISOString(), "2026-12-12T15:00:00.000Z");
  assert.equal(nextSession("creative", Date.parse("2026-12-12T16:00:00Z")).live, true);
  assert.equal(sessionAt(["study", "creative"], Date.parse("2026-12-12T16:30:00Z")).club, "creative");
  assert.equal(sessionAt(["study"], Date.parse("2026-12-12T16:30:00Z")), null);
  // once it's over, the next one is a week on
  assert.equal(new Date(nextSession("creative", Date.parse("2026-12-12T17:00:00Z")).from).toISOString(), "2026-12-19T15:00:00.000Z");
  assert.equal(nextSession("nope"), null);
  assert.equal(Object.keys(OPEN_SESSIONS).length, 6);
});

test("a duel scores every day each of you did, so both can score on the same day", () => {
  const now = new Date("2026-12-10T18:00:00").getTime();
  const s = duelScore({ starts: "2026-12-07", mine_days: ["2026-12-07", "2026-12-08", "2026-12-10"], their_days: ["2026-12-07", "2026-12-09"] }, now);
  assert.equal(s.mine, 3); assert.equal(s.theirs, 2); assert.equal(s.both, 1);
  assert.equal(s.played, 4); assert.equal(s.left, 3); assert.equal(s.status, "on"); assert.equal(s.lead, "me");
  assert.equal(duelLine(s, "Ben"), "Together: 5 of 14 · 3 days left, 1 day side by side"); assert.doesNotMatch(duelLine(s, "Ben"), /lead|won|–/);
  const done = duelScore({ starts: "2026-12-01", mine_days: ["2026-12-01"], their_days: ["2026-12-01"] }, now);
  assert.equal(done.status, "done"); assert.equal(duelLine(done, "Ben"), "Together: 2 of 14, 1 day side by side. Nice week, you two.");
  assert.equal(duelScore({ starts: "2026-12-11" }, now).status, "upcoming");
  const html = duelHtml({ id: 4, status: "pending", habit: "<b>Read</b>", other_name: "Ben", i_challenged: false }, now);
  assert.match(html, /data-ok="1"/); assert.doesNotMatch(html, /<b>Read<\/b>/);
});

test("the hall of fame names known firsts and escapes nothing it shouldn't", () => {
  assert.equal(hallHtml([]), "");
  const h = hallHtml([{ kind: "days_100", value: 100, week: "2026-11-02" }, { kind: "run_50", value: 4, week: "2026-11-30" }, { kind: "made_up", value: 1 }]);
  assert.match(h, /100 days in one week/); assert.match(h, /4 weeks running/); assert.doesNotMatch(h, /made_up/);
});

test("the shelf is only for reading and study, and shows peers on the same title", () => {
  assert.equal(shelfHtml("fitness"), "");
  const h = shelfHtml("reading", { mine: { title: "Dune", progress: 40 }, peers: [{ display_name: "Ann", progress: 70, me: false }, { display_name: "Me", progress: 40, me: true }] });
  assert.match(h, /Dune/); assert.match(h, /Ann/); assert.match(h, /width:70%/); assert.doesNotMatch(h, />Me</);
  assert.match(shelfHtml("study"), /What are you studying right now\?/); assert.match(shelfHtml("reading"), /What are you reading right now\?/);
  assert.doesNotMatch(h, /search\?q=Dune/, "a book on the reading shelf isn't a study topic");
});

test("ripples open in the evening, only to mutual partners", () => {
  assert.equal(canRipple(new Date("2026-12-10T16:59:00").getTime()), false);
  assert.equal(canRipple(new Date("2026-12-10T17:00:00").getTime()), true);
  const h = partnersHtml([{ user_id: "a", display_name: "Ann", mutual: true, can_ping: true }, { user_id: "b", display_name: "Ben", mutual: false, can_ping: false }], { now: new Date("2026-12-10T19:00:00").getTime() });
  assert.equal((h.match(/data-ripple=/g) || []).length, 1);
  assert.match(h, /Waiting for them to pick you too/);
  assert.match(partnersHtml([1, 2, 3].map((i) => ({ user_id: `${i}`, display_name: `P${i}`, mutual: true, can_ping: true }))), /^(?![\s\S]*data-partner-add)/);
});
