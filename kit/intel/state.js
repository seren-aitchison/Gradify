// State, load and recovery (strategy minutes §27 and §29, "State and wellbeing"; roadmap packet P54, with the Adaptive
// Pace bands from P51). Pure: no DOM, no storage, so tests hold the rules.
//   sessionsOf      answers grouped into sessions (a gap of 30+ minutes starts a new one)
//   detectState     the last session read as rushed, flow or struggling, against the learner's own usual
//   avoidance       sessions opened and closed today with almost nothing answered
//   paceBand        Adaptive Pace: under 70% for two sessions, or over 90% for three
//   loadBalance     3+ active cards plus strain: offers to pause the least-used card for 2 weeks
//   timeDebt        late nights, 7+ days without rest, the same plan pushed 3+ times, shrinking sessions
//   hardRun         4 days in a row above the learner's usual: a 5-minute day, then rest
//   friction        the same card wrong 3 times; a habit skipped on the same weekday; sessions closed straight away
//   unblock         the smallest possible step out of being stuck
//   crossCard       one connection between cards at a time (a late night → a shorter drill; a bill due → 2 minutes first)
//   offers / pick   every candidate as a question, and the one Today shows
// The rules every offer keeps (the tests check them):
//   - an inference is never stated as fact: each offer is a question the learner can say no to ("Does that sound right?");
//   - nothing is ever acted on silently, and time never moves between cards without a yes (applyOffer needs "yes");
//   - the only comparison is with the learner's own past; no health or mood words, never a diagnosis;
//   - "the design is wrong, not the user": friction blames the card or the plan, never the learner;
//   - a "no" is kept for a month (told beats noticed).
import { goalDrift, forgotten, serendipity, whisper } from "./goals.js";
const DAY = 864e5, MIN = 6e4;
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const pct = (x) => Math.round(x * 100);
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : null; };
const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/**
 * The thresholds. Numbers marked (§29) or (§27) are the minutes' own; the rest are Gradify's first choice where the
 * minutes promised a spec but never gave one (§35 "Load & Recovery thresholds"), listed in docs/strategy/BACKWARDS.md.
 */
export const THRESHOLDS = Object.freeze({
  sessionGapMin: 30,
  load: Object.freeze({ cards: 3 /* §29 "3+ active drilling cards" */, aboveUsual: 1.25, accuracyDrop: 0.1, strains: 2, pauseWeeks: 2 /* §29 */ }),
  recovery: Object.freeze({ hardDays: 4 /* §29 "going hard for 4 days" */, lighterMinutes: 5 /* §29, §27 */, usualMinutes: 12 /* §27 "5 minutes instead of 12" */,
    lateHour: 23 /* §27 "past 11pm" */, longDayH: 4 /* §27 "4 hours without a break" */, resetMinutes: 10 /* §27 */ }),
  timeDebt: Object.freeze({ lateNights: 3, noRestDays: 7 /* §29 "no rest for 7+ days" */, pushed: 3 /* §29 "pushed 3+ times" */, shrink: 0.6, signals: 2 }),
  friction: Object.freeze({ wrongTimes: 3 /* §29 "the same card wrong 3x" */, quickAnswers: 2, skipWeeks: 3, ofWeeks: 4 }),
  state: Object.freeze({ window: 10, rushedPace: 0.5, rushedDrop: 0.15, flowAccuracy: 0.85, struggleAccuracy: 0.5, avoidOpens: 2, avoidMinutes: 2 /* §29 "Just 2 minutes" */ }),
  pace: Object.freeze({ low: 0.7, lowSessions: 2, high: 0.9, highSessions: 3 /* §29 Adaptive Pace */ }),
  declineDays: 30,
});
const T = THRESHOLDS;

/** Normalise review rows ({ at|reviewed_at|created_at, rating, ms }) into answers: { t, right, ms }, oldest first. */
export function answersOf(reviews = []) {
  return reviews.map((r) => ({ t: typeof r.t === "number" ? r.t : Date.parse(r.at || r.reviewed_at || r.created_at), right: r.right ?? r.rating !== "again", ms: Number(r.ms) || null, card: r.card_id ?? r.card ?? null }))
    .filter((a) => Number.isFinite(a.t)).sort((a, b) => a.t - b.t);
}

