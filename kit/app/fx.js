// The showpiece effects, written for Gradify in the manner of the libraries in docs (animated shader backgrounds, a
// card that lights under the finger). Each does nothing where it can't run, and holds still for reduced motion.
const still = (win) => win.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const FRAG = `precision mediump float; uniform vec2 r; uniform float t;
float n(vec2 p){ return sin(p.x+sin(p.y*1.3+t*.7))*sin(p.y*1.1+sin(p.x*.9-t*.5)); }
void main(){ vec2 p=gl_FragCoord.xy/r.y*2.2;
  float a=n(p+t*.12), b=n(p*1.6-vec2(t*.09,t*.14)+3.1), c=n(p*.8+vec2(-t*.07,t*.05)+6.2);
  vec3 col=vec3(.23,.18,.82);
  col=mix(col,vec3(.49,.23,.93),smoothstep(-.5,.7,a));
  col=mix(col,vec3(.86,.15,.47),smoothstep(.05,.85,b));
  col=mix(col,vec3(1.,.45,.05),smoothstep(.35,.95,c)*.75);
  col+=.10*smoothstep(.45,.95,n(p*2.4+t*.2));
  gl_FragColor=vec4(col*.94,1.); }`;

/** A slow aurora of the Gradify colours behind `host`'s content. The CSS gradient stays where WebGL isn't there. */
export function aurora(host) {
  const doc = host?.ownerDocument, win = doc?.defaultView;
  if (!win || host.querySelector(":scope > .g-aurora")) return;
  const canvas = doc.createElement("canvas");
  const gl = canvas.getContext?.("webgl", { antialias: false, powerPreference: "low-power" });
  if (!gl) return;
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, "attribute vec2 v; void main(){ gl_Position=vec4(v,0.,1.); }"));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const v = gl.getAttribLocation(prog, "v"); gl.enableVertexAttribArray(v); gl.vertexAttribPointer(v, 2, gl.FLOAT, false, 0, 0);
  canvas.className = "g-aurora"; canvas.setAttribute("aria-hidden", "true");
  // soft colour needs few pixels: a third of the size is plenty, and kind to the battery
  canvas.width = Math.max(1, Math.round(host.clientWidth / 3)); canvas.height = Math.max(1, Math.round(host.clientHeight / 3));
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.uniform2f(gl.getUniformLocation(prog, "r"), canvas.width, canvas.height);
  const time = gl.getUniformLocation(prog, "t");
  host.prepend(canvas);
  const draw = (sec) => { gl.uniform1f(time, sec); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  draw(4);
  if (still(win)) return;
  let last = 0;
  const loop = (ms) => {
    if (!canvas.isConnected) { gl.getExtension("WEBGL_lose_context")?.loseContext(); return; }
    if (ms - last > 33) { last = ms; draw(4 + ms / 1000); }
    win.requestAnimationFrame(loop);
  };
  win.requestAnimationFrame(loop);
}

const CARDS = ".ph-tool, .sl-tile, .sj-tile, .ph-stat, .mini-folders > a, .pt-explore a, .rd-card";
let listening = false;
/** Under the finger a card tips towards the touch and a light follows it (one set of listeners for the whole app). */
export function touchLight(doc) {
  if (listening || !doc?.addEventListener || still(doc.defaultView)) return;
  listening = true;
  let card = null, spot = null;
  const move = (e) => {
    if (!card) return;
    const b = card.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
    card.style.transform = `perspective(700px) rotateX(${((0.5 - y) * 9).toFixed(2)}deg) rotateY(${((x - 0.5) * 9).toFixed(2)}deg)`;
    spot.style.background = `radial-gradient(140px circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, color-mix(in srgb, white 45%, transparent), transparent 70%)`;
  };
  const end = () => { if (!card) return; card.style.transform = ""; card.classList.remove("g-lit"); spot.remove(); card = spot = null; };
  doc.addEventListener("pointerdown", (e) => {
    end();
    card = e.target.closest?.(CARDS);
    if (!card) return;
    spot = doc.createElement("span"); spot.className = "g-spot"; spot.setAttribute("aria-hidden", "true");
    card.classList.add("g-lit"); card.append(spot); move(e);
  }, { passive: true });
  doc.addEventListener("pointermove", move, { passive: true });
  for (const type of ["pointerup", "pointercancel", "scroll"]) doc.addEventListener(type, end, { passive: true, capture: true });
}

