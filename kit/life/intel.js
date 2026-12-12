// Gradify Life: what needs attention, worked out from everything at once (docs/product/LIFEOS.md, "Intelligence").
//
//   radar(records, { now })            bills, renewals, expiring documents, birthdays, low stock, deadlines: by urgency
//   collisions({ … })                  where two areas pull against each other: goals vs free time, money vs plans
//   briefing({ … })                    the daily briefing: facts (what's in your records) kept apart from estimates
//   cardSummary(domain, records, …)    each area's card: status, one metric, the next items, what it does to today
//   balance(records, { stated })       what you say matters against where your time actually goes, without judging
//   weeklyReview(records, { now })     last week's open loops and next week's plan, step by step
//   forecast(goal, records, { now })   when a goal will be reached at the current pace
//   consistency(habit, { days })       a habit's share of days kept, not a streak that breaks on one bad day
//   resetPlan(records, { now })        "bankruptcy": the stale work to archive and a realistic list to restart with
//   timeline(records)                  the significant things, in order
//   ask(question, records, { now })    plain questions answered from the records, on this device
// Every number says where it came from. Pure (tests/life.test.mjs).
import { DOMAINS, domainOf } from "./domains.js";
import { rank, capacity, capacityWord } from "./schedule.js";

const DAY = 864e5;
const t = (v) => (v ? Date.parse(v) : null);
const live = (records) => records.filter((r) => !r.archived);
const open = (r) => !["done", "skipped", "archived"].includes(r.status);
const midnight = (v) => { const d = new Date(v); d.setHours(0, 0, 0, 0); return d; };
/** calendar days from today to v (local dates, so "tomorrow" is tomorrow whatever the hour or the clocks) */
const daysTo = (v, now) => Math.round((midnight(t(v)) - midnight(now)) / DAY);
/** the local calendar day of an instant, YYYY-MM-DD */
/** an order's return window is still open: not yet returned, and its last day is today or later (local calendar days) */
export const returnOpen = (r, now = Date.now()) => !!(r.extra?.returnBy && !r.extra.returned && !r.archived && daysTo(r.extra.returnBy, now) >= 0);
export const localDay = (v) => { const d = new Date(v), p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
const gbp = (n) => `£${Number(n || 0).toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const when = (days) => (days < 0 ? `${-days} day${days === -1 ? "" : "s"} overdue` : days === 0 ? "today" : days === 1 ? "tomorrow" : `in ${days} days`);

/** the next birthday from "MM-DD" or "YYYY-MM-DD" */
export function nextBirthday(b, now = new Date()) {
  if (!b) return null;
  const m = String(b).match(/(\d{1,2})-(\d{1,2})$/); if (!m) return null;
  const base = new Date(now); base.setHours(0, 0, 0, 0);
  let d = new Date(base.getFullYear(), Number(m[1]) - 1, Number(m[2]));
  if (d < base) d = new Date(base.getFullYear() + 1, Number(m[1]) - 1, Number(m[2]));
  return d;
}

/**
 * Everything with a date that's coming up or overdue, across every area, sorted by urgency: overdue first, then the
 * soonest. Each item: { id, title, domain, kind ("due" | "bill" | "renewal" | "expiry" | "birthday" | "stock" | "event"),
 * days, status ("critical" | "caution" | "info"), line }. Pure.
 */
export function radar(records, { now = new Date(), horizon = 30 } = {}) {
  const out = [];
  const push = (r, kind, date, line) => {
    const days = daysTo(date, now); if (days > horizon) return;
    // overdue is from the moment, not the calendar day: due an hour ago is overdue, not "due today"
    const past = t(date) < +new Date(now), late = past && ["due", "bill"].includes(kind);
    out.push({ id: r.id, title: r.title, domain: r.domain, kind, days, date: new Date(date).toISOString(), status: late || days < 0 ? "critical" : days <= 2 ? "caution" : "info", line: late && days === 0 ? line.replace(/today/, "earlier today: overdue") : line });
  };
  for (const r of live(records)) {
    if (r.kind === "actionable" && open(r) && (r.cutoff || r.due)) push(r, r.type === "bill" ? "bill" : "due", r.cutoff || r.due, r.type === "bill" ? `${r.amount != null ? `${gbp(r.amount)} ` : ""}due ${when(daysTo(r.cutoff || r.due, now))}` : `Due ${when(daysTo(r.cutoff || r.due, now))}`);
    if (r.renews) push(r, "renewal", r.renews, `Renews ${when(daysTo(r.renews, now))}${r.amount != null ? ` at ${gbp(r.amount)}` : ""}: still want it?`);
    if (r.expires) push(r, "expiry", r.expires, `Expires ${when(daysTo(r.expires, now))}`);
    // a return matters most after the order arrives (done); it stops once returned or the window has closed
    if (returnOpen(r, now)) push(r, "return", r.extra.returnBy, `Return by ${when(daysTo(r.extra.returnBy, now))} for a refund`);
    if (r.type === "person" && r.birthday) { const b = nextBirthday(r.birthday, now); if (b) push(r, "birthday", b, `Birthday ${when(daysTo(b, now))}`); }
    if (r.type === "item" && r.stock != null && r.stock <= (r.extra?.low ?? 1)) out.push({ id: r.id, title: r.title, domain: r.domain, kind: "stock", days: 0, status: r.stock <= 0 ? "caution" : "info", line: r.stock <= 0 ? "Run out: on the shopping list?" : "Running low" });
    if ((r.kind === "temporal") && r.start && daysTo(r.start, now) >= 0) push(r, "event", r.start, `${new Date(r.start).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}, ${new Date(r.start).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`);
  }
  const order = { critical: 0, caution: 1, info: 2 };
  return out.sort((a, b) => order[a.status] - order[b.status] || a.days - b.days);
}

/**
 * Where areas pull against each other. Time × goals: the hours your active goals need each week against the free hours
 * you have. Money × calendar: what's due before payday against what's available. Things that won't fit before they're
 * needed. Each: { id, kind, status, headline, detail, estimate: true }. Pure.
 */
export function collisions({ records = [], freeHoursWeek = null, cash = null, horizonDays = 14, now = new Date(), unplaced = [] } = {}) {
  const out = [];
  const goals = live(records).filter((r) => r.type === "goal" && open(r));
  const needed = goals.reduce((a, g) => a + (Number(g.extra?.hoursPerWeek) || 0), 0);
  if (freeHoursWeek != null && needed > freeHoursWeek) {
    out.push({ id: "time-goals", kind: "time_vs_goals", status: needed - freeHoursWeek >= 6 ? "critical" : "caution", estimate: true,
      headline: `Your goals need about ${needed} hours a week; you have about ${Math.round(freeHoursWeek)} free`,
      detail: `${goals.length} active goal${goals.length === 1 ? "" : "s"}. Pause one, stretch a deadline, or free up time: Gradify won't decide for you.` });
  }
  if (cash != null) {
    const until = +new Date(now) + horizonDays * DAY;
    const bills = live(records).filter((r) => r.amount != null && open(r) && ((r.type === "bill" && t(r.due) && t(r.due) <= until) || (r.renews && t(r.renews) <= until) || (r.type === "trip" && t(r.start) && t(r.start) <= until)));
    const total = bills.reduce((a, r) => a + Number(r.amount), 0);
    if (total > cash) out.push({ id: "cash-calendar", kind: "cash_vs_calendar", status: "critical", estimate: true,
      headline: `${gbp(total)} due in the next ${horizonDays} days against ${gbp(cash)} available`,
      detail: `${bills.map((b) => b.title).slice(0, 4).join(", ")}${bills.length > 4 ? "…" : ""}. Worth moving a payment or a plan.` });
  }
  for (const u of unplaced.slice(0, 3)) out.push({ id: `fit-${u.rec.id}`, kind: "no_time", status: "caution", estimate: true, headline: `“${u.rec.title}” has ${u.reason}`, detail: "Move something, shorten it, or change when it's needed by." });
  // two fixed things at once
  const timed = live(records).filter((r) => r.kind === "temporal" && r.start && daysTo(r.start, now) >= 0 && daysTo(r.start, now) <= horizonDays)
    .map((r) => ({ r, s: t(r.start), e: t(r.end) || t(r.start) + (r.mins || 60) * 6e4 })).sort((a, b) => a.s - b.s);
  // each event against every earlier one still running (09–17 overlaps 10–11 and 12–13)
  for (let i = 1; i < timed.length; i++) for (let j = i - 1; j >= 0; j--) if (timed[i].s < timed[j].e) out.push({ id: `clash-${timed[j].r.id}-${timed[i].r.id}`, kind: "clash", status: "caution", estimate: false, headline: `“${timed[j].r.title}” and “${timed[i].r.title}” overlap`, detail: new Date(timed[i].s).toLocaleString("en-GB", { weekday: "long", hour: "2-digit", minute: "2-digit" }) });
  return out;
}

