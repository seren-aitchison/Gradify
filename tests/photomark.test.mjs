// Photo marking: the shared logic (kit/learning/photomark.js and its copy for the Edge Function), the function's flag and
// cost controls, the browser client's failure handling, and the page when it is switched off or has a result to show.
// No Claude call is made.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { parseScheme, checkRequest, normalise, quoted, userPrompt, RESULT_SCHEMA, LIMITS } from "../kit/learning/photomark.js";
import { markPhoto, failure, MSG } from "../kit/ai/photomark.js";
import { resultHtml, renderMark } from "../kit/app/photomark-views.js";
import { PHOTO_MARK_LIVE } from "../kit/ai/flags.js";
import { runAi } from "../supabase/functions/_shared/ai.js";

const IMG = { data: "AAAA", type: "image/jpeg" };
const SCHEME = "Active site changes shape (1)\n- Substrate no longer fits [1]\n3. Fewer complexes form - 2 marks\nRate of reaction falls";

test("a mark scheme is read one point a line, with marks at the end", () => {
  const s = parseScheme(SCHEME);
  assert.deepEqual(s.points.map((p) => [p.point, p.marks]), [["Active site changes shape", 1], ["Substrate no longer fits", 1], ["Fewer complexes form", 2], ["Rate of reaction falls", 1]]);
  assert.equal(s.total, 5);
  assert.deepEqual(parseScheme("\n\n  \n").points, []);
  assert.equal(parseScheme("A big one (99)").points[0].marks, LIMITS.perPoint, "capped");
});

test("a request is checked before anything is claimed or sent", () => {
  const ok = checkRequest({ question: " Explain. ", scheme: SCHEME, images: [IMG] });
  assert.equal(ok.question, "Explain."); assert.equal(ok.scheme.total, 5);
  const err = (b) => { try { checkRequest(b); } catch (e) { return e; } };
  assert.match(err({ scheme: SCHEME, images: [IMG] }).message, /question/);
  assert.match(err({ question: "q", scheme: "", images: [IMG] }).message, /mark scheme/);
  assert.match(err({ question: "q", scheme: SCHEME, images: [] }).message, /photo/);
  assert.match(err({ question: "q", scheme: SCHEME, images: [{ data: "x", type: "application/pdf" }] }).message, /JPEG/);
  assert.match(err({ question: "q", scheme: SCHEME, images: Array(4).fill(IMG) }).message, /at most 3/);
  assert.equal(err({ question: "q", scheme: SCHEME, images: [{ data: "x".repeat(LIMITS.imageChars + 1), type: "image/png" }] }).status, 413);
  assert.match(err({ question: "q", scheme: Array.from({ length: 21 }, (_, i) => `p${i}`).join("\n"), images: [IMG] }).message, /more than 20/);
  assert.match(err({ question: "q", scheme: "x (6)\n".repeat(6), images: [IMG] }).message, /worth more than 30/);
  assert.equal(checkRequest({ question: "q", scheme: [{ point: "a", marks: 2 }], answerText: "typed" }).images.length, 0, "typed answer needs no photo");
  assert.equal(err(null).status, 400);
});

test("the schema is closed and the prompt carries the scheme with its marks", () => {
  const closed = (o) => !o || typeof o !== "object" || ((o.type !== "object" || (o.additionalProperties === false && Object.keys(o.properties).every((k) => o.required.includes(k)))) && Object.values(o.properties ?? {}).every(closed) && closed(o.items));
  assert.ok(closed(RESULT_SCHEMA));
  const p = userPrompt(checkRequest({ question: "Explain", scheme: SCHEME, subject: "Biology", level: "GCSE", images: [IMG] }));
  assert.match(p, /Biology, GCSE/); assert.match(p, /3\. Fewer complexes form \(2 marks\)/); assert.match(p, /MARK SCHEME \(5 marks\)/);
});

const REQ = checkRequest({ question: "q", scheme: SCHEME, images: [IMG] });
const RAW = { legible: true, transcription: "The active site changes shape so the substrate no longer fits. Fewer complexes form.", feedback: "Good.", next_step: "Add the rate.", concerns: [],
  points: [{ index: 1, verdict: "met", awarded: 1, evidence: "the active site changes shape", comment: "Clear." }, { index: 2, verdict: "met", awarded: 1, evidence: "the substrate no longer fits", comment: "Yes." },
    { index: 3, verdict: "partly", awarded: 1, evidence: "Fewer complexes form", comment: "No mention of enzyme-substrate." }, { index: 4, verdict: "missed", awarded: 0, evidence: "", comment: "Not said." }] };

