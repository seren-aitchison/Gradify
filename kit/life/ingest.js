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

const unfold = (t) => String(t || "").replace(/\r\n/g, "\n").replace(/\n[ \t]/g, "");
const icsDate = (v) => {
  const m = String(v || "").match(/(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?/); if (!m) return null;
  const [, y, mo, d, h = "00", mi = "00", s = "00", z] = m;
  return z ? new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s)) : new Date(+y, +mo - 1, +d, +h, +mi, +s);
};
const icsText = (v) => String(v || "").replace(/\\n/g, " ").replace(/\\([,;\\])/g, "$1").trim();

export function parseIcs(text, { limit = 2000 } = {}) {
  const out = [];
  for (const ev of unfold(text).split("BEGIN:VEVENT").slice(1)) {
    const body = ev.split("END:VEVENT")[0], get = (k) => body.match(new RegExp(`^${k}(?:;[^:\\n]*)?:(.*)$`, "m"))?.[1];
    const start = icsDate(get("DTSTART")); if (!start) continue;
    const end = icsDate(get("DTEND")) || new Date(+start + 36e5);
    out.push({ type: "event", kind: "temporal", domain: "time", title: icsText(get("SUMMARY")) || "Event", place: icsText(get("LOCATION")) || null, start: start.toISOString(), end: end.toISOString(), mins: Math.round((end - start) / 6e4), source: "calendar", ref: get("UID") || null, extra: { fixed: true } });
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
const pick = (row, names) => { for (const n of names) for (const k of Object.keys(row)) if (k === n || k.includes(n)) { if (row[k] !== "") return row[k]; } return ""; };
const anyDate = (v) => { if (!v) return null; const m = String(v).match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})/); if (m) return new Date(+(m[3].length === 2 ? `20${m[3]}` : m[3]), +m[2] - 1, +m[1]); const t = Date.parse(v); return Number.isNaN(t) ? null : new Date(t); };
const money = (v) => { const n = Number(String(v || "").replace(/[£$€,\s]/g, "")); return Number.isFinite(n) ? n : null; };

/** a bank statement: each payment as spending, and payees paid the same amount about a month apart as subscriptions */
export function fromBankCsv(rows) {
  const tx = rows.map((r) => {
    const amount = money(pick(r, ["amount", "debit", "paid out", "value"])), when = anyDate(pick(r, ["date", "transaction date", "posted"]));
    const payee = pick(r, ["description", "payee", "name", "merchant", "details", "narrative"]) || "Payment";
    return amount != null && when ? { payee, amount: Math.abs(amount), out: amount < 0 || /debit|paid out/i.test(Object.keys(r).join(" ")) || !pick(r, ["credit", "paid in"]), when } : null;
  }).filter(Boolean).filter((x) => x.out);
  const records = tx.map((x) => ({ type: "transaction", kind: "metric", domain: "finance", title: x.payee, amount: x.amount, created: +x.when, source: "bank", private: true }));
  const byPayee = new Map();
  for (const x of tx) { const k = x.payee.toLowerCase().replace(/\d+/g, "").replace(/\s+/g, " ").trim(); (byPayee.get(k) || byPayee.set(k, []).get(k)).push(x); }
  for (const list of byPayee.values()) {
    if (list.length < 2) continue;
    list.sort((a, b) => a.when - b.when);
    const gaps = list.slice(1).map((x, i) => (x.when - list[i].when) / 864e5), same = list.every((x) => Math.abs(x.amount - list[0].amount) < 0.01);
    if (same && gaps.every((g) => g >= 26 && g <= 35)) {
      const last = list.at(-1), renews = new Date(+last.when); renews.setMonth(renews.getMonth() + 1);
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
    return { type: "task", kind: "actionable", domain: "time", title, notes: pick(r, ["description", "notes"]), due: due ? due.toISOString() : null, priority: pr ? Math.max(1, Math.min(4, 5 - pr)) : 3, status: /done|complete|true|yes/i.test(pick(r, ["completed", "status", "done"])) ? "done" : "todo", source: "tasks" };
  }).filter(Boolean);
}

export function fromHealthCsv(rows) {
  const out = [];
  for (const r of rows) {
    const when = anyDate(pick(r, ["date", "start", "day"])); if (!when) continue;
    const sleep = Number(pick(r, ["sleep hours", "sleep (h)", "hours asleep", "sleep"]));
    const sleepMin = Number(pick(r, ["minutes asleep", "sleep minutes"]));
    const steps = Number(pick(r, ["steps"]));
    const weight = Number(pick(r, ["weight"]));
    const workout = pick(r, ["workout", "activity", "exercise"]);
    if (sleep || sleepMin) out.push({ type: "sleep", kind: "metric", domain: "health", title: "Sleep", value: Math.round((sleep || sleepMin / 60) * 10) / 10, created: +when, source: "health" });
    if (steps) out.push({ type: "mood", kind: "metric", domain: "health", title: "Steps", value: steps, created: +when, source: "health", extra: { metric: "steps" } });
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
    const rb = s.match(/return(?:s)?(?: it)? (?:by|before|within)\s+([^.\n]+)/i), rbDay = rb ? (/(\d+)\s*days?/.test(rb[1]) ? new Date(+new Date(now) + Number(rb[1].match(/(\d+)\s*days?/)[1]) * 864e5) : parseDay(rb[1], now)) : null;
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
    if (["transaction", "sleep", "weight", "mood", "person", "event"].includes(r.type) || (r.type === "workout" && r.status === "done")) auto.push(r);
    else if (r.type === "bill" && /\b(pay|transfer|send money)\b/i.test(r.title)) held.push(r);
    else staged.push(r);
  }
  return { auto, staged, held };
}

/** don't import the same thing twice: same type, title and date as something already there */
export function dedupe(inputs, existing) {
  const key = (r) => `${r.type}|${String(r.title).toLowerCase()}|${(r.start || r.due || r.renews || r.created || "").toString().slice(0, 10)}|${r.amount ?? ""}`;
  const have = new Set(existing.map(key)), seen = new Set();
  return inputs.filter((r) => { const k = key(r); if (have.has(k) || seen.has(k)) return false; seen.add(k); return true; });
}
