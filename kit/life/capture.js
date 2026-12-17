// Gradify Life: capture anything in one line, organise later (docs/product/LIFEOS.md, "Quick capture").
//
//   parseCapture("birthday card for Sue, friday 2pm", { now })
//   → { title, domain, type, due, mins, amount, tags, anchor, prerequisites: [{ title, mins, cutoff, place, leadHours }] }
//
// Runs on the device with no network: dates ("today", "tomorrow", "friday", "next week", "12/3", "3rd June"),
// times ("2pm", "14:00", "noon"), durations ("45m", "1h30", "2 hours"), money ("£65"), #tags, "every day" and the
// area each line belongs to. It also knows what has to happen before something happens: a card has to be bought and
// written before the birthday, a bag packed before a flight, a CV updated before an interview. Those become their own
// tasks, linked to the event, with a cutoff before it and a lead time that leaves room for a delay.
// scrub() removes emails, phone numbers and keys before a line is ever sent to an AI (only if the learner allows it).
// Pure (tests/life.test.mjs).
import { DOMAIN_WORDS, typeOf } from "./domains.js";

const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

// what has to happen before an event, for the kinds of thing people capture most
export const PREREQS = [
  { when: /\b(birthday|anniversary)\b.*\b(card)\b|\bcard for\b/i, title: (s) => `Buy and write ${s}`, mins: 20, lead: 20, buffer: 30, place: "card shop or supermarket", domain: "relationships" },
  { when: /\b(birthday|anniversary)\b.*\b(gift|present)\b|\b(gift|present) for\b/i, title: (s) => `Get ${s}`, mins: 45, lead: 48, buffer: 60, place: "shops or order online", domain: "relationships" },
  { when: /\b(flight|fly to|flying)\b/i, title: () => "Pack and check in online", mins: 60, lead: 24, buffer: 180, place: null, domain: "travel", also: [{ title: "Leave for the airport", mins: 30, lead: 3.5, buffer: 150 }] },
  { when: /\b(interview)\b/i, title: () => "Prepare: research them, update CV, plan answers", mins: 90, lead: 36, buffer: 60, place: null, domain: "career" },
  { when: /\b(exam|test)\b/i, title: () => "Final revision session", mins: 60, lead: 18, buffer: 60, place: null, domain: "education" },
  { when: /\b(dinner party|guests|hosting|bbq|barbecue)\b/i, title: () => "Shop for the food", mins: 45, lead: 24, buffer: 120, place: "supermarket", domain: "lifestyle" },
  { when: /\b(post|send|return)\b.*\b(parcel|package|letter)\b/i, title: (s) => `Take ${s} to the post office`, mins: 25, lead: 24, buffer: 0, place: "post office", domain: "admin" },
  { when: /\b(prescription|pharmacy)\b/i, title: () => "Collect the prescription", mins: 20, lead: 24, buffer: 0, place: "pharmacy", domain: "health" },
];

const pad = (n) => String(n).padStart(2, "0");
/** remove emails, phone numbers, card numbers and API keys from a line: before any cloud AI may see it */
export function scrub(text) {
  return String(text || "")
    .replace(/\b[\w.%+-]+@[\w.-]+\.[a-z]{2,}\b/gi, "[email]")
    .replace(/\b(?:\d[ -]?){13,19}\b/g, "[card]")
    .replace(/(\+?\d[\d\s()-]{8,}\d)/g, "[phone]")
    .replace(/\b(sk-[\w-]{10,}|ghp_\w{20,}|AIza[\w-]{20,})\b/g, "[key]")
    .trim();
}

