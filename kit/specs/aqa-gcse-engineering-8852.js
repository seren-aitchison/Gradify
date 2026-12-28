// AQA GCSE Engineering (8852), mapped onto Gradify's Engineering lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-engineering.json (version 1.2): 27 points, one per section that has statements of its own.
// 3.1.1, 3.2, 3.3 and 3.4 have statements of their own as well as sub-sections, so each is a point beside its sub-sections, and
// 3.2, 3.3 and 3.4 also head a group. The six topic ids ("materials", "manufacturing", "systems", "testing", "technologies",
// "skills") are Gradify's own grouping of AQA's numbered sections, because a topic id may not equal a point id.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version.
// Nothing is flagged and no option is offered: the headings do not say.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-engineering-8852.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-engineering-8852",
  framework: "aqa-gcse-engineering",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Engineering", code: "8852",
  title: "AQA GCSE Engineering (8852)",
  course: "engineering",
  url: "https://www.aqa.org.uk/subjects/engineering/gcse/engineering-8852/specification",
  version: "Version 1.2",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.2" },
  flags: {},
  options: [],
  topics: [
    { id: "materials", title: "Engineering materials", groups: [
      { id: "3.1.1", title: "Materials and their properties", points: [
        P("3.1.1", "Materials and their properties", "The general properties of engineering materials and how properties are described, compared and tested."),
        P("3.1.1.1", "Metals and alloys", "Ferrous and non-ferrous metals and alloys, their properties, uses and forms of supply."),
        P("3.1.1.2", "Polymers", "Thermoplastic and thermosetting polymers, their properties, uses and forms of supply."),
        P("3.1.1.3", "Composites", "Composite materials such as reinforced plastics, their properties and uses."),
        P("3.1.1.4", "Other materials", "Other engineering materials, such as ceramics, smart and modern materials, and what they are used for."),
      ] },
      { id: "3.1.2", title: "Material costs and supply", points: [
        P("3.1.2", "Material costs and supply", "What materials cost and how they are supplied, including stock forms, sizes and availability."),
      ] },
      { id: "3.1.3", title: "Factors influencing design of solutions", points: [
        P("3.1.3", "Factors influencing design of solutions", "The factors that shape a design: function, cost, materials, manufacture, safety, environment and the needs of the user."),
      ] },
    ] },
    { id: "manufacturing", title: "Engineering manufacturing processes", groups: [
      { id: "3.2", title: "Engineering manufacturing processes", points: [
        P("3.2", "Engineering manufacturing processes", "How processes are chosen and used in engineering manufacture, and the common principles across them."),
      ] },
      { id: "3.2.1", title: "Additive manufacturing", points: [
        P("3.2.1", "Additive manufacturing", "Additive manufacturing, such as 3D printing, and what it can and cannot do."),
      ] },
      { id: "3.2.2", title: "Material removal", points: [
        P("3.2.2", "Material removal", "Removing material by cutting, drilling, turning, milling and similar processes."),
      ] },
      { id: "3.2.3", title: "Shaping", points: [
        P("3.2.3", "Shaping", "Shaping material by bending, forging, pressing and similar processes."),
      ] },
      { id: "3.2.4", title: "Casting and moulding", points: [
        P("3.2.4", "Casting and moulding", "Casting and moulding materials, and the processes used for metals and polymers."),
      ] },
      { id: "3.2.5", title: "Joining and assembly", points: [
        P("3.2.5", "Joining and assembly", "Joining and assembling parts by welding, soldering, fastening and adhesives."),
      ] },
      { id: "3.2.6", title: "Heat and chemical treatment", points: [
        P("3.2.6", "Heat and chemical treatment", "Changing properties with heat and chemical treatments, such as hardening and tempering."),
      ] },
      { id: "3.2.7", title: "Surface finishing", points: [
        P("3.2.7", "Surface finishing", "Finishing surfaces to protect or improve them, such as painting, plating and polishing."),
      ] },
    ] },
    { id: "systems", title: "Systems", groups: [
      { id: "3.3", title: "Systems", points: [
        P("3.3", "Systems", "What an engineering system is, and how inputs, processes and outputs fit together."),
      ] },
      { id: "3.3.1", title: "Mechanical systems", points: [
        P("3.3.1", "Mechanical systems", "Mechanical systems: motion, levers, gears, cams, linkages and how they transmit force."),
      ] },
      { id: "3.3.2", title: "Electrical systems", points: [
        P("3.3.2", "Electrical systems", "Electrical systems: circuits, components, power supplies and calculations with voltage, current and resistance."),
      ] },
      { id: "3.3.3", title: "Electronic systems", points: [
        P("3.3.3", "Electronic systems", "Electronic systems: components, sensors, logic and control, and how they are built into circuits."),
      ] },
      { id: "3.3.4", title: "Structural systems", points: [
        P("3.3.4", "Structural systems", "Structural systems: frames, loads and how structures stay stable."),
      ] },
      { id: "3.3.5", title: "Pneumatic systems", points: [
        P("3.3.5", "Pneumatic systems", "Pneumatic systems: compressed air, valves, cylinders and how they are controlled."),
      ] },
    ] },
    { id: "testing", title: "Testing and investigation", groups: [
      { id: "3.4", title: "Testing and investigation", points: [
        P("3.4", "Testing and investigation", "Why engineers model, test and investigate designs, and the general approach to it."),
      ] },
      { id: "3.4.1", title: "Modelling and calculating", points: [
        P("3.4.1", "Modelling and calculating", "Model designs and calculate what will happen, using mathematical and computer-aided methods."),
      ] },
      { id: "3.4.2", title: "Testing", points: [
        P("3.4.2", "Testing", "Test materials, components and products, including the methods, measuring and recording."),
      ] },
      { id: "3.4.3", title: "Aerodynamics", points: [
        P("3.4.3", "Aerodynamics", "How air and fluid flow past objects, and how it is tested and used in design."),
      ] },
    ] },
    { id: "technologies", title: "The impact of modern technologies", groups: [
      { id: "3.5", title: "The impact of modern technologies", points: [
        P("3.5", "The impact of modern technologies", "How modern technologies, such as automation and new materials, change engineering and its effects on people and the environment."),
      ] },
    ] },
    { id: "skills", title: "Practical engineering skills", groups: [
      { id: "3.6", title: "Practical engineering skills", points: [
        P("3.6", "Practical engineering skills", "Practical engineering skills: reading drawings, measuring, marking out, making and working safely."),
      ] },
    ] },
  ],
};
