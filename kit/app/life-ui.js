// Gradify Life in the study app: what every Life screen shares (kit/app/life-views.js, kit/app/life-more.js).
//
//   lifeContext({ store, toast, rerender })   the repository (learner's record, kind "life"), settings, rules,
//                                             the plan's blocks, and helpers to schedule records into the plan
//   widget({ … })                             the one structure every card follows: header, title, status,
//                                             optional metric, content, actions, footer; and loading/empty/error
//   rowHtml(rec), recordForm(rec), wireLife(root, ctx)
// The engine is kit/life/ (pure, tests/life.test.mjs); this file only draws it and saves what the learner does.
import * as state from "../data/learner-state.js";
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { openModal, confirmDestructive } from "../ui/overlay.js";
import { DOMAINS, TYPES, STATUS, domainOf, typeOf, isSensitive } from "../life/domains.js";
import { createRepo, lifeBackend } from "../life/model.js";
import { permsOf, visible } from "../life/privacy.js";
import { STARTER_RULES } from "../life/automation.js";
import { lifeScreenOf } from "./life-routes.js";
import { planItems, toBlockRow, dayKey, prefsOf, freeMinutes, eventBlocks } from "../life/schedule.js";
import { travelBlocks } from "../life/depth.js";
import { localDay } from "../life/intel.js";
import { secureBackend, unlockKeyring, createKeyring, changePassphrase, shredArea } from "../life/crypto.js";

const DAY = 864e5;
let stylesOn = false;
export function lifeStyles() {
  if (stylesOn || typeof document === "undefined" || document.getElementById("life-css")) return;
  stylesOn = true;
  document.head.append(Object.assign(document.createElement("link"), { id: "life-css", rel: "stylesheet", href: new URL("./life.css", import.meta.url).href }));
}

export const DEFAULT_SETTINGS = Object.freeze({ setup: false, perms: {}, prefs: {}, baseline: {}, dashboard: null, stated: {}, mode: "normal", aiOn: false, lastReview: null, receipts: [],
  layout: null, preset: "balanced", notify: {}, a11y: {}, views: [], e2ee: false, lockAfter: 10, weather: false, consent: {}, connectors: {}, lastBackup: null, bioLock: null, imports: {}, templates: [] });

// One secure backend for the session: private records are sealed with per-area keys (kit/life/crypto.js) once
// end-to-end encryption is on, and stay readable only while unlocked. History entries about a private record are
// sealed too (they carry a copy of it). The keyring (wrapped keys only) lives in the record's "_keys" entry.
let secure = null, idleTimer = null;
/** the device lock (kit/app/life-tools.js bioCheck): until it's passed, sensitive areas stay out of view on this device */
export const bio = { ok: false };
const shouldSeal = (v) => Boolean(v?.private || v?.before?.private);
function secureLayer() {
  if (!secure) {
    secure = secureBackend(lifeBackend(state), { shouldSeal });
    if (secure.list().some((e) => e.key === "_keys")) secure.enable(true);
  }
  return secure;
}
/** before signing out: finish (or count) private saves under way and lock, so nothing is still being written when the copy is cleared */
export async function settleLife() { return secure?.isUnlocked() ? secure.lockWhenWritten().catch(() => 0) : 0; }
// a Life screen on show is drawn again (the router re-runs it), so what it shows follows the lock at once
// (every Life screen, the journal, focus and timeline included: kit/app/life-routes.js)
const repaintLife = () => { if (typeof location !== "undefined" && lifeScreenOf(location.hash)) dispatchEvent(new HashChangeEvent("hashchange")); };
/** lock private records now (the panic lock, and after being idle); resolves with how many changes couldn't be kept */
export function lockLife() {
  let done = Promise.resolve(0);
  if (secure?.isUnlocked()) {
    // private records stop being listed the moment locking starts (the screen is redrawn without them); seals already
    // under way finish first, so a save just made isn't lost, then the keys go whatever happens (locked in finally)
    done = secure.lockWhenWritten().catch(() => 0).then((lost) => {
      // a change that still couldn't be encrypted can't be kept once the keys go: the learner is told, never left guessing
      if (lost) import("../ui/feedback.js").then((m) => m.toast(`Locked. ${lost} private change${lost === 1 ? "" : "s"} couldn't be encrypted, so ${lost === 1 ? "it wasn't" : "they weren't"} saved.`)).catch(() => {});
      dispatchEvent(new CustomEvent("life-locked", { detail: { lost } }));
      repaintLife();
      return lost;
    });
  }
  bio.ok = false;
  repaintLife();
  // notices may name private records: they go from the notification centre with the lock
  import("./inbox-feed.js").then((m) => m.setLifeLive([])).catch(() => {});
  return done;
}
function armIdle(minutes) {
  if (typeof addEventListener === "undefined") return;
  clearTimeout(idleTimer);
  if (!minutes || !secure?.isUnlocked()) return;
  idleTimer = setTimeout(lockLife, minutes * 60e3);
}
if (typeof addEventListener !== "undefined") for (const ev of ["pointerdown", "keydown"]) addEventListener(ev, () => { if (secure?.isUnlocked()) armIdle(Number(JSON.parse(localStorage.getItem("gradify.life.lockAfter") || "10"))); }, { passive: true });

