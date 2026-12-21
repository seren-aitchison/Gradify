// "Flashcards to SCORM" (getgradify.com/tools/flashcards-to-scorm/, page written by scripts/seo/tools2.mjs): a teacher
// pastes a set of cards and downloads a SCORM 1.2 package they can upload to Moodle, Canvas, Blackboard or any LMS that
// takes SCORM. It all happens in this page: the cards are never uploaded, and the package is built here.
//
// What the package does: one SCO (a single page) that shows each card, lets the student reveal the answer and say
// "I knew it" or "Not yet", then reports the first-try score to the LMS (cmi.core.score.raw as a percentage, and
// passed, failed or completed against the pass mark). It stores nothing outside the LMS and loads nothing from the web.
// It is a revision check the student marks themselves, not an assessment, and the page says so.
//
// Pure functions first (tests/scorm-export.test.mjs); the page wiring is at the bottom.
//   parseCards(text)          { cards: [[front, back]…], skipped, truncated }  from tab, "|" or comma separated lines
//   crc32(bytes)              the CRC-32 a zip file entry needs
//   zipStore(files)           a .zip (stored, not compressed) from [{ name, data }]
//   manifestXml(opts)         imsmanifest.xml for SCORM 1.2
//   scoHtml(opts)             index.html, the SCO
//   buildScorm(opts)          { files, zip, filename } for the download
import { formTool, esc, setNext } from "./study-tools.js";

export const LIMITS = { cards: 300, field: 600, title: 80 };
export const PASS_MARKS = [50, 60, 70, 80];

const enc = new TextEncoder();
export const clean = (s, n) => String(s ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/\s+/g, " ").trim().slice(0, n);
const unquote = (s) => { const t = s.trim(); return t.length > 1 && t[0] === '"' && t.at(-1) === '"' ? t.slice(1, -1).replace(/""/g, '"') : t; };

/** the first comma that isn't inside double quotes, or -1 */
function commaAt(line) { let q = false; for (let i = 0; i < line.length; i++) { const c = line[i]; if (c === '"') q = !q; else if (c === "," && !q) return i; } return -1; }
function split(line) {
  let i = line.indexOf("\t"), w = 1;
  if (i < 0) { i = line.indexOf(" | "); w = 3; }
  if (i < 0) { i = line.indexOf("|"); w = 1; }
  if (i < 0) { i = commaAt(line); w = 1; }
  return i < 0 ? null : [line.slice(0, i), line.slice(i + w)];
}

/** Cards from pasted text: one per line, front and back split by a tab, " | " or a comma (what Anki, Quizlet and Gradify export). */
export function parseCards(text) {
  const cards = []; let skipped = 0, truncated = 0;
  for (const raw of String(text ?? "").split(/\r?\n/)) {
    if (!raw.trim()) continue;
    const p = split(raw);
    const f = p && unquote(p[0]), b = p && unquote(p[1]);
    if (!p || !clean(f, 9999) || !clean(b, 9999)) { skipped++; continue; }
    if (cards.length >= LIMITS.cards) { skipped++; continue; }
    const ff = clean(f, 9999), bb = clean(b, 9999);
    if (ff.length > LIMITS.field || bb.length > LIMITS.field) truncated++;
    cards.push([ff.slice(0, LIMITS.field), bb.slice(0, LIMITS.field)]);
  }
  return { cards, skipped, truncated };
}

let TABLE;
/** CRC-32 (the zip and PNG polynomial) of a Uint8Array, as an unsigned number */
export function crc32(bytes) {
  if (!TABLE) { TABLE = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; TABLE[n] = c >>> 0; } }
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// a fixed timestamp (1 January 2026, 00:00) so the same cards always make the same file
const DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1, DOS_TIME = 0;

