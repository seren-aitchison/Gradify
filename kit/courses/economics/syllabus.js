// EconGradify Economics: the planned curriculum, 18 schools. Schools 1 to 14 follow the headings of AQA's A level Economics specification (7136, section 4;
// kit/curriculum/specs/aqa-a-level-economics.json), one lesson per numbered section (schools 1, 2, 7, 9, 11, 12 and 13 add a few lessons of Gradify's own so each school has six); schools 15 to 18 go beyond it. NO LESSON IS WRITTEN YET: lessons
// are written by the external writer through the content engine (docs/CONTENT-ENGINE.md), then published into notes/. Lesson ids
// are permanent (ids.js, written by node scripts/new-course.mjs lock economics): never renumber, delete or reuse one.
import { parseSyllabus } from "../../course/syllabus.js";
import { IDS, RETIRED } from "./ids.js";
export const SYLLABUS = `
1. Economic methodology and the economic problem
> Core ideas
* Economic methodology
* The nature and purpose of economic activity
* Economic resources
> Application and evaluation
* Scarcity, choice and the allocation of resources
* Production possibility diagrams
* Economic systems compared

2. Individual economic decision making
> Core ideas
* Consumer behaviour
* Imperfect information
* Aspects of behavioural economic theory
> Application and evaluation
* Behavioural economics and economic policy
* Consumer surplus and willingness to pay
* Evaluating the rational consumer model

3. Price determination in a competitive market
> Core ideas
* The determinants of the demand for goods and services
* Price, income and cross elasticities of demand
* The determinants of the supply of goods and services
> Application and evaluation
* Price elasticity of supply
* The determination of equilibrium market prices
* The interrelationship between markets

4. Production, costs and revenue
> Core ideas
* Production and productivity
* Specialisation, division of labour and exchange
* The law of diminishing returns and returns to scale
* Costs of production
> Application and evaluation
* Economies and diseconomies of scale
* Marginal, average and total revenue
* Profit
* Technological change

5. Perfect competition, imperfectly competitive markets and monopoly
> Core ideas
* Market structures
* The objectives of firms
* Perfect competition
* Monopolistic competition
* Oligopoly
* Monopoly and monopoly power
> Application and evaluation
* Price discrimination
* The dynamics of competition and competitive market processes
* Contestable and non-contestable markets
* Market structure, static efficiency, dynamic efficiency and resource allocation
* Consumer and producer surplus

6. The labour market
> Core ideas
* The demand for labour, marginal productivity theory
* Influences upon the supply of labour to different markets
* The determination of relative wage rates and levels of employment in perfectly competitive labour markets
* The determination of relative wage rates and levels of employment in imperfectly competitive labour markets
> Application and evaluation
* The Influence of trade unions in determining wages and levels of employment
* The National Minimum Wage
* Discrimination in the labour market

7. The distribution of income and wealth: poverty and inequality
> Core ideas
* The distribution of income and wealth
* The problem of poverty
* Government policies to alleviate poverty and to influence the distribution of income and wealth
> Application and evaluation
* Measuring inequality: Lorenz curves and the Gini coefficient
* Taxes, benefits and redistribution
* Evaluating policies against poverty

8. The market mechanism, market failure and government intervention in markets
> Core ideas
* How markets and prices allocate resources
* The meaning of market failure
* Public goods, private goods and quasi-public goods
* Positive and negative externalities in consumption and production
* Merit and demerit goods
> Application and evaluation
* Market imperfections
* Competition policy
* Public ownership, privatisation, regulation and deregulation of markets
* Government intervention in markets
* Government failure

9. The measurement of macroeconomic performance
> Core ideas
* The objectives of government economic policy
* Macroeconomic indicators
* Uses of index numbers
> Application and evaluation
* Uses of national income data
* Real and nominal GDP
* Comparing living standards between countries

10. How the macroeconomy works: the circular flow of income, aggregate demand/aggregate supply analysis and related concepts
> Core ideas
* The circular flow of income
* Aggregate demand and aggregate supply analysis
* The determinants of aggregate demand
> Application and evaluation
* Aggregate demand and the level of economic activity
* Determinants of short-run aggregate supply
* Determinants of long-run aggregate supply

11. Economic performance
> Core ideas
* Economic growth and the economic cycle
* Employment and unemployment
* Inflation and deflation
> Application and evaluation
* Possible conflicts between macroeconomic policy objectives
* The output gap and the cycle in practice
* The Phillips curve

12. Financial markets and monetary policy
> Core ideas
* The structure of financial markets and financial assets
* Commercial banks and investment banks
* Central banks and monetary policy
> Application and evaluation
* The regulation of the financial system
* Money, credit and the money supply
* The 2008 financial crisis

13. Fiscal policy and supply-side policies
> Core ideas
* Fiscal policy
* Supply-side policies
* The multiplier and crowding out
> Application and evaluation
* Budget deficits and national debt
* Taxation: types and incidence
* Evaluating supply-side policies

14. The international economy
> Core ideas
* Globalisation
* Trade
* The balance of payments
> Application and evaluation
* Exchange rate systems
* Economic growth and development
* Multinational companies and global value chains

15. Quantitative and data skills for economists
> Core ideas
* Index numbers and real versus nominal values
* Reading and drawing economic graphs
* Averages, spread and quantiles in economic data
> Application and evaluation
* Percentage changes, growth rates and elasticities
* Sources of economic data and their limits
* Correlation, causation and economic evidence

16. Behavioural economics
> Core ideas
* Bounded rationality and heuristics
* Biases in decision making
* Nudges and choice architecture
> Application and evaluation
* Social norms and fairness
* Time inconsistency and self-control
* Evaluating behavioural policy

17. Development economics
> Core ideas
* Measuring development
* Poverty traps and growth in poorer countries
* Aid, trade and investment
> Application and evaluation
* Institutions and governance
* Health, education and human capital
* Debt, finance and development policy

18. Economic history and thought
> Core ideas
* Classical economics and the invisible hand
* Marx, Keynes and Hayek
* The Great Depression and its lessons
> Application and evaluation
* Post-war growth and the end of the gold standard
* Inflation and stagflation in the 1970s
* The 2008 financial crisis and its aftermath
`;

