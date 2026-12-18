"""Pharmacy 9, endocrine and diabetes therapeutics."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u09")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


# u09-01
B.mk("u09-01", "pha-t1-sick-day", "process", "Type 1 diabetes sick day rules",
     "Illness often raises glucose even without eating.",
     "A chain: never stop basal insulin; check glucose more often and test ketones; drink fluids; extra insulin as the person's plan says; urgent help for vomiting, high ketones or not keeping fluids down (DKA risk).",
     ["Keep basal.", "Test glucose, ketones.", "Fluids.", "Extra insulin.", "Urgent help."],
     terms=["Never stop basal insulin", "test ketones", "drink fluids", "risk of DKA"],
     kind="chain", end="vomiting or high ketones: urgent help",
     steps=[{"label": "Keep basal insulin"}, {"label": "Test glucose + ketones"}, {"label": "Fluids"}, {"label": "Extra insulin", "note": "per plan"}])

B.mk("u09-01", "pha-t1-pillars", "blocks", "Managing type 1 diabetes",
     "HbA1c 48 mmol/mol (6.5%) or lower for many adults, individualised to avoid hypoglycaemia.",
     "Four pillars. Insulin: basal-bolus injections or a pump (often hybrid closed loop). Education: DAFNE, carbohydrate counting. Monitoring: real-time or intermittently scanned CGM. Complications: eyes, kidneys, feet, cardiovascular risk.",
     ["Insulin.", "Education.", "CGM.", "Complications."],
     terms=["basal-bolus", "DAFNE", "CGM", "48 mmol/mol (6.5%)", "hybrid closed-loop"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Insulin", "note": "basal-bolus or pump", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Education", "note": "DAFNE: carb counting", "col": 1, "row": 0, "colour": "a3"},
             {"label": "CGM", "note": "real-time or scanned", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Screen", "note": "eyes, kidneys, feet, CV", "col": 1, "row": 1, "colour": "a5"}])

# u09-02
B.mk("u09-02", "pha-insulin-classes", "blocks", "Insulin types and when they're used",
     "Prescribe by brand and device.",
     "Five types. Rapid-acting analogues (aspart, lispro, glulisine): with meals. Short-acting soluble: before meals; IV in hospital. Intermediate (isophane): twice daily or with others. Long-acting analogues (glargine, detemir, degludec): basal. Premixed: short or rapid with intermediate.",
     ["Rapid: meals.", "Soluble: IV.", "Isophane.", "Long: basal.", "Premixed."],
     terms=["Rapid-acting analogues", "Short-acting soluble insulin", "isophane", "Long-acting analogues", "Premixed"],
     cols=2, rows=5, cover=True, rowH=50, narrowGrid=True, narrowRowH=62,
     blocks=[{"label": "Rapid analogue", "col": 0, "row": 0, "colour": "a2"}, {"label": "Aspart, lispro: with meals", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Soluble", "col": 0, "row": 1, "colour": "a3"}, {"label": "Before meals; IV in hospital", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Intermediate", "col": 0, "row": 2, "colour": "a4"}, {"label": "Isophane", "col": 1, "row": 2, "colour": "a4"},
             {"label": "Long-acting", "col": 0, "row": 3, "colour": "a1"}, {"label": "Glargine, degludec: basal", "col": 1, "row": 3, "colour": "a1"},
             {"label": "Premixed", "col": 0, "row": 4, "colour": "a5"}, {"label": "Rapid/short + intermediate", "col": 1, "row": 4, "colour": "a5"}])

B.mk("u09-02", "pha-insulin-safety", "radial", "Insulin safety rules",
     "Abbreviations such as 'U' or 'IU' cause tenfold errors.",
     "Insulin safety in the centre with six rules: write 'units' in full; prescribe by brand and device; high-strength insulin only with its own pen; never measure insulin with an IV syringe; rotate sites to avoid lipohypertrophy; carry an insulin passport.",
     ["'Units' in full.", "Brand and device.", "High-strength: own pen.", "No IV syringes.", "Rotate sites.", "Passport."],
     terms=["\"units\" in full", "High-strength insulins", "IV syringe", "lipohypertrophy", "Prescribe by brand"],
     count=7, centre={"label": "Insulin safety"},
     arms=spread([{"label": "'Units' in full"}, {"label": "Brand + device"}, {"label": "High-strength: own pen"}, {"label": "Never an IV syringe"}, {"label": "Rotate sites"}, {"label": "Storage", "note": "fridge until opened"}]))

# u09-03
B.mk("u09-03", "pha-t2-targets", "blocks", "HbA1c targets in type 2 diabetes",
     "Relax targets for older or frail people and those at risk of hypoglycaemia.",
     "Two targets. 48 mmol/mol: lifestyle or a single drug not causing hypoglycaemia. 53 mmol/mol: on drugs that can cause hypoglycaemia (sulfonylureas, insulin).",
     ["48: no hypo-causing drugs.", "53: on hypo-causing drugs."],
     terms=["HbA1c 48 mmol/mol", "53 mmol/mol", "Relax targets for older or frail people"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "48 mmol/mol", "col": 0, "row": 0, "colour": "a1"},
             {"label": "53 mmol/mol", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Lifestyle or 1 drug, no hypos", "col": 0, "row": 1, "colour": "a1"},
             {"label": "On sulfonylurea or insulin", "col": 1, "row": 1, "colour": "a3"}])

B.mk("u09-03", "pha-t2-first-steps", "decision-tree", "Starting type 2 diabetes treatment",
     "Further options are chosen by hypoglycaemia risk, weight, cost and preference.",
     "Start metformin (modified-release if standard isn't tolerated). Heart failure, established cardiovascular disease or high cardiovascular risk? If yes, add an SGLT2 inhibitor. If no, metformin alone, then add other options as needed.",
     ["Metformin.", "CV disease or risk: + SGLT2i."],
     terms=["First line", "metformin", "Add an SGLT2 inhibitor", "high cardiovascular risk"],
     start="a", nodes={"a": {"q": "Heart failure, CVD or high CV risk?", "yes": "s", "no": "m"},
                       "s": {"outcome": "Metformin + SGLT2 inhibitor", "tone": "good"},
                       "m": {"outcome": "Metformin; add options later", "tone": "neutral"}})

# u09-04
B.mk("u09-04", "pha-glucose-drug-adrs", "blocks", "Glucose-lowering drugs: what to watch",
     "Hypoglycaemia mainly with insulin and sulfonylureas.",
     "Six classes. Metformin: GI upset, B12 deficiency, rare lactic acidosis. Sulfonylureas (gliclazide): hypoglycaemia, weight gain. DPP-4 inhibitors: weight-neutral; rare pancreatitis. SGLT2 inhibitors: genital infections, volume depletion, DKA (including euglycaemic), Fournier's gangrene. Pioglitazone: weight gain, fluid retention, fractures, bladder cancer. GLP-1 agonists: nausea, weight loss, pancreatitis, gallbladder disease.",
     ["Metformin: GI, B12.", "SU: hypos.", "DPP-4i: neutral.", "SGLT2i: DKA, infections.", "Pioglitazone: fluid.", "GLP-1: nausea."],
     terms=["Metformin", "Sulfonylureas", "DPP-4 inhibitors", "SGLT2 inhibitors", "Pioglitazone", "GLP-1 receptor agonists"],
     cols=2, rows=6, cover=True, rowH=50, narrowGrid=True, narrowRowH=62,
     blocks=[{"label": "Metformin", "col": 0, "row": 0, "colour": "a1"}, {"label": "GI upset, B12 ↓, lactic acidosis (rare)", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Sulfonylurea", "col": 0, "row": 1, "colour": "a2"}, {"label": "Hypoglycaemia, weight gain", "col": 1, "row": 1, "colour": "a2"},
             {"label": "DPP-4 inhibitor", "col": 0, "row": 2, "colour": "a3"}, {"label": "Weight-neutral; pancreatitis (rare)", "col": 1, "row": 2, "colour": "a3"},
             {"label": "SGLT2 inhibitor", "col": 0, "row": 3, "colour": "a4"}, {"label": "Genital infection, DKA, Fournier's", "col": 1, "row": 3, "colour": "a4"},
             {"label": "Pioglitazone", "col": 0, "row": 4, "colour": "a5"}, {"label": "Fluid (not in HF), fractures", "col": 1, "row": 4, "colour": "a5"},
             {"label": "GLP-1 agonist", "col": 0, "row": 5, "colour": "muted"}, {"label": "Nausea, weight loss, gallbladder", "col": 1, "row": 5, "colour": "muted"}])

B.mk("u09-04", "pha-metformin-egfr", "blocks", "Metformin and kidney function",
     "Pause metformin and SGLT2 inhibitors during dehydrating illness; restart when eating and drinking normally.",
     "Three bands. eGFR 45 or more: usual dosing. eGFR 30 to 44: review the dose. eGFR below 30: stop.",
     ["≥ 45: usual.", "30–44: review dose.", "< 30: stop."],
     terms=["eGFR falls below 45", "stop below 30", "pause during dehydrating illness"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "eGFR ≥ 45", "note": "usual dose", "col": 0, "row": 0, "colour": "good"},
             {"label": "eGFR 30–44", "note": "review dose", "col": 1, "row": 0, "colour": "a3"},
             {"label": "eGFR < 30", "note": "stop", "col": 2, "row": 0, "colour": "bad"}])

# u09-05
B.mk("u09-05", "pha-hypo-15-rule", "process", "Treating a hypo in someone who can swallow",
     "Unconscious or can't swallow: 999, glucagon if trained, nothing by mouth.",
     "A cycle: 15 to 20 g fast-acting carbohydrate (glucose tablets or non-diet juice); recheck after 10 to 15 minutes; still low, repeat (up to three times); once recovered, longer-acting carbohydrate.",
     ["15–20 g fast carbs.", "Recheck 10–15 min.", "Repeat up to 3 times.", "Then long-acting carbs."],
     terms=["15 to 20 g of fast-acting carbohydrate", "10 to 15 minutes", "repeat up to three times", "glucagon"],
     kind="chain", end="unconscious: 999, nothing by mouth",
     steps=[{"label": "15–20 g fast carbs"}, {"label": "Recheck", "note": "10–15 min"}, {"label": "Repeat", "note": "up to 3 times"}, {"label": "Long-acting carbs"}])

B.mk("u09-05", "pha-five-to-drive", "decision-tree", "Five to drive",
     "Look for causes of recurrent hypos and refer them for review.",
     "On insulin and about to drive: is glucose 5 mmol/L or above? If yes, drive, checking regularly on long journeys. If no, don't drive: treat and wait until recovered.",
     ["≥ 5: drive.", "< 5: treat, wait."],
     terms=["five to drive", "below 5 mmol/L", "long journeys"],
     start="a", nodes={"a": {"q": "Glucose ≥ 5 mmol/L?", "yes": "d", "no": "n"},
                       "d": {"outcome": "Drive; recheck on long trips", "tone": "good"},
                       "n": {"outcome": "Don't drive: treat, wait", "tone": "warn"}})

# u09-06
B.mk("u09-06", "pha-diabetes-situations", "blocks", "Diabetes in special situations",
     "Communicate changes clearly at transfers of care.",
     "Five situations. Steroids: raise glucose, often later in the day; monitor and adjust. Pregnancy: plan, tight control, high-dose folic acid; metformin and insulin; stop statins, review ACE inhibitors. Older and frail: relaxed targets, avoid hypos, simplify. Ramadan: risk-assess; adjust sulfonylureas and insulin; know when to break the fast. Surgery: follow local perioperative guidance.",
     ["Steroids.", "Pregnancy.", "Frailty.", "Ramadan.", "Surgery."],
     terms=["Corticosteroids", "Pregnancy", "Older and frail people", "Ramadan", "Surgery and procedures"],
     cols=2, rows=5, cover=True, rowH=50, narrowGrid=True, narrowRowH=62,
     blocks=[{"label": "Steroids", "col": 0, "row": 0, "colour": "a2"}, {"label": "Glucose ↑ later in day", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Pregnancy", "col": 0, "row": 1, "colour": "a1"}, {"label": "Folic acid; stop statin", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Older, frail", "col": 0, "row": 2, "colour": "a3"}, {"label": "Relax targets; avoid hypos", "col": 1, "row": 2, "colour": "a3"},
             {"label": "Ramadan", "col": 0, "row": 3, "colour": "a4"}, {"label": "Adjust SU, insulin; when to break", "col": 1, "row": 3, "colour": "a4"},
             {"label": "Surgery", "col": 0, "row": 4, "colour": "a5"}, {"label": "Local perioperative guidance", "col": 1, "row": 4, "colour": "a5"}])

B.mk("u09-06", "pha-ramadan-break", "radial", "When to break the fast",
     "Risk assessment before fasting; adjust timing and doses.",
     "Breaking the fast in the centre with two triggers from the lesson: hypoglycaemia; high glucose. Higher-risk drugs to adjust beforehand: sulfonylureas; insulin.",
     ["Hypoglycaemia.", "High glucose.", "Adjust SU and insulin."],
     terms=["Ramadan", "break the fast", "sulfonylureas and insulin"],
     count=5, inward=True, centre={"label": "Break the fast?"},
     arms=spread([{"label": "Hypoglycaemia"}, {"label": "High glucose"}, {"label": "Sulfonylurea", "note": "adjust before"}, {"label": "Insulin", "note": "adjust before"}], 45))

# u09-07
B.mk("u09-07", "pha-dka-hhs-compare", "blocks", "DKA and HHS",
     "SGLT2 inhibitors can cause DKA even with normal glucose.",
     "Two columns. DKA: mostly type 1; thirst, vomiting, abdominal pain, deep breathing, ketone smell; IV fluids, fixed-rate insulin, potassium, keep long-acting insulin. HHS: mostly older people with type 2; over days; severe dehydration, very high glucose, thrombosis risk; careful fluids, insulin as needed, VTE prophylaxis.",
     ["DKA: type 1, ketones.", "HHS: type 2, dehydration, thrombosis."],
     terms=["DKA", "HHS", "fixed-rate IV insulin infusion", "high risk of thrombosis", "euglycaemic DKA"],
     cols=2, rows=3, cover=True, rowH=64, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "DKA", "col": 0, "row": 0, "colour": "a2"}, {"label": "HHS", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Mostly type 1; ketones", "col": 0, "row": 1, "colour": "a2"}, {"label": "Older, type 2; days; dehydration", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Fluids, FRIII, K⁺, keep basal", "col": 0, "row": 2, "colour": "a2"}, {"label": "Careful fluids, VTE prophylaxis", "col": 1, "row": 2, "colour": "a1"}])

B.mk("u09-07", "pha-dka-risk-meds", "radial", "Medicines and situations that raise DKA risk",
     "Teach sick day rules and ketone testing.",
     "DKA risk in the centre with three contributors from the lesson: SGLT2 inhibitors; steroids; missed insulin. Infection is often the trigger.",
     ["SGLT2 inhibitors.", "Steroids.", "Missed insulin.", "Infection."],
     terms=["SGLT2 inhibitors, steroids, missed insulin", "ketone testing", "infection or missed insulin"],
     count=5, inward=True, centre={"label": "DKA risk"},
     arms=spread([{"label": "SGLT2 inhibitor"}, {"label": "Steroids"}, {"label": "Missed insulin"}, {"label": "Infection"}], 45))

# u09-08
B.mk("u09-08", "pha-levothyroxine-counsel", "blocks", "Levothyroxine: taking it and monitoring",
     "Start lower in older people and those with heart disease.",
     "Taking it: empty stomach, 30 to 60 minutes before breakfast or caffeine; separate from calcium, iron and antacids by several hours. Monitoring: TSH 6 to 8 weeks after starting or changing the dose, then at least yearly.",
     ["Empty stomach.", "Separate Ca, Fe, antacids.", "TSH 6–8 weeks.", "Then yearly."],
     terms=["empty stomach", "30 to 60 minutes before breakfast", "calcium, iron and antacids", "6 to 8 weeks"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Empty stomach", "note": "30–60 min before breakfast", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Separate", "note": "calcium, iron, antacids", "col": 1, "row": 0, "colour": "a2"},
             {"label": "TSH at 6–8 weeks", "note": "after any change", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Then yearly", "col": 1, "row": 1, "colour": "good"}])

B.mk("u09-08", "pha-carbimazole-warning", "process", "Carbimazole and agranulocytosis",
     "Carbimazole can harm the fetus: contraception is needed.",
     "A chain: on carbimazole; sore throat, mouth ulcers, fever or other infection; report immediately; full blood count; stop if neutropenia confirmed.",
     ["Sore throat, fever.", "Report now.", "FBC.", "Stop if neutropenic."],
     terms=["sore throat, mouth ulcers, fever", "agranulocytosis", "carbimazole"],
     kind="chain", end="stop if neutropenia",
     steps=[{"label": "On carbimazole"}, {"label": "Sore throat, fever"}, {"label": "Report at once"}, {"label": "FBC"}])

# u09-09
B.mk("u09-09", "pha-steroid-sick-day", "process", "Steroid sick day rules",
     "Don't stop long-term steroids suddenly: taper under advice.",
     "A chain: illness with fever or vomiting; increase the steroid dose as advised (often double); seek help; if vomiting or collapsing, inject hydrocortisone and call 999.",
     ["Fever or vomiting.", "Double dose.", "Seek help.", "Injection + 999."],
     terms=["increase the steroid dose", "often doubling", "injectable hydrocortisone", "call 999"],
     kind="chain", end="carry the steroid emergency card",
     steps=[{"label": "Fever or vomiting"}, {"label": "Increase dose", "note": "often double"}, {"label": "Seek help"}, {"label": "Can't keep down?", "note": "IM hydrocortisone, 999"}])

B.mk("u09-09", "pha-addison-vs-secondary", "blocks", "Primary and steroid-induced adrenal insufficiency",
     "National guidance sets who needs a steroid emergency card.",
     "Two columns. Primary (Addison's): hydrocortisone in divided doses plus fludrocortisone. Secondary or steroid-induced: adrenal axis suppressed by long-term oral (and some high-dose inhaled, topical or injected) steroids.",
     ["Addison's: hydrocortisone + fludrocortisone.", "Steroid-induced: suppressed axis."],
     terms=["Addison's disease", "fludrocortisone", "steroid-induced", "steroid emergency card"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Primary (Addison's)", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Secondary / steroid-induced", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Hydrocortisone + fludrocortisone", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Long-term oral or high-dose ICS", "col": 1, "row": 1, "colour": "a3"}])

# u09-10
B.mk("u09-10", "pha-bisphosphonate-counsel", "process", "Taking an oral bisphosphonate",
     "Report swallowing difficulty, chest pain, or thigh or groin pain.",
     "A chain: first thing in the morning, empty stomach; full glass of plain water; stay upright at least 30 minutes; no food, drink or other medicines in that time.",
     ["Morning, empty stomach.", "Plain water.", "Upright 30 min.", "Nothing else."],
     terms=["first thing in the morning", "full glass of plain water", "at least 30 minutes", "atypical femoral fracture"],
     kind="chain", end="review at 5 years for a drug holiday",
     steps=[{"label": "Morning, empty stomach"}, {"label": "Full glass of water"}, {"label": "Upright 30 min"}, {"label": "Then eat"}])

B.mk("u09-10", "pha-osteo-options", "blocks", "Osteoporosis treatments and their catches",
     "Calcium and vitamin D if intake is low; falls prevention for all.",
     "Four options. Oral bisphosphonates (alendronic acid weekly, risedronate): first line; review at about 5 years. IV zoledronic acid yearly: review at 3 years. Denosumab 6-monthly: don't delay or stop without a plan (rebound vertebral fractures). Teriparatide, romosozumab: very high risk, specialist.",
     ["Oral bisphosphonate.", "Zoledronic acid.", "Denosumab: don't stop.", "Anabolic."],
     terms=["alendronic acid weekly", "zoledronic acid yearly", "Denosumab", "rebound vertebral fractures", "teriparatide"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Oral bisphosphonate", "note": "first line; review ~5 years", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Zoledronic acid IV", "note": "yearly; review 3 years", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Denosumab", "note": "6-monthly: never just stop", "col": 0, "row": 1, "colour": "bad"},
             {"label": "Teriparatide, romosozumab", "note": "specialist", "col": 1, "row": 1, "colour": "a4"}])

# u09-11
B.mk("u09-11", "pha-pop-windows", "blocks", "Missed-pill windows and EC timings",
     "Enzyme inducers reduce hormonal contraception: use an IUD or injection instead.",
     "Progestogen-only pills: desogestrel 12-hour window; traditional POPs 3 hours. Emergency contraception: copper IUD up to 5 days (most effective); ulipristal up to 120 hours (affected by recent progestogen); levonorgestrel up to 72 hours (higher dose with higher weight or enzyme inducers).",
     ["Desogestrel 12 h.", "Old POP 3 h.", "IUD 5 days.", "Ulipristal 120 h.", "Levonorgestrel 72 h."],
     terms=["desogestrel has a 12-hour", "traditional POPs 3 hours", "Copper IUD", "Ulipristal acetate", "Levonorgestrel"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Desogestrel POP", "note": "12-hour window", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Traditional POP", "note": "3-hour window", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Copper IUD", "note": "≤ 5 days: most effective", "col": 2, "row": 0, "colour": "good"},
             {"label": "Ulipristal", "note": "≤ 120 hours", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Levonorgestrel", "note": "≤ 72 hours", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Inducers", "note": "rifampicin, carbamazepine, St John's wort", "col": 2, "row": 1, "colour": "bad"}])

B.mk("u09-11", "pha-contraception-risks", "blocks", "Method-specific risks",
     "LARC methods are most effective because they don't depend on daily use.",
     "Three methods. Combined hormonal: small rise in VTE and stroke; UKMEC 4 includes migraine with aura. Injection: may reduce bone density with long use. LARC (implant, IUD, IUS): most effective. Most antibiotics don't affect hormonal contraception.",
     ["Combined: VTE, migraine with aura.", "Injection: bone.", "LARC: most effective."],
     terms=["LARC", "Combined hormonal contraception", "migraine with aura", "reduce bone density", "Most antibiotics don't affect"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Combined", "note": "VTE, stroke; no with aura", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Injection", "note": "bone density with long use", "col": 1, "row": 0, "colour": "a3"},
             {"label": "LARC", "note": "most effective", "col": 2, "row": 0, "colour": "good"}])

# u09-12
B.mk("u09-12", "pha-hrt-routes", "blocks", "HRT: route matters",
     "People with a uterus need a progestogen as well as oestrogen.",
     "Three routes. Oral oestrogen: raises VTE risk. Transdermal (patch, gel, spray): no increase in VTE risk. Vaginal oestrogen for genitourinary symptoms: very low risk, can be long term.",
     ["Oral: VTE ↑.", "Transdermal: no VTE ↑.", "Vaginal: very low risk."],
     terms=["Transdermal oestrogen", "Oral HRT increases VTE risk", "Vaginal oestrogen", "progestogen"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Oral", "note": "VTE risk ↑", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Transdermal", "note": "no VTE rise", "col": 1, "row": 0, "colour": "good"},
             {"label": "Vaginal", "note": "very low risk; long term", "col": 2, "row": 0, "colour": "a1"}])

B.mk("u09-12", "pha-hrt-breast", "blocks", "HRT and breast cancer risk",
     "Review at least annually; continue while benefits outweigh risks.",
     "Two types. Combined HRT: slightly increases breast cancer risk; rises with duration, falls after stopping. Oestrogen-only HRT: little or no increase. In England, an HRT prescription prepayment certificate reduces costs.",
     ["Combined: small ↑, duration-related.", "Oestrogen-only: little or none."],
     terms=["Combined HRT slightly increases breast cancer risk", "oestrogen-only HRT has little or no increase", "prepayment certificate"],
     cols=2, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Combined HRT", "note": "small ↑; rises with years, falls after", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Oestrogen-only", "note": "little or no increase", "col": 1, "row": 0, "colour": "good"}])

# u09-13
B.mk("u09-13", "pha-weight-drugs", "blocks", "Weight-management medicines",
     "Lifestyle underpins all treatment.",
     "Two groups. Orlistat: reduces fat absorption; GI effects with high-fat diets; may reduce fat-soluble vitamins and some medicines. Semaglutide and tirzepatide: substantial loss within NICE criteria and specialist services; nausea, vomiting, constipation; gallbladder disease and pancreatitis; may reduce oral contraceptive effect (with vomiting).",
     ["Orlistat: fat absorption.", "Semaglutide, tirzepatide: GI; contraception."],
     terms=["Orlistat", "Semaglutide and tirzepatide", "fat-soluble vitamins", "oral contraceptives"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Orlistat", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Semaglutide, tirzepatide", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Fat absorption ↓; oily GI effects; vitamins", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Nausea, gallbladder, pancreatitis; check OC", "col": 1, "row": 1, "colour": "a3"}])

B.mk("u09-13", "pha-safe-supply-glp1", "decision-tree", "Is this weight-loss injection safe to use?",
     "Online pharmacies must follow GPhC guidance, including identity and clinical checks.",
     "Is it from a regulated pharmacy or prescriber (not an unregulated online source or a beauty setting)? If yes, use within NICE criteria with monitoring. If no, it may be fake or unsafe: advise against.",
     ["Regulated source?", "No: may be fake."],
     terms=["unregulated online sources or beauty settings", "regulated pharmacies and prescribers", "GPhC guidance"],
     start="a", nodes={"a": {"q": "From a regulated pharmacy or prescriber?", "yes": "y", "no": "n"},
                       "y": {"outcome": "Use with monitoring", "tone": "good"},
                       "n": {"outcome": "May be fake: don't use", "tone": "warn"}})

R = [("u09-01", "med-t1-care", "Living with type 1 diabetes"),
     ("u09-01", "med-basal-bolus", "Basal–bolus insulin"),
     ("u09-02", "nurs-insulin-types", "Insulin types"),
     ("u09-02", "nurs-insulin-units-error", "'Units' in full"),
     ("u09-03", "med-t2-steps", "Building type 2 treatment"),
     ("u09-03", "med-hba1c-bands", "Reading an HbA1c"),
     ("u09-04", "med-sick-day", "Sick day rules"),
     ("u09-05", "med-hypo-symptoms", "Hypo symptoms"),
     ("u09-05", "nurs-hypo-treatment", "Treating hypoglycaemia"),
     ("u09-07", "med-dka-criteria", "Diagnosing DKA"),
     ("u09-07", "med-dka-plan", "Managing DKA and HHS"),
     ("u09-08", "nurs-thyroid-tests", "Reading thyroid tests"),
     ("u09-08", "med-hyperthyroid-treatment", "Treating hyperthyroidism"),
     ("u09-09", "med-adrenal-crisis", "Adrenal crisis"),
     ("u09-09", "nurs-steroid-safety", "Long-term corticosteroids"),
     ("u09-10", "med-frax-path", "From risk to treatment"),
     ("u09-11", "med-ec-windows", "Emergency contraception windows"),
     ("u09-11", "med-chc-ukmec4", "UKMEC 4 for CHC"),
     ("u09-12", "med-hrt-choice", "Choosing HRT"),
     ("u09-13", "nurs-must-bmi", "BMI score")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