/** "friday", "next tuesday", "tomorrow", "12/3", "3rd June", "in 3 days" → a Date at midnight, or null */
export function parseDay(text, now = new Date()) {
  const s = ` ${String(text).toLowerCase()} `, base = new Date(now); base.setHours(0, 0, 0, 0);
  const add = (n) => { const d = new Date(base); d.setDate(d.getDate() + n); return d; };
  const at = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  if (/\btoday|tonight|this (evening|afternoon|morning)\b/.test(s)) return at(base);
  if (/\btomorrow\b/.test(s)) return at(add(1));
  let m = s.match(/\bin (\d{1,3}) (day|week)s?\b/); if (m) return at(add(Number(m[1]) * (m[2] === "week" ? 7 : 1)));
  if (/\bnext week\b/.test(s)) { const toMon = (8 - base.getDay()) % 7 || 7; return at(add(toMon)); }
  if (/\b(this )?weekend\b/.test(s)) { const toSat = (6 - base.getDay() + 7) % 7; return at(add(toSat)); }
  m = s.match(/\b(next |this )?(sun|mon|tue|tues|wed|thu|thur|thurs|fri|sat)(day|nesday|sday|urday)?\b/);
  if (m) {
    const want = DAYS.findIndex((d) => d.startsWith(m[2].slice(0, 3)));
    let diff = (want - base.getDay() + 7) % 7;
    if (diff === 0 && m[1] !== "this ") diff = 7; // "friday", said on a Friday, is next week's
    return at(add(diff));
  }
  m = s.match(/\b(\d{1,2})(?:st|nd|rd|th)?(?: of)? (jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\b/);
  if (m) return nextOf(Number(m[1]), MONTHS.findIndex((x) => x.startsWith(m[2].slice(0, 3))), base);
  m = s.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]* (\d{1,2})(?:st|nd|rd|th)?\b/);
  if (m) return nextOf(Number(m[2]), MONTHS.findIndex((x) => x.startsWith(m[1].slice(0, 3))), base);
  m = s.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/); // UK: day/month
  if (m) { const y = m[3] ? (m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3])) : null; if (!y) return nextOf(Number(m[1]), Number(m[2]) - 1, base); const d = new Date(y, Number(m[2]) - 1, Number(m[1])); return d.getDate() === Number(m[1]) && d.getMonth() === Number(m[2]) - 1 ? d : null; }
  return null;
}
/** the next day/month on or after base; null for a date that doesn't exist (31/02), except 29 Feb, which waits for a leap year */
function nextOf(day, month, base) {
  if (!(month >= 0 && month <= 11) || day < 1 || day > 31) return null;
  for (let y = base.getFullYear(); y <= base.getFullYear() + 8; y++) {
    const d = new Date(y, month, day);
    if (d.getMonth() !== month || d.getDate() !== day) { if (day === 29 && month === 1) continue; return null; }
    if (d >= base) return d;
  }
  return null;
}

/** "2pm", "2:30 pm", "14:00", "noon", "midnight", "at 9" → minutes after midnight, or null */
export function parseTime(text) {
  const s = String(text).toLowerCase();
  if (/\bnoon|midday\b/.test(s)) return 720;
  if (/\bmidnight\b/.test(s)) return 0;
  // each notation checked on its own terms (11:90pm and 25:00 aren't times), and a rejected HH:MM never falls through
  let m = s.match(/\b(\d{1,2})(?:[:.](\d{2}))?\s?(am|pm)\b/);
  if (m) { const h0 = Number(m[1]), mi = Number(m[2] || 0); if (h0 < 1 || h0 > 12 || mi > 59) return null; let h = h0 % 12; if (m[3] === "pm") h += 12; return h * 60 + mi; }
  m = s.match(/\b(\d{1,2}):(\d{2})\b/);
  if (m) { const h = Number(m[1]), mi = Number(m[2]); return h <= 23 && mi <= 59 ? h * 60 + mi : null; }
  m = s.match(/\bat (\d{1,2})\b(?!\s?(st|nd|rd|th|\/|%))/);
  if (m) { const h = Number(m[1]); if (h > 23) return null; return (h >= 1 && h <= 7 ? h + 12 : h) * 60; }
  if (/\bthis morning|in the morning\b/.test(s)) return 9 * 60;
  if (/\bthis afternoon|in the afternoon\b/.test(s)) return 14 * 60;
  if (/\btonight|this evening|in the evening\b/.test(s)) return 19 * 60;
  return null;
}

/** "45m", "1h30", "1.5 hours", "for 20 minutes" → minutes, or null */
export function parseDuration(text) {
  const s = String(text).toLowerCase();
  let m = s.match(/\b(\d+(?:\.\d+)?)\s?h(?:ours?|rs?)?\s?(\d{1,2})?\s?(?:m(?:ins?|inutes?)?)?\b/);
  if (m && !/\d\s?h(?:ours?)? (ago)/.test(s)) return Math.round(Number(m[1]) * 60 + Number(m[2] || 0));
  m = s.match(/\b(\d{1,3})\s?(?:m|mins?|minutes?)\b/);
  return m ? Number(m[1]) : null;
}