/** each area's card in the deck: { status, metric, metricLabel, next: [rec], impact, count } */
export function cardSummary(domain, records, { now = new Date(), capacity: cap = null, blocks = [] } = {}) {
  const mine = live(records).filter((r) => r.domain === domain);
  const rad = radar(mine, { now, horizon: 14 });
  const todo = mine.filter((r) => r.kind === "actionable" && open(r));
  const status = rad.some((x) => x.status === "critical") ? "critical" : rad.some((x) => x.status === "caution") ? "caution" : mine.length ? "ok" : "neutral";
  let metric = String(todo.length), metricLabel = todo.length === 1 ? "open item" : "open items";
  if (domain === "finance") { const due = mine.filter((r) => r.type === "bill" && open(r) && t(r.due) && daysTo(r.due, now) <= 7).reduce((a, r) => a + Number(r.amount || 0), 0); metric = gbp(due); metricLabel = "due this week"; }
  if (domain === "health") { const s = mine.filter((r) => r.type === "sleep").sort((a, b) => b.created - a.created)[0]; if (s?.value != null) { metric = `${s.value}h`; metricLabel = "sleep last night"; } else if (cap != null) { metric = String(cap); metricLabel = "capacity today (estimate)"; } }
  if (domain === "habits") { const hs = mine.filter((r) => r.type === "habit"), cs = hs.map((h) => consistency(h, { now })).filter((c) => c.due); if (cs.length) { metric = `${Math.round(cs.reduce((a, c) => a + c.pct, 0) / cs.length)}%`; metricLabel = "kept, last 14 days"; } else if (hs.length) { metric = "New"; metricLabel = "your first day: tick it off when it's done"; } }
  if (domain === "relationships") { const b = rad.find((x) => x.kind === "birthday"); if (b) { metric = b.days === 0 ? "Today" : `${b.days}d`; metricLabel = `to ${b.title.split(" ")[0]}'s birthday`; } }
  if (domain === "goals") { const g = mine.filter((r) => r.type === "goal" && open(r)); if (g.length) { metric = `${Math.round(g.reduce((a, x) => a + progressOf(x), 0) / g.length)}%`; metricLabel = "average progress"; } }
  if (domain === "travel") { const trip = mine.filter((r) => r.type === "trip" && t(r.start) && daysTo(r.start, now) >= 0).sort((a, b) => t(a.start) - t(b.start))[0]; if (trip) { metric = `${daysTo(trip.start, now)}d`; metricLabel = `to ${trip.title}`; } }
  const next = [...rad.map((x) => mine.find((r) => r.id === x.id)).filter(Boolean), ...rank(todo, { capacity: cap ?? 75, now }).map((x) => x.rec)]
    .filter((r, i, a) => a.indexOf(r) === i).slice(0, 3);
  const todayBlocks = blocks.filter((b) => b.cal === "life" && b.domain === domain);
  const impact = todayBlocks.length ? `${todayBlocks.length} block${todayBlocks.length === 1 ? "" : "s"} in today's plan` : rad[0] ? rad[0].line : todo.length ? "Nothing scheduled yet" : "";
  return { domain, status, metric, metricLabel, next, impact, count: mine.length, radar: rad };
}

