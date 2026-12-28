// Gradify Learn (learn.html, docs/LEARN.md): the Learn card's home. Three views: student, teacher or school, parent.
import { teacher, stopTools } from "./teacher.js";
import { student } from "./student.js";
import { parent } from "./parent.js";
import { revision } from "./revision.js";

export const VIEWS = [["student", "Student", "My points, activities and portfolio", "#0ea5e9", "🎒"], ["teacher", "Teacher or school", "Run a class, or a whole school", "#6c5ce7", "🍎"], ["parent", "Parent or carer", "See your child's day and message the teacher", "#10b981", "🏡"]];
const RENDER = { student, teacher, parent, revision };
const KEY = "gradify.learn.view";

export function mountLearn(root, nav) {
  let turn = 0;
  const draw = async () => {
    const [name, ...rest] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    const mine = ++turn;
    stopTools();
    nav.innerHTML = VIEWS.map(([id, label]) => `<a href="#/${id}" ${id === name ? 'aria-current="page"' : ""}>${label}</a>`).join("");
    const view = document.createElement("div"); view.className = "ln-view"; root.replaceChildren(view);   // a late answer draws off the page
    if (!RENDER[name]) {
      let last = ""; try { last = localStorage.getItem(KEY) || ""; } catch { /* none */ }
      view.innerHTML = `<p class="ln-kicker">Gradify Learn</p><h1>Who's using it?</h1><div class="ln-choose">${VIEWS.map(([id, label, text, colour, icon]) => `<a class="ln-door" href="#/${id}" style="--c:${colour}"><span aria-hidden="true">${icon}</span><b>${label}</b><span>${text}${id === last ? " · last used" : ""}</span></a>`).join("")}</div>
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
