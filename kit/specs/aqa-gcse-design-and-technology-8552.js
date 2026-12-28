// AQA GCSE Design and Technology (8552), mapped onto Gradify's Design lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-design-and-technology.json (version 1.2): 31 points, one per section that has statements of
// its own. 3.1, 3.2 and 3.3 have statements of their own as well as sub-sections, so each is a point at the head of its topic, and
// the three topic ids ("core", "specialist", "designing") are Gradify's own because a topic id may not equal a point id.
// The specification covers several material areas (papers and boards, textiles, timbers, metals and polymers); the headings do
// not say which parts belong to which, so nothing is flagged and no option is offered. The learner's own project is assessed by
// the school, which a lesson can only prepare for.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-design-and-technology-8552.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-design-and-technology-8552",
  framework: "aqa-gcse-design-and-technology",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Design and Technology", code: "8552",
  title: "AQA GCSE Design and Technology (8552)",
  course: "design",
  url: "https://www.aqa.org.uk/subjects/design-and-technology/gcse/design-and-technology-8552/specification",
  version: "Version 1.2",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.2" },
  flags: {},
  options: [],
  topics: [
    { id: "core", title: "Core technical principles", groups: [
      { id: "3.1", title: "Core technical principles", points: [
        P("3.1", "Core technical principles", "The core technical principles every learner studies, whichever material area they follow."),
      ] },
      { id: "3.1.1", title: "New and emerging technologies", points: [
        P("3.1.1", "New and emerging technologies", "How new and emerging technologies, such as automation and digital design, change industry, enterprise, people and the environment."),
      ] },
      { id: "3.1.2", title: "Energy generation and storage", points: [
        P("3.1.2", "Energy generation and storage", "How energy is generated and stored, and the choice of sources for products and systems."),
      ] },
      { id: "3.1.3", title: "Developments in new materials", points: [
        P("3.1.3", "Developments in new materials", "Modern and smart materials, composites and technical textiles, and what they allow designers to do."),
      ] },
      { id: "3.1.4", title: "Systems approach to designing", points: [
        P("3.1.4", "Systems approach to designing", "A systems approach to designing: inputs, processes, outputs and feedback, and using block diagrams and flow charts."),
      ] },
      { id: "3.1.5", title: "Mechanical devices", points: [
        P("3.1.5", "Mechanical devices", "Mechanical devices that change the size and direction of force and motion, such as levers, linkages, gears and cams."),
      ] },
      { id: "3.1.6", title: "Materials and their working properties", points: [
        P("3.1.6", "Materials and their working properties", "What materials are used for and how their properties decide where they are used."),
        P("3.1.6.1", "Material categories", "The main categories of material, such as papers and boards, timbers, metals, polymers and textiles, with their sources and uses."),
        P("3.1.6.2", "Material properties", "The physical and working properties of materials, and how to choose them for a purpose."),
      ] },
    ] },
    { id: "specialist", title: "Specialist technical principles", groups: [
      { id: "3.2", title: "Specialist technical principles", points: [
        P("3.2", "Specialist technical principles", "The specialist technical principles that go deeper into the learner's chosen material area."),
      ] },
      { id: "3.2.1", title: "Selection of materials or components", points: [
        P("3.2.1", "Selection of materials or components", "How to select materials or components to suit function, cost, aesthetics and the environment."),
      ] },
      { id: "3.2.2", title: "Forces and stresses", points: [
        P("3.2.2", "Forces and stresses", "How forces and stresses act on materials and structures, and how they can be resisted or reinforced."),
      ] },
      { id: "3.2.3", title: "Ecological and social footprint", points: [
        P("3.2.3", "Ecological and social footprint", "The ecological and social footprint of making a product, and how designers can reduce it."),
      ] },
      { id: "3.2.4", title: "Sources and origins", points: [
        P("3.2.4", "Sources and origins", "Where materials come from and how they are obtained, processed and made ready for use."),
      ] },
      { id: "3.2.5", title: "Using and working with materials", points: [
        P("3.2.5", "Using and working with materials", "Using and working with materials: how they behave in manufacture and what that means for design."),
      ] },
      { id: "3.2.6", title: "Stock forms, types and sizes", points: [
        P("3.2.6", "Stock forms, types and sizes", "The stock forms, types and sizes in which materials and components are supplied."),
      ] },
      { id: "3.2.7", title: "Scales of production", points: [
        P("3.2.7", "Scales of production", "Scales of production, from one-off and batch to mass and continuous, and the methods that suit each."),
      ] },
      { id: "3.2.8", title: "Specialist techniques and processes", points: [
        P("3.2.8", "Specialist techniques and processes", "Specialist techniques and processes used to shape, form and make products in the chosen material area."),
      ] },
      { id: "3.2.9", title: "Surface treatments and finishes", points: [
        P("3.2.9", "Surface treatments and finishes", "Surface treatments and finishes that protect or decorate a material or product."),
      ] },
    ] },
    { id: "designing", title: "Designing and making principles", groups: [
      { id: "3.3", title: "Designing and making principles", points: [
        P("3.3", "Designing and making principles", "The principles of designing and making that the learner applies in their own project work."),
      ] },
      { id: "3.3.1", title: "Investigation, primary and secondary data", points: [
        P("3.3.1", "Investigation, primary and secondary data", "Investigate a design problem using primary and secondary data and what the user needs."),
      ] },
      { id: "3.3.2", title: "Environmental, social and economic challenge", points: [
        P("3.3.2", "Environmental, social and economic challenge", "How environmental, social and economic challenges shape design decisions."),
      ] },
      { id: "3.3.3", title: "The work of others", points: [
        P("3.3.3", "The work of others", "The work of other designers and companies, and how it can inform a learner's own ideas."),
      ] },
      { id: "3.3.4", title: "Design strategies", points: [
        P("3.3.4", "Design strategies", "Design strategies, such as iterative design, user-centred design and systems thinking, and how to use them."),
      ] },
      { id: "3.3.5", title: "Communication of design ideas", points: [
        P("3.3.5", "Communication of design ideas", "Communicate design ideas with sketches, drawings, models and digital tools."),
      ] },
      { id: "3.3.6", title: "Prototype development", points: [
        P("3.3.6", "Prototype development", "Develop and test prototypes, and use feedback to improve the design."),
      ] },
      { id: "3.3.7", title: "Selection of materials and components", points: [
        P("3.3.7", "Selection of materials and components", "Select appropriate materials and components for a design and justify the choice."),
      ] },
      { id: "3.3.8", title: "Tolerances", points: [
        P("3.3.8", "Tolerances", "Tolerances: how accurate parts must be and how this is specified and checked."),
      ] },
      { id: "3.3.9", title: "Material management", points: [
        P("3.3.9", "Material management", "Manage materials efficiently, including marking out, cutting and reducing waste."),
      ] },
      { id: "3.3.10", title: "Specialist tools and equipment", points: [
        P("3.3.10", "Specialist tools and equipment", "Choose and use specialist tools and equipment safely and accurately."),
      ] },
      { id: "3.3.11", title: "Specialist techniques and processes", points: [
        P("3.3.11", "Specialist techniques and processes", "Specialist techniques and processes used when making the learner's own prototype."),
      ] },
    ] },
  ],
};
