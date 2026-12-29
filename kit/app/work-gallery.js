// #/mywork, "My work": the learner's drawn and photographed exam answers (kit/data/work.js), as a gallery by month.
import { listWork, deleteWork } from "../data/work.js";
import { esc } from "../core/text.js";
import { confirmDestructive } from "../ui/overlay.js";
import { toast } from "../ui/feedback.js";

const month = (iso) => new Date(iso).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
const day = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

export async function renderMyWork(view) {
  view.innerHTML = `<link rel="stylesheet" href="${new URL("work-gallery.css", import.meta.url).pathname}"><section class="wk"><header class="wk-head"><p class="wk-kicker">Your portfolio</p><h1>My work</h1><p>Every answer you drew or photographed, with the marks it earned.</p></header><div class="wk-body" aria-live="polite"><p>Loading your work…</p></div></section>`;
  const body = view.querySelector(".wk-body");
  let items;
  try { items = await listWork(); } catch { body.innerHTML = `<p>Your work couldn't be opened in this browser.</p>`; return; }
  const paint = () => {
    if (!items.length) { body.innerHTML = `<div class="wk-empty"><h2>Nothing here yet</h2><p>Draw or photograph an answer to any exam-style question and it's kept here.</p><a class="btn btn-light lg btn-sm" href="/gcse/"><span>Find a question</span></a></div>`; return; }
    const groups = Map.groupBy ? Map.groupBy(items, (x) => month(x.created_at)) : items.reduce((m, x) => m.set(month(x.created_at), [...(m.get(month(x.created_at)) || []), x]), new Map());
    body.innerHTML = [...groups].map(([name, list]) => `<h2 class="wk-month">${esc(name)}</h2><ul class="wk-grid">${list.map((x) => `<li class="wk-card">
      <button type="button" class="wk-art" data-open="${esc(x.id)}" aria-label="Open your answer to: ${esc(x.question)}"><img src="${esc(x.image)}" alt="" loading="lazy"></button>
      <div class="wk-meta"><span class="wk-mark">${x.got == null ? "Not marked" : `${x.got}/${x.marks} marks`}</span><span>${esc(day(x.created_at))}</span></div>
      <p class="wk-q">${esc(x.question)}</p>
      <div class="wk-actions">${x.href.startsWith("/") && !x.href.startsWith("//") ? `<a href="${esc(x.href)}">Try again</a>` : ""}<button type="button" data-del="${esc(x.id)}">Delete</button></div></li>`).join("")}</ul>`).join("");
  };
  paint();
  body.addEventListener("click", async (e) => {
    const del = e.target.closest("[data-del]"), openBtn = e.target.closest("[data-open]");
    if (del) {
      if (!(await confirmDestructive({ title: "Delete this answer?", body: "This can't be undone." }))) return;
      try { await deleteWork(del.dataset.del); items = items.filter((x) => x.id !== del.dataset.del); paint(); } catch (err) { toast(esc(err.message)); }
    } else if (openBtn) {
      const x = items.find((i) => i.id === openBtn.dataset.open), d = document.createElement("dialog");
      d.className = "wk-full"; d.setAttribute("aria-label", x.question);
      d.innerHTML = `<img src="${esc(x.image)}" alt="Your answer"><p>${esc(x.question)}</p><button type="button" class="btn btn-light btn-sm"><span>Close</span></button>`;
      d.querySelector("button").addEventListener("click", () => d.close()); d.addEventListener("close", () => d.remove());
      document.body.append(d); d.showModal();
    }
  });
}
