// Live quiz game: the rules (kit/live/game.js), the host and player controllers (kit/live/host.js, player.js) played
// against each other over an in-memory network (kit/live/net.js), with a manual clock. No browser, no Supabase.
import { test } from "node:test";
import assert from "node:assert/strict";
import { Game, buildQuestions, typedMatch, typedKey, listItems, pollQuestion, acceptedAnswers, points, makeCode, normCode, cleanName, ALPHABET, GRACE_MS } from "../kit/live/game.js";
import { startHost } from "../kit/live/host.js";
import { joinGame } from "../kit/live/player.js";
import { memoryHub, realtimeTransport, MAX_MESSAGE } from "../kit/live/net.js";

const rng = (seed = 1) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const cards = ["Mitochondria", "Nucleus", "Ribosome", "Golgi body", "Chloroplast", "Vacuole"].map((b, i) => ({ id: `c${i}`, front: `Which organelle: function ${i}?`, back: b, topic: i < 3 ? "Cells" : "Plants" }));
const questions = (n = 3) => buildQuestions(cards, { count: n, rand: rng(7) }).questions;
const flush = async () => { for (let i = 0; i < 12; i++) await Promise.resolve(); };

// a clock and timers a test controls
function clock() {
  let t = 0, id = 0; const pending = new Map();
  return { now: () => t, setTimeout: (f, ms) => { pending.set(++id, { f, at: t + ms }); return id; }, clearTimeout: (i) => pending.delete(i),
    async tick(ms) { t += ms; for (const [i, p] of [...pending]) if (p.at <= t) { pending.delete(i); p.f(); } await flush(); } };
}

test("codes are six unambiguous characters, and typed codes are tidied or refused", () => {
  const c = makeCode(rng(3)); assert.equal(c.length, 6); assert.ok([...c].every((ch) => ALPHABET.includes(ch)));
  assert.ok(!/[01IO]/.test(ALPHABET), "no look-alike characters");
  assert.equal(normCode(" ab-cd 23 "), "ABCD23"); assert.equal(normCode("ABCD2"), ""); assert.equal(normCode("ABCD0I"), ""); assert.equal(normCode(null), "");
  assert.equal(new Set(Array.from({ length: 200 }, () => makeCode())).size > 190, true, "real randomness gives different codes");
});

test("nicknames: no tags or control characters, one line, 20 characters, emoji never cut", () => {
  assert.equal(cleanName("  <b>Sam</b>\n  Jones  "), "Sam Jones"); assert.equal(cleanName("\u0000\u0007"), ""); assert.equal(cleanName(null), "");
  assert.equal(Array.from(cleanName("x".repeat(40))).length, 20);
  assert.equal(Array.from(cleanName("😀".repeat(30))).length, 20, "20 emoji, none split");
  assert.equal(cleanName('a"b`c\\d'), "abcd");
});

test("questions: right answer among the options, wrong options from other cards, same topic preferred, nothing repeated", () => {
  const { questions: qs } = buildQuestions(cards, { count: 6, rand: rng(11) });
  assert.equal(qs.length, 6);
  for (const q of qs) {
    const card = cards.find((c) => c.id === q.cardId);
    assert.equal(q.options[q.answer], card.back); assert.equal(q.options.length, 4); assert.equal(new Set(q.options.map((o) => o.toLowerCase())).size, 4, "no two options alike");
  }
  const cells = qs.find((q) => q.cardId === "c0"); assert.ok(cells.options.filter((o) => ["Nucleus", "Ribosome"].includes(o)).length === 2, "the same-topic cards are the first choice of wrong options");
  assert.equal(new Set(qs.map((q) => q.prompt)).size, 6);
  const few = buildQuestions(cards.slice(0, 2)); assert.equal(few.questions.length, 0); assert.match(few.reason, /at least three/);
  const dupes = buildQuestions([...cards, { front: "Which organelle: function 0?", back: "Different" }]); assert.equal(dupes.dropped, 1, "a repeated question is dropped");
  assert.equal(buildQuestions([{ front: "q", back: "x".repeat(200) }, ...cards]).dropped, 1, "an answer too long to be an option is dropped");
  assert.equal(buildQuestions(cards.map((c) => ({ ...c, back: "Same" }))).questions.length, 0, "all answers the same: nothing to choose between");
});

