// What Gradify Learn's three views share: calls, sign-in, events, media (capture, shrink, show), the story feed,
// messages and translation.
import { esc } from "../core/text.js";
import { toast } from "../ui/feedback.js";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../../gradify.config.js";
import { LANGS, langName, eventIcs, WORK_KINDS } from "./rules.js";

export { esc, toast };

/** a copy of one child's data, as a file (the token is the child's or a parent's) */
export async function downloadData(token) {
  const r = await anon("learn_export", { p_token: token });
  if (ok(r)) saveFile("gradify-learn-data.json", JSON.stringify(r, null, 2), "application/json");
}

export const REASONS = {
  "signed out": "Sign in first.", "not yours": "You don't have access to that.", missing: "That's no longer here.", code: "That code isn't right, or it has expired.",
  name: "Add a name first.", limit: "You've reached the limit for this.", full: "That one is full.", points: "Not enough points yet.", closed: "This class has finished.",
  off: "Comments are switched off for this class.", empty: "Add something first.", "owner only": "Only the class owner can do that.", "leaders only": "Only a school leader can do that.",
  teacher: "Choose an approved colleague.", wait: "Too many wrong codes from this network. Wait ten minutes and try again.", offline: "You're offline, or the online service isn't set up.", unready: "Gradify Learn isn't switched on yet. The classroom toolkit still works.",
};
export const why = (r) => REASONS[r?.reason] || (/paused/.test(r?.error || "") ? r.error : /space for photos/.test(r?.error || "") ? r.error : "That didn't go through. Try again in a moment.");
/** show why a call failed; returns whether it worked */
export const ok = (r, done = "") => { if (r?.ok) { if (done) toast(done); return true; } toast(why(r), { tone: "error" }); return false; };

const reasonOf = (message = "") => (/jwt|permission/i.test(message) ? "signed out" : /find the function|does not exist|schema cache/i.test(message) ? "unready" : "error");
/** an RPC with no sign-in (students and parents) */
export async function anon(fn, args) {
  if (!SUPABASE_URL) return { ok: false, reason: "offline" };
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, { method: "POST", headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json", ...(SUPABASE_ANON_KEY.startsWith("eyJ") ? { Authorization: `Bearer ${SUPABASE_ANON_KEY}` } : {}) }, body: JSON.stringify(args) });
    const body = await res.json().catch(() => null);
    return res.ok && body ? body : { ok: false, reason: reasonOf(body?.message), error: body?.message };
  } catch { return { ok: false, reason: "offline" }; }
}
/** the signed-in account, or null */
export async function account() {
  try {
    const { CloudStore } = await import("../data/store.js");
    const store = await CloudStore.create();
    const user = store ? (await store.db.auth.getUser()).data?.user : null;
    if (!user) return null;
    return { user, rpc: async (fn, args) => { const { data, error } = await store.db.rpc(fn, args); return error ? { ok: false, reason: reasonOf(error.message), error: error.message } : data; } };
  } catch { return null; }
}

export const stored = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
export const store_ = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* not kept */ } };
export const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
export const when = (t) => (t ? new Date(t).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "");

