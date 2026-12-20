"""Veterinary 07, pharmacology and medicines law."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("veterinary", "u07")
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


# u07-01 Pharmacokinetics
B.reuse("u07-01", "med-bioavailability", "Oral drugs lose some dose to first-pass liver metabolism before reaching the circulation.")

chain("u07-01", "vet-adme", "ADME",
      "Intravenous drugs skip absorption: bioavailability 100%.",
      "A chain: absorption (into blood; first-pass effect for oral drugs); distribution (blood flow, protein binding, fat solubility); metabolism (mostly liver, phase I and II); excretion (kidney, bile).",
      ["Absorption.", "Distribution.", "Metabolism.", "Excretion."],
      ["Absorption", "Distribution", "Metabolism", "first-pass effect", "plasma protein binding"],
      [("Absorption", "first-pass if oral"), ("Distribution", "protein binding, fat solubility"), ("Metabolism", "liver: phase I, II")],
      "excretion")

B.reuse("u07-01", "med-half-life", "First-order elimination: half remains after each half-life.")

B.reuse("u07-01", "nurs-steady-state", "Repeated doses reach steady state after about four to five half-lives.")

# u07-02 Pharmacodynamics
row("u07-02", "vet-drug-targets", "Four protein targets",
    "Affinity is how strongly a drug binds; intrinsic activity is how well it activates.",
    "Most drugs act on receptors, enzymes, ion channels or transporters.",
    ["Receptors.", "Enzymes.", "Ion channels.", "Transporters."],
    ["receptors", "enzymes", "ion channels", "transporters", "Affinity", "intrinsic activity"],
    [("Receptors", None, "a1"), ("Enzymes", None, "a3"), ("Ion channels", None, "a4"), ("Transporters", None, "a5")], rowH=90)

B.reuse("u07-02", "med-dose-response", "Full and partial agonists, and the right shift a competitive antagonist causes.")

B.mk("u07-02", "vet-therapeutic-index", "graph", "The therapeutic index",
     "A narrow therapeutic index means monitoring is needed.",
     "Two log dose–response curves: effect, with ED50 at log dose 0, and toxicity, with TD50 at log dose 1 (ten times higher). Therapeutic index = TD50 / ED50 = 10. Illustrative.",
     ["ED50.", "TD50.", "TI = TD50/ED50."],
     terms=["therapeutic index", "TD50 divided by ED50", "narrow therapeutic index"],
     range={"x": [-3, 4], "y": [0, 110]}, ticks=[[-2, -1, 0, 1, 2, 3], [0, 50, 100]], height=280,
     axisLabels=["log dose (illustrative)", "% responding"], labelHalo=True,
     curves=[{"expr": "100/(1+10^(-2*x))", "domain": [-3, 4], "colour": "good", "width": 3, "label": "effect", "labelAt": [-1.4, 70]},
             {"expr": "100/(1+10^(-2*(x-1)))", "domain": [-3, 4], "colour": "bad", "width": 3, "label": "toxicity", "labelAt": [2.4, 50]}],
     points=[{"x": 0, "y": 50, "label": "ED50", "dx": -22}, {"x": 1, "y": 50, "label": "TD50", "dx": 24, "dy": 12}],
     checks=[{"type": "value", "expr": "100/(1+10^(-2*x))", "x": 0, "between": [49.9, 50.1], "name": "ED50 at 0"},
             {"type": "value", "expr": "100/(1+10^(-2*(x-1)))", "x": 1, "between": [49.9, 50.1], "name": "TD50 at 1"}])

# u07-03 Species differences
table("u07-03", "vet-species-pk", "Why species handle drugs differently",
      "Never give human medicines to pets without veterinary advice.",
      "Four. Cats: low glucuronidation (UGT1A6): paracetamol, aspirin, some NSAIDs; very sensitive to permethrin. Ruminants: the rumen dilutes and degrades oral drugs; antibiotics disrupt microbes. Horses: hindgut fermenters; some antibiotics (clindamycin) cause fatal colitis. Dogs with MDR1: ivermectin sensitivity.",
      ["Cat: glucuronidation.", "Ruminant: rumen.", "Horse: hindgut.", "MDR1 dogs."],
      ["glucuronidation", "paracetamol", "permethrin", "Ruminants", "hindgut fermenters", "MDR1"],
      [("Cat", "Low glucuronidation; permethrin"), ("Ruminant", "Rumen dilutes, degrades oral drugs"), ("Horse", "Hindgut: some antibiotics dangerous"), ("Collie (MDR1)", "Macrocyclic lactones")])

chain("u07-03", "vet-mdr1", "The MDR1 mutation",
      "A genetic test is available; data sheets warn about herding breeds.",
      "A chain: herding breeds such as Collies and Australian Shepherds carry the MDR1 (ABCB1) mutation; no working P-glycoprotein pump at the blood-brain barrier; macrocyclic lactones such as ivermectin enter the brain; severe neurological signs.",
      ["MDR1 mutation.", "No P-glycoprotein.", "Drug enters brain.", "Neurological signs."],
      ["MDR1", "P-glycoprotein", "blood-brain barrier", "macrocyclic lactones", "Collies"],
      [("MDR1 mutation", "Collies, Aussies"), ("No P-glycoprotein", "blood-brain barrier"), ("Ivermectin enters brain", None)],
      "severe neurological signs", endColour="bad")

chain("u07-03", "vet-permethrin-cat", "A cat given a dog flea product",
      "Suspected permethrin poisoning needs urgent veterinary treatment.",
      "A chain: a permethrin dog spot-on is applied to a cat; the cat cannot clear it well; tremors, twitching and seizures; urgent veterinary treatment.",
      ["Dog spot-on on cat.", "Poor clearance.", "Tremors, seizures.", "Urgent treatment."],
      ["permethrin", "dog spot-on", "urgent veterinary treatment"],
      [("Permethrin spot-on", "made for dogs"), ("Cat clears it poorly", None), ("Tremors, seizures", None)],
      "urgent veterinary treatment")

# u07-04 ADRs
B.mk("u07-04", "vet-adr-ab", "blocks", "Type A against type B reactions",
     "Other kinds: long-term, delayed (injection site sarcoma) and lack of efficacy.",
     "Type A (augmented): predictable, dose-related exaggeration of the normal effect, e.g. gastrointestinal ulceration with NSAIDs. Type B (bizarre): unpredictable, not dose-related, e.g. anaphylaxis or idiosyncratic liver damage.",
     ["Type A: predictable, dose-related.", "Type B: unpredictable."],
     terms=["type A (augmented)", "type B (bizarre)", "anaphylaxis", "idiosyncratic"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=72,
     blocks=[{"label": "Type A (augmented)", "col": 0, "row": 0, "colour": "a3"}, {"label": "Type B (bizarre)", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Predictable, dose-related", "col": 0, "row": 1, "colour": "a3"}, {"label": "Unpredictable, not dose-related", "col": 1, "row": 1, "colour": "a2"},
             {"label": "NSAID gut ulcer", "col": 0, "row": 2, "colour": "a3"}, {"label": "Anaphylaxis, idiosyncratic liver", "col": 1, "row": 2, "colour": "a2"}])

chain("u07-04", "vet-adr-steps", "Managing a suspected reaction",
      "Suspicion is enough to report.",
      "A chain: stop the suspected medicine if safe and treat the animal; record product, batch, timing, signs and outcome; report to the VMD and the marketing authorisation holder; the VMD analyses reports and can change data sheets or withdraw products.",
      ["Stop, treat.", "Record.", "Report to VMD.", "VMD acts."],
      ["Veterinary Medicines Directorate", "batch number", "Pharmacovigilance", "suspicion is enough"],
      [("Stop and treat", None), ("Record", "product, batch, timing"), ("Report", "VMD + MA holder")],
      "VMD may change data sheet or withdraw")

# u07-05 VMR
radial("u07-05", "vet-vmr-aims", "What the VMR protects",
       "Enforced by the Veterinary Medicines Directorate, an agency of Defra.",
       "The Veterinary Medicines Regulations 2013 (amended 2024) in the centre, protecting animal health, public health (including food consumers) and the environment.",
       ["Animal health.", "Public health.", "Environment."],
       ["Veterinary Medicines Regulations 2013", "animal health", "public health", "environment"],
       "VMR 2013 (2024)", [("Animal health", None), ("Public health", "food consumers"), ("Environment", None)], inward=False, offset=90)

chain("u07-05", "vet-ma-to-spc", "From marketing authorisation to data sheet",
      "Using a product outside its SPC is off-label: only under the cascade.",
      "A chain: the product is shown to have good quality, safety and efficacy; a marketing authorisation is granted; the SPC (data sheet) sets species, indications, contraindications and withdrawal periods.",
      ["Quality, safety, efficacy.", "Marketing authorisation.", "SPC."],
      ["marketing authorisation", "quality", "summary of product characteristics", "off-label", "cascade"],
      [("Quality, safety, efficacy", None), ("Marketing authorisation", None), ("SPC (data sheet)", "species, indications, withdrawal")],
      "off-label only under the cascade")

table("u07-05", "vet-medicine-records", "Records and duties",
      "Practice premises that supply medicines must be registered with the VMD.",
      "Four duties. Vets: records of medicines received and supplied, kept five years. Keepers of food animals: record all medicines bought and given. Records: product, batch, date, amount, animal, withdrawal period. Storage as the SPC says, e.g. fridge for vaccines.",
      ["Vet records 5 years.", "Keeper records.", "Content.", "Storage."],
      ["five years", "food-producing animals", "withdrawal period", "Veterinary practice premises"],
      [("Vet", "Records kept 5 years"), ("Food-animal keeper", "Record everything bought, given"), ("Record contents", "Product, batch, date, animal, withdrawal"), ("Storage", "Per SPC: vaccines in fridge")])

# u07-06 Cascade
chain("u07-06", "vet-cascade-steps", "The prescribing cascade, in order",
      "Move down only if nothing suitable exists at the step above; cost is not a reason.",
      "A chain: first, a UK medicine authorised for this condition in this species. Only if none: Step 1, a UK veterinary medicine for another species or condition. Only if none: Step 2, a UK human medicine or a veterinary medicine imported under a special import certificate. Only if none: Step 3, an extemporaneous preparation.",
      ["Authorised product.", "Step 1.", "Step 2.", "Step 3."],
      ["prescribing cascade", "Step 1", "Step 2", "special import certificate", "Step 3", "extemporaneous"],
      [("Authorised for this use", "first choice"), ("Step 1", "UK vet medicine, other species or condition"), ("Step 2", "UK human, or imported vet medicine")],
      "Step 3: extemporaneous preparation")

table("u07-06", "vet-cascade-food", "Cascade rules for food-producing animals",
      "Using a banned substance in a food animal is a criminal offence.",
      "Four rules: the active substance must be allowed with MRLs set; statutory minimum withdrawal periods apply unless the product's is longer; vet and keeper keep records; horses declared food-producing in their passport follow these rules.",
      ["MRL-listed substance.", "Statutory withdrawal.", "Records.", "Horse passport."],
      ["maximum residue limits", "Statutory minimum withdrawal periods", "passport", "criminal offence"],
      [("Substance", "Must be allowed, MRL set"), ("Withdrawal", "Statutory minimum or longer"), ("Records", "Vet and keeper"), ("Horses", "Food status from passport")])

# u07-07 Prescription categories
table("u07-07", "vet-distribution-categories", "Distribution categories",
      "POM-V needs a clinical assessment of animals under the vet's care.",
      "Four categories. POM-V: vet only, after clinical assessment. POM-VPS: vet, pharmacist or SQP; many farm wormers. NFA-VPS: same prescribers, companion animals. AVM-GSL: general sale.",
      ["POM-V.", "POM-VPS.", "NFA-VPS.", "AVM-GSL."],
      ["POM-V", "POM-VPS", "Suitably Qualified Person", "NFA-VPS", "AVM-GSL"],
      [("POM-V", "Vet only; clinical assessment"), ("POM-VPS", "Vet, pharmacist, SQP"), ("NFA-VPS", "Same; companion animals"), ("AVM-GSL", "General sale")], colours=("a2", "a3", "a4", "good"))

table("u07-07", "vet-cd-schedules", "Controlled drug schedules",
      "Schedule 2 and 3 prescriptions are valid for 28 days.",
      "Four schedules. Schedule 2: morphine, methadone, fentanyl; register and safe custody. Schedule 3: buprenorphine, tramadol; special prescription rules. Schedule 4: benzodiazepines (diazepam), anabolic steroids. Schedule 5: low-strength preparations, minimal controls.",
      ["S2: register, locked.", "S3: buprenorphine.", "S4: diazepam.", "S5: minimal."],
      ["Schedule 2", "Schedule 3", "Schedule 4", "Schedule 5", "28 days", "controlled drugs register"],
      [("Schedule 2", "Morphine, methadone, fentanyl: register, safe"), ("Schedule 3", "Buprenorphine, tramadol"), ("Schedule 4", "Diazepam, anabolic steroids"), ("Schedule 5", "Low strength: minimal")], colours=("bad", "a2", "a3", "muted"))

row("u07-07", "vet-cd-duties", "Controlled drug duties in practice",
    "Report thefts or losses to the police.",
    "Four duties: keep a running balance in the CD register and check it; destruction of Schedule 2 stock witnessed by an authorised person; CD keys held by a vet or authorised person; raise concerns about misuse through practice procedures.",
    ["Running balance.", "Witnessed destruction.", "Key control.", "Raise concerns."],
    ["running balance", "authorised person", "CD keys"],
    [("Running balance", "check regularly", "a1"), ("Destruction", "witnessed", "a3"), ("Keys", "vet or authorised", "a4"), ("Concerns", "practice procedure", "a5")], rowH=100)

# u07-08 Withdrawal periods
B.mk("u07-08", "vet-withdrawal-graph", "graph", "Why a withdrawal period exists",
     "Each authorised product's SPC states its withdrawal periods.",
     "Illustrative residue concentration falling after the last treatment, with the maximum residue limit as a horizontal line. Food may enter the food chain only after residues fall below the MRL: the end of the withdrawal period.",
     ["Residue falls.", "MRL line.", "Withdrawal ends below MRL."],
     terms=["residue", "maximum residue limit", "withdrawal period"],
     range={"x": [0, 30], "y": [0, 110]}, ticks=[[0, 10, 20, 30], [0, 20, 100]], height=260,
     axisLabels=["days after last treatment (illustrative)", "residue level"], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "100*0.85^x", "domain": [0, 30], "colour": "a1", "width": 3, "label": "residue", "labelAt": [5, 70]},
             {"expr": "20", "domain": [0, 30], "colour": "bad", "width": 2, "label": "MRL", "labelAt": [27, 26]}],
     marks=[{"x": 10, "to": 20}],
     points=[{"x": 10, "y": 19.7, "label": "withdrawal ends", "dx": 40, "dy": -12, "colour": "good"}],
     checks=[{"type": "value", "expr": "100*0.85^x", "x": 10, "between": [19, 20.5], "name": "below MRL at 10 days"}])

table("u07-08", "vet-statutory-withdrawal", "Statutory minimum withdrawal periods (cascade use)",
      "Use a longer period if the product's authorised period for any species is longer.",
      "Four foods: meat from mammals and poultry at least 28 days; milk at least 7 days; eggs at least 7 days; fish at least 500 degree-days.",
      ["Meat 28 days.", "Milk 7 days.", "Eggs 7 days.", "Fish 500 degree-days."],
      ["28 days", "7 days", "500 degree-days"],
      [("Meat", "≥ 28 days"), ("Milk", "≥ 7 days"), ("Eggs", "≥ 7 days"), ("Fish", "≥ 500 degree-days")])

row("u07-08", "vet-withdrawal-practice", "Keeping residues out of food",
    "Keep treated cows' milk out of the bulk tank.",
    "Four practices: record the last treatment and the end of withdrawal; mark treated animals (leg bands, spray); discard milk during withdrawal; milk residue tests before returning cows to the herd.",
    ["Record dates.", "Mark animals.", "Discard milk.", "Residue test."],
    ["Mark treated animals", "Discard milk", "bulk tank", "milk residue tests"],
    [("Record dates", None, "a1"), ("Mark animals", "leg bands, spray", "a3"), ("Discard milk", "not in bulk tank", "a2"), ("Residue test", None, "good")], rowH=100)

# u07-09 Responsible antimicrobial use
B.mk("u07-09", "vet-abx-questions", "decision-tree", "Does this case need an antimicrobial?",
     "Many cases of acute diarrhoea recover without one.",
     "Is there evidence of bacterial infection? If no, no antimicrobial. Will it fail to recover without one? If no, no antimicrobial. Can topical treatment, drainage or cleaning not do the job? If no, use those. If yes, take a culture sample and use the narrowest suitable drug for the shortest course.",
     ["Bacterial?", "Would it recover anyway?", "Topical enough?", "Culture; narrow, short."],
     terms=["bacterial", "topical", "culture and sensitivity", "narrowest suitable drug"],
     start="a", nodes={"a": {"q": "Evidence of bacterial infection?", "yes": "b", "no": "n1"},
                       "n1": {"outcome": "No antimicrobial", "tone": "good"},
                       "b": {"q": "Unlikely to recover without one?", "yes": "c", "no": "n2"},
                       "n2": {"outcome": "No antimicrobial", "tone": "good"},
                       "c": {"q": "Topical, drainage or cleaning not enough?", "yes": "go", "no": "top"},
                       "top": {"outcome": "Use topical or local care", "tone": "good"},
                       "go": {"outcome": "Culture; narrowest drug, shortest course", "tone": "neutral"}})

table("u07-09", "vet-prophylaxis-metaphylaxis", "Prophylaxis and metaphylaxis under the 2024 rules",
      "Antimicrobials must not be used routinely or to make up for poor husbandry.",
      "Two terms. Prophylaxis: treating before infection; only in exceptional cases for individuals or a restricted number when infection risk is very high. Metaphylaxis: treating a group when some are already sick; only when spread risk is high and there is no alternative.",
      ["Prophylaxis: exceptional.", "Metaphylaxis: high risk, no alternative."],
      ["Prophylaxis", "metaphylaxis", "routinely"],
      [("Prophylaxis", "Before infection: exceptional only"), ("Metaphylaxis", "Group with some sick: high risk, no alternative"), ("Routine use", "Not allowed")], colours=("a3", "a5", "bad"))

row("u07-09", "vet-amr-surveillance", "Tracking antimicrobial use",
    "HP-CIA use in food animals has fallen to very low levels.",
    "Three mechanisms: UK-VARSS publishes sales and use each year; the RUMA Targets Task Force sets sector targets; Red Tractor requires annual reviews of antibiotic use.",
    ["UK-VARSS.", "RUMA targets.", "Red Tractor."],
    ["UK-VARSS", "RUMA Targets Task Force", "Red Tractor"],
    [("UK-VARSS", "annual sales and use", "a1"), ("RUMA Targets Task Force", "sector targets", "a4"), ("Red Tractor", "annual review", "a3")])

# u07-10 Antimicrobials
table("u07-10", "vet-abx-targets", "Where antibacterials act",
      "Clavulanate inhibits beta-lactamases.",
      "Five targets. Cell wall: beta-lactams (penicillins, cephalosporins) on penicillin-binding proteins. Protein synthesis at the ribosome: aminoglycosides, tetracyclines, macrolides, lincosamides, phenicols. DNA gyrase: fluoroquinolones. Folate synthesis: potentiated sulphonamides. DNA damage: metronidazole.",
      ["Cell wall.", "Ribosome.", "DNA gyrase.", "Folate.", "DNA damage."],
      ["Beta-lactams", "penicillin-binding proteins", "protein synthesis", "DNA gyrase", "potentiated sulphonamides", "Metronidazole"],
      [("Cell wall", "Beta-lactams (+ clavulanate)"), ("Ribosome", "Aminoglycosides, tetracyclines, macrolides"), ("DNA gyrase", "Fluoroquinolones"), ("Folate", "Potentiated sulphonamides"), ("DNA damage", "Metronidazole")])

B.reuse("u07-10", "med-mic", "The minimum inhibitory concentration: the lowest level that stops visible growth.")

B.mk("u07-10", "vet-time-conc", "blocks", "Time-dependent against concentration-dependent killing",
     "Bactericidal drugs kill; bacteriostatic drugs such as tetracyclines stop growth.",
     "Time-dependent (beta-lactams): keep levels above the MIC for long periods: dose frequently. Concentration-dependent (aminoglycosides, fluoroquinolones): high peak levels: larger, less frequent doses.",
     ["Time-dependent: above MIC long.", "Concentration-dependent: high peaks."],
     terms=["Time-dependent", "Concentration-dependent", "minimum inhibitory concentration", "Bactericidal", "Bacteriostatic"],
     cols=2, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=72,
     blocks=[{"label": "Time-dependent", "col": 0, "row": 0, "colour": "a1"}, {"label": "Concentration-dependent", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Beta-lactams", "col": 0, "row": 1, "colour": "a1"}, {"label": "Aminoglycosides, fluoroquinolones", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Time above MIC", "col": 0, "row": 2, "colour": "a1"}, {"label": "High peak level", "col": 1, "row": 2, "colour": "a3"}])

# u07-11 Antiparasitics
table("u07-11", "vet-antiparasitic-actions", "How antiparasitic drugs act",
      "Endectocides act on internal and external parasites.",
      "Five. Benzimidazoles: bind beta-tubulin. Levamisole: nicotinic receptors, spastic paralysis. Macrocyclic lactones (ivermectin, moxidectin, milbemycin): glutamate-gated chloride channels, flaccid paralysis. Praziquantel: tapeworms. Isoxazolines (fluralaner): fleas and ticks.",
      ["BZ: tubulin.", "Levamisole: spastic.", "ML: flaccid.", "Praziquantel: tapeworms.", "Isoxazolines."],
      ["Benzimidazoles", "beta-tubulin", "spastic paralysis", "glutamate-gated chloride channels", "flaccid paralysis", "Praziquantel", "Isoxazolines"],
      [("Benzimidazoles", "Beta-tubulin"), ("Levamisole", "Nicotinic: spastic paralysis"), ("Macrocyclic lactones", "Cl⁻ channels: flaccid paralysis"), ("Praziquantel", "Tapeworms"), ("Isoxazolines", "Fleas, ticks")])

radial("u07-11", "vet-antiparasitic-safety", "Antiparasitic safety issues",
       "Dogs should not swim soon after a spot-on treatment.",
       "Antiparasitic safety in the centre with five issues: MDR1 dogs and macrocyclic lactones; permethrin in cats; isoxazoline neurological warnings; harm to aquatic life; withdrawal periods and dairy restrictions.",
       ["MDR1.", "Permethrin.", "Isoxazolines.", "Aquatic life.", "Withdrawal."],
       ["MDR1", "Permethrin", "neurological", "aquatic life", "Withdrawal periods"],
       "Safety", [("MDR1 dogs", "MLs"), ("Cats", "permethrin"), ("Isoxazolines", "neurological"), ("Aquatic life", "spot-ons"), ("Food animals", "withdrawal")], offset=0)

chain("u07-11", "vet-choose-antiparasitic", "Choosing a product",
      "Follow ESCCAP, SCOPS or COWS advice.",
      "A chain: identify the parasite and its life stage; check the product is authorised for the species and age; consider farm resistance status; match the route (oral, injection, pour-on, spot-on, collar); weigh the animal and give the full amount.",
      ["Parasite, stage.", "Authorised.", "Resistance.", "Route.", "Weigh."],
      ["life stage", "authorised for the species", "resistance status", "ESCCAP"],
      [("Parasite and stage", None), ("Authorised for species", None), ("Resistance status", None), ("Route", "oral, pour-on, spot-on")],
      "weigh and dose fully")

# u07-12 NSAIDs
B.mk("u07-12", "vet-cox-pathway", "blocks", "COX-1 and COX-2",
     "COX-2 selective drugs: meloxicam, robenacoxib, firocoxib.",
     "Arachidonic acid is converted by COX enzymes. COX-1 (constitutive): protects the stomach lining, maintains kidney blood flow, supports platelets. COX-2 (induced): pain, swelling and fever. NSAIDs block COX.",
     ["Arachidonic acid.", "COX-1: protective.", "COX-2: inflammation."],
     terms=["cyclo-oxygenase", "arachidonic acid", "COX-1", "COX-2", "prostaglandins", "meloxicam"],
     cols=2, rows=3, cover=True, rowH=64, narrowGrid=True, narrowRowH=76,
     blocks=[{"label": "Arachidonic acid → prostaglandins", "note": "NSAIDs block COX", "col": 0, "row": 0, "cs": 2, "colour": "muted"},
             {"label": "COX-1 (constitutive)", "col": 0, "row": 1, "colour": "a1"}, {"label": "COX-2 (induced)", "col": 1, "row": 1, "colour": "a2"},
             {"label": "Stomach, kidney flow, platelets", "col": 0, "row": 2, "colour": "a1"}, {"label": "Pain, swelling, fever", "col": 1, "row": 2, "colour": "a2"}])

radial("u07-12", "vet-nsaid-harms", "NSAID adverse effects",
       "Risk rises with high doses, steroid or NSAID combinations and old age.",
       "NSAIDs in the centre with four harms: gastrointestinal ulceration and bleeding; kidney injury (dehydration, hypotension); liver damage (idiosyncratic); reduced platelet function.",
       ["Gut.", "Kidney.", "Liver.", "Platelets."],
       ["Gastrointestinal", "Kidney", "Liver", "platelet"],
       "NSAID", [("Gut", "ulcer, bleeding"), ("Kidney", "dehydration, hypotension"), ("Liver", "idiosyncratic"), ("Platelets", "bleeding")], inward=False)

row("u07-12", "vet-nsaid-safe", "Using NSAIDs safely",
    "Tell owners to stop and call if vomiting, black faeces or anorexia develop.",
    "Four rules: species-authorised product per data sheet; never with corticosteroids or another NSAID, with a washout when switching; avoid in shocked or dehydrated animals; monitor kidney and liver values long-term (ISFM, AAFP for cats).",
    ["Authorised.", "No combinations; washout.", "Not if dehydrated.", "Monitor."],
    ["authorised for the species", "washout", "dehydrated", "ISFM"],
    [("Authorised product", None, "a1"), ("No combinations", "washout", "a2"), ("Not if shocked", "or dehydrated", "a3"), ("Monitor bloods", "long-term", "a4")], rowH=100)

# u07-13 Corticosteroids
chain("u07-13", "vet-steroid-action", "How glucocorticoids act",
      "Low levels are anti-inflammatory; higher levels immunosuppressive.",
      "A chain: prednisolone or dexamethasone enters the cell; binds the glucocorticoid receptor; changes gene transcription; fewer inflammatory mediators, less white cell migration, lymphocytes suppressed.",
      ["Enter cell.", "Receptor.", "Transcription.", "Less inflammation."],
      ["prednisolone", "glucocorticoid receptors", "gene transcription", "anti-inflammatory", "immunosuppressive"],
      [("Enters cell", None), ("Glucocorticoid receptor", None), ("Gene transcription", None)],
      "anti-inflammatory → immunosuppressive")

table("u07-13", "vet-steroid-effects", "Corticosteroid effects",
      "Never combine with NSAIDs: risk of gut ulceration.",
      "Short-term: thirst, urination, appetite, panting in dogs. Long-term: iatrogenic hyperadrenocorticism, muscle wasting, thin skin, infection, poor healing. Species: diabetes mellitus in cats; laminitis risk in some horses.",
      ["Short-term: PU/PD.", "Long-term: iatrogenic Cushing's.", "Cat: diabetes.", "Horse: laminitis."],
      ["iatrogenic hyperadrenocorticism", "muscle wasting", "diabetes mellitus", "laminitis"],
      [("Short-term", "Thirst, urination, appetite, panting"), ("Long-term", "Iatrogenic Cushing's, thin skin"), ("Cat", "Diabetes mellitus"), ("Horse", "Laminitis risk")])

chain("u07-13", "vet-steroid-taper", "Why long courses are tapered",
      "Owners must not stop long-term steroids without speaking to the vet.",
      "A chain: long-term glucocorticoids suppress the hypothalamic-pituitary-adrenal axis; the adrenal glands shrink; they cannot respond to stress; sudden stopping causes an adrenal crisis; so courses are tapered.",
      ["HPA suppressed.", "Adrenals shrink.", "No stress response.", "Crisis if stopped."],
      ["hypothalamic-pituitary-adrenal axis", "adrenal crisis", "tapered"],
      [("HPA axis suppressed", None), ("Adrenals shrink", None), ("Stop suddenly", "adrenal crisis")],
      "taper gradually")

# u07-14 Opioids
table("u07-14", "vet-opioid-types", "Opioids by action",
      "Naloxone reverses effects, including analgesia.",
      "Four. Full mu agonists (methadone, morphine, fentanyl): severe pain. Partial mu agonist (buprenorphine): slow onset, long action, ceiling; mild to moderate pain. Kappa agonist, mu antagonist (butorphanol): sedation, short analgesia. Antagonist (naloxone): reversal.",
      ["Full mu.", "Partial mu.", "Butorphanol.", "Naloxone."],
      ["Full mu agonists", "Buprenorphine", "partial mu agonist", "ceiling effect", "Butorphanol", "Naloxone"],
      [("Full mu agonist", "Methadone, morphine, fentanyl"), ("Partial mu agonist", "Buprenorphine: ceiling"), ("κ agonist, μ antagonist", "Butorphanol: sedation"), ("Antagonist", "Naloxone: reversal")], colours=("a2", "a3", "a5", "good"))

radial("u07-14", "vet-opioid-adverse", "Opioid adverse effects",
       "Cats and horses may become excited at high doses.",
       "Opioids in the centre with five effects: respiratory depression; bradycardia; vomiting; constipation and urinary retention; excitement in cats and horses.",
       ["Respiratory depression.", "Bradycardia.", "Vomiting.", "Constipation.", "Excitement."],
       ["Respiratory depression", "Bradycardia", "vomiting", "constipation", "Excitement"],
       "Opioid", [("Respiratory depression", None), ("Bradycardia", None), ("Vomiting", None), ("Constipation", "urinary retention"), ("Excitement", "cats, horses")], inward=False, offset=0)

B.mk("u07-14", "vet-multimodal", "radial", "Multimodal analgesia",
     "Pre-emptive analgesia before surgery reduces later pain.",
     "Multimodal analgesia in the centre: opioids, NSAIDs, local anaesthetics (nerve blocks) and ketamine acting at different points in the pain pathway.",
     ["Opioid.", "NSAID.", "Local anaesthetic.", "Ketamine."],
     terms=["Multimodal analgesia", "opioids", "NSAIDs", "local anaesthetics", "ketamine", "Pre-emptive analgesia"],
     count=5, inward=True, centre={"label": "Multimodal analgesia"},
     arms=spread([{"label": "Opioid"}, {"label": "NSAID"}, {"label": "Local anaesthetic", "note": "nerve block"}, {"label": "Ketamine"}], 45))

# u07-15 Sedatives and anaesthesia
table("u07-15", "vet-sedatives", "Sedatives compared",
      "Atipamezole reverses alpha-2 agonists; acepromazine cannot be reversed.",
      "Three. Alpha-2 agonists (medetomidine, dexmedetomidine, xylazine, detomidine, romifidine): reliable sedation, some analgesia; bradycardia, early hypertension; reversible with atipamezole. Acepromazine: calming, no analgesia, vasodilation, irreversible. Benzodiazepines (midazolam): little sedation alone.",
      ["α2: reversible.", "ACP: no analgesia.", "Benzodiazepines."],
      ["Alpha-2 adrenoceptor agonists", "atipamezole", "Acepromazine", "vasodilation", "Benzodiazepines"],
      [("Alpha-2 agonists", "Sedation, analgesia; bradycardia; atipamezole"), ("Acepromazine", "Calm; no analgesia; hypotension; irreversible"), ("Benzodiazepines", "Little sedation alone")], colours=("a1", "a3", "a5"))

chain("u07-15", "vet-ga-stages", "Stages of general anaesthesia",
      "Many anaesthetic deaths occur after surgery: monitor until fully awake.",
      "A chain: premedication (sedatives, analgesics); induction (propofol, alfaxalone, ketamine); maintenance (isoflurane, sevoflurane; potency as MAC); recovery with monitoring.",
      ["Premedication.", "Induction.", "Maintenance.", "Recovery."],
      ["Premedication", "Induction", "propofol", "Maintenance", "isoflurane", "Recovery"],
      [("Premedication", "sedative + analgesic"), ("Induction", "propofol, alfaxalone"), ("Maintenance", "isoflurane, sevoflurane")],
      "recovery: monitor until awake")

B.reuse("u07-15", "med-asa", "ASA grades I (healthy) to V (moribund).")

B.mk("u07-15", "vet-cepsaf", "graph", "Anaesthetic-related death risk (CEPSAF)",
     "Risk rises with ASA grade, extremes of age and size, and emergencies.",
     "The CEPSAF study (2008) found anaesthetic-related deaths of about 0.17% in dogs and 0.24% in cats.",
     ["Dogs 0.17%.", "Cats 0.24%."],
     terms=["CEPSAF", "0.17 percent", "0.24 percent"],
     range={"x": [0, 0.3], "y": [0, 3]}, ticks=[[0, 0.1, 0.17, 0.24, 0.3], []], grid=False, height=200,
     axisLabels=["anaesthetic-related deaths (%)", ""], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "2", "domain": [0, 0.17], "colour": "a1", "width": 10, "label": "dogs", "labelAt": [0.2, 2]},
             {"expr": "1", "domain": [0, 0.24], "colour": "a2", "width": 10, "label": "cats", "labelAt": [0.27, 1]}],
     checks=[{"type": "value", "expr": "2", "x": 0.1, "between": [1.9, 2.1], "name": "dog bar"}])

# u07-16 Cardiovascular drugs
table("u07-16", "vet-cardiac-drugs", "Heart failure drugs",
      "Heart failure activates RAAS and the sympathetic system.",
      "Five. Pimobendan: inodilator (calcium sensitiser, PDE III inhibitor). Loop diuretics (furosemide, torasemide): remove fluid. ACE inhibitors (benazepril): less angiotensin II and aldosterone. Spironolactone: blocks aldosterone. Amlodipine: hypertension in cats.",
      ["Pimobendan.", "Loop diuretic.", "ACE inhibitor.", "Spironolactone.", "Amlodipine."],
      ["Pimobendan", "inodilator", "phosphodiesterase III", "Loop diuretics", "Angiotensin-converting enzyme", "Spironolactone"],
      [("Pimobendan", "Inodilator: Ca²⁺ sensitiser, PDE III"), ("Furosemide, torasemide", "Loop diuretics: fluid off"), ("Benazepril", "ACE inhibitor"), ("Spironolactone", "Aldosterone blocker"), ("Amlodipine", "Hypertension (cats)")])

B.mk("u07-16", "vet-mmvd-stages", "blocks", "ACVIM stages of MMVD and the evidence",
     "EPIC: pimobendan delays failure in B2; QUEST: extends survival in CHF.",
     "Stage A: at risk. B1: murmur, no enlargement. B2: enlarged heart; pimobendan delays onset of heart failure (EPIC). C: congestive heart failure; diuretics plus pimobendan (QUEST). D: refractory failure.",
     ["A.", "B1.", "B2: EPIC.", "C: QUEST.", "D."],
     terms=["ACVIM consensus", "EPIC", "B2", "QUEST", "congestive heart failure"],
     cols=5, rows=2, cover=True, rowH=70,
     blocks=[{"label": "A", "note": "at risk", "col": 0, "row": 0, "colour": "muted"}, {"label": "B1", "note": "murmur", "col": 1, "row": 0, "colour": "a1"},
             {"label": "B2", "note": "enlarged heart", "col": 2, "row": 0, "colour": "a3"}, {"label": "C", "note": "heart failure", "col": 3, "row": 0, "colour": "a2"},
             {"label": "D", "note": "refractory", "col": 4, "row": 0, "colour": "bad"},
             {"label": "Monitor", "col": 0, "row": 1, "cs": 2, "colour": "muted"},
             {"label": "Pimobendan delays failure (EPIC)", "col": 2, "row": 1, "colour": "a3"},
             {"label": "Diuretic + pimobendan (QUEST)", "col": 3, "row": 1, "cs": 2, "colour": "a2"}])

row("u07-16", "vet-cardiac-monitoring", "Monitoring heart patients",
    "Breathlessness, collapse or blue gums need emergency care.",
    "Three checks: kidney values and electrolytes after starting diuretics and ACE inhibitors; resting respiratory rate counted at home (rising suggests fluid on the lungs); blood pressure after starting amlodipine.",
    ["Bloods.", "Resting respiratory rate.", "Blood pressure."],
    ["kidney values", "resting respiratory rate", "Blood pressure"],
    [("Kidney, electrolytes", "after diuretic, ACEi", "a1"), ("Resting respiratory rate", "at home: rising = fluid", "a3"), ("Blood pressure", "after amlodipine", "a5")])

# u07-17 Gut drugs
table("u07-17", "vet-antiemetics", "Antiemetics and their receptors",
      "Antiemetics treat the sign, not the cause: rule out obstruction.",
      "Three. Maropitant: blocks NK1 receptors for substance P, central and peripheral. Metoclopramide: blocks dopamine D2 and speeds gastric emptying. Ondansetron: blocks 5-HT3, chemotherapy vomiting.",
      ["Maropitant: NK1.", "Metoclopramide: D2.", "Ondansetron: 5-HT3."],
      ["Maropitant", "neurokinin-1", "Metoclopramide", "dopamine D2", "Ondansetron", "5-HT3"],
      [("Maropitant", "NK1 (substance P)"), ("Metoclopramide", "D2; prokinetic"), ("Ondansetron", "5-HT3: chemotherapy")], colours=("a1", "a3", "a5"))

table("u07-17", "vet-gastroprotectants", "Gastroprotectants and prokinetics",
      "Gastroprotectants are not needed routinely with NSAIDs (ACVIM consensus).",
      "Four. Proton pump inhibitors (omeprazole): strongest acid block. H2 antagonists (famotidine): weaker. Sucralfate: coats ulcers. Prokinetics (metoclopramide): not if obstructed.",
      ["PPI.", "H2 antagonist.", "Sucralfate.", "Prokinetic."],
      ["Proton pump inhibitors", "H2 receptor antagonists", "Sucralfate", "Prokinetics", "obstruction"],
      [("PPI (omeprazole)", "Strongest acid block"), ("H2 antagonist (famotidine)", "Weaker"), ("Sucralfate", "Coats ulcers"), ("Prokinetic", "Never if obstructed")])

B.mk("u07-17", "vet-vomit-tree", "decision-tree", "Before giving an antiemetic",
     "Some phosphate enemas are toxic to cats and small dogs.",
     "Is obstruction (e.g. a swallowed toy) ruled out? If no, investigate and do not give a prokinetic. Is the animal free of red flags (repeated vomiting, blood, pain, collapse)? If no, urgent care. If yes, an antiemetic such as maropitant with diet and fluids.",
     ["Obstruction?", "Red flags?", "Then antiemetic."],
     terms=["obstruction", "Repeated vomiting", "maropitant"],
     start="a", nodes={"a": {"q": "Obstruction ruled out?", "yes": "b", "no": "x1"},
                       "x1": {"outcome": "Investigate; no prokinetic", "tone": "bad"},
                       "b": {"q": "No blood, pain or collapse?", "yes": "ok", "no": "x2"},
                       "x2": {"outcome": "Urgent veterinary care", "tone": "bad"},
                       "ok": {"outcome": "Antiemetic + diet, fluids", "tone": "good"}})

# u07-18 Drug calculations
table("u07-18", "vet-units", "Units and concentrations",
      "A 1% solution is 10 mg per ml.",
      "Five facts: 1 g = 1000 mg; 1 mg = 1000 micrograms; w/v percentage = grams per 100 ml; 1% = 10 mg/ml, 5% = 50 mg/ml; 1 in 1000 = 1 mg/ml.",
      ["1 g = 1000 mg.", "1 mg = 1000 µg.", "% w/v = g/100 ml.", "1% = 10 mg/ml.", "1:1000 = 1 mg/ml."],
      ["1000 mg", "1000 micrograms", "grams per 100 ml", "10 mg per ml", "1 in 1000"],
      [("1 g", "= 1000 mg"), ("1 mg", "= 1000 micrograms"), ("% w/v", "= g per 100 ml"), ("1% / 5%", "= 10 / 50 mg per ml"), ("1 in 1000", "= 1 mg per ml")])

B.mk("u07-18", "vet-dose-calc", "blocks", "Working a volume: fictional Drug A",
     "Practice only: real doses always come from the SPC or formulary.",
     "Fictional Drug A, 2 mg per kg, for a 15 kg dog, as a 1% solution (10 mg/ml). Total = 15 × 2 = 30 mg. Volume = 30 ÷ 10 = 3 ml. Check it is sensible and ask a colleague to double-check.",
     ["15 kg × 2 mg/kg = 30 mg.", "1% = 10 mg/ml.", "30 ÷ 10 = 3 ml.", "Double-check."],
     terms=["Drug A", "weight (kg) multiplied by amount per kg", "divided by concentration", "double-check"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "15 kg × 2 mg/kg", "note": "= 30 mg", "col": 0, "row": 0, "colour": "a1"},
             {"label": "1% solution", "note": "= 10 mg/ml", "col": 1, "row": 0, "colour": "a4"},
             {"label": "30 mg ÷ 10 mg/ml", "note": "= 3 ml", "col": 2, "row": 0, "colour": "good"},
             {"label": "Sensible? Double-check", "col": 3, "row": 0, "colour": "a3"}])

B.save()
