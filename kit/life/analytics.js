// Gradify Life: analytics, forecasts and patterns (docs/product/LIFEOS.md, "Intelligence").
// Descriptive, never judgemental: numbers say what happened and, labelled as estimates, what's likely next.
//
//   timeByArea(blocks, records, { weeks })    minutes per area per week, from the plan
//   plannedVsActual(records)                  estimate against the time a task really took (Focus logs it)
//   completion(records, { days })             done vs added, and when in the day things get done
//   money(records, { now })                   spending by month and category, essential vs discretionary, end-of-month
//                                             forecast, unusual payments, subscription waste, price rises, savings rate
//   wellbeing(records, { now })               sleep average, consistency and debt; mood trend; sleep vs getting things done
//   busyWeeks(blocks, prefs, { now })         the next four weeks' committed hours, overloaded days flagged
//   goalIntelligence(records, { now })        goals with no actions, deadlines that collide, behind pace, gone quiet
//   habitIntelligence(records, { now })       habits slipping, being abandoned, best day of the week
//   household(records, { now })               servicing due, warranties ending, things bought on a rhythm about to run out
//   patterns(records, blocks, { now })        plain-English observations, each with how sure it is
// Pure (tests/life.test.mjs).
import { consistency, forecast, progressOf } from "./intel.js";
import { freeMinutes, dayKey } from "./schedule.js";

const DAY = 864e5;
const live = (rs) => rs.filter((r) => !r.archived);
const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const sd = (xs) => { const m = mean(xs); return xs.length > 1 ? Math.sqrt(mean(xs.map((x) => (x - m) ** 2))) : 0; };
const monthKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; }; // local month
const ESSENTIAL = /\b(rent|mortgage|council|tax|energy|gas|electric|water|insurance|tesco|sainsbury|asda|aldi|lidl|morrisons|co-?op|pharmacy|tfl|rail|bus|phone|broadband|nursery)\b/i;

export function timeByArea(blocks, records, { weeks = 4, now = new Date() } = {}) {
  // a saved plan block keeps only its own columns: its Life record is found through the record's extra.blockId
  const byId = new Map(records.map((r) => [r.id, r])), byBlock = new Map(records.filter((r) => r.extra?.blockId != null).map((r) => [String(r.extra.blockId), r])), out = [];
  const back = (n) => { const d = new Date(now); d.setDate(d.getDate() - n); return dayKey(d); };
  for (let w = weeks - 1; w >= 0; w--) {
    const from = back(w * 7 + 6), to = back(w * 7), row = { from, to, areas: {} };
    for (const b of blocks) if (b.day >= from && b.day <= to) { const d = b.cal === "life" ? (byBlock.get(String(b.id))?.domain || byId.get(b.life)?.domain || b.domain || "time") : b.cal === "study" || !b.cal ? "education" : "time"; row.areas[d] = (row.areas[d] || 0) + Math.max(0, b.end_min - b.start_min); }
    out.push(row);
  }
  return out;
}

export function plannedVsActual(records) {
  const done = live(records).filter((r) => r.status === "done" && r.mins && r.extra?.actualMins);
  const ratio = mean(done.map((r) => r.extra.actualMins / r.mins));
  return { count: done.length, ratio: ratio != null ? Math.round(ratio * 100) / 100 : null, line: ratio == null ? "Finish tasks in Focus to compare estimates with real time." : ratio > 1.15 ? `Tasks take about ${Math.round((ratio - 1) * 100)}% longer than you estimate.` : ratio < 0.85 ? `Tasks take about ${Math.round((1 - ratio) * 100)}% less time than you estimate.` : "Your estimates are about right." };
}

