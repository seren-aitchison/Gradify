// Drawing and photo answers for an exam-style question (kit/assess/types.js "exam"). Browser only, and nothing is
// loaded or sent until the learner uses it. The pictures stay on the page: they're never saved with the answer, and go
// nowhere unless the learner asks Gradify AI to mark them.

/**
 * Wire the Type / Draw / Photo switch inside an exam question. `changed()` is called whenever the answer may have
 * appeared or gone. Returns { images() → [{ data, type }], urls() → [data URL], reset(), has() }.
 */
export function wireAnswerInput(box, changed = () => {}) {
  const tabs = [...box.querySelectorAll("[data-way]")], panes = [...box.querySelectorAll("[data-pane]")];
  const canvas = box.querySelector(".aq-draw canvas"), file = box.querySelector(".aq-file"), preview = box.querySelector(".aq-photo-view"), note = box.querySelector(".aq-photo-note");
  let drawn = false, photo = null;

  tabs.forEach((t) => t.addEventListener("click", () => {
    tabs.forEach((x) => x.setAttribute("aria-pressed", String(x === t)));
    panes.forEach((p) => { p.hidden = p.dataset.pane !== t.dataset.way; });
  }));

  const g = canvas?.getContext?.("2d");
  if (g) {
    const blank = () => { g.fillStyle = "#fff"; g.fillRect(0, 0, canvas.width, canvas.height); };
    blank();
    let down = false;
    const at = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * (canvas.width / r.width), (e.clientY - r.top) * (canvas.height / r.height)]; };
    canvas.addEventListener("pointerdown", (e) => {
      down = true; canvas.setPointerCapture?.(e.pointerId);
      g.lineWidth = 3.5; g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "#14141f";
      g.beginPath(); g.moveTo(...at(e));
    });
    canvas.addEventListener("pointermove", (e) => { if (!down) return; g.lineTo(...at(e)); g.stroke(); if (!drawn) { drawn = true; changed(); } });
    for (const end of ["pointerup", "pointercancel"]) canvas.addEventListener(end, () => { down = false; });
    box.querySelector(".aq-clear").addEventListener("click", () => { blank(); drawn = false; changed(); });
  }

  file?.addEventListener("change", async () => {
    const f = file.files?.[0];
    photo = null; preview.hidden = true; note.textContent = "";
    if (f) {
      try {
        const { shrinkPhoto } = await import("../ai/photomark.js");
        photo = await shrinkPhoto(f);
        preview.src = `data:${photo.type};base64,${photo.data}`; preview.hidden = false;
      } catch (err) { note.textContent = err.message; }
    }
    changed();
  });

  const images = () => {
    const out = [];
    if (drawn) out.push({ data: canvas.toDataURL("image/png").split(",")[1], type: "image/png" });
    if (photo) out.push(photo);
    return out;
  };
  const reset = () => { box.querySelector(".aq-clear")?.click(); photo = null; if (file) file.value = ""; if (preview) preview.hidden = true; if (note) note.textContent = ""; changed(); };
  return { images, reset, urls: () => images().map((i) => `data:${i.type};base64,${i.data}`), has: () => drawn || Boolean(photo) };
}
