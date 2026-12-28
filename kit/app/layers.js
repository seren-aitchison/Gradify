// "Your Gradify": the layers, as a stack of cards that springs out of the G button beside the tab bar, over the page
// dimmed, laid out like a phone's wallet: one card out in full at the top (the pinned one, or else the last used), the
// rest stacked under it, and a welcome the first time each card is tapped. The layers, their colours and how each is earned are the card registry's (kit/cards/registry.js); the
// Wallet joins them. Each card's edge carries one real figure, so the stack reads as a dashboard. Tap or drag to bring
// a card to lift it, tap its button to go there. Each card is its layer's colour as a metal card with black writing.
import { cardById } from "../cards/registry.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";
import { board } from "../cards/habits/starter.js";
import { esc } from "../core/text.js";

const ABOUT = {
  learn: "Courses, flashcards and your daily practice", qualifications: "Certificates and their dates", habits: "The small daily things",
  career: "Say what you can do, for interviews", fitness: "Move and recover around study", wellbeing: "One word a day", life_admin: "Forms, bills and to-dos",
  compliance: "Training your school or employer set", wallet: "Proof of what you can do",
};
const HOME = { learn: "#/today", habits: "#/habits", fitness: "#/fitness", wellbeing: "#/wellbeing", life_admin: "#/admin", wallet: "#/wallet" };
const WALLET = { id: "wallet", name: "Wallet", icon: "wallet", colour: "#e5307a", status: "active" };
// under the card that's out: the ones that are on, then ready to add, then not yet earned or open
const RANK = { active: 0, available: 1, locked: 2, coming_soon: 3 };
// what each welcome says is inside, from what the screen itself does
const WELCOME = {
  learn: ["Courses and your own notes, with flashcards", "Today's due cards, ready when you are", "Your Path shows where you are"],
  qualifications: ["What you've earned or are working towards", "Expiry dates and UCAS points", "The deadlines that come with them"],
  habits: ["A Starter Board, already switched on", "Turn off what you don't like, add your own", "Miss a day and nothing is lost"],
  career: ["Practise \u201ctell me about a time you\u2026\u201d", "Built from your own evidence", "Not open yet"],
  fitness: ["Notices when study load is high", "Offers one small way to recover", "Never a target to hit"],
  wellbeing: ["One word a day", "Sounds to study to: rain, caf\u00e9, fire", "Not a health assessment"],
  life_admin: ["Type one thing and the rest is filled in", "What's due in the next 90 days", "Every detail can be changed"],
  compliance: ["Training your school or employer set", "What's due to be renewed"],
  wallet: ["Evidence of what you can do", "You choose what to share"],
};
// a picture of each screen with example entries (kit/app/previews/); there's none for what isn't open yet
export const PREVIEWS = new Set(["learn", "qualifications", "habits", "fitness", "wellbeing", "life_admin", "wallet"]);
const preview = (id, name) => (PREVIEWS.has(id) ? `<figure class="gl-shot"><img src="${new URL(`./previews/${id}.webp`, import.meta.url)}" alt="The ${esc(name)} screen, with example entries" width="390" height="535"><figcaption>Example</figcaption></figure>` : "");
const read = (key, or) => { try { return JSON.parse(localStorage.getItem(`gradify.layers.${key}`)) ?? or; } catch { return or; } };
const write = (key, v) => { try { localStorage.setItem(`gradify.layers.${key}`, JSON.stringify(v)); } catch { /* private window: it just isn't remembered */ } };
/** The card that comes out at the top: the pinned one, else the last used, else the learner's main one. */
export const featured = (ids, { pin, last, primary } = {}) => [pin, last, primary, "learn"].find((id) => ids.includes(id)) || ids[0];
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** "Resume · Membrane transport" and each shorter way to say it, ending at a whole word: the chip takes the first that fits. */
export function shorter(label) {
  const [head, ...rest] = label.split(" · "), words = rest.join(" · ").split(" ").filter(Boolean), out = [label];
  for (let i = words.length - 1; i > 0; i--) {
    const cut = words.slice(0, i);
    while (cut.length && /^(and|or|of|the|a|an|in|to|for|&)$/i.test(cut.at(-1))) cut.pop();
    const next = `${head} · ${cut.join(" ").replace(/[,:;]$/, "")}`;
    if (cut.length && next !== out.at(-1)) out.push(next);
  }
  if (words.length) out.push(head);
  return out;
}
const n = (v, one, many) => `${v} ${v === 1 ? one : many}`;
/** The one figure on a card's edge, from the learner's own record. null where there's nothing to count yet. */
export function metricOf(id, x) {
  if (id === "learn") return x.s.due?.length ? `${x.s.due.length} due` : x.s.cards?.length ? "All clear" : null;
  if (id === "wallet") return x.ev?.length ? n(x.ev.length, "proof", "proofs") : null;
  if (id === "habits") { const on = board(x.learner.habits || {}, {}).filter((h) => h.on); return on.length ? `${on.filter((h) => h.done).length}/${on.length}` : null; }
  if (id === "life_admin") { const open = (x.learner.admin?.tasks || []).filter((t) => !t.done).length; return open ? `${open} to do` : null; }
  if (id === "qualifications") return x.learner.quals?.length ? `${x.learner.quals.length} saved` : null;
  if (id === "compliance") return x.learner.work?.cards?.length ? `${x.learner.work.cards.length} set` : null;
  return null;
}

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const hex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const lum = (c) => c.map((v) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; }).reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0);
export const contrast = (a, b) => { const [hi, lo] = [lum(rgb(a)), lum(rgb(b))].sort((p, q) => q - p); return (hi + 0.05) / (lo + 0.05); };
/** The colour made a little richer, and no paler than a light mid tone; greys (the silver card) are left as they are. */
function solid(c) {
  const [r, g, b] = c.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  const h = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  const sat = d ? d / (1 - Math.abs(max + min - 1)) : 0;
  if (sat < 0.3) return c;
  const l = Math.min((max + min) / 2, 0.68), s = Math.min(1, sat * 1.12);
  const k = s * Math.min(l, 1 - l);
  return [0, 8, 4].map((n) => { const a = (n + h * 2) % 12; return 255 * (l - k * Math.max(-1, Math.min(a - 3, 9 - a, 1))); });
}
/** The metal of one card: the three tones of its sheen, each light enough for black writing. */
export function metal(colour) {
  let base = solid(rgb(/^#[0-9a-f]{6}$/i.test(colour) ? colour : "#64748b"));
  while (contrast(hex(base), "#000000") < 5.4) base = mix(base, [255, 255, 255], 0.04);
  return { ink: "#000000", hi: hex(mix(base, [255, 255, 255], 0.16)), base: hex(base), lo: hex(mix(base, [0, 0, 0], 0.08)) };
}
const paint = (colour) => { const m = metal(colour); return `--card-ink: ${m.ink}; --hi: ${m.hi}; --base: ${m.base}; --lo: ${m.lo}`; };

/** A damped spring (stiffness 320, damping 26) as a CSS easing; a close curve where linear() isn't known. */
export function springEasing(k = 320, c = 26, seconds = 0.5) {
  const w = Math.sqrt(k), z = c / (2 * w), wd = w * Math.sqrt(1 - z * z);
  const at = (t) => 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t));
  return `linear(${Array.from({ length: 31 }, (_, i) => (i === 30 ? 1 : at((i / 30) * seconds).toFixed(3))).join(", ")})`;
}
const spring = () => (globalThis.CSS?.supports?.("animation-timing-function", "linear(0, 1)") ? springEasing() : "cubic-bezier(.2, 1.3, .35, 1)");

