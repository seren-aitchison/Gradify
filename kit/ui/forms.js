// Forms that don't get in the way (docs/FORMS.md): every Gradify form can use these, one line each.
//
//   const d = autosave(form, "goal:new")              drafts kept quietly as you type, and put back by themselves
//                                                       after a reload ("Picked up where you left off · Start
//                                                       fresh"); cleared on submit: d.clear(). { status } shows state
//   validate(form, { rules })                           friendly messages under each field as it's left, and on submit
//                                                       the first problem focused: "Choose a day", not "Invalid input"
//   conditional(form)                                   <div data-show-if="kind=habit"> shows only when it applies
//   dateShortcuts(input) / timeShortcuts(input)         Today · Tomorrow · Saturday · Next week, and Now · 9:00 · After
//                                                       school · Evening, as chips beside the field
//   combobox(select)                                    a long <select> becomes a searchable, keyboard-friendly list
//   chipSelect(el, { options, value, onChange })        pick several (topics, tags, sets) as removable chips
//   templates(form, "plan-block")                       quick picks: one tap fills the form the way it was filled
//                                                       before ("Evening chemistry · 19:00 · 45 min")
//
// The pure parts (dates, times, messages, conditions, drafts) are tested in tests/forms.test.mjs.
import { esc, ensureStyles, readJson, writeJson } from "./store.js";
import { uiIcon } from "./icons.js";
import { askText } from "./overlay.js";

// ---------- dates and times (pure) ----------
const pad = (n) => String(n).padStart(2, "0");
/** a date as a form's value: "2026-11-29" in the learner's own calendar */
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (d, n) => { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() + n); return x; };
/**
 * The date shortcuts for a field: [label, value]. kind "soon" (plans, schedules) or "deadline" (exams, goals).
 * Pure: now is passed in.
 */
export function dateShortcuts(now = new Date(), { kind = "soon", min = null } = {}) {
  const d = new Date(now), dow = d.getDay();   // 0 Sunday
  const sat = addDays(d, ((6 - dow + 7) % 7) || 7), mon = addDays(d, ((8 - dow) % 7) || 7);
  const list = kind === "deadline"
    ? [["In a week", addDays(d, 7)], ["In 2 weeks", addDays(d, 14)], ["In a month", addDays(d, 30)], ["End of term", endOfTerm(d)], ["In 3 months", addDays(d, 91)]]
    : [["Today", d], ["Tomorrow", addDays(d, 1)], [dow === 6 || dow === 0 ? "Next Saturday" : "Saturday", sat], ["Next Monday", mon], ["In a week", addDays(d, 7)]];
  return list.map(([l, x]) => [l, ymd(x)]).filter(([, v]) => !min || v >= min);
}
/** the end of the current UK school or university term: mid-December, late March or mid-July */
export function endOfTerm(d = new Date()) {
  const y = d.getFullYear(), ends = [new Date(y, 2, 28), new Date(y, 6, 18), new Date(y, 11, 16), new Date(y + 1, 2, 28)];
  return ends.find((e) => e > addDays(d, 6)) || ends.at(-1);
}
/** a time rounded up to the next quarter hour: "16:07" → "16:15" (pure) */
export function nextQuarter(now = new Date()) {
  const m = now.getHours() * 60 + now.getMinutes(), q = Math.min(23 * 60 + 45, Math.ceil((m + 1) / 15) * 15);
  return `${pad(Math.floor(q / 60))}:${pad(q % 60)}`;
}
/** the time shortcuts for a field: [label, "HH:MM"]. On today's date, times already past are left out. Pure. */
export function timeShortcuts(now = new Date(), { day = null } = {}) {
  const list = [["Now", nextQuarter(now)], ["Morning", "09:00"], ["Lunch", "12:30"], ["After school", "16:00"], ["Evening", "19:00"], ["Late", "21:00"]];
  const today = !day || day === ymd(now), cut = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  return list.filter(([l, t], i) => i === 0 || !today || t > cut).filter(([, t], i, a) => a.findIndex(([, x]) => x === t) === i);
}
/** "HH:MM" plus minutes, kept within the day (pure) */
export function addMinutes(hhmm, mins) {
  const [h, m] = String(hhmm || "0:0").split(":").map(Number), t = Math.min(24 * 60 - 1, Math.max(0, h * 60 + m + mins));
  return `${pad(Math.floor(t / 60))}:${pad(t % 60)}`;
}
export const DURATIONS = [[15, "15 min"], [25, "25 min"], [45, "45 min"], [60, "1 hour"], [90, "1½ hours"]];

