// Confetti for the live quiz: a burst of paper in Gradify's brand colours, drawn on a throwaway canvas over the page.
// Nothing happens for people who've asked their device for less motion, or where there's no canvas.
export const PALETTE = ["#4641ff", "#8c27ca", "#ec3f8c", "#ff7a1a", "#ffc002", "#12b5a5"];

/** the pieces of one burst (pure, so it can be tested): position, velocity, size, colour, spin */
export function pieces(count, rand = Math.random, { x = 0.5, y = 0.35, power = 1 } = {}) {
  return Array.from({ length: count }, () => {
    const a = -Math.PI / 2 + (rand() - 0.5) * Math.PI * 0.9, v = (6 + rand() * 9) * power;
    return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: 6 + rand() * 7, h: 4 + rand() * 6, c: PALETTE[Math.floor(rand() * PALETTE.length)], r: rand() * 6.28, vr: (rand() - 0.5) * 0.4, round: rand() < 0.25 };
  });
}

const calm = () => { try { return !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches; } catch { return false; } };

/** throw confetti. `big` is for the end of a game. Returns false when it chose not to. */
export function confetti({ count = 90, big = false, x = 0.5, y = 0.35 } = {}) {
  const doc = globalThis.document; if (!doc?.body || calm()) return false;
  let cv, g; try { cv = doc.createElement("canvas"); g = cv.getContext?.("2d"); } catch { return false; }
  if (!g) return false;
  cv.setAttribute("aria-hidden", "true"); cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999";
  const W = (cv.width = globalThis.innerWidth || 800), H = (cv.height = globalThis.innerHeight || 600);
  doc.body.appendChild(cv);
  const ps = pieces(big ? count * 2 : count, Math.random, { x: x * W, y: y * H, power: big ? 1.35 : 1 });
  let frames = 0; const max = big ? 200 : 140;
  const step = () => {
    g.clearRect(0, 0, W, H); frames++;
    for (const p of ps) {
      p.vy += 0.32; p.vx *= 0.992; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.max(0, Math.min(1, (max - frames) / 40)); g.fillStyle = p.c;
      if (p.round) { g.beginPath(); g.arc(0, 0, p.w / 2, 0, 6.28); g.fill(); } else g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      g.restore();
    }
    if (frames < max) requestAnimationFrame(step); else cv.remove();
  };
  requestAnimationFrame(step); return true;
}
