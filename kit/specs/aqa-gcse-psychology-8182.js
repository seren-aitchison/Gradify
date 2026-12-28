// AQA GCSE Psychology (8182), mapped onto Gradify's Psychology lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-psychology.json (version 1.1): two topics (3.1 Cognition and behaviour, 3.2 Social context
// and behaviour), eight groups and nine points; 3.1.4.1 Data handling is a point of its own under Research methods.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version. The headings give only the area, so each summary names the usual content of that area
// and may not match the specification's exact list.
// Nothing is flagged and no option is offered: the headings do not say.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-psychology-8182.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-psychology-8182",
  framework: "aqa-gcse-psychology",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Psychology", code: "8182",
  title: "AQA GCSE Psychology (8182)",
  course: "psychology",
  url: "https://www.aqa.org.uk/subjects/psychology/gcse/psychology-8182/specification",
  version: "Version 1.1",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.1" },
  flags: {},
  options: [],
  topics: [
    { id: "3.1", title: "Cognition and behaviour", groups: [
      { id: "3.1.1", title: "Memory", points: [
        P("3.1.1", "Memory", "How memory works: the processes and types of memory, the multi-store model, serial position effects, reconstructive memory and what affects accuracy."),
      ] },
      { id: "3.1.2", title: "Perception", points: [
        P("3.1.2", "Perception", "How we perceive the world: sensory processing, depth cues, visual constancies, illusions, and the effects of expectation and experience."),
      ] },
      { id: "3.1.3", title: "Development", points: [
        P("3.1.3", "Development", "How children develop: early brain and cognitive development, theories of learning and intelligence, and the effects of the environment."),
      ] },
      { id: "3.1.4", title: "Research methods", points: [
        P("3.1.4", "Research methods", "How psychologists study behaviour: aims and hypotheses, sampling, experimental and non-experimental methods, ethics and reliability and validity."),
        P("3.1.4.1", "Data handling", "Handle and present psychological data: averages and spread, graphs and tables, and simple judgements about what results show."),
      ] },
    ] },
    { id: "3.2", title: "Social context and behaviour", groups: [
      { id: "3.2.1", title: "Social influence", points: [
        P("3.2.1", "Social influence", "How other people shape what we do: conformity, obedience, prosocial and antisocial behaviour and the factors that affect them."),
      ] },
      { id: "3.2.2", title: "Language, thought and communication", points: [
        P("3.2.2", "Language, thought and communication", "How language, thought and communication relate, including how we communicate with and without words and how animals and humans compare."),
      ] },
      { id: "3.2.3", title: "Brain and neuropsychology", points: [
        P("3.2.3", "Brain and neuropsychology", "How the brain and nervous system control behaviour, how brain structure and function are studied, and what brain damage shows."),
      ] },
      { id: "3.2.4", title: "Psychological problems", points: [
        P("3.2.4", "Psychological problems", "What psychological problems are, how they are classified and explained, and the main ways they are treated."),
      ] },
    ] },
  ],
};
