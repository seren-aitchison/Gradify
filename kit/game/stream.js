// Dots, together: the pure parts of the stream (no DOM, no network), shared by the dots board and the community page.
//   which club a habit belongs to, who a habit can be shared with, the 7-day strip a post carries, the post a check-in
//   makes, and the HTML of a stream card and a learner's profile.
// The rules themselves live in the database (supabase/migrations/20261206120000_dots_social.sql); this mirrors them so
// the page never offers what the server would refuse.
import { icon } from "../core/icons.js";
import { esc } from "../core/text.js";
import { PALETTE, DEFAULT_HUES, MONTHS, TRACKERS, CUSTOM_ICONS } from "./dots.js";
import { dayKey, DAY } from "./engine.js";

/** the stream's styles, loaded the first time a card is drawn (the dots board lives on many pages) */
export function streamCss() {
  if (typeof document === "undefined" || document.querySelector("link[data-stream-css]")) return;
  const l = Object.assign(document.createElement("link"), { rel: "stylesheet", href: new URL("../styles/stream.css", import.meta.url).href });
  l.setAttribute("data-stream-css", ""); document.head.append(l);
}

/** who can see a habit: no entry is just you */
export const AUDIENCES = [["", "Just me", "lock"], ["friends", "Friends", "people"], ["community", "Community", "globe"]];
export const audienceName = (a) => (AUDIENCES.find(([k]) => k === (a || ""))?.[1] || "Just me");
/** private trackers (Rate my day, Did I cry today?, Period) are never shared; the server refuses them too */
export const shareable = (t) => !!t && !t.sensitive && !["mood", "cry", "period"].includes(t.id);

export const CLUBS = [["study", "Study", "book"], ["reading", "Reading", "feather"], ["fitness", "Fitness", "dumbbell"], ["coding", "Coding", "cog"], ["creative", "Music and art", "music"], ["wellness", "Wellness", "leaf"]];
const CLUB_OF = { hours: "study", learning: "study", lessons: "study", flashcards: "study", questions: "study", mock: "study", phonefree: "wellness", workout: "fitness", sleep: "wellness", water: "wellness" };
const CLUB_WORDS = [[/read|book|page|chapter/i, "reading"], [/run|gym|walk|step|swim|yoga|sport|football|lift|cycle|workout|stretch/i, "fitness"], [/cod|program|python|javascript|leetcode|commit|kata/i, "coding"],
  [/guitar|piano|music|sing|draw|paint|art|sketch|write|writing|poem|craft|violin|drum|photo/i, "creative"], [/sleep|water|meditat|outside|journal|phone|walk|breath|vitamin/i, "wellness"], [/study|revis|lesson|homework|exam|flashcard|learn/i, "study"]];
/** the club a habit posts to: its own, or for a habit the learner made, a guess from its name (null if none fits) */
export function clubFor(t) {
  if (!t) return null;
  if (CLUB_OF[t.id]) return CLUB_OF[t.id];
  return CLUB_WORDS.find(([re]) => re.test(t.name || ""))?.[1] || null;
}

/** how many days a post's strip shows */
export const STRIP_DAYS = 14;
/** the last 14 days of a habit as bits: bit 0 is the day itself, bit i the day i days before */
export function stripFor(values, d, n = STRIP_DAYS) {
  const t = new Date(`${d}T12:00`).getTime(); let bits = 0;
  for (let i = 0; i < n; i++) if ((values.get(dayKey(t - i * DAY)) || 0) > 0) bits |= 1 << i;
  return bits || 1;
}
/** the strip as days, oldest first: [{ d, on }] */
export function stripDays(strip, d, n = STRIP_DAYS) {
  const t = new Date(`${d}T12:00`).getTime();
  return Array.from({ length: n }, (_, k) => { const i = n - 1 - k; return { d: dayKey(t - i * DAY), on: (strip & (1 << i)) !== 0 }; });
}
export const stripCount = (strip, n = STRIP_DAYS) => { let c = 0; for (let i = 0; i < n; i++) if (strip & (1 << i)) c++; return c; };

/** "Track this": someone's habit onto your own dots board (gradify.dots). A built-in tracker is pinned; anything
 *  else becomes a habit of your own with the same name, icon and colour (or the one you already have by that name).
 *  Private trackers are never adopted from anyone. Returns { D, id, name, added } */
