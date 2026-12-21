"""Health 01, foundations of health and wellbeing."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("health", "u01")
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


# u01-01 What is health
table("u01-01", "hlth-negative-positive", "Negative or positive definitions",
      "Each definition leads to different priorities.",
      "Two columns. Negative: absence of disease, simple and measurable, points to treatment, ignores how people feel. Positive: WHO 1946, complete physical, mental and social well-being, points to prevention and wellbeing, 'complete' is criticised.",
      ["Negative.", "Positive."],
      ["negative definition", "positive definition", "World Health Organization"],
      [("Negative", "Positive"), ("Absence of disease", "Complete well-being (WHO)"), ("Simple, measurable", "Includes mental, social"), ("Points to treatment", "Points to prevention")])

stack("u01-01", "hlth-definitions-timeline", "Definitions of health over time",
      "Huber's definition lets a person with a chronic condition be healthy.",
      "In order: WHO 1946, complete well-being; Seedhouse 1986, foundation for achieving potential; Blaxter 1990, lay definitions; Huber 2011, ability to adapt and self manage.",
      ["WHO 1946.", "Seedhouse 1986.", "Blaxter 1990.", "Huber 2011."],
      ["Huber", "Seedhouse", "Blaxter", "ability to adapt and to self manage"],
      [("WHO, 1946", "complete well-being"), ("Seedhouse, 1986", "foundation for potential"), ("Blaxter, 1990", "lay definitions"), ("Huber, 2011", "ability to adapt, self manage")], "later")

radial("u01-01", "hlth-lay-definitions", "Blaxter's lay definitions",
       "Younger people stressed fitness; older people stressed function and coping.",
       "Centre: health is. Arms: not being ill; a reserve of strength; physical fitness and energy; being able to function; psychosocial wellbeing.",
       ["Not ill.", "Reserve.", "Fitness.", "Function.", "Wellbeing."],
       ["Lay", "reserve of strength", "psychosocial wellbeing", "Health and Lifestyle Survey"],
       "Health is…", [("Not being ill", None), ("A reserve", "of strength"), ("Fitness, energy", None), ("Function", "do your job"), ("Psychosocial wellbeing", None)])

# u01-02 models
radial("u01-02", "hlth-biopsychosocial", "The biopsychosocial model",
       "Engel (1977): the factors influence each other.",
       "Centre: health and illness. Arms: biological, genes, physiology, infection; psychological, beliefs, mood, coping; social, relationships, income, work, culture.",
       ["Biological.", "Psychological.", "Social."],
       ["biopsychosocial model", "biological factors", "psychological factors", "social factors"],
       "Health, illness", [("Biological", "genes, infection"), ("Psychological", "beliefs, mood, coping"), ("Social", "income, work, culture")], offset=0)

table("u01-02", "hlth-three-models", "Three models compared",
      "Each model directs action at a different level.",
      "Rows: biomedical, a bodily fault, diagnose and correct, weak for chronic pain and poverty; biopsychosocial, interacting factors, treat the whole person; social, living conditions, act on policy and communities.",
      ["Biomedical.", "Biopsychosocial.", "Social."],
      ["biomedical model", "biopsychosocial model", "social model of health"],
      [("Biomedical", "Fix the bodily fault"), ("Biopsychosocial", "Treat the whole person"), ("Social", "Change living conditions")])

chain("u01-02", "hlth-stress-bp", "Factors acting on each other",
      "Stress (psychological) raises blood pressure (biological).",
      "A chain: unemployment, social; depression and stress, psychological; raised blood pressure, biological; worse health.",
      ["Unemployment.", "Stress.", "Blood pressure.", "Worse health."],
      ["unemployment", "stress", "blood pressure"],
      [("Unemployment", "social"), ("Stress, depression", "psychological"), ("Raised blood pressure", "biological")], "Worse health", endColour="bad")

table("u01-02", "hlth-impairment-disability", "Social model of disability",
      "Developed by disabled activists and Mike Oliver in the 1980s.",
      "Two rows: impairment, a difference in body or mind; disability, the barriers society creates, such as inaccessible buildings.",
      ["Impairment.", "Disability."],
      ["social model of disability", "impairment", "inaccessible buildings"],
      [("Impairment", "Difference in body or mind"), ("Disability", "Barriers society creates")])

# u01-03 wellbeing
table("u01-03", "hlth-hedonic-eudaimonic", "Two traditions of wellbeing",
      "Both are usually measured by asking people: subjective measures.",
      "Two columns. Hedonic: feeling good, positive emotions, life satisfaction. Eudaimonic: functioning well, purpose, autonomy, growth, relationships.",
      ["Hedonic.", "Eudaimonic."],
      ["Hedonic", "Eudaimonic", "subjective"],
      [("Hedonic", "Eudaimonic"), ("Feeling good", "Functioning well"), ("Positive emotions", "Purpose, autonomy"), ("Life satisfaction", "Growth, relationships")])

table("u01-03", "hlth-wellbeing-measures", "UK wellbeing measures",
      "Health-related quality of life is narrower than wellbeing.",
      "Rows: ONS4, four questions scored 0 to 10; WEMWBS, 14 statements scored 1 to 5, total 14 to 70; EQ-5D, five dimensions, index where 1 is full health and 0 as bad as dead.",
      ["ONS4.", "WEMWBS.", "EQ-5D."],
      ["ONS4", "WEMWBS", "EQ-5D", "14 to 70"],
      [("ONS4", "4 questions, 0–10"), ("WEMWBS", "14 items, total 14–70"), ("EQ-5D", "5 dimensions, 0 to 1 index")])

B.mk("u01-03", "hlth-qaly-compare", "barchart", "Which treatment gives more QALYs?",
     "6 years × 0.6 = 3.6 QALYs; 5 years × 0.8 = 4.0 QALYs.",
     "Bar chart: treatment A, 6 years at 0.6, 3.6 QALYs; treatment B, 5 years at 0.8, 4.0 QALYs. B gives more despite fewer years.",
     ["A: 3.6.", "B: 4.0."],
     terms=["quality-adjusted life year", "QALY", "0.6"],
     categories=["A: 6 y × 0.6", "B: 5 y × 0.8"], values=[3.6, 4.0], range={"y": [0, 5]}, ticks=[1, 2, 3, 4, 5],
     axisLabels=["treatment", "QALYs"], checks=[{"type": "mode", "value": "B: 5 y × 0.8", "name": "treatment B gives more QALYs"}])

# u01-04 holistic
radial("u01-04", "hlth-pies", "The PIES framework",
       "Some frameworks add spiritual and cultural aspects.",
       "Centre: the person. Arms: physical; intellectual; emotional; social.",
       ["Physical.", "Intellectual.", "Emotional.", "Social."],
       ["PIES", "Physical", "Intellectual", "Emotional"],
       "Person", [("Physical", "fitness, sleep, pain"), ("Intellectual", "learning, memory"), ("Emotional", "self-esteem, mood"), ("Social", "relationships, belonging")])

table("u01-04", "hlth-stroke-pies", "Kofi's stroke across PIES",
      "Because the aspects interact, treating only one can fail.",
      "Rows: physical, weak right arm; intellectual, speech and communication affected; emotional, frustration, low mood; social, isolation, loss of work or roles.",
      ["Physical.", "Intellectual.", "Emotional.", "Social."],
      ["stroke", "speech"],
      [("Physical", "Weak right arm"), ("Intellectual", "Speech affected"), ("Emotional", "Frustration, low mood"), ("Social", "Isolation, lost roles")])

radial("u01-04", "hlth-personalised-care", "Personalised care",
       "NHS England's Comprehensive Model of Personalised Care (2019).",
       "Centre: personalised care. Arms: shared decision-making; personalised care and support planning; social prescribing.",
       ["Shared decisions.", "Care planning.", "Social prescribing."],
       ["Person-centred care", "shared decision-making", "social prescribing"],
       "Personalised care", [("Shared decisions", None), ("Care, support planning", None), ("Social prescribing", None)], offset=0)

# u01-05 determinants
stack("u01-05", "hlth-rainbow", "The Dahlgren–Whitehead rainbow",
      "Individual behaviour sits inside wider conditions that shape it.",
      "Layers from outside in: general socioeconomic, cultural and environmental conditions; living and working conditions; social and community networks; individual lifestyle factors; age, sex and constitutional factors at the centre.",
      ["Socioeconomic.", "Living, working.", "Networks.", "Lifestyle.", "Age, sex, heredity."],
      ["Dahlgren", "Individual lifestyle factors", "Social and community networks", "Living and working conditions"],
      [("Socioeconomic, cultural, environmental", "economy, laws, norms"), ("Living, working conditions", "housing, work, education"),
       ("Social, community networks", "family, friends"), ("Individual lifestyle", "smoking, diet, activity"), ("Age, sex, heredity", "cannot change")], "towards the person")

table("u01-05", "hlth-lee-determinants", "Classifying Lee's determinants",
      "Many modifiable determinants are structural: changed only by policy.",
      "Rows: family history, fixed; smoking, modifiable lifestyle; night shifts, working conditions; flat near a main road, environment, air quality.",
      ["Fixed.", "Lifestyle.", "Work.", "Environment."],
      ["Fixed", "Modifiable", "structural"],
      [("Family history", "Fixed"), ("Smoking", "Modifiable: lifestyle"), ("Night shifts", "Working conditions"), ("Main road flat", "Environment: air")])

B.mk("u01-05", "hlth-mcginnis", "barchart", "What drives premature death? (McGinnis, 2002)",
     "Rough US estimates; categories overlap, but health care alone is a minority.",
     "Bar chart of share of premature death: behaviour 40%; genetics 30%; social circumstances 15%; medical care 10%; environment 5%.",
     ["Behaviour 40.", "Genetics 30.", "Social 15.", "Care 10.", "Environment 5."],
     terms=["McGinnis", "40%", "medical care"],
     categories=["behaviour", "genetics", "social", "care", "environment"], values=[40, 30, 15, 10, 5], range={"y": [0, 40]}, ticks=[10, 20, 30, 40],
     axisLabels=["factor", "% of premature death"], checks=[{"type": "mode", "value": "behaviour", "name": "behaviour is the largest share"}])

# u01-06 inequalities
B.mk("u01-06", "hlth-deprivation-gap", "barchart", "Life expectancy gap: least vs most deprived tenth",
     "People in the most deprived tenth also spend close to two decades fewer years in good health.",
     "Bar chart of the gap in life expectancy between the least and most deprived tenths in England: men about 10 years; women about 8 years.",
     ["Men about 10.", "Women about 8."],
     terms=["social gradient", "most deprived tenth"],
     categories=["men", "women"], values=[10, 8], range={"y": [0, 12]}, ticks=[2, 4, 6, 8, 10, 12],
     axisLabels=["sex", "years shorter"], checks=[{"type": "mode", "value": "men", "name": "the gap is larger for men"}])

table("u01-06", "hlth-black-report", "The Black Report's four explanations",
      "The report saw materialist explanations as the most important.",
      "Rows: artefact, a product of measurement, rejected; selection, illness causes downward drift, small part; cultural or behavioural, some of the gap but shaped by circumstance; materialist or structural, income, housing, work, most important.",
      ["Artefact.", "Selection.", "Behavioural.", "Materialist."],
      ["Black Report", "Artefact", "Materialist/structural", "Cultural/behavioural"],
      [("Artefact", "Measurement; rejected"), ("Selection", "Ill health drifts down; small"), ("Cultural, behavioural", "Some; shaped by circumstance"), ("Materialist", "Most important")])

table("u01-06", "hlth-inverse-care", "The inverse care law in two practices",
      "Tudor Hart (1971): good care varies inversely with need.",
      "Two columns: practice A, affluent, lower need, five GPs; practice B, deprived, far more long-term conditions, five GPs. Equal staffing means less care per unit of need in B. Proportionate universalism scales services to disadvantage.",
      ["Practice A.", "Practice B."],
      ["inverse care law", "Proportionate universalism", "Core20PLUS5"],
      [("Practice A", "Practice B"), ("Affluent", "Deprived"), ("Lower need", "Much higher need"), ("5 GPs", "5 GPs: less per need")])

# u01-07 lifestyle
table("u01-07", "hlth-lifestyle-guidelines", "UK lifestyle guidance",
      "Smoking is the largest single preventable cause of death.",
      "Rows: smoking, stop at any age; diet, Eatwell, at least five fruit and vegetables a day; activity, 150 minutes moderate or 75 vigorous, strength on two days; alcohol, no more than 14 units a week over three or more days.",
      ["Smoking.", "Diet.", "Activity.", "Alcohol."],
      ["Eatwell Guide", "150 minutes", "14 units"],
      [("Smoking", "Stop at any age"), ("Diet", "5 a day, more fibre"), ("Activity", "150 min moderate a week"), ("Alcohol", "≤14 units a week")])

B.mk("u01-07", "hlth-epic-norfolk", "barchart", "EPIC-Norfolk: four healthy behaviours",
     "None of the four: about four times the death rate, like being 14 years older.",
     "Bar chart of relative death rate: all four healthy behaviours 1; none of the four about 4.",
     ["All four: 1.", "None: about 4."],
     terms=["EPIC-Norfolk", "four times the death rate", "14 years older"],
     categories=["all four", "none"], values=[1, 4], range={"y": [0, 4]}, ticks=[1, 2, 3, 4],
     axisLabels=["healthy behaviours", "relative death rate"], checks=[{"type": "mode", "value": "none", "name": "none of the four has the highest death rate"}])

chain("u01-07", "hlth-lifestyle-drift", "Lifestyle drift",
      "Population measures often change behaviour more than advice does.",
      "A sequence: policy recognises social determinants; drifts toward individual behaviour; campaigns aimed at individuals; structural causes left untouched.",
      ["Recognise determinants.", "Drift.", "Campaigns.", "Causes untouched."],
      ["lifestyle drift", "smoke-free laws", "soft drinks industry levy"],
      [("Recognise social determinants", None), ("Drift to individuals", None), ("Advice campaigns", None)], "Structural causes untouched", endColour="bad")

# u01-08 wider determinants
table("u01-08", "hlth-housing-harms", "How housing harms health",
      "Awaab's Law requires social landlords to fix damp and mould within set limits.",
      "Rows: cold homes, respiratory and cardiovascular illness; damp and mould, asthma in children; overcrowding, infection, poor sleep; homelessness, very high illness and early death.",
      ["Cold.", "Damp.", "Overcrowding.", "Homelessness."],
      ["Cold homes", "Damp and mould", "Overcrowding", "Awaab's Law"],
      [("Cold homes", "Heart, lung illness"), ("Damp, mould", "Childhood asthma"), ("Overcrowding", "Infection, poor sleep"), ("Homelessness", "Early death")])

table("u01-08", "hlth-work-quality", "Good and bad work",
      "Waddell and Burton (2006): work is generally good for health.",
      "Two columns. Good work: income, structure, contact, purpose. Poor work: insecure, low-paid, low control, high demands, linked with stress, musculoskeletal disorders, heart disease.",
      ["Good.", "Poor."],
      ["Waddell and Burton", "low control", "unemployment"],
      [("Good work", "Poor work"), ("Income, structure", "Insecure, low-paid"), ("Contact, purpose", "Low control, high demand"), ("Better health", "Stress, heart disease")])

radial("u01-08", "hlth-asthma-estate", "Why more asthma on one estate?",
       "Air pollution is the largest environmental risk to public health in the UK.",
       "Centre: asthma admissions. Arms: damp and mould; traffic pollution, PM2.5 and NO2; cold homes; overcrowding; deprivation and access to care.",
       ["Damp.", "Pollution.", "Cold.", "Overcrowding.", "Deprivation."],
       ["Air pollution", "nitrogen dioxide", "Damp and mould"],
       "Asthma", [("Damp, mould", None), ("Traffic pollution", "PM₂.₅, NO₂"), ("Cold homes", None), ("Overcrowding", None), ("Deprivation", "access to care")])

# u01-09 health info
stack("u01-09", "hlth-info-questions", "Questions to ask of health claims",
      "The PIF TICK marks reliable health information producers.",
      "A checklist: who is saying it; what is the evidence; how big is the effect, absolute or relative; is it up to date and balanced; who funded it.",
      ["Who.", "Evidence.", "Effect size.", "Balance.", "Funding."],
      ["Who is saying it?", "What is the evidence?", "Who funded it?"],
      [("Who says it?", None), ("What evidence?", "trial, cohort, animal, story"), ("How big?", "absolute or relative"), ("Balanced?", "harms, uncertainty"), ("Who funded it?", None)], "check each")

chain("u01-09", "hlth-exaggeration-chain", "Where exaggeration starts",
      "Sumner (2014): most exaggeration began before journalists were involved.",
      "A sequence: study, often correlational or in animals; press release adds causal claims or advice; news story repeats and amplifies; headline.",
      ["Study.", "Press release.", "News.", "Headline."],
      ["press releases", "causal claims", "animal research"],
      [("Study", "correlational or animal"), ("Press release", "causal claim, advice"), ("News story", "more likely exaggerated")], "Misleading headline", endColour="bad")

table("u01-09", "hlth-mis-dis", "Misinformation or disinformation",
      "Corrections work best when they explain why the claim is wrong and give an alternative.",
      "Two rows: misinformation, false or misleading, shared without intent to deceive; disinformation, deliberately false.",
      ["Misinformation.", "Disinformation."],
      ["Misinformation", "disinformation", "MMR"],
      [("Misinformation", "False, no intent"), ("Disinformation", "Deliberately false")])

# u01-10 evidence
stack("u01-10", "hlth-evidence-pyramid", "The hierarchy of evidence",
      "Ranked by how well each design protects against bias, for treatment questions.",
      "From strongest: systematic reviews and meta-analyses; randomised controlled trials; cohort studies; case–control studies; case series and reports; expert opinion.",
      ["Reviews.", "RCTs.", "Cohort.", "Case–control.", "Case series.", "Opinion."],
      ["Systematic reviews and meta-analyses", "Randomised controlled trials", "Cohort studies", "Expert opinion"],
      [("Systematic reviews", "meta-analyses"), ("RCTs", "randomised"), ("Cohort", "followed forward"), ("Case–control", "looks back"), ("Case series", None), ("Expert opinion", None)], "more bias")

table("u01-10", "hlth-grade", "GRADE: rating certainty",
      "Certainty is rated high, moderate, low or very low.",
      "Two columns: rate down for risk of bias, inconsistency, indirectness, imprecision, publication bias; rate up (observational) for very large effect or dose–response. RCTs start high, observational starts low.",
      ["Down.", "Up."],
      ["GRADE", "publication bias", "dose–response"],
      [("Start: RCTs high", "Start: observational low"), ("Down: bias, inconsistency", "Up: very large effect"), ("Down: indirect, imprecise", "Up: dose–response"), ("Down: publication bias", "Certainty rises")])

table("u01-10", "hlth-question-design", "Matching design to question",
      "A large good cohort can beat a small poor RCT.",
      "Rows: does a treatment work, RCT or systematic review; rare or long-term harms, observational cohort; causes of disease, cohort or case–control; experience and acceptability, qualitative research.",
      ["Treatment.", "Harms.", "Causes.", "Experience."],
      ["observational studies", "qualitative research", "prognosis"],
      [("Does it work?", "RCT, systematic review"), ("Rare harms?", "Observational"), ("Causes?", "Cohort, case–control"), ("Experience?", "Qualitative")])

# u01-11 risk
B.mk("u01-11", "hlth-processed-meat", "barchart", "18% higher, but of what?",
     "An 18% relative increase on 6 in 100 is about 1 extra case per 100.",
     "Bar chart of lifetime colorectal cancer risk per 100 people: without processed meat 6; with 50 g a day about 7.1.",
     ["6 per 100.", "About 7 per 100."],
     terms=["processed meat", "18%", "6 in 100"],
     categories=["no daily processed meat", "50 g a day"], values=[6, 7.1], range={"y": [0, 10]}, ticks=[2, 4, 6, 8, 10],
     axisLabels=["intake", "cases per 100"], checks=[{"type": "mode", "value": "50 g a day", "name": "risk is higher with 50 g a day"}])

table("u01-11", "hlth-nnt-worked", "From a trial to NNT",
      "10% on placebo vs 6% on drug over five years.",
      "Rows: absolute risk reduction 10% minus 6% is 4%; relative risk reduction 4 divided by 10 is 40%; number needed to treat 1 divided by 0.04 is 25.",
      ["ARR 4%.", "RRR 40%.", "NNT 25."],
      ["Absolute risk reduction", "Relative risk reduction", "Number needed to treat"],
      [("ARR", "10% − 6% = 4%"), ("RRR", "4 ÷ 10 = 40%"), ("NNT", "1 ÷ 0.04 = 25")])

radial("u01-11", "hlth-risk-communication", "Communicating risk well",
       "NICE NG197 (2021) recommends these methods.",
       "Centre: clear risk. Arms: natural frequencies; same denominator; stated time; benefits and harms; icon arrays.",
       ["Frequencies.", "Denominator.", "Time.", "Both sides.", "Icons."],
       ["natural frequencies", "Icon arrays", "same denominator"],
       "Clear risk", [("Natural frequencies", "7 in 100"), ("Same denominator", None), ("Stated time", None), ("Benefits and harms", None), ("Icon arrays", None)])

# u01-12 screening
table("u01-12", "hlth-screen-2x2", "Screening 10,000 people",
      "Sensitivity 90%, specificity 95%, prevalence 1%: PPV is only about 15%.",
      "Rows: true positives 90; false negatives 10; false positives 495; true negatives 9,405; PPV 90 divided by 585, about 15%.",
      ["TP 90.", "FN 10.", "FP 495.", "TN 9405.", "PPV 15%."],
      ["Sensitivity", "Specificity", "positive predictive value"],
      [("True positives", "90"), ("False negatives", "10"), ("False positives", "495"), ("True negatives", "9,405"), ("PPV", "90 ÷ 585 ≈ 15%")])

table("u01-12", "hlth-uk-screening", "UK screening programmes",
      "The UK National Screening Committee advises which to offer.",
      "Rows: bowel, FIT every two years, 50 to 74; breast, mammography every three years, 50 to 71; cervical, HPV test, 25 to 64; AAA, one scan for men at 65.",
      ["Bowel.", "Breast.", "Cervical.", "AAA."],
      ["Bowel cancer", "Breast cancer", "Cervical screening", "Abdominal aortic aneurysm"],
      [("Bowel", "FIT, 2-yearly, 50–74"), ("Breast", "Mammogram, 3-yearly, 50–71"), ("Cervical", "HPV test, 25–64"), ("AAA", "One scan, men at 65")])

B.mk("u01-12", "hlth-breast-overdiagnosis", "barchart", "Breast screening: benefit and harm",
     "Per 10,000 women invited from 50 for 20 years (Independent UK Panel, 2012).",
     "Bar chart: breast cancer deaths prevented about 43; women overdiagnosed about 129.",
     ["Prevented 43.", "Overdiagnosed 129."],
     terms=["overdiagnosis", "43 deaths", "129 women"],
     categories=["deaths prevented", "overdiagnosed"], values=[43, 129], range={"y": [0, 140]}, ticks=[20, 40, 60, 80, 100, 120, 140],
     axisLabels=["outcome", "per 10,000 invited"], checks=[{"type": "mode", "value": "overdiagnosed", "name": "overdiagnoses outnumber deaths prevented"}])

# u01-13 measuring
table("u01-13", "hlth-crude-rate", "Crude mortality rate",
      "Rates are age-standardised to compare places fairly.",
      "Rows: deaths 640; population 80,000; 640 divided by 80,000 is 0.008; times 100,000 gives 800 per 100,000.",
      ["640.", "80,000.", "0.008.", "800."],
      ["crude mortality rate", "age-standardised"],
      [("Deaths", "640"), ("Population", "80,000"), ("Divide", "0.008"), ("× 100,000", "800 per 100,000")])

B.mk("u01-13", "hlth-life-expectancy", "barchart", "UK life expectancy at birth, 2020–22",
     "Healthy life expectancy is much lower, in the early 60s in England.",
     "Bar chart: males 78.6 years; females 82.6 years.",
     ["Males 78.6.", "Females 82.6."],
     terms=["Life expectancy at birth", "78.6", "82.6", "Healthy life expectancy"],
     categories=["males", "females"], values=[78.6, 82.6], range={"y": [0, 90]}, ticks=[15, 30, 45, 60, 75, 90],
     axisLabels=["sex", "years"], checks=[{"type": "mode", "value": "females", "name": "females live longer"}])

table("u01-13", "hlth-morbidity-measures", "Measures of illness",
      "One DALY is one lost year of healthy life.",
      "Rows: incidence, new cases in a period; prevalence, all existing cases at a time; DALY, years of life lost plus years lived with disability.",
      ["Incidence.", "Prevalence.", "DALY."],
      ["incidence", "prevalence", "disability-adjusted life year"],
      [("Incidence", "New cases in a period"), ("Prevalence", "All cases at a time"), ("DALY", "YLL + YLD")])

# u01-14 causes
table("u01-14", "hlth-causes-death", "Leading causes of death",
      "Heart disease and stroke deaths have fallen by more than half since the 1970s.",
      "Rows: dementia and Alzheimer's, leading single cause, especially women; ischaemic heart disease, leading for men; cancers, about a quarter; circulatory, about a quarter; respiratory, next.",
      ["Dementia.", "IHD.", "Cancers.", "Circulatory.", "Respiratory."],
      ["dementia and Alzheimer's disease", "Ischaemic heart disease", "cancers", "circulatory diseases"],
      [("Dementia", "Top single cause; women"), ("Ischaemic heart disease", "Top for men"), ("Cancers", "About a quarter"), ("Circulatory", "About a quarter"), ("Respiratory", "Next")])

radial("u01-14", "hlth-yld-causes", "Leading causes of disability",
       "Many conditions that cause the most disability rarely kill.",
       "Centre: years lived with disability. Arms: low back pain; depression and anxiety; headache; musculoskeletal; falls; hearing loss; diabetes.",
       ["Back pain.", "Depression.", "Headache.", "MSK.", "Falls.", "Hearing.", "Diabetes."],
       ["years lived with disability", "low back pain", "depressive and anxiety disorders"],
       "Disability", [("Low back pain", None), ("Depression, anxiety", None), ("Headache", None), ("Musculoskeletal", None), ("Falls", None), ("Hearing loss", None), ("Diabetes", None)])

radial("u01-14", "hlth-risk-factors", "Leading risk factors",
       "Around a fifth of UK deaths are classed as avoidable.",
       "Centre: lost healthy life. Arms: tobacco; high BMI; high blood pressure; diet; high blood sugar; alcohol; air pollution.",
       ["Tobacco.", "BMI.", "BP.", "Diet.", "Sugar.", "Alcohol.", "Air."],
       ["risk factors", "tobacco", "avoidable"],
       "Risk factors", [("Tobacco", None), ("High BMI", None), ("Blood pressure", None), ("Diet", None), ("Blood sugar", None), ("Alcohol", None), ("Air pollution", None)])

B.save()
