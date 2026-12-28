// AQA GCSE History (8145), mapped onto Gradify's History lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-history.json (version 1.3): 6 points, one per section that has statements of its own. This
// is COARSE: the index has no finer sections than a paper's Section A or B, so each point stands for 59 to 125 statements and
// the specific periods, themes and depth studies a school chooses are not listed. The index also puts a "3.1.2 Paper 2: Shaping
// the nation" under Rationale and has no 3.1.1, and 3.1 is a point as well as a topic, so its topic id ("rationale") is Gradify's
// own because a topic id may not equal a point id; topics 3.2 and 3.3 keep the board's numbers.
// Which options a class studies is a school's choice, so the summaries describe the kind of study, not any particular option.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version.
// Nothing is flagged and no option is offered: the headings do not say.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-history-8145.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-history-8145",
  framework: "aqa-gcse-history",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "History", code: "8145",
  title: "AQA GCSE History (8145)",
  course: "history",
  url: "https://www.aqa.org.uk/subjects/history/gcse/history-8145/specification",
  version: "Version 1.3",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.3" },
  flags: {},
  options: [],
  topics: [
    { id: "rationale", title: "Rationale", groups: [
      { id: "3.1", title: "Rationale", points: [
        P("3.1", "Rationale", "The rationale for the course: what the history papers aim to teach and how they are organised."),
      ] },
      { id: "3.1.2", title: "Paper 2: Shaping the nation", points: [
        P("3.1.2", "Paper 2: Shaping the nation", "The structure and aims of Paper 2, Shaping the nation, as the rationale describes them."),
      ] },
    ] },
    { id: "3.2", title: "Understanding the modern world", groups: [
      { id: "3.2.1", title: "Section A: Period studies", points: [
        P("3.2.1", "Section A: Period studies", "Section A, period studies: one period of history studied across a span of years, with its main events, people and causes."),
      ] },
      { id: "3.2.2", title: "Section B: Wider world depth studies", points: [
        P("3.2.2", "Section B: Wider world depth studies", "Section B, wider world depth studies: one episode in depth, with its events, people, sources and interpretations."),
      ] },
    ] },
    { id: "3.3", title: "Shaping the nation", groups: [
      { id: "3.3.1", title: "Section A: Thematic studies", points: [
        P("3.3.1", "Section A: Thematic studies", "Section A, thematic studies: one theme traced through British history over a long period, with change and continuity."),
      ] },
      { id: "3.3.2", title: "Section B: British depth studies", points: [
        P("3.3.2", "Section B: British depth studies", "Section B, British depth studies: one episode in British history studied in depth, including the historic environment."),
      ] },
    ] },
  ],
};
