// AQA GCSE Sociology (8192), mapped onto Gradify's Sociology lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-sociology.json (version 1.2): 23 points, one per lowest-level section. The six topic ids
// ("foundations", "families", "education", "crime", "stratification", "methods") are Gradify's own grouping, because 3.1, 3.2 and 3.7
// have no sub-sections and are points. The index cuts the heading of 3.4.2 short (it ends "education and cap"), so that point
// carries Gradify's own title "Education and the economy" until someone checks the heading against AQA's document.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version.
// Nothing is flagged and no option is offered: the headings do not say.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-sociology-8192.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-sociology-8192",
  framework: "aqa-gcse-sociology",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Sociology", code: "8192",
  title: "AQA GCSE Sociology (8192)",
  course: "sociology",
  url: "https://www.aqa.org.uk/subjects/sociology/gcse/sociology-8192/specification",
  version: "Version 1.2",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.2" },
  flags: {},
  options: [],
  topics: [
    { id: "foundations", title: "The sociological approach and social structures", groups: [
      { id: "3.1", title: "The sociological approach", points: [
        P("3.1", "The sociological approach", "What the sociological approach is: studying how society shapes people, and how sociologists use evidence rather than common sense."),
      ] },
      { id: "3.2", title: "Social structures, social processes and social issues", points: [
        P("3.2", "Social structures, social processes and social issues", "How social structures, social processes (such as socialisation) and social issues fit together, and the main sociological perspectives on them."),
      ] },
    ] },
    { id: "families", title: "Families", groups: [
      { id: "3.3.1", title: "Functions of families", points: [
        P("3.3.1", "Functions of families", "What families do for individuals and society, as functionalist, Marxist and feminist views describe them."),
      ] },
      { id: "3.3.2", title: "Family forms", points: [
        P("3.3.2", "Family forms", "The different forms families take, such as nuclear, extended, lone-parent and reconstituted, and why patterns are changing."),
      ] },
      { id: "3.3.3", title: "Conjugal role relationships", points: [
        P("3.3.3", "Conjugal role relationships", "How roles are shared between partners at home and in paid work, and how these have changed."),
      ] },
      { id: "3.3.4", title: "Changing relationships within families", points: [
        P("3.3.4", "Changing relationships within families", "How relationships between adults and children, and between partners, have changed in families."),
      ] },
      { id: "3.3.5", title: "Criticisms of families", points: [
        P("3.3.5", "Criticisms of families", "Criticisms of the family, including the 'dark side' of family life and conflict-based views."),
      ] },
      { id: "3.3.6", title: "Divorce", points: [
        P("3.3.6", "Divorce", "Trends in divorce, the reasons for them and their consequences."),
      ] },
    ] },
    { id: "education", title: "Education", groups: [
      { id: "3.4.1", title: "Roles and functions of education", points: [
        P("3.4.1", "Roles and functions of education", "What education is for: the roles and functions that schools and colleges are said to perform."),
      ] },
      { id: "3.4.2", title: "The relationship between education and capitalism", points: [
        P("3.4.2", "The relationship between education and capitalism", "How education relates to the economy and the wider structure of society, according to different perspectives."),
      ] },
      { id: "3.4.3", title: "Educational achievement", points: [
        P("3.4.3", "Educational achievement", "Differences in educational achievement by social class, gender and ethnicity, and the reasons suggested for them."),
      ] },
      { id: "3.4.4", title: "Processes within schools", points: [
        P("3.4.4", "Processes within schools", "What happens inside schools: labelling, streaming, subcultures, the hidden curriculum and their effects on pupils."),
      ] },
    ] },
    { id: "crime", title: "Crime and deviance", groups: [
      { id: "3.5.1", title: "The social construction of crime and deviance", points: [
        P("3.5.1", "The social construction of crime and deviance", "Why crime and deviance depend on time, place and culture, and how definitions are socially constructed."),
      ] },
      { id: "3.5.2", title: "Social control", points: [
        P("3.5.2", "Social control", "How formal and informal social control are used to encourage conformity."),
      ] },
      { id: "3.5.3", title: "Criminal and deviant behaviour", points: [
        P("3.5.3", "Criminal and deviant behaviour", "Explanations of criminal and deviant behaviour, and who commits crime."),
      ] },
      { id: "3.5.4", title: "Data on crime", points: [
        P("3.5.4", "Data on crime", "Sources of data on crime, such as official statistics and victim surveys, and their strengths and weaknesses."),
      ] },
    ] },
    { id: "stratification", title: "Social stratification", groups: [
      { id: "3.6.1", title: "Functionalist theory of stratification", points: [
        P("3.6.1", "Functionalist theory of stratification", "The functionalist view that stratification is necessary and benefits society."),
      ] },
      { id: "3.6.2", title: "Socio-economic class", points: [
        P("3.6.2", "Socio-economic class", "What socio-economic class is, how it is measured and how it has changed."),
      ] },
      { id: "3.6.3", title: "Life chances", points: [
        P("3.6.3", "Life chances", "How class, gender, ethnicity and age affect opportunities in health, education, work and income."),
      ] },
      { id: "3.6.4", title: "Poverty as a social issue", points: [
        P("3.6.4", "Poverty as a social issue", "What poverty is, how it is defined and measured, who is affected and why."),
      ] },
      { id: "3.6.5", title: "Power and authority", points: [
        P("3.6.5", "Power and authority", "Different kinds of power and authority, and why people obey them."),
      ] },
      { id: "3.6.6", title: "Power relationships", points: [
        P("3.6.6", "Power relationships", "How power is held and used in relationships between groups, such as between genders, classes and in politics."),
      ] },
    ] },
    { id: "methods", title: "Sociological research methods", groups: [
      { id: "3.7", title: "Sociological research methods", points: [
        P("3.7", "Sociological research methods", "How sociologists collect evidence: research methods, sampling, ethics, and primary and secondary, quantitative and qualitative data."),
      ] },
    ] },
  ],
};
