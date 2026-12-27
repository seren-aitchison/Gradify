// "Your Gradify": the layers, as a stack of cards that springs out of the G button beside the tab bar, over the page
// blurred. The layers, their colours and how each is earned are the card registry's (kit/cards/registry.js); the
// Wallet joins them. Tap a card behind to bring it forward, tap the front one's button to go there.
import { cardById } from "../cards/registry.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { esc } from "../core/text.js";

const ABOUT = {
  learn: "Courses, flashcards and your daily practice", qualifications: "Certificates and their dates", habits: "The small daily things",
  career: "Say what you can do, for interviews", fitness: "Move and recover around study", wellbeing: "One word a day", life_admin: "Forms, bills and to-dos",
  compliance: "Training your school or employer set", wallet: "Proof of what you can do",
};
const HOME = { learn: "#/today", habits: "#/habits", fitness: "#/fitness", wellbeing: "#/wellbeing", life_admin: "#/admin", wallet: "#/wallet" };
const WALLET = { id: "wallet", name: "Wallet", icon: "wallet", colour: "#e5307a", status: "active" };
const PILL = { active: "On", available: "Add", locked: "Later", coming_soon: "Soon" };
const RANK = { wallet: 0, coming_soon: 1, locked: 2, available: 3, active: 4 };
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
// a spring that overshoots a little and settles, as a card leaving a wallet does
const SPRING = "cubic-bezier(.2, 1.3, .35, 1)";