export function lifeContext({ store, toast, rerender }) {
  const sb = secureLayer();
  const repo = createRepo(sb);
  const settings = () => ({ ...DEFAULT_SETTINGS, ...(repo.meta("_set", {}) || {}) });
  const saveSettings = (patch) => repo.putMeta("_set", { ...settings(), ...patch });
  const rules = () => { const saved = repo.meta("_rules", null); return Array.isArray(saved) ? saved : STARTER_RULES.map((r) => ({ ...r })); };
  const saveRules = (list) => repo.putMeta("_rules", list);
  const fired = () => new Set(repo.meta("_fired", []));
  const addFired = (keys) => repo.putMeta("_fired", [...new Set([...fired(), ...keys])].slice(-400));
  const perms = () => permsOf(settings().perms);
  const enabled = () => DOMAINS.filter((d) => perms()[d.id].on).map((d) => d.id);
  const bioLocked = () => Boolean(settings().bioLock) && !bio.ok;
  // area or type: a subscription filed under Personal admin is still money
  const records = () => visible(repo.all(), settings().perms).filter((r) => !bioLocked() || !isSensitive(r.domain, r.type));
  /** the plan's blocks; strict: a failed read throws (scheduling against a plan it couldn't read would double-book) */
  async function blocks(days = 14, back = 7, { strict = false } = {}) {
    const from = dayKey(Date.now() - back * DAY), to = dayKey(Date.now() + days * DAY);
    // travel to and from events is busy time too (never saved: worked out from each event's travel time)
    const travel = travelBlocks(records()).filter((b) => b.day >= from && b.day <= to);
    // timed Life events are busy too (they aren't plan rows): worked out here, never saved
    const first = new Date(Date.now() - back * DAY); first.setHours(0, 0, 0, 0);
    const events = records().filter((r) => r.kind === "temporal" && r.start && !r.archived && r.status !== "done").flatMap((r) => eventBlocks(r, first, to));
    try { return [...(await store.listBlocks(from, to)), ...travel, ...events]; } catch (e) { if (strict) throw e; return [...travel, ...events]; }
  }
  const prefs = () => prefsOf(settings().prefs);
  const say = (msg, opts) => toast(esc(msg), opts);

  /** put records into free time in the plan; one Undo takes every block back out */
  async function schedule(list, { quiet = false } = {}) {
    let bl;
    try { bl = await blocks(14, 7, { strict: true }); } catch { say("Couldn't read your plan just now, so nothing was scheduled. Try again in a moment."); haptic("warn"); return { made: [], unplaced: [], placed: [] }; }
    // the records as they are now (the list may be an older copy)
    const current = list.map((r) => repo.get(r.id) || r).filter((r) => !r.archived && r.status !== "done");
    const { placed, unplaced } = planItems(current, { blocks: bl, prefs: prefs(), now: new Date() });
    const made = [];
    for (const { rec, block } of placed) {
      // a private record goes into the plan under a generic label: its title stays inside Life's encryption
      const row = toBlockRow(rec.private ? { ...block, title: `Private: ${domainOf(rec.domain)?.label || "Life"}` } : block);
      const saved = await store.saveBlock(row).catch(() => null);
      if (!saved) continue;
      const now = repo.get(rec.id);
      // deleted, finished or already planned while we were saving: take the new block back out
      if (!now || now.archived || now.status === "done" || now.extra?.blockId) { await store.deleteBlock(saved.id).catch(() => {}); continue; }
      made.push({ id: saved.id, rec: now });
      repo.save({ ...now, status: "scheduled", extra: { ...now.extra, blockId: saved.id, block: { day: block.day, start: block.start_min, end: block.end_min }, why: block.why } }, { what: "scheduled" });
    }
    if (!quiet) {
      const line = made.length ? `Put ${made.length} into your plan${unplaced.length ? `; ${unplaced.length} didn't fit before ${unplaced.length === 1 ? "it's" : "they're"} needed` : ""}.` : unplaced.length ? `No free time before ${unplaced[0].rec.title} is needed. Move something in Smart Plan, or change when it's due.` : "Nothing to schedule.";
      say(line, made.length ? { undo: async () => {
        let stuck = 0;
        for (const m of made) {
          // the link goes only once the block has: a block that couldn't be removed keeps its record
          const ok = await store.deleteBlock(m.id).then(() => true, () => false);
          const cur = repo.get(m.rec.id);
          if (!ok) { stuck++; continue; }
          if (cur && cur.extra?.blockId === m.id) repo.save({ ...cur, status: "todo", extra: { ...cur.extra, blockId: null, block: null } }, { what: "unscheduled" });
        }
        if (stuck) say(`Couldn't remove ${stuck} block${stuck === 1 ? "" : "s"} from your plan. Try again, or remove ${stuck === 1 ? "it" : "them"} in Smart Plan.`);
        rerender();
      } } : {});
    }
    haptic(made.length ? "success" : "warn");
    return { made, unplaced, placed };
  }
  async function freeToday() { const bl = await blocks(1, 0); return freeMinutes(dayKey(new Date()), bl, prefs(), { now: new Date() }); }
  async function freeOn(offset) { const bl = await blocks(offset + 1, 0); const d = new Date(Date.now() + offset * DAY); return freeMinutes(dayKey(d), bl, prefs()); }
  // ---- end-to-end encryption ----
  const keyring = () => repo.meta("_keys", null);
  const persistKeyring = (kr) => repo.putMeta("_keys", kr);
  const crypt = {
    on: () => Boolean(keyring()),
    unlocked: () => sb.isUnlocked(),
    lockedCount: () => sb.lockedCount(),
    /** switch it on: a keyring with a key for every area, the recovery code to show once, and every private record sealed */
    async enable(pass) {
      // once only: a second keyring would strand whatever the first one already sealed. Sync first, so a keyring made
      // on another device is found here rather than replaced
      await state.syncNow?.().catch(() => {});
      if (keyring()) throw new Error("Encryption is already on. Unlock with your passphrase or recovery code instead.");
      const { keyring: kr, recovery } = await createKeyring(pass, { areas: DOMAINS.map((d) => d.id) });
      persistKeyring(kr); sb.enable(true); saveSettings({ e2ee: true });
      // the recovery code is returned even if sealing stops partway: the next unlock seals whatever is left
      let problem = null;
      try { const s = await unlockKeyring(kr, pass); s.onKeyring = persistKeyring; await sb.unlock(s); if (await sb.flush()) problem = "Some private records aren't encrypted yet: see the notice on Life."; }
      catch (x) { problem = `Encryption is on, but sealing stopped: ${x.message}. Unlock again to finish.`; }
      armIdle(settings().lockAfter);
      return { recovery, problem };
    },
    async unlock(secret, { recovery = false } = {}) {
      const s = await unlockKeyring(keyring(), secret, { recovery }); s.onKeyring = persistKeyring;
      const n = await sb.unlock(s); armIdle(settings().lockAfter); return n;
    },
    lock: lockLife,
    // from the keyring as stored now (another device may have shredded an area since this one unlocked): a deleted key
    // must never come back
    async changePassphrase(pass) { const s = sb.session(); if (!s) throw new Error("Unlock first"); const stored = keyring(); if (stored) { s.kr = { ...s.kr, areas: { ...(stored.areas || {}) } }; for (const [area, id] of Object.entries(s.idOf)) if (!stored.areas?.[area]) { s.keys.delete(id); delete s.idOf[area]; } } persistKeyring(await changePassphrase(s, pass)); },
    /** crypto-shredding: delete the area's key, so its sealed records (and every backup of them) can't be read again */
    shred(area) { const kr = keyring(); if (!kr) return null; const { keyring: next, shreddedId } = shredArea(kr, area); persistKeyring(next); const s = sb.session(); if (s) { s.kr = next; s.keys.delete(shreddedId); delete s.idOf[area]; } return shreddedId; },
    flush: () => sb.flush(),
    failures: () => sb.failures(),
  };
  try { localStorage.setItem("gradify.life.lockAfter", JSON.stringify(settings().lockAfter ?? 10)); } catch { /* private window */ }
  return { repo, settings, saveSettings, rules, saveRules, fired, addFired, perms, enabled, records, blocks, prefs, schedule, freeToday, freeOn, say, store, rerender, toast, crypt, bioLocked };
}

