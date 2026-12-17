// Gradify Visual Learning Engine: clinical renderers (nursing, medicine, pharmacy, dentistry, veterinary, health).
// Same visual language as the business renderers: tinted cards, thin strokes, small grey notes, a wide layout for the
// lesson column and a narrow one for phones. Each renderer recomputes what the picture claims.
//
//   scorecard  a scoring tool built from components (Glasgow Coma Scale, MUST, Waterlow-style tools): each component's
//              scores are a run of whole numbers with no gaps or repeats, and the total range the lesson states is
//              recomputed from the components
//   bands      a measurement cut into bands (NEWS2 parameter scores, BMI, blood pressure, AKI or CKD stages): bands are
//              in order, touch without gaps or overlaps, and every worked reading the spec claims ("SpO2 93% scores
//              2") is placed in its band and compared with that band's value
import { register, text, wrap, col, f1, check, COLOURS as C } from "./renderers.js";

const norm = (s) => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[–—−]/g, "-").replace(/\s+/g, " ");
/** the terms a diagram uses must be in the lesson it sits in */
function grounded(spec, lessonText) {
  const terms = spec.terms || [], t = norm(lessonText || "");
  if (!lessonText) return check("every term on the diagram is in the lesson", terms.length > 0, `${terms.length} terms listed`);
  const miss = terms.filter((x) => !t.includes(norm(x)));
  return check("every term on the diagram is in the lesson", terms.length > 0 && !miss.length, miss.length ? `not in the lesson: ${miss.join("; ")}` : `${terms.length} terms found in the lesson text`);
}
const fit = (s, w, size) => wrap(String(s ?? ""), Math.max(4, Math.floor((w - 14) / (size * 0.56))));
function card(x, y, w, label, sub, { colour = "a1", size = 13, fill = 0.12, weight = 700, h: fixedH, align = "middle", minH = 0 } = {}) {
  const ls = label ? fit(label, w, size) : [], ss = sub ? fit(sub, w, size - 1.5) : [];
  const lh = size * 1.25, sh = (size - 1.5) * 1.25, inner = ls.length * lh + ss.length * sh + (ls.length && ss.length ? 5 : 0);
  const h = fixedH ?? Math.max(minH, inner + 16), top = y + (h - inner) / 2, cx = align === "start" ? x + 9 : x + w / 2;
  let s = `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="9" fill="${col(colour)}" fill-opacity="${fill}" stroke="${col(colour)}" stroke-opacity=".55" stroke-width="1.3"/>`;
  ls.forEach((l, i) => { s += text(cx, top + lh / 2 + i * lh, l, { size, weight, anchor: align }); });
  ss.forEach((l, i) => { s += text(cx, top + ls.length * lh + (ls.length ? 5 : 0) + sh / 2 + i * sh, l, { size: size - 1.5, weight: 500, anchor: align, fill: C.soft }); });
  return { s, h };
}
const heading = (spec, W) => (spec.heading ? text(W / 2, 18, spec.heading, { size: 14, weight: 700, fill: C.soft }) : "");
const top0 = (spec) => (spec.heading ? 34 : 10);
const TONES = ["a1", "a5", "a4", "a3", "a2"];

