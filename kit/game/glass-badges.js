// Milestones as liquid-glass squares (kit/game/glass-badges.css): a thick glossy rim, a dark well, and inside it dots,
// rings or a speckle that grow with the size of the milestone. Drawn here as SVG; nothing is loaded.
import { distance } from "../app/distance.js";
import { esc } from "../core/text.js";

export const glassCss = () => `<link rel="stylesheet" href="${new URL("glass-badges.css", import.meta.url).pathname}">`;
// rim: top-left to bottom-right; well: the two colours glowing inside, top and bottom; dot: the marks, top to bottom
const GLASS = {
  amber: { rim: ["#ffd04a", "#f4772e", "#e83e63"], well: ["#3b3207", "#5c0f16"], dot: ["#ffe436", "#ff9a3c"] },
  teal: { rim: ["#7cf58e", "#1fc3a0", "#1b9bea"], well: ["#06361f", "#06283c"], dot: ["#7dffb4", "#35dcf0"] },
  blue: { rim: ["#35e0ff", "#2f7df6", "#6a4cf0"], well: ["#052c3e", "#25094a"], dot: ["#5ff0ff", "#a58bff"] },
  violet: { rim: ["#7a7bff", "#a94fe6", "#f4509f"], well: ["#171452", "#4a0b30"], dot: ["#b7a0ff", "#ff74d8"] },
  green: { rim: ["#52ffa0", "#58d957", "#f0ea3c"], well: ["#05341d", "#2b3404"], dot: ["#66ffab", "#f3f552"] },
  lime: { rim: ["#f6ff45", "#a3df3c", "#2fd07c"], well: ["#323a04", "#063a22"], dot: ["#f4ff5a", "#57f08c"] },
  pink: { rim: ["#c85cff", "#e8509c", "#ff9d3c"], well: ["#2b0c4c", "#52160c"], dot: ["#e879ff", "#ffb24a"] },
  // a locked tile takes its colours from the panel, which turns light in the dark theme
  off: { rim: ["var(--off-r1, #57575e)", "var(--off-r2, #2c2c32)", "var(--off-r3, #1b1b20)"], well: ["var(--off-w1, #141417)", "var(--off-w2, #0b0b0d)"], dot: ["var(--off-d1, #a9a9b2)", "var(--off-d2, #62626a)"] },
};
// a point on the squircle of radius r about (60, 60), a fraction t of the way round
const at = (t, r) => { const a = t * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = r / (c ** 4 + s ** 4) ** 0.25; return [60 + k * c, 60 + k * s]; };
// little diamonds (Gradify's own mark for a counted step), set evenly round the well
const dots = (count, r, size, fill, fade = () => 1) => Array.from({ length: count }, (_, i) => { const [x, y] = at(i / count - 0.25, r), d = size * (0.8 + 0.45 * ((i * 7) % 5) / 5) * 1.7; return `<rect x="${(x - d / 2).toFixed(1)}" y="${(y - d / 2).toFixed(1)}" width="${d.toFixed(2)}" height="${d.toFixed(2)}" rx="${(d * 0.18).toFixed(2)}" transform="rotate(45 ${x.toFixed(1)} ${y.toFixed(1)})" fill="${fill}" opacity="${fade(i).toFixed(2)}"/>`; }).join("");
// Gradify's arches, nested: a few wide apart, or many packed close, above and below the number
const rings = (n, fill) => Array.from({ length: n }, (_, i) => { const r = 37 - (i * 17) / (n - 1), w = n > 6 ? 0.75 : 1.9; return `<path d="M${60 - r} 62V${56}a${r} ${r * 0.82} 0 0 1 ${2 * r} 0V62M${60 - r} 70v2a${r} ${r * 0.72} 0 0 0 ${2 * r} 0v-2" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" opacity="${n > 6 ? 0.8 : 0.95}"/>`; }).join("");
// a broad band of fine grains, scattered the same way every time
const speckle = (count, fill) => Array.from({ length: count }, (_, i) => { const t = (i * 0.618034) % 1, r = 23 + ((i * 0.754877) % 1) * 15, [x, y] = at(t, r); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.45 + ((i * 7) % 5) / 12).toFixed(2)}" fill="${fill}" opacity="${(0.4 + ((i * 11) % 7) / 11).toFixed(2)}"/>`; }).join("");
const track = (fill, o) => `<rect x="27" y="27" width="66" height="66" rx="17" fill="none" stroke="${fill}" stroke-width="1" stroke-dasharray="4 3" opacity="${o}"/>`;
function pattern(kind, need, fill) {
  if (kind === "run") return rings(need >= 10 ? 9 : 4, fill);
  if (need >= 500) return speckle(520, fill);
  if (need >= 100) return dots(32, 36, 1.3, fill) + dots(28, 30, 1.4, fill) + dots(20, 25, 1, fill, () => 0.8);
  if (need >= 50) return dots(32, 35, 1.4, fill) + dots(24, 28, 0.9, fill, (i) => (i % 3 ? 0.9 : 0.5));
  if (need >= 5) return track(fill, 0.75) + dots(8, 33, 2.2, fill);
  // the first one: a dashed track with one bright diamond at the top
  return track(fill, 0.55) + dots(1, 33, 4, fill);
}
const short = (n) => (n >= 1000 ? `${Number((n / 1000).toFixed(1))}k` : String(n));
// a square tile with small corners, seen nearly head on
const OUTER = "M36 9H84C104 9 111 16 111 36V86C111 106 104 113 84 113H36C16 113 9 106 9 86V36C9 16 16 9 36 9Z";
const INNER = "M39 21H81C95 21 99 25 99 39V82C99 96 95 100 81 100H39C25 100 21 96 21 82V39C21 25 25 21 39 21Z";
let uid = 0;
/** One glass square with its number. `tone` is a key of GLASS; `kind` "run" draws rings instead of dots. */
export function glassSquare(need, tone = "amber", kind = "count", label = short(need), icon = "") {
  const g = GLASS[tone] || GLASS.amber, id = `gb${++uid}`, off = tone === "off", shine = off ? 0.45 : 1;
  const line = (d, w, o, extra = "") => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" opacity="${(o * shine).toFixed(2)}"${extra}/>`;
  return `<svg class="gb-sq${off ? " is-off" : ""}" viewBox="0 0 120 124" aria-hidden="true" style="--glow:${off ? "transparent" : g.rim[1]}">
    <defs><linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset=".05" style="stop-color:${g.rim[0]}"/><stop offset=".5" style="stop-color:${g.rim[1]}"/><stop offset=".95" style="stop-color:${g.rim[2]}"/></linearGradient>
      <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset=".15" style="stop-color:${g.well[0]}"/><stop offset=".85" style="stop-color:${g.well[1]}"/></linearGradient>
      <linearGradient id="${id}d" gradientUnits="userSpaceOnUse" x1="0" y1="24" x2="0" y2="96"><stop offset="0" style="stop-color:${g.dot[0]}"/><stop offset="1" style="stop-color:${g.dot[1]}"/></linearGradient>
      <radialGradient id="${id}v" cx=".5" cy=".5" r=".55"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" style="stop-color:#000;stop-opacity:${off ? "var(--off-shade, .5)" : ".5"}"/></radialGradient>
      <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${(0.45 * shine).toFixed(2)}"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" style="stop-color:#000;stop-opacity:${off ? "var(--off-base, .4)" : ".4"}"/></linearGradient>
      <filter id="${id}b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.4"/></filter></defs>
    <g>
    <path d="${OUTER}" fill="url(#${id}r)"/><path d="${OUTER}" fill="url(#${id}s)"/>
    <path d="${OUTER}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="1.2"/>
    <path d="${INNER}" fill="url(#${id}w)" filter="url(#${id}b)"/><path d="${INNER}" fill="url(#${id}v)"/>
    <g>${icon ? "" : pattern(kind, need, `url(#${id}d)`)}</g>
    ${line("M15 42C15 24 24 15 42 15H66", 3, 0.85)}
    ${line("M15 40V84", 3, 0.6, ` filter="url(#${id}b)"`)}
    ${line("M78 15C96 15 105 24 105 42", 1.3, 0.55)}
    ${off ? "" : `<clipPath id="${id}h"><path d="${OUTER}"/></clipPath><linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#69bbff" stop-opacity="0"/><stop offset=".35" stop-color="#69bbff" stop-opacity=".55"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".65" stop-color="#f055dd" stop-opacity=".55"/><stop offset="1" stop-color="#ffc002" stop-opacity="0"/></linearGradient><g clip-path="url(#${id}h)" style="mix-blend-mode:overlay"><rect class="gb-holo" x="-70" y="-30" width="60" height="190" fill="url(#${id}f)"/></g>`}
    ${off ? "" : `<path d="M34 107H86" stroke="#f055dd" stroke-width="2.4" stroke-linecap="round"/><path d="M52 107H68" stroke="#ffc002" stroke-width="2.4"/><path d="M68 107H86" stroke="#69bbff" stroke-width="2.4" stroke-linecap="round"/>`}
    </g>
    ${icon ? `<path class="gb-ico" d="${icon}" transform="translate(32 33) scale(2.35)" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>` : `<text x="60" y="61" text-anchor="middle" dominant-baseline="central">${esc(label)}</text>`}</svg>`;
}
const toneFor = (m) => (m.run ? (m.of >= 30 ? "lime" : "green") : m.of >= 1000 ? "pink" : m.of >= 100 ? "violet" : m.of >= 50 ? "blue" : m.of >= 5 ? "teal" : "amber");

/** The panel: how many are earned, Earned or All, then each as a square with its date, its progress or a lock.
    items: { name, n, of, done, d?, date?, run? } */
export function milestonePanel(items, { title = "Milestones" } = {}) {
  const got = items.filter((m) => m.done).length, name = `gb-f${++uid}`;
  const card = (m, i) => { const started = m.done || m.n > 0 || i === items.findIndex((x) => !x.done), pct = Math.round((Math.min(m.n, m.of) / m.of) * 100);
    return `<li class="${m.done ? "got" : ""}${started ? "" : " off"}" title="${esc(m.d || m.name)}">${glassSquare(m.of, started ? toneFor(m) : "off", m.run ? "run" : "count")}<b>${esc(m.name)}</b>${m.done ? `<span>${esc(m.date || "Earned")}</span>` : started ? `<span class="gb-prog"><i><i style="width:${pct}%"></i></i>${pct}%</span>` : `<span>Locked</span>`}</li>`; };
  return `${glassCss()}<div class="gb dist-host">${distance("glass", 12)}<header><span class="gb-ic" aria-hidden="true"><i></i><i></i><i></i><i></i></span><div><h3>${esc(title)}</h3><p>${got} of ${items.length} earned</p></div>
    <fieldset><legend class="sr-only">Show</legend><label><input type="radio" name="${name}" value="earned"><span>Earned</span></label><label><input type="radio" name="${name}" value="all" checked><span>All</span></label></fieldset></header>
    <ul>${items.map(card).join("")}</ul>${got ? "" : `<p class="gb-none">Nothing earned yet: your first one is a single answer or lesson away.</p>`}</div>`;
}

/** The strip under the panel: the last fourteen weeks, each brighter the more days had study in them. */
export function weekStrip(days, now = Date.now()) {
  const have = new Set(days), key = (t) => new Date(t).toLocaleDateString("en-CA"), start = new Date(now); start.setHours(12, 0, 0, 0); start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const weeks = Array.from({ length: 14 }, (_, w) => { const from = start.getTime() - (13 - w) * 7 * 864e5; return { n: Array.from({ length: 7 }, (_, d) => have.has(key(from + d * 864e5))).filter(Boolean).length, month: new Date(from).toLocaleDateString("en-GB", { month: "short" }) }; });
  let best = 0, run = 0; for (const w of weeks) { run = w.n ? run + 1 : 0; best = Math.max(best, run); }
  const current = weeks.reduceRight((a, w, i) => (a.stop ? a : w.n ? { n: a.n + 1, stop: false } : { n: a.n, stop: i < 13 }), { n: 0, stop: false }).n;
  return `<div class="gb-weeks"><div><b>Weekly run</b><span>${current} ${current === 1 ? "week" : "weeks"} · best ${best}</span></div>
    <ol aria-label="Days studied in each of the last 14 weeks">${weeks.map((w, i) => `<li title="${w.n} days" style="--o:${w.n ? 0.3 + w.n / 10 : 0.09}"${i === 13 ? ` class="now"` : ""}><i></i><small>${i === 0 || weeks[i - 1].month !== w.month ? w.month : ""}</small></li>`).join("")}</ol></div>`;
}
