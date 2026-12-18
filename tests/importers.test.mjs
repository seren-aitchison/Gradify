// More ways in: Excel workbooks (Kahoot's export), quiz-game exports (Kahoot, Quizizz, Blooket) as flashcards, the
// text a browser extension sends to the notes screen, and the extension's own pure logic. No network, no browser.
import { test } from "node:test";
import assert from "node:assert/strict";
import { deflateRawSync } from "node:zlib";
import { readFile } from "node:fs/promises";
import { xlsxRows, sheetRows, sharedStrings, rowsToTsv } from "../kit/data/xlsx.js";
import { quizRows } from "../kit/data/quizexport.js";
import { sniff, parseRows, guessMapping, toCards } from "../kit/data/importer.js";
import { takeClip, CLIP_KEY, MAX_CLIP } from "../kit/data/clip.js";
import { buildClip, MAX_CLIP as EXT_MAX, APP_URL } from "../extension/clip-core.js";

// ---- a minimal .xlsx (a zip of XML) built here, so the reader is tested on a real zip with real deflate ----
function crc32(buf) { let c, crc = ~0; for (const b of buf) { c = (crc ^ b) & 0xff; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1; crc = (crc >>> 8) ^ c; } return ~crc >>> 0; }
function zip(files) {
  const locals = [], central = []; let offset = 0;
  for (const [name, text] of Object.entries(files)) {
    const raw = Buffer.from(text), data = deflateRawSync(raw), nm = Buffer.from(name), crc = crc32(raw);
    const lh = Buffer.alloc(30); lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4); lh.writeUInt16LE(8, 8); lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(data.length, 18); lh.writeUInt32LE(raw.length, 22); lh.writeUInt16LE(nm.length, 26);
    const ch = Buffer.alloc(46); ch.writeUInt32LE(0x02014b50, 0); ch.writeUInt16LE(20, 4); ch.writeUInt16LE(20, 6); ch.writeUInt16LE(8, 10); ch.writeUInt32LE(crc, 16); ch.writeUInt32LE(data.length, 20); ch.writeUInt32LE(raw.length, 24); ch.writeUInt16LE(nm.length, 28); ch.writeUInt32LE(offset, 42);
    locals.push(lh, nm, data); central.push(ch, nm); offset += 30 + nm.length + data.length;
  }
  const cd = Buffer.concat(central), end = Buffer.alloc(22); end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(central.length / 2, 8); end.writeUInt16LE(central.length / 2, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  return new Uint8Array(Buffer.concat([...locals, cd, end]));
}
const strings = ["Question - max 95 characters", "Answer 1 - max 60 characters", "Answer 2 - max 60 characters", "Time limit (sec)", "Correct answer(s) - choose at least one", "What is the powerhouse of the cell?", "Nucleus", "Mitochondria &amp; more", "Why <b>?</b>"];
const cells = (r, vals) => `<row r="${r}">${vals.map(([ref, t, v]) => (t === "s" ? `<c r="${ref}" t="s"><v>${v}</v></c>` : t === "n" ? `<c r="${ref}"><v>${v}</v></c> ` : `<c r="${ref}" t="inlineStr"><is><t>${v}</t></is></c>`)).join("")}</row>`;
const sheet = `<?xml version="1.0"?><worksheet><sheetData>${cells(1, [["A1", "i", "Add questions below"]])}${cells(2, [["A2", "s", 0], ["B2", "s", 1], ["C2", "s", 2], ["E2", "s", 3], ["F2", "s", 4]])}${cells(3, [["A3", "s", 5], ["B3", "s", 6], ["C3", "s", 7], ["E3", "n", 20], ["F3", "n", 2]])}${cells(4, [["A4", "s", 8], ["B4", "i", "Yes"], ["C4", "i", "No"], ["F4", "n", "1"]])}</sheetData></worksheet>`;
const book = zip({
  "xl/workbook.xml": `<workbook><sheets><sheet name="Quiz" sheetId="1" r:id="rId9"/></sheets></workbook>`,
  "xl/_rels/workbook.xml.rels": `<Relationships><Relationship Id="rId9" Type="x" Target="worksheets/sheet1.xml"/></Relationships>`,
  "xl/sharedStrings.xml": `<sst>${strings.map((s) => `<si><t>${s}</t></si>`).join("")}</sst>`,
  "xl/worksheets/sheet1.xml": sheet,
});