test("scoring: 1000 to 500 by speed, nothing for wrong or late, streak bonus capped", () => {
  assert.equal(points(0, 20000), 1000); assert.equal(points(10000, 20000), 750); assert.equal(points(20000, 20000), 500); assert.equal(points(99999, 20000), 500);
  assert.equal(points(0, 20000, 2), 1100); assert.equal(points(0, 20000, 50), 1250, "streak bonus stops at 250");
});

test("a game: lobby, join rules, answers counted once, scores, ties, and the end", () => {
  let t = 0; const g = new Game({ questions: questions(2), limitMs: 20000, now: () => t });
  assert.equal(g.join("short", "A").reason, "bad_id"); assert.equal(g.join("player-one", "<>").reason, "no_name");
  assert.equal(g.join("player-one", "Sam").name, "Sam"); assert.equal(g.join("player-two", "sam").name, "sam 2", "names are unique, ignoring case");
  assert.equal(g.join("player-three", "Kit").ok, true);
  assert.equal(g.join("player-one", "Whoever").again, true, "the same id coming back is the same player");
  assert.equal(new Game({ questions: questions(1) }).start(), false, "can't start with nobody in");
  assert.equal(g.start(), true); assert.equal(g.start(), false);
  assert.equal(g.join("late-player", "Late").reason, "started", "no joining once it's underway");
  const q = g.current, right = q.answer, wrong = (right + 1) % q.options.length;
  assert.equal(g.answer("nobody-here", 0, right).reason, "unknown"); assert.equal(g.answer("player-one", 5, right).reason, "closed", "wrong question number");
  assert.equal(g.answer("player-one", 0, 99).reason, "bad_choice"); assert.equal(g.answer("player-one", 0, 1.5).reason, "bad_choice"); assert.equal(g.answer("player-one", 0, "1").reason, "bad_choice");
  t = 2000; assert.equal(g.answer("player-one", 0, right).ok, true);
  assert.equal(g.answer("player-one", 0, wrong).reason, "already", "the first answer is the answer");
  t = 10000; assert.equal(g.answer("player-two", 0, right).ok, true);
  t = 20000 + GRACE_MS + 1; assert.equal(g.answer("player-three", 0, right).reason, "late");
  assert.equal(g.allAnswered(), false);
  const r = g.close();
  assert.equal(r.per.Sam.gain, points(2000, 20000)); assert.equal(r.per["sam 2"].gain, points(10000, 20000)); assert.equal(r.per.Kit.gain, 0);
  assert.equal(r.counts[right], 2); assert.deepEqual(r.board.map((b) => b.name), ["Sam", "sam 2", "Kit"]);
  assert.equal(g.close(), r, "closing twice changes nothing"); assert.equal(g.answer("player-three", 0, right).reason, "closed");
  assert.equal(g.next(), true); assert.equal(g.phase, "question"); t += 1000;
  g.answer("player-one", 1, g.current.answer); g.answer("player-two", 1, g.current.answer); g.answer("player-three", 1, g.current.answer);
  assert.equal(g.allAnswered(), true);
  const r2 = g.close(); assert.equal(r2.per.Sam.gain, points(1000, 20000, 1), "streak bonus on the second in a row"); assert.equal(r2.last, true);
  assert.equal(g.next(), true); assert.equal(g.phase, "done"); assert.equal(g.next(), false);
  assert.equal(g.board()[0].name, "Sam"); assert.equal(g.hardest(1).length, 1);
  const tie = new Game({ questions: questions(1), now: () => 0 }); tie.join("player-aaa", "A"); tie.join("player-bbb", "B"); tie.start(); tie.close();
  assert.deepEqual(tie.board().map((b) => b.rank), [1, 1], "equal scores share a rank");
});

test("a full or kicked game: the cap holds, and a kicked player is gone", () => {
  const g = new Game({ questions: questions(1), maxPlayers: 2 });
  g.join("player-aaa", "A"); g.join("player-bbb", "B"); assert.equal(g.join("player-ccc", "C").reason, "full");
  assert.equal(g.kick("a"), true); assert.equal(g.kick("A"), false); assert.equal(g.join("player-ccc", "C").ok, true);
  assert.throws(() => new Game({ questions: [] }), /at least one question/);
  assert.equal(new Game({ questions: questions(1), limitMs: 10 }).limitMs, 5000, "the timer has a floor"); assert.equal(new Game({ questions: questions(1), limitMs: 1e9 }).limitMs, 120000);
});

