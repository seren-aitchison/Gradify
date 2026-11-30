// Gradify Life: bringing existing life in (docs/product/LIFEOS.md, "Synchronisation").
//
// One-way, on this device, from files and text the learner chooses: nothing is uploaded to be read.
//   parseIcs(text)        calendar events (.ics from Google, Apple, Outlook)
//   parseVcf(text)        people and birthdays (.vcf)
//   parseCsv(text)        any CSV: rows as objects (quoted fields, commas inside quotes)
//   fromBankCsv(rows)     spending, plus subscriptions found by repeated payees (monthly, same amount)
//   fromTaskCsv(rows)     tasks from Todoist, Things, TickTick, Microsoft To Do exports
//   fromHealthCsv(rows)   sleep, steps, workouts, weight
//   fromEmail(text)       bills, bookings, receipts and deliveries in a pasted email
// Each returns record inputs (kit/life/model.js) marked with where they came from. classify() then sorts them into the
// autonomy tiers: high-confidence data lands quietly (tier 1); anything that changes the plan is staged for a yes
// (tier 2); anything about money moving is never acted on (tier 3: shown, not done). Pure (tests/life.test.mjs).
import { parseAmount, parseDay, parseTime } from "./capture.js";
import { TYPES } from "./domains.js";
const TYPE_IDS = Object.keys(TYPES);

const unfold = (t) => String(t || "").replace(/\r\n/g, "\n").replace(/\n[ \t]/g, "");
/** how far a time zone is ahead of UTC at an instant, in ms */
const zoneOffset = (ms, tz) => {
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
    return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - ms;
  } catch { return null; }
};
/** an iCalendar date-time: UTC ("Z"), in a named zone (TZID), or floating (this device's local time) */
const icsDate = (v, tz = null) => {
  const m = String(v || "").match(/(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?/); if (!m) return null;
  const [, y, mo, d, h = "00", mi = "00", s = "00", z] = m;
  if (z) return new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s));
  if (tz && m[4]) { const wall = Date.UTC(+y, +mo - 1, +d, +h, +mi, +s), o1 = zoneOffset(wall, tz); if (o1 != null) { const o2 = zoneOffset(wall - o1, tz); return new Date(wall - (o2 ?? o1)); } }
  return new Date(+y, +mo - 1, +d, +h, +mi, +s);
};
/** add calendar months, keeping the day inside the target month (31 Jan + 1 month = 28 or 29 Feb) */
export function addMonths(date, n) { const d = new Date(date), day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d; }
const BYDAY = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
/** the start times of a repeating event (RRULE: DAILY/WEEKLY/MONTHLY/YEARLY, INTERVAL, COUNT, UNTIL, BYDAY), bounded */
/**
 * The start times of a repeating event (RRULE: DAILY/WEEKLY/MONTHLY/YEARLY, INTERVAL, COUNT, UNTIL, BYDAY), bounded.
 * utc: the dates are "floating" wall times held in UTC fields (so this device's own clock changes can't move them);
 * then UNTIL is left to the caller, which applies it after converting each one to its real zone.
 */
