// AQA A level Art and Design (7201), mapped onto Gradify's Art lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-a-level-art-and-design.json (version 1.3): 8 sections, each a point. The index has no sub-sections,
// so the two topics ("foundations" and "routes") are Gradify's own grouping, and their ids are not the board's. The six areas of
// study (3.3 to 3.8) are alternative routes, not a sequence: a learner follows one of them.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version. Art and design is assessed on the learner's own portfolio and set task, which a lesson
// can only prepare for, so a point says what is assessed, not what Gradify teaches.
// Nothing is flagged and no option is offered.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-a-level-art-and-design-7201.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-a-level-art-and-design-7201",
  framework: "aqa-a-level-art-and-design",
  system: "uk-eng", qualification: "a-level", board: "AQA", subject: "Art and Design", code: "7201",
  title: "AQA A level Art and Design (7201)",
  course: "art",
  url: "https://www.aqa.org.uk/subjects/art-and-design/as-and-a-level/art-and-design-7201/specification",
  version: "Version 1.3",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.3" },
  flags: {},
  options: [],
  topics: [
    { id: "foundations", title: "Content and skills", groups: [
      { id: "3.1", title: "Summary of subject content", points: [
        P("3.1", "Summary of subject content", "An overview of the course content: the areas of study and the knowledge, understanding and skills they share."),
      ] },
      { id: "3.2", title: "Overarching knowledge, understanding and skills", points: [
        P("3.2", "Overarching knowledge, understanding and skills", "The knowledge, understanding and skills every learner is expected to show: developing ideas, experimenting, recording and presenting a personal, informed response."),
      ] },
    ] },
    { id: "routes", title: "The areas of study", groups: [
      { id: "3.3", title: "Art, craft and design", points: [
        P("3.3", "Art, craft and design", "The broad route through art, craft and design, using a range of techniques across more than one area."),
      ] },
      { id: "3.4", title: "Fine art", points: [
        P("3.4", "Fine art", "The fine art route: drawing, painting, sculpture, printmaking and mixed media, and how ideas are developed in them."),
      ] },
      { id: "3.5", title: "Graphic communication", points: [
        P("3.5", "Graphic communication", "The graphic communication route: layout, lettering, illustration, branding and digital design."),
      ] },
      { id: "3.6", title: "Textile design", points: [
        P("3.6", "Textile design", "The textile design route: fabric, fashion, printed and dyed textiles, stitching and constructed textiles."),
      ] },
      { id: "3.7", title: "Three-dimensional design", points: [
        P("3.7", "Three-dimensional design", "The three-dimensional design route: making and modelling objects, products, packaging and environments."),
      ] },
      { id: "3.8", title: "Photography", points: [
        P("3.8", "Photography", "The photography route: camera work, lighting, composition and editing, including moving image."),
      ] },
    ] },
  ],
};
