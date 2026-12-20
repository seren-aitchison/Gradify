"""Pharmacy 13, musculoskeletal, skin, eye and ear."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("pharmacy", "u13")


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


# u13-01
B.mk("u13-01", "pha-nsaid-systems", "radial", "Four systems NSAIDs can harm",
     "Lowest effective dose, shortest time; topical where suitable.",
     "NSAIDs in the centre with four harms: gut (dyspepsia, ulcers, bleeding); kidney (AKI, triple whammy); cardiovascular (blood pressure, heart failure, heart attack and stroke); asthma (NSAID-sensitive bronchospasm).",
     ["Gut.", "Kidney.", "Heart.", "Asthma."],
     terms=["Gastrointestinal", "Kidney", "Cardiovascular", "NSAID-sensitive bronchospasm"],
     count=5, inward=False, centre={"label": "NSAIDs"},
     arms=spread([{"label": "Gut", "note": "ulcer, bleeding"}, {"label": "Kidney", "note": "AKI"}, {"label": "Heart", "note": "BP, HF, MI, stroke"}, {"label": "Asthma", "note": "bronchospasm"}], 45))

B.mk("u13-01", "pha-nsaid-cv-rank", "blocks", "Cardiovascular risk differs between NSAIDs",
     "Avoid NSAIDs in severe heart failure, active ulcers and the third trimester.",
     "Two groups. Higher cardiovascular risk: diclofenac and COX-2 inhibitors. Lower risk: naproxen and low-dose ibuprofen.",
     ["Higher: diclofenac, COX-2.", "Lower: naproxen, low-dose ibuprofen."],
     terms=["diclofenac and COX-2 inhibitors", "naproxen and low-dose ibuprofen", "third trimester"],
     cols=2, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Higher CV risk", "note": "diclofenac, COX-2 inhibitors", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Lower CV risk", "note": "naproxen, low-dose ibuprofen", "col": 1, "row": 0, "colour": "good"}])

B.mk("u13-01", "pha-nsaid-gi-risk", "radial", "Who needs a PPI with an NSAID",
     "Co-prescribe a PPI for people at gastrointestinal risk.",
     "GI risk in the centre with five factors: older age; previous ulcers; anticoagulants; SSRIs; corticosteroids.",
     ["Age.", "Previous ulcer.", "Anticoagulants.", "SSRIs.", "Corticosteroids."],
     terms=["previous ulcers", "anticoagulants", "SSRIs", "corticosteroids", "Co-prescribe a PPI"],
     count=6, inward=True, centre={"label": "GI risk", "note": "add PPI"},
     arms=spread([{"label": "Older age"}, {"label": "Previous ulcer"}, {"label": "Anticoagulant"}, {"label": "SSRI"}, {"label": "Corticosteroid"}]))

# u13-02
B.mk("u13-02", "pha-oa-do-dont", "blocks", "Osteoarthritis: offer and don't offer (NICE NG226)",
     "Pain doesn't mean damage: exercise helps.",
     "Offer: exercise, weight management, information; topical NSAIDs for the knee; oral NSAIDs with a PPI if needed. Don't routinely offer: paracetamol or weak opioids alone; strong opioids; glucosamine.",
     ["Offer: exercise, topical NSAID.", "Don't: paracetamol alone, strong opioids, glucosamine."],
     terms=["therapeutic exercise", "Topical NSAIDs", "Don't routinely offer paracetamol", "glucosamine"],
     cols=2, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "Offer", "col": 0, "row": 0, "colour": "good"}, {"label": "Don't offer", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Exercise, weight loss, information", "col": 0, "row": 1, "colour": "good"}, {"label": "Paracetamol or weak opioid alone", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Topical NSAID; oral + PPI if needed", "col": 0, "row": 2, "colour": "good"}, {"label": "Strong opioids; glucosamine", "col": 1, "row": 2, "colour": "bad"}])

B.mk("u13-02", "pha-oa-steps", "process", "Osteoarthritis treatment steps",
     "Refer a hot, swollen joint: infection or gout.",
     "A chain: core treatment (exercise, weight, self-management); topical NSAID; oral NSAID at lowest dose with a PPI; intra-articular steroid for short-term relief; joint replacement for severe symptoms.",
     ["Core.", "Topical NSAID.", "Oral NSAID + PPI.", "Injection.", "Replacement."],
     terms=["Core", "Oral NSAIDs", "Intra-articular corticosteroid", "joint replacement"],
     kind="chain", end="joint replacement if severe",
     steps=[{"label": "Core", "note": "exercise, weight"}, {"label": "Topical NSAID"}, {"label": "Oral NSAID + PPI"}, {"label": "Steroid injection", "note": "short-term"}])

# u13-03
B.mk("u13-03", "pha-ra-features", "radial", "Recognising rheumatoid arthritis",
     "Suspected persistent synovitis: refer urgently to rheumatology.",
     "RA in the centre with five features: swollen, painful small joints of hands and feet; both sides; morning stiffness over 30 minutes; fatigue and raised inflammatory markers; extra-articular effects (lungs, eyes, heart).",
     ["Hands, feet.", "Both sides.", "Stiffness > 30 min.", "Fatigue.", "Extra-articular."],
     terms=["hands and feet", "on both sides", "over 30 minutes", "extra-articular", "persistent synovitis"],
     count=6, inward=True, centre={"label": "RA?"},
     arms=spread([{"label": "Hands, feet"}, {"label": "Both sides"}, {"label": "Stiffness > 30 min"}, {"label": "Fatigue, CRP ↑"}, {"label": "Lungs, eyes, heart"}]))

B.mk("u13-03", "pha-ra-escalation", "process", "Treating RA to target",
     "RA raises heart disease risk: manage cardiovascular risk too.",
     "A chain: conventional DMARD monotherapy early (methotrexate, leflunomide or sulfasalazine; hydroxychloroquine if mild) with short-term steroid bridging; combinations; biologics and targeted therapies (TNF, JAK inhibitors) under specialists.",
     ["DMARD + bridge.", "Combinations.", "Biologics, JAK."],
     terms=["conventional DMARD monotherapy", "Short-term corticosteroids", "treat to target", "TNF inhibitors"],
     kind="chain", end="treat to target",
     steps=[{"label": "csDMARD", "note": "+ steroid bridge"}, {"label": "Combination"}, {"label": "Biologic, JAK", "note": "specialist"}])

# u13-04
B.mk("u13-04", "pha-urate-t2t", "graph", "Treat to target: titrating urate-lowering therapy",
     "Illustrative: dose rises until serum urate stays below 360 µmol/L.",
     "Serum urate against months on allopurinol, starting about 540 µmol/L and falling as the dose is titrated, crossing below the 360 µmol/L target line. Early months carry more flares, so colchicine or NSAID cover is given.",
     ["Start high.", "Titrate.", "Below 360."],
     terms=["below 360 µmol/L", "Start low and titrate", "allopurinol first line", "colchicine or an NSAID cover"],
     range={"x": [0, 12], "y": [200, 600]}, ticks=[[0, 3, 6, 9, 12], [300, 360, 450, 540]], grid=True, height=300,
     axisLabels=["months on allopurinol", "serum urate µmol/L"], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "300+240*exp(-0.28*x)", "domain": [0, 12], "colour": "a1", "width": 3, "label": "urate", "labelAt": [2, 470]},
             {"expr": "360", "domain": [0, 12], "colour": "a2", "width": 2, "label": "target 360", "labelAt": [10, 375]}],
     checks=[{"type": "value", "expr": "300+240*exp(-0.28*x)", "x": 0, "between": [535, 545], "name": "starts 540"},
             {"type": "value", "expr": "300+240*exp(-0.28*x)", "x": 12, "between": [300, 360], "name": "below target by 12"}])

table("u13-04", "pha-gout-triggers", "Gout triggers to review",
      "Allopurinol with azathioprine or mercaptopurine: serious toxicity.",
      "Three groups. Medicines: thiazide and loop diuretics, low-dose aspirin, ciclosporin. Diet and drink: alcohol (especially beer), high-purine foods, sugary drinks. Body: obesity.",
      ["Medicines.", "Diet and drink.", "Obesity."],
      ["thiazide and loop diuretics", "low-dose aspirin", "ciclosporin", "high-purine foods", "sugary drinks"],
      [("Medicines", "Thiazide, loop diuretics; low-dose aspirin; ciclosporin"), ("Drink", "Alcohol (especially beer), sugary drinks"), ("Food", "High-purine foods"), ("Body", "Obesity")])

# u13-05
table("u13-05", "pha-dmard-watch", "DMARDs: what to watch",
      "Check blood results before supplying, following shared care.",
      "Four DMARDs. Methotrexate: weekly; folic acid another day; FBC, LFTs, renal; avoid trimethoprim. Sulfasalazine: blood disorders; orange urine, stained lenses. Leflunomide: liver, blood pressure; long half-life, washout before pregnancy. Hydroxychloroquine: retina; eye screening after 5 years.",
      ["Methotrexate.", "Sulfasalazine.", "Leflunomide.", "Hydroxychloroquine."],
      ["Methotrexate", "Sulfasalazine", "Leflunomide", "Hydroxychloroquine", "after 5 years"],
      [("Methotrexate", "Weekly; FBC, LFT, renal; no trimethoprim"), ("Sulfasalazine", "Blood; orange urine, stains lenses"),
       ("Leflunomide", "Liver, BP; washout before pregnancy"), ("Hydroxychloroquine", "Retina: eye checks after 5 years")])

B.mk("u13-05", "pha-mtx-safety", "blocks", "Methotrexate safety measures",
     "Fatal overdoses have followed daily instead of weekly dosing.",
     "Six measures: once weekly with the day recorded; a single tablet strength (2.5 mg); folic acid on a different day; patient booklet and monitoring record; check bloods before supply; report sore throat, bruising, mouth ulcers, breathlessness.",
     ["Weekly, day named.", "One strength.", "Folic acid.", "Booklet.", "Bloods.", "Report symptoms."],
     terms=["once weekly", "single tablet strength", "record the day of the week", "patient booklet", "mouth ulcers"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Once weekly", "note": "name the day", "col": 0, "row": 0, "colour": "bad"},
             {"label": "One strength", "note": "2.5 mg", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Folic acid", "note": "different day", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Booklet", "note": "monitoring record", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Bloods first", "note": "before supply", "col": 1, "row": 1, "colour": "a5"},
             {"label": "Report", "note": "sore throat, bruising, ulcers", "col": 2, "row": 1, "colour": "a2"}])

# u13-06
B.mk("u13-06", "pha-eczema-steps", "blocks", "Eczema treatment layers",
     "Antihistamines don't routinely treat eczema itch.",
     "Three layers. Emollients: the foundation, generously, as soap substitute. Topical corticosteroids: potency by severity and site, thinly by fingertip units. Topical calcineurin inhibitors: difficult areas under experienced prescribers.",
     ["Emollients always.", "Steroid for flares.", "Calcineurin inhibitors."],
     terms=["Emollients", "fingertip units", "Topical calcineurin inhibitors", "soap substitutes"],
     cols=1, rows=3, cover=True, rowH=64,
     blocks=[{"label": "Calcineurin inhibitors: difficult areas, experienced prescribers", "col": 0, "row": 0, "colour": "a5"},
             {"label": "Topical steroid for flares: potency by site, thinly (fingertip units)", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Emollients: generously, every day, as soap substitute", "col": 0, "row": 2, "colour": "good"}])

B.mk("u13-06", "pha-eczema-safety", "radial", "Eczema: safety messages",
     "Eczema herpeticum (painful clustered blisters, fever) is an emergency.",
     "Eczema safety in the centre with four messages: fire risk from emollient-soaked fabric (including paraffin-free); topical steroid withdrawal after long-term use; infected eczema and eczema herpeticum; OTC hydrocortisone limits (not face, eyes, broken skin, under 10).",
     ["Fire risk.", "Steroid withdrawal.", "Infection.", "OTC limits."],
     terms=["Fire risk", "paraffin-free", "Topical steroid withdrawal", "eczema herpeticum", "children under 10"],
     count=5, centre={"label": "Eczema safety"},
     arms=spread([{"label": "Fire risk", "note": "incl. paraffin-free"}, {"label": "Steroid withdrawal"}, {"label": "Herpeticum", "note": "emergency"}, {"label": "OTC HC limits", "note": "not face, < 10"}], 45))

# u13-07
table("u13-07", "pha-psoriasis-site", "Topical psoriasis treatment by site (NICE CG153)",
      "Emollients for scaling and comfort everywhere.",
      "Three sites. Trunk and limbs: potent steroid plus calcipotriol, then review. Scalp: potent steroid; shampoos and descaling. Face and flexures: mild steroid briefly, or calcineurin inhibitors.",
      ["Trunk: steroid + calcipotriol.", "Scalp: potent steroid.", "Face: mild steroid."],
      ["Trunk and limbs", "calcipotriol", "Scalp", "Face and flexures"],
      [("Trunk, limbs", "Potent steroid + calcipotriol"), ("Scalp", "Potent steroid; descaling shampoo"), ("Face, flexures", "Mild steroid briefly, or TCI")])

B.mk("u13-07", "pha-psoriasis-worsen", "blocks", "What worsens psoriasis, and acitretin",
     "Screen for psoriatic arthritis, cardiovascular risk and depression.",
     "Two panels. Worsening triggers: lithium, beta-blockers, stopping oral steroids. Acitretin: teratogenic; pregnancy prevention programme; avoid pregnancy for 3 years after stopping.",
     ["Lithium, beta-blockers, stopping steroids.", "Acitretin: 3 years."],
     terms=["Lithium, beta-blockers and stopping oral steroids", "Acitretin is teratogenic", "3 years after stopping"],
     cols=2, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Can worsen it", "note": "lithium · beta-blockers · stopping oral steroids", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Acitretin", "note": "teratogenic: no pregnancy for 3 years after", "col": 1, "row": 0, "colour": "bad"}])

# u13-08
B.mk("u13-08", "pha-acne-ladder", "process", "Acne treatment by severity (NICE NG198)",
     "Avoid antibiotic monotherapy; limit oral antibiotics to 6 months.",
     "A chain: OTC benzoyl peroxide; mild to moderate: 12-week topical combination (adapalene with benzoyl peroxide); moderate to severe: topical plus oral tetracycline, review at 12 weeks; severe: isotretinoin under consultant dermatologists.",
     ["OTC BPO.", "Topical combo 12 wk.", "+ oral tetracycline.", "Isotretinoin."],
     terms=["benzoyl peroxide", "12-week course", "oral tetracycline", "limit to 6 months", "Isotretinoin"],
     kind="chain", end="severe: isotretinoin (specialist)",
     steps=[{"label": "Benzoyl peroxide", "note": "OTC"}, {"label": "Topical combination", "note": "12 weeks"}, {"label": "+ oral tetracycline", "note": "≤ 6 months"}])

B.mk("u13-08", "pha-isotretinoin-risks", "radial", "Isotretinoin: the risks managed",
     "Under 18s need two prescribers to agree (MHRA).",
     "Isotretinoin in the centre with four risks: highly teratogenic (pregnancy prevention programme, testing, contraception); psychiatric effects (depression, suicidal thoughts); dry skin and lips; raised lipids and liver enzymes.",
     ["Teratogenic.", "Psychiatric.", "Dryness.", "Lipids, liver."],
     terms=["Pregnancy prevention programme", "Psychiatric effects", "two prescriber agreement", "raised lipids"],
     count=5, inward=False, centre={"label": "Isotretinoin"},
     arms=spread([{"label": "Teratogenic", "note": "PPP"}, {"label": "Mood", "note": "2 prescribers < 18"}, {"label": "Dry skin, lips"}, {"label": "Lipids, LFTs ↑"}], 45))

# u13-09
B.mk("u13-09", "pha-scabies-plan", "process", "Treating scabies",
     "Itching can continue for weeks after successful treatment.",
     "A chain: permethrin 5% to the whole body from the neck down; leave 8 to 12 hours; treat all household and close contacts at the same time; wash bedding; repeat after 7 days.",
     ["Apply permethrin.", "8–12 h.", "Everyone together.", "Wash bedding.", "Repeat day 7."],
     terms=["permethrin 5%", "8 to 12 hours", "repeated after 7 days", "close contacts at the same time", "wash bedding"],
     kind="chain", end="repeat after 7 days",
     steps=[{"label": "Permethrin 5%", "note": "neck down"}, {"label": "Leave 8–12 h"}, {"label": "All contacts", "note": "same time"}, {"label": "Wash bedding"}])

table("u13-09", "pha-skin-otc", "Other skin conditions: OTC choices",
      "Pregnancy, breastfeeding and young children: check the label, refer if unsure.",
      "Three conditions. Head lice: treat only live lice; dimeticone or wet combing. Cold sores: aciclovir cream at the first tingle; refer frequent or immunocompromised. Warts and verrucae: salicylic acid or cryotherapy; not on the face, or in diabetes or poor circulation.",
      ["Head lice.", "Cold sores.", "Warts."],
      ["live lice", "dimeticone", "first tingle", "salicylic acid", "poor circulation"],
      [("Head lice", "Only if live lice; dimeticone, wet comb"), ("Cold sores", "Aciclovir cream at first tingle"), ("Warts, verrucae", "Salicylic acid; not face, diabetes")])

# u13-10
table("u13-10", "pha-eye-minor", "Minor eye conditions",
      "Discard eye drops 4 weeks after opening unless labelled otherwise.",
      "Three conditions. Bacterial conjunctivitis: usually self-limiting; chloramphenicol for over 2s; stop contact lenses. Allergic conjunctivitis: sodium cromoglicate or antihistamine drops. Dry eye: lubricants, preservative-free for frequent use.",
      ["Bacterial: chloramphenicol.", "Allergic: cromoglicate.", "Dry: lubricants."],
      ["Bacterial conjunctivitis", "sodium cromoglicate", "preservative-free", "4 weeks after opening"],
      [("Bacterial conjunctivitis", "Self-limiting; chloramphenicol > 2 y"), ("Allergic conjunctivitis", "Cromoglicate, antihistamine drops"), ("Dry eye", "Lubricant; preservative-free if frequent")])

B.mk("u13-10", "pha-eye-urgent", "radial", "Eye red flags: urgent referral",
     "Angle-closure glaucoma (pain, red eye, haloes, nausea) is an emergency.",
     "Urgent referral in the centre with seven flags: pain; reduced vision; light sensitivity; red eye in a contact lens wearer; trauma or chemical injury; abnormal pupil; symptoms after eye surgery.",
     ["Pain.", "Vision ↓.", "Photophobia.", "Lens wearer.", "Trauma.", "Pupil.", "After surgery."],
     terms=["reduced vision", "light sensitivity", "contact lens wearer", "chemical injury", "after eye surgery", "haloes"],
     count=8, inward=True, centre={"label": "Refer urgently"},
     arms=spread([{"label": "Pain"}, {"label": "Vision ↓"}, {"label": "Light sensitive"}, {"label": "Lens wearer"}, {"label": "Trauma, chemical"}, {"label": "Abnormal pupil"}, {"label": "After surgery"}]))

# u13-11
table("u13-11", "pha-ear-conditions", "Common ear conditions",
      "Avoid aminoglycoside drops if the eardrum is perforated.",
      "Three conditions. Earwax: olive oil or sodium bicarbonate drops; no cotton buds; refer for irrigation or microsuction. Otitis externa: acetic acid spray (over 12) if mild; keep dry. Otitis media: resolves in about 3 days; analgesia; Pharmacy First for ages 1 to 17.",
      ["Wax: drops.", "Externa: acetic acid.", "Media: analgesia."],
      ["Earwax", "olive oil or sodium bicarbonate", "acetic acid spray", "children aged 1 to 17", "perforated"],
      [("Earwax", "Olive oil or bicarbonate drops; no cotton buds"), ("Otitis externa", "Acetic acid spray (> 12); keep dry"), ("Otitis media", "Analgesia; resolves ~3 days")])

B.mk("u13-11", "pha-ear-flags", "radial", "Ear red flags",
     "Diabetes or immunocompromise raises the risk of severe otitis externa.",
     "Referral in the centre with six flags: sudden hearing loss (urgent); discharge with severe pain or fever; swelling behind the ear (mastoiditis); facial weakness; vertigo; a foreign body.",
     ["Sudden hearing loss.", "Discharge, fever.", "Mastoiditis.", "Facial weakness.", "Vertigo.", "Foreign body."],
     terms=["Sudden hearing loss", "mastoiditis", "facial weakness", "vertigo", "foreign body"],
     count=7, inward=True, centre={"label": "Refer"},
     arms=spread([{"label": "Sudden hearing loss", "note": "urgent"}, {"label": "Discharge + fever"}, {"label": "Mastoid swelling"}, {"label": "Facial weakness"}, {"label": "Vertigo"}, {"label": "Foreign body"}]))

R = [("u13-02", "med-oa-ladder", "Managing osteoarthritis"),
     ("u13-02", "med-hot-joint", "Hot swollen joint"),
     ("u13-03", "med-oa-ra", "OA or RA?"),
     ("u13-03", "med-ra-t2t", "Treat to target"),
     ("u13-04", "med-gout-plan", "Gout now and later"),
     ("u13-04", "med-crystals", "Gout crystals"),
     ("u13-05", "nurs-methotrexate-week", "Weekly methotrexate"),
     ("u13-06", "med-steroid-ladder", "Steroid potency"),
     ("u13-07", "med-eczema-psoriasis", "Eczema or psoriasis?"),
     ("u13-08", "med-teratogens", "Teratogens"),
     ("u13-09", "med-viral-fungal-skin", "Shingles, tinea, scabies"),
     ("u13-10", "pha-eye-drop-steps", "Instilling eye drops"),
     ("u13-10", "med-red-eye", "Red eye"),
     ("u13-11", "med-hearing-referral", "Urgent hearing loss")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