function occurrences(start, rule, { horizonDays = 365, max = 100, utc = false } = {}) {
  const r = Object.fromEntries(String(rule).split(";").map((x) => x.split("=")));
  const day = (d) => (utc ? d.getUTCDay() : d.getDay()), addDays = (d, n) => { const x = new Date(d); if (utc) x.setUTCDate(x.getUTCDate() + n); else x.setDate(x.getDate() + n); return x; };
  const months = (d, n) => { if (!utc) return addMonths(d, n); const x = new Date(d), dd = x.getUTCDate(); x.setUTCDate(1); x.setUTCMonth(x.getUTCMonth() + n); x.setUTCDate(Math.min(dd, new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 0)).getUTCDate())); return x; };
  const every = Math.max(1, Number(r.INTERVAL) || 1), count = Number(r.COUNT) || Infinity, until = r.UNTIL && !utc ? icsDate(r.UNTIL) : null;
  // the rule's own instances (COUNT counts these); exclusions are applied afterwards by the caller
  const stop = Math.min(+start + horizonDays * 864e5, until ? +until : Infinity), out = [];
  const days = r.BYDAY ? r.BYDAY.split(",").map((x) => BYDAY[x.slice(-2)]).filter((x) => x != null) : null;
  for (let i = 0, cur = new Date(start); out.length < Math.min(count, max) && +cur <= stop && i < 2000; i++) {
    if (r.FREQ === "WEEKLY" && days) {
      // each week of the cycle: every listed weekday at the event's time
      for (const wd of [...days].sort((a, b) => ((a - day(start) + 7) % 7) - ((b - day(start) + 7) % 7))) {
        const d = addDays(cur, (wd - day(cur) + 7) % 7);
        if (+d >= +start && +d <= stop && out.length < Math.min(count, max)) out.push(d);
      }
      cur = addDays(cur, 7 * every); continue;
    }
    out.push(new Date(cur));
    if (r.FREQ === "DAILY") cur = addDays(cur, every);
    else if (r.FREQ === "WEEKLY") cur = addDays(cur, 7 * every);
    else if (r.FREQ === "MONTHLY") cur = months(start, (i + 1) * every);
    else if (r.FREQ === "YEARLY") cur = months(start, 12 * (i + 1) * every);
    else break;
  }
  return out.length ? out : [start];
}
/** a floating wall-clock date (device-local fields) read as that wall time in a named zone */
/** a floating wall time (held in UTC fields) read as that wall time in a named zone */
const wallIn = (d, tz) => { const p = (n) => String(n).padStart(2, "0"); return icsDate(`${d.getUTCFullYear()}${p(d.getUTCMonth() + 1)}${p(d.getUTCDate())}T${p(d.getUTCHours())}${p(d.getUTCMinutes())}${p(d.getUTCSeconds())}`, tz); };
/** an iCalendar local date-time as a floating wall time in UTC fields */
const floating = (v) => { const m = String(v || "").match(/(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?)?/); return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0))) : null; };
const icsText = (v) => String(v || "").replace(/\\n/g, " ").replace(/\\([,;\\])/g, "$1").trim();

export function parseIcs(text, { limit = 2000 } = {}) {
  const out = [];
  for (const ev of unfold(text).split("BEGIN:VEVENT").slice(1)) {
    const body = ev.split("END:VEVENT")[0];
    const line = (k) => body.match(new RegExp(`^${k}((?:;[^:\\n]*)?):(.*)$`, "m"));
    const get = (k) => line(k)?.[2], tzOf = (k) => (line(k)?.[1] || "").match(/TZID=([^;:]+)/)?.[1]?.replace(/^"|"$/g, "") || null;
    const start = icsDate(get("DTSTART"), tzOf("DTSTART")); if (!start) continue;
    const end = icsDate(get("DTEND"), tzOf("DTEND") || tzOf("DTSTART")) || new Date(+start + 36e5), len = +end - +start;
    const ex = [...body.matchAll(/^EXDATE((?:;[^:\n]*)?):(.*)$/gm)].flatMap((m) => m[2].split(",").map((v) => icsDate(v, (m[1].match(/TZID=([^;:]+)/) || [])[1]))).filter(Boolean);
    // a repeat in a named zone is expanded in that zone's wall time (09:00 New York stays 09:00 across DST), then each
    // occurrence is resolved on its own; exclusions come after the rule's COUNT
    const tz0 = tzOf("DTSTART"), wall0 = tz0 ? floating(get("DTSTART")) : null, rule = get("RRULE");
    const untilAt = rule && /UNTIL=([^;]+)/.test(rule) ? icsDate(rule.match(/UNTIL=([^;]+)/)[1], tz0) : null;
    const series = rule ? (tz0 && wall0 ? occurrences(wall0, rule, { utc: true }).map((d) => wallIn(d, tz0)).filter((d) => !untilAt || +d <= +untilAt) : occurrences(start, rule)) : [start];
    const skip = new Set(ex.map((d) => +d)), starts = series.filter((d) => !skip.has(+d));
    if (!starts.length) continue;
    for (const st of starts) {
      out.push({ type: "event", kind: "temporal", domain: "time", title: icsText(get("SUMMARY")) || "Event", place: icsText(get("LOCATION")) || null, start: st.toISOString(), end: new Date(+st + len).toISOString(), mins: Math.round(len / 6e4), source: "calendar", ref: get("UID") ? `${get("UID")}${starts.length > 1 ? `@${st.toISOString()}` : ""}` : null, extra: { fixed: true, ...(starts.length > 1 ? { series: get("UID") || null } : {}) } });
      if (out.length >= limit) break;
    }
    if (out.length >= limit) break;
  }
  return out;
}

