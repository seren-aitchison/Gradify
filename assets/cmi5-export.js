// "Flashcards to cmi5" (getgradify.com/tools/flashcards-to-cmi5/, page written by scripts/seo/tools2.mjs): the same
// revision-check lesson as the SCORM tool, packaged as cmi5 for an LMS or learning record store that speaks xAPI.
//
// A cmi5 package is a zip with cmi5.xml (the course structure) and the lesson page. The LMS launches the page with
// endpoint, fetch, actor, registration and activityId in the address; the page fetches a token, then sends xAPI
// statements: initialized, then passed or failed with the first-try score, completed, and terminated.
// The card screens are the SCORM tool's (scoHtml); a small shim turns the lesson's progress calls into those statements,
// so the two formats cannot drift apart. Opened outside an LMS there are no launch values, the shim stays off and the
// lesson still works on its own.
//
//   cmi5Xml(opts)     cmi5.xml
//   buildCmi5(opts)   { files, zip, filename } for the download
import { formTool, esc, setNext } from "./study-tools.js";
import { parseCards, zipStore, scoHtml, SCO_JS, clean, slug, passOf, LIMITS } from "./scorm-export.js";

const xml = esc;

/** cmi5.xml: one course, one assignable unit, moveOn "Completed", mastery score as a 0 to 1 fraction */
export function cmi5Xml({ title = "Flashcards", pass = 70 } = {}) {
  const t = xml(clean(title, LIMITS.title) || "Flashcards"), id = `https://getgradify.com/cmi5/${slug(title)}`;
  const d = "A flashcard revision check. The student reveals each answer and marks it themselves.";
  return `<?xml version="1.0" encoding="UTF-8"?>
<courseStructure xmlns="https://w3id.org/xapi/profiles/cmi5/v1/CourseStructure.xsd">
  <course id="${xml(id)}">
    <title><langstring lang="en-GB">${t}</langstring></title>
    <description><langstring lang="en-GB">${d}</langstring></description>
  </course>
  <au id="${xml(id)}/au-1" moveOn="Completed" masteryScore="${(passOf(pass) / 100).toFixed(2)}" launchMethod="AnyWindow">
    <title><langstring lang="en-GB">${t}</langstring></title>
    <description><langstring lang="en-GB">${d}</langstring></description>
    <url>index.html</url>
  </au>
</courseStructure>
`;
}

// Turns the lesson's SCORM-style calls into cmi5 xAPI statements. Plain ES5. Does nothing without launch values.
const SHIM = `(function () {
  var q = {}, s = location.search.replace(/^\\?/, "").split("&"), i, kv;
  for (i = 0; i < s.length; i++) { kv = s[i].split("="); if (kv[0]) q[decodeURIComponent(kv[0])] = decodeURIComponent((kv[1] || "").replace(/\\+/g, " ")); }
  if (!q.endpoint || !q.fetch || !q.actor || !q.registration || !q.activityId) return;
  var actor, token = "", ctx = null, ready = false, failed = false, queue = [], raw = null, status = "", started = new Date().getTime(), sent = {};
  try { actor = JSON.parse(q.actor); } catch (e) { return; }
  var base = q.endpoint.replace(/\\/+$/, "");
  function uuid() { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); }); }
  function dur() { return "PT" + Math.max(0, Math.round((new Date().getTime() - started) / 1000)) + "S"; }
  function headers() { return { "Authorization": "Basic " + token, "X-Experience-API-Version": "1.0.3", "Content-Type": "application/json" }; }
  function stmt(verb, name, result) {
    var c = { registration: q.registration, contextActivities: { category: [{ id: "https://w3id.org/xapi/cmi5/context/categories/cmi5" }] }, extensions: {} }, k;
    if (ctx) { for (k in ctx) { if (k === "extensions") { for (var e in ctx.extensions) c.extensions[e] = ctx.extensions[e]; } else if (k !== "registration" && k !== "contextActivities") c[k] = ctx[k]; } if (ctx.contextActivities) for (k in ctx.contextActivities) c.contextActivities[k] = ctx.contextActivities[k]; }
    var o = { id: uuid(), actor: actor, verb: { id: "http://adlnet.gov/expapi/verbs/" + verb, display: { "en-US": name } }, object: { id: q.activityId, objectType: "Activity" }, context: c, timestamp: new Date().toISOString() };
    if (result) o.result = result;
    return o;
  }
  function post(o, keep) { try { fetch(base + "/statements", { method: "POST", headers: headers(), body: JSON.stringify(o), keepalive: !!keep }).catch(function () {}); } catch (e) {} }
  function send(o, keep) { if (failed) return; if (ready) post(o, keep); else queue.push(o); }
  function flush() { var l = queue; queue = []; for (var n = 0; n < l.length; n++) post(l[n]); }
  function once(key, make) { if (sent[key]) return; sent[key] = 1; send(make()); }
  fetch(q.fetch, { method: "POST" }).then(function (r) { return r.json(); }).then(function (j) {
    token = j["auth-token"]; if (!token) throw new Error("no token");
    var u = base + "/activities/state?stateId=LMS.LaunchData&activityId=" + encodeURIComponent(q.activityId) + "&agent=" + encodeURIComponent(q.actor) + "&registration=" + encodeURIComponent(q.registration);
    return fetch(u, { headers: headers() }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
  }).then(function (d) { ctx = (d && d.contextTemplate) || null; ready = true; flush(); }).catch(function () { failed = true; queue = []; });
  function finish() {
    if (raw === null || !status) return;
    var scaled = Math.min(1, Math.max(0, raw / 100)), res = { score: { scaled: scaled, raw: raw, min: 0, max: 100 }, success: status === "passed", duration: dur() };
    once("verdict", function () { return status === "passed" ? stmt("passed", "passed", res) : stmt("failed", "failed", res); });
    once("completed", function () { return stmt("completed", "completed", { completion: true, duration: dur() }); });
  }
  window.API = {
    LMSInitialize: function () { once("init", function () { return stmt("initialized", "initialized"); }); return "true"; },
    LMSGetValue: function () { return ""; },
    LMSSetValue: function (k, v) { if (k === "cmi.core.score.raw") raw = Number(v); if (k === "cmi.core.lesson_status") status = v; return "true"; },
    LMSCommit: function () { finish(); return "true"; },
    LMSGetLastError: function () { return "0"; }, LMSGetErrorString: function () { return ""; }, LMSGetDiagnostic: function () { return ""; },
    LMSFinish: function () { finish(); if (!sent.term) { sent.term = 1; send(stmt("terminated", "terminated", { duration: dur() }), true); } return "true"; }
  };
})();
`;

