// Gradify Life: the deeper tools each area offers (docs/product/LIFEOS.md, "Areas in depth").
//
//   budgets(records, { now })            each budget this month: spent, left, rolled over from last month
//   emergencyFund(records, { now })      months of essential spending your emergency savings cover
//   netWorth(records)                    accounts and assets, less debts
//   debtPayoff(debt) / payoffPlan(...)   months to clear a debt at its payment, and the order to clear several (avalanche)
//   splitBalances(expenses, people)      who owes whom after shared costs, settled in the fewest payments
//   meterUsage(records)                  units used between meter readings, per day
//   rooms(records)                       household items by room, with their value
//   intake(records, type, { now })       today's water or caffeine, and the last seven days
//   travelBlocks(records, range)         time to get to and from events, as busy blocks the planner works around
//   travelClashes(records)               events too close together to travel between
//   TEMPLATES, fromTemplate(tpl, now)    ready-made records (a trip, a project, a weekly reset, moving house); and yours
//   widgetRecords(records, { area, days, now })  a widget's own data source and timeframe
//   connectorHealth(log, { now })        each connection: last import, how many, problems
// Pure (tests/life.test.mjs).
const DAY = 864e5;
const live = (rs) => rs.filter((r) => !r.archived);
const monthKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; };
const prevMonth = (now) => { const d = new Date(now); d.setDate(1); d.setMonth(d.getMonth() - 1); return monthKey(d); };
const round2 = (n) => Math.round(n * 100) / 100;
const words = (s) => String(s || "").toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);

