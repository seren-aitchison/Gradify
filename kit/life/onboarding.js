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

// ---------- from the baseline answers to a working setup ----------
const RULE_WORDS = [["r-birthday", /\b(birthday|card|gift)s?\b/i], ["r-stock", /\b(shopping|groceries|run(ning)? out|stock|supplies)\b/i], ["r-trip", /\b(trip|travel|pack(ing)?|holiday)s?\b/i],
  ["r-renew", /\b(subscriptions?|renewals?)\b/i], ["r-expiry", /\b(passport|licen[cs]e|expir\w*|documents?)\b/i], ["r-energy", /\b(energy|tired|burn ?out|rest)\b/i],
  ["r-bill", /\b(bills?|rent|pay(ments?)?)\b/i], ["r-sunday", /\b(review|plan(ning)? (my|the) week|weekly)\b/i], ["r-overdue", /\b(overdue|late|forget\w*|reschedul\w*)\b/i]];
/** "What would you like Gradify to handle?" → the starter rules to switch on */
export const rulesFrom = (text = "") => RULE_WORDS.filter(([, re]) => re.test(text)).map(([id]) => id);

/** the dashboard step's widgets → a widget-registry layout (kit/life/widgets.js) */
export function layoutFrom(dash) {
  const want = new Set(["today", ...(dash?.widgets || []).map((w) => (w === "free" ? "plan" : w)), "pulse", "proposals", "ask"]);
  const order = ["today", "briefing", "next", "nextup", "plan", "radar", "pulse", "proposals", "money", "goals", "habits", "trip", "ask", "balance", "scorecard", "inbox", "deck"];
  return order.map((id) => ({ id, size: "standard", hidden: !(want.has(id) || id === "nextup" || id === "trip" || id === "deck"), collapsed: false, pinned: false }));
}

const DOW = { mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6, sun: 0 };
/** "lectures Mon–Fri 9–5; football Wed 6pm; care for mum Sat" → weekly events, one per line or clause */
export function commitmentsFrom(text = "", { now = new Date() } = {}) {
  const out = [];
  for (const raw of String(text).split(/[\n;,]+/).map((x) => x.trim()).filter(Boolean)) {
    const s = raw.toLowerCase();
    // whole weekday names or abbreviations only: "Monthly" isn't Monday
    const range = s.match(/\b(mon(?:day)?|tue(?:s|sday)?|wed(?:nesday)?|thu(?:r|rs|rsday)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)\s*(?:-|–|to)\s*(mon(?:day)?|tue(?:s|sday)?|wed(?:nesday)?|thu(?:r|rs|rsday)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)\b/);
    let days = [];
    if (range) { let d = DOW[range[1].slice(0, 3)]; for (let k = 0; k < 7; k++) { days.push(d); if (d === DOW[range[2].slice(0, 3)]) break; d = (d + 1) % 7; } }
    else if (/\bweekdays?\b/.test(s)) days = [1, 2, 3, 4, 5];
    else if (/\bweekends?\b/.test(s)) days = [6, 0];
    else days = [...s.matchAll(/\b(mon(?:day)?|tue(?:s|sday)?|wed(?:nesday)?|thu(?:r|rs|rsday)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)\b/g)].map((m) => DOW[m[1].slice(0, 3)]);
    const t = s.match(/\b(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?\s*(?:-|–|to|until)\s*(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?/) || s.match(/\b(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)\b/);
    // 24-hour times stay as they are (14:00–17:00); am/pm, and "9-5" shorthand (an end before 8 is the afternoon), convert
    const toMin = (h, m, ap, ref) => { const n = Number(h); let x; if (ap) x = (n % 12) + (ap === "pm" ? 12 : 0); else if (n >= 13 || m) x = n; else x = ref != null && n < 8 ? n + 12 : n; return Math.min(23, x) * 60 + Number(m || 0); };
    // "9-5pm": the end's pm doesn't make the start 9pm; a start given no am/pm takes the end's only if it then comes first
    const endM = t && t[4] ? toMin(t[4], t[5], t[6], 1) : null;
    let start = t ? toMin(t[1], t[2], t[3] || (t[4] ? null : t[6]), 1) : null;
    if (t && t[4] && !t[3] && t[6]) { const same = toMin(t[1], t[2], t[6], 1), am = toMin(t[1], t[2], "am", 1); start = same < endM ? same : am; }
    const end = t && t[4] ? endM : start != null ? start + 60 : null;
    const title = raw.replace(/\b(mon(?:day)?|tue(?:s|sday)?|wed(?:nesday)?|thu(?:r|rs|rsday)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)\b|\bweekdays?\b|\bweekends?\b|\d{1,2}([:.]\d{2})?\s*(am|pm)?|[-–]|\bto\b|\buntil\b|\bon\b|\bevery\b|\bat\b|\bfrom\b/gi, " ").replace(/\s+/g, " ").trim();
    if (!title || !days.length) continue;
    for (const d of [...new Set(days)]) {
      const day = new Date(now); day.setHours(0, 0, 0, 0); day.setDate(day.getDate() + ((d - day.getDay() + 7) % 7));
      const st = new Date(day); if (start != null) st.setMinutes(start);
      out.push({ type: "event", domain: /lecture|class|seminar|uni|study/i.test(title) ? "education" : /work|shift|job/i.test(title) ? "career" : /care|mum|dad|family|kids?/i.test(title) ? "relationships" : /gym|football|run|sport|swim|training/i.test(title) ? "health" : "time",
        title: title.replace(/^\w/, (c) => c.toUpperCase()), start: start != null ? st.toISOString() : null, mins: start != null ? end - start : null, recur: "weekly", source: "setup", status: "todo" });
    }
  }
  return out;
}
