// The Career card (strategy minutes §10, §14, §32 Phase 4; docs/STRATEGY-BUILD-PLAN.md Phase 6): articulation practice
// from the learner's own evidence, the AI Interview Mirror's request and reply checks, Reverse Verification (an
// employer's skills profile, the match, the shortest path and consent), the registry entry and its flags, and the
// database side against real PostgreSQL.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { careerEvidence, promptsFor, draftFor, answerStats, saveStory, removeStory, MAX_STORIES } from "../kit/cards/career/articulate.js";
import { validateProfile, matchProfile, pathLine, shortestPath, shareItems, shareKey, canShare, consentLine } from "../kit/cards/career/employer.js";
import { mirrorEvidence, askBody, feedbackBody, canAsk, unavailable } from "../kit/cards/career/mirror.js";
import { nextStep, careerFace, careerPrompt } from "../kit/cards/career/index.js";
import { CAREER_LIVE, EMPLOYER_FLOW_LIVE } from "../kit/cards/career/flags.js";
import { CARDS, cardStates, selectorState } from "../kit/cards/registry.js";
import { buildRequest, checkReply, DAILY } from "../kit/assess/tutor.js";
import { FEATURE_OF, CONVERSATION_MODES } from "../supabase/functions/_shared/ai.js";
import { parseSkillLines } from "../kit/app/career-views.js";
import { tempDb } from "../scripts/pg-rehearsal.mjs";
import { destructive } from "../scripts/supabase-admin.mjs";

const NOW = Date.parse("2026-12-09T12:00:00");
const attempts = Array.from({ length: 40 }, (_, i) => ({ at: new Date(NOW - (i % 5) * 864e5 - 3600e3).toISOString(), subject: "biology", score: i % 10 === 0 ? 0 : 1, question_id: `q${i}`, marking: { method: "auto", status: "final" }, context: "lesson" }));
const ev = [
  { at: NOW - 864e5, card: "learn", type: "pack_completed", grade: "self", title: "Cell Transport", ref: "doc:1", metrics: { items: 24, checked: true } },
  { at: NOW - 2 * 864e5, card: "learn", type: "drill_completed", grade: "self", title: "Review", ref: "act:1", metrics: { items: 20 } },
  { at: NOW - 3 * 864e5, card: "learn", type: "drill_completed", grade: "self", title: "Review", ref: "act:2", metrics: { items: 15 } },
  { at: NOW - 4 * 864e5, card: "learn", type: "drill_completed", grade: "self", title: "Review", ref: "act:3", metrics: { items: 10 } },
];
const quals = [{ id: "q1", kind: "a_level", subject: "Biology", grade: "A", status: "achieved", awarded: "2026-08-13", issuer: "AQA" }, { id: "q2", kind: "a_level", subject: "Chemistry", status: "studying" }];
const items = careerEvidence({ ev, attempts, quals, names: { biology: "Biology" }, now: NOW });

test("evidence items come only from the record, verified first, each with its grade", () => {
  assert.equal(items[0].kind, "assessed"); assert.equal(items[0].grade, "assessment");
  assert.match(items[0].line, /^90% across 40 marked answers in Biology/);
  assert.ok(items.every((i) => i.line && i.id && ["assessment", "self"].includes(i.grade)));
  assert.equal(items.find((i) => i.kind === "pack").grade, "self", "a pack they made is self-reported");
  assert.match(items.find((i) => i.kind === "pack").line, /24 cards, checked against the notes/);
  assert.equal(items.find((i) => i.kind === "sessions").grade, "self", "their own recall ratings are self-reported");
  assert.equal(items.filter((i) => i.kind === "qual").length, 1, "a qualification still being studied isn't evidence yet");
  assert.deepEqual(careerEvidence({}), [], "no record, no evidence, nothing invented");
});