// ================================================================ scorecard
// spec: components: [{label, short, colour, rows: [{score, label}] highest first}], total: {min, max, label},
//   note: a line under the card (e.g. "A GCS of 8 or less: the airway may be at risk")
function scorecard(spec, W, narrow) {
  const comps = spec.components, size = narrow ? 12.5 : 13;
  let s = heading(spec, W), y = top0(spec);
  const badge = (x, yy, score, c) => `<circle cx="${f1(x)}" cy="${f1(yy)}" r="11" fill="${col(c)}" fill-opacity=".16" stroke="${col(c)}" stroke-width="1.3"/>` + text(x, yy + 0.5, String(score), { size: 12.5, weight: 700 });
  const column = (c, x, w, yy, i) => {
    const colour = c.colour || TONES[i % TONES.length];
    const head = card(x, yy, w, c.label, c.short ? `${c.short}: ${Math.min(...c.rows.map((r) => r.score))} to ${Math.max(...c.rows.map((r) => r.score))}` : null, { colour, size: size + 0.5, fill: 0.16 });
    let out = head.s, ry = yy + head.h + 6;
    for (const r of c.rows) {
      const ls = fit(r.label, w - 34, size - 0.5), rh = Math.max(28, ls.length * (size * 1.2) + 10);
      out += `<rect x="${f1(x)}" y="${f1(ry)}" width="${f1(w)}" height="${f1(rh)}" rx="7" fill="${C.panel}" stroke="${C.grid}" stroke-width="1"/>`;
      out += badge(x + 16, ry + rh / 2, r.score, colour);
      ls.forEach((l, j) => { out += text(x + 34, ry + rh / 2 + (j - (ls.length - 1) / 2) * size * 1.2, l, { size: size - 0.5, anchor: "start" }); });
      ry += rh + 4;
    }
    return { s: out, bottom: ry };
  };
  if (narrow) {
    comps.forEach((c, i) => { const r = column(c, 8, W - 16, y, i); s += r.s; y = r.bottom + 10; });
  } else {
    const gap = 10, w = (W - 16 - gap * (comps.length - 1)) / comps.length;
    let bottom = y;
    comps.forEach((c, i) => { const r = column(c, 8 + i * (w + gap), w, y, i); s += r.s; bottom = Math.max(bottom, r.bottom); });
    y = bottom + 6;
  }
  if (spec.total) {
    const t = card(8, y, W - 16, `${spec.total.label || "Total"}: ${spec.total.min} to ${spec.total.max}`, spec.note || null, { colour: "a2", fill: 0.1, size });
    s += t.s; y += t.h + 6;
  }
  return { s, H: y + 4 };
}
function scorecardChecks(spec, lessonText) {
  const out = [];
  const runs = spec.components.map((c) => {
    const sc = c.rows.map((r) => r.score), sorted = [...sc].sort((a, b) => b - a);
    const whole = sc.every(Number.isInteger), desc = JSON.stringify(sc) === JSON.stringify(sorted), unique = new Set(sc).size === sc.length;
    const contiguous = sorted.every((v, i) => i === 0 || sorted[i - 1] - v === 1);
    return { c, ok: whole && desc && unique && contiguous, min: Math.min(...sc), max: Math.max(...sc) };
  });
  const bad = runs.filter((r) => !r.ok).map((r) => r.c.label);
  out.push(check("each component's scores run in whole steps, highest first, with no gaps or repeats", !bad.length, bad.length ? bad.join(", ") : runs.map((r) => `${r.c.short || r.c.label} ${r.min}–${r.max}`).join(", ")));
  if (spec.total) {
    const min = runs.reduce((t, r) => t + r.min, 0), max = runs.reduce((t, r) => t + r.max, 0);
    out.push(check("the total range is the sum of the components' ranges", spec.total.min === min && spec.total.max === max, `components give ${min} to ${max}; the card says ${spec.total.min} to ${spec.total.max}`));
  }
  for (const k of spec.claims || []) {
    // {name, picks: {E: "to sound", ...}, total}: a worked example scored from the card
    const got = Object.entries(k.picks).reduce((t, [short, label]) => t + (spec.components.find((c) => c.short === short)?.rows.find((r) => r.label === label)?.score ?? NaN), 0);
    out.push(check(k.name || `the worked example scores ${k.total}`, got === k.total, `scored ${got} from the card`));
  }
  out.push(grounded(spec, lessonText));
  return out;
}