export function parseVcf(text) {
  return unfold(text).split(/BEGIN:VCARD/i).slice(1).map((c) => {
    const get = (k) => c.match(new RegExp(`^${k}(?:;[^:\\n]*)?:(.*)$`, "im"))?.[1]?.trim();
    const name = get("FN") || (get("N") || "").split(";").filter(Boolean).reverse().join(" ");
    const bday = get("BDAY"); const m = bday && bday.match(/(\d{4}|--)-?(\d{2})-?(\d{2})/);
    return name ? { type: "person", kind: "entity", domain: "relationships", title: name, birthday: m ? `${m[2]}-${m[3]}` : null, source: "contacts", extra: { phone: get("TEL") || null } } : null;
  }).filter(Boolean);
}

export function parseCsv(text) {
  const rows = [], s = String(text || "").replace(/\r\n/g, "\n");
  let row = [], cell = "", q = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === '"' && s[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; continue; }
    if (c === '"') q = true; else if (c === ",") { row.push(cell); cell = ""; } else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...rest] = rows.filter((r) => r.some((x) => x.trim()));
  if (!head) return [];
  const keys = head.map((h) => h.trim().toLowerCase());
  return rest.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
}
const pick = (row, names, { not = null } = {}) => { for (const n of names) for (const k of Object.keys(row)) if ((k === n || k.includes(n)) && !(not && not.test(k))) { if (row[k] !== "") return row[k]; } return ""; };
const has = (row, names) => Object.keys(row).some((k) => names.some((n) => k === n || k.includes(n)));
const anyDate = (v) => { if (!v) return null; const m = String(v).match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})/); if (m) return new Date(+(m[3].length === 2 ? `20${m[3]}` : m[3]), +m[2] - 1, +m[1]); const t = Date.parse(v); return Number.isNaN(t) ? null : new Date(t); };
const money = (v) => { const n = Number(String(v || "").replace(/[£$€,\s]/g, "")); return Number.isFinite(n) ? n : null; };

/** a bank statement: each payment as spending, and payees paid the same amount about a month apart as subscriptions */
export function fromBankCsv(rows) {
  const tx = rows.map((r) => {
    const when = anyDate(pick(r, ["date", "transaction date", "posted"]));
    const payee = pick(r, ["description", "payee", "name", "merchant", "details", "narrative"]) || "Payment";
    // two layouts: separate money-out and money-in columns, or one signed amount (negative = spending)
    const split = has(r, ["debit", "paid out", "money out", "credit", "paid in", "money in"]);
    if (split) { const outV = money(pick(r, ["debit", "paid out", "money out"])); return outV && when ? { payee, amount: Math.abs(outV), out: true, when } : null; }
    const amount = money(pick(r, ["amount", "value"]));
    return amount != null && when ? { payee, amount: Math.abs(amount), out: amount < 0, when } : null;
  }).filter(Boolean).filter((x) => x.out);
  const records = tx.map((x) => ({ type: "transaction", kind: "metric", domain: "finance", title: x.payee, amount: x.amount, created: +x.when, source: "bank", private: true }));
  const byPayee = new Map();
  for (const x of tx) { const k = x.payee.toLowerCase().replace(/\d+/g, "").replace(/\s+/g, " ").trim(); (byPayee.get(k) || byPayee.set(k, []).get(k)).push(x); }
  for (const list of byPayee.values()) {
    if (list.length < 2) continue;
    list.sort((a, b) => a.when - b.when);
    const gaps = list.slice(1).map((x, i) => (x.when - list[i].when) / 864e5), same = list.every((x) => Math.abs(x.amount - list[0].amount) < 0.01);
    if (same && gaps.every((g) => g >= 26 && g <= 35)) {
      const last = list.at(-1), renews = addMonths(last.when, 1);
      records.push({ type: "subscription", kind: "entity", domain: "finance", title: last.payee, amount: last.amount, recur: "monthly", renews: renews.toISOString(), source: "bank", estimate: true, private: true, notes: `Found from ${list.length} monthly payments of the same amount.` });
    }
  }
  return records;
}

