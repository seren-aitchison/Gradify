// Whiteboard presenter: full-screen slides with a timer, a random student picker and random groups.
// Keys: arrows/space move, R reveals, B blanks the screen, T timer, P picks a student, G groups, +/- text size, C colours, Esc leaves.
import { esc } from "../core/text.js";
import { picker, randomGroups, fmtTime, SIZES, SCHEMES, clampSize } from "../data/presenter.js";

const CSS = `<style>
.pr-root{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;font-family:system-ui,sans-serif}
.pr-stage{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:4vmin;overflow:auto;gap:3vmin}
.pr-stage h1{margin:0;font-size:1.25em;line-height:1.15}.pr-stage p{margin:0;white-space:pre-wrap;max-width:36em;line-height:1.35}
.pr-ans{font-weight:700}.pr-ans[hidden]{display:none}
.pr-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;padding:10px;border-top:2px solid currentColor}
.pr-bar button{font:inherit;font-size:1rem;padding:10px 14px;min-height:44px;border-radius:10px;border:2px solid currentColor;background:transparent;color:inherit;cursor:pointer}
.pr-bar button:focus-visible{outline:4px solid var(--pr-accent);outline-offset:2px}
.pr-count{font-size:.95rem}.pr-tool{font-size:.55em;border:2px solid var(--pr-accent);border-radius:14px;padding:2vmin 4vmin}
</style>`;

/**
 * Open the presenter over the page. `slides` come from buildSlides; `names` are the students' nicknames (kept on this
 * screen only). Returns a function that closes it. Focus goes to the stage and returns to where it was.
 */
