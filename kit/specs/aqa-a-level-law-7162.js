// AQA A level Law (7162), mapped onto Gradify's Law lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-a-level-law.json (version 1.1): 5 sections, each a point. The index has no sub-sections, so
// the two topics ("system" and "areas") are Gradify's own grouping of them, and their ids are not the board's. The headings do not
// say which sections go with which exam paper or which are options, so nothing here claims that. The law described is that of
// England and Wales.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version. Each section is large, so a summary can only name its main parts.
// Nothing is flagged and no option is offered.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-a-level-law-7162.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-a-level-law-7162",
  framework: "aqa-a-level-law",
  system: "uk-eng", qualification: "a-level", board: "AQA", subject: "Law", code: "7162",
  title: "AQA A level Law (7162)",
  course: "law",
  url: "https://www.aqa.org.uk/subjects/law/as-and-a-level/law-7162/specification",
  version: "Version 1.1",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.1" },
  flags: {},
  options: [],
  topics: [
    { id: "system", title: "The legal system", groups: [
      { id: "3.1", title: "The nature of law and the English legal system", points: [
        P("3.1", "The nature of law and the English legal system", "How law is made and interpreted, how the courts and legal personnel work, and how law relates to morality, justice and society."),
      ] },
    ] },
    { id: "areas", title: "Areas of law", groups: [
      { id: "3.2", title: "Criminal law", points: [
        P("3.2", "Criminal law", "Criminal law: the elements of offences, the main offences against the person and property, and the general defences."),
      ] },
      { id: "3.3", title: "Tort", points: [
        P("3.3", "Tort", "Tort: the civil wrongs of negligence, occupiers' liability and nuisance, and their defences and remedies."),
      ] },
      { id: "3.4", title: "Law of contract", points: [
        P("3.4", "Law of contract", "Contract law: how contracts are formed, what their terms mean, and what follows from breach, with their remedies."),
      ] },
      { id: "3.5", title: "Human Rights", points: [
        P("3.5", "Human Rights", "Human rights: the protection of rights in the UK and under the European Convention, and the balance between rights and the state."),
      ] },
    ] },
  ],
};
