// The Life Admin card (strategy minutes §13 and §28; docs/STRATEGY-BUILD-PLAN.md batch 6). Pure: no DOM, no storage.
//   inferTask(title)   "the title is the form": type, date, time, duration, cost and a prep action from the title alone,
//                      by rules (predictable, offline). Every field is editable and none is required.
//   adminView(tasks)   the private view: only what's due in the next 90 days (no date, no backlog), soonest first, with
//                      the overload signal and the "putting it off" line. Completed tasks disappear.
//   CHECKLISTS         life events ("moving", "changing jobs"…) as dated tasks.
//   householdSnapshot  the tasks marked shareable, for the household page (no amounts unless chosen).
// Tasks live in profiles.learner.admin: { tasks: [...], cleared: [{ day, type }] }.
import { face } from "../shared/face.js";
import { findDate } from "../../intel/nlp.js";

const DAY = 864e5;
const key = (t) => { const x = new Date(t); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`; };
const between = (a, b) => Math.round((Date.parse(`${b}T12:00`) - Date.parse(`${a}T12:00`)) / DAY);
export const HORIZON = 90;

// the ontology: a type, what it means, its default duration (minutes), and when it surfaces without a date
export const TYPES = {
  appointment: { label: "Appointment", mins: 60, inDays: 7, words: /\b(dentist|doctor|gp|hospital|clinic|optician|vet|haircut|hairdresser|barber|appointment|appt|physio|therapist|check-?up|vaccin\w*|interview|viewing)\b/i },
  bill: { label: "Bill", mins: 10, inDays: 3, words: /\b(pay|bill|council tax|rent|invoice|energy|electric(ity)?|gas|water bill|phone bill|broadband|direct debit|fine|parking)\b/i },
  renewal: { label: "Renewal", mins: 30, inDays: 7, words: /\b(renew\w*|insurance|mot|passport|licen[cs]e|railcard|subscription|contract|tenancy|visa)\b/i },
  communication: { label: "Call or message", mins: 10, inDays: 3, words: /\b(call|ring|phone|email|e-mail|text|reply|message|write to|contact|chase)\b/i },
  errand: { label: "Errand", mins: 30, inDays: 3, words: /\b(buy|return|refund|pick up|collect|post|drop off|shop\w*|order|send|parcel)\b/i },
  document: { label: "Form or document", mins: 30, inDays: 7, words: /\b(form|sign|scan|file|tax return|self assessment|application|apply|register|statement|paperwork|will)\b/i },
  home: { label: "Home", mins: 30, inDays: 3, words: /\b(clean|fix|boiler|laundry|bins?|hoover|tidy|repair|plumber|landlord|meter reading)\b/i },
  compliance: { label: "Training or compliance", mins: 45, inDays: 7, words: /\b(cscs|training|module|certificate|cpd|safeguarding|induction|first aid|dbs|mandatory)\b/i },
};
const ORDER = ["compliance", "appointment", "renewal", "bill", "document", "home", "errand", "communication"];
const STUDY = /\b(revise|revision|essay|exam|homework|coursework|flashcards?|lecture|assignment|study)\b/i;
const PREP = [
  [/\b(dentist|doctor|gp|hospital|clinic|physio|vaccin\w*)\b/i, "Find your NHS number"],
  [/\bcscs\b/i, "Locate your CSCS card number"],
  [/\bpassport\b/i, "Find your old passport and a recent photo"],
  [/\binsurance\b/i, "Find your current policy number and renewal quote"],
  [/\b(mot)\b/i, "Find your registration number"],
  [/\b(return|refund)\b/i, "Find the receipt or order number"],
  [/\b(council tax|energy|electric\w*|gas|water|broadband|phone bill|bill)\b/i, "Have your account number handy"],
  [/\b(tax return|self assessment)\b/i, "Find your UTR number"],
  [/\b(landlord|boiler|plumber|repair)\b/i, "Take a photo of the problem first"],
];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[Math.floor(s.length / 2)] : null; };

/**
 * The title is the form.
 * @param {string} title
 * @param {{ now?: number, history?: { type, mins }[] }} o past completed tasks, for the learner's own durations
 */
export function inferTask(title, { now = Date.now(), history = [] } = {}) {
  const raw = String(title || "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 120);
  if (!raw) return null;
  const study = STUDY.test(raw) && !ORDER.some((t) => TYPES[t].words.test(raw));
  // a title that starts with "call", "email"… is a call or message, whatever it's about ("call landlord about the boiler")
  const type = study ? "study" : /^(call|ring|phone|email|e-mail|text|reply to|message|write to|contact|chase)\b/i.test(raw) ? "communication" : ORDER.find((t) => TYPES[t].words.test(raw)) || "errand";
  const T = TYPES[type] || { mins: 30, inDays: 3 };
  // when: a date in the title, "by Friday", "next week"; otherwise the type's default
  let due = findDate(raw, now), dated = Boolean(due);
  if (!due && /\bnext week\b/i.test(raw)) { due = key(now + 7 * DAY); dated = true; }
  if (!due && /\bthis week(end)?\b/i.test(raw)) { const d = new Date(now); due = key(now + ((5 - d.getDay() + 7) % 7) * DAY); dated = true; }
  if (!due) due = key(now + (T.inDays || 3) * DAY);
  const tm = raw.match(/\b(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i) || raw.match(/\bat\s+(\d{1,2}):(\d{2})\b/);
  let time = null;
  if (tm) { let h = Number(tm[1]) % 12 + (/pm/i.test(tm[3] || "") ? 12 : 0); if (!tm[3]) h = Number(tm[1]); time = h * 60 + Number(tm[2] || 0); }
  // how long: the learner's own history for this type, else the default, marked estimated
  const own = median(history.filter((h) => h.type === type && h.mins > 0).map((h) => h.mins));
  const cost = raw.match(/£\s?(\d+(?:\.\d{2})?)/);
  const WHEN = /\s*\b(?:(?:by|on|before|due|for|this|next)\s+)?(?:today|tonight|tomorrow|next week|this week(?:end)?|(?:mon|tues|wednes|thurs|fri|satur|sun)day|the\s+\d{1,2}(?:st|nd|rd|th)|\d{1,2}(?:st|nd|rd|th)?\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w*|in\s+\d+\s+(?:days?|weeks?))\b/gi;
  const clean = cap(raw.replace(/\s*\b(?:at\s+)?\d{1,2}(?::\d{2})?\s*(?:am|pm)\b/gi, "").replace(/\s*\bat\s+\d{1,2}:\d{2}\b/g, "").replace(WHEN, "").replace(/\s*£\s?\d+(\.\d{2})?/, "").replace(/\s+/g, " ").trim() || raw);
  return {
    title: clean, type, card: type === "study" ? "learn" : "life_admin", due, dated, time, timeNeeded: type === "appointment" && time == null,
    mins: own || T.mins, estimated: !own, cost: cost ? Number(cost[1]) : null,
    prep: PREP.find(([re]) => re.test(raw))?.[1] || null,
  };
}

/** A new task from the inference, ready to save (the learner can change any field first). */
export function newTask(inf, { now = Date.now(), share = false } = {}) {
  return { id: `t${now.toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`, title: inf.title, type: inf.type, due: inf.due, time: inf.time, mins: inf.mins,
    estimated: inf.estimated, cost: inf.cost, prep: inf.prep, share, created: key(now) };
}

/** Mark done: the task disappears ("the reward is the absence"), leaving only a count for the week. */
export function complete(admin = {}, id, now = Date.now()) {
  const t = (admin.tasks || []).find((x) => x.id === id); if (!t) return admin;
  const cleared = [{ day: key(now), type: t.type, mins: t.mins, estimated: t.estimated }, ...(admin.cleared || [])].slice(0, 200);
  return { ...admin, tasks: admin.tasks.filter((x) => x.id !== id), cleared };
}
export const edit = (admin = {}, id, patch) => ({ ...admin, tasks: (admin.tasks || []).map((t) => (t.id === id ? { ...t, ...patch, estimated: patch.mins != null ? false : t.estimated } : t)) });
export const addTasks = (admin = {}, tasks) => ({ ...admin, tasks: [...(admin.tasks || []), ...tasks].slice(-300) });

/**
 * The private view: due within 90 days (including overdue), soonest first. A task someone in the household claimed
 * comes off the learner's overload count.
 * @param {{ tasks?: object[], cleared?: object[] }} admin  @param {{ claims?: Record<string, { name }> }} o
 */
export function adminView(admin = {}, { now = Date.now(), claims = {} } = {}) {
  const today = key(now);
  const tasks = (admin.tasks || []).filter((t) => t.due && between(today, t.due) <= HORIZON).map((t) => {
    const days = between(today, t.due), waiting = between(t.created || today, today);
    return { ...t, days, claimedBy: claims[t.id]?.name || null,
      when: days < 0 ? `${-days} ${days === -1 ? "day" : "days"} late` : days === 0 ? "today" : days === 1 ? "tomorrow" : days < 7 ? `in ${days} days` : `in ${Math.round(days / 7)} ${Math.round(days / 7) === 1 ? "week" : "weeks"}`,
      nudge: waiting >= 14 ? `This takes ${t.mins} minutes${t.estimated ? " (estimated)" : ""}. You've been putting it off for ${Math.floor(waiting / 7)} ${Math.floor(waiting / 7) === 1 ? "week" : "weeks"}.` : null };
  }).sort((a, b) => a.days - b.days || (a.time ?? 1e4) - (b.time ?? 1e4));
  const week = tasks.filter((t) => t.days <= 7 && !t.claimedBy);
  const weeks = Math.max(1, Math.min(8, Math.ceil(((admin.cleared || []).length ? between(admin.cleared.at(-1).day, today) : 0) / 7)));
  const usual = (admin.cleared || []).filter((c) => between(c.day, today) <= weeks * 7).length / weeks;
  const overload = week.length >= 4 && week.length > usual + 1 ? `You have ${week.length} tasks due this week. That's more than usual. Want to split the load?` : null;
  return { tasks, overload, empty: !tasks.length, clearedThisWeek: (admin.cleared || []).filter((c) => between(c.day, today) < 7).length };
}

