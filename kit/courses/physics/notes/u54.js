// Unit 54: Research and Professional Physics Skills. Format: kit/course/notes.js
export default `
## Reading and evaluating scientific papers
S: Reading research papers efficiently and critically is a core professional skill. Knowing how papers are structured, where to look first and which questions to ask lets you extract key results and judge whether the evidence supports the claims.
LV: Year 3 · Evaluation
O: Describe the structure of a research paper
O: Apply a reading strategy in passes: title, abstract, figures and conclusions first, then results, then methods
O: Evaluate whether a paper's claims are supported, considering significance, systematics and reproducibility
PRE: Peer review and research critique
H: Structure of a paper
- **Title and abstract**: main claim and result.
- **Introduction**: context, gap, contribution.
- **Methods**: theory, experimental setup, simulations, analysis.
- **Results**: data, figures, tables, uncertainties.
- **Discussion and conclusions**: interpretation, limitations, outlook.
- **References and supplementary material**.
H: Reading strategy (three passes)
- **Pass 1** (5–10 min): title, abstract, figures, conclusions. Is it relevant?
- **Pass 2**: introduction and results in more detail; note key equations and figures.
- **Pass 3**: methods in depth; try to reproduce key steps or derivations.
- Take notes: claim, method, evidence, limitations, questions.
H: Evaluating critically
P: Are claims supported by data and uncertainties? Are systematics addressed? Are alternative explanations considered? Is the statistical significance appropriate? Do figures show error bars and clear axes? Is the work reproducible (data, code available)? How does it compare with previous work? Check citations, preprint vs published status, and whether results have been independently confirmed.
E: Significance ≈ (measured − expected)/uncertainty :: quick check of a claim
X: A paper reports a 2.5σ deviation from the Standard Model as "evidence for new physics". Your assessment?
> 2.5σ (p ≈ 0.006) is below the 3σ "evidence" and 5σ "discovery" conventions; look for look-elsewhere effects and systematic uncertainties
X: Which parts would you read first to decide relevance?
> Title, abstract, key figures and conclusions
K: Read papers in passes, extract claims and evidence, and evaluate critically for significance, systematics and reproducibility.
!: A published paper isn't automatically correct; independent confirmation matters.
T: Three passes | A reading strategy: skim for relevance, read results in more detail, then study methods in depth.
T: Reproducible | Describes work that others can check and repeat, for example because data and code are available.
SUM: Read papers in passes and extract claims and evidence.
SUM: Evaluate papers critically for significance, systematics and reproducibility.
SUM: A published paper isn't automatically correct; independent confirmation matters.
EV: established | Read papers in passes, extract claims and evidence, and evaluate critically
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
Q: What is the three-pass approach to reading papers? | Skim for relevance, read for understanding of results, then study methods in depth.
Q: What should you check in a paper's figures? | Axes, units, error bars, sample sizes and whether they support the claims.
M1#physics-u54-01-q1: The abstract contains: | A summary of the problem, method and main result | Full derivations of every equation used | Raw data tables from the experiments | A list of references only | Brief overview.
M2#physics-u54-01-q2: A key sign of reproducibility is: | Available data and code | A large number of authors | A long paper | A famous journal | Others can check.

## Literature searches and systematic reviews
S: A literature search finds what is already known before starting research, avoiding duplication and building on others' work. Systematic reviews go further, using explicit methods to find, assess and synthesise all relevant studies on a question.
LV: Year 3 · Application
O: Use databases, Boolean operators and citation chaining to search the literature
O: Outline the steps of a systematic review
O: Calculate a weighted mean and its uncertainty from two measurements
PRE: Reading and evaluating scientific papers
H: Searching effectively
- Databases: arXiv, INSPIRE-HEP (particle physics), NASA ADS (astrophysics), Web of Science, Scopus, Google Scholar.
- Keywords, synonyms and Boolean operators (AND, OR, NOT), quotes for phrases.
- Citation chaining: backward (references) and forward (who cites it).
- Review articles and textbooks for overviews.
- Reference managers (Zotero, Mendeley, BibTeX) to organise sources.
H: Systematic reviews
- Define a precise question and inclusion criteria in advance.
- Search comprehensively and document the search strategy.
- Screen results by title, abstract, then full text (PRISMA flow diagram).
- Assess quality and extract data consistently.
- Synthesise: narrative, or meta-analysis combining results statistically.
E: x̄_{w} = Σ(x_{i}/σ_{i}^{2})/Σ(1/σ_{i}^{2}), σ_{w} = (Σ1/σ_{i}^{2})^{−1/2} :: weighted mean in meta-analysis
H: In physics
P: The Particle Data Group (PDG) review combines measurements of particle properties with weighted averages and scale factors for inconsistent data. CODATA combines measurements to recommend fundamental constants. Watch for publication bias and tensions (e.g. the Hubble tension between early- and late-universe measurements, or the proton radius puzzle).
X: Combine two measurements: 10.0 ± 0.2 and 10.6 ± 0.4.
> Weights 25 and 6.25; mean = (250 + 66.25)/31.25 ≈ 10.12
> σ = 1/√31.25 ≈ 0.18
X: How would you search for recent work on perovskite solar cell stability?
> Search Web of Science or Google Scholar for "perovskite" AND "solar cell" AND (stability OR degradation), filter recent years, read recent reviews, chain citations
K: Search systematically with databases, keywords and citation chaining; systematic reviews and meta-analyses combine evidence transparently.
!: Searching only one database or recent papers can miss key work; document your search so others can repeat it.
T: Citation chaining | Following references backward and citing papers forward from a key article.
T: Systematic reviews | Reviews that use explicit methods to find, assess and synthesise all relevant studies on a question.
T: Meta-analysis | Combining results of studies statistically, for example with a weighted mean.
SUM: Search systematically with databases, keywords and citation chaining.
SUM: Systematic reviews and meta-analyses combine evidence transparently.
SUM: Document your search so others can repeat it, because searching only one database can miss key work.
EV: established | Systematic reviews and meta-analyses combine evidence transparently
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: What is citation chaining? | Following references backward and citing papers forward from a key article.
Q: What does the PDG do? | Reviews and combines measurements of particle properties into recommended values.
M1#physics-u54-02-q1: INSPIRE-HEP is a database for: | High-energy physics | Molecular biology | Organic chemistry | Economics | Particle physics literature.
M2#physics-u54-02-q2: A weighted mean gives more weight to: | Measurements with smaller uncertainties | Measurements with larger values | Older, established results | Measurements chosen at random | 1/σ^{2}.

## Formulating research questions
S: A good research question is specific, answerable, significant and feasible. Formulating it well focuses a project, guides methods and makes results meaningful, and it's often the hardest and most creative part of research.
LV: Year 3 · Foundation
O: Identify the qualities of a good research question: specific, answerable, significant, feasible and original
O: Show how to narrow a broad topic into a specific research question
O: Distinguish descriptive, explanatory, predictive and methodological questions
PRE: Literature searches and systematic reviews
H: Qualities of a good question
- **Specific**: clearly defined scope and variables.
- **Answerable**: testable with available methods and data.
- **Significant**: fills a gap, resolves a tension or enables applications.
- **Feasible**: within time, budget and skills.
- **Original**: not already answered (check literature).
H: From topic to question
- Start broad: "superconductivity in nickelates".
- Identify gaps or tensions: "Why is T_{c} lower in films than predicted?"
- Narrow: "How does strain in thin films affect T_{c} in infinite-layer nickelates?"
- Formulate hypotheses and predictions.
E: Hypothesis → prediction → test :: research logic
H: Types of questions
P: Descriptive ("What is the lifetime of the muon?"), explanatory ("Why do cuprates superconduct?"), predictive ("Will this material be a topological insulator?"), and methodological ("Can we measure g − 2 more precisely?"). Questions evolve as research proceeds; refining them is normal. Discuss with supervisors and peers to test clarity and value.
X: Improve the question "Study black holes."
> "Can the spin of stellar-mass black holes in X-ray binaries be constrained to ±0.05 using reflection spectroscopy with XRISM data?"
X: Why is feasibility important?
> An excellent question that can't be answered with available tools or time leads to unfinished projects
K: Good research questions are specific, answerable, significant, feasible and original; refine them through literature and discussion.
!: Questions that are too broad lead to unfocused projects; too narrow ones may lack significance.
T: Hypothesis | A testable proposed explanation that makes predictions.
T: Feasible | Describes a question that can be answered within time, budget and skills.
SUM: Good research questions are specific, answerable, significant, feasible and original.
SUM: Refine questions through literature and discussion with supervisors and peers.
SUM: Questions that are too broad lead to unfocused projects, while too narrow ones may lack significance.
EV: established | Good research questions are specific, answerable, significant, feasible and original
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
SRC: Pólya G., How to Solve It, 2nd edition, Princeton University Press | secondary | 1957
Q: What makes a research question answerable? | It can be tested with available methods, data and resources.
Q: What is a hypothesis? | A testable proposed explanation that makes predictions.
M1#physics-u54-03-q1: "Why do cuprates superconduct?" is a: | Explanatory question | Descriptive question | Methodological question | Trivial question | Seeks mechanism.
M2#physics-u54-03-q2: Checking literature before starting ensures: | Originality | Speed | Funding | Publication | Not already answered.

## Developing theoretical models
S: Theoretical models explain observations and make predictions using physical principles and mathematics. Developing one involves choosing assumptions, building equations, solving them and testing against data, often iterating many times.
LV: Year 3 · Application
O: Outline the steps of developing a theoretical model, from observations to testing against data
O: Distinguish first-principles, phenomenological, effective, toy and computational models
O: Model a laser's threshold with a toy rate equation
PRE: Formulating research questions
PRE: Model dependence and idealisation
H: Steps
- Identify the phenomenon and key observations to explain.
- Choose relevant physics and degrees of freedom; decide what to neglect.
- Formulate equations (Lagrangian, Hamiltonian, field equations, rate equations).
- Solve analytically, perturbatively or numerically.
- Derive predictions, including new testable ones.
- Compare with data; refine or reject.
H: Types of models
- **First-principles**: derived from fundamental theory (ab initio).
- **Phenomenological**: capture behaviour with fitted parameters.
- **Effective theories**: valid at specific scales.
- **Toy models**: minimal systems capturing essential physics (Ising model).
- **Computational models**: simulations.
E: Predictions = f(parameters, assumptions) :: models link assumptions to observables
H: Good practice
P: Keep models as simple as possible but not simpler. Check limits, dimensions, symmetries and conservation laws. Identify which parameters matter (sensitivity). Make falsifiable predictions. Document assumptions and validity range. Collaborate with experimentalists early so predictions are testable.
X: Build a toy model of a laser's threshold.
> Rate equation for photons: dn/dt = (G − L)n + spontaneous term; threshold when gain G equals loss L
> Predicts output rising linearly above threshold
X: When should you use a phenomenological model?
> When fundamental theory is too complex but data show regular behaviour, e.g. empirical scaling laws for tokamak confinement
K: Models connect assumptions to predictions; develop them iteratively, test against data and state their validity.
!: Too many free parameters can fit anything; a good model predicts beyond the data it was tuned on.
T: Toy model | A deliberately simplified model capturing essential physics, such as the Ising model.
T: Phenomenological | Describes models that capture behaviour with fitted parameters.
T: Free parameters | Adjustable fitted quantities in a model; too many can fit anything, so a good model predicts beyond its tuning data.
SUM: Models connect assumptions to predictions.
SUM: Develop models iteratively, test them against data and state their validity.
SUM: Too many free parameters can fit anything; a good model predicts beyond the data it was tuned on.
EV: established | Models connect assumptions to predictions; develop them iteratively and test against data
SRC: OpenStax, College Physics 2e, section 1.1 "Physics: An Introduction" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/1-1-physics-an-introduction
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
Q: What is a toy model? | A deliberately simplified model capturing essential physics.
Q: Why should models make falsifiable predictions? | So they can be tested and potentially refuted by experiment.
M1#physics-u54-04-q1: Ab initio models are: | Derived from fundamental theory without fitting | Purely empirical fits to experimental data | Simplified toy models with no realism | Always wrong, since they ignore experiment | First principles.
M2#physics-u54-04-q2: Overfitting means: | Too many parameters fit noise | Too few data points to fit | Perfect predictions on new data | Very simple models with few terms | Poor generalisation.

## Designing experiments
S: Experimental design determines whether a study can answer its question convincingly. Good designs control variables, minimise and quantify uncertainties, avoid bias and make efficient use of time and resources.
LV: Year 3 · Application
O: Identify the key elements of experimental design, including controls, replication and blinding
O: Calculate the number of measurements needed to detect a change at a given significance
O: Explain why null measurements and pilot experiments are included
PRE: Formulating research questions
H: Key elements
- Clear question and hypothesis; defined measurables.
- **Variables**: independent (controlled), dependent (measured), confounding (controlled or randomised).
- **Controls**: baselines, null measurements, calibration.
- **Range and resolution**: enough points over relevant ranges.
- **Replication**: repeats for statistics.
- **Blinding**: avoid bias in analysis.
H: Uncertainty planning
- Estimate expected signal and noise; compute required measurement time or sample size.
- Identify dominant uncertainties; design to reduce them.
- Plan calibrations and systematic checks.
- **Design of experiments (DOE)**: factorial designs vary multiple factors efficiently.
E: N ≈ (Z σ/δ)^{2} :: samples needed to detect difference δ at Z-sigma significance
H: Practicalities
P: Risk assessment and safety. Budget, equipment availability, timeline. Pilot experiments to test feasibility. Data acquisition and storage plans. Pre-registration of analysis plans can reduce bias. Large physics experiments (LHC, LIGO) design detectors around expected signals and backgrounds years ahead.
X: To detect a 1% change with 5% noise per measurement at 3σ, how many measurements?
> N ≈ (3 × 5/1)^{2} = 225
X: Why include a null measurement?
> To measure background and systematic offsets with no signal present
K: Design experiments to control variables, quantify and minimise uncertainties, avoid bias and fit available resources.
!: An experiment without sufficient statistical power can't detect the effect it seeks, wasting effort.
T: Confounding | Describes an uncontrolled factor that affects the outcome and could mimic or hide the effect studied.
T: Blinding | Hiding information during analysis to avoid bias.
T: Factorial designs | Designs that vary multiple factors efficiently.
SUM: Design experiments to control variables, quantify and minimise uncertainties and avoid bias.
SUM: Plan experiments to fit available resources, using pilot experiments to test feasibility.
SUM: An experiment without sufficient statistical power can't detect the effect it seeks.
EV: established | Design experiments to control variables, quantify and minimise uncertainties, avoid bias
SRC: Taylor J.R., An Introduction to Error Analysis, 2nd edition, University Science Books | secondary | 1997
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: What is a confounding variable? | An uncontrolled factor that affects the outcome and could mimic or hide the effect studied.
Q: Why run pilot experiments? | To test feasibility and refine methods before the full experiment.
M1#physics-u54-05-q1: Factorial designs: | Vary multiple factors efficiently | Change only one factor at a time | Remove the need for controls | Avoid the need for statistics | Design of experiments.
M2#physics-u54-05-q2: Blinding prevents: | Analysis bias | Random error | Calibration | Data storage | Unconscious tuning.

## Writing research proposals
S: A research proposal persuades others that a project is worth doing, feasible and well planned. Whether for a PhD, telescope time or funding, a strong proposal states a clear question, explains its significance and lays out credible methods and timelines.
LV: Year 3 · Application
O: Outline the typical sections of a research proposal
O: Calculate the observing time needed for a 5σ detection from signal and background rates
O: Explain what makes a proposal's timeline and feasibility credible
PRE: Designing experiments
H: Typical sections
- **Title and summary**: clear, non-specialist-friendly.
- **Background and motivation**: state of the art, gap, why it matters.
- **Objectives and research questions**.
- **Methodology**: approach, techniques, data analysis, feasibility evidence (preliminary results).
- **Work plan and timeline**: milestones and deliverables (Gantt chart).
- **Risks and mitigation**.
- **Resources and budget**: equipment, staff, computing.
- **Impact**: scientific, societal, training.
- **References**.
H: Writing tips
- Lead with the big question and why now.
- Be specific: numbers, sensitivities, sample sizes.
- Show feasibility with preliminary data or simulations.
- Address the reviewers' likely concerns proactively.
- Follow the funder's guidelines exactly.
E: Expected signal-to-noise = S/√(S + B) :: often used to justify observing time
H: Telescope and beamtime proposals
P: Facilities (JWST, ESO, synchrotrons, neutron sources) are oversubscribed several times; proposals must justify exact time or beam requested, technical feasibility and scientific return. Reviewers rank proposals; clarity and realism win. Resubmission after feedback is common.
X: You need 5σ detection of a source giving 10 counts per hour over a background of 40 counts per hour. Observing time?
> S/√(S + B) = 10t/√(50t) = 5 ⇒ √t = 5√50/10 ≈ 3.54 ⇒ t ≈ 12.5 hours
X: What makes a timeline credible?
> Realistic milestones, dependencies, contingency time and links to risks
K: A strong proposal has a clear significant question, credible methods with preliminary evidence, a realistic plan and identified risks.
!: Vague proposals ("we will study X") fail; reviewers need specific goals and evidence of feasibility.
T: Gantt chart | A timeline chart showing tasks, durations and dependencies.
T: Preliminary results | Early data or simulations included to demonstrate feasibility and reduce reviewers' perceived risk.
SUM: A strong proposal has a clear significant question and credible methods with preliminary evidence.
SUM: A realistic plan with identified risks and mitigation makes a proposal credible.
SUM: Vague proposals fail; reviewers need specific goals and evidence of feasibility.
EV: established | A strong proposal has a clear significant question, credible methods with preliminary evidence and a realistic plan
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
Q: What is a Gantt chart? | A timeline chart showing tasks, durations and dependencies.
Q: Why include preliminary results? | To demonstrate feasibility and reduce reviewers' perceived risk.
M1#physics-u54-06-q1: Telescope proposals must justify: | The time requested | Only the title | Funding of staff | Hiring | Exposure calculations.
M2#physics-u54-06-q2: Risk mitigation describes: | How to handle things that might go wrong | The budget only, line by line | The literature review of the field | The project's title and summary | Contingency plans.

## Grant applications and project planning
S: Research is funded through competitive grants from government agencies, charities and industry. Successful applications align with funder priorities, present excellent science and realistic plans, and show the team can deliver.
LV: Year 3 · Application
O: Describe the funding landscape and the elements of a grant application
O: Calculate the direct cost of a project from staff, equipment and travel
O: Plan a project using work packages, deliverables and milestones
PRE: Writing research proposals
PRE: Scientific institutions and funding
H: Funding landscape
- UK: UKRI councils (STFC, EPSRC), Royal Society, Leverhulme; EU: ERC, Horizon Europe; US: NSF, DOE, NASA.
- Schemes for early-career researchers (fellowships), project grants, large facility funding.
- Success rates often 10–30%.
H: Application elements
- Case for support (science), pathways to impact, data management plan, budget justification, CVs and track record.
- Costs: staff, equipment, consumables, travel, overheads (full economic costing).
- Peer review by experts, panel ranking.
- Responding to reviewers' comments (in some schemes) before panel decision.
H: Planning the project
P: Break the project into work packages with deliverables and milestones. Allocate staff time realistically (PhD students, postdocs). Plan for risks (equipment delays, recruitment). Track progress with regular meetings and reports. Budget management: monitor spend versus plan. Good planning makes reporting and future applications easier.
E: Full cost = direct costs + indirect (overhead) costs :: grant budgeting
X: A 3-year project needs a postdoc (£50k per year), equipment (£80k), travel (£10k). Direct cost?
> 150 + 80 + 10 = £240k (plus overheads)
X: Why do funders ask for pathways to impact?
> To show how research could benefit society, the economy or policy beyond academia
K: Grants need excellent science, alignment with funders, realistic budgets and plans, and evidence the team can deliver.
!: Underestimating costs or timelines damages delivery and credibility; plan realistically with contingency.
T: Work packages | Defined parts of a project with their own tasks, deliverables and milestones.
T: Full economic costing | Including direct costs plus institutional overheads in grant budgets.
T: Pathways to impact | A part of an application showing how research could benefit society, the economy or policy beyond academia.
SUM: Grants need excellent science, alignment with funders, realistic budgets and plans.
SUM: Applications must show evidence the team can deliver.
SUM: Underestimating costs or timelines damages delivery and credibility, so plan realistically with contingency.
EV: established | Grants need excellent science, alignment with funders, realistic budgets and plans
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
SRC: Kuhn T.S., The Structure of Scientific Revolutions, University of Chicago Press | secondary | 1962
Q: What is a work package? | A defined part of a project with its own tasks, deliverables and milestones.
Q: What is full economic costing? | Including direct costs plus institutional overheads in grant budgets.
M1#physics-u54-07-q1: Typical grant success rates are about: | 10–30% | 80–90% | About 1% | About 50–60% | Competitive.
M2#physics-u54-07-q2: The ERC is a funder in: | Europe | the USA | Japan | Australia | European Research Council.

## Laboratory management
S: Running a laboratory involves more than doing experiments: managing equipment, budgets, safety, people, data and schedules. Good management keeps research productive, safe and collaborative.
LV: Year 3 · Foundation
O: Describe the responsibilities of lab management: safety, equipment, budget, people and data
O: Calculate equipment uptime from operating and scheduled time
O: Explain why SOPs and documentation preserve knowledge
PRE: Grant applications and project planning
H: Responsibilities
- **Safety**: risk assessments, training records, emergency procedures, compliance (radiation, lasers, chemicals, cryogens).
- **Equipment**: maintenance schedules, calibration, booking systems, inventories.
- **Budget**: consumables, repairs, service contracts.
- **People**: supervision, training, onboarding, mentoring, workload balance.
- **Data**: storage, backups, lab notebooks (paper or electronic).
H: Lab culture
- Clear expectations and shared protocols.
- Regular group meetings, progress updates.
- Inclusive environment; open reporting of problems and near misses.
- Recognise contributions (technicians, students).
- Sustainability: energy use of equipment, recycling, helium recovery.
H: Good practice
P: Standard operating procedures (SOPs) for critical equipment. Electronic lab notebooks with timestamps for traceability and IP. Shared calendars for instruments. Spare-parts planning for critical systems (e.g. vacuum pumps, lasers). Documentation so knowledge doesn't leave with departing members. Technicians and research software engineers are vital and should be valued.
E: Uptime = operating time/scheduled time :: equipment availability metric
X: A cryostat is booked 200 hours per month but runs 160 due to faults. Uptime?
> 160/200 = 80%; investigate faults and preventive maintenance
X: Why recover helium?
> Helium is scarce and expensive; recovery systems recycle boil-off, saving money and resources
K: Lab management balances safety, equipment, budget, people and data, supported by documentation and a positive culture.
!: Undocumented procedures mean knowledge is lost when people leave; write SOPs.
T: SOP | A standard operating procedure: written instructions for performing a task consistently and safely.
T: Uptime | Operating time divided by scheduled time, an equipment availability metric.
T: Electronic lab notebooks | Searchable, timestamped records supporting traceability, reproducibility and IP.
SUM: Lab management balances safety, equipment, budget, people and data.
SUM: Documentation and a positive, inclusive culture keep research productive and safe.
SUM: Undocumented procedures mean knowledge is lost when people leave, so write SOPs.
EV: established | Lab management balances safety, equipment, budget, people and data
SRC: Knoll G.F., Radiation Detection and Measurement, 4th edition, Wiley | secondary | 2010
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: What is an SOP? | A standard operating procedure: written instructions for performing a task consistently and safely.
Q: Why use electronic lab notebooks? | For searchable, timestamped, shareable records supporting reproducibility and IP.
M1#physics-u54-08-q1: Lab safety records include: | Training and risk assessments | Only the lab's publications | Staff holidays and leave | Budgets and spending only | Compliance documentation.
M2#physics-u54-08-q2: Helium recovery systems: | Recycle boil-off gas | Produce new helium | Cool the lab rooms | Store experimental data | Save scarce resource.

## Research ethics and integrity
S: Research integrity means honesty, rigour, transparency and accountability in how research is done and reported. Ethical research protects participants, the environment and society, and maintains the trust on which science depends.
LV: Year 3 · Evaluation
O: State the principles of research integrity and the forms of research misconduct
O: Calculate the chance of at least one false positive when testing many hypotheses
O: Evaluate whether dropping outliers without justification is falsification or selective reporting
PRE: Physics, technology and society
H: Principles of integrity
- **Honesty** in proposing, performing and reporting research.
- **Rigour**: appropriate methods, careful analysis.
- **Transparency**: open methods, data and conflicts of interest.
- **Respect** for colleagues, participants and the environment.
- **Accountability**: take responsibility for your work.
H: Research misconduct
- **Fabrication**: making up data (Schön scandal, 2002).
- **Falsification**: manipulating data or images.
- **Plagiarism**: using others' work or ideas without credit.
- Questionable practices: p-hacking, selective reporting, inappropriate authorship, duplicate publication.
E: p-hacking: testing N hypotheses inflates false positives ≈ 1 − (1 − α)^{N} :: why pre-registration helps
H: Broader ethics
P: Dual-use research (lasers, drones, AI, nuclear) requires awareness of misuse. Environmental impact of large facilities and computing. Human participant research (rare in physics but relevant in medical and education research) needs ethics approval and consent. Fair authorship and credit, equality and inclusion, and responsible communication with the public. Institutions have integrity officers and procedures for reporting concerns (whistleblowing protections).
X: Testing 20 independent hypotheses at α = 0.05: chance of at least one false positive?
> 1 − 0.95^{20} ≈ 0.64
D: phys-u54-false-positive
X: A student drops "outliers" that don't fit the hypothesis without justification. Problem?
> Falsification/selective reporting: outlier exclusion must follow pre-defined, justified criteria and be reported
K: Integrity means honest, rigorous, transparent research; misconduct and questionable practices damage science and trust.
!: Small "tidying" of data can become falsification; document every decision.
T: Fabrication | Making up data, as in the Schön scandal.
T: Falsification | Manipulating data or images.
T: P-hacking | Repeatedly analysing data in different ways until a significant result appears.
SUM: Integrity means honest, rigorous, transparent and accountable research.
SUM: Misconduct and questionable practices damage science and trust.
SUM: Small tidying of data can become falsification, so document every decision.
EV: established | Integrity means honest, rigorous, transparent research; misconduct and questionable practices damage science and trust
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: What are the three main forms of research misconduct? | Fabrication, falsification and plagiarism.
Q: What is p-hacking? | Repeatedly analysing data in different ways until a significant result appears.
M1#physics-u54-09-q1: The Schön scandal involved: | Fabricated data | Plagiarism only | Honest error | Funding fraud only | Bell Labs, 2002.
M2#physics-u54-09-q2: Pre-registration helps prevent: | Selective analysis and reporting | Random error in each measurement | Failure of key lab equipment | Shortfalls in grant funding | Fixed analysis plan.

## Data management and documentation
S: Research data management keeps data organised, safe, documented and shareable throughout and after a project. Good practice prevents loss, enables reproducibility and meets funder requirements for open data.
LV: Year 3 · Foundation
O: Describe the stages of the research data lifecycle
O: Explain the FAIR principles
O: Apply good practice such as the 3-2-1 backup rule, keeping raw data unchanged and descriptive file names
PRE: Laboratory management
H: Data lifecycle
- **Plan**: data management plan (DMP) at proposal stage.
- **Collect**: consistent formats, naming conventions, metadata.
- **Store and back up**: 3-2-1 rule (three copies, two media, one offsite).
- **Process and analyse**: keep raw data unchanged; record processing steps.
- **Archive and share**: repositories (Zenodo, institutional, domain-specific) with DOIs.
H: FAIR principles
- **Findable**: persistent identifiers, rich metadata.
- **Accessible**: retrievable by standard protocols.
- **Interoperable**: open formats (HDF5, CSV, NetCDF, FITS).
- **Reusable**: licences, provenance, documentation.
H: Documentation
P: README files describing contents, units, formats and how data were produced. Lab notebooks linking experiments to data files. Version-controlled analysis code. Metadata standards in fields (FITS headers in astronomy, NeXus for neutron and X-ray data). Sensitive data (personal, commercial) need appropriate protection. Large facilities have data policies with embargo periods.
E: 3-2-1: 3 copies, 2 media, 1 offsite :: backup rule
X: Name a file well: "data final2.xlsx" vs?
> "2026-03-14_sampleA_Hall_300K_run03.csv": date, sample, measurement, conditions, run number
X: Why keep raw data unchanged?
> So processing can be repeated, corrected or audited, and errors traced
K: Plan, document, back up and share data following FAIR principles so research is reproducible and reusable.
!: Data without metadata or documentation quickly become unusable, even to their creator.
T: FAIR | Findable, accessible, interoperable and reusable: principles for research data.
T: Data management plan | A document describing how data will be collected, stored, documented, shared and preserved.
T: Metadata | Descriptive information about data, such as FITS headers, that makes it findable and usable.
SUM: Plan, document, back up and share data following FAIR principles.
SUM: Good data management makes research reproducible and reusable.
SUM: Data without metadata or documentation quickly become unusable, even to their creator.
EV: established | Plan, document, back up and share data following FAIR principles
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
SRC: Press W.H., Teukolsky S.A., Vetterling W.T. and Flannery B.P., Numerical Recipes: The Art of Scientific Computing, 3rd edition, Cambridge University Press | secondary | 2007
Q: What does FAIR stand for? | Findable, accessible, interoperable, reusable.
Q: What is a data management plan? | A document describing how data will be collected, stored, documented, shared and preserved.
M1#physics-u54-10-q1: The 3-2-1 backup rule means: | 3 copies, 2 media, 1 offsite | 3 hard drives, 2 offsite, 1 cloud | 2 copies, 3 media, 1 onsite | 1 copy, 2 drives, 3 locations | Resilient storage.
M2#physics-u54-10-q2: FITS is a standard format in: | Astronomy | Biology | Finance | Music | Flexible Image Transport System.

## Version control and reproducible workflows
S: Version control systems like git track every change to code and documents, enabling collaboration, rollback and reproducibility. Combined with environments and automated workflows, they make computational research transparent and repeatable.
LV: Year 3 · Application
O: Describe git basics: a repository, commit, branch, merge and remote
O: Identify what must be recorded to reproduce a published figure
O: Explain how environments, automated pipelines and continuous integration support reproducibility
PRE: Data management and documentation
H: Git basics
- **Repository**: project history.
- **Commit**: snapshot with a message describing the change.
- **Branch**: parallel line of development; **merge** combines branches.
- **Remote** (GitHub, GitLab): sharing, backup, collaboration via pull requests and code review.
- Tag releases used for publications.
H: Reproducible workflows
- Record software environments (requirements.txt, conda, containers like Docker or Apptainer).
- Automate pipelines (Makefiles, Snakemake, Nextflow) from raw data to figures.
- Use notebooks for exploration, scripts for production; restart and run all before sharing notebooks.
- Fix random seeds; record parameters in config files.
- Continuous integration runs tests automatically on each change.
E: Result = f(code version, data version, environment, parameters) :: what must be recorded
H: Benefits
P: Mistakes can be traced and undone; collaborators work without overwriting each other; reviewers and readers can rerun analyses. Software citation (Zenodo DOIs for releases, CITATION files) gives credit to code authors. Research software engineers help maintain sustainable, tested code.
X: You publish a figure. What should you record to reproduce it later?
> Git commit hash, data version or DOI, environment file, parameters and random seeds
X: Write a good commit message for fixing a unit error.
> "Fix: convert energy from eV to J in spectrum fit (was off by 1.6e-19)"
K: Version control plus captured environments and automated pipelines make computational research collaborative and reproducible.
!: "It works on my machine" isn't reproducibility; record environments and automate.
T: Commit | A recorded snapshot of changes with a descriptive message.
T: Containers | Tools like Docker or Apptainer providing a portable, consistent software environment.
T: Continuous integration | Running tests automatically on each change.
SUM: Version control plus captured environments and automated pipelines make computational research collaborative and reproducible.
SUM: Record the code version, data version, environment and parameters behind each result.
SUM: It works on my machine isn't reproducibility; record environments and automate.
EV: established | Version control plus captured environments and automated pipelines make computational research reproducible
SRC: Newman M., Computational Physics, CreateSpace | secondary | 2013
SRC: Press W.H., Teukolsky S.A., Vetterling W.T. and Flannery B.P., Numerical Recipes: The Art of Scientific Computing, 3rd edition, Cambridge University Press | secondary | 2007
Q: What is a git commit? | A recorded snapshot of changes with a descriptive message.
Q: What does a container provide? | A portable, consistent software environment.
M1#physics-u54-11-q1: Pull requests enable: | Code review before merging | Faster computers for builds | Cheap storage of data | Funding for software | Collaborative workflow.
M2#physics-u54-11-q2: Fixing random seeds ensures: | Reproducible stochastic results | Better statistical precision | Faster running code | Improved security | Same random sequence.

## Collaboration across disciplines
S: Modern physics research is collaborative, from small teams to collaborations of thousands. Working effectively with others, including people from different disciplines and cultures, requires communication, clear roles and shared norms.
LV: Year 3 · Foundation
O: Describe types of research collaboration, from small groups to large consortia
O: Explain how shared goals, clear roles, communication and agreed credit make collaboration work
O: Describe how large collaborations govern authorship and internal review
PRE: Cross-disciplinary research design
H: Types of collaboration
- Small research groups (supervisor, postdocs, students).
- Multi-institution projects and international consortia (ATLAS ~3000 authors).
- Interdisciplinary teams (physicists with biologists, engineers, clinicians).
- Industry–academia partnerships.
H: Making collaboration work
- Shared goals and clear roles; agree responsibilities and timelines.
- Communication: regular meetings, shared documents, issue trackers.
- Define terms and standards when crossing disciplines.
- Authorship and credit agreed early (CRediT contributor roles).
- Respect different working styles, time zones and cultures.
- Conflict resolution: address issues early and constructively.
H: Large collaborations
P: Big physics collaborations have governance structures (spokespersons, boards), internal review committees, publication policies and author lists ordered alphabetically. Members specialise (detector, software, analysis). Internal review ensures quality before publication. Credit for individuals is recognised through internal notes, talks and roles.
E: CRediT roles: conceptualisation, methodology, software, analysis, writing, supervision… :: contributor taxonomy
X: An interdisciplinary team disagrees about what "model" means. What do you do?
> Clarify definitions explicitly, create a shared glossary, and give examples of each usage
X: Why do large collaborations use alphabetical author lists?
> Contributions are collective and hard to rank; alphabetical order treats members equally
K: Successful collaboration needs shared goals, clear roles, good communication and fair credit.
!: Unclear authorship and responsibilities are common sources of conflict; agree them early.
T: CRediT | A standard taxonomy of contributor roles describing who did what in a research output.
T: Internal review | Review by committees within a collaboration that ensures quality before publication.
SUM: Successful collaboration needs shared goals, clear roles, good communication and fair credit.
SUM: Large collaborations use governance structures, internal review and alphabetical author lists.
SUM: Unclear authorship and responsibilities are common sources of conflict, so agree them early.
EV: established | Successful collaboration needs shared goals, clear roles, good communication and fair credit
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
SRC: Kuhn T.S., The Structure of Scientific Revolutions, University of Chicago Press | secondary | 1962
Q: What is the CRediT taxonomy? | A standard list of contributor roles describing who did what in a research output.
Q: How do large collaborations ensure quality? | Through internal review committees before publication.
M1#physics-u54-12-q1: ATLAS papers typically have authors listed: | Alphabetically | By seniority | By contribution size | Randomly | Collaboration policy.
M2#physics-u54-12-q2: A shared glossary helps: | Avoid misunderstandings | Increase the jargon | Replace meetings | Write the code | Common definitions.

## Research presentations and posters
S: Presenting research at group meetings, conferences and seminars builds your reputation, invites feedback and spreads ideas. Effective presentations tell a clear story tailored to the audience, with simple visuals and confident delivery.
LV: Year 3 · Application
O: Plan a conference talk structured from motivation to conclusions
O: Describe design principles for a readable research poster
O: Explain how to handle questions and feedback honestly
PRE: Scientific presentations
H: Talks
- Know the audience: specialists, broad physicists or the public.
- Structure: motivation, question, approach, key results, conclusions, outlook.
- One message per slide; large figures; minimal text.
- Timing: ~1 slide per minute; practise and leave time for questions.
- Highlight your contribution and the take-home message.
H: Posters
- Title readable from 3 m; logical flow (columns, top-left to bottom-right).
- Key result prominent; brief text; high-quality figures.
- QR code to paper or data.
- Prepare a 1-minute and a 5-minute verbal summary.
H: Handling questions and feedback
P: Listen fully, clarify if needed, answer concisely, admit uncertainty honestly and follow up later. Treat critical questions as useful feedback. Networking at posters and conferences builds collaborations and career opportunities. Accessibility: colour-blind-safe palettes, readable fonts, captions for recorded talks.
E: Talk length ≈ number of slides × 1 min :: planning rule
X: Plan a 15-minute conference talk.
> ~12–14 slides: title, motivation (2), method (3), results (4–5), conclusions (1), backup slides for questions
X: How should you respond to a question you can't answer?
> "That's a great point; I haven't checked that yet, but I'll look into it and follow up"
K: Tailor talks to the audience, tell one clear story, design visuals for readability and handle questions honestly.
!: Cramming too much into a talk loses the audience; focus on the key message.
T: Backup slides | Slides for answering likely detailed questions without cluttering the main talk.
T: Take-home message | The main point the audience should remember from a talk.
SUM: Tailor talks to the audience and tell one clear story.
SUM: Design visuals for readability and handle questions honestly.
SUM: Cramming too much into a talk loses the audience; focus on the key message.
EV: established | Tailor talks to the audience, tell one clear story, design visuals for readability
SRC: Redish E.F., Teaching Physics with the Physics Suite, Wiley | secondary | 2003
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: What should a poster's title achieve? | Be readable from a distance and convey the main point.
Q: What are backup slides for? | Answering likely detailed questions without cluttering the main talk.
M1#physics-u54-13-q1: A 20-minute talk typically has about: | 15–20 slides | 60 slides | 2 slides | 100 slides | ~1 per minute.
M2#physics-u54-13-q2: Colour-blind-safe palettes improve: | Accessibility | Speed | Data accuracy | Funding | Inclusive design.

## Scientific writing and publishing
S: Scientific writing communicates research precisely and clearly so others can understand, evaluate and build on it. Publishing in journals, after peer review, makes work part of the scientific record and is central to research careers.
LV: Year 3 · Application
O: Describe how to write a paper around a key message, designing figures first
O: Outline the publishing process from preprint to publication
O: Apply clear, concise sentences with defined symbols and consistent notation and units
PRE: Laboratory report writing
H: Writing a paper
- Decide the key message and target journal/audience first.
- Typical structure: abstract, introduction, methods, results, discussion, conclusions.
- Figures first: design the key plots that tell the story.
- Clear, concise sentences; define symbols; consistent notation and units.
- LaTeX is standard in physics; reference managers (BibTeX) for citations.
H: The publishing process
- Preprint on arXiv (common in physics).
- Submit to a journal; editor screens, then sends for peer review.
- Revise and respond point-by-point to referees.
- Acceptance, proofs, publication; open access options (gold, green).
- Journals range from broad (Nature, Science, PRL) to specialised (Phys. Rev. B, JHEP, ApJ).
H: Good writing practice
P: Write early and often; revise extensively. Get feedback from co-authors and colleagues. State uncertainties and limitations. Avoid hype. Credit prior work properly. Make data and code available. Be ethical about authorship. Choose open access when possible to maximise reach (funders increasingly require it).
E: Clarity > brevity > elegance :: writing priorities
X: Rewrite: "It was found by us that the resistance was observed to decrease."
> "The resistance decreased."
X: What's the role of arXiv in physics publishing?
> Rapid open dissemination of preprints before (or alongside) peer review, establishing priority
K: Write clearly around a key message, design figures first, publish via peer review and share preprints, data and code openly.
!: Hype and overclaiming damage credibility; state results and uncertainties precisely.
T: Preprint | A paper shared on an online archive such as arXiv before formal peer review.
T: Open access | Publication that makes articles freely available to readers, with gold and green options; funders increasingly require it.
SUM: Write clearly around a key message and design figures first.
SUM: Publish via peer review and share preprints, data and code openly.
SUM: Hype and overclaiming damage credibility; state results and uncertainties precisely.
EV: established | Write clearly around a key message, design figures first, publish via peer review
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
SRC: Bevington P.R. and Robinson D.K., Data Reduction and Error Analysis for the Physical Sciences, 3rd edition, McGraw-Hill | secondary | 2003
Q: What is a preprint server? | An online archive (like arXiv) for sharing papers before formal peer review.
Q: Why respond point-by-point to referees? | To show how each concern was addressed, making re-review efficient.
M1#physics-u54-14-q1: The standard typesetting system in physics is: | LaTeX | Word only | PowerPoint | HTML | With BibTeX.
M2#physics-u54-14-q2: Gold open access means: | The published article is freely available from the journal | The article is behind a subscription paywall at the journal | Only a preprint is freely available, from a repository | Only the abstract is freely available, not the article | Usually APC-funded.

## Peer review
S: Peer review is how experts evaluate research for publication, funding and facility time. Reviewing well, constructively and fairly, is a professional responsibility, and understanding the process helps you respond to reviews of your own work.
LV: Year 3 · Evaluation
O: Describe how to review a manuscript and structure a report
O: Distinguish major from minor review comments
O: Explain the ethics of reviewing, including confidentiality and conflicts of interest
PRE: Scientific writing and publishing
H: Reviewing a manuscript
- Read the paper fully; summarise its claims and contribution.
- Assess novelty, correctness, significance and clarity.
- Check methods, analysis, uncertainties and whether conclusions follow.
- Separate major issues (would change conclusions) from minor ones (clarity, typos).
- Give a recommendation (accept, minor or major revision, reject) with reasons.
- Be constructive, specific and courteous; avoid demanding unnecessary extra work.
H: Ethics of reviewing
- Confidentiality: don't share or use unpublished ideas.
- Declare conflicts of interest (competitors, collaborators).
- Timeliness; decline if you can't review properly.
- Avoid bias based on authors' identity or institution (double-blind review helps).
H: Responding to reviews
P: Read reviews calmly; even harsh comments often contain useful points. Respond to every comment politely: agree and revise, or explain clearly with evidence why you disagree. Highlight changes in the manuscript. Peer review isn't perfect: it misses errors, can be biased and is slow; post-publication review, replication and open review complement it.
E: Review = summary + major issues + minor issues + recommendation :: structure of a report
X: Write a constructive major comment.
> "The systematic uncertainty from detector calibration (Section 4) appears underestimated; could the authors show the effect of varying the energy scale by ±1%?"
X: You find the paper competes directly with your unpublished work. What should you do?
> Declare the conflict to the editor and likely decline the review
K: Good reviews are thorough, constructive, confidential and fair; responding to reviews professionally improves your work.
!: Using confidential information from a manuscript under review is a serious ethical breach.
T: Conflicts of interest | Relationships, such as with competitors or collaborators, that could bias evaluation and must be declared.
T: Double-blind review | Review hiding both authors' and reviewers' identities to reduce bias.
SUM: Good reviews are thorough, constructive, confidential and fair.
SUM: Responding to reviews politely and professionally improves your work.
SUM: Using confidential information from a manuscript under review is a serious ethical breach.
EV: established | Good reviews are thorough, constructive, confidential and fair
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
SRC: Kuhn T.S., The Structure of Scientific Revolutions, University of Chicago Press | secondary | 1962
Q: What distinguishes major from minor review comments? | Major comments affect validity or conclusions; minor ones concern clarity and presentation.
Q: Why declare conflicts of interest as a reviewer? | To avoid biased evaluation and maintain fairness.
M1#physics-u54-15-q1: Double-blind review hides: | Both authors' and reviewers' identities | Only the reviewers' identities | Only the data and code | The journal's identity | Reduces bias.
M2#physics-u54-15-q2: A reviewer should keep manuscripts: | Confidential | Public | On social media | Shared with students without permission | Ethical duty.

## Intellectual property and technology transfer
S: Physics research can produce inventions with commercial value. Intellectual property (IP) protects them, and technology transfer moves ideas from labs into products, through patents, licensing and spin-out companies.
LV: Year 3 · Foundation
O: Distinguish types of intellectual property such as patents, copyright and trade secrets
O: Describe routes of technology transfer: licensing, spin-out companies and open licences
O: Explain why disclosure before filing can destroy patentability
PRE: Physics, technology and society
H: Types of IP
- **Patents**: protect inventions that are new, inventive and industrially applicable; ~20 years; require public disclosure.
- **Copyright**: software, text, figures (automatic).
- **Trade secrets**: confidential know-how.
- **Trademarks** and **design rights**.
- Disclosure before filing (papers, talks) can destroy patentability in many countries.
H: Technology transfer
- University technology transfer offices assess inventions, file patents, negotiate licences.
- **Licensing** to companies in exchange for royalties.
- **Spin-out companies** founded by researchers (e.g. Oxford Instruments, quantum computing start-ups).
- Industry collaborations with agreements on IP ownership.
- Open innovation and open-source licences (MIT, GPL) for software.
H: Physics examples
P: The World Wide Web (CERN) was released royalty-free, enabling global adoption. MRI, lasers, CCDs, GMR read heads and touchscreens came from physics research. CERN's knowledge transfer group licenses detector and accelerator technologies for medical imaging and industry. Researchers should talk to tech transfer offices before publishing potentially valuable inventions.
E: Patent term ≈ 20 years from filing :: protection duration
X: You plan to present an invention at a conference next week. What should you do first?
> Contact the tech transfer office to consider filing a patent application before public disclosure
X: Why did CERN make the Web royalty-free?
> To encourage universal adoption; openness created far more value than licensing could
K: IP protects inventions; technology transfer turns research into products via patents, licences and spin-outs, or openness.
!: Publishing or presenting an invention before filing can make it unpatentable.
T: Patents | Protection for inventions that are new, inventive and industrially applicable, for ~20 years, requiring public disclosure.
T: Spin-out companies | Companies founded by researchers to commercialise research from a university or lab.
T: Licensing | Granting companies use of an invention in exchange for royalties.
SUM: IP protects inventions.
SUM: Technology transfer turns research into products via patents, licences and spin-outs, or openness.
SUM: Publishing or presenting an invention before filing can make it unpatentable.
EV: established | Technology transfer turns research into products via patents, licences and spin-outs
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
SRC: Kuhn T.S., The Structure of Scientific Revolutions, University of Chicago Press | secondary | 1962
Q: What are the criteria for a patent? | Novelty, inventive step and industrial applicability.
Q: What is a spin-out company? | A company founded to commercialise research from a university or lab.
M1#physics-u54-16-q1: Patents last about: | 20 years | 5 years | 100 years | Forever | From filing.
M2#physics-u54-16-q2: Software is automatically protected by: | Copyright | Patents always | Trademarks | Nothing | Automatic on creation.

## Project management
S: Project management keeps research on track: defining goals, planning tasks, managing time, resources and risks, and communicating progress. From a PhD thesis to a multi-billion facility, good management turns ideas into results.
LV: Year 3 · Application
O: Describe core project management concepts such as scope, work breakdown and risk registers
O: Determine the critical path and minimum duration of a set of dependent tasks
O: Compare waterfall and agile methods for research projects
PRE: Grant applications and project planning
H: Core concepts
- **Scope**: what's included (and what's not).
- **Work breakdown structure**: divide the project into manageable tasks.
- **Schedule**: Gantt charts, milestones, critical path.
- **Resources**: people, equipment, budget.
- **Risk register**: likelihood, impact, mitigation.
- **Monitoring**: progress reviews, adjusting plans.
E: Risk score = likelihood × impact :: risk prioritisation
E: Critical path = longest chain of dependent tasks :: sets minimum project duration
H: Methods
- **Waterfall**: sequential phases (common for hardware builds).
- **Agile**: iterative sprints, adaptive planning (common in software).
- Hybrid approaches for research, where uncertainty is high.
- Tools: Gantt software, Kanban boards (Trello, GitHub Projects), issue trackers.
H: Research realities
P: Research is uncertain: plans change as results arrive. Build in contingency (~10–20% time), prioritise high-risk tasks early, and keep stakeholders (supervisors, collaborators, funders) informed. Large facilities (ITER, ELT) show the importance of strong management: cost and schedule overruns often stem from underestimated complexity and poor risk management.
X: Tasks: A (2 months) → B (3 months) → D (1 month); A → C (5 months) → D. Critical path and duration?
> Paths: A–B–D = 6 months; A–C–D = 8 months
> Critical path A–C–D: 8 months
X: A risk has likelihood 0.3 and impact 8 (out of 10). Score?
> 2.4; compare with other risks to prioritise mitigation
K: Plan scope, tasks, schedule, resources and risks; monitor progress and adapt, with contingency for research uncertainty.
!: Delays on the critical path delay the whole project; focus effort there.
T: Critical path | The longest sequence of dependent tasks, which determines the minimum project duration.
T: Risk register | A record of risks with their likelihood, impact and mitigation.
T: Agile | An iterative approach with short cycles, frequent review and adaptive planning.
SUM: Plan scope, tasks, schedule, resources and risks, then monitor progress and adapt.
SUM: Build in contingency for research uncertainty.
SUM: Delays on the critical path delay the whole project.
EV: established | Plan scope, tasks, schedule, resources and risks; monitor progress and adapt
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
SRC: Kuhn T.S., The Structure of Scientific Revolutions, University of Chicago Press | secondary | 1962
Q: What is the critical path? | The longest sequence of dependent tasks, which determines the minimum project duration.
Q: What is agile project management? | An iterative approach with short cycles, frequent review and adaptive planning.
M1#physics-u54-17-q1: A risk register records: | Risks, likelihood, impact and mitigation | Publications and their citations | Staff salaries and overheads | Lab safety incidents only | Risk planning.
M2#physics-u54-17-q2: Building in contingency means: | Allowing extra time or budget for surprises | Removing all deadlines from the project | Doubling the scope of the project | Ignoring risks that seem unlikely | Buffer.

## Research impact and public engagement
S: Research impact is the difference research makes beyond academia: to the economy, society, health, policy, culture and the environment. Public engagement shares research with wider audiences and listens to their perspectives, often leading to impact.
LV: Year 3 · Foundation
O: Describe types of research impact: economic, societal, policy, cultural and educational
O: Plan for impact by identifying beneficiaries and stakeholders
O: Explain why impact from fundamental physics can be unpredictable
PRE: Public engagement with physics
H: Types of impact
- **Economic**: technologies, spin-outs, skilled workforce (MRI, lasers, the Web).
- **Societal**: health, environment, security.
- **Policy**: evidence for decisions (climate, energy, radiation protection).
- **Cultural**: inspiring curiosity (astronomy images, gravitational waves).
- **Educational**: training and outreach.
H: Planning for impact
- Identify beneficiaries and stakeholders early.
- Engage them in shaping research questions where appropriate.
- Plan activities: partnerships, briefings, open data, public events.
- Track evidence (testimonials, usage data, policy citations).
- Impact can take decades and be unpredictable (fundamental research).
E: Impact pathway: research → engagement → uptake → benefit :: logic model
H: Public engagement
P: Formats include talks, festivals, school visits, museums, citizen science, media and social media. Two-way dialogue builds trust. Measuring engagement quality matters more than counting audiences. In the UK, the REF assesses impact case studies; funders ask for pathways to impact. Engagement also benefits researchers through new perspectives and communication skills.
X: How might a quantum sensing project create impact?
> Partner with industry for navigation or medical imaging; brief policymakers on quantum technologies; run public demonstrations
X: Why can impact from fundamental physics be unpredictable?
> Applications often emerge decades later in unforeseen areas (e.g. quantum mechanics → transistors, GR → GPS)
K: Impact extends research benefits beyond academia; plan stakeholder engagement while recognising long, unpredictable timelines.
!: Impact isn't just publicity; it's demonstrable change or benefit, evidenced over time.
T: Research impact | A demonstrable contribution research makes beyond academia, to the economy, society, policy, health, culture or environment.
T: REF | The UK assessment of the quality and impact of university research, including impact case studies.
SUM: Impact extends research benefits beyond academia.
SUM: Plan stakeholder engagement while recognising long, unpredictable timelines.
SUM: Impact isn't just publicity; it's demonstrable change or benefit, evidenced over time.
EV: established | Impact extends research benefits beyond academia
SRC: Redish E.F., Teaching Physics with the Physics Suite, Wiley | secondary | 2003
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
Q: What is research impact? | A demonstrable contribution research makes to the economy, society, policy, health, culture or environment.
Q: What does the REF assess? | The quality and impact of UK university research, including impact case studies.
M1#physics-u54-18-q1: GPS relying on relativity is an example of: | Long-term unpredictable impact from fundamental research | Successful public engagement with physics research | Rigorous peer review of fundamental physics papers | Good data management in large research projects | Decades later.
M2#physics-u54-18-q2: Good engagement emphasises: | Two-way dialogue | Audience size only | One-way lectures | Jargon | Listening too.

## Communicating with industry and policymakers
S: Physicists increasingly advise industry and government. Communicating effectively with these audiences means understanding their goals, constraints and timescales, and presenting evidence clearly with options, trade-offs and uncertainties.
LV: Year 3 · Application
O: Explain what industry values and how technology readiness levels describe maturity
O: Describe how to write a short policy brief presenting options and trade-offs
O: Apply the TRL scale to answer whether a lab-scale sensor is ready for products
PRE: Research impact and public engagement
H: Industry
- Focus on value: cost, performance, reliability, time to market.
- Speak in terms of problems solved and technology readiness levels (TRL 1–9).
- Respect confidentiality and IP agreements.
- Collaborations: contract research, knowledge transfer partnerships, consultancy, joint PhDs.
E: TRL 1 (basic principles) → TRL 9 (proven in operation) :: technology readiness scale
H: Policymakers
- Short, clear briefings: key message first (policy briefs of one or two pages).
- Present options with evidence, costs, benefits, risks and uncertainties; avoid advocacy unless asked.
- Understand policy cycles, political constraints and public opinion.
- Channels: parliamentary committees (UK POST notes), science advisers, consultations, learned societies (IOP, Royal Society).
H: Skills and examples
P: Plain language, numbers in context, visuals and concrete examples. Be honest about uncertainty without paralysing decisions. Physicists have shaped policy on nuclear energy, climate, radiation protection, space, telecommunications spectrum and quantum technologies. Fellowships (e.g. placements in parliament or government departments) build understanding of how policy works.
X: Summarise the case for heat pumps in one sentence for a policymaker.
> "Heat pumps deliver about three units of heat per unit of electricity, cutting household heating emissions by two thirds or more with today's grid and lowering energy imports."
X: A company asks if your lab-scale sensor is ready for products. How do you answer?
> Explain it's around TRL 3–4 (lab validation), outline steps and timescales to prototype and field testing
K: Tailor communication to industry and policy audiences: lead with key messages, quantify value and trade-offs, and be honest about uncertainty and readiness.
!: Overstating readiness or certainty damages trust; be clear about what is known and how far a technology is from use.
T: Technology readiness levels | A scale from 1 to 9 describing how mature a technology is, from basic principles to proven operation.
T: Policy brief | A short, clear briefing of one or two pages that leads with the key message.
SUM: Tailor communication to industry and policy audiences, leading with key messages.
SUM: Quantify value and trade-offs, and be honest about uncertainty and readiness.
SUM: Overstating readiness or certainty damages trust.
EV: established | Tailor communication to industry and policy audiences: lead with key messages, quantify value and trade-offs
SRC: International Energy Agency, World Energy Outlook 2023 | guidance | 2023 | https://www.iea.org/reports/world-energy-outlook-2023
SRC: MacKay D.J.C., Sustainable Energy: Without the Hot Air, UIT Cambridge | secondary | 2009 | https://www.withouthotair.com/
Q: What is a technology readiness level? | A scale from 1 to 9 describing how mature a technology is, from basic principles to proven operation.
Q: What should a policy brief lead with? | The key message and recommendations, then supporting evidence.
M1#physics-u54-19-q1: TRL 9 means: | Proven in operational environment | Basic principles observed | Lab prototype demonstrated | Initial idea only | Fully mature.
M2#physics-u54-19-q2: POST notes are produced for: | The UK Parliament | Academic journals | Private companies | Secondary schools | Parliamentary Office of Science and Technology.

## Careers in academia, industry and scientific computing
S: A physics education opens many careers: academic research, industry R&D, engineering, data science, finance, medicine, teaching, policy and entrepreneurship. Physicists are valued for problem-solving, quantitative and computational skills, wherever they work.
LV: Year 3 · Foundation
O: Describe the academic career path from PhD to professorship
O: Identify careers for physicists in industry, data science, finance, medical physics and policy
O: Identify transferable skills and ways to build a career, such as internships and networks
PRE: Collaboration across disciplines
H: Academic careers
- PhD (3–5 years) → postdoctoral positions (often 2–3 rounds) → fellowships or lectureships → professorship.
- Competitive: far fewer permanent posts than PhDs.
- Responsibilities: research, teaching, supervision, grant writing, administration.
- Alternatives within academia: research software engineers, facility scientists, technicians, science communication.
H: Industry and other sectors
- **R&D**: semiconductors, photonics, quantum technologies, energy, aerospace, medical devices.
- **Data science and AI**, software engineering, scientific computing.
- **Finance**: quantitative analysis and risk modelling.
- **Medical physics** (clinical scientist training).
- **Engineering**, defence, nuclear, telecommunications.
- **Teaching**, policy, patent law, science journalism, start-ups.
H: Building a career
P: Develop transferable skills: programming (Python, C++), data analysis, communication, teamwork, project management. Gain experience through internships, placements, open-source contributions and outreach. Build networks (conferences, IOP, LinkedIn). Professional accreditation (Chartered Physicist, CPhys). Careers are rarely linear: many physicists move between sectors. Mentors and career services help navigate options.
E: Skills = physics knowledge + computing + communication + problem-solving :: employability formula
X: Which skills transfer from a particle physics PhD to data science?
> Large-scale data analysis, statistics and machine learning, Python/C++, working in big collaborations, communicating results
X: How can an undergraduate explore careers?
> Internships, research placements, career fairs, informational interviews, joining societies (IOP), and projects with industry
K: Physics leads to diverse careers in academia, industry, computing, medicine, finance and policy; transferable skills and networks matter.
!: Academia is only one path; most physics graduates build successful careers outside it.
T: Research software engineer | A professional who develops and maintains software for research, combining coding and scientific expertise.
T: CPhys | Chartered Physicist, a professional accreditation from the Institute of Physics.
T: Transferable skills | Skills such as programming, data analysis, communication, teamwork and project management valued across sectors.
SUM: Physics leads to diverse careers in academia, industry, computing, medicine, finance and policy.
SUM: Transferable skills and networks matter, and careers are rarely linear.
SUM: Academia is only one path; most physics graduates build successful careers outside it.
EV: established | Physics leads to diverse careers in academia, industry, computing, medicine, finance and policy
SRC: Newman M., Computational Physics, CreateSpace | secondary | 2013
SRC: Chalmers A.F., What Is This Thing Called Science?, 4th edition, Open University Press | secondary | 2013
Q: What is a research software engineer? | A professional who develops and maintains software for research, combining coding and scientific expertise.
Q: What is CPhys? | Chartered Physicist, a professional accreditation from the Institute of Physics.
M1#physics-u54-20-q1: A common route into medical physics is: | Clinical scientist training | Training in patent law | Training in finance | Training in journalism | Accredited training scheme.
M2#physics-u54-20-q2: The most transferable skill from physics is often: | Quantitative problem-solving | Memorising physical constants | Lab safety procedures only | Neat handwriting | Valued widely.
`;
