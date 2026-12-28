// AQA GCSE Business (8132), mapped onto Gradify's Business lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-gcse-business.json (version 1.0): six topics (3.1 to 3.6) and 29 points, one per numbered
// section beneath them. The index cuts the heading of 3.5.4 short (it ends "price, product, promot"), so that point carries
// Gradify's own title "The elements of the marketing mix" until someone checks the heading against AQA's document.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version.
// Nothing is flagged and no option is offered: the headings do not say.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-gcse-business-8132.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-gcse-business-8132",
  framework: "aqa-gcse-business",
  system: "uk-eng", qualification: "gcse", board: "AQA", subject: "Business", code: "8132",
  title: "AQA GCSE Business (8132)",
  course: "business",
  url: "https://www.aqa.org.uk/subjects/business/gcse/business-8132/specification",
  version: "Version 1.0",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.0" },
  flags: {},
  options: [],
  topics: [
    { id: "3.1", title: "Business in the real world", groups: [
      { id: "3.1.1", title: "The purpose and nature of businesses", points: [
        P("3.1.1", "The purpose and nature of businesses", "Why businesses exist, the needs they meet, the types of business and how they add value."),
      ] },
      { id: "3.1.2", title: "Business ownership", points: [
        P("3.1.2", "Business ownership", "The main forms of business ownership, such as sole traders, partnerships, private and public limited companies, and their advantages and drawbacks."),
      ] },
      { id: "3.1.3", title: "Setting business aims and objectives", points: [
        P("3.1.3", "Setting business aims and objectives", "The aims and objectives a business sets, such as survival, profit, growth and social aims, and why they change."),
      ] },
      { id: "3.1.4", title: "Stakeholders", points: [
        P("3.1.4", "Stakeholders", "Who has an interest in a business, such as owners, employees, customers and the community, and how their aims can conflict."),
      ] },
      { id: "3.1.5", title: "Business location", points: [
        P("3.1.5", "Business location", "What affects where a business sets up, including costs, customers, suppliers, the labour force and the internet."),
      ] },
      { id: "3.1.6", title: "Business planning", points: [
        P("3.1.6", "Business planning", "Why a business plan matters, what goes into it and how it helps with finance and decisions."),
      ] },
      { id: "3.1.7", title: "Expanding a business", points: [
        P("3.1.7", "Expanding a business", "How and why a business grows, internally and externally, and the problems that growth can bring."),
      ] },
    ] },
    { id: "3.2", title: "Influences on business", groups: [
      { id: "3.2.1", title: "Technology", points: [
        P("3.2.1", "Technology", "How new technology changes what businesses sell, how they operate and how they reach customers."),
      ] },
      { id: "3.2.2", title: "Ethical and environmental considerations", points: [
        P("3.2.2", "Ethical and environmental considerations", "How ethical issues and the environment affect business decisions, costs and reputation."),
      ] },
      { id: "3.2.3", title: "The economic climate on businesses", points: [
        P("3.2.3", "The economic climate on businesses", "How changes in the economy, such as in interest rates, exchange rates, taxes and consumer income, affect businesses."),
      ] },
      { id: "3.2.4", title: "Globalisation", points: [
        P("3.2.4", "Globalisation", "How the spread of trade and business across borders brings opportunities and threats."),
      ] },
      { id: "3.2.5", title: "Legislation", points: [
        P("3.2.5", "Legislation", "The laws that businesses must follow, such as on consumers, employment and competition, and their effects."),
      ] },
      { id: "3.2.6", title: "Competitive environment", points: [
        P("3.2.6", "Competitive environment", "How competitors, and the strength of competition in a market, shape what a business does."),
      ] },
    ] },
    { id: "3.3", title: "Business operations", groups: [
      { id: "3.3.1", title: "Production processes", points: [
        P("3.3.1", "Production processes", "How goods and services are produced, including job, batch and flow production, and the role of technology."),
      ] },
      { id: "3.3.2", title: "The role of procurement", points: [
        P("3.3.2", "The role of procurement", "How businesses choose and manage suppliers, stock and the supply chain."),
      ] },
      { id: "3.3.3", title: "The concept of quality", points: [
        P("3.3.3", "The concept of quality", "What quality means in goods and services, how it is managed and why it matters."),
      ] },
      { id: "3.3.4", title: "Good customer services", points: [
        P("3.3.4", "Good customer services", "What good customer service is, how it is provided and how it helps a business."),
      ] },
    ] },
    { id: "3.4", title: "Human resources", groups: [
      { id: "3.4.1", title: "Organisational structures", points: [
        P("3.4.1", "Organisational structures", "The ways a business can be organised, such as hierarchies and flat structures, and how they affect communication."),
      ] },
      { id: "3.4.2", title: "Recruitment and selection of employees", points: [
        P("3.4.2", "Recruitment and selection of employees", "How businesses find, choose and take on employees, and the different types of employment."),
      ] },
      { id: "3.4.3", title: "Motivating employees", points: [
        P("3.4.3", "Motivating employees", "What motivates people at work, and the financial and non-financial methods businesses use."),
      ] },
      { id: "3.4.4", title: "Training", points: [
        P("3.4.4", "Training", "Why and how businesses train and develop their employees."),
      ] },
    ] },
    { id: "3.5", title: "Marketing", groups: [
      { id: "3.5.1", title: "Identifying and understanding customers", points: [
        P("3.5.1", "Identifying and understanding customers", "How businesses find out what customers need and want, and why this matters."),
      ] },
      { id: "3.5.2", title: "Segmentation", points: [
        P("3.5.2", "Segmentation", "How markets are divided into groups of customers and how businesses use this."),
      ] },
      { id: "3.5.3", title: "The purpose and methods of market research", points: [
        P("3.5.3", "The purpose and methods of market research", "Why and how businesses research their markets, and the uses and limits of the data they collect."),
      ] },
      { id: "3.5.4", title: "The elements of the marketing mix", points: [
        P("3.5.4", "The elements of the marketing mix", "The marketing mix of price, product, promotion and place, and how the elements work together."),
      ] },
    ] },
    { id: "3.6", title: "Finance", groups: [
      { id: "3.6.1", title: "Sources of finance", points: [
        P("3.6.1", "Sources of finance", "The sources of finance open to a business, for the short and long term, and which suit which purpose."),
      ] },
      { id: "3.6.2", title: "Cash flow", points: [
        P("3.6.2", "Cash flow", "What cash flow is, how to read and forecast it, and why cash matters to survival."),
      ] },
      { id: "3.6.3", title: "Financial terms and calculations", points: [
        P("3.6.3", "Financial terms and calculations", "Key financial terms and calculations, such as revenue, costs, profit, break-even and margins."),
      ] },
      { id: "3.6.4", title: "Analysing the financial performance of a business", points: [
        P("3.6.4", "Analysing the financial performance of a business", "How to judge a business's financial performance using profit and other measures, and what their limits are."),
      ] },
    ] },
  ],
};