test("prompts are 'tell me about a time…' questions that quote the record, least practised first", () => {
  const ps = promptsFor(items, []);
  assert.ok(ps.length >= 4);
  for (const p of ps) { assert.match(p.question, /^Tell me about/); assert.ok(p.question.includes(p.line), "the question carries the record's own words"); }
  const practised = promptsFor(items, [{ evidenceId: items[0].id }, { evidenceId: items[0].id }]);
  assert.notEqual(practised[0].evidenceId, items[0].id, "the one practised twice drops down");
  assert.deepEqual(promptsFor([], []), []);
});

test("a draft answer fills in only facts from the record and leaves the rest to the learner", () => {
  const d = draftFor(promptsFor(items, [])[0]);
  assert.equal(d.seconds, 60); assert.deepEqual(d.parts.map((p) => p.id), ["situation", "action", "result"]);
  assert.match(d.parts[1].fact, /90% accuracy/); assert.match(d.note, /Verified by assessment/);
  const self = draftFor(promptsFor(items, []).find((p) => p.grade === "self"));
  assert.match(self.note, /self-reported/i); assert.equal(self.parts[2].fact, "", "no result is claimed for self-reported evidence");
  assert.ok(answerStats("I cut revision time by 20%").hasNumber);
  assert.equal(answerStats("").words, 0);
});

test("answers are kept on the learner's own record, newest first, capped, removable", () => {
  let s = saveStory([], { evidenceId: "a", question: "Q", text: "My answer", seconds: 54.4, now: 1000 });
  assert.equal(s[0].seconds, 54); assert.equal(saveStory(s, { text: "   " }).length, 1, "an empty answer isn't saved");
  s = saveStory(s, { evidenceId: "b", question: "Q2", text: "Another", now: 2000 }); assert.equal(s[0].evidenceId, "b");
  assert.equal(removeStory(s, s[0].id).length, 1);
  let many = []; for (let i = 0; i < MAX_STORIES + 5; i++) many = saveStory(many, { text: `a${i}`, now: i + 1 }); assert.equal(many.length, MAX_STORIES);
});

test("the one next step: a deadline, then the record, then a first answer, then a role's gap, then the least practised", () => {
  const prompts = promptsFor(items, []);
  assert.equal(nextStep({ deadline: { title: "Apprenticeship application", days: 5 }, items, prompts }).step, "deadline");
  assert.equal(nextStep({ deadline: { title: "UCAS", days: 40 }, items: [], prompts: [] }).step, "record");
  assert.equal(nextStep({ items, stories: [], prompts }).step, "first");
  const gap = { role: "Lab technician", path: { action: "Make a pack on Lab safety", href: "#/new", why: "Nothing yet." } };
  const r = nextStep({ items, stories: [{ id: "s1" }], prompts, roleGap: gap });
  assert.equal(r.step, "role"); assert.match(r.action, /^For Lab technician: make a pack on Lab safety/);
  assert.equal(nextStep({ items, stories: [{ id: "s1" }], prompts }).step, "again");
  const f = careerFace({ items, stories: [], prompts }); assert.equal(f.href, "#/career#practise"); assert.ok(f.action);
  assert.ok(!/streak|behind|missed|I noticed|lose/i.test(JSON.stringify([f, nextStep({ items: [] }), careerPrompt({ course: "A-level Biology" })])), "no guilt, no loss framing");
});

