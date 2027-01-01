/* The cloud sky with its strings of pearls, painted once per window size. */
"use strict";

function paintSky() {
  const cv = document.getElementById("sky"), w = innerWidth, h = innerHeight, k = Math.min(devicePixelRatio || 1, 2);
  cv.width = w * k; cv.height = h * k;
  const g = cv.getContext("2d"); g.scale(k, k);
  const night = S.night, r = rng(21);
  const base = g.createLinearGradient(0, 0, w, h * .7);
  (night ? ["#232a55", "#39356b", "#6a4a7e"] : ["#b9d6fa", "#d3dcf6", "#efd3e8"]).forEach((c, i) => base.addColorStop(i / 2, c));
  g.fillStyle = base; g.fillRect(0, 0, w, h);

  /* each cloud is a mound of small soft puffs, lit from above, so no single circle shows */
  const soft = (x, y, rad, rgb, a) => {
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(.55, `rgba(${rgb},${a * .85})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill();
  };
  const bank = (top, n, size, light, shade) => {
    for (let i = 0; i < n; i++) {
      const cx = (i + r()) / n * w * 1.2 - w * .1, cy = h * top + Math.sin(cx / w * 7 + top * 9) * h * .05 + r() * h * .12;
      const R0 = size * (.6 + r() * .8);
      soft(cx, cy + R0 * .5, R0 * 1.3, shade, .75);
      for (let j = 0; j < 22; j++) {
        const a = Math.PI + r() * Math.PI, d = r() * R0, x = cx + Math.cos(a) * d * 1.3, y = cy + Math.sin(a) * d * .7;
        const rad = R0 * (.22 + r() * .3) * (1.2 - d / R0 * .5);
        soft(x, y + rad * .25, rad, shade, .45);
        soft(x - rad * .1, y - rad * .12, rad * .86, light, .8);
      }
    }
  };
  const s = Math.max(60, Math.min(w, h) * .13);
  if (night) {
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255,255,255,${.2 + r() * .6})`; g.beginPath(); g.arc(r() * w, r() * h * .6, r() * 1.3, 0, 7); g.fill(); }
    bank(.72, 14, s, "150,132,196", "92,82,148"); bank(.9, 18, s, "176,150,206", "110,94,160");
  } else {
    bank(.60, 11, s, "255,240,249", "203,192,237");
    bank(.76, 15, s, "255,255,255", "186,205,242");
    bank(.94, 18, s * 1.1, "255,255,255", "198,212,245");
  }
  const floor = g.createLinearGradient(0, h * .84, 0, h);
  floor.addColorStop(0, night ? "rgba(110,94,160,0)" : "rgba(233,238,253,0)"); floor.addColorStop(1, night ? "rgba(110,94,160,.9)" : "rgba(238,242,254,.95)");
  g.fillStyle = floor; g.fillRect(0, h * .8, w, h * .2);

  const bead = (x, y, rad) => {
    const gr = g.createRadialGradient(x - rad * .35, y - rad * .4, rad * .1, x, y, rad);
    gr.addColorStop(0, "#fff"); gr.addColorStop(.55, night ? "#d9cfee" : "#f7e9f3"); gr.addColorStop(1, night ? "#8f84bb" : "#c9bfe0");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill();
  };
  const string = (x0, y0, x1, y1, sag, rad) => {
    const len = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(len / (rad * 2.1));
    for (let i = 0; i <= n; i++) { const t = i / n; bead(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag, rad); }
  };
  string(-20, h * .74, w * .27, h * 1.04, -30, 5);
  string(w * .26, h * .96, w * .44, h * 1.03, -h * .09, 5);
  string(w * .68, h * 1.03, w + 20, h * .74, h * .03, 6);
  for (let i = 0; i < 16; i++) bead(r() * w, r() * h, 2 + r() * (i < 4 ? 12 : 6));
}
