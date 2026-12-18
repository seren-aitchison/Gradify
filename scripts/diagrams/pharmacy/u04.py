"""Pharmacy 4, medicinal and pharmaceutical chemistry."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u04")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def ionised_acid(pka):
    return f"100/(1+10^({pka}-x))"


def ionised_base(pka):
    return f"100/(1+10^(x-{pka}))"


# u04-01
B.mk("u04-01", "pha-groups-roles", "blocks", "Functional groups and what they do",
     "Read a structure group by group to predict binding, solubility and metabolism.",
     "Six groups. Hydroxyl: hydrogen bond donor and acceptor; phenols oxidise and are glucuronidated. Carboxylic acid: pKa about 3 to 5, ionised at plasma pH, forms salts. Amines: basic, protonated, ionic bond with aspartate. Esters and amides: acceptors; esters hydrolyse readily, amides more slowly. Aromatic rings: flat, lipophilic, pi-stacking. Halogens: more lipophilic, block metabolism.",
     ["Hydroxyl.", "Carboxylic acid.", "Amine.", "Ester, amide.", "Aromatic ring.", "Halogen."],
     terms=["Hydroxyl", "Carboxylic acid", "Amines", "Esters", "Aromatic rings", "Halogens"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Hydroxyl", "note": "H-bonds; phenols oxidise", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Carboxylic acid", "note": "pKa 3–5; ionised; salts", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Amine", "note": "basic; ionic bond to Asp", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Ester, amide", "note": "esters hydrolyse faster", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Aromatic ring", "note": "lipophilic; pi-stacking", "col": 1, "row": 1, "colour": "a5"},
             {"label": "Halogen", "note": "lipophilic; blocks metabolism", "col": 2, "row": 1, "colour": "muted"}])

B.mk("u04-01", "pha-group-predicts", "blocks", "From a group to a practical problem",
     "Spot the group, predict the problem.",
     "Four predictions. Carboxylic acid: binds albumin and may be displaced by other acidic drugs. Phenol or catechol: oxidation, so protect from light. Ester: hydrolysis in liquid formulations. Basic amine: can form a soluble hydrochloride salt for injection.",
     ["Acid → albumin binding.", "Catechol → oxidation.", "Ester → hydrolysis.", "Amine → HCl salt."],
     terms=["carboxylic acid suggests the drug will bind albumin", "catechol warns of oxidation", "An ester points to hydrolysis", "soluble hydrochloride salt"],
     cols=2, rows=4, cover=True, rowH=54, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "Carboxylic acid", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Albumin binding; displacement", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Phenol, catechol", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Oxidation: protect from light", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Ester", "col": 0, "row": 2, "colour": "a4"},
             {"label": "Hydrolysis in liquids", "col": 1, "row": 2, "colour": "a4"},
             {"label": "Basic amine", "col": 0, "row": 3, "colour": "a3"},
             {"label": "Soluble HCl salt for injection", "col": 1, "row": 3, "colour": "a3"}])

# u04-02
B.mk("u04-02", "pha-ionisation-curves", "graph", "Ionisation against pH",
     "At pH = pKa the drug is 50% ionised; each pH unit away changes the ratio tenfold.",
     "Percent ionised against pH. A weak acid with pKa 3.5 (like aspirin) is un-ionised at low pH and becomes ionised as pH rises past 3.5. A weak base with pKa 9.5 is ionised at low pH and becomes un-ionised as pH rises past 9.5. Both cross 50% at their pKa.",
     ["Acid: ionised above its pKa.", "Base: ionised below its pKa.", "50% at pH = pKa."],
     terms=["50% ionised", "weak acid", "weak base", "Each pH unit away from the pKa"],
     labelHalo=True, range={"x": [0, 14], "y": [0, 100]}, ticks=[[2, 4, 6, 8, 10, 12, 14], [25, 50, 75, 100]], grid=[1, 25], height=[300, 280], xLabelBelow=True,
     axisLabels=["pH", "% ionised"],
     curves=[{"expr": ionised_acid(3.5), "domain": [0, 14], "colour": "a1", "width": 3, "label": "weak acid, pKa 3.5", "labelAt": [5.2, 90]},
             {"expr": ionised_base(9.5), "domain": [0, 14], "colour": "a2", "width": 3, "label": "weak base, pKa 9.5", "labelAt": [11.6, 70]}],
     points=[{"x": 3.5, "y": 50, "colour": "a1"}, {"x": 9.5, "y": 50, "colour": "a2"}],
     checks=[{"type": "value", "expr": ionised_acid(3.5), "x": 3.5, "between": [49.9, 50.1], "name": "acid 50% at pKa"},
             {"type": "value", "expr": ionised_acid(3.5), "x": 4.5, "between": [90.5, 91.5], "name": "one unit: 10:1"}])

B.mk("u04-02", "pha-acid-base-rules", "blocks", "Acid or base: which form where",
     "Choose salts to match: sodium salts for weak acids, hydrochloride salts for weak bases.",
     "A grid. Weak acid (aspirin, ibuprofen, warfarin, furosemide): un-ionised when pH < pKa, ionised when pH > pKa; sodium salts. Weak base (morphine, amitriptyline, propranolol): ionised when pH < pKa, un-ionised when pH > pKa; hydrochloride salts.",
     ["Acid: ionised above pKa.", "Base: ionised below pKa.", "Salts: Na for acids, HCl for bases."],
     terms=["Typical acidic drugs", "Typical basic drugs", "sodium salts for weak acids and hydrochloride salts for weak bases"],
     cols=3, rows=4, cover=True, rowH=54, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Weak acid", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Weak base", "col": 2, "row": 0, "colour": "a2"},
             {"label": "pH below pKa", "col": 0, "row": 1, "colour": "muted"},
             {"label": "Un-ionised", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Ionised (BH⁺)", "col": 2, "row": 1, "colour": "a2"},
             {"label": "pH above pKa", "col": 0, "row": 2, "colour": "muted"},
             {"label": "Ionised (A⁻)", "col": 1, "row": 2, "colour": "a1"},
             {"label": "Un-ionised", "col": 2, "row": 2, "colour": "a2"},
             {"label": "Examples", "col": 0, "row": 3, "colour": "muted"},
             {"label": "Aspirin, warfarin", "col": 1, "row": 3, "colour": "a1"},
             {"label": "Morphine, propranolol", "col": 2, "row": 3, "colour": "a2"}])

# u04-03
B.mk("u04-03", "pha-hh-worked", "process", "Henderson–Hasselbalch, worked",
     "Decide which form is ionised before you subtract.",
     "A chain for a weak acid with pKa 5.4 at pH 7.4: identify the ionised form (A− for an acid); subtract: pH − pKa = 2; ratio ionised to un-ionised = 10² = 100; percent ionised = 100 ÷ 101 × 100 ≈ 99%.",
     ["Ionised form: A⁻.", "pH − pKa = 2.", "Ratio 100 : 1.", "≈99% ionised."],
     terms=["pKa 5.4 at pH 7.4", "100 parts ionised to 1 part un-ionised", "Percent ionised equals ratio ÷ (ratio + 1) × 100"],
     kind="chain", end="≈99% ionised",
     steps=[{"label": "Acid: A⁻ is ionised"}, {"label": "pH − pKa", "note": "7.4 − 5.4 = 2"}, {"label": "Ratio", "note": "10² = 100 : 1"}, {"label": "% ionised", "note": "100 ÷ 101"}])

B.mk("u04-03", "pha-ion-trapping", "blocks", "Ion trapping",
     "Only the un-ionised form crosses membranes, so total drug piles up where it ionises more.",
     "Three uses. Urinary alkalinisation with sodium bicarbonate ionises salicylate and speeds its excretion in overdose. Acidic urine increases amphetamine excretion. Basic drugs concentrate in breast milk, which is slightly more acidic than plasma.",
     ["Alkaline urine: salicylate out.", "Acidic urine: amphetamine out.", "Bases into breast milk."],
     terms=["Urinary alkalinisation", "amphetamine excretion rises in acidic urine", "breast milk", "Weak acids concentrate in alkaline compartments"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Alkaline urine", "note": "traps acids: salicylate excreted", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Acidic urine", "note": "traps bases: amphetamine excreted", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Breast milk", "note": "slightly acidic: bases concentrate", "col": 2, "row": 0, "colour": "a3"}])

# u04-04
B.mk("u04-04", "pha-logp-scale", "blocks", "The log P scale",
     "Most oral drugs sit between log P 1 and 4.",
     "A scale of log P. Low (below about 0): very hydrophilic, poorly absorbed, injected (aminoglycosides). About 1 to 4: most oral drugs. High (above 5): poor water solubility, high protein binding, large Vd, accumulates in fat (amiodarone). Log P 3 means 1,000 times more in octanol than water.",
     ["Low: aminoglycosides, injected.", "1–4: most oral drugs.", "High: amiodarone, in fat."],
     terms=["log P", "1,000 times", "between about 1 and 4", "aminoglycosides", "amiodarone"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Hydrophilic", "note": "aminoglycosides: injected", "col": 0, "row": 0, "colour": "a1"},
             {"label": "log P 1–4", "note": "most oral drugs", "col": 1, "row": 0, "colour": "good"},
             {"label": "Very lipophilic", "note": "amiodarone: fat, long t½", "col": 2, "row": 0, "colour": "a2"}])

B.mk("u04-04", "pha-logp-logd", "blocks", "Log P or log D?",
     "For a drug that ionises at body pH, log D at pH 7.4 is the better guide.",
     "Two columns. Log P: octanol ÷ water for the un-ionised form only; a fixed number. Log D: includes ionised forms at a stated pH, usually 7.4; lower than log P for ionisable drugs. For an acid, log D falls as pH rises above the pKa; for a base, log D rises as pH increases.",
     ["Log P: un-ionised only.", "Log D: at a pH.", "Acid: falls as pH rises.", "Base: rises as pH rises."],
     terms=["log D", "un-ionised form", "log D falls as pH rises", "log D rises as pH increases"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Log P", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Log D (pH 7.4)", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Un-ionised form only", "col": 0, "row": 1, "colour": "a1"},
             {"label": "All forms at that pH", "col": 1, "row": 1, "colour": "a3"},
             {"label": "One fixed value", "col": 0, "row": 2, "colour": "a1"},
             {"label": "Acid ↓ / base ↑ as pH rises", "col": 1, "row": 2, "colour": "a3"}])

# u04-05
B.mk("u04-05", "pha-stereo-terms", "blocks", "Stereochemistry vocabulary",
     "Receptors and enzymes are chiral, so enantiomers can behave differently.",
     "Six terms. Enantiomers: non-superimposable mirror images, labelled R or S. Racemate: a 50:50 mixture. Diastereomers: stereoisomers that are not mirror images, with different physical properties. Eutomer: the more active enantiomer. Distomer: the less active. Single-enantiomer products: esomeprazole, escitalopram, levocetirizine.",
     ["Enantiomer.", "Racemate.", "Diastereomer.", "Eutomer.", "Distomer.", "Single enantiomer."],
     terms=["racemate", "Diastereomers", "eutomer", "distomer", "Single-enantiomer", "esomeprazole"],
     cols=3, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Enantiomers", "note": "mirror images; R or S", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Racemate", "note": "50 : 50 mixture", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Diastereomers", "note": "not mirror images", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Eutomer", "note": "more active form", "col": 0, "row": 1, "colour": "good"},
             {"label": "Distomer", "note": "less active form", "col": 1, "row": 1, "colour": "muted"},
             {"label": "Single enantiomer", "note": "esomeprazole, escitalopram", "col": 2, "row": 1, "colour": "a3"}])

B.mk("u04-05", "pha-warfarin-enantiomers", "blocks", "Warfarin's two enantiomers",
     "Interacting drugs can affect the two forms differently.",
     "Warfarin is given as a racemate. S-warfarin: more potent, metabolised mainly by CYP2C9. R-warfarin: less potent, metabolised by other enzymes.",
     ["Racemate.", "S: potent, CYP2C9.", "R: other enzymes."],
     terms=["Warfarin is given as a racemate", "S-warfarin is more potent", "CYP2C9", "R-warfarin"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "S-warfarin", "note": "more potent", "col": 0, "row": 0, "colour": "a2"},
             {"label": "R-warfarin", "note": "less potent", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Mainly CYP2C9", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Other enzymes", "col": 1, "row": 1, "colour": "a1"}])

# u04-06
B.mk("u04-06", "pha-sar-cycle", "process", "The SAR cycle",
     "Change one feature at a time so you know what caused the effect.",
     "A cycle: make an analogue changing one feature; test activity, selectivity and other properties; identify which groups are essential and which can change; design the next analogue.",
     ["Make analogue.", "Test.", "Find essential groups.", "Redesign."],
     terms=["analogues", "one feature at a time", "essential", "QSAR"],
     kind="cycle",
     steps=[{"label": "Make analogue", "note": "change one feature"}, {"label": "Test", "note": "activity, selectivity"}, {"label": "Analyse", "note": "essential groups?"}, {"label": "Redesign"}])

B.mk("u04-06", "pha-beta-blocker-sar", "process", "From isoprenaline to bisoprolol",
     "Each step kept the secondary amine and the hydroxyl needed to bind beta-adrenoceptors.",
     "A chain: adrenaline; a larger N-substituent gives beta selectivity (isoprenaline, salbutamol); an aryloxypropanolamine chain and new aromatic ring give an antagonist (propranolol); changed ring substituents give cardioselective drugs (atenolol, bisoprolol).",
     ["Adrenaline.", "Bigger N-group: isoprenaline.", "Aryloxypropanolamine: propranolol.", "Ring changes: atenolol, bisoprolol."],
     terms=["isoprenaline", "aryloxypropanolamine", "propranolol", "atenolol and bisoprolol", "secondary amine"],
     kind="chain", end="kept: secondary amine + hydroxyl",
     steps=[{"label": "Adrenaline"}, {"label": "Isoprenaline", "note": "bigger N-group: β"}, {"label": "Propranolol", "note": "aryloxypropanolamine"}, {"label": "Bisoprolol", "note": "cardioselective"}])

# u04-07
B.mk("u04-07", "pha-discovery-pipeline", "process", "Hit to candidate",
     "A target product profile states the desired dose, route, frequency and safety margin.",
     "A chain: hits from screening, fragments, natural products or computer design; a lead with reproducible activity; optimisation of potency, selectivity, ADME and toxicity (for example hERG); a candidate drug for preclinical and clinical development.",
     ["Hit.", "Lead.", "Optimise.", "Candidate."],
     terms=["Hits", "lead", "candidate drug", "target product profile"],
     kind="chain",
     steps=[{"label": "Hit", "note": "HTS, fragments"}, {"label": "Lead", "note": "reproducible"}, {"label": "Optimise", "note": "potency, ADME, hERG"}, {"label": "Candidate"}])

B.mk("u04-07", "pha-optimise-tradeoffs", "radial", "What lead optimisation balances",
     "Adding lipophilic groups may raise potency but also metabolism, protein binding and hERG risk.",
     "A lead in the centre with six properties tracked together: potency; selectivity; solubility; metabolic stability; permeability; early toxicity (hERG).",
     ["Potency.", "Selectivity.", "Solubility.", "Metabolic stability.", "Permeability.", "Toxicity."],
     terms=["potency, selectivity, solubility, metabolic stability, permeability", "hERG"],
     count=7, centre={"label": "Lead"},
     arms=spread([{"label": "Potency"}, {"label": "Selectivity"}, {"label": "Solubility"}, {"label": "Metabolic stability"}, {"label": "Permeability"}, {"label": "Toxicity", "note": "hERG → QT"}]))

# u04-08
B.mk("u04-08", "pha-prodrug-reasons", "blocks", "Why use a prodrug",
     "Activation is usually by esterases or CYP450 enzymes.",
     "Five reasons. Absorption: enalapril to enalaprilat. Bioavailability: valaciclovir to aciclovir. Crossing barriers: levodopa to dopamine. Solubility for injection: fosphenytoin. Prolonged action: depot esters.",
     ["Absorption.", "Bioavailability.", "Barriers.", "Solubility.", "Duration."],
     terms=["enalaprilat", "valaciclovir", "levodopa", "fosphenytoin", "depot esters"],
     cols=2, rows=5, cover=True, rowH=50, narrowGrid=True, narrowRowH=62,
     blocks=[{"label": "Absorption", "col": 0, "row": 0, "colour": "a1"}, {"label": "Enalapril → enalaprilat", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Bioavailability", "col": 0, "row": 1, "colour": "a3"}, {"label": "Valaciclovir → aciclovir", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Into the brain", "col": 0, "row": 2, "colour": "a4"}, {"label": "Levodopa → dopamine", "col": 1, "row": 2, "colour": "a4"},
             {"label": "Injectable solubility", "col": 0, "row": 3, "colour": "a5"}, {"label": "Fosphenytoin", "col": 1, "row": 3, "colour": "a5"},
             {"label": "Longer action", "col": 0, "row": 4, "colour": "a2"}, {"label": "Depot esters", "col": 1, "row": 4, "colour": "a2"}])

B.mk("u04-08", "pha-codeine-metabolisers", "blocks", "Codeine and CYP2D6 status",
     "UK: codeine is contraindicated for pain in children under 12 and in breastfeeding mothers.",
     "Three outcomes of the same dose. Poor metabolisers: little morphine, little benefit. Normal metabolisers: expected effect. Ultra-rapid metabolisers: dangerous amounts of morphine.",
     ["Poor: little effect.", "Normal.", "Ultra-rapid: toxicity."],
     terms=["ultra-rapid metabolisers", "poor metabolisers", "children under 12", "breastfeeding mothers"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Poor", "note": "little morphine: little benefit", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Normal", "note": "expected effect", "col": 1, "row": 0, "colour": "good"},
             {"label": "Ultra-rapid", "note": "too much morphine: danger", "col": 2, "row": 0, "colour": "bad"}])

# u04-09
B.mk("u04-09", "pha-bioisostere-examples", "blocks", "Bioisosteres in real drugs",
     "A group that mimics one property may differ in others that matter.",
     "Four swaps. Carboxylic acid to tetrazole (losartan): still acidic, more lipophilic, stable. H to F: blocks oxidation. Ester to amide (procaine to procainamide): slower hydrolysis, longer action. H to F on uracil (5-fluorouracil): accepted by enzymes, then blocks DNA synthesis.",
     ["COOH → tetrazole.", "H → F.", "Ester → amide.", "5-FU."],
     terms=["tetrazole", "Fluorine", "procainamide", "5-fluorouracil"],
     cols=3, rows=5, cover=True, rowH=50, narrowGrid=True, narrowRowH=62,
     blocks=[{"label": "Swap", "col": 0, "row": 0, "colour": "muted"}, {"label": "Example", "col": 1, "row": 0, "colour": "muted"}, {"label": "Gain", "col": 2, "row": 0, "colour": "muted"},
             {"label": "COOH → tetrazole", "col": 0, "row": 1, "colour": "a1"}, {"label": "Losartan", "col": 1, "row": 1, "colour": "a1"}, {"label": "Lipophilic, stable", "col": 2, "row": 1, "colour": "a1"},
             {"label": "H → F", "col": 0, "row": 2, "colour": "a3"}, {"label": "Many modern drugs", "col": 1, "row": 2, "colour": "a3"}, {"label": "Blocks oxidation", "col": 2, "row": 2, "colour": "a3"},
             {"label": "Ester → amide", "col": 0, "row": 3, "colour": "a4"}, {"label": "Procainamide", "col": 1, "row": 3, "colour": "a4"}, {"label": "Slower hydrolysis", "col": 2, "row": 3, "colour": "a4"},
             {"label": "H → F on uracil", "col": 0, "row": 4, "colour": "a2"}, {"label": "5-fluorouracil", "col": 1, "row": 4, "colour": "a2"}, {"label": "Blocks DNA synthesis", "col": 2, "row": 4, "colour": "a2"}])

B.mk("u04-09", "pha-bioisostere-kinds", "blocks", "Classical and non-classical",
     "The replacement must keep the pharmacophore's essential features.",
     "Two kinds. Classical: similar size and valency (F for H, NH for O, S for CH=CH). Non-classical: different atoms that mimic key properties (tetrazole for carboxylic acid).",
     ["Classical: size, valency.", "Non-classical: mimic properties."],
     terms=["Classical", "Non-classical", "similar size and valency"],
     cols=2, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Classical", "note": "F for H; NH for O; S for CH=CH", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Non-classical", "note": "tetrazole for COOH", "col": 1, "row": 0, "colour": "a3"}])

# u04-10
B.mk("u04-10", "pha-lipinski", "blocks", "Lipinski's rule of five",
     "Poor absorption is likely if more than one rule is broken.",
     "Four cut-offs, all multiples of five: molecular weight over 500; log P over 5; more than 5 hydrogen bond donors; more than 10 hydrogen bond acceptors. Veber adds: polar surface area 140 Å² or less and 10 or fewer rotatable bonds.",
     ["MW > 500.", "Log P > 5.", "Donors > 5.", "Acceptors > 10."],
     terms=["Molecular weight", "Log P", "hydrogen bond donors", "hydrogen bond acceptors", "more than one"],
     cols=2, rows=3, cover=True, rowH=70,
     blocks=[{"label": "MW > 500", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Log P > 5", "col": 1, "row": 0, "colour": "a3"},
             {"label": "> 5 H-bond donors", "note": "OH, NH", "col": 0, "row": 1, "colour": "a4"},
             {"label": "> 10 H-bond acceptors", "note": "N, O", "col": 1, "row": 1, "colour": "a5"},
             {"label": "Veber: PSA ≤ 140 Å², ≤ 10 rotatable bonds", "col": 0, "row": 2, "cs": 2, "colour": "muted"}])

B.mk("u04-10", "pha-lipinski-worked", "decision-tree", "Will it be absorbed? Applying the rule",
     "A screen, not a verdict: transporters, natural products and new modalities break it.",
     "Count the rules broken. None or one: oral absorption plausible. More than one: is the drug carried by a transporter or a special formulation? If yes, may still work. If no, poor passive absorption likely.",
     ["Count breaches.", "0–1: plausible.", ">1: transporter?"],
     terms=["more than one", "passive", "transporters", "natural products"],
     start="a", nodes={"a": {"q": "More than one rule broken?", "yes": "b", "no": "ok"},
                       "b": {"q": "Transporter or special formulation?", "yes": "maybe", "no": "poor"},
                       "ok": {"outcome": "Passive absorption plausible", "tone": "good"},
                       "maybe": {"outcome": "May still be absorbed", "tone": "neutral"},
                       "poor": {"outcome": "Poor absorption likely", "tone": "warn"}})

# u04-11
B.mk("u04-11", "pha-beta-lactam-family", "blocks", "The beta-lactam family",
     "Ring strain makes the amide reactive: it acylates the serine of PBPs.",
     "Four classes sharing the beta-lactam ring. Penicillins: fused to a five-membered thiazolidine ring. Cephalosporins: fused to a six-membered dihydrothiazine ring. Carbapenems. Monobactams.",
     ["Penicillins: 5-ring.", "Cephalosporins: 6-ring.", "Carbapenems.", "Monobactams."],
     terms=["Penicillins", "thiazolidine", "dihydrothiazine", "Carbapenems", "monobactams"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Penicillins", "note": "+ thiazolidine (5-ring)", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Cephalosporins", "note": "+ dihydrothiazine (6-ring)", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Carbapenems", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Monobactams", "col": 1, "row": 1, "colour": "a5"}])

B.mk("u04-11", "pha-beta-lactam-action", "process", "How the ring kills, and how bacteria resist",
     "Clavulanic acid and tazobactam protect the ring from beta-lactamases.",
     "A chain: strained beta-lactam ring; acylates the serine of penicillin-binding proteins; cell wall cross-linking blocked; cell lysis. Resistance: beta-lactamases hydrolyse the ring first.",
     ["Strained ring.", "Acylates PBP serine.", "No cross-links.", "Lysis."],
     terms=["acylates", "PBPs", "cross-linking", "Beta-lactamases", "clavulanic acid"],
     kind="chain", end="beta-lactamases hydrolyse the ring first",
     steps=[{"label": "Strained ring"}, {"label": "Acylates PBP", "note": "serine"}, {"label": "No cross-links"}, {"label": "Lysis"}])

B.mk("u04-11", "pha-beta-lactam-practice", "blocks", "Chemistry in the dispensary",
     "A careful allergy history matters: cephalosporin cross-reactivity is low but higher with similar side chains.",
     "Four points. Benzylpenicillin is destroyed by stomach acid; phenoxymethylpenicillin is acid stable. Flucloxacillin's bulky side chain resists staphylococcal penicillinase. Reconstituted amoxicillin and co-amoxiclav hydrolyse: short expiry, often refrigerated. Opened rings form penicilloyl groups that trigger allergy.",
     ["Pen V: acid stable.", "Fluclox: bulky.", "Suspensions: short expiry.", "Penicilloyl: allergy."],
     terms=["Benzylpenicillin", "phenoxymethylpenicillin", "flucloxacillin", "short expiry", "penicilloyl"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Acid stability", "note": "pen V oral; benzylpenicillin IV", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Bulky side chain", "note": "flucloxacillin vs staph", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Hydrolysis", "note": "suspensions: short expiry, fridge", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Allergy", "note": "penicilloyl groups", "col": 1, "row": 1, "colour": "bad"}])

# u04-12
B.mk("u04-12", "pha-steroid-mods", "blocks", "Modifying the corticosteroid skeleton",
     "Hydrocortisone keeps mineralocorticoid activity; dexamethasone has almost none.",
     "Four changes. 1,2 double bond in ring A (prednisolone): more glucocorticoid relative to mineralocorticoid activity. 9-alpha fluorine (dexamethasone, betamethasone, fludrocortisone): more potent. 16-methyl (dexamethasone, betamethasone): cancels most mineralocorticoid effect. C17 or C21 esters (betamethasone valerate, clobetasol propionate): more lipophilic, better skin penetration.",
     ["1,2 double bond.", "9α-fluorine.", "16-methyl.", "Esters."],
     terms=["1,2 double bond", "9-alpha fluorine", "16-methyl", "Esters"],
     cols=2, rows=4, cover=True, rowH=54, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "1,2 double bond", "col": 0, "row": 0, "colour": "a1"}, {"label": "Prednisolone: glucocorticoid ↑", "col": 1, "row": 0, "colour": "a1"},
             {"label": "9α-fluorine", "col": 0, "row": 1, "colour": "a3"}, {"label": "Potency ↑ (dexamethasone)", "col": 1, "row": 1, "colour": "a3"},
             {"label": "16-methyl", "col": 0, "row": 2, "colour": "a4"}, {"label": "Mineralocorticoid ↓", "col": 1, "row": 2, "colour": "a4"},
             {"label": "C17 / C21 ester", "col": 0, "row": 3, "colour": "a2"}, {"label": "Skin penetration ↑", "col": 1, "row": 3, "colour": "a2"}])

B.mk("u04-12", "pha-steroid-skeleton", "blocks", "The steroid skeleton",
     "The rigid shape fits nuclear receptors that regulate gene transcription.",
     "Four fused rings: A, B and C have six carbons; D has five. Substituents point alpha (below the plane) or beta (above).",
     ["A, B, C: six carbons.", "D: five.", "Alpha below, beta above."],
     terms=["A, B and C", "have six carbons", "alpha", "nuclear receptors"],
     cols=4, rows=2, cover=True, rowH=80,
     blocks=[{"label": "A", "note": "6 C", "col": 0, "row": 0, "colour": "a1"},
             {"label": "B", "note": "6 C", "col": 1, "row": 0, "colour": "a1"},
             {"label": "C", "note": "6 C", "col": 2, "row": 0, "colour": "a1"},
             {"label": "D", "note": "5 C", "col": 3, "row": 0, "colour": "a3"},
             {"label": "α: below the plane", "col": 0, "row": 1, "cs": 2, "colour": "muted"},
             {"label": "β: above the plane", "col": 2, "row": 1, "cs": 2, "colour": "muted"}])

# u04-13
B.mk("u04-13", "pha-morphine-sites", "radial", "Morphine's key sites",
     "The 6-hydroxyl is glucuronidated to active morphine-6-glucuronide, cleared by the kidneys.",
     "Morphine in the centre with four sites: 3-phenol (binding; methylated in codeine); 6-alcohol (glucuronidation to M6G); tertiary amine (protonated, ionic bond with aspartate; swapping N-methyl for allyl gives naloxone); 3,6-acetylation gives diamorphine.",
     ["3-phenol.", "6-OH.", "N-methyl amine.", "Diacetylation."],
     terms=["phenol", "alcohol", "tertiary amine", "aspartate", "morphine-6-glucuronide"],
     count=5, centre={"label": "Morphine"},
     arms=spread([{"label": "3-phenol", "note": "binding; codeine = 3-methyl"}, {"label": "6-OH", "note": "→ M6G (active)"},
                  {"label": "N-methyl amine", "note": "ionic bond; allyl → naloxone"}, {"label": "3,6-diacetyl", "note": "diamorphine"}], 45))

B.mk("u04-13", "pha-opioid-variants", "blocks", "Small changes, different drugs",
     "Naloxone is shorter acting than many opioids: repeat doses or infuse after methadone overdose.",
     "Four modifications. Codeine (3-methyl): weak; needs CYP2D6 to morphine. Diamorphine (3,6-diacetyl): more lipophilic, enters brain faster. N-allyl: naloxone, naltrexone (antagonists); buprenorphine (partial agonist, binds tightly). Fentanyl: very lipophilic, potent; patches, buccal; accumulates in fat.",
     ["Codeine.", "Diamorphine.", "Naloxone.", "Fentanyl."],
     terms=["Codeine", "Diamorphine", "naloxone", "fentanyl", "buprenorphine"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Codeine", "note": "3-methyl: needs CYP2D6", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Diamorphine", "note": "diacetyl: faster into brain", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Naloxone", "note": "N-allyl: antagonist", "col": 0, "row": 1, "colour": "good"},
             {"label": "Fentanyl", "note": "lipophilic: patches", "col": 1, "row": 1, "colour": "a3"}])

# u04-14
B.mk("u04-14", "pha-diazepam-metabolism", "process", "Diazepam's long tail",
     "Drugs with a 3-hydroxyl (lorazepam, oxazepam, temazepam) are glucuronidated directly, with no active metabolites.",
     "A chain: diazepam; demethylated to desmethyldiazepam (nordazepam), active with a very long half-life; hydroxylated to oxazepam; glucuronidated and excreted.",
     ["Diazepam.", "Nordazepam: long t½.", "Oxazepam.", "Glucuronide."],
     terms=["desmethyldiazepam", "nordazepam", "oxazepam", "glucuronidation"],
     kind="chain", end="excreted",
     steps=[{"label": "Diazepam"}, {"label": "Nordazepam", "note": "active; very long t½"}, {"label": "Oxazepam"}, {"label": "Glucuronide"}])

B.mk("u04-14", "pha-benzo-choice", "blocks", "Choosing a benzodiazepine",
     "All cause dependence and add to opioid and alcohol sedation.",
     "Three uses. Temazepam: short acting, hypnotic, little next-day sedation. Diazepam: long acting, for alcohol withdrawal, muscle spasm, tapering. Lorazepam or oxazepam: 3-hydroxy, direct glucuronidation, preferred in hepatic impairment and older people.",
     ["Temazepam: hypnotic.", "Diazepam: long.", "3-OH: liver disease."],
     terms=["temazepam", "alcohol withdrawal", "hepatic impairment", "lorazepam"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Temazepam", "note": "short: hypnotic", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Diazepam", "note": "long: withdrawal, spasm, taper", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Lorazepam, oxazepam", "note": "3-OH: liver disease, elderly", "col": 2, "row": 0, "colour": "good"}])

# u04-15
B.mk("u04-15", "pha-degradation-protect", "blocks", "Degradation and protection",
     "Adrenaline that turns pink or brown has oxidised: don't use it.",
     "Three pathways and protections. Hydrolysis (aspirin, procaine, penicillins): keep dry, buffer, supply as dry powder. Oxidation (adrenaline, phenols, thiols): antioxidants such as sodium metabisulfite, edetate, nitrogen headspace. Photolysis (nifedipine, sodium nitroprusside): amber glass, opaque packaging, light-protective covers.",
     ["Hydrolysis: keep dry.", "Oxidation: antioxidants.", "Photolysis: amber glass."],
     terms=["Hydrolysis", "Oxidation", "Photolysis", "sodium metabisulfite", "amber glass"],
     cols=3, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Hydrolysis", "col": 0, "row": 0, "colour": "a1"}, {"label": "Oxidation", "col": 1, "row": 0, "colour": "a2"}, {"label": "Photolysis", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Aspirin, penicillins", "col": 0, "row": 1, "colour": "a1"}, {"label": "Adrenaline, phenols", "col": 1, "row": 1, "colour": "a2"}, {"label": "Nifedipine, nitroprusside", "col": 2, "row": 1, "colour": "a3"},
             {"label": "Dry; buffer; powder", "col": 0, "row": 2, "colour": "a1"}, {"label": "Antioxidant; edetate; N₂", "col": 1, "row": 2, "colour": "a2"}, {"label": "Amber glass; covers", "col": 2, "row": 2, "colour": "a3"}])

B.mk("u04-15", "pha-degradation-signs", "radial", "Spotting degradation",
     "Keep products in original packaging and check their appearance.",
     "Degradation in the centre with four signs: aspirin smells of vinegar (hydrolysis); adrenaline turns pink or brown (oxidation); GTN tablets lose potency once opened (keep in original glass bottle); light-sensitive infusions (nitroprusside, amphotericin) need protection.",
     ["Vinegar smell.", "Pink adrenaline.", "Opened GTN.", "Light-sensitive infusions."],
     terms=["smell of vinegar", "pink or brown", "Glyceryl trinitrate tablets lose potency", "amphotericin"],
     count=5, inward=True, centre={"label": "Degraded?"},
     arms=spread([{"label": "Aspirin: vinegar"}, {"label": "Adrenaline: pink"}, {"label": "GTN: once opened"}, {"label": "Nitroprusside: light"}], 45))

# u04-16
B.mk("u04-16", "pha-t90-graph", "graph", "First-order loss and t90",
     "Illustrative: k = 0.0105 per day gives t90 = 0.105 ÷ k = 10 days.",
     "Percent of drug remaining against days. A first-order solution with k = 0.0105 per day falls exponentially and reaches 90% at 10 days (t90). A suspension shows apparent zero-order loss, a straight line, because only dissolved drug degrades.",
     ["First order: curve.", "t90 = 0.105 ÷ k.", "Suspension: straight line."],
     terms=["first-order", "t90 = 0.105 ÷ k", "apparent zero-order", "Suspensions"],
     labelHalo=True, range={"x": [0, 40], "y": [50, 100]}, ticks=[[10, 20, 30, 40], [60, 70, 80, 90, 100]], grid=[5, 10], height=[300, 280], xLabelBelow=True,
     axisLabels=["days", "% remaining"],
     curves=[{"expr": "100*exp(-0.0105*x)", "domain": [0, 40], "colour": "a1", "width": 3, "label": "solution (first order)", "labelAt": [26, 79]},
             {"expr": "100-0.5*x", "domain": [0, 40], "colour": "a2", "width": 3, "label": "suspension (zero order)", "labelAt": [24, 92]},
             {"expr": "90", "domain": [0, 10], "colour": "a3", "width": 1.5}],
     points=[{"x": 10, "y": 90, "label": "t90 = 10 days", "anchor": "end", "dx": -6, "dy": 16, "colour": "a3"}],
     marks=[{"x": 10, "to": 90}],
     checks=[{"type": "value", "expr": "100*exp(-0.0105*x)", "x": 10, "between": [89.9, 90.1], "name": "t90"}])

B.mk("u04-16", "pha-expiry-types", "blocks", "Three kinds of expiry",
     "Extemporaneous preparations have short expiries because full stability data are lacking.",
     "Three expiries. Unopened shelf life: from ICH stability studies (long-term 25 °C / 60% RH; accelerated 40 °C / 75% RH for 6 months). In-use: after opening or reconstitution (7 or 14 days for some antibiotic suspensions; 28 days for many eye drops). Out of the fridge: reduced expiry as the manufacturer specifies.",
     ["Unopened: stability studies.", "In-use: 7, 14, 28 days.", "Out of fridge: reduced."],
     terms=["unopened shelf life", "in-use shelf life", "28 days for many eye drops", "40 °C and 75% relative humidity"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Unopened", "note": "ICH: 25 °C/60%; 40 °C/75% accelerated", "col": 0, "row": 0, "colour": "a1"},
             {"label": "In use", "note": "suspensions 7–14 d; eye drops 28 d", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Out of fridge", "note": "reduced, per manufacturer", "col": 2, "row": 0, "colour": "a2"}])

# u04-17
B.mk("u04-17", "pha-analysis-questions", "blocks", "Four questions analysis answers",
     "Together they confirm a batch meets its specification.",
     "Identity: is it the right substance (IR, retention time)? Assay: how much (titration, UV, HPLC)? Purity: related substances by HPLC, residual solvents by GC, water by Karl Fischer. Performance: dissolution, uniformity of content, disintegration.",
     ["Identity.", "Assay.", "Purity.", "Performance."],
     terms=["Identity", "Assay", "Purity", "Performance", "Karl Fischer"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Identity", "note": "IR; retention time", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Assay", "note": "titration, UV, HPLC", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Purity", "note": "HPLC; GC solvents; Karl Fischer", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Performance", "note": "dissolution; uniformity", "col": 1, "row": 1, "colour": "a5"}])

B.mk("u04-17", "pha-validation", "radial", "ICH Q2 method validation",
     "Accuracy is closeness to the truth; precision is closeness of repeats.",
     "A validated method in the centre with six characteristics: accuracy; precision; specificity; linearity and range; limits of detection and quantification; robustness.",
     ["Accuracy.", "Precision.", "Specificity.", "Linearity.", "LOD/LOQ.", "Robustness."],
     terms=["accuracy", "precision", "Specificity", "Linearity", "Limit of detection", "Robustness"],
     count=7, centre={"label": "Validated method"},
     arms=spread([{"label": "Accuracy"}, {"label": "Precision"}, {"label": "Specificity"}, {"label": "Linearity, range"}, {"label": "LOD, LOQ"}, {"label": "Robustness"}]))

# u04-18
B.mk("u04-18", "pha-spectro-choose", "blocks", "Which technique for which question",
     "NMR and MS are often combined with HPLC to identify unknown impurities.",
     "Four techniques. UV-visible: chromophores; assays and dissolution. IR: functional groups (C=O near 1700, O-H near 3300 cm⁻¹); fingerprint for identity. NMR: arrangement of H and C; structure. Mass spectrometry: mass-to-charge; impurity identification.",
     ["UV: how much.", "IR: identity.", "NMR: structure.", "MS: mass."],
     terms=["UV-visible", "Infrared", "fingerprint region", "Nuclear magnetic resonance", "Mass spectrometry"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "UV-visible", "note": "assay, dissolution", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Infrared", "note": "identity: fingerprint", "col": 1, "row": 0, "colour": "a3"},
             {"label": "NMR", "note": "structure", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Mass spectrometry", "note": "m/z; impurities", "col": 1, "row": 1, "colour": "a5"}])

B.mk("u04-18", "pha-beer-lambert-worked", "graph", "A UV calibration line",
     "Illustrative: absorbance is proportional to concentration in the working range (about 0.2 to 0.8).",
     "Absorbance against concentration (mg/L) for a 1 cm cell, a straight line through the origin with slope 0.05 per mg/L. A sample reading 0.6 corresponds to 12 mg/L.",
     ["A = εcl.", "Straight line.", "0.6 → 12 mg/L."],
     terms=["A = εcl", "λmax", "about 0.2 to 0.8"],
     labelHalo=True, range={"x": [0, 20], "y": [0, 1]}, ticks=[[4, 8, 12, 16, 20], [0.2, 0.4, 0.6, 0.8, 1]], grid=[2, 0.1], height=[280, 260], xLabelBelow=True,
     axisLabels=["concentration (mg/L)", "absorbance"],
     curves=[{"expr": "0.05*x", "domain": [0, 20], "colour": "a1", "width": 3}],
     points=[{"x": 12, "y": 0.6, "label": "sample: A 0.6 → 12 mg/L", "anchor": "start", "dx": 8, "dy": 14, "colour": "a2"}],
     marks=[{"x": 12, "to": 0.6}],
     checks=[{"type": "value", "expr": "0.05*x", "x": 12, "between": [0.59, 0.61], "name": "sample"}])

# u04-19
B.mk("u04-19", "pha-chromatogram-reading", "blocks", "Reading an HPLC chromatogram",
     "Good separation needs a resolution of at least 1.5 between neighbouring peaks.",
     "Three readings. Retention time: matches a reference standard, so identity. Peak area: proportional to concentration, so assay. Extra peaks: impurities measured against limits. Before analysis: system suitability (resolution, symmetry, repeatability).",
     ["Time: identity.", "Area: amount.", "Extra peaks: impurities."],
     terms=["retention time", "Peak area", "Extra peaks", "System suitability", "resolution of at least 1.5"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Retention time", "note": "identity", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Peak area", "note": "amount", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Extra peaks", "note": "impurities", "col": 2, "row": 0, "colour": "a2"},
             {"label": "System suitability first: resolution ≥ 1.5, symmetry, repeatability", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

B.mk("u04-19", "pha-chrom-techniques", "blocks", "Which chromatography",
     "Reversed-phase HPLC: polar compounds elute first.",
     "Three techniques. Reversed-phase HPLC: non-polar C18 stationary phase, polar mobile phase; assays and impurities. TLC: simple identity and impurity tests by Rf. GC: volatile compounds such as residual solvents.",
     ["HPLC.", "TLC.", "GC."],
     terms=["Reversed-phase HPLC", "Thin-layer chromatography", "Gas chromatography", "residual solvents"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Reversed-phase HPLC", "note": "C18; polar elutes first", "col": 0, "row": 0, "colour": "a1"},
             {"label": "TLC", "note": "Rf: quick identity", "col": 1, "row": 0, "colour": "a3"},
             {"label": "GC", "note": "volatile: residual solvents", "col": 2, "row": 0, "colour": "a4"}])

# u04-20
B.mk("u04-20", "pha-batch-release", "process", "From batch to patient",
     "Out-of-specification results must be investigated before release.",
     "A chain: manufactured under GMP (the Orange Guide); QC tests raw materials, in-process samples and finished batch against the specification (BP or Ph. Eur. monograph); the QP certifies the batch for release; distribution; if a defect appears, an MHRA drug alert or recall.",
     ["GMP.", "QC against spec.", "QP certifies.", "Release.", "Alerts, recalls."],
     terms=["Good manufacturing practice", "Orange Guide", "Quality control", "QP", "recalls"],
     kind="chain", end="defect: MHRA alert or recall",
     steps=[{"label": "GMP", "note": "Orange Guide"}, {"label": "QC", "note": "vs monograph"}, {"label": "QP certifies"}, {"label": "Release"}])

B.mk("u04-20", "pha-pharmacopoeias", "blocks", "Pharmacopoeias",
     "The BP is the UK's legally enforceable standard.",
     "Three pharmacopoeias. British Pharmacopoeia: UK legal standard, incorporates Ph. Eur. monographs. European Pharmacopoeia. United States Pharmacopeia: USA and international. Monographs give identity, assay limits and impurities; appendices give methods such as dissolution.",
     ["BP.", "Ph. Eur.", "USP.", "Monographs and appendices."],
     terms=["British Pharmacopoeia", "European Pharmacopoeia", "United States Pharmacopeia", "Monographs", "appendices"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "BP", "note": "UK legal standard", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Ph. Eur.", "note": "incorporated into BP", "col": 1, "row": 0, "colour": "a3"},
             {"label": "USP", "note": "USA, international", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Monographs: identity, assay limits, impurities · Appendices: methods", "col": 0, "row": 1, "cs": 3, "colour": "muted"}])

R = [("u04-01", "chem-functional-groups", "The main functional groups"),
     ("u04-02", "chem-half-equivalence", "pH = pKa at half-neutralisation"),
     ("u04-03", "chem-weak-acid-fraction", "How much of a weak acid is ionised"),
     ("u04-05", "chem-chirality", "A chiral centre"),
     ("u04-05", "chem-optical-activity", "Enantiomers rotate light oppositely"),
     ("u04-12", "med-steroid-ladder", "Topical steroid potency"),
     ("u04-11", "med-penicillin-label", "Is it really a penicillin allergy?"),
     ("u04-16", "chem-arrhenius-plot", "The Arrhenius plot"),
     ("u04-17", "chem-titration-curves", "Titration curves"),
     ("u04-18", "chem-ir-ethanoic-acid", "An IR spectrum"),
     ("u04-18", "chem-mass-spec", "A mass spectrum"),
     ("u04-19", "chem-hplc", "An HPLC chromatogram"),
     ("u04-19", "chem-gas-chromatogram", "A gas chromatogram"),
     ("u04-19", "chem-tlc", "Thin-layer chromatography")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
