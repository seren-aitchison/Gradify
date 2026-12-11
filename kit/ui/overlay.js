// Modals and slide-out drawers, one implementation for every Gradify page.
//
//   const m = openModal({ title: "Keyboard shortcuts", body: html, actions: [{ label: "Done", primary: true }] });
//   const value = await m.done;        // the chosen action's value, or null when closed
//   const d = openDrawer({ side: "left", title: "Course outline", body: el });   d.close();
//
// Both: focus moves inside and is kept there (Tab cycles), Escape closes, a click on the backdrop closes, focus goes
// back to whatever opened it, the page behind is inert to screen readers and doesn't scroll. Use a modal for short
// actions that don't need their own page, never to confirm something Undo could reverse (see feedback.js).
import { esc, ensureStyles } from "./store.js";
import { uiIcon } from "./icons.js";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
const stack = [];

function layer({ cls, label, inner, onClose, closeOnBackdrop = true }) {
  ensureStyles();
  const back = document.activeElement;
  const el = document.createElement("div");
  el.className = `gx-layer ${cls}`;
  el.innerHTML = inner;
  const box = el.firstElementChild;
  box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", label);
  let resolve; const done = new Promise((r) => (resolve = r));
  const inerted = [...document.body.children].filter((c) => !c.inert && !c.classList.contains("gx-layer") && !c.classList.contains("gx-toasts") && c.id !== "gx-tip");   // the tooltip stays readable over a drawer or modal
  const close = (value = null) => {
    if (!el.isConnected) return;
    const i = stack.indexOf(api); if (i >= 0) stack.splice(i, 1);
    el.classList.add("out");
    const finish = () => { el.remove(); if (!stack.length) { document.documentElement.classList.remove("gx-lock"); inerted.forEach((c) => (c.inert = false)); } back?.focus?.({ preventScroll: true }); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) finish(); else setTimeout(finish, 160);
    onClose?.(value); resolve(value);
  };
  el.addEventListener("click", (e) => { if (closeOnBackdrop && e.target === el) close(); if (e.target.closest("[data-gx-close]")) close(); });
  el.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); close(); return; }
    if (e.key !== "Tab") return;
    const f = [...box.querySelectorAll(FOCUSABLE)].filter((x) => x.offsetParent !== null || x === document.activeElement);
    if (!f.length) { e.preventDefault(); return; }
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  });
  document.body.append(el);
  inerted.forEach((c) => (c.inert = true));
  document.documentElement.classList.add("gx-lock");
  const api = { el, box, close, done };
  stack.push(api);
  requestAnimationFrame(() => (box.querySelector("[autofocus]") || box.querySelector(FOCUSABLE) || box).focus?.());
  return api;
}

const bodyOf = (body) => (typeof body === "string" ? body : "");
const attach = (api, body) => { if (body instanceof Node) api.box.querySelector(".gx-body").append(body); return api; };

/** a modal dialog; actions: [{ label, value, primary, danger, run }] (run(close) may keep it open by returning false) */
export function openModal({ title, body = "", actions = [], size = "md", label = title, onClose } = {}) {
  const api = layer({ cls: "gx-modal", label, onClose, inner: `<div class="gx-dialog gx-${size}" tabindex="-1">
    <header class="gx-dhead"><h2>${esc(title)}</h2><button type="button" class="gx-x" data-gx-close aria-label="Close">${uiIcon("close")}</button></header>
    <div class="gx-body">${bodyOf(body)}</div>
    ${actions.length ? `<footer class="gx-dfoot">${actions.map((a, i) => `<button type="button" class="btn ${a.primary ? "btn-light" : "btn-ghost"} lg btn-sm${a.danger ? " gx-danger" : ""}" data-gx-act="${i}" ${a.primary ? "autofocus" : ""}><span>${esc(a.label)}</span></button>`).join("")}</footer>` : ""}
  </div>` });
  api.box.addEventListener("click", (e) => {
    const b = e.target.closest("[data-gx-act]"); if (!b) return;
    const a = actions[Number(b.dataset.gxAct)];
    if (a.run && a.run(api.close) === false) return;
    api.close(a.value ?? a.label);
  });
  return attach(api, body);
}