/** Answers grouped into sessions: { start, end, n, accuracy, minutes, answers }. */
export function sessionsOf(answers = [], { gapMin = T.sessionGapMin } = {}) {
  const out = [];
  for (const a of answers) {
    const s = out.at(-1);
    if (s && a.t - s.end <= gapMin * MIN) { s.end = a.t; s.answers.push(a); } else out.push({ start: a.t, end: a.t, answers: [a] });
  }
  return out.map((s) => ({ ...s, n: s.answers.length, accuracy: s.answers.filter((a) => a.right).length / s.answers.length, minutes: Math.max(1, Math.round((s.end - s.start) / MIN) + 1) }));
}

/**
 * How the last session went, against the learner's own usual (never anyone else's):
 *   rushed      answers far quicker than usual and a clear drop in accuracy (fast taps, easy errors)
 *   struggling  most of the recent answers wrong
 *   flow        a run of mostly right answers at the learner's own pace: don't interrupt
 * @param {{ t, right, ms }[]} answers all answers, oldest first  @returns {"rushed"|"flow"|"struggling"|null}
 */
export function detectState(answers = [], { now = Date.now() } = {}) {
  const S = T.state, sessions = sessionsOf(answers.filter((a) => a.t <= now));
  const last = sessions.at(-1); if (!last || last.n < S.window) return null;
  const recent = last.answers.slice(-S.window), before = sessions.slice(0, -1).flatMap((s) => s.answers);
  const acc = recent.filter((a) => a.right).length / recent.length;
  const usualMs = median(before.map((a) => a.ms).filter((x) => x > 0)), nowMs = median(recent.map((a) => a.ms).filter((x) => x > 0));
  const usualAcc = before.length >= 20 ? before.filter((a) => a.right).length / before.length : null;
  if (usualMs && nowMs && usualAcc != null && nowMs < usualMs * S.rushedPace && usualAcc - acc >= S.rushedDrop) return "rushed";
  if (acc < S.struggleAccuracy) return "struggling";
  if (acc >= S.flowAccuracy && (!usualMs || !nowMs || nowMs >= usualMs * S.rushedPace)) return "flow";
  return null;
}

/** Sessions opened and left today with almost nothing answered (ledger session_abandoned with ≤ 2 answers). */
export function avoidance(ledger = [], { now = Date.now() } = {}) {
  const today = key(now);
  const quick = ledger.filter((e) => e.event === "session_abandoned" && key(Date.parse(e.at)) === today && (e.detail?.answered ?? 0) <= T.friction.quickAnswers);
  return quick.length >= T.state.avoidOpens ? quick.length : 0;
}

/** Adaptive Pace (P51): "easier" after two sessions under 70%, "harder" after three over 90%, else null. */
export function paceBand(sessions = []) {
  const P = T.pace, done = sessions.filter((s) => s.n >= 5);
  const lastLow = done.slice(-P.lowSessions), lastHigh = done.slice(-P.highSessions);
  if (lastLow.length === P.lowSessions && lastLow.every((s) => s.accuracy < P.low)) return "easier";
  if (lastHigh.length === P.highSessions && lastHigh.every((s) => s.accuracy > P.high)) return "harder";
  return null;
}

/** Study minutes per day from sessions: { "YYYY-MM-DD": minutes }. */
export function minutesByDay(sessions = []) {
  const out = {};
  for (const s of sessions) out[key(s.start)] = (out[key(s.start)] || 0) + s.minutes;
  return out;
}

