// AQA GCSE Spanish (8692), mapped onto Gradify's Spanish lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-spanish.json (version 1.3): 13 points, one per section that has statements of its own, in
// three topics. 3.1, 3.2 and 3.3 have statements of their own as well as sub-sections, so each is a point at the head of its
// group, and the topic ids ("themes", "grammar", "vocabulary") are Gradify's own because a topic id may not equal a point id.
// 3.2.1 and 3.2.2 are AQA's Foundation tier and Higher tier grammar lists (checked 27 Dec 2026; the index left their headings blank).
// Only the heading of 3.2.3.1 says "Higher tier only", and its title
// carries that; no flag is set and no tier option is offered, and the other grammar points are not marked because the headings
// do not say.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version. Speaking, listening, reading and writing are assessed by exam, which a lesson can only
// prepare for.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-spanish-8692.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-spanish-8692",
  framework: "aqa-gcse-spanish",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Spanish", code: "8692",
  title: "AQA GCSE Spanish (8692)",
  course: "spanish",
  url: "https://www.aqa.org.uk/subjects/languages/gcse/spanish-8692/specification",
  version: "Version 1.3",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.3" },
  flags: {},
  options: [],
  topics: [
    { id: "themes", title: "Themes", groups: [
      { id: "3.1", title: "Themes", points: [
        P("3.1", "Themes", "The three themes the vocabulary and topics are drawn from, and how they are used in listening, speaking, reading and writing."),
      ] },
      { id: "3.1.1", title: "Theme 1: People and lifestyle", points: [
        P("3.1.1", "Theme 1: People and lifestyle", "Theme 1, people and lifestyle: identity, relationships, healthy living, education and work."),
      ] },
      { id: "3.1.2", title: "Theme 2: Popular culture", points: [
        P("3.1.2", "Theme 2: Popular culture", "Theme 2, popular culture: free time, customs, festivals, celebrations and the media."),
      ] },
      { id: "3.1.3", title: "Theme 3: Communication and the world around us", points: [
        P("3.1.3", "Theme 3: Communication and the world around us", "Theme 3, communication and the world around us: travel, holidays, the environment, and technology and social issues."),
      ] },
    ] },
    { id: "grammar", title: "Grammar", groups: [
      { id: "3.2", title: "Grammar", points: [
        P("3.2", "Grammar", "The grammar the course expects learners to know, understand and use."),
      ] },
      { id: "3.2.1", title: "Foundation tier", points: [
        P("3.2.1.1", "Noun phrases", "Foundation-tier grammar for noun phrases: nouns, articles, adjectives, pronouns and the like."),
        P("3.2.1.2", "Verb phrases", "Foundation-tier grammar for verb phrases: the main tenses, modes and verb forms."),
      ] },
      { id: "3.2.2", title: "Higher tier", points: [
        P("3.2.2.1", "Noun phrases", "Higher-tier grammar for noun phrases: the further forms learners need."),
        P("3.2.2.2", "Verb phrases", "Higher-tier grammar for verb phrases: the further tenses and verb forms learners need."),
      ] },
      { id: "3.2.3", title: "Spanish sound symbol correspondences", points: [
        P("3.2.3", "Spanish sound symbol correspondences", "How Spanish sounds map to spelling and how to pronounce words correctly."),
        P("3.2.3.1", "Key stress positions and associated spelling rules (Higher tier only)", "Key stress positions and the spelling rules that go with them (Higher tier only)."),
      ] },
    ] },
    { id: "vocabulary", title: "Vocabulary", groups: [
      { id: "3.3", title: "Vocabulary", points: [
        P("3.3", "Vocabulary", "The vocabulary the course expects learners to know and use."),
      ] },
      { id: "3.3.1", title: "Composition of vocabulary content", points: [
        P("3.3.1", "Composition of vocabulary content", "How the required vocabulary is made up, such as the themes and the words learners must recognise or produce."),
      ] },
    ] },
  ],
};
