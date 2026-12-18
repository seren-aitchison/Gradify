// Gradify notifications: which nudges are worth sending, and when. One set of rules for the browser (reminders while
// Gradify is open, and the settings preview) and the push-send Edge Function (push to the phone, Mac or iPad), so
// they always agree. `npm run sync` copies this file to supabase/functions/_shared/nudges.js; it imports nothing.
//
// Principles (minutes of the strategy session, §17): one a day at most, and the notification *is* the routine ("Your
// 10-minute biology review is ready"), never a nag. Never loss-framed, never social obligation, never comparison, and
// ignoring one costs nothing. Never in quiet hours, on a day the learner chose to rest, or in Quiet Mode. Every nudge
// opens the exact screen it's about.
//
// The Morning Door (kind "digest", kept for saved settings) fires just before the learner usually starts: the time they
// set (told) wins; otherwise 5 minutes before the time they usually start, learned from their activity (noticed);
// otherwise the hour in their settings. Its words follow their state: away, near an exam, working, or nothing urgent
// (when the app suggests a day off).
export const KINDS = {
  digest: { label: "Morning Door", what: "One message a day, just before you usually start: today's one thing, or a day off when nothing's urgent." },
  fading: { label: "About to forget", what: "When a topic you'd learned is about to slip below 70% recall." },
  deadline: { label: "Deadlines", what: "The day before an exam or deadline." },
  session: { label: "Session starting", what: "A few minutes before a planned study session (while Gradify is open, or installed)." },
  classes: { label: "My classes", what: "One message on a weekday, only if something is waiting: answers to mark, student questions, or work due soon." },
  admin: { label: "Life Admin", what: "One of your Life Admin tasks, a few days before it's due, at a time you're usually around." },
};
// doorMinute: a time the learner chose (minutes since midnight), or null to learn it. restDay / quietDay: a day (YYYY-MM-DD)
// they chose "rest today" or turned on Quiet Mode: nothing at all is sent that day.
export const DEFAULT_PREFS = { on: false, digestHour: 8, doorMinute: null, quietFrom: 21 * 60 + 30, quietTo: 8 * 60, cap: 1, restDay: null, quietDay: null, fallowUntil: null, alter: null, kinds: { digest: true, fading: true, deadline: true, session: true, admin: true, classes: true } };
// one a day, whatever an older setting said
export const prefsOf = (p) => ({ ...DEFAULT_PREFS, ...(p || {}), cap: 1, kinds: { ...DEFAULT_PREFS.kinds, ...(p?.kinds || {}) } });

// minutes since midnight in the learner's own time zone (the server runs in UTC)
export function localClock(now, tz) {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz || "Europe/London", hour: "2-digit", minute: "2-digit", year: "numeric", month: "2-digit", day: "2-digit", hourCycle: "h23" }).formatToParts(new Date(now));
    const g = (t) => parts.find((p) => p.type === t)?.value;
    return { minute: Number(g("hour")) * 60 + Number(g("minute")), day: `${g("year")}-${g("month")}-${g("day")}` };
  } catch { const d = new Date(now); return { minute: d.getHours() * 60 + d.getMinutes(), day: d.toISOString().slice(0, 10) }; }
}
/** The minute the Morning Door opens: the learner's own time, else 5 minutes before their usual start, else their hour. */
export function doorMinute(p, usualMinute = null) {
  if (Number.isFinite(p.doorMinute)) return p.doorMinute;
  if (Number.isFinite(usualMinute)) return Math.max(6 * 60, Math.floor((usualMinute - 5) / 5) * 5);
  return p.digestHour * 60;
}

/**
 * The Morning Door's words, from the learner's state. Four states, in this order: away (3+ days), near an exam
 * (within 3 weeks), something to do, nothing urgent. `minutes` is today's drill length (shorter while re-entering).
 * @returns {{ state: "away"|"near"|"ready"|"stable", title: string, body: string, url: string }}
 */
