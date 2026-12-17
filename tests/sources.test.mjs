// Bring your notes with several sources at once: what is what, the limits, and how they are joined (kit/notes/sources.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { kindOf, whyNot, combine, attachments, summary, transcriptText, LIMITS } from "../kit/notes/sources.js";

test("files are told apart by type then name; iPhone HEIC and other pictures are refused kindly", () => {
  assert.equal(kindOf({ name: "a.pdf", type: "application/pdf" }), "pdf");
  assert.equal(kindOf({ name: "IMG_1.JPG", type: "" }), "image"); assert.equal(kindOf({ name: "x", type: "image/webp" }), "image");
  assert.equal(kindOf({ name: "IMG_2.HEIC", type: "image/heic" }), "other"); assert.equal(kindOf({ name: "a.gif", type: "image/gif" }), "other");
  assert.equal(kindOf({ name: "s.pptx", type: "" }), "pptx"); assert.equal(kindOf({ name: "n.md", type: "" }), "text");
  assert.equal(kindOf({ name: "a.exe", type: "" }), "other");
});

test("limits: 12 sources, 5 photos, one scanned PDF, no duplicates, each with a reason", () => {
  const img = (i) => ({ kind: "image", name: `p${i}.jpg`, key: `p${i}` });
  assert.equal(whyNot([], img(1)), "");
  assert.match(whyNot([1, 2, 3, 4, 5].map(img), img(6)), /5 photos/);
  assert.match(whyNot([{ kind: "pdf", scanned: true, name: "a", key: "a" }], { kind: "pdf", scanned: true, name: "b", key: "b" }), /one scanned PDF/);
  assert.equal(whyNot([{ kind: "pdf", scanned: true, name: "a", key: "a" }], { kind: "pdf", name: "b", key: "b" }), "", "a normal PDF is fine beside a scanned one");
  assert.match(whyNot(Array.from({ length: LIMITS.sources }, (_, i) => ({ kind: "text", key: `k${i}` })), { kind: "text", key: "z" }), /12 sources/);
  assert.match(whyNot([{ kind: "text", name: "a.txt", key: "a:1" }], { kind: "text", name: "a.txt", key: "a:1" }), /already added/);
});

test("combining: one source is left alone; several each get a heading; typed notes count too; empty ones are skipped", () => {
  assert.equal(combine([{ name: "a", text: "Mitosis." }]), "Mitosis.");
  assert.equal(combine([], "  my words  "), "my words");
  const t = combine([{ name: "Lecture 1.pdf", text: "One." }, { name: "Video", text: "Two." }, { name: "Photo", text: "" }], "Three.");
  assert.match(t, /^## Source: Lecture 1\.pdf\n\nOne\.\n\n## Source: Video\n\nTwo\.\n\n## Source: My own notes\n\nThree\.$/);
  assert.ok(!/Photo/.test(t));
});

test("what is sent to Gradify AI: photos and the scanned PDF; the summary reads naturally; transcripts join up", () => {
  const src = [{ kind: "image", image: { type: "image/jpeg", data: "AAA" } }, { kind: "pdf", pdf: "BBB", scanned: true }, { kind: "video", text: "x" }, { kind: "text", text: "y" }, { kind: "image", image: { type: "image/jpeg", data: "CCC" } }];
  assert.deepEqual(attachments(src), { images: [{ type: "image/jpeg", data: "AAA" }, { type: "image/jpeg", data: "CCC" }], pdfBase64: "BBB" });
  assert.equal(summary(src), "2 files, 2 photos, 1 video"); assert.equal(summary(src.slice(0, 1)), "1 photo"); assert.equal(summary([]), "");
  assert.equal(transcriptText({ segments: [{ t: 0, text: " Hello " }, { t: 3, text: "" }, { t: 5, text: "world" }] }), "Hello world");
});

test("the screen wires it up: several files, photos, a YouTube link, and the server reads a scanned PDF even when other text comes with it", () => {
  const main = readFileSync(new URL("../kit/app/main.js", import.meta.url), "utf8"), fn = readFileSync(new URL("../supabase/functions/study-pack/index.ts", import.meta.url), "utf8");
  assert.match(main, /id="file"[^>]* multiple>/); assert.match(main, /image\/jpeg/); assert.match(main, /id="yt-url"/); assert.match(main, /SRC\.combine\(sources/); assert.match(main, /generate\(\{ text, pdfBase64, images/);
  assert.match(fn, /const sendPdf = hasPdf;/);
  assert.match(readFileSync(new URL("../kit/notes/engine.js", import.meta.url), "utf8"), /images: images\.length \? images : undefined/);
});