// ---------- friendly validation (pure) ----------
/**
 * What's wrong with a field's value, in words that say how to fix it, or "" when it's fine.
 * f: { label, type, value, required, min, max, minLength, maxLength, pattern, step } (from the input itself).
 */
export function problemWith(f) {
  const v = String(f.value ?? "").trim(), what = String(f.label || "this").replace(/\s*\(optional\)\s*$/i, "").toLowerCase();
  if (!v) return f.required ? (f.type === "select-one" || f.type === "radio" ? `Choose ${article(what)}` : f.type === "date" ? `Choose a date` : f.type === "time" ? `Choose a time` : f.type === "file" ? "Choose a file" : `Add ${article(what)}`) : "";
  if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "That doesn't look like an email address: check for a missing @ or dot";
  if (f.type === "number") {
    const n = Number(v);
    if (!Number.isFinite(n)) return "Use a number, like 3";
    if (f.min !== "" && f.min != null && n < Number(f.min)) return `Use ${f.min} or more`;
    if (f.max !== "" && f.max != null && n > Number(f.max)) return `Use ${f.max} or less`;
    if (Number(f.step) === 1 && !Number.isInteger(n)) return "Use a whole number";
  }
  if (f.type === "date" && f.min && v < f.min) return f.min === ymd(new Date()) ? "Choose today or a later date" : `Choose ${niceDate(f.min)} or later`;
  if (f.type === "date" && f.max && v > f.max) return `Choose ${niceDate(f.max)} or earlier`;
  if (f.minLength > 0 && v.length < f.minLength) return `A little longer, please: at least ${f.minLength} characters`;
  if (f.maxLength > 0 && v.length > f.maxLength) return `Shorter, please: ${f.maxLength} characters at most (this is ${v.length})`;
  if (f.pattern && !new RegExp(`^(?:${f.pattern})$`).test(v)) return f.title || "Check the format";
  return "";
}
const article = (w) => (/^(a|an|the|your)\s/.test(w) ? w : /^[aeiou]/.test(w) ? `an ${w}` : `a ${w}`);
const niceDate = (s) => new Date(`${s}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long" });

/** does a data-show-if condition hold for these values? "kind=habit", "kind=habit,counted", "deadline", "!deadline" (pure) */
export function shows(cond, values) {
  return String(cond).split("&").every((part) => {
    const c = part.trim(), not = c.startsWith("!"), [k, list] = c.replace(/^!/, "").split("=");
    const v = values[k], have = Array.isArray(v) ? v : v == null || v === "" ? [] : [String(v)];
    const ok = list == null ? have.length > 0 && !have.includes("false") : list.split(",").some((x) => have.includes(x.trim()));
    return not ? !ok : ok;
  });
}

// ---------- drafts (pure parts) ----------
const DRAFTS = "gradify.drafts", MAX_DRAFTS = 30, DRAFT_DAYS = 14;
/** forget every draft on this device, and the import kept part-way: on sign-out, so the next person can't open them */
// every autosave on the page, so sign-out can stop them all before it forgets their drafts
const LIVE = new Set();
let frozen = false;
export function clearDrafts() {
  frozen = true;   // nothing on this page saves a draft again (a reload, as on sign-out, starts afresh)
  for (const stop of [...LIVE]) stop();
  for (const k of [DRAFTS, "gradify.importJob"]) { try { localStorage.removeItem(k); } catch { /* storage unavailable */ } }
}
/** keep a draft (pure over the record): newest first, at most 30, none older than 14 days */
export function putDraft(rec = {}, key, values, now = Date.now()) {
  const out = { ...rec, [key]: { v: values, t: now } };
  const keys = Object.keys(out).filter((k) => now - out[k].t < DRAFT_DAYS * 864e5).sort((a, b) => out[b].t - out[a].t).slice(0, MAX_DRAFTS);
  return Object.fromEntries(keys.map((k) => [k, out[k]]));
}
/** a draft worth offering: something was actually written, and it differs from what the form starts with (pure) */
export function worthKeeping(values, start = {}) {
  return Object.entries(values).some(([k, v]) => { const a = Array.isArray(v) ? v.join(",") : String(v ?? "").trim(), b = Array.isArray(start[k]) ? start[k].join(",") : String(start[k] ?? "").trim(); return a !== b && a !== ""; });
}
export const drafts = () => readJson(DRAFTS, {});
export const dropDraft = (key) => { const r = drafts(); delete r[key]; writeJson(DRAFTS, r); };

// ---------- in the browser ----------
/** every named field's value (checkbox groups as arrays) */
export function valuesOf(form) {
  const out = {};
  for (const el of form.elements) {
    if (!el.name || el.type === "file" || el.type === "submit" || el.type === "button" || el.dataset.noDraft != null) continue;
    if (el.type === "checkbox") { const all = form.querySelectorAll(`[name="${CSS.escape(el.name)}"]`); if (all.length > 1) { (out[el.name] ||= []); if (el.checked) out[el.name].push(el.value); } else out[el.name] = el.checked ? (el.value || "on") : ""; }
    else if (el.type === "radio") { if (el.checked) out[el.name] = el.value; else if (!(el.name in out)) out[el.name] = ""; }
    else if (el.multiple) out[el.name] = [...el.selectedOptions].map((o) => o.value);
    else out[el.name] = el.value;
  }
  return out;
}
export function fill(form, values = {}) {
  for (const [k, v] of Object.entries(values)) {
    const els = form.querySelectorAll(`[name="${CSS.escape(k)}"]`);
    els.forEach((el) => {
      if (el.type === "checkbox") el.checked = Array.isArray(v) ? v.includes(el.value) : Boolean(v) && v !== "";
      else if (el.type === "radio") el.checked = el.value === v;
      else if (el.multiple) [...el.options].forEach((o) => { o.selected = (v || []).includes(o.value); });
      else el.value = v ?? "";
      el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true }));
    });
  }
}
const when = (t) => { const m = Math.round((Date.now() - t) / 6e4); return m < 1 ? "a moment ago" : m < 60 ? `${m} min ago` : new Date(t).toLocaleString("en-GB", { weekday: "short", hour: "2-digit", minute: "2-digit" }); };

/**
 * Autosave a form as a draft on this device, show its state, and offer a draft back after an interruption.
 * o: { status: element for the state pill, start: the values the form opens with, onRestore }
 */
export function autosave(form, key, o = {}) {
  ensureStyles();
  const start = o.start || valuesOf(form);
  // drafts stay out of sight: no state pill unless the form asks for one (o.status, or indicator: true)
  const pill = o.status || (o.indicator ? Object.assign(document.createElement("span"), { className: "gx-fstate" }) : null);
  if (pill && !o.status) (form.querySelector(".row-actions, .gx-factions, [data-form-actions]") || form).append(pill);
  pill?.setAttribute("role", "status"); pill?.setAttribute("aria-live", "polite");
  const show = (state, t) => { if (!pill) return; pill.dataset.state = state; pill.innerHTML = state === "saving" ? `${uiIcon("cloud")}<span>Saving draft…</span>` : state === "saved" ? `${uiIcon("check")}<span>Draft saved ${when(t)}</span>` : state === "unsaved" ? `${uiIcon("edit")}<span>Unsaved changes</span>` : state === "failed" ? `${uiIcon("alert")}<span>Couldn't keep a draft on this device</span>` : ""; };
  let timer = 0, done = false;
  const save = () => {
    if (done || frozen) return;
    const v = valuesOf(form);
    if (!worthKeeping(v, start)) { dropDraft(key); show(""); return; }
    show("saving");
    const ok = writeJson(DRAFTS, putDraft(drafts(), key, v));
    show(ok ? "saved" : "failed", Date.now());
  };
  const onEdit = () => { if (done) return; show("unsaved"); clearTimeout(timer); timer = setTimeout(save, 600); };
  form.addEventListener("input", onEdit); form.addEventListener("change", onEdit);
  // leaving the page or the tab mid-way keeps what's there
  const flush = () => { if (!done) { clearTimeout(timer); save(); } };
  addEventListener("pagehide", flush); document.addEventListener("visibilitychange", flush);
  addEventListener("hashchange", flush, { once: true });
  const stop = () => { done = true; clearTimeout(timer); removeEventListener("pagehide", flush); document.removeEventListener("visibilitychange", flush); removeEventListener("hashchange", flush); LIVE.delete(stop); };
  LIVE.add(stop);
  // an earlier draft of this same form comes straight back, with one quiet line to start fresh instead
  const was = drafts()[key];
  if (was && worthKeeping(was.v, start) && JSON.stringify(was.v) !== JSON.stringify(valuesOf(form))) {
    fill(form, was.v); o.onRestore?.(was.v);
    const note = document.createElement("p"); note.className = "gx-draftnote"; note.setAttribute("role", "status");
    note.innerHTML = `${uiIcon("undo")}<span>Picked up where you left off ${esc(when(was.t))}.</span><button type="button" class="gx-link" data-fresh>Start fresh</button>`;
    (form.querySelector("[data-draft-note]") || form).prepend(note);
    note.querySelector("[data-fresh]").addEventListener("click", () => { dropDraft(key); fill(form, start); o.onRestore?.(start); note.remove(); form.querySelector("input:not([type=hidden]), textarea, select")?.focus(); });
    setTimeout(() => { note.classList.add("fade"); }, 12000);
  }
  return {
    /** the form was submitted (or cancelled for good): the draft goes */
    clear() { stop(); dropDraft(key); show(""); form.querySelector(".gx-draftnote")?.remove(); },
    save, show,
  };
}

