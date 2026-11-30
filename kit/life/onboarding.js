// Gradify Life: becoming your LifeOS, a step at a time (docs/product/LIFEOS.md, "Onboarding").
//
// Seven steps, every one skippable, none asking for 150 trackers: personalise, choose areas, connect (never forced),
// import, a light baseline, the dashboard built from those answers, and an optional first "life reset".
// A learner who skips everything still gets a working LifeOS with Time, Education, Goals and Habits switched on.
// Pure (tests/life.test.mjs).
import { DOMAINS, DOMAIN_IDS } from "./domains.js";

export const STEPS = Object.freeze([
  { id: "you", title: "Personalise your life", sub: "A few basics so plans fit your days. All optional." },
  { id: "areas", title: "What would you like to organise?", sub: "Choose as many as you'd like. You can add or remove anything later." },
  { id: "connect", title: "Connect your existing life", sub: "Bring in what already exists. Nothing is connected unless you choose it." },
  { id: "import", title: "Import", sub: "Tasks, calendars, contacts, bank statements: from files you choose, read on this device." },
  { id: "baseline", title: "Where you are now", sub: "Optional and short. It shapes your first dashboard." },
  { id: "dashboard", title: "Your dashboard", sub: "Built from what you chose. Change any of it whenever you like." },
  { id: "reset", title: "Your first life reset", sub: "An optional guided pass through everything, to find what you've forgotten and make a plan." },
]);
export const BASIC = Object.freeze(["time", "education", "goals", "habits"]);
export const BASELINE = Object.freeze([
  ["goals", "What are your current goals?"],
  ["priorities", "What are your biggest priorities right now?"],
  ["overwhelm", "What is overwhelming you at the moment?"],
  ["improve", "What would you like to improve?"],
  ["commitments", "What commitments already exist? (work, lectures, care, sport)"],
  ["automatic", "What would you like Gradify to handle for you?"],
]);
export const CONNECTIONS = Object.freeze([
  { id: "calendar", label: "Calendar", how: "Add a calendar link (Google, Apple, Outlook) in Smart Plan › Calendars, or import an .ics file", route: "#/plan", live: true },
  { id: "email", label: "Email", how: "Paste or forward a booking, bill or receipt into the Life inbox: Gradify reads it on this device", route: "#/lifeinbox", live: true },
  { id: "health", label: "Health", how: "Import a CSV of sleep or steps (Apple Health, Health Connect, Fitbit exports)", route: "#/lifesetup/import", live: true },
  { id: "banking", label: "Banking", how: "Import a bank statement CSV: spending and subscriptions are found on this device, nothing is sent", route: "#/lifesetup/import", live: true },
  { id: "tasks", label: "Tasks", how: "Import a CSV from Todoist, Things, TickTick or Microsoft To Do", route: "#/lifesetup/import", live: true },
  { id: "contacts", label: "Contacts", how: "Import a .vcf contacts file to bring in people and birthdays", route: "#/lifesetup/import", live: true },
  { id: "wearables", label: "Wearables", how: "Import your watch's export as CSV (sleep, workouts)", route: "#/lifesetup/import", live: true },
]);
export const RESET = Object.freeze([
  ["calendar", "Review your calendar", "Anything in the next two weeks with no time set aside to prepare?"],
  ["tasks", "Review your tasks", "Do, date, delegate or drop each one that's been open over a week"],
  ["finances", "Review your finances", "Bills and renewals in the next month; subscriptions you've stopped using"],
  ["goals", "Review your goals", "Is each one still yours? What's the very next step?"],
  ["home", "Review home", "Repairs, supplies, anything about to run out"],
  ["commitments", "Review upcoming commitments", "Birthdays, appointments, travel"],
  ["forgotten", "What have you forgotten?", "Write down anything on your mind: it goes into the Life inbox"],
  ["plan", "Make the plan", "Gradify puts the most important few into free time this week"],
]);

/** the areas to switch on from what the learner chose, or the basics if they chose none */
export const areasFrom = (chosen = []) => { const ok = chosen.filter((d) => DOMAIN_IDS.includes(d)); return ok.length ? ok : [...BASIC]; };

/**
 * The first dashboard from the answers: which cards lead and which widgets show. A learner who said money is
 * overwhelming gets Finances first; one with lots of commitments gets the free-time finder. Pure.
 */
export function buildDashboard({ areas = BASIC, baseline = {}, connected = [] } = {}) {
  const words = Object.values(baseline).join(" ").toLowerCase();
  const pressing = DOMAINS.filter((d) => areas.includes(d.id) && new RegExp(`\\b(${d.label.split(/[ &]+/).filter((w) => w.length > 3).join("|")}|${d.id})\\b`, "i").test(words)).map((d) => d.id);
  const lead = [...new Set([...pressing, ...areas])];
  const widgets = ["briefing", "next", "radar", "deck"];
  if (/\b(busy|work|shift|lecture|commit|care)\b/.test(words) || connected.includes("calendar")) widgets.push("free");
  if (areas.includes("habits")) widgets.push("habits");
  if (areas.includes("finance")) widgets.push("money");
  if (areas.includes("goals")) widgets.push("goals");
  widgets.push("balance");
  return { order: lead, widgets, density: String(baseline.overwhelm || "").trim() || /\b(overwhelm|too much|stressed|anxious)\b/.test(words) ? "comfortable" : "compact" };
}

/** turn a baseline answer into captured lines for the inbox ("Pass my driving test, save £2k" → two lines) */
export const linesFrom = (text) => String(text || "").split(/\n|;|,(?![^(]*\))| and (?=[a-z])/i).map((s) => s.trim()).filter((s) => s.length > 2).slice(0, 12);
