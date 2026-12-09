// The card registry (docs/STRATEGY-BUILD-PLAN.md §3a; strategy minutes §9 and §23). One manifest per card; the Primary
// Card Stack, the card selector and later the Studio are thin views over this list. Pure: no DOM, no storage.
// Modular in the backend, sequential in the frontend: cards are earned one at a time, and a card's own code lives in
// kit/cards/<id>/ and never imports another card's folder (tests/cards.test.mjs checks), so a fitness change ships
// without touching learn/. Cards share only kit/cards/shared/ and the evidence ledger.
//   status        active | available | locked | coming_soon (and hidden: an institution card nobody assigned)
//   trigger       what earns it: { kind: "always" } | { kind: "sessions", count } | { kind: "load", signal } (study load,
//                 never a diagnosis) | { kind: "assigned" } | { kind: "none" }. A card with something in it already
//                 (a Life Admin task) is active.
//   requires      cards that must be active first
//   tag           a small label on the card ("Work": an institution card, a guest in the wallet, kit/institutions/)
//   prompt        the one-line contextual offer when it's earned (state 3 of the selector)
//   a { kind: "record", signal } trigger is earned by something in the learner's own record (ctx.record[signal]): Career
//   waits for qualification data to exist (minutes §10)

import { CAREER_LIVE } from "./career/flags.js";
import { careerPrompt } from "./career/index.js";

export const CARDS = [
  { id: "learn", name: "Learn", icon: "book", colour: "#6c5ce7", status: "active", trigger: { kind: "always" }, requires: [],
    evidence: ["pack_completed", "drill_completed", "lesson_completed"], shareable: true, owner: "self",
    widgets: ["today_drill", "accuracy_spark", "exam_countdown"], module: () => import("./learn/index.js") },
  { id: "qualifications", name: "Qualifications", icon: "badge", colour: "#0ea5e9", status: "available", trigger: { kind: "sessions", count: 5 }, requires: ["learn"],
    evidence: ["qualification_added"], shareable: true, owner: "self", widgets: ["next_deadline"], module: () => import("./qualifications/index.js"),
    prompt: (c) => (c.course ? `You're revising for ${c.course}. Want to keep your qualifications and deadlines together too?` : "Want to keep your qualifications and deadlines in one place?") },
  { id: "habits", name: "Habits", icon: "check", colour: "#10b981", status: "available", trigger: { kind: "sessions", count: 5 }, requires: ["learn"],
    evidence: ["habit_done"], shareable: false, owner: "self", widgets: ["habit_grid"], module: () => import("./habits/index.js"),
    prompt: () => "Five sessions in. Want to track the small habits around them too?" },
  // Career is built but off (kit/cards/career/flags.js CAREER_LIVE): it stays "coming soon" until the owner switches it on.
  { id: "career", name: "Career", icon: "briefcase", colour: "#f59e0b", status: CAREER_LIVE ? "available" : "coming_soon", trigger: { kind: "record", signal: "qualifications" }, requires: ["learn"],
    evidence: ["qualification_added", "pack_completed", "drill_completed"], shareable: true, owner: "self", widgets: ["next_step"], module: () => import("./career/index.js"),
    prompt: careerPrompt },
  { id: "fitness", name: "Fitness", icon: "dumbbell", colour: "#ef4444", status: "available", trigger: { kind: "load", signal: "fitness" }, requires: ["learn"],
    evidence: ["habit_done"], shareable: false, owner: "self", widgets: ["recovery_trend"], module: () => import("./fitness/index.js"),
    prompt: () => "Long study days and an exam coming up. Want a card that tells you when a 10-minute walk would help more than another hour?" },
  { id: "wellbeing", name: "Wellbeing", icon: "sun", colour: "#a78bfa", status: "available", trigger: { kind: "load", signal: "wellbeing" }, requires: ["learn"],
    evidence: [], shareable: false, owner: "self", widgets: ["weather"], module: () => import("./wellbeing/index.js"),
    prompt: () => "You've been going hard lately. Want a quieter card for how your head's doing? One word a day, no forms." },
  { id: "life_admin", name: "Life Admin", icon: "checklist", colour: "#14b8a6", status: "available", trigger: { kind: "sessions", count: 5 }, requires: ["learn"],
    evidence: ["habit_done"], shareable: true, owner: "self", widgets: ["tasks_due"], module: () => import("./life_admin/index.js"),
    prompt: () => "Got life admin piling up? Type one thing and Gradify fills in the rest." },
  { id: "compliance", name: "Work training", icon: "shield", colour: "#64748b", status: "locked", trigger: { kind: "assigned" }, requires: [], evidence: ["lesson_completed"], shareable: false, owner: "institution", widgets: ["next_due"],
    tag: "Work", module: () => import("./compliance/index.js") },
];
export const cardById = (id) => CARDS.find((c) => c.id === id) || null;