test("the registry: Career is earned by qualification data, and stays 'coming soon' until the owner switches it on", () => {
  assert.equal(CAREER_LIVE, false); assert.equal(EMPLOYER_FLOW_LIVE, false);
  const career = CARDS.find((c) => c.id === "career");
  assert.equal(career.status, "coming_soon"); assert.deepEqual(career.trigger, { kind: "record", signal: "qualifications" }); assert.deepEqual(career.requires, ["learn"]);
  assert.equal(cardStates({ sessions: 9, record: { qualifications: true } }).find((c) => c.id === "career").status, "coming_soon", "off means off, even with qualifications");
  // with the flag on (a copy of the manifest): locked without a record, available with one, the contextual prompt offered
  const live = CARDS.map((c) => (c.id === "career" ? { ...c, status: "available" } : c));
  assert.equal(cardStates({ sessions: 9 }, live).find((c) => c.id === "career").status, "locked");
  const st = cardStates({ sessions: 9, record: { qualifications: true }, course: "A-level Biology" }, live).find((c) => c.id === "career");
  assert.equal(st.status, "available"); assert.match(st.prompt, /^You're revising for A-level Biology and you've added what you've earned\./);
  assert.equal(cardStates({ sessions: 9, record: { qualifications: true }, added: ["career"] }, live).find((c) => c.id === "career").status, "active", "added, never auto-added");
  assert.equal(selectorState(cardStates({ sessions: 9, record: { qualifications: true } }, live), { sessions: 9 }).dot, true, "a dot, never a number");
});

test("the Interview Mirror: sends only what the learner ticked, is part of the tutor, and is practice rather than selection", () => {
  assert.deepEqual(mirrorEvidence(items, []), [], "nothing is sent by default");
  const ev1 = mirrorEvidence(items, [items[0].id, "not-an-item"]);
  assert.equal(ev1.length, 1); assert.deepEqual(Object.keys(ev1[0]).sort(), ["grade", "id", "line", "title"]);
  assert.equal(canAsk([]), false);
  const ask = buildRequest(askBody({ evidence: ev1, role: "Analyst", asked: ["An old question"] }));
  assert.equal(ask.mode, "interview"); assert.ok(ask.schema.required.includes("evidenceId"));
  assert.match(ask.system, /practice for the learner, not selection/); assert.match(ask.system, /Never invent a fact/);
  assert.ok(ask.messages[0].content.includes(ev1[0].line) && ask.messages[0].content.includes("An old question") && ask.messages[0].content.includes("[verified: assessment]"));
  const self = mirrorEvidence(items, [items.find((i) => i.kind === "pack").id]);
  assert.match(buildRequest(askBody({ evidence: self })).messages[0].content, /\[self-reported\]/);
  assert.throws(() => buildRequest({ mode: "interview", step: "ask", evidence: [] }), /evidence/);
  const fb = buildRequest(feedbackBody({ evidence: ev1, question: "Tell me about a hard problem", answer: "I worked through 40 questions" }));
  assert.ok(fb.schema.required.includes("tighten")); assert.match(fb.system, /never the person/);
  assert.throws(() => buildRequest(feedbackBody({ evidence: ev1, question: "Q", answer: "" })), /answer/);
  assert.ok(DAILY.interview > 0); assert.equal(FEATURE_OF.interview, "tutor"); assert.ok(CONVERSATION_MODES.includes("interview"));
  assert.equal(buildRequest({ mode: "interview", step: "ask", evidence: [{ id: "x", line: "Fine" }, { id: "", line: "no id" }] }).messages[0].content.includes("no id"), false);
});

test("the Interview Mirror's replies: only ids it was given, and a figure that isn't in the evidence holds the reply back", () => {
  const body = askBody({ evidence: mirrorEvidence(items, [items[0].id]) });
  const ok = checkReply("interview", { question: "Tell me about reaching 90% accuracy over 40 answers.", evidenceId: items[0].id, why: "From your marked answers." }, body);
  assert.equal(ok.evidenceId, items[0].id);
  assert.equal(checkReply("interview", { question: "Tell me about a time you got better.", evidenceId: "made-up", why: "" }, body).evidenceId, null);
  assert.throws(() => checkReply("interview", { question: "Tell me about your 97% score.", evidenceId: items[0].id, why: "" }, body), (e) => Array.isArray(e.unverified) && e.unverified.includes("97"));
  assert.throws(() => checkReply("interview", { question: "", evidenceId: "", why: "" }, body), /question/);
  const fbBody = feedbackBody({ evidence: mirrorEvidence(items, [items[0].id]), question: "Q?", answer: "I did 40 questions over 5 days" });
  const out = checkReply("interview", { worked: ["a", "b", "c", "d"], tighten: ["x"], followUp: "What did you change?" }, fbBody);
  assert.equal(out.worked.length, 3);
  assert.throws(() => checkReply("interview", { worked: ["You got 55%"], tighten: [], followUp: "" }, fbBody), /isn't in your evidence/);
  assert.match(unavailable({ reason: "ai_off" }), /isn't switched on yet/); assert.match(unavailable({ signin: true }), /Sign in/);
});

test("an employer's profile is validated, is about the role, and carries no personal data", () => {
  assert.equal(validateProfile({ role: "", skills: [] }).ok, false);
  assert.equal(validateProfile({ role: "Tech", skills: [{ label: "Safety", need: "nice" }] }).ok, false, "at least one skill is needed");
  const v = validateProfile({ role: "Junior <b>lab</b> technician", summary: "x".repeat(400), skills: parseSkillLines("Data analysis | excel, statistics | needed | assessed\nLab safety | | needed | any\nWriting | report | helps\ndata analysis | dupe") });
  assert.ok(v.ok); assert.equal(v.profile.role, "Junior blab/b technician", "markup characters are stripped");
  assert.equal(v.profile.summary.length, 280); assert.equal(v.profile.skills.length, 3, "duplicates dropped");
  assert.deepEqual(v.profile.skills[0], { label: "Data analysis", terms: ["excel", "statistics"], need: "must", proof: "assessed" });
  assert.deepEqual(v.profile.skills[1].terms, ["lab safety"], "the label is the default evidence word");
  assert.equal(v.profile.skills[2].need, "nice");
  assert.deepEqual(Object.keys(v.profile).sort(), ["role", "skills", "summary"]);
  assert.equal(validateProfile({ role: "Big", skills: Array.from({ length: 13 }, (_, i) => ({ label: `s${i}` })) }).ok, false);
});

const profile = validateProfile({ role: "Lab technician", skills: [
  { label: "Biology", terms: ["biology"], need: "must", proof: "assessed" },
  { label: "Cell transport", terms: ["cell transport"], need: "must", proof: "assessed" },
  { label: "Lab safety", terms: ["safety"], need: "must", proof: "any" },
  { label: "Chemistry", terms: ["chemistry"], need: "nice", proof: "any" }] }).profile;

test("the match: met, self-reported only, or not there yet; and the shortest path to the first need missing", () => {
  const m = matchProfile(profile, items), by = (l) => m.skills.find((s) => s.skill.label === l);
  assert.equal(by("Biology").status, "met", "marked answers meet an 'assessed' need");
  assert.equal(by("Cell transport").status, "self_only", "a self-made pack doesn't meet an 'assessed' need");
  assert.equal(by("Lab safety").status, "gap"); assert.equal(by("Chemistry").status, "gap", "a qualification still being studied isn't evidence");
  assert.deepEqual([m.mustMet, m.mustTotal], [1, 3]);
  assert.equal(pathLine(m), "This role needs Biology, Cell transport and Lab safety. You have Biology. Shortest path to Cell transport: back Cell transport with marked answers.");
  assert.equal(shortestPath(m).href, "#/academic");
  const none = matchProfile(profile, []); assert.match(pathLine(none), /Nothing in your record matches yet\. Shortest path to Biology: make a pack on Biology/);
  const all = matchProfile({ ...profile, skills: [profile.skills[0]] }, items); assert.match(pathLine(all), /Your record shows all of it\.$/); assert.equal(shortestPath(all), null);
});

test("nothing is shared without consent: only what's ticked, never by default, always with its grade", () => {
  const m = matchProfile(profile, items), bio = m.skills[0].items[0];
  assert.deepEqual(shareItems(m, []), []); assert.equal(canShare(shareItems(m, [])), false);
  const picked = shareItems(m, [shareKey("Biology", bio.id), shareKey("Biology", "nope")]);
  assert.equal(picked.length, 1); assert.deepEqual(Object.keys(picked[0]).sort(), ["grade", "line", "skill"]);
  assert.equal(picked[0].grade, "assessment"); assert.ok(canShare(picked));
  const everyKey = m.skills.flatMap((s) => s.items.map((i) => shareKey(s.skill.label, i.id)));
  const text = JSON.stringify(shareItems(m, everyKey));
  assert.ok(!/@|email|user_id|token/i.test(text), "no account details");
  assert.match(consentLine({ employer: "Acme Labs", role: "Lab technician", items: [{ grade: "assessment" }, { grade: "self" }] }), /^You're sharing 2 items with Acme Labs for Lab technician, 1 of them marked self-reported\. They see only what's ticked, no name or email/);
});

test("Career is wired in: a route, the service-worker shell, the proof page, and no card imports another", async () => {
  const main = await readFile(new URL("../kit/app/main.js", import.meta.url), "utf8"), sw = await readFile(new URL("../sw.js", import.meta.url), "utf8"), proof = await readFile(new URL("../proof.html", import.meta.url), "utf8");
  assert.match(main, /career: \(\) => renderSupport\(renderCareer\)/);
  for (const f of ["kit/app/career-views.js", "kit/cards/career/index.js", "kit/cards/career/articulate.js", "kit/cards/career/mirror.js", "kit/cards/career/employer.js", "kit/cards/career/flags.js"]) assert.ok(sw.includes(`"${f}"`), `${f} is in the shell`);
  assert.match(proof, /s\.career \?/); assert.match(proof, /verified employer on Gradify/);
  for (const f of await readdir(new URL("../kit/cards/career/", import.meta.url))) {
    const src = await readFile(new URL(`../kit/cards/career/${f}`, import.meta.url), "utf8");
    for (const [, spec] of src.matchAll(/from\s+["']([^"']+)["']/g)) assert.ok(!/\.\.\/(learn|habits|qualifications|fitness|wellbeing|life_admin)\//.test(spec), `${f} imports ${spec}`);
  }
  const views = await readFile(new URL("../kit/app/career-views.js", import.meta.url), "utf8");
  assert.match(views, /if \(!CAREER_LIVE\)/); assert.match(views, /EMPLOYER_FLOW_LIVE \? `<div id="roles">/);
});

// ---------- the database ----------
const ANA = "00000000-0000-4000-8000-0000000000a1", BEN = "00000000-0000-4000-8000-0000000000b2", EMP = "00000000-0000-4000-8000-0000000000e3";
async function db() {
  const d = await tempDb();
  await d.sql(`grant usage on schema public to anon, authenticated, service_role;
    alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
    alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;`);
  const dir = new URL("../supabase/migrations/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()) await d.sql(await readFile(new URL(f, dir), "utf8"));
  await d.sql(`insert into auth.users (id, email) values ('${ANA}', 'a@x'), ('${BEN}', 'b@x'), ('${EMP}', 'e@x')`);
  const as = (uid, q) => d.sql(`set role authenticated; set request.jwt.claim.sub = '${uid}'; ${q};`).finally(() => d.sql("reset role; reset request.jwt.claim.sub;"));
  const anon = (q) => d.sql(`set role anon; ${q};`).finally(() => d.sql("reset role;"));
  return { d, as, anon };
}
const one = async (p) => Object.values((await p)[0])[0];
const lit = (v) => `'${JSON.stringify(v).replace(/'/g, "''")}'::jsonb`;

test("the migrations pass the safety allowlist, and the interview mode is allowed and counted as tutor use", async () => {
  for (const f of ["20261230120000_interview_mode.sql", "20261230130000_reverse_verification.sql"]) assert.deepEqual(destructive(await readFile(new URL(`../supabase/migrations/${f}`, import.meta.url), "utf8")), [], f);
  const { d } = await db();
  assert.equal(await one(d.sql("select public.ai_feature('interview') as f")), "tutor");
  assert.equal(await one(d.sql("select public.ai_feature('chemistry') as f")), "tutor", "the earlier modes are kept");
});

test("Reverse Verification in PostgreSQL: unverified employers can't publish, only verified profiles are shown, shares hold only what was picked", async () => {
  const { d, as, anon } = await db();
  await assert.rejects(anon("select public.register_employer('Acme Labs')"));
  await assert.rejects(as(EMP, "insert into public.employers (owner_id, name) values ('" + EMP + "', 'Direct')"), "no direct writes");
  const reg = await one(as(EMP, "select public.register_employer('Acme Labs') as r")); assert.equal(reg.ok, true); assert.equal(reg.verified, false);
  assert.equal((await one(as(EMP, "select public.register_employer('Other name') as r"))).id, reg.id, "one employer per account");
  const skills = [{ label: "Biology", terms: ["biology"], need: "must", proof: "assessed" }];
  const draft = await one(as(EMP, `select public.save_employer_profile(null, 'Lab technician', 'About', ${lit(skills)}, true) as r`));
  assert.equal(draft.ok, true); assert.equal(draft.published, false); assert.equal(draft.reason, "not verified");
  assert.equal((await one(as(ANA, "select public.published_profiles() as r"))).length, 0, "a draft isn't shown");
  assert.equal((await one(as(ANA, `select public.share_for_profile('${draft.id}', ${lit([{ skill: "Biology", line: "90%", grade: "assessment" }])}, 30) as r`))).reason, "missing", "a draft can't be shared with");
  await d.sql(`update public.employers set verified_at = now() where id = '${reg.id}'`);   // the owner verifies them
  const pub = await one(as(EMP, `select public.save_employer_profile('${draft.id}', 'Lab technician', 'About', ${lit(skills)}, true) as r`)); assert.equal(pub.published, true);
  const shown = await one(as(ANA, "select public.published_profiles() as r")); assert.equal(shown.length, 1); assert.equal(shown[0].employer, "Acme Labs");
  assert.ok(!JSON.stringify(shown).includes(EMP) && !JSON.stringify(shown).includes(reg.id), "never whose account it is");
  await assert.rejects(anon("select public.published_profiles()"));
  assert.equal(await one(as(BEN, `select public.unpublish_employer_profile('${draft.id}') as r`)), false, "only the owner can unpublish");
  // the learner picks what to share
  assert.equal((await one(as(ANA, `select public.share_for_profile('${draft.id}', '[]'::jsonb, 30) as r`))).reason, "nothing chosen");
  const items = [{ skill: "Biology", line: "90% across 40 marked answers in Biology.", grade: "assessment", email: "a@x", user_id: ANA }, { skill: "Writing", line: "A study pack.", grade: "partner-ish" }];
  const shared = await one(as(ANA, `select public.share_for_profile('${draft.id}', ${lit(items)}, 30) as r`)); assert.equal(shared.ok, true);
  const view = await one(anon(`select public.proof_view('${shared.token}') as r`));
  assert.equal(view.ok, true); assert.equal(view.title, "For Lab technician at Acme Labs");
  assert.deepEqual(view.snapshot.career.items.map((i) => [i.skill, i.grade]), [["Biology", "assessment"], ["Writing", "self"]], "an unknown grade is self-reported");
  assert.equal(view.snapshot.career.verified_employer, true); assert.equal(view.snapshot.career.employer, "Acme Labs");
  const raw = JSON.stringify(view); assert.ok(!raw.includes("a@x") && !raw.includes(ANA), "no account details, only the picked fields");
  assert.equal(await one(as(ANA, `select public.revoke_proof('${shared.token}') as r`)), true);
  assert.equal((await one(anon(`select public.proof_view('${shared.token}') as r`))).reason, "revoked", "the holder switches it off");
  await d.sql(`update public.employers set verified_at = null where id = '${reg.id}'`);
  assert.equal((await one(as(ANA, `select public.share_for_profile('${draft.id}', ${lit(items)}, 30) as r`))).reason, "not verified", "an employer who loses verification can't be shared with");
  assert.equal((await one(as(ANA, "select public.published_profiles() as r"))).length, 0);
});
