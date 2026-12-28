// AQA GCSE Music (8271), mapped onto Gradify's Music lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-music.json (version 1.1): three topics (3.1 Understanding music, 3.2 Performing music,
// 3.3 Composing music) and 11 points, one per numbered section beneath them.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version. Performing and composing are assessed by the learner's own work, which a lesson can
// only prepare for, so a point there says what is assessed, not what Gradify teaches.
// Nothing is flagged and no option is offered: the headings do not say.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-music-8271.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-music-8271",
  framework: "aqa-gcse-music",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Music", code: "8271",
  title: "AQA GCSE Music (8271)",
  course: "music",
  url: "https://www.aqa.org.uk/subjects/music/gcse/music-8271/specification",
  version: "Version 1.1",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.1" },
  flags: {},
  options: [],
  topics: [
    { id: "3.1", title: "Understanding music", groups: [
      { id: "3.1.1", title: "Areas of study 1–4", points: [
        P("3.1.1", "Areas of study 1–4", "The four areas of study, and the listening skills and knowledge shared across them."),
      ] },
      { id: "3.1.2", title: "Area of study 1: Western classical tradition 1650–1910", points: [
        P("3.1.2", "Area of study 1: Western classical tradition 1650–1910", "Listen to and know Western classical music from 1650 to 1910, including the set works and the styles and forms of the period."),
      ] },
      { id: "3.1.3", title: "Musical language (Area of study 1)", points: [
        P("3.1.3", "Musical language (Area of study 1)", "The musical language used to describe and analyse Western classical music from 1650 to 1910, such as melody, harmony, rhythm, texture and structure."),
      ] },
      { id: "3.1.4", title: "Area of study 2: Popular music", points: [
        P("3.1.4", "Area of study 2: Popular music", "Listen to and know popular music, including the set works and the styles and developments of popular music."),
      ] },
      { id: "3.1.5", title: "Area of study 3: Traditional music", points: [
        P("3.1.5", "Area of study 3: Traditional music", "Listen to and know traditional music from different places and cultures, including the set works."),
      ] },
      { id: "3.1.6", title: "Area of study 4: Western classical tradition since 1910", points: [
        P("3.1.6", "Area of study 4: Western classical tradition since 1910", "Listen to and know Western classical music since 1910, including the set works and the styles and techniques of the period."),
      ] },
      { id: "3.1.7", title: "Musical language (Areas of study 2–4)", points: [
        P("3.1.7", "Musical language (Areas of study 2–4)", "The musical language used to describe and analyse music in the popular, traditional and post-1910 classical areas of study."),
      ] },
    ] },
    { id: "3.2", title: "Performing music", groups: [
      { id: "3.2.1", title: "Instrumental (including DJ)/vocal", points: [
        P("3.2.1", "Instrumental (including DJ)/vocal", "Perform instrumental or vocal music, including as a soloist and in an ensemble, with accuracy, control and expression."),
      ] },
      { id: "3.2.2", title: "DJing skills", points: [
        P("3.2.2", "DJing skills", "The skills used when performing as a DJ, such as mixing, cueing and blending tracks."),
      ] },
      { id: "3.2.3", title: "Production", points: [
        P("3.2.3", "Production", "Music production: recording, editing, mixing and the use of technology to create a finished track."),
      ] },
    ] },
    { id: "3.3", title: "Composing music", groups: [
      { id: "3.3.1", title: "Documenting the composition", points: [
        P("3.3.1", "Documenting the composition", "Compose music, and document the composition with a score, lead sheet, annotation or recording."),
      ] },
    ] },
  ],
};