// the whole number: "£1250" is 1250, not 125 (a grouped match must not stop partway through the digits)
const MONEY = /(?:£|\$|€)\s?(\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?(?![\d,])|\d+(?:\.\d{1,2})?(?!\d))|\b(\d+(?:\.\d{1,2})?)\s?(?:gbp|pounds|quid)\b/i;
/** the currency named with an amount: GBP unless it says $ (USD) or € (EUR) */
export const parseCurrency = (text) => { const m = String(text).match(MONEY); if (!m) return null; const sym = m[0].trim()[0]; return sym === "$" ? "USD" : sym === "€" ? "EUR" : "GBP"; };
export const parseAmount = (text) => { const m = String(text).match(MONEY); return m ? Number((m[1] || m[2]).replace(/,/g, "")) : null; };

/** which area a line belongs to (the first matching word list), "time" if none */
export const domainFor = (text) => DOMAIN_WORDS.find(([, re]) => re.test(text))?.[0] || "time";

// the type a line most likely is, from its area and wording
function typeFor(text, domain, hasTime) {
  const s = text.toLowerCase();
  if (/\b(bill|rent|council tax|invoice|pay)\b/.test(s)) return "bill";
  if (/\b(subscription|renews?)\b/.test(s)) return "subscription";
  if (/\b(every day|daily|each morning|each night|habit)\b/.test(s)) return "habit";
  if (/\b(birthday)\b/.test(s) && !/\b(card|gift|present)\b/.test(s)) return "event";
  if (/\b(flight|train|hotel)\b/.test(s)) return "booking";
  if (/\b(gp|doctor|dentist|optician|physio|appointment|haircut)\b/.test(s)) return "appointment";
  if (/\b(buy|get|pick up|collect|milk|bread|groceries)\b/.test(s) && domain === "home") return "shopping";
  if (/\b(goal|save up)\b/.test(s)) return "goal";
  if (/\b(apply|application)\b/.test(s)) return "application";
  if (/\b(passport|licence|license|insurance policy|visa)\b/.test(s)) return "document";
  if (hasTime && /\b(meet|meeting|dinner|lunch|party|concert|call|interview|exam|lecture|seminar|birthday)\b/.test(s)) return "event";
  if (domain === "home" && /\b(buy|get)\b/.test(s)) return "errand";
  return "task";
}

/** the words of a line without its date, time, duration, money and tags: what's left is the title */
function strip(text) {
  return String(text)
    .replace(/#[\w-]+/g, "")
    .replace(MONEY, "")
    .replace(/\b(at |on |by |for |due |before )?(today|tonight|tomorrow|next week|this weekend|weekend|(next |this )?(sun|mon|tue|tues|wed|thu|thur|thurs|fri|sat)(day|nesday|sday|urday)?)\b/gi, "")
    .replace(/\b(at |by )?\d{1,2}(?:[:.]\d{2})?\s?(am|pm)\b|\b(at )?([01]?\d|2[0-3]):[0-5]\d\b|\bnoon\b|\bmidday\b/gi, "")
    .replace(/\b(for |in )?\d+(?:\.\d+)?\s?(h(?:ours?|rs?)?\s?\d{0,2}\s?(?:m(?:ins?)?)?|m(?:ins?|inutes?)?)\b/gi, "")
    .replace(/\b(on )?\d{1,2}(?:st|nd|rd|th)?(?: of)? (jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*\b/gi, "")
    .replace(/\b(on )?\d{1,2}\/\d{1,2}(?:\/\d{2,4})?\b/g, "")
    .replace(/\b(every day|daily|weekly|monthly)\b/gi, "")
    .replace(/\s+(by|on|at|before|due|for|until)\s*$/i, "")
    .replace(/\s*[,;–-]\s*$/g, "").replace(/\s{2,}/g, " ").replace(/^[\s,;:–-]+|[\s,;:–-]+$/g, "")
    .trim();
}
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);
// "birthday card for Sue" is about Sue's birthday
function occasion(text) {
  const who = text.match(/\bfor ([A-Z][\w'-]*(?: [A-Z][\w'-]*)?)/)?.[1];
  const what = /anniversary/i.test(text) ? "anniversary" : "birthday";
  return who ? `${who}'s ${what}` : cap(what);
}

/**
 * One captured line, understood. `anchor` is the moment the line names (the birthday at Friday 2pm); `prerequisites`
 * are the tasks that must be done before it, each with a cutoff (anchor minus a buffer) and a lead time (how far ahead
 * it should ideally be done). Nothing is saved here. Pure.
 */
