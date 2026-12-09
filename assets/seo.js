// Behaviour for Gradify's free pages (scripts/build-seo.mjs). The pages work without it; this adds what needs a script:
//   - share with a study group, the study-tips opt-in, print buttons (cheat sheet, blurting sheet, index cards)
//   - every tool ([data-tool]): Try an example, Reset, Copy summary (group-chat format), Share link (?s= state), Print,
//     Embed (?embed=1), pin to the tools page; the tool's own code lives in the module named by data-mod
//   - embed mode, focus mode, recently used pages, the study streak and "(2 due)" in the tab title
//   - copy buttons ([data-copy]), privacy-first counts of views and actions, and Microsoft Clarity when configured
import { remember, togglePin, pins, studied, badgeTitle, resumeHtml } from "./memory.js";
import { esc } from "../kit/core/text.js";

const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const params = new URLSearchParams(location.search);
const html = document.documentElement;
const title = () => (document.querySelector("h1")?.textContent || document.title).trim();

// ---------- counts (kit/core/analytics.js): anonymous, and only where allowed ----------
let analytics = null;
const counts = () => (analytics ||= import("/kit/core/analytics.js").catch(() => null));
// the kind of free page this is (its first folder: features, tools, guides, topics …), sent with actions to Google
// Analytics so conversion can be compared by page type
const pageType = location.pathname.split("/")[1] || "home";
// conversion experiments (kit/core/experiments.js): only for visitors who accepted analytics; their actions carry the
// variant they saw, so results compare like with like
let exp = "";
import("/kit/core/experiments.js").then((m) => { m.runExperiments(); exp = m.tags(); }).catch(() => {});
export const act = (event) => counts().then((m) => m?.track(event, "Gradify", { page_type: pageType, ...(exp ? { exp } : {}) }));
counts().then((m) => m?.trackView("Gradify"));
// start fetching the drag-up sheet now, in parallel with the tool's own code, so it's ready the moment the tool is
if (document.querySelector("[data-sheet]")) import("/assets/sheet.js").catch(() => {});
if (document.querySelector("[data-handoff]")) import("/assets/handoff-drop.js").catch(() => {});
if (document.querySelector("[data-ref]")) import("/assets/reference.js").catch(() => {});
if (document.querySelector("[data-primary]")) import("/assets/primary.js").catch(() => {});
// ---------- revision-note lessons (/lessons/…): less open at once ----------
// The page is written in full (search engines and no-script readers get everything); here the goals, the "Questions
// this page answers" flashcards, the summary and key terms, and the sources fold into grouped accordions, styled in
// assets/seo.css ("Lessons, Apple-style"). A link to a question (#q-…) opens it.
function foldLessonPage(page) {
  const fold = (title, sub, nodes, { open = false, id = "" } = {}) => {
    const d = document.createElement("details"); d.className = "lp-fold"; d.open = open; if (id) d.id = id;
    d.innerHTML = `<summary><span class="lp-ft"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</span><i class="lp-chev" aria-hidden="true"></i></summary><div class="lp-fb"></div>`;
    d.querySelector(".lp-fb").append(...nodes); return d;
  };
  const group = (cls = "") => { const g = document.createElement("div"); g.className = `lp-folds ${cls}`.trim(); return g; };
  const n = (k, w) => `${k} ${w}${k === 1 ? "" : "s"}`;
  // the header: kicker, title, answer and the course button on one dark tile
  const h1 = page.querySelector(":scope > h1");
  if (h1) {
    const hero = document.createElement("header"); hero.className = "lp-hero";
    const parts = [page.querySelector(":scope > .lesson-kicker"), h1, page.querySelector(":scope > .answer"), page.querySelector(":scope > p:has(> .btn)")].filter(Boolean);
    parts[0].before(hero); hero.append(...parts);
  }
  // the goals (open) and what to know first (folded)
  const top = page.querySelector(":scope > .co-frame:not(.co-end):not(.co-refs)");
  if (top) {
    const g = group("lp-goals");
    [...top.querySelectorAll(":scope > section")].forEach((s, i) => {
      const h = s.querySelector("h2, h3"), t = h?.textContent.trim() || "Before you start", li = s.querySelectorAll("li").length; h?.remove();
      g.append(fold(t, i ? `${n(li, "thing")} to know first` : n(li, "goal"), [...s.childNodes], { open: i === 0 }));
    });
    top.replaceWith(g);
  }
  // questions this page answers: each one a row you open to check yourself (and, as pairs, the flashcards file)
  const qa = page.querySelector(".lesson-qa");
  const cards = qa ? [...qa.querySelectorAll(":scope > h3")].map((h) => { let a = ""; for (let x = h.nextElementSibling; x && x.tagName !== "H3"; x = x.nextElementSibling) a += ` ${x.textContent}`; return [h.textContent, a]; }) : [];
  if (qa) {
    const hs = [...qa.querySelectorAll(":scope > h3")];
    if (hs.length) {
      const g = group();
      hs.forEach((h) => {
        const body = []; for (let x = h.nextElementSibling; x && x.tagName !== "H3"; x = x.nextElementSibling) body.push(x);
        const d = fold(h.textContent.trim(), "", body, { id: h.id }); h.remove(); g.append(d);
      });
      qa.append(g);
    }
  }
  // the summary, key terms and sources, folded together near the end
  const end = page.querySelector(":scope > .co-end"), refs = page.querySelector(":scope > .co-refs");
  if (end || refs) {
    const g = group(); (end || refs).before(g);
    if (end) { const names = [...end.querySelectorAll(":scope > section > h2")].map((h) => h.textContent.trim()); g.append(fold(names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1).toLowerCase()}` : names[0] || "Summary", "The lesson in a few lines", [end])); }
    if (refs) g.append(fold("Sources and further reading", "", [refs]));
  }
  // the notes as varied, figure-led sections (kit/course/layout.js), loaded when needed
  const notes = page.querySelector(".lesson-notes");
  if (notes) import("/kit/course/layout.js").then((m) => {
    m.layoutLesson([...notes.querySelectorAll(":scope > section")]);
    // files: the notes, the flashcards and the diagrams to keep, after the summary and sources
    const at = page.querySelector(".lp-folds:not(.lp-goals):not(.lesson-qa .lp-folds)") || notes;
    const f = m.filesPanel({ title: page.querySelector("h1")?.textContent, notes, cards, figures: m.figuresOf(notes) });
    f.classList.add("lp-files"); at.after(f);
  }).catch(() => {});
  const openHash = () => { const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (!el) return; for (let d = el.closest("details"); d; d = d.parentElement?.closest("details")) d.open = true; el.scrollIntoView(); };
  openHash(); addEventListener("hashchange", openHash);
}
{ const page = document.querySelector("article.lesson-page"); if (page) foldLessonPage(page); }
import("/kit/core/vitals.js").then((m) => m.watchVitals("Gradify")).catch(() => {});
import("/kit/core/attribution.js").then((m) => m.captureFirstTouch()).catch(() => {});

// ---------- revision topic hubs (/revision/<topic>/, scripts/seo/clusters.mjs): what visitors do there, by topic ----------
// Google Analytics, with consent (kit/core/consent.js). Sign-ups, checkouts and payments are tied back to the hub a
// learner first landed on through the account's first-touch record (kit/core/attribution.js; docs/ANALYTICS.md).
if (pageType === "revision") {
  const topic = location.pathname.split("/")[2] || "index", ev = (name, p = {}) => globalThis.gradifyConsent?.event(name, { topic, ...p });
  const KIND = { "cluster-lesson": "revision_lesson_click", "cluster-tool": "revision_tool_click", "cluster-cards": "revision_flashcards_start", "cluster-plan": "revision_plan_start" };
  ev("revision_hub_view");
  document.addEventListener("click", (e) => { const a = e.target.closest?.("a[data-cta]"); if (a && KIND[a.dataset.cta]) ev(KIND[a.dataset.cta]); });
  document.addEventListener("toggle", (e) => {
    if (!e.target.matches?.("ol.cluster-qs details") || !e.target.open) return;
    ev("revision_question_reveal", { question: [...document.querySelectorAll("ol.cluster-qs details")].indexOf(e.target) + 1 });
  }, true);
}

// ---------- copy ----------
export async function copy(text, msgEl, done = "Copied.") {
  try { await navigator.clipboard.writeText(text); if (msgEl) msgEl.textContent = done; return true; }
  catch { if (msgEl) msgEl.textContent = "Couldn't copy: select the text and copy it yourself."; return false; }
}
// copy an element's text exactly (citations), without the "(from …)" line the other copy buttons add
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-copy-el]"); if (!b) return;
  const el = document.querySelector(b.dataset.copyEl); if (!el) return;
  copy(el.innerText.trim(), null).then((ok) => { if (ok) { const old = b.textContent; b.textContent = "Copied"; setTimeout(() => { b.textContent = old; }, 1500); } });
});
// the "accessed" date in citations is today's
for (const el of $$("[data-today]")) el.textContent = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-copy]"); if (!b) return;
  const src = b.dataset.copy.startsWith("#") ? document.querySelector(b.dataset.copy)?.innerText : b.dataset.copy;
  const old = b.textContent;
  copy(`${src}\n(from ${location.origin}${location.pathname})`).then((ok) => { if (ok) { b.textContent = "Copied"; setTimeout(() => { b.textContent = old; }, 1500); } });
});

// ---------- calls to action into the app (counted, so we can see which pages send people to study) ----------
document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="/app.html"], a[href*="lifeos.html"], a[data-cta]'); if (a) act("cta_click"); });

// ---------- share with a study group ----------
for (const b of $$("[data-share]")) b.addEventListener("click", async () => {
  const msg = b.parentElement.querySelector(".share-msg");
  const link = new URL(location.pathname, location.origin);
  link.searchParams.set("utm_source", "share"); link.searchParams.set("utm_medium", "group-chat");
  const data = { title: document.title, text: document.querySelector('meta[name="description"]')?.content || "", url: link.href };
  act("share");
  try {
    if (navigator.share) { await navigator.share(data); return; }
    await navigator.clipboard.writeText(`${data.title}\n${data.url}`);
    msg.textContent = "Link copied. Paste it into your group chat.";
  } catch (e) { if (e?.name !== "AbortError") msg.textContent = data.url; }
});

// ---------- study-tips opt-in ----------
for (const f of $$("[data-optin]")) f.addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = f.querySelector(".optin-msg"), email = f.querySelector("input[type=email]").value;
  msg.textContent = "Sending…";
  try {
    const { joinWaitlist } = await import("/kit/data/waitlist.js");
    await joinWaitlist(email, "Study tips");
    msg.innerHTML = 'You\'re on the list. Your plan is ready now: <a href="/templates/7-day-exam-plan/">open the 7-day exam plan</a>.';
    f.querySelector("button").disabled = true;
  } catch (err) { msg.textContent = err?.invalid ? err.message : "That didn't send. Try again in a moment."; }
});

// ---------- the Verified waitlist (getgradify.com/verified/): one list per subject and role ----------
for (const f of $$("[data-verified-join]")) f.addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = f.querySelector(".optin-msg"), email = f.querySelector("input[type=email]").value, subject = f.querySelector("[name=subject]").value, role = f.querySelector("[name=role]").value;
  if (!subject) { msg.textContent = "Choose a subject first."; return; }
  msg.textContent = "Sending…";
  try {
    const { joinWaitlist } = await import("/kit/data/waitlist.js");
    await joinWaitlist(email, `Verified: ${subject} (${role === "teacher" ? "teacher" : role === "reviewer" ? "reviewer" : "student"})`);
    msg.textContent = role === "reviewer" ? `Thank you. We'll email you about reviewing ${subject}.` : `You're on the list. We'll email you once, when ${subject} is Verified.`;
    f.querySelector("button").disabled = true;
  } catch (err) { msg.textContent = err?.invalid ? err.message : "That didn't send. Try again in a moment."; }
});

