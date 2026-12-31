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