export function parseCapture(raw, { now = new Date() } = {}) {
  const text = String(raw || "").trim().slice(0, 500);
  if (!text) return null;
  const nowD = new Date(now);
  const day = parseDay(text, nowD), time = parseTime(text);
  let anchor = null;
  if (day || time != null) {
    const d = new Date(day || nowD); d.setHours(0, 0, 0, 0);
    const mins = time ?? (day ? 9 * 60 : null);
    if (mins != null) d.setMinutes(mins);
    if (!day && time != null && d < nowD) d.setDate(d.getDate() + 1); // "at 9" already gone today: tomorrow
    anchor = d;
  }
  const domain = domainFor(text);
  const type = typeFor(text, domain, Boolean(anchor && time != null));
  const tags = [...text.matchAll(/#([\w-]+)/g)].map((m) => m[1].toLowerCase());
  const recur = /\b(every day|daily|each (morning|night|day))\b/i.test(text) ? "daily" : /\bweekly|every week\b/i.test(text) ? "weekly" : /\bmonthly|every month\b/i.test(text) ? "monthly" : null;
  const title = cap(strip(text)) || cap(text);
  const subject = strip(text).replace(/^(buy|get|send|write)\s+/i, "") || "it";
  const prerequisites = []; let matched = null;
  if (anchor) {
    for (const p of PREREQS) {
      if (!p.when.test(text)) continue;
      const one = (spec) => ({
        title: cap(typeof spec.title === "function" ? spec.title(subject) : spec.title), mins: spec.mins,
        leadHours: spec.lead, cutoff: new Date(anchor.getTime() - (spec.buffer || 0) * 6e4).toISOString(),
        place: spec.place || null, domain: p.domain,
      });
      prerequisites.push(one(p), ...(p.also || []).map((a) => one({ ...a, place: a.place || null })));
      matched = p;
      break;
    }
  }
  // a line that's only a prerequisite ("birthday card for Sue, Friday 2pm") is about the moment, not a task at it:
  // the moment becomes an event and the work becomes the prerequisite
  // only a card or gift rule makes the line about the occasion ("flight Friday, bring gift" stays a flight)
  const isPrereqOnly = prerequisites.length && matched && /card|gift|present/.test(String(matched.when));
  // "… at Dishoom Kings Cross", "… in Leeds": a place, when the words after "at" or "in" are capitalised (not "at 9")
  const at = ["event", "booking", "appointment"].includes(type) && !isPrereqOnly ? title.match(/\s+(?:at|in)\s+((?:the\s+)?[A-Z][\w'’&.-]*(?:\s+(?:[A-Z][\w'’&.-]*|of|on|the|&))*)\s*$/) : null;
  return {
    raw: text,
    place: at ? at[1] : undefined,
    title: isPrereqOnly ? occasion(text) : at ? title.slice(0, at.index).trim() : title,
    domain: isPrereqOnly ? "relationships" : domain,
    type: isPrereqOnly ? "event" : type,
    due: anchor && !["event", "booking", "appointment"].includes(isPrereqOnly ? "event" : type) ? anchor.toISOString() : null,
    start: anchor && ["event", "booking", "appointment"].includes(isPrereqOnly ? "event" : type) ? anchor.toISOString() : null,
    hasTime: time != null,
    mins: parseDuration(text),
    amount: parseAmount(text), currency: parseCurrency(text),
    recur, tags, anchor: anchor ? anchor.toISOString() : null,
    prerequisites,
  };
}

/** a short human line for a parsed capture: "Friday 14:00 · Relationships · 1 thing to do before it" */
export function describeCapture(p) {
  if (!p) return "";
  const when = p.anchor ? `${new Date(p.anchor).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}${p.hasTime ? ` ${pad(new Date(p.anchor).getHours())}:${pad(new Date(p.anchor).getMinutes())}` : ""}` : "No date";
  return [when, p.amount != null ? `${{ USD: "$", EUR: "€" }[p.currency] || "£"}${p.amount.toFixed(2)}` : "", p.mins ? `${p.mins} min` : "", p.prerequisites.length ? `${p.prerequisites.length} thing${p.prerequisites.length === 1 ? "" : "s"} to do before it` : ""].filter(Boolean).join(" · ");
}

/**
 * A fallback inbox task filed into an area: it takes the type its words meant there, and filed as an appointment or
 * event, its saved time moves back to start (so it reserves that time). The saved due wins: words like "Friday" are
 * only re-read, as of when they were captured, if nothing was saved.
 */
export function filed(r, domain, { now = Date.now() } = {}) {
  const p = parseCapture(r.notes || r.title, { now: new Date(r.created || now) });
  const type = p?.domain === domain ? p.type : r.type, timed = typeOf(type).kind === "temporal";
  const start = r.due || p?.start;
  return { ...r, domain, status: "todo", type, ...(timed && !r.start && start ? { start, due: null } : {}) };
}