/** friendly inline validation: checked as each field is left (and fixed as it's typed in), all checked on submit */
export function validate(form, { rules = {}, onValid = null } = {}) {
  ensureStyles();
  form.noValidate = true;
  const labelOf = (el) => el.dataset.label || el.closest("label")?.querySelector("span")?.textContent || el.getAttribute("aria-label") || el.placeholder || el.name;
  const msgEl = (el) => {
    let m = form.querySelector(`[data-msg-for="${CSS.escape(el.name || el.id)}"]`);
    if (!m) { m = Object.assign(document.createElement("p"), { className: "gx-fmsg" }); m.dataset.msgFor = el.name || el.id; m.id = `gx-m-${Math.random().toString(36).slice(2, 8)}`; (el.closest("label") || el).after(m); }
    return m;
  };
  const check = (el) => {
    if (!el.name && !el.id) return "";
    if (el.closest("[hidden]") || el.disabled) return "";   // a field that doesn't apply isn't checked
    // a field can say in its own words what's missing: data-required-msg="Say what you'll study"
    const custom = rules[el.name]?.(el.value, form) || (el.dataset.requiredMsg && el.required && !String(el.value).trim() ? el.dataset.requiredMsg : "");
    const msg = custom || problemWith({ label: labelOf(el), type: el.type, value: el.type === "radio" ? form.querySelector(`[name="${CSS.escape(el.name)}"]:checked`)?.value : el.value, required: el.required, min: el.min, max: el.max, minLength: el.minLength, maxLength: el.maxLength, pattern: el.pattern, step: el.step, title: el.title });
    const m = msgEl(el);
    m.textContent = msg; m.hidden = !msg;
    el.setAttribute("aria-invalid", String(Boolean(msg)));
    const ids = new Set((el.getAttribute("aria-describedby") || "").split(" ").filter(Boolean)); if (msg) ids.add(m.id); else ids.delete(m.id);
    if (ids.size) el.setAttribute("aria-describedby", [...ids].join(" ")); else el.removeAttribute("aria-describedby");
    return msg;
  };
  const fields = () => [...form.elements].filter((el) => el.name && !["submit", "button", "fieldset", "hidden"].includes(el.type));
  form.addEventListener("focusout", (e) => { if (e.target.name && e.target.value !== "") check(e.target); });
  form.addEventListener("input", (e) => { if (e.target.getAttribute?.("aria-invalid") === "true") check(e.target); });
  form.addEventListener("change", (e) => { if (e.target.getAttribute?.("aria-invalid") === "true" || e.target.type === "radio") check(e.target); });
  const all = () => { let first = null; for (const el of fields()) { const m = check(el); if (m && !first) first = el; } return first; };
  if (onValid) form.addEventListener("submit", (e) => { e.preventDefault(); const bad = all(); if (bad) { bad.focus(); return; } onValid(valuesOf(form), e); });
  return { check, all, ok: () => !all() };
}