/** The numbers the load, debt and recovery rules read, worked out from what the app already has. */
export function signals({ answers = [], blocks = [], habits = {}, now = Date.now(), dailyMinutes = 20 } = {}) {
  const past = answers.filter((a) => a.t <= now), sessions = sessionsOf(past), byDay = minutesByDay(sessions);
  const inDays = (lo, hi) => past.filter((a) => now - a.t >= lo * DAY && now - a.t < hi * DAY);
  const acc = (xs) => (xs.length >= 20 ? xs.filter((a) => a.right).length / xs.length : null);
  const week = Object.entries(byDay).filter(([d]) => d > key(now - 7 * DAY)).reduce((a, [, m]) => a + m, 0);
  const before = Object.entries(byDay).filter(([d]) => d <= key(now - 7 * DAY) && d > key(now - 35 * DAY)).reduce((a, [, m]) => a + m, 0) / 4;
  const late = (t) => { const h = new Date(t).getHours(); return h >= T.recovery.lateHour || h < 4; };
  const lateDays = new Set(past.filter((a) => now - a.t < 7 * DAY && late(a.t)).map((a) => key(a.t - 4 * 36e5)));
  // late last night: answers between 23:00 yesterday and 04:00 today
  const y = new Date(now - DAY); y.setHours(T.recovery.lateHour, 0, 0, 0);
  const lastNight = past.some((a) => a.t >= +y && a.t < +y + 5 * 36e5);
  // days in a row with study, up to today (or yesterday, if today has nothing yet)
  let run = 0; for (let i = byDay[key(now)] ? 0 : 1; i < 60 && byDay[key(now - i * DAY)]; i++) run++;
  // days in a row above the learner's usual day (their own median study day over the 4 weeks before)
  const usualDay = median(Object.entries(byDay).filter(([d]) => d <= key(now - 4 * DAY) && d > key(now - 32 * DAY)).map(([, m]) => m)) ?? dailyMinutes;
  let hard = 0; for (let i = byDay[key(now)] ? 0 : 1; i < 14 && (byDay[key(now - i * DAY)] || 0) > Math.max(usualDay, dailyMinutes) * T.load.aboveUsual; i++) hard++;
  // the same planned session pushed 3+ times: Gradify's own blocks with one title, missed (not done, in the past) in 14 days
  const today = key(now), missed = {};
  for (const b of blocks) if (b.auto && !b.done && (b.cal || "study") === "study" && b.day < today && b.day >= key(now - 14 * DAY)) missed[b.title] = (missed[b.title] || 0) + 1;
  const pushed = Object.entries(missed).filter(([, n]) => n >= T.timeDebt.pushed).sort((a, b) => b[1] - a[1])[0] || null;
  // shrinking sessions: the last 5 at most 60% the length of the 10 before
  const lens = sessions.map((s) => s.n), recentLen = median(lens.slice(-5)), olderLen = lens.length >= 10 ? median(lens.slice(-15, -5)) : null;
  // habits: ticks a day over the last week against the three weeks before
  const done = habits.done || {}, ticks = (lo, hi) => { let n = 0; for (let i = lo; i < hi; i++) n += (done[key(now - i * DAY)] || []).length; return n; };
  const habitWeek = ticks(0, 7) / 7, habitBefore = ticks(7, 28) / 21;
  return {
    sessions, byDay, weekMinutes: week, usualWeekMinutes: before, usualDay,
    accuracyNow: acc(inDays(0, 7)), accuracyBefore: acc(inDays(7, 28)),
    lateNights: lateDays.size, lastNight, run, hard,
    pushed: pushed ? { title: pushed[0], times: pushed[1] } : null,
    shrinking: recentLen != null && olderLen != null && recentLen <= olderLen * T.timeDebt.shrink,
    habitsSlipping: habitBefore >= 1 && habitWeek <= habitBefore * 0.5,
  };
}

// ---------- the offers ----------
// Every offer: { kind, title, line (what the data shows, plainly), ask (always a question), why (the evidence, shown only
// on tap), yes: { label, action, href?, card? }, no: { label } }. action: "pause" | "lighter" | "link".
const offer = (o) => ({ no: { label: "Not really" }, ...o });

/**
 * Load Balance: 3+ active cards and at least two signs of strain (time above the learner's usual, accuracy falling
 * against their own month, habits slipping). Offers to pause the least-used card that isn't the primary, for 2 weeks.
 * Never removes a card and never pauses one without a yes.
 */
