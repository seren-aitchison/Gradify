"""Health 09, public health and epidemiology."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("health", "u09")
CS = ("a1", "a3", "a4", "a5", "a2", "muted")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def table(lesson, id, title, caption, alt, desc, terms, rows, colours=CS):
    blocks = []
    for r, (a, b) in enumerate(rows):
        c = colours[r % len(colours)]
        blocks += [{"label": a, "col": 0, "row": r, "colour": c}, {"label": b, "col": 1, "row": r, "colour": c}]
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms,
         cols=2, rows=len(rows), cover=True, rowH=54, narrowGrid=True, narrowRowH=66, blocks=blocks)


def row(lesson, id, title, caption, alt, desc, terms, items, rowH=120):
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms, cols=len(items), rows=1, cover=True, rowH=rowH,
         blocks=[{"label": l, **({"note": n} if n else {}), "col": i, "row": 0, "colour": c or CS[i % 6]} for i, (l, n, c) in enumerate(items)])


def chain(lesson, id, title, caption, alt, desc, terms, steps, end, kind="chain", endColour=None):
    B.mk(lesson, id, "process", title, caption, alt, desc, terms=terms, kind=kind, end=end,
         **({"endColour": endColour} if endColour else {}),
         steps=[{"label": l, **({"note": n} if n else {})} for l, n in steps])


def radial(lesson, id, title, caption, alt, desc, terms, centre, arms, inward=True, offset=45):
    B.mk(lesson, id, "radial", title, caption, alt, desc, terms=terms, count=len(arms) + 1, inward=inward,
         centre={"label": centre}, arms=spread([{"label": l, **({"note": n} if n else {})} for l, n in arms], offset))


def stack(lesson, id, title, caption, alt, desc, terms, items, arrow):
    B.mk(lesson, id, "layers", title, caption, alt, desc, terms=terms, shape="stack", count=len(items), arrowLabel=arrow,
         expect=[l for l, _ in items], items=[{"label": l, "detail": d, "colour": CS[i % 6]} for i, (l, d) in enumerate(items)])


# u09-01
row("u09-01", "hlth-ph-three-ideas", "Public health in three ideas",
    "Acheson (1988): the science and art of preventing disease, prolonging life and promoting health through the organised efforts of society.",
    "Three blocks: prevention; populations; collective action.",
    ["Prevention.", "Populations.", "Collective action."],
    ["prevention", "populations", "collective action", "Acheson Report"],
    [("Prevention", "before illness", None), ("Populations", "not just patients", None), ("Collective action", "society, not only individuals", None)])

table("u09-01", "hlth-patient-vs-population", "Two questions",
      "The patient of public health is the community.",
      "Two columns. Clinician: why did this person become ill; treats one patient; drugs and surgery. Public health: why does this population have so much disease; the community; epidemiology, policy, law, screening.",
      ["Clinician.", "Public health."],
      ["why did this person become ill", "epidemiology", "community"],
      [("Clinician", "Public health"), ("Why this person?", "Why this population?"), ("One patient", "The community"), ("Treatment", "Epidemiology, policy, law")])

table("u09-01", "hlth-ph-bodies-uk", "Who does public health in the UK",
      "Local authorities have led most public health work in England since 2013.",
      "Rows: England local, local authorities with directors of public health; England national, UKHSA for threats and OHID for improvement; Scotland, Public Health Scotland; Wales, Public Health Wales; Northern Ireland, Public Health Agency.",
      ["Local authorities.", "UKHSA and OHID.", "Scotland.", "Wales.", "NI."],
      ["UK Health Security Agency (UKHSA)", "Office for Health Improvement and Disparities (OHID)", "Public Health Scotland"],
      [("England, local", "Local authorities"), ("England, threats", "UKHSA"), ("England, improvement", "OHID"), ("Scotland, Wales", "PHS, Public Health Wales"), ("Northern Ireland", "Public Health Agency")])

# u09-02
chain("u09-02", "hlth-ph-timeline-19c", "The sanitary era",
      "Many of the biggest gains came from clean water and sewers.",
      "Timeline: 1842 Chadwick's report; 1848 Public Health Act; 1854 John Snow and the Broad Street pump; 1858 Great Stink and Bazalgette's sewers; 1875 Public Health Act requires sewers and clean water.",
      ["1842.", "1848.", "1854.", "1858.", "1875."],
      ["Edwin Chadwick's", "Public Health Act 1848", "Public Health Act 1875", "Bazalgette"],
      [("1842", "Chadwick's report"), ("1848", "Public Health Act"), ("1854", "Snow, Broad Street"), ("1858", "Great Stink, sewers")], "1875 Act: sewers, water", kind="sequence", endColour="good")

chain("u09-02", "hlth-snow-method", "How John Snow found the source",
      "He used data to identify the source before the germ was known.",
      "Steps: map each cholera death; see deaths cluster around the Broad Street pump; persuade authorities to remove the handle; cases fall.",
      ["Map.", "Cluster.", "Remove handle.", "Cases fall."],
      ["John Snow", "Broad Street", "pump handle"],
      [("Map deaths", "Soho, 1854"), ("Cluster at Broad Street pump", None), ("Remove pump handle", None)], "Founding of epidemiology", kind="sequence", endColour="good")

chain("u09-02", "hlth-ph-timeline-20c", "The twentieth century and after",
      "The Black Report and Marmot Review showed persistent inequalities.",
      "Timeline: 1948 NHS; 1950 Doll and Hill link smoking to lung cancer; 1980 smallpox eradicated and Black Report; 2007 smoke-free law; 2010 Marmot Review; 2021 UKHSA and OHID replace Public Health England.",
      ["1948.", "1950.", "1980.", "2007.", "2010.", "2021."],
      ["Doll and Hill", "smallpox", "Black Report", "Marmot Review"],
      [("1948", "NHS"), ("1950", "Doll and Hill"), ("1980", "smallpox gone; Black Report"), ("2007", "smoke-free law"), ("2010", "Marmot Review")], "2021: UKHSA and OHID", kind="sequence")

# u09-03
radial("u09-03", "hlth-three-domains", "Three domains of public health",
       "Used by the Faculty of Public Health.",
       "Centre: public health. Arms: health protection; health improvement; healthcare public health.",
       ["Protection.", "Improvement.", "Healthcare.",],
       ["Health protection", "Health improvement", "Healthcare public health"],
       "Public health", [("Health protection", "outbreaks, hazards"), ("Health improvement", "lifestyles, inequalities"), ("Healthcare public health", "effective, fair services")], offset=0)

table("u09-03", "hlth-tb-three-domains", "Tuberculosis needs all three",
      "Most public health problems need all three domains.",
      "Rows: health protection, tracing contacts; health improvement, better housing and reducing poverty; healthcare public health, accessible well-planned TB services.",
      ["Contacts.", "Housing.", "Services."],
      ["tuberculosis", "tracing contacts", "better housing"],
      [("Protection", "Trace contacts"), ("Improvement", "Housing, poverty"), ("Healthcare PH", "Well-planned TB services")])

table("u09-03", "hlth-domain-workforce", "Who works in each domain",
      "Skills in surveillance, evidence, policy and leadership support all three.",
      "Rows: protection, UKHSA teams, environmental health officers, infection control nurses; improvement, health trainers, community workers, councils; healthcare, consultants advising integrated care boards.",
      ["Protection staff.", "Improvement staff.", "Healthcare staff."],
      ["environmental health officers", "health trainers", "integrated care boards"],
      [("Protection", "EHOs, infection control"), ("Improvement", "Health trainers, councils"), ("Healthcare PH", "Advise ICBs")])

# u09-04
stack("u09-04", "hlth-prevention-levels", "Levels of prevention",
      "Quaternary prevention protects people from over-medicalisation.",
      "In order: primary stops disease starting, such as vaccination; secondary detects early, such as screening; tertiary reduces impact, such as rehabilitation; quaternary avoids unnecessary treatment.",
      ["Primary.", "Secondary.", "Tertiary.", "Quaternary."],
      ["Primary prevention", "Secondary prevention", "Tertiary prevention", "quaternary prevention"],
      [("Primary", "stop it starting: vaccination"), ("Secondary", "find it early: screening"), ("Tertiary", "limit impact: rehab"), ("Quaternary", "avoid overtreatment")], "disease progresses")

table("u09-04", "hlth-wilson-jungner", "Wilson and Jungner (1968)",
      "The UK National Screening Committee advises which programmes run.",
      "Rows: important health problem; recognisable early stage; accepted treatment; suitable acceptable test; cost balanced against benefit.",
      ["Important.", "Early stage.", "Treatment.", "Test.", "Cost."],
      ["Wilson and Jungner", "recognisable early stage", "accepted treatment"],
      [("Condition", "Important problem"), ("Natural history", "Recognisable early stage"), ("Treatment", "Accepted"), ("Test", "Suitable, acceptable"), ("Cost", "Balanced against benefit")])

table("u09-04", "hlth-screen-outcomes", "Screening outcomes",
      "Sensitivity: share of the diseased correctly found. Specificity: share of the healthy correctly cleared.",
      "Two-by-two: diseased and test positive, true positive; diseased and test negative, false negative, false reassurance; healthy and test positive, false positive, anxiety; healthy and test negative, true negative.",
      ["True positive.", "False negative.", "False positive.", "True negative."],
      ["False positives", "false negatives", "sensitivity", "specificity"],
      [("Has disease", "No disease"), ("Test +: true positive", "Test +: false positive"), ("Test −: false negative", "Test −: true negative"), ("→ sensitivity", "→ specificity")])

# u09-05
radial("u09-05", "hlth-ottawa-areas", "Ottawa Charter: five action areas",
       "Three strategies: advocate, enable, mediate.",
       "Centre: health promotion. Arms: healthy public policy; supportive environments; community action; personal skills; reorient health services.",
       ["Policy.", "Environments.", "Community.", "Skills.", "Services."],
       ["healthy public policy", "supportive environments", "community action", "personal skills", "reorient health services"],
       "Health promotion", [("Healthy public policy", None), ("Supportive environments", None), ("Community action", None), ("Personal skills", None), ("Reorient services", None)], offset=0)

row("u09-05", "hlth-ottawa-strategies", "Three strategies",
    "Prerequisites for health include peace, shelter, education, food and income.",
    "Three blocks: advocate for health; enable people to reach full potential; mediate between interests.",
    ["Advocate.", "Enable.", "Mediate."],
    ["advocate", "enable", "mediate"],
    [("Advocate", "speak for health", None), ("Enable", "full health potential", None), ("Mediate", "between interests", None)])

stack("u09-05", "hlth-hp-approaches", "Five approaches to health promotion",
      "From changing individuals to changing society.",
      "From individual to structural: medical; behaviour change; educational; empowerment; social change.",
      ["Medical.", "Behaviour.", "Educational.", "Empowerment.", "Social change."],
      ["Medical", "Behaviour change", "Educational", "Empowerment", "Social change"],
      [("Medical", "screening, vaccination"), ("Behaviour change", "individuals"), ("Educational", "knowledge, skills"), ("Empowerment", "communities act"), ("Social change", "taxes, laws")], "more structural")

# u09-06
B.mk("u09-06", "hlth-rose-shift", "graph", "Shifting the whole distribution",
     "A small fall in everyone's blood pressure prevents more cases than treating only the high-risk tail.",
     "Graph of the population distribution of systolic blood pressure: a bell curve centred on 130 and a second curve shifted down to 125; the high-risk tail above 160 shrinks.",
     ["Two bell curves.", "Shifted curve has a smaller tail.", "Small change for everyone."],
     terms=["Population approach", "shift the whole distribution", "High-risk approach"],
     range={"x": [80, 190], "y": [0, 3]}, ticks=[[100, 120, 140, 160, 180], [1, 2, 3]], height=[340, 320], xLabelBelow=True,
     axisLabels=["systolic BP (mmHg)", "% of people"],
     curves=[{"expr": "2.66*exp(-((x-130)^2)/450)", "colour": "a2", "label": "now", "labelAt": [150, 2.4]},
             {"expr": "2.66*exp(-((x-125)^2)/450)", "colour": "a1", "label": "after", "labelAt": [100, 2.4]}],
     marks=[{"x": 160, "label": "high risk"}],
     checks=[{"type": "max", "expr": "2.66*exp(-((x-130)^2)/450)", "domain": [80, 190], "x": 130, "y": 2.66, "name": "current curve peaks at 130"},
             {"type": "max", "expr": "2.66*exp(-((x-125)^2)/450)", "domain": [80, 190], "x": 125, "y": 2.66, "name": "shifted curve peaks at 125"}])

table("u09-06", "hlth-two-approaches", "High-risk or population approach?",
      "Rose: the population approach is usually more powerful.",
      "Two columns. High-risk: treat people with very high blood pressure, easy to justify, misses most cases. Population: cut salt in processed food, prevents many cases, little gain to each person.",
      ["High-risk.", "Population."],
      ["High-risk approach", "Population approach", "Geoffrey Rose"],
      [("High-risk", "Population"), ("Treat the tail", "Shift everyone"), ("Easy to justify", "Each gains little"), ("Misses most cases", "Prevents many cases")])

row("u09-06", "hlth-proportionate-universalism", "Proportionate universalism",
    "Marmot Review (2010): universal action, scaled to disadvantage.",
    "Three blocks of increasing support: least deprived, universal offer; middle, more support; most deprived, most intensive support.",
    ["Universal.", "More.", "Most."],
    ["proportionate universalism", "universal", "disadvantage"],
    [("Least deprived", "universal offer", "a3"), ("Middle", "more support", "a4"), ("Most deprived", "most intensive", "a2")])

# u09-07
table("u09-07", "hlth-incidence-prevalence", "Incidence versus prevalence",
      "Incidence measures risk; prevalence measures burden.",
      "Two columns. Incidence: new cases over a period divided by population at risk, measures risk. Prevalence: all existing cases at a point divided by total population, measures burden for planning.",
      ["Incidence.", "Prevalence."],
      ["Incidence", "Prevalence", "population at risk"],
      [("Incidence", "Prevalence"), ("New cases", "All existing cases"), ("÷ population at risk", "÷ total population"), ("Risk", "Burden")])

chain("u09-07", "hlth-bath-analogy", "The bath analogy",
      "Prevalence rises if more flows in or less flows out.",
      "Steps: tap, incidence, new cases flow in; bath, prevalence, people with disease now; plughole, recovery or death flows out.",
      ["Tap.", "Bath.", "Plughole."],
      ["bath", "incidence", "prevalence", "plughole"],
      [("Tap: incidence", "new cases in"), ("Bath: prevalence", "cases now"), ("Plughole", "recover or die")], "Level = in minus out", kind="sequence")

B.mk("u09-07", "hlth-prev-duration", "graph", "Prevalence ≈ incidence × duration",
     "Better treatment that keeps people alive longer raises prevalence.",
     "Graph of prevalence against average duration for an incidence of 5 per 1,000 a year: a straight line; 10 years gives 50 per 1,000.",
     ["Straight line.", "10 years gives 50 per 1,000."],
     terms=["incidence × average duration", "raises"],
     range={"x": [0, 20], "y": [0, 100]}, ticks=[[5, 10, 15, 20], [25, 50, 75, 100]], height=[340, 320], xLabelBelow=True,
     axisLabels=["average duration (years)", "prevalence per 1,000"],
     curves=[{"expr": "5*x", "colour": "a1"}], points=[{"x": 10, "y": 50, "label": "10 years"}],
     checks=[{"type": "point", "expr": "5*x", "x": 10, "y": 50, "name": "5 a year for 10 years gives 50 per 1,000"}])

# u09-08
B.mk("u09-08", "hlth-crude-vs-standardised", "barchart", "Crude versus age-standardised",
     "Seaside towns with many retired residents have high crude death rates.",
     "Bar chart of deaths per 1,000: seaside town crude 15, standardised 9; young city crude 7, standardised 10.",
     ["Seaside crude high.", "Standardised lower.", "City reverses."],
     terms=["crude rate", "age-standardised rate", "Seaside towns"],
     categories=["seaside crude", "seaside std", "city crude", "city std"], values=[15, 9, 7, 10], range={"y": [0, 16]}, ticks=[4, 8, 12, 16],
     axisLabels=["rate", "deaths per 1,000 (illustrative)"], checks=[{"type": "mode", "value": "seaside crude", "name": "seaside crude rate is highest"}])

table("u09-08", "hlth-direct-indirect", "Direct and indirect standardisation",
      "The European Standard Population 2013 is a common standard.",
      "Two columns. Direct: local age-specific rates applied to a standard population, gives age-standardised rate. Indirect: standard rates applied to local population, gives expected deaths, compared with observed as SMR.",
      ["Direct.", "Indirect."],
      ["Direct standardisation", "Indirect standardisation", "standard population"],
      [("Direct", "Indirect"), ("Local rates", "Standard rates"), ("× standard population", "× local population"), ("Age-standardised rate", "Expected → SMR")])

B.mk("u09-08", "hlth-smr", "barchart", "Reading an SMR",
     "SMR = observed ÷ expected × 100.",
     "Bar chart of SMRs: town A 80, fewer deaths than expected; England 100; town B 125, more deaths than expected.",
     ["A 80.", "Standard 100.", "B 125."],
     terms=["Standardised mortality ratio (SMR)", "observed", "expected"],
     categories=["town A", "standard", "town B"], values=[80, 100, 125], range={"y": [0, 140]}, ticks=[20, 40, 60, 80, 100, 120, 140],
     axisLabels=["area", "SMR"], marks=[{"y": 100}], checks=[{"type": "mode", "value": "town B", "name": "town B has excess deaths"}])

# u09-09
table("u09-09", "hlth-two-by-two", "The two-by-two table",
      "OR = (a × d) ÷ (b × c).",
      "Rows: exposed, a cases, c controls; unexposed, b cases, d controls; odds ratio a times d over b times c.",
      ["Exposed.", "Unexposed.", "OR."],
      ["two-by-two table", "(a × d) ÷ (b × c)", "odds ratio (OR)"],
      [("Cases", "Controls"), ("Exposed: a", "Exposed: c"), ("Unexposed: b", "Unexposed: d"), ("OR = ad", "÷ bc")])

B.mk("u09-09", "hlth-rr-example", "barchart", "Relative and attributable risk",
     "RR = 30 ÷ 10 = 3; attributable risk = 30 − 10 = 20 per 1,000.",
     "Bar chart of risk per 1,000: exposed 30; unexposed 10.",
     ["Exposed 30.", "Unexposed 10."],
     terms=["Relative risk (RR)", "Attributable risk", "risk in the exposed"],
     categories=["exposed", "unexposed"], values=[30, 10], range={"y": [0, 40]}, ticks=[10, 20, 30, 40],
     axisLabels=["group", "risk per 1,000"], checks=[{"type": "mode", "value": "exposed", "name": "risk triples in the exposed"}])

table("u09-09", "hlth-ci-reading", "Reading a confidence interval",
      "If the interval includes 1, the result is not statistically significant.",
      "Rows: RR 2.0, CI 1.5 to 2.7, significant higher risk; RR 1.3, CI 0.9 to 1.8, includes 1, not significant; RR 0.6, CI 0.4 to 0.9, protective.",
      ["Harmful.", "Not significant.", "Protective."],
      ["95% confidence interval", "statistically significant", "protective"],
      [("RR 2.0 (1.5–2.7)", "Higher risk"), ("RR 1.3 (0.9–1.8)", "Includes 1: not significant"), ("RR 0.6 (0.4–0.9)", "Protective")])

# u09-10
stack("u09-10", "hlth-evidence-hierarchy", "Hierarchy of evidence",
      "Systematic reviews and meta-analyses sit at the top.",
      "From top: systematic review and meta-analysis; RCT; cohort; case-control; cross-sectional and ecological; expert opinion.",
      ["Reviews.", "RCT.", "Cohort.", "Case-control.", "Cross-sectional.", "Opinion."],
      ["systematic review", "meta-analysis", "randomised controlled trial (RCT)", "Cohort study"],
      [("Systematic review", "meta-analysis"), ("RCT", "randomised"), ("Cohort", "follows forward"), ("Case-control", "looks back"), ("Cross-sectional, ecological", None), ("Expert opinion", None)], "weaker evidence")

table("u09-10", "hlth-cohort-vs-casecontrol", "Cohort or case-control?",
      "Case-control studies give odds ratios; cohort studies give relative risk.",
      "Two columns. Cohort: starts with exposure, follows forward, relative risk, slow and costly, poor for rare disease. Case-control: starts with disease, looks back, odds ratio, quick, good for rare disease, recall bias.",
      ["Cohort.", "Case-control."],
      ["Cohort study", "Case-control study", "recall bias"],
      [("Cohort", "Case-control"), ("Starts from exposure", "Starts from disease"), ("Relative risk", "Odds ratio"), ("Slow; poor for rare", "Quick; recall bias")])

chain("u09-10", "hlth-rct-flow", "A randomised controlled trial",
      "Randomisation balances known and unknown factors.",
      "Steps: recruit participants; randomly allocate; intervention or control, blinded where possible; compare outcomes.",
      ["Recruit.", "Randomise.", "Blind.", "Compare."],
      ["Randomisation", "Blinding", "control group"],
      [("Recruit", None), ("Randomise", "balances factors"), ("Intervention vs control", "blinded")], "Compare outcomes", kind="sequence")

# u09-11
radial("u09-11", "hlth-coffee-confounder", "A confounder",
       "Smoking is linked to both coffee drinking and lung cancer.",
       "Centre: smoking, the confounder. Arms: linked to coffee drinking; causes lung cancer; produces an apparent coffee–cancer link.",
       ["Smoking.", "Coffee.", "Lung cancer."],
       ["confounder", "coffee", "Smoking is a confounder"],
       "Smoking (confounder)", [("Coffee drinking", "more likely to smoke"), ("Lung cancer", "caused by smoking"), ("False link", "coffee → cancer?")], offset=0)

table("u09-11", "hlth-bias-confounding-chance", "Three explanations to rule out",
      "Bias cannot be fixed by a bigger sample.",
      "Rows: bias, systematic error, prevent by design; confounding, third factor, randomise, restrict, match, stratify; chance, random error, larger samples and confidence intervals.",
      ["Bias.", "Confounding.", "Chance."],
      ["Bias", "Confounding", "Chance", "stratification"],
      [("Bias", "Prevent by design"), ("Confounding", "Randomise, match, stratify"), ("Chance", "Larger samples, CIs")])

table("u09-11", "hlth-bias-types", "Types of bias",
      "Workers are healthier than the general population.",
      "Rows: selection bias, healthy worker effect; information bias, recall bias; information bias, observer bias.",
      ["Selection.", "Recall.", "Observer."],
      ["Selection bias", "healthy worker effect", "recall bias", "observer bias"],
      [("Selection bias", "Healthy worker effect"), ("Recall bias", "Cases remember more"), ("Observer bias", "Measured differently")])

# u09-12
table("u09-12", "hlth-bradford-hill", "Bradford Hill's nine viewpoints",
      "Not a checklist; only temporality is essential.",
      "Rows: strength; consistency; specificity; temporality, essential; biological gradient; plausibility; coherence; experiment; analogy.",
      ["Strength.", "Consistency.", "Specificity.", "Temporality.", "Gradient.", "Plausibility.", "Coherence.", "Experiment.", "Analogy."],
      ["Strength", "Consistency", "Temporality", "Biological gradient", "Plausibility"],
      [("Strength", "Large RR"), ("Consistency", "Repeated"), ("Specificity", "Weak test"), ("Temporality", "Essential"), ("Gradient", "Dose-response"), ("Plausibility", "Mechanism"), ("Coherence", "Fits knowledge"), ("Experiment", "Removing it helps"), ("Analogy", "Similar effects")])

B.mk("u09-12", "hlth-dose-response", "barchart", "Biological gradient: dose-response",
     "More exposure brings more risk (illustrative, based on smoking and lung cancer).",
     "Bar chart of relative risk of lung cancer by cigarettes a day: none 1; 1 to 14 about 8; 15 to 24 about 13; 25 or more about 25.",
     ["None 1.", "Light 8.", "Moderate 13.", "Heavy 25."],
     terms=["Biological gradient", "dose-response"],
     categories=["0", "1–14", "15–24", "25+"], values=[1, 8, 13, 25], range={"y": [0, 30]}, ticks=[5, 10, 15, 20, 25, 30],
     axisLabels=["cigarettes a day", "relative risk (illustrative)"], checks=[{"type": "mode", "value": "25+", "name": "heaviest smokers have highest risk"}])

chain("u09-12", "hlth-association-to-cause", "From association to cause",
      "Action often has to be taken before certainty is reached.",
      "Steps: association found; rule out bias; rule out confounding; rule out chance; weigh Bradford Hill viewpoints; judge causation.",
      ["Association.", "Bias.", "Confounding.", "Chance.", "Viewpoints."],
      ["causal", "Mendelian randomisation", "viewpoints"],
      [("Association", None), ("Bias?", None), ("Confounding?", None), ("Chance?", None), ("Weigh viewpoints", "and genetics")], "Judge causation", kind="sequence")

# u09-13
chain("u09-13", "hlth-outbreak-steps", "Investigating an outbreak",
      "Control measures often start early, before the investigation ends.",
      "Steps: confirm; define a case; find cases and draw an epidemic curve; form a hypothesis; test it; control; communicate.",
      ["Confirm.", "Define.", "Find.", "Hypothesis.", "Test.", "Control.", "Communicate."],
      ["Confirm", "Define a case", "epidemic curve", "Form a hypothesis", "Communicate"],
      [("Confirm", None), ("Define a case", None), ("Find cases", "epi curve"), ("Hypothesis", None), ("Test it", "cohort, case-control"), ("Control", None)], "Communicate", kind="sequence")

B.mk("u09-13", "hlth-epi-curve-point", "graph", "Point-source epidemic curve",
     "A sharp rise and fall within one incubation period.",
     "Graph of cases by hours after a wedding meal: a single sharp peak around 30 hours, falling to near zero by 60 hours.",
     ["Single sharp peak.", "Over within one incubation period."],
     terms=["point source", "epidemic curve", "incubation period"],
     range={"x": [0, 72], "y": [0, 25]}, ticks=[[12, 24, 36, 48, 60, 72], [5, 10, 15, 20, 25]], height=[340, 320], xLabelBelow=True,
     axisLabels=["hours after the meal", "new cases"],
     curves=[{"expr": "20*exp(-((x-30)^2)/120)", "colour": "a2"}],
     checks=[{"type": "max", "expr": "20*exp(-((x-30)^2)/120)", "domain": [0, 72], "x": 30, "y": 20, "name": "one peak at about 30 hours"}])

table("u09-13", "hlth-epi-curve-shapes", "Three epidemic curve shapes",
      "The shape hints at the source.",
      "Rows: point source, sharp rise and fall, a contaminated meal; continuous common source, plateau, contaminated water; propagated, successive waves one incubation period apart, person to person.",
      ["Point.", "Continuous.", "Propagated."],
      ["point source", "continuous common source", "Propagated"],
      [("Point source", "One sharp peak"), ("Continuous source", "Plateau"), ("Propagated", "Successive waves")])

# u09-14
table("u09-14", "hlth-surveillance-types", "Types of surveillance",
      "Information without action is not surveillance.",
      "Rows: passive, routine reports, cheap but under-reports; active, team seeks cases, complete but costly; sentinel, selected sites report in detail; syndromic, symptoms such as NHS 111 calls, early warning.",
      ["Passive.", "Active.", "Sentinel.", "Syndromic."],
      ["Passive", "Active", "Sentinel", "Syndromic"],
      [("Passive", "Cheap; under-reports"), ("Active", "Complete; costly"), ("Sentinel", "Chosen sites, detail"), ("Syndromic", "NHS 111: early warning")])

chain("u09-14", "hlth-surveillance-cycle", "The surveillance loop",
      "Ongoing, systematic, and acted on.",
      "Steps: collect data; analyse; interpret; disseminate in time; action, which generates new data.",
      ["Collect.", "Analyse.", "Interpret.", "Disseminate.", "Act."],
      ["ongoing, systematic", "timely dissemination", "Surveillance"],
      [("Collect", None), ("Analyse", None), ("Interpret", None), ("Disseminate", "timely")], "Action", kind="sequence", endColour="good")

chain("u09-14", "hlth-notification", "Notifying a disease",
      "Health Protection (Notification) Regulations 2010.",
      "Steps: doctor suspects a listed disease such as measles; notifies local health protection team without waiting for lab confirmation; team acts with contact tracing and vaccination.",
      ["Suspect.", "Notify.", "Act."],
      ["Health Protection (Notification) Regulations 2010", "without waiting for laboratory confirmation", "contact tracing"],
      [("Suspected measles", "doctor"), ("Notify HPT", "no need to wait for lab"), ("Team assesses", None)], "Contact tracing, vaccination", kind="sequence", endColour="good")

# u09-15
B.mk("u09-15", "hlth-daly-calc", "barchart", "Calculating a DALY",
     "DALY = YLL + YLD; one DALY is one lost year of healthy life.",
     "Bar chart for one example: YLL 10 years; YLD 4 years; DALY 14.",
     ["YLL 10.", "YLD 4.", "DALY 14."],
     terms=["disability-adjusted life year (DALY)", "YLL", "YLD"],
     categories=["YLL", "YLD", "DALY"], values=[10, 4, 14], range={"y": [0, 16]}, ticks=[4, 8, 12, 16],
     axisLabels=["component", "years (illustrative)"], checks=[{"type": "mode", "value": "DALY", "name": "DALY is the sum"}])

B.mk("u09-15", "hlth-epi-transition", "graph", "The epidemiological transition",
     "Many countries now face a double burden.",
     "Graph over development: share of burden from infectious disease falls while non-communicable disease rises; the curves cross midway.",
     ["Infectious falls.", "NCDs rise.", "They cross."],
     terms=["epidemiological transition", "non-communicable diseases (NCDs)", "double burden"],
     range={"x": [0, 10], "y": [0, 100]}, ticks=[[2, 4, 6, 8, 10], [25, 50, 75, 100]], height=[340, 320], xLabelBelow=True,
     axisLabels=["development →", "% of burden (illustrative)"],
     curves=[{"expr": "100-90/(1+exp(-(x-5)))", "colour": "a2", "label": "infectious", "labelAt": [8.2, 28]},
             {"expr": "10+80/(1+exp(-(x-5)))", "colour": "a1", "label": "NCDs", "labelAt": [8.5, 80]}],
     checks=[{"type": "point", "expr": "10+80/(1+exp(-(x-5)))", "x": 5, "y": 50, "name": "NCDs reach half midway"}])

table("u09-15", "hlth-burden-by-income", "Burden by income level",
      "Leading global risk factors include high blood pressure and tobacco.",
      "Two columns. Low-income: diarrhoeal disease, malaria, TB, HIV, neonatal conditions. High-income: heart disease, cancers, mental disorders, musculoskeletal conditions.",
      ["Low-income.", "High-income."],
      ["low-income countries", "high-income countries", "neonatal conditions"],
      [("Low-income", "High-income"), ("Diarrhoea, malaria", "Heart disease"), ("TB, HIV", "Cancers"), ("Neonatal conditions", "Mental, musculoskeletal")])

# u09-16
chain("u09-16", "hlth-mdg-sdg", "From MDGs to SDGs",
      "SDG 3: ensure healthy lives and promote well-being for all at all ages.",
      "Timeline: 2000 Millennium Development Goals; 2015 replaced by Sustainable Development Goals; 2030 SDG target date.",
      ["2000.", "2015.", "2030."],
      ["Millennium Development Goals", "Sustainable Development Goals (SDGs)", "SDG 3"],
      [("2000", "MDGs"), ("2015", "SDGs adopted"), ("SDG 3", "health for all")], "2030 target", kind="sequence")

radial("u09-16", "hlth-global-orgs", "Global health organisations",
       "The International Health Regulations (2005) require countries to report certain events.",
       "Centre: global health. Arms: WHO; UNICEF; Gavi; the Global Fund; World Bank and foundations; NGOs such as MSF.",
       ["WHO.", "UNICEF.", "Gavi.", "Global Fund.", "World Bank.", "NGOs."],
       ["World Health Organization (WHO)", "UNICEF", "Gavi", "Global Fund"],
       "Global health", [("WHO", "norms, emergencies"), ("UNICEF", "child health"), ("Gavi", "vaccines"), ("Global Fund", "AIDS, TB, malaria"), ("World Bank, Gates", None), ("NGOs, e.g. MSF", None)], offset=0)

row("u09-16", "hlth-uhc", "Universal health coverage",
    "Out-of-pocket payments push millions into poverty each year.",
    "Three blocks: all people; services they need of good quality; without financial hardship.",
    ["Everyone.", "Quality services.", "No hardship."],
    ["Universal health coverage (UHC)", "financial hardship", "Out-of-pocket payments"],
    [("All people", None, "a1"), ("Quality services", "they need", "a3"), ("No financial hardship", None, "a4")])

# u09-17
radial("u09-17", "hlth-climate-effects", "Climate change and health",
       "Effects fall hardest on those who contributed least: climate justice.",
       "Centre: climate change. Arms: heat; extreme weather; infectious diseases; food and water insecurity; air quality; mental health and displacement.",
       ["Heat.", "Weather.", "Infection.", "Food.", "Air.", "Mental health."],
       ["Heat", "Extreme weather", "Infectious diseases", "Air quality", "climate justice"],
       "Climate change", [("Heat", "heatwave deaths"), ("Extreme weather", "floods, fires"), ("Infections", "mosquitoes, ticks"), ("Food, water", None), ("Air quality", "ozone, smoke"), ("Mental health, displacement", None)], offset=0)

table("u09-17", "hlth-co-benefits", "Health co-benefits",
      "The NHS in England has a net zero target.",
      "Rows: active travel, cuts emissions and increases activity; cleaner energy, cuts emissions and air pollution; plant-rich diets, cuts emissions and heart disease risk.",
      ["Travel.", "Energy.", "Diet."],
      ["health co-benefits", "active travel", "net zero"],
      [("Active travel", "More activity"), ("Cleaner energy", "Less air pollution"), ("More plants, less red meat", "Less heart disease")])

table("u09-17", "hlth-climate-vulnerable", "Who is most vulnerable?",
      "Heat-associated deaths in recent hot English summers have numbered in the thousands.",
      "Rows: older people; young children; long-term conditions; outdoor workers; low incomes and low-income countries.",
      ["Older.", "Children.", "LTCs.", "Outdoor.", "Low income."],
      ["older people", "outdoor workers", "low incomes"],
      [("Older people", "Heat"), ("Young children", "Heat, infection"), ("Long-term conditions", "Heart, lung"), ("Outdoor workers", "Exposure"), ("Low income", "Least able to adapt")])

# u09-18
B.mk("u09-18", "hlth-r-growth", "graph", "Why R matters",
     "If R stays above 1, the epidemic grows; below 1 it shrinks.",
     "Graph of new cases over generations starting at 100: R 1.5 grows to about 760 by generation 5; R 0.8 falls to about 33.",
     ["R 1.5 grows.", "R 0.8 shrinks."],
     terms=["basic reproduction number (R0)", "above 1"],
     range={"x": [0, 5], "y": [0, 800]}, ticks=[[1, 2, 3, 4, 5], [200, 400, 600, 800]], height=[340, 320], xLabelBelow=True,
     axisLabels=["generation", "new cases"],
     curves=[{"expr": "100*1.5^x", "colour": "a2", "label": "R = 1.5", "labelAt": [3.2, 600]},
             {"expr": "100*0.8^x", "colour": "a1", "label": "R = 0.8", "labelAt": [3.5, 120]}],
     checks=[{"type": "point", "expr": "100*1.5^x", "x": 5, "y": 759.375, "name": "R 1.5 gives about 760 by generation 5"},
             {"type": "point", "expr": "100*0.8^x", "x": 5, "y": 32.768, "name": "R 0.8 gives about 33"}])

table("u09-18", "hlth-pandemic-response", "Preparing and responding",
      "Most new human infections are zoonoses.",
      "Rows: preparedness, surveillance, labs, stockpiles, exercises; non-pharmaceutical interventions, testing, tracing, masks, ventilation; medical countermeasures, vaccines and antivirals; communication, clear and trusted.",
      ["Prepare.", "NPIs.", "Vaccines.", "Communicate."],
      ["Preparedness", "Non-pharmaceutical interventions", "Medical countermeasures", "zoonoses"],
      [("Preparedness", "Surveillance, stockpiles"), ("NPIs", "Test, trace, ventilate"), ("Countermeasures", "Vaccines, antivirals"), ("Communication", "Clear, trusted")])

table("u09-18", "hlth-covid-lessons", "Lessons from COVID-19",
      "In 2025 WHO member states adopted a Pandemic Agreement.",
      "Two columns. Strengths: fast vaccine development, genomic surveillance. Weaknesses: early testing gaps, PPE shortages, care home deaths, unequal impacts.",
      ["Strengths.", "Weaknesses."],
      ["genomic surveillance", "care homes", "Pandemic Agreement"],
      [("Strengths", "Weaknesses"), ("Fast vaccines", "Testing gaps, PPE"), ("Genomic surveillance", "Care home deaths"), ("Inquiry under way", "Unequal impacts")])

B.save()
