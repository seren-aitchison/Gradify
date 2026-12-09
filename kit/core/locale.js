// Locale plumbing (docs/STRATEGY-BUILD-PLAN.md Phase 7 "Global"; strategy minutes §14 and §31): which region someone is
// in, how dates read there, which data law covers them, and which regions have their own grading scales. It localises
// data law, frameworks and formatting. It never changes the principles: verification first, "checked, not guessed", and
// the order cards are earned in are the same everywhere.
//
// Honest limits: this file formats dates and numbers for a region and names the data law that applies. It does NOT
// translate the app: every screen is still in English, and the region only changes how a date or a score is written.
// A region is a person's choice (a stored setting, then the browser's language, then the time zone) and is never sent
// anywhere. Pure, no DOM and no storage; the caller passes in what it knows.
import { SCALES } from "../curriculum/scales.js";

/**
 * Owner switches (docs/strategy/BACKWARDS.md). Data-law notices describe real statutes, so their wording must be reviewed
 * by a lawyer for each region before anyone sees it: they stay off until the owner turns this on.
 */
export const LOCALE_FLAGS = { dataLawNotices: false };

export const REGIONS = {
  GB: { name: "United Kingdom", tag: "en-GB", week: 1 }, IE: { name: "Ireland", tag: "en-IE", week: 1 }, US: { name: "United States", tag: "en-US", week: 0 },
  CA: { name: "Canada", tag: "en-CA", week: 0 }, AU: { name: "Australia", tag: "en-AU", week: 1 }, NZ: { name: "New Zealand", tag: "en-NZ", week: 1 },
  SG: { name: "Singapore", tag: "en-SG", week: 0 }, IN: { name: "India", tag: "en-IN", week: 0 }, ZA: { name: "South Africa", tag: "en-ZA", week: 1 },
  BR: { name: "Brazil", tag: "pt-BR", week: 0 }, FR: { name: "France", tag: "fr-FR", week: 1 }, DE: { name: "Germany", tag: "de-DE", week: 1 },
  ES: { name: "Spain", tag: "es-ES", week: 1 }, IT: { name: "Italy", tag: "it-IT", week: 1 }, NL: { name: "Netherlands", tag: "nl-NL", week: 1 },
};
export const DEFAULT_REGION = "GB";   // the UK wallet comes first (strategy minutes §31)

const EEA = ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO"];
const ZONES = { "Europe/London": "GB", "Europe/Dublin": "IE", "Australia/Sydney": "AU", "Australia/Melbourne": "AU", "Pacific/Auckland": "NZ", "Asia/Singapore": "SG", "Asia/Kolkata": "IN", "Africa/Johannesburg": "ZA", "America/Sao_Paulo": "BR", "Europe/Paris": "FR", "Europe/Berlin": "DE", "Europe/Madrid": "ES", "Europe/Rome": "IT", "Europe/Amsterdam": "NL", "America/Toronto": "CA", "America/New_York": "US", "America/Chicago": "US", "America/Los_Angeles": "US" };

/** The region to use: a saved choice first, then the browser language's region, then the time zone, then the UK. */
export function regionFrom({ saved = null, language = null, timeZone = null } = {}) {
  const up = (s) => String(s || "").toUpperCase();
  if (REGIONS[up(saved)]) return up(saved);
  const m = /^[a-z]{2,3}[-_]([A-Za-z]{2})\b/.exec(String(language || ""));
  if (m && REGIONS[up(m[1])]) return up(m[1]);
  return ZONES[timeZone] || DEFAULT_REGION;
}

/** A date written the way the region writes it: "9 December 2026" in the UK, "December 9, 2026" in the US. */
export function formatDate(t, region = DEFAULT_REGION, opts = { day: "numeric", month: "long", year: "numeric" }) {
  const d = new Date(t); if (Number.isNaN(d.getTime())) return "";
  try { return new Intl.DateTimeFormat((REGIONS[region] || REGIONS[DEFAULT_REGION]).tag, { timeZone: "UTC", ...opts }).format(d); } catch { return d.toISOString().slice(0, 10); }
}
/** The first day of the week there: 0 is Sunday, 1 is Monday. */
export const weekStart = (region = DEFAULT_REGION) => (REGIONS[region] || REGIONS[DEFAULT_REGION]).week;

// The law that covers personal data, by region. Names and regulators only: nothing here says Gradify complies, which is a
// legal statement for the privacy policy (privacy.html), not for a lookup table.
const LAWS = {
  GB: { law: "the UK GDPR and the Data Protection Act 2018", regulator: "the Information Commissioner's Office (ICO)" },
  EEA: { law: "the General Data Protection Regulation (GDPR)", regulator: "your national data protection authority" },
  SG: { law: "the Personal Data Protection Act 2012 (PDPA)", regulator: "the Personal Data Protection Commission (PDPC)" },
  BR: { law: "the Lei Geral de Proteção de Dados (LGPD, Law 13.709/2018)", regulator: "the Autoridade Nacional de Proteção de Dados (ANPD)" },
  AU: { law: "the Privacy Act 1988", regulator: "the Office of the Australian Information Commissioner (OAIC)" },
  NZ: { law: "the Privacy Act 2020", regulator: "the Office of the Privacy Commissioner" },
  CA: { law: "the Personal Information Protection and Electronic Documents Act (PIPEDA), and some provincial laws", regulator: "the Office of the Privacy Commissioner of Canada" },
  IN: { law: "the Digital Personal Data Protection Act, 2023", regulator: "the Data Protection Board of India" },
  ZA: { law: "the Protection of Personal Information Act (POPIA)", regulator: "the Information Regulator" },
  US: { law: "state privacy laws, with FERPA for school records and COPPA for children under 13", regulator: null },
};
/** Which law applies in a region, or null when this file doesn't know. */
export const dataLaw = (region) => LAWS[EEA.includes(region) ? "EEA" : region] || null;

/**
 * The line shown about data law for a region (a settings or privacy screen). Returns null while LOCALE_FLAGS.dataLawNotices
 * is off, unless `enabled` is passed (tests, a reviewed preview).
 */
export function dataLawNotice(region, { enabled = LOCALE_FLAGS.dataLawNotices } = {}) {
  const l = enabled ? dataLaw(region) : null; if (!l) return null;
  return `Personal data in ${(REGIONS[region] || { name: region }).name} is covered by ${l.law}. Our privacy policy says what we hold and what you can ask us to do with it${l.regulator ? `, and you can complain to ${l.regulator}` : ""}.`;
}

/** The grading scales for qualifications in this region, plus the international ones (kit/curriculum/scales.js). */
export function scalesIn(region) {
  const prefix = { GB: "gb-", IE: "ie-", US: "us-", FR: "fr-", DE: "de-" }[region];
  return Object.entries(SCALES).filter(([, s]) => s.qual.startsWith("int-") || (prefix && s.qual.startsWith(prefix))).map(([id, s]) => ({ id, ...s }));
}