export function present({ title = "Lesson", slides, names = [] }, doc = document) {
  const was = doc.activeElement, root = doc.createElement("div");
  let i = 0, shown = false, size = 2, scheme = "dark", blank = false, tool = "", t = null, left = 0, running = false;
  const pick = picker(names);
  root.className = "pr-root"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", `Presenting ${title}`);
  const live = () => root.querySelector("#pr-live");
  const say = (m) => { const l = live(); if (l) l.textContent = m; };
  const slide = () => slides[i];
  const draw = () => {
    const c = SCHEMES[scheme], s = slide(), keep = root.contains(doc.activeElement) ? doc.activeElement.dataset?.a : null;
    root.style.cssText = `background:${c.bg};color:${c.fg};--pr-accent:${c.accent}`;
    const body = blank ? "" : tool || (!s ? `<h1>No slides</h1>` : s.kind === "card"
      ? `<h1>${esc(s.front)}</h1><p class="pr-ans" ${shown ? "" : "hidden"} style="color:${c.accent}">${esc(s.back)}</p>`
      : `<h1>${esc(s.title)}</h1>${s.body ? `<p>${esc(s.body)}</p>` : ""}`);
    root.innerHTML = `${CSS}<div class="pr-stage" tabindex="-1" style="font-size:${SIZES[size]}rem">${body}</div>
      <div class="pr-bar" role="toolbar" aria-label="Presenter controls"><span class="pr-count">${slides.length ? `${i + 1} of ${slides.length}` : ""}</span>
        <button type="button" data-a="prev">Back</button><button type="button" data-a="reveal">${s?.kind === "card" ? (shown ? "Hide answer" : "Show answer") : "Next"}</button><button type="button" data-a="next">Next</button>
        <button type="button" data-a="timer">Timer</button><button type="button" data-a="pick" ${names.length ? "" : "disabled"}>Pick a student</button><button type="button" data-a="groups" ${names.length > 3 ? "" : "disabled"}>Groups</button>
        <button type="button" data-a="blank" aria-pressed="${blank}">Blank</button><button type="button" data-a="smaller" aria-label="Smaller text">A−</button><button type="button" data-a="bigger" aria-label="Bigger text">A+</button>
        <button type="button" data-a="colours">${scheme === "dark" ? "Light" : "Dark"} screen</button><button type="button" data-a="exit">Leave</button></div><div id="pr-live" class="sr-only" style="position:absolute;left:-9999px" aria-live="polite"></div>`;
    if (keep) root.querySelector(`[data-a="${keep}"]`)?.focus();
  };
  const go = (n) => { i = Math.max(0, Math.min(slides.length - 1, n)); shown = false; tool = ""; blank = false; draw(); };
  const stop = () => { clearInterval(t); t = null; running = false; };
  const timerView = () => {
    tool = `<div class="pr-tool"><div style="font-size:2.2em;font-variant-numeric:tabular-nums" id="pr-t">${fmtTime(left)}</div><p class="pr-ctl">${[1, 2, 5, 10].map((m) => `<button type="button" data-m="${m}" style="font:inherit;margin:4px">${m} min</button>`).join("")}<button type="button" data-a="tgo" style="font:inherit;margin:4px">${running ? "Pause" : "Start"}</button></p></div>`; draw();
  };
  const tick = () => { left -= 1; const e = root.querySelector("#pr-t"); if (e) e.textContent = fmtTime(left); if (left <= 0) { stop(); say("Time is up"); timerView(); const e2 = root.querySelector("#pr-t"); if (e2) e2.textContent = "Time's up"; } };
  const actions = {
    prev: () => go(i - 1), next: () => go(i + 1),
    reveal: () => { if (slide()?.kind === "card" && !shown) { shown = true; draw(); say(slide().back); } else if (slide()?.kind === "card") { shown = false; draw(); } else go(i + 1); },
    blank: () => { blank = !blank; draw(); },
    smaller: () => { size = clampSize(size - 1); draw(); }, bigger: () => { size = clampSize(size + 1); draw(); },
    colours: () => { scheme = scheme === "dark" ? "light" : "dark"; draw(); },
    pick: () => { const n = pick.next(); if (n == null) return; tool = `<div class="pr-tool"><div style="font-size:2em">${esc(n)}</div><p style="font-size:.5em">${pick.left()} left before everyone has had a turn</p></div>`; blank = false; draw(); say(n); },
    groups: () => { const g = randomGroups(names, 4); tool = `<div class="pr-tool" style="font-size:.45em;text-align:left">${g.map((m, k) => `<p><b>Group ${k + 1}:</b> ${m.map(esc).join(", ")}</p>`).join("")}</div>`; blank = false; draw(); },
    timer: () => { if (tool.includes('id="pr-t"')) { tool = ""; draw(); } else timerView(); },
    tgo: () => { if (running) stop(); else if (left > 0) { running = true; t = setInterval(tick, 1000); } timerView(); },
    exit: () => close(),
  };
  const onKey = (e) => {
    if (e.target.closest?.("input,textarea,select")) return;
    const k = e.key, map = { ArrowRight: "next", PageDown: "next", ArrowLeft: "prev", PageUp: "prev", " ": "reveal", Enter: null, r: "reveal", R: "reveal", b: "blank", B: "blank", t: "timer", T: "timer", p: "pick", P: "pick", g: "groups", G: "groups", "+": "bigger", "=": "bigger", "-": "smaller", c: "colours", C: "colours", Escape: "exit" };
    if (e.target.closest?.("button") && (k === " " || k === "Enter")) return;
    const a = map[k]; if (a) { e.preventDefault(); const btn = root.querySelector(`[data-a="${a}"]`); if (a === "exit" || !btn?.disabled) actions[a](); }
  };
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.m) { stop(); left = +b.dataset.m * 60; timerView(); return; }
    actions[b.dataset.a]?.();
  });
  doc.addEventListener("keydown", onKey);
  function close() { stop(); doc.removeEventListener("keydown", onKey); root.remove(); was?.focus?.(); }
  doc.body.appendChild(root); draw(); root.querySelector(".pr-stage")?.focus();
  return close;
}
