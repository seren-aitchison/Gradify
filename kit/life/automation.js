// Gradify Life: "When X happens, do Y" (docs/product/LIFEOS.md, "Automation").
//
// A rule is { id, name, on, when: { domain?, type?, days? }, then: { do, title?, domain?, mins? }, enabled }.
// evaluate(rules, records, { now }) finds what each enabled rule would do now, and sorts it by who decides:
//   tier 1  quiet housekeeping, done at once and logged (tag, link, add to the shopping list, a reminder)
//   tier 2  a proposal shown as one card to approve or dismiss (schedule a block, make a task)
//   tier 3  never without an explicit yes: anything that sends a message, moves money or deletes a record
// Nothing a rule does is silent: every action goes in the history with what it changed, so it can be rolled back.
// Rules don't fire twice for the same record and day (the `fired` keys). Pure (tests/life.test.mjs).
import { radar } from "./intel.js";

export const TRIGGERS = Object.freeze({
  added: "A record is added",
  due_soon: "Something is due within N days",
  birthday_soon: "A birthday is within N days",
  trip_soon: "A trip starts within N days",
  low_stock: "A household item runs low",
  renewal_soon: "A subscription renews within N days",
  expiry_soon: "A document expires within N days",
  habit_missed: "A habit is missed for N days",
  low_energy: "You log low energy",
  schedule: "On a schedule (every day or week)",
  overdue: "Something becomes overdue",
});
export const ACTIONS = Object.freeze({
  task: { label: "Create a task", tier: 2 },
  remind: { label: "Remind me", tier: 1 },
  shopping: { label: "Add to the shopping list", tier: 1 },
  tag: { label: "Tag it", tier: 1 },
  schedule: { label: "Find time in the plan", tier: 2 },
  checklist: { label: "Start a checklist", tier: 2 },
  lighten: { label: "Lighten today's plan", tier: 2 },
  review: { label: "Start the weekly review", tier: 1 },
  notify: { label: "Send me a notification", tier: 1 },
  snooze: { label: "Move it to tomorrow", tier: 2 },
  message: { label: "Draft a message", tier: 3 },
  pay: { label: "Pay or move money", tier: 3 },
  delete: { label: "Delete it", tier: 3 },
});
export const tierOf = (action) => ACTIONS[action]?.tier ?? 3;
/** a rule's tier: the highest of its steps (a multi-step rule waits for a yes if any step needs one) */
export const ruleTier = (rule) => Math.max(tierOf(rule.then.do), ...(rule.then.steps || []).map((x) => tierOf(x.do)));

/** rules every new LifeOS starts with, all switched off until the learner turns them on (nothing runs by surprise) */
export const STARTER_RULES = Object.freeze([
  { id: "r-birthday", name: "A week before a birthday, plan a card", on: "birthday_soon", when: { days: 7 }, then: { do: "task", title: "Card or message for {title}", domain: "relationships", mins: 20 }, enabled: false },
  { id: "r-stock", name: "When something runs out, add it to the shopping list", on: "low_stock", when: {}, then: { do: "shopping", title: "{title}", domain: "home" }, enabled: false },
  { id: "r-trip", name: "Two weeks before a trip, start a packing checklist", on: "trip_soon", when: { days: 14 }, then: { do: "checklist", title: "Pack for {title}", domain: "travel", items: ["Passport and documents", "Chargers", "Medication", "Travel insurance", "Currency"] }, enabled: false },
  { id: "r-renew", name: "Before a subscription renews, ask whether to keep it", on: "renewal_soon", when: { days: 5 }, then: { do: "task", title: "Keep or cancel {title}?", domain: "finance", mins: 10 }, enabled: false },
  { id: "r-expiry", name: "Two months before a document expires, start renewing it", on: "expiry_soon", when: { days: 60 }, then: { do: "task", title: "Renew {title}", domain: "admin", mins: 30 }, enabled: false },
  { id: "r-energy", name: "On a low-energy day, suggest a lighter plan", on: "low_energy", when: {}, then: { do: "lighten" }, enabled: false },
  { id: "r-bill", name: "Three days before a bill, find ten minutes to pay it", on: "due_soon", when: { days: 3, type: "bill" }, then: { do: "schedule", mins: 10 }, enabled: false },
  { id: "r-sunday", name: "Every Sunday evening, start the weekly review", on: "schedule", when: { every: "weekly", dow: 0, at: 18 * 60 }, then: { do: "review", title: "Weekly life review" }, enabled: false },
  { id: "r-overdue", name: "When something's overdue, offer to move it to tomorrow and tell me", on: "overdue", when: {}, then: { do: "snooze", steps: [{ do: "snooze" }, { do: "notify", title: "{title} moved to tomorrow" }] }, enabled: false },
]);