export function loadBalance(sig, { active = [], primary = "learn", lastUsed = {}, paused = {}, names = {}, now = Date.now() } = {}) {
  const L = T.load, open = active.filter((id) => !isPaused(paused, id, now));
  if (open.length < L.cards) return null;
  const strains = [
    sig.usualWeekMinutes > 0 && sig.weekMinutes > sig.usualWeekMinutes * L.aboveUsual ? `${sig.weekMinutes} minutes of study this week, against about ${Math.round(sig.usualWeekMinutes)} in a usual week` : null,
    sig.accuracyNow != null && sig.accuracyBefore != null && sig.accuracyBefore - sig.accuracyNow >= L.accuracyDrop ? `accuracy ${pct(sig.accuracyNow)}% this week, against ${pct(sig.accuracyBefore)}% the three weeks before` : null,
    sig.habitsSlipping ? "fewer habit ticks than the three weeks before" : null,
  ].filter(Boolean);
  if (strains.length < L.strains) return null;
  const pick = open.filter((id) => id !== primary && id !== "learn").sort((a, b) => (lastUsed[a] || 0) - (lastUsed[b] || 0))[0];
  if (!pick) return null;
  const name = names[pick] || pick;
  return offer({ kind: "load", title: "Load Balance", card: pick,
    line: `${open.length} cards on the go, and more study time than your usual week.`,
    ask: `Does that feel like a lot right now? You could pause ${name} for ${L.pauseWeeks} weeks: it's the one you've opened least. Nothing in it is lost.`,
    why: `From your own record: ${strains.join("; ")}.`,
    yes: { label: `Pause ${name} for ${L.pauseWeeks} weeks`, action: "pause", card: pick } });
}

/** Time Debt: two or more of late nights, 7+ days without a day off, the same plan pushed 3+ times, shrinking sessions. */
export function timeDebt(sig) {
  const D = T.timeDebt;
  const parts = [
    sig.lateNights >= D.lateNights ? `studying past 11pm on ${sig.lateNights} nights this week` : null,
    sig.run >= D.noRestDays ? `${sig.run} days in a row without a day off` : null,
    sig.pushed ? `“${sig.pushed.title}” planned ${sig.pushed.times} times and not done yet` : null,
    sig.shrinking ? "sessions getting shorter than they were" : null,
  ].filter(Boolean);
  if (parts.length < D.signals) return null;
  return offer({ kind: "debt", title: "Time Debt",
    line: `${parts[0][0].toUpperCase()}${parts[0].slice(1)}, and ${parts.slice(1).join(", and ")}.`,
    ask: `Does it feel like you're borrowing against tomorrow? Today could be a ${T.recovery.lighterMinutes}-minute day.`,
    why: `Each of these counts once: late nights (past 11pm), ${D.noRestDays}+ days without a day off, a plan pushed ${D.pushed}+ times, shorter sessions. Two together make this question.`,
    yes: { label: `Make today ${T.recovery.lighterMinutes} minutes`, action: "lighter" } });
}

/** Recovery Intelligence: 4 days in a row above the learner's usual: a lighter default and a rest option. */
export function hardRun(sig) {
  const R = T.recovery;
  if (sig.hard < R.hardDays) return null;
  return offer({ kind: "hard", title: "Recovery",
    line: `${sig.hard} days in a row above your usual study time.`,
    ask: `Want today to be ${R.lighterMinutes} minutes, then rest? Does that sound right?`,
    why: `Your usual day is about ${Math.round(sig.usualDay)} minutes, from your own last four weeks. Each of the last ${sig.hard} days went over it by a quarter or more.`,
    yes: { label: `${R.lighterMinutes} minutes, then rest`, action: "lighter" } });
}

/** Recovery Loop: after a hard last session, start lighter, from the easiest question. */
export function recoveryLoop(state, last, { now = Date.now() } = {}) {
  if (state !== "struggling" || !last || now - last.end > 36 * 36e5) return null;
  return offer({ kind: "loop", title: "Recovery",
    line: `Your last session was a hard one: ${pct(last.accuracy)}% right.`,
    ask: "Want a lighter plan today, re-teaching first and then the easier questions? Does that sound right?",
    why: `From ${last.n} answers in your last session, against how your own sessions usually go.`,
    yes: { label: "Lighter plan today", action: "lighter" } });
}

