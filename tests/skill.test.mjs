// Practical-skill evidence (kit/wallet/skill.js, roadmap P60): graded "project" only when a named checker who isn't the
// learner confirmed every item; never "assessment"; Generosity Intelligence suggests teaching, quietly and optionally.
import { test } from "node:test";
import assert from "node:assert/strict";
import { GRADES, VERIFIED, gradeOf } from "../kit/wallet/grade.js";
import { newSkill, cleanCheck, skillGrade, skillState, skillEvidence, checkedLine, fingerprint, teachSuggestion, ROUTES } from "../kit/wallet/skill.js";

const items = ["Isolates the supply", "Fits the washer", "Tests for leaks"];
const base = () => newSkill({ title: "Fixing a dripping tap", items: items.join("\n"), route: "video", link: "https://drive.example/v1" }, Date.UTC(2027, 2, 1)).skill;
const checked = (over = {}) => ({ ...base(), check: { name: "Sam Patel", role: "assessor", confirmed: [true, true, true], at: "2027-03-03T10:00:00Z", ...over } });

test("the ladder has a project grade, and it's verified", () => {
  assert.ok(GRADES.project); assert.ok(VERIFIED.has("project"));
});

test("a new skill is cleaned and checked for what it needs", () => {
  assert.equal(newSkill({ title: "ab", items, route: "video", link: "https://x.example" }).reason, "title");
  assert.equal(newSkill({ title: "Tiling", items: ["one", "two"], route: "in_person" }).reason, "items");
  assert.equal(newSkill({ title: "Tiling", items, route: "radio" }).reason, "route");
  assert.equal(newSkill({ title: "Tiling", items, route: "project", link: "javascript:alert(1)" }).reason, "link");
  const s = newSkill({ title: " <b>Tiling</b> ", items: [...items, " "], route: "in_person", link: "https://x.example", hash: "zz" }).skill;
  assert.equal(s.title, "bTiling/b"); assert.equal(s.items.length, 3); assert.equal(s.link, null, "in person keeps no link");
  assert.equal(s.check, null);
  for (const r of Object.keys(ROUTES)) assert.ok(ROUTES[r].label && ROUTES[r].hint);
});

test("graded \"project\" only when a named checker confirmed every item, and never \"assessment\"", () => {
  assert.equal(skillGrade(base()), "self", "no one has checked it yet");
  assert.equal(skillGrade(checked()), "project");
  assert.equal(skillGrade(checked({ confirmed: [true, false, true] })), "self", "one item not confirmed");
  assert.equal(skillGrade(checked({ confirmed: [true, true] })), "self", "one tick per item");
  assert.equal(skillGrade(checked({ name: "" })), "self", "the checker is named");
  assert.equal(skillGrade(checked({ role: "friend" })), "self");
  assert.equal(skillGrade(checked({ self: true })), "self", "the learner can't check their own");
  assert.equal(skillGrade({ ...checked(), link: null }), "self", "a video route needs its link");
  const ev = skillEvidence(checked());
  assert.equal(ev.grade, "project"); assert.equal(gradeOf(ev), "project"); assert.equal(ev.ref.startsWith("skill:"), true);
  assert.equal(ev.metrics.checker, "assessor");
  // whatever the inputs, a practical skill never claims Gradify marked it
  for (const s of [base(), checked(), checked({ confirmed: [false, false, false] }), { grade: "assessment" }, {}]) {
    assert.notEqual(skillGrade(s), "assessment"); assert.notEqual(skillEvidence(s).grade, "assessment");
  }
});

test("state and the plain-words line", () => {
  assert.equal(skillState(base()), "draft"); assert.equal(skillState({ ...base(), token: "t" }), "waiting");
  assert.equal(skillState(checked()), "checked"); assert.equal(skillState(checked({ confirmed: [true, false, true] })), "not_yet");
  assert.match(checkedLine(checked()), /^Checked by Sam Patel \(assessor\) on 3 March 2027: all 3 items\. Verified by project\.$/);
  assert.equal(checkedLine(base()), null);
  assert.equal(cleanCheck({ name: "Al", role: "peer", confirmed: [true] }, items), null);
});

test("a file's fingerprint is its SHA-256", async () => {
  assert.equal(await fingerprint(new TextEncoder().encode("abc")), "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
});

test("Generosity Intelligence: one quiet, optional suggestion, via the tutors tab", () => {
  const ready = (s) => s.answers >= 30 && s.days >= 3;
  const s = teachSuggestion({ skills: [checked()] });
  assert.equal(s.href, "#/community/tutors"); assert.match(s.line, /If you'd like to/); assert.doesNotMatch(s.line, /I noticed|streak|!/);
  assert.equal(teachSuggestion({ skills: [checked()], tutoring: true }), null, "already tutoring");
  assert.equal(teachSuggestion({ skills: [checked()], dismissed: [s.key] }), null, "not now means not now");
  assert.equal(teachSuggestion({ skills: [base()] }), null, "unchecked isn't mastered");
  const bio = { subject: "biology", name: "Biology", answers: 120, days: 9, accuracy: 0.94 };
  assert.match(teachSuggestion({ subjects: [bio], ready }).line, /94% across 120 marked answers in Biology/);
  assert.equal(teachSuggestion({ subjects: [{ ...bio, accuracy: 0.8 }], ready }), null);
  assert.equal(teachSuggestion({ subjects: [{ ...bio, days: 1 }], ready }), null);
});