export const progressOf = (g) => {
  if (g.target && g.value != null) return Math.max(0, Math.min(100, Math.round((g.value / g.target) * 100)));
  const ms = g.extra?.milestones; if (Array.isArray(ms) && ms.length) return Math.round(ms.filter((m) => m.done).length / ms.length * 100);
  return g.status === "done" ? 100 : 0;
};

/** a habit kept on a share of the days it was due over a window: { pct, kept, due } (missing a day costs a little) */
export function consistency(habit, { days = 14, now = new Date() } = {}) {
  // local calendar days throughout: a tick at 23:30 belongs to that evening's day, wherever the device is
  const done = new Set((habit.log || []).filter((l) => l.done).map((l) => localDay(l.at)));
  const dayAt = (i) => { const d = midnight(now); d.setDate(d.getDate() - i); return d; };
  const since = habit.created ? localDay(habit.created) : "";
  let due = 0, kept = 0;
  if (habit.recur === "weekly") {
    // weekly: each 7-day period ending today counts once, kept if any day in it was; this week isn't missed until it's over
    for (let w = 0; w < Math.floor(days / 7); w++) {
      const ks = [...Array(7)].map((_, j) => localDay(dayAt(w * 7 + j))).filter((k) => k >= since);
      if (!ks.length) continue;
      const hit = ks.some((k) => done.has(k));
      if (w === 0 && !hit) continue;
      due++; if (hit) kept++;
    }
    return { pct: due ? Math.round(kept / due * 100) : 100, kept, due };
  }
  for (let i = 0; i < days; i++) {
    const d = dayAt(i), k = localDay(d), dow = d.getDay();
    if (habit.recur === "weekdays" && (dow === 0 || dow === 6)) continue;
    if (k < since) continue;
    if (i === 0 && !done.has(k)) continue; // today isn't missed until it's over
    due++; if (done.has(k)) kept++;
  }
  return { pct: due ? Math.round(kept / due * 100) : 100, kept, due };
}

