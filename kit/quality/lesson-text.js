// Reads a teacher's pasted lesson plan or notes (plain text, no special format) into the lesson shape that
// kit/quality/score.js scores. Pure: text in, lesson out, nothing leaves the device.
//
// This is a heuristic reader. It looks for the usual signs of each part of a lesson (a "Learning objectives" heading,
// "Students will be able to…", "Starter", a line ending in "?", "e.g.", a year) and reports what it found, so the
// teacher can see how their text was read. It never invents content, and where it can't tell it counts nothing.

const SECTIONS = [
  ["objectives", /^(learning\s+)?(objectives?|intentions?|outcomes?|aims?|goals?|success criteria|lo|walt|swbat)\b/i],
  ["prior", /^(prior|previous|prerequisite|background)\b.*(knowledge|learning|lesson)?|^(builds on|links? to|follows)\b/i],
  ["vocab", /^(key\s+)?(vocab(ulary)?|terms?|words?|definitions?|glossary|tier\s*[23] words?)\b/i],
  ["retrieval", /^(starter|do now|retrieval|recap|settler|warm.?up|hook|entry task|low.?stakes)\b/i],
  ["summary", /^(plenary|summary|conclusion|wrap.?up|review|exit (ticket|task)|reflection|closing)\b/i],
  ["assessment", /^(assessment|check(s|ing)? (for )?understanding|questions?|afl|hinge|quiz|homework|independent practice)\b/i],
  ["misconceptions", /^(misconceptions?|common (mistakes?|errors?)|pitfalls?)\b/i],
  ["resources", /^(resources?|materials?|equipment|references?|sources?|reading|bibliography)\b/i],
  ["main", /^(main|activity|activities|development|teaching|input|explanation|direct instruction|lesson|body|differentiation|support|extension|stretch|challenge)\b/i],
];
const BULLET = /^\s*(?:[-*•–·]|\d+[.)]|[a-z][.)])\s+/;
const endp = (s) => (/[.!?]$/.test(s) ? s : `${s}.`);
const clean = (s) => s.replace(/\*\*|__|`/g, "").replace(/\s+/g, " ").trim();
const wordsOf = (s) => String(s).split(/\s+/).filter(Boolean);

/** a heading, or null: markdown #, ALL CAPS, a short line ending in ":", or a known lesson section on its own line */
function headingOf(line) {
  const t = clean(line.replace(/^#+\s*/, "")), hashed = /^#+\s/.test(line.trim());
  if (!t || (!hashed && BULLET.test(line))) return null;
  const bare = t.replace(/^\d+[.)]\s*/, "").replace(/\s*[(\[].*?[)\]]\s*$/, "").replace(/\s*[:\-–—]\s*$/, "").replace(/^(part|stage|step|phase)\s+\d+\s*[:\-–—]?\s*/i, "").trim();
  if (hashed) return bare;
  if (t.length > 70 || /[.?!]$/.test(t)) return null;
  const caps = /[A-Z]/.test(t) && t === t.toUpperCase() && wordsOf(t).length <= 8;
  const colon = /:$/.test(t) && wordsOf(t).length <= 8;
  const known = SECTIONS.some(([, re]) => re.test(bare)) && wordsOf(bare).length <= 5;
  return caps || colon || known ? bare : null;
}
const sectionOf = (head) => SECTIONS.find(([, re]) => re.test(head))?.[0] || "other";

const QUESTION_HIGHER = /^(why|how|explain|describe|compare|evaluate|justify|predict|what (would|might|could|if)|to what extent|suggest|analy[sz]e|discuss|apply)\b/i;
const QUESTION_NUM = /^(calculate|work out|find the|solve|how (many|much))\b/i;
const EXAMPLE = /\b(worked example|for example|for instance|e\.g\.|model(?:l?ed)? (?:answer|solution|response)|teacher models?|i do\b|we do\b|think.?aloud|walk through)/i;
const PITFALL = /\b(misconception|common (mistake|error)s?|pitfall|often (confuse|think|get)|students (often|tend)|watch out|mistake)/i;
const INTERACTIVE = /\b(interactive|simulation|demo(nstration)?|practical|experiment|hands.?on|role.?play|group work|pair work|in pairs|discussion|think.?pair.?share|mini.?whiteboards?|card sort|game|debate|jigsaw|investigation)\b/i;
const RETRIEVAL = /\b(retrieval|recap|do now|low.?stakes|spaced|interleav|flash.?cards?|knowledge organi[sz]er|exit (ticket|task)|hinge question|cold.?call|quiz|brain dump|blurt)/i;
const SOURCE = /https?:\/\/|\((?:[A-Z][A-Za-z-]+(?: (?:et al\.?|and|&) ?[A-Za-z]*)?,? )?(?:19|20)\d{2}\)|\bsources?\s*:|\badapted from\b|\b(textbook|specification|spec point|mark scheme|examiners?'? report)\b|\b(AQA|OCR|Edexcel|WJEC|CCEA|Pearson|Cambridge)\b/i;
const EVIDENCE = /\b(research (shows|suggests|finds)|evidence (shows|suggests|from)|studies (show|suggest)|according to|meta.?analysis|Education Endowment|EEF|Rosenshine|well.?established|contested|disputed)\b/i;
const LEVEL = /\b(year|yr)\s*\d{1,2}\b|\bks[1-5]\b|\bkey stage\s*[1-5]\b|\bgcse\b|\ba[- ]?levels?\b|\bas level\b|\bgrade\s*\d\b|\baged?\s*\d{1,2}\b|\bsixth form\b|\bbtec\b|\bnvq\b|\bundergraduate\b|\bfoundation tier\b|\bhigher tier\b|\blevel\s*[1-8]\b|\bib\b|\breception\b/i;
const ANSWER = /(?:\banswer|\bmodel answer|\bexpected(?: answer)?|\s\bA)\s*[:\-–]\s*(.+)$/i, ANSWER_TAIL = /\s*(?:\banswer|\bmodel answer|\bexpected(?: answer)?|\bA)\s*[:\-–].*$/i;
const TERM = /^\s*(?:[-*•–·]|\d+[.)])?\s*\**([A-Za-z][\w'’ -]{1,40}?)\**\s*(?::|=|–|—|\s-\s)\s*(.{8,})$/;

/**
 * A pasted plain-text lesson as the lesson object the scorer takes, plus `found`: what the reader picked out, for
 * the report ("how we read your plan").
 */
export function lessonFromText(raw) {
  const lines = String(raw || "").replace(/\r/g, "").split("\n");
  const L = { title: "", lead: "", blocks: [], cards: [], mcq: [], tasks: [], objectives: [], prereq: [], terms: [], summary: [], sources: [], reading: [], evidence: [], authorities: [], level: "" };
  let section = "other", para = [], list = [], heads = 0;
  const flushPara = () => {
    if (!para.length) return;
    const x = endp(clean(para.join(" "))); para = [];
    if (!L.lead && x.length > 40 && section !== "objectives") L.lead = x; else L.blocks.push({ t: "p", x });
  };
  const flushList = () => { if (list.length) { L.blocks.push({ t: "ul", items: list.map(endp) }); list = []; } };
  const note = (t, x) => L.blocks.push({ t, x: endp(x) });

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) { flushPara(); flushList(); continue; }
    if (!L.title && /^#\s/.test(line)) { L.title = clean(line.slice(2)); continue; }
    // the first short line is the title, unless it is itself a section heading ("Learning objectives:")
    if (!L.title && !heads && !L.blocks.length && !L.lead && !para.length && !BULLET.test(line) && line.length <= 100 && !/[.?!]$/.test(line) && !["objectives", "prior", "vocab", "retrieval", "summary", "assessment", "misconceptions", "resources"].includes(sectionOf(clean(line).replace(/:$/, "")))) { L.title = clean(line.replace(/^#+\s*/, "")); L.level = (L.title.match(LEVEL) || [""])[0]; continue; }
    const head = headingOf(line);
    if (head != null) {
      flushPara(); flushList();
      section = sectionOf(head); heads++;
      L.blocks.push({ t: "h", x: endp(head) });
      continue;
    }
    const isBullet = BULLET.test(line), body = clean(line.replace(BULLET, ""));
    if (!body) continue;
    // "Learning objective: …", "Prior knowledge: …", "Level: …", "LO: …" written inline
    const inline = body.match(/^(learning objectives?|objectives?|learning intentions?|lo|walt|swbat|aims?)\s*[:\-–]\s*(.+)$/i);
    if (inline) { L.objectives.push(clean(inline[2])); continue; }
    const pre = body.match(/^(prior knowledge|prerequisites?|builds on|previous lesson|prior learning)\s*[:\-–]\s*(.+)$/i);
    if (pre) { L.prereq.push(clean(pre[2])); continue; }
    if (section === "objectives") { L.objectives.push(body.replace(/^(students?|pupils?|learners?)\s+(will|should|can)\s+(be able to\s+)?/i, "").replace(/^(i can|to)\s+/i, "")); continue; }
    if (section === "prior") { L.prereq.push(body); continue; }
    if (!L.level && body.length <= 160 && LEVEL.test(body)) L.level = (body.match(LEVEL) || [body])[0];
    if (/^(students|pupils|learners) (will|should) be able to\b/i.test(body)) { L.objectives.push(body.replace(/^(students|pupils|learners) (will|should) be able to\s*/i, "")); continue; }

    const t = body.match(TERM);
    if (t && (section === "vocab" || /\*\*/.test(line) || /^key (term|word|vocab)/i.test(body))) L.terms.push([clean(t[1]), clean(t[2])]);
    if (section === "summary") L.summary.push(endp(body));
    if (SOURCE.test(body) && body.length < 300) for (const part of body.replace(/^sources?\s*:\s*/i, "").split(/;\s+/)) L.sources.push({ text: part, date: (part.match(/\b(?:19|20)\d{2}\b/) || [""])[0] });
    if (EVIDENCE.test(body)) L.evidence.push(body);
    if (EXAMPLE.test(body)) note("ex", body);
    if (PITFALL.test(body) || section === "misconceptions") note("pit", body);
    if (INTERACTIVE.test(body)) note("ix", body);
    if (/^key (point|idea|fact)/i.test(body)) note("key", body);

    // a question: planned for the class to answer, with its answer if the plan gives one ("Answer: …")
    const stem = body.replace(ANSWER_TAIL, "");
    // a question for the class: ends in "?", or is an instruction ("Explain why…") in a questions section
    if ((/\?\s*(?:\(.*\))?$/.test(stem) && wordsOf(stem).length >= 3) || (["assessment", "retrieval", "summary"].includes(section) && (QUESTION_HIGHER.test(stem) || QUESTION_NUM.test(stem)) && wordsOf(stem).length >= 5)) {
      const ans = body.match(ANSWER);
      const q = stem;
      const higher = QUESTION_HIGHER.test(q), num = QUESTION_NUM.test(q);
      L.tasks.push({ type: num ? "num" : higher ? "short" : "sba", d: higher || num ? 2 : 1, why: ans ? ans[1] : "", text: q });
      if (section === "retrieval" || RETRIEVAL.test(body)) L.cards.push({ q });
    } else if (/^(answer|a|model answer|expected)\s*[:\-–]\s*(.+)$/i.test(body) && L.tasks.length && !L.tasks.at(-1).why) {
      L.tasks.at(-1).why = body.replace(/^[^:\-–]*[:\-–]\s*/, "");
    } else if (RETRIEVAL.test(body) && section !== "assessment") L.cards.push({ q: body });

    if (isBullet) { flushPara(); list.push(body); } else { flushList(); para.push(body); }
  }
  flushPara(); flushList();
  if (!L.title) L.title = "Your lesson";
  return L;
}

/** what the reader found, for "how we read your plan" */
export function foundIn(L) {
  const count = (t) => L.blocks.filter((b) => b.t === t).length;
  return {
    title: L.title, objectives: L.objectives.length, prereq: L.prereq.length, level: L.level, terms: L.terms.length,
    headings: count("h"), workedExamples: count("ex"), misconceptions: count("pit"), activities: count("ix"),
    questions: L.tasks.length, answered: L.tasks.filter((q) => (q.why || "").length > 10).length, retrieval: L.cards.length,
    summary: L.summary.length, sources: L.sources.length, datedSources: L.sources.filter((s) => s.date).length,
  };
}
