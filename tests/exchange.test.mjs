// The Local Skills Exchange (kit/exchange/skills.js, the skill-check function, 20261218120000_local_exchange.sql):
// gradify verifies the skill, never the person or the event. Switched off, adults only, no directory, no meeting
// arrangement, and a verified skill lands in the wallet as a signed credential graded "Verified by project".
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { exchangeGate, unsafeText, newListing, addListing, removeListing, newSubmission, decide, CRITERIA, criterionText, skillEvidence, suggestSkill, MAX_LISTINGS } from "../kit/exchange/skills.js";
import { skillCredentialFrom, sign, verify, describe, newKeyPair, importSigningKey, didDocument, ISSUER, KEY_ID, publicFromJwk } from "../kit/wallet/vc.js";
import { evidenceFrom } from "../kit/wallet/evidence.js";
import { gradeOf, gradeLabel, isVerified } from "../kit/wallet/grade.js";
import * as config from "../gradify.config.js";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), "utf8");
const ADULT = { exchange: { adult: true } };

test("it ships switched off, and every other check only matters once it's on", async () => {
  assert.equal(config.LOCAL_EXCHANGE, false);
  assert.equal(exchangeGate({ flag: config.LOCAL_EXCHANGE, learner: ADULT }).why, "off");
  const main = await read("kit/app/main.js");
  assert.match(main, /\.\.\.\(LOCAL_EXCHANGE \? \{ exchange:/, "the route exists only when the flag is on");
  assert.match(await read("supabase/functions/skill-check/index.ts"), /LOCAL_EXCHANGE"\) !== "on"/, "the function refuses until it's switched on");
});

test("adults only: a confirmation is needed, and GCSE, A level, Year 12 and 13 and the children's sites are refused", () => {
  assert.deepEqual(exchangeGate({ flag: true, learner: {} }), { open: false, why: "needs_adult" });
  assert.deepEqual(exchangeGate({ flag: true, learner: ADULT }), { open: true, why: null });
  assert.equal(exchangeGate({ flag: true, learner: { ...ADULT, welcome: { level: "gcse" } } }).why, "young", "confirming isn't enough for a GCSE learner");
  assert.equal(exchangeGate({ flag: true, learner: { ...ADULT, welcome: { level: "a-level" } } }).why, "young");
  assert.equal(exchangeGate({ flag: true, learner: { ...ADULT, academic: { stage: "y12" } } }).why, "young");
  assert.equal(exchangeGate({ flag: true, learner: { ...ADULT, welcome: { level: "university" } } }).open, true);
  for (const site of ["JuniorGradify", "YouthGradify"]) assert.equal(exchangeGate({ flag: true, site, learner: ADULT }).why, "child_site");
  assert.equal(exchangeGate({ flag: true, site: "LawGradify", learner: ADULT }).open, true);
});

test("free text can't carry contact details, places, or an arrangement to meet", () => {
  for (const [t, what] of [["email me at a.b@mail.com", "an email address"], ["see www.example.com", "a link"], ["ring 07700 900123", "a phone number"], ["I'm in SW1A 1AA", "a postcode"],
    ["at 12 High Street", "an address"], ["add me on whatsapp", "a username or app name"], ["come to my house", "an arrangement to meet"], ["meet me at the park", "an arrangement to meet"]]) assert.equal(unsafeText(t), what, t);
  assert.equal(unsafeText("Replacing a bike inner tube, 20 minutes"), null);
  assert.equal(unsafeText("Sanding between coats"), null);
});

test("offers and requests: cleaned, private, capped, and refused when they carry contact details", () => {
  const r = newListing({ kind: "offer", skill: "  Replacing a <b>bike</b> inner tube ", category: "repair", level: "some", note: "Tools I use" }, { now: Date.UTC(2026, 11, 9) });
  assert.ok(!/[<>]/.test(r.listing.skill));
  assert.deepEqual([r.listing.kind, r.listing.category, r.listing.level, r.listing.at], ["offer", "repair", "some", "2026-12-09"]);
  assert.match(newListing({ kind: "request", skill: "Soldering", note: "call me on 07700 900123" }).error, /phone number/);
  assert.match(newListing({ kind: "request", skill: "Soldering", note: "meet me at 12 High Street" }).error, /Gradify never arranges meetings/);
  assert.match(newListing({ kind: "swap", skill: "x" }).error, /teach this or want to learn/);
  assert.match(newListing({ kind: "offer", skill: "a" }).error, /which skill/);
  assert.equal(newListing({ kind: "offer", skill: "Baking", category: "nope", level: "nope" }).listing.category, "other");
  let list = []; for (let i = 0; i < MAX_LISTINGS + 3; i++) list = addListing(list, { id: `i${i}`, kind: "offer", skill: `s${i}` });
  assert.equal(list.length, MAX_LISTINGS); assert.equal(removeListing(list, list[0].id).length, MAX_LISTINGS - 1);
  assert.equal(suggestSkill([{ kind: "request", skill: "A" }, { kind: "offer", skill: "Baking" }], []).skill, "Baking");
  assert.equal(suggestSkill([{ kind: "offer", skill: "Baking" }], ["baking"]), null, "not once it's shown");
});

const good = { skill: "Replacing a bike inner tube", account: "I took the wheel off, levered the tyre, swapped the tube, checked the tyre for glass and refitted it.", consentOthers: true,
  items: [{ kind: "video", url: "https://example.com/v/1", note: "Full run, 4 minutes" }, { kind: "checklist", name: "Sam", met: ["outcome", "safe"] }] };

test("a submission needs real evidence of the work, https links, and consent for anyone else in it", () => {
  const ok = newSubmission(good).submission;
  assert.equal(ok.items.length, 2); assert.equal(ok.items[0].url, "https://example.com/v/1");
  assert.match(newSubmission({ ...good, items: [{ kind: "checklist", name: "Sam", met: ["outcome"] }] }).error, /checklist alone/, "a second adult's tick isn't evidence by itself");
  assert.match(newSubmission({ ...good, items: [{ kind: "video", url: "http://example.com/v" }] }).error, /https/);
  assert.match(newSubmission({ ...good, items: [{ kind: "video", url: "javascript:alert(1)" }] }).error, /https/);
  assert.match(newSubmission({ ...good, items: [{ kind: "video", url: "https://user:pw@example.com/v" }] }).error, /https/, "no credentials in links");
  assert.match(newSubmission({ ...good, consentOthers: false }).error, /no one else is identifiable/i);
  assert.match(newSubmission({ ...good, account: "did it" }).error, /at least 40/);
  assert.match(newSubmission({ ...good, items: [good.items[0], { kind: "checklist", name: "Sam 07700 900123", met: ["safe"] }] }).error, /first name only/);
  assert.match(newSubmission({ ...good, items: [{ ...good.items[0], note: "email a@b.com" }] }).error, /contact details/);
  assert.equal(newSubmission({ ...good, items: Array(9).fill(good.items[0]) }).submission.items.length, 3, "at most three items");
});

test("a reviewer's decision: verified only when every criterion is met; a second adult's checklist never decides", () => {
  assert.equal(decide(CRITERIA.map((c) => c.id)).status, "verified");
  const part = decide(["outcome", "steps"]);
  assert.deepEqual([part.status, part.missing], ["not_yet", ["safe", "own", "explain"]]);
  assert.equal(decide([]).status, "not_yet"); assert.equal(decide(["made-up"]).met.length, 0);
  assert.match(criterionText("safe"), /Safe working practice/);
});

test("a verified skill becomes a signed credential that says what was and wasn't checked", async () => {
  const { privateJwk, pub } = await newKeyPair(), key = await importSigningKey(privateJwk);
  const unsigned = skillCredentialFrom({ skill: "Replacing a bike inner tube", criteria: CRITERIA.map((c) => c.text), items: 2, at: Date.UTC(2026, 11, 9) }, { id: "11111111-2222-4333-8444-555555555555", now: Date.UTC(2026, 11, 9) });
  const vc = await sign(unsigned, key);
  const fetchDid = async () => didDocument(pub);
  const v = await verify(vc, { fetchDid, now: Date.UTC(2026, 11, 10) });
  assert.deepEqual([v.ok, v.gradify, v.expired], [true, true, false]);
  const d = describe(vc);
  assert.equal(d.grade, gradeLabel("project")); assert.equal(d.grade, "Verified by project");
  assert.match(d.title, /Replacing a bike inner tube: practical skill checked/);
  assert.match(d.says, /A Gradify reviewer checked evidence of Replacing a bike inner tube.*all 5 criteria met, in December 2026/);
  assert.match(d.how, /did not check who the person is, and it did not check or take part in any meeting/);
  assert.equal(d.holder, null, "no name: Gradify doesn't verify who anyone is");
  assert.equal(vc.credentialSubject.identifier, undefined);
  assert.ok(!/user_id|mailto|example\.com/.test(JSON.stringify(vc)), "no email, account or evidence links in it");
  assert.equal((await verify({ ...vc, name: "Something else" }, { fetchDid })).reason, "signature", "tampering breaks it");
  assert.ok(isVerified("project") && ISSUER.id && KEY_ID && publicFromJwk(privateJwk).length === 32);
});

test("the wallet reads a verified skill from the ledger as 'Verified by project', and never from a learner's own claim", () => {
  const row = { ...skillEvidence({ id: "c1", skill: "Baking bread" }), at: "2026-12-09T10:00:00Z" };
  assert.deepEqual([row.event, row.card, row.grade, row.ref], ["skill_verified", "exchange", "project", "skill:c1"]);
  const ev = evidenceFrom({ events: [row] });
  assert.deepEqual([ev[0].type, ev[0].grade, ev[0].title], ["skill_verified", "project", "Baking bread"]);
  assert.equal(gradeOf({ event: "skill_verified", grade: "self" }), "self");
});

test("there's no directory, search or meeting arrangement anywhere in the build", async () => {
  const src = (await Promise.all(["kit/exchange/skills.js", "kit/app/exchange-views.js", "supabase/functions/skill-check/index.ts", "supabase/migrations/20261218120000_local_exchange.sql"].map(read))).join("\n");
  assert.ok(!/fetch\(|XMLHttpRequest|navigator\.geolocation|\.from\("(?!skill_checks|credentials|learning_events|exchange_members)/.test(src), "no network or location calls beyond its own tables");
  assert.ok(!/create table[^;]*(listing|offer|request|directory|location|message)/i.test(src), "offers and requests are never stored where others can read them");
  const fn = await read("supabase/functions/skill-check/index.ts");
  const queue = fn.match(/\.from\("skill_checks"\)\.select\("([^"]+)"\)\.eq\("status", "submitted"\)/)[1];
  assert.ok(!/user_id|email/.test(queue), "a reviewer sees the skill and the evidence, not who sent it");
  assert.match(fn, /can't review your own evidence/);
  assert.match(fn, /EXCHANGE_REVIEWERS/);
  const copies = await Promise.all([["kit/exchange/skills.js", "supabase/functions/_shared/skills.js"], ["kit/wallet/vc.js", "supabase/functions/_shared/vc.js"]].map(async ([a, b]) => (await read(a)) === (await read(b))));
  assert.deepEqual(copies, [true, true], "npm run sync has copied the shared code");
});

// ---------- the migration against real PostgreSQL ----------
const ANA = "00000000-0000-4000-8000-0000000000a1", BEN = "00000000-0000-4000-8000-0000000000b2";
async function db() {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${ANA}', 'a@x'), ('${BEN}', 'b@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  return { d, as, anon };
}

test("the migration passes the safety allowlist", async () => {
  assert.deepEqual(destructive(await read("supabase/migrations/20261218120000_local_exchange.sql")), []);
});

test("skill checks and membership: written only by the function, read only by their owner, never anonymous", async () => {
  const { d, as, anon } = await db();
  const sub = JSON.stringify({ skill: "Baking", account: "x", items: [] });
  await assert.rejects(as(ANA, `insert into public.exchange_members (user_id) values ('${ANA}')`), "a learner can't confirm themselves in the database");
  await assert.rejects(as(ANA, `insert into public.skill_checks (user_id, skill, submission) values ('${ANA}', 'Baking', '${sub}')`));
  await assert.rejects(anon("select * from public.skill_checks"));
  await d.sql(`insert into public.exchange_members (user_id) values ('${ANA}')`);   // the service role
  await d.sql(`insert into public.skill_checks (user_id, skill, submission) values ('${ANA}', 'Baking', '${sub}')`);
  assert.equal((await as(ANA, "select count(*)::int as n from public.skill_checks"))[0].n, 1);
  assert.equal((await as(BEN, "select count(*)::int as n from public.skill_checks"))[0].n, 0, "nobody else reads it");
  assert.equal((await as(BEN, "select count(*)::int as n from public.exchange_members"))[0].n, 0);
  await assert.rejects(as(ANA, "update public.skill_checks set status = 'verified'"), "a learner can't mark their own skill verified");
  await assert.rejects(d.sql(`insert into public.skill_checks (user_id, skill, submission, status) values ('${ANA}', 'Baking', '${sub}', 'passed')`));
});

test("the ledger: the service role can record a verified skill, a learner can't forge one, other events still work", async () => {
  const { d, as } = await db();
  await d.sql(`insert into public.learning_events (user_id, event, card, grade, ref) values ('${ANA}', 'skill_verified', 'exchange', 'project', 'skill:1')`);
  await assert.rejects(as(ANA, `insert into public.learning_events (event, card, grade, ref) values ('skill_verified', 'exchange', 'project', 'skill:2')`), "a learner can't write a Verified-by-project row");
  await as(ANA, `insert into public.learning_events (event, card, grade, ref) values ('pack_completed', 'learn', 'self', 'doc:9')`);
  assert.equal((await as(ANA, "select count(*)::int as n from public.learning_events"))[0].n, 2);
});
