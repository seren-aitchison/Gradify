/* The opening: 365 little goals as pearly discs, first a dome around you, then a ball, then the year. */
"use strict";

const WORDS = ["walk", "read 10 pages", "call mom", "drink water", "say no", "sleep early", "save $20", "post one", "journal", "dance", "write", "cook", "one drawer", "sunlight", "say thanks", "10 min"];
const FINAL_COUNTS = [72, 58, 54, 73, 64, 44];
let introRaf = 0;

function mix(a, b, t) {
  const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const x = h(a), y = h(b);
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
function ramp(stops, t) {
  const n = stops.length - 1, i = Math.min(n - 1, Math.floor(clamp(t, 0, 1) * n));
  return mix(stops[i], stops[i + 1], clamp(t, 0, 1) * n - i);
}
const STOPS = ["#f0508f", "#f791bd", "#f3bcd8", "#b993e6", "#8f8ae0", "#69b4d8"];

function discSprite(color, word) {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d");
  const gr = g.createRadialGradient(46, 36, 6, 64, 66, 66);
  gr.addColorStop(0, mix(color, "#ffffff", .6)); gr.addColorStop(.45, color); gr.addColorStop(1, mix(color, "#3a2a66", .28));
  g.fillStyle = gr; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill();
  g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 3; g.beginPath(); g.arc(64, 64, 55, 0, 7); g.stroke();
  g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.ellipse(44, 30, 24, 11, -.5, 0, 7); g.fill();
  if (word) {
    g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "600 25px Inter, sans-serif";
    const lines = word.length > 7 && word.includes(" ") ? [word.slice(0, word.lastIndexOf(" ")), word.slice(word.lastIndexOf(" ") + 1)] : [word];
    lines.forEach((l, i) => g.fillText(l, 64, 66 + (i - (lines.length - 1) / 2) * 27, 108));
  }
  return c;
}

/* points that spell the year, as a grid of dots */
function yearPoints(text) {
  const c = document.createElement("canvas"); c.width = 400; c.height = 120;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.font = "900 118px Inter, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 200, 64);
  const data = g.getImageData(0, 0, 400, 120).data;
  for (let step = 5; step < 14; step += .25) {
    const pts = [];
    for (let y = step / 2; y < 120; y += step) for (let x = step / 2; x < 400; x += step) if (data[((y | 0) * 400 + (x | 0)) * 4 + 3] > 128) pts.push([x - 200, y - 60]);
    if (pts.length <= 365) return { pts, step };
  }
  return { pts: [], step: 10 };
}

function playIntro() {
  const el = document.getElementById("intro");
  cancelAnimationFrame(introRaf);
  el.hidden = false; el.className = "";
  el.innerHTML = `<canvas></canvas><div class="i-count"><strong>0</strong><span>little goals</span></div>
    <ul class="i-legend">${CATS.map(c => `<li>${pearl(c.c)}${c.n}<b>0</b></li>`).join("")}</ul>
    <p class="i-line">One <em>big year.</em></p><button class="pill dark i-open">Open my year</button><button class="i-skip">Skip</button>`;
  const cv = el.querySelector("canvas"), g = cv.getContext("2d");
  const count = el.querySelector(".i-count strong"), legend = [...el.querySelectorAll(".i-legend b")];
  document.body.classList.add("opening");
  const close = () => { document.body.classList.remove("opening"); cancelAnimationFrame(introRaf); el.classList.add("gone"); setTimeout(() => { el.hidden = true; el.innerHTML = ""; }, 500); };
  el.querySelector(".i-open").onclick = close;
  el.querySelector(".i-skip").onclick = close;

  const { pts, step } = yearPoints(String(yearOf()));
  const xs = pts.map(p => p[0]), minX = Math.min(...xs), maxX = Math.max(...xs);
  const cache = new Map();
  const sprite = (color, word) => { const k = color + word; if (!cache.has(k)) cache.set(k, discSprite(color, word)); return cache.get(k); };
  const r = rng(3);
  /* sphere: a golden spiral from the far pole (pink) to the near one (blue) */
  const order = pts.map((_, i) => i).sort((a, b) => pts[a][0] - pts[b][0]);
  const discs = Array.from({ length: 365 }, (_, i) => {
    const t = (i + .5) / 365, z = -1 + t * 1.72, rr = Math.sqrt(1 - z * z), a = i * 2.39996;
    const color = ramp(STOPS, Math.round(t * 23) / 23);
    const slot = pts.length ? order[Math.floor(i / 365 * pts.length)] : 0;
    return { p: [Math.cos(a) * rr, Math.sin(a) * rr, z], color, word: WORDS[(i * 7) % WORDS.length], to: pts[slot] || [0, 0], jitter: r(), extra: i > 0 && Math.floor(i / 365 * pts.length) === Math.floor((i - 1) / 365 * pts.length) };
  });

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let start = null;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const seg = (t, a, b) => ease(clamp((t - a) / (b - a), 0, 1));

  function frame(now) {
    if (start === null) start = now;
    const t = still ? 9 : (now - start) / 1000;
    const w = el.clientWidth, h = el.clientHeight, k = Math.min(devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(w * k)) { cv.width = w * k; cv.height = h * k; }
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h);

    const pull = seg(t, .2, 3.4), morph = seg(t, 3.5, 5.4);
    const R0 = Math.min(w, h) * .46;
    const camZ = .6 + pull * 2.65;               /* from inside the ball to outside it */
    const F = Math.max(w, h) * .75 * (1 - pull) + R0 * 3.25 * pull;
    const spin = pull * 1.1 + Math.max(0, t - 3.2) * .5, cs = Math.cos(spin * .5), sn = Math.sin(spin * .5), cr = Math.cos(t * .12), sr = Math.sin(t * .12);
    const persp = z => F / Math.max(.12, camZ - z);
    const digitScale = Math.min(w * .82 / (maxX - minX || 1), h * .45 / 110);

    const list = [];
    discs.forEach(d => {
      let [x, y, z] = d.p;
      [x, y] = [x * cr - y * sr, x * sr + y * cr];
      if (pull > .45) { const a = seg(t, 1.8, 4); [x, z] = [x * Math.cos(a * spin * .45) + z * Math.sin(a * spin * .45), -x * Math.sin(a * spin * .45) + z * Math.cos(a * spin * .45)]; }
      const m = clamp(morph * 1.5 - d.jitter * .5, 0, 1);
      /* two tangents of the sphere give each disc its tilt */
      let n = [x, y, z], u = Math.abs(n[1]) > .95 ? [1, 0, 0] : [n[2], 0, -n[0]];
      const ul = Math.hypot(...u) || 1; u = u.map(v => v / ul);
      const v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
      const size = .135;
      const proj = (px, py, pz) => { const s = persp(pz); return [w / 2 + px * s, h / 2 + py * s]; };
      const c = proj(x, y, z), cu = proj(x + u[0] * size, y + u[1] * size, z + u[2] * size), cvv = proj(x + v[0] * size, y + v[1] * size, z + v[2] * size);
      let ax = cu[0] - c[0], ay = cu[1] - c[1], bx = cvv[0] - c[0], by = cvv[1] - c[1];
      if (ax < 0) { ax = -ax; ay = -ay; }
      if (by < 0) { bx = -bx; by = -by; }
      let X = c[0], Y = c[1], alpha = 1;
      if (m > 0) {
        const tx = w / 2 + d.to[0] * digitScale, ty = h / 2 + d.to[1] * digitScale, rad = step * digitScale * .52;
        const arc = Math.sin(m * Math.PI) * 60 * (d.jitter - .5);
        X += (tx - X) * m + arc; Y += (ty - Y) * m - arc;
        ax += (rad - ax) * m; ay *= 1 - m; bx *= 1 - m; by += (rad - by) * m;
        if (d.extra) alpha = 1 - m;
      }
      if (camZ - z < .16 && m < .1) return;
      list.push({ X, Y, ax, ay, bx, by, z: z * (1 - m), d, m, alpha, sh: cs + sn });
    });
    list.sort((a, b) => a.z - b.z);
    for (const q of list) {
      if (q.alpha <= 0) continue;
      const det = Math.abs(q.ax * q.by - q.ay * q.bx);
      if (det < 6 || Math.abs(q.X - w / 2) > w || Math.abs(q.Y - h / 2) > h) continue;
      g.save(); g.globalAlpha = q.alpha;
      g.transform(q.ax / 64, q.ay / 64, q.bx / 64, q.by / 64, q.X, q.Y);
      const color = q.m > .5 && pts.length ? ramp(["#f0508f", "#f3a9c8", "#a58fe0", "#69a8d8"], Math.round(((q.d.to[0] - minX) / (maxX - minX || 1)) * 16) / 16) : q.d.color;
      g.drawImage(sprite(color, q.m < .5 && det > 500 ? q.d.word : ""), -64, -64, 128, 128);
      g.restore();
    }

    const n = Math.round(10 + seg(t, 0, 5) * 355);
    count.textContent = n;
    legend.forEach((b, i) => b.textContent = Math.round(FINAL_COUNTS[i] * n / 365));
    el.classList.toggle("legend-off", t > 3.6);
    el.classList.toggle("ended", t > 5.4);
    if (!still && t < 6.5) introRaf = requestAnimationFrame(frame);
  }
  introRaf = requestAnimationFrame(frame);
}
