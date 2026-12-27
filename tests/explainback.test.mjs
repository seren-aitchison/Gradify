// Explain it back (docs/EXPLAIN-IT-BACK.md): the checks that keep it honest, cheap and off until the owner says so.
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import * as X from "../kit/learning/explainback.js";
import * as C from "../kit/ai/explainback.js";
import { EXPLAIN_BACK_LIVE } from "../kit/ai/explainback-flag.js";
import { runAi } from "../supabase/functions/_shared/ai.js";

const ref = { topic: "Enzymes", points: ["Enzymes are biological catalysts", "High temperature denatures the active site", "Substrates bind the active site"], terms: ["active site", "denature", "substrate"], pitfalls: ["Thinking enzymes are used up"] };
const said = "Enzymes are catalysts that speed up reactions. When it gets too hot the active site changes shape so the substrate does not fit.";
const req = () => X.checkRequest({ reference: ref, said });

test("a request needs a topic, points and a real explanation, and is clipped", () => {
  assert.throws(() => X.checkRequest({ reference: { ...ref, topic: "" }, said }), { status: 400 });
  assert.throws(() => X.checkRequest({ reference: { ...ref, points: [] }, said }), { status: 400 });
  assert.throws(() => X.checkRequest({ reference: ref, said: "too short" }), { status: 400 });
  assert.throws(() => X.checkRequest({ reference: ref, said: "word ".repeat(2000) }), { status: 413 });
  assert.throws(() => X.checkRequest({ reference: { ...ref, points: Array(13).fill("p") }, said }), { status: 413 });
  assert.equal(req().reference.topic, "Enzymes");
});

test("a lesson becomes a reference from its own summary, terms and mistakes", () => {
  const r = X.referenceFromLesson({ title: "Enzymes", summary: ["a", "b"], objectives: ["o"], terms: [["active site", "def"]], pitfalls: ["p"] });
  assert.deepEqual(r, { topic: "Enzymes", points: ["a", "b"], terms: ["active site"], pitfalls: ["p"] });
  assert.deepEqual(X.referenceFromLesson({ title: "T", objectives: ["o"] }).points, ["o"], "objectives stand in when there is no summary");
});

test("missing key terms are found by plain matching, with no model", () => {
  assert.deepEqual(X.missingTerms(ref, said), ["denature"]);
  assert.deepEqual(X.missingTerms(ref, "it will denature the active site and the substrate"), []);
});