// ---- host and players playing each other ----
async function room({ n = 3, qs = 2, limitMs = 20000 } = {}) {
  const hub = memoryHub(), clk = clock(), game = new Game({ questions: questions(qs), limitMs, now: clk.now }), code = makeCode(rng(5));
  const host = startHost({ game, transport: hub.transport(), code, timers: clk });
  const players = [];
  for (let i = 0; i < n; i++) { const states = []; const p = joinGame({ transport: hub.transport(), code, name: `P${i + 1}`, pid: `player-id-${i + 1}`, onState: (s) => states.push(s.phase), timers: clk }); p.states = states; players.push(p); }
  await flush();
  return { hub, clk, game, code, host, players };
}

test("a whole game over the wire: join, start, answer, reveal, leaderboard, finish", async () => {
  const { clk, host, game, players } = await room();
  assert.deepEqual(players.map((p) => p.state.phase), ["lobby", "lobby", "lobby"]); assert.deepEqual(players[0].state.players, ["P1", "P2", "P3"]);
  assert.equal(host.start(), true); await flush();
  assert.ok(players.every((p) => p.state.phase === "question" && p.state.prompt && p.state.options.length === 4), "everyone is asked");
  assert.ok(players.every((p) => !("answer" in p.state)), "the right answer is not sent with the question");
  assert.ok(!JSON.stringify(players[0].state).includes(`"answer"`));
  const right = game.current.answer;
  await clk.tick(1000); players[0].answer(right); await flush();
  assert.equal(players[0].state.phase, "answered"); assert.equal(players[0].answer(0), false, "can't answer twice");
  await clk.tick(2000); players[1].answer((right + 1) % 4); await flush();
  assert.equal(host.status().answered, 2);
  await clk.tick(2000); players[2].answer(right); await flush();   // the last answer closes the question early
  assert.ok(players.every((p) => p.state.phase === "reveal"), "closed as soon as everyone had answered");
  assert.equal(players[0].state.answer, right); assert.equal(players[0].state.result.right, true); assert.equal(players[1].state.result.right, false); assert.equal(players[0].state.result.rank, 1);
  assert.equal(players[0].state.board.length, 3);
  assert.equal(host.next(), true); await flush(); assert.equal(players[0].state.phase, "question"); assert.equal(players[0].state.i, 1);
  await clk.tick(20000); await flush();   // nobody answers: the timer closes it
  assert.equal(players[0].state.phase, "reveal"); assert.equal(players[0].state.last, true); assert.equal(players[0].state.result.right, false);
  host.next(); await flush();
  assert.ok(players.every((p) => p.state.phase === "done")); assert.equal(players[0].state.result.rank, 1); assert.ok(players[0].state.board.length <= 10); assert.ok(players[0].state.hardest.length >= 1);
});

test("abuse: strangers, wrong codes, oversized and malformed messages change nothing; faked 'game over' notices can be shrugged off", async () => {
  const { hub, clk, game, code, host, players } = await room({ n: 2 });
  const stranger = hub.transport(); host.start(); await flush();
  const before = JSON.stringify(host.status());
  const right = game.current.answer;
  stranger.send({ t: "answer", code, pid: "not-a-player", i: 0, c: right });
  stranger.send({ t: "answer", code: "WRONG2", pid: "player-id-1", i: 0, c: right });
  stranger.send({ t: "answer", code, pid: "player-id-1", i: 0, c: "0; drop" });
  stranger.send({ t: "answer", code, pid: "player-id-1", i: 0, c: right, pad: "x".repeat(MAX_MESSAGE) });
  stranger.send("nonsense"); stranger.send(null); stranger.send({ t: "join", code, pid: "late-joiner-1", name: "Late" });
  await flush(); assert.equal(JSON.stringify(host.status()), before.replace(/"answered":0/, '"answered":0'), "nothing moved");
  assert.equal(game.players.has("late-joiner-1"), false, "no joining mid-game");
  // the channel is shared, so a stranger CAN send what looks like "the game is over" or "you were removed" (docs/LIVE-GAME.md).
  // It changes nothing on the host, and the player can simply rejoin: the host's own list is what counts
  stranger.send({ t: "end", code }); await flush();
  assert.equal(players[0].state.phase, "ended"); assert.equal(players[0].state.canRejoin, true);
  assert.equal(players[0].rejoin(), true); await flush();
  assert.equal(players[0].state.phase, "question", "back in, shown the question that's open"); assert.equal(game.players.size, 2);
  stranger.send({ t: "kicked", name: "P2", code }); await flush(); assert.equal(players[1].state.phase, "ended");
  assert.equal(game.players.has("player-id-2"), true, "the host never removed them"); players[1].rejoin(); await flush(); assert.equal(players[1].state.phase, "question");
  void clk;
});

