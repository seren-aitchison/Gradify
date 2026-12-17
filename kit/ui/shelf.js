// "Your shelf": the learner's courses as books standing on a frosted-glass shelf, in the same family as a course's
// "Continue reading" books and its topic folders on their glass planks (kit/styles/course.css .cx-book, .cx-plank).
// Each cover is its subject's colour, with a spine down the left and page edges on the right: the subject site, the
// course's name, the recommended next step and how far through it is. A book is one tap to that next step, and it
// lifts off the shelf as you point at it. The row swipes sideways on a phone. With reduced motion nothing moves.
// Used by kit/ui/global-nav.js mountYourLearning({ layout: "shelf" }).
//
//   el.innerHTML = shelfHtml(courses, { colourOf });   const stop = wireShelf(el);
import { esc } from "./store.js";

const CSS = `
.gx-shelfwrap { --la: #8f8cff; position: relative; padding: 8px 0 30px; }
.gx-shelf { position: relative; z-index: 1; list-style: none; margin: 0; padding: 14px 18px 0; display: grid; grid-auto-flow: column; grid-auto-columns: 164px; gap: 20px; align-items: end;
  overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x proximity; scroll-padding: 0 18px; scrollbar-width: none; }
.gx-shelf::-webkit-scrollbar { display: none; }
.gx-shelf > li { scroll-snap-align: start; min-width: 0; }
.gx-book { --c: #6c63ff; display: block; color: #fff; text-decoration: none; border-radius: 12px; -webkit-tap-highlight-color: transparent; }
.gx-book:focus-visible { outline: 3px solid var(--fg, #0d0d18); outline-offset: 4px; }
/* the cover: the subject's colour lit from the top right, a spine down the left, the page edges showing on the right */
.gx-bk-cover { position: relative; display: flex; flex-direction: column; gap: 6px; aspect-ratio: 2 / 3; padding: 14px 14px 12px 20px; overflow: hidden; border-radius: 12px;
  background: radial-gradient(90% 60% at 85% 8%, color-mix(in srgb, var(--c) 55%, #fff), transparent 70%), linear-gradient(160deg, color-mix(in srgb, var(--c) 88%, #000 12%), color-mix(in srgb, var(--c) 50%, #120f2e));
  box-shadow: inset 7px 0 0 -1px rgba(0, 0, 0, .28), inset 8px 0 0 -1px rgba(255, 255, 255, .25), inset -3px 0 0 rgba(255, 255, 255, .55), inset 0 1px 0 rgba(255, 255, 255, .35),
    0 16px 26px -14px rgba(0, 0, 0, .55), 0 0 0 1px rgba(0, 0, 0, .1);
  transform-origin: 50% 100%; transition: transform .3s cubic-bezier(.2, .9, .3, 1.2), box-shadow .3s; }
/* the sheen across the cover */
.gx-bk-cover::after { content: ""; position: absolute; inset: 0; background: linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, .14) 48%, transparent 56%); pointer-events: none; }
.gx-bk-cover small { font: 600 10px/1.3 var(--mono, ui-monospace, monospace); letter-spacing: .1em; text-transform: uppercase; opacity: .85; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gx-bk-cover b { font-size: 18px; line-height: 1.18; letter-spacing: -.015em; overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; text-shadow: 0 1px 8px rgba(0, 0, 0, .25); }
.gx-bk-next { margin-top: auto; display: grid; gap: 8px; }
.gx-bk-next em { font: 500 11.5px/1.35 var(--sans, inherit); font-style: normal; opacity: .9; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.gx-bk-row { display: flex; align-items: center; gap: 8px; }
.gx-bk-bar { flex: 1; height: 4px; border-radius: 99px; background: rgba(255, 255, 255, .28); overflow: hidden; }
.gx-bk-bar i { display: block; height: 100%; border-radius: inherit; background: #fff; }
.gx-bk-row > span:last-child { flex: none; font: 600 11px var(--mono, ui-monospace, monospace); }
/* the way in: a small white button, or a tick once the course is finished */
.gx-bk-go { position: absolute; right: 10px; top: 10px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: rgba(255, 255, 255, .94); color: #0d0d18;
  box-shadow: 0 6px 14px -6px rgba(0, 0, 0, .55); transition: transform .3s cubic-bezier(.2, .9, .3, 1.3); }
.gx-bk-go svg { width: 13px; height: 13px; }
.gx-bk-go.done { color: #0b7a3e; }
.gx-bk-cover:has(.gx-bk-go) small { padding-right: 34px; }
.gx-book:hover .gx-bk-cover, .gx-book:focus-visible .gx-bk-cover { transform: translateY(-8px) rotate(-1deg); box-shadow: inset 7px 0 0 -1px rgba(0, 0, 0, .28), inset 8px 0 0 -1px rgba(255, 255, 255, .25), inset -3px 0 0 rgba(255, 255, 255, .55), inset 0 1px 0 rgba(255, 255, 255, .35), 0 26px 34px -16px rgba(0, 0, 0, .6), 0 0 0 1px rgba(0, 0, 0, .1); }
.gx-book:hover .gx-bk-go, .gx-book:focus-visible .gx-bk-go { transform: scale(1.1); }
/* the shelf they stand on: a ledge of frosted glass with the light pooled on the wall beneath it */
.gx-plank { position: absolute; left: 0; right: 0; bottom: 8px; height: 30px; border-radius: 12px; pointer-events: none;
  background: linear-gradient(180deg, rgba(var(--spec-rgb, 255, 255, 255), .5) 0 9px, transparent 9px), linear-gradient(180deg, transparent 9px, rgba(var(--spec-rgb, 255, 255, 255), .16) 9px, rgba(var(--spec-rgb, 255, 255, 255), .05));
  -webkit-backdrop-filter: blur(16px) saturate(160%); backdrop-filter: blur(16px) saturate(160%);
  border: 1px solid rgba(var(--spec-rgb, 255, 255, 255), .3);
  box-shadow: inset 0 1.5px 0 rgba(var(--spec-rgb, 255, 255, 255), .6), inset 0 -6px 10px -6px rgba(var(--spec-rgb, 255, 255, 255), .3), 0 22px 28px -14px color-mix(in srgb, var(--la) 45%, rgba(0, 0, 0, .5)); }
.gx-plank::after { content: ""; position: absolute; left: 6%; right: 6%; top: 100%; height: 22px; background: radial-gradient(60% 100% at 50% 0, color-mix(in srgb, var(--la) 26%, transparent), transparent 75%); }
:root:not([data-theme="dark"]) .gx-plank {
  background: linear-gradient(180deg, #fff 0 9px, transparent 9px), linear-gradient(180deg, transparent 9px, color-mix(in srgb, var(--la) 20%, rgba(255, 255, 255, .7)) 9px, rgba(255, 255, 255, .55));
  border-color: #fff;
  box-shadow: inset 0 1.5px 0 #fff, inset 0 9px 0 -8px rgba(22, 22, 48, .1), inset 0 -6px 10px -6px rgba(255, 255, 255, .9),
    0 0 0 1px rgba(22, 22, 48, .08), 0 1px 0 1px color-mix(in srgb, var(--la) 35%, transparent), 0 22px 28px -14px color-mix(in srgb, var(--la) 30%, rgba(22, 22, 48, .35)); }
.gx-shelfnote { margin: 4px 0 0; font-size: 12.5px; color: var(--mute); }
@media (max-width: 640px) { .gx-shelf { grid-auto-columns: 136px; gap: 14px; padding: 12px 12px 0; scroll-padding: 0 12px; } .gx-bk-cover { padding: 12px 10px 10px 17px; } .gx-bk-cover b { font-size: 15.5px; } .gx-bk-next em { -webkit-line-clamp: 2; } }
@media (prefers-reduced-motion: reduce) { .gx-bk-cover, .gx-bk-go { transition: none; } .gx-book:hover .gx-bk-cover, .gx-book:focus-visible .gx-bk-cover, .gx-book:hover .gx-bk-go { transform: none; } }
@media (prefers-reduced-transparency: reduce) { .gx-plank, :root:not([data-theme="dark"]) .gx-plank { -webkit-backdrop-filter: none; backdrop-filter: none; background: rgb(var(--surface-rgb, 255, 255, 255)); } }
:root[data-a-contrast="high"] .gx-plank { background: var(--bg); border-color: var(--fg); box-shadow: none; }
:root[data-a-contrast="high"] .gx-bk-cover { outline: 2px solid var(--fg); }`;

