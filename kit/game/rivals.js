// The together side of clubs and friends (kit/app/stream.js, kit/game/dots-view.js). Pure helpers and card HTML;
// the rules live in supabase/migrations/20261209120000_dots_rivals.sql.
//   Open sessions    a two-hour drop-in block each weekend per club, in UK time; checking in inside it earns a stamp
//   Pairs            a week side by side with a friend on one habit: one shared count out of 14 (seven days, two of
//                    you), no winner, no lead. It's never a reason to hope the other one slips (strategy minutes §19)
//   Club firsts      the club's shared milestones, which never move once set
//   Shelf            what the reading and study clubs are on, and how far along everyone on the same title is
//   Partners         up to three friends who pick each other; a ripple when a shared habit is still open late
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { topicHref } from "./stream.js";

const DAY = 864e5;
const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const at = (d) => new Date(`${d}T12:00:00`).getTime();

// ---------- open sessions ----------
/** dow: 0 Sunday … 6 Saturday; hours in UK time */
export const OPEN_SESSIONS = {
  study: { dow: 0, from: 10, to: 12, name: "Sunday Morning Deep Work" },
  reading: { dow: 0, from: 19, to: 21, name: "Sunday Night Pages" },
  fitness: { dow: 6, from: 9, to: 11, name: "Saturday Move" },
  coding: { dow: 6, from: 13, to: 15, name: "Saturday Build Hour" },
  creative: { dow: 6, from: 15, to: 17, name: "Saturday Creative Hour" },
  wellness: { dow: 0, from: 17, to: 19, name: "Sunday Slow Hour" },
};
const TZ = "Europe/London";
/** the UK wall-clock parts of an instant */
function ukParts(t) {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "short" });
  const p = Object.fromEntries(f.formatToParts(new Date(t)).map((x) => [x.type, x.value]));
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour, min: +p.minute, dow: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday) };
}
/** the instant a UK wall-clock time happens (GMT or BST, whichever is in force) */
export function ukTime(y, m, d, h) {
  let t = Date.UTC(y, m - 1, d, h);
  for (let i = 0; i < 2; i++) { const p = ukParts(t); t -= (Date.UTC(p.y, p.m - 1, p.d, p.h, p.min) - Date.UTC(y, m - 1, d, h)); }
  return t;
}
/** the club's session this weekend or the next: { from, to (ms), name, live, soon (within a day) } */
export function nextSession(club, now = Date.now()) {
  const s = OPEN_SESSIONS[club]; if (!s) return null;
  const p = ukParts(now);
  for (let k = 0; k < 8; k++) {
    const base = Date.UTC(p.y, p.m - 1, p.d + k), dd = new Date(base);
    if (dd.getUTCDay() !== s.dow) continue;
    const from = ukTime(dd.getUTCFullYear(), dd.getUTCMonth() + 1, dd.getUTCDate(), s.from), to = ukTime(dd.getUTCFullYear(), dd.getUTCMonth() + 1, dd.getUTCDate(), s.to);
    if (to <= now) continue;
    return { club, from, to, name: s.name, live: now >= from, soon: from - now < DAY };
  }
  return null;
}
/** the session this instant falls in, for any of these clubs (to stamp a check-in) */
export function sessionAt(clubs, t = Date.now()) {
  for (const c of clubs || []) { const s = nextSession(c, t); if (s?.live) return s; }
  return null;
}
const clock = (t) => new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const dayName = (t, now) => { const a = dayKey(t), b = dayKey(now); return a === b ? "today" : a === dayKey(now + DAY) ? "tomorrow" : new Date(t).toLocaleDateString([], { weekday: "long" }); };
/** the banner on a club page: live (with how many are in), soon, or the next one */
export function sessionHtml(s, { members = 0, me = false, now = Date.now(), club = "" } = {}) {
  if (!s) return "";
  const when = `${dayName(s.from, now)} ${clock(s.from)} to ${clock(s.to)}`;
  return `<div class="st-open${s.live ? " live" : ""}">${icon(s.live ? "flame" : "calendar")}<span><b>${esc(s.name)}</b><small>${s.live
    ? `On now until ${clock(s.to)} · ${members ? `${members} checked in` : "be the first in"}${me ? " · you've got the stamp" : ""}`
    : `Open session ${when}. Check in and post inside it for a shared stamp.`}</small></span>${s.live && !me ? `<a class="btn btn-light lg btn-sm st-ojoin" href="/journey.html#focus=1${club ? `&club=${encodeURIComponent(club)}&until=${new Date(s.to).getTime()}` : ""}"><span>Focus in it</span></a>` : ""}</div>`;
}