test("a late arrival is told no; a player who loses connection and returns picks up where the game is", async () => {
  const { hub, clk, code, host, game } = await room({ n: 2 });
  host.start(); await flush();
  const states = []; const late = joinGame({ transport: hub.transport(), code, name: "Late", pid: "late-player-1", onState: (s) => states.push(s), timers: clk, retryMs: 1000, tries: 2 }); await flush();
  assert.equal(late.state.phase, "refused"); assert.match(late.state.reason, /already started/);
  const back = joinGame({ transport: hub.transport(), code, name: "P1", pid: "player-id-1", timers: clk }); await flush();
  assert.equal(back.state.phase, "question", "the same id is let back in, and shown the open question"); assert.equal(back.state.name, "P1");
  assert.equal(game.players.size, 2);
});

test("joining the wrong game: nobody answers, and the player is told", async () => {
  const hub = memoryHub(), clk = clock(), p = joinGame({ transport: hub.transport(), code: "ZZZZZZ", name: "Sam", timers: clk, retryMs: 1000, tries: 3 });
  await clk.tick(1000); await clk.tick(1000); await clk.tick(1000); await clk.tick(1000);
  assert.equal(p.state.phase, "refused"); assert.match(p.state.reason, /Nobody answered/);
});

test("the host can remove a player and end the game", async () => {
  const { host, players, game } = await room({ n: 2 });
  assert.equal(host.kick("P2"), true); await flush();
  assert.equal(players[1].state.phase, "ended"); assert.match(players[1].state.reason, /removed/); assert.equal(game.players.size, 1); assert.deepEqual(players[0].state.players, ["P1"]);
  host.end(); await flush(); assert.equal(players[0].state.phase, "ended"); assert.match(players[0].state.reason, /ended/);
});

