// What a student is studying: the specifications they picked ("AQA GCSE Biology", "SQA Higher Chemistry"), on this
// device, so every Gradify page can put them first: the home page and Explore show "Your courses", a course page
// shows "Your course: AQA GCSE Biology · Change", and lessons say when they go beyond it.
//   studying()             → [{ spec, name, board, qual, level, subject, course, at }], newest first (at most 6)
//   current(course?)       → the one in use (for a Gradify course: the newest that course teaches), or null
//   choose(entry)          → adds it (or moves it first); fires "gradify:studying"
//   forget(spec)           → removes it
// Signed-in learners also keep a qualification on their profile (kit/app/curriculum-views.js); this is the per-device
// list the public pages can read without an account. Storage can be blocked: every read and write is guarded.
const KEY = "gradify.studying";
const MAX = 6;

function read() {
  try { const v = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(v) ? v.filter((x) => x && x.spec) : []; } catch { return []; }
}
function write(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); } catch { /* blocked storage: the choice lasts this page only */ }
  try { dispatchEvent(new CustomEvent("gradify:studying", { detail: list })); } catch { /* not in a browser */ }
}

export const studying = () => read();
export function current(course = null) {
  const list = read();
  return (course ? list.find((x) => x.course === course) : list[0]) || null;
}
export function choose(entry) {
  if (!entry?.spec) return;
  const list = read().filter((x) => x.spec !== entry.spec);
  list.unshift({ ...entry, at: Date.now() });
  write(list);
}
export function forget(spec) { write(read().filter((x) => x.spec !== spec)); }
