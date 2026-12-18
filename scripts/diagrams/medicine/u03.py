"""Medicine school 3, cardiovascular medicine."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("medicine", "u03")

B.mk("u03-01", "med-cardiac-cycle-phases", "process", "The four phases of the cardiac cycle",
     "S1 is the AV valves closing at the start of systole; S2 is the semilunar valves closing at its end.",
     "A cycle of four phases: ventricular filling (AV valves open, mostly passive, atrial contraction at the end); isovolumetric contraction (mitral and tricuspid close, S1); ejection (semilunar valves open); isovolumetric relaxation (aortic and pulmonary valves close, S2), back to filling.",
     ["Ventricular filling.", "Isovolumetric contraction: S1.", "Ejection.", "Isovolumetric relaxation: S2."],
     terms=["Ventricular filling", "Isovolumetric contraction", "S1", "Ejection", "Isovolumetric relaxation", "S2"],
     kind="cycle",
     steps=[{"label": "Filling", "note": "AV valves open; atrial kick last"}, {"label": "Isovolumetric contraction", "note": "AV valves shut: S1"},
            {"label": "Ejection", "note": "semilunar valves open"}, {"label": "Isovolumetric relaxation", "note": "semilunar valves shut: S2"}])

B.mk("u03-01", "med-stroke-volume", "blocks", "What sets cardiac output",
     "Stroke volume rises with preload (Frank–Starling) and contractility, and falls with afterload.",
     "Three boxes feed stroke volume: preload (end-diastolic stretch, Frank–Starling) raises it; contractility (sympathetic stimulation, inotropes) raises it; afterload (arterial pressure, aortic valve resistance) lowers it. Beneath: cardiac output = heart rate × stroke volume; ejection fraction = stroke volume ÷ end-diastolic volume.",
     ["Preload: the Frank–Starling mechanism.", "Contractility.", "Afterload.", "CO = HR × SV.", "EF = SV ÷ EDV."],
     terms=["Preload", "Frank–Starling", "Afterload", "Contractility", "CO = HR × SV", "EF = SV ÷ EDV"],
     cols=3, rows=2, cover=True, rowH=100,
     blocks=[{"label": "Preload ↑ → SV ↑", "col": 0, "row": 0, "note": "end-diastolic stretch (Frank–Starling)", "colour": "a1"},
             {"label": "Contractility ↑ → SV ↑", "col": 1, "row": 0, "note": "sympathetic, inotropes", "colour": "a3"},
             {"label": "Afterload ↑ → SV ↓", "col": 2, "row": 0, "note": "arterial pressure, aortic valve", "colour": "bad"},
             {"label": "CO = HR × SV · SV = EDV − ESV · EF = SV ÷ EDV", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

B.mk("u03-02", "med-myocyte-ap", "blocks", "Two kinds of cardiac action potential",
     "Sympathetic stimulation steepens the SA node's phase 4 and speeds the rate; vagal stimulation slows it.",
     "Top row: the ventricular myocyte's phases, 0 rapid sodium depolarisation, 1 early repolarisation, 2 plateau (calcium in, potassium out, triggering contraction), 3 repolarisation, 4 stable resting potential. Bottom: the SA node has no stable resting potential; slow phase 4 depolarisation (the funny current) reaches threshold, then a calcium-driven upstroke.",
     ["Phase 0: sodium influx.", "Phase 2: calcium plateau.", "Phase 3: repolarisation.", "SA node: phase 4 funny current, calcium upstroke."],
     terms=["phase 0", "sodium influx", "plateau", "Sinoatrial (SA) node", "funny", "calcium-driven upstroke"],
     cols=5, rows=2, cover=True, rowH=96,
     blocks=[{"label": "0", "col": 0, "row": 0, "note": "Na⁺ in: rapid upstroke", "colour": "a1"}, {"label": "1", "col": 1, "row": 0, "note": "early repolarisation", "colour": "a3"},
             {"label": "2", "col": 2, "row": 0, "note": "plateau: Ca²⁺ in, K⁺ out; contraction", "colour": "a4"}, {"label": "3", "col": 3, "row": 0, "note": "K⁺ out: repolarisation", "colour": "a5"},
             {"label": "4", "col": 4, "row": 0, "note": "stable resting potential", "colour": "muted"},
             {"label": "SA node: no stable rest; phase 4 drifts up (funny current) to threshold, then a Ca²⁺ upstroke", "col": 0, "row": 1, "cs": 5, "colour": "good"}])

B.mk("u03-02", "med-conduction-ecg", "process", "From the SA node to the ECG",
     "The AV node's delay lets the ventricles fill; that delay is the PR interval.",
     "A chain: SA node fires; atria depolarise (P wave); AV node delays (PR interval, 120–200 ms); bundle of His, bundle branches and Purkinje fibres; ventricles depolarise (QRS, under 120 ms); ventricles repolarise (T wave).",
     ["SA node.", "Atria: P wave.", "AV node delay: PR interval 120–200 ms.", "His–Purkinje to ventricles: QRS under 120 ms.", "Repolarisation: T wave."],
     terms=["SA node", "P wave", "AV node", "PR interval", "Bundle of His", "Purkinje", "QRS complex", "T wave"],
     kind="chain",
     steps=[{"label": "SA node"}, {"label": "Atria", "note": "P wave"}, {"label": "AV node", "note": "delay: PR 120–200 ms"},
            {"label": "His, Purkinje"}, {"label": "Ventricles", "note": "QRS < 120 ms"}, {"label": "Repolarise", "note": "T wave"}])

B.mk("u03-03", "med-baroreflex", "process", "The baroreflex: seconds-to-seconds control",
     "The baroreflex corrects changes in seconds; the kidney sets the long-term level.",
     "A chain: blood pressure falls; carotid sinus (glossopharyngeal) and aortic arch (vagus) baroreceptors fire less; the medulla raises sympathetic and lowers vagal output; heart rate, contractility and vascular tone rise; pressure is restored.",
     ["Baroreceptors in the carotid sinus and aortic arch.", "The medulla increases sympathetic and decreases vagal output.", "Heart rate and vascular tone rise."],
     terms=["Baroreceptors", "carotid sinus", "aortic arch", "medulla", "sympathetic"],
     kind="chain",
     steps=[{"label": "BP falls"}, {"label": "Baroreceptors fire less", "note": "carotid sinus, aortic arch"}, {"label": "Medulla", "note": "sympathetic ↑, vagal ↓"},
            {"label": "HR, contractility, tone ↑"}, {"label": "BP restored"}])

B.mk("u03-03", "med-raas", "process", "The renin–angiotensin–aldosterone system",
     "ACE inhibitors, ARBs and aldosterone antagonists each block a step in this chain.",
     "A chain: low renal perfusion, low sodium at the macula densa or sympathetic stimulation; renin; angiotensinogen to angiotensin I; ACE converts it to angiotensin II; vasoconstriction, aldosterone (sodium and water retention), ADH and thirst.",
     ["Triggers: low renal perfusion, low macula densa sodium, sympathetic stimulation.", "Renin converts angiotensinogen to angiotensin I.", "ACE makes angiotensin II.", "Angiotensin II: vasoconstriction and aldosterone."],
     terms=["renin", "angiotensinogen", "angiotensin I", "macula densa", "aldosterone"],
     kind="chain", end="vasoconstriction · aldosterone: Na⁺ and water kept · ADH, thirst",
     steps=[{"label": "Trigger", "note": "low perfusion, low Na⁺, sympathetic"}, {"label": "Renin", "note": "kidney"},
            {"label": "Angiotensin I", "note": "from angiotensinogen"}, {"label": "ACE", "note": "mainly lung"}, {"label": "Angiotensin II"}])

B.mk("u03-04", "med-plaque-steps", "process", "How an atherosclerotic plaque forms and fails",
     "Stable plaques narrow arteries slowly; vulnerable plaques rupture and cause most acute coronary syndromes.",
     "A chain: endothelial dysfunction; LDL enters the intima and is oxidised; macrophages become foam cells, a fatty streak; smooth muscle forms a fibrous cap over a necrotic core; a thin cap ruptures or erodes and thrombosis follows.",
     ["Endothelial dysfunction.", "Oxidised LDL; foam cells; fatty streak.", "Fibrous cap over a necrotic core.", "Rupture or erosion triggers thrombosis."],
     terms=["Endothelial dysfunction", "LDL", "foam cells", "fatty streak", "fibrous cap", "necrotic core", "rupture or erosion"],
     kind="chain", end="stable plaque → angina, claudication · vulnerable plaque → rupture → ACS",
     steps=[{"label": "Endothelial damage", "note": "BP, smoking, LDL, diabetes"}, {"label": "LDL oxidised", "note": "in the intima"},
            {"label": "Foam cells", "note": "fatty streak"}, {"label": "Fibrous cap", "note": "over necrotic core"}, {"label": "Rupture", "note": "thrombosis"}])

B.mk("u03-04", "med-cv-risk-factors", "blocks", "Cardiovascular risk factors",
     "Treatment decisions use absolute 10-year risk (QRISK3), combining all of these.",
     "Three columns: non-modifiable (age, male sex, family history of premature CVD, South Asian ethnicity); modifiable (smoking, hypertension, non-HDL cholesterol, diabetes, obesity, inactivity, diet, alcohol); other conditions (CKD, rheumatoid arthritis, severe mental illness, deprivation).",
     ["Non-modifiable: age, sex, family history, ethnicity.", "Modifiable: smoking, hypertension, cholesterol, diabetes.", "Others: CKD, rheumatoid arthritis, severe mental illness, deprivation.", "QRISK3: 10-year risk."],
     terms=["Non-modifiable", "Modifiable", "smoking", "hypertension", "chronic kidney disease", "severe mental illness", "QRISK3"],
     cols=3, rows=2, cover=True, rowH=110,
     blocks=[{"label": "Non-modifiable", "col": 0, "row": 0, "note": "age, male sex, family history, South Asian", "colour": "muted"},
             {"label": "Modifiable", "col": 1, "row": 0, "note": "smoking, BP, non-HDL, diabetes, weight, activity, diet", "colour": "a1"},
             {"label": "Other conditions", "col": 2, "row": 0, "note": "CKD, RA, severe mental illness, deprivation", "colour": "a4"},
             {"label": "Combine into a 10-year risk: QRISK3", "col": 0, "row": 1, "cs": 3, "colour": "a5"}])

B.mk("u03-05", "med-angina-classes", "blocks", "Typical, atypical or non-anginal?",
     "Count the features: all three is typical angina, two is atypical, one or none is non-anginal.",
     "Top row: three features. Constricting discomfort in the chest, neck, shoulders, jaw or arms; brought on by exertion; relieved by rest or GTN within about 5 minutes. Bottom row: three features, typical angina; two, atypical angina; one or none, non-anginal chest pain.",
     ["Constricting discomfort.", "Brought on by exertion.", "Relieved by rest or GTN within 5 minutes.", "Three: typical; two: atypical; one or none: non-anginal."],
     terms=["Constricting discomfort", "physical exertion", "Relieved by rest or GTN", "typical angina", "atypical angina", "non-anginal"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Constricting", "col": 0, "row": 0, "note": "chest, neck, jaw, arms", "colour": "a1"},
             {"label": "On exertion", "col": 1, "row": 0, "colour": "a1"}, {"label": "Eased by rest, GTN", "col": 2, "row": 0, "note": "within ~5 min", "colour": "a1"},
             {"label": "3: typical", "col": 0, "row": 1, "colour": "bad"}, {"label": "2: atypical", "col": 1, "row": 1, "colour": "a4"}, {"label": "0–1: non-anginal", "col": 2, "row": 1, "colour": "good"}])

B.mk("u03-05", "med-angina-plan", "process", "Managing stable angina",
     "Every step sits on top of secondary prevention: antiplatelet, statin, blood pressure, smoking and exercise.",
     "A chain: CT coronary angiography to diagnose; explain and give GTN for attacks (999 if pain persists); first-line beta-blocker or calcium-channel blocker; combine or add another anti-anginal; revascularisation (PCI or CABG) for uncontrolled symptoms or prognostic anatomy.",
     ["CTCA first-line.", "GTN for attacks.", "Beta-blocker or calcium-channel blocker.", "Revascularisation: PCI or CABG."],
     terms=["CT coronary angiography", "GTN", "beta-blocker", "calcium-channel blocker", "Revascularisation", "PCI or CABG", "Secondary prevention"],
     kind="chain", end="throughout: secondary prevention (antiplatelet, statin, BP, smoking, exercise)",
     steps=[{"label": "CTCA", "note": "diagnose"}, {"label": "GTN", "note": "for attacks"}, {"label": "β-blocker or CCB", "note": "first line"},
            {"label": "Combine, add", "note": "nitrate, ivabradine…"}, {"label": "PCI or CABG", "note": "refractory, high-risk anatomy"}])

B.mk("u03-06", "med-acs-spectrum", "blocks", "The acute coronary syndromes",
     "The ECG and serial high-sensitivity troponin sort the syndrome; STEMI needs immediate reperfusion.",
     "A table of three syndromes against troponin and ECG. Unstable angina: troponin not raised; no persistent ST elevation. NSTEMI: troponin rises and falls; no persistent ST elevation. STEMI: troponin rises; persistent ST elevation or new LBBB, usually complete occlusion.",
     ["Unstable angina: no troponin rise.", "NSTEMI: troponin rise, no persistent ST elevation.", "STEMI: persistent ST elevation."],
     terms=["Unstable angina", "NSTEMI", "STEMI", "troponin", "ST elevation"],
     cols=3, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "Unstable angina", "col": 0, "row": 0, "colour": "a3"}, {"label": "NSTEMI", "col": 1, "row": 0, "colour": "a4"}, {"label": "STEMI", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Troponin normal", "col": 0, "row": 1, "colour": "a3"}, {"label": "Troponin rises, falls", "col": 1, "row": 1, "colour": "a4"}, {"label": "Troponin rises", "col": 2, "row": 1, "colour": "bad"},
             {"label": "No persistent ST ↑", "col": 0, "row": 2, "colour": "a3"}, {"label": "No persistent ST ↑", "col": 1, "row": 2, "colour": "a4"}, {"label": "Persistent ST ↑ or new LBBB", "col": 2, "row": 2, "colour": "bad"}])

B.mk("u03-06", "med-acs-management", "blocks", "Managing an acute coronary syndrome",
     "Oxygen only if hypoxic. In STEMI, time to reperfusion is muscle.",
     "Top: for all, call for help, ECG within 10 minutes, antiplatelets, pain relief, oxygen only if hypoxic. Then two columns. STEMI: urgent reperfusion, primary PCI if within 12 hours of onset and deliverable within 120 minutes of when fibrinolysis could be given. NSTEMI or unstable angina: risk stratify with GRACE; angiography within 72 hours for intermediate or higher risk.",
     ["All: ECG, antiplatelets, pain relief, oxygen only if hypoxic.", "STEMI: primary PCI within the time window.", "NSTEMI: GRACE risk score; angiography within 72 hours if intermediate or higher risk."],
     terms=["Antiplatelet therapy", "Oxygen", "only if hypoxic", "primary PCI", "12 hours", "120 minutes", "GRACE", "72 hours"],
     cols=2, rows=2, cover=True, rowH=110,
     blocks=[{"label": "All: ECG in 10 min · antiplatelets · pain relief · oxygen only if hypoxic", "col": 0, "row": 0, "cs": 2, "colour": "muted"},
             {"label": "STEMI", "col": 0, "row": 1, "note": "primary PCI if < 12 h from onset and within 120 min of when lysis could be given", "colour": "bad"},
             {"label": "NSTEMI, unstable angina", "col": 1, "row": 1, "note": "GRACE score; angiography within 72 h if intermediate+ risk", "colour": "a4"}])

B.mk("u03-07", "med-post-mi", "radial", "Secondary prevention after MI",
     "Smoking cessation gives the largest single benefit. Check potassium and renal function with ACE inhibitors and aldosterone antagonists.",
     "Secondary prevention in the centre with six arms: dual antiplatelet therapy (up to 12 months, then aspirin); ACE inhibitor or ARB; beta-blocker; high-intensity statin; aldosterone antagonist if HFrEF; cardiac rehabilitation and stopping smoking.",
     ["Dual antiplatelet therapy.", "ACE inhibitor.", "Beta-blocker.", "High-intensity statin.", "Aldosterone antagonist in HFrEF.", "Cardiac rehabilitation; stop smoking."],
     terms=["Dual antiplatelet therapy", "ACE inhibitor", "Beta-blocker", "High-intensity statin", "Aldosterone antagonist", "Cardiac rehabilitation", "Stop smoking"],
     count=7, inward=False, centre={"label": "After MI"},
     arms=[{"label": "DAPT", "note": "≤ 12 months, then aspirin", "dir": 0}, {"label": "ACE inhibitor", "note": "or ARB", "dir": 60}, {"label": "β-blocker", "dir": 120},
           {"label": "Statin", "note": "high intensity", "dir": 180}, {"label": "Aldosterone antagonist", "note": "if HFrEF", "dir": 240}, {"label": "Rehab, stop smoking", "dir": 300}])

B.mk("u03-08", "med-hf-classes", "blocks", "Classifying heart failure",
     "Ejection fraction defines the type; NYHA class describes how limited the person is.",
     "Top row by ejection fraction: HFrEF 40% or less; HFmrEF 41–49%; HFpEF 50% or more with raised filling pressures or structural disease. Bottom row, NYHA class: I no limitation; II slight; III marked; IV symptoms at rest.",
     ["HFrEF: EF ≤ 40%.", "HFmrEF: 41–49%.", "HFpEF: ≥ 50%.", "NYHA I–IV."],
     terms=["HFrEF", "HFmrEF", "HFpEF", "40% or less", "41–49%", "50% or more", "NYHA"],
     cols=12, rows=2, cover=True, rowH=96,
     blocks=[{"label": "HFrEF", "col": 0, "row": 0, "cs": 4, "note": "EF ≤ 40%", "colour": "bad"},
             {"label": "HFmrEF", "col": 4, "row": 0, "cs": 4, "note": "EF 41–49%", "colour": "a4"},
             {"label": "HFpEF", "col": 8, "row": 0, "cs": 4, "note": "EF ≥ 50% + raised filling pressure", "colour": "a1"},
             {"label": "NYHA I", "col": 0, "row": 1, "cs": 3, "note": "no limit", "colour": "good"}, {"label": "NYHA II", "col": 3, "row": 1, "cs": 3, "note": "slight", "colour": "a3"},
             {"label": "NYHA III", "col": 6, "row": 1, "cs": 3, "note": "marked", "colour": "a4"}, {"label": "NYHA IV", "col": 9, "row": 1, "cs": 3, "note": "at rest", "colour": "bad"}])

B.mk("u03-08", "med-ntprobnp", "blocks", "NT-proBNP: who needs an echo, and how soon",
     "NT-proBNP triages suspected heart failure; echocardiography confirms it and measures the ejection fraction.",
     "Three boxes along a scale of NT-proBNP: below 400 ng/L, heart failure less likely; 400–2,000 ng/L, specialist assessment and echo within 6 weeks; above 2,000 ng/L, within 2 weeks.",
     ["Above 2,000 ng/L: within 2 weeks.", "400–2,000 ng/L: within 6 weeks.", "Below 400 ng/L: heart failure less likely."],
     terms=["NT-proBNP", "2,000 ng/L", "2 weeks", "6 weeks", "400 ng/L", "Echocardiography"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "< 400 ng/L", "col": 0, "row": 0, "note": "heart failure less likely", "colour": "good"},
             {"label": "400–2,000 ng/L", "col": 1, "row": 0, "note": "specialist and echo within 6 weeks", "colour": "a4"},
             {"label": "> 2,000 ng/L", "col": 2, "row": 0, "note": "specialist and echo within 2 weeks", "colour": "bad"}])

B.mk("u03-09", "med-four-pillars", "blocks", "Treating HFrEF: four pillars plus symptom relief",
     "Diuretics relieve congestion but don't prolong life; the four pillars do.",
     "Top row, the four prognostic classes: ACE inhibitor, ARB or sacubitril–valsartan; heart failure beta-blocker (bisoprolol, carvedilol, nebivolol); mineralocorticoid receptor antagonist (spironolactone, eplerenone); SGLT2 inhibitor (dapagliflozin, empagliflozin). Bottom row: loop diuretic for congestion; ICD for selected high arrhythmic risk; CRT for low EF with broad QRS.",
     ["ACE inhibitor or sacubitril–valsartan.", "Beta-blocker.", "Mineralocorticoid receptor antagonist.", "SGLT2 inhibitor.", "Loop diuretics for symptoms.", "ICD and CRT for selected people."],
     terms=["sacubitril–valsartan", "Beta-blocker", "Mineralocorticoid receptor antagonist", "SGLT2 inhibitor", "Loop diuretics", "ICD", "CRT"],
     cols=12, rows=2, cover=True, rowH=100,
     blocks=[{"label": "ACEi / ARB / ARNI", "col": 0, "row": 0, "cs": 3, "note": "sacubitril–valsartan", "colour": "a1"},
             {"label": "β-blocker", "col": 3, "row": 0, "cs": 3, "note": "start low, go slow", "colour": "a3"},
             {"label": "MRA", "col": 6, "row": 0, "cs": 3, "note": "spironolactone, eplerenone", "colour": "a5"},
             {"label": "SGLT2 inhibitor", "col": 9, "row": 0, "cs": 3, "note": "dapagliflozin, empagliflozin", "colour": "a4"},
             {"label": "Loop diuretic", "col": 0, "row": 1, "cs": 4, "note": "symptoms only", "colour": "muted"},
             {"label": "ICD", "col": 4, "row": 1, "cs": 4, "note": "high arrhythmic risk", "colour": "muted"},
             {"label": "CRT", "col": 8, "row": 1, "cs": 4, "note": "low EF, broad QRS (LBBB)", "colour": "muted"}])

B.mk("u03-10", "med-as-severity", "blocks", "Aortic stenosis: severe, and what then",
     "Symptomatic severe aortic stenosis is an indication for intervention, decided by a heart team.",
     "Top: the triad of symptoms, exertional breathlessness, angina, syncope. Middle: echo criteria for severe disease, valve area under 1.0 cm², mean gradient over 40 mmHg, peak velocity over 4 m/s. Bottom: surgical valve replacement or TAVI.",
     ["Symptoms: breathlessness, angina, syncope.", "Severe: area < 1.0 cm², mean gradient > 40 mmHg, velocity > 4 m/s.", "SAVR or TAVI."],
     terms=["exertional breathlessness, angina, syncope", "1.0 cm", "40 mmHg", "4 m/s", "SAVR", "TAVI"],
     cols=3, rows=3, cover=True, rowH=76,
     blocks=[{"label": "Symptoms: exertional breathlessness · angina · syncope", "col": 0, "row": 0, "cs": 3, "colour": "a4"},
             {"label": "Area < 1.0 cm²", "col": 0, "row": 1, "colour": "bad"}, {"label": "Mean gradient > 40 mmHg", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Peak velocity > 4 m/s", "col": 2, "row": 1, "colour": "bad"},
             {"label": "Symptomatic and severe → SAVR or TAVI (heart team)", "col": 0, "row": 2, "cs": 3, "colour": "a1"}])

B.mk("u03-11", "med-endocarditis-signs", "blocks", "Signs of infective endocarditis",
     "Fever with a new murmur is endocarditis until proven otherwise.",
     "Top: fever with a new or changed murmur. Two columns beneath. Vascular phenomena: splinter haemorrhages, Janeway lesions (painless), emboli to brain, kidney, spleen or lung. Immunological phenomena: Osler's nodes (painful), Roth spots, glomerulonephritis.",
     ["Fever with a new or changed murmur.", "Vascular: splinters, Janeway lesions, emboli.", "Immunological: Osler's nodes, Roth spots, glomerulonephritis."],
     terms=["Fever", "new or changed murmur", "Vascular phenomena", "Janeway lesions", "Immunological phenomena", "Osler's nodes", "Roth spots", "glomerulonephritis"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=130,
     blocks=[{"label": "Fever + new or changed murmur", "col": 0, "row": 0, "cs": 2, "colour": "bad"},
             {"label": "Vascular", "col": 0, "row": 1, "note": "splinters; Janeway lesions (painless); emboli: brain, kidney, spleen", "colour": "a1"},
             {"label": "Immunological", "col": 1, "row": 1, "note": "Osler's nodes (painful); Roth spots; glomerulonephritis", "colour": "a5"}])

B.mk("u03-11", "med-endocarditis-workup", "process", "Investigating suspected endocarditis",
     "Three sets of blood cultures before antibiotics, if the patient is stable.",
     "A chain: at least three sets of blood cultures from separate venepunctures before antibiotics; transthoracic echo, then transoesophageal if negative but suspicion high or a prosthetic valve; apply the Duke criteria; prolonged IV antibiotics, surgery for heart failure, uncontrolled infection or embolic risk.",
     ["Three sets of blood cultures before antibiotics.", "Transthoracic then transoesophageal echo.", "Duke criteria.", "Prolonged IV antibiotics; surgery when indicated."],
     terms=["Blood cultures", "three sets", "before antibiotics", "transthoracic", "transoesophageal", "Duke criteria", "intravenous antibiotics"],
     kind="chain",
     steps=[{"label": "3 blood culture sets", "note": "before antibiotics"}, {"label": "TTE", "note": "then TOE if needed"},
            {"label": "Duke criteria"}, {"label": "IV antibiotics", "note": "prolonged"}, {"label": "Surgery?", "note": "HF, uncontrolled, emboli"}])

B.mk("u03-12", "med-cardiomyopathy-types", "blocks", "HCM and DCM",
     "HCM is genetic and carries a risk of sudden death; DCM usually presents as heart failure.",
     "Two columns. Hypertrophic cardiomyopathy: unexplained LV hypertrophy, autosomal dominant sarcomere genes, about 1 in 500, breathlessness, chest pain, syncope, sudden death. Dilated cardiomyopathy: dilated, poorly contracting LV; genetic, alcohol, myocarditis, peripartum, chemotherapy; heart failure.",
     ["HCM: autosomal dominant LV hypertrophy, about 1 in 500.", "DCM: dilated, poorly contracting ventricle; presents as heart failure."],
     terms=["Hypertrophic cardiomyopathy", "autosomal dominant", "1 in 500", "Dilated cardiomyopathy", "peripartum", "alcohol"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=130,
     blocks=[{"label": "Hypertrophic (HCM)", "col": 0, "row": 0, "note": "thick LV; sarcomere genes, autosomal dominant; ~1 in 500", "colour": "a4"},
             {"label": "Dilated (DCM)", "col": 1, "row": 0, "note": "big, weak LV", "colour": "a1"},
             {"label": "Syncope, chest pain, sudden death", "col": 0, "row": 1, "colour": "bad"},
             {"label": "Causes: genes, alcohol, myocarditis, peripartum, chemo → heart failure", "col": 1, "row": 1, "colour": "a1"}])

B.mk("u03-12", "med-pericardial", "blocks", "Pericarditis and tamponade",
     "Tamponade is an emergency: the heart can't fill.",
     "Two columns. Acute pericarditis: sharp pleuritic pain relieved by sitting forward; pericardial rub; widespread saddle-shaped ST elevation with PR depression; NSAID or aspirin with colchicine. Cardiac tamponade: Beck's triad of hypotension, raised JVP and muffled heart sounds, with pulsus paradoxus.",
     ["Pericarditis: pain eased sitting forward, rub, saddle ST elevation, PR depression.", "Tamponade: Beck's triad, pulsus paradoxus."],
     terms=["Acute pericarditis", "sitting forward", "Pericardial rub", "saddle-shaped", "PR depression", "colchicine", "Beck's triad", "Pulsus paradoxus"],
     cols=2, rows=3, cover=True, rowH=80, narrowGrid=True, narrowRowH=100,
     blocks=[{"label": "Acute pericarditis", "col": 0, "row": 0, "colour": "a4"}, {"label": "Cardiac tamponade", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Pleuritic, eased sitting forward; rub", "col": 0, "row": 1, "colour": "a4"}, {"label": "Beck's triad: low BP, high JVP, muffled sounds", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Saddle ST ↑, PR ↓; NSAID + colchicine", "col": 0, "row": 2, "colour": "a4"}, {"label": "Pulsus paradoxus > 10 mmHg", "col": 1, "row": 2, "colour": "bad"}])

B.mk("u03-13", "med-cha2ds2vasc", "blocks", "CHA₂DS₂-VASc",
     "Offer a DOAC at a score of 2 or more; consider one for men scoring 1, weighing bleeding risk.",
     "Eight boxes with points: congestive heart failure 1; hypertension 1; age 75 or over 2; diabetes 1; stroke, TIA or thromboembolism 2; vascular disease 1; age 65–74 1; female sex 1. Beneath: score 2 or more, offer anticoagulation.",
     ["C: heart failure 1.", "H: hypertension 1.", "A₂: age ≥ 75, 2.", "D: diabetes 1.", "S₂: stroke or TIA 2.", "V: vascular disease 1.", "A: age 65–74, 1.", "Sc: female 1.", "2 or more: offer anticoagulation."],
     terms=["CHA2DS2-VASc", "Congestive heart failure", "Hypertension", "Age 75 or over", "Diabetes", "Stroke/TIA", "Vascular disease", "Age 65–74", "2 or more"],
     cols=4, rows=3, cover=True, rowH=76,
     blocks=[{"label": "C · heart failure", "col": 0, "row": 0, "note": "1", "colour": "a1"}, {"label": "H · hypertension", "col": 1, "row": 0, "note": "1", "colour": "a1"},
             {"label": "A₂ · age ≥ 75", "col": 2, "row": 0, "note": "2", "colour": "a4"}, {"label": "D · diabetes", "col": 3, "row": 0, "note": "1", "colour": "a1"},
             {"label": "S₂ · stroke, TIA", "col": 0, "row": 1, "note": "2", "colour": "a4"}, {"label": "V · vascular", "col": 1, "row": 1, "note": "1", "colour": "a1"},
             {"label": "A · age 65–74", "col": 2, "row": 1, "note": "1", "colour": "a1"}, {"label": "Sc · female", "col": 3, "row": 1, "note": "1", "colour": "a1"},
             {"label": "Score ≥ 2: offer a DOAC · men scoring 1: consider", "col": 0, "row": 2, "cs": 4, "colour": "bad"}])

B.mk("u03-13", "med-rate-rhythm", "blocks", "Rate or rhythm control in AF",
     "Most people start with rate control. Before elective cardioversion of AF over 48 hours, anticoagulate for 3 weeks or do a TOE.",
     "Two columns. Rate control, first-line for most: beta-blocker or rate-limiting calcium-channel blocker (not in HFrEF); digoxin for sedentary people. Rhythm control (cardioversion, antiarrhythmics, ablation): reversible cause, heart failure caused by AF, new onset, or rate control failing.",
     ["Rate control first-line: beta-blocker or diltiazem/verapamil.", "Rhythm control: cardioversion, antiarrhythmic drugs, catheter ablation.", "Unstable AF: electrical cardioversion."],
     terms=["Rate control", "beta-blocker", "rate-limiting calcium-channel blocker", "digoxin", "Rhythm control", "catheter ablation", "48 hours"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=130,
     blocks=[{"label": "Rate control (most)", "col": 0, "row": 0, "note": "β-blocker or diltiazem/verapamil (not HFrEF); digoxin if sedentary", "colour": "a1"},
             {"label": "Rhythm control", "col": 1, "row": 0, "note": "reversible cause, AF-driven HF, new onset, rate control failing", "colour": "a5"},
             {"label": "Unstable (shock, syncope, ischaemia, HF): emergency electrical cardioversion", "col": 0, "row": 1, "cs": 2, "colour": "bad"}])

B.mk("u03-14", "med-av-block", "blocks", "Degrees of AV block",
     "Classify by the PR pattern. Mobitz II and complete block risk asystole and usually need pacing.",
     "Four boxes from benign to dangerous: first-degree, PR over 200 ms, every P conducted; Mobitz I (Wenckebach), PR lengthens until a P is dropped, usually AV nodal; Mobitz II, constant PR with sudden dropped P waves, below the AV node; third-degree, no relation between P and QRS, slow escape rhythm.",
     ["First-degree: PR > 200 ms.", "Mobitz I: progressive PR lengthening.", "Mobitz II: constant PR, sudden dropped beats.", "Third-degree: complete dissociation."],
     terms=["First-degree AV block", "Mobitz I", "Wenckebach", "Mobitz II", "Third-degree", "escape rhythm", "200 ms"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "1st degree", "col": 0, "row": 0, "note": "PR > 200 ms; all conducted", "colour": "good"},
             {"label": "Mobitz I", "col": 1, "row": 0, "note": "PR lengthens, then a drop (Wenckebach)", "colour": "a3"},
             {"label": "Mobitz II", "col": 2, "row": 0, "note": "fixed PR, sudden drops: high risk", "colour": "a4"},
             {"label": "3rd degree", "col": 3, "row": 0, "note": "P and QRS unrelated; escape rhythm", "colour": "bad"}])

B.mk("u03-14", "med-adverse-features", "radial", "Adverse features in an arrhythmia",
     "Any one of these in a brady- or tachyarrhythmia means immediate treatment and expert help.",
     "Adverse features in the centre with four arms: shock; syncope; myocardial ischaemia; heart failure.",
     ["Shock.", "Syncope.", "Myocardial ischaemia.", "Heart failure."],
     terms=["adverse features", "shock", "syncope", "myocardial ischaemia", "heart failure"],
     count=5, centre={"label": "Adverse features", "note": "treat now"},
     arms=[{"label": "Shock", "dir": "top"}, {"label": "Syncope", "dir": "right"}, {"label": "Myocardial ischaemia", "dir": "bottom"}, {"label": "Heart failure", "dir": "left"}])

B.mk("u03-15", "med-tachy-grid", "blocks", "Classifying a tachycardia",
     "Width and regularity sort every tachycardia. A broad regular tachycardia is VT until proven otherwise.",
     "A two-by-two grid. Narrow regular: sinus tachycardia, AVNRT, AVRT, flutter with 2:1 block. Narrow irregular: AF, flutter with variable block. Broad regular: VT, or SVT with bundle branch block (treat as VT). Broad irregular: AF with BBB, pre-excited AF, torsades.",
     ["Narrow regular: AVNRT, AVRT, flutter.", "Narrow irregular: AF.", "Broad regular: VT until proven otherwise.", "Broad irregular: AF with BBB, pre-excited AF, torsades."],
     terms=["Narrow-complex regular", "Narrow-complex irregular", "Broad-complex regular", "Broad-complex irregular", "treat as VT if in doubt", "AVNRT"],
     cols=3, rows=3, cover=True, rowH=90, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"}, {"label": "Regular", "col": 1, "row": 0, "colour": "muted"}, {"label": "Irregular", "col": 2, "row": 0, "colour": "muted"},
             {"label": "Narrow", "col": 0, "row": 1, "colour": "muted"}, {"label": "Sinus, AVNRT, AVRT, flutter 2:1", "col": 1, "row": 1, "colour": "a1"}, {"label": "AF; flutter, variable block", "col": 2, "row": 1, "colour": "a3"},
             {"label": "Broad", "col": 0, "row": 2, "colour": "muted"}, {"label": "VT (or SVT + BBB): treat as VT", "col": 1, "row": 2, "colour": "bad"}, {"label": "AF + BBB, pre-excited AF, torsades", "col": 2, "row": 2, "colour": "a4"}])

B.mk("u03-15", "med-tachy-tree", "decision-tree", "Acute management of a tachycardia",
     "Unstable patients need synchronised cardioversion with expert help; stable regular narrow-complex tachycardia gets vagal manoeuvres, then adenosine.",
     "A decision tree. Is there a pulse? No: cardiac arrest algorithm. Yes: is the patient stable, without adverse features? No: synchronised DC cardioversion under sedation, with expert help. Yes: is the QRS broad? Yes: expert help, treat as VT. No: vagal manoeuvres (modified Valsalva), then adenosine with ECG recording.",
     ["No pulse: ALS algorithm.", "Adverse features: synchronised DC cardioversion.", "Stable broad-complex: expert help; treat as VT.", "Stable regular narrow-complex: modified Valsalva, then adenosine."],
     terms=["No pulse", "Adverse features", "synchronised DC cardioversion", "vagal manoeuvres", "modified Valsalva", "adenosine", "treat as VT"],
     start="p",
     nodes={"p": {"q": "Is there a pulse?", "yes": "s", "no": "als"}, "als": {"outcome": "Cardiac arrest: ALS algorithm", "tone": "warn"},
            "s": {"q": "Stable, with no adverse features?", "yes": "b", "no": "dc"},
            "dc": {"outcome": "Synchronised DC cardioversion, expert help", "tone": "warn"},
            "b": {"q": "Broad QRS complexes?", "yes": "vt", "no": "nar"},
            "vt": {"outcome": "Expert help; treat as VT", "tone": "warn"},
            "nar": {"outcome": "Regular narrow: modified Valsalva, then adenosine", "tone": "good"}})

B.mk("u03-16", "med-htn-stages", "blocks", "Diagnosing hypertension (NICE NG136)",
     "Clinic readings between 140/90 and 180/120 are confirmed with ambulatory or home monitoring.",
     "A table: stage 1, clinic 140/90 or higher and ABPM or home 135/85 or higher; stage 2, clinic 160/100 and ABPM or home 150/95; severe, clinic systolic 180 or diastolic 120 or higher. Same-day referral if severe with retinal haemorrhage or papilloedema, life-threatening symptoms or suspected phaeochromocytoma.",
     ["Stage 1: clinic ≥ 140/90 and ABPM ≥ 135/85.", "Stage 2: clinic ≥ 160/100 and ABPM ≥ 150/95.", "Severe: clinic ≥ 180 systolic or ≥ 120 diastolic."],
     terms=["Stage 1", "Stage 2", "Severe", "140/90", "135/85", "160/100", "150/95", "papilloedema"],
     cols=3, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "Stage 1", "col": 0, "row": 0, "colour": "a3"}, {"label": "Stage 2", "col": 1, "row": 0, "colour": "a4"}, {"label": "Severe", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Clinic ≥ 140/90", "col": 0, "row": 1, "colour": "a3"}, {"label": "Clinic ≥ 160/100", "col": 1, "row": 1, "colour": "a4"}, {"label": "Clinic ≥ 180 / ≥ 120", "col": 2, "row": 1, "colour": "bad"},
             {"label": "ABPM/home ≥ 135/85", "col": 0, "row": 2, "colour": "a3"}, {"label": "ABPM/home ≥ 150/95", "col": 1, "row": 2, "colour": "a4"}, {"label": "Same day if papilloedema etc.", "col": 2, "row": 2, "colour": "bad"}])

B.mk("u03-16", "med-htn-steps", "process", "Stepwise drug treatment of hypertension",
     "Step 1 depends on age, family origin and diabetes. Targets: below 140/90 under 80, below 150/90 at 80 and over.",
     "A chain: step 1, ACE inhibitor or ARB (type 2 diabetes, or under 55 and not of Black African or African-Caribbean origin) or calcium-channel blocker (55 or over, or of Black African or African-Caribbean origin); step 2, add the other or a thiazide-like diuretic; step 3, all three; step 4, check adherence, then spironolactone if potassium 4.5 or less, else alpha- or beta-blocker, with specialist advice.",
     ["Step 1: ACE inhibitor/ARB or CCB by age, ethnicity and diabetes.", "Step 2: add the other or a thiazide-like diuretic.", "Step 3: ACEi/ARB + CCB + thiazide-like diuretic.", "Step 4: spironolactone if K⁺ ≤ 4.5."],
     terms=["Step 1", "Step 2", "Step 3", "Step 4", "thiazide-like diuretic", "spironolactone", "4.5 mmol/L"],
     kind="chain", end="targets: < 140/90 under 80 · < 150/90 at 80+",
     steps=[{"label": "Step 1", "note": "ACEi/ARB (T2DM, < 55) or CCB (≥ 55, Black)"}, {"label": "Step 2", "note": "add the other, or thiazide-like"},
            {"label": "Step 3", "note": "ACEi/ARB + CCB + thiazide-like"}, {"label": "Step 4", "note": "adherence; spironolactone if K⁺ ≤ 4.5"}])

B.mk("u03-17", "med-six-ps", "radial", "Acute limb ischaemia: the six Ps",
     "Acute limb ischaemia is a surgical emergency.",
     "Acute limb ischaemia in the centre with six arms: pain; pallor; pulselessness; paraesthesia; paralysis; perishing cold.",
     ["Pain.", "Pallor.", "Pulselessness.", "Paraesthesia.", "Paralysis.", "Perishing cold."],
     terms=["Acute limb ischaemia", "pain", "pallor", "pulselessness", "paraesthesia", "paralysis", "perishing cold"],
     count=7, inward=False, centre={"label": "Acute limb ischaemia", "note": "emergency"},
     arms=[{"label": "Pain", "dir": 0}, {"label": "Pallor", "dir": 60}, {"label": "Pulselessness", "dir": 120}, {"label": "Paraesthesia", "dir": 180},
           {"label": "Paralysis", "dir": 240}, {"label": "Perishing cold", "dir": 300}])

B.mk("u03-17", "med-aaa-surveillance", "blocks", "AAA surveillance by size",
     "Men are offered one ultrasound scan in the year they turn 65. Rupture presents with pain, collapse and a pulsatile mass.",
     "Four boxes along a size scale: under 3.0 cm, normal; 3.0–4.4 cm, yearly scan; 4.5–5.4 cm, every 3 months; 5.5 cm or more, or growth over 1 cm a year, or symptoms, refer to vascular surgery.",
     ["Under 3.0 cm: not an aneurysm.", "3.0–4.4 cm: yearly.", "4.5–5.4 cm: every 3 months.", "5.5 cm or more: refer."],
     terms=["3.0 cm", "3.0–4.4 cm", "4.5–5.4 cm", "5.5 cm or more", "year they turn 65"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "< 3.0 cm", "col": 0, "row": 0, "note": "not an AAA", "colour": "good"},
             {"label": "3.0–4.4 cm", "col": 1, "row": 0, "note": "scan yearly", "colour": "a3"},
             {"label": "4.5–5.4 cm", "col": 2, "row": 0, "note": "every 3 months", "colour": "a4"},
             {"label": "≥ 5.5 cm", "col": 3, "row": 0, "note": "or > 1 cm/yr or symptoms: refer", "colour": "bad"}])

B.mk("u03-17", "med-abpi", "blocks", "Reading an ABPI",
     "ABPI = highest ankle systolic ÷ highest brachial systolic pressure. Stiff, calcified arteries give falsely high values.",
     "Three bands: below 0.9, peripheral arterial disease; 0.9 to 1.3, normal range; above 1.3, incompressible calcified arteries (diabetes, CKD), unreliable.",
     ["ABPI below 0.9: PAD.", "Above 1.3: calcified, incompressible arteries; falsely high."],
     terms=["ABPI", "below 0.9", "1.3", "calcified", "incompressible"],
     cols=3, rows=1, cover=True, rowH=110,
     blocks=[{"label": "< 0.9", "col": 0, "row": 0, "note": "peripheral arterial disease", "colour": "bad"},
             {"label": "0.9–1.3", "col": 1, "row": 0, "note": "normal range", "colour": "good"},
             {"label": "> 1.3", "col": 2, "row": 0, "note": "calcified, incompressible: falsely high", "colour": "a4"}])

B.mk("u03-18", "med-vte-pathways", "blocks", "Suspected DVT or PE: the two-level Wells pathways",
     "A negative D-dimer helps rule out VTE only when probability is low; D-dimer rises with age, infection, pregnancy, cancer and surgery.",
     "Two columns. DVT: Wells likely (2 or more), proximal leg ultrasound within 4 hours; unlikely, D-dimer, ultrasound if positive. PE: Wells likely (over 4), CTPA immediately, or interim anticoagulation if delayed; unlikely, D-dimer, CTPA if positive.",
     ["DVT likely (≥ 2): ultrasound within 4 hours.", "DVT unlikely: D-dimer first.", "PE likely (> 4): CTPA.", "PE unlikely: D-dimer, then CTPA if positive."],
     terms=["Wells score", "ultrasound within 4 hours", "D-dimer", "CT pulmonary angiogram", "Likely", "Unlikely", "PERC rule"],
     cols=2, rows=3, cover=True, rowH=84, narrowGrid=True, narrowRowH=104,
     blocks=[{"label": "Suspected DVT", "col": 0, "row": 0, "colour": "a1"}, {"label": "Suspected PE", "col": 1, "row": 0, "colour": "a5"},
             {"label": "Wells ≥ 2: ultrasound within 4 h", "col": 0, "row": 1, "colour": "bad"}, {"label": "Wells > 4: CTPA now (or interim anticoagulation)", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Wells < 2: D-dimer → scan if positive", "col": 0, "row": 2, "colour": "a3"}, {"label": "Wells ≤ 4: D-dimer → CTPA if positive (PERC if low)", "col": 1, "row": 2, "colour": "a3"}])

B.mk("u03-18", "med-vte-treatment", "blocks", "Treating venous thromboembolism",
     "Treat most people with a DOAC for at least 3 months, and look for a cause when VTE is unprovoked.",
     "Four boxes: apixaban or rivaroxaban first-line (alternatives LMWH then another DOAC or warfarin); at least 3 months, longer for unprovoked VTE; massive PE with instability, senior help and thrombolysis; unprovoked VTE, look for cancer by history and examination.",
     ["Apixaban or rivaroxaban first-line.", "At least 3 months.", "Massive PE: thrombolysis considered.", "Unprovoked: look for cancer."],
     terms=["apixaban or rivaroxaban", "at least 3 months", "unprovoked", "Massive PE", "thrombolysis", "cancer"],
     cols=4, rows=1, cover=True, rowH=130,
     blocks=[{"label": "DOAC", "col": 0, "row": 0, "note": "apixaban or rivaroxaban first-line", "colour": "a1"},
             {"label": "≥ 3 months", "col": 1, "row": 0, "note": "longer if unprovoked", "colour": "a3"},
             {"label": "Massive PE", "col": 2, "row": 0, "note": "unstable: senior help, thrombolysis", "colour": "bad"},
             {"label": "Unprovoked?", "col": 3, "row": 0, "note": "look for cancer", "colour": "a5"}])

B.reuse("u03-01", "bio-cardiac-cycle-al", "Pressure changes in the left side of the heart")
B.reuse("u03-02", "bio-heart-conduction-al", "The heart's conducting system")
B.reuse("u03-06", "nurs-mi-sequence", "From plaque rupture to heart muscle death")
B.reuse("u03-06", "nurs-acs-response", "Responding to suspected ACS")
B.reuse("u03-08", "nurs-left-right-hf", "Left-sided and right-sided heart failure")
B.reuse("u03-09", "nurs-hf-compensation", "Why compensation makes heart failure worse")
B.reuse("u03-10", "med-murmurs", "Four common murmurs")
B.reuse("u03-10", "bio-gcse-faulty-valves", "Healthy, stiff and leaky heart valves")
B.reuse("u03-13", "nurs-af-stroke", "How atrial fibrillation causes stroke")
B.reuse("u03-13", "nurs-anticoagulant-types", "Types of anticoagulant")
B.reuse("u03-16", "nurs-bp-thresholds", "Clinic blood pressure thresholds")
B.reuse("u03-18", "med-virchow", "Virchow's triad")
B.save()
