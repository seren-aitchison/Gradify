// The one-thing welcome (kit/app/welcome.js): one decision per screen, a first win before the account, every answer
// changes something real, the learner's own words never reach Analytics, and claims never outrun coverage.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { STEPS, WHEN, ONE_PICKS, FOCUS_MAX, matchCourse, coursesFor, claimFor, recallFor, cleanAnswers, studySetup, profilePatch, answerEvent, RECALL } from "../kit/app/welcome.js";
import { COURSES } from "../kit/curriculum/coverage.js";

const cat = JSON.parse(readFileSync(new URL("../kit/api/v1/catalogue.json", import.meta.url))).courses;
const syllabus = (slug) => JSON.parse(readFileSync(new URL(`../kit/api/v1/courses/${slug}.json`, import.meta.url)));

test("welcome: one thing, a date, a first card, and the account only after the win; no tour, no quiz", () => {
  assert.deepEqual(STEPS, ["one", "when", "first", "account"]);
  assert.ok(STEPS.indexOf("first") < STEPS.indexOf("account"), "the win comes before any account");
  for (const s of ["prefs", "level", "easier", "preview"]) assert.ok(!STEPS.includes(s), `${s}: no preference quiz or tour`);
  assert.deepEqual(WHEN.map((w) => w[0]), ["date", "week", "none"]);
  for (const slug of ONE_PICKS) assert.ok(cat.some((c) => c.slug === slug), `${slug} is a real course`);
  const view = readFileSync(new URL("../kit/app/welcome-view.js", import.meta.url), "utf8");
  assert.match(view, /What's the one thing you want to make progress on this week\?/);
  assert.match(view, /Today's 10-second win/);
  assert.doesNotMatch(view, /streak/i, "no streak in the first win");
  assert.doesNotMatch(view, /Explore Pro|wel-pro/, "Pro is offered after a pack, not during the welcome");
});

test("welcome: the learner's own words name a course when they can, and are cleaned and capped", () => {
  const slug = (t) => matchCourse(t, cat)?.slug || null;
  assert.equal(slug("Biology Paper 1"), "biology");
  assert.equal(slug("my maths mock on friday"), "maths");
  assert.equal(slug("Computer science NEA"), "computing");
  assert.equal(slug("english lit essay"), "literature");
  assert.equal(slug("biologyish"), null, "whole words only");
  assert.equal(slug("get fit"), null);
  assert.equal(slug(""), null);
  const a = cleanAnswers({ focus: "  <b>Biology</b>   paper 1 " + "x".repeat(200), when: "someday" });
  assert.ok(a.focus.length <= FOCUS_MAX && !/[<>]/.test(a.focus) && a.focus.startsWith("bBiology/b paper 1"));
  assert.equal(a.when, null);
  assert.equal(cleanAnswers({ when: "week" }).when, "week");
});

test("welcome: every subject offered is a real course, and no claim is stronger than coverage.js", () => {
  for (const level of ["gcse", "a-level", "university", "other"]) {
    const list = coursesFor(level, cat);
    assert.ok(list.length >= 5, level);
    for (const c of list) {
      assert.ok(cat.some((x) => x.slug === c.slug));
      const recorded = (COURSES[c.slug]?.serves || []).map((x) => x.status);
      if (c.claim.status !== "gradify") assert.ok(recorded.includes(c.claim.status), `${c.slug} ${level}`);
      assert.doesNotMatch(c.claim.text, /\b(AQA|Edexcel|OCR|WJEC|covers)\b/);
    }
  }
  assert.equal(claimFor("biology", "gcse").status, "gradify");
  assert.equal(claimFor("maths", "gcse").status, "aligned");
  assert.match(claimFor("maths", "gcse").text, /check your own specification/);
});

test("welcome: each recall question points at a real lesson in its course", () => {
  for (const [slug, [lesson]] of Object.entries(RECALL)) {
    const ids = syllabus(slug).units.flatMap((u) => u.lessons.map((l) => l.id));
    assert.ok(ids.includes(lesson), `${slug} ${lesson}`);
    const c = cat.find((x) => x.slug === slug);
    assert.equal(recallFor(c).href, `${c.page}#/lesson/${lesson}`);
  }
  assert.match(recallFor(null).q, /rereading or testing/);
});

test("welcome: answers change the study set-up", () => {
  const maths = cat.find((c) => c.slug === "maths");
  assert.equal(studySetup({ session: "short" }).minutes, 15);
  assert.equal(studySetup({ session: "long" }).minutes, 45);
  assert.equal(studySetup({ planning: "guided" }).actions[0].id, "plan");
  assert.equal(studySetup({ planning: "guided" }).planFirst, true);
  assert.equal(studySetup({ easier: ["remember"], styles: ["flashcards"] }).actions[0].id, "recall");
  assert.equal(studySetup({ easier: ["exams"], aim: "exam" }, maths).actions[0].id, "practice");
  assert.equal(studySetup({ easier: ["exams"], session: "long" }, maths).actions[0].href, `${maths.page}#/exams`);
  const vis = studySetup({ styles: ["visual"], easier: ["understand"] }, maths).actions[0];
  assert.equal(vis.id, "lesson"); assert.match(vis.title, /diagram/i);
  assert.equal(studySetup({ easier: ["organise"] }).actions[0].id, "notes");
  assert.equal(studySetup({ easier: ["focus"], session: "short" }).actions[0].id, "focus");
  for (const x of studySetup({ easier: ["remember"] }).actions.filter((a) => a.score > 0)) assert.ok(x.why, x.id);
});

test("welcome: answers are cleaned, and saved as the profile fields Gradify already reads", () => {
  assert.deepEqual(cleanAnswers({ styles: ["visual", "nope"], level: "phd", subjects: ["maths", "<x>"], examDate: "soon" }).styles, ["visual"]);
  assert.equal(cleanAnswers({ level: "phd" }).level, null);
  assert.deepEqual(cleanAnswers({ subjects: ["maths", "<x>"] }).subjects, ["maths"]);
  const maths = cat.find((c) => c.slug === "maths");
  assert.deepEqual(profilePatch({ level: "gcse", aim: "exam", examDate: "2027-05-14", session: "short" }, maths), { goal: "exam", level: "school", exam_date: "2027-05-14", daily_minutes: 15, site: maths.site });
  assert.equal(profilePatch({ level: "university", aim: "improve" }).goal, "course");
  assert.equal(profilePatch({ level: "university", aim: "improve" }).level, "undergraduate");
  // the one-thing welcome doesn't ask for a level, so it never sets one
  assert.equal("level" in profilePatch({ subjects: ["maths"], when: "date", aim: "exam", examDate: "2027-05-14" }, maths), false);
  assert.deepEqual(profilePatch({ subjects: ["maths"], when: "date", aim: "exam", examDate: "2027-05-14" }, maths), { goal: "exam", exam_date: "2027-05-14", daily_minutes: 25, site: maths.site });
});

test("welcome: the account screen asks for email and password only, and no longer says there is no password", () => {
  const src = readFileSync(new URL("../kit/app/welcome-view.js", import.meta.url), "utf8");
  assert.match(src, /passwordFormHtml\("wel"/);
  assert.doesNotMatch(src, /so there's no password/);
});

test("welcome: Analytics parameters carry choices only, never free text", () => {
  const a = { level: "gcse", aim: "exam", subjects: ["maths", "biology"], examDate: "2027-05-14" };
  assert.deepEqual(answerEvent("level", a), { step: "level", level: "gcse" });
  assert.deepEqual(answerEvent("subjects", a), { step: "subjects", level: "gcse", subjects: 2, first: "maths" });
  assert.deepEqual(answerEvent("aim", a), { step: "aim", aim: "exam", has_date: 1 });
  assert.equal(answerEvent("easier", { easier: ["focus", "next"] }).easier, "focus+next");
  for (const v of Object.values(answerEvent("prefs", { styles: ["visual"] }))) assert.ok(String(v).length <= 100);
  const one = answerEvent("one", { subjects: ["biology"], focus: "Mrs Patel's biology paper 1" });
  assert.deepEqual(one, { step: "one", subject: "biology", typed: 1 });
  assert.doesNotMatch(JSON.stringify(one), /Patel|paper/i, "their words never leave the device in an event");
  assert.deepEqual(answerEvent("when", { when: "date", examDate: "2027-05-14" }), { step: "when", when: "date", has_date: 1 });
});