/** Adaptive Pace as a prompted replan (§27): "Your accuracy dipped. Want to revisit the basics, or push through?" */
export function paceOffer(band, sessions = [], { basicsHref = "#/revise" } = {}) {
  if (band === "easier") {
    const last = sessions.filter((s) => s.n >= 5).slice(-T.pace.lowSessions);
    return offer({ kind: "pace", title: "Pace",
      line: `Your last ${T.pace.lowSessions} sessions came in under ${pct(T.pace.low)}% (${last.map((s) => `${pct(s.accuracy)}%`).join(" and ")}).`,
      ask: "Want to revisit the basics, or push through?",
      why: `When two sessions in a row land under ${pct(T.pace.low)}%, Gradify asks before changing anything.`,
      yes: { label: "Revisit the basics", action: "link", href: basicsHref }, no: { label: "Push through" } });
  }
  if (band === "harder") return offer({ kind: "pace_up", title: "Pace",
    line: `Your last ${T.pace.highSessions} sessions were all over ${pct(T.pace.high)}%.`,
    ask: "Ready for new material a bit sooner?",
    why: `${T.pace.highSessions} sessions over ${pct(T.pace.high)}% suggest these cards are well learnt. Your word decides.`,
    yes: { label: "Add something new", action: "link", href: "#/new" }, no: { label: "Not yet" } });
  return null;
}

/**
 * The Friction Detector. Blames the design, never the learner.
 *   wrong     one card answered wrong 3+ times in 30 days: the card needs a better explanation or an example
 *   weekday   a habit left on the same weekday in 3 of the last 4 weeks, while it's usually done: move it?
 */
export function friction({ answers = [], cards = [], habits = {}, labels = {}, now = Date.now() } = {}) {
  const F = T.friction, out = [], wrong = new Map();
  for (const a of answers) if (!a.right && a.card != null && now - a.t < 30 * DAY) wrong.set(a.card, (wrong.get(a.card) || 0) + 1);
  const worst = [...wrong].filter(([, n]) => n >= F.wrongTimes).sort((a, b) => b[1] - a[1])[0];
  const card = worst && cards.find((c) => c.id === worst[0] && !c.suspended);
  if (card) out.push(offer({ kind: "wrong", title: "Friction",
    line: `“${String(card.front).slice(0, 90)}” has come back wrong ${worst[1]} times this month.`,
    ask: "That usually means the card needs a better explanation, not more effort. Want to look at it with a fresh example?",
    why: `${worst[1]} wrong answers to this one card in 30 days. Cards that keep missing are rewritten from your same notes.`,
    yes: { label: "Look at the card", action: "link", href: card.document_id ? `#/deck/${card.document_id}` : `#/study/card:${card.id}` } }));
  const done = habits.done || {}, on = Object.keys(labels);
  for (const id of on) {
    for (let wd = 0; wd < 7; wd++) {
      let skipped = 0, other = 0, otherDone = 0;
      for (let w = 0; w < F.ofWeeks; w++) {
        for (let i = 1; i <= 7; i++) {
          const t = now - (w * 7 + i) * DAY, d = key(t), has = (done[d] || []).includes(id);
          if (new Date(t).getDay() === wd) { if (!has) skipped++; } else { other++; if (has) otherDone++; }
        }
      }
      if (skipped >= F.skipWeeks && other && otherDone / other >= 0.6) {
        out.push(offer({ kind: "weekday", title: "Friction",
          line: `“${labels[id]}” mostly happens, except on ${WEEKDAYS[wd]}s.`,
          ask: `Maybe ${WEEKDAYS[wd]} just isn't the day for it. Want to take it off ${WEEKDAYS[wd]}s?`,
          why: `Left on ${skipped} of the last ${F.ofWeeks} ${WEEKDAYS[wd]}s, and done on ${pct(otherDone / other)}% of other days.`,
          yes: { label: "Open the board", action: "link", href: "#/habits" } }));
        return out;
      }
    }
  }
  return out;
}