// ---------- drawing ----------
export const statusHtml = (s) => `<span class="l-st ${esc(s)}">${esc(STATUS[s]?.label || "")}</span>`;
export const hueOf = (domain) => `#${domainOf(domain)?.hue || "a3a3a3"}`;
export function when(iso, { time = true } = {}) {
  if (!iso) return "";
  const d = new Date(iso), days = Math.round((new Date(d).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / DAY);
  const day = days === 0 ? "Today" : days === 1 ? "Tomorrow" : days === -1 ? "Yesterday" : d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", ...(Math.abs(days) > 300 ? { year: "numeric" } : {}) });
  const t = time && (d.getHours() || d.getMinutes()) ? ` ${d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}` : "";
  return `${day}${t}`;
}
export const gbp = (n) => (n == null ? "" : `£${Number(n).toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`);

/** every card: header (icon, title, status), optional metric, content, actions, footer; state: ready | loading | empty | error */
export function widget({ icon: ic, title, status, metric, metricLabel, body = "", actions = "", foot = "", cls = "", state: st = "ready", empty = "Nothing here yet.", error = "Couldn't load this. Try again.", attrs = "" }) {
  const inner = st === "loading" ? `<div class="lw-load" aria-busy="true"></div>` : st === "error" ? `<p class="lw-err">${esc(error)}</p>` : st === "empty" ? `<p class="lw-empty">${esc(empty)}</p>` : body;
  return `<article class="panel glass lw ${cls}" ${attrs}>
    <div class="lw-head"><h3>${ic ? icon(ic) : ""}${esc(title)}</h3>${status ? statusHtml(status) : ""}</div>
    ${metric != null && st === "ready" ? `<div class="lw-metric">${esc(metric)}${metricLabel ? `<small>${esc(metricLabel)}</small>` : ""}</div>` : ""}
    <div class="lw-body">${inner}</div>
    ${actions ? `<div class="lw-acts">${actions}</div>` : ""}
    ${foot ? `<div class="lw-foot">${foot}</div>` : ""}
  </article>`;
}

/** the small labels that say where something came from: a suggestion, an estimate, private */
export const flagsHtml = (r) => `${r.ai ? `<span class="l-tag ai">Suggestion</span>` : ""}${r.estimate ? `<span class="l-tag est">Estimate</span>` : ""}${r.source === "rule" ? `<span class="l-tag">Automation</span>` : ""}`;

export function metaOf(r) {
  const bits = [];
  const d = r.cutoff || r.due || r.start || r.renews || r.expires;
  if (d) bits.push(r.renews && !r.due ? `Renews ${when(r.renews, { time: false })}` : r.expires && !r.due ? `Expires ${when(r.expires, { time: false })}` : when(d));
  if (r.amount != null) bits.push(r.extra?.currency && r.extra.currency !== "GBP" ? `${{ USD: "$", EUR: "€" }[r.extra.currency] || ""}${Number(r.amount).toLocaleString("en-GB")} ${r.extra.currency}` : gbp(r.amount));
  if (r.mins) bits.push(`${r.mins} min`);
  if (r.extra?.block) bits.push(`Planned ${when(new Date(`${r.extra.block.day}T00:00`).getTime() + r.extra.block.start * 6e4)}`);
  if (r.place) bits.push(r.place);
  if (r.stock != null) bits.push(`${r.stock} left`);
  return bits.join(" · ");
}

export function rowHtml(r, { showDomain = false, actions = true } = {}) {
  const d = domainOf(r.domain), done = r.status === "done", canTick = r.kind === "actionable";
  return `<li data-id="${esc(r.id)}">
    ${canTick ? `<button type="button" class="l-done" data-life="done" aria-pressed="${done}" aria-label="${done ? "Mark not done" : "Mark done"}: ${esc(r.title)}">${done ? icon("check") : ""}</button>` : `<span class="l-done" aria-hidden="true" style="border-color:${hueOf(r.domain)}"></span>`}
    <a class="l-main" href="#/life/r/${esc(r.id)}"><b>${esc(r.title)}</b><small>${esc([showDomain ? d?.label : typeOf(r.type).label, metaOf(r)].filter(Boolean).join(" · "))} ${flagsHtml(r)}</small></a>
    ${actions && canTick && !done && r.status !== "scheduled" ? `<button type="button" class="l-mini" data-life="schedule">Schedule</button>` : ""}
  </li>`;
}
export const listHtml = (recs, opts) => (recs.length ? `<ul class="l-list">${recs.map((r) => rowHtml(r, opts)).join("")}</ul>` : "");

// the add/edit form: the fields each type asks for (kit/life/domains.js TYPES)
const FIELDS = {
  due: ["Due", "datetime-local"], start: ["When", "datetime-local"], end: ["Ends", "datetime-local"], mins: ["How long (minutes)", "number"],
  amount: ["Amount (£)", "number"], recur: ["Repeats", "recur"], place: ["Where", "text"], ref: ["Reference", "text"], why: ["Why it matters", "textarea"],
  birthday: ["Birthday (MM-DD)", "text"], every: ["Keep in touch every … days", "number"], expires: ["Expires", "date"], renews: ["Renews", "date"],
  stock: ["How many left", "number"], warranty: ["Warranty ends", "date"], target: ["Target", "number"], value: ["Value", "number"], when: ["When", "datetime-local"],
  minimum: ["Smallest version that still counts", "text"], wears: ["Times worn", "number"], priority: ["Priority", "priority"], load: ["Effort", "load"],
  rate: ["Interest rate (APR %)", "number"], payment: ["Monthly payment (£)", "number"], utility: ["Meter", "utility"], carrier: ["Courier", "text"], tracking: ["Tracking number", "text"],
  returnBy: ["Return by", "date"], opened: ["Opened", "date"], pao: ["Use within (months of opening)", "number"], travel: ["Travel time each way (minutes)", "number"], room: ["Room", "text"],
};
const local = (iso, type) => { if (!iso) return ""; const d = new Date(iso), p = (n) => String(n).padStart(2, "0"); const day = `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; return type === "date" ? day : `${day}T${p(d.getHours())}:${p(d.getMinutes())}`; };
const EXTRA_FIELDS = ["room", "minimum", "wears", "rate", "payment", "utility", "carrier", "tracking", "returnBy", "opened", "pao", "travel"];
const fieldVal = (r, f) => (f === "warranty" ? r.expires : f === "when" ? (r.start || (r.created ? new Date(r.created).toISOString() : null)) : EXTRA_FIELDS.includes(f) ? r.extra?.[f] : r[f]);
function fieldHtml(f, r) {
  const [label, kind] = FIELDS[f] || [f, "text"], v = fieldVal(r, f);
  if (kind === "recur") return `<label>${label}<select name="recur"><option value="">Doesn't repeat</option>${["daily", "weekdays", "weekly", "fortnightly", "monthly", "yearly"].map((x) => `<option ${r.recur === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>`;
  if (kind === "priority") return `<label>${label}<select name="priority">${[[1, "Most important"], [2, "High"], [3, "Normal"], [4, "Low"]].map(([n, l]) => `<option value="${n}" ${r.priority === n ? "selected" : ""}>${l}</option>`).join("")}</select></label>`;
  if (kind === "load") return `<label>${label}<select name="load">${[["low", "Light"], ["medium", "Medium"], ["high", "Hard thinking"]].map(([n, l]) => `<option value="${n}" ${r.load === n ? "selected" : ""}>${l}</option>`).join("")}</select></label>`;
  if (kind === "utility") return `<label>${label}<select name="utility">${["Electricity", "Gas", "Water"].map((x) => `<option ${v === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>`;
  if (kind === "textarea") return `<label class="wide">${label}<textarea name="${f}">${esc(v || "")}</textarea></label>`;
  const val = kind === "datetime-local" || kind === "date" ? local(v, kind) : v ?? "";
  return `<label>${label}<input name="${f}" type="${kind}" ${kind === "number" ? 'step="any" inputmode="decimal"' : ""} value="${esc(val)}"></label>`;
}
export function recordForm(r, { domain = r.domain, types = domainOf(domain)?.types || ["task"] } = {}) {
  const def = typeOf(r.type), fields = [...new Set([...def.fields, ...(def.kind === "actionable" ? ["priority", "load"] : [])])];
  return `<div class="l-form">
    <label class="wide">Title<input name="title" required maxlength="200" value="${esc(r.title || "")}" autocomplete="off"></label>
    <label>Type<select name="type">${[...new Set([...types, r.type])].filter((t) => TYPES[t]).map((t) => `<option value="${t}" ${t === r.type ? "selected" : ""}>${esc(TYPES[t].label)}</option>`).join("")}</select></label>
    <label>Area<select name="domain">${DOMAINS.map((d) => `<option value="${d.id}" ${d.id === domain ? "selected" : ""}>${esc(d.label)}</option>`).join("")}</select></label>
    ${fields.map((f) => fieldHtml(f, r)).join("")}
    <label class="wide">Notes<textarea name="notes" maxlength="4000">${esc(r.notes || "")}</textarea></label>
    <label>Tags (comma separated)<input name="tags" value="${esc((r.tags || []).join(", "))}"></label>
    <label class="check" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" name="private" ${r.private ? "checked" : ""} style="width:auto"> Private: never shared or sent to an AI</label>
  </div>`;
}
/** the values from a form back into a record */
export function readForm(root, base = {}) {
  const get = (n) => root.querySelector(`[name="${n}"]`);
  const val = (n) => get(n)?.value ?? undefined;
  const isoOf = (n) => { const v = val(n); return v ? new Date(v).toISOString() : (get(n) ? null : undefined); };
  const out = { ...base, title: val("title"), type: val("type") || base.type, domain: val("domain") || base.domain, notes: val("notes") ?? base.notes,
    tags: (val("tags") ?? (base.tags || []).join(",")).split(",").map((s) => s.trim()).filter(Boolean), private: get("private") ? get("private").checked : base.private, extra: { ...(base.extra || {}) } };
  for (const f of ["due", "start", "end"]) { const v = isoOf(f); if (v !== undefined) out[f] = v; }
  // date-only fields are local calendar dates: noon local, so no time zone moves them a day
  const dateOf = (n) => { const v = val(n); return v ? new Date(`${v}T12:00`).toISOString() : (get(n) ? null : undefined); };
  for (const f of ["expires", "renews"]) { const v = dateOf(f); if (v !== undefined) out[f] = v; }
  if (get("warranty")) out.expires = dateOf("warranty");
  if (get("when")) { const v = isoOf("when"); out.start = v; if (v && TYPES[out.type]?.kind === "metric") out.created = Date.parse(v); }
  for (const f of ["mins", "amount", "every", "stock", "target", "value", "priority"]) if (get(f)) out[f] = val(f) === "" ? null : Number(val(f));
  for (const f of ["place", "ref", "why", "birthday", "recur", "load"]) if (get(f)) out[f] = val(f) || null;
  for (const f of ["minimum", "carrier", "tracking", "utility", "room"]) if (get(f)) out.extra[f] = val(f);
  for (const f of ["wears", "rate", "payment", "pao", "travel"]) if (get(f)) out.extra[f] = val(f) === "" ? null : Number(val(f));
  for (const f of ["returnBy", "opened"]) if (get(f)) out.extra[f] = val(f) ? new Date(`${val(f)}T12:00`).toISOString() : null;
  // a product's expiry follows from when it was opened and how long it lasts open
  if (out.type === "product" && out.extra.opened && out.extra.pao) out.expires = addMonthsClamped(out.extra.opened, out.extra.pao).toISOString();
  return out;
}

/** the add dialog, for any area: saves, then offers to schedule */
export function addDialog(ctx, { domain = "time", type } = {}) {
  const d = domainOf(domain) || DOMAINS[0];
  let rec = { title: "", type: type || d.types[0], domain: d.id, priority: 3, load: "medium", tags: [], extra: {}, private: d.sensitive };
  const box = document.createElement("form");
  box.className = "setup-form"; box.style.maxWidth = "none";
  const draw = () => { box.innerHTML = recordForm(rec, { domain: rec.domain }); box.querySelector("[name=title]")?.focus(); };
  draw();
  box.addEventListener("change", (e) => { if (e.target.name === "type" || e.target.name === "domain") { rec = readForm(box, rec); draw(); } });
  const m = openModal({ title: `Add to ${d.label}`, body: box, actions: [{ label: "Cancel", value: false }, { label: "Save", primary: true, run: () => { box.requestSubmit(); return false; } }] });
  box.addEventListener("submit", async (e) => {
    e.preventDefault();
    const next = readForm(box, rec); if (!String(next.title || "").trim()) { box.querySelector("[name=title]").focus(); return; }
    // health, money and people: an explicit yes before anything lands in an area that's off
    if (domainOf(next.domain)?.sensitive && !ctx.perms()[next.domain]?.on) {
      const { consent } = await import("./life-tools.js");
      if (!(await consent(ctx, next.domain))) return;
      const p = ctx.settings().perms || {}; ctx.saveSettings({ perms: { ...p, [next.domain]: { ai: false, share: false, ...(p[next.domain] || {}), on: true } } });
    }
    let saved;
    try { saved = ctx.repo.save(next); } catch (x) { ctx.say(x.message); return; }
    haptic("success"); m.close(true);
    ctx.say(`Added “${saved.title}” to ${domainOf(saved.domain).label}.`, { undo: () => { ctx.repo.remove(saved.id); ctx.rerender(); }, ...(saved.kind === "actionable" ? { action: { label: "Schedule it", run: () => ctx.schedule([saved]).then(ctx.rerender) } } : {}) });
    ctx.rerender();
  });
  return m;
}

/**
 * Mark something done (or undone), the one way every screen does it: a habit ticks today; a repeating task logs this
 * time and moves to its next date; anything else becomes done. `extra` adds fields (Focus's actual minutes). Returns the
 * saved record and whether it's now done.
 */
export function complete(ctx, r, { extra = {}, what, onlyDone = false } = {}) {
  const keptToday = (r.log || []).some((l) => l.done && localDay(l.at) === localDay(Date.now()));
  const done = r.type === "habit" ? !keptToday : r.status !== "done";
  // "Done" from bulk or a swipe only ever completes: a habit already kept today stays kept
  if (onlyDone && !done) return { saved: r, done: true };
  let saved;
  if (r.type === "habit") { const at = new Date().toISOString(), today = localDay(at); const log = (r.log || []).filter((l) => localDay(l.at) !== today); saved = ctx.repo.save({ ...r, log: done ? [...log, { at, done: true }] : log, extra: { ...r.extra, ...extra } }, { what: what || (done ? "kept" : "unkept") }); }
  else if (r.recur && done) { const day = r.extra?.recurDay || (r.due ? new Date(r.due).getDate() : null); saved = ctx.repo.save({ ...r, log: [...(r.log || []), { at: new Date().toISOString(), done: true }], due: nextDue(r), status: "todo", extra: { ...r.extra, ...extra, blockId: null, block: null, ...(day ? { recurDay: day } : {}) } }, { what: what || "done, next one set" }); }
  else saved = ctx.repo.save({ ...r, status: done ? "done" : "todo", extra: { ...r.extra, ...extra } }, { what: what || (done ? "done" : "reopened") });
  return { saved, done };
}

/** one click handler for the actions every Life list offers (data-life="done | schedule | archive | delete | …") */
export function wireLife(root, ctx) {
  // the app's #view outlives each screen, so one handler at a time: a second would run every action twice. It's kept
  // in a plain object, not as a function: a screen's view can be the router's stand-in (a Proxy, kit/app/main.js
  // stageFor), which hands functions back bound, a new copy each read that removeEventListener wouldn't recognise
  root._lifeClick?.abort();
  const wired = new AbortController(); root._lifeClick = wired;
  root.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-life]"); if (!b) return;
    const id = b.closest("[data-id]")?.dataset.id || b.dataset.id, r = id ? ctx.repo.get(id) : null, act = b.dataset.life;
    if (act === "add") { e.preventDefault(); addDialog(ctx, { domain: b.dataset.domain, type: b.dataset.type }); return; }
    if (!r && act !== "undo") return;
    e.preventDefault();
    if (act === "done") {
      const { done } = complete(ctx, r);
      haptic(done ? "complete" : "tap");
      ctx.say(done ? `Done: ${r.title}` : `Reopened: ${r.title}`, { undo: () => { ctx.repo.undo(); ctx.rerender(); } });
      ctx.rerender();
    } else if (act === "schedule") { await ctx.schedule([r]); ctx.rerender(); }
    else if (act === "archive") { ctx.repo.archive(r.id); haptic("tap"); ctx.say(`Archived “${r.title}”.`, { undo: () => { ctx.repo.restore(r.id); ctx.rerender(); } }); ctx.rerender(); }
    else if (act === "restore") { ctx.repo.restore(r.id); ctx.rerender(); }
    else if (act === "delete") {
      if (!(await confirmDestructive({ title: `Delete “${r.title}”?`, body: "It goes from every device. Archive it instead to keep it out of the way.", confirm: "Delete it" }))) return;
      ctx.repo.remove(r.id); haptic("warn"); location.hash = `#/life/${r.domain}`;
    } else if (act === "stock") { const by = Number(b.dataset.by); ctx.repo.save({ ...r, stock: Math.max(0, (r.stock || 0) + by), ...(by > 0 ? { extra: { ...r.extra, restockedAt: new Date().toISOString() } } : {}) }); haptic("tap"); ctx.rerender(); }
    else if (act === "contact") { ctx.repo.save({ ...r, extra: { ...r.extra, lastContact: new Date().toISOString() } }, { what: "in touch" }); haptic("success"); ctx.say(`Noted: in touch with ${r.title}.`); ctx.rerender(); }
    else if (act === "shop") { const s = ctx.repo.save({ type: "shopping", domain: "home", title: r.title, links: [{ to: r.id, rel: "about" }] }); haptic("tap"); ctx.say(`“${s.title}” is on the shopping list.`, { undo: () => { ctx.repo.remove(s.id); ctx.rerender(); } }); ctx.rerender(); }
    else if (act === "focus") location.hash = `#/focus/${r.id}`;
  }, { signal: wired.signal });
}