// ---------- duels ----------
/** a duel's days → { days: [{ d, me, them }] (the seven), mine, theirs (points), played (days gone), status
 *  ("upcoming" | "on" | "done"), lead ("me" | "them" | "level"), left (days to go) } */
export function duelScore({ starts, mine_days = [], their_days = [] }, now = Date.now()) {
  if (!starts) return { days: [], mine: 0, theirs: 0, played: 0, status: "pending", lead: "level", left: 7 };
  const today = dayKey(now), M = new Set(mine_days.map(String)), T = new Set(their_days.map(String));
  const days = Array.from({ length: 7 }, (_, k) => { const d = dayKey(at(starts) + k * DAY); return { d, me: M.has(d), them: T.has(d), future: d > today }; });
  const mine = days.filter((x) => x.me).length, theirs = days.filter((x) => x.them).length;
  const played = days.filter((x) => !x.future).length, status = played === 0 ? "upcoming" : days[6].d < today ? "done" : "on";
  return { days, mine, theirs, played, status, lead: mine > theirs ? "me" : theirs > mine ? "them" : "level", left: 7 - played, both: days.filter((x) => x.me && x.them).length };
}
// one shared count, never a score between the two of you: no winner, no lead (strategy minutes §19)
export function duelLine(s, other) {
  if (s.status === "pending") return "Waiting for an answer";
  if (s.status === "upcoming") return "Starts tomorrow";
  const together = s.mine + s.theirs, side = s.both ? `, ${s.both} day${s.both === 1 ? "" : "s"} side by side` : "";
  if (s.status === "done") return `Together: ${together} of 14${side}. Nice week, you two.`;
  return `Together: ${together} of 14 · ${s.left} day${s.left === 1 ? "" : "s"} left${side}`;
}
export function duelHtml(d, now = Date.now()) {
  const s = d.status === "pending" ? duelScore({}, now) : duelScore(d, now), who = esc(d.other_name);
  const pend = d.status === "pending";
  return `<li class="st-duel${s.status === "done" ? " done" : ""}"><span class="st-duelh"><b>${esc(d.habit)} with ${who}</b><small>${esc(pend ? (d.i_challenged ? `Waiting for ${d.other_name} to accept` : `${d.other_name} asked you to pair up for a week`) : duelLine(s, d.other_name))}</small></span>
    ${pend ? (d.i_challenged ? `<button type="button" class="btn btn-ghost lg btn-sm" data-duel="${Number(d.id)}" data-ok="0"><span>Withdraw</span></button>` : `<span class="st-duelb"><button type="button" class="btn btn-light lg btn-sm" data-duel="${Number(d.id)}" data-ok="1"><span>Accept</span></button><button type="button" class="btn btn-ghost lg btn-sm" data-duel="${Number(d.id)}" data-ok="0"><span>Not now</span></button></span>`)
      : `<span class="st-duelrow" aria-label="${esc(`Together: ${s.mine + s.theirs} of 14 days`)}">${s.days.map((x) => `<i class="${x.me ? "m" : ""}${x.them ? " t" : ""}${x.future ? " f" : ""}" title="${x.d}"></i>`).join("")}</span>`}</li>`;
}

// ---------- the hall of fame ----------
export const LEGACY = {
  days_100: (v) => ["100 days in one week", "The first week the club passed a hundred days together"],
  days_250: () => ["250 days in one week", "A quarter of a thousand, together"],
  days_500: () => ["500 days in one week", "Five hundred days, one week"],
  days_1000: () => ["1,000 days in one week", "The thousand-day week"],
  members_10: () => ["Ten in a week", "The first week ten members showed up"],
  members_25: () => ["Twenty-five in a week", "A full room"],
  members_50: () => ["Fifty in a week", "A crowd"],
  run_50: (v) => [`${v} weeks running`, `The longest run of weeks with fifty days or more`],
};
const weekName = (w) => (w ? `week of ${new Date(`${w}T12:00:00`).toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" })}` : "");
export function hallHtml(rows = []) {
  const known = (rows || []).filter((r) => LEGACY[r.kind]);
  if (!known.length) return "";
  return `<div class="st-hall"><h4>${icon("award")}Club firsts</h4><ol>${known.map((r) => { const [t, s] = LEGACY[r.kind](r.value); return `<li><b>${esc(t)}</b><small>${esc(s)}${r.week ? ` · ${esc(weekName(r.week))}` : ""}</small></li>`; }).join("")}</ol></div>`;
}

