// AQA A level Design and Technology: Product Design (7552), mapped onto Gradify's Design Thinking and Creativity lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-a-level-design-and-technology.json (version 1.4): 25 points, one per section that has statements of its own, in
// 2 topics. A section above the lowest level that has statements of its own is a point at the head of its group. The topic ids are Gradify's own
// because a topic id may not equal a point id. Two headings are cut short in the committed index (3.2.3) and carry Gradify's own title. The index has no 3.1.11, 3.2.1 or 3.2.9, and 3.1 has no statements of its own, so they are not here.
// Where a heading is cut short or blank, the point or group carries Gradify's own title, which is not the board's, until someone checks
// the headings against AQA's document.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version. Non-exam assessment is marked by the school, which a lesson can only prepare for.
// Nothing is flagged and no option is offered.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-a-level-design-and-technology-product-design-7552.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-a-level-design-and-technology-product-design-7552",
  framework: "aqa-a-level-design-and-technology",
  system: "uk-eng", qualification: "a-level", board: "AQA", subject: "Design and Technology: Product Design", code: "7552",
  title: "AQA A level Design and Technology: Product Design (7552)",
  course: "design",
  url: "https://www.aqa.org.uk/subjects/design-and-technology/a-level/design-and-technology-7552/specification",
  version: "Version 1.4",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.4" },
  flags: {},
  options: [],
  topics: [
    { id: "technical", title: "Technical principles", groups: [
      { id: "3.1.1", title: "Materials and their applications", points: [
        P("3.1.1", "Materials and their applications", "Choosing materials for a wide range of applications and justifying why a material or combination suits a product's function, aesthetics and working characteristics."),
      ] },
      { id: "3.1.2", title: "Performance characteristics of materials", points: [
        P("3.1.2", "Performance characteristics of materials", "How the properties of materials, such as strength, hardness and stiffness, decide which one suits a product."),
      ] },
      { id: "3.1.3", title: "Enhancement of materials", points: [
        P("3.1.3", "Enhancement of materials", "How materials are treated or combined to improve their properties for a purpose."),
      ] },
      { id: "3.1.4", title: "Forming, redistribution and addition processes", points: [
        P("3.1.4", "Forming, redistribution and addition processes", "The processes used to shape, remove and add material when making a product."),
        P("3.1.4.5", "The use of adhesives and fixings", "How adhesives and fixings join parts, and how to choose between them."),
      ] },
      { id: "3.1.5", title: "The use of finishes", points: [
        P("3.1.5", "The use of finishes", "The finishes put on products to protect them and improve how they look and feel."),
      ] },
      { id: "3.1.6", title: "Modern industrial and commercial practice", points: [
        P("3.1.6", "Modern industrial and commercial practice", "How modern industry and commerce organise making, from batch and mass production to just-in-time."),
        P("3.1.6.2", "Efficient use of materials", "How materials are used efficiently in manufacture to cut waste and cost."),
      ] },
      { id: "3.1.7", title: "Digital design and manufacture", points: [
        P("3.1.7", "Digital design and manufacture", "How computer-aided design and manufacture are used to design and make products."),
      ] },
      { id: "3.1.8", title: "The requirements for product design and development", points: [
        P("3.1.8", "The requirements for product design and development", "What a design must achieve and how that guides its development, from the needs of users to its performance."),
      ] },
      { id: "3.1.9", title: "Health and safety", points: [
        P("3.1.9", "Health and safety", "The health and safety rules that apply when designing, making and using products."),
      ] },
      { id: "3.1.10", title: "Protecting designs and intellectual property", points: [
        P("3.1.10", "Protecting designs and intellectual property", "How designs and ideas are protected by law, such as copyright, patents and registered designs."),
      ] },
      { id: "3.1.12", title: "Feasibility studies", points: [
        P("3.1.12", "Feasibility studies", "Feasibility studies: testing whether a design idea is practical and worth developing."),
      ] },
      { id: "3.1.13", title: "Enterprise and marketing in the development of products", points: [
        P("3.1.13", "Enterprise and marketing in the development of products", "How enterprise and marketing shape products, from finding a market to promoting a product."),
      ] },
      { id: "3.1.14", title: "Design communication", points: [
        P("3.1.14", "Design communication", "The ways designers communicate ideas, such as sketches, drawings, models and presentations."),
      ] },
    ] },
    { id: "designing", title: "Designing and making principles", groups: [
      { id: "3.2", title: "Designing and making principles", points: [
        P("3.2", "Designing and making principles", "The principles that guide how designers design and make: an overview of the content in this topic."),
      ] },
      { id: "3.2.2", title: "Design theory", points: [
        P("3.2.2", "Design theory", "Design theory: the ideas and methods designers draw on, and the work of influential designers."),
      ] },
      { id: "3.2.3", title: "How technology and cultural changes can impact on the work of", points: [
        P("3.2.3", "How technology and cultural changes can impact on the work of designers", "How changes in technology and culture affect what designers do and what people want."),
        P("3.2.3.4", "Product life cycle", "The stages a product goes through from raw material to disposal, and how designers can reduce its impact."),
      ] },
      { id: "3.2.4", title: "Design processes", points: [
        P("3.2.4", "Design processes", "The design processes designers follow, from a brief to a finished product."),
      ] },
      { id: "3.2.5", title: "Critical analysis and evaluation", points: [
        P("3.2.5", "Critical analysis and evaluation", "Analysing and evaluating products and designs critically against what they should achieve."),
      ] },
      { id: "3.2.6", title: "Selecting appropriate tools, equipment and processes", points: [
        P("3.2.6", "Selecting appropriate tools, equipment and processes", "Choosing suitable tools, equipment and processes for making a product."),
      ] },
      { id: "3.2.7", title: "Accuracy in design and manufacture", points: [
        P("3.2.7", "Accuracy in design and manufacture", "Why accuracy matters in design and manufacture, and how it is measured and kept."),
      ] },
      { id: "3.2.8", title: "Responsible design", points: [
        P("3.2.8", "Responsible design", "What responsible design means, including the effects of products on people and the environment."),
      ] },
      { id: "3.2.10", title: "National and international standards in product design", points: [
        P("3.2.10", "National and international standards in product design", "The national and international standards products must meet, and why they exist."),
      ] },
    ] },
  ],
};
