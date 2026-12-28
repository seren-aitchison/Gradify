// AQA A level Physical Education (7582), mapped onto Gradify's Sport lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-a-level-physical-education.json (version 1.6): 56 points, one per section that has statements of
// its own, in two topics (3.1 and 3.2). Sections above the lowest level that have statements of their own are points at the head of
// their group. The topic ids ("participation" and "performance") are Gradify's own because a topic id may not equal a point id.
// The index has no 3.1.2.4 or 3.2.2.2, so they are not here. It cuts some headings short or leaves them blank (3.1, 3.1.1.5, 3.1.2.5.1,
// 3.1.2.5.2, 3.2, 3.2.1.2, 3.2.4 and 3.2.4.7), so those points carry Gradify's own titles, which are not the board's, until someone
// checks the headings against AQA's document. The blank headings 3.1.2.5 and 3.2.3.1 are not groups here.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version. Practical performance is assessed by the school, which a lesson can only prepare for.
// Nothing is flagged and no option is offered.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-a-level-physical-education-7582.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-a-level-physical-education-7582",
  framework: "aqa-a-level-physical-education",
  system: "uk-eng", qualification: "a-level", board: "AQA", subject: "Physical Education", code: "7582",
  title: "AQA A level Physical Education (7582)",
  course: "sport",
  url: "https://www.aqa.org.uk/subjects/physical-education/as-and-a-level/physical-education-7582/specification",
  version: "Version 1.6",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.6" },
  flags: {},
  options: [],
  topics: [
    { id: "participation", title: "Factors affecting participation in physical activity and sport", groups: [
      { id: "3.1", title: "Factors affecting participation in physical activity and sport", points: [
        P("3.1", "Factors affecting participation in physical activity and sport", "The factors that affect whether and how people take part in physical activity and sport: an overview of the content in this topic."),
      ] },
      { id: "3.1.1", title: "Applied anatomy and physiology", points: [
        P("3.1.1", "Applied anatomy and physiology", "Applied anatomy and physiology: how the body's systems work together in physical activity."),
        P("3.1.1.1", "Cardio-respiratory system", "How the cardio-respiratory system supplies the body with oxygen and how it responds to exercise."),
        P("3.1.1.2", "Cardiovascular system", "The heart, blood vessels and blood, and how circulation changes with exercise."),
        P("3.1.1.3", "Respiratory system", "The lungs, breathing and gas exchange, and how breathing changes with exercise."),
        P("3.1.1.4", "Neuromuscular system", "How nerves and muscle fibres work together to produce movement."),
        P("3.1.1.5", "The musculo-skeletal system and analysis of movement", "The bones, joints and muscles, and how to analyse movement in physical activity."),
        P("3.1.1.6", "Energy systems", "The energy systems that fuel exercise and how they are used in different activities."),
      ] },
      { id: "3.1.2", title: "Skill acquisition", points: [
        P("3.1.2", "Skill acquisition", "Skill acquisition: how skills are learned and how performance improves."),
        P("3.1.2.1", "Skill, skill continuums and transfer of skills", "What skill is, how skills are classified on continuums and how learning one transfers to another."),
        P("3.1.2.2", "Impact of skill classification on structure of practice", "How the type of skill affects how practice should be structured."),
        P("3.1.2.3", "Principles and theories of learning and performance", "The main principles and theories of how people learn and perform skills."),
        P("3.1.2.5.1", "General information processing model", "The general model of how a performer takes in, processes and acts on information."),
        P("3.1.2.5.2", "Efficiency of information processing", "What makes information processing more efficient, and how it can be improved."),
      ] },
      { id: "3.1.3", title: "Sport and society", points: [
        P("3.1.3", "Sport and society", "Sport and society: how sport and society have shaped one another."),
        P("3.1.3.1", "Emergence of globalisation of sport in the 21st century", "How sport became global, from its early forms to the 21st century."),
        P("3.1.3.1.1", "Pre-industrial (pre-1780)", "Sport before industrialisation: popular recreation and its features."),
        P("3.1.3.1.2", "Industrial and post-industrial (1780–1900)", "Sport in the industrial and post-industrial period, when it was organised, codified and spread."),
        P("3.1.3.1.3", "Post World War II (1950 to present)", "Sport from the Second World War to the present, including professionalism, the media and globalisation."),
        P("3.1.3.2", "The impact of sport on society and of society on sport", "The impact of sport on society, and of society on sport."),
        P("3.1.3.2.1", "Sociological theory applied to equal opportunities", "How sociological theory applies to equal opportunities in sport and participation by different groups."),
      ] },
    ] },
    { id: "performance", title: "Factors affecting optimal performance in physical activity and sport", groups: [
      { id: "3.2", title: "Factors affecting optimal performance in physical activity and sport", points: [
        P("3.2", "Factors affecting optimal performance in physical activity and sport", "The factors that affect how well people can perform in physical activity and sport: an overview of the content in this topic."),
      ] },
      { id: "3.2.1", title: "Exercise physiology", points: [
        P("3.2.1", "Exercise physiology", "Exercise physiology: how diet, training and injury affect performance."),
        P("3.2.1.1", "Diet and nutrition and their effect on physical activity and performance", "How diet and nutrition affect physical activity and performance."),
        P("3.2.1.2", "Preparation and training methods", "Training and preparation methods for maintaining and improving performance."),
        P("3.2.1.3", "Injury prevention and the rehabilitation of injury", "How injuries are prevented and how people recover from them."),
      ] },
      { id: "3.2.2", title: "Biomechanical movement", points: [
        P("3.2.2", "Biomechanical movement", "Biomechanical movement: the physics of how bodies move in sport."),
        P("3.2.2.1", "Biomechanical principles", "The biomechanical principles that explain movement, such as force, motion and balance."),
        P("3.2.2.3", "Linear motion", "Linear motion: how bodies move in a straight line and the factors that affect it."),
        P("3.2.2.4", "Angular motion", "Angular motion: how bodies rotate and what affects rotation."),
        P("3.2.2.5", "Projectile motion", "Projectile motion: how objects thrown or struck travel through the air."),
        P("3.2.2.6", "Fluid mechanics", "Fluid mechanics: how air and water act on bodies and objects in sport."),
      ] },
      { id: "3.2.3", title: "Sport psychology", points: [
        P("3.2.3", "Sport psychology", "Sport psychology: how the mind affects performance."),
        P("3.2.3.1.1", "Aspects of personality", "What personality is and how different approaches explain it in sport."),
        P("3.2.3.1.2", "Attitudes", "How attitudes form and change, and how they affect participation."),
        P("3.2.3.1.3", "Arousal", "What arousal is and how it relates to performance."),
        P("3.2.3.1.4", "Anxiety", "Anxiety in sport, its causes and effects on performance."),
        P("3.2.3.1.5", "Aggression", "Aggression in sport and the theories that explain it."),
        P("3.2.3.1.6", "Motivation", "What motivation is and how performers are motivated."),
        P("3.2.3.1.7", "Achievement motivation theory", "Achievement motivation theory and what drives different performers."),
        P("3.2.3.1.8", "Social facilitation", "How an audience affects performance, as social facilitation."),
        P("3.2.3.1.9", "Group dynamics", "How groups and teams form and work, and what affects their performance."),
        P("3.2.3.1.10", "Importance of goal setting", "Why goal setting matters and how to do it well."),
        P("3.2.3.1.11", "Attribution theory", "How performers explain their successes and failures, as attribution theory."),
        P("3.2.3.1.12", "Self-efficacy and confidence", "Self-efficacy and confidence, where they come from and how they affect performance."),
        P("3.2.3.1.13", "Leadership", "Leadership styles in sport and what makes a leader effective."),
        P("3.2.3.1.14", "Stress management", "How performers manage stress."),
      ] },
      { id: "3.2.4", title: "Sport and society and the role of technology in physical activity and sport", points: [
        P("3.2.4", "Sport and society and the role of technology in physical activity and sport", "Sport and society, and the part technology plays in physical activity and sport."),
        P("3.2.4.1", "Concepts of physical activity and sport", "The concepts of physical activity and sport, and the ideas used to define them."),
        P("3.2.4.2", "Development of elite performers in sport", "How elite performers are identified and developed in sport."),
        P("3.2.4.3", "Ethics in sport", "Ethics in sport: fair play, sportsmanship and gamesmanship."),
        P("3.2.4.4", "Violence in sport", "Violence in sport: its causes and what is done about it."),
        P("3.2.4.5", "Drugs in sport", "Drugs in sport: why performers use them, their effects and how use is controlled."),
        P("3.2.4.6", "Sport and the law", "How the law applies to sport and its participants."),
        P("3.2.4.7", "Impact of commercialisation on physical activity and sport and the relationship between sport and the media", "The effects of commercialisation on sport and the relationship between sport, the media and sponsorship."),
        P("3.2.4.8", "The role of technology in physical activity and sport", "How technology is used in physical activity and sport, and its benefits and drawbacks."),
      ] },
    ] },
  ],
};