export function adoptHabit(D = {}, p = {}, { now = Date.now() } = {}) {
  const pinned = [...(D.pinned || [])], custom = [...(D.custom || [])], built = TRACKERS[p.tracker];
  if (built) {
    if (built.sensitive) return { D, id: null, name: built.name, added: false };
    if (pinned.includes(built.id)) return { D, id: built.id, name: built.name, added: false };
    return { D: { ...D, pinned: [...pinned, built.id] }, id: built.id, name: built.name, added: true };
  }
  const name = String(p.habit || "").trim().slice(0, 32);
  if (!name) return { D, id: null, name: "", added: false };
  const mine = custom.find((c) => c.name.trim().toLowerCase() === name.toLowerCase());
  if (mine) return pinned.includes(mine.id) ? { D, id: mine.id, name: mine.name, added: false } : { D: { ...D, pinned: [...pinned, mine.id] }, id: mine.id, name: mine.name, added: true };
  const id = `c:${Math.floor(now).toString(36)}`;
  const row = { id, name, icon: CUSTOM_ICONS.includes(p.icon) ? p.icon : "check", hue: PALETTE[p.hue] ? p.hue : "plum", mode: "yesno" };
  return { D: { ...D, custom: [...custom, row], pinned: [...pinned, id] }, id, name, added: true };
}

/** the row a check-in posts. tracker, the day, its value and every day's values; label is what the day says ("2h") */
export function postFor(t, d, { values = new Map(), label = "", caption = "", hue, lesson = false } = {}) {
  return { tracker: t.id, habit: String(t.name || "Habit").slice(0, 40), icon: t.icon || "check", hue: hue || t.hue || DEFAULT_HUES[t.id] || "indigo",
    club: clubFor(t), day: d, label: String(label || "").slice(0, 24), caption: String(caption || "").trim().slice(0, 140),
    strip: stripFor(values, d), proof: lesson ? "lesson" : "tap" };
}