// ---------- print: plain, or a mode (cheat sheet, blurting sheet, index cards) set on <html> while printing ----------
for (const b of $$("[data-print]")) b.addEventListener("click", () => {
  const mode = b.dataset.print;
  if (mode) html.dataset.print = mode;
  act("print"); studied(); print();
  setTimeout(() => { delete html.dataset.print; }, 500);
});

// answers inside closed <details> (flashcards, FAQs, quiz answers) print too: open them for the printout only
let opened = [];
addEventListener("beforeprint", () => { opened = $$("details:not([open])"); opened.forEach((d) => { d.open = true; }); });
addEventListener("afterprint", () => { opened.forEach((d) => { d.open = false; }); opened = []; });

// ---------- embed mode (?embed=1): just the tool or deck, links open in a new tab ----------
if (params.get("embed") === "1") {
  html.classList.add("embed");
  for (const a of $$("a[href]")) { a.target = "_blank"; a.rel = "noopener"; }
}

// ---------- focus mode: hide the navigation and everything but the study material ----------
const FOCUS = "gradify.focus";
try { if (localStorage.getItem(FOCUS) === "1") html.classList.add("focus"); } catch { /* storage blocked */ }
for (const b of $$("[data-focus]")) {
  const sync = () => { b.setAttribute("aria-pressed", String(html.classList.contains("focus"))); b.textContent = html.classList.contains("focus") ? "Exit focus mode" : "Focus mode"; };
  sync();
  b.addEventListener("click", () => { html.classList.toggle("focus"); try { localStorage.setItem(FOCUS, html.classList.contains("focus") ? "1" : "0"); } catch { /* storage blocked */ } sync(); });
}