/**
 * The daily briefing. Facts come straight from the records; estimates are labelled. Pure.
 * { date, headline, focus, stats: [{ label, value }], facts: [string], estimates: [string], notice: [string], next }
 */
export function briefing({ records = [], blocks = [], now = new Date(), freeMins = null, sleepHours = null, energy = null, cash = null, season = null, unplaced = [] } = {}) {
  const fixedMins = blocks.filter((b) => b.cal !== "life").reduce((a, b) => a + Math.max(0, b.end_min - b.start_min), 0);
  const cap = capacity({ sleepHours, energy, fixedMins });
  const rad = radar(records, { now, horizon: 7 });
  const cols = collisions({ records, freeHoursWeek: freeMins != null ? (freeMins * 5) / 60 : null, cash, now, unplaced });
  const ranked = rank(live(records), { capacity: cap, now, freeMins });
  const top3 = ranked.slice(0, 3).map((x) => x.rec);
  const dueWeek = rad.filter((x) => ["due", "bill"].includes(x.kind)).length;
  const habits = live(records).filter((r) => r.type === "habit");
  const keptToday = habits.filter((h) => (h.log || []).some((l) => l.done && localDay(l.at) === localDay(now))).length;
  const notice = [];
  for (const x of rad.filter((y) => y.kind === "renewal").slice(0, 1)) notice.push(`${x.title} ${x.line.toLowerCase()}`);
  for (const x of rad.filter((y) => y.kind === "expiry").slice(0, 1)) notice.push(`${x.title} ${x.line.toLowerCase()}.`);
  for (const x of rad.filter((y) => y.kind === "birthday").slice(0, 1)) notice.push(`${x.title}'s ${x.line.toLowerCase()}. A card or a message?`);
  // the total free time, not a claim that one gap fits (two 1h gaps don't fit a 90-minute task)
  if (freeMins != null && freeMins >= 90 && top3[0]) notice.push(`You have ${Math.floor(freeMins / 60)}h${freeMins % 60 ? ` ${freeMins % 60}m` : ""} free today: time for “${top3[0].title}”${top3[0].mins ? " if a long enough gap is free" : ""}.`);
  for (const x of rad.filter((y) => y.kind === "stock").slice(0, 1)) notice.push(`${x.title}: ${x.line.toLowerCase()}`);
  const headline = cols.some((c) => c.status === "critical") ? "Something needs a decision" : rad.some((x) => x.status === "critical") ? "A few things are overdue" : "On track";
  return {
    date: new Date(now).toISOString(), headline, season,
    focus: top3.length ? `Today: ${top3.map((r) => r.title).join(", ")}.` : "Nothing pressing. A good day to plan or rest.",
    stats: [
      { label: "Commitments today", value: String(blocks.length) },
      { label: "Free time", value: freeMins != null ? `${Math.floor(freeMins / 60)}h ${freeMins % 60}m` : "–" },
      { label: "Due this week", value: String(dueWeek) },
      { label: "Habits", value: habits.length ? `${keptToday}/${habits.length}` : "–" },
    ],
    facts: rad.slice(0, 5).map((x) => `${x.title}: ${x.line}`),
    estimates: [`Capacity today: ${cap}/100 (${capacityWord(cap)}), from ${energy != null ? "how you said you feel" : sleepHours != null ? "last night's sleep and today's commitments" : "today's commitments"}.`, ...cols.filter((c) => c.estimate).map((c) => c.headline)],
    collisions: cols, notice: notice.slice(0, 4), daily3: top3, next: ranked[0] || null, capacity: cap,
  };
}

