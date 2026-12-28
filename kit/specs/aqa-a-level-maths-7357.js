// AQA A level Mathematics (7357), mapped onto Gradify's Maths lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the content area letters, numbers and titles are the specification's own headings (facts), taken from
// the statement index kit/curriculum/maps/ is built on (version 1.3). The index lists each content area (A: Proof to S: Moments) as
// one section, so each is one point here; the three groups Pure mathematics, Statistics and Mechanics are Gradify's own grouping
// of them, and their ids ("pure", "stats", "mech") are not the board's. The one-line description of each point is Gradify's own
// short summary written from the heading (wording: "paraphrased"), not AQA's wording, and has not been checked against AQA's
// published specification: set `verified` only once someone has checked every point against the current version.
// "Use of data in statistics" (3.21, the large data set) has no statements in the index, so it is not listed.
// Nothing is flagged as A-level only and no AS option is offered: the headings do not say.
// Which lessons teach a point comes only from the mapping store (kit/curriculum/maps/aqa-a-level-maths.json), through the generated
// LINKS (scripts/curriculum/spec-view.mjs). A point with no lessons is reported as "not yet covered by Gradify".
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-a-level-maths-7357.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-a-level-maths-7357",
  framework: "aqa-a-level-maths",
  system: "uk-eng", qualification: "a-level", board: "AQA", subject: "Maths", code: "7357",
  title: "AQA A level Mathematics (7357)",
  course: "maths",
  url: "https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification",
  version: "Headings as known to Gradify (first teaching 2017)",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Headings as known to Gradify (first teaching 2017)" },
  flags: {},
  options: [],
  topics: [
    { id: "3.1", title: "Overarching themes", groups: [
      { id: "3.1.1", title: "Mathematical argument, language and proof", points: [
        P("3.1.1", "Mathematical argument, language and proof", "Use and understand mathematical language and notation, and construct and evaluate mathematical arguments and proofs."),
      ] },
      { id: "3.1.2", title: "Mathematical problem solving", points: [
        P("3.1.2", "Mathematical problem solving", "Solve problems by choosing methods, interpreting solutions in context and evaluating whether results are reasonable."),
      ] },
      { id: "3.1.3", title: "Mathematical modelling", points: [
        P("3.1.3", "Mathematical modelling", "Build, use and evaluate mathematical models of real situations, and state their assumptions and limitations."),
      ] },
    ] },
    { id: "pure", title: "Pure mathematics", groups: [
      { id: "3.2", title: "Proof", points: [
        P("3.2", "Proof", "Prove statements using proof by deduction, exhaustion and disproof by counter-example, and proof by contradiction."),
      ] },
      { id: "3.3", title: "Algebra and functions", points: [
        P("3.3", "Algebra and functions", "Work with indices and surds, quadratics, simultaneous equations and inequalities, polynomials and the factor theorem, graphs and transformations, partial fractions, functions and composite and inverse functions, and the modulus function."),
      ] },
      { id: "3.4", title: "Coordinate geometry in the (x, y) plane", points: [
        P("3.4", "Coordinate geometry in the (x, y) plane", "Use equations of straight lines, circles and parametric equations of curves in the (x, y) plane."),
      ] },
      { id: "3.5", title: "Sequences and series", points: [
        P("3.5", "Sequences and series", "Work with binomial expansions, arithmetic and geometric sequences and series, sigma notation and recurrence relations."),
      ] },
      { id: "3.6", title: "Trigonometry", points: [
        P("3.6", "Trigonometry", "Use trigonometric functions and identities, radians, arc length and sector area, small-angle approximations, and solve trigonometric equations."),
      ] },
      { id: "3.7", title: "Exponentials and logarithms", points: [
        P("3.7", "Exponentials and logarithms", "Use exponential and logarithmic functions and their graphs, and model growth and decay."),
      ] },
      { id: "3.8", title: "Differentiation", points: [
        P("3.8", "Differentiation", "Differentiate functions from first principles and by rule, find gradients, tangents, normals and stationary points, and apply differentiation to rates of change and optimisation."),
      ] },
      { id: "3.9", title: "Integration", points: [
        P("3.9", "Integration", "Integrate functions, find areas under curves, solve differential equations, and use integration by substitution, by parts and with partial fractions."),
      ] },
      { id: "3.10", title: "Numerical methods", points: [
        P("3.10", "Numerical methods", "Locate roots of equations, use iterative methods, and apply the Newton-Raphson method and numerical integration."),
      ] },
      { id: "3.11", title: "Vectors", points: [
        P("3.11", "Vectors", "Use vectors in two and three dimensions, including position vectors, magnitude, direction and geometric problems."),
      ] },
    ] },
    { id: "stats", title: "Statistics", groups: [
      { id: "3.12", title: "Statistical sampling", points: [
        P("3.12", "Statistical sampling", "Describe sampling methods, and understand the benefits and limitations of each."),
      ] },
      { id: "3.13", title: "Data presentation and interpretation", points: [
        P("3.13", "Data presentation and interpretation", "Present and interpret data using histograms, box plots and scatter diagrams, measures of central tendency and spread, outliers and correlation."),
      ] },
      { id: "3.14", title: "Probability", points: [
        P("3.14", "Probability", "Use probability from sets, Venn diagrams, tree diagrams, conditional probability and mutually exclusive and independent events."),
      ] },
      { id: "3.15", title: "Statistical distributions", points: [
        P("3.15", "Statistical distributions", "Use the binomial and normal distributions to model data and calculate probabilities."),
      ] },
      { id: "3.16", title: "Statistical hypothesis testing", points: [
        P("3.16", "Statistical hypothesis testing", "Carry out hypothesis tests for a binomial proportion, and for the mean of a normal distribution, and for correlation."),
      ] },
    ] },
    { id: "mech", title: "Mechanics", groups: [
      { id: "3.17", title: "Quantities and units in mechanics", points: [
        P("3.17", "Quantities and units in mechanics", "Use the quantities and units of mechanics: SI units, vectors and scalars."),
      ] },
      { id: "3.18", title: "Kinematics", points: [
        P("3.18", "Kinematics", "Describe and analyse motion using displacement, velocity and acceleration, including constant acceleration, variable acceleration and projectiles."),
      ] },
      { id: "3.19", title: "Forces and Newton’s laws", points: [
        P("3.19", "Forces and Newton’s laws", "Apply Newton's laws of motion, resolving forces, friction, connected particles and the motion of bodies on slopes."),
      ] },
      { id: "3.20", title: "Moments", points: [
        P("3.20", "Moments", "Use moments to solve problems about rods and beams in equilibrium."),
      ] },
    ] },
  ],
};