// ---------- tools ----------
const enc = (o) => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const dec = (s) => { try { return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))))); } catch { return null; } };
/** a tool's inputs: fixed fields, and its repeating rows */
export function stateOf(root) {
  const field = (el) => (el.type === "checkbox" ? el.checked : el.value);
  const f = {}; for (const el of $$("[name]", root)) if (!el.closest(".row") && !el.closest("[data-nostate]")) f[el.name] = field(el);
  const r = $$(".rows > .row", root).map((row) => Object.fromEntries($$("[name]", row).map((el) => [el.name, field(el)])));
  return { f, r };
}
/** "+10d" in an example means ten days from today, so examples with dates never go stale */
export const relDate = (v, now = new Date()) => (typeof v === "string" && /^\+\d+d$/.test(v) ? new Date(now.getTime() + Number(v.slice(1, -1)) * 864e5).toISOString().slice(0, 10) : v);
export function applyState(root, s) {
  if (!s) return;
  // field by field, with a change event each, so a select that fills another (unit kind → units) runs first
  for (const [k, v] of Object.entries(s.f || {})) { const el = root.querySelector(`[name="${k}"]:not(.row [name])`); if (el) { if (el.type === "checkbox") el.checked = Boolean(v); else el.value = relDate(v); el.dispatchEvent(new Event("change", { bubbles: true })); } }
  if (s.r && root.loadRows) root.loadRows(s.r.map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, relDate(v)]))));
  root.dispatchEvent(new Event("input", { bubbles: true }));
}