/** fields that show only when they apply: <div data-show-if="kind=habit"> (inside the form) */
export function conditional(form) {
  const paint = () => { const v = valuesOf(form); form.querySelectorAll("[data-show-if]").forEach((el) => { el.hidden = !shows(el.dataset.showIf, v); }); };
  form.addEventListener("change", paint); form.addEventListener("input", paint); paint();
  return paint;
}

function chipsBeside(input, list, { label, onPick }) {
  ensureStyles();
  const box = document.createElement("div"); box.className = "gx-sugg"; box.setAttribute("role", "group"); box.setAttribute("aria-label", label);
  const paint = (items) => { box.innerHTML = items.map(([l, v]) => `<button type="button" data-v="${esc(v)}" aria-pressed="${input.value === v}">${esc(l)}</button>`).join(""); };
  paint(list());
  box.addEventListener("click", (e) => { const b = e.target.closest("[data-v]"); if (!b) return; input.value = b.dataset.v; input.dispatchEvent(new Event("input", { bubbles: true })); input.dispatchEvent(new Event("change", { bubbles: true })); onPick?.(b.dataset.v); paint(list()); });
  input.addEventListener("change", () => paint(list()));
  (input.closest("label") || input).after(box);
  return { repaint: () => paint(list()), el: box };
}
/** date chips beside a date input */
export function wireDateShortcuts(input, { kind = "soon", onPick } = {}) {
  return chipsBeside(input, () => dateShortcuts(new Date(), { kind, min: input.min || null }), { label: "Quick dates", onPick });
}
/** time chips beside a time input; day: a function giving the chosen day, so past times today are left out */
export function wireTimeShortcuts(input, { day = () => null, onPick } = {}) {
  return chipsBeside(input, () => timeShortcuts(new Date(), { day: day() }), { label: "Quick times", onPick });
}

