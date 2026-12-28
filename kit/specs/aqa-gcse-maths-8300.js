// AQA GCSE Mathematics (8300), mapped onto Gradify's Maths lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-maths.json (version 1.0): six content areas, 13 points (a section with no sub-sections,
// such as 3.3 Ratio, proportion and rates of change, is one point). The six topic ids ("number", "algebra", "ratio", "geometry",
// "probability", "statistics") are Gradify's own, because a topic id may not equal a point id and 3.3, 3.5 and 3.6 are points.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version.
// Nothing is flagged as Higher tier only and no tier option is offered: the headings do not say.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-maths-8300.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-maths-8300",
  framework: "aqa-gcse-maths",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Maths", code: "8300",
  title: "AQA GCSE Mathematics (8300)",
  course: "maths",
  url: "https://www.aqa.org.uk/subjects/mathematics/gcse/mathematics-8300/specification",
  version: "Headings as known to Gradify (first teaching 2015)",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Headings as known to Gradify (first teaching 2015)" },
  flags: {},
  options: [],
  topics: [
    { id: "number", title: "Number", groups: [
      { id: "3.1.1", title: "Structure and calculation", points: [
        P("3.1.1", "Structure and calculation", "Calculate with integers, powers and roots, factors, multiples and primes, standard form and surds, and use the order of operations."),
      ] },
      { id: "3.1.2", title: "Fractions, decimals and percentages", points: [
        P("3.1.2", "Fractions, decimals and percentages", "Work with fractions, decimals and percentages, convert between them, and use them in calculations including percentage change and recurring decimals."),
      ] },
      { id: "3.1.3", title: "Measures and accuracy", points: [
        P("3.1.3", "Measures and accuracy", "Use units and measures, round and estimate sensibly, and work with limits of accuracy and bounds."),
      ] },
    ] },
    { id: "algebra", title: "Algebra", groups: [
      { id: "3.2.1", title: "Notation, vocabulary and manipulation", points: [
        P("3.2.1", "Notation, vocabulary and manipulation", "Use algebraic notation and vocabulary, simplify and manipulate expressions, expand, factorise and rearrange formulae."),
      ] },
      { id: "3.2.2", title: "Graphs", points: [
        P("3.2.2", "Graphs", "Plot and interpret graphs of linear, quadratic and other functions, including gradients, real-life graphs and transformations."),
      ] },
      { id: "3.2.3", title: "Solving equations and inequalities", points: [
        P("3.2.3", "Solving equations and inequalities", "Solve linear and quadratic equations, simultaneous equations and inequalities, by algebra and by graph."),
      ] },
      { id: "3.2.4", title: "Sequences", points: [
        P("3.2.4", "Sequences", "Recognise, continue and describe number sequences, and find the nth term of linear and quadratic sequences."),
      ] },
    ] },
    { id: "ratio", title: "Ratio, proportion and rates of change", groups: [
      { id: "3.3", title: "Ratio, proportion and rates of change", points: [
        P("3.3", "Ratio, proportion and rates of change", "Use ratio, proportion and rates of change, including direct and inverse proportion, compound measures and growth and decay."),
      ] },
    ] },
    { id: "geometry", title: "Geometry and measures", groups: [
      { id: "3.4.1", title: "Properties and constructions", points: [
        P("3.4.1", "Properties and constructions", "Use the properties of angles, polygons, circles and solids, congruence and similarity, and construct and draw shapes accurately."),
      ] },
      { id: "3.4.2", title: "Mensuration and calculation", points: [
        P("3.4.2", "Mensuration and calculation", "Calculate perimeters, areas, volumes, surface areas, arc lengths and sector areas, and use Pythagoras' theorem and trigonometry."),
      ] },
      { id: "3.4.3", title: "Vectors", points: [
        P("3.4.3", "Vectors", "Describe, add, subtract and scale vectors and use them in geometric arguments."),
      ] },
    ] },
    { id: "probability", title: "Probability", groups: [
      { id: "3.5", title: "Probability", points: [
        P("3.5", "Probability", "Work out and use probabilities of single and combined events, including tree diagrams, Venn diagrams and conditional probability."),
      ] },
    ] },
    { id: "statistics", title: "Statistics", groups: [
      { id: "3.6", title: "Statistics", points: [
        P("3.6", "Statistics", "Collect, represent and interpret data, using averages, spread, charts, scatter graphs, histograms and cumulative frequency."),
      ] },
    ] },
  ],
};
