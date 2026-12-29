// Recordings as sources: the parts that need no browser (kit/notes/audio.js) and the transcribe function's switches.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isRecording, wavBytes, pieces, toMono, transcribe, PIECE_SECS, RATE } from "../kit/notes/audio.js";

test("what counts as a recording", () => {
  assert.ok(isRecording({ name: "lecture.M4A", type: "" })); assert.ok(isRecording({ name: "x", type: "video/mp4" })); assert.ok(isRecording({ name: "a.mp3", type: "audio/mpeg" }));
  assert.ok(!isRecording({ name: "notes.pdf", type: "application/pdf" })); assert.ok(!isRecording({ name: "p.png", type: "image/png" }));
});
test("a WAV has a correct header and the samples as 16-bit audio", () => {
  const b = wavBytes(new Float32Array([0, 1, -1, 0.5]), 16000), v = new DataView(b.buffer), s = (o, n) => String.fromCharCode(...b.subarray(o, o + n));
  assert.equal(s(0, 4), "RIFF"); assert.equal(s(8, 4), "WAVE"); assert.equal(v.getUint32(24, true), 16000); assert.equal(v.getUint16(22, true), 1); assert.equal(v.getUint32(40, true), 8); assert.equal(b.length, 44 + 8);
  assert.equal(v.getInt16(46, true), 32767); assert.equal(v.getInt16(48, true), -32768);
});
test("cutting into pieces covers every sample once; stereo at 48 kHz comes down to mono 16 kHz", () => {
  const ps = pieces(RATE * PIECE_SECS * 2 + 5); assert.equal(ps.length, 3); assert.deepEqual(ps[0], [0, RATE * PIECE_SECS]); assert.equal(ps.at(-1)[1], RATE * PIECE_SECS * 2 + 5); assert.equal(ps[1][0], ps[0][1]);
  const l = new Float32Array(48000).fill(1), r = new Float32Array(48000).fill(0), m = toMono([l, r], 48000);
  assert.equal(m.length, 16000); assert.ok(Math.abs(m[100] - 0.5) < 1e-6);
});
test("transcribing sends each piece with its length, in order, and joins the text", async () => {
  const sent = [], samples = new Float32Array(RATE * PIECE_SECS + RATE * 10), prog = [];
  const text = await transcribe(samples, async (blob, secs) => { sent.push([blob.type, secs]); return ` part ${sent.length} `; }, (a, b) => prog.push([a, b]));
  assert.deepEqual(sent, [["audio/wav", PIECE_SECS], ["audio/wav", 10]]); assert.equal(text, "part 1 part 2"); assert.deepEqual(prog.at(-1), [2, 2]);
});
test("the function is off until switched on, needs a sign-in, and counts before it sends", () => {
  const f = readFileSync(new URL("../supabase/functions/transcribe/index.ts", import.meta.url), "utf8");
  assert.ok(f.indexOf('TRANSCRIBE_ENABLED') < f.indexOf("auth.getUser()"), "off is decided before anything else");
  assert.ok(f.indexOf("transcribe_take_for") < f.indexOf('Deno.env.get("OPENAI_API_KEY")'), "the allowance is claimed before the provider is called"); assert.match(f, /transcribe_give_back/);
});

test("cancelling stops before the next piece is sent and keeps nothing", async () => {
  const ctl = new AbortController(); let sent = 0;
  await assert.rejects(transcribe(new Float32Array(RATE * PIECE_SECS * 3), async () => { sent++; ctl.abort(); return "x"; }, () => {}, ctl.signal), (e) => e.cancelled === true);
  assert.equal(sent, 1);
});
test("record panel helpers", async () => {
  const { clock, words } = await import("../kit/app/record-panel.js");
  assert.equal(clock(83), "1:23"); assert.equal(clock(5), "0:05"); assert.equal(words("  one two\nthree "), 3); assert.equal(words(""), 0);
});