/** "Today", "Yesterday", "Mon 30 Nov" */
export function dayWord(d, now = Date.now()) {
  const today = dayKey(now); if (d === today) return "Today";
  if (d === dayKey(now - DAY)) return "Yesterday";
  return new Date(`${d}T12:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}
const hex = (h) => (PALETTE[h] || PALETTE.indigo).hex;
const initial = (name) => esc((String(name || "?").trim()[0] || "?").toUpperCase());
// a learner's colour, the same everywhere they appear (from their id)
export function personHue(id = "") { let h = 0; for (const c of String(id)) h = (h * 31 + c.charCodeAt(0)) >>> 0; const k = Object.keys(PALETTE); return k[h % k.length]; }
export const avatar = (id, name, cls = "") => `<span class="st-av ${cls}" style="--a:${hex(personHue(id))}" aria-hidden="true">${initial(name)}</span>`;

/** a post on the stream. p: a dot_feed row; opts: { now, blocked } */
export function cardHtml(p, { now = Date.now() } = {}) {
  const days = stripDays(Number(p.strip) || 1, p.day), run = stripCount(Number(p.strip) || 1), c = hex(p.hue);
  return `<article class="st-card" data-post="${esc(p.id)}" style="--c:${c}">
    <header>${avatar(p.user_id, p.name)}<div><button type="button" class="st-who" data-profile="${esc(p.user_id)}">${esc(p.mine ? "You" : p.name)}</button>
      <small>${esc(dayWord(p.day, now))}${p.verified ? ` · <span class="st-ver" title="Backed up by Gradify activity that day">${icon("check")}Verified</span>` : ""}${p.slip_name ? ` · <span class="st-slipb" title="Posted within two hours of someone they follow">${icon("people")}In ${esc(p.slip_name)}'s slipstream</span>` : ""}</small></div></header>
    <div class="st-body"><span class="st-hab">${icon(p.icon || "check")}</span><div><b>${esc(p.habit)}</b>${p.label ? `<span class="st-val">${esc(p.label)}</span>` : ""}</div>
      <span class="st-run"><b>${run}</b>/${days.length} days</span>
      <div class="st-strip" role="img" aria-label="${esc(`${run} of the last ${days.length} days`)}">${days.map((x) => `<i class="${x.on ? "on" : ""}${x.d === p.day ? " now" : ""}" title="${esc(new Date(`${x.d}T12:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }))}"></i>`).join("")}</div></div>
    ${p.caption ? `<p class="st-cap">${esc(p.caption)}</p>` : ""}
    <footer>${p.mine ? `<span class="st-kn">${Number(p.kudos) ? `${icon("flame")}${Number(p.kudos)} kudos` : "No kudos yet"}</span><button type="button" class="st-more" data-del="${esc(p.id)}">Delete</button>`
      : `<button type="button" class="st-kudos" data-kudos="${esc(p.id)}" aria-pressed="${!!p.kudoed}">${icon("flame")}<span>${p.kudoed ? "Kudos given" : "Give kudos"}</span>${Number(p.kudos) ? `<b>${Number(p.kudos)}</b>` : ""}</button>
        <button type="button" class="st-track" data-track="${esc(p.tracker)}" data-th="${esc(p.habit)}" data-ti="${esc(p.icon || "check")}" data-tc="${esc(p.hue || "")}" title="${esc(`Add ${p.habit} to your own dots`)}">${icon("sparkles")}<span>Track this</span></button>
        <button type="button" class="st-more" data-report="${esc(p.id)}">Report</button><button type="button" class="st-more" data-block="${esc(p.user_id)}">Block</button>`}</footer></article>`;
}

/** a year of story levels ({ day: lvl }) as twelve rows of dots */
export function storyRows(story = {}, year = new Date().getFullYear(), now = Date.now()) {
  const today = dayKey(now);
  return MONTHS.map((m, mi) => `<div class="st-srow"><span>${m}</span><div>${Array.from({ length: new Date(year, mi + 1, 0).getDate() }, (_, i) => {
    const d = dayKey(new Date(year, mi, i + 1, 12).getTime());
    return `<i class="${d > today ? "f" : `l${story[d] || 0}`}"></i>`;
  }).join("")}</div></div>`).join("");
}

/** a learner's profile. pr: dot_profile's answer */
export function profileHtml(pr, { now = Date.now() } = {}) {
  if (!pr) return `<p class="sub">This profile isn't available.</p>`;
  const habits = pr.habits || [], days = habits.reduce((n, h) => Math.max(n, h.days), 0), ver = habits.reduce((n, h) => n + h.verified, 0);
  const story = pr.story && Object.keys(pr.story).length ? pr.story : null, clubs = CLUBS.filter(([k]) => (pr.clubs || []).includes(k));
  const rel = pr.me ? "This is you" : pr.friends ? "Friends" : pr.following ? "Following" : "";
  return `<div class="st-prof">
    <header>${avatar(pr.user_id, pr.name, "lg")}<div><h3>${esc(pr.name)}</h3>${rel ? `<span class="st-rel">${icon(pr.friends ? "people" : "check")}${rel}</span>` : ""}</div></header>
    <dl class="st-pstats"><div><dt>Habits shared</dt><dd>${habits.length}</dd></div><div><dt>Best habit, days</dt><dd>${days}</dd></div><div><dt>Verified</dt><dd>${ver}</dd></div></dl>
    ${story ? `<section class="st-story"><h4>${new Date(now).getFullYear()} in dots</h4>${storyRows(story, new Date(now).getFullYear(), now)}</section>`
      : `<p class="sub st-quiet">${pr.me ? "Your story is just you. Share it from Story on your dots board." : "Their story isn't shared with you."}</p>`}
    ${habits.length ? `<section><h4>Habits</h4><ul class="st-habits">${habits.map((h) => `<li style="--c:${hex(h.hue)}"><span class="st-hab">${icon(h.icon || "check")}</span><b>${esc(h.habit)}</b><span>${h.days} day${h.days === 1 ? "" : "s"} this year</span><small>${h.week} this week</small></li>`).join("")}</ul></section>` : ""}
    ${clubs.length ? `<section><h4>Clubs</h4><div class="st-clubs">${clubs.map(([, n, ic]) => `<span>${icon(ic)}${esc(n)}</span>`).join("")}</div></section>` : ""}
    ${(pr.posts || []).length ? `<section><h4>Latest</h4><div class="st-list">${pr.posts.map((p) => cardHtml({ ...p, user_id: pr.user_id, name: pr.name, mine: pr.me }, { now })).join("")}</div></section>` : ""}
  </div>`;
}

