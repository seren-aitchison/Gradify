"""Pharmacy 7, cardiovascular therapeutics."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u07")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def dose_at(k, ka=1.2, ke=0.058, amp=10):
    t = f"(x-{k}+abs(x-{k}))/2"
    return f"{amp}*(exp(-{ke}*{t})-exp(-{ka}*{t}))"


# u07-01
B.mk("u07-01", "pha-bp-targets", "blocks", "Blood pressure targets (NICE NG136)",
     "Home or ambulatory targets are 5 mmHg lower than clinic targets.",
     "A grid of targets. Under 80: clinic below 140/90; home or ambulatory below 135/85. 80 and over: clinic below 150/90; home below 145/85 (adjust for frailty).",
     ["Under 80: 140/90 clinic.", "80+: 150/90 clinic.", "Home: 5 lower."],
     terms=["below 140/90 under 80 years", "below 150/90 at 80 and over", "5 mmHg lower"],
     cols=3, rows=3, cover=True, rowH=56, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"}, {"label": "Clinic", "col": 1, "row": 0, "colour": "muted"}, {"label": "Home / ABPM", "col": 2, "row": 0, "colour": "muted"},
             {"label": "Under 80", "col": 0, "row": 1, "colour": "a1"}, {"label": "< 140/90", "col": 1, "row": 1, "colour": "a1"}, {"label": "< 135/85", "col": 2, "row": 1, "colour": "a1"},
             {"label": "80 and over", "col": 0, "row": 2, "colour": "a3"}, {"label": "< 150/90", "col": 1, "row": 2, "colour": "a3"}, {"label": "< 145/85", "col": 2, "row": 2, "colour": "a3"}])

B.mk("u07-01", "pha-bp-lifestyle", "radial", "Lifestyle for everyone with raised blood pressure",
     "Community pharmacies in England offer BP case finding and ABPM.",
     "Lower blood pressure in the centre with six changes: less salt; weight loss; regular exercise; less alcohol; stop smoking; healthy diet.",
     ["Salt.", "Weight.", "Exercise.", "Alcohol.", "Smoking.", "Diet."],
     terms=["less salt", "weight loss", "regular exercise", "less alcohol", "stopping smoking"],
     count=7, inward=True, centre={"label": "BP ↓"},
     arms=spread([{"label": "Less salt"}, {"label": "Lose weight"}, {"label": "Exercise"}, {"label": "Less alcohol"}, {"label": "Stop smoking"}, {"label": "Healthy diet"}]))

# u07-02
B.mk("u07-02", "pha-antihtn-adrs", "blocks", "Antihypertensive class effects",
     "Check renal function and potassium before an ACE inhibitor and after dose changes.",
     "Four classes. ACE inhibitor: dry cough, hyperkalaemia, AKI, angioedema; avoid in pregnancy. ARB: as ACE inhibitor but without the cough. CCB: ankle swelling, flushing, headache; verapamil and diltiazem slow the heart. Thiazide-like diuretic: low sodium and potassium, gout, raised glucose.",
     ["ACEi: cough, K⁺.", "ARB: no cough.", "CCB: ankles.", "Thiazide: Na⁺, K⁺, gout."],
     terms=["ACE inhibitors", "ARBs", "CCBs", "Thiazide-like diuretics", "angioedema"],
     cols=2, rows=4, cover=True, rowH=54, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "ACE inhibitor", "col": 0, "row": 0, "colour": "a1"}, {"label": "Cough, K⁺ ↑, AKI, angioedema", "col": 1, "row": 0, "colour": "a1"},
             {"label": "ARB", "col": 0, "row": 1, "colour": "a5"}, {"label": "As ACEi, no cough", "col": 1, "row": 1, "colour": "a5"},
             {"label": "CCB", "col": 0, "row": 2, "colour": "a3"}, {"label": "Ankle swelling, flushing", "col": 1, "row": 2, "colour": "a3"},
             {"label": "Thiazide-like", "col": 0, "row": 3, "colour": "a4"}, {"label": "Na⁺ ↓, K⁺ ↓, gout, glucose ↑", "col": 1, "row": 3, "colour": "a4"}])

B.mk("u07-02", "pha-step4", "decision-tree", "Step 4: resistant hypertension",
     "First confirm adherence and true resistant hypertension.",
     "Is the person taking all three drugs as prescribed? If no, address adherence. If yes, is potassium 4.5 mmol/L or less? If yes, consider spironolactone. If no, consider an alpha- or beta-blocker, with specialist advice.",
     ["Adherence?", "K⁺ ≤ 4.5: spironolactone.", "Else alpha- or beta-blocker."],
     terms=["Step 4", "spironolactone", "potassium 4.5 mmol/L or less", "resistant hypertension"],
     start="a", nodes={"a": {"q": "Taking all three as prescribed?", "yes": "b", "no": "adh"},
                       "b": {"q": "Potassium ≤ 4.5 mmol/L?", "yes": "sp", "no": "ab"},
                       "adh": {"outcome": "Address adherence first", "tone": "warn"},
                       "sp": {"outcome": "Consider spironolactone", "tone": "good"},
                       "ab": {"outcome": "Alpha- or beta-blocker", "tone": "neutral"}})

# u07-03
B.mk("u07-03", "pha-statin-monitoring", "process", "Statin monitoring",
     "Check creatine kinase only if muscle symptoms are severe or unexplained.",
     "A chain: before starting, liver function; at 3 months, lipids and liver function; at 12 months, liver function; then annual review of lipids and adherence. Secondary prevention target: LDL 2.0 mmol/L or less, or non-HDL 2.6 or less.",
     ["Baseline LFTs.", "3 months.", "12 months.", "Annual."],
     terms=["Check liver function before starting, then at 3 and 12 months", "2.0 mmol/L", "creatine kinase"],
     kind="chain", end="target LDL ≤ 2.0 or non-HDL ≤ 2.6",
     steps=[{"label": "Baseline", "note": "LFTs, lipids"}, {"label": "3 months", "note": "lipids, LFTs"}, {"label": "12 months", "note": "LFTs"}, {"label": "Annually"}])

B.mk("u07-03", "pha-statin-escalate", "process", "When the lipid target isn't met",
     "Simvastatin with strong CYP3A4 inhibitors is contraindicated.",
     "A chain: check adherence; increase the statin dose if possible; add ezetimibe; then inclisiran or a PCSK9 inhibitor under NICE technology appraisals.",
     ["Adherence.", "Increase statin.", "Add ezetimibe.", "Inclisiran, PCSK9."],
     terms=["check adherence", "ezetimibe", "inclisiran", "PCSK9 inhibitors"],
     kind="chain",
     steps=[{"label": "Adherence?"}, {"label": "Up-titrate statin"}, {"label": "+ ezetimibe"}, {"label": "Inclisiran / PCSK9i", "note": "NICE TA"}])

# u07-04
B.mk("u07-04", "pha-qrisk-icons", "blocks", "Explaining absolute benefit",
     "Illustrative numbers from the lesson: 100 people like you over 10 years.",
     "Of 100 people like you, about 12 will have a heart attack or stroke in 10 years without a statin; with a statin about 8 or 9. So about 3 or 4 in 100 are spared; the rest are unaffected either way.",
     ["Without: 12 in 100.", "With: 8–9 in 100.", "3–4 spared."],
     terms=["Of 100 people like you", "about 12", "about 8 or 9"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "No statin", "note": "≈ 12 in 100 have an event", "col": 0, "row": 0, "colour": "a2"},
             {"label": "With statin", "note": "≈ 8–9 in 100", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Spared", "note": "≈ 3–4 in 100", "col": 2, "row": 0, "colour": "good"}])

B.mk("u07-04", "pha-qrisk-not-for", "blocks", "Don't use QRISK3 for these",
     "These people are managed directly; QRISK3 may also underestimate risk in HIV or on antipsychotics.",
     "Four groups: established cardiovascular disease; type 1 diabetes; eGFR below 60 or albuminuria; familial hypercholesterolaemia.",
     ["Established CVD.", "Type 1 diabetes.", "CKD.", "Familial hypercholesterolaemia."],
     terms=["already have cardiovascular disease", "type 1 diabetes", "eGFR below 60", "familial hypercholesterolaemia"],
     cols=2, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Established CVD", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Type 1 diabetes", "col": 1, "row": 0, "colour": "a3"},
             {"label": "eGFR < 60 or albuminuria", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Familial hypercholesterolaemia", "col": 1, "row": 1, "colour": "a5"}])

# u07-05
B.mk("u07-05", "pha-gtn-counsel", "process", "Using a GTN spray",
     "Never with PDE5 inhibitors such as sildenafil: severe hypotension.",
     "A chain: sit down; spray under the tongue; wait 5 minutes; if pain persists, a second dose; if still not relieved 5 minutes later, call 999.",
     ["Sit down.", "Spray.", "5 min.", "Second dose.", "5 min: 999."],
     terms=["Sit down before using it", "after 5 minutes", "call 999", "PDE5 inhibitors"],
     kind="chain", end="still pain after 2nd dose + 5 min: call 999",
     steps=[{"label": "Sit down"}, {"label": "Spray under tongue"}, {"label": "Wait 5 min"}, {"label": "Second dose"}, {"label": "Another 5 min"}])

B.mk("u07-05", "pha-angina-combos", "blocks", "Combining anti-anginals safely",
     "Allow a nitrate-free period with long-acting nitrates.",
     "Two combinations. Safe: a beta-blocker with a dihydropyridine CCB (amlodipine). Avoid: a beta-blocker with verapamil, because of heart block risk. Add-ons if needed: long-acting nitrate, ivabradine, nicorandil, ranolazine.",
     ["β-blocker + amlodipine: OK.", "β-blocker + verapamil: avoid.", "Add-ons."],
     terms=["dihydropyridine CCB", "not verapamil, because of heart block risk", "ivabradine", "nicorandil"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "β-blocker + dihydropyridine", "note": "e.g. amlodipine: OK", "col": 0, "row": 0, "colour": "good"},
             {"label": "β-blocker + verapamil", "note": "heart block: avoid", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Add-ons: long-acting nitrate, ivabradine, nicorandil, ranolazine", "col": 0, "row": 1, "cs": 2, "colour": "muted"}])

# u07-06
B.mk("u07-06", "pha-dapt-timeline", "process", "Antiplatelets after ACS",
     "With clopidogrel, use lansoprazole or pantoprazole rather than omeprazole.",
     "A chain: ACS; dual antiplatelet therapy (aspirin plus ticagrelor or prasugrel, or clopidogrel if bleeding risk is high) for up to 12 months; then aspirin alone lifelong. Consider a PPI throughout.",
     ["ACS.", "DAPT 12 months.", "Aspirin lifelong."],
     terms=["DAPT", "12 months", "aspirin alone lifelong", "ticagrelor or prasugrel"],
     kind="chain", end="consider a PPI",
     steps=[{"label": "ACS"}, {"label": "DAPT", "note": "≤ 12 months"}, {"label": "Aspirin", "note": "lifelong"}])

B.mk("u07-06", "pha-stemi-nstemi", "blocks", "STEMI or NSTEMI",
     "Oxygen only if saturations are low.",
     "Two columns. STEMI: primary PCI, or thrombolysis if PCI can't be done in time. NSTEMI and unstable angina: risk assessment (GRACE score), antithrombotics, and angiography depending on risk.",
     ["STEMI: primary PCI.", "NSTEMI: GRACE, then angiography."],
     terms=["STEMI", "primary percutaneous coronary intervention", "thrombolysis", "GRACE score"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "STEMI", "col": 0, "row": 0, "colour": "bad"},
             {"label": "NSTEMI / unstable angina", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Primary PCI (or thrombolysis)", "col": 0, "row": 1, "colour": "bad"},
             {"label": "GRACE risk → angiography", "col": 1, "row": 1, "colour": "a2"}])

# u07-07
B.mk("u07-07", "pha-post-mi-why", "blocks", "Why each medicine after a heart attack",
     "Several are for prevention, not symptoms: explain why each matters.",
     "Five medicines and their purpose. Antiplatelets: prevent another clot. ACE inhibitor: protects the heart and remodelling. Beta-blocker: especially with reduced ejection fraction. High-intensity statin: slows atheroma. MRA or SGLT2 inhibitor: where heart failure or diabetes.",
     ["Antiplatelets.", "ACEi.", "β-blocker.", "Statin.", "MRA, SGLT2i."],
     terms=["Antiplatelets", "ACE inhibitor", "Beta-blocker", "High-intensity statin", "eplerenone"],
     cols=2, rows=5, cover=True, rowH=50, narrowGrid=True, narrowRowH=62,
     blocks=[{"label": "Antiplatelets", "col": 0, "row": 0, "colour": "a1"}, {"label": "Stop another clot", "col": 1, "row": 0, "colour": "a1"},
             {"label": "ACE inhibitor", "col": 0, "row": 1, "colour": "a3"}, {"label": "Protect the heart (titrate)", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Beta-blocker", "col": 0, "row": 2, "colour": "a4"}, {"label": "Especially low EF", "col": 1, "row": 2, "colour": "a4"},
             {"label": "High-intensity statin", "col": 0, "row": 3, "colour": "a5"}, {"label": "Slow atheroma", "col": 1, "row": 3, "colour": "a5"},
             {"label": "MRA, SGLT2 inhibitor", "col": 0, "row": 4, "colour": "a2"}, {"label": "If HF or diabetes", "col": 1, "row": 4, "colour": "a2"}])

B.mk("u07-07", "pha-post-mi-support", "radial", "Supporting someone after a heart attack",
     "The New Medicine Service supports people starting new medicines.",
     "Recovery in the centre with six areas: cardiac rehabilitation; stopping smoking; diet, exercise and weight; driving (DVLA rules); return to work; sexual activity (no PDE5 inhibitors with nitrates).",
     ["Cardiac rehab.", "Smoking.", "Lifestyle.", "Driving.", "Work.", "Sex."],
     terms=["Cardiac rehabilitation", "stopping smoking", "driving (DVLA rules)", "return to work", "New Medicine Service"],
     count=7, centre={"label": "After MI"},
     arms=spread([{"label": "Cardiac rehab"}, {"label": "Stop smoking"}, {"label": "Diet, exercise"}, {"label": "Driving", "note": "DVLA"}, {"label": "Return to work"}, {"label": "Sex", "note": "no PDE5i + nitrate"}]))

# u07-08
B.mk("u07-08", "pha-hf-titration", "process", "Building HFrEF treatment",
     "Loop diuretics relieve congestion but don't improve survival.",
     "A chain: ACE inhibitor (or ARB) plus a heart-failure beta-blocker (bisoprolol, carvedilol, nebivolol), started low and titrated slowly; add an MRA; add an SGLT2 inhibitor (dapagliflozin, empagliflozin); sacubitril-valsartan may replace the ACE inhibitor under specialist advice.",
     ["ACEi + β-blocker.", "+ MRA.", "+ SGLT2i.", "Sacubitril-valsartan."],
     terms=["bisoprolol, carvedilol or nebivolol", "MRA", "SGLT2 inhibitor", "Sacubitril-valsartan", "Loop diuretics"],
     kind="chain", end="loop diuretic for congestion",
     steps=[{"label": "ACEi + β-blocker", "note": "start low"}, {"label": "+ MRA"}, {"label": "+ SGLT2i"}, {"label": "Sacubitril-valsartan?", "note": "specialist"}])

B.mk("u07-08", "pha-hf-avoid", "blocks", "Heart failure: drugs to avoid and self-care",
     "Monitor potassium and renal function with ACEi, ARB and MRA together.",
     "Avoid or use with caution: NSAIDs; verapamil and diltiazem; pioglitazone; some antiarrhythmics. Self-care: daily weights (about 2 kg in 3 days needs review); fluid advice; recognise worsening.",
     ["NSAIDs.", "Verapamil, diltiazem.", "Pioglitazone.", "Daily weights: 2 kg in 3 days."],
     terms=["NSAIDs", "verapamil and diltiazem", "pioglitazone", "about 2 kg in 3 days"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "NSAIDs", "note": "fluid retention", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Verapamil, diltiazem", "note": "negative inotropes", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Pioglitazone", "note": "fluid retention", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Daily weights", "note": "+2 kg in 3 days: review", "col": 1, "row": 1, "colour": "a1"}])

# u07-09
B.mk("u07-09", "pha-af-rate-drugs", "blocks", "Rate control in AF",
     "Never combine a beta-blocker with diltiazem or verapamil.",
     "Three options. Beta-blocker: first choice for most. Rate-limiting CCB (diltiazem or verapamil): alternative, not with a beta-blocker. Digoxin: sedentary people or as an add-on.",
     ["β-blocker.", "Diltiazem, verapamil.", "Digoxin."],
     terms=["Rate control", "beta-blocker", "rate-limiting CCB", "digoxin for sedentary people"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Beta-blocker", "note": "first for most", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Diltiazem, verapamil", "note": "not with a β-blocker", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Digoxin", "note": "sedentary; add-on", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u07-09", "pha-af-anticoag-tree", "decision-tree", "Anticoagulation in AF",
     "Bleeding risk (ORBIT) is addressed, not used to withhold. Aspirin isn't recommended.",
     "CHA₂DS₂-VASc 2 or more? If yes, offer an anticoagulant. Mechanical valve or moderate to severe mitral stenosis? If yes, warfarin; if no, a DOAC. If the score is under 2: a man with a score of 1? Consider anticoagulation; otherwise none.",
     ["Score ≥ 2: anticoagulate.", "Valve or MS: warfarin.", "Else DOAC."],
     terms=["CHA₂DS₂-VASc", "score of 2 or more", "mechanical heart valves", "ORBIT", "Aspirin isn't recommended"],
     start="a", nodes={"a": {"q": "CHA₂DS₂-VASc ≥ 2?", "yes": "b", "no": "m"},
                       "b": {"q": "Mechanical valve or mitral stenosis?", "yes": "w", "no": "d"},
                       "m": {"outcome": "Men scoring 1: consider", "tone": "neutral"},
                       "w": {"outcome": "Warfarin", "tone": "warn"},
                       "d": {"outcome": "DOAC", "tone": "good"}})

# u07-10
B.mk("u07-10", "pha-vaughan-williams", "blocks", "Antiarrhythmic classes",
     "Flecainide increases mortality after a heart attack.",
     "Four classes plus others. I (sodium channel): flecainide, no structural heart disease. II (beta-blockers). III (potassium channel): amiodarone, sotalol (QT). IV (rate-limiting CCBs): verapamil, diltiazem. Others: digoxin; adenosine for SVT.",
     ["I: flecainide.", "II: β-blockers.", "III: amiodarone.", "IV: verapamil.", "Others."],
     terms=["Class I", "Class II", "Class III", "Class IV", "adenosine"],
     cols=5, rows=2, cover=True, rowH=90,
     blocks=[{"label": "I", "note": "Na⁺: flecainide", "col": 0, "row": 0, "colour": "a1"},
             {"label": "II", "note": "β-blockers", "col": 1, "row": 0, "colour": "a3"},
             {"label": "III", "note": "K⁺: amiodarone, sotalol", "col": 2, "row": 0, "colour": "a4"},
             {"label": "IV", "note": "verapamil, diltiazem", "col": 3, "row": 0, "colour": "a5"},
             {"label": "Others", "note": "digoxin, adenosine", "col": 4, "row": 0, "colour": "muted"},
             {"label": "Flecainide: only without structural heart disease · sotalol prolongs QT", "col": 0, "row": 1, "cs": 5, "colour": "a2"}])

B.mk("u07-10", "pha-amiodarone-adrs", "radial", "Amiodarone: effects and monitoring",
     "Thyroid and liver tests at baseline and every 6 months; chest X-ray at baseline.",
     "Amiodarone in the centre with seven adverse effects: thyroid (hypo or hyper); lung fibrosis; liver injury; photosensitivity; corneal deposits; peripheral neuropathy; QT prolongation. Interactions: warfarin, digoxin, simvastatin; persist for months.",
     ["Thyroid.", "Lungs.", "Liver.", "Skin.", "Eyes.", "Nerves.", "QT."],
     terms=["thyroid dysfunction", "lung fibrosis", "photosensitivity", "corneal deposits", "every 6 months"],
     count=8, inward=False, centre={"label": "Amiodarone", "note": "very long t½"},
     arms=spread([{"label": "Thyroid", "note": "TFT 6-monthly"}, {"label": "Lung fibrosis", "note": "CXR"}, {"label": "Liver", "note": "LFT 6-monthly"},
                  {"label": "Photosensitivity"}, {"label": "Corneal deposits"}, {"label": "Neuropathy"}, {"label": "QT ↑"}]))

# u07-11
B.mk("u07-11", "pha-vte-duration", "blocks", "How long to treat VTE",
     "DOACs (apixaban, rivaroxaban) are first line for most, including many with cancer.",
     "Two durations. Provoked VTE with the cause gone: at least 3 months. Unprovoked VTE or ongoing risk: longer, after assessing bleeding risk.",
     ["Provoked: 3 months.", "Unprovoked: longer."],
     terms=["at least 3 months", "unprovoked VTE", "apixaban or rivaroxaban"],
     cols=2, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Provoked", "note": "≥ 3 months", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Unprovoked / ongoing risk", "note": "longer, weighing bleeding", "col": 1, "row": 0, "colour": "a2"}])

B.mk("u07-11", "pha-vte-prophylaxis", "process", "VTE prevention in hospital",
     "Counsel about leg swelling, chest pain or breathlessness: urgent assessment.",
     "A chain: assess everyone admitted for VTE and bleeding risk; choose LMWH (renally adjusted) or mechanical methods; encourage mobility and hydration; continue after some surgery such as hip and knee replacement.",
     ["Assess.", "LMWH or mechanical.", "Mobilise.", "Extended after surgery."],
     terms=["Assess everyone admitted", "LMWH (renally adjusted)", "mechanical methods", "hip and knee replacement"],
     kind="chain",
     steps=[{"label": "Assess risk", "note": "VTE and bleeding"}, {"label": "LMWH or mechanical"}, {"label": "Mobility, fluids"}, {"label": "Extend after", "note": "hip, knee surgery"}])

# u07-12
B.mk("u07-12", "pha-anticoag-reversal", "blocks", "Anticoagulants: monitoring and reversal",
     "Carry an alert card; avoid NSAIDs.",
     "Four drugs. Warfarin: INR; vitamin K plus prothrombin complex concentrate for major bleeding. DOACs: no routine INR; renal function; idarucizumab for dabigatran, andexanet alfa in specific cases. LMWH: renally adjusted. Unfractionated heparin: APTT; protamine.",
     ["Warfarin: INR; vitamin K.", "Dabigatran: idarucizumab.", "LMWH: renal.", "UFH: APTT; protamine."],
     terms=["INR", "vitamin K", "idarucizumab", "andexanet alfa", "protamine", "APTT"],
     cols=3, rows=5, cover=True, rowH=50, narrowGrid=True, narrowRowH=62,
     blocks=[{"label": "Drug", "col": 0, "row": 0, "colour": "muted"}, {"label": "Monitor", "col": 1, "row": 0, "colour": "muted"}, {"label": "Reverse", "col": 2, "row": 0, "colour": "muted"},
             {"label": "Warfarin", "col": 0, "row": 1, "colour": "a1"}, {"label": "INR", "col": 1, "row": 1, "colour": "a1"}, {"label": "Vitamin K ± PCC", "col": 2, "row": 1, "colour": "a1"},
             {"label": "DOACs", "col": 0, "row": 2, "colour": "a3"}, {"label": "Renal function", "col": 1, "row": 2, "colour": "a3"}, {"label": "Idarucizumab; andexanet", "col": 2, "row": 2, "colour": "a3"},
             {"label": "LMWH", "col": 0, "row": 3, "colour": "a4"}, {"label": "Renal dose", "col": 1, "row": 3, "colour": "a4"}, {"label": "(specialist)", "col": 2, "row": 3, "colour": "a4"},
             {"label": "Unfractionated heparin", "col": 0, "row": 4, "colour": "a5"}, {"label": "APTT", "col": 1, "row": 4, "colour": "a5"}, {"label": "Protamine", "col": 2, "row": 4, "colour": "a5"}])

B.mk("u07-12", "pha-bleed-signs", "radial", "Bleeding signs to report",
     "Anticoagulants are high-risk medicines.",
     "Bleeding on an anticoagulant in the centre with five signs: blood in urine; black stools; vomiting blood; severe headache; prolonged bleeding.",
     ["Blood in urine.", "Black stools.", "Vomiting blood.", "Severe headache.", "Prolonged bleeding."],
     terms=["blood in urine", "black stools", "vomiting blood", "severe headache", "prolonged bleeding"],
     count=6, inward=True, centre={"label": "Report now"},
     arms=spread([{"label": "Blood in urine"}, {"label": "Black stools"}, {"label": "Vomiting blood"}, {"label": "Severe headache"}, {"label": "Won't stop bleeding"}]))

# u07-13
B.mk("u07-13", "pha-warfarin-colours", "blocks", "Warfarin tablet colours",
     "Check the person understands their dose in milligrams, not tablet counts alone.",
     "Four strengths and colours: 0.5 mg white; 1 mg brown; 3 mg blue; 5 mg pink.",
     ["0.5 mg white.", "1 mg brown.", "3 mg blue.", "5 mg pink."],
     terms=["0.5 mg white", "1 mg brown", "3 mg blue", "5 mg pink"],
     cols=4, rows=1, cover=True, rowH=110,
     blocks=[{"label": "0.5 mg", "note": "white", "col": 0, "row": 0, "colour": "muted"},
             {"label": "1 mg", "note": "brown", "col": 1, "row": 0, "colour": "a3"},
             {"label": "3 mg", "note": "blue", "col": 2, "row": 0, "colour": "a1"},
             {"label": "5 mg", "note": "pink", "col": 3, "row": 0, "colour": "a2"}])

B.mk("u07-13", "pha-inr-up-down", "blocks", "What moves the INR",
     "Keep vitamin K intake consistent: don't cut out green vegetables.",
     "Raise the INR: many antibiotics, azole antifungals, amiodarone, some SSRIs, alcohol binges, illness, large amounts of cranberry or grapefruit juice. Lower the INR: enzyme inducers (rifampicin, carbamazepine, St John's wort), big increases in vitamin K.",
     ["Up: antibiotics, azoles, amiodarone.", "Down: inducers, vitamin K."],
     terms=["Raise the INR", "Lower the INR", "azole antifungals", "St John's wort", "vitamin K intake"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=120,
     blocks=[{"label": "INR ↑ (bleeding)", "col": 0, "row": 0, "colour": "bad"},
             {"label": "INR ↓ (clotting)", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Antibiotics, azoles, amiodarone, SSRIs, binge alcohol, illness", "col": 0, "row": 1, "colour": "bad"},
             {"label": "Rifampicin, carbamazepine, St John's wort, more vitamin K", "col": 1, "row": 1, "colour": "a1"}])

# u07-14
B.mk("u07-14", "pha-doac-missed", "graph", "Why missed DOAC doses matter",
     "Illustrative: a twice-daily DOAC with a half-life of about 12 hours, and one missed dose at 36 hours.",
     "Drug level against hours. Doses every 12 hours keep the level cycling. When the 36-hour dose is missed, the level keeps falling until the 48-hour dose, dropping well below the usual trough: protection is lost quickly.",
     ["Short half-life.", "Missed dose: level falls.", "Adherence crucial."],
     terms=["Short half-lives make adherence crucial", "missed doses"],
     labelHalo=True, range={"x": [0, 72], "y": [0, 20]}, ticks=[[12, 24, 36, 48, 60, 72], [5, 10, 15, 20]], grid=[12, 5], height=[300, 280], xLabelBelow=True,
     axisLabels=["hours", "DOAC level"],
     curves=[{"expr": "+".join(dose_at(k) for k in (0, 12, 24, 48, 60)), "domain": [0, 72], "colour": "a1", "width": 3}],
     points=[{"x": 47.9, "y": 4.4, "label": "missed 36 h dose", "anchor": "end", "dx": -8, "dy": 16, "colour": "bad"}],
     marks=[{"x": 36, "to": 20}],
     checks=[{"type": "value", "expr": "+".join(dose_at(k) for k in (0, 12, 24, 48, 60)), "x": 47.9, "between": [3, 6], "name": "trough after miss"}])

B.mk("u07-14", "pha-doac-unsuitable", "blocks", "When a DOAC isn't suitable",
     "Check CrCl (Cockcroft–Gault) against each drug's SPC thresholds.",
     "Five situations: mechanical heart valves or moderate to severe mitral stenosis; antiphospholipid syndrome, especially triple-positive; severe renal impairment below SPC thresholds; strong CYP3A4 and P-gp inhibitors or inducers (some antifungals, HIV drugs, rifampicin, carbamazepine); pregnancy and breastfeeding.",
     ["Valves, mitral stenosis.", "Antiphospholipid.", "Severe renal.", "Interactions.", "Pregnancy."],
     terms=["Mechanical heart valves", "Antiphospholipid syndrome", "Severe renal impairment", "P-glycoprotein", "pregnancy and breastfeeding"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Mechanical valve", "note": "or mitral stenosis", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Antiphospholipid", "note": "triple-positive", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Severe renal", "note": "below SPC CrCl", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Interactions", "note": "CYP3A4 + P-gp", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Pregnancy", "note": "and breastfeeding", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Rivaroxaban", "note": "treatment doses with food", "col": 2, "row": 1, "colour": "muted"}])

# u07-15
B.mk("u07-15", "pha-antiplatelet-table", "blocks", "Antiplatelets compared",
     "Aspirin isn't recommended for primary prevention in most people.",
     "Four drugs. Aspirin: irreversible COX-1 inhibition, less thromboxane. Clopidogrel: prodrug (CYP2C19); first choice after stroke and in PAD. Ticagrelor: reversible P2Y12 inhibitor, twice daily, breathlessness; ACS. Prasugrel: ACS with PCI in selected people.",
     ["Aspirin: COX-1.", "Clopidogrel: prodrug.", "Ticagrelor: reversible.", "Prasugrel: PCI."],
     terms=["irreversibly inhibits platelet COX-1", "CYP2C19", "Ticagrelor", "Prasugrel", "breathlessness"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Aspirin", "note": "COX-1, irreversible", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Clopidogrel", "note": "prodrug (2C19): stroke, PAD", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Ticagrelor", "note": "reversible P2Y12; dyspnoea", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Prasugrel", "note": "ACS with PCI", "col": 1, "row": 1, "colour": "a5"}])

B.mk("u07-15", "pha-gi-protection", "decision-tree", "Gastroprotection with antiplatelets",
     "Use lansoprazole or pantoprazole rather than omeprazole or esomeprazole with clopidogrel.",
     "Higher GI bleeding risk (older age, previous ulcer, combined antithrombotics, steroids, NSAIDs)? If no, no PPI routinely. If yes, is the person on clopidogrel? If yes, lansoprazole or pantoprazole; if no, any suitable PPI.",
     ["Risk factors?", "Clopidogrel: lansoprazole or pantoprazole."],
     terms=["gastroprotection", "lansoprazole or pantoprazole", "previous ulcer", "combined antithrombotics"],
     start="a", nodes={"a": {"q": "Higher GI bleeding risk?", "yes": "b", "no": "n"},
                       "b": {"q": "On clopidogrel?", "yes": "l", "no": "any"},
                       "n": {"outcome": "No routine PPI", "tone": "neutral"},
                       "l": {"outcome": "Lansoprazole or pantoprazole", "tone": "good"},
                       "any": {"outcome": "Any suitable PPI", "tone": "good"}})

# u07-16
B.mk("u07-16", "pha-stroke-prevention", "blocks", "Secondary prevention after stroke",
     "Pharmacists help with swallowing difficulties and new-medicine adherence.",
     "Four parts. Antiplatelet: clopidogrel long term (aspirin plus MR dipyridamole if not tolerated). AF-related stroke: anticoagulation, timing set by the stroke team. High-intensity statin. Blood pressure and lifestyle; DVLA driving rules.",
     ["Clopidogrel.", "Anticoagulate if AF.", "Statin.", "BP, lifestyle."],
     terms=["Clopidogrel long term", "modified-release dipyridamole", "Anticoagulation for AF-related stroke", "High-intensity statin"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Clopidogrel", "note": "or aspirin + MR dipyridamole", "col": 0, "row": 0, "colour": "a1"},
             {"label": "AF: anticoagulant", "note": "stroke team times it", "col": 1, "row": 0, "colour": "a3"},
             {"label": "High-intensity statin", "col": 0, "row": 1, "colour": "a4"},
             {"label": "BP, lifestyle, DVLA", "col": 1, "row": 1, "colour": "a5"}])

# u07-17
B.mk("u07-17", "pha-pad-management", "blocks", "Managing peripheral arterial disease",
     "Beta-blockers aren't contraindicated in PAD.",
     "Five parts: stop smoking (the most important step); clopidogrel; high-intensity statin; blood pressure and diabetes control; supervised exercise for claudication. Naftidrofuryl if exercise hasn't helped and revascularisation isn't wanted; review at 3 to 6 months.",
     ["Stop smoking.", "Clopidogrel.", "Statin.", "BP, diabetes.", "Exercise."],
     terms=["stop smoking (the most important step)", "clopidogrel (antiplatelet of choice)", "Supervised exercise", "Naftidrofuryl"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Stop smoking", "note": "most important", "col": 0, "row": 0, "colour": "good"},
             {"label": "Clopidogrel", "col": 1, "row": 0, "colour": "a1"},
             {"label": "High-intensity statin", "col": 2, "row": 0, "colour": "a3"},
             {"label": "BP, diabetes", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Supervised exercise", "col": 1, "row": 1, "colour": "a5"},
             {"label": "Naftidrofuryl?", "note": "review 3–6 months", "col": 2, "row": 1, "colour": "muted"}])

B.mk("u07-17", "pha-pad-red-flags", "radial", "PAD red flags",
     "An acutely ischaemic limb is an emergency.",
     "Urgent vascular referral in the centre with four signs: rest pain; ulcers; gangrene; a cold, pale, painful leg.",
     ["Rest pain.", "Ulcers.", "Gangrene.", "Cold, pale leg."],
     terms=["Rest pain", "ulcers", "gangrene", "cold, pale, painful leg"],
     count=5, inward=True, centre={"label": "Urgent vascular"},
     arms=spread([{"label": "Rest pain"}, {"label": "Ulcers"}, {"label": "Gangrene"}, {"label": "Cold, pale, painful"}], 45))

# u07-18
B.mk("u07-18", "pha-cv-adr-table", "blocks", "Cardiovascular ADRs and their culprits",
     "Report serious suspected reactions through the Yellow Card scheme.",
     "Five reactions. Bradycardia and heart block: beta-blocker with verapamil or diltiazem, digoxin, donepezil. QT prolongation: some antipsychotics, macrolides, quinolones, citalopram, methadone, amiodarone. Hyperkalaemia: ACE inhibitors, ARBs, MRAs, trimethoprim. Fluid retention: NSAIDs, pioglitazone. Postural hypotension: alpha-blockers, nitrates, diuretics.",
     ["Bradycardia.", "QT.", "Hyperkalaemia.", "Fluid retention.", "Postural hypotension."],
     terms=["Bradycardia and heart block", "QT prolongation", "Hyperkalaemia", "Fluid retention", "Postural hypotension"],
     cols=2, rows=5, cover=True, rowH=56, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "Bradycardia, block", "col": 0, "row": 0, "colour": "a1"}, {"label": "β-blocker + verapamil; digoxin; donepezil", "col": 1, "row": 0, "colour": "a1"},
             {"label": "QT prolongation", "col": 0, "row": 1, "colour": "bad"}, {"label": "Macrolides, citalopram, methadone, amiodarone", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Hyperkalaemia", "col": 0, "row": 2, "colour": "a2"}, {"label": "ACEi, ARB, MRA, trimethoprim", "col": 1, "row": 2, "colour": "a2"},
             {"label": "Fluid retention", "col": 0, "row": 3, "colour": "a3"}, {"label": "NSAIDs, pioglitazone", "col": 1, "row": 3, "colour": "a3"},
             {"label": "Postural hypotension", "col": 0, "row": 4, "colour": "a4"}, {"label": "Alpha-blockers, nitrates, diuretics", "col": 1, "row": 4, "colour": "a4"}])

B.mk("u07-18", "pha-qt-risk-stack", "process", "How QT risk stacks up",
     "Check combinations in the BNF, and ECGs and electrolytes where advised.",
     "A chain: one QT-prolonging drug; add a second (for example a macrolide with citalopram); low potassium or magnesium; risk of torsades de pointes.",
     ["One drug.", "Second drug.", "Low K⁺ or Mg²⁺.", "Torsades risk."],
     terms=["QT prolongation", "low potassium or magnesium", "macrolides", "citalopram"],
     kind="chain", end="check ECG and electrolytes",
     steps=[{"label": "QT drug"}, {"label": "+ second QT drug"}, {"label": "+ low K⁺ or Mg²⁺"}, {"label": "Arrhythmia risk"}])

R = [("u07-01", "med-htn-stages", "Diagnosing hypertension"),
     ("u07-02", "med-htn-steps", "Stepwise treatment"),
     ("u07-03", "med-statin-tree", "Who is offered a statin"),
     ("u07-03", "med-lipid-profile", "The lipid profile"),
     ("u07-04", "med-cv-risk-factors", "CV risk factors"),
     ("u07-05", "med-angina-plan", "Managing stable angina"),
     ("u07-06", "med-acs-management", "Managing ACS"),
     ("u07-07", "med-post-mi", "Secondary prevention after MI"),
     ("u07-08", "med-four-pillars", "Four pillars of HFrEF"),
     ("u07-09", "med-cha2ds2vasc", "CHA₂DS₂-VASc"),
     ("u07-09", "med-rate-rhythm", "Rate or rhythm"),
     ("u07-11", "med-vte-pathways", "Wells pathways"),
     ("u07-11", "med-vte-treatment", "Treating VTE"),
     ("u07-12", "med-anticoag-bleed", "Major bleeding on an anticoagulant"),
     ("u07-13", "med-inr-range", "Reading an INR"),
     ("u07-14", "med-doac-warfarin", "DOAC or warfarin?"),
     ("u07-16", "med-stroke-clock", "The acute stroke pathway"),
     ("u07-16", "med-tia-plan", "After a TIA"),
     ("u07-17", "med-abpi", "Reading an ABPI"),
     ("u07-18", "nurs-orthostatic-bp", "Lying and standing BP")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