/** A .zip with every file stored uncompressed. @param {{ name: string, data: string|Uint8Array }[]} files */
export function zipStore(files) {
  const parts = [], central = []; let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.name), data = typeof f.data === "string" ? enc.encode(f.data) : f.data, crc = crc32(data);
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
    lh.setUint16(10, DOS_TIME, true); lh.setUint16(12, DOS_DATE, true); lh.setUint32(14, crc, true);
    lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
    parts.push(new Uint8Array(lh.buffer), name, data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true);
    ch.setUint16(12, DOS_TIME, true); ch.setUint16(14, DOS_DATE, true); ch.setUint32(16, crc, true);
    ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, name.length, true);
    ch.setUint16(30, 0, true); ch.setUint16(32, 0, true); ch.setUint16(34, 0, true); ch.setUint16(36, 0, true); ch.setUint32(38, 0, true); ch.setUint32(42, offset, true);
    central.push(new Uint8Array(ch.buffer), name);
    offset += 30 + name.length + data.length;
  }
  const size = central.reduce((n, p) => n + p.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, size, true); end.setUint32(16, offset, true);
  const all = [...parts, ...central, new Uint8Array(end.buffer)];
  const out = new Uint8Array(all.reduce((n, p) => n + p.length, 0)); let at = 0;
  for (const p of all) { out.set(p, at); at += p.length; }
  return out;
}

const xml = esc;
export const slug = (s) => clean(s, 60).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "flashcards";
export const passOf = (n) => (PASS_MARKS.includes(Number(n)) ? Number(n) : 70);

/** imsmanifest.xml for a one-SCO SCORM 1.2 package */
export function manifestXml({ title = "Flashcards", pass = 70 } = {}) {
  const t = xml(clean(title, LIMITS.title) || "Flashcards"), id = slug(title);
  return `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="gradify-${xml(id)}" version="1" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="org-1">
    <organization identifier="org-1">
      <title>${t}</title>
      <item identifier="item-1" identifierref="res-1" isvisible="true">
        <title>${t}</title>
        <adlcp:masteryscore>${passOf(pass)}</adlcp:masteryscore>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="res-1" type="webcontent" adlcp:scormtype="sco" href="index.html">
      <file href="index.html"/>
    </resource>
  </resources>
</manifest>
`;
}

// the script inside the SCO. Plain ES5 so any LMS player runs it. Card text is only ever set with textContent.
export const SCO_JS = `(function () {
  var deck = JSON.parse(document.getElementById("deck").textContent), PASS = ${"__PASS__"};
  var api = null, started = new Date().getTime(), done = false, order = [], pos = 0, first = null, knew = 0, firstTry = true, missed = [];
  function find(w) { var n = 0; while (w && !w.API && w.parent && w.parent !== w && n < 500) { n++; w = w.parent; } return (w && w.API) || null; }
  try { api = find(window) || (window.opener ? find(window.opener) : null); } catch (e) { api = null; }
  function call(fn, a, b) { try { return api ? (b === undefined ? api[fn](a) : api[fn](a, b)) : ""; } catch (e) { return ""; } }
  function pad(n, w) { n = String(n); while (n.length < w) n = "0" + n; return n; }
  function sessionTime() { var s = Math.round((new Date().getTime() - started) / 10) / 100, h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); return pad(h, 4) + ":" + pad(m, 2) + ":" + pad(Math.floor(s % 60), 2) + "." + pad(Math.round((s % 1) * 100), 2); }
  if (api) { call("LMSInitialize", ""); var st = call("LMSGetValue", "cmi.core.lesson_status"); if (st === "" || st === "not attempted") call("LMSSetValue", "cmi.core.lesson_status", "incomplete"); call("LMSCommit", ""); }
  var $ = function (id) { return document.getElementById(id); };
  function show(id) { ["card", "end"].forEach(function (x) { $(x).hidden = x !== id; }); }
  function start(list) { order = list; pos = 0; missed = []; show("card"); draw(); }
  function draw() {
    var c = deck[order[pos]];
    $("count").textContent = "Card " + (pos + 1) + " of " + order.length;
    $("bar").value = pos; $("bar").max = order.length;
    $("front").textContent = c[0]; $("back").textContent = c[1];
    $("answer").hidden = true; $("reveal").hidden = false; $("mark").hidden = true;
    $("reveal").focus();
  }
  function reveal() { $("answer").hidden = false; $("reveal").hidden = true; $("mark").hidden = false; $("knew").focus(); }
  function mark(ok) {
    if (firstTry) { if (ok) knew++; }
    if (!ok) missed.push(order[pos]);
    pos++;
    if (pos < order.length) return draw();
    finish();
  }
  function finish() {
    var pct = Math.round((knew / deck.length) * 100);
    if (firstTry && !done) {
      done = true; first = pct;
      call("LMSSetValue", "cmi.core.score.min", "0"); call("LMSSetValue", "cmi.core.score.max", "100"); call("LMSSetValue", "cmi.core.score.raw", String(pct));
      call("LMSSetValue", "cmi.core.lesson_status", pct >= PASS ? "passed" : "failed");
      call("LMSSetValue", "cmi.core.session_time", sessionTime()); call("LMSCommit", "");
    }
    $("score").textContent = (firstTry ? pct : first) + "%";
    $("verdict").textContent = (firstTry ? pct : first) >= PASS ? "You passed. Your first-try score has been sent to your course." : "Not passed yet. Your first-try score has been sent to your course. You can keep practising the cards you missed.";
    $("again").hidden = !missed.length; firstTry = false;
    show("end"); $("end").focus();
  }
  $("reveal").onclick = reveal; $("knew").onclick = function () { mark(true); }; $("not").onclick = function () { mark(false); };
  $("again").onclick = function () { start(missed.slice()); };
  document.addEventListener("keydown", function (e) {
    if ($("card").hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!$("answer").hidden) { if (e.key === "1") mark(true); else if (e.key === "2") mark(false); }
    else if (e.key === " " || e.key === "Enter") { if (document.activeElement && /BUTTON/i.test(document.activeElement.tagName)) return; e.preventDefault(); reveal(); }
  });
  function leave() { if (api) { call("LMSSetValue", "cmi.core.session_time", sessionTime()); if (!done) call("LMSSetValue", "cmi.core.exit", "suspend"); call("LMSCommit", ""); call("LMSFinish", ""); api = null; } }
  window.addEventListener("pagehide", leave); window.addEventListener("unload", leave);
  var all = []; for (var i = 0; i < deck.length; i++) all.push(i);
  start(all);
})();`;

