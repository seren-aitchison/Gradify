// AQA GCSE English Literature (8702), mapped onto Gradify's Literature lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-english-literature.json (version 1.3): two content topics (3.1 and 3.2) and 6 points, one
// per section beneath them, plus 3.3 Skills. 3.3 has no sub-sections, so it is a point, and its topic id ("skills") is Gradify's own
// because a topic id may not equal a point id.
// Which texts a class studies is a school's choice from the board's lists, so the summaries describe the kind of study, not
// any particular text.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version.
// Nothing is flagged and no option is offered: the headings do not say.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-english-literature-8702.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-english-literature-8702",
  framework: "aqa-gcse-english-literature",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "English Literature", code: "8702",
  title: "AQA GCSE English Literature (8702)",
  course: "literature",
  url: "https://www.aqa.org.uk/subjects/english/gcse/english-literature-8702/specification",
  version: "Version 1.3",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.3" },
  flags: {},
  options: [],
  topics: [
    { id: "3.1", title: "Shakespeare and the 19th-century novel", groups: [
      { id: "3.1.1", title: "Shakespeare", points: [
        P("3.1.1", "Shakespeare", "Study one Shakespeare play in depth: its plot, characters, themes, language, context and how audiences respond."),
      ] },
      { id: "3.1.2", title: "The 19th-century novel", points: [
        P("3.1.2", "The 19th-century novel", "Study one 19th-century novel in depth: its plot, characters, themes, language, structure and historical context."),
      ] },
    ] },
    { id: "3.2", title: "Modern texts and poetry", groups: [
      { id: "3.2.1", title: "Modern texts", points: [
        P("3.2.1", "Modern texts", "Study one modern prose or drama text in depth: its characters, themes, language, structure and context."),
      ] },
      { id: "3.2.2", title: "Poetry", points: [
        P("3.2.2", "Poetry", "Study a cluster of poems from an anthology, comparing their themes, ideas, language, form and structure."),
      ] },
      { id: "3.2.3", title: "Unseen poetry", points: [
        P("3.2.3", "Unseen poetry", "Respond to poems met for the first time, analysing their meaning, language and form, and comparing two of them."),
      ] },
    ] },
    { id: "skills", title: "Skills", groups: [
      { id: "3.3", title: "Skills", points: [
        P("3.3", "Skills", "The reading, analysis, comparison and writing skills the course assesses across all its texts."),
      ] },
    ] },
  ],
};
