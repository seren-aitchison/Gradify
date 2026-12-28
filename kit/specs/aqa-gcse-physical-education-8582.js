// AQA GCSE Physical Education (8582), mapped onto Gradify's Sport lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-physical-education.json (version 1.7): 32 points, one per section that has statements of
// its own, in two topics (3.1 and 3.2). Every section above the lowest level has statements of its own as well as sub-sections,
// so each is a point at the head of its group. The topic ids ("body" and "sociocultural") are Gradify's own because a topic id
// may not equal a point id. The index lists only 3.1.4 and 3.1.4.3 under Use of data (no 3.1.4.1 or 3.1.4.2), so only those are here.
// The index cuts five headings short (3.1, 3.1.3.1, 3.1.3.2, 3.2 and 3.2.1.2), so those points carry Gradify's own titles until
// someone checks the headings against AQA's document.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version. Practical performance is assessed by the school, which a lesson can only prepare for.
// Nothing is flagged and no option is offered.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-physical-education-8582.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-physical-education-8582",
  framework: "aqa-gcse-physical-education",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Physical Education", code: "8582",
  title: "AQA GCSE Physical Education (8582)",
  course: "sport",
  url: "https://www.aqa.org.uk/subjects/physical-education/gcse/physical-education-8582/specification",
  version: "Version 1.7",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.7" },
  flags: {},
  options: [],
  topics: [
    { id: "body", title: "The human body and movement", groups: [
      { id: "3.1", title: "The human body and movement", points: [
        P("3.1", "The human body and movement", "The human body and how it moves in physical activity and sport: an overview of the content in this topic."),
      ] },
      { id: "3.1.1", title: "Applied anatomy and physiology", points: [
        P("3.1.1", "Applied anatomy and physiology", "Applied anatomy and physiology: how the body's systems work together in physical activity."),
        P("3.1.1.1", "The structure and functions of the musculoskeletal system", "The bones, joints, muscles and tendons, how they are arranged, and how they produce movement."),
        P("3.1.1.2", "The structure and functions of the cardio-respiratory system", "The heart, blood vessels, blood and lungs, and how breathing and circulation support exercise."),
        P("3.1.1.3", "Anaerobic and aerobic exercise", "How the body produces energy with and without oxygen, and which activities use each."),
        P("3.1.1.4", "The short and long term effects of exercise", "How exercise changes the body straight away, and how regular exercise changes it over time."),
      ] },
      { id: "3.1.2", title: "Movement analysis", points: [
        P("3.1.2", "Movement analysis", "Movement analysis: describing and explaining how the body moves."),
        P("3.1.2.1", "Lever systems, examples of their use in activity and the mechanical advantage", "Lever systems in the body, examples in sport and the mechanical advantage they give."),
        P("3.1.2.2", "Planes and axes of movement", "The planes and axes in which movements happen, with examples from activity."),
      ] },
      { id: "3.1.3", title: "Physical training", points: [
        P("3.1.3", "Physical training", "Physical training: how fitness is developed and kept."),
        P("3.1.3.1", "The relationship between health and fitness and the role that exercise plays in both", "How health and fitness relate, and what part exercise plays in them."),
        P("3.1.3.2", "The components of fitness", "The components of fitness, why each matters for sport and how each is tested."),
        P("3.1.3.3", "The principles of training and their application to personal exercise/training", "The principles of training and how to apply them to a personal exercise programme."),
        P("3.1.3.4", "How to optimise training and prevent injury", "How to get the most from training and how to prevent injury."),
        P("3.1.3.5", "Effective use of warm up and cool down", "How to warm up and cool down well and why both matter."),
      ] },
      { id: "3.1.4", title: "Use of data", points: [
        P("3.1.4", "Use of data", "Use of data: collecting, presenting and reading data about performance and fitness."),
        P("3.1.4.3", "Analyse and evaluate data", "How to analyse and evaluate data and draw conclusions from it."),
      ] },
    ] },
    { id: "sociocultural", title: "Socio-cultural influences and wellbeing", groups: [
      { id: "3.2", title: "Socio-cultural influences and wellbeing", points: [
        P("3.2", "Socio-cultural influences and wellbeing", "The social and cultural influences on activity and sport, and how they relate to wellbeing: an overview of the content in this topic."),
      ] },
      { id: "3.2.1", title: "Sports psychology", points: [
        P("3.2.1", "Sports psychology", "Sports psychology: how the mind affects performance."),
        P("3.2.1.1", "Classification of skills (basic/complex, open/closed)", "How skills are classified, such as basic and complex, and open and closed."),
        P("3.2.1.2", "Goal setting and SMART targets", "How goal setting and SMART targets help people improve or get the best from their performance."),
        P("3.2.1.3", "Basic information processing", "How the performer takes in, makes sense of and responds to information when performing a skill."),
        P("3.2.1.4", "Guidance and feedback on performance", "The kinds of guidance and feedback a performer can receive, and how each helps."),
        P("3.2.1.5", "Mental preparation for performance", "How performers prepare mentally, including through imagery, selective attention and managing arousal."),
      ] },
      { id: "3.2.2", title: "Socio-cultural influences", points: [
        P("3.2.2", "Socio-cultural influences", "Socio-cultural influences: how society and culture shape participation in sport."),
        P("3.2.2.1", "Engagement patterns of different social groups in physical activity and sport", "How different social groups take part in physical activity and sport, and what affects their participation."),
        P("3.2.2.2", "Commercialisation of physical activity and sport", "The commercialisation of sport, the part played by sponsorship and the media, and its good and bad effects."),
        P("3.2.2.3", "Ethical and socio-cultural issues in physical activity and sport", "The ethical and socio-cultural issues in sport, such as sportsmanship, gamesmanship, drugs and violence."),
      ] },
      { id: "3.2.3", title: "Health, fitness and wellbeing", points: [
        P("3.2.3", "Health, fitness and wellbeing", "Health, fitness and wellbeing: what they mean for a person's life."),
        P("3.2.3.1", "Physical, emotional and social health, fitness and wellbeing", "The meaning of physical, emotional and social health, fitness and wellbeing, and how they relate."),
        P("3.2.3.2", "The consequences of a sedentary lifestyle", "The consequences of a sedentary lifestyle for physical, emotional and social health."),
        P("3.2.3.3", "Energy use, diet, nutrition and hydration", "Energy use, diet, nutrition and hydration, and how they affect performance and health."),
      ] },
    ] },
  ],
};