export const TRACKS = [
  { name: "Stage 1 · Microeconomics", units: [1,2,3,4,5,6,7,8], from: "#2f7f6f", to: "#22d3ee" },
  { name: "Stage 2 · Macroeconomics", units: [9,10,11,12,13,14], from: "#22d3ee", to: "#6366f1" },
  { name: "Stage 3 · Beyond the specification", units: [15,16,17,18], from: "#6366f1", to: "#f59e0b" },
];

export const PATHS = [
  { id: "alevel", name: "A level core", sub: "Every school that follows the AQA A level specification, in order.", units: [1,2,3,4,5,6,7,8,9,10,11,12,13,14] },
  { id: "micro", name: "Microeconomics", sub: "Choices, markets, firms, labour and market failure.", units: [1,2,3,4,5,6,7,8] },
  { id: "macro", name: "Macroeconomics", sub: "Growth, inflation, jobs, money, policy and the world economy.", units: [9,10,11,12,13,14] },
  { id: "thinking", name: "Thinking like an economist", sub: "Data skills, behaviour, development and the history of ideas.", units: [15,16,17,18] },
];

// one line per school for the overview page
export const BLURBS = {
  1: "What economics is, and how scarcity forces choices.",
  2: "How people decide: rationality, utility and the limits of both.",
  3: "How demand and supply set prices and how markets adjust.",
  4: "What it costs firms to make things, and what they earn from selling them.",
  5: "How competition and monopoly power change prices, output and efficiency.",
  6: "How wages and employment are set, and why labour markets differ.",
  7: "Who gets what: income, wealth, poverty and inequality.",
  8: "When markets fail, and what governments can and cannot do about it.",
  9: "How economists measure a whole economy.",
  10: "The circular flow, aggregate demand and supply, and how the macroeconomy fits together.",
  11: "Growth, inflation, unemployment, the balance of payments and what drives them.",
  12: "Banks, financial markets and how central banks use interest rates.",
  13: "Government spending, taxes and policies that shape what an economy can produce.",
  14: "Trade, exchange rates, globalisation and the world economy.",
  15: "The numbers and graphs economists use, and how to read them critically.",
  16: "What psychology adds to how people really choose.",
  17: "Why some countries stay poor and what might change that.",
  18: "How economic ideas and events shaped each other.",
};

export const UNITS = parseSyllabus(SYLLABUS, IDS, RETIRED);