/** Open the stack from `button`. load() → { x, face(id), add(id), quick() }. */
export async function openLayers(button, load) {
  if (document.querySelector("dialog.gl")) return;
  haptic("swipe");
  const d = document.createElement("dialog");
  d.className = "gl";
  d.setAttribute("aria-label", "Your Gradify");
  d.innerHTML = `<div class="gl-blur"></div>
    <div class="gl-head"><span class="gl-mark" aria-hidden="true">${button.innerHTML}</span><h2>Your Gradify</h2></div>
    <div class="gl-stack">${'<div class="gl-skel"></div>'.repeat(3)}<div class="gl-skel is-front"></div></div>
    <button type="button" class="gl-close" aria-label="Close"><span class="gl-g" aria-hidden="true">${button.innerHTML}</span><span class="gl-x" aria-hidden="true">${icon("x")}</span></button>`;
  document.body.append(d);
  d.showModal();
  // the G turns into the close cross
  requestAnimationFrame(() => d.classList.add("is-open"));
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
    d.classList.remove("is-open");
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
  // the front card grows into the screen it opens, then fades to it
  async function expand(go) {
    const card = d.querySelector(".gl-card.is-front");
    if (calm() || !card) return close(go);
    closing = true;
    removeEventListener("hashchange", leave);
    haptic("start");
    const r = card.getBoundingClientRect(), hero = document.createElement("div");
    hero.className = "gl-hero";
    hero.style.cssText = card.style.cssText;
    hero.style.marginTop = "0";
    hero.innerHTML = `<b>${esc(card.querySelector(".gl-top b").textContent)}</b>`;
    d.append(hero);
    await hero.animate([{ top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: "14px" }, { top: "0px", left: "0px", width: "100%", height: "100%", borderRadius: "0px" }], { duration: 420, easing: spring(), fill: "forwards" }).finished.catch(() => {});
    document.body.append(hero);
    d.close(); d.remove();
    button.setAttribute("aria-expanded", "false");
    location.hash = go;
    await hero.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, delay: 90, fill: "forwards" }).finished.catch(() => {});
    hero.remove();
  }
  const leave = () => close();
  addEventListener("hashchange", leave);
  d.addEventListener("cancel", (e) => { e.preventDefault(); if (!d.querySelector(".gl-welcome")) close(); else dismiss(); });
  const dismiss = () => { const w = d.querySelector(".gl-welcome"); if (!w) return; w.remove(); stack.inert = false; stack.querySelector(".is-front .gl-top")?.focus({ preventScroll: true }); };

  let data;
  try { data = await load(); }
  catch (e) { console.error("layers", e); stack.innerHTML = `<p class="gl-error">Your layers didn't load. Close this and try again.</p>`; return; }
  if (closing) return;
  const { x } = data;
  const colour = (c) => x.learner.studio?.cards?.[c.id]?.colour || c.colour;
  const all = [...x.states.filter((c) => c.status !== "hidden"), WALLET].map((c) => ({ ...c, colour: colour(c) }));
  const cards = all.sort((a, b) => RANK[a.status] - RANK[b.status]);
  const order = cards.map((c) => c.id);
  let pin = read("pin", null);

  const edge = (c) => metricOf(c.id, x) ?? (c.status === "available" ? "Add" : c.status === "coming_soon" ? "Soon" : c.status === "locked" ? "Later" : "");
  const cardHtml = (c) => `<section class="gl-card st-${c.status}" data-id="${c.id}" style="${paint(c.colour)}">
    <button type="button" class="gl-top" aria-expanded="false"><span class="gl-badge" aria-hidden="true">${icon(c.icon)}</span><b>${esc(c.name)}</b><span class="gl-metric">${esc(c.status === "available" ? "Add" : edge(c))}</span></button>
    <div class="gl-body" hidden></div></section>`;
  stack.innerHTML = cards.map(cardHtml).join("");
  const byId = (id) => all.find((c) => c.id === id);
  const places = () => new Map([...stack.children].map((k) => [k, k.getBoundingClientRect().top]));
  const settle = (before) => { if (!calm()) before.forEach((top, k) => { const dy = top - k.getBoundingClientRect().top; if (dy && k.isConnected) k.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 500, easing: spring() }); }); };

  const opens = (c) => (c.id === "career" ? "Opens once you've added a qualification." : c.id === "compliance" ? "Appears when your school or employer sets it." : `Opens after ${cardById(c.id)?.trigger.count || 5} review sessions.`);
  const goButton = (c) => (c.status === "active" ? `<button type="button" class="gl-go" data-go>Open ${esc(c.name)}</button>`
    : c.status === "available" ? `<button type="button" class="gl-go" data-add>Add ${esc(c.name)}</button>`
    : c.status === "coming_soon" ? `<button type="button" class="gl-go" data-cards>Tell me when it opens</button>` : "");

  async function use(id, kind) {
    if (kind === "add") { haptic("saved"); await data.add(id); }
    if (kind === "cards") return close("#/cards");
    write("last", id);
    expand(HOME[id] || (await data.face(id).catch(() => null))?.href || "#/cards");
  }

  // the first tap on a card: a page of its own saying what's in it
  function welcome(id) {
    const c = byId(id), card = stack.querySelector(`[data-id="${id}"]`), w = document.createElement("section");
    write("seen", [...read("seen", []), id]);
    w.className = "gl-welcome";
    w.style.cssText = paint(c.colour);
    w.setAttribute("aria-labelledby", "gl-welcome-h");
    w.innerHTML = `<div class="gl-welcome-h"><span class="gl-welcome-ic" aria-hidden="true">${icon(c.icon)}</span><h3 id="gl-welcome-h">Welcome to ${esc(c.name)}</h3></div>
      <ul>${(WELCOME[id] || [ABOUT[id]]).map((t) => `<li>${icon("check")}<span>${esc(t)}</span></li>`).join("")}</ul>
      ${preview(id, c.name)}
      ${goButton(c) || `<p class="gl-note">${opens(c)}</p>`}<button type="button" class="gl-later" data-back>Back to cards</button>`;
    w.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.matches("[data-back]")) return dismiss();
      w.remove(); stack.inert = false;
      use(id, b.matches("[data-add]") ? "add" : b.matches("[data-cards]") ? "cards" : "go");
    });
    stack.inert = true;
    d.append(w);
    w.querySelector("button").focus({ preventScroll: true });
    if (!calm()) w.animate([{ opacity: 0, transform: `translateY(${card.getBoundingClientRect().top / 3}px) scale(.94)` }, { opacity: 1, transform: "none" }], { duration: 480, easing: spring() });
  }

  async function front(id) {
    const el = stack.querySelector(`[data-id="${id}"]`);
    const c = byId(id);
    stack.querySelectorAll(".gl-card").forEach((k) => {
      const on = k === el;
      k.classList.toggle("is-front", on);
      k.querySelector(".gl-top").setAttribute("aria-expanded", String(on));
      k.querySelector(".gl-body").hidden = !on;
    });
    stack.append(el, ...order.filter((o) => o !== id).map((o) => stack.querySelector(`[data-id="${o}"]`)));
    stack.scrollTop = 0;
    // dragging takes over the headers only while the whole stack is on screen; a taller one keeps its scroll
    const fits = () => stack.classList.toggle("can-scrub", stack.scrollHeight <= stack.clientHeight + 1);
    requestAnimationFrame(fits);
    const act = goButton(c) || `<p class="gl-note">${opens(c)}</p>`;
    const body = el.querySelector(".gl-body");
    // Learn gets its two ways straight back in: the due cards, and the stop the Path's car is at
    const quick = c.id === "learn" ? await data.quick?.().catch(() => []) : [];
    body.innerHTML = `<div class="gl-row"><p class="gl-about">${esc(ABOUT[c.id] || "")}</p><button type="button" class="gl-pin" data-pin aria-pressed="${pin === c.id}" aria-label="Keep ${esc(c.name)} at the top">${icon("pin")}</button></div><p class="gl-next" hidden></p>${quick?.length ? `<div class="gl-chips">${quick.map((q) => `<button type="button" class="gl-chip" data-to="${esc(q.href)}">${esc(q.label)}</button>`).join("")}</div>` : ""}${act}`;
    const long = body.querySelectorAll(".gl-chip")[1];
    if (long) {
      long.setAttribute("aria-label", long.textContent);
      for (const text of shorter(long.textContent)) { long.textContent = text; if (long.scrollWidth <= long.clientWidth) break; }
    }
    if (!quick?.length && c.id !== "wallet" && (c.status === "active" || c.status === "available")) {
      const f = await data.face(c.id).catch(() => null);
      const next = body.querySelector(".gl-next");
      if (f?.action && next?.isConnected) { next.textContent = f.action; next.hidden = false; }
    }
    stack.classList.toggle("can-scrub", stack.scrollHeight <= stack.clientHeight + 1);
  }

  async function bring(id) {
    if (stack.querySelector(`[data-id="${id}"]`).classList.contains("is-front")) return;
    haptic("tap");
    const before = places();
    await front(id);
    settle(before);
  }

  // drag a finger up or down the stack: the cards fan open under it, a tick for each one, and letting go picks it
  let drag = null, dragged = false;
  stack.addEventListener("pointerdown", (e) => {
    dragged = false;
    const top = e.target.closest(".gl-top");
    drag = top && stack.classList.contains("can-scrub") ? { y: e.clientY, on: false, peek: null, tops: [...stack.querySelectorAll(":scope > .gl-card:not(.is-front)")].map((k) => [k, k.getBoundingClientRect().top]) } : null;
  });
  stack.addEventListener("pointermove", (e) => {
    if (!drag) return;
    if (!drag.on) { if (Math.abs(e.clientY - drag.y) < 10) return; drag.on = true; stack.setPointerCapture?.(e.pointerId); stack.classList.add("is-scrubbing"); }
    const hit = [...drag.tops].reverse().find(([, top]) => e.clientY >= top) || drag.tops[0];
    if (hit[0] === drag.peek) return;
    drag.peek = hit[0];
    haptic("swipe");
    const at = drag.tops.findIndex(([k]) => k === drag.peek);
    drag.tops.forEach(([k], i) => { k.classList.toggle("is-peek", i === at); k.style.transform = i > at ? "translateY(18px)" : ""; });
  });
  const drop = (e) => {
    const was = drag; drag = null;
    if (!was?.on) return;
    dragged = true;
    stack.classList.remove("is-scrubbing");
    was.tops.forEach(([k]) => { k.classList.remove("is-peek"); k.style.transform = ""; });
    if (e.type === "pointerup" && was.peek) bring(was.peek.dataset.id);
  };
  stack.addEventListener("pointerup", drop);
  stack.addEventListener("pointercancel", drop);

  stack.addEventListener("click", async (e) => {
    if (dragged) { dragged = false; return; }
    const card = e.target.closest(".gl-card"), b = e.target.closest("button");
    if (!card || !b) { if (e.target === stack) close(); return; }
    const id = card.dataset.id;
    if (b.matches(".gl-top")) {
      const first = !read("seen", []).includes(id);
      await bring(id);
      return first && welcome(id);
    }
    if (b.matches("[data-pin]")) {
      haptic("tap");
      pin = pin === id ? null : id;
      write("pin", pin);
      return b.setAttribute("aria-pressed", String(pin === id));
    }
    if (b.dataset.to) { write("last", id); return expand(b.dataset.to); }
    use(id, b.matches("[data-add]") ? "add" : b.matches("[data-cards]") ? "cards" : "go");
  });
  d.querySelector(".gl-blur").addEventListener("click", () => close());
  d.querySelector(".gl-close").addEventListener("click", () => close());

  await front(featured(order, { pin, last: read("last", null), primary: x.primary }));
  stack.querySelector(".is-front .gl-top").focus({ preventScroll: true });
  if (calm()) return;
  d.querySelector(".gl-blur").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
  d.querySelector(".gl-head").animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 320, delay: 120, fill: "backwards" });
  [...stack.children].reverse().forEach((c, i) => c.animate([{ transform: from(c), opacity: 0 }, { opacity: 1, offset: 0.35 }, { transform: "none", opacity: 1 }], { duration: 520, delay: i * 40, easing: spring(), fill: "backwards" }));
}