/**
 * A searchable, keyboard-friendly dropdown in place of a long <select> (which stays, hidden, as the source of truth, so
 * forms and listeners keep working). Type to filter; ↑↓ to move; Enter to choose; Escape to close.
 */
export function combobox(select, { placeholder = "Type to search" } = {}) {
  if (!select || select.dataset.combo) return null;
  ensureStyles();
  select.dataset.combo = "1";
  const id = `gx-cb${Math.random().toString(36).slice(2, 8)}`, opts = () => [...select.options].filter((o) => !o.disabled);
  const wrap = document.createElement("div"); wrap.className = "gx-combo";
  wrap.innerHTML = `<input type="text" role="combobox" aria-expanded="false" aria-controls="${id}" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="${esc(placeholder)}"><ul role="listbox" id="${id}" hidden></ul>`;
  select.after(wrap); select.hidden = true; select.tabIndex = -1;
  const input = wrap.querySelector("input"), list = wrap.querySelector("ul");
  const labelText = select.closest("label")?.querySelector("span")?.textContent || select.getAttribute("aria-label") || "";
  if (labelText) input.setAttribute("aria-label", labelText);
  let shown = [], at = -1;
  const sync = () => { input.value = select.selectedOptions[0]?.textContent?.trim() || ""; };
  const open = (all = false) => {
    const t = all ? "" : input.value.trim().toLowerCase();
    shown = opts().filter((o) => !t || o.textContent.toLowerCase().includes(t) || o.value.toLowerCase().includes(t));
    at = Math.max(0, shown.findIndex((o) => o.value === select.value));
    list.innerHTML = shown.length ? shown.map((o, i) => `<li role="option" id="${id}-${i}" data-i="${i}" aria-selected="${i === at}">${esc(o.textContent)}${o.parentElement.tagName === "OPTGROUP" ? `<small>${esc(o.parentElement.label)}</small>` : ""}</li>`).join("") : `<li class="none" aria-disabled="true">Nothing matches</li>`;
    list.hidden = false; input.setAttribute("aria-expanded", "true"); mark();
  };
  const close = () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); };
  const mark = () => { list.querySelectorAll("[role=option]").forEach((li) => li.setAttribute("aria-selected", String(Number(li.dataset.i) === at))); if (shown[at]) { input.setAttribute("aria-activedescendant", `${id}-${at}`); list.querySelector(`#${id}-${at}`)?.scrollIntoView({ block: "nearest" }); } };
  const choose = (i) => { const o = shown[i]; if (!o) return; select.value = o.value; select.dispatchEvent(new Event("input", { bubbles: true })); select.dispatchEvent(new Event("change", { bubbles: true })); sync(); close(); };
  input.addEventListener("focus", () => { input.select(); open(true); });
  input.addEventListener("input", () => open());
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); if (list.hidden) open(true); else { at = Math.min(shown.length - 1, at + 1); mark(); } }
    else if (e.key === "ArrowUp") { e.preventDefault(); at = Math.max(0, at - 1); mark(); }
    else if (e.key === "Enter") { if (!list.hidden) { e.preventDefault(); choose(at); } }
    else if (e.key === "Escape") { if (!list.hidden) { e.preventDefault(); e.stopPropagation(); sync(); close(); } }
    else if (e.key === "Tab") { if (!list.hidden && shown[at] && input.value.trim()) choose(at); else { sync(); close(); } }
  });
  list.addEventListener("mousedown", (e) => e.preventDefault());
  list.addEventListener("click", (e) => { const li = e.target.closest("[role=option]"); if (li) choose(Number(li.dataset.i)); });
  input.addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== input) { sync(); close(); } }, 120));
  select.addEventListener("change", sync);
  sync();
  return { input, refresh: sync };
}

