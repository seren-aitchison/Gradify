// Gradify Learn (learn.html, docs/LEARN.md): the Learn card's home. Three views: student, teacher or school, parent.
import { icon } from "../core/icons.js";
import { art } from "../ui/art.js";
import { glButtonHtml } from "../ui/card-bar.js";
import { uiIcon } from "../ui/icons.js";
import { openModal } from "../ui/overlay.js";
import { mountSyncStatus } from "../ui/sync-status.js";
import { mountInbox } from "../ui/inbox.js";
import { decorateCard, fillCardGap } from "../ui/card-screens.js";
import { teacher, stopTools } from "./teacher.js";
import { student } from "./student.js";
import { parent } from "./parent.js";
import { revision } from "./revision.js";

export const VIEWS = [["student", "Student", "My points, activities and portfolio", "#0ea5e9", "backpack"], ["teacher", "Teacher or school", "Run a class, or a whole school", "#6c5ce7", "teaching"], ["parent", "Parent or carer", "See your child's day and message the teacher", "#10b981", "house"]];
const RENDER = { student, teacher, parent, revision };
const KEY = "gradify.learn.view";
const BAR = [["student", "Student", "cap"], ["teacher", "Teacher", "people"], ["parent", "Parent", "home"], ["revision", "Revision", "trend"]];

// the app's own top bar (app.html): menu, the card's G and name, search, sync, notifications; theme-boot adds "Aa"
const PLACES = [["/learn.html#/student", "Student"], ["/learn.html#/teacher", "Teacher or school"], ["/learn.html#/parent", "Parent or carer"], ["/learn.html#/revision", "Revision"],
  ["/app.html#/learning", "Courses"], ["/app.html#/study", "Flashcards"], ["/app.html#/progress", "Progress"], ["/app.html#/cards", "Your cards"], ["/app.html#/account", "Settings"]];
function mountBar(doc) {
  const bar = doc.querySelector("header.app-bar"); if (!bar) return;
  const menu = bar.querySelector(".lo-menu"), find = bar.querySelector(".lo-searchbtn");
  menu.innerHTML = uiIcon("menu");
  menu.addEventListener("click", () => {
    const m = openModal({ title: "Gradify Learn", size: "sm", body: `<ul class="ln-menu">${PLACES.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul>` });
    m.box?.addEventListener("click", (e) => { if (e.target.closest("a")) m.close(); });
  });
  find.innerHTML = `${uiIcon("search")}<span>Search</span>`;
  mountSyncStatus(find, { where: "afterend" });
  mountInbox(bar.querySelector(".gx-sync") || find);
}

// small drawings beside headings and one in the empty stretch above the toolbar, redrawn when a screen redraws itself
function illustrate(root, key) {
  const win = root.ownerDocument.defaultView;
  if (!win.MutationObserver || !win.requestAnimationFrame) return () => {};
  let due = 0;
  const draw = () => {
    due = 0; watch.disconnect();
    try { decorateCard(root.querySelector(".ln-view") || root); if (!root.querySelector(".cb-gap")) fillCardGap(root, key()); } catch (e) { console.warn("spots", e); }
    win.requestAnimationFrame(() => watch.observe(root, { childList: true, subtree: true }));
  };
  const watch = new win.MutationObserver(() => { if (!due) due = win.setTimeout(draw, 250); });
  watch.observe(root, { childList: true, subtree: true });
  return draw;
}

export function mountLearn(root) {
  let turn = 0;
  const doc = root.ownerDocument;
  mountBar(doc);
  doc.body.insertAdjacentHTML("beforeend", `<nav class="cbar" aria-label="View"><div class="cbar-pill"></div>${glButtonHtml().replace('href="#/cards"', 'href="/app.html#/cards"')}</nav>`);
  const nav = doc.querySelector(".cbar-pill");
  const pictures = illustrate(root, () => `ln-${location.hash.replace(/^#\/?/, "").split("/")[0] || "home"}`);
  const draw = async () => {
    const [name, ...rest] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    const mine = ++turn;
    stopTools();
    nav.innerHTML = BAR.map(([id, label, ic]) => `<a class="cbar-tab ${id === name ? "on" : ""}" href="#/${id}" ${id === name ? 'aria-current="page"' : ""}>${icon(ic)}<span>${label}</span></a>`).join("");
    const view = document.createElement("div"); view.className = "ln-view"; root.replaceChildren(view);   // a late answer draws off the page
    if (!RENDER[name]) {
      let last = ""; try { last = localStorage.getItem(KEY) || ""; } catch { /* none */ }
      view.innerHTML = `<p class="ln-kicker">Gradify Learn</p><h1>Who's using it?</h1><div class="ln-choose">${VIEWS.map(([id, label, text, colour, drawing]) => `<a class="ln-door" href="#/${id}" style="--c:${colour}"><span class="ln-art" aria-hidden="true">${art(drawing)}</span><b>${label}</b><span>${text}</span><i>${id === last ? "Carry on" : "Open"} →</i></a>`).join("")}</div>
        <p><a href="#/revision">Parents: follow your child's revision</a></p>
        <p class="ln-meta">Your own studying is in <a href="/app.html#/learning">your courses</a>. Classes are invite-only, with no adverts.</p>`;
      return;
    }
    try { localStorage.setItem(KEY, name === "revision" ? "parent" : name); } catch { /* not kept */ }
    view.innerHTML = '<p class="ln-empty" aria-busy="true">Loading…</p>';
    try { await RENDER[name](view, rest, () => mine === turn); }
    catch (e) { console.error(e); if (mine === turn) view.innerHTML = '<p class="ln-empty">This didn\'t load. Check your connection and try again.</p>'; }
  };
  addEventListener("hashchange", draw);
  return draw();
}