async function mountTools() {
  const tools = $$("[data-tool]"); if (!tools.length) return;
  for (const root of tools) {
    const initial = stateOf(root);
    const mod = await import(`/assets/${root.dataset.mod || "study-tools"}.js`);
    mod.mount?.(root);
    const shared = params.get("s") && dec(params.get("s")); if (shared) applyState(root, shared);
    // a drag-up sheet for the tool's inputs (assets/sheet.js), once its rows are in
    for (const s of $$("[data-sheet]", root)) import("/assets/sheet.js").then((m) => m.mount(s)).catch(() => {});
    for (const b of $$("[data-load-example]")) b.addEventListener("click", () => { applyState(root, JSON.parse(root.dataset.example)); root.scrollIntoView({ behavior: "smooth", block: "start" }); });
    if (root.dataset.bar === "off") continue;
    const bar = document.createElement("div"); bar.className = "tool-bar no-print";
    bar.innerHTML = `${root.dataset.example ? '<button type="button" class="ghost" data-x="example">Try an example</button>' : ""}<button type="button" class="ghost" data-x="reset">Reset</button><button type="button" class="ghost" data-x="copy">Copy summary</button><button type="button" class="ghost" data-x="link">Copy share link</button><button type="button" class="ghost" data-x="print">Print</button><button type="button" class="ghost" data-x="embed">Embed</button><span class="tool-msg" role="status" aria-live="polite"></span><textarea class="embed-code" rows="3" readonly hidden aria-label="Embed code"></textarea>`;
    root.append(bar);
    const msg = bar.querySelector(".tool-msg"), code = bar.querySelector(".embed-code");
    const link = (extra = "") => `${location.origin}${location.pathname}?s=${enc(stateOf(root))}${extra}`;
    bar.addEventListener("click", (e) => {
      const x = e.target.closest("[data-x]")?.dataset.x; if (!x) return;
      if (x === "example") { applyState(root, JSON.parse(root.dataset.example)); msg.textContent = "Example loaded: change any number to try your own."; }
      if (x === "reset") { try { localStorage.removeItem(`gradify.tool.${root.dataset.tool}`); } catch { /* storage blocked */ } applyState(root, { f: initial.f, r: [{}, {}, {}] }); history.replaceState(null, "", location.pathname); msg.textContent = "Reset."; }
      if (x === "copy") { act("share"); copy(`${title()}\n${(root.dataset.summary || root.querySelector(".result")?.innerText || "").trim()}\n\nOpen it: ${link()}`, msg, "Summary copied. Paste it into your notes or group chat."); }
      if (x === "link") { act("share"); copy(link(), msg, "Link copied: it opens this tool with your numbers filled in."); }
      if (x === "print") { act("print"); print(); }
      if (x === "embed") { code.hidden = false; code.value = `<iframe src="${link("&embed=1")}" title="${esc(title())}" width="100%" height="560" style="border:0;border-radius:12px;max-width:720px" loading="lazy"></iframe>\n<p style="font:12px sans-serif">${esc(title())} by <a href="${location.origin}${location.pathname}">Gradify</a></p>`; code.select(); copy(code.value, msg, "Embed code copied: paste it into your site, blog or Notion (/embed)."); }
    });
    let used = false;
    root.addEventListener("input", () => { if (!used) { used = true; act("tool_use"); studied(); } });
  }
}
mountTools().catch((e) => console.warn("tools", e));
for (const el of $$("[data-tool-hub]")) import("/assets/hub.js").then((m) => m.mount(el));