// ---------- money ----------
/** a transaction belongs to a budget when it shares a tag with it, or the budget's name is in the transaction's */
const inBudget = (b, tx) => b.tags.some((t) => tx.tags.includes(t)) || words(b.title).some((w) => words(`${tx.title} ${tx.tags.join(" ")}`).includes(w));
export function budgets(records, { now = new Date() } = {}) {
  const rs = live(records), tx = rs.filter((r) => r.type === "transaction" && r.amount != null && !r.extra?.income);
  const m = monthKey(now), pm = prevMonth(now), d = new Date(now), dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  return rs.filter((r) => r.type === "budget" && r.amount != null).map((b) => {
    const spentIn = (k) => tx.filter((t) => monthKey(t.created) === k && inBudget(b, t)).reduce((a, t) => a + Number(t.amount), 0);
    const spent = spentIn(m), last = spentIn(pm);
    const rolled = b.extra?.rollover ? Math.max(0, Number(b.amount) - last) : 0, limit = Number(b.amount) + rolled, left = limit - spent;
    const pace = d.getDate() > 3 ? (spent / d.getDate()) * dim : null;
    return { b, spent: round2(spent), limit: round2(limit), rolled: round2(rolled), left: round2(left), pct: limit ? Math.round((spent / limit) * 100) : 0,
      status: left < 0 ? "critical" : pace != null && pace > limit ? "caution" : "ok", projected: pace != null ? round2(pace) : null, estimate: pace != null };
  });
}
export function emergencyFund(records, { now = new Date() } = {}) {
  const rs = live(records), isFund = (r) => r.tags.includes("emergency") || /emergency/i.test(r.title);
  const saved = rs.filter((r) => ["account", "asset", "goal"].includes(r.type) && isFund(r)).reduce((a, r) => a + Number(r.type === "goal" ? r.value || 0 : r.amount || 0), 0);
  const cut = +new Date(now) - 90 * DAY;
  const spend = rs.filter((r) => r.type === "transaction" && !r.extra?.income && r.created >= cut).reduce((a, r) => a + Number(r.amount || 0), 0) / 3;
  const bills = rs.filter((r) => r.type === "bill" && r.recur === "monthly").reduce((a, r) => a + Number(r.amount || 0), 0);
  const monthly = Math.max(spend, bills);
  return { saved: round2(saved), monthly: round2(monthly), months: monthly ? Math.round((saved / monthly) * 10) / 10 : null, target: round2(monthly * 3), estimate: true };
}
export function netWorth(records) {
  const rs = live(records);
  const assets = rs.filter((r) => ["account", "asset"].includes(r.type) && r.amount != null).reduce((a, r) => a + Number(r.amount), 0)
    + rs.filter((r) => ["item", "wardrobe"].includes(r.type) && r.extra?.value != null).reduce((a, r) => a + Number(r.extra.value), 0);
  const debts = rs.filter((r) => r.type === "debt" && r.amount != null).reduce((a, r) => a + Number(r.amount), 0);
  return { assets: round2(assets), debts: round2(debts), net: round2(assets - debts) };
}
/** months to clear a debt at its monthly payment and APR; null if the payment doesn't cover the interest */
export function debtPayoff(debt) {
  let bal = Number(debt.amount || 0); const pay = Number(debt.extra?.payment || 0), r = Number(debt.extra?.rate || 0) / 100 / 12;
  if (bal <= 0) return { months: 0, interest: 0 };
  if (!pay || pay <= bal * r) return { months: null, interest: null, line: "The payment doesn't cover the interest, so this won't go down." };
  let months = 0, interest = 0;
  while (bal > 0.005 && months < 1200) { const i = bal * r; interest += i; bal = bal + i - pay; months++; }
  if (bal > 0.005) return { months: null, interest: null, line: "At this payment it would take over 100 years to clear: the payment barely covers the interest." };
  return { months, interest: round2(interest), line: `Clear in ${months} month${months === 1 ? "" : "s"}, paying ${round2(interest).toLocaleString("en-GB", { style: "currency", currency: "GBP" })} interest` };
}
/** several debts: pay the minimums, put any extra on the highest rate first (the avalanche: least interest overall) */
export function payoffPlan(records, { extra = 0 } = {}) {
  const ds = live(records).filter((r) => r.type === "debt" && Number(r.amount) > 0).map((d) => ({ id: d.id, title: d.title, bal: Number(d.amount), rate: Number(d.extra?.rate || 0) / 100 / 12, pay: Number(d.extra?.payment || 0), done: null }));
  const order = [...ds].sort((a, b) => b.rate - a.rate).map((d) => d.id);
  let month = 0, interest = 0;
  while (ds.some((d) => d.bal > 0.005) && month < 1200) {
    month++; let spare = Number(extra) + ds.filter((d) => d.bal <= 0.005).reduce((a, d) => a + d.pay, 0);
    for (const d of ds) { if (d.bal <= 0.005) continue; const i = d.bal * d.rate; interest += i; d.bal = d.bal + i - d.pay; if (d.bal < 0) { spare -= d.bal; d.bal = 0; } }
    for (const id of order) { const d = ds.find((x) => x.id === id); if (d.bal <= 0.005 || spare <= 0) continue; const use = Math.min(spare, d.bal); d.bal -= use; spare -= use; }
    for (const d of ds) if (d.bal <= 0.005 && d.done == null) d.done = month;
  }
  const finished = ds.every((d) => d.done != null);
  return { order: order.map((id) => ds.find((d) => d.id === id)).map((d) => ({ id: d.id, title: d.title, clearedIn: d.done })), months: finished ? month : null, interest: finished ? round2(interest) : null, estimate: true };
}
/** shared costs: [{ who, amount, for?: [names] }] → each person's balance and the payments that settle it */
export function splitBalances(expenses, people = null) {
  const names = people || [...new Set(expenses.flatMap((e) => [e.who, ...(e.for || [])]))].filter(Boolean);
  const bal = Object.fromEntries(names.map((n) => [n, 0]));
  for (const e of expenses) {
    const share = e.for?.length ? e.for : names, each = Number(e.amount) / share.length;
    bal[e.who] = (bal[e.who] || 0) + Number(e.amount);
    for (const n of share) bal[n] = (bal[n] || 0) - each;
  }
  const owe = Object.entries(bal).map(([n, v]) => [n, round2(v)]).filter(([, v]) => v < -0.004).sort((a, b) => a[1] - b[1]);
  const get = Object.entries(bal).map(([n, v]) => [n, round2(v)]).filter(([, v]) => v > 0.004).sort((a, b) => b[1] - a[1]);
  const pay = [];
  while (owe.length && get.length) {
    const [o, ov] = owe[0], [g, gv] = get[0], amt = round2(Math.min(-ov, gv));
    pay.push({ from: o, to: g, amount: amt }); owe[0][1] = round2(ov + amt); get[0][1] = round2(gv - amt);
    if (owe[0][1] > -0.005) owe.shift(); if (get[0][1] < 0.005) get.shift();
  }
  return { balances: Object.fromEntries(Object.entries(bal).map(([n, v]) => [n, round2(v)])), payments: pay };
}