/**
 * What you say matters against where time goes: each area's stated share (the learner's own weights) beside its
 * actual share (minutes of plan blocks and logged time in the window). "aligned", "less than you'd like" or "more than
 * you planned". Descriptive only: an area at 0 isn't a failure. Pure.
 */
export function balance({ stated = {}, minutes = {} } = {}) {
  const ids = [...new Set([...Object.keys(stated), ...Object.keys(minutes)])].filter((id) => domainOf(id));
  const sw = ids.reduce((a, id) => a + Math.max(0, Number(stated[id]) || 0), 0) || 1;
  const mw = ids.reduce((a, id) => a + Math.max(0, Number(minutes[id]) || 0), 0) || 1;
  return ids.map((id) => {
    const s = Math.round(((Number(stated[id]) || 0) / sw) * 100), a = Math.round(((Number(minutes[id]) || 0) / mw) * 100), delta = a - s;
    return { domain: id, label: domainOf(id).label, stated: s, actual: a, delta, hours: Math.round((Number(minutes[id]) || 0) / 6) / 10,
      word: delta <= -15 ? "less than you'd like" : delta >= 15 ? "more than you planned" : "about right" };
  }).sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
}

/** the minutes spent in each area over a window: Life blocks by their record's area, study blocks as Education */
export function minutesByDomain(blocks, records, { from, to } = {}) {
  const byId = new Map(records.map((r) => [r.id, r])), byBlock = new Map(records.filter((r) => r.extra?.blockId != null).map((r) => [String(r.extra.blockId), r])), out = {};
  for (const b of blocks) {
    if ((from && b.day < from) || (to && b.day > to)) continue;
    if (b.virtual) continue; // travel and Life events worked out on the fly aren't planned time
    const d = b.cal === "study" || !b.cal ? "education" : b.cal === "life" ? (byBlock.get(String(b.id))?.domain || byId.get(b.life)?.domain || b.domain || "time") : "time";
    out[d] = (out[d] || 0) + Math.max(0, b.end_min - b.start_min);
  }
  return out;
}

/**
 * The weekly review, as steps the learner walks through: what got done, what's still open (and how old), what's
 * coming, each area's state, and a suggested shape for next week. Pure.
 */
