// Motion for a freshly drawn screen. The CSS is the free set from transitions.dev (MIT, Jakub Antalik; the block in
// kit/app/app.css): texts reveal, panel reveal and number pop-in. The classes are added here rather than in the
// page's HTML, so if this never runs everything is simply there, still.
export function play(root) {
  if (!root) return;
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
