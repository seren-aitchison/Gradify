"""Veterinary 11, farm animal health."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("veterinary", "u11")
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


# u11-01 Mastitis
table("u11-01", "vet-mastitis-types", "Kinds of mastitis",
      "Records show whether infections come mainly from contagious or environmental sources.",
      "Two pairs. Clinical: visible changes in milk or udder. Subclinical: no visible signs, raised somatic cell count, lower yield. Contagious pathogens (Staph. aureus, Strep. agalactiae) spread cow to cow at milking. Environmental pathogens (E. coli, Strep. uberis) come from bedding.",
      ["Clinical vs subclinical.", "Contagious vs environmental."],
      ["Clinical mastitis", "Subclinical mastitis", "Contagious", "Environmental"],
      [("Clinical", "Subclinical"), ("Clots, hot swollen udder", "No signs; high SCC"), ("Contagious", "Environmental"),
       ("Cow to cow at milking", "Bedding: E. coli, Strep. uberis")])

B.mk("u11-01", "vet-scc-thresholds", "blocks", "Somatic cell count thresholds",
     "The California Mastitis Test checks SCC cow-side, quarter by quarter.",
     "Two thresholds. Individual cow over about 200,000 cells/mL suggests intramammary infection. Bulk milk over 400,000 cells/mL does not meet legal standards for sale.",
     ["Cow > 200,000: infection.", "Bulk > 400,000: not saleable."],
     terms=["200,000 cells/mL", "400,000 cells/mL", "California Mastitis Test"],
     cols=2, rows=1, cover=True, rowH=110, narrowGrid=True,
     blocks=[{"label": "Cow > 200,000/mL", "note": "suggests infection", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Bulk > 400,000/mL", "note": "not legal for sale", "col": 1, "row": 0, "colour": "bad"}])

radial("u11-01", "vet-mastitis-control", "Controlling mastitis",
       "Selective dry cow therapy reduces antibiotic use.",
       "A centre, mastitis control, with five arms: milking routine (clean dry teats, gloves, post-milking dip); machine maintenance; clean dry housing; cull chronic cases; selective dry cow therapy with teat sealants.",
       ["Milking routine.", "Machine.", "Housing.", "Culling.", "Selective dry cow therapy."],
       ["milking routine", "teat disinfection", "Selective dry cow therapy", "internal teat sealants"],
       "Mastitis control", [("Milking routine", "post-milking dip"), ("Machine", "maintenance"), ("Housing", "clean, dry"),
                            ("Cull chronic cows", None), ("Selective dry cow", "teat sealants")], offset=0)

# u11-02 Lameness in cattle
table("u11-02", "vet-cattle-lameness", "Causes of lameness in cattle",
      "Most lameness arises in the foot, usually the outer hind claw.",
      "Three rows: sole ulcers and white line disease, claw horn lesions linked to standing time, hard floors, nutrition and calving; digital dermatitis (Treponema), infectious heel lesion; interdigital phlegmon (foul), sudden swelling.",
      ["Claw horn.", "Digital dermatitis.", "Foul."],
      ["Sole ulcers", "white line disease", "Digital dermatitis", "Treponema", "Interdigital phlegmon"],
      [("Sole ulcer, white line", "Claw horn: standing, floors"), ("Digital dermatitis", "Treponema; heel"), ("Foul in the foot", "Sudden swelling")])

stack("u11-02", "vet-mobility-score", "The AHDB mobility score",
      "Score regularly, for example monthly; treat 2s and 3s promptly.",
      "Four scores: 0 good mobility; 1 imperfect mobility; 2 impaired mobility, treat promptly; 3 severely impaired, treat promptly.",
      ["0 good.", "1 imperfect.", "2 impaired: treat.", "3 severe: treat."],
      ["AHDB mobility score", "good mobility", "severely impaired"],
      [("3", "severely impaired: treat now"), ("2", "impaired: treat promptly"), ("1", "imperfect"), ("0", "good mobility")],
      "higher score = more lame")

row("u11-02", "vet-claw-treatment", "Treating a claw lesion",
    "Digital dermatitis is treated topically and controlled with footbaths.",
    "Three boxes: foot trimming to rebalance the claw; a block on the healthy claw to take weight off the lesion; NSAIDs for pain relief.",
    ["Trim.", "Block.", "NSAID."],
    ["foot trimming", "block", "NSAIDs", "footbaths"],
    [("Trim", "rebalance the claw", "a1"), ("Block", "on the healthy claw", "a3"), ("NSAID", "pain relief", "a4")])

# u11-03 Metabolic disease
chain("u11-03", "vet-transition", "Why the transition period is risky",
      "The transition period runs from about three weeks before to three weeks after calving.",
      "A chain: calving; milk yield rises fast; demand for calcium and energy soars while appetite is low; negative energy balance and fat mobilisation; risk of milk fever, ketosis and displaced abomasum.",
      ["Calving.", "Yield rises.", "Demand exceeds intake.", "Negative energy balance."],
      ["transition period", "calcium", "negative energy balance", "mobilise fat"],
      [("Calving", None), ("Milk yield soars", None), ("Demand > intake", "calcium, energy"), ("Negative energy balance", "fat mobilised")],
      "Metabolic disease risk", endColour="bad")

table("u11-03", "vet-metabolic-diseases", "The main metabolic diseases",
      "Hypomagnesaemia is an emergency.",
      "Four rows: milk fever (low calcium), weakness, cold ears, recumbency, IV calcium borogluconate; ketosis, reduced appetite and yield, ketones, propylene glycol; left displaced abomasum, ping on percussion, surgery; grass staggers (low magnesium), tremors, convulsions, sudden death.",
      ["Milk fever.", "Ketosis.", "LDA.", "Grass staggers."],
      ["Milk fever", "calcium borogluconate", "Ketosis", "Left displaced abomasum", "grass staggers"],
      [("Milk fever: low Ca", "Cold ears, down; IV calcium"), ("Ketosis", "Ketones; propylene glycol"),
       ("Displaced abomasum", "Ping; surgery"), ("Grass staggers: low Mg", "Convulsions: emergency")])

chain("u11-03", "vet-metabolic-cascade", "Metabolic diseases are linked",
      "Prevent with good body condition at calving, low-DCAB dry cow diets and comfort.",
      "A chain: milk fever reduces muscle tone and appetite; increased risk of ketosis; displaced abomasum; and mastitis.",
      ["Milk fever.", "Ketosis.", "LDA.", "Mastitis."],
      ["milk fever increases the risk of ketosis", "low-DCAB", "body condition"],
      [("Milk fever", None), ("Ketosis risk up", None), ("Displaced abomasum", None)],
      "Mastitis risk up", endColour="bad")

# u11-04 Calf colostrum
B.mk("u11-04", "vet-colostrum-closure", "graph", "Gut absorption of antibodies falls fast",
     "Illustrative shape: the ability to absorb IgG falls rapidly over the first 24 hours.",
     "Illustrative curve of the calf's ability to absorb antibodies from colostrum, starting at 100% at birth and falling steeply to near zero by 24 hours. Feeding within 2 hours catches most of the window.",
     ["Highest at birth.", "Falls steeply.", "Near zero by 24 h."],
     terms=["24 hours", "colostrum", "2 hours"],
     range={"x": [0, 24], "y": [0, 110]}, ticks=[[0, 2, 6, 12, 24], [0, 50, 100]], height=260,
     axisLabels=["hours after birth", "absorption (illustrative %)"], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "100*0.86^x", "domain": [0, 24], "colour": "a1", "width": 3, "label": "absorption", "labelAt": [9, 60]}],
     marks=[{"x": 2, "to": 74}],
     points=[{"x": 2, "y": 73.96, "label": "feed by 2 h", "dx": 44, "dy": -6, "colour": "good"}],
     checks=[{"type": "value", "expr": "100*0.86^x", "x": 24, "between": [2, 4], "name": "near zero by 24 h"},
             {"type": "value", "expr": "100*0.86^x", "x": 2, "between": [73, 75], "name": "about 74 at 2 h"}])

row("u11-04", "vet-colostrum-4q", "The four Qs of colostrum",
    "Check passive transfer with serum total protein or Brix in calves.",
    "Four boxes: quality, at least 50 g/L IgG (Brix 22% or more); quantity, about 10% of body weight, 4 litres for a 40 kg calf; quickly, within 2 hours; clean, hygienic collection and storage.",
    ["Quality.", "Quantity.", "Quickly.", "Clean."],
    ["Quality", "Quantity", "Quickly", "Clean", "Brix"],
    [("Quality", "≥ 50 g/L IgG; Brix ≥ 22%", "a1"), ("Quantity", "10% body weight", "a3"), ("Quickly", "within 2 hours", "a4"), ("Clean", "hygienic", "a5")])

table("u11-04", "vet-calf-scour", "Calf scour",
      "Cryptosporidium is zoonotic, so handlers must wash hands.",
      "Three rows. Causes: rotavirus, coronavirus, Cryptosporidium parvum, E. coli, often together. Treatment: oral rehydration with electrolytes, keep feeding milk, IV fluids if severe. Prevention: colostrum, clean calving, dam vaccination, hygiene.",
      ["Causes.", "Rehydrate.", "Prevent."],
      ["rotavirus", "Cryptosporidium parvum", "oral rehydration", "vaccinating dams"],
      [("Causes", "Rotavirus, coronavirus, crypto, E. coli"), ("Treat", "Oral electrolytes; keep milk"), ("Prevent", "Colostrum, hygiene, vaccinate dams")])

# u11-05 BRD
radial("u11-05", "vet-brd", "Bovine respiratory disease is multifactorial",
       "Lung damage can reduce growth for life.",
       "A centre, pneumonia, with four interacting arms: viruses (BRSV, PI3, IBR, BVD); bacteria (Mannheimia, Pasteurella, Histophilus, Mycoplasma bovis); environment (ventilation, humidity, draughts, mixing); the calf's immunity (passive transfer, nutrition).",
       ["Viruses.", "Bacteria.", "Environment.", "Immunity."],
       ["multifactorial", "BRSV", "Mannheimia haemolytica", "Mycoplasma bovis", "ventilation"],
       "Calf pneumonia", [("Viruses", "BRSV, PI3, IBR, BVD"), ("Bacteria", "Mannheimia, Mycoplasma"), ("Environment", "ventilation, mixing"),
                          ("Calf immunity", "colostrum, nutrition")])

table("u11-05", "vet-brd-plan", "Managing a pneumonia problem",
      "Thoracic ultrasound can detect lung lesions early.",
      "Three rows. Detect: health scoring and thoracic ultrasound. Treat: antibiotics for bacterial infection and NSAIDs. Prevent: colostrum, ventilated draught-free housing, avoid mixing, vaccinate before risk periods.",
      ["Detect.", "Treat.", "Prevent."],
      ["health scoring", "thoracic ultrasound", "NSAIDs", "vaccination"],
      [("Detect", "Health scores, lung ultrasound"), ("Treat", "Antibiotics + NSAIDs"), ("Prevent", "Ventilation, no mixing, vaccinate")])

# u11-06 TB
chain("u11-06", "vet-siCCT", "The SICCT skin test",
      "The interferon-gamma blood test is used alongside it in some situations.",
      "A chain: inject avian and bovine tuberculin into the neck skin; read after 72 hours; a greater reaction to bovine tuberculin makes the animal a reactor; reactors are removed and the herd is restricted.",
      ["Inject both tuberculins.", "Read at 72 h.", "Bovine > avian: reactor.", "Remove, restrict."],
      ["single intradermal comparative cervical tuberculin", "72 hours", "reactors", "movement restrictions"],
      [("Inject avian + bovine", "neck skin"), ("Read at 72 hours", None), ("Bovine reaction bigger?", "reactor")],
      "Remove reactor; herd restricted", endColour="bad")

radial("u11-06", "vet-tb-control", "Controlling bovine TB",
       "The aim is for England to be officially TB-free by 2038.",
       "A centre, TB control, with five arms: regular testing; slaughter of reactors with compensation; movement restrictions and pre-movement testing; biosecurity against wildlife; badger vaccination (policy has moved from culling).",
       ["Testing.", "Reactors removed.", "Movement controls.", "Biosecurity.", "Badger vaccination."],
       ["pre-movement testing", "compensation", "badger vaccination", "2038"],
       "TB control", [("Regular testing", None), ("Remove reactors", "compensation"), ("Movement controls", "pre-movement tests"),
                      ("Wildlife biosecurity", None), ("Badger vaccination", None)], offset=0)
# u11-07 BVD and Johne's
chain("u11-07", "vet-bvd-pi", "How a persistently infected calf is made",
      "Ear notch tissue tests at birth identify PI calves for removal.",
      "A chain: a cow is infected with BVD in roughly the first four months of pregnancy; the fetus treats the virus as self; the calf is born persistently infected, shedding huge amounts of virus for life without antibodies; many die of mucosal disease.",
      ["Early pregnancy infection.", "Fetus tolerates virus.", "PI calf sheds for life.", "Mucosal disease."],
      ["first four months of pregnancy", "persistently infected", "mucosal disease", "Ear notch"],
      [("Cow infected", "first ~4 months of pregnancy"), ("Fetus tolerates virus", None), ("PI calf", "sheds for life, no antibodies")],
      "Main source; often mucosal disease", endColour="bad")

chain("u11-07", "vet-johnes", "The long road of Johne's disease",
      "Tests are imperfect, especially early in infection.",
      "A chain: calf infected early in life through faeces, colostrum and milk; years of hidden infection, shedding MAP in faeces; adult cattle develop chronic diarrhoea and wasting.",
      ["Calf infected.", "Hidden years.", "Adult wasting."],
      ["paratuberculosis", "faeces", "wasting", "ELISA"],
      [("Calf infected", "faeces, colostrum, milk"), ("Hidden for years", "tests unreliable early"), ("Sheds MAP in faeces", "infects next calves")],
      "Adult: diarrhoea, wasting", endColour="bad")

table("u11-07", "vet-bvd-johnes-control", "Control schemes",
      "Both diseases show why biosecurity matters when buying cattle.",
      "Two rows. BVD: remove PI animals, vaccinate, biosecurity; compulsory scheme in Scotland since 2013, BVDFree England voluntary. Johne's: National Johne's Management Plan, assess risk, test, manage high-risk cows, cleaner calving and colostrum.",
      ["BVD.", "Johne's."],
      ["BVDFree England", "National Johne's Management Plan", "biosecurity"],
      [("BVD", "Remove PIs; vaccinate; BVDFree"), ("Johne's", "NJMP: test; clean calving")])

# u11-08 Fertility
B.mk("u11-08", "vet-pregnancy-rate", "blocks", "Calculating pregnancy rate",
     "Pregnancy rate shows how quickly cows get back in calf.",
     "Submission rate 50% (eligible cows served in each 21 days) times conception rate 40% (services resulting in pregnancy) gives a pregnancy rate of 20%.",
     ["Submission 50%.", "Conception 40%.", "Pregnancy rate 20%."],
     terms=["Submission rate", "Conception rate", "Pregnancy rate", "50% × 40% = 20%"],
     cols=3, rows=1, cover=True, rowH=110, narrowGrid=True,
     blocks=[{"label": "Submission 50%", "note": "served per 21 days", "col": 0, "row": 0, "colour": "a1"},
             {"label": "× Conception 40%", "note": "services → pregnant", "col": 1, "row": 0, "colour": "a3"},
             {"label": "= Pregnancy 20%", "note": "per 21 days", "col": 2, "row": 0, "colour": "good"}])

radial("u11-08", "vet-poor-fertility", "Causes of poor fertility",
       "Poor heat detection lowers the submission rate.",
       "A centre, poor fertility, with four arms: poor heat detection; negative energy balance and poor body condition; uterine infection (metritis, endometritis); lameness, mastitis and infections such as BVD.",
       ["Heat detection.", "Energy balance.", "Uterine infection.", "Other disease."],
       ["heat detection", "Negative energy balance", "metritis", "endometritis"],
       "Poor fertility", [("Poor heat detection", None), ("Negative energy balance", "low condition"), ("Uterine infection", None),
                          ("Lameness, mastitis, BVD", None)])

radial("u11-08", "vet-herd-health-plan", "What a herd health plan covers",
       "Required by farm assurance schemes such as Red Tractor; reviewed regularly.",
       "A centre, herd health plan (vet and farmer), with six arms: disease risks and vaccination; parasite control; biosecurity; fertility; mastitis and lameness; monitoring key performance indicators.",
       ["Vaccination.", "Parasites.", "Biosecurity.", "Fertility.", "Mastitis, lameness.", "KPIs."],
       ["herd health plan", "Red Tractor", "key performance indicators"],
       "Herd health plan", [("Vaccination", None), ("Parasite control", None), ("Biosecurity", None), ("Fertility", None),
                            ("Mastitis, lameness", None), ("KPIs", "monitoring")], offset=0)

# u11-09 Sheep
B.mk("u11-09", "vet-sheep-bcs", "blocks", "Body condition scoring in ewes",
     "Score fat cover over the loin; targets vary through the year.",
     "A scale from 1 (thin) to 5 (fat). Lowland ewes at mating target about 3 to 3.5. Thin ewes have lower fertility and lamb survival; over-fat ewes have more lambing problems.",
     ["1 thin.", "3–3.5 target at mating.", "5 fat."],
     terms=["Body condition scoring", "3 to 3.5", "1 (thin) to 5 (fat)"],
     cols=5, rows=1, cover=True, rowH=96,
     blocks=[{"label": "1", "note": "thin", "col": 0, "row": 0, "colour": "bad"}, {"label": "2", "col": 1, "row": 0, "colour": "a3"},
             {"label": "3–3.5", "note": "target", "col": 2, "row": 0, "colour": "good"}, {"label": "4", "col": 3, "row": 0, "colour": "a3"},
             {"label": "5", "note": "fat", "col": 4, "row": 0, "colour": "bad"}])

table("u11-09", "vet-sheep-vaccines", "Vaccines and iceberg diseases",
      "Iceberg diseases are chronic and often hidden in the flock.",
      "Three rows. Clostridial vaccines: pulpy kidney, tetanus. Abortion vaccines: enzootic abortion, toxoplasmosis. Iceberg diseases: Maedi Visna, CLA, OPA, Johne's, border disease.",
      ["Clostridial.", "Abortion.", "Iceberg."],
      ["Clostridial", "Enzootic abortion", "toxoplasmosis", "Iceberg diseases", "Maedi Visna"],
      [("Clostridial vaccine", "Pulpy kidney, tetanus"), ("Abortion vaccines", "Enzootic abortion, toxo"), ("Iceberg diseases", "MV, CLA, OPA, Johne's")])

chain("u11-09", "vet-sheep-quarantine", "Quarantining bought-in sheep",
      "Isolate for at least three weeks and check feet and condition.",
      "A chain: isolate on arrival; treat for sheep scab; treat for roundworms with an effective wormer, such as a newer group; hold off pasture; turn onto land that has carried sheep, to avoid bringing in resistant worms.",
      ["Isolate.", "Scab treatment.", "Effective wormer.", "Hold off pasture.", "Dirty pasture."],
      ["quarantining", "sheep scab", "anthelmintic-resistant", "at least three weeks"],
      [("Isolate", "3 weeks +"), ("Treat for scab", None), ("Effective wormer", "newer group"), ("Hold off pasture", None)],
      "Turn onto land that has carried sheep")

# u11-10 Lambing
radial("u11-10", "vet-lamb-losses", "Why lambs die",
       "Starvation and hypothermia are often linked.",
       "A centre, lamb losses, with four arms: starvation and hypothermia; dystocia; infections such as watery mouth and joint ill; abortion from enzootic abortion and toxoplasmosis.",
       ["Starvation, hypothermia.", "Dystocia.", "Infection.", "Abortion."],
       ["Starvation and hypothermia", "Dystocia", "watery mouth", "joint ill"],
       "Lamb losses", [("Starvation, cold", "leading cause"), ("Dystocia", None), ("Infection", "watery mouth, joint ill"), ("Abortion", None)])

row("u11-10", "vet-lamb-colostrum", "Colostrum for lambs",
    "Weak or cold lambs may need stomach tubing.",
    "Two boxes: about 50 mL/kg within the first few hours; about 200 mL/kg in the first 24 hours.",
    ["50 mL/kg early.", "200 mL/kg in 24 h."],
    ["50 mL/kg", "200 mL/kg", "stomach tubing"],
    [("50 mL/kg", "first few hours", "a1"), ("200 mL/kg", "first 24 hours", "a3")], rowH=100)

B.mk("u11-10", "vet-cold-lamb", "decision-tree", "A cold lamb",
     "Intraperitoneal injection is given only by trained people.",
     "Is the lamb under 5 hours old? If yes, dry it, warm it and feed colostrum. If no, is it able to swallow and lift its head? If no, it needs intraperitoneal glucose before warming. If yes, dry, feed by tube and warm.",
     ["Under 5 h: dry, warm, feed.", "Older and weak: glucose first.", "Older, can swallow: tube feed, warm."],
     terms=["Hypothermic lambs", "over 5 hours old", "intraperitoneal glucose"],
     start="a", nodes={"a": {"q": "Over 5 hours old?", "yes": "b", "no": "y"},
                       "y": {"outcome": "Dry, warm, give colostrum", "tone": "good"},
                       "b": {"q": "Can swallow and lift its head?", "yes": "z", "no": "x"},
                       "x": {"outcome": "Intraperitoneal glucose, then warm", "tone": "bad"},
                       "z": {"outcome": "Tube feed, then warm", "tone": "a3"}})

chain("u11-10", "vet-twin-lamb", "Twin lamb disease",
      "Prevented by feeding guided by scanning results.",
      "A chain: late pregnancy with multiple lambs; energy demand exceeds intake; fat mobilised (pregnancy toxaemia); dullness, blindness, recumbency.",
      ["Multiple lambs.", "Energy shortfall.", "Toxaemia.", "Dull, blind, down."],
      ["Twin lamb disease", "pregnancy toxaemia", "scanning"],
      [("Late pregnancy, multiples", None), ("Energy demand > intake", None), ("Pregnancy toxaemia", None)],
      "Dull, blind, recumbent", endColour="bad")

# u11-11 Scab, strike, lameness
table("u11-11", "vet-scab-strike", "Sheep scab and blowfly strike",
      "Strike causes severe suffering and can kill quickly.",
      "Two columns. Scab: Psoroptes ovis mite, intense itch and wool loss, very contagious, skin scrape or blood ELISA, macrocyclic lactone injection or OP dip. Strike: Lucilia sericata maggots, warm humid weather and dirty fleeces, prevent with dagging, worm control and insect growth regulators.",
      ["Scab: Psoroptes.", "Strike: Lucilia."],
      ["Psoroptes ovis", "blood ELISA", "Lucilia sericata", "dagging", "insect growth regulators"],
      [("Sheep scab", "Blowfly strike"), ("Psoroptes ovis mite", "Lucilia maggots"), ("Itch, wool loss", "Warm, humid, dirty fleece"),
       ("Scrape or ELISA; MLs or dip", "Dag, worm control, IGRs")])

row("u11-11", "vet-five-point", "The Five Point Plan for lameness",
    "Routine foot trimming is no longer recommended for footrot.",
    "Five boxes: cull repeatedly lame sheep; quarantine bought-in sheep; treat lame sheep promptly; avoid spreading infection at gathering points; vaccinate against footrot.",
    ["Cull.", "Quarantine.", "Treat.", "Avoid.", "Vaccinate."],
    ["Five Point Plan", "cull", "quarantine", "vaccinate", "footrot"],
    [("Cull", "repeat cases", "a1"), ("Quarantine", "bought-in", "a3"), ("Treat", "promptly", "a4"), ("Avoid", "spread at gathering", "a5"),
     ("Vaccinate", "footrot", "good")], rowH=100)

# u11-12 Goats
table("u11-12", "vet-goat-diseases", "Important goat diseases",
      "Goats also suffer heavy worm burdens and anthelmintic resistance.",
      "Four rows: CAE, viral arthritis and mastitis in adults, encephalitis in kids, spread in colostrum and milk; CLA, lymph node abscesses; Johne's and enterotoxaemia; urolithiasis in castrated males fed concentrates.",
      ["CAE.", "CLA.", "Johne's, enterotoxaemia.", "Urolithiasis."],
      ["Caprine arthritis encephalitis", "Caseous lymphadenitis", "enterotoxaemia", "Urolithiasis"],
      [("CAE", "Arthritis, mastitis; via milk"), ("CLA", "Lymph node abscesses"), ("Johne's, enterotoxaemia", "Wasting; clostridial"),
       ("Urolithiasis", "Castrated males on concentrates")])

chain("u11-12", "vet-goat-cascade", "Prescribing for goats",
      "Goats metabolise some drugs faster than sheep, so doses may differ.",
      "A chain: few medicines are licensed for goats; the vet prescribes under the cascade using products for other species; dose may differ from sheep; statutory withdrawal periods for milk and meat must be followed.",
      ["Few licensed.", "Cascade.", "Dose differs.", "Withdrawal."],
      ["prescribing cascade", "faster than sheep", "withdrawal periods"],
      [("Few goat licences", None), ("Prescribing cascade", "other species' products"), ("Adjust dose", "faster metabolism")],
      "Statutory withdrawal: milk, meat")

# u11-13 Pigs
table("u11-13", "vet-pig-diseases", "Pig diseases: endemic and exotic",
      "African swine fever has no vaccine in general use.",
      "Two columns. Endemic: PRRS, porcine circovirus 2, swine dysentery, enzootic pneumonia. Exotic notifiable: African swine fever (not found in UK pigs), classical swine fever.",
      ["Endemic.", "Exotic notifiable."],
      ["Endemic", "porcine reproductive and respiratory syndrome", "African swine fever", "classical swine fever"],
      [("Endemic", "Exotic notifiable"), ("PRRS, circovirus 2", "African swine fever"), ("Swine dysentery", "Classical swine fever"),
       ("Enzootic pneumonia", "Report on suspicion")])

radial("u11-13", "vet-pig-biosecurity", "Keeping ASF off a pig unit",
       "Feeding kitchen scraps or catering waste to pigs is illegal and a major ASF risk.",
       "A centre, pig unit, with four arms: control movements of people, vehicles, feed and pigs; showers and dedicated clothing; never feed kitchen scraps; quarantine incoming stock.",
       ["Movements.", "Showers, clothing.", "No kitchen scraps.", "Quarantine."],
       ["kitchen scraps", "Quarantine incoming stock", "dedicated clothing"],
       "Pig unit", [("Control movements", "people, vehicles, feed"), ("Shower in", "dedicated clothing"), ("No kitchen scraps", "illegal"),
                    ("Quarantine", "incoming pigs")])

table("u11-13", "vet-pig-welfare", "Welfare and antibiotics in pigs",
      "Vaccination, weaning management and biosecurity support lower antibiotic use.",
      "Three rows: tail biting, linked to barren pens and density, enrichment required, no routine docking; antibiotic use fallen through targets and eMB-Pigs; high-dose zinc oxide ended in 2022.",
      ["Tail biting.", "Antibiotics.", "Zinc oxide."],
      ["Tail biting", "environmental enrichment", "eMB-Pigs", "zinc oxide"],
      [("Tail biting", "Enrichment; no routine docking"), ("Antibiotic use", "Falling: targets, eMB-Pigs"), ("Zinc oxide", "Ended 2022")])

# u11-14 Poultry
table("u11-14", "vet-poultry-diseases", "Poultry diseases",
      "Welfare concerns include stocking density, broiler lameness and feather pecking.",
      "Four rows: avian influenza, highly pathogenic H5N1, notifiable; Newcastle disease, notifiable; Salmonella, National Control Programme; red mite, coccidiosis and respiratory disease, common.",
      ["Avian influenza.", "Newcastle.", "Salmonella.", "Common problems."],
      ["H5N1", "Newcastle disease", "National Control Programme", "Red mite"],
      [("Avian influenza", "H5N1; notifiable"), ("Newcastle disease", "Notifiable"), ("Salmonella", "National Control Programme"),
       ("Red mite, coccidiosis", "Common")], colours=("bad", "bad", "a3", "a4"))

chain("u11-14", "vet-hpai-response", "Responding to avian influenza",
      "Outbreaks often peak in autumn and winter.",
      "A chain: wild waterfowl spread HPAI; an Avian Influenza Prevention Zone requires enhanced biosecurity and sometimes housing; suspicion is reported; infected premises are culled; protection and surveillance zones are set.",
      ["Wild birds.", "AIPZ.", "Report.", "Cull.", "Zones."],
      ["waterfowl", "Avian Influenza Prevention Zone", "housing measures", "surveillance zones"],
      [("Wild waterfowl", "autumn, winter"), ("AIPZ", "biosecurity, housing"), ("Report suspicion", None), ("Cull infected premises", None)],
      "Protection and surveillance zones")

row("u11-14", "vet-keeper-duties", "Every bird keeper's duties",
    "Dead wild birds should not be handled.",
    "Three boxes: register birds with APHA (compulsory for all keepers since 2024); report suspicion of avian influenza or Newcastle disease immediately; biosecurity, keeping wild birds from feed and water.",
    ["Register.", "Report.", "Biosecurity."],
    ["register", "report", "biosecurity"],
    [("Register", "with APHA, all keepers", "a1"), ("Report", "suspicion, at once", "bad"), ("Biosecurity", "wild birds off feed", "a3")])

# u11-15 Notifiable
chain("u11-15", "vet-notifiable-livestock", "From suspicion to control",
      "Failure to report is an offence under the Animal Health Act 1981.",
      "A chain: suspicion; report to APHA; investigation and movement restrictions; if confirmed, culling, protection and surveillance zones, standstills, cleansing and disinfection, and sometimes vaccination.",
      ["Suspect.", "Report.", "Investigate.", "Control."],
      ["suspicion", "Animal Health Act 1981", "movement restrictions", "surveillance zones"],
      [("Suspect", None), ("Report to APHA", None), ("APHA investigates", "movement restrictions")],
      "Confirmed: cull, zones, standstill")

table("u11-15", "vet-notifiable-examples", "Examples of notifiable livestock diseases",
      "Bluetongue serotype 3 cases were found in England from 2023.",
      "Four rows: foot-and-mouth disease, blisters on feet and mouth in cattle, sheep and pigs; bovine TB, avian influenza, swine fevers; bluetongue, spread by midges; anthrax, rabies, sheep and goat pox, BSE.",
      ["FMD.", "TB, AI, swine fevers.", "Bluetongue.", "Others."],
      ["Foot-and-mouth disease", "Bluetongue", "midges", "BSE"],
      [("Foot-and-mouth", "Blisters: feet, mouth"), ("TB, bird flu", "African, classical swine fever"), ("Bluetongue", "Midges; BTV-3 from 2023"),
       ("Anthrax, rabies", "Sheep and goat pox, BSE")])

row("u11-15", "vet-fmd-2001", "The cost of the 2001 foot-and-mouth outbreak",
    "Early reporting and rapid response are vital.",
    "Two boxes: over 6 million animals culled; cost to the UK economy of billions of pounds.",
    ["6 million culled.", "Billions of pounds."],
    ["2001 foot-and-mouth outbreak", "over 6 million animals", "billions of pounds"],
    [("6 million +", "animals culled", "bad"), ("Billions", "of pounds lost", "a3")], rowH=100)

B.save()