// ---------- the board's game, in words: titles, a ghost to race, the shape of a life ----------
// a level's title, in the words of the habit's club: five tiers over the thirteen levels (kit/game/dots.js LEVELS)
const TITLES = {
  study: ["Fresher", "Scholar", "Bookish", "Professor", "Sage"],
  reading: ["Page-turner", "Bookworm", "Bibliophile", "Librarian", "Living library"],
  fitness: ["Warm-up", "Mover", "Athlete", "Iron will", "Legend"],
  coding: ["Hello world", "Tinkerer", "Builder", "Engineer", "Architect"],
  creative: ["Doodler", "Maker", "Artisan", "Virtuoso", "Maestro"],
  wellness: ["Seedling", "Sprout", "In bloom", "Oak", "Evergreen"],
  "": ["Starter", "Regular", "Steady", "Devoted", "Unbreakable"],
};
const TIER_AT = [1, 3, 5, 8, 11];   // the level each tier starts at
export function levelTitle(level, club = "") {
  const names = TITLES[club] || TITLES[""]; let i = 0;
  while (i + 1 < TIER_AT.length && level >= TIER_AT[i + 1]) i++;
  return { title: names[i], tier: i + 1, next: names[i + 1] || null, nextAt: TIER_AT[i + 1] ?? null };
}

/** the ghost: dots this month up to today against last month up to the same date (null early on or with nothing to race) */
export function ghostPace(values, now = Date.now()) {
  const t = new Date(now), y = t.getFullYear(), m = t.getMonth(), day = t.getDate();
  const count = (yy, mm, upto) => { let n = 0; const last = new Date(yy, mm + 1, 0).getDate(); for (let d = 1; d <= Math.min(upto, last); d++) if ((values.get(dayKey(new Date(yy, mm, d, 12).getTime())) || 0) > 0) n++; return n; };
  const py = m ? y : y - 1, pm = m ? m - 1 : 11, mine = count(y, m, day), ghost = count(py, pm, day);
  if (day < 3 || (!mine && !ghost)) return null;
  return { mine, ghost, diff: mine - ghost, month: new Date(py, pm, 1).toLocaleDateString("en-GB", { month: "long" }) };
}
export const ghostLine = (g) => !g ? "" : g.diff > 0 ? `${g.diff} dot${g.diff === 1 ? "" : "s"} ahead of your ${g.month} pace` : g.diff < 0 ? `${-g.diff} dot${g.diff === -1 ? "" : "s"} behind your ${g.month} pace` : `Level with your ${g.month} pace`;

/** the shape of a life: for each club, the days in the last `days` with a dot in any habit of it (private trackers never count) */
export function lifeShape(list, { now = Date.now(), days = 90 } = {}) {
  const by = Object.fromEntries(CLUBS.map(([k]) => [k, new Set()]));
  for (const { tracker, values } of list) {
    const c = shareable(tracker) && clubFor(tracker); if (!c) continue;
    for (let i = 0; i < days; i++) { const d = dayKey(now - i * DAY); if ((values.get(d) || 0) > 0) by[c].add(d); }
  }
  return CLUBS.map(([slug, name, ic]) => ({ slug, name, icon: ic, days: by[slug].size, share: by[slug].size / days }));
}

/** the "Studying now" strip at the top of the stream: friends in a study session right now (rows from dot_live_now) */
export function liveHtml(rows = [], { now = Date.now(), cheers = null } = {}) {
  const others = rows.filter((r) => !r.me), me = rows.find((r) => r.me);
  if (!others.length && !me) return "";
  const mins = (r) => Math.max(1, Math.round((now - new Date(r.started_at).getTime()) / 60000));
  // cheers (the third migration): a button on each friend's row, a count on your own; nothing until it's there
  const ch = (r) => cheers?.get(r.user_id) || { cheers: 0, cheered: false };
  const tail = (r) => !cheers ? "" : r.me ? (ch(r).cheers ? `<span class="st-cheers">${icon("flame")}${ch(r).cheers} cheer${ch(r).cheers === 1 ? "" : "s"}</span>` : "")
    : `<button type="button" class="st-cheer" data-cheer="${esc(r.user_id)}" ${ch(r).cheered ? "disabled" : ""} aria-label="${esc(ch(r).cheered ? `You cheered ${r.display_name}` : `Cheer ${r.display_name} on`)}">${icon("flame")}<span>${ch(r).cheered ? "Cheered" : "Cheer"}</span></button>`;
  return `<section class="st-live" aria-label="Studying now"><span class="st-lhead"><i class="st-pulse" aria-hidden="true"></i><b>Studying now</b><small>${others.length ? `${others.length} friend${others.length === 1 ? "" : "s"}` : "Just you so far"}</small></span>
    <ul>${[...(me ? [me] : []), ...others].map((r) => `<li${r.me ? ` class="me"` : ""}>${avatar(r.user_id, r.display_name)}<span><b>${r.me ? "You" : esc(r.display_name)}</b><small>${r.what ? `${esc(r.what)} · ` : ""}${mins(r)} min</small></span>${tail(r)}</li>`).join("")}</ul></section>`;
}