export function fromTaskCsv(rows) {
  return rows.map((r) => {
    const title = pick(r, ["content", "title", "task", "name", "subject"]); if (!title || /^(section|note)$/i.test(pick(r, ["type"]))) return null;
    const due = anyDate(pick(r, ["due date", "due", "deadline", "date"]));
    const pr = Number(pick(r, ["priority"])) || null;
    return { type: "task", kind: "actionable", domain: "time", title, notes: pick(r, ["description", "notes"]), due: due ? due.toISOString() : null, priority: pr ? Math.max(1, Math.min(4, 5 - pr)) : 3, status: /^(done|complete|completed|true|yes|y|x|1|closed|finished)$/i.test(String(pick(r, ["completed", "status", "done"])).trim()) ? "done" : "todo", source: "tasks" };
  }).filter(Boolean);
}

export function fromHealthCsv(rows) {
  const out = [];
  for (const r of rows) {
    const when = anyDate(pick(r, ["date", "start", "day"])); if (!when) continue;
    const sleep = Number(pick(r, ["sleep hours", "sleep (h)", "hours asleep", "sleep duration", "sleep"], { not: /min|score|quality|%|efficiency|rating/ })); // durations in hours only
    const sleepMin = Number(pick(r, ["minutes asleep", "sleep minutes"]));
    const steps = Number(pick(r, ["steps"]));
    const weight = Number(pick(r, ["weight"]));
    const workout = pick(r, ["workout", "activity", "exercise"]);
    if (sleep || sleepMin) out.push({ type: "sleep", kind: "metric", domain: "health", title: "Sleep", value: Math.round((sleep || sleepMin / 60) * 10) / 10, created: +when, source: "health" });
    if (steps) out.push({ type: "steps", kind: "metric", domain: "health", title: "Steps", value: steps, created: +when, source: "health", private: true });
    if (weight) out.push({ type: "weight", kind: "metric", domain: "health", title: "Weight", value: weight, created: +when, source: "health" });
    if (workout) out.push({ type: "workout", kind: "temporal", domain: "health", title: workout, start: when.toISOString(), mins: Number(pick(r, ["duration", "minutes"])) || 30, status: "done", source: "health" });
  }
  return out;
}

