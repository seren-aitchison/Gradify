"""Pharmacy 2, pharmacology: how drugs act."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u02")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def hill(ec50_log, emax=100, n=1):
    return f"{emax}/(1+10^({n}*({ec50_log}-x)))"


# u02-01
B.mk("u02-01", "pha-pd-pk", "blocks", "Pharmacodynamics and pharmacokinetics",
     "Together they explain dose, timing, effects and side effects.",
     "Two columns. Pharmacodynamics: what the drug does to the body; where it acts and what follows (receptor activated or blocked, enzyme inhibited, channel opened). Pharmacokinetics: what the body does to the drug; how much reaches the target, for how long, and how it is removed.",
     ["PD: drug → body.", "PK: body → drug."],
     terms=["Pharmacodynamics", "Pharmacokinetics", "how it's removed", "enzyme inhibited"],
     cols=2, rows=2, cover=True, rowH=90, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Pharmacodynamics", "note": "what the drug does to the body", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Pharmacokinetics", "note": "what the body does to the drug", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Target, mechanism, effect", "col": 0, "row": 1, "colour": "a1"},
             {"label": "How much, how long, how removed", "col": 1, "row": 1, "colour": "a3"}])

B.mk("u02-01", "pha-mechanism-predicts", "blocks", "Mechanisms predict",
     "Most drugs act on proteins; a few act physically or chemically, like antacids and osmotic laxatives.",
     "Three predictions. Effects: blocking β2 receptors can cause bronchospasm, so non-selective β-blockers are avoided in asthma. Interactions: two QT-prolonging drugs add their risks. Adverse reactions: knowing the mechanism lets you counsel people on what to expect.",
     ["Effects: β2 block → bronchospasm.", "Interactions: QT + QT.", "ADRs: counsel."],
     terms=["Mechanisms predict effects", "Mechanisms predict interactions", "QT interval", "bronchospasm"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Effects", "note": "β2 block → bronchospasm: avoid in asthma", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Interactions", "note": "two QT-prolonging drugs add risk", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Adverse reactions", "note": "explain what to expect", "col": 2, "row": 0, "colour": "a3"}])

# u02-02
B.mk("u02-02", "pha-target-families", "blocks", "The four drug target families",
     "No drug is perfectly selective; at higher doses it hits other targets.",
     "Four families with examples. Receptors: salbutamol activates β2. Enzymes: omeprazole inhibits the proton pump; ibuprofen inhibits COX. Ion channels: amlodipine blocks L-type calcium channels; local anaesthetics block sodium channels. Transporters: sertraline blocks the serotonin transporter; digoxin inhibits Na⁺/K⁺-ATPase.",
     ["Receptors: salbutamol.", "Enzymes: omeprazole, ibuprofen.", "Ion channels: amlodipine, lidocaine.", "Transporters: sertraline, digoxin."],
     terms=["Receptors", "Enzymes", "Ion channels", "Transporters", "Salbutamol", "Amlodipine", "Sertraline"],
     cols=2, rows=2, cover=True, rowH=96,
     blocks=[{"label": "Receptors", "note": "salbutamol → β2", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Enzymes", "note": "omeprazole → proton pump; ibuprofen → COX", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Ion channels", "note": "amlodipine → Ca²⁺; lidocaine → Na⁺", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Transporters", "note": "sertraline → SERT; digoxin → Na⁺/K⁺-ATPase", "col": 1, "row": 1, "colour": "a4"}])

B.mk("u02-02", "pha-same-target", "blocks", "One target, two tissues",
     "Many side effects are the right target in the wrong place.",
     "A β2 agonist acts on β2 receptors in two tissues. Airway smooth muscle: bronchodilation, the wanted effect. Skeletal muscle: tremor, a side effect.",
     ["β2 agonist.", "Airways: bronchodilation.", "Skeletal muscle: tremor."],
     terms=["β2 agonists cause tremor", "skeletal muscle has β2 receptors"],
     cols=2, rows=2, cover=True, rowH=90,
     blocks=[{"label": "β2 agonist (salbutamol)", "col": 0, "row": 0, "cs": 2, "colour": "a1"},
             {"label": "Airway muscle", "note": "bronchodilation: wanted", "col": 0, "row": 1, "colour": "good"},
             {"label": "Skeletal muscle", "note": "tremor: side effect", "col": 1, "row": 1, "colour": "bad"}])

# u02-03
B.mk("u02-03", "pha-subtypes", "blocks", "Receptor subtypes are the basis of selectivity",
     "Bisoprolol prefers β1 (heart); salbutamol prefers β2 (airways).",
     "Adrenoceptor β subtypes: β1, heart rate and force; β2, airway relaxation; β3, bladder detrusor relaxation. Muscarinic subtypes M1 to M5, including M2 in the heart (slowing) and M3 in airways, gut and bladder (contraction and secretion).",
     ["β1: heart.", "β2: airways.", "β3: bladder.", "M2: heart.", "M3: smooth muscle, glands."],
     terms=["subtypes", "β1, β2, β3", "M1 to M5", "selectivity"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "β1", "note": "heart rate, force", "col": 0, "row": 0, "colour": "a1"},
             {"label": "β2", "note": "airways relax", "col": 1, "row": 0, "colour": "a1"},
             {"label": "β3", "note": "detrusor relaxes", "col": 2, "row": 0, "colour": "a1"},
             {"label": "M2", "note": "heart slows", "col": 0, "row": 1, "colour": "a3"},
             {"label": "M3", "note": "airways, gut, bladder contract; glands", "col": 1, "row": 1, "cs": 2, "colour": "a3"}])

# u02-04
B.mk("u02-04", "pha-antagonist-curves", "graph", "Competitive and irreversible antagonists",
     "Illustrative log dose–response curves. More agonist overcomes a competitive antagonist, but not an irreversible one.",
     "Response (% of maximum) against log agonist concentration. Agonist alone: a sigmoid curve reaching 100%. With a competitive antagonist: the same curve shifted to the right, still reaching 100%. With an irreversible (non-competitive) antagonist: a lower maximum, about 60%.",
     ["Competitive: shift right, same max.", "Irreversible: lower max.", "Naloxone is competitive."],
     terms=["Competitive (reversible)", "shifting the dose-response curve to the right", "Irreversible or non-competitive", "reducing the maximum response"],
     labelHalo=True, range={"x": [-1, 4], "y": [0, 110]}, ticks=[[0, 1, 2, 3, 4], [25, 50, 75, 100]], grid=[1, 25], height=[300, 280], xLabelBelow=True,
     axisLabels=["log agonist concentration", "response (%)"],
     curves=[{"expr": hill(1), "domain": [-1, 4], "colour": "a1", "width": 3, "label": "agonist", "labelAt": [0.75, 86]},
             {"expr": hill(2.2), "domain": [-1, 4], "colour": "a3", "width": 3, "label": "+ competitive", "labelAt": [3.0, 70]},
             {"expr": hill(1, 60), "domain": [-1, 4], "colour": "bad", "width": 3, "label": "+ irreversible", "labelAt": [3.0, 52]}],
     checks=[{"type": "value", "expr": hill(1), "x": 1, "between": [49.9, 50.1], "name": "EC50"},
             {"type": "value", "expr": hill(2.2), "x": 4, "between": [97, 100], "name": "competitive reaches max"}])

B.mk("u02-04", "pha-agonist-types", "blocks", "Full, partial, inverse, antagonist",
     "A partial agonist can reduce the effect of a full agonist (buprenorphine with other opioids).",
     "Four kinds of ligand: full agonist, maximum response (morphine at μ); partial agonist, less than maximum even at full occupancy (buprenorphine); inverse agonist, reduces constitutive activity; antagonist, binds without effect and blocks agonists (naloxone).",
     ["Full: morphine.", "Partial: buprenorphine.", "Inverse: below baseline.", "Antagonist: naloxone."],
     terms=["Full agonist", "Partial agonist", "Inverse agonist", "buprenorphine", "Naloxone"],
     cols=4, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Full agonist", "note": "max response; morphine", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Partial agonist", "note": "sub-maximal; buprenorphine", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Inverse agonist", "note": "below background activity", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Antagonist", "note": "blocks; naloxone", "col": 3, "row": 0, "colour": "a2"}])

# u02-05
B.mk("u02-05", "pha-therapeutic-index", "graph", "Therapeutic index from quantal curves",
     "Illustrative. The further apart the curves, the wider the margin of safety.",
     "Two quantal curves of the percentage of people responding against log dose. Therapeutic effect: half respond at 10 mg (ED50). Toxicity: half show toxicity at 100 mg (TD50). Therapeutic index TD50 ÷ ED50 = 10. For a narrow therapeutic index drug the curves nearly overlap.",
     ["ED50 = 10 mg.", "TD50 = 100 mg.", "TI = 10.", "Narrow TI: curves close."],
     terms=["Quantal", "therapeutic index", "narrow therapeutic index"],
     labelHalo=True, range={"x": [0, 3], "y": [0, 110]}, ticks=[[0, 1, 2, 3], [25, 50, 75, 100]], grid=[0.5, 25], height=[300, 280], xLabelBelow=True,
     axisLabels=["log dose (0 = 1 mg, 1 = 10 mg, 2 = 100 mg)", "% of people"],
     curves=[{"expr": hill(1, 100, 3), "domain": [0, 3], "colour": "a1", "width": 3, "label": "effective", "labelAt": [0.55, 80]},
             {"expr": hill(2, 100, 3), "domain": [0, 3], "colour": "bad", "width": 3, "label": "toxic", "labelAt": [2.5, 60]}],
     points=[{"x": 1, "y": 50, "label": "ED50", "anchor": "start", "dx": 8, "dy": 4, "colour": "a1"},
             {"x": 2, "y": 50, "label": "TD50", "anchor": "start", "dx": 8, "dy": 4, "colour": "bad"}],
     checks=[{"type": "value", "expr": hill(2, 100, 3), "x": 2, "between": [49.9, 50.1], "name": "TD50"}])

B.mk("u02-05", "pha-nti-drugs", "radial", "Narrow therapeutic index drugs",
     "Small changes in absorption, interactions or kidney function cause toxicity or loss of effect.",
     "Narrow therapeutic index in the centre with seven arms: digoxin; lithium; warfarin; phenytoin; theophylline; aminoglycosides; ciclosporin.",
     ["Digoxin.", "Lithium.", "Warfarin.", "Phenytoin.", "Theophylline.", "Aminoglycosides.", "Ciclosporin."],
     terms=["digoxin", "lithium", "warfarin", "phenytoin", "theophylline", "aminoglycosides", "ciclosporin"],
     count=8, centre={"label": "Narrow TI", "note": "dose carefully; monitor"},
     arms=spread([{"label": "Digoxin"}, {"label": "Lithium"}, {"label": "Warfarin"}, {"label": "Phenytoin"},
                  {"label": "Theophylline"}, {"label": "Aminoglycosides"}, {"label": "Ciclosporin"}]))

# u02-06
B.mk("u02-06", "pha-potency-efficacy", "graph", "Potency is not efficacy",
     "Illustrative. A loop diuretic reaches a higher maximum than a thiazide at any dose.",
     "Response against log dose for three drugs. Drug A: potent, half-maximal at a low dose, maximum 100%. Drug B: less potent (curve to the right) but the same 100% maximum: equally effective at the right dose. Drug C: lower efficacy, maximum about 40%, like a thiazide compared with a loop diuretic.",
     ["A vs B: same Emax, different potency.", "C: lower efficacy.", "Potency ≠ effectiveness."],
     terms=["Potency", "Efficacy", "EC50", "Emax", "Loop diuretics"],
     labelHalo=True, range={"x": [-1, 4], "y": [0, 110]}, ticks=[[0, 1, 2, 3, 4], [25, 50, 75, 100]], grid=[1, 25], height=[300, 280], xLabelBelow=True,
     axisLabels=["log dose", "response (%)"],
     curves=[{"expr": hill(0.5), "domain": [-1, 4], "colour": "a1", "width": 3, "label": "A potent", "labelAt": [0.3, 92]},
             {"expr": hill(2), "domain": [-1, 4], "colour": "a3", "width": 3, "label": "B less potent", "labelAt": [3.0, 78]},
             {"expr": hill(1, 40), "domain": [-1, 4], "colour": "bad", "width": 3, "label": "C low efficacy", "labelAt": [3.0, 32]}],
     checks=[{"type": "value", "expr": hill(2), "x": 4, "between": [98, 100], "name": "B reaches max"}])

B.mk("u02-06", "pha-afp", "blocks", "Affinity, efficacy, potency",
     "Antagonists have affinity but no efficacy.",
     "Three properties. Affinity: how strongly a drug binds. Efficacy: how much response it produces once bound (Emax). Potency: how much drug is needed for a given effect (EC50), depending on both.",
     ["Affinity: binding.", "Efficacy: maximum effect.", "Potency: dose needed."],
     terms=["Affinity", "Efficacy", "Potency", "EC50", "Emax"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Affinity", "note": "how tightly it binds", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Efficacy", "note": "how big the response can be (Emax)", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Potency", "note": "how much is needed (EC50)", "col": 2, "row": 0, "colour": "a4"}])

# u02-07
B.mk("u02-07", "pha-tolerance-types", "blocks", "Three routes to tolerance",
     "Nitrates need a nitrate-free period each day to prevent tolerance.",
     "Three mechanisms. Receptor desensitisation and downregulation (β-receptors with long-term agonists). Pharmacokinetic tolerance: faster clearance, as with enzyme induction. Physiological adaptation: opposing mechanisms switch on.",
     ["Receptor desensitisation.", "Faster clearance.", "Physiological adaptation."],
     terms=["Receptor desensitisation", "downregulation", "Pharmacokinetic tolerance", "Physiological adaptation", "nitrate-free period"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Desensitisation", "note": "fewer or less responsive receptors", "col": 0, "row": 0, "colour": "a1"},
             {"label": "PK tolerance", "note": "cleared faster (induction)", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Adaptation", "note": "opposing mechanisms", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u02-07", "pha-dependence-addiction", "blocks", "Dependence is not addiction",
     "Stopping dependence-producing drugs needs a gradual, agreed reduction plan.",
     "Two columns. Physical dependence: an expected adaptation; stopping causes withdrawal (opioids, benzodiazepines, alcohol, some antidepressants, corticosteroids). Addiction: compulsive use despite harm, a behavioural pattern. Dependence can exist without addiction.",
     ["Dependence: withdrawal on stopping.", "Addiction: compulsive use despite harm."],
     terms=["Physical dependence", "Addiction", "withdrawal", "compulsive use despite harm"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Physical dependence", "note": "expected adaptation", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Addiction", "note": "behavioural pattern", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Withdrawal if stopped suddenly", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Compulsive use despite harm", "col": 1, "row": 1, "colour": "a2"}])

# u02-08
B.mk("u02-08", "pha-g-proteins", "blocks", "Gs, Gi and Gq",
     "Around a third of medicines act on GPCRs.",
     "Three pathways. Gs: adenylyl cyclase up, cAMP up; β-adrenoceptors; airway relaxation. Gi: adenylyl cyclase down, cAMP down; opioid and α2 receptors. Gq: phospholipase C, IP3 and DAG, calcium released; α1 and M3; contraction and secretion.",
     ["Gs: cAMP ↑ (β).", "Gi: cAMP ↓ (opioid, α2).", "Gq: IP3, Ca²⁺ (α1, M3)."],
     terms=["Gs", "Gi", "Gq", "adenylyl cyclase", "phospholipase C", "IP3"],
     cols=3, rows=3, cover=True, rowH=64, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "Gs", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Gi", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Gq", "col": 2, "row": 0, "colour": "a2"},
             {"label": "cAMP ↑", "col": 0, "row": 1, "colour": "a1"},
             {"label": "cAMP ↓", "col": 1, "row": 1, "colour": "a3"},
             {"label": "IP3 → Ca²⁺; DAG", "col": 2, "row": 1, "colour": "a2"},
             {"label": "β: bronchodilation", "col": 0, "row": 2, "colour": "a1"},
             {"label": "Opioid, α2", "col": 1, "row": 2, "colour": "a3"},
             {"label": "α1, M3: contract, secrete", "col": 2, "row": 2, "colour": "a2"}])

B.mk("u02-08", "pha-amplification", "process", "Amplification",
     "A small signal has a large effect; phosphodiesterase inhibitors act downstream.",
     "A chain: one activated receptor; activates many G proteins; each enzyme makes many second messenger molecules; a large cellular response.",
     ["One receptor.", "Many G proteins.", "Many second messengers.", "Big response."],
     terms=["One activated receptor activates many G proteins", "second messenger", "phosphodiesterase inhibitors"],
     kind="chain",
     steps=[{"label": "1 receptor"}, {"label": "Many G proteins"}, {"label": "Many cAMP / IP3"}, {"label": "Large response"}])

# u02-09
B.mk("u02-09", "pha-channel-drugs", "blocks", "Ion channel drugs",
     "Sodium channel block is use-dependent: rapidly firing neurons are affected most.",
     "Four rows. Sodium channels: lidocaine, carbamazepine. Calcium channels (L-type): amlodipine (vessels); verapamil and diltiazem (heart too). ATP-sensitive potassium channels: sulfonylureas close them, releasing insulin. GABA-A chloride channel: benzodiazepines enhance it.",
     ["Na⁺: lidocaine, carbamazepine.", "Ca²⁺: amlodipine, verapamil.", "K-ATP: sulfonylureas.", "GABA-A: benzodiazepines."],
     terms=["Sodium channels", "Calcium channels", "Potassium channels", "sulfonylureas", "use-dependent", "GABA-A"],
     cols=2, rows=4, cover=True, rowH=60, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Na⁺ channel", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Lidocaine, carbamazepine", "col": 1, "row": 0, "colour": "a1"},
             {"label": "L-type Ca²⁺", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Amlodipine; verapamil, diltiazem", "col": 1, "row": 1, "colour": "a3"},
             {"label": "K-ATP (β cell)", "col": 0, "row": 2, "colour": "a4"},
             {"label": "Sulfonylureas close → insulin", "col": 1, "row": 2, "colour": "a4"},
             {"label": "GABA-A (Cl⁻)", "col": 0, "row": 3, "colour": "a2"},
             {"label": "Benzodiazepines enhance", "col": 1, "row": 3, "colour": "a2"}])

B.mk("u02-09", "pha-qt-risk", "radial", "Adding up QT risk",
     "Blocking the cardiac hERG potassium channel prolongs QT and can cause torsades de pointes.",
     "QT prolongation in the centre with five arms: some antipsychotics; macrolides; methadone; citalopram; low potassium or magnesium. Combining them adds risk.",
     ["Antipsychotics.", "Macrolides.", "Methadone.", "Citalopram.", "Low K⁺ or Mg²⁺."],
     terms=["hERG", "torsades de pointes", "macrolides", "methadone", "citalopram", "low potassium or magnesium"],
     count=6, inward=True, centre={"label": "QT ↑", "note": "torsades risk"},
     arms=spread([{"label": "Antipsychotics"}, {"label": "Macrolides"}, {"label": "Methadone"}, {"label": "Citalopram"}, {"label": "Low K⁺ / Mg²⁺"}]))

# u02-10
B.mk("u02-10", "pha-enzyme-drugs", "blocks", "Enzyme targets and their drugs",
     "Irreversible inhibitors last until new enzyme is made.",
     "Six enzymes. COX: NSAIDs (reversible), aspirin (irreversible). ACE: ramipril, lisinopril. HMG-CoA reductase: statins. Proton pump: PPIs (irreversible). Acetylcholinesterase: donepezil, pyridostigmine. Xanthine oxidase: allopurinol.",
     ["COX: NSAIDs, aspirin.", "ACE: ramipril.", "HMG-CoA: statins.", "Proton pump: PPIs.", "AChE: donepezil.", "Xanthine oxidase: allopurinol."],
     terms=["Cyclo-oxygenase (COX)", "HMG-CoA reductase", "Proton pump", "Acetylcholinesterase", "Xanthine oxidase", "allopurinol"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "COX", "note": "NSAIDs; aspirin", "col": 0, "row": 0, "colour": "a1"},
             {"label": "ACE", "note": "ramipril, lisinopril", "col": 1, "row": 0, "colour": "a2"},
             {"label": "HMG-CoA reductase", "note": "statins", "col": 2, "row": 0, "colour": "a3"},
             {"label": "H⁺/K⁺-ATPase", "note": "PPIs", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Acetylcholinesterase", "note": "donepezil, pyridostigmine", "col": 1, "row": 1, "colour": "a5"},
             {"label": "Xanthine oxidase", "note": "allopurinol", "col": 2, "row": 1, "colour": "muted"}])

B.mk("u02-10", "pha-reversible-irreversible", "blocks", "Reversible or irreversible inhibition",
     "Duration of effect can far outlast the drug's half-life.",
     "Two columns. Reversible: works only while the drug is present (ibuprofen on COX). Irreversible: works until the body makes new enzyme, however short the half-life: aspirin on platelet COX for the platelet's lifetime; PPIs on the proton pump, so once daily works for about a day.",
     ["Reversible: while present.", "Irreversible: until new enzyme."],
     terms=["Reversible inhibitors", "irreversible ones last until the body makes new enzyme", "half-life"],
     cols=2, rows=2, cover=True, rowH=96, narrowGrid=True, narrowRowH=110,
     blocks=[{"label": "Reversible", "note": "effect while drug present", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Irreversible", "note": "effect until new enzyme", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Ibuprofen on COX", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Aspirin on platelets; PPIs", "col": 1, "row": 1, "colour": "a2"}])

# u02-11
B.mk("u02-11", "pha-nephron-transporters", "process", "Diuretic transporters along the nephron",
     "Each class blocks a different transporter, so effects and side effects differ.",
     "A chain along the nephron: proximal tubule, SGLT2 (dapagliflozin blocks glucose reabsorption); thick ascending limb of the loop, Na⁺/K⁺/2Cl⁻ cotransporter (loop diuretics); distal convoluted tubule, Na⁺/Cl⁻ cotransporter (thiazides).",
     ["Proximal: SGLT2.", "Loop: NKCC2.", "Distal: NCC."],
     terms=["SGLT2 inhibitors", "Na⁺/K⁺/2Cl⁻ cotransporter", "Na⁺/Cl⁻ cotransporter", "loop diuretics", "thiazides"],
     kind="chain", end="collecting duct and urine",
     steps=[{"label": "Proximal tubule", "note": "SGLT2: dapagliflozin"}, {"label": "Loop of Henle", "note": "Na⁺/K⁺/2Cl⁻: loop diuretics"},
            {"label": "Distal tubule", "note": "Na⁺/Cl⁻: thiazides"}])

B.mk("u02-11", "pha-digoxin-risk", "radial", "What raises digoxin toxicity",
     "Narrow therapeutic index: nausea, visual disturbance, confusion and arrhythmias.",
     "Digoxin toxicity in the centre with four arms: low potassium (increases binding; potassium-losing diuretics); P-glycoprotein inhibitors raise levels; reduced kidney function; narrow therapeutic index.",
     ["Low potassium.", "P-gp inhibitors.", "Poor kidney function.", "Narrow TI."],
     terms=["P-glycoprotein", "Low potassium increases digoxin binding", "diuretics that lower potassium"],
     count=5, inward=True, centre={"label": "Digoxin toxicity"},
     arms=spread([{"label": "Low K⁺", "note": "diuretics"}, {"label": "P-gp inhibitors"}, {"label": "Kidney function ↓"}, {"label": "Narrow TI"}], 45))

# u02-12
B.mk("u02-12", "pha-nuclear-steps", "process", "How nuclear receptors work",
     "Effects take hours and can outlast the drug.",
     "A chain: a lipid-soluble ligand crosses the membrane; binds its receptor in cytoplasm or nucleus; the complex binds DNA; gene transcription switches on or off; effects develop over hours.",
     ["Crosses membrane.", "Binds receptor.", "Binds DNA.", "Changes transcription.", "Hours."],
     terms=["Lipid-soluble ligands", "binds DNA", "effects take hours"],
     kind="chain",
     steps=[{"label": "Crosses membrane"}, {"label": "Binds receptor"}, {"label": "Binds DNA"}, {"label": "Genes on/off"}, {"label": "Effect in hours"}])

B.mk("u02-12", "pha-steroid-safety", "blocks", "Corticosteroid safety",
     "Long-term use suppresses the body's own cortisol.",
     "Four rules. Don't stop suddenly after more than about three weeks (or repeated courses): risk of adrenal crisis. Carry a steroid card. Follow sick-day guidance. Take prednisolone in the morning with food.",
     ["Don't stop suddenly after 3 weeks.", "Steroid card.", "Sick-day rules.", "Morning, with food."],
     terms=["three weeks", "adrenal crisis", "steroid card", "sick-day guidance"],
     cols=2, rows=2, cover=True, rowH=90,
     blocks=[{"label": "> 3 weeks: taper", "note": "adrenal crisis risk", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Steroid card", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Sick-day guidance", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Morning, with food", "col": 1, "row": 1, "colour": "a4"}])

# u02-13
B.mk("u02-13", "pha-ans-organs", "blocks", "Sympathetic and parasympathetic effects",
     "Knowing the receptor predicts both the drug and its side effects.",
     "A table. Heart: sympathetic faster and stronger (β1); parasympathetic slower (M2). Airways: dilate (β2); constrict and secrete (M3). Bladder: detrusor relaxes (β3), sphincter contracts (α1); detrusor contracts (M3). Eye: pupil dilates (α1); constricts (M3). Gut: motility falls; motility and secretion rise.",
     ["Heart: β1 vs M2.", "Airways: β2 vs M3.", "Bladder: β3/α1 vs M3.", "Eye: α1 vs M3."],
     terms=["β1", "M2", "β2", "M3", "detrusor", "pupil dilates"],
     cols=3, rows=6, cover=True, rowH=50, narrowGrid=True, narrowRowH=62,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"},
             {"label": "Sympathetic", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Parasympathetic", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Heart", "col": 0, "row": 1, "colour": "muted"},
             {"label": "Faster, stronger (β1)", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Slower (M2)", "col": 2, "row": 1, "colour": "a3"},
             {"label": "Airways", "col": 0, "row": 2, "colour": "muted"},
             {"label": "Dilate (β2)", "col": 1, "row": 2, "colour": "a2"},
             {"label": "Constrict, secrete (M3)", "col": 2, "row": 2, "colour": "a3"},
             {"label": "Bladder", "col": 0, "row": 3, "colour": "muted"},
             {"label": "Hold (β3, α1)", "col": 1, "row": 3, "colour": "a2"},
             {"label": "Empty (M3)", "col": 2, "row": 3, "colour": "a3"},
             {"label": "Pupil", "col": 0, "row": 4, "colour": "muted"},
             {"label": "Dilates (α1)", "col": 1, "row": 4, "colour": "a2"},
             {"label": "Constricts (M3)", "col": 2, "row": 4, "colour": "a3"},
             {"label": "Gut", "col": 0, "row": 5, "colour": "muted"},
             {"label": "Motility ↓", "col": 1, "row": 5, "colour": "a2"},
             {"label": "Motility, secretion ↑", "col": 2, "row": 5, "colour": "a3"}])

B.mk("u02-13", "pha-ans-wiring", "process", "Autonomic wiring",
     "Exception: sympathetic nerves to sweat glands use acetylcholine.",
     "Two chains share a first step. Both branches: preganglionic nerve releases acetylcholine onto nicotinic receptors at the ganglion. Parasympathetic: postganglionic acetylcholine onto muscarinic receptors. Sympathetic: postganglionic noradrenaline onto α and β adrenoceptors; the adrenal medulla releases adrenaline into the blood.",
     ["Ganglion: ACh → nicotinic.", "Parasympathetic: ACh → muscarinic.", "Sympathetic: NA → α, β."],
     terms=["nicotinic receptors", "muscarinic", "adrenoceptors", "adrenal medulla", "sweat glands"],
     kind="chain", end="parasympathetic: ACh → muscarinic · sympathetic: noradrenaline → α/β",
     steps=[{"label": "CNS"}, {"label": "Ganglion", "note": "ACh → nicotinic"}, {"label": "Postganglionic nerve"}, {"label": "Organ"}])

# u02-14
B.mk("u02-14", "pha-antimuscarinic-effects", "radial", "Antimuscarinic effects",
     "\"Dry as a bone, red as a beet, blind as a bat, mad as a hatter.\"",
     "Antimuscarinic effects in the centre with seven arms: dry mouth; flushing; blurred vision; confusion; constipation; urinary retention; tachycardia. Burden from many drugs adds up and is linked to cognitive decline and falls.",
     ["Dry.", "Red.", "Blind.", "Mad.", "Constipation.", "Retention.", "Tachycardia."],
     terms=["Dry as a bone", "dry mouth", "blurred vision", "urinary retention", "tachycardia", "burden"],
     count=8, inward=False, centre={"label": "Antimuscarinic"},
     arms=spread([{"label": "Dry mouth"}, {"label": "Flushing"}, {"label": "Blurred vision"}, {"label": "Confusion"},
                  {"label": "Constipation"}, {"label": "Urinary retention"}, {"label": "Tachycardia"}]))

B.mk("u02-14", "pha-cholinergic-groups", "blocks", "Three cholinergic drug groups",
     "Tricyclics, some antihistamines and antipsychotics add hidden antimuscarinic burden.",
     "Three columns. Antimuscarinics: atropine, hyoscine, oxybutynin, solifenacin, ipratropium, tiotropium. Anticholinesterases: donepezil, rivastigmine, galantamine, pyridostigmine, neostigmine. Neuromuscular blockers: nicotinic receptors at the neuromuscular junction in anaesthesia.",
     ["Antimuscarinics.", "Anticholinesterases.", "Neuromuscular blockers."],
     terms=["Antimuscarinics", "Anticholinesterases", "Neuromuscular blockers", "oxybutynin", "pyridostigmine"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Antimuscarinics", "note": "atropine, oxybutynin, tiotropium", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Anticholinesterases", "note": "donepezil, pyridostigmine, neostigmine", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Neuromuscular blockers", "note": "nicotinic, in anaesthesia", "col": 2, "row": 0, "colour": "a1"}])

# u02-15
B.mk("u02-15", "pha-adrenoceptors", "blocks", "Adrenoceptors and their drugs",
     "Adrenaline acts on α and β: first-line for anaphylaxis, intramuscularly.",
     "Four rows. α1: vasoconstriction; blockers doxazosin and tamsulosin (postural hypotension). α2: presynaptic inhibition; agonist clonidine. β1: heart; blocker bisoprolol. β2: bronchodilation; agonists salbutamol, formoterol.",
     ["α1: doxazosin, tamsulosin.", "α2: clonidine.", "β1: bisoprolol.", "β2: salbutamol."],
     terms=["α1", "α2", "β1", "β2", "doxazosin", "clonidine", "bisoprolol"],
     cols=3, rows=4, cover=True, rowH=56, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "α1", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Vasoconstriction", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Block: doxazosin, tamsulosin", "col": 2, "row": 0, "colour": "a2"},
             {"label": "α2", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Less NA release", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Agonist: clonidine", "col": 2, "row": 1, "colour": "a4"},
             {"label": "β1", "col": 0, "row": 2, "colour": "a1"},
             {"label": "Heart rate, force", "col": 1, "row": 2, "colour": "a1"},
             {"label": "Block: bisoprolol", "col": 2, "row": 2, "colour": "a1"},
             {"label": "β2", "col": 0, "row": 3, "colour": "a3"},
             {"label": "Bronchodilation", "col": 1, "row": 3, "colour": "a3"},
             {"label": "Agonist: salbutamol", "col": 2, "row": 3, "colour": "a3"}])

B.mk("u02-15", "pha-bb-cautions", "radial", "β-blocker cautions",
     "Don't stop abruptly in angina: rebound can worsen symptoms.",
     "β-blockers in the centre with five arms: bronchospasm (avoid non-selective in asthma); masked hypoglycaemia warnings; bradycardia; fatigue and cold extremities; rebound if stopped abruptly.",
     ["Bronchospasm.", "Masks hypoglycaemia.", "Bradycardia.", "Fatigue, cold hands.", "Rebound."],
     terms=["bronchospasm", "mask the warning signs of hypoglycaemia", "bradycardia", "cold extremities", "rebound"],
     count=6, inward=False, centre={"label": "β-blockers"},
     arms=spread([{"label": "Bronchospasm", "note": "asthma"}, {"label": "Masks hypos"}, {"label": "Bradycardia"}, {"label": "Fatigue, cold"}, {"label": "Rebound", "note": "don't stop abruptly"}]))

# u02-16
B.mk("u02-16", "pha-histamine-receptors", "blocks", "Histamine receptors",
     "Antihistamines aren't the treatment for anaphylaxis: adrenaline is.",
     "Two main receptors. H1: itch, sneezing, vasodilation, wheals and swelling, bronchoconstriction. H2: gastric acid secretion (famotidine blocks it). H3 and H4: brain and immune cells.",
     ["H1: itch, wheal, bronchospasm.", "H2: acid.", "H3, H4: brain, immune."],
     terms=["H1 receptors", "H2 receptors", "gastric acid secretion", "famotidine"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "H1", "note": "itch, sneeze, wheal, bronchoconstriction", "col": 0, "row": 0, "colour": "a1"},
             {"label": "H2", "note": "gastric acid", "col": 1, "row": 0, "colour": "a2"},
             {"label": "H3, H4", "note": "brain, immune cells", "col": 2, "row": 0, "colour": "muted"}])

B.mk("u02-16", "pha-antihistamine-gens", "blocks", "First- and second-generation H1 antihistamines",
     "Second generation is first choice for allergic rhinitis and urticaria.",
     "Two columns. First generation (chlorphenamine, promethazine): sedating and antimuscarinic; useful at night; risky for driving and older people. Second generation (cetirizine, loratadine, fexofenadine): less sedating, once daily.",
     ["First: sedating, antimuscarinic.", "Second: less sedating, once daily."],
     terms=["First-generation H1", "Second-generation H1", "chlorphenamine", "cetirizine", "fexofenadine"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "First generation", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Second generation", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Chlorphenamine, promethazine", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Cetirizine, loratadine, fexofenadine", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Sedating; antimuscarinic", "col": 0, "row": 2, "colour": "a2"},
             {"label": "Less sedating; once daily", "col": 1, "row": 2, "colour": "a3"}])

# u02-17
B.mk("u02-17", "pha-eicosanoids", "blocks", "From arachidonic acid",
     "Montelukast blocks leukotriene receptors in asthma.",
     "Arachidonic acid is released from membranes. COX makes prostaglandins (pain, fever, inflammation, gastric protection, renal blood flow) and thromboxane (platelet aggregation). Lipoxygenase makes leukotrienes (bronchoconstriction).",
     ["Arachidonic acid.", "COX → prostaglandins, thromboxane.", "LOX → leukotrienes."],
     terms=["Arachidonic acid", "COX", "prostaglandins", "thromboxane", "Lipoxygenase", "leukotrienes"],
     cols=3, rows=3, cover=True, rowH=60,
     blocks=[{"label": "Arachidonic acid (membranes)", "col": 0, "row": 0, "cs": 3, "colour": "muted"},
             {"label": "COX (NSAIDs block)", "col": 0, "row": 1, "cs": 2, "colour": "a1"},
             {"label": "Lipoxygenase", "col": 2, "row": 1, "colour": "a3"},
             {"label": "Prostaglandins", "note": "pain, fever, gut, kidney", "col": 0, "row": 2, "colour": "a1"},
             {"label": "Thromboxane", "note": "platelets", "col": 1, "row": 2, "colour": "a2"},
             {"label": "Leukotrienes", "note": "bronchoconstriction", "col": 2, "row": 2, "colour": "a3"}])

B.mk("u02-17", "pha-nsaid-harms", "radial", "Why NSAIDs harm",
     "Each harm is a lost prostaglandin job.",
     "NSAIDs in the centre with five arms: stomach (less mucosal protection: ulcers, bleeding); kidney (less blood flow: AKI, worse with ACE inhibitors and diuretics); cardiovascular risk; fluid retention; asthma worsening in NSAID-sensitive people.",
     ["Stomach: ulcers.", "Kidney: AKI.", "Cardiovascular risk.", "Fluid retention.", "Asthma in sensitive people."],
     terms=["mucosal protection", "acute kidney injury", "cardiovascular risk", "NSAID sensitivity", "ACE inhibitors and diuretics"],
     count=6, inward=False, centre={"label": "NSAID", "note": "COX block"},
     arms=spread([{"label": "Stomach", "note": "ulcers, bleeding"}, {"label": "Kidney", "note": "AKI (+ACEi, diuretic)"}, {"label": "CV risk"},
                  {"label": "Fluid retention"}, {"label": "Asthma", "note": "if sensitive"}]))

# u02-18
B.mk("u02-18", "pha-dopamine-pathways", "blocks", "Three dopamine pathways",
     "One drug, D2 blockade, gives the benefit and two side effects.",
     "Three rows. Mesolimbic: reward and motivation; D2 blockade treats psychosis; levodopa can cause hallucinations or impulse control problems. Nigrostriatal: movement; D2 blockade causes parkinsonism. Tuberoinfundibular: prolactin; D2 blockade raises prolactin.",
     ["Mesolimbic: antipsychotic effect.", "Nigrostriatal: parkinsonism.", "Tuberoinfundibular: prolactin."],
     terms=["mesolimbic", "nigrostriatal", "tuberoinfundibular", "parkinsonism", "raised prolactin"],
     cols=3, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Mesolimbic", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Reward", "col": 1, "row": 0, "colour": "a1"},
             {"label": "D2 block: antipsychotic", "col": 2, "row": 0, "colour": "good"},
             {"label": "Nigrostriatal", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Movement", "col": 1, "row": 1, "colour": "a2"},
             {"label": "D2 block: parkinsonism", "col": 2, "row": 1, "colour": "bad"},
             {"label": "Tuberoinfundibular", "col": 0, "row": 2, "colour": "a3"},
             {"label": "Prolactin", "col": 1, "row": 2, "colour": "a3"},
             {"label": "D2 block: prolactin ↑", "col": 2, "row": 2, "colour": "bad"}])

B.mk("u02-18", "pha-cns-transmitters", "blocks", "Brain transmitters and drugs",
     "Most CNS drugs nudge one of five systems.",
     "Five systems. Dopamine: antipsychotics block D2; levodopa replaces it. Serotonin: SSRIs raise it; ondansetron blocks 5-HT3. Noradrenaline: SNRIs raise it. GABA (inhibitory): benzodiazepines enhance it. Glutamate (excitatory): memantine blocks NMDA.",
     ["Dopamine.", "Serotonin.", "Noradrenaline.", "GABA.", "Glutamate."],
     terms=["Dopamine", "Serotonin (5-HT)", "Noradrenaline", "GABA", "Glutamate", "memantine", "ondansetron"],
     cols=5, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Dopamine", "note": "antipsychotics; levodopa", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Serotonin", "note": "SSRIs; ondansetron", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Noradrenaline", "note": "SNRIs", "col": 2, "row": 0, "colour": "a3"},
             {"label": "GABA", "note": "benzodiazepines", "col": 3, "row": 0, "colour": "a4"},
             {"label": "Glutamate", "note": "memantine (NMDA)", "col": 4, "row": 0, "colour": "a5"}])

# u02-19
B.mk("u02-19", "pha-adr-risk", "radial", "Who gets adverse drug reactions",
     "Prevent: dose for kidney function, check interactions and allergies, monitor, counsel.",
     "ADR risk in the centre with six arms: older age; polypharmacy; renal or hepatic impairment; narrow therapeutic index drugs; previous ADRs; pregnancy.",
     ["Older age.", "Polypharmacy.", "Kidney or liver.", "Narrow TI.", "Previous ADR.", "Pregnancy."],
     terms=["Older age", "polypharmacy", "renal or hepatic impairment", "narrow therapeutic index", "previous ADRs", "pregnancy"],
     count=7, inward=True, centre={"label": "ADR risk"},
     arms=spread([{"label": "Older age"}, {"label": "Polypharmacy"}, {"label": "Kidney, liver"}, {"label": "Narrow TI drug"}, {"label": "Previous ADR"}, {"label": "Pregnancy"}]))

# u02-20
B.mk("u02-20", "pha-interaction-examples", "blocks", "Interactions by mechanism",
     "Judge severity, evidence and the person's circumstances using the BNF.",
     "Six rows. Absorption: antacids or calcium with tetracyclines, quinolones, levothyroxine. Metabolism: CYP inhibitors raise, inducers lower. Excretion: NSAIDs, ACE inhibitors and thiazides raise lithium. Transport: P-glycoprotein inhibitors raise digoxin. Additive: two sedatives; NSAID with anticoagulant. Antagonistic: NSAID against antihypertensives; β-blocker against salbutamol.",
     ["Absorption.", "Metabolism.", "Excretion.", "Transport.", "Additive.", "Antagonistic."],
     terms=["Absorption", "Metabolism", "Excretion", "Transport", "Additive or synergistic", "Antagonistic"],
     cols=2, rows=6, cover=True, rowH=50, narrowGrid=True, narrowRowH=64,
     blocks=[{"label": "Absorption", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Antacid + levothyroxine", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Metabolism", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Clarithromycin ↑; rifampicin ↓", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Excretion", "col": 0, "row": 2, "colour": "a1"},
             {"label": "NSAID, ACEi, thiazide → lithium ↑", "col": 1, "row": 2, "colour": "a1"},
             {"label": "Transport", "col": 0, "row": 3, "colour": "a1"},
             {"label": "P-gp inhibitor → digoxin ↑", "col": 1, "row": 3, "colour": "a1"},
             {"label": "PD: additive", "col": 0, "row": 4, "colour": "a2"},
             {"label": "NSAID + anticoagulant: bleeding", "col": 1, "row": 4, "colour": "a2"},
             {"label": "PD: antagonistic", "col": 0, "row": 5, "colour": "a2"},
             {"label": "β-blocker vs salbutamol", "col": 1, "row": 5, "colour": "a2"}])

# u02-21
B.mk("u02-21", "pha-napqi", "process", "How paracetamol overdose damages the liver",
     "Treatment decisions use time and plasma level, following national guidance.",
     "A chain: overdose; more drug goes to the toxic metabolite NAPQI; glutathione is used up; NAPQI damages liver cells. Acetylcysteine replenishes glutathione.",
     ["Overdose.", "NAPQI builds up.", "Glutathione depleted.", "Liver damage.", "Acetylcysteine restores glutathione."],
     terms=["NAPQI", "glutathione is depleted", "Acetylcysteine replenishes glutathione"],
     kind="chain", end="acetylcysteine replenishes glutathione",
     steps=[{"label": "Overdose"}, {"label": "NAPQI ↑"}, {"label": "Glutathione used up"}, {"label": "Liver cell damage"}])

B.mk("u02-21", "pha-poisonings", "blocks", "Four poisonings to know",
     "TOXBASE and the National Poisons Information Service give current advice.",
     "Four rows. Paracetamol: NAPQI liver damage; acetylcysteine. Opioids: respiratory depression; naloxone. Benzodiazepines: sedation, worse with alcohol or opioids; flumazenil rarely (seizures). Tricyclics: arrhythmias and seizures.",
     ["Paracetamol: acetylcysteine.", "Opioids: naloxone.", "Benzodiazepines: supportive.", "Tricyclics: arrhythmias."],
     terms=["Paracetamol", "naloxone", "flumazenil", "Tricyclic antidepressants", "TOXBASE"],
     cols=2, rows=4, cover=True, rowH=60, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Paracetamol", "note": "liver", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Acetylcysteine", "col": 1, "row": 0, "colour": "good"},
             {"label": "Opioids", "note": "breathing", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Naloxone", "col": 1, "row": 1, "colour": "good"},
             {"label": "Benzodiazepines", "note": "sedation", "col": 0, "row": 2, "colour": "a3"},
             {"label": "Supportive; flumazenil rarely", "col": 1, "row": 2, "colour": "a3"},
             {"label": "Tricyclics", "note": "arrhythmia, seizures", "col": 0, "row": 3, "colour": "bad"},
             {"label": "Specialist advice", "col": 1, "row": 3, "colour": "a4"}])

# u02-22
B.mk("u02-22", "pha-pgx", "blocks", "Pharmacogenomic tests to know",
     "DPYD testing before fluoropyrimidines is standard in the UK.",
     "Six genes. CYP2D6: codeine to morphine. CYP2C19: activates clopidogrel. TPMT: azathioprine and mercaptopurine. DPYD: fluorouracil and capecitabine. HLA-B*57:01: abacavir hypersensitivity. HLA-B*15:02: carbamazepine skin reactions in some South-East Asian ancestry.",
     ["CYP2D6: codeine.", "CYP2C19: clopidogrel.", "TPMT: azathioprine.", "DPYD: fluorouracil.", "HLA-B*57:01: abacavir.", "HLA-B*15:02: carbamazepine."],
     terms=["CYP2D6", "CYP2C19", "TPMT", "DPYD", "HLA-B*57:01", "HLA-B*15:02"],
     cols=2, rows=6, cover=True, rowH=50, narrowGrid=True, narrowRowH=60,
     blocks=[{"label": "CYP2D6", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Codeine → morphine", "col": 1, "row": 0, "colour": "a1"},
             {"label": "CYP2C19", "col": 0, "row": 1, "colour": "a1"},
             {"label": "Activates clopidogrel", "col": 1, "row": 1, "colour": "a1"},
             {"label": "TPMT", "col": 0, "row": 2, "colour": "a3"},
             {"label": "Azathioprine: marrow toxicity", "col": 1, "row": 2, "colour": "a3"},
             {"label": "DPYD", "col": 0, "row": 3, "colour": "a3"},
             {"label": "Fluorouracil, capecitabine", "col": 1, "row": 3, "colour": "a3"},
             {"label": "HLA-B*57:01", "col": 0, "row": 4, "colour": "a2"},
             {"label": "Abacavir hypersensitivity", "col": 1, "row": 4, "colour": "a2"},
             {"label": "HLA-B*15:02", "col": 0, "row": 5, "colour": "a2"},
             {"label": "Carbamazepine skin reactions", "col": 1, "row": 5, "colour": "a2"}])

B.mk("u02-22", "pha-codeine-2d6", "blocks", "Codeine and CYP2D6",
     "Contraindicated under 12 years and in breastfeeding.",
     "Three metaboliser types. Poor: little morphine made, little pain relief. Normal: expected effect. Ultra-rapid: too much morphine, risk of toxicity.",
     ["Poor: no relief.", "Normal: expected.", "Ultra-rapid: toxicity."],
     terms=["Ultra-rapid metabolisers", "poor metabolisers", "contraindicated in children under 12"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Poor metaboliser", "note": "little morphine: no relief", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Normal", "note": "expected effect", "col": 1, "row": 0, "colour": "good"},
             {"label": "Ultra-rapid", "note": "toxic morphine levels", "col": 2, "row": 0, "colour": "bad"}])

# u02-23
B.mk("u02-23", "pha-dev-pipeline", "process", "From molecule to medicine",
     "The MHRA grants a marketing authorisation with the SPC.",
     "A chain: discovery and preclinical (lab and animal studies); phase I (healthy volunteers: safety, PK); phase II (patients: dose finding, early efficacy); phase III (large RCTs against comparators); MHRA licence; phase IV pharmacovigilance.",
     ["Preclinical.", "Phase I.", "Phase II.", "Phase III.", "Licence.", "Phase IV."],
     terms=["preclinical", "Phase I", "Phase II", "Phase III", "MHRA", "Phase IV"],
     kind="chain", end="phase IV: pharmacovigilance",
     steps=[{"label": "Preclinical"}, {"label": "Phase I", "note": "volunteers, safety"}, {"label": "Phase II", "note": "dose finding"},
            {"label": "Phase III", "note": "large RCTs"}, {"label": "MHRA licence"}])

B.mk("u02-23", "pha-after-licence", "blocks", "After licensing",
     "Rare and long-term effects appear only in large populations.",
     "Three post-licence steps. Black triangle (▼): additional monitoring; report all suspected reactions by Yellow Card. Phase IV studies and pharmacovigilance. Health technology appraisal: NICE (England), SMC (Scotland), AWTTC (Wales).",
     ["Black triangle.", "Pharmacovigilance.", "NICE, SMC, AWTTC."],
     terms=["black triangle", "Yellow Card", "pharmacovigilance", "SMC", "AWTTC"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "▼ Black triangle", "note": "report all suspected reactions", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Pharmacovigilance", "note": "phase IV", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Appraisal", "note": "NICE, SMC, AWTTC", "col": 2, "row": 0, "colour": "a1"}])

# u02-24
B.mk("u02-24", "pha-small-bio-biosimilar", "blocks", "Generic, biologic, biosimilar",
     "In the UK, biologicals are prescribed by brand name for traceability.",
     "Three columns. Small molecule generic: identical active substance; usually oral. Biologic: made by living cells; large, variable between batches; usually injected. Biosimilar: highly similar to the reference biologic in structure, function, safety and efficacy, not identical.",
     ["Generic: identical.", "Biologic: made by cells.", "Biosimilar: highly similar."],
     terms=["biosimilar", "highly similar", "isn't identical", "prescribed by brand name", "living cells"],
     cols=3, rows=2, cover=True, rowH=80, narrowGrid=True, narrowRowH=90,
     blocks=[{"label": "Generic", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Biologic", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Biosimilar", "col": 2, "row": 0, "colour": "a2"},
             {"label": "Identical small molecule", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Made by cells; injected", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Highly similar, not identical", "col": 2, "row": 1, "colour": "a2"}])

B.mk("u02-24", "pha-biologic-risks", "radial", "Biologic risks",
     "Screen for tuberculosis before anti-TNF treatment.",
     "Biologics in the centre with four arms: anti-drug antibodies reduce effect; serious infections, including tuberculosis reactivation with anti-TNF; injection site reactions; batch variability, so record the brand.",
     ["Anti-drug antibodies.", "Infection, TB.", "Injection site reactions.", "Record the brand."],
     terms=["anti-drug antibodies", "infection risk", "tuberculosis", "injection site"],
     count=5, inward=False, centre={"label": "Biologic"},
     arms=spread([{"label": "Anti-drug antibodies"}, {"label": "Infection", "note": "TB with anti-TNF"}, {"label": "Injection site"}, {"label": "Record brand"}], 45))

R = [("u02-03", "med-receptor-families", "Four receptor families, from milliseconds to hours"),
     ("u02-04", "med-dose-response", "Agonists, partial agonists and antagonists"),
     ("u02-08", "bio-second-messenger-al", "The second messenger model"),
     ("u02-13", "nurs-ans-compare", "Sympathetic and parasympathetic"),
     ("u02-15", "nurs-ans-receptors", "Receptors and the medicines that act on them"),
     ("u02-19", "med-adr-abcdef", "ADR types A to F"),
     ("u02-20", "nurs-interaction-types", "Types of drug interaction"),
     ("u02-20", "med-p450", "CYP450 inducers and inhibitors"),
     ("u02-21", "med-paracetamol-line", "The paracetamol treatment line"),
     ("u02-23", "nurs-trial-phases", "Phases of medicine trials")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