/**
 * Each card's status for this learner.
 * @param {{ sessions?: number, added?: string[], assigned?: string[], load?: { fitness?: boolean, wellbeing?: boolean }, using?: string[], record?: { qualifications?: boolean } }} ctx
 * @returns {{ id, name, icon, colour, status: "active"|"available"|"locked"|"coming_soon"|"hidden", prompt?: string }[]}
 */
export function cardStates(ctx = {}, cards = CARDS) {
  const sessions = ctx.sessions || 0, added = new Set([...(ctx.added || []), ...(ctx.using || [])]), assigned = new Set(ctx.assigned || []), load = ctx.load || {};
  const out = new Map();
  for (const c of cards) {
    let status;
    if (c.status === "coming_soon") status = "coming_soon";
    else if (c.trigger.kind === "assigned") status = assigned.has(c.id) ? "active" : "hidden";
    else if (c.trigger.kind === "always") status = "active";
    else {
      const earned = c.trigger.kind === "sessions" ? sessions >= c.trigger.count : c.trigger.kind === "load" ? Boolean(load[c.trigger.signal]) : c.trigger.kind === "record" ? Boolean(ctx.record?.[c.trigger.signal]) : false;
      const met = (earned || (ctx.using || []).includes(c.id)) && c.requires.every((r) => out.get(r)?.status === "active");
      status = !met ? "locked" : added.has(c.id) ? "active" : "available";
    }
    out.set(c.id, { id: c.id, name: c.name, icon: c.icon, colour: c.colour, status, ...(c.tag ? { tag: c.tag } : {}), ...(status === "available" && c.prompt ? { prompt: c.prompt(ctx) } : {}) });
  }
  return [...out.values()];
}

/**
 * The card selector's state (strategy minutes §23): 1 hidden for the first sessions; 2 one card (from session 3);
 * 3 a second card earned (a small dot, never a number, and its one-line prompt); 4 three or more cards.
 * A badge only when something is time-sensitive and card-specific ("UCAS deadline in 3 days"), never a count.
 */
export function selectorState(states, { sessions = 0, deadline = null } = {}) {
  const active = states.filter((s) => s.status === "active"), available = states.filter((s) => s.status === "available");
  if (sessions < 3) return { state: 1, show: false };
  const badge = deadline && deadline.days >= 0 && deadline.days <= 3 ? `${deadline.title} ${deadline.days === 0 ? "today" : deadline.days === 1 ? "tomorrow" : `in ${deadline.days} days`}` : null;
  if (active.length >= 3) return { state: 4, show: true, dot: available.length > 0, badge, icon: active[0].icon };
  if (available.length) return { state: 3, show: true, dot: true, badge, icon: active[0]?.icon || "book", offer: available[0] };
  return { state: 2, show: true, dot: false, badge, icon: active[0]?.icon || "book", note: "More coming as you progress." };
}

/** The primary card: the learner's choice, else the current Season's, else Learn. Only an active card can be primary. */
export function primaryOf(states, { chosen = null, season = null } = {}) {
  const ok = (id) => states.some((s) => s.id === id && s.status === "active");
  return ok(chosen) ? chosen : ok(season) ? season : "learn";
}

/**
 * The stack under the primary card (strategy minutes §23): primary, then cards with an upcoming deadline, then recent
 * activity, then untouched (greyed, receding). Available, coming-soon and locked cards come last, in that order.
 * @param {{ primary: string, deadlines?: Record<string, number>, lastUsed?: Record<string, number> }} o
 */
export function stackOrder(states, { primary = "learn", deadlines = {}, lastUsed = {} } = {}) {
  const rank = { active: 0, paused: 0.5, available: 1, coming_soon: 2, locked: 3 };
  return states.filter((s) => s.status !== "hidden").map((s) => ({ ...s, primary: s.id === primary, untouched: s.status === "active" && s.id !== primary && !lastUsed[s.id] && deadlines[s.id] == null }))
    .sort((a, b) => (b.primary - a.primary) || (rank[a.status] - rank[b.status])
      || ((a.untouched - b.untouched))
      || ((deadlines[a.id] ?? Infinity) - (deadlines[b.id] ?? Infinity))
      || ((lastUsed[b.id] || 0) - (lastUsed[a.id] || 0)));
}