export function weeklyReview(records, { now = new Date(), blocks = [] } = {}) {
  const weekAgo = +new Date(now) - 7 * DAY, all = live(records);
  const done = records.filter((r) => r.status === "done" && (r.extra?.doneAt ? Date.parse(r.extra.doneAt) : r.updated) >= weekAgo); // when it was finished, not last edited
  const stale = all.filter((r) => r.kind === "actionable" && open(r) && r.created < weekAgo && !(r.due && t(r.due) > +new Date(now)));
  const coming = radar(all, { now, horizon: 14 });
  const areas = DOMAINS.map((d) => cardSummary(d.id, all, { now, blocks })).filter((c) => c.count);
  const plan = rank(all, { now }).slice(0, 7).map((x) => ({ rec: x.rec, why: x.why[0] }));
  return {
    steps: [
      { id: "wins", title: "What went well", items: done.map((r) => r.title), empty: "Nothing marked done this week. That's fine: start next week with one small thing." },
      { id: "loops", title: "Still open", items: stale.map((r) => `${r.title} · open ${Math.round((+new Date(now) - r.created) / DAY)} days`), empty: "No old loose ends." },
      { id: "coming", title: "Coming up", items: coming.map((x) => `${x.title}: ${x.line}`), empty: "Nothing dated in the next two weeks." },
      { id: "areas", title: "Each area", items: areas.map((c) => `${domainOf(c.domain).label}: ${c.metric} ${c.metricLabel}`), empty: "Add something to an area to see it here." },
      { id: "plan", title: "Next week", items: plan.map((p) => `${p.rec.title} (${p.why})`), empty: "Nothing to plan. Capture what's on your mind first." },
    ],
    staleIds: stale.map((r) => r.id), doneCount: done.length,
  };
}

/** when a goal will be reached at the pace so far: { pct, perWeek, weeksLeft, eta, onTrack, estimate: true } */
export function forecast(goal, { now = new Date() } = {}) {
  const pct = progressOf(goal);
  const weeks = Math.max(1, (+new Date(now) - goal.created) / (7 * DAY));
  const perWeek = pct / weeks;
  const weeksLeft = perWeek > 0 ? (100 - pct) / perWeek : null;
  const eta = weeksLeft != null ? new Date(+new Date(now) + weeksLeft * 7 * DAY) : null;
  const onTrack = goal.due && eta ? eta <= new Date(goal.due) : null;
  return { pct, perWeek: Math.round(perWeek * 10) / 10, weeksLeft: weeksLeft != null ? Math.ceil(weeksLeft) : null, eta: eta?.toISOString() || null, onTrack, estimate: true };
}

/**
 * Starting again without guilt: open work older than `days` with no deadline ahead is archived (recoverable), and
 * today's list is rebuilt from the best few. { archive: [id], keep: [rec], message }. Pure.
 */
export function resetPlan(records, { now = new Date(), days = 14, keep = 5 } = {}) {
  const cut = +new Date(now) - days * DAY;
  const opened = live(records).filter((r) => r.kind === "actionable" && open(r) && r.type !== "habit");
  const archive = opened.filter((r) => r.created < cut && !(r.due && t(r.due) > +new Date(now))).map((r) => r.id);
  const rest = rank(opened.filter((r) => !archive.includes(r.id)), { now }).slice(0, keep).map((x) => x.rec);
  return { archive, keep: rest, message: archive.length ? `${archive.length} old item${archive.length === 1 ? "" : "s"} go to the archive, where you can bring any back. Today starts with ${rest.length}.` : "Nothing stale. Your list is already fresh." };
}

/** the significant things, oldest to newest: done goals and projects, memories, trips, milestones, decisions */
export function timeline(records) {
  const big = new Set(["goal", "project", "trip", "milestone", "memory", "decision", "season", "application"]);
  return records.filter((r) => big.has(r.type) || r.extra?.milestone)
    .map((r) => ({ id: r.id, title: r.title, type: r.type, domain: r.domain, at: r.type === "memory" || r.type === "trip" || r.type === "season" ? (r.start || new Date(r.created).toISOString()) : r.status === "done" ? new Date(r.updated).toISOString() : (r.due || new Date(r.created).toISOString()), done: r.status === "done" }))
    .sort((a, b) => a.at.localeCompare(b.at));
}

