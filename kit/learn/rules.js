// Gradify Learn's rules (docs/LEARN.md). Pure: no DOM, no storage. Tests: tests/learn.test.mjs.

export const DEFAULT_SKILLS = [
  { label: "Helping others", icon: "🤝", value: 1 }, { label: "Persistence", icon: "🧗", value: 1 }, { label: "Teamwork", icon: "🧩", value: 1 },
  { label: "On task", icon: "🎯", value: 1 }, { label: "Kindness", icon: "💛", value: 1 }, { label: "Great question", icon: "❓", value: 1 },
  { label: "Off task", icon: "💤", value: -1 }, { label: "Interrupting", icon: "🔊", value: -1 }, { label: "Not ready", icon: "🎒", value: -1 },
];
export const ICONS = ["⭐", "🤝", "🧗", "🧩", "🎯", "💛", "❓", "📚", "✏️", "🧹", "🌱", "🏃", "🎨", "🎵", "💤", "🔊", "🎒", "⏰"];
export const ATTENDANCE = { present: "Present", absent: "Absent", late: "Late", left: "Left early" };
export const WORK_KINDS = { photo: "Photo", video: "Video", voice: "Voice recording", drawing: "Drawing", journal: "Journal" };

export const dayOf = (at) => String(at || "").slice(0, 10);
export const inRange = (at, from, to) => { const d = dayOf(at); return (!from || d >= from) && (!to || d <= to); };
export const total = (points) => points.reduce((a, p) => a + p.value, 0);

/** points as { positive, needs, net, bySkill: [{ label, icon, value (summed), count }] } within a date range */
export function summarize(points, { from = "", to = "" } = {}) {
  const by = new Map(); let positive = 0, needs = 0;
  for (const p of points) {
    if (!inRange(p.at, from, to)) continue;
    if (p.value > 0) positive += p.value; else needs -= p.value;
    const k = by.get(p.label) || { label: p.label, icon: p.icon, value: 0, count: 0, up: p.value > 0 };
    k.value += p.value; k.count++; by.set(p.label, k);
  }
  return { positive, needs, net: positive - needs, bySkill: [...by.values()].sort((a, b) => Math.abs(b.value) - Math.abs(a.value)) };
}

/** points per week, oldest first, for the last `weeks` weeks ending on `today` */
export function trend(points, today, weeks = 8) {
  const end = Date.parse(`${today}T00:00:00Z`);
  const out = Array.from({ length: weeks }, (_, i) => ({ from: new Date(end - ((weeks - i) * 7 - 1) * 864e5).toISOString().slice(0, 10), positive: 0, needs: 0 }));
  for (const p of points) {
    const w = weeks - 1 - Math.floor((end - Date.parse(`${dayOf(p.at)}T00:00:00Z`)) / (7 * 864e5));
    if (w >= 0 && w < weeks) { if (p.value > 0) out[w].positive += p.value; else out[w].needs -= p.value; }
  }
  return out;
}

export function donutSvg(positive, needs, size = 140) {
  const all = positive + needs, r = 52, c = 2 * Math.PI * r, share = all ? positive / all : 0;
  const ring = (colour, len, off) => `<circle cx="70" cy="70" r="${r}" fill="none" stroke="${colour}" stroke-width="22" stroke-dasharray="${len.toFixed(1)} ${(c - len).toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" transform="rotate(-90 70 70)"/>`;
  return `<svg class="ln-donut" viewBox="0 0 140 140" width="${size}" height="${size}" role="img" aria-label="${all ? `${Math.round(share * 100)}% positive: ${positive} positive, ${needs} needs work` : "No points yet"}">
    ${all ? ring("#16a34a", share * c, 0) + ring("#f97316", (1 - share) * c, share * c) : ring("#8884", c, 0)}<text x="70" y="78" text-anchor="middle" font-size="24" font-weight="700" fill="currentColor">${all ? `${Math.round(share * 100)}%` : "0"}</text></svg>`;
}

export const csvCell = (v) => { v = String(v ?? ""); if (/^[=+\-@\t\r]/.test(v)) v = `'${v}`; return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };
export const csv = (rows) => rows.map((r) => r.map(csvCell).join(",")).join("\r\n");

