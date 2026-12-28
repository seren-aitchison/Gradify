// AQA A level Spanish (7692), mapped onto Gradify's Spanish lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-a-level-spanish.json (version 1.2): 29 points, one per section that has statements of its own, in
// five topics. 3.1, 3.2 and 3.3 have statements of their own as well as sub-sections, so each is a point at the head of its group.
// The five topic ids ("society", "culture", "grammar", "works", "project") are Gradify's own because a topic id may not equal a
// point id. The index leaves the heading of 3.3.1 blank, so that group carries Gradify's own name ("Grammar list"), which is not
// the board's; it has no 3.3.1.11 to 3.3.1.13 or 3.3.2.1, so those are not here. 3.3.2 is headed "A-level grammar" in the index.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version. The grammar summaries only name the word class or structure; they do not list the
// forms required. Speaking, listening, reading and writing are assessed by exam, which a lesson can only prepare for.
// Nothing is flagged and no option is offered: the headings do not say.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-a-level-spanish-7692.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-a-level-spanish-7692",
  framework: "aqa-a-level-spanish",
  system: "uk-eng", qualification: "a-level", board: "AQA", subject: "Spanish", code: "7692",
  title: "AQA A level Spanish (7692)",
  course: "spanish",
  url: "https://www.aqa.org.uk/subjects/languages/as-and-a-level/spanish-7692/specification",
  version: "Version 1.2",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.2" },
  flags: {},
  options: [],
  topics: [
    { id: "society", title: "Social issues and trends", groups: [
      { id: "3.1", title: "Social issues and trends", points: [
        P("3.1", "Social issues and trends", "The social issues and trends in the Hispanic world that learners study, and how they are used in speaking and writing."),
      ] },
      { id: "3.1.1", title: "Aspects of Hispanic society", points: [
        P("3.1.1", "Aspects of Hispanic society", "Aspects of Hispanic society: how society, family and everyday life are changing and what that means for people."),
      ] },
      { id: "3.1.2", title: "Multiculturalism in Hispanic society", points: [
        P("3.1.2", "Multiculturalism in Hispanic society", "Multiculturalism in Hispanic society: the effects of migration and of different communities living together."),
      ] },
    ] },
    { id: "culture", title: "Political and artistic culture", groups: [
      { id: "3.2", title: "Political and artistic culture", points: [
        P("3.2", "Political and artistic culture", "The political and artistic culture of the Hispanic world that learners study."),
      ] },
      { id: "3.2.1", title: "Artistic culture in the Hispanic world", points: [
        P("3.2.1", "Artistic culture in the Hispanic world", "Artistic culture in the Hispanic world: forms of art, music, media and heritage and what they say about society."),
      ] },
      { id: "3.2.2", title: "Aspects of political life in the Hispanic world", points: [
        P("3.2.2", "Aspects of political life in the Hispanic world", "Aspects of political life in the Hispanic world: how politics works and the issues that shape it."),
      ] },
    ] },
    { id: "grammar", title: "Grammar", groups: [
      { id: "3.3", title: "Grammar", points: [
        P("3.3", "Grammar", "The grammar the course expects learners to know, understand and use."),
      ] },
      { id: "3.3.1", title: "Grammar list", points: [
        P("3.3.1.1", "Nouns", "Nouns: gender, number and forms."),
        P("3.3.1.2", "Articles", "Articles: definite, indefinite and their uses."),
        P("3.3.1.3", "Adjectives", "Adjectives: agreement, position and comparison."),
        P("3.3.1.4", "Numerals", "Numerals: cardinal and ordinal numbers and how they are used."),
        P("3.3.1.5", "Adverbs", "Adverbs: forms, position and comparison."),
        P("3.3.1.6", "Quantifiers/intensifiers", "Quantifiers and intensifiers, such as very, too and quite."),
        P("3.3.1.7", "Pronouns", "Pronouns: personal, reflexive, relative and other kinds."),
        P("3.3.1.8", "Verbs", "Verbs: tenses, moods, forms and uses."),
        P("3.3.1.9", "Prepositions", "Prepositions and how they are used with verbs and nouns."),
        P("3.3.1.10", "Conjunctions", "Conjunctions that link words and clauses."),
        P("3.3.1.14", "Word order", "Word order in statements, questions and other sentence types."),
        P("3.3.1.15", "Other constructions", "Other constructions, such as ways of expressing particular meanings."),
        P("3.3.1.16", "Discourse markers", "Discourse markers that structure and connect speech and writing."),
        P("3.3.1.17", "Fillers", "Fillers used in natural speech."),
      ] },
      { id: "3.3.2", title: "A-level grammar", points: [
        P("3.3.2", "A-level grammar", "Grammar needed at A level beyond the first list."),
        P("3.3.2.2", "Verbs", "Further verb forms and uses needed at A level."),
        P("3.3.2.3", "Conjunctions", "Further conjunctions and the structures they introduce at A level."),
        P("3.3.2.4", "Other constructions", "Further constructions needed at A level."),
      ] },
    ] },
    { id: "works", title: "Works", groups: [
      { id: "3.4.1", title: "Literary texts and films", points: [
        P("3.4.1", "Literary texts and films", "The literary texts and films that learners study."),
        P("3.4.1.1", "Texts", "Texts: the literary works studied, and how to write about their characters, themes and language."),
        P("3.4.1.2", "Films", "Films: the films studied, and how to write about their characters, themes and techniques."),
      ] },
    ] },
    { id: "project", title: "Individual research project", groups: [
      { id: "3.5", title: "Individual research project", points: [
        P("3.5", "Individual research project", "The individual research project: choosing a subject of personal interest in the Hispanic world, researching it and talking about it."),
      ] },
    ] },
  ],
};