/**
 * Several choices as removable chips, with a box to add more (type to filter the options; Enter adds the first match,
 * or a new value when allowNew). value: [values]; options: [[value, label]]. onChange(values).
 */
export function chipSelect(host, { options = [], value = [], onChange = () => {}, allowNew = false, label = "Add", placeholder = "Type to add", normalise = (s) => s.trim() } = {}) {
  ensureStyles();
  let vals = [...value];
  const id = `gx-cs${Math.random().toString(36).slice(2, 8)}`, name = (v) => options.find(([k]) => k === v)?.[1] || v;
  host.classList.add("gx-chips-in");
  host.innerHTML = `<ul class="gx-chipl" aria-label="Chosen"></ul><input type="text" role="combobox" aria-expanded="false" aria-controls="${id}" aria-label="${esc(label)}" placeholder="${esc(placeholder)}" autocomplete="off"><ul role="listbox" id="${id}" hidden></ul>`;
  const chips = host.querySelector(".gx-chipl"), input = host.querySelector("input"), list = host.querySelector("[role=listbox]");
  let shown = [];
  const paint = () => { chips.innerHTML = vals.map((v) => `<li><span>${esc(name(v))}</span><button type="button" data-rm="${esc(v)}" aria-label="Remove ${esc(name(v))}">${uiIcon("close")}</button></li>`).join(""); };
  const set = (next) => { vals = [...new Set(next)]; paint(); onChange(vals); };
  const open = () => {
    const t = input.value.trim().toLowerCase();
    shown = options.filter(([v, l]) => !vals.includes(v) && (!t || l.toLowerCase().includes(t))).slice(0, 12);
    const nw = allowNew && t && !options.some(([, l]) => l.toLowerCase() === t) ? normalise(input.value) : "";
    list.innerHTML = [...shown.map(([v, l], i) => `<li role="option" data-i="${i}" aria-selected="${i === 0}">${esc(l)}</li>`), nw ? `<li role="option" data-new="${esc(nw)}">Add “${esc(nw)}”</li>` : ""].join("");
    list.hidden = !list.innerHTML; input.setAttribute("aria-expanded", String(!list.hidden));
  };
  input.addEventListener("focus", open); input.addEventListener("input", open);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); const first = shown[0]?.[0] || (allowNew && input.value.trim() ? normalise(input.value) : null); if (first) { set([...vals, first]); input.value = ""; open(); } }
    else if (e.key === "Backspace" && !input.value && vals.length) set(vals.slice(0, -1));
    else if (e.key === "Escape") { list.hidden = true; input.setAttribute("aria-expanded", "false"); }
  });
  input.addEventListener("blur", () => setTimeout(() => { list.hidden = true; input.setAttribute("aria-expanded", "false"); }, 120));
  list.addEventListener("mousedown", (e) => e.preventDefault());
  list.addEventListener("click", (e) => { const li = e.target.closest("[role=option]"); if (!li) return; set([...vals, li.dataset.new || shown[Number(li.dataset.i)][0]]); input.value = ""; open(); input.focus(); });
  chips.addEventListener("click", (e) => { const b = e.target.closest("[data-rm]"); if (b) { set(vals.filter((v) => v !== b.dataset.rm)); input.focus(); } });
  paint();
  return { get value() { return [...vals]; }, set };
}