export function completion(records, { days = 28, now = new Date() } = {}) {
  const since = +new Date(now) - days * DAY, rs = live(records).filter((r) => r.kind === "actionable");
  // the rate is of the same cohort: tasks added in the window, and how many of those are done
  const cohort = rs.filter((r) => r.created >= since), added = cohort.length, doneAt = (r) => (r.extra?.doneAt ? Date.parse(r.extra.doneAt) : r.updated);
  const done = rs.filter((r) => r.status === "done" && doneAt(r) >= since), doneOfAdded = cohort.filter((r) => r.status === "done").length;
  const hours = Array(24).fill(0); for (const r of done) hours[new Date(doneAt(r)).getHours()]++;
  const parts = { morning: hours.slice(5, 12).reduce((a, b) => a + b, 0), afternoon: hours.slice(12, 17).reduce((a, b) => a + b, 0), evening: hours.slice(17, 24).reduce((a, b) => a + b, 0) };
  const best = done.length >= 5 ? Object.entries(parts).sort((a, b) => b[1] - a[1])[0][0] : null;
  return { added, done: done.length, doneOfAdded, rate: added ? Math.round((doneOfAdded / added) * 100) : null, best, parts };
}

export function money(records, { now = new Date() } = {}) {
  const rs = live(records), tx = rs.filter((r) => r.type === "transaction" && r.amount != null && !r.extra?.income && (!r.extra?.currency || r.extra.currency === "GBP")); // income isn't spending; totals are in pounds
  const months = {}; for (const r of tx) { const k = monthKey(r.created); months[k] = (months[k] || 0) + Number(r.amount); }
  const cats = {}; const ess = { essential: 0, discretionary: 0 };
  const thisMonth = monthKey(now);
  for (const r of tx.filter((x) => monthKey(x.created) === thisMonth)) { const c = r.tags[0] || r.title.split(/\s+/)[0].toLowerCase(); cats[c] = (cats[c] || 0) + Number(r.amount); ess[ESSENTIAL.test(r.title) || r.tags.includes("essential") ? "essential" : "discretionary"] += Number(r.amount); }
  const spent = months[thisMonth] || 0, d = new Date(now), dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  const projected = d.getDate() > 3 ? Math.round((spent / d.getDate()) * dim * 100) / 100 : null;
  const billsLeft = rs.filter((r) => r.type === "bill" && r.status !== "done" && (!r.extra?.currency || r.extra.currency === "GBP") && r.due && monthKey(r.due) === thisMonth).reduce((a, r) => a + Number(r.amount || 0), 0);
  const balance = rs.filter((r) => r.type === "account" && r.amount != null).reduce((a, r) => a + Number(r.amount), 0);
  const income = rs.filter((r) => r.type === "transaction" && r.extra?.income && monthKey(r.created) === thisMonth).reduce((a, r) => a + Number(r.amount), 0);
  // unusual: more than mean + 2.5 sd of the last 90 days' payments
  const recent = tx.filter((r) => r.created > +new Date(now) - 90 * DAY).map((r) => Number(r.amount)), m = mean(recent) || 0, s = sd(recent);
  const unusual = recent.length >= 8 ? tx.filter((r) => r.created > +new Date(now) - 14 * DAY && Number(r.amount) > m + 2.5 * s) : [];
  const subs = rs.filter((r) => r.type === "subscription");
  const waste = subs.filter((r) => r.extra?.lastUsed ? (+new Date(now) - Date.parse(r.extra.lastUsed)) / DAY > 45 : false);
  const rises = subs.filter((r) => r.extra?.previousAmount != null && Number(r.amount) > Number(r.extra.previousAmount));
  const monthlySubs = subs.reduce((a, r) => a + (r.recur === "yearly" ? Number(r.amount || 0) / 12 : r.recur === "weekly" ? Number(r.amount || 0) * 4.33 : Number(r.amount || 0)), 0);
  return { months, categories: cats, essential: ess, spent, projected, billsLeft, balance: balance || null,
    endOfMonth: balance ? Math.round((balance - billsLeft - Math.max(0, (projected || spent) - spent)) * 100) / 100 : null,
    savingsRate: income ? Math.round(((income - spent) / income) * 100) : null, unusual, waste, rises, monthlySubs: Math.round(monthlySubs * 100) / 100, estimate: true };
}