/** A globe of the learner's topics: it turns by itself, a finger spins it, and a tap on a name opens the topic. */
export function topicGlobe(host, topics) {
  const doc = host?.ownerDocument, win = doc?.defaultView, canvas = doc?.createElement("canvas"), ctx = canvas?.getContext?.("2d");
  if (!ctx || !topics.length) return null;
  const size = Math.min(340, host.clientWidth || 340), dpr = Math.min(2, win.devicePixelRatio || 1), R = size * 0.4;
  canvas.width = canvas.height = Math.round(size * dpr); canvas.style.width = canvas.style.height = `${size}px`;
  canvas.className = "g-globe"; canvas.setAttribute("role", "img"); canvas.setAttribute("aria-label", `A globe of your topics: ${topics.map((t) => t.topic).join(", ")}`);
  host.append(canvas);
  // points spread evenly over a sphere (the golden spiral)
  const sphere = (n) => Array.from({ length: n }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r]; });
  const dust = sphere(360), names = sphere(topics.length);
  const HUE = { mastered: "#12b981", strong: "#f47230", progress: "#4f7cff", new: "#c04df0" };
  let yaw = 0.6, pitch = -0.25, speed = 0.0035, drag = null, moved = 0, spots = [];
  const turn = ([x, y, z]) => {
    const cx = x * Math.cos(yaw) + z * Math.sin(yaw), cz = z * Math.cos(yaw) - x * Math.sin(yaw);
    return [cx, y * Math.cos(pitch) - cz * Math.sin(pitch), y * Math.sin(pitch) + cz * Math.cos(pitch)];
  };
  const draw = () => {
    const dark = doc.documentElement.dataset.theme === "dark", ink = dark ? "236,238,250" : "30,32,56";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, size, size);
    const glow = ctx.createRadialGradient(size / 2, size / 2, R * 0.2, size / 2, size / 2, R * 1.35);
    glow.addColorStop(0, "rgba(124,77,255,.20)"); glow.addColorStop(0.7, "rgba(240,85,221,.08)"); glow.addColorStop(1, "rgba(124,77,255,0)");
    ctx.fillStyle = glow; ctx.fillRect(0, 0, size, size);
    for (const p of dust) { const [x, y, z] = turn(p); ctx.fillStyle = `rgba(${ink},${(0.14 + 0.42 * (z + 1) / 2).toFixed(2)})`; ctx.beginPath(); ctx.arc(size / 2 + x * R, size / 2 + y * R, 1.4 + z * 0.6, 0, 7); ctx.fill(); }
    spots = [];
    names.map((p, i) => [turn(p), topics[i]]).sort((a, b) => a[0][2] - b[0][2]).forEach(([[x, y, z], t]) => {
      const px = size / 2 + x * R * 1.08, py = size / 2 + y * R * 1.08, near = (z + 1) / 2;
      ctx.globalAlpha = 0.25 + 0.75 * near;
      ctx.fillStyle = HUE[t.level] || HUE.progress; ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 10 * near;
      ctx.beginPath(); ctx.arc(px, py, 3 + 3 * near, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
      const label = t.topic.length > 18 ? `${t.topic.slice(0, 17)}…` : t.topic;
      ctx.font = `600 ${(9 + 3.5 * near).toFixed(1)}px system-ui, sans-serif`; ctx.textAlign = "center"; ctx.fillStyle = `rgb(${ink})`;
      const half = ctx.measureText(label).width / 2, lx = Math.min(size - half - 4, Math.max(half + 4, px));
      ctx.fillText(label, lx, py - 10);
      if (z > 0) spots.push({ x: lx, y: py - 10, half, key: t.key });
    });
    ctx.globalAlpha = 1;
  };
  canvas.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; moved = 0; canvas.setPointerCapture?.(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; drag = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy);
    yaw += dx * 0.008; pitch = Math.max(-1.2, Math.min(1.2, pitch - dy * 0.008)); speed = Math.max(-0.05, Math.min(0.05, dx * 0.004)); draw();
  });
  const up = (e) => {
    if (!drag) return; drag = null;
    if (moved > 6 || e.type !== "pointerup") return;
    const b = canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
    const hit = spots.findLast((s) => Math.abs(x - s.x) < s.half + 8 && Math.abs(y - s.y + 4) < 16);
    if (hit) win.location.hash = `#/topic/${encodeURIComponent(hit.key)}`;
  };
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
  draw();
  if (still(win)) return canvas;
  const loop = () => { if (!canvas.isConnected) return; if (!drag) { yaw += speed; speed += (0.0035 - speed) * 0.03; draw(); } win.requestAnimationFrame(loop); };
  win.requestAnimationFrame(loop);
  return canvas;
}