test("marks come out within the scheme and add up", () => {
  const r = normalise(RAW, REQ);
  assert.equal(r.awarded, 3); assert.equal(r.outOf, 5); assert.equal(r.provisional, true);
  assert.deepEqual(r.points.map((p) => [p.verdict, p.awarded]), [["met", 1], ["met", 1], ["partly", 1], ["missed", 0]]);
  assert.equal(r.feedback, "Good."); assert.equal(r.nextStep, "Add the rate.");
});

test("a model can't award more than a point is worth, or credit a point it didn't quote", () => {
  const big = normalise({ ...RAW, points: RAW.points.map((p) => ({ ...p, awarded: 99 })) }, REQ);
  assert.ok(big.points.every((p) => p.awarded <= p.marks) && big.awarded <= big.outOf);
  assert.equal(big.points[2].awarded, 1, "partly on a 2-mark point is below the maximum");
  const faked = normalise({ ...RAW, points: [{ ...RAW.points[0], evidence: "mitochondria produce ATP by oxidative phosphorylation" }, ...RAW.points.slice(1)] }, REQ);
  assert.equal(faked.points[0].verdict, "missed"); assert.equal(faked.points[0].awarded, 0); assert.match(faked.points[0].comment, /No matching words/);
  assert.equal(faked.awarded, 2);
  const one = normalise({ ...RAW, points: [{ index: 1, verdict: "partly", awarded: 1, evidence: "the active site changes shape", comment: "" }] }, REQ);
  assert.equal(one.points[0].verdict, "missed", "partly on a 1-mark point is not a thing");
  assert.equal(normalise({ legible: true, transcription: "x" }, REQ).awarded, 0, "missing points count as missed");
  assert.equal(normalise(null, REQ).awarded, null, "nothing read, nothing marked");
});

