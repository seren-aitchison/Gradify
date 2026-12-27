// The road on Path: a deck's topics as stops along a winding road, with the car parked at the stop you're on. Each
// topic is a lesson and a flashcard sprint; after every two comes a checkpoint and a chest. Nothing is locked: every
// stop opens. Only the chest waits, because it is a reward for the cluster, not something to learn.
import { roadDefs, car } from "../course/road.js";
import { esc } from "../core/text.js";
import { icon } from "../core/icons.js";
import { haptic } from "../core/haptics.js";

export const CHEST_XP = 15;
export const CLUSTER = 2;

/** the stops in road order, and which one the car is at. Pure. */
export function roadStops(nodes = [], byKey = new Map(), claimed = new Set(), docId = "") {
  const stops = [];
  for (let i = 0; i < nodes.length; i += CLUSTER) {
    const group = nodes.slice(i, i + CLUSTER), n = i / CLUSTER, cleared = group.every((t) => t.state === "done");
    for (const t of group) {
      const p = byKey.get(t.key), due = p?.due || 0, key = encodeURIComponent(t.key);
      stops.push({ type: "lesson", title: t.topic, meta: `${t.cards} ${t.cards === 1 ? "card" : "cards"} · ${t.pct}%`, done: t.state === "done", href: `#/topic/${key}`, act: "Open" });
      stops.push({ type: "sprint", title: t.topic, meta: due ? `${due} due` : `${t.cards} ${t.cards === 1 ? "card" : "cards"}`, done: t.state === "done" && !due, href: `#/study/t:${key}`, act: "Sprint" });
    }
    const size = group.reduce((a, t) => a + t.cards, 0), from = i, to = i + group.length;
    stops.push({ type: "quiz", title: `Checkpoint ${n + 1}`, meta: `${Math.min(10, size)} cards · 3 min`, done: cleared, href: `#/study/cp:${encodeURIComponent(docId)}|${from}|${to}`, act: "Start" });
    const id = `game-chest-${docId}-${n + 1}`, got = claimed.has(id);
    stops.push({ type: "chest", title: `Chest ${n + 1}`, meta: `+${CHEST_XP} XP`, done: got, ready: cleared && !got, chest: id, act: "Open chest" });
  }
  // the car: at the first stop not done yet (a chest that's still shut isn't somewhere to wait)
  const at = stops.findIndex((s) => !s.done && (s.type !== "chest" || s.ready));
  return { stops: stops.map((s, i) => ({ ...s, state: s.done ? "done" : s.ready ? "ready" : i === at ? "cur" : "next" })), at: at < 0 ? stops.length : at };
}

const ICON = { lesson: "book", sprint: "layers", quiz: "bolt", chest: "gift" };
const WORD = { lesson: "Lesson", sprint: "Flashcard sprint", quiz: "Checkpoint", chest: "Chest" };
const STATE = { done: "done", cur: "you are here", ready: "ready to open", next: "upcoming" };
const W = 360, GAP = 124, TOP = 140;
const point = (i) => [W / 2 + Math.sin(i * 0.9) * 108, TOP + i * GAP];
const curve = (p) => p.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [px, py] = p[i - 1]; return `C${px} ${py + GAP / 2} ${x} ${y - GAP / 2} ${x} ${y}`; }).join(" ");
/** where the car waits for stop `i`: on the road just before it */
export function carAt(i) {
  const [x1, y1] = point(i - 1), [x2, y2] = point(i);
  return { x: (x1 + x2) / 2, y: (y1 + y2) / 2, deg: Math.round((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI) };
}
const place = (c) => `left:${(c.x / W) * 100}%;top:${c.y}px`;

export function roadHtml({ stops, at }) {
  const pts = stops.map((_, i) => point(i)), H = TOP + (stops.length - 1) * GAP + 70, road = [point(-1), ...pts];
  const c = carAt(at);
  return `<div class="rd" style="height:${H}px">
    <svg class="rd-line" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
      <path d="${curve(road)}" class="rd-edge"/><path d="${curve(road)}" class="rd-top"/><path d="${curve(road)}" class="rd-dash"/></svg>
    <svg class="rd-car" viewBox="-60 -60 120 120" style="${place(c)}" aria-hidden="true">${car(0, 0, c.deg, 1.05)}</svg>
    <ol class="rd-stops" aria-label="Stops on the road">${stops.map((s, i) => { const [x, y] = pts[i], side = x > W / 2 ? "l" : "r"; return `<li style="left:${(x / W) * 100}%;top:${y}px">
      <button type="button" class="rd-stop rd-${s.type} is-${s.state}" data-stop="${i}" aria-haspopup="dialog"${s.state === "cur" ? ' aria-current="step"' : ""}>${icon(s.done ? "check" : ICON[s.type])}<span class="sr-only">${WORD[s.type]}: ${esc(s.title)}, ${STATE[s.state]}</span></button>
      ${s.type === "lesson" ? `<span class="rd-label rd-${side}" aria-hidden="true">${esc(s.title)}</span>` : ""}</li>`; }).join("")}</ol></div>`;
}

/** the little sheet for one stop: what it is, what it's worth, one button */
function sheet(s, onClaim) {
  document.querySelector(".rd-sheet")?.remove();
  const d = document.createElement("dialog");
  d.className = "rd-sheet"; d.setAttribute("aria-label", `${WORD[s.type]}: ${s.title}`);
  const main = s.type !== "chest" ? `<a class="btn btn-primary rd-go" href="${s.href}">${s.act}</a>`
    : s.ready ? `<button type="button" class="btn btn-primary rd-go" data-claim>${s.act}</button>`
    : `<p class="rd-wait">${s.done ? "Opened" : "Clear this stretch"}</p>`;
  d.innerHTML = `<button type="button" class="rd-x" data-x aria-label="Close">${icon("x")}</button><span class="rd-ic rd-${s.type}" aria-hidden="true">${icon(ICON[s.type])}</span><b>${esc(s.title)}</b><span class="rd-meta">${s.meta}</span>${main}`;
  document.body.append(d);
  const shut = () => { d.close(); d.remove(); };
  d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-x], a")) shut(); else if (e.target.closest("[data-claim]")) { shut(); haptic("saved"); onClaim(s); } });
  d.addEventListener("close", () => d.remove());
  addEventListener("hashchange", () => d.remove(), { once: true });
  d.showModal();
}

/** draw the car, open a stop on tap, and drive on from where the car was last time */
export function wireRoad(root, road, { docId, onClaim }) {
  roadDefs();
  root.querySelector(".rd-stops").addEventListener("click", (e) => { const b = e.target.closest("[data-stop]"); if (b) { haptic("tap"); sheet(road.stops[Number(b.dataset.stop)], onClaim); } });
  const el = root.querySelector(".rd-car"), key = `gradify.road.${docId}`;
  let was = null;
  try { was = JSON.parse(localStorage.getItem(key)); localStorage.setItem(key, JSON.stringify(road.at)); } catch { /* this visit only */ }
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.aMotion === "reduce";
  const arrive = () => el.scrollIntoView({ block: "center", behavior: "instant" });
  if (still || !Number.isInteger(was) || was >= road.at) { if (road.at > 2) setTimeout(arrive, 0); return; }
  // a stop cleared since last time: a knock as the car pulls away
  haptic("start");
  const from = carAt(was), to = carAt(road.at);
  el.style.cssText = place(from);
  setTimeout(() => { arrive(); requestAnimationFrame(() => { el.classList.add("is-driving"); el.style.cssText = place(to); }); }, 250);
}