/**
 * Plain questions answered from the records on this device, no AI: "what's due this week", "bills over £100",
 * "what can I do in 20 minutes", "what am I forgetting", "people I haven't contacted", "free time tomorrow".
 * Returns { answer, items: [rec] } or null when it isn't a question it knows. Pure.
 */
export function ask(question, records, { now = new Date(), freeToday = null, freeTomorrow = null } = {}) {
  const q = String(question || "").toLowerCase(), all = live(records);
  let m;
  if ((m = q.match(/(bills?|spend|payments?).*(over|above|more than) £?(\d+)/))) {
    const n = Number(m[3]), items = all.filter((r) => ["bill", "subscription", "transaction"].includes(r.type) && Number(r.amount) > n);
    return { answer: items.length ? `${items.length} over ${gbp(n)}, ${gbp(items.reduce((a, r) => a + Number(r.amount), 0))} in all.` : `Nothing over ${gbp(n)}.`, items };
  }
  if ((m = q.match(/(\d+)\s?(m|min|minutes)/)) && /\b(do|fit|time)\b/.test(q)) {
    const n = Number(m[1]), items = rank(all, { now }).map((x) => x.rec).filter((r) => (r.mins || 30) <= n).slice(0, 8);
    return { answer: items.length ? `${items.length} thing${items.length === 1 ? "" : "s"} that fit in ${n} minutes, most useful first.` : `Nothing short enough for ${n} minutes.`, items };
  }
  if (/\b(due|deadline).*(this week|week)|what('| i)s due/.test(q)) { const items = radar(all, { now, horizon: 7 }).filter((x) => ["due", "bill"].includes(x.kind)).map((x) => all.find((r) => r.id === x.id)); return { answer: items.length ? `${items.length} due in the next 7 days.` : "Nothing due this week.", items }; }
  if (/\bthis month\b/.test(q)) { const items = radar(all, { now, horizon: 31 }).map((x) => all.find((r) => r.id === x.id)); return { answer: `${items.length} things dated in the next month.`, items }; }
  if (/\bforget|missing|slipping\b/.test(q)) { const items = all.filter((r) => r.kind === "actionable" && open(r) && !r.due && r.created < +new Date(now) - 7 * DAY); return { answer: items.length ? `${items.length} undated item${items.length === 1 ? "" : "s"} older than a week. Date them, do them or let them go.` : "Nothing looks forgotten.", items }; }
  if (/\b(haven'?t|not) (contacted|seen|spoken|talked)|keep in touch|people\b/.test(q)) {
    const items = all.filter((r) => r.type === "person" && r.every && (!r.extra?.lastContact || (+new Date(now) - t(r.extra.lastContact)) / DAY > r.every));
    return { answer: items.length ? `${items.length} ${items.length === 1 ? "person is" : "people are"} past how often you wanted to be in touch.` : "You're in touch with everyone you asked to be reminded about.", items };
  }
  if (/\bfree time|how much time|free\b/.test(q)) { const tm = /tomorrow/.test(q), v = tm ? freeTomorrow : freeToday; return v == null ? null : { answer: `About ${Math.floor(v / 60)}h ${v % 60}m free ${tm ? "tomorrow" : "today"}, outside your plan and sleep (estimate).`, items: [] }; }
  if (/\b(prioriti[sz]e|what should i do|next)\b/.test(q)) { const items = rank(all, { now }).slice(0, 3).map((x) => x.rec); return { answer: items.length ? `Start with “${items[0].title}”.` : "Nothing open.", items }; }
  if (/\bspent|spending\b/.test(q)) {
    const monthStart = new Date(now); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);
    const items = all.filter((r) => r.type === "transaction" && r.created >= +monthStart);
    return { answer: `${gbp(items.reduce((a, r) => a + Number(r.amount || 0), 0))} logged this month.`, items };
  }
  return null;
}