test("the real transport: connects on a named channel, sends and hears broadcasts, and says so when it can't connect", async () => {
  const log = [];
  const fake = (status) => ({ channel(name, opts) { log.push(["channel", name, opts.config.broadcast.self]); const ch = { on(kind, filter, cb) { ch.cb = cb; log.push(["on", kind, filter.event]); return ch; }, subscribe(f) { setTimeout(() => f(status), 0); return ch; }, send(m) { log.push(["send", m.event, m.payload.t]); return Promise.resolve("ok"); } }; return ch; }, removeChannel() { log.push(["removed"]); } });
  const c = fake("SUBSCRIBED"), t = await realtimeTransport(c, "ABCD23"); const heard = []; t.on((m) => heard.push(m));
  t.send({ t: "hello" }); t.close();
  assert.deepEqual(log, [["channel", "live:ABCD23", false], ["on", "broadcast", "m"], ["send", "m", "hello"], ["removed"]]);
  await assert.rejects(realtimeTransport(fake("CHANNEL_ERROR"), "ABCD23"), /Couldn't connect/);
  await assert.rejects(realtimeTransport({ channel: () => ({ on() { return this; }, subscribe() { return this; } }) }, "ABCD23", { timeoutMs: 20 }), /Couldn't connect/);
});

test("the screens escape everything a player or a card can type, and never show the answer during a question", async () => {
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM("<!doctype html><div id='v'></div>", { url: "https://getgradify.com/app.html" });
  Object.assign(globalThis, { window: dom.window, document: dom.window.document, location: dom.window.location, localStorage: dom.window.localStorage });
  const { drawPlayer } = await import("../kit/app/live-views.js");
  const v = document.getElementById("v"), evil = `<img src=x onerror="alert(1)">`;
  drawPlayer(v, {}, { phase: "question", name: evil, i: 0, total: 2, prompt: evil, options: [evil, "b", "c", "d"] });
  assert.equal(v.querySelectorAll("img, script, [onerror]").length, 0, "no element made from typed text");
  assert.equal(v.querySelectorAll("button[data-pick]").length, 4); assert.ok(v.textContent.includes(evil), "shown as text");
  drawPlayer(v, {}, { phase: "lobby", name: evil, players: [evil] }); assert.equal(v.querySelectorAll("img").length, 0);
  drawPlayer(v, {}, { phase: "reveal", name: "A", options: ["x", "y"], answer: 1, result: { right: false, picked: 0, score: 0, rank: 2 } });
  assert.match(v.textContent, /The answer was y/); assert.match(v.textContent, /2nd/);
  drawPlayer(v, {}, { phase: "ended", reason: "The host ended the game.", canRejoin: true }); assert.equal(v.querySelectorAll("[data-rejoin]").length, 1);
  drawPlayer(v, {}, { phase: "refused", reason: evil }); assert.equal(v.querySelectorAll("img").length, 0);
});

test("the correct screen has an illustration below it, a streak shows a flame, and the wrong screen still names the answer", async () => {
  const { JSDOM } = await import("jsdom");
  const dom = new JSDOM("<!doctype html><div id='v'></div>", { url: "https://getgradify.com/app.html" });
  Object.assign(globalThis, { window: dom.window, document: dom.window.document, location: dom.window.location, localStorage: dom.window.localStorage });
  const { drawPlayer } = await import("../kit/app/live-views.js");
  const v = document.getElementById("v");
  drawPlayer(v, {}, { phase: "reveal", name: "A", options: ["x", "y"], answer: 0, result: { right: true, gain: 940, streak: 4, score: 3000, rank: 1 } });
  assert.match(v.textContent, /Correct!/); assert.match(v.textContent, /\+940/); assert.match(v.textContent, /4 in a row/);
  const hero = v.querySelector(".lg-hero svg.g-art"); assert.ok(hero, "an illustration");
  assert.ok(v.querySelector(".lg-gain").compareDocumentPosition(hero) & 4, "the illustration comes after the text");
  drawPlayer(v, {}, { phase: "reveal", name: "A", options: ["x", "y"], answer: 1, result: { right: false, picked: 0, score: 0, rank: 3 } });
  assert.ok(v.querySelector(".lg-hero svg.g-art")); assert.match(v.textContent, /The answer was y/);
  drawPlayer(v, {}, { phase: "reveal", name: "A", options: ["x", "y"], answer: 1, result: null }); assert.match(v.textContent, /Time's up/);
});

test("the look is Gradify's: no game-show primaries, colours from the brand", async () => {
  const src = (await import("node:fs")).readFileSync(new URL("../kit/app/live-views.js", import.meta.url), "utf8");
  for (const old of ["#e21b3c", "#1368ce", "#26890c", "#00897b"]) assert.ok(!src.includes(old), `${old} is a game-show colour`);
  assert.ok(src.includes("#4641ff") && src.includes("var(--panel"), "indigo and the theme's own surface");
});

test("the join link has a QR code that is the same link; sounds are data, mutable, and quiet without audio", async () => {
  const { qrMatrix } = await import("../kit/wallet/qr.js");
  const m = qrMatrix("https://getgradify.com/app.html#/live/join/K7M2QX"); assert.ok(m.length >= 21 && m.length === m[0].length);
  const { CUES, cue, cueFor, isMuted, setMuted } = await import("../kit/live/sounds.js");
  for (const [name, c] of Object.entries(CUES)) assert.ok(c.notes.length && c.notes.every((f) => f > 100 && f < 2000) && c.len < 0.6, name);
  assert.equal(cueFor("lobby:", "question:0"), "start"); assert.equal(cueFor("question:0", "question:0"), "");
  assert.equal(cueFor("question:0", "reveal:0", { right: true }), "correct"); assert.equal(cueFor("question:0", "reveal:0", { right: true, streak: 3 }), "streak");
  assert.equal(cueFor("question:0", "reveal:0", { right: false }), "wrong"); assert.equal(cueFor("reveal:0", "done:"), "done"); assert.equal(cueFor("joining:", "lobby:"), "join");
  assert.equal(cue("nope"), false); assert.equal(cue("correct"), false, "no audio in this environment: quiet, no error");
  setMuted(true); assert.equal(isMuted(), true); assert.equal(cue("correct"), false); setMuted(false); assert.equal(isMuted(), false);
});

test("confetti: brand colours only, a burst is made of many pieces, quiet without a screen or when motion is reduced", async () => {
  const { PALETTE, pieces, confetti } = await import("../kit/live/confetti.js");
  const ps = pieces(50, Math.random); assert.equal(ps.length, 50);
  assert.ok(ps.every((p) => PALETTE.includes(p.c) && p.vy < 0), "all brand colours, all thrown upwards");
  assert.ok(new Set(ps.map((p) => p.c)).size >= 4, "a mix");
  const keep = globalThis.document; globalThis.document = undefined; assert.equal(confetti(), false); globalThis.document = keep;
  const { JSDOM } = await import("jsdom"); const dom = new JSDOM("<body></body>");
  globalThis.document = dom.window.document; globalThis.matchMedia = () => ({ matches: true });
  assert.equal(confetti(), false, "reduced motion"); delete globalThis.matchMedia; globalThis.document = keep;
});

test("the game-over screen shows a podium, the correct screen is rich, and every brand colour is in the palette", async () => {
  const src = (await import("node:fs")).readFileSync(new URL("../kit/app/live-views.js", import.meta.url), "utf8");
  assert.match(src, /podium\(top\)/); assert.match(src, /confetti\(/);
  const { PALETTE } = await import("../kit/live/confetti.js"); for (const c of ["#4641ff", "#ec3f8c", "#ff7a1a", "#12b5a5"]) assert.ok(PALETTE.includes(c), c);
});

test("teacher results: a CSV with one row per player, a share-right row, and nothing a spreadsheet would run as a formula", () => {
  const cards = ["a", "b", "c", "d", "e"].map((x, i) => ({ id: `c${i}`, front: `Q ${x}`, back: `A ${x}`, topic: "T" }));
  const { questions } = buildQuestions(cards, { count: 2 }); let t = 0; const g = new Game({ questions, limitMs: 20000, now: () => t });
  g.join("player-1", "=cmd|' /C calc'!A0"); g.join("player-2", "Bo, the \"Great\""); g.start();
  g.answer("player-1", 0, questions[0].answer); g.answer("player-2", 0, (questions[0].answer + 1) % 4); g.close(); g.next(); g.close();
  const csv = g.resultsCsv(), lines = csv.split("\r\n");
  assert.equal(lines[0], "Rank,Name,Score,Correct,Q1,Q2"); assert.equal(lines.length, 5, "header, two players, share row, question row");
  assert.ok(!csv.includes(",=cmd") && csv.includes("'=cmd"), "a formula-looking nickname is defused");
  assert.ok(csv.includes('"Bo, the Great"'), "a comma in a nickname is quoted");
  assert.match(lines[3], /^,Share right,,,50%,0%$/);
});

test("the share card: words say the rank and link to Gradify; no canvas means no picture and no crash", async () => {
  const { shareText, cardBlob } = await import("../kit/live/share.js");
  assert.match(shareText({ rank: 1, total: 10, score: 8200 }), /^I won a live quiz on Gradify with 8200 points/);
  assert.match(shareText({ rank: 22, total: 5, score: 10 }), /I finished 22nd/); assert.match(shareText({ rank: 3, total: 5, score: 10 }), /3rd/);
  assert.ok(shareText({ rank: 2, total: 5, score: 1 }).includes("https://getgradify.com"));
  const keep = globalThis.document; globalThis.document = undefined; assert.equal(await cardBlob({ name: "A", rank: 1, score: 1, correct: 1, total: 1 }), null); globalThis.document = keep;
});

test("true or false questions: two options, the right one is marked, the true answer is kept for the review set", () => {
  const cards = ["a", "b", "c", "d", "e", "f"].map((x, i) => ({ id: `c${i}`, front: `Q ${x}`, back: `A ${x}`, topic: "T" }));
  const tf = buildQuestions(cards, { count: 6, style: "truefalse" }).questions;
  assert.ok(tf.every((q) => q.kind === "truefalse" && q.options.join() === "True,False" && q.prompt.startsWith("True or false?")));
  for (const q of tf) { const shown = q.prompt.split("→ ")[1]; assert.equal(q.answer === 0, shown === q.right, "True exactly when the answer shown is the real one"); }
  const mixed = buildQuestions(cards, { count: 6, style: "mixed" }).questions; assert.equal(mixed.filter((q) => q.kind === "truefalse").length, 2); assert.ok(mixed.some((q) => q.options.length === 4));
  assert.ok(buildQuestions(cards, { count: 3 }).questions.every((q) => !q.kind), "multiple choice stays the default");
});

test("teams: players are dealt into the smallest team, the team board is by average, the fastest right answer is named", () => {
  const cards = ["a", "b", "c", "d", "e"].map((x, i) => ({ id: `c${i}`, front: `Q ${x}`, back: `A ${x}`, topic: "T" }));
  const { questions } = buildQuestions(cards, { count: 1 }); let t = 0; const g = new Game({ questions, limitMs: 20000, teams: 2, now: () => t });
  for (const n of ["one-aaa", "two-aaa", "three-a", "four-aa", "five-aa"]) g.join(`player-${n}`, n);
  const sizes = [0, 1].map((k) => [...g.players.values()].filter((p) => p.team === k).length); assert.deepEqual(sizes, [3, 2], "dealt evenly, the first team gets the odd one");
  g.start(); t = 3000; g.answer("player-one-aaa", 0, questions[0].answer); t = 1500 + 0; // team 0: slower; team 1 member answers sooner
  const g2 = new Game({ questions, limitMs: 20000, teams: 2, now: () => t }); t = 0;
  g2.join("player-slowaa", "Slow"); g2.join("player-fastaa", "Fast"); g2.start(); t = 4000; g2.answer("player-slowaa", 0, questions[0].answer); t = 900; g2.answer("player-fastaa", 0, questions[0].answer);
  const r = g2.close(); assert.equal(r.fastest.name, "Fast"); assert.equal(r.fastest.ms, 900);
  assert.equal(r.teams.length, 2); assert.equal(r.teams[0].team, g2.players.get("player-fastaa").team, "the quicker player's team leads"); assert.equal(r.per.Fast.team, g2.players.get("player-fastaa").team);
  assert.deepEqual(new Game({ questions }).teamBoard(), [], "no teams, no team board");
  assert.equal(new Game({ questions, teams: 7 }).teams, 0, "only 2, 3 or 4 teams");
});

test("typed answers: accents, capitals and punctuation don't matter, one slip is forgiven on a longer answer, short ones are exact", () => {
  assert.equal(typedKey("  Mitochóndria! "), "mitochondria");
  assert.equal(typedMatch("MITOCHONDRIA", ["mitochondria"]), true);
  assert.equal(typedMatch("mitocondria", ["Mitochondria"]), true, "one letter off, long answer");
  assert.equal(typedMatch("nucleous", ["nucleus"]), true);
  assert.equal(typedMatch("11", ["10"]), false, "numbers must be exact");
  assert.equal(typedMatch("cat", ["cut"]), false, "short answers must be exact");
  assert.equal(typedMatch("", ["x"]), false); assert.equal(typedMatch("ribosome", ["mitochondria"]), false);
  assert.deepEqual(acceptedAnswers("mitochondria / mitochondrion"), ["mitochondria / mitochondrion", "mitochondria", "mitochondrion"]);
});

test("a list becomes an ordering question; other answers don't", () => {
  assert.deepEqual(listItems("1. Prophase 2. Metaphase 3. Anaphase 4. Telophase"), ["Prophase", "Metaphase", "Anaphase", "Telophase"]);
  assert.deepEqual(listItems("a; b; c"), ["a", "b", "c"]); assert.deepEqual(listItems("x → y → z"), ["x", "y", "z"]); assert.deepEqual(listItems("one\ntwo\nthree"), ["one", "two", "three"]);
  assert.equal(listItems("just a sentence"), null); assert.equal(listItems("a; b"), null, "two items is not an order"); assert.equal(listItems("a; a; b"), null);
  const deck = [...cards, { id: "l1", front: "Stages of mitosis", back: "Prophase; Metaphase; Anaphase; Telophase", topic: "" }];
  const { questions: qs } = buildQuestions(deck, { count: 20, style: "variety", rand: rng(4) });
  const ord = qs.find((q) => q.kind === "order"); assert.ok(ord, "the list card is an ordering question");
  assert.deepEqual(ord.order.map((i) => ord.options[i]), ["Prophase", "Metaphase", "Anaphase", "Telophase"]);
  assert.ok(qs.some((q) => q.kind === "type") || qs.length < 4); assert.ok(qs.filter((q) => !q.kind || q.kind === "truefalse").every((q) => q.options.every((o) => !o.includes(";"))), "a list is never a wrong option");
  assert.ok(buildQuestions(cards, { count: 6, style: "typein", rand: rng(2) }).questions.every((q) => q.kind === "type" && q.options.length === 0));
  assert.equal(buildQuestions(deck, { count: 20, rand: rng(4) }).questions.some((q) => q.kind === "order"), false, "ordering only in the variety style");
});

test("type-in, ordering and poll rounds: scored, validated, and nothing secret sent with the question", async () => {
  const qs = [
    { id: "t", kind: "type", prompt: "Powerhouse of the cell?", options: [], accept: ["mitochondria"], right: "Mitochondria", front: "Powerhouse of the cell?" },
    { id: "o", kind: "order", prompt: "Put in order: stages", options: ["C", "A", "B"], order: [1, 2, 0], right: "A → B → C", front: "stages" },
    pollQuestion("How sure are you?", ["Not", "Mostly", "Very"]),
  ];
  const hub = memoryHub(), clk = clock(), game = new Game({ questions: qs, limitMs: 20000, now: clk.now }), code = makeCode(rng(5));
  const host = startHost({ game, transport: hub.transport(), code, timers: clk });
  const ps = ["P1", "P2"].map((n, i) => joinGame({ transport: hub.transport(), code, name: n, pid: `player-id-${i + 1}`, timers: clk })); await flush();
  host.start(); await flush();
  assert.equal(ps[0].state.kind, "type"); assert.deepEqual(ps[0].state.options, []); assert.ok(!JSON.stringify(ps[0].state).includes("mitochondria"), "the accepted answers are not sent");
  assert.equal(game.answer("player-id-1", 0, 5).ok, false, "a number is not a typed answer"); assert.equal(game.answer("player-id-1", 0, "   ").ok, false);
  await clk.tick(1000); assert.equal(ps[0].answer("Mitocondria"), true); ps[1].answer("ribosome"); await flush();
  assert.equal(ps[0].state.result.right, true); assert.equal(ps[1].state.result.right, false); assert.equal(ps[0].state.kind, "type"); assert.equal(ps[0].state.correct, "Mitochondria");
  assert.deepEqual(ps[1].state.common.map((x) => x.text), ["ribosome"]); assert.ok(ps[0].state.result.gain > 0);
  host.next(); await flush();
  assert.equal(ps[0].state.kind, "order"); assert.ok(!JSON.stringify(ps[0].state).includes('"order":'), "the right order is not sent");
  assert.equal(game.answer("player-id-1", 1, [0, 1]).ok, false, "not every item"); assert.equal(game.answer("player-id-1", 1, [0, 0, 1]).ok, false, "no repeats"); assert.equal(game.answer("player-id-1", 1, [0, 1, 7]).ok, false);
  ps[0].answer([1, 2, 0]); ps[1].answer([0, 1, 2]); await flush();
  assert.equal(ps[0].state.result.right, true); assert.equal(ps[1].state.result.right, false); assert.deepEqual(ps[1].state.correct, ["A", "B", "C"]);
  const before = game.players.get("player-id-1").score, streak = game.players.get("player-id-1").streak;
  host.next(); await flush();
  assert.equal(ps[0].state.kind, "poll"); ps[0].answer(2); ps[1].answer(2); await flush();
  assert.equal(ps[0].state.result.right, null); assert.equal(ps[0].state.result.gain, 0); assert.deepEqual(ps[0].state.counts, [0, 0, 2]);
  assert.equal(game.players.get("player-id-1").score, before, "a poll scores nothing"); assert.equal(game.players.get("player-id-1").streak, streak, "and keeps the streak");
  host.next(); await flush();
  assert.ok(!game.hardest(5).some((h) => /sure/.test(h.prompt)), "polls are never 'hardest'"); assert.equal(game.hardest(5).length, 2);
  const csv = game.resultsCsv(); assert.match(csv, /•/, "a poll shows as a dot in the CSV"); assert.equal(pollQuestion("Only one option", ["a"]), null);
});

test("isRight judges every kind the same way the live game does (the self-paced game uses it too)", async () => {
  const { isRight } = await import("../kit/live/game.js");
  assert.equal(isRight({ answer: 2, options: ["a", "b", "c"] }, 2), true); assert.equal(isRight({ answer: 2, options: ["a", "b", "c"] }, 1), false);
  assert.equal(isRight({ kind: "type", accept: ["Nucleus"] }, "nucleus!"), true); assert.equal(isRight({ kind: "type", accept: ["Nucleus"] }, 3), false);
  assert.equal(isRight({ kind: "order", order: [1, 0] }, [1, 0]), true); assert.equal(isRight({ kind: "order", order: [1, 0] }, [0, 1]), false); assert.equal(isRight({ kind: "order", order: [1, 0] }, [1]), false);
  assert.equal(isRight({ kind: "poll", options: ["a"], answer: null }, null), false);
});