/** the slipstreams open to you: someone you follow posted in the last two hours; post the same habit to ride it */
export function slipHtml(rows = [], { now = Date.now() } = {}) {
  if (!rows.length) return "";
  const r = rows[0], ago = Math.max(1, Math.round((now - new Date(r.created_at).getTime()) / 60000)), left = Math.max(1, Math.round((new Date(r.closes_at).getTime() - now) / 60000));
  const more = rows.length - 1, leftWord = left >= 60 ? `${Math.floor(left / 60)}h ${String(left % 60).padStart(2, "0")}m` : `${left} min`;
  return `<a class="st-slip" href="/journey.html#dots" style="--c:${hex(r.hue)}"><span class="st-hab">${icon(r.icon || "check")}</span>
    <span><b>${esc(r.name)} logged ${esc(r.habit.toLowerCase())} ${ago} min ago</b><small>Post yours in the next ${leftWord} to ride their slipstream: +${SLIP_XP_SHOWN} XP${more ? ` · ${more} more open` : ""}</small></span>${icon("route")}</a>`;
}
const SLIP_XP_SHOWN = 15;   // kit/game/dots.js SLIP_XP

/** a club's quiet comeback spotlight: who's back after a week or more away */
export function spotlightHtml(rows = []) {
  if (!rows.length) return "";
  return `<div class="st-spot"><h4>${icon("route")}Welcome back</h4><ul>${rows.map((r) => `<li>${avatar(r.user_id, r.display_name)}<span><b>${esc(r.me ? "You" : r.display_name)}</b><small>back after ${r.away} days away</small></span></li>`).join("")}</ul></div>`;
}

/** the stamps a club earns together: its days this week across members, against the next milestone */
export const STAMPS = [25, 50, 100, 250, 500];
export function stampsHtml(weeks = [], { now = Date.now() } = {}) {
  const t = new Date(now); t.setHours(12, 0, 0, 0); t.setDate(t.getDate() - ((t.getDay() + 6) % 7));
  const thisWeek = dayKey(t.getTime()), cur = weeks.find((w) => String(w.week).slice(0, 10) === thisWeek) || { days: 0, members: 0 };
  const got = STAMPS.filter((s) => cur.days >= s), next = STAMPS.find((s) => cur.days < s), prev = got.at(-1) || 0;
  const past = weeks.filter((w) => String(w.week).slice(0, 10) !== thisWeek).map((w) => STAMPS.filter((s) => w.days >= s).at(-1)).filter(Boolean);
  const pct = next ? Math.round(((cur.days - prev) / (next - prev)) * 100) : 100;
  return `<div class="st-stamps"><div class="st-sthd"><h4>${icon("award")}Together this week</h4><small>${cur.days} day${cur.days === 1 ? "" : "s"} from ${cur.members} member${cur.members === 1 ? "" : "s"}</small></div>
    <div class="st-meter" role="progressbar" aria-label="${esc(next ? `${cur.days} of ${next} days to the next stamp` : "Every stamp this week")}" aria-valuemin="${prev}" aria-valuemax="${next || prev}" aria-valuenow="${cur.days}"><i style="width:${pct}%"></i></div>
    <ol class="st-stampr">${STAMPS.map((s) => `<li class="${cur.days >= s ? "on" : s === next ? "next" : ""}" title="${s} days together"><b>${s}</b></li>`).join("")}</ol>
    <small class="sub">${next ? `${next - cur.days} more day${next - cur.days === 1 ? "" : "s"} together for the ${next} stamp.` : "Every stamp this week. What a club."}${past.length ? ` Stamps in the last ${past.length === 1 ? "week" : `${past.length} weeks`}: ${past.join(", ")}.` : ""}</small></div>`;
}