/** reusable form templates on this device: save how a form is filled, and fill it the same way again */
const TPL = "gradify.formTemplates";
export const formTemplates = (kind) => readJson(TPL, {})[kind] || [];
export function saveFormTemplate(kind, name, values) { const all = readJson(TPL, {}); const list = (all[kind] || []).filter((t) => t.name !== name); all[kind] = [{ name: String(name).slice(0, 60), values, t: Date.now() }, ...list].slice(0, 12); return writeJson(TPL, all); }
export function deleteFormTemplate(kind, name) { const all = readJson(TPL, {}); all[kind] = (all[kind] || []).filter((t) => t.name !== name); writeJson(TPL, all); }
export function templates(form, kind, { omit = [], onApply = null, describe = (v) => v.title || "", host = null } = {}) {
  ensureStyles();
  // "quick picks": the ways this form is usually filled, one tap each; remembering one appears only once there's
  // something worth remembering
  const bar = document.createElement("div"); bar.className = "gx-picks";
  const paint = () => {
    const list = formTemplates(kind), v = valuesOf(form), filled = worthKeeping(v, {}) && String(v.title || "").trim();
    bar.innerHTML = `${list.length ? `<span class="gx-picks-k">Quick picks</span>${list.map((t, i) => `<span class="gx-pick"><button type="button" data-use="${i}" title="${esc(describe(t.values))}">${esc(t.name)}</button><button type="button" class="gx-pickx" data-del="${i}" aria-label="Forget the quick pick ${esc(t.name)}">${uiIcon("close")}</button></span>`).join("")}` : ""}${filled ? `<button type="button" class="gx-link gx-picks-save" data-save>${uiIcon("plus")}Remember as a quick pick</button>` : ""}`;
    bar.hidden = !bar.innerHTML;
  };
  paint();
  form.addEventListener("input", paint); form.addEventListener("change", paint);
  bar.addEventListener("click", async (e) => {
    const list = formTemplates(kind);
    const u = e.target.closest("[data-use]"); if (u) { const t = list[Number(u.dataset.use)]; fill(form, t.values); onApply?.(t.values); paint(); return; }
    const d = e.target.closest("[data-del]"); if (d) { deleteFormTemplate(kind, list[Number(d.dataset.del)].name); paint(); return; }
    if (e.target.closest("[data-save]")) {
      const v = valuesOf(form); for (const k of omit) delete v[k];
      const name = await askText({ title: "Name this quick pick", label: "Name", value: v.title || "" }); if (!name) return;
      saveFormTemplate(kind, name.trim(), v); paint();
    }
  });
  (host || form).append(bar);
  return { repaint: paint };
}
