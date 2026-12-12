// The Work card (kit/cards/compliance/), the shared expiry logic (kit/cards/shared/expiry.js) and the institution rules
// (kit/institution/rules.js): pure, no network.
import { test } from "node:test";
import assert from "node:assert/strict";
import { addMonths, expiringItems, expiryLine } from "../kit/cards/shared/expiry.js";
import { expiring } from "../kit/cards/qualifications/record.js";
import { workFace, renewals, reminderDue, statusText, cleanArtifact, mirror, hasWork, TAG } from "../kit/cards/compliance/index.js";
import { CONTRACTS_ON, templateFrom, dashboardGrid, templateSummary, cleanCode, reasonText, SEES } from "../kit/institution/rules.js";
import { cardById, cardStates } from "../kit/cards/registry.js";

const NOW = Date.parse("2026-12-09T10:00:00");

test("shared expiry: Qualifications reads the same as before", () => {
  const q = [{ subject: "First aid", expires: "2026-12-19" }, { subject: "CSCS", expires: "2026-12-07" }, { subject: "Far", expires: "2028-01-01" }, { subject: "None" }];
  assert.deepEqual(expiring(q, { now: NOW }).map((x) => x.line), ["CSCS expired 2 days ago", "First aid expires in 10 days"]);
  assert.equal(expiryLine("X", 1), "X expires in 1 day");
  assert.equal(expiringItems([{ title: "T", expires_on: "2026-12-09" }], { now: NOW, field: "expires_on", name: "title" })[0].line, "T expires today");
  assert.equal(addMonths("2026-01-31", 1), "2026-02-28"); assert.equal(addMonths("2026-12-09", 12), "2027-12-09"); assert.equal(addMonths("x", 1), null);
});

test("the Work card is tagged Work, assigned only, and has a face", async () => {
  const c = cardById("compliance");
  assert.equal(c.tag, TAG); assert.equal(c.name, "Work"); assert.equal(c.trigger.kind, "assigned");
  assert.equal(cardStates({}).find((s) => s.id === "compliance").status, "hidden");
  assert.equal(typeof (await c.module()).todayFace, "function");
});

test("Work card face: an offer first, then renewals and due dates, then the record", () => {
  assert.match(workFace({ cards: [{ status: "offered", institution: "Riverside College", title: "Fire safety" }], now: NOW }).action, /Riverside College has sent you a card: Fire safety/);
  const ren = workFace({ cards: [{ id: "a", status: "done", kind: "compliance", title: "Fire safety", expires_on: "2026-12-30" }], now: NOW });
  assert.match(ren.action, /Fire safety runs out on 30 December 2026/);
  assert.match(workFace({ cards: [{ status: "accepted", title: "Induction", due_date: "2026-12-10", done_rule: "Read it" }], now: NOW }).action, /due tomorrow/);
  assert.match(workFace({ cards: [{ status: "done", title: "X" }], now: NOW }).action, /1 work card on your record/);
  // an offer from an institution the learner left never shows
  assert.match(workFace({ cards: [{ status: "offered", institution: "Old", title: "Y", visible_to_institution: false }], now: NOW }).action, /Your work cards/);
});

test("renewal reminders: calm, one per band, never after expiry", () => {
  const w = { id: "w1", status: "done", kind: "compliance", title: "Fire safety", expires_on: "2027-01-20" };   // 42 days
  const r = reminderDue(w, { now: NOW });
  assert.equal(r.key, "w1:60"); assert.doesNotMatch(r.body, /!|urgent|hurry|last chance|don't miss/i);
  assert.equal(reminderDue(w, { now: NOW, sent: ["w1:60"] }), null, "once per band");
  assert.equal(reminderDue({ ...w, expires_on: "2026-12-15" }, { now: NOW }).key, "w1:7");
  assert.equal(reminderDue({ ...w, expires_on: "2027-06-01" }, { now: NOW }), null, "too early");
  assert.equal(reminderDue({ ...w, expires_on: "2026-12-01" }, { now: NOW }), null, "no chasing after it ran out");
  assert.equal(reminderDue({ ...w, kind: "task" }, { now: NOW }), null);
  assert.equal(renewals([w, { ...w, id: "w2", status: "accepted" }], { now: NOW }).length, 1);
  assert.match(statusText({ status: "done", expires_on: "2027-12-09" }, { now: NOW }), /valid until 9 December 2027/);
  assert.equal(statusText({ status: "offered" }), "Waiting for your answer");
});

test("the artifact is only what the learner typed, cleaned; the mirror keeps no artifact", () => {
  assert.deepEqual(cleanArtifact({ title: " Cert <b>", note: "ok", link: "javascript:alert(1)" }), { title: "Cert b", note: "ok" });
  assert.deepEqual(cleanArtifact({ link: "https://example.org/c.pdf" }), { link: "https://example.org/c.pdf" });
  assert.equal(cleanArtifact({}), null);
  const m = mirror([{ id: "1", title: "T", status: "done", artifact: { note: "secret" } }]);
  assert.ok(!JSON.stringify(m).includes("secret"));
  assert.equal(hasWork([{ status: "declined" }]), false); assert.equal(hasWork([{ status: "done" }]), true);
});

test("institution rules: contracts off, templates checked, a grid with no ranking", () => {
  assert.equal(CONTRACTS_ON, false);
  assert.equal(templateFrom({ title: "Fire", done_rule: "Pass", kind: "compliance", valid_months: "0" }).problem, "valid months");
  assert.equal(templateFrom({ title: "Fire", done_rule: "Pass", kind: "compliance", valid_months: "12" }).template.valid_months, 12);
  assert.equal(templateFrom({ title: "I", done_rule: "Pass" }).problem, "title");
  assert.equal(templateFrom({ title: "Induction", done_rule: "Read", valid_months: "12" }).template.valid_months, null);
  assert.equal(cleanCode(" ab-12 cd 34ef99 "), "AB12CD34EF");
  assert.match(reasonText("consent"), /yes/); assert.equal(SEES.length, 4);
  const dash = { members: [{ id: "m1", name: "Ana" }, { id: "m2", name: "Ben" }], templates: [{ id: "t1", title: "Fire" }],
    cards: [{ member: "m1", card: "Fire", status: "done", at: "2026-12-01T00:00:00Z" }, { member: "m2", card: "Fire", status: "offered", at: "2026-11-01T00:00:00Z" }] };
  const g = dashboardGrid(dash);
  assert.deepEqual(g.rows.map((r) => [r.name, r.cells[0].status]), [["Ana", "done"], ["Ben", "offered"]], "members in the server's (name) order");
  assert.deepEqual(templateSummary(dash).t1, { offered: 1, accepted: 0, declined: 0, done: 1, expired: 0 });
});