// ---------- the shelf ----------
export const SHELF_CLUBS = ["reading", "study"];
export const SHELF_KINDS = { reading: [["book", "Book"], ["paper", "Paper"]], study: [["module", "Module"], ["book", "Book"], ["paper", "Paper"]] };
export function shelfHtml(club, { mine = null, peers = [], titles = [] } = {}) {
  if (!SHELF_CLUBS.includes(club)) return "";
  const what = club === "reading" ? "reading" : "studying";
  const others = (peers || []).filter((p) => !p.me);
  return `<div class="st-shelf"><h4>${icon("book")}The shelf</h4>
    ${mine ? `<div class="st-mine"><span><b>${what === "studying" && topicHref(mine.title) ? `<a class="st-topic" href="${esc(topicHref(mine.title))}">${esc(mine.title)}</a>` : esc(mine.title)}</b><small>${mine.hidden ? "Hidden after reports. Change the title to show it again." : `You're ${mine.progress}% through`}</small></span>
      <label class="st-prog"><span class="sr-only">How far through</span><input type="range" min="0" max="100" step="5" value="${Number(mine.progress) || 0}" data-shelfp></label>
      <button type="button" class="btn btn-ghost lg btn-sm" data-shelfset><span>Change</span></button></div>
      ${others.length ? `<ol class="st-peers">${others.map((p) => `<li><span><b>${esc(p.display_name)}</b><small>${Number(p.progress)}%</small></span><span class="st-bar"><i style="width:${Math.max(2, Math.min(100, Number(p.progress) || 0))}%"></i></span></li>`).join("")}</ol>` : `<p class="sub">No one else in the club is on this one yet.</p>`}`
      : `<button type="button" class="st-shelfq" data-shelfset><i class="st-plus" aria-hidden="true">+</i><span><b>What are you ${what} right now?</b><small>See how far along everyone on the same one is</small></span></button>`}
    ${titles.length ? `<div class="st-titles"><small>On the club's shelf</small>${titles.map((t) => { const on = !!mine && String(mine.title).toLowerCase() === String(t.title).toLowerCase(); return `<span class="st-tchip${on ? " on" : ""}"><button type="button" class="st-tadd" data-shelfpick="${esc(t.title)}" data-kind="${esc(t.kind)}" aria-pressed="${on}" aria-label="${esc(`${t.title}: ${Number(t.readers)} on it. ${on ? "On your shelf; tap to take it off" : "Put it on my shelf"}`)}"><i class="st-tplus" aria-hidden="true">${on ? "✓" : "+"}</i><span class="st-tname">${esc(t.title)}</span><b><em>Yours · </em>${Number(t.readers)} on it</b></button>${what === "studying" && topicHref(t.title) ? `<a class="st-tsearch" href="${esc(topicHref(t.title))}" aria-label="${esc(`Search ${t.title} in Gradify`)}" title="Lessons, questions and flashcards on it">${icon("search")}</a>` : ""}</span>`; }).join("")}</div>` : ""}</div>`;
}

// ---------- partners ----------
/** ripple only from five in the evening, when a habit you share is still open */
export const PING_FROM = 17;
export const canRipple = (now = Date.now()) => new Date(now).getHours() >= PING_FROM;
export function partnersHtml(rows = [], { now = Date.now() } = {}) {
  const late = canRipple(now);
  return `<div class="st-partners"><h4>${icon("people")}Accountability partners</h4>
    ${rows.length ? `<ul>${rows.map((p) => `<li><span><b>${esc(p.display_name)}</b><small>${p.mutual ? (p.can_ping ? (late ? "Still open tonight? Send a ripple" : "Ripples open from 5pm") : "Rippled today") : "Waiting for them to pick you too"}</small></span>
      ${p.mutual ? `<button type="button" class="btn btn-light lg btn-sm" data-ripple="${esc(p.user_id)}"${p.can_ping && late ? "" : " disabled"}>${icon("heartbeat")}<span>Ripple</span></button>` : ""}
      <button type="button" class="st-unp" data-unpartner="${esc(p.user_id)}" aria-label="Stop partnering with ${esc(p.display_name)}">${icon("x")}</button></li>`).join("")}</ul>` : `<p class="sub">Up to three friends who can nudge you when a habit's still open late.</p>`}
    ${rows.length < 3 ? `<button type="button" class="btn btn-ghost lg btn-sm" data-partner-add><span>Pick a partner</span></button>` : ""}</div>`;
}