export function wellbeing(records, { now = new Date(), need = 7.5 } = {}) {
  const rs = live(records), cut = +new Date(now) - 14 * DAY;
  const sleep = rs.filter((r) => r.type === "sleep" && r.value != null && r.created >= cut).sort((a, b) => a.created - b.created);
  const hrs = sleep.map((r) => Number(r.value));
  const mood = rs.filter((r) => (r.type === "mood" && !r.extra?.metric) || r.type === "journal").filter((r) => r.value != null && r.created >= cut - 14 * DAY).sort((a, b) => a.created - b.created);
  const half = (xs) => [mean(xs.slice(0, Math.floor(xs.length / 2))), mean(xs.slice(Math.floor(xs.length / 2)))];
  const [m1, m2] = half(mood.map((r) => Number(r.value)));
  return { sleepAvg: hrs.length ? Math.round(mean(hrs) * 10) / 10 : null, sleepConsistency: hrs.length > 2 ? Math.max(0, Math.round(100 - sd(hrs) * 40)) : null,
    sleepDebt: hrs.length ? Math.round(Math.max(0, hrs.reduce((a, h) => a + (need - h), 0)) * 10) / 10 : null, nights: hrs.length,
    moodTrend: m1 != null && m2 != null ? (m2 - m1 > 0.4 ? "rising" : m1 - m2 > 0.4 ? "falling" : "steady") : null, moodAvg: mood.length ? Math.round(mean(mood.map((r) => Number(r.value))) * 10) / 10 : null,
    burnout: hrs.length >= 5 && mean(hrs) < 6 && m2 != null && m2 < 2.5 };
}

export function busyWeeks(blocks, prefs, { now = new Date(), weeks = 4 } = {}) {
  const out = [];
  for (let w = 0; w < weeks; w++) {
    let committed = 0, free = 0; const heavy = [];
    for (let i = 0; i < 7; i++) {
      const key = (() => { const d = new Date(now); d.setDate(d.getDate() + w * 7 + i); return dayKey(d); })(), day = blocks.filter((b) => b.day === key && b.end_min - b.start_min < 1440);
      const c = day.reduce((a, b) => a + (b.end_min - b.start_min), 0); committed += c; free += freeMinutes(key, blocks, prefs);
      if (c > 9 * 60) heavy.push(key);
    }
    out.push({ week: w, from: (() => { const d = new Date(now); d.setDate(d.getDate() + w * 7); return dayKey(d); })(), committedH: Math.round(committed / 6) / 10, freeH: Math.round(free / 6) / 10, overloadedDays: heavy, status: heavy.length >= 2 || committed > 50 * 60 ? "critical" : heavy.length ? "caution" : "ok", estimate: true });
  }
  return out;
}

export function goalIntelligence(records, { now = new Date() } = {}) {
  const rs = live(records), goals = rs.filter((r) => r.type === "goal" && r.status !== "done");
  const linkedTo = (g) => rs.filter((r) => r.links.some((l) => l.to === g.id) || g.links.some((l) => l.to === r.id));
  const noActions = goals.filter((g) => !linkedTo(g).some((r) => r.kind === "actionable" && r.status !== "done") && !(g.extra?.milestones || []).some((m) => !m.done));
  const behind = goals.filter((g) => forecast(g, { now }).onTrack === false);
  const stale = goals.filter((g) => +new Date(now) - g.updated > 45 * DAY);
  const dated = goals.filter((g) => g.due).sort((a, b) => a.due.localeCompare(b.due)), clash = [];
  for (let i = 1; i < dated.length; i++) if (Math.abs(Date.parse(dated[i].due) - Date.parse(dated[i - 1].due)) < 14 * DAY && (dated[i].extra?.hoursPerWeek || 0) + (dated[i - 1].extra?.hoursPerWeek || 0) > 10) clash.push([dated[i - 1], dated[i]]);
  return { goals: goals.map((g) => ({ g, pct: progressOf(g), f: forecast(g, { now }) })), noActions, behind, stale, clash };
}

