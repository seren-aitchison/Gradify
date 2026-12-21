// The "Flashcards to SCORM" tool (assets/scorm-export.js, tools/flashcards-to-scorm/): parsing pasted cards, the zip
// file's structure, the SCORM 1.2 manifest, and the SCO itself run against a fake LMS in jsdom.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { inflateRawSync } from "node:zlib";
import { JSDOM } from "jsdom";
import { parseCards, crc32, zipStore, manifestXml, scoHtml, buildScorm, LIMITS } from "../assets/scorm-export.js";

// a minimal unzip: reads the central directory, checks each entry's CRC, returns { name: text }
function unzip(bytes) {
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let end = bytes.length - 22; while (end >= 0 && v.getUint32(end, true) !== 0x06054b50) end--;
  assert.ok(end >= 0, "end of central directory");
  const n = v.getUint16(end + 10, true); let at = v.getUint32(end + 16, true); const out = {};
  for (let i = 0; i < n; i++) {
    assert.equal(v.getUint32(at, true), 0x02014b50, "central header");
    const method = v.getUint16(at + 10, true), crc = v.getUint32(at + 16, true), size = v.getUint32(at + 20, true), nl = v.getUint16(at + 28, true), el = v.getUint16(at + 30, true), cl = v.getUint16(at + 32, true), lo = v.getUint32(at + 42, true);
    const name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nl));
    assert.equal(v.getUint32(lo, true), 0x04034b50, "local header");
    const lnl = v.getUint16(lo + 26, true), lel = v.getUint16(lo + 28, true), start = lo + 30 + lnl + lel;
    const raw = bytes.subarray(start, start + size), data = method === 0 ? raw : inflateRawSync(raw);
    assert.equal(crc32(data), crc, `crc of ${name}`);
    out[name] = new TextDecoder().decode(data); at += 46 + nl + el + cl;
  }
  return out;
}

test("crc32 matches the standard check value", () => {
  assert.equal(crc32(new TextEncoder().encode("123456789")), 0xcbf43926);
  assert.equal(crc32(new Uint8Array()), 0);
});

test("cards split on a tab, a pipe or a comma, and bad lines are counted, not guessed", () => {
  const r = parseCards('What is osmosis?\tMovement of water\nPowerhouse | Mitochondria\n"Why, then?","Because, of this"\n\nno split here\n | empty front\nback is empty |\n');
  assert.deepEqual(r.cards, [["What is osmosis?", "Movement of water"], ["Powerhouse", "Mitochondria"], ["Why, then?", "Because, of this"]]);
  assert.equal(r.skipped, 3);
  assert.deepEqual(parseCards("").cards, []);
});

test("limits: at most 300 cards, and a side is cut at 600 characters", () => {
  const many = Array.from({ length: 320 }, (_, i) => `q${i} | a${i}`).join("\n");
  const r = parseCards(many); assert.equal(r.cards.length, LIMITS.cards); assert.equal(r.skipped, 20);
  const long = parseCards(`${"x".repeat(900)} | ok`); assert.equal(long.cards[0][0].length, LIMITS.field); assert.equal(long.truncated, 1);
});

test("the zip is readable, stored, CRC-correct and the same every time", () => {
  const a = zipStore([{ name: "a.txt", data: "hello" }, { name: "dir/é.txt", data: new Uint8Array([1, 2, 3]) }]);
  const b = zipStore([{ name: "a.txt", data: "hello" }, { name: "dir/é.txt", data: new Uint8Array([1, 2, 3]) }]);
  assert.deepEqual(a, b);
  const files = unzip(a); assert.equal(files["a.txt"], "hello"); assert.deepEqual(Object.keys(files), ["a.txt", "dir/é.txt"]);
});

test("the manifest is SCORM 1.2 with one SCO, a mastery score and escaped titles", () => {
  const m = manifestXml({ title: 'Cells & "tissues" <1>', pass: 80 });
  assert.match(m, /<schema>ADL SCORM<\/schema>\s*<schemaversion>1\.2<\/schemaversion>/);
  assert.match(m, /adlcp:scormtype="sco" href="index\.html"/);
  assert.match(m, /<adlcp:masteryscore>80<\/adlcp:masteryscore>/);
  assert.ok(!m.includes("<1>") && m.includes("Cells &amp; &quot;tissues&quot; &lt;1&gt;"));
  assert.match(manifestXml({ pass: 33 }), /<adlcp:masteryscore>70</, "an unknown pass mark falls back to 70");
  assert.doesNotMatch(m, /schemaLocation/, "no schema files are referenced, because none are shipped");
});

test("buildScorm needs two cards and names the file from the title", () => {
  assert.throws(() => buildScorm({ cards: [["a", "b"]] }), /at least two/);
  const p = buildScorm({ title: "GCSE Biology: Cells!", cards: [["a", "b"], ["c", "d"]], pass: 60 });
  assert.equal(p.filename, "gcse-biology-cells-scorm-1.2.zip");
  const files = unzip(p.zip); assert.deepEqual(Object.keys(files), ["imsmanifest.xml", "index.html"]);
});

