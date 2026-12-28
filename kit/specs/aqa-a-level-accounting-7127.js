// AQA A level Accounting (7127), mapped onto Gradify's Finance lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the section numbers and titles are the specification's own headings (facts), taken from the statement
// index kit/curriculum/specs/aqa-a-level-accounting.json (version 1.1): 18 sections, each a point. The index has no sub-sections, so
// the four topics ("foundations", "records", "management", "further") are Gradify's own grouping, in AQA's order, and their ids are
// not the board's. The headings do not say which sections are AS and which A level only, so nothing is flagged. The index cuts five
// headings short (3.1, 3.5, 3.14, 3.17 and 3.18), so those points carry Gradify's own titles until someone checks the headings
// against AQA's document. Gradify has no separate Accounting course: these points map onto the Finance course.
// The one-line description of each point is Gradify's own short summary written from the heading (wording: "paraphrased"), not
// AQA's wording, and has not been checked against AQA's published specification: set `verified` only once someone has checked
// every point against the current version.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's published subject-content pages, and each summary's distinctive terms looked up in them; claims the pages don't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-a-level-accounting-7127.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-a-level-accounting-7127",
  framework: "aqa-a-level-accounting",
  system: "uk-eng", qualification: "a-level", board: "AQA", subject: "Accounting", code: "7127",
  title: "AQA A level Accounting (7127)",
  course: "finance",
  url: "https://www.aqa.org.uk/subjects/accounting/as-and-a-level/accounting-7127/specification",
  version: "Version 1.1",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.1" },
  flags: {},
  options: [],
  topics: [
    { id: "foundations", title: "The accountant and the business", groups: [
      { id: "3.1", title: "The role of the accountant", points: [
        P("3.1", "The role of the accountant", "What accountants do for a business and its stakeholders, and the purpose of accounting information."),
      ] },
      { id: "3.2", title: "Types of business organisation", points: [
        P("3.2", "Types of business organisation", "The types of business organisation, such as sole traders, partnerships and limited companies, and how their accounts differ."),
      ] },
    ] },
    { id: "records", title: "Records, concepts and statements", groups: [
      { id: "3.3", title: "The double entry model", points: [
        P("3.3", "The double entry model", "Double entry bookkeeping: ledgers, the trial balance, books of prime entry and adjustments for the accounts."),
      ] },
      { id: "3.4", title: "Verification of accounting records", points: [
        P("3.4", "Verification of accounting records", "Checking accounting records: control accounts, reconciliations, the suspense account and correcting errors."),
      ] },
      { id: "3.5", title: "Accounting concepts", points: [
        P("3.5", "Accounting concepts", "The concepts behind accounts, such as accruals, prudence, consistency and the going concern, and how they shape the figures."),
      ] },
      { id: "3.6", title: "Preparation of financial statements of sole traders", points: [
        P("3.6", "Preparation of financial statements of sole traders", "Prepare the income statement and statement of financial position of a sole trader, with year-end adjustments."),
      ] },
      { id: "3.7", title: "Limited company accounts", points: [
        P("3.7", "Limited company accounts", "Prepare the financial statements of a limited company, including share capital, reserves and dividends."),
      ] },
      { id: "3.8", title: "Analysis and evaluation of financial information", points: [
        P("3.8", "Analysis and evaluation of financial information", "Analyse and judge financial information using ratios and other measures, and say what they show and miss."),
      ] },
    ] },
    { id: "management", title: "Management accounting", groups: [
      { id: "3.9", title: "Budgeting", points: [
        P("3.9", "Budgeting", "Plan with budgets: how they are prepared, used for control and compared with actual results."),
      ] },
      { id: "3.10", title: "Marginal costing", points: [
        P("3.10", "Marginal costing", "Marginal costing: contribution, break-even and using them in short-term decisions."),
      ] },
      { id: "3.11", title: "Standard costing and variance analysis", points: [
        P("3.11", "Standard costing and variance analysis", "Standard costing: set standards and work out and interpret variances against them."),
      ] },
      { id: "3.12", title: "Absorption and activity based costing", points: [
        P("3.12", "Absorption and activity based costing", "Absorption costing and activity based costing: how overheads are shared out and their effect on cost and price."),
      ] },
      { id: "3.13", title: "Capital investment appraisal", points: [
        P("3.13", "Capital investment appraisal", "Appraise capital investments using payback, accounting rate of return and discounted cash flow methods."),
      ] },
    ] },
    { id: "further", title: "Further accounts, analysis and ethics", groups: [
      { id: "3.14", title: "Accounting for organisations with incomplete records", points: [
        P("3.14", "Accounting for organisations with incomplete records", "Prepare accounts for organisations such as clubs that do not keep full double-entry records, and from incomplete records."),
      ] },
      { id: "3.15", title: "Partnership accounts", points: [
        P("3.15", "Partnership accounts", "Partnership accounts: the partnership agreement, appropriation of profit, changes in partners and dissolution."),
      ] },
      { id: "3.16", title: "Accounting for limited companies", points: [
        P("3.16", "Accounting for limited companies", "Further company accounts: share issues, redemption, reserves and the statement of cash flows."),
      ] },
      { id: "3.17", title: "Interpretation, analysis and communication of accounting information", points: [
        P("3.17", "Interpretation, analysis and communication of accounting information", "Interpret, analyse and communicate financial information to users, including by ratios and reports."),
      ] },
      { id: "3.18", title: "The impact of ethical considerations", points: [
        P("3.18", "The impact of ethical considerations", "The ethical considerations accountants and businesses face, and how they affect accounting decisions."),
      ] },
    ] },
  ],
};