/** A burst of coloured paper from `from`, once: the end of a session. */
export function burst(from) {
  const doc = from?.ownerDocument, win = doc?.defaultView;
  if (!win || still(win)) return;
  const layer = doc.createElement("div"); layer.className = "g-burst"; layer.setAttribute("aria-hidden", "true");
  const b = from.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2;
  const hues = ["#4641ff", "#f055dd", "#ff5600", "#ffc002", "#40d4b1"];
  for (let i = 0; i < 46; i++) {
    const s = doc.createElement("i"), a = (i / 46) * Math.PI * 2, far = 90 + ((i * 53) % 120);
    s.style.cssText = `left:${cx}px;top:${cy}px;background:${hues[i % 5]};--x:${Math.cos(a) * far}px;--y:${Math.sin(a) * far - 40}px;--r:${(i * 97) % 540}deg;animation-delay:${(i % 6) * 18}ms`;
    layer.append(s);
  }
  doc.body.append(layer);
  win.setTimeout(() => layer.remove(), 1600);
}

// Zoom (as a slide deck's "morph"): the card that was tapped grows into the screen it opens.
let from = null, zooming = false;
export function watchTaps(doc) {
  if (zooming || !doc?.addEventListener) return;
  zooming = true;
  doc.addEventListener("click", (e) => {
    const a = e.target.closest?.('a[href^="#/"]:is(.ph-tool, .sl-tile, .sj-tile, .rd-card, .ph-stat, .mini-folders > a, .pt-explore a, .btn)');
    if (!a) return;
    const face = a.querySelector(".sj-front") || a.querySelector(":scope > span") || a;
    from = { rect: a.getBoundingClientRect(), colour: doc.defaultView.getComputedStyle(face).backgroundColor, at: Date.now() };
  }, true);
}
export function zoom(doc) {
  const win = doc?.defaultView, was = from;
  from = null;
  if (!was || !win || still(win) || Date.now() - was.at > 700 || !was.rect.width) return;
  const sheet = doc.createElement("div"); sheet.className = "g-zoom"; sheet.setAttribute("aria-hidden", "true");
  const clear = !was.colour || /rgba\(.*,\s*0(\.\d+)?\)$|transparent/.test(was.colour);
  Object.assign(sheet.style, { left: `${was.rect.left}px`, top: `${was.rect.top}px`, width: `${was.rect.width}px`, height: `${was.rect.height}px`, background: clear ? "var(--fg)" : was.colour });
  doc.body.append(sheet);
  const run = sheet.animate?.([
    { opacity: clear ? 0.12 : 0.55, borderRadius: "16px" },
    { left: "0px", top: "0px", width: `${win.innerWidth}px`, height: `${win.innerHeight}px`, opacity: 0, borderRadius: "0px" },
  ], { duration: 420, easing: "cubic-bezier(.22, 1, .36, 1)" });
  if (run) run.onfinish = () => sheet.remove(); else sheet.remove();
}

// ---- Written for Gradify after ideas in React Bits (card stack, blur text), Cult UI (dynamic island) and
// Magic UI (number ticker, shimmer button). No library code is included. ----

