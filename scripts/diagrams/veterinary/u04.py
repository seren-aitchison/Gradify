"""Veterinary 04, welfare, husbandry and nutrition."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("veterinary", "u04")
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


# u04-01 What animal welfare means
table("u04-01", "vet-welfare-terms", "Welfare science, ethics and rights",
      "Welfare can be assessed and improved even when people disagree about ethics.",
      "Three fields. Animal welfare science measures the individual animal's state, from very poor to very good. Animal ethics asks what we owe animals. Animal rights holds that some uses are wrong in principle, whatever the welfare.",
      ["Welfare science: measures.", "Ethics: what we owe.", "Rights: some uses wrong."],
      ["Animal welfare science", "animal ethics", "animal rights", "individual animal"],
      [("Welfare science", "Measures the animal's state"), ("Animal ethics", "What do we owe animals?"), ("Animal rights", "Some uses wrong in principle")], colours=("a1", "a4", "a5"))

B.mk("u04-01", "vet-fraser-views", "blocks", "Fraser's three views of welfare",
     "They can conflict: a healthy housed cow cannot graze; a free-range hen faces more disease.",
     "Three overlapping concerns: biological functioning (health, growth, productivity); affective states (pain, fear, pleasure, comfort); natural living (natural behaviour, a reasonably natural life). Modern frameworks add positive experiences: a life worth living.",
     ["Functioning.", "Feelings.", "Natural living.", "They can conflict."],
     terms=["Biological functioning", "Affective states", "Natural living", "life worth living"],
     cols=3, rows=2, cover=True, rowH=86,
     blocks=[{"label": "Biological functioning", "note": "health, growth", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Affective states", "note": "pain, fear, pleasure", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Natural living", "note": "natural behaviour", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Housed cow: healthy, can't graze", "col": 0, "row": 1, "cs": 2, "colour": "muted"},
             {"label": "Free-range hen: behaves, more disease", "col": 2, "row": 1, "colour": "muted"}])

row("u04-01", "vet-vet-welfare-role", "The vet's welfare role",
    "The RCVS Code: welfare is the vet's primary consideration.",
    "Three parts: advise and assess (owners and farmers); act (relieve pain, euthanasia when appropriate, report suspected abuse); contribute (welfare science, policy, legislation).",
    ["Advise, assess.", "Relieve pain, euthanasia, report.", "Science and policy."],
    ["primary consideration", "euthanasia", "report suspected abuse"],
    [("Advise and assess", "owners, farmers", "a1"), ("Act", "pain relief, euthanasia, report abuse", "a2"), ("Contribute", "science, policy, law", "a4")])

# u04-02 Five Freedoms and Five Domains
B.mk("u04-02", "vet-five-freedoms", "radial", "The Five Freedoms",
     "Each freedom has a matching provision, such as ready access to water.",
     "Five Freedoms from the Farm Animal Welfare Council, following the 1965 Brambell Report: freedom from hunger and thirst; from discomfort; from pain, injury and disease; to express normal behaviour; from fear and distress.",
     ["Hunger, thirst.", "Discomfort.", "Pain, injury, disease.", "Normal behaviour.", "Fear, distress."],
     terms=["Brambell Report", "Five Freedoms", "hunger and thirst", "discomfort", "pain, injury and disease", "normal behaviour", "fear and distress"],
     count=6, inward=True, centre={"label": "Five Freedoms"},
     arms=spread([{"label": "Hunger, thirst"}, {"label": "Discomfort"}, {"label": "Pain, injury, disease"}, {"label": "Normal behaviour", "note": "freedom to"}, {"label": "Fear, distress"}], 0))

B.mk("u04-02", "vet-five-domains", "blocks", "The Five Domains model",
     "Positive experiences count too: play, comfort, the satisfaction of foraging.",
     "Four physical/functional domains (nutrition, physical environment, health, behavioural interactions including with humans since 2020) feed into the fifth domain, mental state: the animal's overall experience.",
     ["Nutrition.", "Environment.", "Health.", "Behavioural interactions.", "Mental state."],
     terms=["Five Domains", "nutrition", "physical environment", "health", "behavioural interactions", "mental state"],
     cols=4, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Nutrition", "col": 0, "row": 0, "colour": "a1"}, {"label": "Physical environment", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Health", "col": 2, "row": 0, "colour": "a4"}, {"label": "Behavioural interactions", "note": "incl. humans (2020)", "col": 3, "row": 0, "colour": "a5"},
             {"label": "5. Mental state", "note": "overall experience: negative and positive", "col": 0, "row": 1, "cs": 4, "colour": "a2"}])

table("u04-02", "vet-freedoms-vs-domains", "Freedoms against Domains",
      "Both are used in assessment, teaching and policy.",
      "Five Freedoms: easy to communicate, focus on avoiding negative states, complete freedom unattainable. Five Domains: links physical conditions to mental experience, includes positive experiences, aims for a life worth living.",
      ["Freedoms: simple, negative.", "Domains: mental state, positive."],
      ["easy to communicate", "unattainable", "life worth living"],
      [("Five Freedoms", "Simple; avoids negatives; unattainable"), ("Five Domains", "Links to mental state; positives; life worth living")], colours=("a1", "a2"))

# u04-03 Animal Welfare Act 2006
B.mk("u04-03", "vet-awa-needs", "radial", "Section 9: the five welfare needs",
     "The Act allows action before suffering occurs, e.g. improvement notices.",
     "The duty of care in the centre with five needs: a suitable environment; a suitable diet; to exhibit normal behaviour patterns; to be housed with or apart from other animals; protection from pain, suffering, injury and disease.",
     ["Environment.", "Diet.", "Normal behaviour.", "Company or apart.", "Protection from pain, disease."],
     terms=["duty of care", "suitable environment", "suitable diet", "normal behaviour patterns", "housed with, or apart from, other animals"],
     count=6, inward=True, centre={"label": "Duty of care (s9)"},
     arms=spread([{"label": "Environment"}, {"label": "Diet"}, {"label": "Normal behaviour"}, {"label": "With or apart"}, {"label": "Protection", "note": "pain, injury, disease"}], 0))

table("u04-03", "vet-welfare-law", "UK welfare law at a glance",
      "Breaching a code of practice is not itself an offence, but courts can consider it.",
      "Five items. Animal Welfare Act 2006 (England and Wales): section 4 unnecessary suffering; section 9 duty of care. Scotland 2006 and Northern Ireland 2011 equivalents. Codes of practice. Sentencing Act 2021: up to five years. Sentience Act 2022: vertebrates, decapods, cephalopods.",
      ["AWA 2006 s4, s9.", "Scotland, NI.", "Codes.", "Sentencing 2021.", "Sentience 2022."],
      ["Animal Welfare Act 2006", "unnecessary suffering", "codes of practice", "five years' imprisonment", "decapod crustaceans and cephalopods"],
      [("AWA 2006 s4", "Unnecessary suffering offence"), ("AWA 2006 s9", "Duty of care"), ("Codes of practice", "Explain how; courts consider"),
       ("Sentencing Act 2021", "Up to 5 years"), ("Sentience Act 2022", "Vertebrates, decapods, cephalopods")])

# u04-04 Assessing welfare
B.mk("u04-04", "vet-input-outcome", "blocks", "Resource-based against animal-based measures",
     "Animal-based measures are increasingly preferred.",
     "Two columns. Resource-based (input): space, feed, water, bedding, ventilation; easy to record but do not show how the animal fares. Animal-based (outcome): body condition, lameness, injuries, disease, behaviour, emotion; reflect the real state but take more skill and time.",
     ["Input: what is given.", "Outcome: the animal itself."],
     terms=["Resource-based", "Animal-based", "body condition", "lameness"],
     cols=2, rows=3, cover=True, rowH=62, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "Resource-based (input)", "col": 0, "row": 0, "colour": "a1"}, {"label": "Animal-based (outcome)", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Space, feed, water, bedding", "col": 0, "row": 1, "colour": "a1"}, {"label": "BCS, lameness, injury, behaviour", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Easy; doesn't show outcome", "col": 0, "row": 2, "colour": "muted"}, {"label": "Real state; needs skill", "col": 1, "row": 2, "colour": "good"}])

table("u04-04", "vet-welfare-indicators", "Animal-based indicators",
      "Physiological measures are harder to interpret.",
      "Five kinds: health (lameness, mastitis, skin lesions, body condition, mortality); behaviour (stereotypies, fear, play); Qualitative Behaviour Assessment (demeanour: relaxed, anxious, curious); physiology (stress hormones, heart rate); records of treatments and deaths.",
      ["Health.", "Behaviour.", "QBA.", "Physiology.", "Records."],
      ["Health", "Behaviour", "Qualitative Behaviour Assessment", "Physiology", "stereotypies"],
      [("Health", "Lameness, mastitis, BCS, mortality"), ("Behaviour", "Stereotypies, fear, play"), ("QBA", "Demeanour: relaxed, anxious"), ("Physiology", "Stress hormones, heart rate"), ("Records", "Treatments, deaths")])

row("u04-04", "vet-welfare-protocols", "Welfare assessment in practice",
    "Companion practice uses history, examination and quality-of-life scales.",
    "Three settings: Welfare Quality protocols (2009) for cattle, pigs and poultry (good feeding, housing, health, behaviour); farm assurance schemes (Red Tractor, RSPCA Assured); vet health planning visits recording lameness and body condition.",
    ["Welfare Quality.", "Assurance schemes.", "Health planning visits."],
    ["Welfare Quality", "Red Tractor", "RSPCA Assured", "quality-of-life scales"],
    [("Welfare Quality (2009)", "feeding, housing, health, behaviour", "a1"), ("Assurance schemes", "Red Tractor, RSPCA Assured", "a4"), ("Vet planning visits", "lameness, BCS", "a3")])

# u04-05 Behaviour
table("u04-05", "vet-abnormal-behaviour", "Abnormal behaviours and what they signal",
      "Stereotypies indicate past or present poor welfare.",
      "Four kinds. Stereotypies: repetitive, unvarying (crib-biting, weaving, bar-biting, pacing). Redirected: tail-biting, feather-pecking, linked to frustrated foraging. Fear-related: avoidance, freezing, aggression. Learned helplessness and apathy.",
      ["Stereotypies.", "Redirected.", "Fear-related.", "Learned helplessness."],
      ["Stereotypies", "crib-biting", "Redirected behaviours", "tail-biting", "feather-pecking", "Learned helplessness"],
      [("Stereotypies", "Crib-biting, weaving, bar-biting"), ("Redirected", "Tail-biting, feather-pecking"), ("Fear-related", "Avoid, freeze, aggress"), ("Learned helplessness", "Apathy in very poor settings")])

table("u04-05", "vet-enrichment", "Enrichment that meets a real need",
      "Check enrichment for safety; play suggests good welfare.",
      "Four species: pigs, straw and rooting material; hens, perches and dust-bathing areas; horses, forage and turnout; dogs and cats, toys and puzzle feeders.",
      ["Pigs: rooting.", "Hens: dust-bathing.", "Horses: forage, turnout.", "Dogs, cats: puzzle feeders."],
      ["Environmental enrichment", "rooting material", "dust-bathing", "turnout", "puzzle feeders"],
      [("Pigs", "Straw, rooting material"), ("Hens", "Perches, dust-bathing"), ("Horses", "Forage, turnout"), ("Dogs, cats", "Toys, puzzle feeders")])

chain("u04-05", "vet-frustration", "From thwarted motivation to abnormal behaviour",
      "Preference and motivation tests show what matters most to animals.",
      "A chain: a strongly motivated behaviour (rooting, dust-bathing, grazing); prevented by a barren or restrictive environment; frustration, even with physical needs met; abnormal behaviour such as stereotypies or tail-biting.",
      ["Motivation.", "Prevented.", "Frustration.", "Abnormal behaviour."],
      ["motivated", "frustrated", "barren"],
      [("Strong motivation", "root, dust-bathe, graze"), ("Prevented", "barren environment"), ("Frustration", "physical needs met")],
      "stereotypies, redirected behaviour", endColour="bad")

# u04-06 Pain
table("u04-06", "vet-pain-signs", "Pain signs by species",
      "Prey animals hide weakness; cats often show very little.",
      "Five groups. Dogs: restlessness, panting, hunched, licking a wound. Cats: hiding, hunched, less grooming, squinting. Horses: shifting weight, lowered head, fixed stare; in colic pawing, flank-watching, rolling. Cattle and sheep: separation, teeth grinding, reduced rumination.",
      ["Dog.", "Cat.", "Horse.", "Cattle, sheep."],
      ["prey animals", "panting", "squinting", "fixed stare", "teeth grinding"],
      [("Dog", "Restless, panting, hunched, licking"), ("Cat", "Hiding, hunched, squinting, no grooming"), ("Horse", "Weight shifting, fixed stare; colic: rolling"), ("Cattle, sheep", "Isolated, teeth grinding, no rumination")])

B.mk("u04-06", "vet-feline-grimace", "radial", "The Feline Grimace Scale",
     "Scores guide analgesia and are reassessed after treatment.",
     "Feline Grimace Scale in the centre with five action units: ear position; eye tightening (orbital); muzzle tension; whisker change; head position.",
     ["Ears.", "Eyes.", "Muzzle.", "Whiskers.", "Head."],
     terms=["Feline Grimace Scale", "ear position", "eye tightening", "muzzle tension", "whisker change", "head position"],
     count=6, inward=True, centre={"label": "Feline Grimace Scale"},
     arms=spread([{"label": "Ear position"}, {"label": "Eye tightening"}, {"label": "Muzzle tension"}, {"label": "Whisker change"}, {"label": "Head position"}], 0))

chain("u04-06", "vet-pain-loop", "The pain-scoring loop",
      "The WSAVA recommends structured assessment before and after procedures.",
      "A cycle: score with a validated tool (Glasgow Composite Measure Pain Scale short form for dogs, grimace scales); if above the threshold, give analgesia; reassess to check treatment works; score again.",
      ["Score.", "Threshold.", "Analgesia.", "Reassess."],
      ["Glasgow Composite Measure Pain Scale", "threshold score", "reassessed", "Grimace scales"],
      [("Score", "Glasgow CMPS-SF, grimace"), ("Above threshold?", None), ("Give analgesia", None), ("Reassess", None)], "", kind="cycle")

# u04-07 Dogs and cats
row("u04-07", "vet-dog-needs", "What a dog needs",
    "Socialisation between about three and fourteen weeks reduces later fear.",
    "Five needs: company; daily exercise suited to breed and age; mental stimulation; a comfortable resting place; a balanced diet. Early socialisation, about 3–14 weeks.",
    ["Company.", "Exercise.", "Stimulation.", "Rest.", "Diet."],
    ["company", "daily exercise", "mental stimulation", "socialisation", "three and fourteen weeks"],
    [("Company", None, "a1"), ("Daily exercise", None, "a4"), ("Mental stimulation", None, "a5"), ("Socialisation", "3–14 weeks", "a3")], rowH=100)

B.mk("u04-07", "vet-cat-home", "radial", "Setting up a home for a cat",
     "Tension between cats in a household is a common cause of stress.",
     "A cat's home in the centre with five resources: safe resting places, often high up; hiding places; scratching posts; litter trays in quiet places (one per cat plus one); food, water and litter kept separate.",
     ["High rest.", "Hiding.", "Scratching.", "Litter n+1.", "Separate resources."],
     terms=["safe resting places", "hiding places", "scratching posts", "one per cat plus one"],
     count=6, inward=True, centre={"label": "Cat's home"},
     arms=spread([{"label": "High resting place"}, {"label": "Hiding place"}, {"label": "Scratching post"}, {"label": "Litter trays", "note": "one per cat + 1"}, {"label": "Food, water, litter apart"}], 0))

table("u04-07", "vet-pet-preventive", "Preventive care and common problems",
      "Microchipping is compulsory for dogs in England, and for cats from June 2024.",
      "Preventive care: vaccination, parasite control, dental care, neutering, microchipping. Common problems: obesity, lack of exercise, behaviour problems, extreme conformation.",
      ["Vaccinate, deworm.", "Teeth, neuter.", "Microchip.", "Obesity, conformation."],
      ["Vaccination", "microchipping", "obesity", "extreme conformation"],
      [("Vaccination, parasites", "Preventive"), ("Dental care, neutering", "Preventive"), ("Microchip", "Dogs; cats from June 2024"), ("Obesity, inactivity", "Common problem"), ("Extreme conformation", "Flat-faced breathing")], colours=("good", "good", "good", "bad", "bad"))

# u04-08 Horses
row("u04-08", "vet-horse-fff", "Friends, forage and freedom",
    "Horses naturally graze 14 to 16 hours a day.",
    "Three needs of a trickle-feeding, herd-living prey animal: friends (contact with other horses); forage (near-constant fibre); freedom (to move).",
    ["Friends.", "Forage.", "Freedom."],
    ["friends, forage and freedom", "trickle feeders", "14 to 16 hours"],
    [("Friends", "herd animal", "a1"), ("Forage", "trickle feeder, 14–16 h", "a4"), ("Freedom", "prey animal, needs to move", "a3")])

table("u04-08", "vet-horse-care", "Good equine practice",
      "Microchipping and passports are compulsory for all equines in England.",
      "Five areas: forage most of the day; daily turnout and exercise; well-ventilated stable with room to lie and sight of others; farrier every six to eight weeks; vaccination, dental checks, worming by faecal egg count, microchip and passport.",
      ["Forage.", "Turnout.", "Stabling.", "Farrier 6–8 weeks.", "Health care."],
      ["Forage", "Turnout", "Stabling", "six to eight weeks", "faecal egg counts", "passports"],
      [("Forage", "Most of the day: fewer ulcers"), ("Turnout", "Daily, with shelter"), ("Stable", "Ventilated; sight of horses"), ("Farrier", "Every 6–8 weeks"), ("Health care", "Vaccines, teeth, FEC worming, passport")])

B.mk("u04-08", "vet-horse-problems", "radial", "Common equine welfare problems",
     "Long periods without forage raise the risk of ulcers and stereotypies.",
     "Equine welfare problems in the centre with five: colic (sudden diet change, reduced water); laminitis (obesity, rich grass); obesity; stereotypies (crib-biting, weaving); neglect and abandonment.",
     ["Colic.", "Laminitis.", "Obesity.", "Stereotypies.", "Neglect."],
     terms=["Colic", "Laminitis", "Obesity", "crib-biting", "abandonment"],
     count=6, inward=False, centre={"label": "Horse welfare"},
     arms=spread([{"label": "Colic", "note": "diet change"}, {"label": "Laminitis", "note": "rich grass"}, {"label": "Obesity"}, {"label": "Stereotypies"}, {"label": "Neglect"}], 0))

# u04-09 Cattle
B.mk("u04-09", "vet-dairy-issues", "radial", "Welfare issues in dairy herds",
     "Industry policy now aims to rear male dairy calves rather than kill them at birth.",
     "Dairy cow welfare in the centre with five issues: lameness; mastitis; metabolic disease around calving; fertility problems; the fate of male dairy calves.",
     ["Lameness.", "Mastitis.", "Metabolic disease.", "Fertility.", "Male calves."],
     terms=["Holstein-Friesians", "lameness", "mastitis", "metabolic disease", "male dairy calves"],
     count=6, inward=False, centre={"label": "Dairy cow"},
     arms=spread([{"label": "Lameness"}, {"label": "Mastitis"}, {"label": "Metabolic disease"}, {"label": "Fertility"}, {"label": "Male calves"}], 0))

table("u04-09", "vet-beef-systems", "Beef systems and their welfare issues",
      "Castration and disbudding require pain relief.",
      "Three systems: suckler herds (cows rear own calves outdoors); dairy-beef (crossbred dairy calves); finishing (grass or housed on concentrates). Issues: calving difficulty in heavily muscled breeds, castration, disbudding, respiratory disease in housed youngstock, winter weather.",
      ["Suckler.", "Dairy-beef.", "Finishing.", "Issues."],
      ["Suckler herds", "Dairy-beef", "Finishing", "calving difficulty", "disbudding", "respiratory disease"],
      [("Suckler herd", "Cows rear calves outdoors"), ("Dairy-beef", "Crossbred dairy calves"), ("Finishing", "Grass or housed, concentrates"), ("Welfare issues", "Dystocia, castration, disbudding, pneumonia")])

chain("u04-09", "vet-herd-health-plan", "The herd health plan cycle",
      "Red Tractor requires a herd health plan and regular vet involvement.",
      "A cycle: record lameness, mastitis, fertility and mortality; review with the vet; act on housing, nutrition, vaccination and biosecurity; record again.",
      ["Record.", "Review.", "Act.", "Re-record."],
      ["herd health plans", "lameness, mastitis, fertility and mortality", "biosecurity"],
      [("Record", "lameness, mastitis, fertility"), ("Review with vet", None), ("Act", "housing, nutrition, vaccines"), ("Monitor", None)], "", kind="cycle")

# u04-10 Sheep and pigs
B.mk("u04-10", "vet-five-point-plan", "radial", "The five-point plan for sheep lameness",
     "Footrot and CODD are the main causes of lameness in sheep.",
     "The five-point plan in the centre: cull persistent cases; quarantine new stock; treat lame sheep promptly; avoid spreading infection; vaccinate.",
     ["Cull.", "Quarantine.", "Treat.", "Avoid spread.", "Vaccinate."],
     terms=["five-point plan", "cull persistent cases", "quarantine new stock", "treat lame sheep promptly", "vaccinate", "footrot"],
     count=6, inward=True, centre={"label": "Five-point plan"},
     arms=spread([{"label": "Cull persistent"}, {"label": "Quarantine"}, {"label": "Treat promptly"}, {"label": "Avoid spread"}, {"label": "Vaccinate"}], 0))

stack("u04-10", "vet-stratified-sheep", "The stratified sheep system",
      "Most sheep live outdoors for much of the year.",
      "Three tiers from top to bottom: hill flocks on mountains; upland flocks; lowland flocks where lambs are finished.",
      ["Hill.", "Upland.", "Lowland."],
      ["stratified", "hill flocks", "upland flocks", "lowland flocks"],
      [("Hill flocks", "mountains"), ("Upland flocks", None), ("Lowland flocks", "lambs finished")], "altitude ↓")

table("u04-10", "vet-pig-welfare", "Pig welfare: the rules",
      "Routine tail docking is banned; it is a last resort.",
      "Four points. About 40% of breeding sows are outdoors. Sow stalls banned in 1999. Farrowing crates remain common but are debated; free farrowing pens are an alternative. Manipulable material such as straw is required (2007 Regulations).",
      ["40% sows outdoors.", "Stalls banned 1999.", "Crates debated.", "Manipulable material."],
      ["40%", "Sow stalls", "farrowing crates", "Tail-biting", "manipulable material"],
      [("Breeding sows", "About 40% outdoors"), ("Sow stalls", "Banned in UK 1999"), ("Farrowing crates", "Common; free farrowing pens instead"), ("Tail-biting", "Docking last resort only"), ("Manipulable material", "Straw: legal requirement")])

# u04-11 Poultry
table("u04-11", "vet-broiler-issues", "Broiler welfare",
      "Fast-growing strains reach slaughter weight in about five to six weeks.",
      "Issues: leg problems and lameness, heart and lung disorders, stocking density, footpad dermatitis from wet litter, lack of enrichment. Better Chicken Commitment: slower-growing breeds, more space, natural light, enrichment.",
      ["Legs.", "Heart, lungs.", "Footpad dermatitis.", "Better Chicken Commitment."],
      ["leg problems", "heart and lung disorders", "footpad dermatitis", "Better Chicken Commitment", "five to six weeks"],
      [("Rapid growth", "Leg problems, heart and lung disorders"), ("Wet litter", "Footpad dermatitis"), ("Stocking density", "Little space or enrichment"), ("Better Chicken Commitment", "Slower breeds, space, light")], colours=("a2", "a3", "a5", "good"))

row("u04-11", "vet-hen-systems", "Laying hen systems",
    "Conventional battery cages were banned from 2012.",
    "Three permitted systems: enriched (colony) cages; barn; free-range, including organic. A large share of UK eggs is free-range.",
    ["Enriched cage.", "Barn.", "Free-range."],
    ["battery cages", "enriched (colony) cages", "barn", "free-range"],
    [("Enriched cage", "colony", "a5"), ("Barn", None, "a3"), ("Free-range", "incl. organic; avian flu risk", "a4")])

B.mk("u04-11", "vet-hen-issues", "radial", "Welfare problems of laying hens",
     "Infrared beak trimming reduces pecking injuries but is itself a welfare concern.",
     "Laying hens in the centre with five problems: feather-pecking; cannibalism; keel bone fractures; red mite; avian influenza outdoors.",
     ["Feather-pecking.", "Cannibalism.", "Keel fractures.", "Red mite.", "Avian influenza."],
     terms=["feather-pecking", "cannibalism", "keel bone fractures", "red mite", "Beak trimming"],
     count=6, inward=False, centre={"label": "Laying hens"},
     arms=spread([{"label": "Feather-pecking"}, {"label": "Cannibalism"}, {"label": "Keel fractures"}, {"label": "Red mite"}, {"label": "Avian influenza"}], 0))

# u04-12 Rabbits, small mammals, exotics
B.mk("u04-12", "vet-rabbit-diet", "blocks", "A rabbit's diet",
     "A hutch is not enough: rabbits need a companion, space and a hiding place.",
     "About 85% hay or grass, with some fresh greens and a small amount of pellets. Hay supports continuously growing teeth and a healthy gut.",
     ["Hay, grass 85%.", "Greens.", "Few pellets."],
     terms=["85%", "hay or grass", "fresh greens", "pellets", "continuously growing teeth"],
     cols=20, rows=1, cover=True, rowH=110,
     blocks=[{"label": "Hay or grass ≈ 85%", "note": "teeth, gut", "col": 0, "row": 0, "cs": 14, "colour": "a4"},
             {"label": "Greens", "note": "some", "col": 14, "row": 0, "cs": 3, "colour": "good"},
             {"label": "Pellets", "note": "a little", "col": 17, "row": 0, "cs": 3, "colour": "a3"}])

table("u04-12", "vet-small-mammals", "Small mammals: social needs",
      "Small mammals are often kept in enclosures that are too small.",
      "Five species: rabbits with a compatible companion; guinea pigs with other guinea pigs, dietary vitamin C; hamsters usually solitary and nocturnal, deep bedding; rats and mice social, climbing and enrichment.",
      ["Rabbit: pair.", "Guinea pig: group, vitamin C.", "Hamster: solitary.", "Rats, mice: social."],
      ["compatible rabbit companion", "Guinea pigs", "vitamin C", "Hamsters", "solitary"],
      [("Rabbit", "Neutered pair; space to run, dig"), ("Guinea pig", "Group; needs vitamin C"), ("Hamster", "Solitary, nocturnal; deep bedding"), ("Rats, mice", "Social; climbing")])

row("u04-12", "vet-reptile-needs", "What a reptile needs",
    "Poor husbandry causes metabolic bone disease.",
    "Four needs: a temperature gradient; UVB lighting; correct humidity; a species-appropriate diet.",
    ["Temperature gradient.", "UVB.", "Humidity.", "Diet."],
    ["temperature gradients", "UVB lighting", "humidity", "metabolic bone disease"],
    [("Temperature gradient", None, "a3"), ("UVB lighting", None, "a5"), ("Humidity", None, "a1"), ("Species diet", None, "a4")], rowH=90)

# u04-13 Biosecurity
B.mk("u04-13", "vet-biosecurity-layers", "blocks", "External and internal biosecurity",
     "Both reduce antimicrobial use, helping against resistance.",
     "External biosecurity keeps disease out: buy known health status and quarantine three to four weeks with testing; limit people and vehicles; bird-proof and control rodents. Internal biosecurity limits spread: all in, all out cleaning; separate age groups; isolate sick animals; handle young stock first.",
     ["External: keep out.", "Internal: stop spread."],
     terms=["External biosecurity", "internal biosecurity", "quarantine", "all in, all out", "young stock first"],
     cols=2, rows=4, cover=True, rowH=56, narrowGrid=True, narrowRowH=66,
     blocks=[{"label": "External: keep it out", "col": 0, "row": 0, "colour": "a1"}, {"label": "Internal: stop spread", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Quarantine 3–4 weeks, test", "col": 0, "row": 1, "colour": "a1"}, {"label": "All in, all out cleaning", "col": 1, "row": 1, "colour": "a4"},
             {"label": "People, vehicles, boot dips", "col": 0, "row": 2, "colour": "a1"}, {"label": "Separate age groups", "col": 1, "row": 2, "colour": "a4"},
             {"label": "Birds, rodents, badgers", "col": 0, "row": 3, "colour": "a1"}, {"label": "Isolate sick; young first", "col": 1, "row": 3, "colour": "a4"}])

chain("u04-13", "vet-notifiable-path", "Suspecting a notifiable disease",
      "The 2001 foot-and-mouth outbreak led to more than six million animals being culled.",
      "A chain: suspicion of a notifiable disease (foot-and-mouth, avian influenza, bluetongue, bovine TB); report immediately to APHA (a legal duty for owners and vets); APHA investigates; movement restrictions, testing and culling as needed.",
      ["Suspect.", "Report to APHA.", "Investigate.", "Restrict, test, cull."],
      ["notifiable", "Animal and Plant Health Agency", "movement restrictions", "foot-and-mouth disease"],
      [("Suspicion", "FMD, AI, bluetongue, bTB"), ("Report to APHA", "immediately: legal duty"), ("APHA investigates", None)],
      "restrictions, testing, culling")

# u04-14 Nutrition principles
B.mk("u04-14", "vet-nutrient-classes", "radial", "The nutrient classes",
     "Animals die of dehydration much faster than starvation.",
     "Nutrients in the centre with five classes: water (most important); carbohydrates (energy, fibre); proteins (essential amino acids); fats (concentrated energy, essential fatty acids); vitamins and minerals.",
     ["Water.", "Carbohydrates.", "Proteins.", "Fats.", "Vitamins, minerals."],
     terms=["Water", "Carbohydrates", "Proteins", "Fats", "Vitamins"],
     count=6, inward=True, centre={"label": "Nutrients"},
     arms=spread([{"label": "Water", "note": "most important"}, {"label": "Carbohydrates"}, {"label": "Proteins", "note": "essential amino acids"}, {"label": "Fats"}, {"label": "Vitamins, minerals"}], 0))

stack("u04-14", "vet-energy-terms", "Gross, digestible and metabolisable energy",
      "UK ruminant rations use ME in MJ per kg of dry matter.",
      "Gross energy (total from burning the feed); minus faeces gives digestible energy; minus urine and gases gives metabolisable energy, the energy available to the animal.",
      ["GE.", "DE.", "ME."],
      ["Gross energy", "digestible energy", "metabolisable energy", "megajoules"],
      [("Gross energy", "burn the feed"), ("Digestible energy", "− faeces"), ("Metabolisable energy", "− urine and gases")], "losses")

table("u04-14", "vet-digestive-types", "Three digestive types",
      "Digestive type shapes what each species can eat.",
      "Monogastrics (dog, cat, pig, poultry): enzymes in a simple stomach and small intestine. Hindgut fermenters (horse, rabbit): fibre fermented in the caecum and colon. Ruminants (cattle, sheep, goats): fibre fermented in the rumen before enzymatic digestion.",
      ["Monogastric.", "Hindgut.", "Ruminant."],
      ["Monogastrics", "Hindgut fermenters", "Ruminants", "caecum and colon"],
      [("Monogastric", "Dog, cat, pig, poultry: enzymes"), ("Hindgut fermenter", "Horse, rabbit: caecum, colon"), ("Ruminant", "Cattle, sheep, goats: rumen first")], colours=("a1", "a3", "a4"))

# u04-15 Feeding dogs and cats
table("u04-15", "vet-choosing-pet-diet", "Choosing a pet diet",
      "WSAVA: a nutritional assessment at every consultation.",
      "Four checks: complete, not complementary; formulated to recognised standards (FEDIAF); right life stage (growth, adult, senior); large-breed puppies need controlled growth and calcium.",
      ["Complete.", "FEDIAF.", "Life stage.", "Large-breed puppy."],
      ["Complete", "complementary", "FEDIAF", "life-stage", "Large-breed puppies"],
      [("Complete food", "Not complementary (treats)"), ("FEDIAF guidelines", "Recognised standard"), ("Life stage", "Growth, adult, senior"), ("Large-breed puppy", "Control growth and calcium")])

B.mk("u04-15", "vet-obesity-cycle", "blocks", "Pet obesity: causes, risks and prevention",
     "Limit treats to about 10% of energy.",
     "Causes: overfeeding, treats, low activity, neutering. Risks: arthritis, diabetes (especially cats), shorter life. Prevention: weigh food, adjust to body condition, treats about 10% of energy, exercise and play.",
     ["Causes.", "Risks.", "Prevention."],
     terms=["Obesity", "neutering", "arthritis", "diabetes", "about 10% of energy"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Causes", "note": "overfeeding, treats, inactivity, neutering", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Risks", "note": "arthritis, diabetes (cats), shorter life", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Prevention", "note": "weigh food, BCS, treats ≤10%, play", "col": 2, "row": 0, "colour": "good"}])

# u04-16 Feeding horses
B.mk("u04-16", "vet-horse-feeding-rules", "radial", "Rules of good equine feeding",
     "Horses cannot vomit, so gut problems quickly become serious.",
     "Good feeding in the centre with six rules: forage-based, at least about 1.5% of body weight in dry matter a day; little and often; change gradually over one to two weeks; constant clean water; concentrates only if forage is not enough, in small meals; weigh feed.",
     ["Forage 1.5%.", "Little and often.", "Change gradually.", "Water.", "Concentrates only if needed.", "Weigh feed."],
     terms=["1.5% of body weight", "little and often", "gradually", "clean water", "weigh feed"],
     count=7, inward=True, centre={"label": "Feeding a horse"},
     arms=spread([{"label": "Forage ≥1.5% BW"}, {"label": "Little and often"}, {"label": "Change over 1–2 wk"}, {"label": "Clean water"}, {"label": "Concentrates if needed"}, {"label": "Weigh feed"}], 0))

B.mk("u04-16", "vet-forage-ration", "blocks", "Rationing forage, worked",
     "Illustrative: a 500 kg horse.",
     "1.5% of 500 kg is 7.5 kg of dry matter a day. Hay is roughly 85% dry matter, so about 8.8 kg of hay as fed, split into several small feeds.",
     ["1.5% × 500 = 7.5 kg DM.", "÷ 0.85 ≈ 8.8 kg hay."],
     terms=["1.5% of body weight", "dry matter"],
     cols=3, rows=1, cover=True, rowH=110,
     blocks=[{"label": "500 kg horse", "col": 0, "row": 0, "colour": "a1"},
             {"label": "× 1.5% = 7.5 kg DM", "col": 1, "row": 0, "colour": "a4"},
             {"label": "÷ 0.85 ≈ 8.8 kg hay", "note": "as fed, in small meals", "col": 2, "row": 0, "colour": "good"}])

table("u04-16", "vet-horse-diet-problems", "Diet-related equine problems",
      "Colic with severe pain or rolling needs immediate veterinary attention.",
      "Three problems. Colic: sudden diet change, reduced water, large concentrate meals. Gastric ulcers: restricted forage, high starch, stress. Laminitis: obesity, sugary grass, equine metabolic syndrome.",
      ["Colic.", "Ulcers.", "Laminitis."],
      ["Colic", "Gastric ulcers", "Laminitis", "equine metabolic syndrome"],
      [("Colic", "Sudden change, low water, big meals"), ("Gastric ulcers", "Restricted forage, starch, stress"), ("Laminitis", "Obesity, sugary grass, EMS")], colours=("a2", "a3", "a5"))

# u04-17 Ruminant nutrition
chain("u04-17", "vet-sara-path", "How SARA develops",
      "Total mixed rations help cows eat a consistent balance.",
      "A chain: too much rapidly fermentable starch and too little effective fibre; less rumination and saliva; rumen pH falls; subacute ruminal acidosis: reduced milk fat, lameness, poor health.",
      ["Starch up, fibre down.", "Less saliva.", "pH falls.", "SARA."],
      ["rapidly fermentable starch", "Effective fibre", "subacute ruminal acidosis", "reduced milk fat"],
      [("Starch ↑, fibre ↓", None), ("Less rumination", "less saliva buffer"), ("Rumen pH ↓", None)],
      "SARA: low milk fat, lameness", endColour="bad")

table("u04-17", "vet-forage-concentrate", "Forage against concentrates",
      "Dry matter intake limits what a cow can eat.",
      "Forage (grass, silage, hay): fibre, rumination, milk fat from acetate. Concentrates (cereals, protein feeds): energy and protein for high yields. Rations meet metabolisable energy (MJ) and metabolisable protein (g) needs.",
      ["Forage: fibre, milk fat.", "Concentrates: energy, protein."],
      ["Forage", "Concentrates", "metabolisable protein", "Dry matter intake"],
      [("Forage", "Fibre, rumination, milk fat"), ("Concentrates", "Energy, protein for yield"), ("Ration targets", "ME (MJ), MP (g) per day")], colours=("a4", "a3", "a1"))

B.mk("u04-17", "vet-me-calc", "blocks", "A simple energy calculation",
     "Illustrative numbers: check real requirements in feeding tables.",
     "Illustrative: a cow needs 200 MJ ME a day. Silage at 11 MJ/kg DM: 12 kg DM supplies 132 MJ. The 68 MJ gap from a concentrate at 13 MJ/kg DM needs about 5.2 kg DM.",
     ["Need 200 MJ.", "Silage 132 MJ.", "Gap 68 MJ.", "≈ 5.2 kg concentrate."],
     terms=["metabolisable energy", "MJ"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Need 200 MJ ME", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Silage 12 kg DM × 11", "note": "= 132 MJ", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Gap 68 MJ", "col": 2, "row": 0, "colour": "a3"},
             {"label": "68 ÷ 13 ≈ 5.2 kg DM", "note": "concentrate", "col": 3, "row": 0, "colour": "good"}])

# u04-18 Body condition scoring
table("u04-18", "vet-bcs-scales", "Body condition scales by species",
      "Changes in score over time are especially informative.",
      "Four scales: dogs and cats 9-point (Laflamme), ideal 4–5; horses Henneke 1–9, about 5 ideal; dairy cattle 1–5, about 3 at calving; sheep 1–5 over the loin, with targets at mating and lambing.",
      ["Dog, cat 1–9.", "Horse 1–9.", "Dairy 1–5.", "Sheep 1–5."],
      ["9-point scale", "Henneke", "1 to 5", "around 3 at calving"],
      [("Dog, cat", "1–9 (Laflamme); ideal 4–5"), ("Horse", "Henneke 1–9; ideal ≈ 5"), ("Dairy cow", "1–5; ≈ 3 at calving"), ("Sheep", "1–5 over the loin")])

B.mk("u04-18", "vet-bcs-dog", "graph", "The 9-point scale for a dog",
     "At 5, ribs are easily felt with slight fat cover and a waist is visible from above.",
     "A 1–9 scale: 1–3 too thin; 4–5 ideal; 6–9 overweight to obese. Very low scores can be evidence of neglect.",
     ["1–3 thin.", "4–5 ideal.", "6–9 overweight."],
     terms=["9-point scale", "4 to 5 is ideal", "neglect"],
     range={"x": [0.5, 9.5], "y": [0, 2]}, ticks=[[1, 2, 3, 4, 5, 6, 7, 8, 9], []], grid=False, height=200,
     axisLabels=["body condition score", ""], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "1", "domain": [1, 3.5], "colour": "a3", "width": 14, "label": "too thin", "labelAt": [2.2, 1.5]},
             {"expr": "1", "domain": [3.5, 5.5], "colour": "good", "width": 14, "label": "ideal", "labelAt": [4.5, 1.5]},
             {"expr": "1", "domain": [5.5, 9], "colour": "a2", "width": 14, "label": "overweight, obese", "labelAt": [7.3, 1.5]}],
     checks=[{"type": "value", "expr": "1", "x": 4.5, "between": [0.9, 1.1], "name": "ideal band"}])

# u04-19 Transport and slaughter
B.mk("u04-19", "vet-fit-to-travel", "decision-tree", "Is the animal fit to travel?",
     "Live exports of cattle, sheep, pigs, goats and horses from Great Britain are banned (2024).",
     "Is the animal free of injury, lameness and illness? If no, it is not fit to travel. Is it free of late pregnancy? If no, generally not fit. If yes to both, it may travel within rules on journey time, rest, feed, water, space and ventilation.",
     ["Injured, lame, ill: no.", "Late pregnancy: no.", "Else travel within rules."],
     terms=["fit to travel", "late pregnancy", "journey times"],
     start="a", nodes={"a": {"q": "Free of injury, lameness, illness?", "yes": "b", "no": "x1"},
                       "x1": {"outcome": "Not fit to travel", "tone": "bad"},
                       "b": {"q": "Not in late pregnancy?", "yes": "ok", "no": "x2"},
                       "x2": {"outcome": "Generally not fit", "tone": "bad"},
                       "ok": {"outcome": "Travel within the rules", "tone": "good"}})

row("u04-19", "vet-stunning", "Stunning methods",
    "CCTV has been mandatory in English slaughterhouses since 2018.",
    "Three methods that render the animal unconscious before slaughter: electrical; mechanical (captive bolt); controlled atmosphere. An exemption permits some religious slaughter without stunning.",
    ["Electrical.", "Captive bolt.", "Controlled atmosphere."],
    ["stunned", "electrical", "captive bolt", "controlled atmosphere", "CCTV"],
    [("Electrical", None, "a1"), ("Captive bolt", "mechanical", "a3"), ("Controlled atmosphere", None, "a4")], rowH=90)

table("u04-19", "vet-slaughter-roles", "Who protects welfare at slaughter",
      "Official veterinarians work for the Food Standards Agency.",
      "Three roles: official veterinarian (checks welfare, inspects before and after slaughter, acts on breaches); animal welfare officer (one in each slaughterhouse); CCTV (mandatory since 2018).",
      ["Official vet.", "Welfare officer.", "CCTV."],
      ["Official veterinarians", "Food Standards Agency", "animal welfare officer", "CCTV"],
      [("Official veterinarian", "FSA: inspect, act on breaches"), ("Animal welfare officer", "One per slaughterhouse"), ("CCTV", "Mandatory since 2018")], colours=("a1", "a4", "muted"))

B.save()
