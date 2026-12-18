"""Medicine school 6, renal, endocrine and metabolic medicine."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("medicine", "u06")

# u06-01 Renal physiology
B.mk("u06-01", "med-nephron-segments", "blocks", "What each part of the nephron does",
     "Diuretics act on single segments: loop diuretics on the loop of Henle, thiazides on the distal tubule, spironolactone on the collecting duct.",
     "Four boxes in order along the nephron. Glomerulus: filters plasma into Bowman's capsule, holding back cells and large proteins. Proximal tubule: reabsorbs most sodium, water, glucose and amino acids. Loop of Henle: builds the concentration gradient. Distal tubule and collecting duct: fine-tune sodium, potassium, acid and water under aldosterone and antidiuretic hormone.",
     ["Glomerulus filters.", "Proximal tubule reabsorbs the bulk.", "Loop of Henle builds the gradient.", "Distal tubule and collecting duct fine-tune under hormones."],
     terms=["Glomerulus", "Bowman's capsule", "Proximal tubule", "Loop of Henle", "concentration gradient", "Distal tubule and collecting duct", "aldosterone", "antidiuretic hormone"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Glomerulus", "col": 0, "row": 0, "note": "filters plasma; cells and big proteins stay", "colour": "a1"},
             {"label": "Proximal tubule", "col": 1, "row": 0, "note": "reabsorbs most Na⁺, water, glucose, amino acids", "colour": "a3"},
             {"label": "Loop of Henle", "col": 2, "row": 0, "note": "builds the concentration gradient", "colour": "a4"},
             {"label": "Distal tubule, collecting duct", "col": 3, "row": 0, "note": "fine-tune Na⁺, K⁺, acid, water (aldosterone, ADH)", "colour": "a5"}])

B.mk("u06-01", "med-kidney-hormones", "radial", "The kidney as an endocrine organ",
     "Each hormone explains a CKD complication: low erythropoietin gives anaemia, low calcitriol gives bone disease, renin drives hypertension.",
     "The kidney in the centre with three outward arrows. Renin, released when renal perfusion falls, switches on the renin–angiotensin–aldosterone system. Erythropoietin stimulates red cell production; deficiency causes anaemia in CKD. Activated vitamin D (calcitriol) supports calcium absorption.",
     ["Renin: activates RAAS when perfusion falls.", "Erythropoietin: red cell production.", "Calcitriol: calcium absorption."],
     terms=["Renin", "renin–angiotensin–aldosterone system", "Erythropoietin", "anaemia", "calcitriol", "calcium absorption"],
     count=4, inward=False, centre={"label": "Kidney", "note": "endocrine roles"},
     arms=[{"label": "Renin", "note": "perfusion falls → RAAS", "dir": 0},
           {"label": "Erythropoietin", "note": "red cells; low in CKD → anaemia", "dir": 225},
           {"label": "Calcitriol", "note": "active vitamin D → calcium absorption", "dir": 135}])

# u06-02 AKI
B.mk("u06-02", "med-aki-stages", "blocks", "KDIGO stages of acute kidney injury",
     "Stage by the worst of creatinine or urine output; stage 3 includes anyone starting renal replacement therapy.",
     "Three boxes rising in severity. Stage 1: creatinine 1.5–1.9 times baseline. Stage 2: 2.0–2.9 times baseline. Stage 3: 3 times baseline or more, creatinine 354 µmol/L or more, or starting renal replacement therapy. Above them, the definition: creatinine rise of 26 µmol/L or more in 48 hours, a 50% rise in 7 days, or urine output below 0.5 mL/kg/hour for more than 6 hours.",
     ["Defined by a creatinine rise or low urine output.", "Stage 1: 1.5–1.9 × baseline.", "Stage 2: 2.0–2.9 ×.", "Stage 3: 3 × or more, 354 µmol/L or more, or RRT."],
     terms=["26 µmol/L or more within 48 hours", "Stage 1", "Stage 2", "Stage 3", "renal replacement therapy", "0.5 mL/kg/hour"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "AKI: creatinine ↑ ≥26 µmol/L in 48 h, ↑ ≥50% in 7 days, or urine <0.5 mL/kg/h for >6 h", "col": 0, "row": 0, "cs": 3, "colour": "muted"},
             {"label": "Stage 1", "col": 0, "row": 1, "note": "1.5–1.9 × baseline", "colour": "a3"},
             {"label": "Stage 2", "col": 1, "row": 1, "note": "2.0–2.9 × baseline", "colour": "a4"},
             {"label": "Stage 3", "col": 2, "row": 1, "note": "≥3 ×, ≥354 µmol/L, or RRT", "colour": "bad"}])

B.mk("u06-02", "med-aki-escalation", "radial", "When AKI needs urgent renal help",
     "These four are the classic indications for renal replacement therapy when medical treatment fails.",
     "A centre labelled 'urgent senior and renal advice' with four arms: severe hyperkalaemia, pulmonary oedema, severe acidosis and uraemic symptoms such as encephalopathy or pericarditis.",
     ["Severe hyperkalaemia.", "Pulmonary oedema.", "Severe acidosis.", "Uraemic symptoms."],
     terms=["severe hyperkalaemia", "pulmonary oedema", "severe acidosis", "uraemic"],
     count=5, centre={"label": "Escalate", "note": "may need renal replacement"},
     arms=[{"label": "Severe hyperkalaemia", "dir": 315}, {"label": "Pulmonary oedema", "dir": 45},
           {"label": "Severe acidosis", "dir": 225}, {"label": "Uraemic symptoms", "dir": 135}])

# u06-03 CKD
G = [("G1", "≥90"), ("G2", "60–89"), ("G3a", "45–59"), ("G3b", "30–44"), ("G4", "15–29"), ("G5", "<15")]
risk = [["good", "a3", "bad"], ["good", "a3", "bad"], ["a3", "bad", "bad"], ["bad", "bad", "bad"], ["bad", "bad", "bad"], ["bad", "bad", "bad"]]
word = {"good": "low", "a3": "raised", "bad": "high"}
cells = [{"label": "", "col": 0, "row": 0, "colour": "muted"},
         {"label": "A1 <3", "col": 1, "row": 0, "colour": "muted"},
         {"label": "A2 3–30", "col": 2, "row": 0, "colour": "muted"},
         {"label": "A3 >30", "col": 3, "row": 0, "colour": "muted"}]
for i, (g, v) in enumerate(G):
    cells.append({"label": g, "note": v, "col": 0, "row": i + 1, "colour": "muted"})
    for j in range(3):
        cells.append({"label": word[risk[i][j]], "col": j + 1, "row": i + 1, "colour": risk[i][j]})
B.mk("u06-03", "med-ckd-grid", "blocks", "Classifying CKD by GFR and albuminuria",
     "Risk rises down and to the right: a G2 A3 patient can be at higher risk than a G3a A1 patient. Shading here is simplified from the KDIGO heat map.",
     "A grid with GFR categories G1 to G5 down the side (G1 90 or more, G2 60–89, G3a 45–59, G3b 30–44, G4 15–29, G5 under 15 mL/min/1.73 m²) and albuminuria categories across the top (A1 ACR under 3, A2 3–30, A3 over 30 mg/mmol). Cells shade from low risk at top left to high risk at bottom right.",
     ["GFR category down the side, G1 to G5.", "Albuminuria category across, A1 to A3.", "Risk rises with either."],
     terms=["G1", "G3a", "G3b", "G5", "A1", "A2", "A3", "albuminuria category"],
     cols=4, rows=7, cover=True, rowH=44, narrowGrid=True, narrowRowH=44, blocks=cells)

B.mk("u06-03", "med-ckd-management", "radial", "Slowing CKD and protecting the heart",
     "Most people with CKD die of cardiovascular disease rather than reach kidney failure, so the statin matters as much as the ACE inhibitor.",
     "CKD in the centre with five arms: control blood pressure; ACE inhibitor or ARB if albuminuria; SGLT2 inhibitor; statin; review medicines and avoid nephrotoxins.",
     ["Blood pressure control.", "ACE inhibitor or ARB with albuminuria.", "SGLT2 inhibitor.", "Statin.", "Medicine review."],
     terms=["blood pressure", "ACE inhibitor or ARB", "SGLT2 inhibitors", "Statin", "nephrotoxins"],
     count=6, centre={"label": "CKD care"},
     arms=[{"label": "Blood pressure", "dir": 0}, {"label": "ACE-i or ARB", "note": "if albuminuria", "dir": 45},
           {"label": "SGLT2 inhibitor", "dir": 135}, {"label": "Statin", "dir": 180},
           {"label": "Avoid nephrotoxins", "note": "adjust doses", "dir": 270}])

# u06-04 GN
B.mk("u06-04", "med-nephrotic-nephritic", "blocks", "Nephrotic or nephritic?",
     "Leaky to protein, or inflamed and bleeding: the urine tells you which.",
     "Two columns. Nephrotic syndrome: heavy proteinuria over 3 g a day, low albumin, oedema, high lipids, thrombosis and infection risk; causes minimal change disease, membranous nephropathy, FSGS, diabetic kidney disease. Nephritic syndrome: haematuria with red cell casts, hypertension, oliguria, rising creatinine, some proteinuria; causes IgA nephropathy, post-infectious GN, ANCA vasculitis, anti-GBM disease.",
     ["Nephrotic: protein loss, low albumin, oedema.", "Nephritic: blood, hypertension, falling kidney function."],
     terms=["Nephrotic syndrome", "Nephritic syndrome", "proteinuria", "Hypoalbuminaemia", "Oedema", "Haematuria", "red cell casts", "minimal change disease", "IgA nephropathy"],
     cols=2, rows=3, cover=True, rowH=90, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "Nephrotic", "col": 0, "row": 0, "colour": "a1"}, {"label": "Nephritic", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Proteinuria >3 g/day, low albumin, oedema", "note": "high lipids; thrombosis, infection", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Haematuria, red cell casts", "note": "hypertension, oliguria, rising creatinine", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Minimal change, membranous, FSGS, diabetic", "col": 0, "row": 2, "colour": "a1"},
             {"label": "IgA, post-infectious, ANCA, anti-GBM", "col": 1, "row": 2, "colour": "a4"}])

B.mk("u06-04", "med-gn-workup", "process", "Investigating suspected glomerular disease",
     "Biopsy usually gives the answer, but the cheap tests decide how urgently it is needed.",
     "A chain: urine dipstick and microscopy; quantify protein or albumin; blood tests (creatinine, albumin, immunology); kidney ultrasound; kidney biopsy.",
     ["Dipstick and microscopy.", "Quantify proteinuria.", "Blood tests and immunology.", "Ultrasound.", "Biopsy."],
     terms=["Urine dipstick", "microscopy", "immunology", "kidney ultrasound", "kidney biopsy"],
     kind="chain",
     steps=[{"label": "Dipstick, microscopy"}, {"label": "Quantify protein"}, {"label": "Bloods", "note": "creatinine, albumin, immunology"},
            {"label": "Ultrasound"}, {"label": "Biopsy", "note": "confirms the lesion"}])

# u06-05 UTI
B.mk("u06-05", "med-uti-pyelo", "blocks", "Cystitis or pyelonephritis?",
     "Systemic features and loin pain mean the kidney is involved and change the antibiotic and its duration.",
     "Two boxes. Lower UTI (cystitis): dysuria, frequency, urgency, suprapubic pain, new nocturia, cloudy urine. Pyelonephritis: fever, rigors, loin pain, nausea and vomiting, sometimes with lower urinary symptoms. Below: E. coli causes most community UTIs.",
     ["Cystitis: bladder symptoms.", "Pyelonephritis: fever, rigors, loin pain.", "E. coli causes most."],
     terms=["Lower UTI (cystitis)", "dysuria", "suprapubic pain", "Pyelonephritis", "rigors", "loin pain", "Escherichia coli"],
     cols=2, rows=2, cover=True, rowH=110,
     blocks=[{"label": "Cystitis", "note": "dysuria, frequency, urgency, suprapubic pain, cloudy urine", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Pyelonephritis", "note": "fever, rigors, loin pain, vomiting", "col": 1, "row": 0, "colour": "bad"},
             {"label": "E. coli causes most community-acquired UTIs", "col": 0, "row": 1, "cs": 2, "colour": "muted"}])

B.mk("u06-05", "med-uti-tree", "decision-tree", "Diagnosing UTI by group (UKHSA)",
     "Dipsticks mislead in older people because asymptomatic bacteriuria is so common.",
     "A decision tree. Is the patient a non-pregnant woman under 65? If not: men, pregnant women and catheterised patients need a urine culture, and in over 65s diagnose clinically without a dipstick. If yes: two or more of dysuria, new nocturia and cloudy urine? If yes, UTI is likely. If not, a dipstick may help and other causes should be considered.",
     ["Women under 65: use symptoms.", "Over 65s: no dipsticks.", "Men, pregnant, catheterised: culture."],
     terms=["Women under 65", "dysuria, new nocturia, cloudy urine", "Over 65s", "urine culture", "asymptomatic bacteriuria"],
     start="a",
     nodes={"a": {"q": "Non-pregnant woman under 65?", "yes": "b", "no": "o1"},
            "b": {"q": "Two or more of dysuria, new nocturia, cloudy urine?", "yes": "o2", "no": "o3"},
            "o1": {"outcome": "No dipstick over 65; culture if male, pregnant or catheter", "tone": "warn"},
            "o2": {"outcome": "UTI likely: treat or back-up script", "tone": "good"},
            "o3": {"outcome": "Dipstick may help; consider other causes", "tone": "neutral"}})

# u06-06 Electrolytes
B.mk("u06-06", "med-hyperk-treatment", "process", "Emergency treatment of hyperkalaemia",
     "Calcium protects the heart but does not lower potassium; insulin and salbutamol only move it into cells, so it must still be removed.",
     "A chain: intravenous calcium to stabilise the myocardium; insulin with glucose and nebulised salbutamol to shift potassium into cells; remove potassium from the body; treat the cause; cardiac monitoring throughout.",
     ["Calcium: protect the heart.", "Insulin–glucose and salbutamol: shift into cells.", "Remove potassium.", "Treat the cause."],
     terms=["intravenous calcium", "insulin with glucose", "salbutamol", "cardiac monitoring"],
     kind="chain",
     steps=[{"label": "IV calcium", "note": "stabilise the heart"}, {"label": "Insulin + glucose", "note": "shift K⁺ into cells"},
            {"label": "Nebulised salbutamol", "note": "shift K⁺ into cells"}, {"label": "Remove K⁺", "note": "treat the cause"}],
     end="Monitor ECG and potassium throughout")

B.mk("u06-06", "med-hyponatraemia-volume", "blocks", "Hyponatraemia by volume status",
     "Volume status points to the cause, so examine the patient before reaching for the fluids.",
     "Three columns. Low volume: diuretics, losses, adrenal insufficiency. Normal volume: SIADH, hypothyroidism, excess water intake. High volume: heart failure, cirrhosis.",
     ["Hypovolaemic: diuretics, adrenal insufficiency.", "Euvolaemic: SIADH, hypothyroidism, water excess.", "Hypervolaemic: heart failure, cirrhosis."],
     terms=["volume status", "diuretics", "SIADH", "heart failure", "cirrhosis", "hypothyroidism", "adrenal insufficiency", "excess water intake"],
     cols=3, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Low volume", "col": 0, "row": 0, "colour": "a1"}, {"label": "Normal volume", "col": 1, "row": 0, "colour": "a3"}, {"label": "High volume", "col": 2, "row": 0, "colour": "a4"},
             {"label": "diuretics, adrenal insufficiency", "col": 0, "row": 1, "colour": "a1"},
             {"label": "SIADH, hypothyroidism, excess water", "col": 1, "row": 1, "colour": "a3"},
             {"label": "heart failure, cirrhosis", "col": 2, "row": 1, "colour": "a4"}])

# u06-07 T1DM
B.mk("u06-07", "med-t1-care", "radial", "Living with type 1 diabetes",
     "Insulin keeps people alive; monitoring and education let them use it safely.",
     "Type 1 diabetes in the centre with four arms: basal–bolus insulin or a pump; continuous glucose monitoring or hybrid closed-loop; structured education such as DAFNE with carbohydrate counting; target HbA1c of 48 mmol/mol or lower, balanced against hypoglycaemia.",
     ["Basal–bolus insulin or pump.", "Continuous glucose monitoring.", "Structured education (DAFNE).", "HbA1c target 48 or lower."],
     terms=["basal–bolus", "continuous glucose monitoring", "hybrid closed-loop", "DAFNE", "carbohydrate counting", "Target HbA1c"],
     count=5, centre={"label": "Type 1", "note": "absolute insulin deficiency"},
     arms=[{"label": "Basal–bolus or pump", "dir": 315}, {"label": "CGM, closed-loop", "dir": 45},
           {"label": "DAFNE education", "note": "carb counting", "dir": 225}, {"label": "HbA1c ≤48", "note": "avoid hypos", "dir": 135}])

B.mk("u06-07", "med-basal-bolus", "graph", "How basal–bolus insulin mimics the pancreas",
     "Illustrative shape only: a flat long-acting background with a rapid-acting peak after each meal.",
     "A graph of insulin effect over 24 hours. A flat line shows long-acting background insulin. Three peaks at about 8, 13 and 19 hours show rapid-acting insulin given with breakfast, lunch and dinner.",
     ["Flat basal insulin all day.", "Rapid-acting peaks with meals."],
     terms=["basal–bolus", "long-acting background insulin", "rapid-acting insulin with meals"],
     range={"x": [0, 24], "y": [0, 10]}, ticks=[[0, 4, 8, 12, 16, 20, 24], [2, 4, 6, 8]], grid=[4, 2], height=[280, 260], xLabelBelow=True,
     axisLabels=["time of day (hours)", "insulin effect (illustrative)"], labelHalo=True,
     curves=[{"expr": "2", "domain": [0, 24], "colour": "a1", "width": 3, "label": "basal", "labelAt": [2, 2.6]},
             {"expr": "2+5*exp(-((x-9)^2)/1.2)+5*exp(-((x-14)^2)/1.2)+5*exp(-((x-20)^2)/1.2)", "domain": [0, 24], "colour": "a4", "width": 2, "label": "basal + mealtime", "labelAt": [14, 8.2]}],
     checks=[{"type": "value", "expr": "2+5*exp(-((x-9)^2)/1.2)+5*exp(-((x-14)^2)/1.2)+5*exp(-((x-20)^2)/1.2)", "x": 9, "between": [6.5, 7.5], "name": "breakfast peak"}])

# u06-08 T2DM
B.mk("u06-08", "med-hba1c-bands", "blocks", "Reading an HbA1c",
     "Without symptoms, one result in the diabetes range needs a repeat test to confirm.",
     "Three bands: below 42 mmol/mol, normal; 42–47, non-diabetic hyperglycaemia, refer to the NHS Diabetes Prevention Programme; 48 (6.5%) or above, diabetes.",
     ["Under 42: normal.", "42–47: non-diabetic hyperglycaemia.", "48 or above: diabetes."],
     terms=["HbA1c 48 mmol/mol (6.5%) or above", "Non-diabetic hyperglycaemia", "42–47 mmol/mol", "NHS Diabetes Prevention Programme"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "<42", "note": "normal", "col": 0, "row": 0, "colour": "good"},
             {"label": "42–47", "note": "non-diabetic hyperglycaemia → prevention programme", "col": 1, "row": 0, "colour": "a3"},
             {"label": "≥48 (6.5%)", "note": "diabetes (repeat if no symptoms)", "col": 2, "row": 0, "colour": "bad"}])

B.mk("u06-08", "med-t2-steps", "process", "Building type 2 diabetes treatment",
     "SGLT2 inhibitors come in early for anyone with, or at high risk of, cardiovascular disease, heart failure or CKD.",
     "A chain: lifestyle (diet, activity, weight loss, stop smoking); metformin first line; add an SGLT2 inhibitor if cardiovascular disease, heart failure or CKD; add other classes then insulin as needed; throughout, manage blood pressure and statins.",
     ["Lifestyle.", "Metformin.", "SGLT2 inhibitor for CVD, heart failure, CKD.", "Other classes, then insulin."],
     terms=["Lifestyle", "Metformin", "SGLT2 inhibitors", "insulin", "Cardiovascular risk"],
     kind="chain",
     steps=[{"label": "Lifestyle", "note": "diet, activity, weight"}, {"label": "Metformin"},
            {"label": "+ SGLT2 inhibitor", "note": "CVD, heart failure, CKD"}, {"label": "Other classes"}, {"label": "Insulin"}],
     end="Blood pressure and statin throughout")

B.mk("u06-08", "med-direct", "blocks", "The DiRECT trial in numbers",
     "Remission tracked weight loss: the more weight lost, the more likely remission.",
     "Two boxes. Intervention: low-calorie total diet replacement in primary care, 46% in remission at 12 months. Control: usual care, about 4% in remission.",
     ["Diet replacement: 46% remission at 12 months.", "Remission linked to weight lost."],
     terms=["DiRECT trial", "total diet replacement", "46% of the intervention group", "remission"],
     cols=2, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Diet replacement", "note": "46% in remission at 12 months", "col": 0, "row": 0, "colour": "good"},
             {"label": "Usual care", "note": "about 4% in remission", "col": 1, "row": 0, "colour": "muted"}])

# u06-09 DKA/HHS
B.mk("u06-09", "med-dka-criteria", "blocks", "Diagnosing DKA (JBDS)",
     "All three are needed: D for diabetes, K for ketones, A for acidosis.",
     "Three boxes. D: glucose above 11.0 mmol/L or known diabetes. K: ketones 3.0 mmol/L or above. A: bicarbonate below 15 mmol/L and/or venous pH below 7.3.",
     ["Glucose over 11 or known diabetes.", "Ketones 3.0 or more.", "Bicarbonate under 15 or pH under 7.3."],
     terms=["JBDS criteria", "3.0 mmol/L or above", "Glucose above 11.0 mmol/L", "Bicarbonate below 15 mmol/L"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "D", "note": "glucose >11.0 or known diabetes", "col": 0, "row": 0, "colour": "a1"},
             {"label": "K", "note": "ketones ≥3.0 mmol/L", "col": 1, "row": 0, "colour": "a3"},
             {"label": "A", "note": "bicarbonate <15 or venous pH <7.3", "col": 2, "row": 0, "colour": "bad"}])

B.mk("u06-09", "med-dka-plan", "process", "Managing DKA and HHS",
     "Fluids come first in both; potassium falls fast once insulin starts.",
     "A chain: ABCDE and early senior and diabetes team input; fluid replacement; fixed-rate intravenous insulin infusion in DKA; monitor potassium, glucose, ketones, pH and fluid balance; treat the precipitating cause.",
     ["ABCDE, involve seniors.", "Fluids first.", "Fixed-rate insulin in DKA.", "Monitor potassium closely.", "Treat the trigger."],
     terms=["ABCDE", "Fluid replacement", "fixed-rate intravenous insulin infusion", "potassium", "precipitating cause"],
     kind="chain",
     steps=[{"label": "ABCDE", "note": "senior help"}, {"label": "Fluids"}, {"label": "Fixed-rate insulin", "note": "DKA"},
            {"label": "Monitor", "note": "K⁺, glucose, ketones, pH"}, {"label": "Treat cause"}])

B.mk("u06-09", "med-sick-day", "radial", "Sick-day rules for insulin users",
     "The single most important rule: never stop insulin when unwell.",
     "Sick-day rules in the centre with four arms: never stop insulin; check glucose and ketones more often; keep hydrated; seek urgent help if ketones are high or vomiting persists.",
     ["Never stop insulin.", "Test more often.", "Keep hydrated.", "Get help early."],
     terms=["Sick-day rules", "never stop insulin", "glucose and ketones", "keep hydrated", "vomiting persists"],
     count=5, centre={"label": "Sick-day rules"},
     arms=[{"label": "Never stop insulin", "dir": 315}, {"label": "Test glucose, ketones", "note": "more often", "dir": 45},
           {"label": "Keep hydrated", "dir": 225}, {"label": "Seek help", "note": "high ketones, vomiting", "dir": 135}])

# u06-10 Hypoglycaemia
B.mk("u06-10", "med-hypo-levels", "blocks", "Levels of hypoglycaemia",
     "'Severe' is defined by needing help, not by the number.",
     "Three boxes. Level 1: glucose below 4.0 mmol/L, 'four is the floor'. Level 2: below 3.0, clinically significant. Severe: needs another person's help, whatever the glucose.",
     ["Level 1: under 4.0.", "Level 2: under 3.0.", "Severe: needs help from another person."],
     terms=["Level 1", "Level 2", "four is the floor", "Severe", "help from another person"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Level 1", "note": "<4.0 mmol/L", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Level 2", "note": "<3.0 mmol/L", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Severe", "note": "needs another person's help", "col": 2, "row": 0, "colour": "bad"}])

B.mk("u06-10", "med-hypo-symptoms", "blocks", "Two kinds of hypo symptom",
     "Autonomic warnings come first; repeated hypos blunt them, leaving only neuroglycopenia.",
     "Two columns. Autonomic: sweating, shaking, palpitations, hunger, anxiety. Neuroglycopenic: confusion, poor concentration, slurred speech, drowsiness, seizures, coma. Below: repeated hypoglycaemia causes impaired awareness.",
     ["Autonomic: adrenaline-driven warnings.", "Neuroglycopenic: the brain lacks glucose.", "Repeated hypos impair awareness."],
     terms=["Autonomic", "Neuroglycopenic", "sweating", "confusion", "impaired awareness of hypoglycaemia"],
     cols=2, rows=2, cover=True, rowH=110,
     blocks=[{"label": "Autonomic", "note": "sweating, shaking, palpitations, hunger, anxiety", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Neuroglycopenic", "note": "confusion, slurred speech, drowsiness, seizures, coma", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Repeated hypos → impaired awareness", "col": 0, "row": 1, "cs": 2, "colour": "muted"}])

# u06-11 Complications
B.mk("u06-11", "med-diabetes-complications", "blocks", "Small-vessel and large-vessel damage",
     "Microvascular damage tracks glucose; macrovascular risk also needs blood pressure, lipids and smoking addressed.",
     "Two rows. Microvascular: retinopathy, nephropathy, neuropathy. Macrovascular: coronary heart disease, stroke, peripheral arterial disease.",
     ["Micro: eyes, kidneys, nerves.", "Macro: heart, brain, legs."],
     terms=["Microvascular complications", "Retinopathy", "Nephropathy", "Neuropathy", "Macrovascular complications", "coronary heart disease", "stroke", "peripheral arterial disease"],
     cols=4, rows=2, cover=True, rowH=80, narrowGrid=True, narrowRowH=90,
     blocks=[{"label": "Micro", "col": 0, "row": 0, "colour": "a1"}, {"label": "Retinopathy", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Nephropathy", "col": 2, "row": 0, "colour": "a1"}, {"label": "Neuropathy", "col": 3, "row": 0, "colour": "a1"},
             {"label": "Macro", "col": 0, "row": 1, "colour": "a4"}, {"label": "Coronary disease", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Stroke", "col": 2, "row": 1, "colour": "a4"}, {"label": "Peripheral arterial", "col": 3, "row": 1, "colour": "a4"}])

B.mk("u06-11", "med-annual-checks", "radial", "Annual diabetes care checks",
     "Each check targets a complication: ACR for kidneys, foot exam for neuropathy, screening for retinopathy.",
     "Annual review in the centre with six arms: HbA1c; blood pressure; cholesterol; kidney function (creatinine and urine ACR); foot examination; eye screening; plus weight and smoking.",
     ["HbA1c, blood pressure, cholesterol.", "Creatinine and urine ACR.", "Foot examination.", "Eye screening."],
     terms=["HbA1c", "blood pressure", "cholesterol", "ACR", "foot examination", "Diabetic Eye Screening"],
     count=7, centre={"label": "Annual review"},
     arms=[{"label": "HbA1c", "dir": 0}, {"label": "Blood pressure", "dir": 45}, {"label": "Cholesterol", "dir": 135},
           {"label": "Creatinine, ACR", "dir": 180}, {"label": "Foot exam", "dir": 225}, {"label": "Eye screening", "dir": 315}])

# u06-12 Pituitary
B.mk("u06-12", "med-pituitary-hormones", "blocks", "Anterior and posterior pituitary",
     "The anterior lobe makes its hormones; the posterior lobe stores hormones made in the hypothalamus.",
     "Two rows. Anterior pituitary: growth hormone, prolactin, ACTH, TSH, LH and FSH. Posterior pituitary: antidiuretic hormone (vasopressin) and oxytocin.",
     ["Anterior: GH, prolactin, ACTH, TSH, LH, FSH.", "Posterior: ADH and oxytocin."],
     terms=["Anterior pituitary", "growth hormone", "prolactin", "ACTH", "TSH", "Posterior pituitary", "vasopressin", "oxytocin"],
     cols=6, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Anterior: GH", "col": 0, "row": 0, "colour": "a1"}, {"label": "Prolactin", "col": 1, "row": 0, "colour": "a1"},
             {"label": "ACTH", "col": 2, "row": 0, "colour": "a1"}, {"label": "TSH", "col": 3, "row": 0, "colour": "a1"},
             {"label": "LH, FSH", "col": 4, "row": 0, "cs": 2, "colour": "a1"},
             {"label": "Posterior: ADH (vasopressin)", "col": 0, "row": 1, "cs": 3, "colour": "a4"},
             {"label": "Oxytocin", "col": 3, "row": 1, "cs": 3, "colour": "a4"}])

B.mk("u06-12", "med-pituitary-tumour", "radial", "Three ways a pituitary adenoma causes trouble",
     "Pressure on the optic chiasm takes the outer half of each visual field: bitemporal hemianopia.",
     "A pituitary adenoma in the centre with three arms: hormone excess (prolactinoma, acromegaly, Cushing's disease); mass effect (headache, bitemporal hemianopia); hypopituitarism (loss of other hormones).",
     ["Hormone excess.", "Mass effect: headache, bitemporal hemianopia.", "Hypopituitarism."],
     terms=["Hormone excess", "prolactinoma", "acromegaly", "Mass effect", "bitemporal hemianopia", "Hypopituitarism"],
     count=4, inward=False, centre={"label": "Pituitary adenoma"},
     arms=[{"label": "Hormone excess", "note": "prolactinoma, acromegaly", "dir": 0},
           {"label": "Mass effect", "note": "headache, bitemporal hemianopia", "dir": 225},
           {"label": "Hypopituitarism", "note": "other hormones lost", "dir": 135}])

# u06-13 Hypothyroidism
B.mk("u06-13", "med-hypothyroid-causes", "blocks", "Why the thyroid fails",
     "In the UK it is usually autoimmune; worldwide, iodine deficiency.",
     "Five boxes: Hashimoto's thyroiditis with TPO antibodies, the commonest UK cause; after radioiodine or surgery; drugs such as amiodarone and lithium; iodine deficiency, commonest worldwide; secondary pituitary disease, rare.",
     ["Hashimoto's: commonest in the UK.", "After treatment.", "Drugs.", "Iodine deficiency: commonest worldwide.", "Pituitary: rare."],
     terms=["Hashimoto's", "thyroid peroxidase", "radioiodine or surgery", "amiodarone, lithium", "Iodine deficiency", "Secondary"],
     cols=5, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Hashimoto's", "note": "TPO antibodies; UK commonest", "col": 0, "row": 0, "colour": "a1"},
             {"label": "After treatment", "note": "radioiodine, surgery", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Drugs", "note": "amiodarone, lithium", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Iodine deficiency", "note": "commonest worldwide", "col": 3, "row": 0, "colour": "a5"},
             {"label": "Pituitary", "note": "secondary, rare", "col": 4, "row": 0, "colour": "muted"}])

B.mk("u06-13", "med-levothyroxine", "process", "Starting and adjusting levothyroxine",
     "TSH lags behind dose changes, so recheck after weeks, not days.",
     "A cycle: start levothyroxine at an individualised dose; wait several weeks; check TSH; adjust dose to keep TSH in the reference range; repeat until stable, then check yearly.",
     ["Start an individual dose.", "Check TSH after weeks.", "Adjust to keep TSH in range."],
     terms=["Levothyroxine", "TSH in the reference range"],
     kind="cycle",
     steps=[{"label": "Start dose", "note": "individualised"}, {"label": "Wait weeks"}, {"label": "Check TSH"}, {"label": "Adjust dose"}])

# u06-14 Hyperthyroidism
B.mk("u06-14", "med-hyperthyroid-causes", "blocks", "Causes of hyperthyroidism",
     "Thyroiditis is often self-limiting, so antithyroid drugs are not the answer for it.",
     "Four boxes: Graves' disease (TSH receptor antibodies, commonest in the UK, may cause eye disease); toxic multinodular goitre and toxic adenoma; thyroiditis after viral illness or pregnancy, often temporary; drugs such as amiodarone and excess levothyroxine.",
     ["Graves' disease.", "Toxic nodules.", "Thyroiditis: temporary.", "Drugs."],
     terms=["Graves' disease", "TSH receptor antibodies", "Toxic multinodular goitre", "toxic adenoma", "Thyroiditis", "excess levothyroxine"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Graves'", "note": "TSH receptor antibodies; UK commonest", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Toxic nodules", "note": "multinodular goitre, adenoma", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Thyroiditis", "note": "viral, postpartum; often temporary", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Drugs", "note": "amiodarone, excess levothyroxine", "col": 3, "row": 0, "colour": "a5"}])

B.mk("u06-14", "med-hyperthyroid-treatment", "blocks", "Treating hyperthyroidism",
     "Beta-blockers treat symptoms only; the other three reduce hormone production.",
     "Four boxes: beta-blockers for symptom relief; antithyroid drugs such as carbimazole; radioactive iodine, avoided in pregnancy and active eye disease; surgery, such as for large goitres.",
     ["Beta-blockers: symptoms.", "Carbimazole.", "Radioiodine (not in pregnancy or active eye disease).", "Thyroidectomy."],
     terms=["Beta-blockers", "Antithyroid drugs", "carbimazole", "Radioactive iodine", "Surgery"],
     cols=4, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Beta-blocker", "note": "symptom relief", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Carbimazole", "note": "cuts hormone production", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Radioiodine", "note": "not in pregnancy or active eye disease", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Thyroidectomy", "note": "e.g. large goitre", "col": 3, "row": 0, "colour": "a4"}])

# u06-15 Adrenal insufficiency
B.mk("u06-15", "med-adrenal-levels", "blocks", "Primary, secondary and tertiary adrenal insufficiency",
     "Only primary disease loses aldosterone too, giving hyperkalaemia; only primary raises ACTH, giving pigmentation.",
     "Three columns. Primary (Addison's): adrenal destroyed, usually autoimmune; ACTH high; cortisol and aldosterone low; pigmentation. Secondary: pituitary failure; ACTH low or normal. Tertiary: suppression by long-term glucocorticoids, the commonest cause overall.",
     ["Primary: adrenal fails, ACTH high.", "Secondary: pituitary fails, ACTH low.", "Tertiary: steroid suppression, commonest."],
     terms=["Primary (Addison's disease)", "Secondary", "Tertiary", "glucocorticoid", "hyperpigmentation", "high ACTH"],
     cols=3, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Primary (Addison's)", "col": 0, "row": 0, "colour": "a1"}, {"label": "Secondary", "col": 1, "row": 0, "colour": "a3"}, {"label": "Tertiary", "col": 2, "row": 0, "colour": "a4"},
             {"label": "ACTH high", "note": "cortisol + aldosterone low; pigmented", "col": 0, "row": 1, "colour": "a1"},
             {"label": "ACTH low/normal", "note": "pituitary failure", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Steroid suppression", "note": "commonest overall", "col": 2, "row": 1, "colour": "a4"}])

B.mk("u06-15", "med-adrenal-crisis", "process", "Adrenal crisis",
     "Treatment must never be delayed for tests.",
     "A chain: recognise hypotension, shock, vomiting, confusion and hypoglycaemia; give parenteral hydrocortisone immediately; give intravenous fluids; urgent hospital care; afterwards, investigate the cause.",
     ["Recognise shock in a steroid-dependent patient.", "Hydrocortisone now.", "IV fluids.", "Hospital care."],
     terms=["Adrenal crisis", "hypotension", "parenteral hydrocortisone", "intravenous fluids"],
     kind="chain",
     steps=[{"label": "Recognise", "note": "shock, vomiting, confusion, low glucose"}, {"label": "Hydrocortisone", "note": "IM or IV, now"},
            {"label": "IV fluids"}, {"label": "Hospital care"}],
     end="Never wait for test results")

# u06-16 Cushing's
B.mk("u06-16", "med-cushing-causes", "blocks", "Causes of Cushing's syndrome",
     "Cushing's disease means the pituitary cause specifically; Cushing's syndrome is any cause.",
     "Three groups: exogenous glucocorticoids, by far the commonest; ACTH-dependent, pituitary adenoma (Cushing's disease) or ectopic ACTH such as small cell lung cancer; ACTH-independent, adrenal adenoma or carcinoma.",
     ["Exogenous steroids: commonest.", "ACTH-dependent: pituitary or ectopic.", "ACTH-independent: adrenal tumour."],
     terms=["Exogenous", "ACTH-dependent", "Cushing's disease", "ectopic ACTH", "small cell lung cancer", "ACTH-independent", "adrenal adenoma"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Exogenous steroids", "note": "by far the commonest", "col": 0, "row": 0, "colour": "a1"},
             {"label": "ACTH-dependent", "note": "pituitary (Cushing's disease); ectopic, e.g. small cell lung", "col": 1, "row": 0, "colour": "a3"},
             {"label": "ACTH-independent", "note": "adrenal adenoma or carcinoma", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u06-16", "med-cushing-workup", "process", "Investigating suspected Cushing's",
     "Prove cortisol excess before looking for the source; imaging first finds incidental lumps.",
     "A chain: exclude exogenous steroids including inhaled, topical and injected; screening test (overnight dexamethasone suppression, 24-hour urinary free cortisol or late-night salivary cortisol); measure ACTH; image the pituitary if ACTH-dependent or the adrenals if independent.",
     ["Exclude exogenous steroids.", "Screen: dexamethasone suppression or cortisol tests.", "ACTH level.", "Targeted imaging."],
     terms=["exclude exogenous steroids", "overnight dexamethasone suppression test", "urinary free cortisol", "salivary cortisol", "ACTH"],
     kind="chain",
     steps=[{"label": "Exclude steroids", "note": "inhaled, topical, injected"}, {"label": "Screen", "note": "dexamethasone suppression"},
            {"label": "Measure ACTH"}, {"label": "Image", "note": "pituitary or adrenals"}])

# u06-17 Conn's and phaeo
B.mk("u06-17", "med-conn-screen", "radial", "Who to screen for primary hyperaldosteronism",
     "It is the commonest endocrine cause of hypertension, and potassium is often normal.",
     "Aldosterone-to-renin ratio in the centre with four arms: hypertension with hypokalaemia; resistant hypertension despite three drugs; hypertension at a young age; an adrenal incidentaloma.",
     ["Hypertension with hypokalaemia.", "Resistant hypertension.", "Young age.", "Adrenal incidentaloma."],
     terms=["hypokalaemia", "Resistant hypertension", "young age", "adrenal incidentaloma", "aldosterone-to-renin ratio"],
     count=5, centre={"label": "Check aldosterone : renin"},
     arms=[{"label": "Low K⁺ + hypertension", "dir": 315}, {"label": "Resistant hypertension", "dir": 45},
           {"label": "Young onset", "dir": 225}, {"label": "Adrenal incidentaloma", "dir": 135}])

B.mk("u06-17", "med-adrenal-htn", "blocks", "Two adrenal causes of hypertension",
     "Cortex or medulla: aldosterone excess is steady; catecholamine excess comes in spells.",
     "Two columns. Primary hyperaldosteronism: adrenal cortex; sodium retention, sometimes low potassium; screen with aldosterone-to-renin ratio; adenoma or bilateral hyperplasia; surgery or mineralocorticoid receptor antagonist. Phaeochromocytoma: adrenal medulla; catecholamines; paroxysmal headache, sweating and palpitations; plasma or urine metanephrines; genetic testing.",
     ["Hyperaldosteronism: cortex, aldosterone-to-renin ratio.", "Phaeochromocytoma: medulla, metanephrines."],
     terms=["Primary hyperaldosteronism", "Phaeochromocytoma", "adrenal medulla", "catecholamines", "metanephrines", "aldosterone-to-renin ratio", "adrenal vein sampling"],
     cols=2, rows=3, cover=True, rowH=86, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Hyperaldosteronism", "col": 0, "row": 0, "colour": "a1"}, {"label": "Phaeochromocytoma", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Cortex: Na⁺ retention ± low K⁺", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Medulla: headache, sweating, palpitations", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Aldosterone : renin ratio → adrenal vein sampling", "col": 0, "row": 2, "colour": "a1"},
             {"label": "Metanephrines → imaging → genetics", "col": 1, "row": 2, "colour": "a4"}])

# u06-18 Calcium
B.mk("u06-18", "med-pth-actions", "radial", "How PTH raises calcium",
     "Low calcium switches PTH on; high calcium switches it off.",
     "PTH in the centre with three outward arms: releases calcium from bone; increases kidney reabsorption of calcium; activates vitamin D, which increases gut absorption.",
     ["Bone releases calcium.", "Kidney reabsorbs more.", "Activated vitamin D increases gut absorption."],
     terms=["Parathyroid hormone (PTH)", "bone", "kidney reabsorption", "Activated vitamin D", "gut absorption"],
     count=4, inward=False, centre={"label": "PTH", "note": "released when calcium is low"},
     arms=[{"label": "Bone", "note": "releases calcium", "dir": 0},
           {"label": "Kidney", "note": "reabsorbs calcium; activates vitamin D", "dir": 225},
           {"label": "Gut", "note": "vitamin D boosts absorption", "dir": 135}])

B.mk("u06-18", "med-calcium-highlow", "blocks", "High and low calcium",
     "Hypercalcaemia: outpatients usually have parathyroid disease, inpatients usually cancer.",
     "Two columns. Hypercalcaemia: primary hyperparathyroidism or malignancy; bones, stones, groans and moans; severe above 3.5 mmol/L. Hypocalcaemia: vitamin D deficiency, CKD, after neck surgery, low magnesium; tingling, tetany, Chvostek's and Trousseau's signs, prolonged QT.",
     ["Hypercalcaemia: hyperparathyroidism, malignancy; bones, stones, groans, moans.", "Hypocalcaemia: tingling, tetany, long QT."],
     terms=["Hypercalcaemia", "primary hyperparathyroidism", "malignancy", "bones, stones, groans and moans", "Hypocalcaemia", "tetany", "Chvostek's", "prolonged QT"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=130,
     blocks=[{"label": "High: hyperparathyroidism, malignancy", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Low: vitamin D lack, CKD, neck surgery, low Mg²⁺", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Bones, stones, groans, moans", "note": "thirst, polyuria; >3.5 is severe", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Tingling, tetany", "note": "Chvostek, Trousseau, long QT", "col": 1, "row": 1, "colour": "a1"}])

B.mk("u06-18", "med-corrected-calcium", "graph", "Correcting calcium for albumin",
     "Measured calcium 2.20 mmol/L: with albumin 40 g/L that is the true value, but with albumin 25 g/L it corrects to 2.50.",
     "A falling straight line of corrected calcium against albumin for a measured calcium of 2.20 mmol/L, using corrected = 2.20 + 0.02 × (40 − albumin). At albumin 40 it is 2.20; at 25 it is 2.50; at 20 it is 2.60.",
     ["Corrected calcium rises as albumin falls.", "At albumin 40 no correction is needed.", "Albumin 25: 2.20 corrects to 2.50."],
     terms=["Corrected calcium", "albumin"],
     range={"x": [15, 50], "y": [1.9, 2.8]}, ticks=[[20, 25, 30, 35, 40, 45, 50], [2.0, 2.2, 2.4, 2.6, 2.8]], grid=[5, 0.1], height=[300, 280],
     axisLabels=["albumin (g/L)", "corrected calcium (mmol/L)"], labelHalo=True,
     curves=[{"expr": "2.2+0.02*(40-x)", "domain": [15, 50], "colour": "a1", "width": 3, "label": "measured 2.20", "labelAt": [31, 2.46]}],
     points=[{"x": 40, "y": 2.2, "label": "2.20", "dy": -12}, {"x": 25, "y": 2.5, "label": "2.50", "dy": -12, "colour": "a4"}],
     marks=[{"x": 25, "to": 2.5}],
     checks=[{"type": "value", "expr": "2.2+0.02*(40-x)", "x": 25, "between": [2.49, 2.51], "name": "albumin 25"}])

# u06-19 Bone
B.mk("u06-19", "med-tscore", "blocks", "Reading a DXA T-score",
     "The T-score compares bone density with a young adult; a fragility fracture matters whatever the score.",
     "Three bands: T-score above −1, normal; between −1 and −2.5, low bone mass (osteopenia); −2.5 or lower, osteoporosis.",
     ["Above −1: normal.", "−1 to −2.5: low bone mass.", "−2.5 or lower: osteoporosis."],
     terms=["DXA T-score of −2.5 or lower", "Osteoporosis", "fragility fracture"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Above −1", "note": "normal", "col": 0, "row": 0, "colour": "good"},
             {"label": "−1 to −2.5", "note": "low bone mass", "col": 1, "row": 0, "colour": "a3"},
             {"label": "−2.5 or lower", "note": "osteoporosis", "col": 2, "row": 0, "colour": "bad"}])

B.mk("u06-19", "med-bone-diseases", "blocks", "Three metabolic bone diseases",
     "Raised ALP points away from simple osteoporosis, where bloods are usually normal.",
     "Three boxes. Osteoporosis: low bone mass and structure, fragility fractures, normal bloods. Osteomalacia: soft bones from vitamin D deficiency, bone pain and weakness, rickets in children. Paget's disease: disordered remodelling, pain, deformity, raised ALP.",
     ["Osteoporosis: fractures, normal bloods.", "Osteomalacia: vitamin D deficiency.", "Paget's: raised ALP."],
     terms=["Osteoporosis", "Osteomalacia", "vitamin D deficiency", "rickets", "Paget's disease of bone", "raised ALP"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Osteoporosis", "note": "low mass; fragility fracture; normal bloods", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Osteomalacia", "note": "vitamin D lack; pain, weakness; rickets in children", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Paget's disease", "note": "disordered remodelling; deformity; raised ALP", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u06-19", "med-frax-path", "process", "From risk to treatment",
     "FRAX decides who needs a scan and who can be treated without one.",
     "A chain: identify risk factors or a fragility fracture; calculate FRAX 10-year fracture probability; DXA where NOGG thresholds suggest it; treat: bisphosphonate first line for many, with calcium and vitamin D; falls prevention.",
     ["Risk factors.", "FRAX.", "DXA if needed.", "Bisphosphonate, calcium and vitamin D."],
     terms=["FRAX", "NOGG", "bisphosphonates", "calcium and vitamin D"],
     kind="chain",
     steps=[{"label": "Risk factors", "note": "or fragility fracture"}, {"label": "FRAX", "note": "10-year probability"},
            {"label": "DXA", "note": "if NOGG suggests"}, {"label": "Treat", "note": "bisphosphonate, Ca + vitamin D"}])

# u06-20 Lipids
B.mk("u06-20", "med-lipid-profile", "blocks", "The lipid profile",
     "Non-HDL is what you track on treatment, and needs no fasting sample.",
     "Five boxes: total cholesterol; HDL ('good'); LDL ('bad'); triglycerides; non-HDL cholesterol = total − HDL, used by NICE to monitor treatment.",
     ["Total, HDL, LDL, triglycerides.", "Non-HDL = total − HDL."],
     terms=["Total cholesterol", "HDL cholesterol", "LDL cholesterol", "triglycerides", "Non-HDL cholesterol"],
     cols=4, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Total", "col": 0, "row": 0, "colour": "a1"}, {"label": "HDL", "note": "'good'", "col": 1, "row": 0, "colour": "good"},
             {"label": "LDL", "note": "'bad'", "col": 2, "row": 0, "colour": "bad"}, {"label": "Triglycerides", "col": 3, "row": 0, "colour": "a3"},
             {"label": "Non-HDL = total − HDL", "note": "NICE monitoring target", "col": 0, "row": 1, "cs": 4, "colour": "a4"}])

B.mk("u06-20", "med-statin-tree", "blocks", "Who is offered a statin? (NICE NG238)",
     "Simplified. Every route still involves shared decision-making.",
     "Three rows. Established CVD, CKD, or type 1 diabetes meeting criteria: offer a statin. No CVD, QRISK3 10% or more: offer a statin after discussion. QRISK3 under 10%: lifestyle advice and reassess. Lifestyle advice is for everyone.",
     ["Established CVD, CKD or eligible type 1: statin.", "QRISK3 10% or more: offer statin.", "Otherwise lifestyle advice."],
     terms=["QRISK3", "10% or more", "statin", "established CVD", "shared decision-making"],
     cols=2, rows=4, cover=True, rowH=70, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "CVD, CKD or eligible type 1", "col": 0, "row": 0, "colour": "a4"}, {"label": "Offer a statin", "col": 1, "row": 0, "colour": "good"},
             {"label": "QRISK3 ≥10%", "col": 0, "row": 1, "colour": "a3"}, {"label": "Offer after shared decision", "col": 1, "row": 1, "colour": "good"},
             {"label": "QRISK3 <10%", "col": 0, "row": 2, "colour": "a1"}, {"label": "Lifestyle advice; reassess", "col": 1, "row": 2, "colour": "muted"},
             {"label": "Everyone: diet, activity, smoking, alcohol, weight", "col": 0, "row": 3, "cs": 2, "colour": "muted"}])

B.mk("u06-20", "med-fh", "radial", "When to suspect familial hypercholesterolaemia",
     "About 1 in 250 people have FH; most are undiagnosed.",
     "FH in the centre with three arms: total cholesterol above 7.5 mmol/L in an adult; family history of premature heart disease; tendon xanthomas.",
     ["Total cholesterol above 7.5.", "Premature heart disease in the family.", "Tendon xanthomas."],
     terms=["Familial hypercholesterolaemia", "1 in 250", "7.5 mmol/L", "premature heart disease", "tendon xanthomas"],
     count=4, centre={"label": "Suspect FH"},
     arms=[{"label": "Cholesterol >7.5", "note": "adult", "dir": 0}, {"label": "Family history", "note": "premature heart disease", "dir": 225},
           {"label": "Tendon xanthomas", "dir": 135}])

# Reuses
R = [("u06-01", "bio-gcse-kidney-steps", "How the kidneys make urine"),
     ("u06-02", "nurs-aki-causes", "Where acute kidney injury starts"),
     ("u06-02", "nurs-triple-whammy", "The 'triple whammy' and the kidneys"),
     ("u06-03", "nurs-kidney-complications", "Four things failing kidneys cause"),
     ("u06-03", "nurs-kidney-failure-options", "Options when the kidneys fail"),
     ("u06-04", "nurs-renal-conditions", "The main kidney and urinary conditions"),
     ("u06-05", "nurs-cauti-pathway", "Why every catheter day adds infection risk"),
     ("u06-06", "med-hyperk-ecg", "ECG changes in hyperkalaemia"),
     ("u06-06", "nurs-sodium-potassium", "Sodium and potassium: low, normal, high"),
     ("u06-07", "nurs-insulin-types", "Types of insulin, by speed of action"),
     ("u06-07", "nurs-four-ts", "The 4Ts of type 1 diabetes"),
     ("u06-08", "bio-diabetes-types-al", "Type I and type II diabetes"),
     ("u06-09", "nurs-dka-hhs", "DKA and HHS compared"),
     ("u06-10", "nurs-hypo-treatment", "Treating hypoglycaemia"),
     ("u06-12", "bio-gcse-master-gland", "The pituitary: the master gland"),
     ("u06-13", "nurs-thyroid-tests", "Reading thyroid function tests"),
     ("u06-13", "med-thyroid-patterns", "Thyroid test patterns"),
     ("u06-14", "nurs-thyroid-compare", "Under- and overactive thyroid"),
     ("u06-14", "nurs-thyroid-medicines", "Thyroid medicines"),
     ("u06-15", "nurs-steroid-safety", "Long-term corticosteroids"),
     ("u06-17", "med-raas", "The renin–angiotensin–aldosterone system"),
     ("u06-20", "bio-cholesterol", "Cholesterol"),
     ("u06-20", "med-cv-risk-factors", "Cardiovascular risk factors")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