/** a rule from any input, checked: unknown triggers or actions are refused (null) */
export function makeRule(input = {}) {
  if (!TRIGGERS[input.on] || !ACTIONS[input.then?.do]) return null;
  return {
    id: String(input.id || `r${Date.now().toString(36)}`),
    name: String(input.name || `${TRIGGERS[input.on]}: ${ACTIONS[input.then.do].label.toLowerCase()}`).slice(0, 120),
    on: input.on,
    when: { days: input.when?.days != null ? Math.max(0, Math.min(365, Number(input.when.days) || 0)) : undefined, domain: input.when?.domain || undefined, type: input.when?.type || undefined,
      every: ["daily", "weekly"].includes(input.when?.every) ? input.when.every : undefined, dow: input.when?.dow != null ? Number(input.when.dow) % 7 : undefined, at: input.when?.at != null ? Math.max(0, Math.min(1439, Number(input.when.at))) : undefined },
    then: { ...input.then, title: input.then.title ? String(input.then.title).slice(0, 120) : undefined, steps: Array.isArray(input.then.steps) ? input.then.steps.filter((x) => ACTIONS[x?.do]).slice(0, 6) : undefined },
    enabled: Boolean(input.enabled),
    since: Number(input.since) || Date.now(), // "a record is added" means added after the rule was made
  };
}

const fill = (s, r) => String(s || "{title}").replace(/\{title\}/g, r?.title || "");
// the local calendar day: a daily rule mustn't fire twice when UTC's date changes mid-evening
const today = (now) => { const d = new Date(now), p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };

/** which occurrence a hit is about, so the next one (next year's birthday, running out again) isn't suppressed */
function occurrence(rule, r, now) {
  switch (rule.on) {
    case "low_energy": case "overdue": return today(now);
    case "due_soon": return String(r.cutoff || r.due || "").slice(0, 10);
    case "renewal_soon": return String(r.renews || "").slice(0, 10);
    case "expiry_soon": return String(r.expires || "").slice(0, 10);
    case "trip_soon": return String(r.start || "").slice(0, 10);
    case "birthday_soon": { if (r.kind === "temporal") return String(r.start || "").slice(0, 10); const b = String(r.birthday || "").match(/(\d{1,2})-(\d{1,2})$/); if (!b) return ""; const y = new Date(now).getFullYear(), d = new Date(y, +b[1] - 1, +b[2]); return String(d < new Date(new Date(now).setHours(0, 0, 0, 0)) ? y + 1 : y); }
    case "low_stock": return String(r.extra?.restockedAt || "");
    case "habit_missed": return String((r.log || []).filter((l) => l.done).map((l) => l.at).sort().at(-1) || "");
    default: return "";
  }
}