export function saveFile(name, data, type) {
  const url = typeof data === "string" && data.startsWith("data:") ? data : URL.createObjectURL(new Blob([data], { type }));
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
  if (url.startsWith("blob:")) setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** one click, submit and change handler per view root: [data-act="name"], <form data-form="name">, [data-change="name"] */
export function wire(root, { acts = {}, forms = {}, changes = {} }) {
  root.onclick = (e) => { const b = e.target.closest("[data-act]"); if (b && root.contains(b)) acts[b.dataset.act]?.(b.dataset, b, e); };
  root.onsubmit = (e) => { e.preventDefault(); const f = e.target.closest("[data-form]"); if (f) forms[f.dataset.form]?.(Object.fromEntries(new FormData(f)), f); };
  root.onchange = (e) => { const b = e.target.closest("[data-change]"); if (b) changes[b.dataset.change]?.(b.value, b.dataset, b); };
}
export const btn = (label, act, data = "", primary = false) => `<button type="button" class="btn ${primary ? "btn-primary" : "btn-ghost"} btn-sm" data-act="${act}" ${data}>${label}</button>`;
export const tabs = (list, current, base) => `<nav class="ln-tabs" aria-label="Sections">${list.map(([id, label]) => `<a href="#/${base}/${id}" ${id === current ? 'aria-current="page"' : ""}>${esc(label)}</a>`).join("")}</nav>`;
export const empty = (t) => `<p class="ln-empty">${esc(t)}</p>`;

// ---------- media ----------
const MAX = 1_900_000;
const readUrl = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); });
/** a chosen file as a data URL: photos are redrawn smaller, which also drops their location data */
export async function fileData(file) {
  if (!file || !file.size) return "";
  if (file.type.startsWith("image/")) {
    const img = await createImageBitmap(file), k = Math.min(1, 1280 / Math.max(img.width, img.height));
    const c = Object.assign(document.createElement("canvas"), { width: Math.round(img.width * k), height: Math.round(img.height * k) });
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.72);
  }
  if (!/^(video\/(mp4|webm)|audio\/(mp4|webm|ogg)|application\/pdf)/.test(file.type)) throw new Error("Use a photo, an MP4 or WebM video, a recording or a PDF.");
  const url = await readUrl(file);
  if (url.length > MAX) throw new Error("That file is too big. Keep videos and PDFs under about 1.4 MB.");
  return url;
}
/** record from the microphone; returns { stop(): Promise<dataUrl> }, stopping by itself after a minute */
export async function recordVoice() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const rec = new MediaRecorder(stream, { audioBitsPerSecond: 32000 }), parts = [];
  rec.ondataavailable = (e) => parts.push(e.data);
  const done = new Promise((res) => { rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); res(readUrl(new Blob(parts, { type: rec.mimeType }))); }; });
  rec.start(); const limit = setTimeout(() => rec.state === "recording" && rec.stop(), 60000);
  return { stop: () => { clearTimeout(limit); if (rec.state === "recording") rec.stop(); return done; } };
}
export function drawPad(canvas) {
  const g = canvas.getContext("2d"); let down = false;
  g.fillStyle = "#fff"; g.fillRect(0, 0, canvas.width, canvas.height); g.lineWidth = 4; g.lineCap = "round"; g.strokeStyle = "#14141f";
  const at = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * (canvas.width / r.width), (e.clientY - r.top) * (canvas.height / r.height)]; };
  canvas.onpointerdown = (e) => { down = true; canvas.setPointerCapture(e.pointerId); g.beginPath(); g.moveTo(...at(e)); };
  canvas.onpointermove = (e) => { if (down) { g.lineTo(...at(e)); g.stroke(); } };
  canvas.onpointerup = canvas.onpointercancel = () => { down = false; };
  return { colour: (c) => { g.strokeStyle = c; }, clear: () => { const s = g.strokeStyle; g.fillStyle = "#fff"; g.fillRect(0, 0, canvas.width, canvas.height); g.strokeStyle = s; }, data: () => canvas.toDataURL("image/png") };
}
export const mediaButton = (id) => (id ? `<div class="ln-media">${btn("Show attachment", "media", `data-id="${esc(id)}"`)}</div>` : "");
/** swap the button for what it holds; get(id) → { ok, data } */
export async function showMedia(button, get) {
  const r = await get(button.dataset.id);
  if (!r?.data) return ok({ ok: false, reason: "missing" });
  const d = esc(r.data), kind = r.data.slice(5, 11);
  button.parentElement.innerHTML = kind.startsWith("image/") ? `<img src="${d}" alt="Attached picture">` : kind.startsWith("video/") ? `<video controls src="${d}"></video>`
    : kind.startsWith("audio/") ? `<audio controls src="${d}"></audio>` : `<a class="btn btn-ghost btn-sm" download="attachment.pdf" href="${d}">Download PDF</a>`;
}
export const workCard = (w, extra = "") => `<article class="ln-card"><p class="ln-meta">${esc(WORK_KINDS[w.kind] || w.kind)}${w.activity ? ` · ${esc(w.activity)}` : ""} · ${esc(when(w.at))}</p>
  ${w.body ? `<p class="ln-pre">${esc(w.body)}</p>` : ""}${mediaButton(w.media)}${w.comment ? `<p class="ln-note">Teacher: ${esc(w.comment)}</p>` : ""}${extra}</article>`;

