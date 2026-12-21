"""Health 02, the human body."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("health", "u02")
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


# u02-01 cells
stack("u02-01", "hlth-levels-organisation", "Levels of organisation",
      "Each level has properties the level below lacks.",
      "From smallest: chemicals; cells; tissues; organs; organ systems; organism.",
      ["Chemicals.", "Cells.", "Tissues.", "Organs.", "Systems.", "Organism."],
      ["chemicals", "tissues", "organ system", "organism"],
      [("Chemicals", "water, proteins, DNA"), ("Cells", None), ("Tissues", "similar cells"), ("Organs", "two or more tissues"), ("Organ systems", None), ("Organism", None)], "larger")

table("u02-01", "hlth-organelles", "Parts of a human cell",
      "Cells specialise: red cells lack a nucleus, neurones have long axons.",
      "Rows: membrane, controls entry and exit; nucleus, DNA, controls the cell; cytoplasm, reactions; mitochondria, aerobic respiration, ATP; ribosomes, make proteins; Golgi, packages proteins.",
      ["Membrane.", "Nucleus.", "Cytoplasm.", "Mitochondria.", "Ribosomes.", "Golgi."],
      ["Nucleus", "Mitochondria", "Ribosomes", "Golgi apparatus"],
      [("Membrane", "Controls entry, exit"), ("Nucleus", "DNA; controls cell"), ("Cytoplasm", "Reactions happen"), ("Mitochondria", "Aerobic respiration, ATP"), ("Ribosomes", "Make proteins"), ("Golgi", "Packages proteins")])

table("u02-01", "hlth-tissue-types", "Four tissue types",
      "The stomach contains all four.",
      "Rows: epithelial, covers and lines; connective, supports and binds, bone, blood, fat; muscle, contracts; nervous, carries signals.",
      ["Epithelial.", "Connective.", "Muscle.", "Nervous."],
      ["Epithelial", "Connective", "Muscle", "Nervous"],
      [("Epithelial", "Covers, lines"), ("Connective", "Supports: bone, blood, fat"), ("Muscle", "Contracts"), ("Nervous", "Carries signals")])

# u02-02 homeostasis
chain("u02-02", "hlth-negative-feedback", "Negative feedback",
      "A change from the set point triggers responses that reverse it.",
      "A loop: change from set point; receptors detect it; control centre compares with set point; effectors respond; variable returns to set point.",
      ["Change.", "Receptors.", "Control centre.", "Effectors.", "Back to normal."],
      ["negative feedback", "Receptors", "control centre", "Effectors"],
      [("Change from set point", None), ("Receptors detect", "e.g. thermoreceptors"), ("Control centre compares", "often hypothalamus"), ("Effectors respond", "muscles, glands")], "Change reversed", endColour="good")

table("u02-02", "hlth-controlled-variables", "Variables kept stable",
      "Enzymes work best within narrow ranges of temperature and pH.",
      "Rows: core temperature about 37 °C; blood pH 7.35 to 7.45; blood glucose; water and salt; blood pressure; oxygen and carbon dioxide.",
      ["Temperature.", "pH.", "Glucose.", "Water.", "BP.", "Gases."],
      ["Homeostasis", "7.35 to 7.45", "37 °C"],
      [("Core temperature", "About 37 °C"), ("Blood pH", "7.35–7.45"), ("Blood glucose", "Insulin, glucagon"), ("Water, salt", "Kidneys"), ("Blood pressure", "Nerves, hormones"), ("O₂, CO₂", "Breathing")])

table("u02-02", "hlth-positive-feedback", "Negative or positive feedback",
      "Positive feedback is useful only with a clear end point.",
      "Two columns. Negative: reverses change, stable, temperature and glucose. Positive: amplifies change, labour contractions with oxytocin, blood clotting; dangerous in heatstroke.",
      ["Negative.", "Positive."],
      ["positive feedback", "oxytocin", "heatstroke"],
      [("Negative", "Positive"), ("Reverses change", "Amplifies change"), ("Temperature, glucose", "Labour, clotting"), ("Keeps stable", "Heatstroke if unchecked")])

# u02-03 temperature
table("u02-03", "hlth-heat-loss-routes", "How the body loses heat",
      "When air is hotter than skin, only evaporation works.",
      "Rows: radiation; conduction; convection; evaporation of sweat, the only route when air is hotter than skin, slowed by humidity.",
      ["Radiation.", "Conduction.", "Convection.", "Evaporation."],
      ["radiation", "conduction", "convection", "evaporation"],
      [("Radiation", "Infrared from skin"), ("Conduction", "Touching cooler things"), ("Convection", "Moving air"), ("Evaporation", "Sweat; fails in humidity")])

table("u02-03", "hlth-hot-cold-responses", "Too hot or too cold",
      "The hypothalamus compares temperature with its set point.",
      "Two columns. Too hot: sweating, vasodilation, less metabolism, remove clothing. Too cold: shivering, vasoconstriction, more metabolism, add layers.",
      ["Too hot.", "Too cold."],
      ["vasodilation", "vasoconstriction", "shivering", "hypothalamus"],
      [("Too hot", "Too cold"), ("Sweating", "Shivering"), ("Vasodilation", "Vasoconstriction"), ("Remove clothing", "Add layers")])

stack("u02-03", "hlth-temperature-bands", "Temperature bands",
      "Babies, older and isolated people are most at risk.",
      "From highest: above about 40 °C, heatstroke emergency; fever, raised set point; 36.5 to 37.5, normal; below 35 °C, hypothermia.",
      ["Heatstroke.", "Fever.", "Normal.", "Hypothermia."],
      ["heatstroke", "fever", "Hypothermia", "below 35 °C"],
      [("> 40 °C", "heatstroke: emergency"), ("Fever", "set point raised"), ("36.5–37.5 °C", "normal"), ("< 35 °C", "hypothermia")], "colder")

# u02-04 glucose
table("u02-04", "hlth-insulin-glucagon", "Insulin and glucagon",
      "Adrenaline and cortisol also raise glucose during stress.",
      "Two columns. Insulin: beta cells, after a meal, cells take up glucose, liver stores glycogen, lowers glucose. Glucagon: alpha cells, between meals, glycogenolysis and gluconeogenesis, raises glucose.",
      ["Insulin.", "Glucagon."],
      ["insulin", "glucagon", "beta cells", "glycogen"],
      [("Insulin", "Glucagon"), ("Beta cells", "Alpha cells"), ("After a meal", "Between meals"), ("Cells take up glucose", "Glycogen broken down"), ("Lowers glucose", "Raises glucose")])

B.mk("u02-04", "hlth-hba1c-bands", "barchart", "HbA1c thresholds",
     "HbA1c reflects average glucose over two to three months.",
     "Bar chart of HbA1c lower limits in mmol/mol: high risk (prediabetes) from 42; type 2 diabetes from 48.",
     ["Prediabetes 42.", "Diabetes 48."],
     terms=["HbA1c", "48 mmol/mol", "42 to 47 mmol/mol"],
     categories=["high risk from", "diabetes from"], values=[42, 48], range={"y": [0, 50]}, ticks=[10, 20, 30, 40, 50],
     axisLabels=["band", "HbA1c / mmol/mol"], checks=[{"type": "mode", "value": "diabetes from", "name": "diabetes starts at the higher value"}])

table("u02-04", "hlth-type1-type2", "Type 1 and type 2 diabetes",
      "Hypoglycaemia: below 4 mmol/L, '4 is the floor'.",
      "Two columns. Type 1: immune destruction of beta cells, little insulin, insulin for life, risk of ketoacidosis. Type 2: insulin resistance, beta cells cannot keep up, linked to weight, inactivity, age, ethnicity.",
      ["Type 1.", "Type 2."],
      ["type 1 diabetes", "type 2 diabetes", "diabetic ketoacidosis"],
      [("Type 1", "Type 2"), ("Beta cells destroyed", "Insulin resistance"), ("Insulin for life", "Weight, inactivity, age"), ("Ketoacidosis risk", "Beta cells fall behind")])

# u02-05 nervous
stack("u02-05", "hlth-nervous-divisions", "Divisions of the nervous system",
      "Sympathetic: fight or flight. Parasympathetic: rest and digest.",
      "Hierarchy: CNS, brain and spinal cord; PNS; somatic, voluntary; autonomic, involuntary; sympathetic and parasympathetic.",
      ["CNS.", "PNS.", "Somatic.", "Autonomic.", "Branches."],
      ["central nervous system", "peripheral nervous system", "somatic", "autonomic"],
      [("CNS", "brain, spinal cord"), ("PNS", "nerves to body"), ("Somatic", "voluntary movement"), ("Autonomic", "involuntary"), ("Sympathetic / parasympathetic", "fight or flight / rest")], "branches")

chain("u02-05", "hlth-reflex-arc", "The reflex arc",
      "You pull away before feeling pain because the reflex bypasses the brain.",
      "A sequence: receptor in skin; sensory neurone; relay neurone in spinal cord; motor neurone; muscle contracts.",
      ["Receptor.", "Sensory.", "Relay.", "Motor.", "Muscle."],
      ["Sensory neurones", "relay neurones", "motor neurones"],
      [("Receptor", "heat in skin"), ("Sensory neurone", None), ("Relay neurone", "spinal cord"), ("Motor neurone", None)], "Muscle pulls hand away", endColour="good")

stack("u02-05", "hlth-fast", "Spot a stroke: FAST",
      "Brain cells die within minutes, so speed matters.",
      "A checklist: face dropped on one side; arms, can they raise both; speech slurred; time to call 999.",
      ["Face.", "Arms.", "Speech.", "Time."],
      ["FAST", "stroke", "Time to call 999"],
      [("Face", "dropped on one side?"), ("Arms", "can they raise both?"), ("Speech", "slurred?"), ("Time", "call 999")], "act fast")

# u02-06 endocrine
table("u02-06", "hlth-glands-hormones", "Glands and their hormones",
      "Hormones travel in blood to target cells with matching receptors.",
      "Rows: pituitary, GH, TSH, ACTH, FSH, LH, ADH; thyroid, thyroxine, metabolic rate; adrenal, adrenaline, cortisol, aldosterone; pancreas, insulin, glucagon; gonads, oestrogen, progesterone, testosterone.",
      ["Pituitary.", "Thyroid.", "Adrenal.", "Pancreas.", "Gonads."],
      ["Pituitary gland", "Thyroid", "Adrenal glands", "Pancreas"],
      [("Pituitary", "GH, TSH, ACTH, ADH"), ("Thyroid", "T4, T3: metabolic rate"), ("Adrenal", "Adrenaline, cortisol"), ("Pancreas", "Insulin, glucagon"), ("Ovaries, testes", "Sex hormones")])

table("u02-06", "hlth-nerve-vs-hormone", "Nervous or hormonal",
      "In stress, adrenaline acts in seconds; the HPA axis makes cortisol over hours.",
      "Two columns. Nervous: fast, short-lived, precise. Hormonal: slower, long-lasting, many tissues.",
      ["Nervous.", "Hormonal."],
      ["hypothalamic–pituitary–adrenal", "Nervous signals"],
      [("Nervous", "Hormonal"), ("Fast", "Slower"), ("Short-lived", "Long-lasting"), ("Precise target", "Many tissues")])

chain("u02-06", "hlth-thyroid-feedback", "Keeping thyroid hormone stable",
      "Raised thyroxine switches off TSH: negative feedback.",
      "A sequence: hypothalamus; pituitary releases TSH; thyroid releases thyroxine; high thyroxine inhibits hypothalamus and pituitary.",
      ["Hypothalamus.", "TSH.", "Thyroxine.", "Inhibits."],
      ["TSH", "thyroxine", "Hypothalamus"],
      [("Hypothalamus", None), ("Pituitary: TSH", None), ("Thyroid: thyroxine", None)], "High thyroxine switches TSH off")

# u02-07 heart
chain("u02-07", "hlth-blood-flow-heart", "Blood through the heart",
      "The left ventricle wall is thicker: it pumps to the whole body.",
      "A sequence: vena cava; right atrium; right ventricle; pulmonary artery to lungs; pulmonary vein; left atrium; left ventricle; aorta to body.",
      ["Vena cava.", "Right side.", "Lungs.", "Left side.", "Aorta."],
      ["vena cava", "pulmonary artery", "pulmonary vein", "aorta"],
      [("Vena cava", "deoxygenated"), ("Right atrium, ventricle", None), ("Pulmonary artery", "to lungs"), ("Pulmonary vein", "oxygenated"), ("Left atrium, ventricle", None)], "Aorta to body", kind="sequence")

chain("u02-07", "hlth-conduction", "The heart's electrical pathway",
      "The AVN delay lets the ventricles fill.",
      "A sequence: sinoatrial node; across the atria; atrioventricular node delay; bundle of His; Purkinje fibres, ventricles contract from the bottom up.",
      ["SAN.", "Atria.", "AVN.", "His.", "Purkinje."],
      ["sinoatrial node", "atrioventricular node", "bundle of His", "Purkinje fibres"],
      [("SAN", "pacemaker"), ("Across atria", None), ("AVN", "delay"), ("Bundle of His", None)], "Purkinje: ventricles contract", kind="sequence")

B.mk("u02-07", "hlth-cardiac-output", "barchart", "Cardiac output at rest and in exercise",
     "Cardiac output = heart rate × stroke volume.",
     "Bar chart of cardiac output: rest 70 × 70 mL = 4.9 L/min; exercise 150 × 110 mL = 16.5 L/min.",
     ["Rest 4.9.", "Exercise 16.5."],
     terms=["Cardiac output", "stroke volume", "70 mL"],
     categories=["rest", "exercise"], values=[4.9, 16.5], range={"y": [0, 18]}, ticks=[3, 6, 9, 12, 15, 18],
     axisLabels=["state", "L per minute"], checks=[{"type": "mode", "value": "exercise", "name": "output is far higher in exercise"}])

# u02-08 vessels
table("u02-08", "hlth-vessel-types", "Three kinds of vessel",
      "Skeletal muscle contraction helps push blood back up the legs.",
      "Rows: arteries, away from the heart, high pressure, thick elastic walls; capillaries, one cell thick, exchange; veins, back to heart, low pressure, thin walls, valves.",
      ["Arteries.", "Capillaries.", "Veins."],
      ["Arteries", "Capillaries", "Veins", "valves"],
      [("Arteries", "High pressure, thick walls"), ("Capillaries", "One cell thick: exchange"), ("Veins", "Low pressure, valves")])

table("u02-08", "hlth-hypertension-ng136", "Blood pressure thresholds (NG136)",
      "Clinic 148/92 with home average ≥135/85 confirms hypertension.",
      "Rows: ideal 90/60 to 120/80; stage 1 clinic 140/90, home 135/85; stage 2 clinic 160/100, home 150/95; 180/120 with symptoms, same-day assessment.",
      ["Ideal.", "Stage 1.", "Stage 2.", "Severe."],
      ["hypertension", "140/90", "135/85", "160/100"],
      [("Ideal", "90/60 – 120/80"), ("Stage 1", "Clinic ≥140/90, home ≥135/85"), ("Stage 2", "Clinic ≥160/100"), ("≥180/120 + signs", "Same-day assessment")])

radial("u02-08", "hlth-hypertension-harms", "Why the silent killer matters",
       "Lowering blood pressure reduces these risks.",
       "Centre: high blood pressure. Arms: stroke; heart attack; heart failure; chronic kidney disease; vascular dementia.",
       ["Stroke.", "Heart attack.", "Heart failure.", "CKD.", "Dementia."],
       ["silent killer", "chronic kidney disease", "vascular dementia"],
       "High BP", [("Stroke", None), ("Heart attack", None), ("Heart failure", None), ("Kidney disease", None), ("Vascular dementia", None)])

# u02-09 blood
B.mk("u02-09", "hlth-blood-composition", "barchart", "What blood is made of",
     "An adult has about 5 litres of blood.",
     "Bar chart of share of blood volume: plasma 55%; red cells 45%; white cells and platelets under 1%.",
     ["Plasma 55.", "Red cells 45.", "Others under 1."],
     terms=["plasma", "red blood cells", "haematocrit", "less than 1%"],
     categories=["plasma", "red cells", "white cells, platelets"], values=[55, 45, 0.8], range={"y": [0, 60]}, ticks=[10, 20, 30, 40, 50, 60],
     axisLabels=["component", "% of volume"], checks=[{"type": "mode", "value": "plasma", "name": "plasma is the largest part"}])

chain("u02-09", "hlth-clotting", "How blood clots",
      "Vitamin K is needed to make several clotting factors.",
      "A sequence: vessel damaged; platelets form a plug; clotting cascade; fibrinogen becomes fibrin; fibrin traps cells, clot.",
      ["Damage.", "Plug.", "Cascade.", "Fibrin.", "Clot."],
      ["fibrinogen", "fibrin", "Platelets", "Vitamin K"],
      [("Vessel damaged", None), ("Platelet plug", None), ("Clotting cascade", None), ("Fibrinogen → fibrin", None)], "Fibrin traps cells: clot", endColour="good")

table("u02-09", "hlth-abo-groups", "ABO blood groups",
      "A group A positive patient can receive A or O red cells, Rh positive or negative.",
      "Rows: A, A antigen, anti-B; B, B antigen, anti-A; AB, both antigens, no antibodies; O, no antigens, both antibodies.",
      ["A.", "B.", "AB.", "O."],
      ["ABO system", "anti-B", "Rhesus"],
      [("Group A", "A antigen, anti-B"), ("Group B", "B antigen, anti-A"), ("Group AB", "Both antigens, no antibody"), ("Group O", "No antigen, both antibodies")])

# u02-10 respiratory
stack("u02-10", "hlth-airways", "The route of air",
      "Gas exchange takes place in the alveoli.",
      "In order: nose; pharynx and larynx; trachea with cartilage rings; bronchi; bronchioles; alveoli.",
      ["Nose.", "Larynx.", "Trachea.", "Bronchi.", "Bronchioles.", "Alveoli."],
      ["trachea", "bronchi", "bronchioles", "alveoli"],
      [("Nose", "warms, filters"), ("Pharynx, larynx", None), ("Trachea", "C-shaped cartilage"), ("Bronchi", None), ("Bronchioles", None), ("Alveoli", "gas exchange")], "deeper")

chain("u02-10", "hlth-mucociliary", "The mucociliary escalator",
      "Smoke paralyses and destroys cilia.",
      "A sequence: goblet cells make mucus; mucus traps dust and microbes; cilia sweep it up; swallowed at the throat.",
      ["Mucus.", "Trap.", "Sweep.", "Swallow."],
      ["mucociliary escalator", "Goblet cells", "cilia"],
      [("Goblet cells: mucus", None), ("Traps dust, microbes", None), ("Cilia sweep up", None)], "Swallowed at throat")

B.mk("u02-10", "hlth-spirometry", "barchart", "Spirometry in a smoker",
     "FEV₁/FVC = 1.5 ÷ 3.0 = 0.5, below 0.7: obstruction, as in COPD.",
     "Bar chart: FEV1 1.5 litres; FVC 3.0 litres. The ratio is 0.5, below 0.7.",
     ["FEV1 1.5.", "FVC 3.0."],
     terms=["Spirometry", "forced vital capacity", "below 0.7"],
     categories=["FEV₁", "FVC"], values=[1.5, 3.0], range={"y": [0, 3.5]}, ticks=[0.5, 1, 1.5, 2, 2.5, 3, 3.5],
     axisLabels=["measure", "litres"], checks=[{"type": "mode", "value": "FVC", "name": "FVC is larger than FEV1"}])

# u02-11 gas exchange
table("u02-11", "hlth-breathing-in-out", "Breathing in and out",
      "A resting breath, the tidal volume, is about 500 mL.",
      "Two columns. Inspiration: diaphragm contracts and flattens, ribs up and out, volume up, pressure down, air in. Quiet expiration: muscles relax, elastic recoil, volume down, pressure up, air out.",
      ["In.", "Out."],
      ["inspiration", "expiration", "diaphragm", "tidal volume"],
      [("Inspiration", "Expiration"), ("Diaphragm contracts", "Muscles relax"), ("Volume up", "Elastic recoil"), ("Pressure falls: air in", "Pressure rises: air out")])

radial("u02-11", "hlth-alveoli-adaptations", "Alveoli built for diffusion",
       "Emphysema destroys alveolar walls, cutting surface area.",
       "Centre: fast diffusion. Arms: large surface area, about 70 square metres; short distance, one cell thick; steep gradient from ventilation and blood flow; moist lining and surfactant.",
       ["Area.", "Distance.", "Gradient.", "Moist."],
       ["surface area", "diffusion distance", "concentration gradient", "surfactant"],
       "Fast diffusion", [("Large area", "about 70 m²"), ("Short distance", "one cell thick"), ("Steep gradient", "ventilation, blood flow"), ("Moist lining", "surfactant")])

table("u02-11", "hlth-spo2-targets", "Oxygen saturation targets",
      "British Thoracic Society, 2017.",
      "Two rows: most acutely ill adults, 94 to 98%; at risk of carbon dioxide retention, such as severe COPD, 88 to 92%.",
      ["94–98.", "88–92."],
      ["Oxygen saturation", "94 to 98%", "88 to 92%"],
      [("Most acutely ill adults", "94–98%"), ("Risk of CO₂ retention", "88–92%")])

# u02-12 digestion
chain("u02-12", "hlth-gut-journey", "The journey through the gut",
      "Most absorption happens in the small intestine.",
      "A sequence: mouth, chewing and amylase; oesophagus, peristalsis; stomach, acid and pepsin; small intestine, enzymes, bile, absorption; large intestine, water and fibre fermentation.",
      ["Mouth.", "Oesophagus.", "Stomach.", "Small intestine.", "Large intestine."],
      ["peristalsis", "pepsin", "Small intestine", "Large intestine"],
      [("Mouth", "chew; amylase"), ("Oesophagus", "peristalsis"), ("Stomach", "acid, pepsin"), ("Small intestine", "enzymes, bile, absorb")], "Large intestine: water", kind="sequence")

table("u02-12", "hlth-digestive-enzymes", "Digestive enzymes",
      "Bile is not an enzyme: it emulsifies fat and neutralises acid.",
      "Rows: carbohydrases such as amylase, starch to sugars; proteases, proteins to amino acids; lipases, fats to fatty acids and glycerol; bile, emulsifies fat.",
      ["Carbohydrases.", "Proteases.", "Lipases.", "Bile."],
      ["carbohydrases", "proteases", "lipases", "emulsifies"],
      [("Carbohydrases", "Starch → sugars"), ("Proteases", "Proteins → amino acids"), ("Lipases", "Fats → fatty acids"), ("Bile (not enzyme)", "Emulsifies fat")])

radial("u02-12", "hlth-villus", "A villus",
       "Coeliac disease flattens villi, so less is absorbed.",
       "Centre: villus. Arms: microvilli, huge surface; thin epithelium; capillaries for sugars and amino acids; lacteal for fats.",
       ["Microvilli.", "Thin.", "Capillaries.", "Lacteal."],
       ["villi", "microvilli", "lacteal"],
       "Villus", [("Microvilli", "huge area"), ("Thin epithelium", None), ("Capillaries", "sugars, amino acids"), ("Lacteal", "fats")])

# u02-13 liver
radial("u02-13", "hlth-liver-functions", "What the liver does",
       "Everything absorbed passes through the liver first via the hepatic portal vein.",
       "Centre: liver. Arms: carbohydrate, glycogen; fat, cholesterol; protein, plasma proteins, deamination to urea; detoxification; bile; storage of iron and vitamins.",
       ["Carbohydrate.", "Fat.", "Protein.", "Detox.", "Bile.", "Storage."],
       ["hepatic portal vein", "deamination", "Detoxification", "bilirubin"],
       "Liver", [("Glycogen store", None), ("Cholesterol", None), ("Plasma proteins, urea", None), ("Detoxification", None), ("Bile", None), ("Iron, vitamins", None)])

chain("u02-13", "hlth-alcohol-liver", "Alcohol and the liver",
      "The liver processes roughly one unit an hour.",
      "A sequence: heavy drinking; fatty liver; alcoholic hepatitis, inflammation; cirrhosis, permanent scarring.",
      ["Drinking.", "Fatty liver.", "Hepatitis.", "Cirrhosis."],
      ["acetaldehyde", "fatty liver", "cirrhosis"],
      [("Heavy drinking", None), ("Fatty liver", None), ("Alcoholic hepatitis", "inflammation")], "Cirrhosis: permanent", endColour="bad")

table("u02-13", "hlth-liver-disease-causes", "Main causes of liver disease",
      "Liver disease often causes no symptoms until late.",
      "Rows: alcohol, drink within low-risk guidelines; MASLD, obesity and type 2 diabetes, healthy weight; viral hepatitis B and C, vaccination, testing, curative antivirals for C.",
      ["Alcohol.", "MASLD.", "Viral."],
      ["metabolic dysfunction-associated steatotic liver disease", "viral hepatitis", "alcohol"],
      [("Alcohol", "Low-risk guidelines"), ("MASLD", "Healthy weight"), ("Hepatitis B, C", "Vaccinate; cure C")])

# u02-14 kidneys
chain("u02-14", "hlth-urine-formation", "How urine forms",
      "The kidneys filter about 180 litres a day; about 1.5 litres become urine.",
      "A sequence: ultrafiltration in the glomerulus; selective reabsorption of glucose, most water and salts; secretion; water reabsorbed in the collecting duct.",
      ["Ultrafiltration.", "Reabsorption.", "Secretion.", "Concentration."],
      ["Ultrafiltration", "Selective reabsorption", "glomerulus", "collecting duct"],
      [("Ultrafiltration", "glomerulus, ~180 L/day"), ("Selective reabsorption", "all glucose, most water"), ("Secretion", None)], "About 1.5 L urine a day", kind="sequence")

chain("u02-14", "hlth-adh", "Water balance and ADH",
      "ADH from the posterior pituitary controls water reabsorption.",
      "A sequence: sweating loses water; blood becomes concentrated; pituitary releases more ADH; collecting duct reabsorbs more water; small volume of concentrated urine.",
      ["Water lost.", "Concentrated blood.", "More ADH.", "More reabsorbed.", "Less urine."],
      ["ADH", "sweating"],
      [("Water lost: sweat", None), ("Blood more concentrated", None), ("More ADH", "pituitary"), ("Collecting duct reabsorbs", None)], "Less, concentrated urine", endColour="good")

table("u02-14", "hlth-ckd", "Chronic kidney disease",
      "The commonest causes are diabetes and high blood pressure.",
      "Rows: measured by eGFR from creatinine and urine albumin; CKD if eGFR below 60 for over three months, stages G3a to G5; G5, kidney failure, dialysis or transplant.",
      ["eGFR.", "Below 60.", "G5."],
      ["eGFR", "Chronic kidney disease", "below 60"],
      [("Measure", "eGFR + urine albumin"), ("CKD", "eGFR < 60 for 3 months"), ("G5", "Failure: dialysis, transplant"), ("Main causes", "Diabetes, high BP")])

# u02-15 immune
stack("u02-15", "hlth-defence-lines", "Layers of defence",
      "The innate response is fast but the same every time.",
      "In order: barriers, skin, mucus, acid, lysozyme; innate, inflammation, phagocytes, fever; adaptive, B cells, T cells, memory.",
      ["Barriers.", "Innate.", "Adaptive."],
      ["Non-specific barriers", "innate immune response", "Lymphocytes"],
      [("Barriers", "skin, mucus, acid"), ("Innate", "inflammation, phagocytes"), ("Adaptive", "B and T cells, memory")], "more specific")

B.mk("u02-15", "hlth-immune-response", "graph", "Primary and secondary response (illustrative)",
     "Memory cells give a faster, far bigger second response: the basis of vaccination.",
     "Graph of antibody level against days: a small slow peak about 10 days after first exposure; a second exposure at day 28 gives a peak about ten times higher within five days.",
     ["Primary: small peak about day 10.", "Secondary: second exposure day 28.", "Peak about ten times higher by day 33."],
     terms=["primary response", "secondary response", "memory cells"],
     range={"x": [0, 50], "y": [0, 110]}, ticks=[[10, 20, 30, 40, 50], [20, 40, 60, 80, 100]], height=[340, 320], xLabelBelow=True,
     axisLabels=["days", "antibody level"],
     curves=[{"expr": "10*(x/10)*exp(1-x/10)", "colour": "a1", "domain": [0, 28], "label": "primary", "labelAt": [8, 22]},
             {"expr": "100*((x-28)/5)*exp(1-(x-28)/5)", "colour": "a4", "domain": [28, 50], "label": "secondary", "labelAt": [38, 100]}],
     checks=[{"type": "max", "expr": "10*(x/10)*exp(1-x/10)", "domain": [0, 28], "x": 10, "y": 10, "name": "the primary response peaks about day 10"},
             {"type": "max", "expr": "100*((x-28)/5)*exp(1-(x-28)/5)", "domain": [28, 50], "x": 33, "y": 100, "name": "the secondary response peaks within five days, ten times higher"}])

table("u02-15", "hlth-immunity-types", "Four types of immunity",
      "Active immunity lasts because memory cells form.",
      "Rows: natural active, after infection; artificial active, after a vaccine; natural passive, maternal antibodies; artificial passive, given antibodies, immediate but short-lived.",
      ["Natural active.", "Artificial active.", "Natural passive.", "Artificial passive."],
      ["Natural active", "Artificial active", "Natural passive", "Artificial passive"],
      [("Natural active", "After infection"), ("Artificial active", "After vaccine"), ("Natural passive", "From mother: short"), ("Artificial passive", "Given antibodies: short")])

# u02-16 MSK
radial("u02-16", "hlth-skeleton-functions", "Five jobs of the skeleton",
       "The adult skeleton has 206 bones.",
       "Centre: skeleton. Arms: support; protection; movement; making blood cells; storing minerals.",
       ["Support.", "Protection.", "Movement.", "Blood cells.", "Minerals."],
       ["support", "protection", "storing minerals", "206 bones"],
       "Skeleton", [("Support", None), ("Protection", "skull, ribs"), ("Movement", None), ("Blood cells", "red marrow"), ("Minerals", "calcium, phosphate")])

table("u02-16", "hlth-elbow-antagonists", "Bending and straightening the elbow",
      "Muscles can only pull, so they work in antagonistic pairs.",
      "Two columns. Bend: biceps contracts, triceps relaxes. Straighten: triceps contracts, biceps relaxes. Tendons join muscle to bone.",
      ["Bend.", "Straighten."],
      ["antagonistic pairs", "tendons", "hinge"],
      [("Bend (flex)", "Straighten (extend)"), ("Biceps contracts", "Triceps contracts"), ("Triceps relaxes", "Biceps relaxes")])

table("u02-16", "hlth-oa-osteoporosis", "Osteoporosis or osteoarthritis",
      "Rheumatoid arthritis is different: autoimmune inflammation.",
      "Two columns. Osteoporosis: fragile bones, silent until fracture, DXA scan, weight-bearing exercise, calcium and vitamin D. Osteoarthritis: cartilage wear, pain and stiffness, knees hips hands, exercise and weight loss.",
      ["Osteoporosis.", "Osteoarthritis."],
      ["Osteoporosis", "Osteoarthritis", "DXA scan", "fragility fractures"],
      [("Osteoporosis", "Osteoarthritis"), ("Fragile bone", "Cartilage wears"), ("Silent till fracture", "Pain, stiffness"), ("Weight-bearing, vitamin D", "Exercise, weight loss")])

# u02-17 skin
stack("u02-17", "hlth-skin-layers", "Layers of the skin",
      "Melanin in the epidermis absorbs UV light.",
      "From outside: epidermis, keratin barrier and melanocytes; dermis, vessels, nerves, glands, follicles; hypodermis, fat.",
      ["Epidermis.", "Dermis.", "Hypodermis."],
      ["epidermis", "dermis", "hypodermis", "keratin"],
      [("Epidermis", "keratin, melanin"), ("Dermis", "vessels, nerves, glands"), ("Hypodermis", "fat: insulation")], "deeper")

radial("u02-17", "hlth-skin-functions", "Functions of the skin",
       "UK sunlight from October to March is too weak for vitamin D.",
       "Centre: skin. Arms: protection; temperature control; sensation; vitamin D synthesis; communication and identity.",
       ["Protection.", "Temperature.", "Sensation.", "Vitamin D.", "Identity."],
       ["Protection", "Temperature control", "Vitamin D synthesis", "Sensation"],
       "Skin", [("Protection", None), ("Temperature", None), ("Sensation", None), ("Vitamin D", "UVB"), ("Identity", None)])

chain("u02-17", "hlth-wound-healing", "Stages of wound healing",
      "Healing is slower with poor circulation, diabetes, infection, smoking and malnutrition.",
      "A sequence: haemostasis, clotting; inflammation; proliferation, new tissue and vessels; remodelling, scar matures.",
      ["Haemostasis.", "Inflammation.", "Proliferation.", "Remodelling."],
      ["haemostasis", "proliferation", "remodelling"],
      [("Haemostasis", "clotting"), ("Inflammation", None), ("Proliferation", "new tissue, vessels")], "Remodelling: scar", kind="sequence")

B.save()
