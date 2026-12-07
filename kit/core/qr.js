// A small QR code encoder: byte mode, error correction level M, versions 1–10 (up to 213 bytes, plenty for a link).
// Follows ISO/IEC 18004: Reed–Solomon over GF(256), the eight masks scored by the four penalty rules.
//   qrMatrix(text) → { size, at(x, y) }      qrSvg(text, { label }) → an <svg> string, crisp at any size
const EC_M = [null, [10, [[1, 16]]], [16, [[1, 28]]], [26, [[1, 44]]], [18, [[2, 32]]], [24, [[2, 43]]], [16, [[4, 27]]], [18, [[4, 31]]],
  [22, [[2, 38], [2, 39]]], [22, [[3, 36], [2, 37]]], [26, [[4, 43], [1, 44]]]];
const ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

// GF(256), polynomial 0x11d
const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
const mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);
function rsGen(n) { let g = [1]; for (let i = 0; i < n; i++) { const next = new Array(g.length + 1).fill(0); g.forEach((c, j) => { next[j] ^= c; next[j + 1] ^= mul(c, EXP[i]); }); g = next; } return g; }
function rsEc(data, n) {
  const g = rsGen(n), r = new Array(n).fill(0);
  for (const d of data) { const f = d ^ r[0]; r.shift(); r.push(0); if (f) for (let i = 0; i < n; i++) r[i] ^= mul(g[i + 1], f); }
  return r;
}
const bch = (v, poly, bits) => { let r = v << bits; const top = Math.floor(Math.log2(poly)); while (r && Math.floor(Math.log2(r)) >= top) r ^= poly << (Math.floor(Math.log2(r)) - top); return (v << bits) | r; };

function codewords(bytes, ver) {
  const [ecn, groups] = EC_M[ver], cap = groups.reduce((a, [n, k]) => a + n * k, 0);
  const bits = [], put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >> i) & 1); };
  put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); bytes.forEach((b) => put(b, 8));
  put(0, Math.min(4, cap * 8 - bits.length)); while (bits.length % 8) bits.push(0);
  const data = []; for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
  for (let p = 0; data.length < cap; p++) data.push(p % 2 ? 0x11 : 0xec);
  const blocks = []; let o = 0;
  for (const [n, k] of groups) for (let i = 0; i < n; i++) { const d = data.slice(o, o + k); o += k; blocks.push({ d, e: rsEc(d, ecn) }); }
  const out = [], most = Math.max(...blocks.map((b) => b.d.length));
  for (let i = 0; i < most; i++) for (const b of blocks) if (i < b.d.length) out.push(b.d[i]);
  for (let i = 0; i < ecn; i++) for (const b of blocks) out.push(b.e[i]);
  return out;
}

const MASKS = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0, (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0];

function build(ver, cw, mask) {
  const size = ver * 4 + 17, m = Array.from({ length: size }, () => new Array(size).fill(0)), fixed = Array.from({ length: size }, () => new Array(size).fill(false));
  const set = (x, y, v) => { if (x >= 0 && y >= 0 && x < size && y < size) { m[y][x] = v ? 1 : 0; fixed[y][x] = true; } };
  const finder = (cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); set(cx + dx, cy + dy, d !== 2 && d !== 4); } };
  finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
  for (let i = 8; i < size - 8; i++) { set(i, 6, i % 2 === 0); set(6, i, i % 2 === 0); }
  const al = ALIGN[ver];
  for (const ay of al) for (const ax of al) {
    if ((ax === 6 && ay === 6) || (ax === 6 && ay === size - 7) || (ax === size - 7 && ay === 6)) continue;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  }
  // format: level M (00) and the mask, BCH(15,5), xor 0x5412
  const fmt = bch((0 << 3) | mask, 0x537, 10) ^ 0x5412, fb = (i) => (fmt >> i) & 1;
  for (let i = 0; i < 6; i++) set(8, i, fb(i));
  set(8, 7, fb(6)); set(8, 8, fb(7)); set(7, 8, fb(8));
  for (let i = 9; i < 15; i++) set(14 - i, 8, fb(i));
  for (let i = 0; i < 8; i++) set(size - 1 - i, 8, fb(i));
  for (let i = 8; i < 15; i++) set(8, size - 15 + i, fb(i));
  set(8, size - 8, 1);   // the dark module
  if (ver >= 7) { const v = bch(ver, 0x1f25, 12); for (let i = 0; i < 18; i++) { const b = (v >> i) & 1, a = Math.floor(i / 3), c = size - 11 + (i % 3); set(a, c, b); set(c, a, b); } }
  // the data, in two-column zigzags from the bottom right, skipping the timing column
  const bits = []; cw.forEach((b) => { for (let i = 7; i >= 0; i--) bits.push((b >> i) & 1); });
  let k = 0, up = true;
  for (let x = size - 1; x > 0; x -= 2) {
    if (x === 6) x--;
    for (let j = 0; j < size; j++) {
      const y = up ? size - 1 - j : j;
      for (const xx of [x, x - 1]) if (!fixed[y][xx]) { const b = k < bits.length ? bits[k++] : 0; m[y][xx] = b ^ (MASKS[mask](xx, y) ? 1 : 0); }
    }
    up = !up;
  }
  return m;
}
function penalty(m) {
  const n = m.length; let p = 0;
  for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) { let run = 1; for (let j = 1; j <= n; j++) { const a = r ? m[j - 1]?.[i] : m[i][j - 1], b = j < n ? (r ? m[j][i] : m[i][j]) : -1; if (b === a) run++; else { if (run >= 5) p += run - 2; run = 1; } } }
  for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) { const c = m[y][x]; if (c === m[y][x + 1] && c === m[y + 1][x] && c === m[y + 1][x + 1]) p += 3; }
  const pat = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], tap = [...pat].reverse();
  for (let y = 0; y < n; y++) for (let x = 0; x <= n - 11; x++) for (const q of [pat, tap]) { if (q.every((v, i) => m[y][x + i] === v)) p += 40; if (q.every((v, i) => m[x + i][y] === v)) p += 40; }
  const dark = m.flat().reduce((a, b) => a + b, 0); p += Math.floor(Math.abs((dark * 100) / (n * n) - 50) / 5) * 10;
  return p;
}

/** the module grid for some text: { size, at(x, y) → true when dark } */
export function qrMatrix(text) {
  const bytes = [...new TextEncoder().encode(String(text))];
  let ver = 1; while (ver <= 10 && EC_M[ver][1].reduce((a, [n, k]) => a + n * k, 0) < bytes.length + (ver < 10 ? 2 : 3)) ver++;
  if (ver > 10) throw new Error("Too long for a QR code here");
  const cw = codewords(bytes, ver);
  let best = null, bp = Infinity;
  for (let mask = 0; mask < 8; mask++) { const m = build(ver, cw, mask), p = penalty(m); if (p < bp) { bp = p; best = m; } }
  return { size: best.length, at: (x, y) => best[y][x] === 1 };
}
/** an SVG of the code with a four-module quiet zone: one path, so it prints crisp at any size */
export function qrSvg(text, { label = "QR code" } = {}) {
  const q = qrMatrix(text), n = q.size + 8; let d = "";
  for (let y = 0; y < q.size; y++) for (let x = 0; x < q.size; x++) if (q.at(x, y)) d += `M${x + 4} ${y + 4}h1v1h-1z`;
  return `<svg class="qr" viewBox="0 0 ${n} ${n}" role="img" aria-label="${String(label).replace(/"/g, "&quot;")}" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
