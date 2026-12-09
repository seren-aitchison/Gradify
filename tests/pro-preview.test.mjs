// What Pro would do with a learner's own pack (kit/app/pro-preview.js): shown at the moment of value, honest dates
// from their cards and exam, a 7-day reverse trial with no card, an exam-season line with no fake urgency.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { TRIAL, packPlan, packExam, packOffer, examSeason, trialLine, packPreviewHtml, examSeasonHtml, daysUntil } from "../kit/app/pro-preview.js";

const NOW = new Date("2027-02-01T09:00:00Z");
const deps = { icon: () => "", esc: (s) => String(s).replace(/[&<>"]/g, ""), price: "£10/month" };
const base = { onSale: true, enforced: true, plan: "free", cloud: true, cards: 24, now: NOW.getTime() };

test("pack plan: real dates from this pack, finishing a week before the exam when it can", () => {
  const p = packPlan(24, { examDate: "2027-03-01", minutes: 25, today: NOW });
  assert.equal(p.examIn, 28);
  assert.ok(p.fits && p.learnDays + 7 <= 28);
  assert.equal(p.first.length, 3);
  assert.equal(p.first[0], "Mon 1 Feb", "the first session is today");
  assert.ok(p.sessions >= p.learnDays);
  const tight = packPlan(200, { examDate: "2027-02-05", minutes: 10, today: NOW });
  assert.equal(tight.fits, false, "says when it can't all fit, rather than pretending");
  const none = packPlan(10, { today: NOW });
  assert.equal(none.examIn, null); assert.equal(none.learnDays, 2, "8 new cards a day at 25 minutes");
  assert.equal(daysUntil("2027-02-02", NOW), 1);
});

test("timed test: up to 20 questions, at least 5 minutes", () => {
  assert.deepEqual(packExam(40), { questions: 20, minutes: 15 });
  assert.deepEqual(packExam(4), { questions: 4, minutes: 5 });
});

test("the pack prompt: Free learners only, at 3+ cards, the trial once, rested a week after Not now", () => {
  assert.equal(packOffer(base), "trial");
  assert.equal(packOffer({ ...base, trialUsed: true }), "buy");
  assert.equal(packOffer({ ...base, plan: "plus" }), null);
  assert.equal(packOffer({ ...base, onSale: false }), null);
  assert.equal(packOffer({ ...base, enforced: false }), null);
  assert.equal(packOffer({ ...base, cloud: false }), null, "needs an account: the trial lives on the server");
  assert.equal(packOffer({ ...base, cards: 2 }), null);
  assert.equal(packOffer({ ...base, restedAt: NOW.getTime() - 6 * 864e5 }), null);
  assert.equal(packOffer({ ...base, restedAt: NOW.getTime() - 8 * 864e5 }), "trial");
});

test("the pack prompt says what Pro does with this pack, the trial terms and that Free stays", () => {
  const html = packPreviewHtml({ n: 24, title: "Cell biology", offer: "trial", first: true, plan: packPlan(24, { examDate: "2027-03-01", today: NOW }), exam: packExam(24) }, deps);
  assert.match(html, /You've built your first checked pack/);
  assert.match(html, /Smart Plan dates/); assert.match(html, /Readiness/); assert.match(html, /A timed test/);
  assert.match(html, /Mon 1 Feb/, "real dates");
  assert.match(html, /Cell biology/);
  assert.match(html, new RegExp(`${TRIAL} days of Pro free\\. No card, and it goes back to Free on its own`));
  assert.match(html, /The free plan stays/);
  assert.match(html, /Not now/);
  assert.doesNotMatch(html, /\d+% ready|readiness (score )?of \d/i, "no invented readiness number");
  assert.doesNotMatch(html, /streak|hurry|only \d+ left|last chance|don't lose/i, "no loss framing or fake urgency");
  assert.match(packPreviewHtml({ n: 24, title: "x", offer: "buy", first: false, plan: packPlan(24, { today: NOW }), exam: packExam(24) }, deps), /£10\/month, cancel any time/);
});

test("exam season: 1 day to 6 weeks out, on Free, calm and specific", () => {
  const at = (d) => examSeason({ ...base, examDate: d });
  assert.equal(at("2027-04-01"), null, "more than 6 weeks away");
  assert.equal(at("2027-02-01"), null, "today: too late to be useful");
  assert.equal(at("2027-01-20"), null, "past");
  const e = at("2027-03-15");
  assert.equal(e.title, "Your exam is in 6 weeks");
  assert.equal(e.dateLine, "The exam date in your profile is Monday 15 March.", "tied to the learner's own exam date");
  assert.match(examSeasonHtml(e, deps), /The exam date in your profile is Monday 15 March\./);
  assert.match(e.line, /timed mocks and a readiness forecast/);
  assert.equal(at("2027-02-04").title, "Your exam is in 3 days");
  assert.equal(examSeason({ ...base, examDate: "2027-03-01", plan: "plus" }), null);
  assert.equal(examSeason({ ...base, examDate: "2027-03-01", restedAt: NOW.getTime() - 864e5 }), null);
  const html = examSeasonHtml(e, deps);
  assert.doesNotMatch(html, /hurry|only \d+ left|last chance|don't lose|ends (tonight|soon)/i);
});

test("trial line: days left, rounding up, and that nothing needs cancelling", () => {
  assert.equal(trialLine(null), null);
  assert.equal(trialLine("2027-01-31T00:00:00Z", NOW.getTime()), null, "ended");
  assert.match(trialLine("2027-02-06T09:00:00Z", NOW.getTime()).line, /^Pro trial: 5 days left\. .*nothing to cancel/);
  assert.match(trialLine("2027-02-01T20:00:00Z", NOW.getTime()).line, /ends tomorrow/);
});

test("the app wires it: the deck and Today, with the reverse trial from the server and the funnel event", () => {
  const main = readFileSync(new URL("../kit/app/main.js", import.meta.url), "utf8"), pp = readFileSync(new URL("../kit/app/pro-preview.js", import.meta.url), "utf8");
  assert.match(main, /deckUpgradeHtml\(cards\.length, doc\.title, docs\.length\)/);
  assert.match(main, /examSeasonCardHtml\(\)/); assert.match(main, /trialBannerHtml\(\)/);
  assert.match(pp, /rpc\("start_trial"\)/, "the server decides whether the trial is earned");
  assert.match(pp, /gradifyConsent\?\.event\(name/, "events only with consent");
  assert.match(pp, /ev\("pro_trial_started"/);
  const css = readFileSync(new URL("../kit/app/app.css", import.meta.url), "utf8");
  assert.match(css, /\.pp-btn \{ min-height: 44px; padding: 0 18px; font-size: 15px; border-radius: 12px; \}/);
});
