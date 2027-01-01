// The one-thing welcome (#/welcome, kit/app/welcome-view.js): one screen, one decision, then a first win.
// Pure, so tests check every answer changes something real and nothing personal reaches Analytics.
//
//   1  What are you studying for?            the level
//   2  Which subjects?                       as many as six
//   3  Which exam board?                     GCSE and A level only
//   4  When do you want it done by?          what for, and a date, this week, or no date
//   5  How do you like to study?             session length, who plans, and what helps
//   6  What would you like to be easier?
//   7  Save it                               a free account, said plainly
//
// Owner's decision, 1 Jan 2027 (replacing STRATEGY-BUILD-PLAN 1.5 for the welcome): ask enough to tailor the app, and
// no practice question during set-up. Every screen can be skipped.
//
// Coverage: a subject is described only as strongly as kit/curriculum/coverage.js allows.
import { coverageOf, QUALIFICATIONS, STATUS } from "../curriculum/coverage.js";

export const STEPS = ["level", "subjects", "board", "when", "how", "easier", "account"];
export const BOARDS = [["aqa", "AQA"], ["edexcel", "Edexcel"], ["ocr", "OCR"], ["wjec", "WJEC or Eduqas"], ["unsure", "Not sure, or a mix"]];
export const WHEN = [["date", "A date I'm working to", "An exam, a test or a deadline", "calendar"], ["week", "This week", "No fixed date, just real progress", "flame"], ["none", "No date", "Steady progress, my own pace", "route"]];
export const FOCUS_MAX = 80;
// the subjects offered as one-tap answers on the first screen (any level): the ones most learners pick
export const ONE_PICKS = ["maths", "biology", "chemistry", "physics", "psychology", "law", "nursing", "medicine", "business", "history", "computing", "literature"];

/** The course a learner's own words name, if any: "Biology paper 1" → biology. Whole words only, longest name first. */
export function matchCourse(text, catalogue = []) {
  const t = ` ${String(text || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
  if (t.trim().length < 3) return null;
  const alias = { maths: ["maths", "math", "mathematics"], literature: ["english literature", "english lit", "literature"], computing: ["computer science", "computing"], gcse: [] };
  const names = catalogue.flatMap((c) => (alias[c.slug] || [c.name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(), c.slug]).map((n) => [n, c]));
  names.sort((a, b) => b[0].length - a[0].length);
  return names.find(([n]) => n && t.includes(` ${n} `))?.[1] || null;
}

export const STYLES = [
  ["visual", "Visual", "Diagrams, maps and pictures", "palette"],
  ["concise", "Concise notes", "Short, to-the-point summaries", "feather"],
  ["flashcards", "Flashcards", "Test myself until it sticks", "layers"],
  ["practice", "Practice questions", "Learn by answering exam-style questions", "checklist"],
];
export const SESSIONS = [["short", "Short bursts", "10 to 15 minutes at a time", "sparkles"], ["long", "Longer sessions", "45 minutes or more", "clock"]];
export const PLANNING = [["guided", "Plan it for me", "Tell me what to do next", "calendar"], ["choose", "I'll choose", "Show me everything and I'll pick", "route"]];
export const LEVELS = [["gcse", "GCSE", "Or National 5", "pencil"], ["a-level", "A level", "Or Highers", "book"], ["university", "University", "A degree or a professional course", "cap"], ["other", "Something else", "Learning for work or for interest", "bulb"]];
export const AIMS = [["exam", "Preparing for exams", "There's a date to work towards", "flame"], ["catchup", "Catching up", "I've fallen behind and want to get back on track", "route"], ["improve", "Improving my grades", "I want to move up a grade or two", "trend"]];
export const EASIER = [
  ["remember", "Remembering facts", "brain"],
  ["understand", "Understanding concepts", "bulb"],
  ["next", "Knowing what to study next", "calendar"],
  ["focus", "Staying focused", "clock"],
  ["exams", "Preparing for exams", "checklist"],
  ["organise", "Organising my notes", "upload"],
];

// subjects offered at each level, from the courses Gradify has; the order is what most learners at that level pick
const AT = {
  gcse: ["maths", "biology", "chemistry", "physics", "gcse", "computing", "history", "literature", "spanish", "psychology", "sociology", "business", "sport", "music", "art"],
  "a-level": ["maths", "biology", "chemistry", "physics", "psychology", "computing", "history", "literature", "sociology", "business", "law", "spanish", "finance", "sport"],
  university: ["law", "medicine", "nursing", "psychology", "business", "finance", "engineering", "computing", "biology", "chemistry", "physics", "maths", "pharmacy", "history", "literature", "sociology", "sport", "dentistry", "veterinary", "teaching", "research", "university"],
};
const QUAL_OF = { gcse: "gcse", "a-level": "a-level", university: "degree" };

/** The courses to offer at a level, each with the claim Gradify can honestly make for it there. */
export function coursesFor(level, catalogue = []) {
  const bySlug = new Map(catalogue.map((c) => [c.slug, c]));
  const order = AT[level] || [...new Set(Object.values(AT).flat())];
  return order.filter((s) => bySlug.has(s)).map((s) => ({ ...bySlug.get(s), claim: claimFor(s, level) }));
}

/** What may be said about a course at a level: the strongest status coverage.js records for that qualification. */
export function claimFor(slug, level) {
  const q = QUAL_OF[level], entry = q && coverageOf(slug).serves.find((x) => x.q === q), qual = q && QUALIFICATIONS[q]?.name;
  if (!entry) return { status: "gradify", text: level === "gcse" || level === "a-level" ? `Gradify's own course, not tied to a ${qual} specification. Check yours.` : "Gradify's own course: useful study, not tied to an official specification." };
  if (entry.status === "verified") return { status: "verified", text: `Checked against the ${qual} specification.` };
  if (entry.status === "mapped") return { status: "mapped", text: `Mapped to ${qual}, not yet verified. Check your own specification.` };
  if (entry.status === "aligned") return { status: "aligned", text: `Written with ${qual} in mind. Exam boards differ, so check your own specification.` };
  return { status: entry.status, text: STATUS[entry.status]?.line || "" };
}

