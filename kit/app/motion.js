// Motion for a freshly drawn screen. The CSS is the free set from transitions.dev (MIT, Jakub Antalik; the block in
// kit/app/app.css): texts reveal, panel reveal and number pop-in. The classes are added here rather than in the
// page's HTML, so if this never runs everything is simply there, still.
export function play(root) {
  if (!root) return;
  import("./fx.js").then((fx) => { fx.aurora(root.querySelector(".pt-hero")); fx.touchLight(root.ownerDocument); }).catch(() => {});
  const stagger = root.querySelector(".pt-hero > div");
  if (stagger) { stagger.classList.add("t-stagger"); [...stagger.children].forEach((el, i) => el.classList.add("t-stagger-line", `t-stagger-line--${i + 1}`)); }
  const panels = root.querySelectorAll(".pt-next, .st-card");
  panels.forEach((el) => el.classList.add("t-panel-slide"));
  root.querySelectorAll(".pt-stats .ph-stat b").forEach((b) => {
    const text = b.textContent; b.textContent = "";
    const group = b.ownerDocument.createElement("span"); group.className = "t-digit-group is-animating"; group.setAttribute("aria-label", text); group.setAttribute("role", "img");
    [...text].forEach((ch, i) => { const s = b.ownerDocument.createElement("span"); s.className = "t-digit"; s.setAttribute("aria-hidden", "true"); if (i) s.dataset.stagger = String(Math.min(i, 2)); s.textContent = ch; group.append(s); });
    b.append(group);
  });
  void root.offsetWidth; // the start state is painted once, so the change below is seen as a change
  stagger?.classList.add("is-shown");
  panels.forEach((el) => { el.dataset.open = "true"; });
}

// iOS only shows a pressed state (:active) while something listens for touches
globalThis.addEventListener?.("touchstart", () => {}, { passive: true });

// Sliding tabs (the idea from transitions.dev, MIT): one pill that glides to whichever tab or chip is chosen.
export function slide(row) {
  if (!row || row.querySelector(":scope > .g-pill")) return;
  const pill = row.ownerDocument.createElement("span");
  pill.className = "g-pill"; pill.setAttribute("aria-hidden", "true");
  row.classList.add("g-slide"); row.prepend(pill);
  const put = () => {
    const on = row.querySelector(':scope > [aria-selected="true"], :scope > [aria-pressed="true"], :scope > [aria-current="true"]');
    if (!on || !on.offsetWidth) return;
    Object.assign(pill.style, { width: `${on.offsetWidth}px`, height: `${on.offsetHeight}px`, transform: `translate(${on.offsetLeft}px, ${on.offsetTop}px)` });
  };
  put();
  void pill.offsetWidth; pill.classList.add("is-live"); // the first placing is instant; later ones glide
  const win = row.ownerDocument.defaultView;
  new win.MutationObserver(put).observe(row, { subtree: true, attributes: true, attributeFilter: ["aria-selected", "aria-pressed", "aria-current"] });
  win.requestAnimationFrame?.(put);
}

// an answer arrives word by word (streaming text, transitions.dev)
export function stream(el) {
  if (!el || el.children.length) return; // plain text only: links and markup are left as they are
  const words = el.textContent.split(/(\s+)/);
  el.textContent = "";
  let i = 0;
  for (const w of words) {
    if (!w.trim()) { el.append(w); continue; }
    const s = el.ownerDocument.createElement("span");
    s.className = "t-stream-w"; s.textContent = w; s.style.transitionDelay = `${Math.min(i++ * 35, 1400)}ms`;
    el.append(s);
  }
  void el.offsetWidth;
  el.querySelectorAll(".t-stream-w").forEach((s) => s.classList.add("is-in"));
}
