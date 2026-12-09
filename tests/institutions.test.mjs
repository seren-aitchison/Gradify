// Gradify Admin's pure parts (kit/institutions/): deadline rules, the grant, the permission matrix, the completion-only
// dashboard, deadline ingestion into the plan, the portable record, and that everything is off by default.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { INSTITUTIONS_ON, institutionsOn } from "../kit/institutions/flag.js";
import { addMonths, cleanRule, describeRule, nextDue, validateTemplate, validateGroup, dueFor } from "../kit/institutions/rules.js";
import { institutionGrant, revoke, isLive, readThrough, covers, seesLine, INSTITUTION_FIELDS } from "../kit/institutions/grants.js";
import { can, matrixRows, institutionReach, ACTIONS } from "../kit/institutions/matrix.js";
import { board, toCsv, project } from "../kit/institutions/dashboard.js";
import { wantedBlocks, reconcile, sourceOf, isInstitutional } from "../kit/institutions/ingest.js";
import { portableRecord, ledgerRow, exportRecords, recordLine } from "../kit/institutions/record.js";
import { inviteCopy, dueLine } from "../kit/institutions/invite.js";
import * as api from "../kit/institutions/client.js";
import { complianceFace } from "../kit/cards/compliance/index.js";
import { cardStates, CARDS } from "../kit/cards/registry.js";
import { gradeOf } from "../kit/wallet/grade.js";

const ID = "11111111-2222-4333-8444-555555555555", ID2 = "11111111-2222-4333-8444-666666666666";

test("it ships off, and nothing calls the network while it's off", async () => {
  assert.equal(INSTITUTIONS_ON, false);
  assert.equal(institutionsOn(), false);
  let calls = 0; const db = { rpc: () => { calls++; return Promise.resolve({ data: { ok: true } }); }, from: () => { calls++; } };
  assert.deepEqual(await api.accept(db, ID), { ok: false, reason: "off" });
  assert.deepEqual(await api.myWork(db), []); assert.deepEqual(await api.myRecords(db), []); assert.deepEqual(await api.completions(db, ID), []);
  assert.deepEqual(await api.syncWork({ db, store: {} }), { skipped: true });
  assert.equal(calls, 0);
  assert.deepEqual(cardStates({ sessions: 9 }).find((c) => c.id === "compliance"), { id: "compliance", name: "Work training", icon: "shield", colour: "#64748b", status: "hidden", tag: "Work" });
  const html = await readFile(new URL("../admin.html", import.meta.url), "utf8");
  assert.match(html, /noindex/);
});

test("deadline rules: once, every year, every n months, and when they open", () => {
  assert.equal(addMonths("2027-01-31", 1), "2027-02-28"); assert.equal(addMonths("2026-12-15", 12), "2027-12-15"); assert.equal(addMonths("2026-11-30", 3), "2027-02-28");
  assert.deepEqual(nextDue({ kind: "once", date: "2027-03-14", lead_days: 0 }), { due: "2027-03-14", opens: "2027-03-14" });
  assert.deepEqual(nextDue({ kind: "annual", lead_days: 30 }, { expires: "2027-03-14" }), { due: "2027-03-14", opens: "2027-02-12" }, "annually, 30 days before expiry");
  assert.equal(nextDue({ kind: "annual", lead_days: 0 }, { lastCompleted: "2026-03-14" }).due, "2027-03-14");
  assert.equal(nextDue({ kind: "months", months: 36, lead_days: 60 }, { lastCompleted: "2026-03-14" }).due, "2029-03-14");
  assert.equal(nextDue({ kind: "annual", lead_days: 0 }), null, "nothing to count from: the admin picks the first date");
  assert.equal(cleanRule({ kind: "once", date: "2027-02-30" }), null); assert.equal(cleanRule({ kind: "never" }), null);
  assert.equal(cleanRule({ kind: "months", months: 0, lead_days: 1 }), null); assert.equal(cleanRule({ kind: "annual", lead_days: 400 }), null);
  assert.equal(describeRule({ kind: "annual", lead_days: 30 }), "Every year, opening 30 days before it's due");
  assert.equal(dueFor({ kind: "annual", lead_days: 0 }, "2027-05-01", {}), "2027-05-01");
});

