// The diagrams and data tables that go with exam questions, drawn from one line in a bank ("fig: kind | data"), so a
// figure sits beside its question as text. Every drawing has a text alternative that says what is shown.
//   table | Head, Head / cell, cell / …            line | x label | y label | Name: x,y x,y ; Name: x,y …
//   bar   | y label | name=value, name=value       series | 12 V | 4 Ω, 6 Ω        parallel | 12 V | 4 Ω, 6 Ω
//   triangle | base | height | slope               forces | right=600 N, left=200 N     chain | a > b > c
//   venn  | A | B | A only | both | B only | outside                                 cell | plant (labelled A to D)
import { esc } from "../core/text.js";
const COLOURS = ["#4641ff", "#e52153", "#0b7a69"];
const t = (x, y, s, more = "") => `<text x="${x}" y="${y}" font-size="13" fill="currentColor" text-anchor="middle" ${more}>${esc(s)}</text>`;
const l = (x1, y1, x2, y2, more = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1.6" ${more}/>`;
const svg = (w, h, alt, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}">${body}</svg>`;
const list = (s) => s.split(",").map((x) => x.trim());
const nice = (max) => { const p = 10 ** Math.floor(Math.log10(max || 1)); return [1, 2, 4, 5, 6, 8, 10].map((m) => m * p).find((v) => v >= max); };

// axes with four gridlines; returns the drawing and the two scales
function axes(xMax, yMax, xLabel, yLabel, numbered = true, xMin = 0) {
  const X = (v) => 52 + ((v - xMin) / (xMax - xMin)) * 270, Y = (v) => 180 - (v / yMax) * 160;
  let out = l(52, 20, 52, 180) + l(52, 180, 322, 180);
  for (let i = 0; i <= 4; i++) {
    const y = (yMax / 4) * i, x = xMin + ((xMax - xMin) / 4) * i;
    out += `${l(52, Y(y), 322, Y(y), 'opacity=".14"')}${t(30, Y(y) + 4, +y.toFixed(3))}${numbered ? `${l(X(x), 20, X(x), 180, 'opacity=".14"')}${t(X(x), 196, +x.toFixed(3))}` : ""}`;
  }
  return { X, Y, out: `${out}${t(187, 214, xLabel)}<text font-size="13" fill="currentColor" text-anchor="middle" transform="translate(10 100) rotate(-90)">${esc(yLabel)}</text>` };
}

const KINDS = {
  table(data) {
    const rows = data.split(" / ").map(list);
    return `<table>${rows.map((r, i) => `<tr>${r.map((c) => (i ? `<td>${esc(c)}</td>` : `<th scope="col">${esc(c)}</th>`)).join("")}</tr>`).join("")}</table>`;
  },
  line(xLabel, yLabel, data) {
    const series = data.split(" ; ").map((s) => { const [name, pts] = s.split(": "); return { name, pts: pts.trim().split(" ").map((p) => p.split(",").map(Number)) }; });
    const all = series.flatMap((s) => s.pts), xs = all.map((p) => p[0]), lo = Math.min(...xs), hi = Math.max(...xs), far = lo > hi / 2; // years: the axis starts at the first one
    const a = axes(far ? hi : nice(hi), nice(Math.max(...all.map((p) => p[1]))), xLabel, yLabel, true, far ? lo : 0);
    const body = series.map((s, i) => `<polyline fill="none" stroke="${COLOURS[i]}" stroke-width="2.5"${i ? ' stroke-dasharray="7 4"' : ""} points="${s.pts.map(([x, y]) => `${a.X(x)},${a.Y(y)}`).join(" ")}"/>${s.pts.map(([x, y]) => `<circle cx="${a.X(x)}" cy="${a.Y(y)}" r="3" fill="${COLOURS[i]}"/>`).join("")}`).join("");
    const key = series.length > 1 ? series.map((s, i) => `<span><i style="background:${COLOURS[i]}"></i>${esc(s.name)}</span>`).join("") : "";
    return `${svg(340, 222, `Line graph of ${yLabel} against ${xLabel}. ${series.map((s) => `${s.name}: ${s.pts.map(([x, y]) => `${x}, ${y}`).join("; ")}`).join(". ")}`, a.out + body)}${key ? `<p class="xg-key">${key}</p>` : ""}`;
  },
  bar(yLabel, data) {
    const bars = list(data).map((b) => { const [n, v] = b.split("="); return [n, Number(v)]; }), a = axes(bars.length, nice(Math.max(...bars.map((b) => b[1]))), "", yLabel, false), w = 270 / bars.length;
    return svg(340, 222, `Bar chart of ${yLabel}: ${bars.map(([n, v]) => `${n} ${v}`).join(", ")}`, a.out + bars.map(([n, v], i) => `<rect x="${52 + i * w + w * 0.18}" y="${a.Y(v)}" width="${w * 0.64}" height="${180 - a.Y(v)}" rx="3" fill="${COLOURS[0]}"/>${t(52 + i * w + w / 2, 196, n)}`).join(""));
  },
  series(volts, data) {
    const rs = list(data), step = 240 / rs.length;
    return svg(330, 150, `Series circuit: a ${volts} supply with resistors of ${rs.join(" and ")}`,
      l(30, 40, 30, 120) + l(300, 40, 300, 120) + l(30, 120, 155, 120) + l(175, 120, 300, 120) + l(155, 105, 155, 135) + l(175, 112, 175, 128) + t(165, 148, volts) + l(30, 40, 300, 40)
      + rs.map((r, i) => `<rect x="${45 + i * step + step / 2 - 28}" y="30" width="56" height="20" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="1.6"/>${t(45 + i * step + step / 2, 22, r)}`).join(""));
  },
  parallel(volts, data) {
    const rs = list(data), h = 40 + rs.length * 44;
    return svg(330, h + 50, `Parallel circuit: a ${volts} supply with resistors of ${rs.join(" and ")} on separate branches`,
      l(40, 30, 40, h) + l(290, 30, 290, h) + l(40, h, 155, h) + l(175, h, 290, h) + l(155, h - 15, 155, h + 15) + l(175, h - 8, 175, h + 8) + t(165, h + 34, volts)
      + rs.map((r, i) => { const y = 34 + i * 44; return `${l(40, y, 290, y)}<rect x="137" y="${y - 10}" width="56" height="20" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="1.6"/>${t(165, y - 15, r)}`; }).join(""));
  },
  triangle(base, height, slope) {
    return svg(330, 190, `Right-angled triangle. Base ${base}, height ${height}, sloping side ${slope}. Not drawn accurately.`,
      `<path d="M60 150H260V30Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M246 150v-14h14" fill="none" stroke="currentColor"/>${t(160, 170, base)}${t(292, 95, height)}${t(140, 80, slope)}`);
  },
  forces(data) {
    const f = Object.fromEntries(list(data).map((x) => x.split("="))), ends = { right: [200, 90, 290, 90, 250, 78], left: [130, 90, 40, 90, 80, 78], up: [165, 65, 165, 14, 205, 30], down: [165, 115, 165, 166, 205, 154] };
    return svg(330, 180, `Forces on an object: ${Object.entries(f).map(([d, v]) => `${v} ${d}`).join(", ")}`,
      `<defs><marker id="xg-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs><rect x="130" y="65" width="70" height="50" rx="6" fill="rgba(70,65,255,.14)" stroke="currentColor"/>`
      + Object.entries(f).map(([d, v]) => { const [x1, y1, x2, y2, tx, ty] = ends[d]; return `${l(x1, y1, x2, y2, 'marker-end="url(#xg-a)"')}${t(tx, ty, v)}`; }).join(""));
  },
  chain(data) {
    const parts = data.split(" > "), h = parts.length * 46;
    return svg(330, h, `Flow diagram: ${parts.join(", then ")}`, parts.map((p, i) => `<rect x="55" y="${i * 46 + 4}" width="220" height="28" rx="8" fill="rgba(70,65,255,.1)" stroke="currentColor"/>${t(165, i * 46 + 23, p)}${i < parts.length - 1 ? l(165, i * 46 + 32, 165, i * 46 + 50) + `<path d="M160 ${i * 46 + 43}l5 7 5-7" fill="none" stroke="currentColor"/>` : ""}`).join(""));
  },
  venn(a, b, onlyA, both, onlyB, outside) {
    return svg(330, 190, `Venn diagram. ${a} only: ${onlyA}. Both: ${both}. ${b} only: ${onlyB}. Neither: ${outside}.`,
      `<rect x="10" y="22" width="310" height="160" fill="none" stroke="currentColor"/><circle cx="130" cy="105" r="65" fill="rgba(70,65,255,.1)" stroke="currentColor"/><circle cx="200" cy="105" r="65" fill="rgba(229,33,83,.1)" stroke="currentColor"/>${t(90, 16, a)}${t(240, 16, b)}${t(100, 110, onlyA)}${t(165, 110, both)}${t(232, 110, onlyB)}${t(296, 172, outside)}`);
  },
  cell() {
    const tag = (x, y, x2, y2, s) => `${l(x, y, x2, y2)}${t(x2 < x ? x2 - 10 : x2 + 10, y2 + 4, s, 'font-weight="700"')}`;
    return svg(330, 190, "A plant cell with four parts labelled A to D: A is the thick outer layer, B a round body near one side, C the large central space, D one of the small oval bodies with stripes",
      `<rect x="40" y="20" width="210" height="150" rx="14" fill="none" stroke="currentColor" stroke-width="5"/><rect x="48" y="28" width="194" height="134" rx="10" fill="rgba(11,122,105,.1)" stroke="currentColor"/><circle cx="85" cy="65" r="20" fill="rgba(70,65,255,.25)" stroke="currentColor"/><ellipse cx="160" cy="100" rx="55" ry="42" fill="var(--bg, #fff)" stroke="currentColor"/><g fill="#0b7a69"><ellipse cx="220" cy="52" rx="14" ry="8"/><ellipse cx="80" cy="140" rx="14" ry="8"/><ellipse cx="220" cy="142" rx="14" ry="8"/></g>`
      + tag(250, 30, 282, 20, "A") + tag(80, 60, 22, 36, "B") + tag(190, 100, 282, 100, "C") + tag(232, 144, 282, 165, "D"));
  },
};

/** The HTML for a figure line, or "" when there is none. An unknown kind throws, so a typo fails the tests. */
export function figureHtml(spec) {
  if (!spec) return "";
  const [kind, ...args] = spec.split(" | ");
  return `<figure class="xg">${KINDS[kind.trim()](...args.map((x) => x.trim()))}</figure>`;
}