// ---------- home ----------
export function meterUsage(records) {
  const by = new Map();
  for (const r of live(records).filter((x) => x.type === "meter" && x.value != null)) { const k = r.extra?.utility || "Electricity"; (by.get(k) || by.set(k, []).get(k)).push(r); }
  return [...by].map(([utility, rs]) => {
    const s = rs.sort((a, b) => Date.parse(a.start || a.created) - Date.parse(b.start || b.created) || a.created - b.created);
    const at = (r) => Date.parse(r.start || new Date(r.created).toISOString());
    const gaps = s.slice(1).map((r, i) => { const days = Math.max(1, (at(r) - at(s[i])) / DAY); return { from: s[i], to: r, used: round2(r.value - s[i].value), perDay: round2((r.value - s[i].value) / days) }; });
    const last = gaps.at(-1), avg = gaps.length > 1 ? gaps.slice(0, -1).reduce((a, g) => a + g.perDay, 0) / (gaps.length - 1) : null;
    return { utility, readings: s.length, latest: s.at(-1), last, perDay: last?.perDay ?? null, change: last && avg ? Math.round(((last.perDay - avg) / avg) * 100) : null };
  });
}
export function rooms(records) {
  const m = new Map();
  for (const r of live(records).filter((x) => x.type === "item")) { const k = r.extra?.room || "Not in a room yet"; (m.get(k) || m.set(k, []).get(k)).push(r); }
  return [...m].map(([room, items]) => ({ room, items: items.sort((a, b) => a.title.localeCompare(b.title)), value: round2(items.reduce((a, r) => a + Number(r.amount || r.extra?.value || 0), 0)) })).sort((a, b) => a.room.localeCompare(b.room));
}

// ---------- health ----------
export function intake(records, type, { now = new Date() } = {}) {
  const day = (t) => new Date(t).toDateString(), today = day(now);
  const rs = live(records).filter((r) => r.type === type && r.value != null);
  const week = [...Array(7)].map((_, i) => { const x = new Date(now); x.setDate(x.getDate() - (6 - i)); const d = day(x); return { day: d, total: rs.filter((r) => day(r.start ? Date.parse(r.start) : r.created) === d).reduce((a, r) => a + Number(r.value), 0) }; });
  return { today: week.at(-1).total, week, avg: Math.round((week.reduce((a, x) => a + x.total, 0) / 7) * 10) / 10, todayKey: today };
}

// ---------- time: travel ----------
const pad = (n) => String(n).padStart(2, "0");
const localDay = (t) => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const minsOf = (t) => { const d = new Date(t); return d.getHours() * 60 + d.getMinutes(); };
/** each timed event with a travel time becomes busy time before and after it (plan_blocks shape, never saved) */
export function travelBlocks(records) {
  const out = [];
  for (const r of live(records)) {
    const tr = Number(r.extra?.travel || 0); if (!tr || r.kind !== "temporal" || !r.start) continue;
    const s = Date.parse(r.start), e = r.end ? Date.parse(r.end) : s + (r.mins || 60) * 6e4;
    for (const [a, b, label] of [[s - tr * 6e4, s, "Travel to"], [e, e + tr * 6e4, "Travel from"]]) {
      // a journey over midnight is two blocks, one on each day
      for (let from = a, part = 0; from < b && part < 3; part++) {
        const midnight = new Date(from); midnight.setHours(24, 0, 0, 0); const to = Math.min(b, +midnight);
        out.push({ id: `travel-${r.id}-${label[7]}${part ? `-${part}` : ""}`, day: localDay(from), start_min: minsOf(from), end_min: to === +midnight ? 1440 : minsOf(to), title: `${label} ${r.title}`, cal: "travel", virtual: true });
        from = to;
      }
    }
  }
  return out;
}
/** two events closer together than the travel between them */
export function travelClashes(records) {
  const ev = live(records).filter((r) => r.kind === "temporal" && r.start).sort((a, b) => a.start.localeCompare(b.start)), out = [];
  for (let i = 1; i < ev.length; i++) {
    const a = ev[i - 1], b = ev[i], aEnd = a.end ? Date.parse(a.end) : Date.parse(a.start) + (a.mins || 60) * 6e4;
    const gap = (Date.parse(b.start) - aEnd) / 6e4, need = Number(a.extra?.travel || 0) + Number(b.extra?.travel || 0);
    if (need && gap < need && localDay(a.start) === localDay(b.start)) out.push({ id: `tc-${a.id}-${b.id}`, kind: "travel", status: gap < 0 ? "critical" : "caution", headline: `Not enough time to get from ${a.title} to ${b.title}`, detail: `${Math.max(0, Math.round(gap))} minutes between them; about ${need} needed to travel.`, estimate: true });
  }
  return out;
}
/** when to leave for an event */
export const leaveBy = (r) => (r?.start && r.extra?.travel ? new Date(Date.parse(r.start) - Number(r.extra.travel) * 6e4).toISOString() : null);

