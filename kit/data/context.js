// The learner's context: what they study, where, at what level, for which exam and when. Worked out from what
// Gradify already knows, so no form asks for it twice and every tool starts set up for it (docs/FORMS.md).
//
//   const ctx = learningContext(profile)      { site, subject, course, qualification, board, level, examDate,
//                                               dailyMinutes, known, inferred }
//   prefill(form, ctx)                        fields marked data-context="subject|site|course|qualification|board|
//                                             level|examDate|dailyMinutes|title" are filled when empty
//   nextQuestion(ctx, { dismissed })          the one thing worth asking next (or null): never a questionnaire
//
// Where each piece comes from, most specific first:
//   course        the course open now, else the one most recently studied (gradify.recent)
//   site/subject  the site the learner is on, else their chosen subject (onboarding), else the recent course's site
//   qualification My curriculum (learner.curriculum), else the course's own level
//   board         learner.board (asked once, when it would change something), else none
//   level, examDate, dailyMinutes   the profile (onboarding answers, editable in Settings)
// The derivation is pure (tests/forms.test.mjs); learningContext reads this browser.
import { SITES } from "../core/site.js";
import { learnerOf } from "./profile.js";

const QUAL_KIND = { gcse: "gcse", "a-level": "a-level", as: "as", nat5: "nat5", higher: "higher", "adv-higher": "adv-higher", ib: "ib", degree: "university", bachelor: "university", master: "university" };
const LEVEL_QUAL = { school: null, undergraduate: "university", postgraduate: "university", professional: null };
export const BOARD_NAMES = { aqa: "AQA", edexcel: "Pearson Edexcel", ocr: "OCR", wjec: "WJEC", eduqas: "WJEC Eduqas", sqa: "SQA", ccea: "CCEA" };
// sites whose learners sit exams with a board (school qualifications)
const BOARDED = new Set(["SciGradify", "MathGradify", "HistoryGradify", "LitGradify", "PsychGradify", "SocGradify", "BusinessGradify", "ArtGradify", "MusicGradify", "LanguageGradify", "EcoGradify", "TechGradify", "SportGradify", "YouthGradify", "EconGradify", "GeographyGradify"]);

/** a site's subject when no better name is given: "LawGradify" → "Law" (the app passes its own names, subjectName) */
export const subjectOf = (site) => (SITES.some((s) => s.n === site) ? String(site).replace(/Gradify$/, "") : String(site || "")) || "";

/**
 * Everything known about what the learner is studying, with where each piece came from. Pure.
 * o: { profile, learner, recent: [{ site, slug, course, href, t }], here: { site, course: { slug, name, href } } }
 */
export function contextFrom({ profile = {}, learner = {}, recent = [], here = {}, quals = {}, subjectName = subjectOf } = {}) {
  const inferred = {}, known = {};
  const r0 = [...recent].sort((a, b) => (b.t || 0) - (a.t || 0))[0] || null;
  const course = here.course || (r0 ? { slug: r0.slug, name: r0.course, href: String(r0.href || "").split("#")[0], site: r0.site } : null);
  if (here.course) known.course = "open now"; else if (course) inferred.course = "the course you studied last";
  let site = here.site || null;
  if (site) known.site = "this site";
  else if (profile.site) { site = profile.site; known.site = "your chosen subject"; }
  else if ((learner.subjects || [])[0]) { site = learner.subjects[0]; known.site = "your chosen subject"; }
  else if (course?.site) { site = course.site; inferred.site = "the course you studied last"; }
  const level = profile.level || null; if (level) known.level = "your answers";
  const qid = learner.curriculum?.qualification || null, q = qid ? quals[qid] || null : null;
  let qualification = q ? { id: qid, name: q.name, kind: QUAL_KIND[q.type] || q.type || null } : null;
  if (qualification) known.qualification = "My curriculum";
  else if (level && LEVEL_QUAL[level]) { qualification = { id: null, name: "Degree", kind: LEVEL_QUAL[level] }; inferred.qualification = "your level"; }
  const board = learner.board || null; if (board) known.board = "your answer";
  const examDate = profile.exam_date || null; if (examDate) known.examDate = "your answers";
  const dailyMinutes = Number(profile.daily_minutes) || 25; (profile.daily_minutes ? known : inferred).dailyMinutes = profile.daily_minutes ? "your answers" : "a sensible start";
  return { site, subject: site ? subjectName(site) : "", course, qualification, board, boardName: board ? BOARD_NAMES[board] || board : null, level, examDate, dailyMinutes, goal: profile.goal || null, known, inferred };
}

