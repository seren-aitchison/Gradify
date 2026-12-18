"""Pharmacy 3, pharmacokinetics."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u03")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


# u03-01
B.mk("u03-01", "pha-adme", "process", "ADME",
     "Metabolism and excretion together are elimination.",
     "A chain of four processes: absorption (site of administration to blood); distribution (blood to tissues); metabolism (mainly liver, to more water-soluble, less active products); excretion (kidneys and bile).",
     ["Absorption.", "Distribution.", "Metabolism.", "Excretion."],
     terms=["Absorption", "Distribution", "Metabolism", "Excretion", "elimination"],
     kind="chain", end="metabolism + excretion = elimination",
     steps=[{"label": "Absorption", "note": "into blood"}, {"label": "Distribution", "note": "into tissues"},
            {"label": "Metabolism", "note": "mainly liver"}, {"label": "Excretion", "note": "kidney, bile"}])

B.mk("u03-01", "pha-pk-parameters", "blocks", "Four parameters, four decisions",
     "One dose doesn't suit everyone: age, organs, genes, interactions and illness all change them.",
     "Four parameters. Bioavailability (F): how much of an oral dose reaches the blood. Volume of distribution (Vd): sets the loading dose. Clearance (CL): sets the maintenance dose rate. Half-life (t½): sets the dosing interval and time to steady state.",
     ["F: fraction absorbed.", "Vd: loading dose.", "CL: maintenance dose.", "t½: interval, time to steady state."],
     terms=["bioavailability", "volume of distribution", "clearance", "half-life", "time to steady state"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Bioavailability (F)", "note": "fraction reaching the blood", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Volume of distribution", "note": "→ loading dose", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Clearance", "note": "→ maintenance dose rate", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Half-life", "note": "→ interval; time to steady state", "col": 1, "row": 1, "colour": "a4"}])

# u03-02
B.mk("u03-02", "pha-routes-table", "blocks", "Routes and first-pass metabolism",
     "IV gives complete bioavailability, with its own risks: infection, extravasation, dosing errors.",
     "Six routes. Oral: first pass, variable absorption. Sublingual or buccal: avoids first pass (glyceryl trinitrate). IV: F = 100%, immediate. IM or SC: depends on blood flow (vaccines, insulin, depots). Rectal: partly avoids first pass. Transdermal and inhaled: steady systemic delivery (fentanyl, nicotine patches) or local action (inhaled corticosteroids).",
     ["Oral: first pass.", "Sublingual: bypass.", "IV: complete.", "IM, SC: blood flow.", "Rectal: partly.", "Transdermal, inhaled."],
     terms=["first-pass metabolism", "Sublingual and buccal", "Intravenous", "Intramuscular and subcutaneous", "Rectal", "transdermal"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Oral", "note": "first pass; variable", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Sublingual, buccal", "note": "bypasses liver: GTN", "col": 1, "row": 0, "colour": "a3"},
             {"label": "IV", "note": "F = 100%; immediate", "col": 2, "row": 0, "colour": "a1"},
             {"label": "IM, SC", "note": "blood flow; insulin, vaccines", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Rectal", "note": "partly avoids first pass", "col": 1, "row": 1, "colour": "a5"},
             {"label": "Transdermal, inhaled", "note": "patches; local ICS", "col": 2, "row": 1, "colour": "muted"}])

B.mk("u03-02", "pha-route-choice", "radial", "Choosing a route",
     "Switch IV to oral when appropriate: fewer line infections, shorter stays.",
     "The route decision in the centre with four arms: how fast an effect is needed; whether the person can swallow; the drug's oral bioavailability; local or systemic action.",
     ["Speed.", "Can they swallow?", "Oral bioavailability.", "Local or systemic."],
     terms=["how fast an effect is needed", "whether the person can swallow", "local versus systemic", "Switching from intravenous to oral"],
     count=5, inward=True, centre={"label": "Route"},
     arms=spread([{"label": "Speed needed"}, {"label": "Can swallow?"}, {"label": "Oral F"}, {"label": "Local or systemic"}], 45))

# u03-03
B.mk("u03-03", "pha-oral-iv-curves", "graph", "Bioavailability from the AUC",
     "Illustrative: the same dose IV and orally. F = AUC(oral) ÷ AUC(IV).",
     "Plasma concentration against time after the same dose. IV: starts at 10 mg/L and falls exponentially. Oral: rises to a peak (Cmax about 3.3 mg/L at Tmax about 2 hours), then falls. The oral area under the curve is half the IV area, so F = 0.5.",
     ["IV starts high.", "Oral peaks at Cmax, Tmax.", "F = AUC oral ÷ AUC IV = 0.5."],
     terms=["area under the concentration-time curve (AUC)", "Cmax", "Tmax", "IV dose"],
     labelHalo=True, range={"x": [0, 16], "y": [0, 10]}, ticks=[[2, 4, 6, 8, 10, 12, 14, 16], [2, 4, 6, 8, 10]], grid=[2, 2], height=[300, 280], xLabelBelow=True,
     axisLabels=["hours", "concentration (mg/L)"],
     curves=[{"expr": "10*exp(-0.2*x)", "domain": [0, 16], "colour": "a1", "width": 3, "label": "IV", "labelAt": [3, 7]},
             {"expr": "6.25*(exp(-0.2*x)-exp(-x))", "domain": [0, 16], "colour": "a2", "width": 3, "label": "oral", "labelAt": [7.5, 3.2]}],
     points=[{"x": 2.01, "y": 3.34, "label": "Cmax at Tmax", "anchor": "end", "dx": -6, "dy": -14, "colour": "a2"}],
     checks=[{"type": "value", "expr": "6.25*(exp(-0.2*x)-exp(-x))", "x": 2.01, "between": [3.3, 3.4], "name": "Cmax"}])

B.mk("u03-03", "pha-absorption-factors", "blocks", "What affects absorption",
     "Rate of absorption sets Cmax and Tmax; extent sets the AUC.",
     "Four groups. Drug: lipid solubility, ionisation (pKa and gut pH), size, solubility. Formulation: dissolution rate, modified release, coatings. Gut: emptying, transit, food, blood flow, P-glycoprotein. Interactions: chelation (tetracyclines or quinolones with calcium, iron, antacids), pH changes.",
     ["Drug.", "Formulation.", "Gut.", "Interactions."],
     terms=["lipid solubility", "ionisation", "Formulation", "gastric emptying", "chelation", "P-glycoprotein"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Drug", "note": "lipid solubility, pKa, size", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Formulation", "note": "dissolution, MR, coatings", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Gut", "note": "emptying, food, P-gp", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Interactions", "note": "chelation: Ca, Fe, antacids", "col": 1, "row": 1, "colour": "a2"}])

# u03-04
B.mk("u03-04", "pha-first-pass-route", "process", "The first pass",
     "Sublingual, buccal, transdermal and IV routes bypass the portal circulation.",
     "A chain: gut lumen; gut wall (CYP3A4 and transporters); hepatic portal vein; liver (high-extraction drugs lose much of the dose); systemic circulation.",
     ["Gut lumen.", "Gut wall CYP3A4.", "Portal vein.", "Liver.", "Systemic circulation."],
     terms=["hepatic portal vein", "CYP3A4", "high hepatic extraction", "portal circulation"],
     kind="chain", end="sublingual, transdermal and IV bypass this",
     steps=[{"label": "Gut lumen"}, {"label": "Gut wall", "note": "CYP3A4"}, {"label": "Portal vein"}, {"label": "Liver", "note": "extraction"}, {"label": "Systemic"}])

B.mk("u03-04", "pha-first-pass-consequences", "blocks", "Consequences of high first-pass metabolism",
     "GTN is used sublingually or transdermally because oral doses would be largely metabolised.",
     "High-extraction drugs: glyceryl trinitrate, lidocaine, morphine. Consequences: low and variable oral bioavailability; oral doses larger than IV (morphine); liver disease or interactions that reduce first pass sharply raise exposure.",
     ["GTN, lidocaine, morphine.", "Oral dose > IV dose.", "Liver disease: exposure ↑."],
     terms=["glyceryl trinitrate, lidocaine and morphine", "larger oral than IV doses", "Liver disease"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "High extraction", "note": "GTN, lidocaine, morphine", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Oral dose > IV", "note": "e.g. morphine", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Liver disease", "note": "less first pass: exposure ↑", "col": 2, "row": 0, "colour": "bad"}])

# u03-05
B.mk("u03-05", "pha-vd-examples", "blocks", "Small and large volumes of distribution",
     "Vd is an apparent volume: it can exceed total body water.",
     "Two columns. Small Vd, close to blood or extracellular volume: warfarin (highly protein bound), gentamicin (water-soluble, extracellular). Large Vd, many litres per kg: digoxin and amiodarone, extensively tissue-bound, needing large loading doses.",
     ["Small: warfarin, gentamicin.", "Large: digoxin, amiodarone."],
     terms=["small Vd", "large Vd", "warfarin", "gentamicin", "amiodarone", "apparent volume"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Small Vd", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Large Vd", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Stays in blood / ECF", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Bound in tissues", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Warfarin, gentamicin", "col": 0, "row": 2, "colour": "a3"},
             {"label": "Digoxin, amiodarone", "col": 1, "row": 2, "colour": "a2"}])

B.mk("u03-05", "pha-vd-factors", "radial", "What changes Vd",
     "Critical illness fluid shifts raise the Vd of water-soluble drugs such as aminoglycosides.",
     "Vd in the centre with five arms: lipid solubility; ionisation; plasma and tissue protein binding; body composition (obesity, oedema, dehydration); fluid shifts in critical illness.",
     ["Lipid solubility.", "Ionisation.", "Protein binding.", "Body composition.", "Critical illness."],
     terms=["Lipid solubility", "ionisation", "protein binding", "body composition", "Fluid shifts in critical illness"],
     count=6, inward=True, centre={"label": "Vd"},
     arms=spread([{"label": "Lipid solubility"}, {"label": "Ionisation"}, {"label": "Protein binding"}, {"label": "Body composition", "note": "obesity, oedema"}, {"label": "Critical illness"}]))

# u03-06
B.mk("u03-06", "pha-free-bound", "blocks", "Bound and free drug",
     "Acidic drugs bind mainly to albumin; basic drugs often to alpha-1 acid glycoprotein.",
     "Bound drug is a reversible reservoir. Only free drug crosses membranes, acts at the target and is cleared.",
     ["Bound: reservoir.", "Free: acts, crosses, cleared."],
     terms=["Only free drug crosses membranes", "reservoir", "albumin", "alpha-1 acid glycoprotein"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Bound", "note": "albumin (acids), AAG (bases)", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Free", "note": "the active fraction", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Reversible reservoir", "col": 0, "row": 1, "colour": "muted"},
             {"label": "Crosses, acts, cleared", "col": 1, "row": 1, "colour": "a1"}])

B.mk("u03-06", "pha-low-albumin-phenytoin", "blocks", "Low albumin and phenytoin, illustrated",
     "Illustrative numbers. A 'normal' total level can hide a high free level.",
     "Normal albumin: total phenytoin 15 mg/L, about 10% free, so free 1.5 mg/L. Low albumin: total only 10 mg/L (looks lower), but about 20% free, so free 2 mg/L: more active drug despite a lower total. Measure free levels or adjust.",
     ["Normal albumin: free 1.5.", "Low albumin: total lower, free higher.", "Measure free drug."],
     terms=["Low albumin", "free fraction", "phenytoin levels need adjusting or measuring as free drug"],
     cols=3, rows=3, cover=True, rowH=56, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Normal albumin", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Low albumin", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Total level", "col": 0, "row": 1, "colour": "muted"},
             {"label": "15 mg/L", "col": 1, "row": 1, "colour": "a3"},
             {"label": "10 mg/L", "col": 2, "row": 1, "colour": "a2"},
             {"label": "Free (active)", "col": 0, "row": 2, "colour": "muted"},
             {"label": "10% → 1.5", "col": 1, "row": 2, "colour": "a3"},
             {"label": "20% → 2.0", "col": 2, "row": 2, "colour": "bad"}])

# u03-07
B.mk("u03-07", "pha-metabolite-types", "blocks", "When metabolism makes things active",
     "Slow and fast acetylators handle isoniazid differently.",
     "Four cases. Prodrugs activated by metabolism: codeine, clopidogrel, enalapril. Active metabolites accumulating in renal impairment: morphine-6-glucuronide. Toxic metabolites: paracetamol's NAPQI. Genetic variation: acetylation (isoniazid).",
     ["Prodrugs.", "Active metabolites.", "Toxic metabolites.", "Acetylator status."],
     terms=["Prodrugs", "Active metabolites", "morphine-6-glucuronide", "Toxic metabolites", "Acetylation"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Prodrugs", "note": "codeine, clopidogrel, enalapril", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Active metabolites", "note": "M6G builds up in CKD", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Toxic metabolites", "note": "NAPQI", "col": 0, "row": 1, "colour": "bad"},
             {"label": "Acetylation", "note": "slow vs fast: isoniazid", "col": 1, "row": 1, "colour": "a4"}])

B.mk("u03-07", "pha-phase-one-two", "process", "Phase I then phase II",
     "Some drugs go straight to phase II, such as morphine glucuronidation.",
     "A chain: lipid-soluble drug; phase I (oxidation by CYP450, reduction, hydrolysis; product may be more, less or differently active); phase II (conjugation with glucuronic acid, sulfate, glutathione, acetyl or methyl); inactive, water-soluble metabolite excreted.",
     ["Phase I: oxidation, reduction, hydrolysis.", "Phase II: conjugation.", "Water-soluble, excreted."],
     terms=["Phase I", "Phase II", "oxidation", "conjugation", "water-soluble"],
     kind="chain",
     steps=[{"label": "Lipid-soluble drug"}, {"label": "Phase I", "note": "CYP450 oxidation"}, {"label": "Phase II", "note": "conjugation"}, {"label": "Excreted", "note": "water-soluble"}])

# u03-08
B.mk("u03-08", "pha-cyp-table", "blocks", "The main CYP enzymes",
     "Inhibition acts within days; induction takes one to two weeks to develop and to wear off.",
     "Five enzymes. CYP3A4: about half of all drugs (simvastatin, ciclosporin, CCBs, some DOACs); inhibited by clarithromycin, itraconazole, ritonavir, grapefruit. CYP2D6: codeine, tramadol, antidepressants; inhibited by fluoxetine, paroxetine. CYP2C9: warfarin, phenytoin; fluconazole. CYP2C19: clopidogrel, PPIs. CYP1A2: theophylline, clozapine; inhibited by ciprofloxacin, induced by smoking.",
     ["3A4: half of drugs.", "2D6: codeine.", "2C9: warfarin.", "2C19: clopidogrel.", "1A2: clozapine, smoking."],
     terms=["CYP3A4", "CYP2D6", "CYP2C9", "CYP2C19", "CYP1A2", "ritonavir"],
     cols=3, rows=6, cover=True, rowH=50, narrowGrid=True, narrowRowH=64,
     blocks=[{"label": "Enzyme", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Substrates", "col": 1, "row": 0, "colour": "muted"},
             {"label": "Inhibitor (↑ level)", "col": 2, "row": 0, "colour": "muted"},
             {"label": "CYP3A4", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Simvastatin, ciclosporin", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Clarithromycin, ritonavir", "col": 2, "row": 1, "colour": "a1"},
             {"label": "CYP2D6", "col": 0, "row": 2, "colour": "a3"},
             {"label": "Codeine, tramadol", "col": 1, "row": 2, "colour": "a3"},
             {"label": "Fluoxetine, paroxetine", "col": 2, "row": 2, "colour": "a3"},
             {"label": "CYP2C9", "col": 0, "row": 3, "colour": "a4"},
             {"label": "Warfarin, phenytoin", "col": 1, "row": 3, "colour": "a4"},
             {"label": "Fluconazole", "col": 2, "row": 3, "colour": "a4"},
             {"label": "CYP2C19", "col": 0, "row": 4, "colour": "a5"},
             {"label": "Clopidogrel, PPIs", "col": 1, "row": 4, "colour": "a5"},
             {"label": "(variable genetics)", "col": 2, "row": 4, "colour": "a5"},
             {"label": "CYP1A2", "col": 0, "row": 5, "colour": "a2"},
             {"label": "Theophylline, clozapine", "col": 1, "row": 5, "colour": "a2"},
             {"label": "Ciprofloxacin", "col": 2, "row": 5, "colour": "a2"}])

B.mk("u03-08", "pha-stop-smoking-1a2", "process", "Stopping smoking and clozapine",
     "Tobacco smoke (not nicotine) induces CYP1A2: plan ahead with the mental health team.",
     "A chain: smoking induces CYP1A2; clozapine and theophylline are cleared faster, so doses are higher; the person stops smoking; induction wears off over about one to two weeks; levels rise sharply, risking toxicity; monitor levels and reduce the dose.",
     ["Smoking induces 1A2.", "Stop smoking.", "Induction fades over 1–2 weeks.", "Clozapine levels rise.", "Monitor, reduce dose."],
     terms=["Stopping smoking", "CYP1A2 induction", "clozapine and theophylline levels can rise sharply", "one to two weeks"],
     kind="chain", end="monitor levels; reduce dose",
     steps=[{"label": "Smoking", "note": "induces CYP1A2"}, {"label": "Stops smoking"}, {"label": "Induction fades", "note": "1–2 weeks"}, {"label": "Levels rise", "note": "clozapine, theophylline"}])

# u03-09
B.mk("u03-09", "pha-renal-handling", "process", "Three renal processes",
     "Trimethoprim blocks creatinine secretion: creatinine rises without true kidney damage.",
     "A chain along the nephron: filtration at the glomerulus (only unbound drug; depends on GFR); secretion in the proximal tubule (active, saturable, inhibited by probenecid for penicillin); reabsorption of lipid-soluble, un-ionised drug (urine pH matters: alkaline urine speeds salicylate excretion).",
     ["Filtration: unbound, GFR.", "Secretion: active, inhibitable.", "Reabsorption: un-ionised, pH-dependent."],
     terms=["Filtration", "Secretion", "Reabsorption", "probenecid", "trimethoprim", "alkalinising the urine"],
     kind="chain", end="urine",
     steps=[{"label": "Filtration", "note": "unbound; GFR"}, {"label": "Secretion", "note": "proximal tubule; probenecid"}, {"label": "Reabsorption", "note": "un-ionised; urine pH"}])

B.mk("u03-09", "pha-renal-accumulate", "radial", "Drugs that accumulate when kidneys fail",
     "Adjust using creatinine clearance or eGFR as the BNF and SPC advise.",
     "Renal impairment in the centre with seven arms: aminoglycosides; vancomycin; lithium; digoxin; metformin; many DOACs; gabapentin and pregabalin.",
     ["Aminoglycosides.", "Vancomycin.", "Lithium.", "Digoxin.", "Metformin.", "DOACs.", "Gabapentinoids."],
     terms=["aminoglycosides", "vancomycin", "lithium", "digoxin", "metformin", "DOACs", "pregabalin"],
     count=8, inward=False, centre={"label": "Kidneys fail", "note": "these accumulate"},
     arms=spread([{"label": "Aminoglycosides"}, {"label": "Vancomycin"}, {"label": "Lithium"}, {"label": "Digoxin"},
                  {"label": "Metformin"}, {"label": "DOACs"}, {"label": "Gabapentinoids"}]))

B.mk("u03-09", "pha-lithium-sodium", "process", "Lithium is handled like sodium",
     "Dehydration, diuretics and low salt intake all push lithium up.",
     "A chain: dehydration, diuretics or low sodium intake; the kidney holds on to sodium; lithium is reabsorbed with it; lithium level rises; toxicity.",
     ["Dehydration or diuretics.", "Sodium retained.", "Lithium reabsorbed.", "Toxicity."],
     terms=["Lithium", "handled like sodium", "dehydration, diuretics and low sodium intake"],
     kind="chain", end="toxicity: check level, stop and seek advice",
     steps=[{"label": "Dehydration, diuretic"}, {"label": "Kidney keeps Na⁺"}, {"label": "Lithium reabsorbed"}, {"label": "Level ↑"}])

# u03-10
B.mk("u03-10", "pha-enterohepatic", "process", "Enterohepatic recycling",
     "Recycling prolongs half-life and can give a second peak.",
     "A cycle: the liver conjugates the drug (glucuronide); it is secreted into bile; gut bacteria remove the glucuronide; the parent drug is reabsorbed; it returns to the liver in the portal blood.",
     ["Liver conjugates.", "Into bile.", "Bacteria deconjugate.", "Reabsorbed.", "Back to liver."],
     terms=["glucuronide conjugates", "bile", "bacteria can remove the glucuronide", "reabsorbed"],
     kind="cycle",
     steps=[{"label": "Liver", "note": "glucuronidates"}, {"label": "Bile"}, {"label": "Gut bacteria", "note": "remove glucuronide"}, {"label": "Reabsorbed"}, {"label": "Portal blood"}])

B.mk("u03-10", "pha-second-peak", "graph", "The second peak",
     "Illustrative curve for a drug that recycles, such as mycophenolate.",
     "Concentration against time after an oral dose. A first peak at about 2 hours falls away, then a second, smaller peak appears around 8 hours as drug excreted in bile is reabsorbed from the gut.",
     ["First peak: absorption.", "Second peak: recycled drug."],
     terms=["second peak", "mycophenolate", "concentration-time curve"],
     labelHalo=True, range={"x": [0, 16], "y": [0, 5]}, ticks=[[2, 4, 6, 8, 10, 12, 14, 16], [1, 2, 3, 4, 5]], grid=[2, 1], height=[280, 260], xLabelBelow=True,
     axisLabels=["hours", "concentration"],
     curves=[{"expr": "6.25*(exp(-0.2*x)-exp(-x))+1.4*exp(-((x-8)^2)/2)", "domain": [0, 16], "colour": "a1", "width": 3}],
     points=[{"x": 2, "y": 3.35, "label": "absorption peak", "anchor": "start", "dx": 8, "dy": -10, "colour": "a1"},
             {"x": 8, "y": 2.65, "label": "recycled drug", "anchor": "start", "dx": 8, "dy": -12, "colour": "a2"}],
     checks=[{"type": "value", "expr": "6.25*(exp(-0.2*x)-exp(-x))+1.4*exp(-((x-8)^2)/2)", "x": 8, "between": [2.5, 2.8], "name": "second peak"}])

# u03-11
B.mk("u03-11", "pha-clearance-worked", "blocks", "Clearance and the maintenance dose, worked",
     "Illustrative numbers. Halve the clearance and you need half the dose for the same level.",
     "Rate in = rate out at steady state: dose rate × F = CL × Css. With CL 5 L/h, target Css 10 mg/L and F 1: dose rate 50 mg/h. If renal clearance halves to 2.5 L/h (drug cleared only by kidneys): 25 mg/h gives the same level.",
     ["Dose rate × F = CL × Css.", "CL 5, Css 10 → 50 mg/h.", "CL halves → 25 mg/h."],
     terms=["dose rate × F = CL × Css", "CL × Css ÷ F", "halve the clearance"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Dose rate × F = CL × Css", "col": 0, "row": 0, "cs": 3, "colour": "a1"},
             {"label": "CL 5 L/h, Css 10 mg/L", "col": 0, "row": 1, "colour": "muted"},
             {"label": "→ 50 mg/h", "col": 1, "row": 1, "colour": "a3"},
             {"label": "CL halves → 25 mg/h", "col": 2, "row": 1, "colour": "good"}])

B.mk("u03-11", "pha-hepatic-extraction", "blocks", "High- and low-extraction drugs",
     "Heart failure cuts liver blood flow, so high-extraction drugs accumulate.",
     "Two columns. High extraction (lidocaine, propranolol): clearance depends on liver blood flow. Low extraction: clearance depends on enzyme activity and protein binding, so inhibitors, inducers and genetics matter most.",
     ["High: blood flow.", "Low: enzymes, binding."],
     terms=["high-extraction drugs", "low-extraction drugs", "liver blood flow", "enzyme activity and protein binding"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "High extraction", "note": "lidocaine, propranolol", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Low extraction", "note": "most drugs", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Limited by blood flow", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Limited by enzymes, binding", "col": 1, "row": 1, "colour": "a3"}])

# u03-12
B.mk("u03-12", "pha-half-lives-left", "blocks", "What's left after each half-life",
     "Steady state, and near-complete elimination, take about 4 to 5 half-lives.",
     "Fraction remaining: after 1 half-life 50%; 2, 25%; 3, 12.5%; 4, about 6%; 5, about 3%.",
     ["1: 50%.", "2: 25%.", "3: 12.5%.", "4: 6%.", "5: 3%."],
     terms=["After one half-life 50% remains", "12.5%", "about 3%", "4 to 5 half-lives"],
     cols=5, rows=1, cover=True, rowH=100,
     blocks=[{"label": "1 t½", "note": "50%", "col": 0, "row": 0, "colour": "a1"},
             {"label": "2 t½", "note": "25%", "col": 1, "row": 0, "colour": "a1"},
             {"label": "3 t½", "note": "12.5%", "col": 2, "row": 0, "colour": "a3"},
             {"label": "4 t½", "note": "≈6%", "col": 3, "row": 0, "colour": "a3"},
             {"label": "5 t½", "note": "≈3%: essentially gone", "col": 4, "row": 0, "colour": "good"}])

B.mk("u03-12", "pha-k-worked", "blocks", "Half-life, k and Vd/CL, worked",
     "A long half-life can come from slow clearance, a large Vd, or both (amiodarone).",
     "Two relationships. t½ = 0.693 × Vd ÷ CL. k = 0.693 ÷ t½: a half-life of 6 hours gives k = 0.116 per hour, so about 11% of the drug in the body is eliminated each hour.",
     ["t½ = 0.693 × Vd ÷ CL.", "t½ 6 h → k 0.116/h.", "≈11% per hour."],
     terms=["t½ = 0.693 × Vd ÷ CL", "k = 0.693 ÷ 6 = 0.116 per hour", "about 11%"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "t½ = 0.693 × Vd ÷ CL", "col": 0, "row": 0, "cs": 3, "colour": "a1"},
             {"label": "t½ = 6 h", "col": 0, "row": 1, "colour": "muted"},
             {"label": "k = 0.693 ÷ 6 = 0.116 /h", "col": 1, "row": 1, "colour": "a3"},
             {"label": "≈11% lost each hour", "col": 2, "row": 1, "colour": "good"}])

# u03-13
B.mk("u03-13", "pha-accumulation", "graph", "Accumulating to steady state",
     "Illustrative: a 10 mg/L-equivalent IV dose every half-life (12 h). Peaks and troughs climb, then level off.",
     "Concentration against time with a dose every 12 hours and a half-life of 12 hours. The first dose peaks at 10 and falls to 5; each dose adds to what remains, so peaks rise (15, 17.5, …) towards 20 and troughs towards 10. After about 4 to 5 half-lives (48 to 60 hours) the pattern repeats: steady state, averaging about 14 mg/L.",
     ["Each dose adds to what's left.", "Steady state after 4–5 half-lives.", "Peaks and troughs level off."],
     terms=["steady state", "4 to 5 half-lives", "peak and trough", "Accumulation"],
     labelHalo=True, range={"x": [0, 96], "y": [0, 22]}, ticks=[[12, 24, 36, 48, 60, 72, 84, 96], [5, 10, 15, 20]], grid=[12, 5], height=[300, 280], xLabelBelow=True,
     axisLabels=["hours (dose every 12 h)", "concentration (mg/L)"],
     curves=[{"expr": "10*exp(-0.05776*(x-12*floor(x/12)))*(1-0.5^(floor(x/12)+1))/0.5", "domain": [0, 95.9], "colour": "a1", "width": 2.5},
             {"expr": "14.4", "domain": [48, 96], "colour": "a3", "width": 2, "label": "average at steady state", "labelAt": [72, 21.4]}],
     checks=[{"type": "value", "expr": "10*exp(-0.05776*(x-12*floor(x/12)))*(1-0.5^(floor(x/12)+1))/0.5", "x": 12, "between": [14.9, 15.1], "name": "second peak 15"}])

B.mk("u03-13", "pha-ss-rules", "blocks", "Three steady-state rules",
     "After any dose change, wait 4 to 5 half-lives before judging the new level.",
     "Time to steady state depends only on half-life (4 to 5 half-lives), not dose or interval. The average level depends on dose rate and clearance: Css = F × dose rate ÷ CL, so doubling the dose doubles the level. Fluctuation falls with smaller, more frequent doses or modified release.",
     ["Time: half-life only.", "Level: dose rate ÷ CL.", "Swing: dose frequency."],
     terms=["depends only on half-life", "Css = F × dose rate ÷ CL", "Doubling the dose doubles the steady-state level", "modified-release"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "How long?", "note": "4–5 half-lives; dose doesn't matter", "col": 0, "row": 0, "colour": "a1"},
             {"label": "How high?", "note": "Css = F × dose rate ÷ CL", "col": 1, "row": 0, "colour": "a3"},
             {"label": "How much swing?", "note": "smaller, more frequent doses; MR", "col": 2, "row": 0, "colour": "a4"}])

# u03-14
B.mk("u03-14", "pha-loading-worked", "blocks", "Loading and maintenance doses, worked",
     "Illustrative numbers from the lesson.",
     "Loading dose = Ctarget × Vd ÷ F = 10 mg/L × 50 L ÷ 1 = 500 mg. Maintenance dose rate = CL × Ctarget ÷ F = 5 L/h × 10 mg/L = 50 mg/h.",
     ["LD = C × Vd ÷ F = 500 mg.", "MD = CL × C ÷ F = 50 mg/h."],
     terms=["Loading dose = Ctarget × Vd ÷ F", "Maintenance dose", "500 mg", "50 mg/h"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Loading dose", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Maintenance rate", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Ctarget × Vd ÷ F", "col": 0, "row": 1, "colour": "a1"},
             {"label": "CL × Ctarget ÷ F", "col": 1, "row": 1, "colour": "a3"},
             {"label": "10 × 50 = 500 mg", "col": 0, "row": 2, "colour": "good"},
             {"label": "5 × 10 = 50 mg/h", "col": 1, "row": 2, "colour": "good"}])

B.mk("u03-14", "pha-load-maint-renal", "blocks", "What renal impairment changes",
     "Check whether a loading dose is still appropriate if the person already takes the drug.",
     "Two columns. Loading dose depends on Vd, which renal impairment rarely changes: usually keep it. Maintenance dose depends on clearance: reduce the dose or extend the interval as the BNF or SPC advises.",
     ["Loading: Vd → keep.", "Maintenance: CL → reduce."],
     terms=["Loading doses depend on Vd", "Maintenance doses depend on clearance", "renal or hepatic impairment"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Loading dose", "note": "depends on Vd", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Maintenance dose", "note": "depends on CL", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Usually unchanged", "col": 0, "row": 1, "colour": "good"},
             {"label": "Reduce or extend interval", "col": 1, "row": 1, "colour": "a2"}])

# u03-15
B.mk("u03-15", "pha-first-zero-order", "graph", "First-order and zero-order elimination",
     "Illustrative. Alcohol is zero order at most intakes; phenytoin becomes so in its therapeutic range.",
     "Amount remaining against time from 100 units. First order: a constant fraction lost per hour, an exponential curve with a constant half-life of 4 hours. Zero order: a constant amount lost per hour (10 units), a straight line reaching zero at 10 hours.",
     ["First order: constant fraction.", "Zero order: constant amount.", "Saturation turns first into zero."],
     terms=["first-order", "constant fraction", "zero order", "Michaelis-Menten"],
     labelHalo=True, range={"x": [0, 16], "y": [0, 110]}, ticks=[[2, 4, 6, 8, 10, 12, 14, 16], [25, 50, 75, 100]], grid=[2, 25], height=[300, 280], xLabelBelow=True,
     axisLabels=["hours", "amount remaining"],
     curves=[{"expr": "100*0.5^(x/4)", "domain": [0, 16], "colour": "a1", "width": 3, "label": "first order", "labelAt": [12, 22]},
             {"expr": "100-10*x", "domain": [0, 10], "colour": "a2", "width": 3, "label": "zero order", "labelAt": [3.6, 74]}],
     checks=[{"type": "value", "expr": "100*0.5^(x/4)", "x": 4, "between": [49.9, 50.1], "name": "t½ 4 h"}])

B.mk("u03-15", "pha-linear-nonlinear", "blocks", "Linear or saturable",
     "Change phenytoin doses in small steps and recheck at the new steady state, which takes longer at higher levels.",
     "Two columns. Linear (first order): constant fraction eliminated, constant half-life; doubling the dose doubles the level. Non-linear (saturable): enzymes saturate, elimination approaches a maximum; a small dose rise causes a large level rise; half-life lengthens. Examples: phenytoin, alcohol, high-dose aspirin.",
     ["Linear: proportional.", "Saturable: disproportionate.", "Phenytoin, alcohol, aspirin."],
     terms=["Linear (first-order)", "Non-linear (saturable)", "half-life lengthens", "phenytoin", "alcohol", "aspirin"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Linear", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Saturable", "col": 1, "row": 0, "colour": "a2"},
             {"label": "2 × dose = 2 × level", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Small rise → big jump", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Constant half-life", "col": 0, "row": 2, "colour": "a1"},
             {"label": "Phenytoin, alcohol, aspirin", "col": 1, "row": 2, "colour": "a2"}])

# u03-16
B.mk("u03-16", "pha-two-compartment", "graph", "Distribution phase and elimination phase",
     "Illustrative. A digoxin level taken before 6 hours overestimates the tissue level.",
     "Concentration against time after an IV dose of a two-compartment drug. A steep early fall (alpha, distribution phase) as drug moves into tissues, then a slow decline (beta, elimination phase). Sample only after distribution is complete.",
     ["Alpha: distribution.", "Beta: elimination.", "Sample after 6 h (digoxin)."],
     terms=["Two compartments", "alpha phase", "beta phase", "at least 6 hours after a dose"],
     labelHalo=True, range={"x": [0, 24], "y": [0, 100]}, ticks=[[6, 12, 18, 24], [25, 50, 75, 100]], grid=[6, 25], height=[300, 280], xLabelBelow=True,
     axisLabels=["hours after IV dose", "concentration"],
     curves=[{"expr": "75*exp(-0.9*x)+25*exp(-0.06*x)", "domain": [0, 24], "colour": "a1", "width": 3}],
     points=[{"x": 1.2, "y": 51, "label": "alpha: distribution", "anchor": "start", "dx": 10, "dy": -6, "colour": "a2"},
             {"x": 14, "y": 10.8, "label": "beta: elimination", "anchor": "start", "dx": 6, "dy": -14, "colour": "a3"}],
     marks=[{"x": 6, "to": 60}],
     checks=[{"type": "value", "expr": "75*exp(-0.9*x)+25*exp(-0.06*x)", "x": 0, "between": [99.9, 100.1], "name": "C0"}])

B.mk("u03-16", "pha-compartments", "blocks", "Central and peripheral compartments",
     "Rapid IV injection can give high early levels in heart or brain: one reason some drugs are given slowly.",
     "Two compartments. Central: blood and well-perfused organs; drug arrives first. Peripheral: less perfused tissues; drug arrives later. Drugs acting in tissues reach their target only after distribution.",
     ["Central: blood, well-perfused organs.", "Peripheral: less perfused tissues."],
     terms=["central compartment", "peripheral one", "well-perfused organs", "given slowly"],
     cols=2, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Central", "note": "blood, heart, brain, liver, kidney: fast", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Peripheral", "note": "fat, muscle, less perfused: slow", "col": 1, "row": 0, "colour": "a3"}])

# u03-17
B.mk("u03-17", "pha-interpret-level", "radial", "Before you act on a level",
     "Treat the patient, not the number.",
     "A drug level in the centre with four questions: timing (trough, peak, lithium 12 hours, digoxin at least 6 hours); steady state since the last change; adherence and dose history; patient factors (renal function, albumin, interactions, toxicity symptoms).",
     ["Timing.", "Steady state.", "Adherence.", "Patient factors."],
     terms=["Timing", "Steady state", "Adherence and dose history", "Patient factors", "Treat the patient, not the number"],
     count=5, centre={"label": "Level", "note": "interpret, don't just read"},
     arms=spread([{"label": "Timing", "note": "trough, 6 h, 12 h"}, {"label": "Steady state?"}, {"label": "Adherence"}, {"label": "Patient", "note": "kidney, albumin, drugs"}], 45))

B.mk("u03-17", "pha-tdm-not-needed", "blocks", "When you measure the effect instead",
     "TDM isn't useful when the effect can be measured directly.",
     "Three examples where the effect is measured: antihypertensives, blood pressure; warfarin, INR; antidiabetic drugs, glucose.",
     ["BP.", "INR.", "Glucose."],
     terms=["TDM isn't useful when effect can be measured directly", "INR for warfarin", "glucose"],
     cols=3, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Antihypertensive", "note": "measure BP", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Warfarin", "note": "measure INR", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Diabetes drugs", "note": "measure glucose", "col": 2, "row": 0, "colour": "a4"}])

# u03-18
B.mk("u03-18", "pha-renal-pk-changes", "blocks", "How renal impairment changes PK",
     "Keep loading doses; reduce maintenance doses or extend intervals.",
     "Three changes. Elimination: renally excreted drugs and active metabolites accumulate (gentamicin, lithium, M6G, DOACs, metformin, gabapentin). Distribution and binding: uraemia reduces binding of some acidic drugs; fluid overload changes Vd. Sensitivity: some drugs, such as sedatives, have greater effects.",
     ["Elimination ↓.", "Binding, Vd change.", "Sensitivity ↑."],
     terms=["Elimination", "uraemia reduces binding", "Sensitivity", "morphine-6-glucuronide"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Elimination ↓", "note": "gentamicin, lithium, M6G, DOACs, metformin", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Binding, Vd", "note": "uraemia; fluid overload", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Sensitivity ↑", "note": "sedatives", "col": 2, "row": 0, "colour": "a4"}])

# u03-19
B.mk("u03-19", "pha-hepatic-pk-changes", "radial", "How liver disease changes drug handling",
     "No marker equals creatinine clearance: start low, go slow.",
     "Liver impairment in the centre with five arms: less enzyme activity and blood flow; portosystemic shunting raises the bioavailability of high first-pass drugs; low albumin increases free fractions; impaired clotting increases bleeding with anticoagulants; sensitivity to sedatives and opioids (encephalopathy).",
     ["Metabolism ↓.", "Shunting: F ↑.", "Low albumin.", "Bleeding.", "Encephalopathy."],
     terms=["portosystemic shunting", "low albumin increases free fractions", "Coagulation", "encephalopathy", "Start low, go slow"],
     count=6, inward=False, centre={"label": "Liver impairment"},
     arms=spread([{"label": "Metabolism ↓"}, {"label": "Shunting", "note": "first-pass drugs: F ↑"}, {"label": "Albumin ↓", "note": "free drug ↑"},
                  {"label": "Clotting ↓", "note": "bleeding"}, {"label": "Sedatives", "note": "encephalopathy"}]))

# u03-20
B.mk("u03-20", "pha-noyes-whitney", "blocks", "Noyes–Whitney: what speeds dissolution",
     "A drug must be in solution to be absorbed.",
     "Dissolution rate ∝ surface area × (saturated solubility − concentration in solution) ÷ diffusion layer thickness. Levers: smaller particles (more surface area); salts or more soluble forms (higher solubility); better wetting.",
     ["Rate ∝ A × (Cs − C) ÷ h.", "Smaller particles.", "Salts.", "Wetting."],
     terms=["Noyes-Whitney equation", "surface area", "saturated solubility", "diffusion layer thickness", "reducing particle size"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Rate ∝ A × (Cs − C) ÷ h", "col": 0, "row": 0, "cs": 3, "colour": "a1"},
             {"label": "Smaller particles", "note": "A ↑", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Salts, soluble forms", "note": "Cs ↑", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Better wetting", "col": 2, "row": 1, "colour": "a3"}])

B.mk("u03-20", "pha-bcs", "blocks", "The Biopharmaceutics Classification System",
     "Class II drugs depend most on formulation.",
     "A two-by-two grid of solubility against permeability. Class I: high solubility, high permeability; absorption usually good. Class II: low solubility, high permeability; dissolution limits. Class III: high solubility, low permeability; permeability limits. Class IV: both low; absorption difficult.",
     ["I: good.", "II: dissolution-limited.", "III: permeability-limited.", "IV: difficult."],
     terms=["Class I", "Class II", "Class III", "Class IV", "high solubility, high permeability"],
     cols=3, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"},
             {"label": "High solubility", "col": 1, "row": 0, "colour": "muted"},
             {"label": "Low solubility", "col": 2, "row": 0, "colour": "muted"},
             {"label": "High permeability", "col": 0, "row": 1, "colour": "muted"},
             {"label": "I: good", "col": 1, "row": 1, "colour": "good"},
             {"label": "II: dissolution limits", "col": 2, "row": 1, "colour": "a3"},
             {"label": "Low permeability", "col": 0, "row": 2, "colour": "muted"},
             {"label": "III: permeability limits", "col": 1, "row": 2, "colour": "a3"},
             {"label": "IV: difficult", "col": 2, "row": 2, "colour": "bad"}])

# u03-21
B.mk("u03-21", "pha-be-limits", "graph", "Passing the bioequivalence test",
     "Illustrative ratios. The 90% CI of test ÷ reference must sit wholly within 80–125%.",
     "Three generic products, each a 90% confidence interval for the AUC ratio. A: 92 to 106%, inside 80–125%: bioequivalent. B: 85 to 130%, crosses 125%: fails. C: 76 to 95%, crosses 80%: fails.",
     ["Whole CI inside 80–125%: pass.", "Crosses a limit: fail."],
     terms=["90% confidence interval", "80% to 125%", "AUC (extent) and Cmax (rate)"],
     labelHalo=True, range={"x": [70, 140], "y": [0, 4]}, ticks=[[80, 100, 125], []], grid=[10, 1], height=[240, 240], xLabelBelow=True,
     axisLabels=["test ÷ reference (%)", ""],
     curves=[{"expr": "3", "domain": [92, 106], "colour": "good", "width": 3},
             {"expr": "2", "domain": [85, 130], "colour": "bad", "width": 3},
             {"expr": "1", "domain": [76, 95], "colour": "bad", "width": 3}],
     points=[{"x": 99, "y": 3, "label": "A: pass", "anchor": "start", "dx": 4, "dy": -12, "colour": "good"},
             {"x": 105, "y": 2, "label": "B: fails (>125)", "anchor": "start", "dx": 4, "dy": -12, "colour": "bad"},
             {"x": 85, "y": 1, "label": "C: fails (<80)", "anchor": "start", "dx": 4, "dy": -12, "colour": "bad"}],
     marks=[{"x": 80, "to": 4}, {"x": 125, "to": 4}],
     checks=[{"type": "value", "expr": "3", "x": 100, "between": [2.99, 3.01], "name": "A row"}])

B.mk("u03-21", "pha-keep-brand", "blocks", "When to keep the same product",
     "For most medicines bioequivalent generics are interchangeable.",
     "Four groups kept to one product or brand: MHRA category 1 antiepileptics (phenytoin, carbamazepine, phenobarbital, primidone); ciclosporin, tacrolimus and lithium; some modified-release products (nifedipine, theophylline) and inhalers; biological medicines.",
     ["Category 1 antiepileptics.", "Ciclosporin, tacrolimus, lithium.", "Some MR products, inhalers.", "Biologicals."],
     terms=["category 1", "phenytoin, carbamazepine, phenobarbital and primidone", "Ciclosporin, tacrolimus and lithium", "inhalers", "Biological medicines"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Category 1 antiepileptics", "note": "phenytoin, carbamazepine, phenobarbital, primidone", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Ciclosporin, tacrolimus, lithium", "note": "by brand", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Some MR products, inhalers", "note": "nifedipine, theophylline", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Biologicals", "note": "by brand", "col": 1, "row": 1, "colour": "a4"}])

R = [("u03-01", "nurs-pk-pd", "Pharmacokinetics and pharmacodynamics"),
     ("u03-02", "nurs-routes", "Routes of administration and absorption"),
     ("u03-04", "med-bioavailability", "Bioavailability and first-pass metabolism"),
     ("u03-05", "nurs-distribution-factors", "What decides where a drug goes"),
     ("u03-07", "nurs-metabolism-phases", "How the liver metabolises drugs"),
     ("u03-08", "med-p450", "CYP450 inducers and inhibitors"),
     ("u03-12", "med-half-life", "Elimination after a single dose"),
     ("u03-13", "nurs-steady-state", "Regular doses build up to a steady state"),
     ("u03-15", "med-phenytoin-curve", "Why phenytoin levels jump"),
     ("u03-17", "med-tdm-drugs", "Drugs we measure, and why"),
     ("u03-17", "med-level-action", "Acting on a drug level"),
     ("u03-18", "med-cockcroft-gault", "Cockcroft–Gault, worked"),
     ("u03-18", "med-sick-day", "Sick day rules"),
     ("u03-19", "med-liver-prescribing", "Prescribing in liver disease")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
