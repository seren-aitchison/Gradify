// Creating from where you are (docs/WORKFLOWS.md, "Contextual creation"): inside a lesson, Create opens a tool
// already set up for it: the subject, course, exam board, topic, lesson and specification points are known, so the
// flashcard creator starts with the lesson's facts as cards, the mind map with its ideas, the quiz with the lesson
// chosen, the plan with a block named for it. The tool shows where it came from, with a way back.
//
//   handOff(ctx, { facts, pick })   before opening a tool: the context (and, for cards and maps, the lesson's facts)
//   createContext()                 in the tool: the context it was opened with, if recent (else null)
//   fromBanner(ctx)                 "From Prokaryotic cells · Biology · Cells and cell types · AQA · 2.1.1 ← Back"
import { esc } from "./store.js";

const KEY = "gradify.createCtx", PICK = "gradify.tools.pick", LAST = "gradify.tools.lastpick", FRESH = 2 * 3600e3;
const put = (store, k, v) => { try { store.setItem(k, JSON.stringify(v)); } catch { /* storage off: the tool opens empty */ } };

/**
 * ctx: { course, slug, unit, lesson, lessonTitle, topic, board, level, spec: [ids], back (href), coursePath, rid }
 * facts: the lesson's facts (kit/tools/search.js factsOf groups) for the cards and map creators to start from;
 * pick: true to choose the lesson in the tools' "what to use" picker (quizzes, games, the reader)
 */
export function handOff(ctx, { facts = null, pick = false, tool = null } = {}) {
  // the tool it's for: only that tool takes it, so a context left behind never lands on something else
  put(localStorage, KEY, { ...ctx, tool, at: Date.now() });
  if (facts) put(sessionStorage, PICK, facts.flatMap((g) => g.facts.map((f) => ({ ...f, lesson: ctx.lessonTitle, course: ctx.course, slug: ctx.slug, lessonId: ctx.lesson, section: g.section }))));
  if (pick) {
    let last = {}; try { last = JSON.parse(localStorage.getItem(LAST)) || {}; } catch { /* fine */ }
    put(localStorage, LAST, { ...last, kind: "lesson", slug: ctx.slug, unit: ctx.unit, lesson: ctx.lesson });
  }
}
/** the context a tool was opened with, if it was opened from a lesson in the last two hours, for this tool */
export function createContext(tool = null, now = Date.now()) {
  try { const c = JSON.parse(localStorage.getItem(KEY) || "null"); return c && now - (c.at || 0) < FRESH && (!tool || !c.tool || c.tool === tool) ? c : null; } catch { return null; }
}
/** where it came from, in one quiet line, with the way back */
export function fromBanner(ctx) {
  if (!ctx) return "";
  const bits = [ctx.course, ctx.topic, ctx.board, ...(ctx.spec?.length ? [`Specification ${ctx.spec.slice(0, 3).join(", ")}${ctx.spec.length > 3 ? "…" : ""}`] : [])].filter(Boolean);
  return `<p class="gx-from"><span>From <b>${esc(ctx.lessonTitle || ctx.topic || ctx.course)}</b>${bits.length ? ` · ${esc(bits.join(" · "))}` : ""}</span>${ctx.back ? `<a href="${esc(ctx.back)}">← Back to the lesson</a>` : ""}</p>`;
}
/** a resource id as course path and lesson id: "lesson:/scigradify/biology/u02-02" → { coursePath, lesson } */
export function lessonOfRid(rid) {
  const m = /^lesson:(\/.*\/)([^/]+)$/.exec(String(rid || ""));
  return m ? { coursePath: m[1], lesson: m[2] } : null;
}
/** the context, once: a tool that makes something from it keeps it on what it made (so the banner stays with it) */
export function takeContext(tool = null, now = Date.now()) { const c = createContext(tool, now); if (c) { try { localStorage.removeItem(KEY); } catch { /* fine */ } } return c; }
