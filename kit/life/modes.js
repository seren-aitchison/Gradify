// Gradify Life: seasons (months) and modes (hours) that change what the dashboard puts first.
//
// A season is a period the learner declares: exam season, career push, recovery, moving, travel, building a business.
// A mode is now: focus, travel, recovering from being ill. Both reorder the deck, hide what doesn't matter for a while
// (never delete it), and say so on screen: "Exam season: Home and Lifestyle are quieter until 14 June".
// Pure (tests/life.test.mjs).
import { DOMAIN_IDS } from "./domains.js";

export const SEASONS = Object.freeze({
  balanced: { label: "Balanced", lead: [], quiet: [], blurb: "Everything at its usual weight" },
  exams: { label: "Exam season", lead: ["education", "health", "time"], quiet: ["lifestyle", "home", "travel"], blurb: "Revision first, sleep protected, the rest kept light" },
  career: { label: "Career push", lead: ["career", "time", "goals"], quiet: ["lifestyle"], blurb: "Applications, skills and interviews lead" },
  recovery: { label: "Recovery", lead: ["health", "habits", "relationships"], quiet: ["career", "goals"], blurb: "Rest and small routines; goals wait", lighter: true },
  moving: { label: "Moving home", lead: ["home", "admin", "finance"], quiet: ["lifestyle", "goals"], blurb: "Boxes, bills and paperwork lead" },
  travel: { label: "Travelling", lead: ["travel", "finance", "health"], quiet: ["home", "career"], blurb: "Trips, documents and money first" },
  business: { label: "Building a business", lead: ["career", "finance", "goals", "time"], quiet: ["lifestyle"], blurb: "Work, cashflow and milestones lead" },
});
export const MODES = Object.freeze({
  normal: { label: "Normal", quiet: [] },
  focus: { label: "Focus", quiet: DOMAIN_IDS, mutes: true, blurb: "Only the current task, its timer and what's next" },
  travel: { label: "Travel day", quiet: ["home", "career", "education"], lead: ["travel"], blurb: "Itinerary, documents and transport" },
  sick: { label: "Unwell", quiet: ["career", "goals", "education", "habits"], lead: ["health"], lighter: true, blurb: "Habits paused, nothing heavy scheduled" },
});

/** the season in force now (the latest declared one whose dates include today), or "balanced" */
export function currentSeason(records, now = new Date()) {
  const t = +new Date(now);
  const s = records.filter((r) => r.type === "season" && !r.archived && (!r.start || Date.parse(r.start) <= t) && (!r.end || Date.parse(r.end) >= t))
    .sort((a, b) => (b.start || "").localeCompare(a.start || ""))[0];
  const key = s?.extra?.season && SEASONS[s.extra.season] ? s.extra.season : "balanced";
  return { key, ...SEASONS[key], rec: s || null };
}

/**
 * The deck's order and what's quiet: areas the learner turned on, the season's and the mode's leaders first, quiet
 * ones last and dimmed. { order: [id], quiet: Set, lighter, note } Pure.
 */
export function arrange(enabled, { season = SEASONS.balanced, mode = MODES.normal, urgent = [] } = {}) {
  const on = DOMAIN_IDS.filter((d) => enabled.includes(d));
  const lead = [...new Set([...urgent, ...(mode.lead || []), ...(season.lead || [])])].filter((d) => on.includes(d));
  // a leader is never also quiet (exam season leads with Education; a travel day would quiet it): leading wins
  const quiet = new Set([...(season.quiet || []), ...(mode.mutes ? [] : mode.quiet || [])].filter((d) => on.includes(d) && !urgent.includes(d) && !lead.includes(d)));
  const middle = on.filter((d) => !lead.includes(d) && !quiet.has(d));
  const order = [...lead, ...middle, ...on.filter((d) => quiet.has(d))];
  const note = quiet.size ? `${season.label !== "Balanced" ? season.label : mode.label}: ${[...quiet].length} area${quiet.size === 1 ? " is" : "s are"} quieter for now. Nothing's hidden for good.` : "";
  return { order, quiet, lighter: Boolean(season.lighter || mode.lighter), note };
}