// ---------- translation (on the device, where the browser has a translator) ----------
export const langPicker = (lang) => `<label class="ln-lang">Language <select data-change="lang">${LANGS.map((c) => `<option value="${c}" ${c === lang ? "selected" : ""}>${esc(langName(c, c) || c)}</option>`).join("")}</select></label>`;
const translators = new Map();
export async function translate(root, to) {
  const all = [...root.querySelectorAll("[data-tr]")];
  if (!globalThis.Translator || !globalThis.LanguageDetector) {
    if (to !== "en") toast("This browser can't translate on the device yet. A current version of Chrome or Edge can, or use your browser's own page translation.");
    return false;
  }
  try {
    const detector = await globalThis.LanguageDetector.create();
    for (const el of all) {
      el.dataset.original ??= el.textContent;
      const from = (await detector.detect(el.dataset.original))[0]?.detectedLanguage || "en";
      if (from === to) { el.textContent = el.dataset.original; continue; }
      const key = `${from}>${to}`;
      if (!translators.has(key)) translators.set(key, await globalThis.Translator.create({ sourceLanguage: from, targetLanguage: to }));
      el.textContent = await translators.get(key).translate(el.dataset.original);
    }
    return true;
  } catch { toast("That couldn't be translated here. The original is shown."); return false; }
}

// ---------- the story feed ----------
/** @param o { staff, canComment, canRespond } */
export function feedHtml(posts, o = {}) {
  if (!posts.length) return empty("Nothing posted yet.");
  return posts.map((p) => {
    const d = p.data || {}, c = p.counts || {};
    let extra = "";
    if (p.kind === "poll") extra = `<div class="ln-row">${(d.options || []).map((x, i) => btn(`${esc(x)} (${c[`vote${i}`] || 0})`, "respond", `data-id="${p.id}" data-kind="vote" data-value="${i}"`, p.mine?.vote === String(i))).join("")}</div>`;
    if (p.kind === "event") extra = `<p><b>${esc(d.date ? new Date(`${d.date}T12:00`).toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" }) : "")}${d.time ? `, ${esc(d.time)}` : ""}</b></p>
      <div class="ln-row">${["yes", "maybe", "no"].map((v) => btn(`${{ yes: "Going", maybe: "Maybe", no: "Can't go" }[v]}`, "respond", `data-id="${p.id}" data-kind="rsvp" data-value="${v}"`, p.mine?.rsvp === v)).join("")}${btn("Add to calendar", "ics", `data-id="${p.id}"`)}</div>`;
    if (p.kind === "signup") extra = `<ul class="ln-list">${(d.slots || []).map((s, i) => `<li><span>${esc(s.label)} <span class="ln-meta">${c[`slot${i}`] || 0} of ${Number(s.n) || 0}</span></span>${btn(p.mine?.[`slot${i}`] ? "Signed up. Remove" : "Sign up", "respond", `data-id="${p.id}" data-kind="slot${i}" data-value="${p.mine?.[`slot${i}`] ? "" : "yes"}"`)}</li>`).join("")}</ul>`;
    const replies = o.staff && p.responses?.length ? `<details><summary>${p.responses.length} replies</summary><ul>${p.responses.map((r) => `<li>${esc(r.name)}: ${esc(r.kind.startsWith("slot") ? d.slots?.[r.kind.slice(4)]?.label || r.kind : r.kind === "vote" ? d.options?.[r.value] || r.value : r.kind === "rsvp" ? r.value : r.kind)}</li>`).join("")}</ul></details>` : "";
    return `<article class="ln-card"><p class="ln-meta">${p.school ? "School · " : ""}${esc(p.author)} · ${esc(when(p.at))}${p.kind === "update" ? "" : ` · ${esc(p.kind)}`}</p><p class="ln-pre" data-tr>${esc(p.body)}</p>${mediaButton(p.media)}${extra}
      ${(p.comments || []).map((x) => `<p class="ln-note"><b>${esc(x.name)}</b>: <span data-tr>${esc(x.text)}</span> ${o.staff && !(p.school && !o.school) ? btn("Remove", "uncomment", `data-id="${p.id}" data-who="${x.who}"`) : ""}</p>`).join("")}
      <div class="ln-row">${btn(`♥ ${c.like || 0}`, "respond", `data-id="${p.id}" data-kind="like" data-value=""`, "like" in (p.mine || {}))}
      ${o.canComment ? btn(o.staff ? "Comment" : "Comment to the teacher", "comment", `data-id="${p.id}"`) : ""}${o.staff ? (p.school && !o.school ? "" : btn("Delete post", "unpost", `data-id="${p.id}"`)) : btn("Report", "respond", `data-id="${p.id}" data-kind="report" data-value="reported"`)}${c.report && o.staff ? `<span class="ln-flag">Reported ${c.report}</span>` : ""}</div>${replies}</article>`;
  }).join("");
}
export function downloadEvent(posts, id) {
  const p = posts.find((x) => x.id === id);
  if (p?.data?.date) saveFile("gradify-event.ics", eventIcs({ id: p.id, title: p.body.slice(0, 80), date: p.data.date, time: p.data.time }), "text/calendar");
}