/**
 * Asking first, only for what can't be undone (deleting for good, clearing everything): a small dialog that names
 * what goes and what stays, with the destructive choice spelt out ("Delete the deck", not "OK") and Cancel focused.
 * Anything reversible is done at once with Undo instead (kit/ui/feedback.js toast). Resolves true to go ahead.
 *   if (!(await confirmDestructive({ title: "Delete this deck?", body: "Its cards and review history go for good.", confirm: "Delete the deck" }))) return;
 */
export function confirmDestructive({ title, body = "", confirm = "Delete", cancel = "Cancel" } = {}) {
  const m = openModal({ title, size: "sm", body: body ? `<p class="gx-confirm">${esc(body)}</p>` : "", actions: [{ label: cancel, value: false, primary: true }, { label: confirm, value: true, danger: true }] });
  return m.done.then((v) => v === true);
}

/**
 * A question with a choice that isn't destructive ("2 questions are unanswered. Finish anyway?"): the choice spelt
 * out, the safer answer (cancel) focused. Resolves true for the choice. The one way to ask, in place of confirm().
 */
export function ask({ title, body = "", confirm = "Continue", cancel = "Cancel" } = {}) {
  const m = openModal({ title, size: "sm", body: body ? `<p class="gx-confirm">${esc(body)}</p>` : "", actions: [{ label: cancel, value: false, primary: true }, { label: confirm, value: true }] });
  return m.done.then((v) => v === true);
}

/**
 * Asking for a short piece of text (a name, a note, an answer): a labelled field, Enter to go ahead, Escape or Cancel
 * to leave it. Resolves the trimmed text, or null if cancelled; an empty answer counts as cancelled unless
 * allowEmpty. The one way to ask for text, in place of prompt().
 *   const name = await askText({ title: "Name this search", label: "Name", value: q });
 */
export function askText({ title, label = title, value = "", confirm = "Save", cancel = "Cancel", placeholder = "", hint = "", multiline = false, allowEmpty = false } = {}) {
  const id = `gx-ask-${Math.random().toString(36).slice(2, 8)}`;
  const field = multiline
    ? `<textarea id="${id}" class="gx-ask-in" rows="3" placeholder="${esc(placeholder)}" autofocus>${esc(value)}</textarea>`
    : `<input id="${id}" class="gx-ask-in" type="text" value="${esc(value)}" placeholder="${esc(placeholder)}" autocomplete="off" autofocus>`;
  let result = null;
  const take = () => { const v = String(m.box.querySelector(`#${id}`).value || "").trim(); if (!v && !allowEmpty) return false; result = v; return true; };
  const m = openModal({ title, size: "sm", body: `<label class="gx-ask" for="${id}"><span>${esc(label)}</span>${field}</label>${hint ? `<p class="gx-confirm">${esc(hint)}</p>` : ""}`,
    actions: [{ label: cancel, value: false }, { label: confirm, value: true, primary: true, run: (close) => { if (!take()) { m.box.querySelector(`#${id}`).focus(); return false; } close(true); return false; } }] });
  const input = m.box.querySelector(`#${id}`);
  // the text is ready to type over; Enter goes ahead (a new line in a longer answer needs Shift+Enter)
  requestAnimationFrame(() => { input.focus(); input.select?.(); });
  input.addEventListener("keydown", (e) => { if (e.isComposing || e.keyCode === 229) return;   // Enter that picks a word while composing (Japanese, Chinese…) isn't a submit
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); if (take()) m.close(true); } });
  return m.done.then((v) => (v === true ? result : null));
}

/** a slide-out drawer from the left or right (navigation, contextual tools) */
export function openDrawer({ title, body = "", side = "right", label = title, onClose } = {}) {
  const api = layer({ cls: `gx-drawer gx-${side}`, label, onClose, inner: `<div class="gx-panel" tabindex="-1">
    <header class="gx-dhead"><h2>${esc(title)}</h2><button type="button" class="gx-x" data-gx-close aria-label="Close">${uiIcon("close")}</button></header>
    <div class="gx-body">${bodyOf(body)}</div></div>` });
  return attach(api, body);
}

/** is any modal or drawer open (keyboard shortcuts stand aside while one is) */
export const overlayOpen = () => stack.length > 0 || Boolean(document.querySelector(".co-modal, .gd-zoom, .cx-pal, .gx-pal"));