/** the whole package: { files, zip (Uint8Array), filename }. Throws if there are fewer than 2 cards. */
export function buildCmi5({ title = "Flashcards", cards = [], pass = 70 } = {}) {
  if (!Array.isArray(cards) || cards.length < 2) throw new Error("Add at least two cards.");
  const t = clean(title, LIMITS.title) || "Flashcards";
  const script = SHIM + SCO_JS;
  const files = [{ name: "cmi5.xml", data: cmi5Xml({ title: t, pass }) }, { name: "index.html", data: scoHtml({ title: t, cards, pass, script }) }];
  return { files, zip: zipStore(files), filename: `${slug(t)}-cmi5.zip` };
}

// ---------- the page ----------
export function mount(root) {
  const out = root.querySelector(".result"), btn = root.querySelector("[data-cmi5-download]"), msg = root.querySelector("[data-cmi5-msg]");
  let last = null;
  formTool(root, "cmi5", (f) => {
    const { cards, skipped, truncated } = parseCards(f.cards);
    last = cards.length >= 2 ? { title: f.title, cards, pass: f.pass } : null;
    if (btn) btn.disabled = !last;
    if (msg) msg.textContent = "";
    if (!String(f.cards || "").trim()) { out.textContent = "Paste your cards above, one per line, and a summary of the package appears here."; setNext(root, ""); return; }
    if (cards.length < 2) { out.innerHTML = `<p>Found ${cards.length} card${cards.length === 1 ? "" : "s"}. A package needs at least two. Put the question and the answer on one line, split by a tab, a | or a comma.</p>`; setNext(root, ""); return; }
    const pass = passOf(f.pass);
    out.innerHTML = `<h3>${cards.length} cards, ready to download</h3>
      <ul><li>cmi5: one lesson that an LMS or learning record store launches and records with xAPI statements.</li><li>It sends <b>initialized</b>, then <b>passed</b> or <b>failed</b> with the first-try score, <b>completed</b> and <b>terminated</b>.</li><li>Pass mark ${pass}%. Students mark their own answers, so it is a revision check, not an assessment.</li></ul>
      ${skipped ? `<p class="small">${skipped} line${skipped === 1 ? "" : "s"} skipped: no question and answer split, or past the ${LIMITS.cards}-card limit.</p>` : ""}
      <p class="small">First card: <b>${esc(cards[0][0])}</b></p>`;
    setNext(root, `<a href="/tools/flashcards-to-scorm/">use SCORM 1.2 instead</a> if your LMS doesn't take cmi5.`);
  });
  btn?.addEventListener("click", () => {
    if (!last) return;
    try {
      const { zip, filename } = buildCmi5(last);
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([zip], { type: "application/zip" })); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      if (msg) msg.textContent = `Downloaded ${filename}. Nothing was uploaded. Import it into your LMS as a cmi5 package.`;
      try { globalThis.gradifyConsent?.event("cmi5_export", { cards: last.cards.length }); } catch { /* analytics off */ }
    } catch (e) { if (msg) msg.textContent = e.message; }
  });
  root.querySelector("[data-clear]")?.addEventListener("click", () => { const p = root.querySelector("[name=cards]"); p.value = ""; p.dispatchEvent(new Event("input", { bubbles: true })); p.focus(); });
}