// ---------- pin, remember, streak, due badge ----------
for (const b of $$("[data-pin]")) {
  const path = location.pathname, sync = (on) => { b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "★ Pinned" : "☆ Pin this tool"; };
  sync(pins().some((x) => x.path === path));
  b.addEventListener("click", () => sync(togglePin(path, title())));
}
if (!html.classList.contains("embed")) remember(location.pathname, title());
for (const el of $$("[data-resume]")) el.innerHTML = resumeHtml(esc, location.pathname);
badgeTitle();

// ---------- topic pages ----------
if (document.querySelector("[data-topic]")) import("/assets/topic.js").then((m) => m.mount()).catch((e) => console.warn("topic", e));

// ---------- Microsoft Clarity (gradify.config.js CLARITY_ID): only where counts are allowed, and cookieless ----------
import("/gradify.config.js").then(async ({ CLARITY_ID }) => {
  if (!CLARITY_ID || !(await counts())?.analyticsAllowed()) return;
  window.clarity = window.clarity || function (...a) { (window.clarity.q = window.clarity.q || []).push(a); };
  window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
  const s = document.createElement("script"); s.async = true; s.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`; document.head.append(s);
}).catch(() => {});

// "What are you studying?" on the Subjects and Exam boards pages (kit/ui/study-picker.js)
{ const el = document.querySelector("[data-study-picker]"); if (el) import("/kit/ui/study-picker.js").then((m) => m.mountStudyPicker(el)).catch(() => {}); }