/** the class report: a row per student, points and attendance within the range */
export function reportRows(cls, range = {}) {
  const head = ["Student", "Positive", "Needs work", "Total", ...Object.values(ATTENDANCE)];
  return [head, ...cls.students.map((s) => {
    const sum = summarize(cls.points.filter((p) => p.student === s.id), range), att = cls.attendance.filter((a) => a.student === s.id && inRange(a.day, range.from, range.to));
    return [s.nick, sum.positive, sum.needs, sum.net, ...Object.keys(ATTENDANCE).map((k) => att.filter((a) => a.status === k).length)];
  })];
}

/** "Sam + Alex" lines → [["sam","alex"], …] */
export const parseAvoid = (text) => String(text || "").split("\n").map((l) => l.split(/[+,&]/).map((x) => x.trim().toLowerCase()).filter(Boolean)).filter((l) => l.length > 1);

/**
 * Random groups of about `size`, never putting two people from one `avoid` line together. A lone leftover joins
 * another group. Returns { groups, ok }: ok is false when the rules can't all be kept.
 */
export function makeGroups(names, size, avoid = [], rand = Math.random) {
  const n = names.length, s = Math.max(2, Math.min(size || 2, n || 2));
  const count = n ? Math.max(1, n % s === 1 ? Math.floor(n / s) : Math.ceil(n / s)) : 0;
  const clash = (g, x) => avoid.some((set) => set.includes(x.toLowerCase()) && g.some((y) => set.includes(y.toLowerCase())));
  let best = null, bad = Infinity;
  for (let attempt = 0; attempt < 200 && bad; attempt++) {
    const pool = [...names];
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const groups = Array.from({ length: count }, () => []); let broken = 0;
    for (const x of pool) {
      const bySize = [...groups].sort((a, b) => a.length - b.length);
      let g = bySize.find((q) => !clash(q, x) && q.length <= bySize[0].length);
      if (!g) g = bySize.find((q) => !clash(q, x) && q.length < Math.ceil(n / count));
      if (!g) { g = bySize[0]; broken++; }
      g.push(x);
    }
    if (broken < bad) { best = groups; bad = broken; }
  }
  return { groups: best || [], ok: bad === 0 };
}

export const fmtClock = (seconds) => { const s = Math.max(0, Math.floor(seconds)); return `${s >= 3600 ? `${Math.floor(s / 3600)}:` : ""}${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };

/** is it outside the teacher's hours? quiet from "16:00" to "08:00" wraps midnight */
export function isQuiet(from, to, now = new Date()) {
  if (!/^\d\d:\d\d$/.test(from || "") || !/^\d\d:\d\d$/.test(to || "") || from === to) return false;
  const t = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  return from < to ? t >= from && t < to : t >= from || t < to;
}

/** an event as a calendar file with a reminder the day before */
export function eventIcs({ id, title, date, time = "" }) {
  const clean = (s) => String(s).replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n");
  const d = date.replaceAll("-", ""), start = time ? `DTSTART:${d}T${time.replace(":", "")}00` : `DTSTART;VALUE=DATE:${d}`;
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gradify//Learn//EN", "BEGIN:VEVENT", `UID:${id}@getgradify.com`, `DTSTAMP:${d}T000000Z`, start, `SUMMARY:${clean(title)}`,
    "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${clean(title)}`, "TRIGGER:-P1D", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}
/** events in date order from today, from posts of kind "event" */
export const upcoming = (posts, today) => posts.filter((p) => p.kind === "event" && p.data?.date >= today).sort((a, b) => a.data.date.localeCompare(b.data.date));

export const LANGS = ["af", "ar", "bg", "bn", "ca", "cs", "cy", "da", "de", "el", "en", "es", "et", "fa", "fi", "fr", "ga", "gu", "he", "hi", "hr", "hu", "id", "it", "ja", "kn", "ko", "lt", "lv", "mr", "ms", "nl", "no", "pa", "pl", "pt", "ro", "ru", "sk", "sl", "so", "sv", "sw", "ta", "te", "th", "tl", "tr", "uk", "ur", "vi", "zh"];
export const langName = (code, inLang = "en") => { try { return new Intl.DisplayNames([inLang], { type: "language" }).of(code); } catch { return code; } };

/** a home goal's progress from the parent's log: { done, of } */
export const goalProgress = (goal, log = []) => ({ done: Math.min(goal.target, log.filter((l) => l.at >= goal.since).reduce((a, l) => a + l.value, 0)), of: goal.target });