const play = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>';
const tick = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** courses: [{ site, course, course_pct, next: { label, href }, href, title }] */
export function shelfHtml(courses, { colourOf = () => "#6c63ff" } = {}) {
  if (!document.getElementById("gx-shelf-css")) document.head.append(Object.assign(document.createElement("style"), { id: "gx-shelf-css", textContent: CSS }));
  const books = courses.map((r) => {
    const pct = Math.round((r.course_pct || 0) * 100), done = pct >= 100, to = r.next?.href || r.href;
    const step = r.next?.label || (done ? `Finished. Revisit “${r.title}”` : `Carry on with “${r.title}”`);
    return `<li><a class="gx-book" href="${esc(to)}" style="--c:${esc(colourOf(r.site))}" aria-label="${esc(`${r.course || r.title}, ${pct}% complete. ${step}`)}">
      <span class="gx-bk-cover" aria-hidden="true"><small>${esc(r.site || "Gradify")}</small><b>${esc(r.course || r.title)}</b>
        <span class="gx-bk-next"><em>${esc(step)}</em><span class="gx-bk-row"><span class="gx-bk-bar"><i style="width:${Math.max(3, pct)}%"></i></span><span>${pct}%</span></span></span>
        <span class="gx-bk-go${done ? " done" : ""}">${done ? tick : play}</span></span></a></li>`;
  }).join("");
  // the shelf takes the light of the most recent course
  return `<div class="gx-shelfwrap" style="--la:${esc(colourOf(courses[0]?.site))}"><ol class="gx-shelf">${books}</ol><div class="gx-plank" aria-hidden="true"></div></div>`;
}

/** kept for callers: the books need no wiring now (hover and focus are CSS); returns a function that stops nothing */
export function wireShelf() {
  return () => {};
}
