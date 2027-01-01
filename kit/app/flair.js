// Set pieces for the app, written for Gradify after ideas in Magic UI (animated beam, orbiting circles, meteors)
// and Aceternity UI. No library code is included. Called by fx.liven() whenever a screen is drawn; all the motion is
// CSS (app.css), so with less motion asked for it is a still picture.
import { icon } from "../core/icons.js";
import { cardHtml } from "./today-lesson.js";

const G = `<svg viewBox="0 0 32 32"><defs><linearGradient id="fl-gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4641ff"/><stop offset=".35" stop-color="#f055dd"/><stop offset=".7" stop-color="#ff5600"/><stop offset="1" stop-color="#ffc002"/></linearGradient></defs><rect x=".75" y=".75" width="30.5" height="30.5" rx="9" fill="#0b0b0b"/><path d="M22.9 10.9A8.6 8.6 0 1 0 24.6 16H16.4" fill="none" stroke="url(#fl-gg)" stroke-width="3.6" stroke-linecap="round"/></svg>`;

const make = (doc, cls, html) => { const el = doc.createElement("div"); el.className = cls; el.setAttribute("aria-hidden", "true"); el.innerHTML = html; return el; };

// notes go in, Gradify reads them, flashcards come out
function beam(view) {
  const form = view.querySelector("form#upload");
  if (!form || view.querySelector(".g-beam")) return;
  const node = (cls, inner, label) => `<span class="gb-node ${cls}"><i>${inner}</i><b>${label}</b></span>`;
  const wire = (d) => `<path class="gb-wire" d="${d}"/><path class="gb-light" pathLength="100" d="${d}"/>`;
  (view.querySelector("h1") || form).after(make(view.ownerDocument, "g-beam",
    `<svg class="gb-lines" viewBox="0 0 300 80" preserveAspectRatio="none"><defs><linearGradient id="fl-beam" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="0"><stop offset="0" stop-color="#4641ff"/><stop offset=".5" stop-color="#f055dd"/><stop offset="1" stop-color="#ff7a00"/></linearGradient></defs>${wire("M40 34C80 2 110 2 150 34")}${wire("M150 34C190 66 220 66 260 34")}</svg>` +
    node("a", icon("book"), "Your notes") + node("g", G, "Gradify") + node("c", icon("layers"), "Flashcards")));
}

// the tools, circling the G
function orbit(view) {
  const find = view.querySelector('input[placeholder="Find a tool"]');
  if (!find || view.querySelector(".g-orbit")) return;
  const ring = (cls, names) => `<div class="go-ring ${cls}">${names.map((n, i) => `<span data-i="${n}" style="--a:${Math.round((360 / names.length) * i)}deg"><i>${icon(n)}</i></span>`).join("")}</div>`;
  (find.closest("label, form, .ph-search, div:not(#view)") || find).before(make(view.ownerDocument, "g-orbit", `${ring("one", ["upload", "layers", "calendar"])}${ring("two", ["brain", "checklist", "flame", "clock", "sparkles"])}<span class="go-g">${G}</span>`));
}

// a few meteors across the Pro boxes
function meteors(view) {
  view.querySelectorAll(".plus-lock, .lo-pro").forEach((box) => {
    if (box.querySelector(":scope > .g-meteors")) return;
    box.append(make(view.ownerDocument, "g-meteors", [12, 34, 58, 76, 92].map((x, i) => `<i style="left:${x}%;animation-delay:${(i * 1.3) % 5}s"></i>`).join("")));
  });
}

// "Had a lesson today?" sits straight under the Today banner
function lesson(view) {
  const top = view.querySelector(".pt-top");
  if (top && !view.querySelector(".tl-card")) (top.querySelector(".pt-hero") || top).insertAdjacentHTML("afterend", cardHtml());
}

export function flair(view) { lesson(view); beam(view); orbit(view); meteors(view); }
