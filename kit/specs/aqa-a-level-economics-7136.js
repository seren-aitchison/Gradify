// AQA A level Economics (7136), mapped onto Gradify's Economics lessons for Specification Mastery
// (kit/learning/spec-mastery.js, docs/SPEC-MASTERY.md).
//
// Structure and headings: the topic, group and point numbers and titles are the specification's own headings (facts), taken from
// the statement index kit/curriculum/specs/aqa-a-level-economics.json (version 1.3): two topics (4.1 and 4.2), fourteen groups and
// 79 points. The one-line description of each point is Gradify's own short summary written from the heading
// (wording: "paraphrased"), not AQA's wording, and has not been checked against AQA's published specification: set `verified`
// only once someone has checked every point against the current version.
// Gradify has not written any Economics lesson yet (lessons come from the external writer, docs/CONTENT-ENGINE.md), so every
// point is reported as "not yet covered by Gradify" until lessons are written and mapped.
// Nothing is flagged as A-level only and no AS option is offered: the headings do not say.
// Which lessons teach a point comes only from the mapping store, through the generated LINKS (scripts/curriculum/spec-view.mjs).
// Wording check (27 Dec 2026, AI-assisted, not a person's verification): section numbers and headings compared with AQA's specification PDF (Version 1.3, read locally from data/curriculum/sources, never committed), and each summary's distinctive terms looked up in it; claims the PDF doesn't make were reworded. Not a sentence-by-sentence reading. Verified 28 Dec 2026 by Seren Aitchison (owner).
import { LINKS } from "./aqa-a-level-economics-7136.links.js";
const P = (id, title, text) => {
  const L = LINKS[id] || { lessons: [], partial: [], evidence: null, state: "unchecked", statements: null };
  return { id, title, text, lessons: L.lessons, partial: L.partial, evidence: L.evidence, state: L.state, statements: L.statements, proposed: { lessons: [], partial: [] }, flags: [] };
};

