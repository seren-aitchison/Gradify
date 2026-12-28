// AQA GCSE Food Preparation and Nutrition (8585), mapped onto Gradify's Health lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-food-preparation-and-nutrition.json (version 1.1): 41 points, one per section that has
// statements of its own. Sections 3.2 to 3.6 have statements of their own as well as sub-sections, so each is a point at the head
// of its topic. The seven topic ids ("skills", "nutrition", "science", "safety", "choice", "provenance", "techniques") are
// Gradify's own because a topic id may not equal a point id. The index leaves nine intermediate headings blank (3.2.1, 3.2.2,
// 3.2.3, 3.3.1, 3.3.2, 3.4.1, 3.5.1, 3.6.1 and 3.6.2), so those groups carry Gradify's own names, which are not the board's.
// Gradify has no separate Food course: these points map onto the Health course.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version. Practical cooking is assessed by the school, which a lesson can only prepare for.
// Nothing is flagged and no option is offered.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-food-preparation-and-nutrition-8585.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-food-preparation-and-nutrition-8585",
  framework: "aqa-gcse-food-preparation-and-nutrition",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Food Preparation and Nutrition", code: "8585",
  title: "AQA GCSE Food Preparation and Nutrition (8585)",
  course: "health",
  url: "https://www.aqa.org.uk/subjects/food-preparation-and-nutrition/gcse/food-preparation-and-nutrition-8585/specification",
  version: "Version 1.1",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.1" },
  flags: {},
  options: [],
  topics: [
    { id: "skills", title: "Food preparation skills", groups: [
      { id: "3.1", title: "Food preparation skills", points: [
        P("3.1", "Food preparation skills", "The practical skills in food preparation and cooking that learners build and show."),
      ] },
    ] },
    { id: "nutrition", title: "Food, nutrition and health", groups: [
      { id: "3.2", title: "Food, nutrition and health", points: [
        P("3.2", "Food, nutrition and health", "How food, nutrition and health fit together, including the nutrients the body needs."),
      ] },
      { id: "3.2.1", title: "Macronutrients", points: [
        P("3.2.1.1", "Protein", "What protein is, what it does in the body, where it comes from and how much is needed."),
        P("3.2.1.2", "Fats", "What fats do in the body, the types of fat, their sources and their place in a healthy diet."),
        P("3.2.1.3", "Carbohydrates", "Starch, sugars and fibre: what carbohydrates do, where they come from and how much is needed."),
      ] },
      { id: "3.2.2", title: "Micronutrients", points: [
        P("3.2.2.1", "Vitamins", "The vitamins, what each does, where it comes from and what happens without it."),
        P("3.2.2.2", "Minerals", "The minerals, what each does, where it comes from and what happens without it."),
        P("3.2.2.3", "Water", "Why the body needs water and the effects of too little."),
      ] },
      { id: "3.2.3", title: "Nutritional needs and health", points: [
        P("3.2.3.1", "Making informed choices for a varied and balanced diet", "How to plan a varied, balanced diet for different people using current dietary guidance."),
        P("3.2.3.2", "Energy needs", "How much energy people need at different ages and activity levels."),
        P("3.2.3.3", "How to carry out nutritional analysis", "How to work out the nutritional content of a recipe or meal and use the result."),
        P("3.2.3.4", "Diet, nutrition and health", "How diet affects health, including the risks of too much or too little of particular nutrients."),
      ] },
    ] },
    { id: "science", title: "Food science", groups: [
      { id: "3.3", title: "Food science", points: [
        P("3.3", "Food science", "The science behind how food behaves when it is prepared and cooked."),
      ] },
      { id: "3.3.1", title: "Cooking of food and heat transfer", points: [
        P("3.3.1.1", "Why food is cooked and how heat is transferred to food", "Why food is cooked, and how heat reaches food by conduction, convection and radiation."),
        P("3.3.1.2", "Selecting appropriate cooking methods", "How to choose a cooking method for the food, the result and its nutritional effect."),
      ] },
      { id: "3.3.2", title: "Functional and chemical properties of food", points: [
        P("3.3.2.1", "Proteins", "How proteins change when heated, whisked or acidified, such as in coagulation and denaturation."),
        P("3.3.2.2", "Carbohydrates", "How carbohydrates behave, including gelatinisation, dextrinisation and caramelisation."),
        P("3.3.2.3", "Fats and oils", "How fats and oils behave, including shortening, aeration, plasticity and emulsification."),
        P("3.3.2.4", "Fruit and Vegetables", "How fruit and vegetables change in cooking and when cut, and how to preserve colour, texture and nutrients."),
        P("3.3.2.5", "Raising agents", "How raising agents work in mixtures, such as air, steam and carbon dioxide."),
      ] },
    ] },
    { id: "safety", title: "Food safety", groups: [
      { id: "3.4", title: "Food safety", points: [
        P("3.4", "Food safety", "Why food safety matters and the main principles that keep food safe."),
      ] },
      { id: "3.4.1", title: "Food spoilage and contamination", points: [
        P("3.4.1.1", "Microorganisms and enzymes", "What microorganisms and enzymes are and how they affect food."),
        P("3.4.1.2", "The signs of food spoilage", "How to recognise the signs that food has spoiled."),
        P("3.4.1.3", "Microorganisms in food production", "How microorganisms are used to make foods such as bread, yoghurt and cheese."),
        P("3.4.1.4", "Bacterial contamination", "How bacteria contaminate food, what conditions they need and how to prevent it."),
      ] },
      { id: "3.4.2", title: "Principles of food safety", points: [
        P("3.4.2", "Principles of food safety", "The principles of food safety in the home and in catering."),
        P("3.4.2.1", "Buying and storing food", "How to buy and store food safely, including dates, temperatures and cross-contamination."),
        P("3.4.2.2", "Preparing, cooking and serving food", "How to prepare, cook and serve food safely, including hygiene and safe temperatures."),
      ] },
    ] },
    { id: "choice", title: "Food choice", groups: [
      { id: "3.5", title: "Food choice", points: [
        P("3.5", "Food choice", "The reasons people choose the food they do."),
      ] },
      { id: "3.5.1", title: "Factors affecting food choice", points: [
        P("3.5.1.1", "Factors which influence food choice", "The factors that influence food choice, such as cost, time, culture, religion, health and the media."),
        P("3.5.1.2", "Food choices", "Food choices for particular diets and beliefs, such as vegetarian, vegan and allergies."),
        P("3.5.1.3", "Food labelling and marketing influences", "How food is labelled and marketed, and how this influences what people buy."),
      ] },
      { id: "3.5.2", title: "British and international cuisines", points: [
        P("3.5.2", "British and international cuisines", "British and international cuisines: their characteristic ingredients, dishes and methods."),
      ] },
      { id: "3.5.3", title: "Sensory evaluation", points: [
        P("3.5.3", "Sensory evaluation", "How to judge food by sight, smell, taste and texture, using tests such as ranking and rating."),
      ] },
    ] },
    { id: "provenance", title: "Food provenance", groups: [
      { id: "3.6", title: "Food provenance", points: [
        P("3.6", "Food provenance", "Where food comes from and what that means for people and the planet."),
      ] },
      { id: "3.6.1", title: "Environmental impact and sustainability of food", points: [
        P("3.6.1.1", "Food Sources", "The sources of food, from plants and animals to the ways it is grown, reared and caught."),
        P("3.6.1.2", "Food and the environment", "How producing and moving food affects the environment, including food miles and packaging."),
        P("3.6.1.3", "Sustainability of food", "How food can be produced more sustainably and how waste can be cut."),
      ] },
      { id: "3.6.2", title: "Food processing and production", points: [
        P("3.6.2.1", "Food production", "How food is produced, processed and manufactured."),
        P("3.6.2.2", "Technological developments associated with better health and food production", "How new technology has changed food production and the health benefits it can bring."),
      ] },
    ] },
    { id: "techniques", title: "Food preparation and cooking techniques", groups: [
      { id: "3.7", title: "Food preparation and cooking techniques", points: [
        P("3.7", "Food preparation and cooking techniques", "The preparation and cooking techniques learners practise and apply, including the skills assessed in practical work."),
      ] },
    ] },
  ],
};