// one quick recall question per course, from a real lesson in it (the answer is what that lesson teaches)
export const RECALL = {
  maths: ["u01-29", "A price goes up by 20% to £60. What was it before?", "£50. Divide by the multiplier: 60 ÷ 1.2 = 50."],
  biology: ["u02-21", "Osmosis is the movement of what, and across what?", "Water molecules, from a dilute solution to a more concentrated one, across a partially permeable membrane."],
  chemistry: ["u01-14", "How many particles are in one mole of a substance?", "6.02 × 10²³, the Avogadro constant."],
  physics: ["u04-10", "What does Newton's second law say, as an equation?", "Resultant force = mass × acceleration (F = ma)."],
  gcse: ["u01-02", "Why does testing yourself beat rereading your notes?", "Pulling an answer out of memory strengthens it far more than seeing it again. That's the testing effect."],
  computing: ["u04-02", "What does a binary search need before it can work?", "A sorted list. It halves the part still to search at every step."],
  history: ["u01-02", "What makes a source primary?", "It comes from the time, or from someone directly involved: a diary, a letter, a photograph."],
  literature: ["u01-02", "What's the difference between form and genre?", "Form is the shape a text takes (a sonnet, a novel, a play). Genre is its kind (tragedy, gothic, comedy)."],
  psychology: ["u03-11", "About how many items does short-term memory hold, according to Miller (1956)?", "About 7, give or take 2."],
  law: ["u03-02", "Is goods on display in a shop window an offer?", "Usually not. It's an invitation to treat (Fisher v Bell, 1961)."],
  medicine: ["u03-01", "How is cardiac output calculated?", "Stroke volume × heart rate."],
  nursing: ["u01-06", "What are the four themes of the NMC Code?", "Prioritise people, practise effectively, preserve safety, and promote professionalism and trust."],
  business: ["u07-08", "How do you work out the break-even output?", "Fixed costs ÷ contribution per unit (selling price minus variable cost per unit)."],
  sociology: ["u01-03", "Who described 'the sociological imagination'?", "C. Wright Mills, in 1959."],
  finance: ["u01-07", "What is the accounting equation?", "Assets = liabilities + capital."],
  spanish: ["u01-03", "With no written accent, where's the stress in a Spanish word ending in a vowel, n or s?", "On the second-to-last syllable."],
  engineering: ["u04-01", "How is normal stress calculated?", "Force ÷ cross-sectional area (σ = F / A)."],
  sport: ["u01-02", "Name three functions of the skeleton.", "Any three of: support, protection, movement, making blood cells, storing minerals."],
};
const RECALL_ANY = [null, "Which helps you remember more: rereading or testing yourself?", "Testing yourself. Pulling an answer from memory strengthens it more than reading it again."];

