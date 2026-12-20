"""Veterinary 09, small animal medicine and surgery."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("veterinary", "u09")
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


# u09-01 Vomiting and diarrhoea
table("u09-01", "vet-vomit-regurg", "Vomiting or regurgitation?",
      "Regurgitation points to oesophageal disease such as megaoesophagus.",
      "Two columns. Vomiting: active, with nausea and abdominal effort; from the stomach or upper small intestine. Regurgitation: passive, without abdominal effort; from the oesophagus; food often undigested and tube-shaped.",
      ["Vomiting: active.", "Regurgitation: passive.", "Oesophageal source."],
      ["Vomiting", "Regurgitation", "abdominal effort", "megaoesophagus"],
      [("Vomiting", "Regurgitation"), ("Active: nausea, abdominal effort", "Passive: no abdominal effort"),
       ("From stomach or upper small intestine", "From the oesophagus"), ("Food or fluid", "Undigested, tube-shaped")])

table("u09-01", "vet-sb-lb", "Small bowel or large bowel diarrhoea?",
      "Weight loss suggests small bowel disease; straining suggests large bowel.",
      "Two columns. Small bowel: large volumes, slightly increased frequency, weight loss. Large bowel: small amounts, very frequent, mucus, fresh blood (haematochezia) and tenesmus.",
      ["Small bowel: volume, weight loss.", "Large bowel: frequency, mucus, blood, tenesmus."],
      ["Small bowel diarrhoea", "Large bowel diarrhoea", "haematochezia", "tenesmus"],
      [("Small bowel", "Large bowel"), ("Large volumes", "Small amounts"), ("Slightly more often", "Very frequent"),
       ("Weight loss", "Mucus, fresh blood, tenesmus")])

radial("u09-01", "vet-gi-red-flags", "Vomiting and diarrhoea: red flags",
       "Any of these means the animal should see a vet urgently.",
       "A centre, see a vet urgently, with five arms: repeated vomiting with no faeces (obstruction); haematemesis or melaena; lethargy, collapse, pale gums or pain; bloody diarrhoea in a young unvaccinated dog (parvovirus); very young, old or chronically ill patients.",
       ["Obstruction.", "Blood.", "Collapse, pale gums.", "Parvovirus.", "Vulnerable patients."],
       ["obstruction", "haematemesis", "melaena", "parvovirus", "see a vet urgently"],
       "See a vet urgently", [("Repeated vomiting", "no faeces: obstruction?"), ("Haematemesis or melaena", None),
                              ("Collapse, pale gums", "or pain"), ("Puppy, bloody diarrhoea", "parvovirus?"),
                              ("Very young, old, ill", "dehydrate fast")], offset=0)

chain("u09-01", "vet-chronic-gi", "Investigating chronic diarrhoea step by step",
      "Rule out extra-intestinal causes such as kidney or liver disease, pancreatitis and hypoadrenocorticism.",
      "A chain: faecal tests; blood tests; imaging; diet trials; biopsy. Chronic enteropathies in dogs are then classed by response to diet, antimicrobials or immunosuppression.",
      ["Faecal tests.", "Bloods.", "Imaging.", "Diet trial.", "Biopsy."],
      ["step-wise investigation", "faecal tests", "diet trials", "biopsy", "Chronic enteropathies"],
      [("Faecal tests", None), ("Blood tests", "extra-intestinal causes"), ("Imaging", None), ("Diet trial", None), ("Biopsy", None)],
      "Class by response to treatment")

row("u09-01", "vet-ce-response", "Chronic enteropathy: classed by response",
    "Each trial is tried in turn, under veterinary direction.",
    "Three boxes: responds to diet; responds to antimicrobials; responds to immunosuppression.",
    ["Diet.", "Antimicrobials.", "Immunosuppression."],
    ["Chronic enteropathies", "response to diet, antimicrobials or immunosuppression"],
    [("Diet", "responsive", "good"), ("Antimicrobial", "responsive", "a3"), ("Immunosuppressant", "responsive", "a4")], rowH=90)

# u09-02 Cardiac disease
table("u09-02", "vet-heart-diseases", "Common heart diseases of dogs and cats",
      "Many cats with HCM have no murmur.",
      "Three rows. MMVD: small-breed dogs such as Cavaliers; left apical systolic murmur. DCM: large breeds such as Dobermanns; weak enlarged heart, arrhythmias, sudden death. HCM: cats; thickened left ventricular walls; may have no murmur; ATE.",
      ["MMVD: small dogs.", "DCM: large dogs.", "HCM: cats."],
      ["myxomatous mitral valve disease", "Cavalier King Charles Spaniel", "dilated cardiomyopathy", "Dobermann", "hypertrophic cardiomyopathy"],
      [("MMVD: small dogs", "Left apical systolic murmur"), ("DCM: large dogs", "Weak enlarged heart, arrhythmias"),
       ("HCM: cats", "Thick LV walls; often no murmur")])

row("u09-02", "vet-hf-signs", "Signs of heart failure",
    "Cats with heart failure rarely cough: they breathe fast, often with an open mouth.",
    "Three boxes. Left-sided congestive failure: pulmonary oedema, fast breathing, cough in dogs. Right-sided failure: ascites and pleural effusion. Low output: weakness, exercise intolerance, syncope.",
    ["Left: pulmonary oedema.", "Right: ascites, effusion.", "Low output: syncope."],
    ["Left-sided congestive heart failure", "Right-sided failure", "Low output", "syncope"],
    [("Left-sided", "pulmonary oedema: fast breathing", "a1"), ("Right-sided", "ascites, pleural effusion", "a3"),
     ("Low output", "weakness, syncope", "a4")])

chain("u09-02", "vet-ate", "Aortic thromboembolism in a cat",
      "ATE is an emergency: the cat needs a vet immediately.",
      "A chain: cardiomyopathy such as HCM; a clot forms in the heart; it travels down the aorta; it lodges where the aorta divides to the hind limbs; sudden painful hind limb paralysis with cold limbs and no pulses.",
      ["HCM.", "Clot.", "Lodges.", "Cold, pulseless hind limbs."],
      ["aortic thromboembolism", "hind limb paralysis", "no pulses"],
      [("Cardiomyopathy", "such as HCM"), ("Clot forms", "in the heart"), ("Travels in the aorta", None), ("Lodges at hind limb split", None)],
      "Painful paralysis, cold limbs, no pulses", endColour="bad")

row("u09-02", "vet-cardiac-screening", "Screening for heart disease",
    "Breathlessness, open-mouth breathing in a cat, blue gums or collapse are emergencies.",
    "Three boxes: Dobermanns, echocardiography and 24-hour Holter for DCM; Cavaliers, breed scheme screening before breeding; cats, NT-proBNP supports a suspicion of cardiomyopathy.",
    ["Dobermann: echo, Holter.", "Cavalier: breed scheme.", "Cat: NT-proBNP."],
    ["echocardiography", "24-hour Holter", "NT-proBNP"],
    [("Dobermann", "echo + 24-h Holter", "a1"), ("Cavalier", "breed scheme before breeding", "a3"), ("Cat", "NT-proBNP", "a4")])

# u09-03 Respiratory disease
table("u09-03", "vet-resp-localise", "The breathing pattern localises disease",
      "Cyanosis means severe hypoxaemia and is an emergency.",
      "Four rows. Upper airway: stertor or stridor, worse on inspiration. Lower airway: expiratory effort, wheezes, cough. Pulmonary parenchyma: fast breathing, crackles. Pleural space: rapid shallow breathing, quiet lung sounds.",
      ["Upper: noisy, inspiratory.", "Lower: expiratory.", "Parenchyma: crackles.", "Pleural: quiet, shallow."],
      ["breathing pattern", "Upper airway", "Lower airway", "parenchymal", "Pleural space"],
      [("Upper airway", "Stertor, stridor; inspiratory"), ("Lower airway", "Expiratory effort, wheeze, cough"),
       ("Lung parenchyma", "Fast breathing, crackles"), ("Pleural space", "Rapid, shallow; quiet sounds")])

table("u09-03", "vet-resp-conditions", "Matching the patient to the condition",
      "Kennel cough follows mixing with other dogs; cat flu also causes mouth ulcers.",
      "Five rows: BOAS in flat-faced breeds; feline asthma with cough and expiratory effort; kennel cough, harsh cough after mixing; tracheal collapse, honking cough in small breeds; laryngeal paralysis, stridor in older large dogs, worse in heat.",
      ["BOAS.", "Feline asthma.", "Kennel cough.", "Tracheal collapse.", "Laryngeal paralysis."],
      ["Feline asthma", "kennel cough", "Tracheal collapse", "Laryngeal paralysis"],
      [("Flat-faced breed", "BOAS"), ("Cat, cough, expiratory effort", "Feline asthma"), ("Harsh cough after kennels", "Kennel cough"),
       ("Small breed, honking cough", "Tracheal collapse"), ("Old large dog, stridor", "Laryngeal paralysis")])

row("u09-03", "vet-boas", "BOAS: three narrow points",
    "The Respiratory Function Grading Scheme grades Pugs, French Bulldogs and Bulldogs.",
    "Three boxes along the airway: narrow nostrils; long soft palate; narrow trachea. Surgery can widen nostrils and shorten the soft palate. Heatstroke risk is high.",
    ["Nostrils.", "Soft palate.", "Trachea."],
    ["narrow nostrils", "long soft palate", "narrow trachea", "Respiratory Function Grading Scheme"],
    [("Narrow nostrils", "can be widened", "a1"), ("Long soft palate", "can be shortened", "a3"), ("Narrow trachea", None, "a4")], rowH=90)

# u09-04 CKD
chain("u09-04", "vet-ckd-signs", "How CKD shows itself",
      "Dehydration can raise creatinine without kidney disease, so tests are repeated.",
      "A chain: kidneys lose concentrating ability; polyuria and polydipsia; weight loss and poor appetite; vomiting and poor coat. Diagnosis combines creatinine, SDMA and urine specific gravity.",
      ["Concentrating ability lost.", "PU/PD.", "Weight loss.", "Vomiting."],
      ["concentrate urine", "polyuria and polydipsia", "SDMA", "urine specific gravity"],
      [("Cannot concentrate urine", None), ("Polyuria, polydipsia", "early sign"), ("Weight loss", "poor appetite"), ("Vomiting", "poor coat")],
      "Confirm: creatinine, SDMA + USG")

B.mk("u09-04", "vet-iris-cat", "blocks", "IRIS stages of CKD in cats (creatinine)",
     "Stage on fasting creatinine and SDMA in a stable, hydrated cat; then substage.",
     "Four stages on a creatinine scale in micromol per litre: stage 1 under 140; stage 2, 140 to 250; stage 3, 251 to 440; stage 4 over 440.",
     ["1: under 140.", "2: 140–250.", "3: 251–440.", "4: over 440."],
     terms=["IRIS", "stage 2", "140 to 250", "over 440"],
     cols=4, rows=1, cover=True, rowH=100,
     blocks=[{"label": "Stage 1", "note": "< 140", "col": 0, "row": 0, "colour": "good"},
             {"label": "Stage 2", "note": "140–250", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Stage 3", "note": "251–440", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Stage 4", "note": "> 440", "col": 3, "row": 0, "colour": "bad"}])

row("u09-04", "vet-iris-substage", "IRIS substaging",
    "Hypertension damages eyes, brain, heart and kidneys.",
    "Two boxes: proteinuria, measured by the urine protein to creatinine ratio (UPC); systolic blood pressure.",
    ["Proteinuria: UPC.", "Systolic blood pressure."],
    ["Substaging", "urine protein to creatinine ratio", "systolic blood pressure"],
    [("Proteinuria", "UPC ratio", "a1"), ("Blood pressure", "systolic", "a4")], rowH=90)

radial("u09-04", "vet-ckd-management", "Managing CKD",
       "Sudden worsening or not eating needs prompt attention: acute-on-chronic injury.",
       "A centre, CKD care, with five arms: renal diet (restricted phosphate); water intake; treat hypertension and proteinuria; manage complications (phosphate, low potassium in cats, anaemia, nausea); regular rechecks.",
       ["Renal diet.", "Water.", "BP and proteinuria.", "Complications.", "Rechecks."],
       ["renal diet", "water intake", "hyperphosphataemia", "hypokalaemia"],
       "CKD care", [("Renal diet", "less phosphate"), ("Water intake", "wet food, fountains"), ("Treat BP, proteinuria", None),
                    ("Complications", "phosphate, K+, anaemia"), ("Recheck", "bloods, urine, BP")], offset=0)
# u09-05 Diabetes mellitus
table("u09-05", "vet-diabetes-species", "Diabetes in dogs and cats compared",
      "Signs in both: polyuria, polydipsia, polyphagia and weight loss.",
      "Two columns. Dog: like human type 1, beta cells destroyed, insulin for life; linked to dioestrus and pancreatitis; cataracts. Cat: like human type 2, insulin resistance with obesity; diabetic remission possible with early insulin and a low-carbohydrate diet; plantigrade stance.",
      ["Dog: type 1-like.", "Cat: type 2-like.", "Remission in cats."],
      ["beta cells", "insulin for life", "insulin resistance", "diabetic remission", "plantigrade stance"],
      [("Dog", "Cat"), ("Like type 1: beta cells destroyed", "Like type 2: insulin resistance"),
       ("Insulin for life", "Remission possible"), ("Dioestrus, pancreatitis", "Obesity, corticosteroids"), ("Cataracts", "Plantigrade stance")])

B.mk("u09-05", "vet-glucose-curve", "graph", "Reading a blood glucose curve",
     "Illustrative. Insulin type and amount are always chosen by the vet.",
     "Illustrative blood glucose over 12 hours after an insulin injection at time 0: it falls from 20 to a lowest point (nadir) of 6 mmol/L at 6 hours, then rises again. A dashed level near 3.5 marks the hypoglycaemia danger zone.",
     ["Falls after insulin.", "Nadir at 6 h.", "Rises again."],
     terms=["blood glucose curves", "Hypoglycaemia"],
     range={"x": [0, 12], "y": [0, 22]}, ticks=[[0, 3, 6, 9, 12], [0, 5, 10, 15, 20]], height=270,
     axisLabels=["hours after insulin (illustrative)", "glucose (mmol/L)"], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "20-14*(x/6)*exp(1-x/6)", "domain": [0, 12], "colour": "a1", "width": 3, "label": "glucose", "labelAt": [2.2, 17]},
             {"expr": "3.5", "domain": [0, 12], "colour": "bad", "width": 2, "label": "hypoglycaemia", "labelAt": [9.5, 2]}],
     points=[{"x": 6, "y": 6, "label": "nadir", "dy": -14, "colour": "a3"}],
     checks=[{"type": "value", "expr": "20-14*(x/6)*exp(1-x/6)", "x": 6, "between": [5.9, 6.1], "name": "nadir 6 at 6 h"},
             {"type": "value", "expr": "20-14*(x/6)*exp(1-x/6)", "x": 0, "between": [19.9, 20.1], "name": "starts at 20"}])

table("u09-05", "vet-diabetes-emergencies", "Two diabetic emergencies",
      "A diabetic pet that is unwell or not eating must be seen urgently.",
      "Two rows. Hypoglycaemia (too much insulin): weakness, wobbliness, seizures, collapse; follow the vet's emergency plan and call. Diabetic ketoacidosis: vomiting, lethargy, dehydration, not eating; life-threatening.",
      ["Hypoglycaemia.", "DKA."],
      ["Hypoglycaemia", "Diabetic ketoacidosis", "emergency plan"],
      [("Hypoglycaemia: too much insulin", "Weak, wobbly, seizures, collapse"), ("Ketoacidosis (DKA)", "Vomiting, lethargy, dehydration")])

# u09-06 Thyroid
chain("u09-06", "vet-hyperthyroid", "Feline hyperthyroidism",
      "Diagnosis is usually a raised total T4.",
      "A chain: benign adenomatous hyperplasia of the thyroid; excess thyroid hormone; weight loss despite good appetite, hyperactivity, fast heart rate; complications: hypertension and thyroid heart disease.",
      ["Hyperplasia.", "Excess hormone.", "Signs.", "Complications."],
      ["benign adenomatous hyperplasia", "weight loss despite a good appetite", "total T4", "thyroid heart disease"],
      [("Adenomatous hyperplasia", "benign"), ("Excess thyroid hormone", "raised TT4"), ("Weight loss, good appetite", "fast heart")],
      "Hypertension, thyroid heart disease", endColour="bad")

chain("u09-06", "vet-masked-ckd", "How hyperthyroidism masks CKD",
      "Recheck kidney values once the cat is treated.",
      "A chain: hyperthyroidism increases kidney blood flow; filtration rises; creatinine looks lower; treatment removes the effect; underlying CKD can appear.",
      ["More kidney blood flow.", "Creatinine looks lower.", "CKD unmasked after treatment."],
      ["mask CKD", "kidney blood flow", "rechecked"],
      [("Hyperthyroid", None), ("More kidney blood flow", None), ("Creatinine looks lower", None), ("Treat thyroid", None)],
      "Recheck: CKD may appear")

table("u09-06", "vet-hyperthyroid-tx", "Treating feline hyperthyroidism",
      "The choice depends on the cat's health, kidney function, cost and owner preference.",
      "Four rows: anti-thyroid drugs (lifelong, monitoring); radioiodine (often curative, specialist centre, hospital stay); thyroidectomy (risk of low calcium); iodine-restricted diet (only if fed exclusively).",
      ["Drugs.", "Radioiodine.", "Surgery.", "Diet."],
      ["Anti-thyroid drugs", "Radioiodine", "Thyroidectomy", "iodine-restricted diet"],
      [("Methimazole, carbimazole", "Lifelong; monitor"), ("Radioiodine", "Often curative; specialist centre"),
       ("Thyroidectomy", "Risk: low calcium"), ("Iodine-restricted diet", "Only if fed exclusively")])

table("u09-06", "vet-hypothyroid", "Canine hypothyroidism",
      "Non-thyroidal illness and many drugs lower TT4, so testing sick dogs can mislead.",
      "Three rows. Cause: lymphocytic thyroiditis or idiopathic atrophy. Signs: lethargy, weight gain, heat seeking, symmetrical hair loss, skin infections. Tests: low TT4 with high TSH.",
      ["Cause.", "Signs.", "Low TT4, high TSH."],
      ["lymphocytic thyroiditis", "symmetrical hair loss", "non-thyroidal illness"],
      [("Cause", "Lymphocytic thyroiditis, atrophy"), ("Signs", "Lethargy, weight gain, hair loss"), ("Tests", "Low TT4 + high TSH")])

# u09-07 Adrenal
chain("u09-07", "vet-pdh", "Pituitary-dependent hyperadrenocorticism",
      "About 80 to 85 percent of natural cases; the rest are adrenal tumours.",
      "A chain: a pituitary tumour; excess ACTH; both adrenal glands overstimulated; excess cortisol; signs: polyuria and polydipsia, polyphagia, pot belly, panting, thin skin, hair loss, raised ALP.",
      ["Pituitary tumour.", "Excess ACTH.", "Adrenals.", "Excess cortisol."],
      ["pituitary-dependent", "ACTH", "pot-bellied", "alkaline phosphatase"],
      [("Pituitary tumour", None), ("Excess ACTH", None), ("Adrenals overstimulated", None), ("Excess cortisol", None)],
      "PU/PD, pot belly, panting, raised ALP")

table("u09-07", "vet-cushings-tests", "Testing for Cushing's",
      "Abdominal ultrasound examines the adrenals.",
      "Three rows: urine cortisol to creatinine ratio, a screening test to rule it out; low-dose dexamethasone suppression test; ACTH stimulation test.",
      ["UCCR rules out.", "LDDST.", "ACTH stimulation."],
      ["urine cortisol to creatinine ratio", "low-dose dexamethasone suppression test", "ACTH stimulation test"],
      [("Urine cortisol:creatinine", "Screen: rules it out"), ("Low-dose dexamethasone", "Diagnostic test"), ("ACTH stimulation", "Diagnostic test")])

table("u09-07", "vet-addisons", "Hypoadrenocorticism: the great pretender",
      "The ACTH stimulation test confirms it.",
      "Three rows. Who: young to middle-aged female dogs, Standard Poodles, Bearded Collies. Signs: vague, waxing and waning lethargy, vomiting, diarrhoea, weight loss. Bloods: low sodium, high potassium, low Na:K ratio, no stress leukogram.",
      ["Who.", "Vague signs.", "Low Na, high K."],
      ["Standard Poodles", "the great pretender", "hyponatraemia", "hyperkalaemia", "stress leukogram"],
      [("Who", "Young female dogs; Poodles"), ("Signs", "Vague, wax and wane"), ("Bloods", "Low Na+, high K+, no stress leukogram")])

chain("u09-07", "vet-addisonian-crisis", "An Addisonian crisis",
      "A life-threatening emergency: the dog needs a vet immediately.",
      "A chain: lack of cortisol and aldosterone; sodium lost, potassium retained; dehydration and shock; high potassium slows the heart; collapse. Treatment: intravenous fluids and replacement hormones.",
      ["No aldosterone.", "High K+.", "Slow heart, shock.", "Collapse."],
      ["Addisonian crisis", "slow heart rate", "intravenous fluids"],
      [("Lack of cortisol, aldosterone", None), ("Na+ lost, K+ retained", None), ("Dehydration, shock", None), ("High K+: slow heart", None)],
      "Collapse: IV fluids, hormones", endColour="bad")

# u09-08 Skin and ear
chain("u09-08", "vet-itch-workup", "Working up the itchy dog",
      "Allergy tests help choose allergens for immunotherapy; they do not diagnose cAD.",
      "A chain: rule out ectoparasites; treat secondary infection found on cytology; strict elimination diet trial for about eight weeks; canine atopic dermatitis is a clinical diagnosis once others are excluded.",
      ["Parasites.", "Infection.", "Diet trial.", "cAD."],
      ["ectoparasites", "cytology", "elimination diet trial", "eight weeks", "clinical diagnosis"],
      [("Rule out parasites", "fleas, mites"), ("Treat infection", "cytology"), ("Diet trial", "about 8 weeks")],
      "Then: canine atopic dermatitis")

row("u09-08", "vet-cad-plan", "Managing atopic dermatitis",
    "cAD is lifelong: managed, not cured.",
    "Four boxes: anti-itch drugs; skin barrier care (shampoos, fatty acids); infection control; allergen-specific immunotherapy. Flare factors such as fleas, infection and food must be controlled.",
    ["Anti-itch.", "Barrier.", "Infection.", "Immunotherapy."],
    ["ICADA", "skin barrier", "Allergen-specific immunotherapy"],
    [("Anti-itch drugs", None, "a1"), ("Skin barrier", "shampoos, fatty acids", "a3"), ("Infection control", None, "a4"),
     ("Immunotherapy", "over months", "a5")])

radial("u09-08", "vet-otitis-pspp", "Otitis externa: four kinds of cause",
       "Treat the infection, but find the primary cause or it recurs.",
       "A centre, otitis externa, with four arms: primary causes (allergy, foreign bodies, ear mites); secondary (bacteria, yeast); predisposing (narrow or hairy canals, swimming); perpetuating (chronic canal changes).",
       ["Primary.", "Secondary.", "Predisposing.", "Perpetuating."],
       ["primary causes", "secondary causes", "Predisposing factors", "perpetuating factors"],
       "Otitis externa", [("Primary", "allergy, foreign body, mites"), ("Secondary", "bacteria, yeast"),
                          ("Predisposing", "narrow canal, swimming"), ("Perpetuating", "chronic canal changes")])

# u09-09 Infectious disease
chain("u09-09", "vet-parvo", "Canine parvovirus",
      "Diagnose with a faecal antigen test; treat in isolation.",
      "A chain: virus attacks rapidly dividing cells; gut lining damaged, causing vomiting and bloody diarrhoea; bone marrow damaged, causing low white cell counts; intensive supportive care in isolation.",
      ["Dividing cells.", "Gut: bloody diarrhoea.", "Marrow: low white cells.", "Isolation care."],
      ["rapidly dividing cells", "gut lining", "bone marrow", "antigen test", "isolation"],
      [("Rapidly dividing cells", None), ("Gut lining", "vomiting, bloody diarrhoea"), ("Bone marrow", "low white cells")],
      "Supportive care in isolation")

table("u09-09", "vet-cat-viruses", "Feline infections",
      "FIP antiviral treatment prescribed by vets is now available in the UK.",
      "Five rows: FeLV, close contact, anaemia, immunosuppression, lymphoma; FIV, mainly bites, many live normally; FIP, mutated coronavirus, effusions or dry disease; cat flu, herpesvirus and calicivirus; panleucopenia, a parvovirus prevented by core vaccination.",
      ["FeLV.", "FIV.", "FIP.", "Cat flu.", "Panleucopenia."],
      ["Feline leukaemia virus", "Feline immunodeficiency virus", "Feline infectious peritonitis", "Feline panleucopenia"],
      [("FeLV", "Close contact; anaemia, lymphoma"), ("FIV", "Bites; often normal life"), ("FIP", "Mutated coronavirus; effusions"),
       ("Cat flu", "Herpesvirus, calicivirus"), ("Panleucopenia", "Parvovirus; core vaccine")])

row("u09-09", "vet-imported-disease", "Diseases in imported dogs",
    "Brucella canis is zoonotic and UK cases must be reported to APHA.",
    "Five boxes: leishmaniosis; babesiosis; ehrlichiosis; heartworm; Brucella canis (zoonotic, report to APHA).",
    ["Leishmaniosis.", "Babesiosis.", "Ehrlichiosis.", "Heartworm.", "Brucella canis."],
    ["leishmaniosis", "babesiosis", "ehrlichiosis", "heartworm", "Brucella canis"],
    [("Leishmaniosis", None, "a1"), ("Babesiosis", None, "a3"), ("Ehrlichiosis", None, "a4"), ("Heartworm", None, "a5"),
     ("Brucella canis", "report to APHA", "bad")], rowH=90)

# u09-10 Seizures
row("u09-10", "vet-seizure-causes", "Three kinds of seizure cause",
    "Idiopathic epilepsy typically starts between six months and six years.",
    "Three boxes: reactive (metabolic problem or toxin: low glucose, liver disease, poisoning); structural (tumour, inflammation, trauma); idiopathic epilepsy (presumed genetic or unknown).",
    ["Reactive.", "Structural.", "Idiopathic."],
    ["reactive", "structural", "idiopathic epilepsy"],
    [("Reactive", "metabolic or toxin", "a3"), ("Structural", "tumour, inflammation", "bad"), ("Idiopathic", "genetic or unknown", "a1")])

stack("u09-10", "vet-ivetf-tiers", "IVETF confidence tiers for idiopathic epilepsy",
      "A normal examination between seizures supports idiopathic epilepsy.",
      "Three tiers, each adding to the one below: tier I, age at onset, normal examination and normal blood and urine tests; tier II, adds normal MRI and cerebrospinal fluid; tier III, adds EEG changes.",
      ["Tier I.", "Tier II: MRI, CSF.", "Tier III: EEG."],
      ["tier I", "Tier II", "tier III", "cerebrospinal fluid"],
      [("Tier III", "adds EEG changes"), ("Tier II", "adds normal MRI and CSF"), ("Tier I", "age, normal exam, normal tests")],
      "more confidence")

table("u09-10", "vet-seizure-emergencies", "When seizures are an emergency",
      "Owners should contact a vet immediately and keep a seizure diary.",
      "Two rows. Status epilepticus: a seizure over five minutes, or repeated seizures without recovery between. Cluster seizures: two or more seizures within 24 hours.",
      ["Status epilepticus.", "Cluster seizures."],
      ["Status epilepticus", "five minutes", "Cluster seizures", "seizure diary"],
      [("Status epilepticus", "Over 5 min, or no recovery between"), ("Cluster seizures", "2 or more in 24 hours")])

# u09-11 Poisonings
table("u09-11", "vet-toxins", "Common household poisons",
      "Dark chocolate is the most dangerous; there is no known safe amount of grapes.",
      "Five rows: chocolate (theobromine: vomiting, fast heart, seizures); grapes and raisins (acute kidney injury); xylitol (hypoglycaemia, liver failure); anticoagulant rodenticides (bleeding days later); lilies in cats (acute kidney failure).",
      ["Chocolate.", "Grapes.", "Xylitol.", "Rodenticide.", "Lilies."],
      ["theobromine", "Grapes, raisins", "Xylitol", "Anticoagulant rodenticides", "lilies"],
      [("Chocolate (theobromine)", "Vomiting, fast heart, seizures"), ("Grapes, raisins", "Acute kidney injury"),
       ("Xylitol", "Hypoglycaemia, liver failure"), ("Rodenticide", "Bleeding days later"), ("Lilies (cats)", "Acute kidney failure")])

chain("u09-11", "vet-rodenticide", "Why rodenticide bleeding is delayed",
      "A pet that ate rodenticide needs a vet now, even if it looks well.",
      "A chain: anticoagulant rodenticide stops vitamin K recycling; new clotting factors cannot be activated; existing factors are used up over days; bleeding appears days after ingestion.",
      ["Vitamin K recycling blocked.", "Factors run down.", "Delayed bleeding."],
      ["Anticoagulant rodenticides", "vitamin K", "bleeding"],
      [("Rodenticide eaten", None), ("Vitamin K recycling stops", None), ("Clotting factors run down", "over days")],
      "Bleeding days later", endColour="bad")

chain("u09-11", "vet-poison-firstaid", "A possible poisoning: what the owner does",
      "Never make the pet vomit at home: salt and home remedies can be fatal.",
      "A chain: contact a vet immediately even if the pet seems well; bring the packet or plant; note the time and amount; the vet may induce vomiting, give activated charcoal, antidotes and supportive care, and can call the VPIS.",
      ["Call a vet.", "Bring packet.", "Time and amount.", "Vet treats."],
      ["contact a vet immediately", "packet", "activated charcoal", "VPIS"],
      [("Call a vet now", "even if well"), ("Bring the packet", "or plant"), ("Note time, amount", None)],
      "Vet treats; VPIS advice")
# u09-12 Oncology
chain("u09-12", "vet-lump-pathway", "See something, do something",
      "Appearance alone cannot tell benign from malignant.",
      "A chain: measure the lump; aspirate it if larger than a pea or present for a month; fine needle aspirate cytology identifies common tumours; biopsy and histopathology confirm and grade; knowing the type plans surgical margins.",
      ["Measure.", "Aspirate.", "Cytology.", "Biopsy and grade.", "Plan margins."],
      ["see something, do something", "larger than a pea", "Fine needle aspirate", "histopathology", "surgical margins"],
      [("Measure", None), ("Aspirate", "> pea or > 1 month"), ("FNA cytology", None), ("Biopsy", "histopathology, grade")],
      "Plan surgical margins")

B.reuse("u09-12", "med-tnm", "TNM describes tumour size, node involvement and metastasis.")

table("u09-12", "vet-cancer-treatments", "Treating cancer in animals",
      "Chemotherapy drugs are hazardous, so practices follow strict handling rules.",
      "Three rows: surgery, often best for local tumours, wide margins for invasive ones; chemotherapy, for lymphoma and to slow spread, usually well tolerated; radiotherapy, for tumours that cannot be fully removed.",
      ["Surgery.", "Chemotherapy.", "Radiotherapy."],
      ["Surgery", "Chemotherapy", "Radiotherapy", "lymphoma"],
      [("Surgery", "Local tumours; wide margins"), ("Chemotherapy", "Lymphoma; usually well tolerated"), ("Radiotherapy", "Tumours not fully removable")])

row("u09-12", "vet-cancer-goals", "Goals of cancer care",
    "Quality-of-life scales help owners and vets track how the animal is doing.",
    "Three boxes: cure; control; palliative care. Euthanasia may be kindest when quality of life cannot be maintained.",
    ["Cure.", "Control.", "Palliative."],
    ["cure", "control", "palliative care", "Euthanasia"],
    [("Cure", None, "good"), ("Control", None, "a3"), ("Palliative care", "comfort, pain relief", "a4")], rowH=90)

# u09-13 Neutering
table("u09-13", "vet-neutering-ops", "Neutering operations",
      "Neutering is an act of veterinary surgery under the Veterinary Surgeons Act 1966.",
      "Four rows: ovariohysterectomy removes ovaries and uterus; ovariectomy removes ovaries only; castration removes the testes; chemical castration with a hormone implant is temporary and reversible in male dogs.",
      ["Ovariohysterectomy.", "Ovariectomy.", "Castration.", "Chemical castration."],
      ["ovariohysterectomy", "ovariectomy", "castration", "Chemical castration"],
      [("Ovariohysterectomy", "Ovaries and uterus"), ("Ovariectomy", "Ovaries only"), ("Castration", "Testes"),
       ("Chemical castration", "Implant: temporary")])

table("u09-13", "vet-neutering-balance", "Neutering: benefits and risks",
      "Decisions should be individual and based on current evidence.",
      "Two columns. Benefits: prevents pyometra; lower mammary tumour risk if spayed early (evidence questioned); prevents testicular tumours. Risks: weight gain; urinary incontinence in bitches; joint disorders such as cruciate disease in some large breeds neutered young.",
      ["Benefits.", "Risks."],
      ["pyometra", "mammary tumour", "weight gain", "urinary incontinence", "joint disorders"],
      [("Benefits", "Risks"), ("Prevents pyometra", "Weight gain"), ("Fewer mammary tumours?", "Urinary incontinence (bitches)"),
       ("No testicular tumours", "Joint disease: large breeds")], colours=("a1", "good", "a3", "a4"))

# u09-14 GDV
chain("u09-14", "vet-gdv", "How GDV kills",
      "Without treatment, GDV is fatal within hours.",
      "A chain: the stomach fills with gas and twists; trapped gas swells it further; it presses on the caudal vena cava and portal vein; less blood returns to the heart, causing shock; the stomach wall and spleen lose blood supply; reperfusion injury and arrhythmias.",
      ["Twist.", "Swelling.", "Vena cava compressed.", "Shock.", "Necrosis, arrhythmias."],
      ["dilatation", "volvulus", "caudal vena cava", "shock", "necrotic", "reperfusion injury"],
      [("Gas and twist", None), ("Stomach swells", "gas trapped"), ("Vena cava compressed", None), ("Shock", None), ("Wall necrosis", "spleen may twist")],
      "Arrhythmias, death in hours", endColour="bad")

row("u09-14", "vet-gdv-recognise", "Recognising GDV",
    "Any dog retching without producing anything, with a swollen belly, needs an emergency vet.",
    "Three boxes: signs (unproductive retching, swollen abdomen, restlessness, drooling, collapse); risk (large deep-chested breeds, older age, relatives with GDV, one large meal a day); radiograph (double bubble on a right lateral view).",
    ["Signs.", "Risk factors.", "Double bubble."],
    ["unproductive retching", "deep-chested", "double bubble"],
    [("Unproductive retching", "swollen belly, drooling", "bad"), ("Deep-chested breed", "Great Dane, GSD, Setter", "a3"),
     ("Double bubble", "right lateral radiograph", "a4")])

chain("u09-14", "vet-gdv-treatment", "Treating GDV",
      "Prophylactic gastropexy greatly reduces risk in high-risk breeds.",
      "A chain: stabilise with fluids, oxygen and pain relief; decompress the stomach with a tube or needle; surgery untwists it and checks the wall and spleen; gastropexy fixes it to the body wall; ECG monitoring for arrhythmias.",
      ["Stabilise.", "Decompress.", "Surgery.", "Gastropexy.", "ECG."],
      ["Stabilise first", "Decompress", "gastropexy", "ECG monitoring"],
      [("Stabilise", "fluids, oxygen, analgesia"), ("Decompress", "tube or needle"), ("Surgery", "untwist, check wall, spleen"), ("Gastropexy", None)],
      "ECG monitoring after surgery")

# u09-15 Foreign bodies
chain("u09-15", "vet-linear-fb", "Why a linear foreign body is so dangerous",
      "Always check under the tongue of a vomiting cat for string.",
      "A chain: one end of string catches under the tongue or at the pylorus; the gut keeps contracting along it; the intestine bunches up (plication); the string saws through the gut wall; peritonitis.",
      ["Anchored.", "Peristalsis.", "Plication.", "Cuts wall."],
      ["Linear foreign bodies", "under the tongue", "pylorus", "plication"],
      [("One end anchors", "tongue or pylorus"), ("Gut contracts along it", None), ("Plication", "intestine bunches")],
      "String cuts through the wall", endColour="bad")

table("u09-15", "vet-fb-imaging", "Finding a foreign body",
      "Blood tests show dehydration and electrolyte changes.",
      "Two rows. Radiographs: radio-opaque objects, dilated gas-filled small intestine, clustered gas bubbles with plication. Ultrasound: radiolucent objects such as fabric, gut wall and motility.",
      ["Radiographs.", "Ultrasound."],
      ["Radiographs", "radio-opaque", "Ultrasound", "radiolucent"],
      [("Radiographs", "Radio-opaque objects; gas-filled loops"), ("Ultrasound", "Fabric; gut wall and motility")])

row("u09-15", "vet-fb-surgery", "Removing a foreign body",
    "The biggest risk is septic peritonitis if the repair leaks, usually 3 to 5 days after surgery.",
    "Three boxes: endoscopy for some objects in the stomach; enterotomy, cutting into healthy intestine next to the object; resection and anastomosis, removing damaged intestine and joining healthy ends.",
    ["Endoscopy.", "Enterotomy.", "Resection and anastomosis."],
    ["endoscopy", "enterotomy", "Resection and anastomosis", "septic peritonitis"],
    [("Endoscopy", "stomach objects", "good"), ("Enterotomy", "cut beside object", "a3"), ("Resection, anastomosis", "remove damaged gut", "a4")])

# u09-16 Fractures
B.reuse("u09-16", "med-fracture-describe", "Fractures are described by site, pattern, open or closed, and joint involvement.")

radial("u09-16", "vet-fracture-forces", "Forces on a fracture",
       "Any repair must resist them all.",
       "A centre, fracture repair, with four arms: bending; rotation; compression; tension.",
       ["Bending.", "Rotation.", "Compression.", "Tension."],
       ["bending", "rotation", "compression", "tension"],
       "Repair must resist", [("Bending", None), ("Rotation", None), ("Compression", None), ("Tension", None)])

table("u09-16", "vet-fixation", "Ways to fix a fracture",
      "AO principles: reduce joints anatomically, fix stably, preserve blood supply, move early.",
      "Four rows: plates and screws (rigid, primary healing); intramedullary pins and interlocking nails; external skeletal fixators; external coaptation with casts and splints for some stable fractures below the elbow or stifle.",
      ["Plates.", "Pins, nails.", "External fixator.", "Casts."],
      ["Bone plates and screws", "Intramedullary pins", "external skeletal fixators", "External coaptation"],
      [("Plates and screws", "Rigid: primary healing"), ("Pins, interlocking nails", "Inside the bone"),
       ("External fixator", "Frame outside the limb"), ("Cast or splint", "Stable, below elbow or stifle")])

B.reuse("u09-16", "nurs-fracture-healing", "Secondary bone healing forms a callus that is then remodelled.")

# u09-17 Cruciate
row("u09-17", "vet-crcl-jobs", "What the cranial cruciate ligament does",
    "In dogs the ligament usually fails by gradual degeneration, not sudden trauma.",
    "Three boxes: stops the tibia sliding forward relative to the femur; limits internal rotation; prevents hyperextension.",
    ["Stops tibia sliding forward.", "Limits internal rotation.", "Prevents hyperextension."],
    ["cranial cruciate ligament", "internal rotation", "hyperextension"],
    [("Stops forward slide", "of tibia on femur", "a1"), ("Limits rotation", "internal", "a3"), ("Prevents", "hyperextension", "a4")])

chain("u09-17", "vet-crcl-disease", "From degeneration to arthritis",
      "Around half of affected dogs later develop disease in the other stifle.",
      "A chain: gradual degeneration; partial tear; complete rupture; unstable stifle; osteoarthritis and medial meniscus damage.",
      ["Degeneration.", "Partial tear.", "Rupture.", "Instability.", "OA, meniscus."],
      ["gradual degeneration", "partial tear", "osteoarthritis", "medial meniscus"],
      [("Degeneration", None), ("Partial tear", None), ("Complete rupture", None), ("Unstable stifle", None)],
      "Osteoarthritis, meniscal tear", endColour="bad")

table("u09-17", "vet-crcl-tests", "Examining the stifle",
      "Radiographs show effusion and arthritis; arthroscopy shows the ligament and meniscus.",
      "Four rows: cranial drawer test, tibia moves forward on the femur; tibial thrust test, tibia moves forward when the hock is flexed; medial buttress, firm swelling on the inner stifle; a click on walking suggests a meniscal tear.",
      ["Drawer.", "Tibial thrust.", "Medial buttress.", "Click."],
      ["cranial drawer test", "tibial thrust", "medial buttress", "meniscal tear"],
      [("Cranial drawer", "Tibia slides forward"), ("Tibial thrust", "Hock flexed: tibia moves"),
       ("Medial buttress", "Firm inner swelling"), ("Click on walking", "Meniscal tear?")])

table("u09-17", "vet-crcl-surgery", "Treating cruciate disease",
      "All dogs benefit from weight control and rehabilitation.",
      "Four rows: TPLO levels the tibial plateau; TTA advances the tibial tuberosity to neutralise thrust; lateral suture outside the joint, often in small dogs; conservative care with weight loss, controlled exercise, physiotherapy and analgesia.",
      ["TPLO.", "TTA.", "Lateral suture.", "Conservative."],
      ["Tibial plateau levelling osteotomy", "Tibial tuberosity advancement", "lateral suture", "Conservative management"],
      [("TPLO", "Levels tibial plateau"), ("TTA", "Advances tibial tuberosity"), ("Lateral suture", "Outside joint; small dogs"),
       ("Conservative", "Weight loss, physio, analgesia")])
# u09-18 Hip and elbow dysplasia
chain("u09-18", "vet-hip-dysplasia", "How hip dysplasia develops",
      "Rapid growth, overfeeding and obesity in young large-breed dogs make it worse.",
      "A chain: joint laxity; the socket stays shallow and the femoral head misshapen; abnormal wear; osteoarthritis, with lameness, stiffness after rest and a bunny-hopping gait.",
      ["Laxity.", "Shallow socket.", "Osteoarthritis."],
      ["joint laxity", "shallow socket", "osteoarthritis", "bunny-hopping"],
      [("Joint laxity", None), ("Shallow socket", "misshapen femoral head"), ("Abnormal wear", None)],
      "Osteoarthritis, lameness", endColour="bad")

row("u09-18", "vet-elbow-dysplasia", "Elbow dysplasia: four conditions",
    "Elbow dysplasia causes forelimb lameness, often in young dogs.",
    "Four boxes: fragmented medial coronoid process (FCP); ununited anconeal process (UAP); osteochondrosis of the humeral condyle; joint incongruity.",
    ["FCP.", "UAP.", "Osteochondrosis.", "Incongruity."],
    ["fragmented medial coronoid process", "ununited anconeal process", "osteochondrosis", "joint incongruity"],
    [("FCP", "coronoid fragment", "a1"), ("UAP", "anconeal process", "a3"), ("OC", "humeral condyle", "a4"), ("Incongruity", "joint mismatch", "a5")], rowH=100)

table("u09-18", "vet-bva-schemes", "The BVA/KC hip and elbow schemes",
      "Breeders should choose dogs scoring well below the breed median.",
      "Two columns. Hips: nine features scored per hip, 0 to 53 each, total 0 to 106, lower is better. Elbows: each graded 0 to 3, overall grade is the higher. Both: dogs at least 12 months old and permanently identified.",
      ["Hips: 0–106.", "Elbows: 0–3.", "12 months."],
      ["BVA/KC Hip Dysplasia Scheme", "0 to 106", "0 to 3", "breed median", "12 months"],
      [("Hips", "Elbows"), ("Each hip 0–53", "Each elbow 0–3"), ("Total 0–106: lower better", "Overall: the higher grade"),
       ("Compare to breed median", "Age 12 months +")])

# u09-19 Dental disease
chain("u09-19", "vet-periodontal", "How periodontal disease progresses",
      "Most of the disease is below the gum line, so tartar alone misleads.",
      "A chain: plaque, a bacterial biofilm; gingivitis within days (reversible); plaque mineralises into calculus; the periodontal ligament and alveolar bone are destroyed, forming pockets and attachment loss; loose teeth and tooth loss.",
      ["Plaque.", "Gingivitis.", "Calculus.", "Attachment loss.", "Tooth loss."],
      ["plaque", "gingivitis", "calculus", "attachment loss", "alveolar bone"],
      [("Plaque", "bacterial biofilm"), ("Gingivitis", "reversible"), ("Calculus", "tartar"), ("Attachment loss", "pockets, bone lost")],
      "Loose teeth, tooth loss", endColour="bad")

table("u09-19", "vet-feline-dental", "Feline dental disease",
      "Cats hide dental pain but may drool, drop food or chew on one side.",
      "Two rows. Tooth resorption: odontoclasts destroy the tooth from the gum line; painful; dental radiographs needed. Chronic gingivostomatitis: severe inflammation at the back of the mouth; often extraction of many or all teeth.",
      ["Tooth resorption.", "Gingivostomatitis."],
      ["Tooth resorption", "odontoclasts", "gingivostomatitis"],
      [("Tooth resorption", "Odontoclasts; needs radiographs"), ("Gingivostomatitis", "Back of mouth; many extractions")])

chain("u09-19", "vet-dental-procedure", "A proper dental procedure",
      "Anaesthesia-free scaling is not recommended.",
      "A chain: general anaesthesia with an intubated, protected airway; dental radiographs; scale above and below the gum line; polish and chart; extract diseased teeth; then daily brushing at home.",
      ["Anaesthesia.", "Radiographs.", "Scale.", "Polish, chart.", "Extract."],
      ["general anaesthesia", "Dental radiographs", "below the gum line", "Daily tooth brushing"],
      [("GA, intubated", None), ("Dental radiographs", None), ("Scale", "above and below gums"), ("Polish and chart", None), ("Extract", "diseased teeth")],
      "Home: daily brushing")

# u09-20 Rabbits
chain("u09-20", "vet-rabbit-dental", "How a low-fibre diet ruins rabbit teeth",
      "A rabbit should eat about its own body size in hay or grass each day.",
      "A chain: low-fibre diet such as muesli; teeth not worn down; overgrown cheek teeth form spurs that cut tongue and cheeks; roots grow into jaw and eye socket; abscesses and weeping eyes.",
      ["Low fibre.", "Less wear.", "Spurs.", "Roots grow.", "Abscesses."],
      ["teeth grow continuously", "muesli", "spurs", "abscesses"],
      [("Low-fibre diet", "muesli"), ("Teeth not worn", "grow continuously"), ("Spurs", "cut tongue, cheeks"), ("Roots overgrow", "jaw, eye socket")],
      "Abscesses, weeping eyes", endColour="bad")

table("u09-20", "vet-rabbit-emergencies", "Rabbit emergencies",
      "Rabbits hide illness and pain, so subtle changes matter.",
      "Two rows. Gastrointestinal stasis: stops eating or passing droppings; vet the same day. Flystrike: maggots eat into soiled skin within hours; check rear ends at least twice daily in warm weather.",
      ["GI stasis.", "Flystrike."],
      ["Gastrointestinal stasis", "Flystrike", "at least twice daily"],
      [("GI stasis: no food, no droppings", "Vet the same day"), ("Flystrike", "Check rear twice daily in warm weather")])

table("u09-20", "vet-rabbit-infections", "Rabbit infections and protection",
      "Vaccination protects against myxomatosis and both RHD strains.",
      "Three rows: myxomatosis, spread by fleas and mosquitoes, swollen eyes and genitals; rabbit haemorrhagic disease (RHDV1 and RHDV2), sudden death; Encephalitozoon cuniculi, head tilt, kidney disease, cataracts.",
      ["Myxomatosis.", "RHD.", "E. cuniculi."],
      ["Myxomatosis", "Rabbit haemorrhagic disease", "Encephalitozoon cuniculi"],
      [("Myxomatosis", "Fleas, mosquitoes; vaccinate"), ("RHDV1 and RHDV2", "Sudden death; vaccinate"), ("E. cuniculi", "Head tilt, kidneys, cataracts")])

# u09-21 Reptiles and birds
row("u09-21", "vet-reptile-gradient", "A reptile's temperature gradient",
    "Each species needs its own preferred optimum temperature zone (POTZ).",
    "Three boxes across the vivarium: cool end; the preferred optimum temperature zone between; warm basking spot. The reptile moves along the gradient to control its body temperature.",
    ["Cool end.", "POTZ.", "Basking spot."],
    ["ectotherms", "temperature gradient", "preferred optimum temperature zone", "basking spot"],
    [("Cool end", None, "a1"), ("POTZ", "moves along gradient", "a3"), ("Basking spot", "warm", "bad")], rowH=90)

chain("u09-21", "vet-mbd", "Metabolic bone disease in reptiles",
      "Correct UVB, calcium and diet prevent it.",
      "A chain: no UVB light; no vitamin D3 made; calcium poorly absorbed; nutritional secondary hyperparathyroidism; soft bent bones, swollen jaws, tremors and fractures.",
      ["No UVB.", "No D3.", "Low calcium.", "Hyperparathyroidism.", "Soft bones."],
      ["ultraviolet B", "vitamin D3", "metabolic bone disease", "nutritional secondary hyperparathyroidism"],
      [("No UVB", None), ("No vitamin D3", None), ("Calcium poorly absorbed", None), ("Parathyroid overactive", "secondary")],
      "Soft bones, tremors, fractures", endColour="bad")

table("u09-21", "vet-bird-problems", "Problems in pet birds",
      "A fluffed-up, sleepy bird on the cage floor is seriously ill.",
      "Four rows: feather damaging behaviour linked to stress and husbandry; egg binding, possibly life-threatening; seed-only diets cause malnutrition; avian influenza is notifiable to APHA.",
      ["Feather damage.", "Egg binding.", "Seed diet.", "Avian influenza."],
      ["feather damaging behaviour", "Egg binding", "Seed-only diets", "Avian influenza"],
      [("Feather damaging", "Stress, husbandry"), ("Egg binding", "Can be life-threatening"), ("Seed-only diet", "Malnutrition"),
       ("Avian influenza", "Notifiable: report to APHA")])

table("u09-21", "vet-exotic-zoonoses", "Zoonoses from reptiles and birds",
      "Young children, older people, pregnant women and the immunocompromised are at higher risk.",
      "Two rows. Reptiles: Salmonella; wash hands, keep away from kitchens. Birds: psittacosis (Chlamydia psittaci); tell a doctor about birds if flu-like illness develops.",
      ["Salmonella.", "Psittacosis."],
      ["Salmonella", "Psittacosis", "wash hands"],
      [("Reptiles: Salmonella", "Wash hands; not in kitchens"), ("Birds: psittacosis", "Flu-like illness: tell a doctor")])

B.save()