// ---------- templates ----------
const steps = (xs) => xs.map((text) => ({ text, done: false }));
export const TEMPLATES = Object.freeze([
  { id: "t-trip", name: "A trip", rec: { type: "trip", domain: "travel", title: "Trip to …", extra: { checklist: steps(["Book travel", "Book somewhere to stay", "Check passport and visa", "Travel insurance", "Pack", "Tell the bank", "Out-of-office on"]) } } },
  { id: "t-project", name: "A project", rec: { type: "project", domain: "time", title: "New project", extra: { milestones: steps(["Define what done looks like", "First draft", "Review", "Finish"]) } } },
  { id: "t-reset", name: "Weekly reset", rec: { type: "routine", domain: "habits", title: "Weekly reset", recur: "weekly", mins: 45, extra: { checklist: steps(["Clear the Life inbox", "Look at next week's calendar", "Check bills and renewals", "Pick the week's top 3", "Tidy for 15 minutes", "Laundry"]) } } },
  { id: "t-morning", name: "Morning routine", rec: { type: "routine", domain: "habits", title: "Morning routine", recur: "daily", mins: 30, extra: { checklist: steps(["Water", "Move for 5 minutes", "Look at today's plan", "Pick one thing that matters"]) } } },
  { id: "t-move", name: "Moving house", rec: { type: "project", domain: "home", title: "Moving house", extra: { checklist: steps(["Give notice", "Book removals or a van", "Redirect post", "Update address: bank, GP, council, employer, DVLA", "Set up energy and broadband", "Take meter readings", "Deep clean", "Return keys"]) } } },
  { id: "t-interview", name: "Job interview", rec: { type: "event", domain: "career", title: "Interview at …", extra: { checklist: steps(["Research the company", "Prepare three stories", "Questions to ask", "Plan the journey", "Outfit ready"]) } } },
  { id: "t-exam", name: "Exam prep", rec: { type: "milestone", domain: "education", title: "Exam", extra: { checklist: steps(["List the topics", "Past papers", "Flashcards in Gradify", "Mock under time", "Sleep well the night before"]) } } },
]);
/** a new record from a template (built-in or saved), dates and ticks reset */
export function fromTemplate(tpl, { now = new Date() } = {}) {
  const r = structuredClone(tpl.rec || tpl);
  delete r.id; delete r.created; delete r.updated; delete r.log; delete r.links;
  for (const k of ["checklist", "milestones"]) if (r.extra?.[k]) r.extra[k] = r.extra[k].map((c) => ({ text: c.text, done: false }));
  if (r.extra) { delete r.extra.blockId; delete r.extra.block; }
  r.status = "todo"; r.source = "template";
  if (r.type === "trip" || r.type === "event") { const d = new Date(now); d.setDate(d.getDate() + 14); d.setHours(9, 0, 0, 0); r.start = d.toISOString(); }
  return r;
}
/** a record saved as a template: its shape, not its dates or history */
export const toTemplate = (rec, name) => ({ id: `tpl${Date.now().toString(36)}`, name: String(name || rec.title).slice(0, 60), rec: { type: rec.type, domain: rec.domain, title: rec.title, mins: rec.mins, recur: rec.recur, amount: rec.amount, place: rec.place, tags: rec.tags, notes: rec.notes, extra: { checklist: rec.extra?.checklist, milestones: rec.extra?.milestones, context: rec.extra?.context } } });

// ---------- widgets: their own data source and timeframe ----------
export const RANGES = Object.freeze([[7, "7 days"], [14, "14 days"], [30, "30 days"], [90, "3 months"]]);
export function widgetRecords(records, { area = null, days = null, now = new Date() } = {}) {
  const t = +new Date(now);
  return records.filter((r) => (!area || r.domain === area) && (!days || ![r.cutoff, r.due, r.start, r.renews, r.expires].filter(Boolean).length || [r.cutoff, r.due, r.start, r.renews, r.expires].filter(Boolean).some((d) => Date.parse(d) - t <= days * DAY)));
}

// ---------- connections ----------
/** log: { [connector]: [{ at, found, added, skipped, error }] } → one line each */
export function connectorHealth(log = {}, { now = new Date() } = {}) {
  return Object.entries(log).map(([id, runs]) => {
    const last = [...(runs || [])].sort((a, b) => b.at.localeCompare(a.at))[0];
    if (!last) return { id, status: "neutral", line: "Not used yet" };
    const age = Math.floor((+new Date(now) - Date.parse(last.at)) / DAY);
    return { id, last, status: last.error ? "critical" : age > 45 ? "caution" : "ok", line: last.error ? `Last import failed: ${last.error}` : `${last.added} added of ${last.found} found, ${age === 0 ? "today" : `${age} day${age === 1 ? "" : "s"} ago`}${age > 45 ? ": worth a fresh import" : ""}` };
  });
}
export const logImport = (log = {}, id, run) => ({ ...log, [id]: [...(log[id] || []), { at: new Date().toISOString(), ...run }].slice(-10) });