export function morningDoor(s) {
  const mins = s.minutes || s.top?.mins || 10, what = s.top?.title || s.fading?.[0]?.name || null;
  const work = Boolean(s.dueCards || s.todayBlocks?.length || s.top);
  if ((s.awayDays || 0) >= 3) return { state: "away", title: "Welcome back. Your progress is still here.", body: "Want a 5-minute warm-up?", url: "app.html#/today?n=door" };
  if (s.examIn >= 1 && s.examIn <= 21) return { state: "near", title: `Exam in ${s.examIn} ${s.examIn === 1 ? "day" : "days"}.`, body: `Here's today's ${mins}-minute focus${what ? `: ${what}` : ""}.`, url: "app.html#/today?n=door" };
  if (work && s.monday) return { state: "ready", title: `Easy start to the week: your ${mins}-minute ${what ? `${what} ` : ""}review is ready, whenever suits.`, body: "One thing is enough for a Monday.", url: "app.html#/today?n=door" };
  if (work) return { state: "ready", title: `Your ${mins}-minute ${what ? `${what} ` : ""}review is ready.`, body: [s.dueCards ? `${s.dueCards} ${s.dueCards === 1 ? "card" : "cards"} due` : null, s.todayBlocks?.length ? `${s.todayBlocks.length} planned ${s.todayBlocks.length === 1 ? "session" : "sessions"}` : null].filter(Boolean).join(" · ") || "One tap to start.", url: "app.html#/today?n=door" };
  return { state: "stable", title: "Nothing urgent today.", body: "Want to explore something new, or take the day off?", url: "app.html#/today?n=door" };
}

/**
 * The Opportunity Window for one Life Admin task (minutes §29: "bill due Wednesday → reminder Sunday 6pm"): when the
 * learner is likely to act, not at the deadline. A task with a planned slot is reminded at the slot. Otherwise a bill,
 * or anything over half an hour, a few days ahead; anything else the day before; at the learner's usual evening time
 * (25 past, not on the hour), else 5:55pm. Never in the past: an overdue task is reminded today.
 * @param {{ due?: string, mins?: number, type?: string, slot?: { day: string, start_min: number } }} t
 * @returns {{ day: string, minute: number }|null}
 */
export function adminRemind(t, { today, evening = null } = {}) {
  if (!t || !today) return null;
  if (t.slot?.day && Number.isFinite(t.slot.start_min) && t.slot.day >= today) return { day: t.slot.day, minute: Math.max(0, t.slot.start_min - 10) };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t.due || "")) return null;
  const lead = t.type === "bill" || Number(t.mins) >= 30 ? 3 : 1;
  const d = new Date(`${t.due}T12:00:00Z`); d.setUTCDate(d.getUTCDate() - lead);
  const day = d.toISOString().slice(0, 10) < today ? today : d.toISOString().slice(0, 10);
  return { day, minute: Number.isFinite(evening) ? evening : 17 * 60 + 55 };
}

export const inQuiet = (minute, p) => (p.quietFrom > p.quietTo ? minute >= p.quietFrom || minute < p.quietTo : minute >= p.quietFrom && minute < p.quietTo);

/**
 * @param {{ dueCards: number, top?: {title, mins, href}|null, todayBlocks?: {title, start_min}[], fading?: {name, key}[],
 *           deadlinesTomorrow?: {title}[], studiedToday?: boolean, days14?: number, awayDays?: number|null, usualMinute?: number|null,
 *           examIn?: number|null, minutes?: number, nextSession?: {title, start_min}|null }} s
 * @param {{ now: number, tz: string, prefs: object, sent?: {day: string, kinds: string[]} }} o
 * @returns {{ kind, title, body, url, tag }[]} at most what the cap still allows, best first
 */