export const SCO_CSS = `:root{color-scheme:light dark;--bg:#f7f7fb;--panel:#fff;--ink:#14142b;--mute:#5a5a78;--line:#dcdcec;--brand:#4a3dff;--brand-ink:#fff;--ok:#0f7a4f;--radius:16px}
@media (prefers-color-scheme:dark){:root{--bg:#0f0f1e;--panel:#191930;--ink:#f2f2ff;--mute:#a9a9c8;--line:#2e2e4c;--brand:#7d72ff;--brand-ink:#0f0f1e;--ok:#5fe3a1}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:640px;margin:0 auto;padding:24px 16px 56px}h1{font-size:15px;font-weight:600;color:var(--mute);margin:0 0 14px;letter-spacing:.02em}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:22px 20px;box-shadow:0 1px 2px rgba(20,20,43,.06)}
progress{width:100%;height:8px;border-radius:99px;overflow:hidden;appearance:none;border:0;background:var(--line);margin:6px 0 18px}progress::-webkit-progress-bar{background:var(--line)}progress::-webkit-progress-value{background:var(--brand);border-radius:99px}progress::-moz-progress-bar{background:var(--brand)}
.count,.kicker{color:var(--mute);font-size:14px;margin:0}.kicker{text-transform:uppercase;letter-spacing:.08em;font-size:12px;margin:0 0 4px}
.q{font-size:22px;line-height:1.35;font-weight:600;margin:0 0 16px;overflow-wrap:anywhere}.a{border-top:1px solid var(--line);padding-top:14px;margin-top:6px;overflow-wrap:anywhere}.a p{margin:0}
.row{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
button{font:inherit;font-weight:600;min-height:44px;padding:10px 18px;border-radius:12px;border:1px solid var(--line);background:var(--panel);color:var(--ink);cursor:pointer}
button.primary{background:var(--brand);border-color:var(--brand);color:var(--brand-ink)}button:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
.score{font-size:48px;font-weight:700;letter-spacing:-.02em;margin:4px 0}.fine{color:var(--mute);font-size:14px;margin:14px 0 0}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}`;

/** index.html: the SCO. The cards sit in a JSON block with "<" escaped, and are only ever shown with textContent. */
export function scoHtml({ title = "Flashcards", cards = [], pass = 70, script = SCO_JS } = {}) {
  const t = esc(clean(title, LIMITS.title) || "Flashcards");
  const json = JSON.stringify(cards.map(([f, b]) => [String(f), String(b)])).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t}</title>