/** which records set a rule off now */
export function matches(rule, records, { now = new Date(), energy = null, since = null } = {}) {
  const w = rule.when || {}, live = records.filter((r) => !r.archived && (!w.domain || r.domain === w.domain) && (!w.type || r.type === w.type));
  const rad = radar(live, { now, horizon: Math.max(0, w.days ?? 7) });
  switch (rule.on) {
    case "added": { const from = rule.since ?? since; return from != null ? live.filter((r) => r.created >= from) : []; }
    case "due_soon": return rad.filter((x) => ["due", "bill"].includes(x.kind) && x.days >= 0).map((x) => live.find((r) => r.id === x.id));
    case "birthday_soon": return [...rad.filter((x) => x.kind === "birthday").map((x) => live.find((r) => r.id === x.id)),
      // a birthday captured as an event ("Sue's birthday, Friday"), not only a saved person's birthday
      ...live.filter((r) => r.kind === "temporal" && /\bbirthday\b/i.test(r.title) && r.start && Date.parse(r.start) >= +new Date(now) && (Date.parse(r.start) - +new Date(now)) / 864e5 <= (w.days ?? 7))];
    case "renewal_soon": return rad.filter((x) => x.kind === "renewal" && x.days >= 0).map((x) => live.find((r) => r.id === x.id));
    case "expiry_soon": return rad.filter((x) => x.kind === "expiry").map((x) => live.find((r) => r.id === x.id));
    case "trip_soon": return live.filter((r) => r.type === "trip" && r.start && (Date.parse(r.start) - +new Date(now)) / 864e5 <= (w.days ?? 14) && Date.parse(r.start) >= +new Date(now));
    case "low_stock": return live.filter((r) => r.type === "item" && r.stock != null && r.stock <= (r.extra?.low ?? 1));
    case "habit_missed": {
      const n = w.days ?? 3;
      return live.filter((r) => r.type === "habit" && !(r.log || []).some((l) => l.done && (+new Date(now) - Date.parse(l.at)) / 864e5 < n) && (+new Date(now) - r.created) / 864e5 >= n);
    }
    case "low_energy": return energy != null && energy <= 2 ? [{ id: `energy-${today(now)}`, title: "today" }] : [];
    case "overdue": return live.filter((r) => r.kind === "actionable" && !["done", "skipped"].includes(r.status) && (r.cutoff || r.due) && Date.parse(r.cutoff || r.due) < +new Date(now));
    case "schedule": {
      const d = new Date(now), mins = d.getHours() * 60 + d.getMinutes();
      if (w.every === "weekly" && d.getDay() !== (w.dow ?? 0)) return [];
      if (mins < (w.at ?? 0)) return [];
      return [{ id: `sched-${w.every === "weekly" ? `w${today(now)}` : today(now)}`, title: rule.then.title || "scheduled" }];
    }
    default: return [];
  }
}

/**
 * What every enabled rule would do now, not yet done: [{ key, rule, rec, action, tier, title, summary }].
 * `fired` (a Set of keys) holds what's already been done or dismissed, so nothing repeats. Pure.
 */
export function evaluate(rules, records, { now = new Date(), fired = new Set(), energy = null, since = null } = {}) {
  const out = [];
  for (const rule of rules) {
    if (!rule.enabled) continue;
    for (const rec of matches(rule, records, { now, energy, since })) {
      if (!rec) continue;
      const key = `${rule.id}:${rec.id}:${occurrence(rule, rec, now)}`;
      if (fired.has(key)) continue;
      const tier = ruleTier(rule);
      out.push({ key, rule, rec, action: rule.then.do, tier, title: fill(rule.then.title, rec), summary: `${rule.name}: ${ACTIONS[rule.then.do].label.toLowerCase()}${rule.then.title ? ` “${fill(rule.then.title, rec)}”` : ""}` });
    }
  }
  return out.sort((a, b) => a.tier - b.tier);
}

/**
 * The record changes an action makes, for the repository to save (and log, with who: "rule"). Actions that leave
 * Gradify (message, pay) or destroy data (delete) return { needsConfirm: true } and nothing else: the screen asks
 * first and, for messages and payments, only drafts. Pure.
 */