/** The household snapshot: only shareable tasks due this week or next, no amounts unless the learner chose. */
export function householdSnapshot(admin = {}, { now = Date.now(), title = "This week at home", showCost = false } = {}) {
  const today = key(now);
  return { title: String(title).slice(0, 80), made: today,
    tasks: (admin.tasks || []).filter((t) => t.share && t.due && between(today, t.due) <= 14).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 40)
      .map((t) => ({ id: t.id, title: t.title.slice(0, 80), due: t.due, mine: Boolean(t.mine), ...(showCost && t.cost ? { cost: t.cost } : {}) })) };
}

const G = "https://www.gov.uk/";
/** Life-event checklists: a dated task list from one phrase. Links are to official guidance. */
export const CHECKLISTS = {
  moving: { label: "Moving house", match: /\b(moving|move house|new flat|new house)\b/i, tasks: [
    ["Book a van or removals", 21, 30], ["Give notice to your landlord or agent", 28, 15], ["Take final meter readings", 0, 10],
    ["Set up energy and water at the new place", 0, 30], ["Tell the council for council tax", 3, 15, `${G}council-tax`],
    ["Register to vote at the new address", 7, 5, `${G}register-to-vote`], ["Change the address on your driving licence", 7, 10, `${G}change-address-driving-licence`],
    ["Update your address with your bank", 7, 10], ["Register with a GP near the new place", 14, 15], ["Redirect your post", 0, 10]] },
  job: { label: "Changing jobs", match: /\b(new job|changing jobs?|starting a job|leaving my job)\b/i, tasks: [
    ["Hand in your notice in writing", 28, 15], ["Ask for your P45 from your old employer", 0, 5], ["Give your new employer your P45", 0, 5],
    ["Check your tax code on your first payslip", 35, 10, `${G}tax-codes`], ["Decide what to do with your old pension", 60, 30], ["Update your commute and travel pass", 0, 20]] },
  baby: { label: "Having a baby", match: /\b(baby|pregnan\w*|due date)\b/i, tasks: [
    ["Tell your employer and check maternity or paternity pay", 7, 20], ["Register the birth (within 42 days in England and Wales)", 42, 45, `${G}register-birth`],
    ["Claim Child Benefit", 14, 20, `${G}child-benefit`], ["Register the baby with your GP", 14, 15], ["Book the 6–8 week check", 28, 10]] },
  car: { label: "Renewing car insurance", match: /\b(car insurance|renew\w* insurance)\b/i, tasks: [
    ["Find your renewal quote and policy number", 21, 10], ["Compare at least three quotes", 21, 30], ["Check your no-claims years", 21, 5], ["Switch or accept before the renewal date", 14, 15], ["Cancel any auto-renewal you don't want", 14, 10]] },
};
export function checklistFor(phrase) { return Object.entries(CHECKLISTS).find(([, c]) => c.match.test(String(phrase)))?.[0] || null; }
/** The checklist's tasks, dated back from the event day (or forward, for things done after it). */
export function checklistTasks(id, eventDay, { now = Date.now() } = {}) {
  const c = CHECKLISTS[id]; if (!c) return [];
  return c.tasks.map(([title, before, mins, link], i) => {
    const after = /register the birth|claim child benefit|register the baby|6–8 week|p45 from|give your new employer|tax code|pension|commute|council|register to vote|driving licence|bank|gp near/i.test(title);
    const due = key(Date.parse(`${eventDay}T12:00`) + (after ? before : -before) * DAY);
    return { ...newTask({ title, type: "document", due, time: null, mins, estimated: true, cost: null, prep: null }, { now: now + i }), due: due < key(now) ? key(now) : due, link: link || null, from: id };
  });
}

/** Earned by an external deadline: the first life admin task, or five study sessions in (offered, not added). */
export function adminFace({ view = null } = {}) {
  if (!view || view.empty) return face("Type one thing you've been putting off. Gradify fills in the rest.", "#/admin", { cta: "Add it" });
  const t = view.tasks[0];
  return face(`${t.title}: ${t.when}`, "#/admin", { cta: "Open", why: view.overload || (t.prep ? `Before you start: ${t.prep.toLowerCase()}.` : "") });
}
export { adminFace as todayFace };
