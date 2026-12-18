"""Pharmacy 15, special populations."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u15")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


def table(lesson, id, title, caption, alt, desc, terms, rows, colours=("a1", "a3", "a4", "a5", "a2", "muted")):
    blocks = []
    for r, (a, b) in enumerate(rows):
        c = colours[r % len(colours)]
        blocks += [{"label": a, "col": 0, "row": r, "colour": c}, {"label": b, "col": 1, "row": r, "colour": c}]
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms,
         cols=2, rows=len(rows), cover=True, rowH=54, narrowGrid=True, narrowRowH=66, blocks=blocks)


# u15-01
table("u15-01", "pha-child-avoid", "Medicines to avoid in children",
      "Never exceed the adult dose.",
      "Three age limits. Aspirin: avoid under 16 (Reye's syndrome) except specialist use. Codeine: avoid under 12. Some OTC cough and cold medicines: avoid under 6.",
      ["Aspirin < 16.", "Codeine < 12.", "Cough and cold < 6."],
      ["aspirin under 16", "Reye's syndrome", "codeine under 12", "cough and cold medicines under 6"],
      [("Aspirin", "Not under 16 (Reye's)"), ("Codeine", "Not under 12"), ("Some cough and cold", "Not under 6")], colours=("a2", "a3", "a1"))

B.mk("u15-01", "pha-child-safe-supply", "radial", "Supplying a child's medicine safely",
     "Watch for tenfold errors in every calculation.",
     "A child's prescription in the centre with five checks: recent weight in kg; calculation checked; formulation and excipients (alcohol, sugar, propylene glycol); oral syringe for measuring; involve child and family (Gillick competence).",
     ["Weight in kg.", "Check calculation.", "Formulation, excipients.", "Oral syringe.", "Involve family."],
     terms=["recent and in kg", "tenfold errors", "propylene glycol", "oral syringes", "Gillick competence"],
     count=6, inward=True, centre={"label": "Child's Rx"},
     arms=spread([{"label": "Weight", "note": "recent, kg"}, {"label": "Check sum", "note": "× 10?"}, {"label": "Excipients", "note": "alcohol, sugar"}, {"label": "Oral syringe"}, {"label": "Child, family", "note": "Gillick"}]))

# u15-02
B.mk("u15-02", "pha-caffeine-salt", "blocks", "Caffeine citrate is not caffeine base",
     "Check the product and the units: doses differ by a factor of two.",
     "A worked comparison: caffeine citrate is about half caffeine by weight, so 20 mg of caffeine citrate contains about 10 mg of caffeine base. Confusing the two doubles or halves the dose.",
     ["20 mg citrate.", "= 10 mg base.", "Mix-up: 2× error."],
     terms=["caffeine citrate and caffeine base doses differ", "apnoea of prematurity"],
     cols=3, rows=1, cover=True, rowH=120,
     blocks=[{"label": "20 mg caffeine citrate", "col": 0, "row": 0, "colour": "a1"},
             {"label": "≈ 10 mg caffeine base", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Mix-up = 2× error", "col": 2, "row": 0, "colour": "bad"}])

table("u15-02", "pha-neonate-meds", "Common neonatal medicines",
      "Standard concentrations, double checks and smart pumps reduce tenfold errors.",
      "Three medicines and two hazards. Vitamin K at birth: prevents haemorrhagic disease of the newborn. Benzylpenicillin with gentamicin: suspected early-onset infection; gentamicin levels. Caffeine citrate: apnoea of prematurity. Hazards: chloramphenicol (grey baby syndrome); benzyl alcohol excipient.",
      ["Vitamin K.", "Benzylpenicillin + gentamicin.", "Caffeine.", "Avoid chloramphenicol."],
      ["Vitamin K", "benzylpenicillin with gentamicin", "Caffeine citrate", "grey baby syndrome", "benzyl alcohol"],
      [("Vitamin K at birth", "Haemorrhagic disease of the newborn"), ("Benzylpenicillin + gentamicin", "Early-onset infection; levels"),
       ("Caffeine citrate", "Apnoea of prematurity"), ("Chloramphenicol", "Grey baby syndrome: avoid"), ("Benzyl alcohol", "Dangerous excipient")],
      colours=("a1", "a3", "a4", "a2", "a2"))

# u15-03
B.mk("u15-03", "pha-pregnancy-stages", "blocks", "Drug risk changes through pregnancy",
     "Weeks 3 to 8 (organogenesis) carry the highest risk of structural defects.",
     "Three stages. First trimester: structural defects, especially weeks 3 to 8. Second and third: growth and function (NSAIDs and fetal kidneys and ductus arteriosus). Near delivery: labour and the newborn (withdrawal, breathing).",
     ["1st: structure.", "2nd–3rd: growth, function.", "Delivery: newborn."],
     terms=["weeks 3 to 8", "Second and third trimesters", "ductus arteriosus", "Near delivery"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "First trimester", "note": "structural defects (wk 3–8)", "col": 0, "row": 0, "colour": "bad"},
             {"label": "2nd and 3rd", "note": "growth, function: NSAIDs, kidney, ductus", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Near delivery", "note": "withdrawal, breathing", "col": 2, "row": 0, "colour": "a1"}])

B.mk("u15-03", "pha-pregnancy-dont-stop", "radial", "Don't stop these suddenly in pregnancy",
     "Refer for specialist advice; use UKTIS and BUMPS.",
     "Essential medicines in the centre: antiepileptics; antidepressants; asthma inhalers. Stopping suddenly can harm mother and baby.",
     ["Antiepileptics.", "Antidepressants.", "Asthma inhalers."],
     terms=["Don't stop essential medicines", "antiepileptics, antidepressants, asthma inhalers", "UKTIS", "BUMPS"],
     count=4, inward=True, centre={"label": "Keep taking", "note": "seek advice"},
     arms=spread([{"label": "Antiepileptics"}, {"label": "Antidepressants"}, {"label": "Asthma inhalers"}], 90))

# u15-04
B.mk("u15-04", "pha-milk-transfer", "radial", "What makes a drug pass into breast milk",
     "Timing doses after feeds can reduce infant exposure.",
     "Higher milk transfer in the centre with five properties: small molecules; lipid-soluble; non-ionised; low protein binding; long half-life.",
     ["Small.", "Lipid-soluble.", "Non-ionised.", "Low protein binding.", "Long half-life."],
     terms=["small, lipid-soluble, non-ionised, low protein-bound drugs with long half-lives", "after feeds"],
     count=6, inward=True, centre={"label": "More in milk"},
     arms=spread([{"label": "Small"}, {"label": "Lipid-soluble"}, {"label": "Non-ionised"}, {"label": "Low protein binding"}, {"label": "Long half-life"}]))

B.mk("u15-04", "pha-bf-compatible", "blocks", "Breastfeeding: usually fine, or take care",
     "Monitor the infant for drowsiness, poor feeding, rash, diarrhoea.",
     "Two columns. Usually compatible: paracetamol, ibuprofen, many antibiotics, most antidepressants such as sertraline. Avoid or take care: codeine (ultrarapid metabolisers), high-dose aspirin, some cytotoxics, amiodarone, lithium.",
     ["Compatible list.", "Take-care list."],
     terms=["paracetamol, ibuprofen, many antibiotics", "sertraline", "ultrarapid metabolisers", "amiodarone, lithium"],
     cols=2, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Usually compatible", "note": "paracetamol · ibuprofen · many antibiotics · sertraline", "col": 0, "row": 0, "colour": "good"},
             {"label": "Avoid or take care", "note": "codeine · high-dose aspirin · cytotoxics · amiodarone · lithium", "col": 1, "row": 0, "colour": "bad"}])

# u15-05
table("u15-05", "pha-older-harms", "High-risk medicines in older people",
      "Start low, go slow; review after falls, confusion or admission.",
      "Four harms. Falls: sedatives, antihypertensives, antipsychotics, opioids. Confusion: anticholinergics (oxybutynin, amitriptyline, chlorphenamine), benzodiazepines. Bleeding: NSAIDs; anticoagulants with antiplatelets. AKI: NSAIDs, ACE inhibitors and diuretics in dehydration.",
      ["Falls.", "Confusion.", "Bleeding.", "AKI."],
      ["Falls", "Confusion", "oxybutynin, amitriptyline, chlorphenamine", "Bleeding", "AKI"],
      [("Falls", "Sedatives, antihypertensives, antipsychotics, opioids"), ("Confusion", "Oxybutynin, amitriptyline, chlorphenamine; benzos"),
       ("Bleeding", "NSAIDs; anticoagulant + antiplatelet"), ("AKI", "NSAID, ACEi, diuretic when dehydrated")])

B.mk("u15-05", "pha-ageing-pk", "radial", "How ageing changes drug handling",
     "Use creatinine clearance for narrow-margin drugs.",
     "Ageing in the centre with five changes: reduced kidney function; reduced liver metabolism; more body fat, less water; increased sensitivity (sedatives, anticholinergics, opioids, antihypertensives); more medicines, more interactions.",
     ["Kidneys ↓.", "Liver ↓.", "Fat ↑, water ↓.", "Sensitivity ↑.", "Interactions ↑."],
     terms=["Reduced kidney function", "reduced liver metabolism", "more body fat and less water", "Increased sensitivity"],
     count=6, inward=False, centre={"label": "Older age"},
     arms=spread([{"label": "Kidneys ↓"}, {"label": "Liver ↓"}, {"label": "Fat ↑, water ↓"}, {"label": "Sensitivity ↑"}, {"label": "More medicines"}]))

# u15-06
table("u15-06", "pha-renal-adjust", "Renal impairment: adjust or avoid",
      "Morphine metabolites accumulate: oxycodone or alfentanil may be preferred.",
      "Two groups. Reduce dose or extend interval: gentamicin, vancomycin, DOACs, LMWHs, gabapentin, pregabalin. Avoid or take care: metformin, NSAIDs, nitrofurantoin, lithium, morphine, sulfonylureas.",
      ["Adjust list.", "Avoid list."],
      ["Reduce dose or extend interval", "gabapentin and pregabalin", "nitrofurantoin", "oxycodone or alfentanil", "sulfonylureas"],
      [("Gentamicin, vancomycin", "Extend interval; levels"), ("DOACs, LMWHs", "Reduce dose"), ("Gabapentin, pregabalin", "Reduce dose"),
       ("Morphine", "Metabolites build up: oxycodone, alfentanil"), ("Nitrofurantoin", "Less effective, more toxic"), ("Sulfonylureas", "Hypoglycaemia")])

# u15-07
B.mk("u15-07", "pha-hepatic-choices", "blocks", "Hepatic impairment: avoid, take care, usually fine",
     "No test reliably predicts drug handling; Child-Pugh grades severity.",
     "Three columns. Avoid: NSAIDs, sedatives, constipating drugs, hepatotoxic drugs. Take care: opioids (lower dose, longer interval). Usually suitable: paracetamol, sometimes at a reduced dose.",
     ["Avoid.", "Opioids: care.", "Paracetamol: usually fine."],
     terms=["NSAIDs (bleeding, renal failure, fluid retention)", "lower doses, longer intervals", "usually suitable", "Child-Pugh"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Avoid", "note": "NSAIDs · sedatives · constipating · hepatotoxic", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Take care", "note": "opioids: lower dose, longer interval", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Usually suitable", "note": "paracetamol (↓ dose if at risk)", "col": 2, "row": 0, "colour": "good"}])

B.mk("u15-07", "pha-hepatic-refer", "radial", "Signs of decompensation: refer urgently",
     "Reduced first-pass raises levels of high-extraction drugs.",
     "Urgent referral in the centre with three signs: jaundice; confusion; bleeding.",
     ["Jaundice.", "Confusion.", "Bleeding."],
     terms=["jaundice, confusion or bleeding", "decompensated liver disease", "high-extraction drugs"],
     count=4, inward=True, centre={"label": "Decompensation?"},
     arms=spread([{"label": "Jaundice"}, {"label": "Confusion"}, {"label": "Bleeding"}], 90))

# u15-08
B.mk("u15-08", "pha-seven-steps", "process", "The 7 steps of a medication review",
     "Prioritise high harm, low benefit medicines.",
     "A chain: aims; essential medicines; unnecessary medicines; effectiveness; safety; cost-effectiveness; adherence and the person's views.",
     ["Aims.", "Essential.", "Unnecessary.", "Effective.", "Safe.", "Cost.", "Adherence."],
     terms=["7 steps", "essential medicines", "unnecessary medicines", "cost-effectiveness"],
     kind="chain", end="agree, monitor, review",
     steps=[{"label": "Aims"}, {"label": "Essential"}, {"label": "Unnecessary"}, {"label": "Effective"}, {"label": "Safe"}, {"label": "Cost"}, {"label": "Adherence, views"}])

B.mk("u15-08", "pha-taper-list", "blocks", "Taper, don't stop: withdrawal risks",
     "Agree each change with the person and review after.",
     "Five groups to taper: benzodiazepines; antidepressants; opioids; beta-blockers; gabapentinoids.",
     ["Benzodiazepines.", "Antidepressants.", "Opioids.", "Beta-blockers.", "Gabapentinoids."],
     terms=["Taper", "benzodiazepines, antidepressants, opioids, beta-blockers, gabapentinoids"],
     cols=5, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Benzodiazepines", "col": 0, "row": 0, "colour": "a1"}, {"label": "Antidepressants", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Opioids", "col": 2, "row": 0, "colour": "a2"}, {"label": "Beta-blockers", "col": 3, "row": 0, "colour": "a4"},
             {"label": "Gabapentinoids", "col": 4, "row": 0, "colour": "a5"}])

# u15-09
B.mk("u15-09", "pha-frailty-meds", "radial", "Adjusting medicines in frailty",
     "Sudden falls, confusion or not eating may signal medicine harm.",
     "Frailty in the centre with five actions: reassess goals (long time-to-benefit preventives); relax targets (avoid hypoglycaemia, low BP); review falls-risk and anticholinergic drugs; simplify regimens and formulations; check swallowing and dexterity.",
     ["Reassess goals.", "Relax targets.", "Review risky drugs.", "Simplify.", "Swallowing, dexterity."],
     terms=["Reassess goals", "Relax targets", "anticholinergic medicines", "Simplify regimens", "STOPPFrail"],
     count=6, centre={"label": "Frailty"},
     arms=spread([{"label": "Reassess goals"}, {"label": "Relax targets", "note": "no hypos"}, {"label": "Falls, anticholinergics"}, {"label": "Simplify"}, {"label": "Swallow, dexterity"}]))

B.mk("u15-09", "pha-frailty-presentations", "blocks", "How frailty presents",
     "Tools: Clinical Frailty Scale, electronic frailty index.",
     "Five presentations: falls; immobility; delirium; incontinence; sensitivity to medicines.",
     ["Falls.", "Immobility.", "Delirium.", "Incontinence.", "Medicine sensitivity."],
     terms=["falls, immobility, delirium, incontinence", "electronic frailty index"],
     cols=5, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Falls", "col": 0, "row": 0, "colour": "a1"}, {"label": "Immobility", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Delirium", "col": 2, "row": 0, "colour": "a2"}, {"label": "Incontinence", "col": 3, "row": 0, "colour": "a4"},
             {"label": "Medicine sensitivity", "col": 4, "row": 0, "colour": "a5"}])

# u15-10
B.mk("u15-10", "pha-stomp", "process", "STOMP: reviewing psychotropics",
     "Psychotropics are often used for behaviour without a diagnosed mental illness.",
     "A chain: identify psychotropics used for behaviour; regular review; non-drug approaches (positive behaviour support); reduce or stop where appropriate with specialists; monitor physical health (weight, diabetes, movement).",
     ["Identify.", "Review.", "Non-drug support.", "Reduce.", "Monitor."],
     terms=["STOMP", "positive behaviour support", "reducing or stopping", "movement disorders"],
     kind="chain", end="monitor weight, diabetes, movement",
     steps=[{"label": "Identify", "note": "for behaviour?"}, {"label": "Review"}, {"label": "Positive behaviour support"}, {"label": "Reduce, stop", "note": "with specialist"}])

B.mk("u15-10", "pha-ld-adjustments", "radial", "Reasonable adjustments in the pharmacy",
     "Diagnostic overshadowing: don't blame new symptoms on the disability.",
     "Reasonable adjustments in the centre with five examples: easy-read information; longer appointments; pictures; consistent staff; involving family and carers.",
     ["Easy-read.", "Longer.", "Pictures.", "Same staff.", "Family."],
     terms=["Easy-read information", "longer appointments", "consistent staff", "diagnostic overshadowing"],
     count=6, centre={"label": "Adjustments"},
     arms=spread([{"label": "Easy-read"}, {"label": "Longer time"}, {"label": "Pictures"}, {"label": "Same staff"}, {"label": "Family, carers"}]))

# u15-11
B.mk("u15-11", "pha-dont-crush", "blocks", "Usually must not be crushed",
     "Crushing or opening capsules makes use unlicensed.",
     "Four product types: modified-release; enteric-coated; cytotoxic; narrow therapeutic range. Check the NEWT Guidelines, SPS and the SPC.",
     ["Modified-release.", "Enteric-coated.", "Cytotoxic.", "Narrow range."],
     terms=["modified-release, enteric-coated and cytotoxic products", "narrow therapeutic ranges", "NEWT Guidelines"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Modified-release", "note": "dose dumping", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Enteric-coated", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Cytotoxic", "note": "exposure", "col": 2, "row": 0, "colour": "a5"},
             {"label": "Narrow range", "col": 3, "row": 0, "colour": "a3"}])

B.mk("u15-11", "pha-covert-tree", "decision-tree", "Can medicines be given covertly?",
     "Review regularly; follow NICE SC1.",
     "Does the person have capacity to decide? If yes, never covert: they may refuse. If no, is it in their best interests after a best interests meeting? If yes, document and get pharmacist advice on each medicine. If no, don't give covertly.",
     ["Capacity: never.", "Best interests meeting.", "Pharmacist advice."],
     terms=["lack capacity", "best interests meeting", "right to refuse", "pharmacist advice"],
     start="a", nodes={"a": {"q": "Lacks capacity to decide?", "yes": "b", "no": "never"},
                       "never": {"outcome": "Never covert: may refuse", "tone": "warn"},
                       "b": {"q": "Best interests agreed at a meeting?", "yes": "ok", "no": "no"},
                       "ok": {"outcome": "Document; pharmacist advises how", "tone": "good"},
                       "no": {"outcome": "Don't give covertly", "tone": "neutral"}})

# u15-12
B.mk("u15-12", "pha-care-home-roles", "radial", "Pharmacist roles in care homes",
     "The CHUMS study found high error rates at every stage.",
     "Care home medicines in the centre with six roles: structured medication reviews; ordering, supply and MAR processes; storage and CD procedures; homely remedy protocols; staff training; reconciliation at transfer.",
     ["SMRs.", "MAR.", "Storage, CDs.", "Homely remedies.", "Training.", "Transfers."],
     terms=["Structured medication reviews", "MAR", "Homely remedies", "medicines reconciliation at transfer", "CHUMS"],
     count=7, centre={"label": "Care home"},
     arms=spread([{"label": "SMRs"}, {"label": "Ordering, MAR"}, {"label": "Storage, CDs"}, {"label": "Homely remedies"}, {"label": "Staff training"}, {"label": "Transfers"}]))

B.mk("u15-12", "pha-care-home-errors", "process", "Where care home errors happen (CHUMS)",
     "Errors occur at every stage, and at transfers between hospital and home.",
     "A chain of four stages, each with errors: prescribing; monitoring; dispensing; administration.",
     ["Prescribing.", "Monitoring.", "Dispensing.", "Administration."],
     terms=["prescribing, monitoring, dispensing and administration", "Transfers between hospital and care home"],
     kind="chain", end="plus discrepancies at transfer",
     steps=[{"label": "Prescribing"}, {"label": "Monitoring"}, {"label": "Dispensing"}, {"label": "Administration"}])

R = [("u15-01", "nurs-children-differences", "Why children differ"),
     ("u15-01", "pha-child-dose-method", "Child dosing methods"),
     ("u15-01", "pha-tenfold-error", "Tenfold error"),
     ("u15-03", "med-teratogens", "Teratogens"),
     ("u15-05", "med-older-rx", "Prescribing for older people"),
     ("u15-06", "pha-crcl-or-egfr", "CrCl or eGFR"),
     ("u15-06", "pha-renal-accumulate", "Renal accumulation"),
     ("u15-07", "pha-hepatic-pk-changes", "Hepatic PK"),
     ("u15-08", "nurs-deprescribing", "Deprescribing"),
     ("u15-09", "nurs-clinical-frailty-scale", "Clinical Frailty Scale"),
     ("u15-10", "nurs-avoidable-deaths", "Avoidable deaths"),
     ("u15-11", "nurs-covert-meds", "Covert administration"),
     ("u15-11", "med-capacity-tree", "Capacity test"),
     ("u15-12", "nurs-ehch", "Enhanced Health in Care Homes")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