export function decideNudges(s, { now = Date.now(), tz = "Europe/London", prefs, sent = null } = {}) {
  const p = prefsOf(prefs);
  if (!p.on) return [];
  const { minute, day } = localClock(now, tz);
  // a Fallow after a Season (kit/wallet/seasons.js) pauses the daily loop until the day it ends
  if (inQuiet(minute, p) || p.restDay === day || p.quietDay === day || (p.fallowUntil && day < p.fallowUntil)) return [];
  const already = sent && sent.day === day ? sent.kinds : [];
  const left = Math.max(0, p.cap - already.length);
  if (!left) return [];
  const out = [];
  const want = (k) => p.kinds[k] && !already.includes(k);
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

  if (want("session") && s.nextSession && s.nextSession.start_min - minute >= 0 && s.nextSession.start_min - minute <= 10)
    out.push({ kind: "session", title: `${s.nextSession.title} at ${hhmm(s.nextSession.start_min)}`, body: "Your planned session starts soon. Tap to start it.", url: "app.html#/today?n=session", tag: "session" });
  if (want("deadline") && s.deadlinesTomorrow?.length && minute >= 9 * 60)
    out.push({ kind: "deadline", title: `Tomorrow: ${s.deadlinesTomorrow[0].title}`, body: s.deadlinesTomorrow.length > 1 ? `And ${s.deadlinesTomorrow.length - 1} more. Your plan has time set aside.` : "Your plan has time set aside today. Tap to see it.", url: "app.html#/plan?n=deadline", tag: "deadline" });
  const door = doorMinute(p, s.usualMinute);
  if (want("digest") && minute >= door && minute < door + 120) {
    // an Alter Ego day (the Wellbeing card): the softer line the learner chose, and nothing else asked of them
    const monday = new Date(`${day}T12:00:00Z`).getUTCDay() === 1 && minute < 12 * 60;
    const d = p.alter?.day === day && p.alter.line ? { state: "alter", title: String(p.alter.line).slice(0, 90), body: "You don't have to be your best self today. Just be here.", url: "app.html#/today?n=door" } : morningDoor({ ...s, monday });
    out.unshift({ kind: "digest", state: d.state, title: d.title, body: d.body, url: `${d.url}&state=${d.state}`, tag: "digest" });
  }
  if (want("fading") && s.fading?.length && minute >= 12 * 60)
    out.push({ kind: "fading", title: `${s.fading[0].name} is slipping`, body: `${s.fading.length > 1 ? `And ${s.fading.length - 1} more topics. ` : ""}A 3-minute review now saves relearning it later.`, url: `app.html#/study/t:${encodeURIComponent(s.fading[0].key || "")}?n=fading`, tag: "fading" });
  // the Opportunity Window: a Life Admin task at the time adminRemind chose (kept out of quiet hours like everything)
  const task = want("admin") ? (s.admin || []).find((t) => t.remind && t.remind.day === day && minute >= t.remind.minute && minute < t.remind.minute + 120) : null;
  if (task) out.push({ kind: "admin", title: `${task.title}: about ${task.mins} ${task.mins === 1 ? "minute" : "minutes"}`.slice(0, 120),
    body: task.when ? `Due ${task.when}. A good moment to get it out of the way.` : "A good moment to get it out of the way.", url: "app.html#/admin?n=admin", tag: "admin" });
  // there is no "keep your streak" nudge: a notification is never loss-framed, and ignoring one costs nothing (minutes §17)
  return out.slice(0, left);
}

