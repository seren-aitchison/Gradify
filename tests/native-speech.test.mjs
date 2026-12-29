// The phone app's speech recogniser stand-in (kit/native/speech.js): the site's recording, voice answers and dictation read the
// browser's SpeechRecognition, which a phone's web view lacks. With a fake plugin: partial results, a stop, a refusal, a restart.
import test from "node:test";
import assert from "node:assert/strict";

const fake = (perm = "granted") => {
  const L = {}, calls = [];
  return { calls, L, plugin: { requestPermissions: async () => ({ speechRecognition: perm }), addListener: async (n, f) => { L[n] = f; return { remove() { delete L[n]; } }; },
    start: async (o) => { calls.push(["start", o]); }, stop: async () => { calls.push(["stop"]); L.listeningState?.({ status: "stopped" }); } } };
};
const app = (plugin) => { globalThis.Capacitor = { isNativePlatform: () => true, getPlatform: () => "ios", Plugins: { SpeechRecognition: plugin } }; };
const { NativeSpeechRecognition: SR, install } = await import("../kit/native/speech.js");
const tick = () => new Promise((r) => setTimeout(r, 5));

test("installs only in the app, only when the plugin is there, and never over a real recogniser", () => {
  const w = {};
  globalThis.Capacitor = undefined; assert.equal(install(w), false);
  app(null); assert.equal(install(w), false);
  app(fake().plugin); assert.equal(install(w), true); assert.equal(w.SpeechRecognition, SR); assert.equal(w.webkitSpeechRecognition, SR);
  assert.equal(install({ webkitSpeechRecognition: class {} }), false);
});

test("start asks the phone, listens with the page's language, and partial text arrives as interim results then a final one on stop", async () => {
  const f = fake(); app(f.plugin);
  const r = new SR(); r.lang = "en-GB"; r.interimResults = true; r.continuous = true;
  const seen = [], events = [];
  r.onresult = (e) => seen.push([e.results[e.resultIndex][0].transcript, e.results[e.resultIndex].isFinal]);
  r.onstart = () => events.push("start"); r.onend = () => events.push("end");
  r.start(); await tick();
  assert.deepEqual(f.calls[0], ["start", { language: "en-GB", partialResults: true, popup: false, maxResults: 1 }]);
  f.L.partialResults({ matches: ["the court"] }); f.L.partialResults({ matches: ["the court of appeal"] });
  r.stop(); await tick();
  assert.deepEqual(seen, [["the court", false], ["the court of appeal", false], ["the court of appeal", true]]);
  assert.deepEqual(events, ["start", "end"]);
});

test("a page that wants only final text gets one result, and a continuous page can start the next session from onend", async () => {
  const f = fake(); app(f.plugin);
  const r = new SR(); const seen = [];
  r.onresult = (e) => seen.push(e.results[0][0].transcript + ":" + e.results[0].isFinal);
  let again = 0; r.onend = () => { if (!again++) r.start(); };
  r.start(); await tick();
  f.L.partialResults({ matches: ["hello"] }); f.L.listeningState({ status: "stopped" }); await tick();
  assert.deepEqual(seen, ["hello:true"]);
  assert.equal(f.calls.filter((c) => c[0] === "start").length, 2, "restarted from onend");
});

test("silence ends with no-speech, and a refused microphone reports not-allowed", async () => {
  let f = fake(); app(f.plugin);
  let r = new SR(), err = []; r.onerror = (e) => err.push(e.error);
  r.start(); await tick(); f.L.listeningState({ status: "stopped" }); await tick();
  assert.deepEqual(err, ["no-speech"]);
  f = fake("denied"); app(f.plugin);
  r = new SR(); err = []; r.onerror = (e) => err.push(e.error); let ended = false; r.onend = () => { ended = true; };
  r.start(); await tick();
  assert.deepEqual(err, ["not-allowed"]); assert.ok(ended); assert.equal(f.calls.length, 0, "never started");
});

test("abort stops quietly with 'aborted', and the pages that read SpeechRecognition early import the stand-in first", async () => {
  const f = fake(); app(f.plugin);
  const r = new SR(), err = []; r.onerror = (e) => err.push(e.error); r.start(); await tick(); r.abort();
  assert.deepEqual(err, ["aborted"]);
  const { readFileSync } = await import("node:fs");
  for (const p of ["kit/app/life-tools.js", "kit/notes/jot.js"]) assert.match(readFileSync(p, "utf8").split("\n").filter((l) => l.startsWith("import "))[0], /native\/speech\.js/, p);
  assert.match(readFileSync("kit/native/bridge.js", "utf8"), /installSpeech\(\)/);
  assert.equal((readFileSync(".github/workflows/native.yml", "utf8").match(/speech-recognition@7/g) || []).length, 2);
  assert.match(readFileSync("ios/App/App/Info.plist", "utf8"), /NSSpeechRecognitionUsageDescription/);
});