/** add months and keep the day inside the target month; `day` is the day it should land on when the month has it */
export function addMonthsClamped(date, n, day = new Date(date).getDate()) {
  const d = new Date(date); d.setDate(1); d.setMonth(d.getMonth() + n);
  d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()));
  return d;
}
/** the next date a repeating item is due (a monthly one on the 31st is due on the 28th, 30th or 31st, then the 31st again) */
export function nextDue(r) {
  const d = new Date(r.due || Date.now());
  const step = { daily: 1, weekdays: 1, weekly: 7, fortnightly: 14 }[r.recur];
  if (step) { d.setDate(d.getDate() + step); if (r.recur === "weekdays") while ([0, 6].includes(d.getDay())) d.setDate(d.getDate() + 1); return d.toISOString(); }
  if (r.recur === "monthly") return addMonthsClamped(d, 1, r.extra?.recurDay || d.getDate()).toISOString();
  if (r.recur === "yearly") return addMonthsClamped(d, 12, r.extra?.recurDay || d.getDate()).toISOString();
  return d.toISOString();
}

export const pageHead = ({ kicker, kickerIcon = "sparkles", title, sub = "", actions = "" }) => `<div class="deck-head lo-head"><div><span class="kicker lo-kicker">${icon(kickerIcon)}${esc(kicker)}</span><h1>${esc(title)}</h1>${sub ? `<p class="sub">${sub}</p>` : ""}</div>${actions ? `<div class="row-actions">${actions}</div>` : ""}</div>`;