/**
 * The Unblock Engine: the smallest possible step into something the learner keeps not starting.
 * @param {{ title?: string, kind?: string, href?: string }} item  @returns {{ step, after, href }}
 */
export function unblock(item = {}) {
  const title = item.title || "it";
  if (item.kind === "admin") return { step: `Just open “${title}”. You don't have to finish it.`, after: "You opened it. That counts.", href: item.href || "#/admin" };
  if (item.kind === "lesson" || item.kind === "course") return { step: `Just open ${title}. You don't have to do it.`, after: "You opened it. That counts.", href: item.href || "#/learning" };
  if (item.kind === "write") return { step: "Just write one sentence.", after: "One sentence. That counts.", href: item.href || "#/today" };
  return { step: `Just do the first question${item.title ? ` of ${title}` : ""}.`, after: "One question. That counts.", href: item.href || `#/study/min:${T.state.avoidMinutes}` };
}

/** Avoidance (open, close, reopen) as an Unblock offer: "Just 2 minutes. That's all." */
export function avoidOffer(n, top = null) {
  if (!n) return null;
  const u = unblock(top || {});
  return offer({ kind: "unblock", title: "Just 2 minutes",
    line: `${u.step} ${T.state.avoidMinutes} minutes. That's all.`,
    ask: "Does a tiny start sound better than a whole session right now?",
    why: `Sessions opened and closed today with almost nothing answered: ${n}. Starting is the hard part, so the first step is made as small as it gets.`,
    yes: { label: `${T.state.avoidMinutes} minutes`, action: "link", href: top?.href || `#/study/min:${T.state.avoidMinutes}`, after: u.after }, no: { label: "Not today" } });
}

/**
 * Cross-Card Synthesis (§27, §29): one connection at a time.
 *   late   a session past 11pm last night → today's drill 5 minutes instead of 12 (Wellbeing → Learn)
 *   bill   a bill due in 3 days or less → 2 minutes to pay it before studying (Life Admin → Learn)
 * Never explains how it knows beyond the evidence on tap; never "you need …".
 */
export function crossCard(sig, { admin = [], usual = T.recovery.usualMinutes } = {}) {
  const R = T.recovery;
  if (sig.lastNight) return offer({ kind: "late", title: "Today",
    line: "A late one last night.",
    ask: `Make today's drill ${R.lighterMinutes} minutes instead of ${Math.max(usual, R.lighterMinutes + 1)}? Protect the energy.`,
    why: "Your last answers were after 11pm. Shorter drills the morning after keep the habit without the strain.",
    yes: { label: `${R.lighterMinutes} minutes today`, action: "lighter" } });
  const bill = admin.find((t) => t.type === "bill" && t.days >= 0 && t.days <= 3 && !t.claimedBy);
  if (bill) return offer({ kind: "bill", title: "Life Admin",
    line: `“${String(bill.title).slice(0, 60)}” is due ${bill.when}.`,
    ask: "Quick: 2 minutes to sort it before your study session?",
    why: "A bill due in 3 days or less, from your Life Admin card.",
    yes: { label: "Open it", action: "link", href: "#/admin" }, no: { label: "Later" } });
  return null;
}

// ---------- pausing a card (Load Balance's yes) ----------
export const isPaused = (paused = {}, id, now = Date.now()) => Boolean(paused?.[id] && paused[id] >= key(now));
/** The card pref with one card paused until a day `weeks` from now. Needs the learner's explicit yes. */
export function pauseCard(cards = {}, id, { weeks = T.load.pauseWeeks, now = Date.now() } = {}) {
  return { ...cards, paused: { ...(cards.paused || {}), [id]: key(now + weeks * 7 * DAY) } };
}
export const resumeCard = (cards = {}, id) => { const p = { ...(cards.paused || {}) }; delete p[id]; return { ...cards, paused: p }; };