test("a template needs a name and a rule, takes no personal data, and only a completion record for now", () => {
  const v = validateTemplate({ name: "  Fire <b>safety</b> ", rule: { kind: "annual", lead_days: 30 }, audience: "all site staff", artifact: "completion_record" });
  assert.equal(v.ok, true); assert.deepEqual(v.template, { name: "Fire bsafety/b", rule: { kind: "annual", lead_days: 30 }, artifact: "completion_record", audience: "all site staff" });
  assert.equal(validateTemplate({ name: "x", rule: null }).ok, false);
  assert.equal(validateTemplate({ name: "Fine", rule: { kind: "annual", lead_days: 1 }, artifact: "quiz_score" }).ok, false, "no scores");
  assert.equal(validateGroup({ name: "Site A", kind: "site" }).ok, true); assert.equal(validateGroup({ name: "Site A", kind: "club" }).ok, false);
});

test("the institution card is a grant: one card, four fields, revocable, never wider", () => {
  const g = institutionGrant({ institutionId: ID });
  assert.deepEqual([g.card, g.audience, g.fields], ["compliance", `institution:${ID}`, ["name", "card", "status", "at"]]);
  assert.deepEqual(institutionGrant({ institutionId: ID, fields: ["name", "grades", "email", "status"] }).fields, ["name", "status"], "can only narrow");
  assert.throws(() => institutionGrant({ institutionId: ID, fields: ["email"] })); assert.throws(() => institutionGrant({}));
  const row = { name: "Ana", card: "Fire safety", status: "completed", at: "2027-01-01", email: "a@x", accuracy: 0.9, timeOnTaskMin: 40, otherCard: "habits" };
  assert.deepEqual(readThrough(g, row), { name: "Ana", card: "Fire safety", status: "completed", at: "2027-01-01" });
  assert.equal(readThrough(revoke(g), row), null, "switched off means nothing");
  assert.equal(isLive({ ...g, expires: "2020-01-01" }), false);
  assert.ok(covers(g, { card: "compliance", institutionId: ID })); assert.ok(!covers(g, { card: "habits", institutionId: ID })); assert.ok(!covers(g, { card: "compliance", institutionId: ID2 }));
  assert.match(seesLine(), /Nothing else, and not your other cards\./);
});

test("the permission matrix: an institution reaches one card and nothing of the rest; the person controls it", () => {
  const live = { grant: institutionGrant({ institutionId: ID }) };
  assert.equal(can("institution", "read_assigned_card"), false, "no grant, no read"); assert.equal(can("institution", "read_assigned_card", live), true);
  for (const a of ["read_own_cards", "read_other_cards", "read_evidence_ledger", "read_usage_patterns", "read_account_details", "read_proof_fields", "revoke_grant", "keep_record_after_leaving", "delete_record"])
    assert.equal(can("institution", a, live), false, `an institution can't ${a}`);
  assert.equal(can("partner", "read_other_cards"), false); assert.equal(can("partner", "read_proof_fields"), false); assert.equal(can("partner", "read_proof_fields", { link: true }), true);
  assert.equal(can("partner", "cosign_credential"), false, "not built yet");
  for (const a of ["revoke_grant", "keep_record_after_leaving", "accept_or_decline", "change_personal_deadline", "read_other_cards"]) assert.equal(can("self", a), true);
  assert.equal(can("self", "set_assigned_deadline"), false, "only the institution sets its own deadline");
  assert.equal(can("self", "nope"), false); assert.equal(can("stranger", "read_own_cards"), false);
  assert.deepEqual(institutionReach().fields, INSTITUTION_FIELDS); assert.equal(institutionReach().card, "compliance");
  assert.equal(matrixRows().length, Object.keys(ACTIONS).length);
});

test("the dashboard shows completion only, and strips anything else the server might one day send", () => {
  const rows = [{ name: "Ben", card: "Fire", status: "invited", at: "2027-01-01T09:00:00Z", due: "2027-02-01", email: "b@x", score: 0.4, minutes: 55 },
    { name: "Ana", card: "Fire", status: "completed", at: "2027-01-02T09:00:00Z", due: "2027-02-01", userId: ID }, { name: "Cy", card: "Fire", status: "withdrawn", at: null, due: "2027-02-01" }];
  const b = board(rows, { today: "2027-03-01" });
  for (const r of b.rows) assert.deepEqual(Object.keys(r).sort(), ["at", "card", "due", "name", "overdue", "status"]);
  assert.deepEqual(b.cards, [{ card: "Fire", total: 3, completed: 1, outstanding: 1, overdue: 1, declined: 0, withdrawn: 1 }]);
  assert.equal(b.rows.find((r) => r.name === "Ben").overdue, true); assert.equal(b.rows.find((r) => r.name === "Ana").overdue, false);
  assert.equal(JSON.stringify(b).includes("b@x"), false); assert.equal(JSON.stringify(b).includes("minutes"), false);
  assert.equal(project({ name: "A", status: "weird" }).status, "invited");
  const csv = toCsv([{ name: '=HYPERLINK("x")', card: "Fire, safety", status: "completed", at: "2027-01-02" }]);
  assert.match(csv, /^Name,Card,Status,Time,Due\n/); assert.ok(csv.includes(`"'=HYPERLINK(""x"")"`)); assert.ok(csv.includes('"Fire, safety"'));
});

