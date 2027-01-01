// The first-run guide: one coloured note at a time, each pointing at the thing it explains. Shown once, after set-up.
const STEPS = [
  [".pt-next .ph-cta, .pt-next", "Start here", "Your next best topic is always waiting. One short set at a time.", "#3b2fd0"],
  [".pt-stats", "Your numbers", "Tap any of these for charts of how you're doing.", "#0f766e"],
  ['.tabbar [data-tab="path"]', "Path", "Your route through your topics, one station at a time.", "#be185d"],
  ['.tabbar [data-tab="studio"]', "Studio", "Every tool is here. Add your notes and Gradify makes the flashcards.", "#c2410c"],
  ['.tabbar [data-tab="me"]', "Me", "Your courses, exams, milestones and settings.", "#7c3aed"],
  [".tabbar .ph-g", "Shortcuts", "The G opens quick actions from anywhere.", "#1d4ed8"],
  [".app-bar .lo-menu", "Menu", "Everything else lives in here. That's it, you're ready.", "#15803d"],
];

export function tour(doc = document, done = () => {}) {
  const win = doc.defaultView;
  const steps = STEPS.map(([q, ...rest]) => [doc.querySelector(q), ...rest]).filter(([el]) => el && el.getClientRects().length);
  if (!steps.length || doc.querySelector(".g-tour")) return false;
  const layer = doc.createElement("div"); layer.className = "g-tour";
  layer.innerHTML = `<div class="gt-hole" aria-hidden="true"></div><div class="gt-note" role="dialog" aria-modal="true" aria-labelledby="gt-h"><i aria-hidden="true"></i><h2 id="gt-h"></h2><p></p><div><span></span><button type="button" class="gt-skip">Skip</button><button type="button" class="gt-next">Next</button></div></div>`;
  doc.body.append(layer);
  const hole = layer.querySelector(".gt-hole"), note = layer.querySelector(".gt-note");
  let at = 0;
  const place = () => {
    const [el, title, text, colour] = steps[at];
    // the light takes in anything that pokes out of the thing, such as the picture on the Next card
    const rects = [el, ...el.querySelectorAll(".pt-art")].map((e) => e.getBoundingClientRect());
    const top = Math.min(...rects.map((x) => x.top)), left0 = Math.min(...rects.map((x) => x.left));
    const right = Math.max(...rects.map((x) => x.right)), bottom = Math.max(...rects.map((x) => x.bottom));
    const r = { top, bottom, left: left0, right, width: right - left0, height: bottom - top }, W = win.innerWidth, H = win.innerHeight, pad = 6;
    Object.assign(hole.style, { left: `${r.left - pad}px`, top: `${r.top - pad}px`, width: `${r.width + pad * 2}px`, height: `${r.height + pad * 2}px` });
    note.style.setProperty("--note", colour);
    note.querySelector("h2").textContent = title; note.querySelector("p").textContent = text;
    note.querySelector("span").textContent = `${at + 1} of ${steps.length}`;
    note.querySelector(".gt-next").textContent = at === steps.length - 1 ? "Done" : "Next";
    // the note sits on the far side from the thing, towards the corner nearest it, with its arrow on the thing
    const below = r.top + r.height / 2 < H / 2, w = Math.min(280, W - 24), mid = r.left + r.width / 2;
    const left = Math.max(12, Math.min(W - w - 12, mid < W / 2 ? mid - 44 : mid - w + 44));
    note.style.width = `${w}px`; note.style.left = `${left}px`;
    note.style.top = below ? `${r.bottom + pad + 14}px` : "auto";
    note.style.bottom = below ? "auto" : `${H - r.top + pad + 14}px`;
    note.dataset.side = below ? "below" : "above";
    note.style.setProperty("--arrow", `${Math.max(18, Math.min(w - 34, mid - left - 8))}px`);
    note.classList.remove("is-in"); void note.offsetWidth; note.classList.add("is-in");
  };
  const show = () => {
    const el = steps[at][0];
    if (!el.closest(".tabbar, .app-bar")) el.scrollIntoView?.({ block: "center" });
    else win.scrollTo?.(0, 0);
    win.requestAnimationFrame(place);
  };
  const finish = () => { layer.remove(); win.removeEventListener("resize", place); win.removeEventListener("hashchange", finish); win.scrollTo?.(0, 0); done(); };
  layer.querySelector(".gt-next").addEventListener("click", () => { if (++at >= steps.length) finish(); else show(); });
  layer.querySelector(".gt-skip").addEventListener("click", finish);
  layer.addEventListener("keydown", (e) => { if (e.key === "Escape") finish(); });
  win.addEventListener("resize", place); win.addEventListener("hashchange", finish);
  show();
  note.querySelector(".gt-next").focus({ preventScroll: true });
  return true;
}