/**
 * What a yes or no changes, as a patch for profiles.learner. A "no" only remembers the no for a month; it never
 * changes a plan, a card or any minutes. Only "yes" does anything, and only what the offer said.
 */
export function applyOffer(learner = {}, o, answer, { now = Date.now() } = {}) {
  if (!o) return {};
  const rest = (days = T.declineDays) => ({ offers: { ...(learner.offers || {}), [o.kind]: key(now + days * DAY) } });
  const chosen = answer === "alt" ? o.alt : answer === "yes" ? o.yes : null;
  if (!chosen) return rest();
  if (chosen.action === "pause" && chosen.card) return { cards: pauseCard(learner.cards || {}, chosen.card, { now }) };
  if (chosen.action === "lighter") return { lighter: { day: key(now), minutes: T.recovery.lighterMinutes } };
  // Goal Drift's yes: the other card becomes primary; the old one stays in the stack (the learner can switch back)
  if (chosen.action === "primary" && chosen.card) return { cards: { ...(learner.cards || {}), primary: chosen.card }, ...rest() };
  // Forgetting to Remember: "keep it" is an answer too, so it isn't asked again for two months; "let it go" turns it off
  if (chosen.action === "keep") return rest(60);
  if (chosen.action === "habit-off" && chosen.habit) { const h = learner.habits || {}; return { habits: { ...h, off: [...new Set([...(h.off || []), chosen.habit])] }, ...rest(60) }; }
  return {};
}
export const declined = (learner = {}, kind, now = Date.now()) => Boolean(learner.offers?.[kind] && learner.offers[kind] >= key(now));

/**
 * Every offer that applies now, most pressing first, and whether Today should stay quiet (flow: don't interrupt).
 * @param {{ reviews?, ledger?, blocks?, cards?, habits?, habitLabels?, learner?, active?, primary?, lastUsed?, names?,
 *   admin?, top?, basicsHref?, dailyMinutes?, now? }} c
 */
export function offers(c = {}) {
  const now = c.now ?? Date.now(), learner = c.learner || {};
  const answers = answersOf(c.reviews || []), sig = signals({ answers, blocks: c.blocks || [], habits: c.habits || learner.habits || {}, now, dailyMinutes: c.dailyMinutes || 20 });
  const last = sig.sessions.at(-1), state = detectState(answers, { now });
  if (state === "flow" && last && now - last.end < 30 * MIN) return { state, quiet: true, list: [] };
  if (learner.lighter?.day === key(now)) return { state, quiet: false, list: [] };   // already a lighter day: nothing more to ask
  const list = [
    avoidOffer(avoidance(c.ledger || [], { now }), c.top),
    recoveryLoop(state, last, { now }),
    paceOffer(paceBand(sig.sessions), sig.sessions, { basicsHref: c.basicsHref }),
    hardRun(sig),
    timeDebt(sig),
    crossCard(sig, { admin: c.admin || [], usual: Math.max(T.recovery.usualMinutes, c.dailyMinutes || 0) }),
    loadBalance(sig, { active: c.active || [], primary: c.primary, lastUsed: c.lastUsed || {}, paused: learner.cards?.paused || {}, names: c.names || {}, now }),
    whisper({ tasks: c.admin || [], now }),
    ...friction({ answers, cards: c.cards || [], habits: c.habits || learner.habits || {}, labels: c.habitLabels || {}, now }),
    serendipity({ answers, cards: c.cards || [], blocks: c.blocks || [], career: Boolean(c.career), now }),
    goalDrift({ primary: c.primary, active: c.active || [], lastUsed: c.lastUsed || {}, names: c.names || {}, lastAnswer: answers.at(-1)?.t ?? null, now }),
    forgotten({ habits: c.habits || learner.habits || {}, labels: c.habitLabels || {}, now }),
  ].filter(Boolean).filter((o) => !declined(learner, o.kind, now));
  return { state, quiet: false, list, signals: sig };
}
/** The one offer Today shows, or null. One thing at a time. */
export const pick = (r) => (r?.quiet ? null : r?.list?.[0] || null);