/** The recall question for a course: its own, or one about how memory works (true for every subject). */
export function recallFor(course) {
  const r = course && RECALL[course.slug];
  const [lesson, q, a] = r || RECALL_ANY;
  return { q, a, href: course && lesson ? `${course.page}#/lesson/${lesson}` : course ? `${course.page}#/home` : "/terms/testing-effect/", lessonLabel: course ? `Open the ${course.name} lesson` : "How the testing effect works" };
}

/** Clean answers from what was saved (unknown values dropped), so old or edited data never breaks a screen. */
export function cleanAnswers(raw = {}) {
  const ok = (list, v) => list.some(([id]) => id === v);
  return {
    styles: (Array.isArray(raw.styles) ? raw.styles : []).filter((v) => ok(STYLES, v)),
    session: ok(SESSIONS, raw.session) ? raw.session : null,
    planning: ok(PLANNING, raw.planning) ? raw.planning : null,
    level: ok(LEVELS, raw.level) ? raw.level : null,
    board: ok(BOARDS, raw.board) ? raw.board : null,
    subjects: (Array.isArray(raw.subjects) ? raw.subjects : []).filter((s) => typeof s === "string" && /^[a-z-]{2,30}$/.test(s)).slice(0, 6),
    aim: ok(AIMS, raw.aim) ? raw.aim : null,
    examDate: /^\d{4}-\d{2}-\d{2}$/.test(raw.examDate || "") ? raw.examDate : null,
    easier: (Array.isArray(raw.easier) ? raw.easier : []).filter((v) => EASIER.some(([id]) => id === v)),
    // the learner's own words: kept on their profile, shown back to them, never sent to Analytics
    focus: String(raw.focus ?? "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, FOCUS_MAX),
    when: ok(WHEN, raw.when) ? raw.when : null,
  };
}

/**
 * The study set-up the answers make: how long a session is, whether the Smart Plan leads, and the dashboard's
 * actions in order, each saying which answer put it there. `course` is the first chosen course (catalogue entry).
 */
export function studySetup(raw, course = null) {
  const a = cleanAnswers(raw), has = (k) => a.easier.includes(k), likes = (k) => a.styles.includes(k);
  const minutes = a.session === "short" ? 15 : a.session === "long" ? 45 : 25;
  const page = course?.page || null;
  const A = [
    { id: "plan", icon: "calendar", title: "Your Smart Plan", line: "What to study today, worked back from your goal.", href: "#/plan",
      score: (a.planning === "guided" ? 3 : 0) + (has("next") ? 3 : 0) + (a.aim === "catchup" ? 2 : 0) + (a.examDate ? 1 : 0),
      why: has("next") ? "You said knowing what to study next is hard" : a.planning === "guided" ? "You asked Gradify to plan it for you" : a.aim === "catchup" ? "You're catching up" : "" },
    { id: "recall", icon: "layers", title: `${minutes}-minute recall`, line: "The flashcards that are fading first.", href: `#/study/min:${minutes}`,
      score: (has("remember") ? 3 : 0) + (likes("flashcards") ? 2 : 0) + (a.session === "short" ? 1 : 0),
      why: has("remember") ? "You want to remember facts" : likes("flashcards") ? "You like testing yourself" : "" },
    { id: "practice", icon: "checklist", title: a.session === "long" ? "Timed practice" : "Practice questions", line: "Exam-style questions, marked as you go.", href: page ? `${page}#/${a.session === "long" ? "exams" : "practice"}` : "#/new",
      score: (has("exams") ? 3 : 0) + (likes("practice") ? 2 : 0) + (a.aim === "exam" ? 2 : 0) + (a.aim === "improve" ? 1 : 0),
      why: has("exams") ? "You want to prepare for exams" : likes("practice") ? "You learn by answering questions" : a.aim === "exam" ? "You're preparing for exams" : "" },
    { id: "lesson", icon: likes("visual") ? "palette" : "book", title: likes("visual") ? "Lessons with diagrams" : "Your next lesson", line: likes("visual") ? "Each idea explained with a labelled diagram." : "One idea at a time, then a quick check.", href: page ? `${page}#/learn` : "#/new",
      score: (has("understand") ? 3 : 0) + (likes("visual") ? 2 : 0) + (a.aim === "catchup" ? 1 : 0),
      why: has("understand") ? "You want to understand concepts" : likes("visual") ? "You learn best visually" : "" },
    { id: "notes", icon: "feather", title: "Notes into flashcards", line: "Paste your notes and get a checked study pack.", href: "#/new",
      score: (has("organise") ? 3 : 0) + (likes("concise") ? 2 : 0) + (likes("flashcards") ? 1 : 0),
      why: has("organise") ? "You want your notes organised" : likes("concise") ? "You like concise notes" : "" },
    { id: "focus", icon: "clock", title: `A focused ${minutes} minutes`, line: "One short block, then stop. Small and steady wins.", href: `#/study/min:${Math.min(minutes, 15)}`,
      score: (has("focus") ? 3 : 0) + (a.session === "short" ? 2 : 0),
      why: has("focus") ? "You want help staying focused" : a.session === "short" ? "You prefer short bursts" : "" },
  ];
  // ties keep the order above: the plan first, then recall
  const actions = A.map((x, i) => ({ ...x, i })).sort((x, y) => y.score - x.score || x.i - y.i).map(({ i, ...x }) => x);
  return { minutes, planFirst: a.planning === "guided" || has("next"), actions, answers: a };
}

/** The profile fields the answers set (the columns the rest of Gradify already reads). */
export function profilePatch(raw, course = null) {
  const a = cleanAnswers(raw), uni = a.level === "university";
  const level = a.level === "gcse" || a.level === "a-level" ? "school" : uni ? "undergraduate" : a.level === "other" ? "professional" : null;
  const goal = a.aim === "exam" || a.examDate ? "exam" : uni ? "course" : "curious";
  const patch = { goal, ...(level ? { level } : {}), exam_date: a.examDate || null, daily_minutes: studySetup(a).minutes };
  if (course?.site) patch.site = course.site;
  return patch;
}

/** The Analytics parameters for an answered screen: short, no free text, nothing personal. */
export function answerEvent(step, raw) {
  const a = cleanAnswers(raw);
  if (step === "prefs") return { step, styles: a.styles.join("+") || "none", session: a.session || "none", planning: a.planning || "none" };
  if (step === "level") return { step, level: a.level || "none" };
  if (step === "subjects") return { step, level: a.level || "none", subjects: a.subjects.length, first: a.subjects[0] || "none" };
  if (step === "aim") return { step, aim: a.aim || "none", has_date: a.examDate ? 1 : 0 };
  if (step === "board") return { step, board: a.board || "none" };
  if (step === "how") return { step, styles: a.styles.join("+") || "none", session: a.session || "none", planning: a.planning || "none" };
  if (step === "easier") return { step, easier: a.easier.join("+") || "none" };
  // the one thing: which course it named (a slug from the catalogue) and whether they typed it, never the words
  if (step === "one") return { step, subject: a.subjects[0] || "none", typed: a.focus ? 1 : 0 };
  if (step === "when") return { step, when: a.when || "none", has_date: a.examDate ? 1 : 0 };
  return { step };
}