<style>${SCO_CSS}</style>
</head>
<body>
<main>
<h1>${t}</h1>
<section id="card" class="panel" aria-live="polite">
  <p class="count" id="count"></p>
  <progress id="bar" value="0" max="1" aria-label="Progress through the cards"></progress>
  <p class="kicker">Question</p>
  <p class="q" id="front"></p>
  <div class="a" id="answer" hidden><p class="kicker">Answer</p><p id="back"></p></div>
  <div class="row"><button type="button" class="primary" id="reveal">Show answer</button></div>
  <div class="row" id="mark" hidden><button type="button" class="primary" id="knew">I knew it (1)</button><button type="button" id="not">Not yet (2)</button></div>
</section>
<section id="end" class="panel" tabindex="-1" hidden>
  <p class="kicker">First-try score</p>
  <p class="score" id="score"></p>
  <p id="verdict"></p>
  <div class="row"><button type="button" class="primary" id="again" hidden>Practise the cards I missed</button></div>
  <p class="fine">You mark your own answers, so this is a revision check, not an assessment. Made with Gradify (getgradify.com).</p>
</section>
</main>
<script type="application/json" id="deck">${json}</script>
<script>${script.replace("__PASS__", String(passOf(pass)))}</script>
</body>
</html>
`;
}

/** the whole package: { files, zip (Uint8Array), filename }. Throws if there are fewer than 2 cards. */
export function buildScorm({ title = "Flashcards", cards = [], pass = 70 } = {}) {
  if (!Array.isArray(cards) || cards.length < 2) throw new Error("Add at least two cards.");
  const t = clean(title, LIMITS.title) || "Flashcards";
  const files = [{ name: "imsmanifest.xml", data: manifestXml({ title: t, pass }) }, { name: "index.html", data: scoHtml({ title: t, cards, pass }) }];
  return { files, zip: zipStore(files), filename: `${slug(t)}-scorm-1.2.zip` };
}

// ---------- the page ----------
export function mount(root) {
  const out = root.querySelector(".result"), btn = root.querySelector("[data-scorm-download]"), msg = root.querySelector("[data-scorm-msg]");
  let last = null;
  formTool(root, "scorm", (f) => {
    const { cards, skipped, truncated } = parseCards(f.cards);
    last = cards.length >= 2 ? { title: f.title, cards, pass: f.pass } : null;
    if (btn) btn.disabled = !last;
    if (msg) msg.textContent = "";
    if (!String(f.cards || "").trim()) { out.textContent = "Paste your cards above, one per line, and a summary of the package appears here."; setNext(root, ""); return; }
    if (cards.length < 2) { out.innerHTML = `<p>Found ${cards.length} card${cards.length === 1 ? "" : "s"}. A package needs at least two. Put the question and the answer on one line, split by a tab, a | or a comma.</p>`; return; }
    const pass = passOf(f.pass);
    out.innerHTML = `<h3>${cards.length} cards, ready to download</h3>
      <ul><li>SCORM 1.2, one lesson page, which any LMS that accepts SCORM can run.</li><li>The student reveals each answer and marks it <b>I knew it</b> or <b>Not yet</b>.</li><li>The first-try score goes to your LMS as a percentage. <b>${pass}%</b> or more counts as passed.</li></ul>
      ${skipped ? `<p class="small">${skipped} line${skipped === 1 ? "" : "s"} skipped: no question and answer split, or past the ${LIMITS.cards}-card limit.</p>` : ""}${truncated ? `<p class="small">${truncated} card${truncated === 1 ? "" : "s"} had a side cut to ${LIMITS.field} characters.</p>` : ""}
      <p class="small">First card: <b>${esc(cards[0][0])}</b></p>`;
    setNext(root, `<a href="/app.html#/new">turn your own notes into checked flashcards first</a>, then export them here (free, no account).`);
  });
  btn?.addEventListener("click", () => {
    if (!last) return;
    try {
      const { zip, filename } = buildScorm(last);
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([zip], { type: "application/zip" })); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      if (msg) msg.textContent = `Downloaded ${filename}. Nothing was uploaded. Upload it to your LMS as a SCORM package.`;
      try { globalThis.gradifyConsent?.event("scorm_export", { cards: last.cards.length }); } catch { /* analytics off */ }
    } catch (e) { if (msg) msg.textContent = e.message; }
  });
  root.querySelector("[data-clear]")?.addEventListener("click", () => { const p = root.querySelector("[name=cards]"); p.value = ""; p.dispatchEvent(new Event("input", { bubbles: true })); p.focus(); });
}
