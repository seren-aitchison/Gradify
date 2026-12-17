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

B.save()