export function plan(hit, { now = new Date() } = {}) {
  // a multi-step rule: every step's changes, in order (one confirmation covers them all)
  if (hit.rule.then.steps?.length && !hit._step) {
    const parts = hit.rule.then.steps.map((st) => plan({ ...hit, _step: true, action: st.do, rule: { ...hit.rule, then: { ...hit.rule.then, ...st, steps: undefined } }, title: fill(st.title || hit.rule.then.title, hit.rec) }, { now }));
    if (parts.some((x) => x.needsConfirm)) return { needsConfirm: true, parts };
    return { saves: parts.flatMap((x) => x.saves || []), schedule: parts.flatMap((x) => x.schedule || []), lighten: parts.some((x) => x.lighten), notices: parts.flatMap((x) => x.notices || []), review: parts.some((x) => x.review) };
  }
  const t = hit.rule.then, src = hit.rec;
  const base = { domain: t.domain || src.domain || "time", source: "rule", ai: false, links: src.id && !String(src.id).startsWith("energy-") ? [{ to: src.id, rel: "about" }] : [], extra: { rule: hit.rule.id } };
  switch (hit.action) {
    case "task": return { saves: [{ ...base, type: "task", title: hit.title, mins: t.mins || 20, due: src.due || src.start || null }] };
    case "remind": return { saves: [{ ...base, type: "task", title: hit.title || `Reminder: ${src.title}`, mins: 5, due: new Date(+new Date(now) + 36e5).toISOString() }] };
    case "shopping": return { saves: [{ ...base, type: "shopping", domain: "home", title: hit.title || src.title }] };
    case "tag": return { saves: [{ ...src, tags: [...(src.tags || []), t.tag || "auto"] }] };
    case "checklist": return { saves: [{ ...base, type: "task", title: hit.title, mins: 45, due: src.start || null, extra: { ...base.extra, checklist: (t.items || []).map((x) => ({ text: x, done: false })) } }] };
    case "schedule": return { schedule: [src] };
    case "lighten": return { lighten: true };
    case "review": return { review: true, notices: [{ key: `life-review-${today(now)}`, title: "Time for your weekly review", body: "About ten minutes.", href: "app.html#/lifereview" }] };
    case "notify": return { notices: [{ key: `life-rule-${hit.key}`, title: hit.title || src.title, href: src.id ? `app.html#/life/r/${src.id}` : "app.html#/life" }] };
    case "snooze": { const d = new Date(now); d.setDate(d.getDate() + 1); d.setHours(9, 0, 0, 0); return { saves: [{ ...src, due: d.toISOString(), cutoff: src.cutoff ? d.toISOString() : null }] }; }
    default: return { needsConfirm: true };
  }
}

/**
 * A rule from a sentence ("when a birthday is 7 days away, create a task to buy a card for {title}", "every Sunday at
 * 6pm start my weekly review", "when something runs out add it to the shopping list"). Null if it can't tell. Pure.
 */
export function ruleFromText(text) {
  const s = String(text || "").toLowerCase(), days = Number((s.match(/(\d+)\s*days?/) || [])[1]);
  const on = /birthday/.test(s) ? "birthday_soon" : /trip|holiday|travel/.test(s) ? "trip_soon" : /run(s)? (out|low)|low stock|runs out/.test(s) ? "low_stock"
    : /renew|subscription/.test(s) ? "renewal_soon" : /expir|passport|licen[cs]e/.test(s) ? "expiry_soon" : /overdue|late/.test(s) ? "overdue" : /missed?|skip/.test(s) && /habit/.test(s) ? "habit_missed"
    : /low energy|tired|drained/.test(s) ? "low_energy" : /every (day|morning|evening|night|week|sunday|monday|tuesday|wednesday|thursday|friday|saturday)/.test(s) ? "schedule" : /due|deadline|bill/.test(s) ? "due_soon" : /add(ed)?|new|capture/.test(s) ? "added" : null;
  const act = /shopping/.test(s) ? "shopping" : /review/.test(s) ? "review" : /schedul|find time|plan it|block/.test(s) ? "schedule" : /checklist|packing|pack/.test(s) ? "checklist" : /lighten|lighter/.test(s) ? "lighten"
    : /remind|notif|tell me|let me know/.test(s) ? "notify" : /tomorrow|snooze|postpone/.test(s) ? "snooze" : /email|message|text/.test(s) ? "message" : /pay|transfer/.test(s) ? "pay" : /delete|remove/.test(s) ? "delete" : /tag/.test(s) ? "tag" : /task|todo|to-do|create|make/.test(s) ? "task" : null;
  if (!on || !act) return null;
  const DOW = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  const dow = DOW.findIndex((d) => s.includes(d)), tm = s.match(/(\d{1,2})(?::(\d{2}))?\s?(am|pm)/);
  const at = tm ? ((Number(tm[1]) % 12) + (tm[3] === "pm" ? 12 : 0)) * 60 + Number(tm[2] || 0) : /morning/.test(s) ? 8 * 60 : /evening|night/.test(s) ? 19 * 60 : undefined;
  const title = (String(text).match(/(?:to|task)\s+(?:to\s+)?(.+)$/i)?.[1] || "").replace(/\.$/, "") || undefined;
  return makeRule({ name: String(text).slice(0, 120), on, when: { days: Number.isFinite(days) && days ? days : undefined, every: on === "schedule" ? (dow >= 0 || /week/.test(s) ? "weekly" : "daily") : undefined, dow: dow >= 0 ? dow : undefined, at }, then: { do: act, title: act === "task" || act === "notify" || act === "checklist" ? title : undefined }, enabled: true });
}