/** A flashcard that behaves like a card: tap to turn it over, then throw it right (good) or left (again). */
export function swipeCard(view) {
  const card = view?.querySelector(".study-session .flash-card");
  if (!card) return;
  const doc = view.ownerDocument, win = doc.defaultView;
  const rate = view.querySelector(".rate4");
  card.classList.add("g-card");
  if (!rate) { // not turned over yet
    card.addEventListener("click", (e) => { if (!e.target.closest("input, textarea, button, a, label, summary")) view.querySelector("#reveal")?.click(); });
    return;
  }
  card.classList.add("g-flipped");
  const hint = doc.createElement("p"); hint.className = "g-swipe-hint"; hint.textContent = "Swipe right if you knew it, left to see it again";
  rate.before(hint);
  const stamp = doc.createElement("span"); stamp.className = "g-stamp"; stamp.setAttribute("aria-hidden", "true"); card.append(stamp);
  const edge = doc.createElement("span"); edge.className = "g-edge"; edge.setAttribute("aria-hidden", "true"); card.append(edge);
  let x0 = 0, y0 = 0, dx = 0, id = null, across = false;
  const set = (d) => {
    dx = d; const k = Math.min(1, Math.abs(d) / 110);
    card.style.translate = `${d}px 0`; card.style.rotate = `${d / 28}deg`;
    stamp.textContent = d > 0 ? "Good" : "Again"; stamp.dataset.side = d > 0 ? "good" : "again"; stamp.style.opacity = String(k);
    edge.dataset.side = stamp.dataset.side; edge.style.opacity = String(k);
  };
  card.addEventListener("pointerdown", (e) => { if (e.target.closest("a, button, input, textarea")) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; across = false; card.style.transition = "none"; });
  card.addEventListener("pointermove", (e) => {
    if (e.pointerId !== id) return;
    const x = e.clientX - x0, y = e.clientY - y0;
    if (!across) { if (Math.abs(x) < 10 || Math.abs(x) < Math.abs(y)) return; across = true; card.setPointerCapture?.(id); }
    set(x);
  });
  const end = (e) => {
    if (e.pointerId !== id) return;
    id = null; card.style.transition = "";
    const btn = view.querySelector(`.rate4 [data-r="${dx > 0 ? "good" : "again"}"]`);
    if (e.type === "pointerup" && across && Math.abs(dx) > 100 && btn) {
      set(Math.sign(dx) * win.innerWidth); card.style.opacity = "0";
      win.setTimeout(() => btn.click(), 180);
    } else if (dx) { set(0); }
  };
  card.addEventListener("pointerup", end); card.addEventListener("pointercancel", end);
}

const done = new WeakSet();
// headlines come into focus a word at a time. Gradient-filled lettering is left alone: splitting it would blank it
function words(h) {
  if (done.has(h) || h.children.length || still(h.ownerDocument.defaultView)) return;
  done.add(h);
  if (h.ownerDocument.defaultView.getComputedStyle(h).backgroundClip === "text") return;
  const parts = h.textContent.split(/(\s+)/);
  h.textContent = "";
  let i = 0;
  for (const p of parts) {
    if (!p.trim()) { h.append(p); continue; }
    const s = h.ownerDocument.createElement("span"); s.className = "g-word"; s.style.animationDelay = `${i++ * 70}ms`; s.textContent = p; h.append(s);
  }
}
function count(el) {
  const win = el.ownerDocument.defaultView, m = /^(\d+)(%?)$/.exec(el.textContent.trim());
  if (done.has(el) || !m || +m[1] < 2 || still(win)) return;
  done.add(el);
  const to = +m[1], from = win.performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - from) / 700);
    el.textContent = `${Math.round(to * (1 - (1 - k) ** 3))}${m[2]}`;
    if (k < 1) win.requestAnimationFrame(step);
  };
  el.textContent = `0${m[2]}`; win.requestAnimationFrame(step);
}
let watching = false;
/** Watches the screen area and brings each newly drawn headline, number and flashcard to life. */
export function liven(view) {
  if (watching || !view) return;
  watching = true;
  const win = view.ownerDocument.defaultView;
  let flair;
  import("./flair.js").then((m) => { flair = m.flair; flair(view); }).catch(() => {});
  // battery and smoothness: anything that loops stops while it's off the screen
  const moving = ".pt-hero, .g-orbit, .g-beam, .gb, .g-globe, .pt-next, .plus-lock, .lo-pro";
  const seen = win.IntersectionObserver && new win.IntersectionObserver((all) => all.forEach((e) => e.target.classList.toggle("g-off", !e.isIntersecting)));
  const run = () => {
    flair?.(view);
    if (seen) view.querySelectorAll(moving).forEach((el) => seen.observe(el));
    view.querySelectorAll("h1, .pt-hero h2").forEach(words);
    view.querySelectorAll(".st-pie li b, .st-meters b").forEach(count);
    const card = view.querySelector(".study-session .flash-card:not(.g-card)");
    if (card) swipeCard(view);
  };
  new win.MutationObserver(run).observe(view, { childList: true, subtree: true });
  run();
}
