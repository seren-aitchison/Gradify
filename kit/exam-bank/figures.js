// The diagrams and data tables that go with exam questions, drawn from one line in a bank ("fig: kind | data"), so a
// figure sits beside its question as text. Every drawing has a text alternative that says what is shown.
//   table | Head, Head / cell, cell / …            line | x label | y label | Name: x,y x,y ; Name: x,y …
//   bar   | y label | name=value, name=value       series | 12 V | 4 Ω, 6 Ω        parallel | 12 V | 4 Ω, 6 Ω
//   triangle | base | height | slope               forces | right=600 N, left=200 N     chain | a > b > c
//   venn  | A | B | A only | both | B only | outside                                 cell | plant (labelled A to D)
//   heart | eye | leaf | neurone | bacterium | lens | magnet (no data)   ray | reflect or refract | 40 | 25
//   atom  | Na | 2,8,1     profile | reactants | products | peak     electrolysis | copper chloride solution
//   chromatogram | 8.0 | A=3.0, B=6.0     apparatus | titration or distillation     tree | Red, Blue | Red, Blue | 5/8, 3/8 | …four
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

const tag = (x, y, x2, y2, s) => `${l(x, y, x2, y2)}${t(x2 < x ? x2 - 10 : x2 + 10, y2 + 4, s, 'font-weight="700"')}`;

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
    return svg(330, 190, "A plant cell with four parts labelled A to D: A is the thick outer layer, B a round body near one side, C the large central space, D one of the small oval bodies with stripes",
      `<rect x="40" y="20" width="210" height="150" rx="14" fill="none" stroke="currentColor" stroke-width="5"/><rect x="48" y="28" width="194" height="134" rx="10" fill="rgba(11,122,105,.1)" stroke="currentColor"/><circle cx="85" cy="65" r="20" fill="rgba(70,65,255,.25)" stroke="currentColor"/><ellipse cx="160" cy="100" rx="55" ry="42" fill="var(--bg, #fff)" stroke="currentColor"/><g fill="#0b7a69"><ellipse cx="220" cy="52" rx="14" ry="8"/><ellipse cx="80" cy="140" rx="14" ry="8"/><ellipse cx="220" cy="142" rx="14" ry="8"/></g>`
      + tag(250, 30, 282, 20, "A") + tag(80, 60, 22, 36, "B") + tag(190, 100, 282, 100, "C") + tag(232, 144, 282, 165, "D"));
  },
  // labelled drawings: the letters are what questions ask about, the text alternative says where each one points
  heart() {
    const red = "rgba(229,33,83,.18)", blue = "rgba(70,65,255,.18)";
    return svg(340, 250, "Heart seen from the front with labels: A points to the upper chamber on the left of the page, B to the lower chamber on the right of the page, C to the large vessel arching from the top",
      `<path d="M95 80Q80 90 85 130Q95 200 180 232Q262 200 262 125Q264 82 232 76Q200 68 180 84Q150 66 95 80Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M96 84Q132 72 170 90V126H90Q86 100 96 84Z" fill="${blue}" stroke="currentColor"/><path d="M180 90Q214 72 248 84Q260 100 256 124H180Z" fill="${red}" stroke="currentColor"/><path d="M92 134H170V218Q105 190 92 134Z" fill="${blue}" stroke="currentColor"/><path d="M182 134H254Q250 194 190 220L182 214Z" fill="${red}" stroke="currentColor"/><path d="M186 92V40Q190 14 222 18Q250 22 248 56" fill="none" stroke="#e52153" stroke-width="14" stroke-linecap="round"/><path d="M160 90V44Q156 36 120 40" fill="none" stroke="#4641ff" stroke-width="12" stroke-linecap="round"/><path d="M112 80V34" stroke="#4641ff" stroke-width="12" stroke-linecap="round" fill="none"/>`
      + tag(110, 108, 30, 100, "A") + tag(222, 170, 306, 176, "B") + tag(232, 20, 306, 30, "C"));
  },
  eye() {
    return svg(340, 210, "Eye in cross-section with labels: A the clear bulge at the front, B the oval structure just behind the coloured ring, C the inner layer at the back",
      `<circle cx="178" cy="105" r="80" fill="none" stroke="currentColor" stroke-width="3"/><path d="M118 52Q70 105 118 158" fill="rgba(70,65,255,.12)" stroke="currentColor" stroke-width="3"/><path d="M118 52V84M118 126V158" stroke="#0b7a69" stroke-width="7" fill="none"/><ellipse cx="128" cy="105" rx="13" ry="28" fill="rgba(70,65,255,.25)" stroke="currentColor"/><path d="M206 36A73 73 0 0 1 206 174" fill="none" stroke="#e52153" stroke-width="6"/><path d="M254 118L310 134M250 134L306 152" stroke="currentColor" stroke-width="2"/>`
      + tag(95, 105, 30, 105, "A") + tag(128, 86, 70, 22, "B") + tag(250, 70, 306, 46, "C"));
  },
  leaf() {
    let cells = "";
    for (let i = 0; i < 9; i++) cells += `<rect x="${52 + i * 26}" y="52" width="22" height="58" rx="9" fill="rgba(11,122,105,.22)" stroke="currentColor"/><circle cx="${63 + i * 26}" cy="70" r="4" fill="#0b7a69"/><circle cx="${63 + i * 26}" cy="92" r="4" fill="#0b7a69"/>`;
    for (let i = 0; i < 7; i++) cells += `<circle cx="${66 + i * 34}" cy="${i % 2 ? 148 : 132}" r="15" fill="rgba(11,122,105,.14)" stroke="currentColor"/>`;
    return svg(340, 200, "Cross-section of a leaf with labels: A the top layer of flat cells, B the layer of tall cells beneath it, C the loosely packed rounded cells with air spaces",
      `<rect x="48" y="28" width="240" height="20" fill="none" stroke="currentColor"/><path d="M80 28V48M112 28V48M144 28V48M176 28V48M208 28V48M240 28V48" stroke="currentColor"/>${cells}<path d="M48 170H150M186 170H288M48 186H150M186 186H288" stroke="currentColor"/>`
      + tag(280, 38, 318, 30, "A") + tag(276, 80, 318, 80, "B") + tag(270, 138, 318, 144, "C"));
  },
  neurone() {
    return svg(340, 150, "A neurone with labels: A the branched ends on the left, B the cell body with its nucleus, C the fatty covering along the long fibre",
      `<circle cx="80" cy="75" r="30" fill="rgba(70,65,255,.15)" stroke="currentColor" stroke-width="2"/><circle cx="80" cy="75" r="9" fill="#4641ff"/><path d="M58 55L30 28M50 75H18M58 95L30 122M40 38L20 42M36 115L40 138" stroke="currentColor" stroke-width="2.5" fill="none"/><path d="M110 75H292M292 75L322 52M292 75H326M292 75L322 98" stroke="currentColor" stroke-width="2.5" fill="none"/>`
      + [130, 182, 234].map((x) => `<rect x="${x}" y="64" width="42" height="22" rx="11" fill="rgba(11,122,105,.3)" stroke="currentColor"/>`).join("")
      + tag(30, 30, 80, 14, "A") + tag(96, 100, 126, 130, "B") + tag(204, 86, 214, 126, "C"));
  },
  bacterium() {
    return svg(340, 160, "A bacterial cell with labels: A the outer wall, B the long loop of DNA loose inside, C a small ring of DNA",
      `<rect x="60" y="35" width="200" height="90" rx="45" fill="rgba(11,122,105,.1)" stroke="currentColor" stroke-width="5"/><path d="M110 70Q140 50 160 76T205 80Q190 105 160 92T110 70Z" fill="none" stroke="#4641ff" stroke-width="3"/><circle cx="232" cy="70" r="11" fill="none" stroke="#e52153" stroke-width="3"/><path d="M260 80Q290 66 300 90T332 84" fill="none" stroke="currentColor" stroke-width="2"/>`
      + tag(90, 40, 40, 20, "A") + tag(150, 92, 130, 148, "B") + tag(234, 62, 280, 24, "C"));
  },
  // ray diagrams, drawn with the angles to the normal given
  ray(kind, inDeg, outDeg) {
    const rad = (d) => (d * Math.PI) / 180, at = (d, len, down) => [165 + len * Math.sin(rad(d)), 100 + (down ? 1 : -1) * len * Math.cos(rad(d))];
    const [ix, iy] = at(-inDeg, 85, false), [ox, oy] = at(Number(outDeg), 85, kind === "refract");
    return svg(340, 200, kind === "refract" ? `A ray passes from air into glass. The angle of incidence is ${inDeg} degrees and the angle of refraction is ${outDeg} degrees` : `A ray reflects from a flat mirror. The angle of incidence is ${inDeg} degrees`,
      `${kind === "refract" ? `<rect x="40" y="100" width="250" height="90" fill="rgba(70,65,255,.1)"/>${t(70, 92, "air")}${t(70, 118, "glass")}` : ""}${l(40, 100, 290, 100)}${l(165, 20, 165, 185, 'stroke-dasharray="5 4" opacity=".6"')}${l(ix, iy, 165, 100, 'style="color:#e52153" stroke="#e52153"')}<line x1="165" y1="100" x2="${ox}" y2="${oy}" stroke="#e52153" stroke-width="2"/>${t(148, 62, `${inDeg}°`)}${t(186, kind === "refract" ? 150 : 62, kind === "refract" ? "r" : "?")}${t(200, 18, "normal")}`);
  },
  lens() {
    return svg(340, 180, "A convex lens with a ray parallel to the axis bending through the focus, a ray through the centre going straight, and an upright arrow as the object beyond the focus",
      `${l(10, 100, 330, 100)}<ellipse cx="170" cy="100" rx="10" ry="70" fill="rgba(70,65,255,.14)" stroke="currentColor"/>${l(60, 100, 60, 55)}<path d="M55 63L60 52L65 63Z" fill="currentColor"/><path d="M60 55H170L300 152.5M60 55L300 153" fill="none" stroke="#e52153" stroke-width="1.8"/><circle cx="110" cy="100" r="3"/><circle cx="230" cy="100" r="3"/>${t(110, 118, "F")}${t(230, 90, "F")}${t(60, 118, "object")}`);
  },
  magnet() {
    const loop = (h) => `<path d="M100 90C60 ${90 - h} 280 ${90 - h} 240 90" fill="none" stroke="currentColor" opacity=".7"/><path d="M100 90C60 ${90 + h} 280 ${90 + h} 240 90" fill="none" stroke="currentColor" opacity=".7"/>`;
    return svg(340, 180, "A bar magnet with north on the left and south on the right, and curved field lines looping from one end to the other",
      `${loop(46)}${loop(86)}<rect x="100" y="76" width="70" height="28" fill="rgba(229,33,83,.3)" stroke="currentColor"/><rect x="170" y="76" width="70" height="28" fill="rgba(70,65,255,.3)" stroke="currentColor"/>${t(135, 95, "N")}${t(205, 95, "S")}`);
  },
  // electrons in shells: atom | Na | 2,8,1
  atom(label, shells) {
    const counts = list(shells).map(Number);
    return svg(340, 190, `Electron shell diagram of ${label}: shells hold ${counts.join(", ")} electrons`,
      `<circle cx="170" cy="95" r="17" fill="rgba(70,65,255,.2)" stroke="currentColor"/>${t(170, 100, label)}` + counts.map((n, s) => { const r = 34 + s * 19; return `<circle cx="170" cy="95" r="${r}" fill="none" stroke="currentColor" opacity=".5"/>` + Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; return `<circle cx="${(170 + r * Math.cos(a)).toFixed(1)}" cy="${(95 + r * Math.sin(a)).toFixed(1)}" r="4.5" fill="#4641ff"/>`; }).join(""); }).join(""));
  },
  // a reaction profile: energies of reactants and products (any units), and the height of the peak
  profile(reactants, products, peak) {
    const Y = (v) => 160 - (v / Number(peak)) * 130, r = Y(Number(reactants)), p = Y(Number(products));
    return svg(340, 200, `Reaction profile: reactants at ${reactants}, peak at ${peak}, products at ${products}`,
      `${l(40, 20, 40, 175)}${l(40, 175, 320, 175)}<path d="M50 ${r}H110C145 ${r} 150 ${Y(Number(peak))} 175 ${Y(Number(peak))}S215 ${p} 250 ${p}H310" fill="none" stroke="#4641ff" stroke-width="3"/>${t(80, r - 8, "reactants")}${t(280, p - 8, "products")}${t(190, 192, "Progress of reaction")}<text font-size="13" fill="currentColor" text-anchor="middle" transform="translate(24 98) rotate(-90)">Energy</text>`);
  },
  electrolysis(solution) {
    return svg(340, 200, `Electrolysis of ${solution}: two electrodes joined to a d.c. supply dip into the liquid. X is the electrode joined to the positive terminal, Y to the negative`,
      `<path d="M70 70V180H270V70" fill="none" stroke="currentColor" stroke-width="2.5"/><rect x="72" y="100" width="196" height="78" fill="rgba(70,65,255,.12)"/><rect x="112" y="55" width="14" height="100" fill="currentColor"/><rect x="214" y="55" width="14" height="100" fill="currentColor"/>${l(119, 55, 119, 28)}${l(119, 28, 155, 28)}${l(185, 28, 221, 28)}${l(221, 28, 221, 55)}${l(155, 14, 155, 42)}${l(185, 20, 185, 36, 'stroke-width="4"')}${t(148, 14, "+")}${t(195, 14, "−")}${t(95, 90, "X", 'font-weight="700"')}${t(248, 90, "Y", 'font-weight="700"')}${t(170, 196, solution)}`);
  },
  chromatogram(solvent, spots) {
    const ds = list(spots).map((s) => s.split("=")), front = Number(solvent), Y = (d) => 160 - (d / front) * 130;
    return svg(340, 200, `Chromatogram: solvent front ${solvent} cm above the start line. ${ds.map(([n, d]) => `Spot ${n} at ${d} cm`).join(", ")}`,
      `<rect x="80" y="14" width="180" height="176" fill="none" stroke="currentColor"/>${l(80, 160, 260, 160)}${l(80, 30, 260, 30, 'stroke-dasharray="5 4"')}${t(298, 34, `${solvent} cm`)}${t(294, 164, "start")}${ds.map(([n, d], i) => `<ellipse cx="${120 + i * 55}" cy="${Y(Number(d))}" rx="12" ry="8" fill="${COLOURS[i % 3]}"/>${t(120 + i * 55, 178, n)}${t(150 + i * 55, Y(Number(d)) + 4, d)}`).join("")}`);
  },
  apparatus(name) {
    if (name === "distillation") return svg(340, 200, "Simple distillation: a flask of liquid heated, a thermometer at the top, a sloping condenser cooled by water, and a beaker collecting liquid. X labels the sloping tube",
      `<circle cx="80" cy="130" r="42" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M42 148Q80 160 118 148Q108 172 80 172T42 148Z" fill="rgba(70,65,255,.25)"/><path d="M70 90V45H90V90M90 62L250 140M90 78L244 154" fill="none" stroke="currentColor" stroke-width="2"/><path d="M122 70L232 124L222 144L112 90Z" fill="rgba(70,65,255,.1)" stroke="currentColor"/>${l(80, 25, 80, 70, 'stroke="#e52153"')}<path d="M250 140V165M235 150V188H285V150" fill="none" stroke="currentColor" stroke-width="2"/>${t(80, 192, "heat")}${tag(180, 108, 214, 70, "X")}`);
    return svg(340, 210, "Titration apparatus: a burette with a tap clamped above a conical flask on a white tile. X labels the burette, Y the flask",
      `<rect x="158" y="10" width="18" height="118" fill="none" stroke="currentColor" stroke-width="2"/><rect x="160" y="45" width="14" height="80" fill="rgba(70,65,255,.25)"/>${l(150, 134, 184, 134, 'stroke-width="4"')}${l(167, 128, 167, 148)}<path d="M155 148H179V158L215 196H119L155 158Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M135 180H199L215 196H119Z" fill="rgba(229,33,83,.2)"/>${l(90, 200, 245, 200, 'stroke-width="3"')}${tag(176, 60, 240, 50, "X")}${tag(198, 180, 260, 160, "Y")}`);
  },
  // two-stage probability tree: tree | First | Second | p for first | p for second after each
  tree(first, second, p, q) {
    const [a, b] = list(first), [c, d] = list(second), [p1, p2] = list(p), [q1, q2, q3, q4] = list(q);
    const branch = (x1, y1, x2, y2, label, prob) => `${l(x1, y1, x2, y2)}${t((x1 + x2) / 2, (y1 + y2) / 2 - 6, prob)}${t(x2 + 26, y2 + 4, label)}`;
    return svg(340, 210, `Tree diagram. First: ${a} ${p1}, ${b} ${p2}. After ${a}: ${c} ${q1}, ${d} ${q2}. After ${b}: ${c} ${q3}, ${d} ${q4}.`,
      branch(10, 105, 110, 55, a, p1) + branch(10, 105, 110, 155, b, p2) + branch(162, 55, 262, 28, c, q1) + branch(162, 55, 262, 80, d, q2) + branch(162, 155, 262, 130, c, q3) + branch(162, 155, 262, 186, d, q4));
  },
};

/** The HTML for a figure line, or "" when there is none. An unknown kind throws, so a typo fails the tests. */
export function figureHtml(spec) {
  if (!spec) return "";
  const [kind, ...args] = spec.split(" | ");
  return `<figure class="xg">${KINDS[kind.trim()](...args.map((x) => x.trim()))}</figure>`;
}
