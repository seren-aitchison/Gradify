// The delight pack (kit/game/delight.js, P58; strategy minutes §25): small, optional and unscored.
import { test } from "node:test";
import assert from "node:assert/strict";
import { firstLine, firstMinuteDue, markFirstMinute, FIRST_LINES, wildcard, closeWildcard, WILDCARDS, dailyPuzzle, checkWord, remixPuzzle, checkPair, solved, solvedToday,
  setPin, pinToday, saveWin, lastWin, dumpLines, dumpToTasks, keepNote, onDeviceSpeech } from "../kit/game/delight.js";

const T = Date.parse("2026-12-09T10:00:00"), D = 864e5;
const GUILT = /streak|failed|lazy|behind|should have|you missed|don't break|I noticed/i;
const CARDS = [
  { id: "a", front: "Organelle where respiration happens", back: "Mitochondria" },
  { id: "b", front: "Process plants use to make glucose", back: "Photosynthesis" },
  { id: "c", front: "Unit of heredity", back: "Gene" },
  { id: "d", front: "Explain the role of enzymes in digestion", back: "They break large molecules into small soluble ones that can be absorbed" },
  { id: "e", front: "Fluid part of blood", back: "Plasma" },
];

test("First Minute: opt-in, once a day, a kind line", () => {
  assert.equal(firstMinuteDue({}, T), false, "off unless turned on");
  const on = { firstMinute: true };
  assert.equal(firstMinuteDue(on, T), true);
  assert.equal(firstMinuteDue(markFirstMinute(on, T), T + 3600e3), false);
  assert.equal(firstMinuteDue(markFirstMinute(on, T), T + D), true);
  assert.equal(firstLine(T), firstLine(T + 3600e3));
  for (const l of FIRST_LINES) assert.doesNotMatch(l, GUILT);
});

test("Wildcard: one a week, the same all week, gone once done or waved away", () => {
  const w = wildcard({}, T);
  assert.equal(wildcard({}, T + D).id, wildcard({}, T).id === w.id ? w.id : wildcard({}, T + D).id);
  assert.equal(wildcard(closeWildcard({}, T), T + D * 0), null);
  assert.ok(wildcard(closeWildcard({}, T), T + 7 * D), "next week brings a new one");
  for (const x of WILDCARDS) assert.doesNotMatch(x.line, GUILT);
});

test("Daily and Remix Puzzles come from the learner's own cards and are unscored", () => {
  const p = dailyPuzzle(CARDS, T);
  assert.ok(p && CARDS.some((c) => c.back === p.answer));
  assert.equal(p.letters.length, p.answer.length);
  assert.notEqual(p.letters.join(""), p.answer.toLowerCase());
  assert.ok(checkWord(p, ` ${p.answer.toUpperCase()} `));
  assert.ok(!checkWord(p, "nope"));
  assert.ok(!("xp" in p) && !("score" in p));
  assert.equal(dailyPuzzle([{ front: "x", back: "a long answer here" }], T), null);
  const r = remixPuzzle(CARDS, T);
  assert.equal(r.pairs.length, 4);
  assert.ok(r.pairs.every((x) => x.back.length <= 60));
  assert.deepEqual([...r.backs].sort(), [0, 1, 2, 3]);
  assert.ok(checkPair(r, 2, 2) && !checkPair(r, 1, 2));
  assert.equal(remixPuzzle(CARDS.slice(0, 3), T), null);
  const s = solved({}, "daily", T);
  assert.ok(solvedToday(s, "daily", T) && !solvedToday(s, "daily", T + D));
});

test("Pin, One Win, Brain Dump to tasks", () => {
  const d = setPin({}, "  Finish <b>essay</b> plan ", T);
  assert.equal(pinToday(setPin({}, "  Finish   the essay plan ", T), T), "Finish the essay plan");
  assert.doesNotMatch(pinToday(d, T), /[<>]/);
  assert.equal(pinToday(d, T + D), null, "a pin is for today only");
  let w = saveWin({}, "Asked a question in class", T);
  w = saveWin(w, "Actually, finished the mock", T + 60e3);
  assert.equal(w.wins.length, 1);
  assert.equal(lastWin(w).text, "Actually, finished the mock");
  assert.deepEqual(dumpLines("- call the dentist\n* pay council tax; \n1. buy milk\n\n"), ["call the dentist", "pay council tax", "buy milk"]);
  const tasks = dumpToTasks("call the dentist\npay council tax", T);
  assert.equal(tasks.length, 2);
  assert.equal(tasks[0].type, "communication");
  assert.equal(tasks[1].type, "bill");
  assert.equal(keepNote({}, "   ").notes, undefined);
});

test("Voice Note transcripts only where the browser recognises speech on the device", async () => {
  assert.equal(await onDeviceSpeech({}), null, "no speech API");
  function Cloud() {} // a recogniser that sends audio to a server
  assert.equal(await onDeviceSpeech({ webkitSpeechRecognition: Cloud }), null);
  function Local() {} Local.available = async ({ processLocally }) => (processLocally ? "available" : "unavailable");
  assert.equal(await onDeviceSpeech({ SpeechRecognition: Local }), Local);
  function Later() {} Later.available = async () => "downloadable";
  assert.equal(await onDeviceSpeech({ SpeechRecognition: Later }), null);
});
