"""Health 11, health across the life course."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("health", "u11")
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


# u11-01
table("u11-01", "hlth-preconception", "Before conception",
      "Partners' health, such as smoking, also matters.",
      "Rows: folic acid 400 micrograms a day until 12 weeks, prevents neural tube defects; stop smoking; avoid alcohol; healthy weight; review medicines; check rubella immunity.",
      ["Folic acid.", "Smoking.", "Alcohol.", "Weight.", "Medicines."],
      ["folic acid", "400 micrograms", "neural tube defects", "rubella"],
      [("Folic acid", "400 µg/day to 12 weeks"), ("Smoking", "Stop"), ("Alcohol", "Avoid"), ("Weight", "Healthy"), ("Medicines, rubella", "Review, check immunity")])

chain("u11-01", "hlth-antenatal-timeline", "Antenatal care timeline",
      "Screening is a choice: parents decide on each test.",
      "Steps: book by about 10 weeks; dating scan 11 to 14 weeks; anomaly scan 18 to 21 weeks; ongoing checks of blood pressure, urine, growth and mental health.",
      ["Booking.", "Dating scan.", "Anomaly scan.", "Monitoring."],
      ["dating scan", "anomaly scan", "10 weeks"],
      [("Booking", "by ~10 weeks"), ("Dating scan", "11–14 weeks"), ("Anomaly scan", "18–21 weeks")], "Ongoing checks: BP, urine, growth", kind="sequence")

radial("u11-01", "hlth-pregnancy-risks", "Risks in pregnancy",
       "Outcomes are worse in deprived areas and for some Black and Asian women.",
       "Centre: pregnancy. Arms: smoking, low birth weight and stillbirth; alcohol, fetal alcohol spectrum disorder; gestational diabetes; pre-eclampsia; perinatal mental illness.",
       ["Smoking.", "Alcohol.", "Gestational diabetes.", "Pre-eclampsia.", "Mental illness."],
       ["gestational diabetes", "pre-eclampsia", "fetal alcohol spectrum disorder"],
       "Pregnancy", [("Smoking", "low birth weight"), ("Alcohol", "FASD"), ("Gestational diabetes", None), ("Pre-eclampsia", None), ("Perinatal mental illness", None)], offset=0)

# u11-02
chain("u11-02", "hlth-labour-stages", "Three stages of labour",
      "Birth can be at home, a midwife-led unit or an obstetric unit, depending on risk.",
      "Steps: first stage, cervix dilates to about 10 cm; second stage, baby born; third stage, placenta delivered.",
      ["Dilation.", "Birth.", "Placenta."],
      ["First stage", "Second stage", "Third stage", "10 cm"],
      [("Contractions strengthen", None), ("First stage", "cervix to ~10 cm"), ("Second stage", "baby born")], "Third stage: placenta", kind="sequence", endColour="good")

table("u11-02", "hlth-apgar", "The Apgar score",
      "Scored 0 to 10 at 1 and 5 minutes.",
      "Rows: appearance, colour; pulse; grimace, reflexes; activity; respiration. Each scores 0 to 2.",
      ["Appearance.", "Pulse.", "Grimace.", "Activity.", "Respiration."],
      ["Apgar score", "appearance", "grimace", "respiration"],
      [("A: appearance", "Colour"), ("P: pulse", "Heart rate"), ("G: grimace", "Reflexes"), ("A: activity", "Muscle tone"), ("R: respiration", "Breathing")])

chain("u11-02", "hlth-newborn-checks", "A newborn's first week",
      "Premature is before 37 weeks; low birth weight under 2,500 g.",
      "Steps: birth, Apgar and vitamin K; within 72 hours, physical examination of eyes, heart, hips, testes; hearing screen; about day 5, heel prick blood spot for nine conditions.",
      ["Apgar.", "72-hour check.", "Hearing.", "Heel prick."],
      ["Vitamin K", "newborn physical examination", "newborn blood spot", "72 hours"],
      [("Birth", "Apgar, vitamin K"), ("Within 72 hours", "eyes, heart, hips"), ("Hearing screen", None)], "Day 5: heel prick, 9 conditions", kind="sequence")

# u11-03
B.mk("u11-03", "hlth-milestones", "barchart", "Typical motor milestones",
     "Children vary widely; professionals look for patterns, not single late skills.",
     "Bar chart of typical age in months: head up 3; sitting 7; pincer grip 10; walking 12.",
     ["Head 3.", "Sit 7.", "Pincer 10.", "Walk 12."],
     terms=["Gross motor", "pincer grip", "walking"],
     categories=["head up", "sits", "pincer grip", "walks"], values=[3, 7, 10, 12], range={"y": [0, 14]}, ticks=[2, 4, 6, 8, 10, 12, 14],
     axisLabels=["milestone", "typical age (months)"], checks=[{"type": "mode", "value": "walks", "name": "walking comes last"}])

table("u11-03", "hlth-development-domains", "Four areas of development",
      "Milestones give typical ages, not deadlines.",
      "Rows: gross motor, head up, sit, walk; fine motor, grasp then pincer grip; language, cooing, babbling, first words around 12 months; social, smile at 6 weeks, stranger wariness.",
      ["Gross.", "Fine.", "Language.", "Social."],
      ["Gross motor", "Fine motor", "Language", "social smile"],
      [("Gross motor", "Head, sit, walk"), ("Fine motor", "Grasp → pincer"), ("Language", "Coo, babble, words"), ("Social", "Smile ~6 weeks")])

B.mk("u11-03", "hlth-back-to-sleep", "graph", "Safe sleep",
     "SIDS rates fell sharply in the UK after Back to Sleep began in 1991.",
     "Graph of SIDS rate, indexed to 100 in 1990, falling steeply after the 1991 campaign then levelling (illustrative shape).",
     ["Steep fall after 1991.", "Levels off."],
     terms=["sudden infant death syndrome (SIDS)", "Back to Sleep", "1991"],
     range={"x": [1988, 2010], "y": [0, 110]}, ticks=[[1990, 1995, 2000, 2005, 2010], [25, 50, 75, 100]], height=[340, 320], xLabelBelow=True,
     axisLabels=["year", "SIDS rate (1990 = 100, illustrative)"],
     curves=[{"expr": "100", "colour": "a2", "domain": [1988, 1991]}, {"expr": "25+75*exp(-(x-1991)/1.5)", "colour": "a1", "domain": [1991, 2010]}],
     points=[{"x": 1991, "y": 100, "label": "campaign"}],
     checks=[{"type": "point", "expr": "25+75*exp(-(x-1991)/1.5)", "x": 1991, "y": 100, "name": "fall starts at the 1991 campaign"}])

# u11-04
chain("u11-04", "hlth-hv-reviews", "Five mandated health visitor reviews",
      "Health visitors for 0 to 5, school nurses for 5 to 19.",
      "Steps: antenatal contact; new birth visit at 10 to 14 days; 6 to 8 week review; 9 to 12 month review; 2 to 2½ year review.",
      ["Antenatal.", "New birth.", "6–8 weeks.", "9–12 months.", "2–2½ years."],
      ["health visitors", "new birth visit", "2 to 2½ year review"],
      [("Antenatal contact", None), ("New birth visit", "10–14 days"), ("6–8 weeks", None), ("9–12 months", None)], "2–2½ years", kind="sequence")

table("u11-04", "hlth-child-health-issues", "Child health priorities",
      "About one in five Year 6 children are living with obesity, more in deprived areas.",
      "Rows: obesity, National Child Measurement Programme in Reception and Year 6; oral health, decay is a common reason for admission, less sugar and fluoride toothpaste; other, mental health, accidents, asthma, immunisation, child poverty.",
      ["Obesity.", "Teeth.", "Others."],
      ["National Child Measurement Programme", "tooth decay", "fluoride toothpaste", "child poverty"],
      [("Obesity", "NCMP: Reception, Year 6"), ("Tooth decay", "Less sugar, fluoride"), ("Also", "Mental health, accidents, poverty")])

radial("u11-04", "hlth-first-1001", "The first 1,001 days",
       "Adverse childhood experiences are linked to poorer adult health.",
       "Centre: conception to age two. Arms: brain development; parental support; early education; reducing child poverty; preventing ACEs.",
       ["Brain.", "Parents.", "Education.", "Poverty.", "ACEs."],
       ["first 1,001 days", "Adverse childhood experiences (ACEs)", "child poverty"],
       "First 1,001 days", [("Brain development", None), ("Parent support", None), ("Early education", None), ("Less child poverty", None), ("Prevent ACEs", None)], offset=0)

# u11-05
table("u11-05", "hlth-teen-brain", "Why teenagers take risks",
      "The prefrontal cortex develops into the mid-twenties.",
      "Two columns. Reward-seeking systems: mature earlier, strong peer influence. Prefrontal cortex: planning and impulse control, matures into mid-twenties.",
      ["Reward early.", "Control later."],
      ["prefrontal cortex", "reward-seeking", "mid-twenties"],
      [("Reward systems", "Prefrontal cortex"), ("Mature earlier", "Matures mid-20s"), ("Seek thrills, peers", "Plan, control impulses")])

B.mk("u11-05", "hlth-mh-onset", "graph", "Mental illness starts young",
     "Half of lifetime mental illness starts by about age 14.",
     "Graph of cumulative share of lifetime mental illness that has started, by age: reaches 50% at about 14 and rises more slowly after (illustrative).",
     ["Steep in childhood and teens.", "50% by 14."],
     terms=["half of lifetime mental illness starts by about age 14"],
     range={"x": [0, 40], "y": [0, 100]}, ticks=[[10, 20, 30, 40], [25, 50, 75, 100]], height=[340, 320], xLabelBelow=True,
     axisLabels=["age", "% of lifetime cases begun (illustrative)"],
     curves=[{"expr": "100*(1-exp(-x*0.0495))", "colour": "a1"}], points=[{"x": 14, "y": 50, "label": "14"}],
     checks=[{"type": "point", "expr": "100*(1-exp(-x*0.0495))", "x": 14, "y": 50.0, "name": "half by age 14"}])

table("u11-05", "hlth-teen-consent", "Young people's rights",
      "Information is shared only with consent unless there is serious risk of harm.",
      "Rows: 16 and 17, can consent to own treatment; under 16, if Gillick competent; confidentiality, offered by default; services, school nurses, Mental Health Support Teams.",
      ["16–17.", "Under 16.", "Confidential.", "Services."],
      ["Gillick competent", "confidential", "Mental Health Support Teams"],
      [("Aged 16–17", "Can consent"), ("Under 16", "If Gillick competent"), ("Confidentiality", "Unless serious risk"), ("Services", "School nurses, MHSTs")])

# u11-06
stack("u11-06", "hlth-contraception-effectiveness", "Contraception: most to least effective",
      "Only condoms also protect against STIs.",
      "From most effective: LARC such as implant, IUD, IUS; pill and injection with correct use; condoms in typical use.",
      ["LARC.", "Pill, injection.", "Condoms."],
      ["Long-acting reversible contraception (LARC)", "condoms", "intrauterine device (IUD)"],
      [("LARC", "implant, IUD, IUS"), ("Pill, injection", "correct use"), ("Condoms", "+ STI protection")], "less effective")

table("u11-06", "hlth-sti-table", "Key STIs",
      "Testing, condoms, vaccination and partner notification reduce spread.",
      "Rows: chlamydia, often no symptoms, infertility; gonorrhoea, antibiotic resistance; syphilis, rising; HPV, warts and cervical cancer, vaccine at 12 to 13; HIV, undetectable equals untransmittable, PrEP.",
      ["Chlamydia.", "Gonorrhoea.", "Syphilis.", "HPV.", "HIV."],
      ["Chlamydia", "Gonorrhoea", "syphilis", "undetectable equals untransmittable", "PrEP"],
      [("Chlamydia", "Silent; infertility"), ("Gonorrhoea", "Resistance"), ("Syphilis", "Rising"), ("HPV", "Vaccine at 12–13"), ("HIV", "U = U; PrEP")])

table("u11-06", "hlth-emergency-contraception", "Emergency contraception",
      "Contraception is free from NHS sexual health clinics and GPs.",
      "Rows: pills, most effective the sooner taken; copper IUD, the most effective option, up to five days.",
      ["Pills.", "Copper IUD."],
      ["Emergency contraception", "copper IUD", "five days"],
      [("Pills", "Sooner = better"), ("Copper IUD", "Most effective, ≤ 5 days")])

# u11-07
radial("u11-07", "hlth-young-adult-transitions", "Transitions in young adulthood",
       "Habits formed now often persist.",
       "Centre: young adult. Arms: leaving home; education or training; starting work; relationships; financial independence.",
       ["Home.", "Education.", "Work.", "Relationships.", "Money."],
       ["Leaving home", "financial independence", "NEET"],
       "Young adult", [("Leaving home", None), ("Education, training", None), ("Starting work", None), ("Relationships", None), ("Money", "independence")], offset=0)

table("u11-07", "hlth-young-adult-deaths", "Leading causes of death in young adults",
      "Mental health problems often begin in the late teens and early twenties.",
      "Rows: suicide; accidents, especially road traffic collisions; drug poisoning.",
      ["Suicide.", "Accidents.", "Drugs."],
      ["suicide", "accidents", "drug poisoning"],
      [("Suicide", "Mental health"), ("Accidents", "Road collisions"), ("Drug poisoning", "Drug use")])

chain("u11-07", "hlth-transition-services", "Moving to adult services",
      "Poorly managed transitions lead to disengagement.",
      "Steps: plan early from about 13 to 14; named worker; involve the young person; flexible timing around 18; adult service.",
      ["Plan early.", "Named worker.", "Involve.", "Flexible."],
      ["planned transition", "named worker", "13 to 14"],
      [("Start at 13–14", "plan"), ("Named worker", None), ("Involve the young person", None)], "Flexible move to adult care", kind="sequence", endColour="good")

# u11-08
chain("u11-08", "hlth-health-check-flow", "The NHS Health Check",
      "Every five years for adults aged 40 to 74 without existing heart disease or diabetes.",
      "Steps: measure blood pressure, cholesterol, BMI; ask about smoking, alcohol, activity; estimate 10-year risk of heart disease and stroke; advice, referral or treatment such as statins.",
      ["Measure.", "Ask.", "Risk.", "Act."],
      ["40 to 74", "every five years", "statins"],
      [("Measure", "BP, cholesterol, BMI"), ("Ask", "smoking, alcohol, activity"), ("10-year risk", "heart, stroke")], "Advice, referral, treatment", kind="sequence", endColour="good")

table("u11-08", "hlth-adult-screening", "Adult screening programmes",
      "Eligibility ages and intervals change; check current NHS guidance.",
      "Rows: cervical, 25 to 64, HPV test; breast, women 50 to 71 every three years; bowel, FIT every two years 50 to 74; AAA, men at 65; diabetic eye, diabetes from 12.",
      ["Cervical.", "Breast.", "Bowel.", "AAA.", "Diabetic eye."],
      ["Cervical screening", "Breast screening", "Bowel screening", "Abdominal aortic aneurysm", "Diabetic eye screening"],
      [("Cervical", "25–64: HPV"), ("Breast", "50–71: 3-yearly"), ("Bowel", "50–74: FIT, 2-yearly"), ("AAA", "Men at 65"), ("Diabetic eye", "Diabetes, 12+")])

table("u11-08", "hlth-check-limits", "Benefits and limits",
      "Lower uptake in deprived groups can widen inequalities.",
      "Two columns. Benefits: detect high blood pressure early, fewer deaths from bowel, breast and cervical cancer. Limits: low uptake where risk is high, false positives, overdiagnosis, anxiety.",
      ["Benefits.", "Limits."],
      ["false positives", "overdiagnosis", "uptake is lower in deprived groups"],
      [("Benefits", "Limits"), ("Early high BP", "Low uptake if deprived"), ("Fewer cancer deaths", "False positives"), ("Risk advice", "Overdiagnosis, anxiety")])

# u11-09
chain("u11-09", "hlth-menopause-stages", "Stages of menopause",
      "Premature ovarian insufficiency, before 40, affects about 1 in 100.",
      "Steps: perimenopause, fluctuating hormones and symptoms; menopause, no period for 12 months, average age 51; postmenopause, higher risk of osteoporosis and cardiovascular disease.",
      ["Perimenopause.", "Menopause.", "Postmenopause."],
      ["Perimenopause", "12 months", "51", "Premature ovarian insufficiency"],
      [("Perimenopause", "hormones fluctuate"), ("Menopause", "12 months no period; ~51"), ("Postmenopause", "lower oestrogen")], "Higher osteoporosis, CVD risk", kind="sequence")

radial("u11-09", "hlth-menopause-symptoms", "Common symptoms",
       "Experiences vary widely.",
       "Centre: menopause. Arms: hot flushes and night sweats; sleep problems; low mood or anxiety; poor concentration; joint aches; vaginal dryness.",
       ["Flushes.", "Sleep.", "Mood.", "Concentration.", "Joints.", "Dryness."],
       ["hot flushes", "night sweats", "vaginal dryness"],
       "Menopause", [("Hot flushes, sweats", None), ("Sleep problems", None), ("Low mood, anxiety", None), ("Poor concentration", None), ("Joint aches", None), ("Vaginal dryness", None)], offset=0)

table("u11-09", "hlth-menopause-treatment", "Treatment and support",
      "An HRT prescription prepayment certificate began in England in 2023.",
      "Rows: HRT, most effective for many symptoms, discuss benefits and risks; CBT; lifestyle; non-hormonal medicines; workplace support and Equality Act protection.",
      ["HRT.", "CBT.", "Lifestyle.", "Non-hormonal.", "Work."],
      ["Hormone replacement therapy (HRT)", "CBT", "non-hormonal medicines", "Equality Act 2010"],
      [("HRT", "Most effective; discuss risks"), ("CBT", "Mood, flushes"), ("Lifestyle", "Activity, sleep"), ("Non-hormonal", "Medicines"), ("Work", "Support; Equality Act")])

# u11-10
table("u11-10", "hlth-le-vs-hle", "Life expectancy and healthy life expectancy",
      "Both are much lower in deprived areas.",
      "Rows: life expectancy, total years, rose for a century, slowed after 2011; healthy life expectancy, years in good health, much lower; gap, last 15 to 20 years in poorer health.",
      ["Life expectancy.", "Healthy LE.", "Gap."],
      ["Life expectancy", "Healthy life expectancy", "15 to 20 years"],
      [("Life expectancy", "Slowed after 2011"), ("Healthy LE", "Years in good health"), ("The gap", "15–20 years in poorer health")])

radial("u11-10", "hlth-functional-ability", "Healthy ageing",
       "The UN Decade of Healthy Ageing runs 2021 to 2030.",
       "Centre: functional ability. Arms: intrinsic capacity, physical and mental; environment, homes, transport, services, attitudes.",
       ["Intrinsic capacity.", "Environment."],
       ["functional ability", "intrinsic capacity", "environment", "Decade of Healthy Ageing"],
       "Functional ability", [("Intrinsic capacity", "body and mind"), ("Environment", "homes, transport, attitudes"), ("Free of ageism", None)], offset=0)

table("u11-10", "hlth-ageing-modifiable", "What helps people age well",
      "Loneliness is linked to poorer health.",
      "Rows: strength and balance at least two days a week; good nutrition; not smoking, moderate alcohol; social connection; mental stimulation.",
      ["Strength.", "Nutrition.", "Smoking.", "Connection.", "Stimulation."],
      ["strength and balance", "Loneliness", "social connection"],
      [("Strength, balance", "2+ days a week"), ("Nutrition", "Good diet"), ("Habits", "No smoking, less alcohol"), ("Connection", "Against loneliness"), ("Stimulation", "Mental activity")])

# u11-11
chain("u11-11", "hlth-frailty-decline", "Why frailty matters",
      "Frailty is not inevitable and can sometimes be improved.",
      "Steps: reduced reserve across body systems; minor illness or change; big decline in function; loss of independence.",
      ["Low reserve.", "Minor trigger.", "Big decline.", "Dependence."],
      ["Frailty", "reduced reserve", "Clinical Frailty Scale"],
      [("Low reserve", "weakness, weight loss"), ("Minor illness", "e.g. UTI"), ("Big decline", None)], "Loss of independence", endColour="bad")

B.mk("u11-11", "hlth-falls-rates", "barchart", "Falls by age",
     "Around one in three over 65 fall each year, about half of those over 80.",
     "Bar chart of share falling each year: over 65 about 33%; over 80 about 50%.",
     ["Over 65: 33.", "Over 80: 50."],
     terms=["one in three", "about half of those over 80"],
     categories=["over 65", "over 80"], values=[33, 50], range={"y": [0, 60]}, ticks=[20, 40, 60],
     axisLabels=["age", "% falling each year"], checks=[{"type": "mode", "value": "over 80", "name": "falls rise with age"}])

table("u11-11", "hlth-falls-prevention", "Causes and prevention",
      "Personal alarms and teaching how to get up reduce the harm of a long lie.",
      "Rows: weak muscles and poor balance, strength and balance exercise; sedatives, medication review; poor eyesight, eye tests and cataract surgery; home hazards, occupational therapy; fractures, treat osteoporosis.",
      ["Exercise.", "Medicines.", "Eyes.", "Home.", "Bones."],
      ["strength and balance", "medication review", "cataract surgery", "osteoporosis", "long lie"],
      [("Weak, unsteady", "Strength and balance"), ("Sedatives", "Medication review"), ("Poor eyesight", "Eye test, cataracts"), ("Home hazards", "Occupational therapy"), ("Fracture risk", "Treat osteoporosis")])

# u11-12
radial("u11-12", "hlth-who-carers", "Who carers are",
       "Around 5 million in England and Wales provided unpaid care in the 2021 Census.",
       "Centre: unpaid carer. Arms: young carers under 18; parents of disabled children; partners; adult children of older parents; older carers.",
       ["Young.", "Parents.", "Partners.", "Adult children.", "Older carers."],
       ["young carers", "5 million", "2021 Census"],
       "Unpaid carer", [("Young carers", "under 18"), ("Parents", "disabled children"), ("Partners", None), ("Adult children", None), ("Older carers", None)], offset=0)

table("u11-12", "hlth-caring-impact", "The impact of caring",
      "Carers' own health is often neglected.",
      "Two columns. Positive: meaning, closeness. Negative: stress, fatigue, depression, physical strain, isolation, reduced work, young carers missing school.",
      ["Positive.", "Negative."],
      ["meaning and closeness", "stress", "isolation"],
      [("Can bring", "Can cost"), ("Meaning", "Stress, depression"), ("Closeness", "Isolation, strain"), ("Purpose", "Work, money, school")])

table("u11-12", "hlth-carer-rights", "Carers' rights",
      "GPs can record carers and offer health checks and flu vaccines.",
      "Rows: Care Act 2014, carer's assessment; Carer's Allowance, 35 hours a week or more; Carer's Leave Act 2023, unpaid leave from April 2024; local carers' centres, advice and peer support.",
      ["Assessment.", "Allowance.", "Leave.", "Centres."],
      ["carer's assessment", "Carer's Allowance", "35 hours", "Carer's Leave Act 2023"],
      [("Care Act 2014", "Carer's assessment"), ("Carer's Allowance", "35+ hours a week"), ("Carer's Leave Act", "Unpaid leave, 2024"), ("Carers' centres", "Advice, peer support")])

# u11-13
table("u11-13", "hlth-palliative-vs-eol", "Palliative and end of life care",
      "Most people say they would prefer to die at home, though many die in hospital.",
      "Two columns. Palliative care: life-limiting illness, quality of life, physical, psychological, social, spiritual needs. End of life care: usually the last year of life, including the last days.",
      ["Palliative.", "End of life."],
      ["Palliative care", "End of life care", "hospices", "last year of life"],
      [("Palliative care", "End of life care"), ("Life-limiting illness", "Last year of life"), ("Quality of life", "Including last days"), ("Whole person", "Home, hospice, hospital")])

table("u11-13", "hlth-advance-planning", "Planning ahead",
      "An advance decision to refuse treatment is legally binding if valid and applicable.",
      "Rows: advance care planning, record wishes and preferred place; lasting power of attorney for health and welfare; advance decision to refuse treatment; DNACPR and ReSPECT forms.",
      ["ACP.", "LPA.", "ADRT.", "DNACPR."],
      ["Advance care planning", "lasting power of attorney", "advance decision to refuse treatment", "ReSPECT"],
      [("Advance care plan", "Wishes, place of care"), ("LPA (health)", "Trusted decision-maker"), ("ADRT", "Legally binding refusal"), ("DNACPR, ReSPECT", "Emergency treatment")])

table("u11-13", "hlth-assisted-dying-debate", "The assisted dying debate",
      "Assisted dying is illegal in the UK at present; check the current legal position.",
      "Two columns. Supporters: autonomy, relief of suffering. Opponents: protecting vulnerable people, need for better palliative care.",
      ["Supporters.", "Opponents."],
      ["Assisted dying", "autonomy", "vulnerable people"],
      [("Supporters", "Opponents"), ("Autonomy", "Protect the vulnerable"), ("Relieve suffering", "Better palliative care first")])

B.save()
