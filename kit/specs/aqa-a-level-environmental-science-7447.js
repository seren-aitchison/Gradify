// AQA A level Environmental Science (7447), mapped onto Gradify's Ecology and Environmental Science lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-a-level-environmental-science.json (version 1.0): 120 points, one per section that has statements of its own, in
// 7 topics. A section above the lowest level that has statements of its own is a point at the head of its group. The topic ids are Gradify's own
// because a topic id may not equal a point id. Many headings are cut short or blank in the committed index, and 'Opportunities for skills development' repeats, so those points carry Gradify's own titles. The index has no statements for 3.2.2.1, 3.2.2.2 or 3.2.4.1, so they are not here.
// Where a heading is cut short or blank, the point or group carries Gradify's own title, which is not the board's, until someone checks
// the headings against AQA's document.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version. Non-exam assessment is marked by the school, which a lesson can only prepare for.
// Nothing is flagged and no option is offered.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-a-level-environmental-science-7447.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-a-level-environmental-science-7447",
  framework: "aqa-a-level-environmental-science",
  system: "uk-eng", qualification: "a-level", board: "AQA", subject: "Environmental Science", code: "7447",
  title: "AQA A level Environmental Science (7447)",
  course: "ecology",
  url: "https://www.aqa.org.uk/subjects/environmental-science/a-level/environmental-science-7447/specification",
  version: "Version 1.0",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.0" },
  flags: {},
  options: [],
  topics: [
    { id: "living", title: "The living environment", groups: [
      { id: "3.1", title: "The living environment", points: [
        P("3.1", "The living environment", "The living environment: an overview of the content in this topic."),
      ] },
      { id: "3.1.1", title: "Conditions for life on Earth", points: [
        P("3.1.1.1", "The conditions that allowed early life to develop", "How conditions on early Earth allowed life to develop and survive."),
        P("3.1.1.2", "How life changed the environment", "How the presence of life has changed the environment of the Earth."),
        P("3.1.1.3", "Monitoring historical conditions for life", "How conditions for life in the past are monitored through evidence."),
      ] },
      { id: "3.1.2", title: "Conservation of biodiversity", points: [
        P("3.1.2.1.1", "Resources and sustainable habitat management", "Resources, and how sustainable habitat management can secure them."),
        P("3.1.2.1.2", "Decisions about habitat management", "How decisions over habitat management are made and what they affect."),
        P("3.1.2.1.3", "Ecosystem services", "Ecosystem services and how they interact with each other."),
        P("3.1.2.2", "How humans influence biodiversity", "How people influence biodiversity, with examples from a range of habitats."),
        P("3.1.2.3.1", "Setting conservation priorities", "How conservation priorities are set."),
        P("3.1.2.3.2", "Legislation/protocols", "The laws and agreements that protect species and habitats."),
        P("3.1.2.3.3", "Captive breeding and release programme", "Captive breeding and release programmes as a way to conserve species."),
        P("3.1.2.3.4", "Habitat conservation", "Conserving habitats, and the strategies used to do it."),
        P("3.1.2.3.5", "The importance of ecological monitoring", "Why ecological monitoring matters in conservation."),
        P("3.1.2.3.6", "New technologies for conservation", "How new technologies are being developed to support conservation."),
      ] },
      { id: "3.1.3", title: "Life processes in the biosphere and conservation planning", points: [
        P("3.1.3.1", "Adaptation and habitat requirements", "How adaptation to the environment affects a species' habitat requirements."),
        P("3.1.3.2", "The roles of living organisms", "The terms used to describe the roles organisms play in ecosystems."),
        P("3.1.3.3", "Ecological succession and conservation", "How ecological succession is controlled in conservation."),
        P("3.1.3.4", "Population control and management", "How populations are controlled and managed."),
      ] },
      { id: "3.1.4", title: "Opportunities for skills development and independent thinking", points: [
        P("3.1.4", "Skills development: the living environment", "Opportunities to develop skills and think independently about the living environment."),
      ] },
    ] },
    { id: "physical", title: "The physical environment", groups: [
      { id: "3.2", title: "The physical environment", points: [
        P("3.2", "The physical environment", "The physical environment: an overview of the content in this topic."),
      ] },
      { id: "3.2.1", title: "The atmosphere", points: [
        P("3.2.1.1", "Atmospheric energy processes", "How atmospheric energy processes involving ultraviolet and infrared radiation work."),
        P("3.2.1.2", "Global climate change", "Global climate change and how its causes and effects interconnect."),
        P("3.2.1.3", "Ozone depletion", "Ozone depletion: its causes, effects and control."),
        P("3.2.1.4", "Skills development: the atmosphere and climate", "Opportunities to develop skills and think independently about the atmosphere and climate."),
      ] },
      { id: "3.2.2", title: "The hydrosphere", points: [
        P("3.2.2.3", "Ocean currents and thermohaline circulation", "Why ocean currents and thermohaline circulation matter."),
        P("3.2.2.4", "Increasing sustainability by treating contaminated water", "How treating contaminated water increases sustainability."),
        P("3.2.2.5", "Using water economically", "How economical use of water increases sustainability."),
        P("3.2.2.6", "Skills development: oceans and water", "Opportunities to develop skills and think independently about oceans and water."),
      ] },
      { id: "3.2.3", title: "Mineral resources", points: [
        P("3.2.3.1", "Minerals extracted from the lithosphere", "The minerals extracted from the lithosphere."),
        P("3.2.3.2", "Geological processes behind mineral deposits", "The geological processes that produced local concentrations of recoverable minerals."),
        P("3.2.3.3", "Reserves and resources", "The difference between reserves and resources of minerals."),
        P("3.2.3.4", "Exploring for minerals", "How exploratory techniques work to find mineral deposits."),
        P("3.2.3.5", "Factors affecting mine viability", "The factors that affect whether a mine is viable."),
        P("3.2.3.6", "Controlling the impacts of mineral exploitation", "How the environmental impacts of exploiting minerals are controlled."),
        P("3.2.3.7", "Strategies to secure future mineral supplies", "Strategies to secure future supplies of minerals."),
        P("3.2.3.8", "Skills development: mineral resources", "Opportunities to develop skills and think independently about mineral resources."),
      ] },
      { id: "3.2.4", title: "Biogeochemical cycles", points: [
        P("3.2.4.2", "The carbon cycle including human influences", "The carbon cycle, including how people influence it."),
        P("3.2.4.3", "The nitrogen cycle including human influences", "The nitrogen cycle, including how people influence it."),
        P("3.2.4.4", "The phosphorus cycle", "The phosphorus cycle, including how people influence it."),
        P("3.2.4.5", "Skills development: biogeochemical cycles", "Opportunities to develop skills and think independently about biogeochemical cycles."),
      ] },
      { id: "3.2.5", title: "Soils", points: [
        P("3.2.5.1", "How human activities affect soil fertility", "How human activities affect soil fertility."),
        P("3.2.5.2", "Causes of soil degradation and erosion", "The causes of soil degradation and erosion."),
        P("3.2.5.3", "Soil management strategies to increase sustainability", "Soil management strategies that increase sustainability."),
        P("3.2.5.4", "Skills development: soils", "Opportunities to develop skills and think independently about soils."),
      ] },
    ] },
    { id: "energy", title: "Energy resources", groups: [
      { id: "3.3", title: "Energy resources", points: [
        P("3.3", "Energy resources", "Energy resources: an overview of the content in this topic."),
      ] },
      { id: "3.3.1", title: "The importance of energy supplies in the development of society", points: [
        P("3.3.1", "The importance of energy supplies in the development of society", "Why energy supplies matter to the development of society."),
      ] },
      { id: "3.3.2", title: "The impact of the features of energy resources on their use", points: [
        P("3.3.2", "How energy resources' features affect their use", "How the features of an energy resource affect how it is used."),
      ] },
      { id: "3.3.3", title: "The sustainability of current energy resource exploitation", points: [
        P("3.3.3", "The sustainability of current energy resource exploitation", "Whether current ways of exploiting energy resources are sustainable."),
      ] },
      { id: "3.3.4", title: "Strategies to secure future energy supplies", points: [
        P("3.3.4", "Securing future energy supplies", "Strategies to secure future energy supplies."),
        P("3.3.4.1", "Improved ways to extract and use energy", "Evaluating improved extraction, harnessing and processing technologies for energy."),
        P("3.3.4.2.1", "Transport energy conservation", "Saving energy in transport."),
        P("3.3.4.2.2", "Building energy conservation", "Saving energy in buildings."),
        P("3.3.4.2.3", "Industrial energy conservation", "Saving energy in industry."),
      ] },
      { id: "3.3.5", title: "Opportunities for skills development and independent thinking", points: [
        P("3.3.5", "Skills development: energy resources", "Opportunities to develop skills and think independently about energy resources."),
      ] },
    ] },
    { id: "pollution", title: "Pollution", groups: [
      { id: "3.4", title: "Pollution", points: [
        P("3.4", "Pollution", "Pollution: an overview of the content in this topic."),
      ] },
      { id: "3.4.1", title: "The properties of pollutants", points: [
        P("3.4.1", "The properties of pollutants", "The properties of pollutants and how they affect their impact."),
      ] },
      { id: "3.4.2", title: "How environmental features affect the severity of pollution", points: [
        P("3.4.2", "How the environment affects a pollutant's impact", "How features of the environment affect the severity of a pollutant's effects."),
        P("3.4.2.1", "Factors that affect dispersal", "The factors that affect how a pollutant disperses."),
        P("3.4.2.2", "Environmental factors that affect rates of degradation", "The environmental factors that affect how fast a pollutant degrades."),
      ] },
      { id: "3.4.3", title: "Strategies to control pollutants based on their properties and features of the environment", points: [
        P("3.4.3", "Strategies to control pollutants based on their properties", "Strategies to control pollutants based on their properties."),
        P("3.4.3.1", "Principles of control", "The principles of pollution control."),
      ] },
      { id: "3.4.3.2", title: "Selection of control technologies: to reduce production, reduce release and mitigate damage caused", points: [
        P("3.4.3.2", "Choosing control technologies", "How control technologies are chosen to reduce the production, release and effects of pollutants."),
        P("3.4.3.2.1", "Smoke/PM10 (Particulate matter less than 10 microns in diameter)", "Smoke and fine particulate matter (PM10): sources, effects and control."),
        P("3.4.3.2.2", "Acid precipitation", "Acid precipitation: sources, effects and control."),
        P("3.4.3.2.3", "Oxides of nitrogen (NOx)", "Oxides of nitrogen: sources, effects and control."),
        P("3.4.3.2.4", "Hydrocarbons", "Hydrocarbons as pollutants: sources, effects and control."),
        P("3.4.3.2.5", "Carbon monoxide", "Carbon monoxide: sources, effects and control."),
        P("3.4.3.2.6", "Thermal pollution", "Thermal pollution: sources, effects and control."),
        P("3.4.3.2.7", "Oil pollution", "Oil pollution: sources, effects and control."),
        P("3.4.3.2.8", "Pesticides", "Pesticides as pollutants: sources, effects and control."),
        P("3.4.3.2.9", "Nutrient pollution", "Nutrient pollution: sources, effects and control."),
        P("3.4.3.2.10", "Acid mine drainage", "Acid mine drainage: sources, effects and control."),
        P("3.4.3.2.11", "Heavy metals", "Heavy metals as pollutants: sources, effects and control."),
        P("3.4.3.2.12", "Solid wastes", "Solid wastes: sources, effects and control."),
        P("3.4.3.2.13", "Noise", "Noise pollution: sources, effects and control."),
        P("3.4.3.2.14", "Ionising radiation", "Ionising radiation: sources, effects and control."),
      ] },
      { id: "3.4.3.3", title: "The use of scientific knowledge to develop new pollution control technologies", points: [
        P("3.4.3.3", "Scientific knowledge and pollution control", "How scientific knowledge is used to develop ways of controlling pollution."),
      ] },
      { id: "3.4.4", title: "Opportunities for skills development and independent thinking", points: [
        P("3.4.4", "Skills development: pollution", "Opportunities to develop skills and think independently about pollution."),
      ] },
    ] },
    { id: "biological", title: "Biological resources", groups: [
      { id: "3.5", title: "Biological resources", points: [
        P("3.5", "Biological resources", "Biological resources: an overview of the content in this topic."),
      ] },
      { id: "3.5.1", title: "Agriculture", points: [
        P("3.5.1", "Agriculture", "Agriculture: an overview of the content in this section."),
        P("3.5.1.1", "Agroecosystems", "Agroecosystems and how they work."),
        P("3.5.1.2", "Increasing the productivity of food species", "How food species are manipulated to increase productivity."),
        P("3.5.1.3", "Environmental impacts of agriculture", "The environmental impacts of agriculture."),
        P("3.5.1.4", "Social, economic and political factors in agriculture", "The social, economic and political factors that affect agriculture."),
        P("3.5.1.5", "Strategies to increase the sustainability of agriculture", "Strategies to make agriculture more sustainable."),
        P("3.5.1.6", "Skills development: agriculture", "Opportunities to develop skills and think independently about agriculture."),
      ] },
      { id: "3.5.2", title: "Aquatic food production systems", points: [
        P("3.5.2", "Aquatic food production systems", "Aquatic food production systems: an overview of the content in this section."),
        P("3.5.2.1", "Marine Productivity", "Marine productivity and what limits it."),
        P("3.5.2.2", "Fishing", "Fishing: how fish stocks are used and managed."),
        P("3.5.2.3", "Aquaculture", "Aquaculture: farming fish and other aquatic species."),
        P("3.5.2.4", "Skills development: aquatic food production", "Opportunities to develop skills and think independently about aquatic food production."),
      ] },
      { id: "3.5.3", title: "Forest resources", points: [
        P("3.5.3", "Forest resources", "Forest resources: an overview of the content in this section."),
        P("3.5.3.1", "The resources and life-support services gained from forests", "The resources and life-support services people gain from forests."),
        P("3.5.3.2", "Forest productivity and its relationships", "The relationship between forest productivity and other factors."),
        P("3.5.3.3", "Deforestation", "Deforestation: its causes and effects."),
        P("3.5.3.4", "Skills development: forest resources", "Opportunities to develop skills and think independently about forest resources."),
      ] },
    ] },
    { id: "sustainability", title: "Sustainability", groups: [
      { id: "3.6", title: "Sustainability", points: [
        P("3.6", "Sustainability", "Sustainability: an overview of the content in this topic."),
      ] },
      { id: "3.6.1", title: "Dynamic equilibria", points: [
        P("3.6.1", "Dynamic equilibria", "Dynamic equilibria in natural and human systems."),
        P("3.6.1.1", "Negative feedback mechanisms which resist change", "Negative feedback, which resists change."),
        P("3.6.1.2", "Positive feedback mechanisms which increase change", "Positive feedback, which increases change."),
        P("3.6.1.3", "Equilibrium tipping points which lead to new equilibria", "Tipping points that lead to new equilibria."),
        P("3.6.1.4", "Diverse systems are more likely to be resistant to change", "Why diverse systems are more resistant to change."),
      ] },
      { id: "3.6.2", title: "Energy", points: [
        P("3.6.2", "Energy", "Energy in natural systems: an overview of the content in this section."),
        P("3.6.2.1", "Natural processes are driven by renewable energy, especially solar power", "Why natural processes are driven by renewable energy, especially solar power."),
        P("3.6.2.2", "Natural processes and low energy-density resources", "How natural processes use low energy-density resources."),
        P("3.6.2.3", "Most natural processes occur at low temperatures", "Why most natural processes happen at low temperatures."),
      ] },
      { id: "3.6.3", title: "Material cycles", points: [
        P("3.6.3", "Material cycles", "Material cycles: an overview of the content in this section."),
        P("3.6.3.1", "Linear human systems lead to resource depletion and waste generation", "How linear human systems deplete resources and generate waste."),
        P("3.6.3.2", "Natural processes linked in sequences", "How natural processes link together in sequences that recycle materials."),
        P("3.6.3.3", "Natural waste products are either non-toxic or do not build up to cause toxicity", "Why natural waste products are non-toxic or don't build up to toxic levels."),
      ] },
      { id: "3.6.4", title: "The circular economy", points: [
        P("3.6.4", "The circular economy", "The circular economy: an overview of the content in this section."),
        P("3.6.4.1", "Applying the circular economy", "How the principles of the circular economy are applied to developing products and systems."),
        P("3.6.4.2", "Biocapacity and ecological footprints", "Biocapacity and ecological footprints, and how they compare."),
      ] },
      { id: "3.6.5", title: "Opportunities for skills development and independent thinking", points: [
        P("3.6.5", "Skills development: sustainability", "Opportunities to develop skills and think independently about sustainability."),
      ] },
    ] },
    { id: "research", title: "Research methods", groups: [
      { id: "3.7", title: "Research methods", points: [
        P("3.7", "Research methods", "Research methods: an overview of the content in this topic."),
      ] },
      { id: "3.7.1", title: "Scientific methodologies", points: [
        P("3.7.1", "Scientific methodologies", "The scientific methods used in environmental science."),
      ] },
      { id: "3.7.2", title: "Sampling techniques", points: [
        P("3.7.2.1", "Standard environmental techniques", "The standard techniques used in environmental science."),
        P("3.7.2.2", "Fieldwork and laboratory activities", "Fieldwork and laboratory activities."),
        P("3.7.2.3", "Specialist techniques", "The specialist techniques used in environmental science."),
      ] },
      { id: "3.7.3", title: "Opportunities for skills development and independent thinking", points: [
        P("3.7.3", "Skills development: research methods", "Opportunities to develop skills and think independently about research methods."),
      ] },
    ] },
  ],
};