export default {
  id: "aqa-a-level-economics-7136",
  framework: "aqa-a-level-economics",
  system: "uk-eng", qualification: "a-level", board: "AQA", subject: "Economics", code: "7136",
  title: "AQA A level Economics (7136)",
  course: "economics",
  url: "https://www.aqa.org.uk/subjects/economics/as-and-a-level/economics-7136/specification",
  version: "Version 1.3, 29 June 2022",
  wording: "paraphrased",
  verified: { date: "2026-12-28", by: "Seren Aitchison", version: "Version 1.3, 29 June 2022" },
  flags: {},
  options: [],
  topics: [
    { id: "4.1", title: "Individuals, firms, markets and market failure", groups: [
      { id: "4.1.1", title: "Economic methodology and the economic problem", points: [
        P("4.1.1.1", "Economic methodology", "Economics as a social science, how its methodology differs from other sciences, positive and normative statements, and how value judgements influence decisions and policy."),
        P("4.1.1.2", "The nature and purpose of economic activity", "Why economic activity exists: producing goods and services to satisfy wants, and the questions every economy must answer."),
        P("4.1.1.3", "Economic resources", "The classification of economic resources into land, labour, capital and enterprise (the factors of production), and the environment as a scarce resource."),
        P("4.1.1.4", "Scarcity, choice and the allocation of resources", "Why scarcity forces choice, and how opportunity cost and different systems allocate resources."),
        P("4.1.1.5", "Production possibility diagrams", "Use production possibility diagrams to show scarcity, opportunity cost, growth and efficiency."),
      ] },
      { id: "4.1.2", title: "Individual economic decision making", points: [
        P("4.1.2.1", "Consumer behaviour", "How consumers are assumed to behave, including rational choice, utility and diminishing marginal utility."),
        P("4.1.2.2", "Imperfect information", "How asymmetric or incomplete information affects decisions and market outcomes."),
        P("4.1.2.3", "Aspects of behavioural economic theory", "Where real behaviour departs from rational choice: bounded rationality and self-control, biases such as rules of thumb, anchoring, availability and social norms, and altruism and fairness."),
        P("4.1.2.4", "Behavioural economics and economic policy", "How behavioural insights such as nudges and choice architecture feed into policy."),
      ] },
      { id: "4.1.3", title: "Price determination in a competitive market", points: [
        P("4.1.3.1", "The determinants of the demand for goods and services", "The factors that shift demand, and the difference between movements along and shifts of a demand curve."),
        P("4.1.3.2", "Price, income and cross elasticities of demand", "Measure and interpret price, income and cross elasticities of demand and what determines them."),
        P("4.1.3.3", "The determinants of the supply of goods and services", "The factors that shift supply, and the difference between movements along and shifts of a supply curve."),
        P("4.1.3.4", "Price elasticity of supply", "Measure and interpret price elasticity of supply and what determines it."),
        P("4.1.3.5", "The determination of equilibrium market prices", "How price is set where demand meets supply, and how shocks move the equilibrium."),
        P("4.1.3.6", "The interrelationship between markets", "How markets link through joint, composite, competitive and derived demand and supply."),
      ] },
      { id: "4.1.4", title: "Production, costs and revenue", points: [
        P("4.1.4.1", "Production and productivity", "The meaning and measurement of production and productivity and what drives them."),
        P("4.1.4.2", "Specialisation, division of labour and exchange", "Why specialisation and division of labour raise output and how exchange and money make it work."),
        P("4.1.4.3", "The law of diminishing returns and returns to scale", "Diminishing returns in the short run and returns to scale in the long run."),
        P("4.1.4.4", "Costs of production", "Fixed, variable, total, average and marginal costs and the shape of cost curves."),
        P("4.1.4.5", "Economies and diseconomies of scale", "Why average costs fall then rise as a firm grows: internal and external economies and diseconomies."),
        P("4.1.4.6", "Marginal, average and total revenue", "Calculate and relate total, average and marginal revenue, including with price elasticity."),
        P("4.1.4.7", "Profit", "Types of profit, how it is calculated, and the role it plays for firms."),
        P("4.1.4.8", "Technological change", "How technology changes costs, productivity, market structure and consumers."),
      ] },
      { id: "4.1.5", title: "Perfect competition, imperfectly competitive markets and monopoly", points: [
        P("4.1.5.1", "Market structures", "How market structures are classified, from perfect competition to monopoly."),
        P("4.1.5.2", "The objectives of firms", "What firms may aim for besides profit maximising, such as revenue, sales, growth and satisficing."),
        P("4.1.5.3", "Perfect competition", "The assumptions of perfect competition and its short- and long-run equilibrium."),
        P("4.1.5.4", "Monopolistic competition", "The features and equilibrium of monopolistic competition."),
        P("4.1.5.5", "Oligopoly", "Oligopoly: interdependence, collusion, game theory and kinked demand."),
        P("4.1.5.6", "Monopoly and monopoly power", "Monopoly and sources of monopoly power, and the costs and benefits of each."),
        P("4.1.5.7", "Price discrimination", "When and how firms charge different prices to different customers, and the effects."),
        P("4.1.5.8", "The dynamics of competition and competitive market processes", "How competition changes over time, including entry, innovation and the role of the competitive process."),
        P("4.1.5.9", "Contestable and non-contestable markets", "Contestable markets, entry and exit barriers, sunk costs and hit-and-run competition."),
        P("4.1.5.10", "Market structure, static efficiency, dynamic efficiency and resource allocation", "Compare market structures on allocative, productive, dynamic and X-efficiency and resource allocation."),
        P("4.1.5.11", "Consumer and producer surplus", "Consumer and producer surplus and how they change with prices, structures and policy."),
      ] },
      { id: "4.1.6", title: "The labour market", points: [
        P("4.1.6.1", "The demand for labour, marginal productivity theory", "Why firms demand labour as a derived demand, and marginal revenue product."),
        P("4.1.6.2", "Influences upon the supply of labour to different markets", "What affects how much labour people supply to different occupations and markets."),
        P("4.1.6.3", "The determination of relative wage rates and levels of employment in perfectly competitive labour markets", "Wages and employment where labour markets are perfectly competitive."),
        P("4.1.6.4", "The determination of relative wage rates and levels of employment in imperfectly competitive labour markets", "Wages and employment where firms or workers have market power, including monopsony."),
        P("4.1.6.5", "The Influence of trade unions in determining wages and levels of employment", "How trade unions can influence wages and employment and the arguments about their effects."),
        P("4.1.6.6", "The National Minimum Wage", "The purpose and effects of a national minimum wage."),
        P("4.1.6.7", "Discrimination in the labour market", "How and why labour markets treat groups differently and what the economic effects are."),
      ] },
      { id: "4.1.7", title: "The distribution of income and wealth: poverty and inequality", points: [
        P("4.1.7.1", "The distribution of income and wealth", "How income and wealth are distributed and how inequality is measured, such as with Lorenz curves and the Gini coefficient."),
        P("4.1.7.2", "The problem of poverty", "Absolute and relative poverty, their causes and their effects."),
        P("4.1.7.3", "Government policies to alleviate poverty and to influence the distribution of income and wealth", "The policies used to reduce poverty and inequality, and their strengths and weaknesses."),
      ] },
      { id: "4.1.8", title: "The market mechanism, market failure and government intervention in markets", points: [
        P("4.1.8.1", "How markets and prices allocate resources", "How price signals and the market mechanism allocate resources."),
        P("4.1.8.2", "The meaning of market failure", "What market failure means and when markets fail to allocate resources efficiently."),
        P("4.1.8.3", "Public goods, private goods and quasi-public goods", "Public, private and quasi-public goods, and the free-rider problem."),
        P("4.1.8.4", "Positive and negative externalities in consumption and production", "External costs and benefits of consumption and production and their effect on efficiency."),
        P("4.1.8.5", "Merit and demerit goods", "Merit and demerit goods and why markets may under- or over-provide them."),
        P("4.1.8.6", "Market imperfections", "Other market imperfections, including information gaps, immobility and monopoly power."),
        P("4.1.8.7", "Competition policy", "How governments promote competition and control market power."),
        P("4.1.8.8", "Public ownership, privatisation, regulation and deregulation of markets", "Public ownership, privatisation, regulation and deregulation and their effects."),
        P("4.1.8.9", "Government intervention in markets", "Taxes, subsidies, price controls, quotas, pollution permits and other interventions."),
        P("4.1.8.10", "Government failure", "How government intervention can itself cause inefficient or unfair outcomes."),
      ] },
    ] },
    { id: "4.2", title: "The national and international economy", groups: [
      { id: "4.2.1", title: "The measurement of macroeconomic performance", points: [
        P("4.2.1.1", "The objectives of government economic policy", "The main aims of government economic policy, such as growth, low inflation, low unemployment and a sound balance of payments."),
        P("4.2.1.2", "Macroeconomic indicators", "The indicators used to judge macroeconomic performance and what each shows."),
        P("4.2.1.3", "Uses of index numbers", "How index numbers, price indices and real and nominal values are used and read."),
        P("4.2.1.4", "Uses of national income data", "What national income data (GDP, GNI) shows, and its limits for comparing living standards."),
      ] },
      { id: "4.2.2", title: "How the macroeconomy works: the circular flow of income, aggregate demand/aggregate supply analysis and related concepts", points: [
        P("4.2.2.1", "The circular flow of income", "The flow of income, injections and withdrawals between households, firms, government and the rest of the world."),
        P("4.2.2.2", "Aggregate demand and aggregate supply analysis", "The aggregate demand and aggregate supply model and how its curves are drawn."),
        P("4.2.2.3", "The determinants of aggregate demand", "The components and determinants of aggregate demand, and the multiplier effect."),
        P("4.2.2.4", "Aggregate demand and the level of economic activity", "How aggregate demand relates to output, employment, the output gap and the price level."),
        P("4.2.2.5", "Determinants of short-run aggregate supply", "What shifts short-run aggregate supply, including costs and the exchange rate."),
        P("4.2.2.6", "Determinants of long-run aggregate supply", "What shifts long-run aggregate supply and different views of its shape."),
      ] },
      { id: "4.2.3", title: "Economic performance", points: [
        P("4.2.3.1", "Economic growth and the economic cycle", "What drives growth and the economic cycle, and the effects of each stage on the economy."),
        P("4.2.3.2", "Employment and unemployment", "The types and causes of unemployment, how it is measured and its costs."),
        P("4.2.3.3", "Inflation and deflation", "Measuring inflation and deflation, their causes and their effects."),
        P("4.2.3.4", "Possible conflicts between macroeconomic policy objectives", "Why meeting one policy aim can make meeting another harder, such as growth against inflation or the balance of payments."),
      ] },
      { id: "4.2.4", title: "Financial markets and monetary policy", points: [
        P("4.2.4.1", "The structure of financial markets and financial assets", "The role of financial markets and the main financial assets and their roles."),
        P("4.2.4.2", "Commercial banks and investment banks", "What commercial and investment banks do, and the risks and the case for separating them."),
        P("4.2.4.3", "Central banks and monetary policy", "How central banks conduct monetary policy, and the tools and limits of interest rates, quantitative easing and others."),
        P("4.2.4.4", "The regulation of the financial system", "How and why the financial system is regulated and the problems regulation faces."),
      ] },
      { id: "4.2.5", title: "Fiscal policy and supply-side policies", points: [
        P("4.2.5.1", "Fiscal policy", "Government spending, taxation and borrowing as tools of fiscal policy and their effects."),
        P("4.2.5.2", "Supply-side policies", "Policies that aim to raise long-run supply capacity, and their strengths and weaknesses."),
      ] },
      { id: "4.2.6", title: "The international economy", points: [
        P("4.2.6.1", "Globalisation", "What globalisation is, what drives it and its costs and benefits."),
        P("4.2.6.2", "Trade", "Comparative advantage, the case for and against free trade, protectionism and trading blocs."),
        P("4.2.6.3", "The balance of payments", "The parts of the balance of payments and the causes and effects of imbalances."),
        P("4.2.6.4", "Exchange rate systems", "Floating, fixed and managed exchange rates, what moves them and how they affect the economy."),
        P("4.2.6.5", "Economic growth and development", "Measures of growth and development, and the barriers to and strategies for development."),
      ] },
    ] },
  ],
};
