"""Health 08, infectious and long-term conditions."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("health", "u08")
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


# u08-01
table("u08-01", "hlth-pathogen-types", "Four types of pathogen",
      "Antibiotics treat many bacterial infections but do not work against viruses.",
      "Rows: bacteria, single-celled, for example tuberculosis and Salmonella, antibiotics; viruses, reproduce only inside host cells, for example flu and measles; fungi, for example athlete's foot and thrush; parasites, for example malaria and worms.",
      ["Bacteria.", "Viruses.", "Fungi.", "Parasites."],
      ["Bacteria", "Viruses", "Fungi", "Parasites"],
      [("Bacteria", "TB, Salmonella: antibiotics"), ("Viruses", "Flu, measles: no antibiotics"), ("Fungi", "Athlete's foot, thrush"), ("Parasites", "Malaria, worms")])

radial("u08-01", "hlth-transmission-routes", "Six routes of transmission",
       "Knowing the route tells you which precaution breaks it.",
       "Centre: pathogen. Arms: direct contact; indirect contact via fomites; respiratory droplets and aerosols; faecal–oral; blood-borne; vectors such as mosquitoes and ticks.",
       ["Direct.", "Fomites.", "Droplets.", "Faecal–oral.", "Blood-borne.", "Vectors."],
       ["Direct contact", "fomites", "Faecal–oral", "Blood-borne", "Vectors"],
       "Pathogen", [("Direct contact", None), ("Fomites", "door handles"), ("Droplets, aerosols", None), ("Faecal–oral", "norovirus"), ("Blood-borne", "hep B, HIV"), ("Vectors", "mosquitoes, ticks")], offset=0)

row("u08-01", "hlth-infection-triangle", "Infection depends on three things",
    "Whether infection leads to illness depends on the pathogen, the dose and the host.",
    "Three blocks: pathogen, how harmful it is; dose, how much is received; host, age, pregnancy, long-term conditions, weakened immunity.",
    ["Pathogen.", "Dose.", "Host."],
    ["pathogen", "dose", "host"],
    [("Pathogen", "how harmful", None), ("Dose", "how much", None), ("Host", "age, immunity, conditions", None)])

# u08-02
chain("u08-02", "hlth-chain-infection", "The chain of infection",
      "Removing any one link stops the infection spreading.",
      "Six links in a cycle-like sequence: infectious agent, reservoir, portal of exit, mode of transmission, portal of entry, susceptible host.",
      ["Agent.", "Reservoir.", "Exit.", "Transmission.", "Entry.", "Host."],
      ["Infectious agent", "Reservoir", "Portal of exit", "Mode of transmission", "Portal of entry", "Susceptible host"],
      [("Infectious agent", "the pathogen"), ("Reservoir", "where it lives"), ("Portal of exit", "cough, faeces"), ("Mode of transmission", "hands, droplets"), ("Portal of entry", "mouth, skin, catheter")], "Susceptible host", kind="sequence", endColour="bad")

table("u08-02", "hlth-break-links", "Breaking each link",
      "Hand hygiene is the single most important measure.",
      "Rows: reservoir, cleaning and disinfection; portal of exit, cover coughs and sneezes; transmission, hand hygiene; portal of entry, dressings and aseptic technique; host, vaccination and nutrition.",
      ["Clean.", "Cover.", "Hands.", "Dressings.", "Vaccinate."],
      ["hand hygiene", "aseptic technique", "Cleaning and disinfection"],
      [("Reservoir", "Clean and disinfect"), ("Portal of exit", "Cover coughs"), ("Transmission", "Hand hygiene"), ("Portal of entry", "Dressings, aseptic technique"), ("Host", "Vaccination, nutrition")])

table("u08-02", "hlth-standard-precautions", "Standard precautions",
      "Used for everyone, every time, whether or not infection is known.",
      "Rows: hand hygiene, WHO five moments; PPE, gloves aprons masks when exposure risk; sharps linen and waste, safe handling; respiratory hygiene, catch it bin it kill it; illness, stay away 48 hours after vomiting or diarrhoea stops.",
      ["Hands.", "PPE.", "Sharps.", "Catch it.", "48 hours."],
      ["five moments", "catch it, bin it, kill it", "48 hours"],
      [("Hand hygiene", "WHO five moments"), ("PPE", "Gloves, aprons, masks"), ("Sharps, linen, waste", "Safe handling"), ("Respiratory hygiene", "Catch it, bin it, kill it"), ("Vomiting, diarrhoea", "Off for 48 hours after")])

# u08-03
chain("u08-03", "hlth-vaccine-memory", "How a vaccine works",
      "Later exposure triggers a faster, stronger response.",
      "Steps: harmless antigen given, such as inactivated virus, protein or mRNA; immune system makes antibodies; memory cells are kept; on real exposure, fast strong response.",
      ["Antigen.", "Antibodies.", "Memory cells.", "Fast response."],
      ["memory cells", "mRNA", "antibodies"],
      [("Harmless antigen", "inactivated, protein, mRNA"), ("Antibodies made", None), ("Memory cells kept", None)], "Fast response on exposure", endColour="good")

B.mk("u08-03", "hlth-herd-threshold", "graph", "Herd immunity threshold",
     "The threshold is about 1 − 1 ÷ R0: the more infectious the disease, the higher the coverage needed.",
     "Graph of herd immunity threshold against R0 from 1 to 20: rises steeply then levels towards 1; R0 of 15 gives about 0.93, measles range needs about 95% coverage.",
     ["Threshold rises with R0.", "Levels off towards 100%.", "Measles R0 12–18 needs about 95%."],
     terms=["herd immunity threshold", "1 − 1 ÷ R_{0}", "95%"],
     range={"x": [0, 20], "y": [0, 1]}, ticks=[[2, 4, 6, 8, 10, 12, 14, 16, 18, 20], [0.25, 0.5, 0.75, 1]], height=[340, 320], xLabelBelow=True,
     axisLabels=["R0", "share immune needed"],
     curves=[{"expr": "1-1/x", "colour": "a1", "domain": [1, 20]}], points=[{"x": 2, "y": 0.5, "label": "R0 2: 50%"}, {"x": 15, "y": 0.9333, "label": "measles"}],
     checks=[{"type": "point", "expr": "1-1/x", "x": 15, "y": 0.9333, "name": "R0 15 needs about 93%"},
             {"type": "point", "expr": "1-1/x", "x": 2, "y": 0.5, "name": "R0 2 needs 50%"}])

table("u08-03", "hlth-hesitancy-drivers", "Vaccine hesitancy: causes and responses",
      "The WHO lists vaccine hesitancy as a major threat to global health.",
      "Rows: confidence in safety, trusted health professionals; complacency when diseases are rare, clear information; convenience, flexible clinics and reminders; misinformation, respectful discussion.",
      ["Confidence.", "Complacency.", "Convenience.", "Misinformation."],
      ["confidence in safety", "complacency", "convenience", "misinformation"],
      [("Confidence", "Trusted professionals"), ("Complacency", "Clear information"), ("Convenience", "Reminders, flexible clinics"), ("Misinformation", "Discuss respectfully")])

# u08-04
chain("u08-04", "hlth-amr-selection", "How resistance spreads",
      "This is natural selection.",
      "Steps: mixed population with a few resistant bacteria; antibiotic kills susceptible bacteria; resistant ones survive; they multiply and become dominant.",
      ["Mixed population.", "Susceptible die.", "Resistant survive.", "Resistant dominate."],
      ["natural selection", "resistant", "susceptible"],
      [("Mixed bacteria", "a few resistant"), ("Antibiotic used", "susceptible die"), ("Resistant survive", None)], "Resistant strain spreads", endColour="bad")

B.mk("u08-04", "hlth-amr-deaths", "barchart", "Deaths from resistance",
     "Without action, resistance could cause 10 million deaths a year by 2050.",
     "Bar chart of deaths per year in millions: 2019 directly caused about 1.27; 2050 projection without action 10.",
     ["2019: 1.27 million.", "2050 projection: 10 million."],
     terms=["1.27 million", "10 million", "2050"],
     categories=["2019 (estimated)", "2050 (if no action)"], values=[1.27, 10], range={"y": [0, 12]}, ticks=[2, 4, 6, 8, 10, 12],
     axisLabels=["year", "deaths a year (millions)"], checks=[{"type": "mode", "value": "2050 (if no action)", "name": "projection far exceeds 2019"}])

radial("u08-04", "hlth-amr-actions", "Tackling resistance",
       "Common procedures such as caesareans and chemotherapy rely on effective antibiotics.",
       "Centre: antimicrobial resistance. Arms: stewardship; infection prevention; surveillance; less farm use and new antibiotics; public role.",
       ["Stewardship.", "Prevention.", "Surveillance.", "Farming.", "Public."],
       ["Antimicrobial stewardship", "Surveillance", "Infection prevention"],
       "Resistance", [("Stewardship", "right drug, right time"), ("Infection prevention", None), ("Surveillance", None), ("Farming, new drugs", None), ("Public role", "no antibiotics for colds")], offset=0)

# u08-05
chain("u08-05", "hlth-atherosclerosis", "From plaque to heart attack",
      "Narrowing causes angina; a sudden blockage causes a heart attack.",
      "Steps: fatty plaque builds in artery wall; artery narrows causing angina on exertion; plaque ruptures and a clot forms; artery blocked, heart attack or stroke.",
      ["Plaque.", "Narrowing.", "Rupture.", "Blockage."],
      ["atherosclerosis", "angina", "heart attack", "myocardial infarction"],
      [("Plaque builds", "fatty"), ("Artery narrows", "angina"), ("Plaque ruptures", "clot forms")], "Heart attack or stroke", endColour="bad")

table("u08-05", "hlth-cvd-risk-factors", "CVD risk factors",
      "INTERHEART: nine modifiable factors account for about 90% of first heart attack risk.",
      "Two columns. Non-modifiable: age, male sex, family history, ethnicity. Modifiable: smoking, blood pressure, cholesterol, diabetes, obesity, inactivity.",
      ["Fixed.", "Changeable."],
      ["Non-modifiable", "Modifiable", "INTERHEART"],
      [("Non-modifiable", "Modifiable"), ("Age, male sex", "Smoking, blood pressure"), ("Family history", "Cholesterol, diabetes"), ("Ethnicity, e.g. South Asian", "Obesity, inactivity, diet")])

table("u08-05", "hlth-heart-attack-999", "When to call 999",
      "These may be signs of a heart attack.",
      "Rows: chest pain that is crushing; spreads to arm, jaw or back; with breathlessness; with sweating or nausea.",
      ["Crushing.", "Spreading.", "Breathless.", "Sweating."],
      ["Call 999", "crushing", "breathlessness"],
      [("Chest pain", "Crushing"), ("Spreads", "Arm, jaw or back"), ("With", "Breathlessness"), ("Also", "Sweating, nausea")])

# u08-06
B.mk("u08-06", "hlth-bp-thresholds", "barchart", "Blood pressure thresholds (systolic)",
     "Diagnosis is confirmed out of the clinic, at 135/85 or above.",
     "Bar chart of systolic pressure in mmHg: ideal upper limit 120; home or ambulatory diagnosis 135; clinic trigger 140; same-day assessment 180.",
     ["Ideal up to 120.", "Home 135.", "Clinic 140.", "Same day 180."],
     terms=["120/80", "135/85", "140/90", "180/120"],
     categories=["ideal max", "home/ABPM", "clinic", "same day"], values=[120, 135, 140, 180], range={"y": [0, 200]}, ticks=[50, 100, 150, 200],
     axisLabels=["threshold", "systolic mmHg"], checks=[{"type": "mode", "value": "same day", "name": "180 needs same-day assessment"}])

chain("u08-06", "hlth-bp-diagnosis-path", "Diagnosing hypertension (NICE NG136)",
      "Out-of-clinic readings avoid white coat hypertension.",
      "Steps: clinic reading 140/90 or higher; offer ambulatory or home monitoring; average 135/85 or higher; hypertension confirmed.",
      ["Clinic.", "ABPM or home.", "Average.", "Confirmed."],
      ["NG136", "ambulatory", "white coat hypertension"],
      [("Clinic ≥ 140/90", None), ("Ambulatory or home", "24-hour"), ("Average ≥ 135/85", None)], "Hypertension confirmed", kind="sequence")

radial("u08-06", "hlth-bp-lifestyle", "Lowering blood pressure",
       "Medicines are chosen by age, ethnicity and other conditions.",
       "Centre: blood pressure. Arms: cut salt; be active; lose weight; limit alcohol and caffeine; stop smoking.",
       ["Salt.", "Activity.", "Weight.", "Alcohol.", "Smoking."],
       ["cutting salt", "stopping smoking", "caffeine"],
       "Blood pressure", [("Less salt", None), ("Be active", None), ("Lose weight", None), ("Less alcohol, caffeine", None), ("Stop smoking", None)], offset=0)

# u08-07
B.mk("u08-07", "hlth-stroke-types", "barchart", "Types of stroke",
     "About 85% of strokes are ischaemic.",
     "Bar chart of share of strokes: ischaemic about 85%; haemorrhagic about 15%.",
     ["Ischaemic 85.", "Haemorrhagic 15."],
     terms=["Ischaemic stroke", "Haemorrhagic stroke", "85%"],
     categories=["ischaemic (clot)", "haemorrhagic (bleed)"], values=[85, 15], range={"y": [0, 100]}, ticks=[25, 50, 75, 100],
     axisLabels=["type", "% of strokes"], checks=[{"type": "mode", "value": "ischaemic (clot)", "name": "most strokes are ischaemic"}])

row("u08-07", "hlth-fast-test", "FAST",
    "Even if symptoms pass, emergency assessment is needed.",
    "Four blocks: Face, has it fallen on one side; Arms, can they raise both; Speech, slurred or confused; Time, call 999.",
    ["Face.", "Arms.", "Speech.", "Time."],
    ["FAST", "Face", "Arms", "Speech", "Time"],
    [("Face", "fallen on one side?", "a1"), ("Arms", "raise both?", "a3"), ("Speech", "slurred?", "a4"), ("Time", "call 999", "a2")])

table("u08-07", "hlth-stroke-treatment", "Why speed matters",
      "Both treatments work best the sooner they are started.",
      "Rows: thrombolysis, clot-busting drug within hours; thrombectomy, clot removal for large blockages; stroke unit, specialist team; rehabilitation, physio, OT, speech therapy.",
      ["Thrombolysis.", "Thrombectomy.", "Stroke unit.", "Rehab."],
      ["thrombolysis", "thrombectomy", "Stroke units"],
      [("Thrombolysis", "Clot-busting, within hours"), ("Thrombectomy", "Clot removal"), ("Stroke unit", "Specialist team"), ("Rehabilitation", "Physio, OT, speech")])

# u08-08
chain("u08-08", "hlth-t2d-mechanism", "What goes wrong in type 2 diabetes",
      "It often develops slowly, with no symptoms for years.",
      "Steps: cells become resistant to insulin; pancreas cannot make enough to compensate; glucose stays in the blood; blood glucose rises.",
      ["Resistance.", "Not enough insulin.", "Glucose stays.", "High glucose."],
      ["resistant to insulin", "pancreas", "blood glucose"],
      [("Cells resist insulin", None), ("Pancreas can't keep up", None), ("Glucose stays in blood", None)], "Blood glucose rises", endColour="bad")

B.mk("u08-08", "hlth-hba1c-diagnosis", "barchart", "Reading HbA1c",
     "42–47 is high risk; 48 or above indicates diabetes.",
     "Bar chart of HbA1c thresholds in mmol/mol: high risk starts at 42; diabetes at 48.",
     ["High risk from 42.", "Diabetes from 48."],
     terms=["HbA1c", "48 mmol/mol", "42–47 mmol/mol"],
     categories=["high risk from", "diabetes from"], values=[42, 48], range={"y": [0, 60]}, ticks=[10, 20, 30, 40, 50, 60],
     axisLabels=["band", "mmol/mol"], checks=[{"type": "mode", "value": "diabetes from", "name": "48 is the diabetes threshold"}])

radial("u08-08", "hlth-diabetes-checks", "Annual diabetes checks",
       "DiRECT: almost half were in remission after a year on a low-calorie programme.",
       "Centre: annual review. Arms: eyes; feet; kidneys; blood pressure; cholesterol.",
       ["Eyes.", "Feet.", "Kidneys.", "BP.", "Cholesterol."],
       ["annual checks", "DiRECT", "remission"],
       "Annual review", [("Eyes", "sight loss"), ("Feet", "ulcers"), ("Kidneys", None), ("Blood pressure", None), ("Cholesterol", None)], offset=0)

# u08-09
row("u08-09", "hlth-four-ts", "The 4 Ts",
    "A child with these signs should see a GP the same day.",
    "Four blocks: Toilet, passing urine often or bedwetting; Thirsty; Tired; Thinner, weight loss.",
    ["Toilet.", "Thirsty.", "Tired.", "Thinner."],
    ["4 Ts", "Toilet", "Thirsty", "Tired", "Thinner"],
    [("Toilet", "often, bedwetting", "a1"), ("Thirsty", None, "a3"), ("Tired", None, "a4"), ("Thinner", "weight loss", "a2")])

table("u08-09", "hlth-dka-vs-hypo", "DKA versus hypo",
      "DKA needs emergency care; an unconscious person with a hypo needs 999.",
      "Two columns. DKA: too little insulin, ketones, vomiting, fast breathing, fruity breath, emergency care. Hypo: too much insulin or too little food, shaky, sweaty, confused, fast-acting sugar.",
      ["DKA.", "Hypo."],
      ["Diabetic ketoacidosis", "Hypoglycaemia", "ketones", "fast-acting sugar"],
      [("DKA", "Hypo"), ("No insulin: ketones", "Too much insulin"), ("Vomiting, fruity breath", "Shaky, sweaty, confused"), ("Emergency care", "Fast-acting sugar")])

table("u08-09", "hlth-t1-vs-t2", "Type 1 compared with type 2",
      "Type 1 is about 8% of diabetes in the UK and is not caused by lifestyle.",
      "Two columns. Type 1: immune destruction of beta cells, often childhood, lifelong insulin. Type 2: insulin resistance, linked to body fat, may go into remission.",
      ["Type 1.", "Type 2."],
      ["beta cells", "8%", "insulin"],
      [("Type 1", "Type 2"), ("Immune destroys beta cells", "Insulin resistance"), ("Often young, ~8%", "Linked to body fat"), ("Lifelong insulin", "Remission possible")])

# u08-10
table("u08-10", "hlth-benign-malignant", "Benign or malignant?",
      "Malignant tumours can metastasise through blood or lymph.",
      "Two columns. Benign: does not spread, does not invade. Malignant: invades nearby tissue, metastasises.",
      ["Benign.", "Malignant."],
      ["Malignant", "benign", "metastasise"],
      [("Benign", "Malignant"), ("Stays put", "Invades nearby tissue"), ("Does not spread", "Spreads via blood, lymph")])

radial("u08-10", "hlth-cancer-risks", "Preventable cancer risks",
       "Nearly four in ten UK cancer cases are linked to preventable risk factors.",
       "Centre: preventable cancer. Arms: smoking, the largest; excess weight; alcohol; UV radiation; infections such as HPV; diet and inactivity.",
       ["Smoking.", "Weight.", "Alcohol.", "UV.", "HPV.", "Diet."],
       ["Smoking", "Excess weight", "UV radiation", "HPV"],
       "Preventable cancer", [("Smoking", "largest"), ("Excess weight", None), ("Alcohol", None), ("UV radiation", None), ("HPV", "vaccine at 12–13"), ("Diet, inactivity", None)], offset=0)

table("u08-10", "hlth-screening-programmes", "Three cancer screening programmes",
      "Report new lumps, bleeding, persistent cough or changing moles to a GP.",
      "Rows: bowel, home test kit; breast, mammograms for women aged 50 to 71; cervical, HPV testing aged 25 to 64.",
      ["Bowel.", "Breast.", "Cervical."],
      ["Bowel screening", "Breast screening", "Cervical screening"],
      [("Bowel", "Home test kit"), ("Breast", "Mammogram, 50 to 71"), ("Cervical", "HPV test, 25 to 64")])

# u08-11
table("u08-11", "hlth-asthma-copd", "Asthma versus COPD",
      "Diagnosis of COPD uses spirometry.",
      "Two columns. Asthma: variable airway inflammation, often starts in childhood, triggers, reversible with inhalers. COPD: obstruction does not fully reverse, smoking main cause, over 35, worsens over years.",
      ["Asthma.", "COPD."],
      ["Asthma", "COPD", "spirometry", "does not fully reverse"],
      [("Asthma", "COPD"), ("Often childhood", "Usually over 35"), ("Triggers", "Smoking main cause"), ("Symptoms vary", "Does not fully reverse")])

radial("u08-11", "hlth-asthma-triggers", "Common asthma triggers",
       "A written asthma action plan helps people control symptoms.",
       "Centre: airways narrow. Arms: colds; pollen; house dust mites; animal fur; smoke; cold air and exercise.",
       ["Colds.", "Pollen.", "Dust mites.", "Fur.", "Smoke.", "Cold air."],
       ["triggers", "pollen", "house dust mites", "asthma action plan"],
       "Airways narrow", [("Colds", None), ("Pollen", None), ("Dust mites", None), ("Animal fur", None), ("Smoke", None), ("Cold air, exercise", None)], offset=0)

table("u08-11", "hlth-resp-999", "When to get urgent help",
      "Annual reviews check inhaler technique and update action plans.",
      "Rows: asthma, reliever not helping; asthma, too breathless to speak, eat or sleep; asthma, blue lips, call 999; COPD exacerbation, much worse breathlessness, confusion or chest pain.",
      ["Reliever.", "Breathless.", "Blue lips.", "COPD."],
      ["reliever inhaler", "exacerbation", "call 999"],
      [("Reliever not helping", "Urgent help"), ("Can't speak, eat, sleep", "Urgent help"), ("Blue lips", "Call 999"), ("COPD exacerbation", "Urgent medical help")])

# u08-12
B.mk("u08-12", "hlth-bmi-calc", "graph", "BMI = weight ÷ height²",
     "A 1.75 m adult weighing 92 kg has a BMI of about 30.",
     "Graph of BMI against weight for a height of 1.75 m: a straight line; 92 kg gives a BMI of about 30, the obesity threshold.",
     ["Straight line.", "92 kg gives about 30."],
     terms=["Body mass index", "30 or over obese"],
     range={"x": [40, 120], "y": [10, 40]}, ticks=[[40, 60, 80, 100, 120], [10, 20, 30, 40]], height=[340, 320], xLabelBelow=True,
     axisLabels=["weight (kg)", "BMI"],
     curves=[{"expr": "x/3.0625", "colour": "a1"}], points=[{"x": 92, "y": 30.04, "label": "92 kg"}],
     marks=[{"y": 25, "label": "25"}, {"y": 30, "label": "30"}],
     checks=[{"type": "point", "expr": "x/3.0625", "x": 92, "y": 30.04, "name": "92 kg at 1.75 m is BMI 30"}])

table("u08-12", "hlth-bmi-vs-waist", "BMI and waist-to-height ratio",
      "Lower BMI thresholds are used for some ethnic groups at higher risk.",
      "Rows: BMI 18.5–24.9 healthy; 25–29.9 overweight; 30 or over obese; BMI cannot tell fat from muscle; waist under half of height is a healthy target.",
      ["Healthy.", "Overweight.", "Obese.", "Limit.", "Waist."],
      ["waist-to-height ratio", "18.5–24.9", "25–29.9"],
      [("18.5–24.9", "Healthy"), ("25–29.9", "Overweight"), ("30 or over", "Obese"), ("BMI's limit", "Fat or muscle?"), ("Waist ÷ height", "Under 0.5")])

table("u08-12", "hlth-obesity-levels", "Population or individual action",
      "Foresight (2007) mapped over 100 interacting causes of an obesogenic environment.",
      "Two columns. Population: Soft Drinks Industry Levy, promotion restrictions, active travel. Individual: weight management services, behavioural programmes, medicines and surgery.",
      ["Population.", "Individual."],
      ["obesogenic", "Soft Drinks Industry Levy", "Foresight report"],
      [("Population", "Individual"), ("Sugar levy (2018)", "Weight management"), ("Promotion limits", "Behavioural programmes"), ("Active travel", "Medicines, surgery")])

# u08-13
table("u08-13", "hlth-dementia-types", "Types of dementia",
      "Dementia is not a normal part of ageing.",
      "Rows: Alzheimer's disease, most common; vascular dementia, reduced blood flow; dementia with Lewy bodies; frontotemporal, younger onset, personality or language changes.",
      ["Alzheimer's.", "Vascular.", "Lewy bodies.", "Frontotemporal."],
      ["Alzheimer's disease", "vascular dementia", "Lewy bodies", "frontotemporal dementia"],
      [("Alzheimer's", "Most common"), ("Vascular", "Reduced blood flow"), ("Lewy bodies", "Visual, movement"), ("Frontotemporal", "Younger, personality")])

B.mk("u08-13", "hlth-lancet-dementia", "barchart", "Potentially preventable dementia",
     "Lancet Commission 2024: 14 modifiable risk factors.",
     "Bar chart of share of dementia cases: about 45% could in theory be prevented or delayed; about 55% not attributable to these factors.",
     ["Modifiable 45.", "Other 55."],
     terms=["45%", "14 modifiable risk factors"],
     categories=["14 modifiable factors", "other causes"], values=[45, 55], range={"y": [0, 60]}, ticks=[20, 40, 60],
     axisLabels=["share", "% of cases"], checks=[{"type": "mode", "value": "other causes", "name": "slightly over half are not from modifiable factors"}])

chain("u08-13", "hlth-dementia-pathway", "From worry to support",
      "Early diagnosis gives time to plan.",
      "Steps: memory or thinking worries; see GP for tests; referral to memory assessment service; diagnosis, support and lasting power of attorney while capacity remains.",
      ["Worry.", "GP.", "Memory service.", "Plan."],
      ["memory assessment service", "lasting power of attorney", "carer's assessment"],
      [("Memory worries", None), ("See GP", "tests"), ("Memory assessment service", None)], "Support, plan, power of attorney", kind="sequence", endColour="good")

# u08-14
table("u08-14", "hlth-acute-vs-ltc", "Acute care versus long-term condition care",
      "Personalised care plans set goals agreed between the person and professionals.",
      "Two columns. Acute: treats quickly, aims for cure, e.g. setting a broken bone. Long-term: ongoing, maintains health and quality of life, relies on daily self-management, in primary care and community.",
      ["Acute.", "Long-term."],
      ["Acute care", "Long-term condition care", "Personalised care plans"],
      [("Acute", "Long-term"), ("Quick treatment", "Ongoing"), ("Aims to cure", "Quality of life"), ("Professional-led", "Self-managed daily")])

B.mk("u08-14", "hlth-ltc-share", "barchart", "The weight of long-term conditions",
     "About 15 million people in England have at least one long-term condition.",
     "Bar chart of share used by people with long-term conditions: about 50% of GP appointments; about 70% of hospital bed days.",
     ["GP appointments 50.", "Bed days 70."],
     terms=["15 million", "half of all GP appointments", "70% of hospital bed days"],
     categories=["GP appointments", "hospital bed days"], values=[50, 70], range={"y": [0, 100]}, ticks=[25, 50, 75, 100],
     axisLabels=["service", "% used by people with LTCs"], checks=[{"type": "mode", "value": "hospital bed days", "name": "bed days share is higher"}])

radial("u08-14", "hlth-ltc-examples", "Long-term conditions",
       "Cannot currently be cured but can be controlled.",
       "Centre: long-term condition. Arms: diabetes; asthma and COPD; heart disease; arthritis; epilepsy; dementia and mental health.",
       ["Diabetes.", "Asthma.", "Heart.", "Arthritis.", "Epilepsy.", "Dementia."],
       ["long-term condition", "arthritis", "epilepsy"],
       "Long-term condition", [("Diabetes", None), ("Asthma, COPD", None), ("Heart disease", None), ("Arthritis", None), ("Epilepsy", None), ("Dementia, mental health", None)], offset=0)

# u08-15
B.mk("u08-15", "hlth-multimorbidity-onset", "graph", "Earlier onset with deprivation",
     "Scottish study of 1.75 million people: multimorbidity began 10–15 years earlier in the most deprived areas.",
     "Graph comparing the share with multimorbidity rising with age for most deprived and most affluent areas: the deprived curve reaches the same level 10–15 years earlier.",
     ["Both rise with age.", "Deprived curve shifted 10–15 years earlier."],
     terms=["10–15 years earlier", "1.75 million", "Multimorbidity"],
     range={"x": [20, 90], "y": [0, 100]}, ticks=[[30, 40, 50, 60, 70, 80, 90], [25, 50, 75, 100]], height=[340, 320], xLabelBelow=True,
     axisLabels=["age", "% with 2+ conditions (illustrative)"],
     curves=[{"expr": "100/(1+exp(-(x-55)/8))", "colour": "a2", "label": "most deprived", "labelAt": [44, 85]},
             {"expr": "100/(1+exp(-(x-67)/8))", "colour": "a1", "label": "most affluent", "labelAt": [74, 22]}],
     checks=[{"type": "point", "expr": "100/(1+exp(-(x-55)/8))", "x": 55, "y": 50, "name": "deprived reach 50% at 55"},
             {"type": "point", "expr": "100/(1+exp(-(x-67)/8))", "x": 67, "y": 50, "name": "affluent reach 50% at 67"}])

radial("u08-15", "hlth-multimorbidity-challenges", "Challenges of multimorbidity",
       "Guidelines and services are often designed for single diseases.",
       "Centre: person with several conditions. Arms: treatment burden; polypharmacy; fragmented care; mental health.",
       ["Burden.", "Polypharmacy.", "Fragmented.", "Mental health."],
       ["Treatment burden", "Polypharmacy", "Fragmented care"],
       "Two or more conditions", [("Treatment burden", None), ("Polypharmacy", "interactions"), ("Fragmented care", None), ("Depression, anxiety", None)], offset=45)

table("u08-15", "hlth-ng56", "NICE NG56 approach",
      "People should not stop medicines without advice.",
      "Rows: goals and priorities, what matters to the person; treatment burden, assess it; medication review, stop what is no longer needed safely; coordination, one named professional, combined appointments, shared records.",
      ["Goals.", "Burden.", "Review.", "Coordinate."],
      ["NG56", "Medication reviews", "Care coordination"],
      [("Goals", "What matters to the person"), ("Burden", "Assess it"), ("Medication review", "GP or pharmacist"), ("Coordination", "One named professional")])

# u08-16
table("u08-16", "hlth-self-mgmt-hours", "Who manages a long-term condition?",
      "A few hours a year with professionals; thousands alone.",
      "Two columns. With professionals: a few hours a year, checks and advice. Self-managing: thousands of hours, medicines, monitoring, diet and activity, emotions, knowing when to seek help.",
      ["Professionals: a few hours.", "Self: thousands."],
      ["a few hours a year", "thousands of hours", "Self-management"],
      [("With professionals", "Self-managing"), ("A few hours a year", "Thousands of hours"), ("Checks, advice", "Medicines, monitoring"), ("Plan reviewed", "Knowing when to seek help")])

radial("u08-16", "hlth-self-mgmt-skills", "Core self-management skills",
       "Greater patient activation tends to mean better outcomes.",
       "Centre: self-management. Arms: problem-solving; decision-making; using resources; partnership; action planning.",
       ["Problems.", "Decisions.", "Resources.", "Partnership.", "Action plans."],
       ["Problem-solving", "decision-making", "partnership", "Action planning"],
       "Self-management", [("Problem-solving", None), ("Decision-making", None), ("Resources", None), ("Partnership", None), ("Action planning", "small goals")], offset=0)

table("u08-16", "hlth-supported-self-care", "Supporting self-care",
      "Social prescribing link workers connect people to community activities.",
      "Rows: structured education; personalised care and support planning; health coaching; social prescribing; digital tools.",
      ["Education.", "Planning.", "Coaching.", "Social prescribing.", "Digital."],
      ["Structured education", "Health coaching", "Social prescribing", "Digital tools"],
      [("Structured education", "Diabetes, arthritis"), ("Care planning", "Agreed goals"), ("Health coaching", "Motivational"), ("Social prescribing", "Walking groups"), ("Digital tools", "Apps, monitoring")])

# u08-17
table("u08-17", "hlth-disability-models", "Three models of disability",
      "The ICF combines medical and social views.",
      "Rows: medical model, problem within the person, treat or cure; social model, barriers in society disable; ICF, interaction of health condition, environment and personal factors.",
      ["Medical.", "Social.", "ICF."],
      ["medical model", "social model", "ICF"],
      [("Medical model", "Problem in the person"), ("Social model", "Barriers in society"), ("ICF (WHO)", "Interaction of both")])

chain("u08-17", "hlth-equality-act-test", "Equality Act 2010 definition",
      "Some conditions, such as cancer, HIV and MS, count from diagnosis.",
      "Steps: physical or mental impairment; substantial adverse effect; long-term, at least 12 months; on normal day-to-day activities, so disabled.",
      ["Impairment.", "Substantial.", "12 months.", "Day-to-day."],
      ["Equality Act 2010", "12 months", "substantial"],
      [("Impairment", "physical or mental"), ("Substantial effect", None), ("Long-term", "≥ 12 months")], "On day-to-day activities", kind="sequence")

table("u08-17", "hlth-reasonable-adjustments", "Reasonable adjustments in healthcare",
      "Adults with a learning disability are offered annual health checks.",
      "Rows: longer appointments; easy-read information; quiet waiting areas; accessible equipment; annual health checks.",
      ["Longer.", "Easy-read.", "Quiet.", "Accessible.", "Checks."],
      ["reasonable adjustments", "easy-read", "Annual health checks"],
      [("Time", "Longer appointments"), ("Information", "Easy-read"), ("Environment", "Quiet waiting areas"), ("Equipment", "Accessible"), ("Prevention", "Annual health checks")])

B.save()