/** The summary decideNudges needs, from plain database rows (used by the push-send function). */
export function summaryFromRows({ cards = [], blocks = [], activity = [], admin = null, now = Date.now(), tz = "Europe/London" } = {}) {
  const { day, minute } = localClock(now, tz);
  const tomorrow = localClock(now + 864e5, tz).day;
  const live = cards.filter((c) => !c.suspended);
  const dueCards = live.filter((c) => Date.parse(c.due_at) <= now).length;
  // learned cards (two good answers or more) that fall due within a day: the topics about to slip
  const slipping = new Map();
  for (const c of live) if (c.reps >= 2 && ["good", "easy"].includes(c.last_rating) && Date.parse(c.due_at) <= now + 864e5) { const k = `${c.document_id}|${c.topic || "Cards"}`; slipping.set(k, { key: k, name: c.topic || "Cards", n: (slipping.get(k)?.n || 0) + 1 }); }
  const todayBlocks = blocks.filter((b) => b.day === day && !b.done && (b.cal || "study") === "study");
  const next = todayBlocks.filter((b) => b.start_min >= minute).sort((a, b) => a.start_min - b.start_min)[0] || null;
  const days = new Set(activity.map((a) => localClock(Date.parse(a.at), tz).day));
  // momentum (days in the last 14), days since the last one, and the minute they usually start (3+ days to go on)
  let days14 = 0; for (let k = 0; k < 14; k++) if (days.has(localClock(now - k * 864e5, tz).day)) days14++;
  const sorted = [...days].sort(), last = sorted.at(-1);
  const awayDays = last ? Math.round((Date.parse(`${day}T12:00:00Z`) - Date.parse(`${last}T12:00:00Z`)) / 864e5) : null;
  const firsts = new Map();
  for (const a of activity) { const c = localClock(Date.parse(a.at), tz); if (Date.parse(a.at) >= now - 21 * 864e5 && (!firsts.has(c.day) || c.minute < firsts.get(c.day))) firsts.set(c.day, c.minute); }
  const mins = [...firsts.values()].sort((a, b) => a - b);
  const usualMinute = mins.length >= 3 ? mins[Math.floor(mins.length / 2)] : null;
  const exams = blocks.filter((b) => ["exam", "ext-exam"].includes(b.cal) && b.day >= day).map((b) => Math.round((Date.parse(`${b.day}T12:00:00Z`) - Date.parse(`${day}T12:00:00Z`)) / 864e5)).sort((a, b) => a - b);
  // the learner's usual evening start (16:00–20:59, the middle of their days that had one), for Life Admin reminders
  const evening = adminEvening(activity, { now, tz });
  return { admin: adminTasks(admin, { today: day, evening }), dueCards, todayBlocks, nextSession: next, fading: [...slipping.values()].sort((a, b) => b.n - a.n), studiedToday: days.has(day), days14, awayDays, usualMinute, examIn: exams[0] ?? null,
    deadlinesTomorrow: blocks.filter((b) => b.day === tomorrow && ["exam", "deadline", "ext-exam", "ext-deadline"].includes(b.cal)), top: null };
}

/** The minute of the learner's usual evening activity (25 past the hour), from activity rows, or null. */
export function adminEvening(activity = [], { now = Date.now(), tz = "Europe/London" } = {}) {
  const hours = activity.filter((a) => Date.parse(a.at) >= now - 42 * 864e5).map((a) => Math.floor(localClock(Date.parse(a.at), tz).minute / 60)).filter((h) => h >= 16 && h <= 20);
  if (hours.length < 5) return null;
  const counts = {}; for (const h of hours) counts[h] = (counts[h] || 0) + 1;
  const h = Number(Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0] - b[0])[0][0]);
  return h * 60 + 25;
}

/** Life Admin tasks (profiles.learner.admin) with their reminder times, open ones only, soonest first. */
export function adminTasks(admin, { today, evening = null } = {}) {
  const day = (d) => Math.round((Date.parse(`${d}T12:00:00Z`) - Date.parse(`${today}T12:00:00Z`)) / 864e5);
  return (admin?.tasks || []).filter((t) => t && !t.done && t.due && day(t.due) <= 30).map((t) => {
    const n = day(t.due);
    return { title: String(t.title || "A Life Admin task").slice(0, 80), mins: Number(t.mins) || 10, remind: adminRemind(t, { today, evening }),
      when: n < 0 ? null : n === 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days` };
  }).filter((t) => t.remind).sort((a, b) => a.remind.day.localeCompare(b.remind.day));
}