/**
 * The single next thing worth asking, or null. Only what would change something the learner does next, one at a time,
 * each skippable and remembered when skipped (dismissed: Set of keys). Never asks what's known or can be inferred.
 */
export function nextQuestion(ctx, { dismissed = new Set(), now = Date.now() } = {}) {
  const ask = [];
  if (!ctx.site) ask.push({ key: "subject", q: "What are you studying?", why: "Gradify opens on the right courses and tools for it." });
  if (!ctx.examDate && ctx.goal !== "curious" && ctx.goal !== "course") ask.push({ key: "examDate", q: "When's your exam?", why: "Your plan works back from it. No exam? Say so and you'll learn at your own pace." });
  if (!ctx.board && ctx.level === "school" && BOARDED.has(ctx.site || "") && (!ctx.qualification || ["gcse", "a-level", "as"].includes(ctx.qualification.kind))) ask.push({ key: "board", q: "Which exam board?", why: "Search and the specification views show your board's content first." });
  if (ctx.examDate && Date.parse(ctx.examDate) < now - 864e5) ask.push({ key: "examPassed", q: "Your exam date has passed. What's next?", why: "Set the next one, or learn at your own pace." });
  return ask.find((x) => !dismissed.has(x.key)) || null;
}

/** fill empty fields marked data-context with what's known (never overwriting what's there) */
export function prefill(form, ctx) {
  const value = { subject: ctx.subject, site: ctx.site, course: ctx.course?.slug, courseName: ctx.course?.name, qualification: ctx.qualification?.kind, board: ctx.board, level: ctx.level, examDate: ctx.examDate, dailyMinutes: ctx.dailyMinutes };
  for (const el of form.querySelectorAll("[data-context]")) {
    const v = value[el.dataset.context]; if (v == null || v === "") continue;
    if (el.type === "checkbox" || el.type === "radio") continue;
    if (el.value && el.dataset.contextOverride == null) continue;
    if (el.tagName === "SELECT" && ![...el.options].some((o) => o.value === String(v))) continue;
    el.value = String(v);
    el.dataset.prefilled = "1";
    const hint = el.closest("label")?.querySelector(".gx-ctxhint");
    if (!hint && el.closest("label")) el.closest("label").insertAdjacentHTML("beforeend", `<small class="gx-ctxhint">From what you're studying</small>`);
  }
  return form;
}

// ---------- in the browser ----------
const readRecent = () => { try { return JSON.parse(localStorage.getItem("gradify.recent") || "[]"); } catch { return []; } };
const DISMISS = "gradify.asked";
export const dismissedQuestions = () => { try { return new Set(JSON.parse(localStorage.getItem(DISMISS) || "[]")); } catch { return new Set(); } };
export function dismissQuestion(key) { try { const s = dismissedQuestions(); s.add(key); localStorage.setItem(DISMISS, JSON.stringify([...s])); } catch { /* fine */ } }
let qualsP = null;
/** qualification names by id (kit/curriculum/world.js), loaded once */
export const loadQuals = () => (qualsP ||= import("../curriculum/world.js").then((m) => Object.fromEntries(m.qualifications().map((q) => [q.id, q]))).catch(() => ({})));
/** the context now: the profile's answers, this browser's recent courses and where the learner is */
export async function learningContext(profile = {}, here = {}, { subjectName } = {}) {
  return contextFrom({ profile, learner: learnerOf(profile), recent: readRecent(), here, quals: await loadQuals(), ...(subjectName ? { subjectName } : {}) });
}