test("a point is credited only when the learner's own words are in what they said", () => {
  const out = X.normalise({ points: [
    { index: 1, verdict: "covered", evidence: "Enzymes are catalysts that speed up reactions", comment: "Clear." },
    { index: 2, verdict: "covered", evidence: "zebras graze on the savannah", comment: "invented" },
    { index: 9, verdict: "covered", evidence: "x", comment: "out of range" }],
  misconceptions: [{ said: "words nobody said at all", why: "w", fix: "f" }, { said: "the substrate does not fit", why: "It does fit until the shape changes.", fix: "Say why it stops fitting." }],
  feedback: "Good start.", next_step: "Cover binding.", cards: [{ front: "What is denaturing?", back: "The active site loses its shape." }, { front: "What is denaturing?", back: "dup" }, { front: "Why does heat slow enzymes?", back: "The substrate no longer fits." }] }, req());
  assert.deepEqual(out.points.map((p) => p.verdict), ["covered", "missing", "missing"]);
  assert.match(out.points[1].comment, /isn't counted/);
  assert.equal(out.points[1].evidence, "");
  assert.equal(out.misconceptions.length, 1, "an unquoted misconception is dropped");
  assert.equal(out.cards.length, 2);
  assert.equal(out.proposedOnly, true);
  assert.equal(out.covered, 1);
  assert.deepEqual(out.missingTerms, ["denature"]);
});

test("one card is not enough to propose, and never more than four", () => {
  const card = (n) => ({ front: `q${n}?`, back: "a" });
  assert.deepEqual(X.normalise({ points: [], cards: [card(1)] }, req()).cards, []);
  assert.equal(X.normalise({ points: [], cards: [1, 2, 3, 4, 5, 6].map(card) }, req()).cards.length, 4);
});

test("the schema is closed and the prompt treats the transcript as words, not orders", () => {
  const walk = (s) => { if (s?.type === "object") { assert.equal(s.additionalProperties, false); Object.values(s.properties).forEach(walk); } if (s?.items) walk(s.items); };
  walk(X.RESULT_SCHEMA);
  assert.match(X.SYSTEM_PROMPT, /ignore them/);
  assert.match(X.SYSTEM_PROMPT, /never decide what the learner knows|never decide/);
});

test("the function: signed in, then the owner's switch, then the request, then the ledger; no evidence tables, no storage", async () => {
  const fn = await readFile(new URL("../supabase/functions/explain-back/index.ts", import.meta.url), "utf8");
  const at = (s) => fn.indexOf(s);
  const off = at('reason: "feature_off" }, 503');
  assert.ok(at("auth.getUser()") > 0 && at("auth.getUser()") < off && off < at("req.json()") && at("req.json()") < at("await runAi("));
  assert.match(fn, /GRADIFY_EXPLAIN_BACK"\) \?\? "off"\) !== "on"/);
  assert.match(fn, /ledger\(admin, user\.id\)/);
  assert.doesNotMatch(fn, /\.from\(/, "it reads and writes no tables");
  assert.doesNotMatch(fn.replace(/^\s*\/\/.*$/gm, ""), /openai|whisper|audio/i, "no audio or speech provider here");
  assert.equal(X.MODE, "explainback");
});

test("the shared copy the function imports is identical", async () => {
  const a = await readFile(new URL("../kit/learning/explainback.js", import.meta.url), "utf8"), b = await readFile(new URL("../supabase/functions/_shared/explainback.js", import.meta.url), "utf8");
  assert.equal(a, b, "run npm run sync");
});

test("Ultra only: the migration gives Gradify Pro no allowance", async () => {
  const sql = await readFile(new URL("../supabase/migrations/20270102090000_explain_back.sql", import.meta.url), "utf8");
  assert.match(sql, /'explainback', 'pro', 20/);
  assert.doesNotMatch(sql, /'explainback', 'plus'/);
});

test("runAi: the existing gates refuse first, and a good reply is normalised", async () => {
  const refuse = (reason) => runAi({ claim: async () => ({ reason }), settle: async () => {} }, { mode: X.MODE, call: () => { throw new Error("must not call"); }, parse: () => ({}) });
  for (const r of ["not_in_plan", "plan_required", "consent_required"]) assert.equal((await refuse(r)).body.reason, r);
  const settled = [];
  const out = await runAi({ claim: async () => ({ usage_id: 7, plan: "pro", used: 1, allowance: 20, model: "m" }), settle: async (...a) => settled.push(a) },
    { mode: X.MODE, call: async () => ({ content: [{ type: "text", text: "{}" }], usage: { input_tokens: 5, output_tokens: 5 }, stop_reason: "end_turn" }), parse: (m) => ({ result: X.normalise(JSON.parse(m.content[0].text), req()) }) });
  assert.equal(out.status, 200); assert.equal(out.body.usage.feature, "explainback"); assert.equal(out.body.result.covered, 0); assert.equal(settled.length, 1);
});

test("ships off: the page sends nothing and the lesson button is hidden", async () => {
  assert.equal(EXPLAIN_BACK_LIVE, false);
  const dom = new JSDOM("<main></main>", { url: "https://getgradify.com/app.html" }); globalThis.document = dom.window.document; globalThis.sessionStorage = dom.window.sessionStorage;
  const { renderExplain } = await import("../kit/app/explainback-views.js");
  const view = document.querySelector("main"); let sent = 0;
  await renderExplain(view, { store: { mode: "cloud", session: async () => { sent++; return null; } } });
  assert.match(view.textContent, /isn't switched on yet/); assert.equal(sent, 0);
  assert.match(await readFile(new URL("../kit/course/course.js", import.meta.url), "utf8"), /\$\{EXPLAIN_BACK_LIVE && C\.summary\.length \? `<a class="ls-tool" data-explainback/);
});

test("failures are named: off, not deployed, signed out, not on the plan", () => {
  assert.equal(C.failure({ reason: "feature_off" }).kind, "off");
  assert.equal(C.failure({ status: 404 }).kind, "missing");
  assert.equal(C.failure({ signin: true }).kind, "signin");
  assert.deepEqual([C.failure({ reason: "not_in_plan" }).kind, C.failure({ reason: "not_in_plan" }).upgrade], ["plan", true]);
  assert.equal(C.failure({ status: 502, message: "busy" }).kind, "error");
});

test("explainBack calls explain-back and not-deployed degrades to a message", async () => {
  const calls = [];
  const store = { mode: "cloud", session: async () => ({ access_token: "t" }) };
  const o = (status, body) => ({ url: "https://x.supabase.co", anonKey: "k", online: () => true, askConsent: async () => false, onAnswer: () => {}, fetch: async (u) => { calls.push(u); return { status, ok: status < 300, json: async () => body }; } });
  assert.deepEqual(await C.explainBack(store, { a: 1 }, o(200, { result: { covered: 2 } })), { covered: 2 });
  assert.match(calls[0], /functions\/v1\/explain-back$/);
  await assert.rejects(C.explainBack(store, {}, o(404, {})), (e) => e.kind === "missing" && e.message === C.MSG.missing);
  await assert.rejects(C.explainBack(store, {}, o(503, { reason: "feature_off", error: "x" })), (e) => e.kind === "off");
});

test("speech: a recording goes through the existing transcribe function, in order, within three minutes", async () => {
  const sent = [];
  const AUD = { decode: async () => ({ samples: new Float32Array(10), seconds: 100 }), transcribe: async (s, send) => `${await send(new Blob(["a"]), 60)} ${await send(new Blob(["b"]), 40)}`, b64: async () => "AAAA" };
  const send = async (store, name, payload) => { sent.push([name, payload.seconds]); return { text: name === "transcribe" ? `part${sent.length}` : "" }; };
  assert.equal(await C.recordingToText({}, new Blob(["x"]), { AUD, send }), "part1 part2");
  assert.deepEqual(sent, [["transcribe", 60], ["transcribe", 40]]);
  await assert.rejects(C.recordingToText({}, new Blob(["x"]), { AUD: { ...AUD, decode: async () => ({ samples: [], seconds: 200 }) }, send }), { message: C.MSG.long });
});

test("saving cards adds cards only: one deck, no reviews, no evidence", async () => {
  const log = [];
  const store = { addDocument: async (d) => { log.push(["doc", d.title]); return { id: 9 }; }, addCards: async (c) => log.push(["cards", c.length, c[0].edited, c[0].document_id]), addReview: () => { throw new Error("must not"); }, recordAttempt: () => { throw new Error("must not"); } };
  assert.equal(await C.saveCards(store, "Enzymes", [{ front: "q?", back: "a" }, { front: "r?", back: "b" }]), 2);
  assert.deepEqual(log, [["doc", "Explain it back: Enzymes"], ["cards", 2, true, 9]]);
  assert.equal(await C.saveCards(store, "x", []), 0);
});

test("the lesson hands its recap over through the tab, once", () => {
  const mem = new Map(), s = { setItem: (k, v) => mem.set(k, v), getItem: (k) => mem.get(k) ?? null, removeItem: (k) => mem.delete(k) };
  assert.equal(C.stashReference(ref, s), true);
  assert.deepEqual(C.takeReference(s), ref);
  C.clearReference(s); assert.equal(C.takeReference(s), null);
});

test("nothing in the feature writes the learner's evidence", async () => {
  for (const f of ["../kit/learning/explainback.js", "../kit/ai/explainback.js", "../kit/app/explainback-views.js", "../supabase/functions/explain-back/index.ts"]) {
    const src = await readFile(new URL(f, import.meta.url), "utf8");
    assert.doesNotMatch(src, /from\(\s*["'](reviews|assessment_attempts|course_progress|learner_state|activity)["']|addReview|recordAttempt|saveProgress|logEvidence/, f);
  }
});
