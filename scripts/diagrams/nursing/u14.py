"""Nursing school 14, public health."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("nursing", "u14")
ROSE_A = "0.3325*exp(-(x-5)^2/2.88)"
ROSE_B = "0.3325*exp(-(x-4.4)^2/2.88)"
B.mk("u14-05", "nurs-population-strategy", "graph", "The population strategy shifts the whole distribution",
     "A high-risk strategy treats only the people beyond the cut-off. A population measure, such as less salt in processed food, moves everyone a little, which shrinks the high-risk tail too: Rose's prevention paradox.",
     "Two bell-shaped curves of a risk factor across the population. The second is the same shape moved slightly to the left. A dashed line marks a high-risk cut-off; the shaded tail beyond it is much smaller after the shift.",
     ["The curve shows how a risk factor is spread across a whole population; a high-risk strategy treats only those beyond the cut-off.",
      "A population strategy moves the whole curve slightly lower, so each person's risk changes only a little.",
      "In this example the shift is half a standard deviation, and the share of the population beyond the cut-off falls from about 1.9% to about 0.5%.",
      "Rose's prevention paradox: a large number of people at small risk may give rise to more cases than the small number at high risk."],
     terms=["High-risk strategy", "Population strategy", "Rose's prevention paradox", "salt"],
     labelHalo=True, range={"x": [0, 10], "y": [0, 0.42]}, ticks=[[], []], height=[340, 320], xLabelBelow=True,
     axisLabels=["risk factor level across the population", "share of people"],
     curves=[{"expr": ROSE_A, "colour": "a1", "label": "before", "labelAt": [6.2, 0.31]},
             {"expr": ROSE_B, "colour": "good", "dash": "7 5", "label": "after a population measure", "labelAt": [0.3, 0.36]}],
     areas=[{"expr": ROSE_A, "from": 7.5, "to": 10, "colour": "bad", "opacity": 0.3}],
     marks=[{"x": 7.5, "to": 0.24, "label": "high-risk cut-off"}],
     arrows=[{"from": [5, 0.38], "to": [4.4, 0.38], "colour": "good"}],
     checks=[{"type": "area", "expr": ROSE_A, "from": 0, "to": 10, "value": 1, "tol": 0.01, "name": "the curve is a whole population (area 1)"},
             {"type": "max", "expr": ROSE_A, "domain": [0, 10], "x": 5, "y": 0.3325, "name": "before: the commonest level is 5"},
             {"type": "max", "expr": ROSE_B, "domain": [0, 10], "x": 4.4, "y": 0.3325, "name": "after: the same shape, half a standard deviation lower"},
             {"type": "tail", "a": ROSE_A, "b": ROSE_B, "from": 7.5, "to": 10, "factor": 3, "name": "more than three times as many people are beyond the cut-off before the shift"}])

B.mk("u14-06", "nurs-ottawa-charter", "radial", "The Ottawa Charter's five action areas",
     "Health promotion is more than advice to individuals: three of the five areas change policy, environments and communities. Practitioners advocate, enable and mediate across all five.",
     "Health promotion in the centre, with the three strategies advocate, enable and mediate, and five action areas around it: build healthy public policy, create supportive environments, strengthen community action, develop personal skills, and reorient health services.",
     ["Build healthy public policy.", "Create supportive environments.", "Strengthen community action.", "Develop personal skills.", "Reorient health services towards prevention.", "Strategies: advocate, enable and mediate."],
     terms=["Build healthy public policy", "Create supportive environments", "Strengthen community action", "Develop personal skills", "Reorient health services", "advocate", "enable", "mediate"],
     count=6, inward=False, centre={"label": "Health promotion", "note": "advocate, enable, mediate"},
     arms=[{"label": "Build healthy public policy", "dir": 0}, {"label": "Create supportive environments", "dir": 72},
           {"label": "Strengthen community action", "dir": 144}, {"label": "Develop personal skills", "dir": 216},
           {"label": "Reorient health services", "note": "towards prevention", "dir": 288}])

B.mk("u14-24", "nurs-behaviour-change-wheel", "blocks", "The Behaviour Change Wheel",
     "Read the wheel from the hub outwards: diagnose what has to change in capability, opportunity or motivation, then choose intervention functions that fit, and the policies that can deliver them.",
     "Three boxes, from the hub of the wheel outwards: COM-B at the hub (capability, opportunity, motivation); nine intervention functions; and seven policy categories in the outer ring.",
     ["The hub is the COM-B model: capability, opportunity and motivation produce behaviour.", "Around it, nine intervention functions: education, persuasion, incentivisation, coercion, training, restriction, environmental restructuring, modelling and enablement.",
      "The outer ring has seven policy categories: communication and marketing, guidelines, fiscal measures, regulation, legislation, environmental and social planning, and service provision.", "Michie and colleagues, 2011."],
     terms=["COM-B", "capability", "opportunity", "motivation", "Intervention functions", "education", "persuasion", "incentivisation", "coercion", "training", "restriction", "environmental restructuring", "modelling", "enablement",
            "Policy categories", "guidelines", "fiscal measures", "regulation", "legislation", "service provision"],
     cols=3, rows=1, cover=True, rowH=210, expect=["Hub: COM-B", "Middle ring: 9 intervention functions", "Outer ring: 7 policy categories"],
     blocks=[{"label": "Hub: COM-B", "col": 0, "row": 0, "note": "capability, opportunity and motivation produce behaviour", "colour": "a1"},
             {"label": "Middle ring: 9 intervention functions", "col": 1, "row": 0, "note": "education, persuasion, incentivisation, coercion, training, restriction, environmental restructuring, modelling, enablement", "colour": "a5"},
             {"label": "Outer ring: 7 policy categories", "col": 2, "row": 0, "note": "communication and marketing, guidelines, fiscal measures, regulation, legislation, environmental and social planning, service provision", "colour": "a4"}])

B.mk("u14-01", "nurs-ph-domains", "blocks", "The three domains of public health",
     "Most public health work sits in one of these domains, and nurses contribute to all three: improving health, protecting it from hazards, and shaping fair, high-quality services.",
     "Three boxes: health improvement (lifestyles, inequalities, education, housing, employment, communities); health protection (infectious diseases, chemicals, radiation, emergency response, environmental hazards); healthcare public health (planning, quality and equitable access to services).",
     ["Health improvement: lifestyles, inequalities, education, housing, employment and communities.", "Health protection: infectious diseases, chemicals, radiation, emergency response and environmental hazards.", "Healthcare public health: planning, quality and equitable access to health services."],
     terms=["Health improvement", "Health protection", "Healthcare public health", "infectious diseases", "emergency response", "equitable access"],
     cols=3, rows=1, cover=True, rowH=140, expect=["Health improvement", "Health protection", "Healthcare public health"],
     blocks=[{"label": "Health improvement", "col": 0, "row": 0, "note": "lifestyles, inequalities, education, housing, work, communities", "colour": "good"},
             {"label": "Health protection", "col": 1, "row": 0, "note": "infectious disease, chemicals, radiation, emergencies, environment", "colour": "a3"},
             {"label": "Healthcare public health", "col": 2, "row": 0, "note": "planning, quality and fair access to services", "colour": "a1"}])

B.mk("u14-02", "nurs-dahlgren-whitehead", "layers", "The Dahlgren and Whitehead rainbow",
     "Health is shaped by layers of influence around the person. The inner layer is fixed; each outer layer is wider, harder for one person to change, and the target of policy.",
     "Five layers from the individual outwards: age, sex and constitutional factors (fixed); individual lifestyle factors; social and community networks; living and working conditions; general socioeconomic, cultural and environmental conditions.",
     ["Age, sex and constitutional factors (fixed).", "Individual lifestyle factors: smoking, diet, activity.", "Social and community networks.",
      "Living and working conditions: education, work, unemployment, water and sanitation, health care, housing, agriculture and food.", "General socioeconomic, cultural and environmental conditions."],
     terms=["Dahlgren and Whitehead", "Age, sex and constitutional factors", "Individual lifestyle factors", "Social and community networks", "Living and working conditions", "socioeconomic, cultural and environmental conditions"],
     shape="stack", count=5, arrowLabel="from the person outwards",
     expect=["Age, sex, constitution", "Individual lifestyle", "Social and community networks", "Living and working conditions", "Socioeconomic, cultural, environmental"],
     items=[{"label": "Age, sex, constitution", "detail": "fixed", "colour": "a2"}, {"label": "Individual lifestyle", "detail": "smoking, diet, activity", "colour": "a1"},
            {"label": "Social and community networks", "detail": "family, friends, community", "colour": "a5"}, {"label": "Living and working conditions", "detail": "education, work, housing, food, water, health care", "colour": "a4"},
            {"label": "Socioeconomic, cultural, environmental", "detail": "the general conditions of society", "colour": "a3"}])

B.mk("u14-07", "nurs-screening-ppv", "blocks", "Why a good test still gives false positives",
     "A worked example: screen 1,000 people when 2% have the condition, with a test that is 90% sensitive and 95% specific. Most positive results are false, because so many more people don't have the condition.",
     "A two by two table for 1,000 people, 20 with the condition. True positives 18 and false negatives 2 (sensitivity 18 of 20, 90%). False positives 49 and true negatives 931 (specificity 931 of 980, 95%). Positive predictive value: 18 of the 67 positives, about 27%.",
     ["Sensitivity: the proportion of people with the condition who test positive. Here 18 of 20, 90%.", "Specificity: the proportion without the condition who test negative. Here 931 of 980, 95%.",
      "Positive predictive value: the proportion of positive results that are true positives. Here 18 of 67, about 27%.", "In low-prevalence populations, even a good test produces many false positives."],
     terms=["Sensitivity", "Specificity", "Positive predictive value", "prevalence", "false positives", "false negatives"],
     cols=2, rows=3, cover=True, rowH=86, expect=["True positives: 18", "False positives: 49", "False negatives: 2", "True negatives: 931", "PPV = 18 ÷ 67 ≈ 27%"],
     blocks=[{"label": "True positives: 18", "col": 0, "row": 0, "note": "have it (20), test positive: sensitivity 18/20 = 90%", "colour": "good"},
             {"label": "False positives: 49", "col": 1, "row": 0, "note": "don't have it (980), test positive", "colour": "bad"},
             {"label": "False negatives: 2", "col": 0, "row": 1, "note": "have it, test negative", "colour": "a3"},
             {"label": "True negatives: 931", "col": 1, "row": 1, "note": "don't have it, test negative: specificity 931/980 = 95%", "colour": "a1"},
             {"label": "PPV = 18 ÷ 67 ≈ 27%", "col": 0, "row": 2, "note": "only about 1 positive in 4 has the condition", "colour": "a5", "cs": 2}])

B.mk("u14-08", "nurs-vaccine-types", "blocks", "Types of vaccine",
     "How a vaccine is made decides who can safely have it: live attenuated vaccines are generally avoided in pregnancy and significant immunosuppression.",
     "Five boxes: live attenuated (MMR, rotavirus, BCG); inactivated or subunit (inactivated influenza, pertussis, HPV, hepatitis B); toxoid (tetanus, diphtheria); conjugate (pneumococcal, Hib, MenACWY); mRNA and viral vector (some COVID-19 vaccines).",
     ["Live attenuated, such as MMR, rotavirus, nasal influenza for children and BCG: generally avoided in pregnancy and significant immunosuppression.", "Inactivated or subunit, such as inactivated influenza, pertussis, HPV and hepatitis B.",
      "Toxoid, such as tetanus and diphtheria.", "Conjugate, such as pneumococcal, Hib and MenACWY.", "mRNA and viral vector vaccines, such as some COVID-19 vaccines."],
     terms=["Live attenuated", "MMR", "BCG", "pregnancy", "immunosuppression", "Inactivated", "subunit", "Toxoid", "Conjugate", "Hib", "mRNA", "viral vector"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Live attenuated", "col": 0, "row": 0, "note": "MMR, rotavirus, BCG: avoid in pregnancy, immunosuppression", "colour": "bad"},
             {"label": "Inactivated or subunit", "col": 1, "row": 0, "note": "flu injection, pertussis, HPV, hepatitis B", "colour": "a1"},
             {"label": "Toxoid", "col": 2, "row": 0, "note": "tetanus, diphtheria", "colour": "a5"},
             {"label": "Conjugate", "col": 0, "row": 1, "note": "pneumococcal, Hib, MenACWY", "colour": "a4"},
             {"label": "mRNA and viral vector", "col": 1, "row": 1, "note": "some COVID-19 vaccines", "colour": "a2", "cs": 2}])

B.mk("u14-09", "nurs-immunity-types", "blocks", "Active and passive immunity",
     "Active immunity takes time but lasts; passive immunity is immediate but fades. Vaccinating mothers in pregnancy uses passive immunity to protect newborns before they can be vaccinated themselves.",
     "Two boxes. Active immunity: the body makes its own antibodies and memory after infection or vaccination; usually long-lasting. Passive immunity: antibodies are transferred, across the placenta or as immunoglobulin; immediate but temporary.",
     ["Active immunity: the body produces its own antibodies and memory after infection or vaccination; usually long-lasting.", "Passive immunity: antibodies are given or transferred, across the placenta or by immunoglobulin; immediate but temporary.",
      "Maternal vaccination (pertussis and RSV in pregnancy) protects newborns through passive immunity."],
     terms=["Active immunity", "antibodies", "memory", "long-lasting", "Passive immunity", "placenta", "immunoglobulin", "temporary", "Maternal vaccination"],
     cols=2, rows=1, cover=True, rowH=130, expect=["Active", "Passive"],
     blocks=[{"label": "Active", "col": 0, "row": 0, "note": "own antibodies and memory, after infection or vaccination: long-lasting", "colour": "good"},
             {"label": "Passive", "col": 1, "row": 0, "note": "antibodies transferred (placenta, immunoglobulin): immediate but temporary", "colour": "a1"}])

B.mk("u14-14", "nurs-alcohol-units", "process", "Working out alcohol units",
     "Units = strength (ABV %) × volume (mL) ÷ 1,000. A large glass of wine is over 2 units, so the weekly 14 can be reached in fewer drinks than people expect.",
     "A worked chain for a 175 mL glass of 12% wine: 12 multiplied by 175 is 2,100; divided by 1,000 is 2.1 units. The low-risk guideline is no more than 14 units a week, spread over three or more days.",
     ["One unit is 10 mL (8 g) of pure alcohol.", "Units = strength (ABV %) × volume (mL) ÷ 1,000.", "A 175 mL glass of 12% wine: 12 × 175 = 2,100; ÷ 1,000 = 2.1 units.", "Low-risk: no more than 14 units a week, spread over three or more days."],
     terms=["units", "ABV", "1,000", "175 mL", "12%", "2.1 units", "14 units a week", "three or more days"],
     kind="chain", expect=["Strength: 12% ABV", "× volume: 175 mL", "÷ 1,000", "= 2.1 units"],
     steps=[{"label": "Strength: 12% ABV", "note": "a glass of wine"}, {"label": "× volume: 175 mL", "note": "12 × 175 = 2,100"}, {"label": "÷ 1,000", "note": "2,100 ÷ 1,000"}, {"label": "= 2.1 units", "note": "about 21 mL of pure alcohol"}],
     end="Low-risk: no more than 14 units a week, over three or more days")

B.mk("u14-16", "nurs-activity-guidelines", "blocks", "UK physical activity guidelines (2019)",
     "Some activity is better than none, and more is better. Each group's guideline adds what matters most at that age: balance for older adults, daily activity for children.",
     "Four boxes: adults (150 minutes moderate or 75 minutes vigorous a week, plus muscle-strengthening on two days); older adults (the same, plus balance and flexibility); children and young people 5 to 18 (an average of 60 minutes a day); under-5s (active play throughout the day).",
     ["Adults: at least 150 minutes of moderate or 75 minutes of vigorous activity a week, or a combination; muscle-strengthening on at least two days; reduce sitting.", "Older adults: as for adults, plus activities to improve balance and flexibility.",
      "Children and young people (5–18): an average of at least 60 minutes of moderate to vigorous activity a day.", "Under-5s: active play throughout the day.", "Some activity is better than none."],
     terms=["150 minutes", "moderate", "75 minutes", "vigorous", "muscle-strengthening", "two days", "balance and flexibility", "60 minutes", "Under-5s", "Some activity is better than none"],
     cols=4, rows=1, cover=True, rowH=150, expect=["Adults", "Older adults", "5 to 18", "Under 5"],
     blocks=[{"label": "Adults", "col": 0, "row": 0, "note": "150 min moderate or 75 min vigorous a week; strength on 2 days", "colour": "a1"},
             {"label": "Older adults", "col": 1, "row": 0, "note": "as adults, plus balance and flexibility", "colour": "a5"},
             {"label": "5 to 18", "col": 2, "row": 0, "note": "average 60 min a day, moderate to vigorous", "colour": "a4"},
             {"label": "Under 5", "col": 3, "row": 0, "note": "active play throughout the day", "colour": "good"}])

B.mk("u14-21", "nurs-four-pillars", "radial", "The four pillars of population health",
     "The King's Fund's point is that the pillars interact: health care alone can't make up for poor housing, low income or unhealthy places, so action is needed on all four.",
     "Population health in the centre with four pillars around it: the wider determinants of health; our behaviours and lifestyles; the places and communities we live in; an integrated health and care system.",
     ["The wider determinants of health: income, housing, education, environment.", "Our behaviours and lifestyles.", "The places and communities we live in.", "An integrated health and care system.", "Improving health requires action across all four."],
     terms=["four interconnected pillars", "wider determinants of health", "behaviours and lifestyles", "places and communities", "integrated health and care system"],
     count=5, inward=True, centre={"label": "Population health", "note": "act on all four"},
     arms=[{"label": "Wider determinants", "note": "income, housing, education", "dir": "top"}, {"label": "Behaviours and lifestyles", "dir": "right"},
           {"label": "Places and communities", "dir": "bottom"}, {"label": "Integrated health and care", "dir": "left"}])

B.mk("u14-23", "nurs-health-ed-approaches", "blocks", "Approaches to health education",
     "Information alone rarely changes behaviour. Skills practice and empowerment usually do more, and peer educators bring credibility that professionals can't.",
     "Five boxes: information-giving; skills-based; empowerment; peer education; digital education.",
     ["Information-giving: leaflets, websites, talks.", "Skills-based: demonstrations and practice, such as inhaler technique or cooking.", "Empowerment: helping people identify and act on their own priorities.",
      "Peer education: people from the same community or with lived experience teaching others.", "Digital education: apps and online courses, mindful of digital exclusion."],
     terms=["Information-giving", "Skills-based", "Empowerment", "Peer education", "Digital education", "digital exclusion"],
     cols=3, rows=2, cover=True, rowH=92,
     blocks=[{"label": "Information-giving", "col": 0, "row": 0, "note": "leaflets, websites, talks", "colour": "a1"}, {"label": "Skills-based", "col": 1, "row": 0, "note": "demonstrate and practise: inhalers, cooking", "colour": "a5"},
             {"label": "Empowerment", "col": 2, "row": 0, "note": "people act on their own priorities", "colour": "good"}, {"label": "Peer education", "col": 0, "row": 1, "note": "lived experience teaches others", "colour": "a4"},
             {"label": "Digital education", "col": 1, "row": 1, "note": "apps, online courses; watch for digital exclusion", "colour": "a2", "cs": 2}])

B.mk("u14-03", "nurs-inequality-concepts", "blocks", "Four ideas behind health inequalities",
     "Inequalities are not just about the poorest: health worsens at every step down the social ladder, and care tends to be least available where it is most needed.",
     "Four boxes: social gradient (health worsens at each step down the social ladder); inverse care law (Tudor Hart, 1971: good care varies inversely with need); proportionate universalism (universal action scaled to disadvantage); health equity (fairness, not identical treatment).",
     ["Social gradient: health worsens at each step down the social ladder.", "Inverse care law (Tudor Hart, 1971).", "Proportionate universalism.", "Health equity: fairness, not identical treatment."],
     terms=["Social gradient", "Inverse care law", "Tudor Hart", "Proportionate universalism", "Health equity", "Marmot"],
     cols=2, rows=2, cover=True, rowH=100,
     blocks=[{"label": "Social gradient", "col": 0, "row": 0, "note": "health worsens at every step down, not only for the poorest", "colour": "a1"},
             {"label": "Inverse care law", "col": 1, "row": 0, "note": "Tudor Hart 1971: good care is least available where need is greatest", "colour": "bad"},
             {"label": "Proportionate universalism", "col": 0, "row": 1, "note": "for everyone, scaled to disadvantage", "colour": "good"},
             {"label": "Health equity", "col": 1, "row": 1, "note": "fairness, not identical treatment", "colour": "a3"}])

B.mk("u14-03", "nurs-core20plus5", "blocks", "Core20PLUS5",
     "NHS England's approach to reducing healthcare inequalities: a target population and five clinical areas where faster improvement would narrow the gap.",
     "Top row: Core20, the most deprived 20% of the population, and PLUS, locally identified groups. Bottom row: five clinical areas for adults: maternity, severe mental illness, chronic respiratory disease, early cancer diagnosis, and hypertension and lipid management.",
     ["Core20: the most deprived 20% of the population.", "PLUS: locally identified groups.", "5: maternity, severe mental illness, chronic respiratory disease, early cancer diagnosis, hypertension and lipid management."],
     terms=["Core20PLUS5", "most deprived 20%", "locally identified groups", "maternity", "severe mental illness", "chronic respiratory disease", "early cancer diagnosis", "hypertension"],
     cols=5, rows=2, cover=True, rowH=84,
     blocks=[{"label": "Core20", "col": 0, "row": 0, "cs": 3, "note": "the most deprived 20% of the population", "colour": "a5"},
             {"label": "PLUS", "col": 3, "row": 0, "cs": 2, "note": "locally identified groups", "colour": "a1"},
             {"label": "Maternity", "col": 0, "row": 1, "colour": "a3"}, {"label": "Severe mental illness", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Respiratory", "col": 2, "row": 1, "note": "chronic disease", "colour": "a3"}, {"label": "Early cancer diagnosis", "col": 3, "row": 1, "colour": "a3"},
             {"label": "Hypertension", "col": 4, "row": 1, "note": "and lipids", "colour": "a3"}])

B.mk("u14-04", "nurs-incidence-prevalence", "process", "Incidence fills, prevalence is what's in the pool",
     "Prevalence reflects incidence and duration: a long-lasting condition builds up a high prevalence even if new cases are few.",
     "A chain: new cases flow in (incidence); they join the existing cases (prevalence); people leave the pool by recovery or death. Longer duration means a fuller pool.",
     ["Incidence: new cases over a period.", "Prevalence: existing cases at a point or over a period.", "Prevalence reflects incidence and duration."],
     terms=["Incidence", "new", "Prevalence", "existing", "duration"],
     kind="chain", end="prevalence ≈ incidence × duration: long illnesses build a full pool",
     steps=[{"label": "Incidence", "note": "new cases flowing in"}, {"label": "Prevalence", "note": "all existing cases"},
            {"label": "Leaving", "note": "recovery or death"}])

B.mk("u14-04", "nurs-relative-absolute", "blocks", "Relative risk versus absolute risk",
     "A doubling of a very rare risk is still a very small risk. Always ask for the absolute numbers before deciding how much a risk matters.",
     "A worked example. Unexposed: 1 in 10,000. Exposed: 2 in 10,000. The relative risk is 2 (twice as likely), but the absolute risk rises by only 1 in 10,000, so 10,000 people would need the exposure for one extra case.",
     ["Relative risk: how many times more likely.", "Absolute risk: the actual chance.", "A large relative risk can mean a small absolute risk if the outcome is rare."],
     terms=["Relative risk", "Absolute risk", "number needed to treat", "rare"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Unexposed: 1 in 10,000", "col": 0, "row": 0, "note": "0.01%", "colour": "a1"},
             {"label": "Exposed: 2 in 10,000", "col": 1, "row": 0, "note": "0.02%", "colour": "a4"},
             {"label": "Relative risk = 2", "col": 0, "row": 1, "note": "'doubles the risk' sounds alarming", "colour": "bad"},
             {"label": "Absolute increase = 0.01%", "col": 1, "row": 1, "note": "1 extra case per 10,000 people", "colour": "good"}])

B.mk("u14-04", "nurs-confounding", "blocks", "Confounding",
     "Coffee drinkers seemed to get more lung cancer, because coffee drinkers were more likely to smoke. Smoking was linked to both, and created a false association.",
     "Smoking at the top, as the confounder linked to both factors below it. Bottom left: coffee drinking, which is more common in smokers. Bottom right: lung cancer, which smoking causes. A bar beneath: coffee and lung cancer look linked, but the link is smoking; correlation isn't causation.",
     ["Confounding: a third factor linked to both exposure and outcome distorts the association.", "Example: smoking confounding a link between coffee and lung cancer.", "Correlation isn't causation; Bradford Hill considerations."],
     terms=["Confounding", "smoking", "coffee", "lung cancer", "Correlation isn't causation", "Bradford Hill"],
     cols=2, rows=3, cover=True, rowH=84,
     blocks=[{"label": "Smoking: the confounder", "col": 0, "row": 0, "cs": 2, "note": "linked to both the exposure and the outcome", "colour": "a5"},
             {"label": "Coffee drinking", "col": 0, "row": 1, "note": "the exposure: more common in smokers", "colour": "a1"},
             {"label": "Lung cancer", "col": 1, "row": 1, "note": "the outcome: caused by smoking", "colour": "a4"},
             {"label": "Coffee and lung cancer look linked, but the link is smoking: correlation isn't causation", "col": 0, "row": 2, "cs": 2, "colour": "bad"}])

B.mk("u14-10", "nurs-hiv-prevention", "radial", "Preventing HIV",
     "England aims to end new HIV transmissions by 2030. People on effective treatment with an undetectable viral load don't pass HIV on sexually.",
     "Five prevention methods around stopping HIV transmission: condoms; PrEP (medicines taken by HIV-negative people at risk); PEP (after an exposure, as soon as possible); testing for early diagnosis; and treatment as prevention (undetectable means untransmittable).",
     ["Condoms.", "Pre-exposure prophylaxis (PrEP).", "Post-exposure prophylaxis (PEP), started as soon as possible.", "Testing.", "Treatment as prevention: undetectable viral load."],
     terms=["Condoms", "Pre-exposure prophylaxis", "Post-exposure prophylaxis", "Testing", "Treatment as prevention", "undetectable", "2030"],
     count=6, centre={"label": "No new HIV transmissions", "note": "England's aim for 2030"},
     arms=[{"label": "Condoms", "dir": 0}, {"label": "PrEP", "note": "before exposure, if at risk", "dir": 72},
           {"label": "PEP", "note": "after exposure, ASAP", "dir": 144}, {"label": "Testing", "note": "early diagnosis", "dir": 216},
           {"label": "Treatment", "note": "undetectable = untransmittable", "dir": 288}])

B.mk("u14-10", "nurs-sti-key", "blocks", "Key sexually transmitted infections",
     "Many STIs cause no symptoms, so testing, partner notification and treatment are what break the chain of transmission.",
     "Three main bacterial STIs: chlamydia (most common, often no symptoms, PID and infertility); gonorrhoea (antimicrobial resistance); syphilis (rising, serious complications, affects pregnancy). Beneath: test, notify partners, treat.",
     ["Chlamydia: most common bacterial STI, often no symptoms.", "Gonorrhoea: antimicrobial resistance.", "Syphilis: rising, affects pregnancy.", "Testing, partner notification and treatment break chains of transmission."],
     terms=["Chlamydia", "pelvic inflammatory disease", "Gonorrhoea", "antimicrobial resistance", "Syphilis", "partner notification"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Chlamydia", "col": 0, "row": 0, "note": "most common; often silent; PID, infertility", "colour": "a1"},
             {"label": "Gonorrhoea", "col": 1, "row": 0, "note": "rising antimicrobial resistance", "colour": "a4"},
             {"label": "Syphilis", "col": 2, "row": 0, "note": "rising; serious; affects pregnancy", "colour": "bad"},
             {"label": "Test → notify partners → treat: breaks the chain", "col": 0, "row": 1, "cs": 3, "colour": "good"}])

B.mk("u14-11", "nurs-contraception-methods", "layers", "Contraception, from most to least effective in typical use",
     "LARC is the most effective in typical use because it doesn't depend on remembering anything. Only condoms also protect against STIs.",
     "Three layers. Most effective: long-acting reversible contraception (implant, copper and hormonal IUDs, injection). Then user-dependent hormonal methods: the combined pill, patch and ring, and progestogen-only pills. Then barrier methods such as condoms, which also protect against STIs.",
     ["LARC: implants, IUDs, injections; most effective in typical use.", "Combined hormonal and progestogen-only pills.", "Barrier methods; condoms also protect against STIs.", "UK Medical Eligibility Criteria."],
     terms=["Long-acting reversible contraception", "implants", "intrauterine devices", "Combined hormonal", "progestogen-only pills", "Barrier methods", "UK Medical Eligibility Criteria"],
     shape="stack", count=3, expect=["LARC", "Hormonal, user-dependent", "Barrier"], arrowLabel="less effective in typical use",
     items=[{"label": "LARC", "detail": "implant, IUD (copper or hormonal), injection", "colour": "good"},
            {"label": "Hormonal, user-dependent", "detail": "combined pill, patch, ring; progestogen-only pill", "colour": "a1"},
            {"label": "Barrier", "detail": "condoms: also protect against STIs", "colour": "a4"}])

B.mk("u14-11", "nurs-emergency-contraception", "blocks", "Emergency contraception",
     "It isn't only for the morning after. The copper IUD is the most effective option and can be fitted up to five days after unprotected sex in many cases.",
     "Two boxes. Copper IUD: most effective; up to five days after unprotected sex in many cases. Oral methods: as soon as possible. Underneath: check the UK Medical Eligibility Criteria and offer ongoing contraception.",
     ["Copper IUD: most effective, up to five days in many cases.", "Oral methods, as soon as possible."],
     terms=["Emergency contraception", "copper IUD", "five days", "oral methods", "as soon as possible"],
     cols=2, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Copper IUD", "col": 0, "row": 0, "note": "most effective; up to 5 days in many cases", "colour": "good"},
             {"label": "Oral methods", "col": 1, "row": 0, "note": "as soon as possible after unprotected sex", "colour": "a1"}])

B.mk("u14-12", "nurs-maternal-warning-signs", "radial", "Warning signs in pregnancy and after birth",
     "Use the maternity early warning score, not NEWS2, for pregnant and recently pregnant people, and involve the maternity team early.",
     "Pregnancy and the year after birth in the centre with six warning signs: pre-eclampsia (raised BP with protein, headache, visual disturbance); bleeding or postpartum haemorrhage; sepsis; venous thromboembolism; reduced fetal movements; postpartum psychosis and suicide risk.",
     ["Pre-eclampsia: raised BP with protein in the urine; headache, visual disturbance, upper abdominal pain, swelling.", "Bleeding, postpartum haemorrhage.", "Sepsis.", "Venous thromboembolism.", "Reduced fetal movements.", "Postpartum psychosis."],
     terms=["Pre-eclampsia", "postpartum haemorrhage", "Sepsis", "Venous thromboembolism", "Reduced fetal movements", "postpartum psychosis", "maternity early warning score"],
     count=7, inward=False, centre={"label": "Maternity early warning score", "note": "not NEWS2; call maternity"},
     arms=[{"label": "Pre-eclampsia", "note": "BP, protein, headache, vision", "dir": 0}, {"label": "Bleeding", "note": "postpartum haemorrhage", "dir": 60},
           {"label": "Sepsis", "dir": 120}, {"label": "VTE", "note": "a leading direct cause of death", "dir": 180},
           {"label": "Reduced fetal movements", "note": "assess promptly", "dir": 240}, {"label": "Mental health", "note": "postpartum psychosis, suicide", "dir": 300}])

B.mk("u14-13", "nurs-quit-odds", "layers", "What helps people stop smoking",
     "Behavioural support combined with medicines roughly triples the chance of quitting compared with going it alone.",
     "Three layers from least to most effective: willpower alone; medicines or e-cigarettes alone; a stop smoking service combining behavioural support with medicines (about three times the success of going it alone).",
     ["Stop smoking services: behavioural support with medicines roughly triples the chance of quitting.", "Combination NRT, varenicline, bupropion, cytisine.", "E-cigarettes for adults."],
     terms=["Stop smoking services", "behavioural support", "roughly triples", "nicotine replacement therapy", "varenicline", "e-cigarettes"],
     shape="stack", count=3, expect=["Willpower alone", "A product alone", "Support plus medicines"], arrowLabel="more likely to quit",
     items=[{"label": "Willpower alone", "detail": "the lowest success", "colour": "bad"},
            {"label": "A product alone", "detail": "NRT, varenicline, e-cigarette", "colour": "a4"},
            {"label": "Support plus medicines", "detail": "stop smoking service: about 3× the success", "colour": "good"}])

B.mk("u14-13", "nurs-quit-medicines", "blocks", "Stop smoking medicines",
     "Combining a long-acting patch with a short-acting product works best. Carbon monoxide monitoring motivates and checks progress.",
     "Four boxes: combination NRT (patch plus short-acting); varenicline; bupropion; cytisine (in some areas). A fifth: nicotine e-cigarettes for adults, much less harmful than smoking but not risk-free. Beneath: carbon monoxide monitoring.",
     ["NRT: combining a long-acting patch with a short-acting product works best.", "Varenicline.", "Bupropion.", "Cytisine.", "E-cigarettes for adults.", "Carbon monoxide monitoring."],
     terms=["nicotine replacement therapy", "long-acting patch", "varenicline", "bupropion", "cytisine", "e-cigarettes", "Carbon monoxide monitoring"],
     cols=5, rows=2, cover=True, rowH=90,
     blocks=[{"label": "NRT combination", "col": 0, "row": 0, "note": "patch + short-acting", "colour": "a1"},
             {"label": "Varenicline", "col": 1, "row": 0, "colour": "a2"}, {"label": "Bupropion", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Cytisine", "col": 3, "row": 0, "note": "some areas", "colour": "a2"},
             {"label": "E-cigarettes", "col": 4, "row": 0, "note": "adults; not risk-free", "colour": "a3"},
             {"label": "Carbon monoxide monitoring: motivates and checks progress", "col": 0, "row": 1, "cs": 5, "colour": "muted"}])

B.mk("u14-15", "nurs-eatwell", "blocks", "The Eatwell Guide",
     "The box sizes roughly reflect the proportions: fruit, vegetables and starchy foods make up most of the plate.",
     "Five food groups, sized by proportion: fruit and vegetables (at least 5 a day) and starchy carbohydrates (wholegrain) take the largest share; protein foods; dairy or alternatives; and small amounts of unsaturated oils.",
     ["Fruit and vegetables: at least 5 portions a day.", "Starchy carbohydrates, wholegrain where possible.", "Some protein foods.", "Some dairy or alternatives.", "Small amounts of unsaturated oils."],
     terms=["Eatwell Guide", "fruit and vegetables", "5 portions", "starchy carbohydrates", "protein foods", "dairy or alternatives", "unsaturated oils"],
     cols=6, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Fruit and vegetables", "col": 0, "row": 0, "cs": 3, "note": "at least 5 portions a day", "colour": "good"},
             {"label": "Starchy carbohydrates", "col": 3, "row": 0, "cs": 3, "note": "wholegrain where possible", "colour": "a4"},
             {"label": "Protein foods", "col": 0, "row": 1, "cs": 2, "note": "beans, fish, eggs, meat", "colour": "a5"},
             {"label": "Dairy or alternatives", "col": 2, "row": 1, "cs": 2, "colour": "a1"},
             {"label": "Oils", "col": 4, "row": 1, "note": "small, unsaturated", "colour": "a3"},
             {"label": "Fluids", "col": 5, "row": 1, "note": "6–8 glasses", "colour": "a2"}])

B.mk("u14-15", "nurs-daily-targets", "blocks", "Daily targets for adults",
     "Two limits and two targets to remember.",
     "Four boxes: at least 5 portions of fruit and vegetables; no more than about 6 g of salt; free sugars no more than 5% of energy; around 30 g of fibre.",
     ["At least 5 portions of fruit and vegetables.", "No more than about 6 g of salt.", "Free sugars no more than 5% of energy.", "Around 30 g of fibre."],
     terms=["5 portions", "6 g of salt", "free sugars", "5% of energy", "30 g of fibre"],
     cols=4, rows=1, cover=True, rowH=100,
     blocks=[{"label": "5+ a day", "col": 0, "row": 0, "note": "fruit and vegetables", "colour": "good"},
             {"label": "≤ 6 g salt", "col": 1, "row": 0, "note": "a limit", "colour": "bad"},
             {"label": "≤ 5% free sugars", "col": 2, "row": 0, "note": "of energy: a limit", "colour": "bad"},
             {"label": "30 g fibre", "col": 3, "row": 0, "note": "a target", "colour": "good"}])

B.mk("u14-17", "nurs-community-roles", "blocks", "Community nursing roles",
     "Community nurses don't all do the same job. Health visitors, school nurses and occupational health nurses register on a separate SCPHN part of the NMC register.",
     "Six boxes: district nurses (care at home, SPQ); practice nurses; specialist nurses (diabetes, respiratory, tissue viability); community children's, mental health and learning disability nurses; inclusion health nurses (prison, homeless, sexual health); and SCPHN roles (health visitors, school nurses, occupational health nurses).",
     ["District nurses.", "Practice nurses.", "Specialist nurses.", "Community children's, mental health and learning disability nurses.", "Prison, sexual health, homeless and inclusion health nurses.", "SCPHN: health visitors, school nurses, occupational health nurses."],
     terms=["District nurses", "Practice nurses", "Specialist nurses", "Community children's nurses", "inclusion health nurses", "SCPHN", "health visitors", "school nurses"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "District nurses", "col": 0, "row": 0, "note": "care at home; SPQ", "colour": "a1"},
             {"label": "Practice nurses", "col": 1, "row": 0, "note": "general practice", "colour": "a2"},
             {"label": "Specialist nurses", "col": 2, "row": 0, "note": "diabetes, respiratory, tissue viability", "colour": "a3"},
             {"label": "Field community nurses", "col": 0, "row": 1, "note": "children's, mental health, learning disability", "colour": "a4"},
             {"label": "Inclusion health", "col": 1, "row": 1, "note": "prison, sexual health, homeless", "colour": "a5"},
             {"label": "SCPHN register", "col": 2, "row": 1, "note": "health visitors, school, occupational health", "colour": "good"}])

B.mk("u14-18", "nurs-caseload-cycle", "process", "Managing a district nursing caseload",
     "Prioritise by clinical need and risk, not geography. The caseload is reviewed regularly as people's needs change.",
     "A cycle: assess needs; prioritise by need and risk; allocate visits and delegate to the right team member; supervise and support; review the caseload; back to assessment.",
     ["Assessing, prioritising and allocating visits based on need and risk.", "Delegation and supervision.", "Reviewing the caseload regularly."],
     terms=["Caseload management", "prioritising", "allocating", "need and risk", "Delegation and supervision", "reviewing the caseload"],
     kind="cycle",
     steps=[{"label": "Assess", "note": "each person's needs"}, {"label": "Prioritise", "note": "by need and risk, not geography"},
            {"label": "Allocate", "note": "delegate to the right person"}, {"label": "Supervise", "note": "across a wide area"},
            {"label": "Review", "note": "the whole caseload"}])

B.mk("u14-18", "nurs-dn-scope", "radial", "What district nurses do",
     "District nursing helps people stay at home, and die at home if they wish, rather than being admitted to hospital.",
     "District nursing in the centre with six areas: complex wound care and compression; long-term conditions and medicines such as insulin; catheters, enteral feeding and IV therapy; palliative and end-of-life care; prescribing (V100, V150, V300); and admission avoidance through care homes, virtual wards and urgent community response.",
     ["Complex wound care, compression.", "Long-term conditions, insulin and injections.", "Catheter and continence care, enteral feeding, IV therapy.", "Palliative and end-of-life care.", "Prescribing: V100, V150, V300.", "Care homes, virtual wards, urgent community response."],
     terms=["Complex wound care", "Long-term condition management", "Catheter and continence care", "Palliative and end-of-life care", "V150", "V300", "Virtual wards", "urgent community response"],
     count=7, inward=False, centre={"label": "District nursing", "note": "care at home"},
     arms=[{"label": "Wounds", "note": "leg ulcers, compression", "dir": 0}, {"label": "Long-term conditions", "note": "insulin, injections", "dir": 60},
           {"label": "Devices", "note": "catheters, feeding, IV", "dir": 120}, {"label": "End of life", "note": "syringe pumps, families", "dir": 180},
           {"label": "Prescribing", "note": "V100, V150, V300", "dir": 240}, {"label": "Avoiding admission", "note": "care homes, virtual wards", "dir": 300}])

B.mk("u14-19", "nurs-school-nurse-role", "radial", "The school nurse's role",
     "School nurses lead the Healthy Child Programme 5–19. Explain the limits of confidentiality at the start: information is shared if there is a risk of serious harm.",
     "The Healthy Child Programme 5–19 in the centre with seven activities: health needs assessment and promotion; emotional health and wellbeing; safeguarding; long-term conditions and individual healthcare plans; immunisations; the National Child Measurement Programme; confidential drop-ins and digital services.",
     ["Health needs assessment and promotion.", "Emotional health and wellbeing.", "Safeguarding.", "Long-term conditions: individual healthcare plans.", "Immunisations.", "National Child Measurement Programme.", "Drop-ins and digital services."],
     terms=["Healthy Child Programme 5–19", "Health needs assessment", "Emotional health and wellbeing", "Safeguarding", "individual healthcare plans", "Immunisations", "National Child Measurement Programme", "Drop-ins"],
     count=8, inward=False, centre={"label": "Healthy Child Programme", "note": "5–19"},
     arms=[{"label": "Health promotion", "note": "needs assessment", "dir": 0}, {"label": "Emotional health", "note": "anxiety, low mood, self-harm", "dir": 51},
           {"label": "Safeguarding", "dir": 103}, {"label": "Long-term conditions", "note": "healthcare plans", "dir": 154},
           {"label": "Immunisations", "note": "HPV, boosters, flu", "dir": 206}, {"label": "NCMP", "note": "Reception and Year 6", "dir": 257},
           {"label": "Drop-ins", "note": "confidential, digital", "dir": 309}])

B.mk("u14-20", "nurs-hv-levels", "layers", "Health visiting service levels",
     "Health visiting is for every family, with more help where needed: proportionate universalism in practice.",
     "Four levels from broadest to most intensive: community (work with the local community); universal (every family, five mandated contacts in England); universal plus (extra help for specific needs); universal partnership plus (ongoing multi-agency support for complex needs).",
     ["Community-level work.", "Universal: all families.", "Universal plus: extra help for specific needs.", "Universal partnership plus: ongoing multi-agency support for complex needs."],
     terms=["universal", "universal plus", "universal partnership plus", "proportionate universalism", "community-level"],
     shape="stack", count=4, expect=["Community", "Universal", "Universal plus", "Universal partnership plus"], arrowLabel="more support where need is greater",
     items=[{"label": "Community", "detail": "community-level work", "colour": "a1"},
            {"label": "Universal", "detail": "every family; mandated contacts", "colour": "good"},
            {"label": "Universal plus", "detail": "extra help for specific needs", "colour": "a3"},
            {"label": "Universal partnership plus", "detail": "multi-agency support, complex needs", "colour": "a5"}])

B.mk("u14-22", "nurs-community-ipc", "blocks", "Infection control across community settings",
     "Standard precautions apply everywhere. What changes is who is at risk and who you report to.",
     "Four settings. Homes and clinics: standard precautions, sharps bins and clinical waste collection, teaching patients and carers. Care homes: vaccination, early recognition (RESTORE2), isolation, report outbreaks. Schools and childcare: exclusion periods such as 48 hours after diarrhoea and vomiting. Prisons and hostels: TB, blood-borne viruses, targeted screening.",
     ["Homes: standard precautions, sharps bins, clinical waste collection.", "Care homes: vaccination, early recognition, isolation, outbreaks reported.", "Schools: exclusion periods (48 hours after diarrhoea and vomiting stops).", "Prisons and hostels: tuberculosis, blood-borne viruses."],
     terms=["Standard precautions", "sharps bins", "clinical waste collection", "Care homes", "RESTORE2", "exclusion periods", "48 hours", "tuberculosis"],
     cols=2, rows=2, cover=True, rowH=100,
     blocks=[{"label": "Homes and clinics", "col": 0, "row": 0, "note": "standard precautions; sharps bins; waste collection; teach carers", "colour": "a1"},
             {"label": "Care homes", "col": 1, "row": 0, "note": "vaccinate; soft signs, RESTORE2; isolate; report outbreaks", "colour": "a4"},
             {"label": "Schools, childcare", "col": 0, "row": 1, "note": "exclusion: 48 h after diarrhoea and vomiting stop", "colour": "a3"},
             {"label": "Prisons, hostels", "col": 1, "row": 1, "note": "TB, blood-borne viruses; screening, outreach", "colour": "a5"}])

B.mk("u14-22", "nurs-health-protection", "process", "Getting outbreaks and notifiable diseases to health protection",
     "The registered medical practitioner notifies; nurses make it happen by recognising and escalating.",
     "A chain: recognise a possible outbreak or notifiable disease; escalate to the doctor or infection prevention team; the registered medical practitioner notifies; the UKHSA health protection team advises on control measures and contact tracing.",
     ["Nurses recognise and escalate.", "Notifiable diseases are reported by the registered medical practitioner.", "UKHSA health protection teams respond to notifiable diseases, outbreaks and contact tracing."],
     terms=["recognising and escalating", "Notifiable diseases", "registered medical practitioner", "health protection team", "contact tracing"],
     kind="chain",
     steps=[{"label": "Recognise", "note": "outbreak or notifiable disease"}, {"label": "Escalate", "note": "doctor, IPC team"},
            {"label": "Notify", "note": "registered medical practitioner"}, {"label": "Health protection team", "note": "control measures, contact tracing"}])

B.mk("u14-25", "nurs-community-assessment", "process", "A community health needs assessment",
     "Statistics alone miss what matters to people. Combine data with community voices and assets.",
     "A chain: define the community (a place or a community of interest); gather quantitative data; gather qualitative views; identify needs and assets; agree priorities; plan action with SMART objectives and evaluate.",
     ["Define the community.", "Quantitative data.", "Qualitative data: people's views.", "Assets.", "Priorities.", "SMART objectives, partnership plans, evaluation."],
     terms=["community", "quantitative data", "qualitative data", "assets", "priorities", "SMART objectives", "evaluation"],
     kind="chain",
     steps=[{"label": "Define", "note": "place or interest"}, {"label": "Numbers", "note": "demographics, deprivation"},
            {"label": "Voices", "note": "views, experiences"}, {"label": "Needs and assets"},
            {"label": "Priorities", "note": "agreed"}, {"label": "Plan and evaluate", "note": "SMART objectives"}])

B.mk("u14-25", "nurs-community-data-sources", "blocks", "Where community data comes from",
     "In England, the Joint Strategic Needs Assessment pulls these together to inform the joint local health and wellbeing strategy.",
     "Five quantitative sources: census and ONS data; the Index of Multiple Deprivation; public health profiles (Fingertips); local health, school, police and housing data; community nursing caseload profiles. Beneath: engagement through focus groups, surveys, community walks and participatory mapping.",
     ["Census and Office for National Statistics.", "Index of Multiple Deprivation.", "Public health profiles (Fingertips).", "Local health and service data.", "Caseload profiles.", "Focus groups, surveys, community walks, participatory mapping."],
     terms=["Census", "Office for National Statistics", "Index of Multiple Deprivation", "Fingertips", "Caseload profiles", "Focus groups", "community walks", "JSNA"],
     cols=5, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Census, ONS", "col": 0, "row": 0, "colour": "a1"}, {"label": "Deprivation", "col": 1, "row": 0, "note": "Index of Multiple Deprivation", "colour": "a1"},
             {"label": "Fingertips", "col": 2, "row": 0, "note": "public health profiles", "colour": "a1"},
             {"label": "Local data", "col": 3, "row": 0, "note": "services, schools, police, housing", "colour": "a1"},
             {"label": "Caseloads", "col": 4, "row": 0, "note": "community nursing", "colour": "a1"},
             {"label": "Plus voices: focus groups · surveys · community walks · participatory mapping", "col": 0, "row": 1, "cs": 5, "colour": "a5"}])

B.reuse("u14-03", "nurs-equality-equity", "Equality and equity")
B.reuse("u14-04", "nurs-cohort-vs-case-control", "Cohort and case-control studies")
B.reuse("u14-13", "nurs-very-brief-advice", "Very brief advice")
B.reuse("u14-15", "nurs-must-bmi", "BMI")
B.reuse("u14-18", "nurs-anticipatory-medicines", "Anticipatory medicines")
B.reuse("u14-19", "nurs-child-consent", "Consent and young people")
B.reuse("u14-20", "nurs-hcp-reviews", "The mandated health visiting contacts")
B.reuse("u14-22", "nurs-sicps", "Standard infection control precautions")

B.save()