test("an unreadable photo is marked as nothing, not guessed", () => {
  const r = normalise({ ...RAW, legible: false, concerns: ["The photo is blurry"] }, REQ);
  assert.equal(r.legible, false); assert.equal(r.awarded, null); assert.ok(r.points.every((p) => p.awarded === 0)); assert.deepEqual(r.concerns, ["The photo is blurry"]);
  assert.match(resultHtml(r), /couldn't read that photo/);
});

test("quotes match on words, not punctuation or order of lines", () => {
  assert.ok(quoted("the substrate, no longer FITS", "...so the substrate no longer fits."));
  assert.ok(!quoted("", "anything")); assert.ok(!quoted("completely different words here", "the substrate no longer fits"));
});

test("the page shows the breakdown and escapes everything", () => {
  const html = resultHtml(normalise({ ...RAW, transcription: RAW.transcription + " <img src=x onerror=alert(1)>", feedback: "<b>hi</b>" }, REQ));
  assert.match(html, /3 <span>out of 5/); assert.match(html, /Got it · 1\/1/); assert.match(html, /Partly · 1\/2/); assert.match(html, /Missing · 0\/1/);
  assert.match(html, /provisional/i); assert.ok(!html.includes("<img") && !html.includes("<b>hi"));
});

test("marking it yourself sends nothing, with AI marking also offered", async () => {
  assert.equal(PHOTO_MARK_LIVE, true, "on since 29 Dec 2026: the server refuses it until the Anthropic key is set");
  const dom = new JSDOM("<main></main>"), view = dom.window.document.querySelector("main");
  await renderMark(view, { store: { mode: "cloud", session: () => { throw new Error("must not be called"); } } });
  assert.ok(view.querySelector("#pm-go"));
  const $ = (s) => view.querySelector(s), click = (el) => el.dispatchEvent(new dom.window.Event("click"));
  click($("#pm-self")); assert.match($("#pm-status").textContent, /question first/);
  $("#pm-q").value = "Why?"; $("#pm-s").value = SCHEME; $("#pm-a").value = "<b>the shape changes</b>";
  click($("#pm-self"));
  assert.ok(!$("#pm-out").innerHTML.includes("<b>the shape"), "escaped");
  view.querySelector('#pm-out input[value="2"]').checked = true;
  $("#pm-out [data-self]").dispatchEvent(new dom.window.Event("submit", { cancelable: true }));
  assert.match($("#pm-out").textContent, /2 out of 5/);
});

// the client: every failure becomes a message
const res = (status, body) => async () => ({ status, ok: status < 400, json: async () => body });
const store = { mode: "cloud", session: async () => ({ access_token: "t" }), refreshSession: async () => null };
const send = (r) => markPhoto(store, { question: "q", scheme: SCHEME, images: [IMG] }, { fetch: r, url: "https://x.supabase.co", anonKey: "k", online: () => true });
test("a result comes back; a function that isn't deployed or is switched off says so; nothing throws raw", async () => {
  const good = await send(res(200, { result: normalise(RAW, REQ), usage: { used: 1, allowance: 5 } }));
  assert.equal(good.result.awarded, 3);
  const miss = await send(res(404, { message: "Requested function was not found" })).catch((e) => e);
  assert.equal(miss.kind, "missing"); assert.equal(miss.message, MSG.missing);
  const off = await send(res(503, { error: "x", reason: "feature_off" })).catch((e) => e);
  assert.equal(off.kind, "off"); assert.equal(off.message, MSG.off);
  const aiOff = await send(res(503, { error: "x", reason: "ai_off" })).catch((e) => e);
  assert.equal(aiOff.kind, "off");
  const cap = await send(res(429, { error: "You've used your 3 free AI tutor conversations this month.", reason: "allowance", upgrade: true })).catch((e) => e);
  assert.equal(cap.kind, "error"); assert.equal(cap.upgrade, true); assert.match(cap.message, /used your 3/);
  const junk = await send(res(200, { nope: 1 })).catch((e) => e);
  assert.equal(junk.message, MSG.unreadable);
  const out = await markPhoto({ mode: "local" }, { question: "q", scheme: SCHEME, images: [IMG] }).catch((e) => e);
  assert.equal(out.kind, "signin");
  assert.equal(failure({ status: 500, message: "boom" }).message, "boom");
});

// the function and its controls
const fn = readFileSync(new URL("../supabase/functions/photo-mark/index.ts", import.meta.url), "utf8");
test("the function is off until the owner's secret says on, and checked before anything is claimed or sent", () => {
  assert.match(fn, /GRADIFY_PHOTO_MARK"\) \?\? "off"\) !== "on"/);
  const off = fn.indexOf('reason: "feature_off" }, 503');
  assert.ok(off > 0 && off < fn.indexOf("req.json()") && fn.indexOf("req.json()") < fn.indexOf("runAi("), "flag, then the request check, then the ledger");
  assert.ok(fn.indexOf("auth.getUser()") < off, "signed-in first");
  assert.match(fn, /mode: "photomark"/); assert.doesNotMatch(fn, /\.from\(/, "saves nothing");
  assert.equal([...fn.matchAll(/\badmin\b/g)].length, [...fn.matchAll(/const admin = createClient|ledger\(admin, user\.id\)/g)].length, "service role only for the ledger");
});
test("the function's shared copy is exact, and the ledger counts it as its own, Ultra-only use", () => {
  assert.equal(readFileSync("supabase/functions/_shared/photomark.js", "utf8"), readFileSync("kit/learning/photomark.js", "utf8"));
  assert.match(readFileSync("supabase/functions/_shared/ai.js", "utf8"), /photomark: "photomark"/);
});
test("a refused claim stops before Claude is called, and a good one marks through the ledger", async () => {
  const calls = []; const deps = (claim) => ({ claim: async () => claim, settle: async (id, t) => { calls.push(["settle", t.outcome]); } });
  let called = 0;
  const off = await runAi(deps({ reason: "ai_off" }), { mode: "mark", call: async () => { called++; } });
  assert.equal(off.status, 503); assert.equal(called, 0);
  const claim = { usage_id: "u1", plan: "free", used: 1, allowance: 3, model: "m" };
  const ok = await runAi(deps(claim), { mode: "mark", call: async () => ({ model: "m", stop_reason: "end_turn", usage: { input_tokens: 10, output_tokens: 5 }, content: [{ type: "text", text: JSON.stringify(RAW) }] }),
    parse: (msg) => ({ result: normalise(JSON.parse(msg.content[0].text), REQ) }) });
  assert.equal(ok.status, 200); assert.equal(ok.body.result.awarded, 3); assert.equal(ok.body.usage.feature, "tutor"); assert.deepEqual(calls.at(-1), ["settle", "ok"]);
});

test("with no Anthropic key, a claim is refused as AI off and the database is never asked", async () => {
  const { ledger } = await import("../supabase/functions/_shared/ai.js");
  let asked = 0;
  globalThis.Deno = { env: { get: () => undefined } };
  try {
    assert.deepEqual(await ledger({ rpc: async () => { asked++; return { data: [] }; } }, "u").claim({ mode: "photomark" }), { reason: "ai_off" });
  } finally { delete globalThis.Deno; }
  assert.equal(asked, 0);
});