/** a pasted email: a bill, a booking, a receipt or a delivery, with its date and amount */
export function fromEmail(text, { now = new Date() } = {}) {
  const s = String(text || ""), subject = (s.match(/^subject:\s*(.+)$/im)?.[1] || s.split("\n").find((l) => l.trim()) || "Email").trim().slice(0, 120);
  const amount = parseAmount(s), day = parseDay(s.replace(/\b(sent|received|date):.*$/gim, ""), now), time = parseTime(s);
  const ref = s.match(/\b(?:booking|order|reference|ref|confirmation)(?: (?:no|number|code))?[:#\s]+([A-Z0-9-]{5,})/i)?.[1] || null;
  const at = day ? new Date(+day + (time ?? 9 * 60) * 6e4) : null;
  if (/\b(flight|boarding|check.?in|hotel|reservation|booking confirm|train|e-?ticket)\b/i.test(s)) return [{ type: "booking", kind: "temporal", domain: "travel", title: subject, start: at?.toISOString() || null, ref, amount, source: "email" }];
  if (/\b(bill|invoice|payment due|amount due|direct debit|statement)\b/i.test(s)) return [{ type: "bill", kind: "actionable", domain: "finance", title: subject, due: at?.toISOString() || null, amount, ref, source: "email", private: true }];
  if (/\b(renew|subscription|membership)\b/i.test(s)) return [{ type: "subscription", kind: "entity", domain: "finance", title: subject, renews: at?.toISOString() || null, amount, source: "email", private: true }];
  if (/\b(dispatched|delivery|out for delivery|tracking|on its way|shipped)\b/i.test(s)) {
    // a delivery: when it's expected, the courier, the tracking number, and the last day to return it
    const carrier = s.match(/\b(Royal Mail|DPD|DHL|Evri|Hermes|UPS|FedEx|Yodel|Amazon Logistics|Parcelforce|InPost)\b/i)?.[1] || null;
    const tracking = s.match(/\btracking(?: (?:no|number|code|id))?[:#\s]+([A-Z0-9]{8,})/i)?.[1] || null;
    // "within 30 days" counts from delivery when it says so (or when the delivery date is known), else from today
    const rb = s.match(/return(?:s)?(?: it)? (?:by|before|within)\s+([^.\n]+)/i), nDays = rb && rb[1].match(/(\d+)\s*days?/);
    const fromDelivery = nDays && at && (/(of|from|after) (delivery|receipt|arrival|receiving)/i.test(rb[1]) || !/(of|from|after) (purchase|purchasing|order|ordering|buying|today)/i.test(rb[1]));
    const rbDay = rb ? (nDays ? (() => { const d = new Date(fromDelivery ? at : now); d.setDate(d.getDate() + Number(nDays[1])); return d; })() : parseDay(rb[1], now)) : null;
    return [{ type: "order", kind: "actionable", domain: "home", title: subject.replace(/^(re|fwd?):\s*/i, ""), due: at?.toISOString() || null, ref, amount, source: "email", extra: { carrier, tracking, returnBy: rbDay ? new Date(rbDay).toISOString() : null } }];
  }
  if (/\b(receipt|order confirm|thanks for your order|you paid)\b/i.test(s)) return [{ type: "transaction", kind: "metric", domain: "finance", title: subject, amount, ref, source: "email", private: true }];
  if (/\b(appointment|consultation|booked for)\b/i.test(s)) return [{ type: "appointment", kind: "temporal", domain: "health", title: subject, start: at?.toISOString() || null, source: "email" }];
  if (/\b(interview|application|recruit)\b/i.test(s)) return [{ type: "application", kind: "actionable", domain: "career", title: subject, due: at?.toISOString() || null, source: "email" }];
  return [{ type: "note", kind: "entity", domain: "time", title: subject, notes: s.slice(0, 2000), status: "inbox", source: "email" }];
}

/** sort incoming record inputs into the three tiers: { auto: [], staged: [], held: [] } */
export function classify(inputs) {
  const auto = [], staged = [], held = [];
  for (const r of inputs) {
    if (["transaction", "sleep", "weight", "mood", "steps", "heartrate", "person", "event"].includes(r.type) || (r.type === "workout" && r.status === "done")) auto.push(r);
    else if (r.type === "bill" && /\b(pay|transfer|send money)\b/i.test(r.title)) held.push(r);
    else staged.push(r);
  }
  return { auto, staged, held };
}

/** don't import the same thing twice: same type, title and date as something already there */
export function dedupe(inputs, existing) {
  // stable on both sides: a record's own dates (never the time it was saved), and the type it would be saved as
  // an emailed receipt has no date of its own (saving stamps one), so it's matched on its title, amount and reference
  const dated = (r) => r.start || r.due || r.renews || r.expires || r.birthday || (r.source !== "email" && ["transaction", "sleep", "weight", "steps", "heartrate", "mood"].includes(r.type) && r.created ? new Date(r.created).toISOString() : "");
  // a timed start is kept to the minute (two 'Standup's at 09:00 and 16:00 are two events); other dates to the day
  const when = (r) => { const d = dated(r); if (!d) return ""; if (r.start && /T\d{2}:\d{2}/.test(String(r.start))) { const t = Date.parse(r.start); return Number.isFinite(t) ? new Date(t).toISOString().slice(0, 16) : String(d); } return String(d).slice(0, 10); };
  const key = (r) => `${TYPE_IDS.includes(r.type) ? r.type : "task"}|${String(r.title || "").trim().toLowerCase()}|${when(r)}|${r.amount ?? ""}|${r.ref || ""}`;
  const have = new Set(existing.map(key)), seen = new Set();
  return inputs.filter((r) => { const k = key(r); if (have.has(k) || seen.has(k)) return false; seen.add(k); return true; });
}