/** Open the stack from `button`. load() → { x, face(id), add(id) }. */
export async function openLayers(button, load) {
  if (document.querySelector("dialog.gl")) return;
  haptic("swipe");
  const d = document.createElement("dialog");
  d.className = "gl";
  d.setAttribute("aria-label", "Your Gradify");
  d.innerHTML = `<div class="gl-blur"></div>
    <div class="gl-head"><span class="gl-mark" aria-hidden="true">${button.innerHTML}</span><h2>Your Gradify</h2></div>
    <div class="gl-stack"></div>
    <button type="button" class="gl-btn gl-close" aria-label="Close">${button.querySelector("svg, img")?.outerHTML || "×"}</button>`;
  document.body.append(d);
  d.showModal();
  button.setAttribute("aria-expanded", "true");
  const stack = d.querySelector(".gl-stack");
  const origin = () => { const r = button.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const from = (el) => { const r = el.getBoundingClientRect(), o = origin(); return `translate(${o.x - (r.left + r.width / 2)}px, ${o.y - (r.top + r.height / 2)}px) scale(.08) rotate(8deg)`; };

  let closing = false;
  async function close(go) {
    if (closing) return;
    closing = true;
    removeEventListener("hashchange", leave);
    haptic("swipe");
    if (!calm()) {
      // back into the button, the front card first
      const cards = [...stack.children].reverse();
      d.querySelector(".gl-blur").animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
      d.querySelector(".gl-head").animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" });
      await Promise.all(cards.map((c, i) => c.animate([{ transform: "none", opacity: 1 }, { transform: from(c), opacity: 0 }], { duration: 240, delay: i * 18, easing: "cubic-bezier(.5, 0, .9, .4)", fill: "forwards" }).finished.catch(() => {})));
    }
    d.close(); d.remove();
    button.setAttribute("aria-expanded", "false");
    if (go) location.hash = go; else button.focus({ preventScroll: true });
  }
  const leave = () => close();
  addEventListener("hashchange", leave);
  d.addEventListener("cancel", (e) => { e.preventDefault(); close(); });

  let data;
  try { data = await load(); }
  catch (e) { console.error("layers", e); stack.innerHTML = `<p class="gl-error">Your layers didn't load. Close this and try again.</p>`; return; }
  if (closing) return;
  const { x } = data;
  const cards = [...x.states.filter((s) => s.status !== "hidden"), WALLET].map((s) => ({ ...s, colour: x.learner.studio?.cards?.[s.id]?.colour || s.colour }));
  // the furthest back first; the primary card ends up in front
  cards.sort((a, b) => (a.id === x.primary) - (b.id === x.primary) || RANK[a.id === "wallet" ? "wallet" : a.status] - RANK[b.id === "wallet" ? "wallet" : b.status]);

  stack.innerHTML = cards.map((c) => `<section class="gl-card" data-id="${c.id}" style="--tile:${esc(c.colour)}">
    <button type="button" class="gl-top" aria-expanded="false"><span class="gl-pill">${PILL[c.status]}</span><b>${esc(c.name)}</b><span class="gl-pill gl-ic" aria-hidden="true">${icon(c.icon)}</span></button>
    <div class="gl-body" hidden></div></section>`).join("");

  async function front(id) {
    const el = stack.querySelector(`[data-id="${id}"]`);
    const c = cards.find((k) => k.id === id);
    stack.querySelectorAll(".gl-card").forEach((k) => {
      const on = k === el;
      k.classList.toggle("is-front", on);
      k.querySelector(".gl-top").setAttribute("aria-expanded", String(on));
      k.querySelector(".gl-body").hidden = !on;
    });
    stack.append(el);
    // cards behind step in from the edges, the nearest widest
    [...stack.children].forEach((k, i, all) => { k.style.marginInline = `${(all.length - 1 - i) * 5}px`; });
    const after = c.id === "career" ? "Opens once you've added a qualification." : `Opens after ${cardById(c.id)?.trigger.count || 5} review sessions.`;
    const act = c.status === "active" ? `<button type="button" class="gl-go" data-go>Open ${esc(c.name)}</button>`
      : c.status === "available" ? `<button type="button" class="gl-go" data-add>Add ${esc(c.name)}</button>`
      : c.status === "coming_soon" ? `<button type="button" class="gl-go" data-cards>Tell me when it opens</button>`
      : `<p class="gl-note">${after}</p>`;
    const body = el.querySelector(".gl-body");
    body.innerHTML = `<p class="gl-about">${esc(ABOUT[c.id] || "")}</p><p class="gl-next" hidden></p>${act}`;
    if ((c.status === "active" || c.status === "available") && c.id !== "wallet") {
      const f = await data.face(c.id).catch(() => null);
      const next = body.querySelector(".gl-next");
      if (f?.action && next.isConnected) { next.textContent = f.action; next.hidden = false; }
    }
  }

  stack.addEventListener("click", async (e) => {
    const card = e.target.closest(".gl-card"), b = e.target.closest("button");
    if (!card || !b) { if (e.target === stack) close(); return; }
    const id = card.dataset.id;
    if (b.matches(".gl-top")) {
      if (card.classList.contains("is-front")) return;
      haptic("tap");
      const before = new Map([...stack.children].map((k) => [k, k.getBoundingClientRect().top]));
      await front(id);
      if (!calm()) before.forEach((top, k) => { const dy = top - k.getBoundingClientRect().top; if (dy) k.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 420, easing: SPRING }); });
      return;
    }
    if (b.matches("[data-add]")) { haptic("saved"); await data.add(id); }
    if (b.matches("[data-cards]")) return close("#/cards");
    close(HOME[id] || (await data.face(id).catch(() => null))?.href || "#/cards");
  });
  d.querySelector(".gl-blur").addEventListener("click", () => close());
  d.querySelector(".gl-close").addEventListener("click", () => close());

  await front(cards.at(-1).id);
  stack.querySelector(".is-front .gl-top").focus({ preventScroll: true });
  if (calm()) return;
  d.querySelector(".gl-blur").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
  d.querySelector(".gl-head").animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 320, delay: 120, fill: "backwards" });
  [...stack.children].reverse().forEach((c, i) => c.animate([{ transform: from(c), opacity: 0 }, { opacity: 1, offset: 0.35 }, { transform: "none", opacity: 1 }], { duration: 520, delay: i * 40, easing: SPRING, fill: "backwards" }));
}