export const composer = (kinds = ["update", "announcement", "poll", "event", "signup"]) => `<form data-form="post" class="ln-card">
  <label class="ln-field">Post<textarea name="body" rows="3" maxlength="2000" required placeholder="What's happening?"></textarea></label>
  <div class="ln-row"><label>Type <select name="kind">${kinds.map((k) => `<option value="${k}">${{ update: "Update", announcement: "Announcement", poll: "Poll", event: "Event", signup: "Volunteer sign-up" }[k]}</option>`).join("")}</select></label>
    <label>Photo, video or PDF <input type="file" name="file" accept="image/*,video/mp4,video/webm,application/pdf"></label></div>
  <details><summary>Poll choices, event date or sign-up places</summary>
    <label class="ln-field">Poll choices, one per line<textarea name="options" rows="2"></textarea></label>
    <div class="ln-row"><label>Date <input type="date" name="date"></label><label>Time <input type="time" name="time"></label></div>
    <label class="ln-field">Sign-up places, one per line as “Bake sale stall x 3”<textarea name="slots" rows="2"></textarea></label></details>
  <button class="btn btn-primary btn-sm" type="submit">Post</button></form>`;
/** the composer's fields → the server's post */
export async function postFrom(f, form) {
  const data = {};
  if (f.kind === "poll") { data.options = f.options.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 6); if (data.options.length < 2) throw new Error("Give a poll at least two choices."); }
  if (f.kind === "event") { if (!f.date) throw new Error("Give the event a date."); Object.assign(data, { date: f.date, time: f.time }); }
  if (f.kind === "signup") { data.slots = f.slots.split("\n").map((s) => s.match(/^\s*(.+?)(?:\s*x\s*(\d+))?\s*$/i)).filter(Boolean).slice(0, 10).map((m) => ({ label: m[1].slice(0, 60), n: Number(m[2] || 1) })); if (!data.slots.length) throw new Error("Add at least one sign-up place."); }
  return { kind: f.kind, body: f.body, data, media: await fileData(form.querySelector('[type="file"]')?.files[0]) };
}

export const threadHtml = (r, mineStaff) => `<div class="ln-thread" aria-live="polite">${r.messages.length ? r.messages.map((m) => {
  const mine = m.staff === mineStaff, later = new Date(m.at) > new Date();
  return `<div class="ln-msg ${mine ? "mine" : ""}"><p class="ln-meta">${esc(m.sender)} · ${esc(when(m.at))}${later ? " · scheduled" : ""}${mine && !later && r.read_at && r.read_at >= m.at ? " · Read" : ""}</p><p class="ln-pre" data-tr>${esc(m.body)}</p>${later && m.id ? btn("Cancel", "cancel", `data-id="${m.id}"`) : ""}</div>`;
}).join("") : empty("No messages yet.")}</div>`;