test("an Excel workbook is read into rows: shared strings, inline strings, numbers, gaps and entities", async () => {
  const rows = await xlsxRows(book);
  assert.equal(rows.length, 4);
  assert.deepEqual(rows[2], ["What is the powerhouse of the cell?", "Nucleus", "Mitochondria & more", "", "20", "2"], "an empty column D keeps its place");
  assert.equal(rows[3][0], "Why <b>?</b>"); assert.deepEqual(rows[3].slice(1, 3), ["Yes", "No"]);
  assert.equal(rowsToTsv([["a\tb", "c\nd"], ["e", "f"]]), "a b\tc d\ne\tf");
  assert.deepEqual(sharedStrings("<sst><si><t>A</t></si><si><r><t>B</t></r><r><t xml:space=\"preserve\"> C</t></r></si></sst>"), ["A", "B C"], "rich text runs are joined");
  assert.deepEqual(sheetRows('<row r="1"><c r="C1" t="s"><v>0</v></c></row><row r="2"/><row r="3"><c r="A3"><v>1</v></c></row>', ["x"]).slice(0, 1), [["", "", "x"]]);
  await assert.rejects(xlsxRows(new Uint8Array([1, 2, 3, 4])), /doesn't look like an Excel/);
  await assert.rejects(xlsxRows(zip({ "hello.txt": "hi" })), /no sheet/);
});

test("a Kahoot workbook becomes flashcards: question and correct answer, the instruction rows skipped", async () => {
  const rows = parseRows(rowsToTsv(await xlsxRows(book)), sniff(rowsToTsv(await xlsxRows(book)), "k.tsv"));
  const q = quizRows(rows);
  assert.equal(q.label, "Kahoot quiz");
  assert.deepEqual(q.rows, [["Question", "Answer"], ["What is the powerhouse of the cell?", "Mitochondria & more"], ["Why <b>?</b>", "Yes"]]);
  const { cards } = toCards(q.rows, guessMapping(q.rows));
  assert.equal(cards.length, 2); assert.equal(cards[0].back, "Mitochondria & more");
});

test("Quizizz and Blooket exports: header found, correct answers by number, by text, and several at once", () => {
  const quizizz = quizRows([["Question Text", "Question Type", "Option 1", "Option 2", "Option 3", "Correct Answer"], ["Capital of France?", "Multiple Choice", "Lyon", "Paris", "Nice", "2"], ["Pick primes", "Checkbox", "2", "4", "5", "1,3"], ["Is water wet?", "Multiple Choice", "Yes", "No", "", "Yes"]]);
  assert.equal(quizizz.label, "Quizizz quiz");
  assert.deepEqual(quizizz.rows.slice(1), [["Capital of France?", "Paris"], ["Pick primes", "2; 5"], ["Is water wet?", "Yes"]]);
  const blooket = quizRows([["Question #", "Question Text", "Answer 1", "Answer 2", "Answer 3", "Answer 4", "Time Limit (sec)", "Correct Answer(s)"], [1, "2+2?", "3", "4", "5", "6", 20, "2"], [2, "Broken", "a", "b", "", "", 20, ""]]);
  assert.equal(blooket.label, "Blooket set"); assert.deepEqual(blooket.rows.slice(1), [["2+2?", "4"]]);
  assert.match(blooket.skipped[0], /no correct answer marked for “Broken”/);
});

test("things that aren't quiz exports are left alone", () => {
  assert.equal(quizRows([["Front", "Back"], ["a", "b"]]), null);
  assert.equal(quizRows([["Question", "Answer"], ["What is 2+2?", "4"]]), null, "an ordinary question and answer sheet isn't a quiz export");
  assert.equal(quizRows([["Question", "Answer 1", "Answer 2", "Correct"]]), null, "a header and nothing under it");
  assert.equal(quizRows([]), null);
});

test("a clip from the extension is taken once, bounded, cleaned, and never from a bad source", () => {
  const mem = () => { const d = new Map(); return { getItem: (k) => d.get(k) ?? null, setItem: (k, v) => d.set(k, v), removeItem: (k) => d.delete(k), has: (k) => d.has(k) }; };
  const s = mem(); s.setItem(CLIP_KEY, JSON.stringify({ title: " Cells ", text: "Line one   \n\n\n\nLine two\u0000", url: "https://example.org/a" }));
  const c = takeClip(s);
  assert.deepEqual(c, { title: "Cells", text: "Line one\n\nLine two", url: "https://example.org/a", truncated: false });
  assert.equal(s.has(CLIP_KEY), false, "cleared as soon as it's read"); assert.equal(takeClip(s), null, "only once");
  const bad = mem(); bad.setItem(CLIP_KEY, JSON.stringify({ text: "hello", url: "javascript:alert(1)" }));
  assert.equal(takeClip(bad).url, "", "only http(s) addresses are kept");
  for (const junk of ["not json", "null", "[]", JSON.stringify({ text: "   " }), JSON.stringify({})]) { const m = mem(); m.setItem(CLIP_KEY, junk); assert.equal(takeClip(m), null, junk); assert.equal(m.has(CLIP_KEY), false); }
  const big = mem(); big.setItem(CLIP_KEY, JSON.stringify({ text: "word ".repeat(30000) }));
  const t = takeClip(big); assert.equal(t.truncated, true); assert.ok(t.text.length <= MAX_CLIP);
  assert.equal(takeClip(null), null, "no storage, no clip");
});

test("the extension's clip: the selection if there is one, else the page; only http(s); bounded", () => {
  const page = "x ".repeat(40);
  assert.equal(buildClip({ selection: "A sentence that was selected on the page.", pageText: page, title: "T", url: "https://a.org/p" }).from, "selection");
  assert.equal(buildClip({ selection: "hi", pageText: page, title: "T", url: "https://a.org/p" }).from, "page", "a stray two-letter selection isn't a selection");
  assert.equal(buildClip({ pageText: page, url: "chrome://extensions" }), null); assert.equal(buildClip({ pageText: page, url: "file:///etc/passwd" }), null);
  assert.equal(buildClip({ pageText: "too short", url: "https://a.org" }), null); assert.equal(buildClip(), null);
  const c = buildClip({ pageText: "word ".repeat(30000), title: "t".repeat(500), url: "https://a.org/" });
  assert.equal(c.truncated, true); assert.equal(c.text.length, EXT_MAX); assert.equal(c.title.length, 120); assert.equal(EXT_MAX, MAX_CLIP, "the app and the extension agree on the limit");
  assert.match(APP_URL, /^https:\/\/getgradify\.com\/app\.html#\/new\?clip=1$/);
});

test("the extension asks for little: five permissions, one site, no remote code, and bridge only on getgradify.com", async () => {
  const m = JSON.parse(await readFile(new URL("../extension/manifest.json", import.meta.url), "utf8"));
  assert.equal(m.manifest_version, 3);
  assert.deepEqual([...m.permissions].sort(), ["activeTab", "contextMenus", "scripting", "storage"]);
  assert.deepEqual(m.host_permissions, ["https://getgradify.com/*"]); assert.deepEqual(m.content_scripts[0].matches, ["https://getgradify.com/*"]);
  assert.ok(!m.content_security_policy && !m.permissions.includes("tabs") && !m.permissions.includes("<all_urls>"));
  for (const f of ["background.js", "bridge.js", "clip-core.js"]) { const src = await readFile(new URL(`../extension/${f}`, import.meta.url), "utf8"); assert.ok(!/\bfetch\(|XMLHttpRequest|eval\(|new Function|importScripts\(\s*["']http/.test(src), `${f}: no network or remote code`); }
  for (const size of [16, 32, 48, 128]) assert.ok((await readFile(new URL(`../extension/icons/icon-${size}.png`, import.meta.url))).length > 100, `icon ${size}`);
});