test("card text can't break out of the page", () => {
  const evil = [["</script><img src=x onerror=alert(1)>", "<b>bold</b> \u2028 line sep"], ["ok", "ok"]];
  const html = scoHtml({ title: "<script>x</script>", cards: evil });
  assert.ok(!html.includes("</script><img"), "closing script tag escaped");
  assert.ok(!html.includes("<title><script>"), "title escaped");
  assert.ok(!html.includes("\u2028"), "line separators escaped");
  const dom = new JSDOM(html, { runScripts: "dangerously" });
  assert.equal(dom.window.document.querySelectorAll("img").length, 0, "no element was made from card text");
  assert.equal(dom.window.document.getElementById("front").textContent, "</script><img src=x onerror=alert(1)>");
});

// the SCO run against a fake SCORM 1.2 API, the way an LMS player would
function play(cards, answers, { pass = 70, api = true } = {}) {
  const calls = [], data = { "cmi.core.lesson_status": "not attempted" };
  const API = { LMSInitialize: () => { calls.push(["init"]); return "true"; }, LMSGetValue: (k) => data[k] ?? "", LMSSetValue: (k, v) => { data[k] = v; calls.push(["set", k, v]); return "true"; }, LMSCommit: () => "true", LMSFinish: () => { calls.push(["finish"]); return "true"; } };
  const dom = new JSDOM(scoHtml({ title: "T", cards, pass }), { runScripts: "dangerously", beforeParse(w) { if (api) w.API = API; } });
  const d = dom.window.document, $ = (id) => d.getElementById(id);
  for (const ok of answers) { $("reveal").click(); assert.equal($("mark").hidden, false); (ok ? $("knew") : $("not")).click(); }
  return { dom, d, $, data, calls, end: () => dom.window.dispatchEvent(new dom.window.Event("pagehide")) };
}
const DECK = [["q1", "a1"], ["q2", "a2"], ["q3", "a3"], ["q4", "a4"]];

test("the SCO reports the first-try score and status to the LMS", () => {
  const r = play(DECK, [true, true, true, false], { pass: 70 });   // 3 of 4 = 75
  assert.equal(r.$("end").hidden, false); assert.equal(r.$("score").textContent, "75%");
  assert.equal(r.data["cmi.core.score.raw"], "75"); assert.equal(r.data["cmi.core.score.max"], "100"); assert.equal(r.data["cmi.core.lesson_status"], "passed");
  assert.match(r.data["cmi.core.session_time"], /^\d{4}:\d{2}:\d{2}\.\d{2}$/);
  assert.equal(r.$("again").hidden, false, "a missed card offers another go");
  const f = play(DECK, [true, false, false, false], { pass: 70 }); assert.equal(f.data["cmi.core.score.raw"], "25"); assert.equal(f.data["cmi.core.lesson_status"], "failed");
});

test("the status becomes incomplete on opening, and a second go doesn't change the reported score", () => {
  const r = play(DECK, [false, true, true, true]);   // 75, one missed
  assert.equal(r.calls.find((c) => c[1] === "cmi.core.lesson_status")[2], "incomplete");
  r.$("again").click(); assert.equal(r.$("card").hidden, false); assert.equal(r.$("front").textContent, "q1");
  r.$("reveal").click(); r.$("knew").click();
  assert.equal(r.$("end").hidden, false); assert.equal(r.data["cmi.core.score.raw"], "75", "still the first try");
  assert.equal(r.$("score").textContent, "75%"); assert.equal(r.$("again").hidden, true);
});

test("leaving before the end suspends instead of marking it finished, and finishing closes the session once", () => {
  const r = play(DECK, [true]); r.end();
  assert.equal(r.data["cmi.core.exit"], "suspend"); assert.notEqual(r.data["cmi.core.lesson_status"], "passed");
  assert.equal(r.calls.filter((c) => c[0] === "finish").length, 1);
  const done = play(DECK, [true, true, true, true]); done.end(); assert.equal(done.data["cmi.core.exit"], undefined);
});

test("it still works with no LMS (a preview in a browser), and by keyboard", () => {
  const r = play(DECK, [true, true, true, true], { api: false }); assert.equal(r.$("score").textContent, "100%");
  const dom = new JSDOM(scoHtml({ cards: DECK }), { runScripts: "dangerously" }), d = dom.window.document, key = (k) => d.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key: k, bubbles: true }));
  key(" "); assert.equal(d.getElementById("answer").hidden, true, "Space on the focused button is left to the button itself");
  d.activeElement.blur(); key(" "); assert.equal(d.getElementById("answer").hidden, false); key("1"); assert.equal(d.getElementById("count").textContent, "Card 2 of 4");
});

test("the tool page is published and uses the module", () => {
  const page = readFileSync(new URL("../tools/flashcards-to-scorm/index.html", import.meta.url), "utf8");
  assert.match(page, /data-mod="scorm-export"/); assert.match(page, /SCORM 1\.2/); assert.match(page, /data-scorm-download/);
  assert.ok(readFileSync(new URL("../sitemaps/tools.xml", import.meta.url), "utf8").includes("/tools/flashcards-to-scorm/"), "listed in the tools sitemap");
});