// ================================================================ bands
// spec: quantity, units (shown after each number; not `unit`, which names the lesson's unit), step (the smallest difference between readings, e.g. 1 for whole percentages),
//   bands: [{min, max, label, value, note, tone}] lowest first; the first band may have no min and the last no max,
//   claims: [{x, value, name}] worked readings that must fall in a band showing that value
// Numbers keep the decimals the step implies (35.0, not 35, when step is 0.1), because band edges are read
// exactly; a unit made of words ("breaths/min") is set off by a space, a symbol ("%", "°C") is not.
const bandNum = (v, step) => { const dp = step && step < 1 ? Math.min(3, String(step).split(".")[1]?.length || 1) : 0; return dp ? Number(v).toFixed(dp) : String(v); };
const bandUnit = (u) => (u && /^[A-Za-z]/.test(u) ? ` ${u}` : u || "");
const rangeText = (b, unit, step) => b.label || (b.min == null ? `${bandNum(b.max, step)}${unit} or below` : b.max == null ? `${bandNum(b.min, step)}${unit} or above` : `${bandNum(b.min, step)}–${bandNum(b.max, step)}${unit}`);
function bands(spec, W, narrow) {
  const unit = bandUnit(spec.units), size = narrow ? 12.5 : 13, n = spec.bands.length;
  let s = heading(spec, W), y = top0(spec);
  if (spec.quantity) { s += text(8, y + 9, spec.quantity, { size: 12.5, weight: 700, anchor: "start", fill: C.soft }); y += 22; }
  const tone = (b, i) => b.tone || TONES[i % TONES.length];
  if (narrow) {
    spec.bands.forEach((b, i) => {
      const c = card(8, y, W - 16, `${rangeText(b, unit, spec.step)}${b.value != null ? `  →  ${b.value}` : ""}`, b.note, { colour: tone(b, i), size, align: "start", fill: 0.14 });
      s += c.s; y += c.h + 6;
    });
    return { s, H: y + 4 };
  }
  const gap = 4, w = (W - 16 - gap * (n - 1)) / n;
  const hs = spec.bands.map((b) => card(0, 0, w, rangeText(b, unit, spec.step), null, { size }).h), h = Math.max(46, ...hs);
  spec.bands.forEach((b, i) => {
    const x = 8 + i * (w + gap);
    s += card(x, y, w, rangeText(b, unit, spec.step), null, { colour: tone(b, i), size, h, fill: 0.2 }).s;
  });
  y += h + 8;
  const vs = spec.bands.map((b) => (b.value != null || b.note ? card(0, 0, w, b.value != null ? String(b.value) : "", b.note, { size }).h : 0)), vh = Math.max(...vs);
  if (vh) {
    spec.bands.forEach((b, i) => {
      const x = 8 + i * (w + gap);
      s += card(x, y, w, b.value != null ? String(b.value) : "", b.note, { colour: tone(b, i), size, h: vh, fill: 0.06 }).s;
    });
    y += vh + 6;
  }
  if (spec.valueLabel) { s += text(W / 2, y + 8, spec.valueLabel, { size: 12, weight: 600, fill: C.soft }); y += 20; }
  return { s, H: y + 4 };
}
function bandsChecks(spec, lessonText) {
  const out = [], B = spec.bands, step = spec.step ?? 1, eq = (a, b) => Math.abs(a - b) < step * 1e-6;
  const ends = B.every((b, i) => (b.min != null || i === 0) && (b.max != null || i === B.length - 1));
  const inner = B.every((b) => b.min == null || b.max == null || b.min <= b.max);
  const touch = B.every((b, i) => i === 0 || (B[i - 1].max != null && b.min != null && eq(b.min, B[i - 1].max + step)));
  out.push(check("bands run in order and touch, with no gaps or overlaps", ends && inner && touch, B.map((b) => rangeText(b, bandUnit(spec.units), spec.step)).join(" | ")));
  for (const k of spec.claims || []) {
    const b = B.find((b) => (b.min == null || k.x >= b.min - step * 1e-6) && (b.max == null || k.x <= b.max + step * 1e-6));
    out.push(check(k.name || `a reading of ${k.x}${spec.units || ""} gives ${k.value}`, b && String(b.value) === String(k.value), b ? `falls in ${rangeText(b, bandUnit(spec.units), spec.step)}, which shows ${b.value}` : "falls in no band"));
  }
  out.push(grounded(spec, lessonText));
  return out;
}

register({
  scorecard: { draw: scorecard, checks: scorecardChecks, widths: [700, 380] },
  bands: { draw: bands, checks: bandsChecks, widths: [700, 380] },
});