export function habitIntelligence(records, { now = new Date() } = {}) {
  const hs = live(records).filter((r) => r.type === "habit");
  return hs.map((h) => {
    const c2 = consistency(h, { now, days: 14 }), c4 = consistency(h, { now: +new Date(now) - 14 * DAY, days: 14 });
    const dow = Array(7).fill(0); for (const l of h.log || []) if (l.done) dow[new Date(l.at).getDay()]++;
    const best = (h.log || []).length >= 6 ? ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"][dow.indexOf(Math.max(...dow))] : null;
    const trend = c4.due && c2.due ? c2.pct - c4.pct : 0;
    return { h, pct: c2.pct, trend, best, abandoned: c2.due >= 7 && c2.kept === 0, suggestion: c2.due >= 7 && c2.pct < 40 ? (h.extra?.minimum ? `Try just “${h.extra.minimum}” for a week.` : "Make it smaller: what's the least that still counts?") : null };
  });
}

export function household(records, { now = new Date() } = {}) {
  const rs = live(records), t = +new Date(now), items = rs.filter((r) => r.type === "item");
  const service = items.filter((r) => r.extra?.serviceEvery && (!r.extra.serviced || (t - Date.parse(r.extra.serviced)) / DAY >= r.extra.serviceEvery - 14)).map((r) => ({ r, line: r.extra.serviced ? `Service due ${new Date(Date.parse(r.extra.serviced) + r.extra.serviceEvery * DAY).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}` : "Never serviced: when was it last done?" }));
  const warranty = items.filter((r) => r.expires && Date.parse(r.expires) > t && Date.parse(r.expires) - t < 60 * DAY).map((r) => ({ r, line: `Warranty ends ${new Date(r.expires).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}` }));
  // things bought on a rhythm (from shopping marked done or transactions with the same name) that are about due again
  const buys = new Map(); for (const r of rs.filter((x) => (x.type === "shopping" && x.status === "done") || (x.type === "transaction" && x.tags.includes("groceries")))) { const k = r.title.toLowerCase(); (buys.get(k) || buys.set(k, []).get(k)).push(r.status === "done" ? r.updated : r.created); }
  const restock = [];
  for (const [k, ts] of buys) { if (ts.length < 3) continue; ts.sort((a, b) => a - b); const gap = mean(ts.slice(1).map((x, i) => x - ts[i])); if (t - ts.at(-1) >= gap * 0.85) restock.push({ title: k, line: `You usually buy this every ${Math.round(gap / DAY)} days`, estimate: true }); }
  return { service, warranty, restock };
}

/** plain-English observations from the records: [{ text, confidence: "low" | "medium" | "high" }] */
export function patterns(records, blocks, { now = new Date() } = {}) {
  const out = [], c = completion(records, { now }), w = wellbeing(records, { now }), pv = plannedVsActual(records);
  if (c.best) out.push({ text: `You finish most things in the ${c.best}.`, confidence: c.done >= 15 ? "high" : "medium" });
  if (pv.ratio != null && pv.count >= 5) out.push({ text: pv.line, confidence: pv.count >= 15 ? "high" : "medium" });
  if (w.sleepAvg != null && w.nights >= 5) out.push({ text: `You've slept ${w.sleepAvg}h a night on average over ${w.nights} nights${w.sleepDebt > 3 ? `, about ${w.sleepDebt}h short of 7.5h` : ""}.`, confidence: "high" });
  if (w.moodTrend && w.moodTrend !== "steady") out.push({ text: `Your mood has been ${w.moodTrend} over the last few weeks.`, confidence: "medium" });
  if (w.burnout) out.push({ text: "Short sleep and low mood together for a while: worth a lighter week. If it keeps up, talk to someone you trust or your GP.", confidence: "medium" });
  // sleep vs getting things done
  const done = live(records).filter((r) => r.status === "done" && r.kind === "actionable"), sleep = live(records).filter((r) => r.type === "sleep");
  if (sleep.length >= 8) {
    const doneOn = (d) => done.filter((r) => dayKey(r.updated) === d).length;
    const lo = sleep.filter((s) => s.value < 6.5).map((s) => doneOn(dayKey(s.created))), hi = sleep.filter((s) => s.value >= 7.5).map((s) => doneOn(dayKey(s.created)));
    if (lo.length >= 3 && hi.length >= 3 && mean(hi) > mean(lo) * 1.3) out.push({ text: `On days after 7.5h+ of sleep you get about ${Math.round((mean(hi) / Math.max(0.1, mean(lo)) - 1) * 100)}% more done.`, confidence: "medium" });
  }
  return out;
}