test("institutional deadlines go into the plan: accepted cards only, a changed date updates the same block, the person's own are never touched", () => {
  const work = [{ id: ID, card: "Fire", status: "accepted", due: "2027-03-14" }, { id: ID2, card: "Manual handling", status: "invited", due: "2027-03-20" },
    { id: "a", card: "Old", status: "accepted", due: "2020-01-01" }, { id: "b", card: "Done", status: "completed", due: "2027-03-01" }];
  const want = wantedBlocks(work, { today: "2027-01-01" });
  assert.deepEqual(want, [{ day: "2027-03-14", start_min: 540, end_min: 570, title: "Fire", cal: "deadline", source: sourceOf(ID) }], "invited is not consent, past and done are left out");
  const mine = { id: "m1", day: "2027-03-14", title: "Revise biology", cal: "study", start_min: 540, end_min: 570 };
  let r = reconcile([mine], want); assert.deepEqual([r.add.length, r.update.length, r.remove.length], [1, 0, 0]);
  const placed = { id: "b1", ...want[0] };
  r = reconcile([mine, placed], want); assert.deepEqual([r.add.length, r.update.length, r.remove.length], [0, 0, 0], "idempotent");
  r = reconcile([mine, { ...placed, day: "2027-03-01" }], want); assert.deepEqual(r.update.map((u) => [u.id, u.day]), [["b1", "2027-03-14"]], "only the institution can move its date");
  r = reconcile([mine, { ...placed, day: "2027-03-20" }], wantedBlocks([{ ...work[0], due: "2027-04-01" }], { today: "2027-01-01" })); assert.equal(r.update[0].day, "2027-04-01");
  r = reconcile([mine, placed], []); assert.deepEqual(r.remove, ["b1"], "a withdrawn card leaves the plan");
  assert.deepEqual(reconcile([mine, { ...placed, done: true }], []).remove, [], "something ticked off stays");
  assert.ok(!isInstitutional(mine) && isInstitutional(placed));
});

test("the record is portable, anonymous, and honestly graded", () => {
  const row = { id: ID, user_id: ID2, assignment_id: ID, institution_name: "Example Institution", template_name: "Fire safety", due_date: "2027-03-14", completed_at: "2027-03-01T10:00:00Z", artifact: { kind: "completion_record" } };
  const p = portableRecord(row);
  assert.deepEqual([p.card, p.assignedBy, p.due, p.grade], ["Fire safety", "Example Institution", "2027-03-14", "self"]);
  assert.equal(JSON.stringify(p).includes(ID2), false, "no user id");
  assert.equal(gradeOf(ledgerRow(row)), "self"); assert.deepEqual([ledgerRow(row).card, ledgerRow(row).visibility, ledgerRow(row).source.kind], ["compliance", "private", "institution"]);
  const file = JSON.parse(exportRecords([row], { now: "2027-04-01T00:00:00Z" })); assert.equal(file.records.length, 1); assert.equal(file.exportedAt, "2027-04-01T00:00:00Z");
  assert.match(recordLine(row), /^Fire safety, assigned by Example Institution, done 1 March 2027$/);
});

test("the invitation and the Work card say it calmly", () => {
  const c = inviteCopy({ institution: "Example Institution", card: "Fire safety", due: "2027-03-14" });
  assert.equal(c.title, "Example Institution has assigned you a card"); assert.equal(c.body, "Fire safety. Due 14 March.");
  assert.match(c.note, /not your other cards/);
  assert.equal(dueLine({ due: "2027-03-14", status: "accepted" }, "2027-03-14"), "Due today"); assert.equal(dueLine({ status: "completed" }), "Done");
  const f = complianceFace({ work: [{ institution: "Example Institution", card: "Fire safety", due: "2027-03-14", status: "invited" }] });
  assert.match(f.action, /^Example Institution has assigned you Fire safety\. Due 14 March$/); assert.equal(f.href, "#/work");
  assert.equal(complianceFace({ work: [] }), null);
  const compliance = CARDS.find((x) => x.id === "compliance"); assert.equal(compliance.tag, "Work"); assert.equal(compliance.owner, "institution");
  for (const s of [JSON.stringify(c), f.action]) assert.doesNotMatch(s, /streak|lose|miss|behind|hurry/i);
});
