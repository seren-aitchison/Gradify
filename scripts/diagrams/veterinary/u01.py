"""Veterinary 01, comparative anatomy."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("veterinary", "u01")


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


def row(lesson, id, title, caption, alt, desc, terms, items, rowH=120):
    cs = ("a1", "a3", "a4", "a5", "a2", "muted")
    B.mk(lesson, id, "blocks", title, caption, alt, desc, terms=terms, cols=len(items), rows=1, cover=True, rowH=rowH,
         blocks=[{"label": l, **({"note": n} if n else {}), "col": i, "row": 0, "colour": c or cs[i % 6]} for i, (l, n, c) in enumerate(items)])


def stack(lesson, id, title, caption, alt, desc, terms, items, arrow):
    cs = ("a1", "a3", "a4", "a5", "a2", "muted")
    B.mk(lesson, id, "layers", title, caption, alt, desc, terms=terms, shape="stack", count=len(items), arrowLabel=arrow,
         expect=[l for l, _ in items], items=[{"label": l, "detail": d, "colour": cs[i % 6]} for i, (l, d) in enumerate(items)])


# u01-01
table("u01-01", "vet-direction-terms", "Directional terms for a quadruped",
      "Rostral is used only within the head.",
      "Six pairs of terms. Cranial and caudal: towards head or tail (trunk, proximal limbs). Rostral: towards the nose, within the head. Dorsal and ventral: back or belly; on distal limbs dorsal is the front. Medial and lateral. Proximal and distal. Palmar and plantar: back of the fore or hind limb below the carpus or tarsus.",
      ["Cranial, caudal.", "Rostral.", "Dorsal, ventral.", "Medial, lateral.", "Proximal, distal.", "Palmar, plantar."],
      ["Cranial", "Rostral", "Dorsal", "Medial", "Proximal", "Palmar"],
      [("Cranial / caudal", "Head / tail (trunk, upper limb)"), ("Rostral", "Towards the nose: head only"), ("Dorsal / ventral", "Back / belly; distal limb front = dorsal"),
       ("Medial / lateral", "Towards / away from midline"), ("Proximal / distal", "Nearer / further from trunk"), ("Palmar / plantar", "Back of fore / hind limb below carpus, tarsus")])

table("u01-01", "vet-everyday-names", "Owners' names and anatomical names",
      "Translate both ways: the horse's \"knee\" is its carpus.",
      "Five translations: horse's knee is the carpus; hock is the tarsus; the true knee is the stifle; fetlock is the metacarpophalangeal joint; the dog's dewclaw is digit I.",
      ["Knee = carpus.", "Hock = tarsus.", "Stifle = true knee.", "Fetlock = MCP joint.", "Dewclaw = digit I."],
      ["carpus", "tarsus", "stifle", "metacarpophalangeal joint", "digit I"],
      [("Horse's \"knee\"", "Carpus"), ("Hock", "Tarsus"), ("True knee", "Stifle"), ("Fetlock", "Metacarpophalangeal joint"), ("Dog's dewclaw", "Digit I")])

table("u01-01", "vet-planes-projections", "Planes and radiographic projections",
      "Projections are named from beam entry to exit.",
      "Planes: median (equal halves), sagittal (parallel to median), transverse (across the long axis), dorsal (parallel to the back). Projections: ventrodorsal enters the ventral surface; dorsopalmar enters the dorsal surface; lateromedial enters from the lateral side.",
      ["Median, sagittal.", "Transverse.", "Dorsal plane.", "VD, DPa, LM."],
      ["median plane", "transverse plane", "dorsal plane", "ventrodorsal", "dorsopalmar", "lateromedial"],
      [("Median / sagittal", "Left–right halves / parallel to it"), ("Transverse", "Across the long axis"), ("Dorsal plane", "Parallel to the back (human coronal)"),
       ("Ventrodorsal (VD)", "Beam in ventral, out dorsal"), ("Dorsopalmar (DPa)", "Beam in at the front of the fetlock")])

# u01-02
table("u01-02", "vet-vertebral-formulae", "Vertebral formulae compared",
      "Thoracic vertebrae = pairs of ribs; every mammal has 7 cervical.",
      "Formulae: dog and cat C7 T13 L7 S3 Cd about 20; horse C7 T18 L6 S5 Cd 15–21; ox C7 T13 L6 S5 Cd 18–20; pig C7 T14–15 L6–7 S4. The chicken has 14 cervical vertebrae.",
      ["Dog, cat: T13 L7.", "Horse: T18 L6.", "Ox: T13 L6.", "Pig: T14–15.", "Chicken: 14 cervical."],
      ["C7 T13 L7 S3", "C7 T18 L6 S5", "seven cervical vertebrae", "fourteen"],
      [("Dog, cat", "C7 T13 L7 S3 Cd ~20"), ("Horse", "C7 T18 L6 S5 Cd 15–21"), ("Ox", "C7 T13 L6 S5 Cd 18–20"), ("Pig", "C7 T14–15 L6–7 S4"), ("Chicken", "14 cervical")])

table("u01-02", "vet-joint-types", "Synovial joint shapes, with examples",
      "The domestic shoulder lacks strong collateral ligaments.",
      "Five shapes: hinge (elbow, equine fetlock); ball-and-socket (hip, shoulder); pivot (atlantoaxial); condylar (stifle); plane (between carpal bones).",
      ["Hinge.", "Ball-and-socket.", "Pivot.", "Condylar.", "Plane."],
      ["hinge", "ball-and-socket", "pivot", "condylar", "plane"],
      [("Hinge", "Elbow, equine fetlock"), ("Ball-and-socket", "Hip, shoulder"), ("Pivot", "Atlantoaxial"), ("Condylar", "Stifle"), ("Plane", "Between carpal bones")])

B.mk("u01-02", "vet-long-bone", "blocks", "Parts of a growing long bone",
     "The physis closes at an age that varies with bone and species.",
     "A long bone from end to end: epiphysis (cancellous bone with articular cartilage); physis (growth plate, lengthwise growth by endochondral ossification); diaphysis (compact shaft around the marrow cavity); physis; epiphysis.",
     ["Epiphysis.", "Physis.", "Diaphysis."],
     terms=["diaphysis", "epiphyses", "physis", "endochondral ossification"],
     cols=5, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Epiphysis", "note": "cartilage cap", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Physis", "note": "growth plate", "col": 1, "row": 0, "colour": "a2"},
             {"label": "Diaphysis", "note": "compact shaft, marrow", "col": 2, "row": 0, "colour": "a1"},
             {"label": "Physis", "note": "growth plate", "col": 3, "row": 0, "colour": "a2"},
             {"label": "Epiphysis", "note": "cartilage cap", "col": 4, "row": 0, "colour": "a3"}])

# u01-03
stack("u01-03", "vet-muscle-wraps", "Connective tissue wrappings of muscle",
      "These layers merge with the tendon.",
      "From outside in: epimysium around the muscle; perimysium around each fascicle; endomysium around each fibre; the fibre itself.",
      ["Epimysium.", "Perimysium.", "Endomysium.", "Fibre."],
      ["epimysium", "perimysium", "endomysium", "fascicles"],
      [("Epimysium", "around the whole muscle"), ("Perimysium", "around each fascicle"), ("Endomysium", "around each fibre"), ("Muscle fibre", "multinucleate cell")], "outside → inside")

table("u01-03", "vet-fibre-types", "Muscle fibre types",
      "Thoroughbreds have more fast fibres in the gluteals than draught breeds.",
      "Three types. Type I: slow, oxidative, fatigue-resistant; posture and endurance. Type IIA: fast, oxidative-glycolytic; increased by endurance training. Type IIX: fast, glycolytic, powerful but fatigable.",
      ["Type I.", "Type IIA.", "Type IIX."],
      ["Type I", "Type IIA", "Type IIX", "Thoroughbreds"],
      [("Type I", "Slow, oxidative: posture, endurance"), ("Type IIA", "Fast, oxidative-glycolytic: trainable"), ("Type IIX", "Fast, glycolytic: power, fatigues")])

# u01-04
table("u01-04", "vet-brachial-plexus", "Brachial plexus: nerves and their jobs",
      "Plexus from C6 to T2; the radial nerve is essential for weight-bearing.",
      "Four nerve groups. Suprascapular (C6–C7): supraspinatus and infraspinatus. Musculocutaneous (C6–C8): biceps, brachialis, elbow flexion. Radial (C7–T2): triceps and extensors, weight-bearing. Median and ulnar (C8–T2): flexors and palmar sensation.",
      ["Suprascapular.", "Musculocutaneous.", "Radial.", "Median, ulnar."],
      ["Suprascapular", "Musculocutaneous", "Radial", "Median", "C6 to T2"],
      [("Suprascapular (C6–7)", "Shoulder muscles: atrophy if injured"), ("Musculocutaneous (C6–8)", "Biceps: flexes elbow"), ("Radial (C7–T2)", "Triceps, extensors: weight-bearing"), ("Median, ulnar (C8–T2)", "Flexors; palmar sensation")])

B.mk("u01-04", "vet-elbow-dysplasia", "radial", "Elbow dysplasia: four conditions",
     "Screened under the BVA/KC Elbow Dysplasia Scheme.",
     "Elbow dysplasia in the centre with four developmental conditions: fragmented medial coronoid process; ununited anconeal process; osteochondrosis of the humeral condyle; joint incongruity.",
     ["FMCP.", "UAP.", "OC.", "Incongruity."],
     terms=["Elbow dysplasia", "fragmented medial coronoid process", "ununited anconeal process", "joint incongruity"],
     count=5, inward=True, centre={"label": "Elbow dysplasia"},
     arms=spread([{"label": "Fragmented coronoid"}, {"label": "Ununited anconeal"}, {"label": "Osteochondrosis", "note": "humeral condyle"}, {"label": "Incongruity"}], 45))

row("u01-04", "vet-cat-forelimb", "How the cat's forelimb differs",
    "Cats pronate and supinate far more freely: suited to climbing and catching prey.",
    "Three differences: a small clavicle in the brachiocephalicus; a supracondylar foramen for the median nerve and brachial artery; freer forearm rotation.",
    ["Clavicle.", "Supracondylar foramen.", "Rotation."],
    ["small clavicle", "supracondylar foramen", "pronates and supinates"],
    [("Small clavicle", "in brachiocephalicus", "a1"), ("Supracondylar foramen", "median nerve, brachial artery", "a3"), ("Free rotation", "pronation, supination", "a4")])

# u01-05
stack("u01-05", "vet-equine-digit", "The equine digit, top to bottom",
      "The navicular bursa cushions the DDFT over the navicular bone.",
      "From proximal to distal: cannon bone (MC III) with splint bones; fetlock joint with proximal sesamoids; proximal phalanx (P1); pastern joint; middle phalanx (P2); coffin joint; distal phalanx (P3) with the navicular bone behind.",
      ["Cannon.", "Fetlock.", "P1.", "P2.", "P3."],
      ["cannon bone", "fetlock", "proximal phalanx", "middle phalanx", "distal phalanx", "navicular bone"],
      [("Cannon bone (MC III)", "splint bones either side"), ("Fetlock joint", "proximal sesamoids behind"), ("P1: long pastern", "pastern joint below"),
       ("P2: short pastern", "coffin joint below"), ("P3: coffin bone", "navicular bone behind")], "proximal → distal")

table("u01-05", "vet-flexor-tendons", "Palmar tendons of the equine limb",
      "Each flexor has an accessory (check) ligament.",
      "Three structures. SDFT: superficial, inserts on P1 and P2; check ligament from the radius. DDFT: deeper, inserts on P3, runs over the navicular bone; check ligament from the palmar carpal ligament. Common digital extensor: dorsal, inserts on P3.",
      ["SDFT.", "DDFT.", "Extensor."],
      ["superficial digital flexor tendon", "deep digital flexor tendon", "accessory ligament", "common digital extensor"],
      [("SDFT", "Inserts P1, P2; check lig. from radius"), ("DDFT", "Inserts P3; over navicular bone"), ("Common digital extensor", "Dorsal; inserts P3")])

stack("u01-05", "vet-hoof-layers", "The hoof wall, outside to inside",
      "About 550–600 laminae suspend the distal phalanx.",
      "From outside in: hoof wall (grows down from the coronary band); epidermal laminae; dermal laminae of the laminar corium (about 550–600, with secondary laminae); distal phalanx.",
      ["Wall.", "Epidermal laminae.", "Dermal laminae.", "P3."],
      ["coronary band", "laminar corium", "550–600", "dermal laminae"],
      [("Hoof wall", "grows down from the coronary band"), ("Epidermal laminae", "interlock with dermal"), ("Dermal laminae", "~550–600, laminar corium"), ("Distal phalanx (P3)", "suspended by the laminae")], "outside → inside")

# u01-06
B.mk("u01-06", "vet-stay-apparatus", "blocks", "How a horse stands asleep",
     "Patellar locking lets the horse rest one hindlimb at a time.",
     "Three mechanisms. Forelimb: biceps and lacertus fibrosus keep shoulder and carpus extended; check ligaments and flexor tendons support the fetlock. Hindlimb reciprocal apparatus: fibularis tertius and SDF link stifle and hock. Patellar locking: the patella hooks over the medial trochlear ridge.",
     ["Forelimb: biceps, lacertus.", "Reciprocal apparatus.", "Patellar locking."],
     terms=["lacertus fibrosus", "reciprocal apparatus", "fibularis (peroneus) tertius", "Locking of the patella"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Forelimb", "note": "biceps + lacertus fibrosus; check ligaments", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Reciprocal apparatus", "note": "fibularis tertius + SDF link stifle and hock", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Patellar locking", "note": "patella hooked: stifle held extended", "col": 2, "row": 0, "colour": "a4"}])

table("u01-06", "vet-hindlimb-nerves", "Hindlimb nerves and what loss looks like",
      "The sciatic leaves the pelvis behind the hip.",
      "Three nerves. Femoral (L4–L6): quadriceps; loss collapses the stifle and abolishes the patellar reflex. Tibial (from sciatic): hock extensors, digital flexors. Common fibular (from sciatic): hock flexors, digital extensors.",
      ["Femoral.", "Tibial.", "Fibular."],
      ["femoral nerve", "sciatic nerve", "tibial", "common fibular"],
      [("Femoral (L4–6)", "Quadriceps: stifle collapses, no patellar reflex"), ("Sciatic (L6–S1)", "Splits into tibial and fibular"), ("Tibial", "Hock extensors, digital flexors"), ("Common fibular", "Hock flexors, digital extensors")])

B.mk("u01-06", "vet-stifle-stability", "radial", "What holds the stifle together",
     "Bones fit poorly; ligaments and menisci provide stability.",
     "The stifle in the centre with four stabilisers: cranial cruciate ligament (stops the tibia sliding forward); caudal cruciate ligament; collateral ligaments; medial and lateral menisci.",
     ["Cranial cruciate.", "Caudal cruciate.", "Collaterals.", "Menisci."],
     terms=["cranial and caudal cruciate ligaments", "menisci", "condylar joint"],
     count=5, inward=True, centre={"label": "Stifle"},
     arms=spread([{"label": "Cranial cruciate", "note": "stops tibial thrust"}, {"label": "Caudal cruciate"}, {"label": "Collaterals"}, {"label": "Menisci"}], 45))

# u01-07
table("u01-07", "vet-claw-lesions", "Claw lesions and where they occur",
      "In the hindlimb the lateral claw carries more load.",
      "Three lesions. Sole ulcer: sole–heel junction, axial side of the lateral hind claw, under the flexor tuberosity. White line disease: abaxial wall near the heel. Digital dermatitis: skin–horn junction between the heel bulbs, plantar; treponemes implicated.",
      ["Sole ulcer.", "White line disease.", "Digital dermatitis."],
      ["Sole ulcer", "White line disease", "Digital dermatitis", "lateral claw", "treponemes"],
      [("Sole ulcer", "Sole–heel junction, lateral hind claw"), ("White line disease", "Abaxial wall near the heel"), ("Digital dermatitis", "Between heel bulbs; treponemes")])

row("u01-07", "vet-bovine-digits", "The bovine foot",
    "The cannon bone is fused metacarpal (metatarsal) III and IV.",
    "Four digits: II and V are small dewclaws behind the fetlock; III (medial) and IV (lateral) bear weight.",
    ["II: dewclaw.", "III: medial.", "IV: lateral.", "V: dewclaw."],
    ["dewclaws", "III", "IV", "cannon bone"],
    [("II", "dewclaw", "muted"), ("III", "medial, weight-bearing", "a1"), ("IV", "lateral, weight-bearing", "a3"), ("V", "dewclaw", "muted")])

# u01-08
table("u01-08", "vet-cord-ends", "Where the spinal cord ends",
      "Lumbosacral needles are more likely to hit CSF in a cat.",
      "Three species. Dog: cord ends about L6, dural sac about L7. Cat: cord ends about L7, dural sac into the sacrum. Horse and ox: cord ends in the sacrum; caudal epidural at sacrococcygeal or first intercoccygeal space.",
      ["Dog: L6.", "Cat: L7.", "Horse, ox: sacrum."],
      ["ends at about L6", "ends at about L7", "ends in the sacrum", "sacrococcygeal"],
      [("Dog", "Cord ~L6; dural sac ~L7"), ("Cat", "Cord ~L7; sac into sacrum"), ("Horse, ox", "Cord in sacrum; epidural behind it")])

stack("u01-08", "vet-meninges", "The meninges, outside to inside",
      "CSF lies in the subarachnoid space.",
      "From outside in: epidural space (fat); dura mater; arachnoid; subarachnoid space with CSF; pia mater on the cord.",
      ["Epidural.", "Dura.", "Arachnoid.", "CSF.", "Pia."],
      ["dura mater", "arachnoid", "pia mater", "epidural space", "subarachnoid space"],
      [("Epidural space", "fat, between bone and dura"), ("Dura mater", "tough"), ("Arachnoid", ""), ("Subarachnoid space", "CSF"), ("Pia mater", "on the cord")], "outside → inside")

B.mk("u01-08", "vet-disc-structure", "blocks", "Intervertebral disc and chondrodystrophic breeds",
     "Dachshunds, French bulldogs and Pekingese are prone to disc extrusion.",
     "Two parts: a gelatinous nucleus pulposus inside a fibrous annulus fibrosus, thinner dorsally towards the cord. In chondrodystrophic breeds the nucleus degenerates early into cartilage-like material and can burst through dorsally.",
     ["Nucleus.", "Annulus, thin dorsally.", "Chondrodystrophic risk."],
     terms=["nucleus pulposus", "annulus fibrosus", "chondrodystrophic"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Nucleus pulposus", "note": "gelatinous centre", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Annulus fibrosus", "note": "thinner dorsally", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Chondrodystrophic", "note": "early degeneration, extrusion", "col": 2, "row": 0, "colour": "bad"}])

# u01-09
table("u01-09", "vet-dental-formulae", "Permanent dental formulae",
      "Each formula is one side: multiply by 2.",
      "Formulae: dog 2 × (I 3/3, C 1/1, P 4/4, M 2/3) = 42; cat 2 × (I 3/3, C 1/1, P 3/2, M 1/1) = 30; horse 36–44; ox and sheep 2 × (I 0/3, C 0/1, P 3/3, M 3/3) = 32 with a dental pad; pig 44; rabbit 28.",
      ["Dog 42.", "Cat 30.", "Horse 36–44.", "Ox 32.", "Pig 44.", "Rabbit 28."],
      ["= 42", "= 30", "36–44", "= 32", "dental pad", "= 28"],
      [("Dog", "I3/3 C1/1 P4/4 M2/3 = 42"), ("Cat", "I3/3 C1/1 P3/2 M1/1 = 30"), ("Horse", "I3/3 C1/1 P3–4/3 M3/3 = 36–44"),
       ("Ox, sheep", "I0/3 C0/1 P3/3 M3/3 = 32"), ("Pig", "I3/3 C1/1 P4/4 M3/3 = 44"), ("Rabbit", "I2/1 C0/0 P3/2 M3/3 = 28")])

B.mk("u01-09", "vet-triadan", "blocks", "The modified Triadan system",
     "Canine is always 04; first molar always 09.",
     "Four quadrants seen facing the animal: 1 upper right, 2 upper left, 3 lower left, 4 lower right (5–8 deciduous). The next two digits count from the midline: incisors 01–03, canine 04, first molar 09. So 108 is the dog's upper right fourth premolar.",
     ["Quadrants 1–4.", "01–03 incisors.", "04 canine.", "09 first molar."],
     terms=["modified Triadan", "1 upper right, 2 upper left, 3 lower left, 4 lower right", "always 04", "the first molar always 09"],
     cols=2, rows=3, cover=True, rowH=80,
     blocks=[{"label": "1: upper right", "col": 0, "row": 0, "colour": "a1"}, {"label": "2: upper left", "col": 1, "row": 0, "colour": "a3"},
             {"label": "4: lower right", "col": 0, "row": 1, "colour": "a5"}, {"label": "3: lower left", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Then from midline: 01–03 incisors · 04 canine · 09 first molar", "col": 0, "row": 2, "cs": 2, "colour": "muted"}])

row("u01-09", "vet-skull-types", "Three skull shapes",
    "Brachycephaly crowds airway and teeth: the basis of BOAS.",
    "Three skull types: dolichocephalic (long, narrow: greyhound); mesaticephalic (medium: Labrador); brachycephalic (short, wide: pug, bulldog, Persian).",
    ["Dolichocephalic.", "Mesaticephalic.", "Brachycephalic."],
    ["Dolichocephalic", "mesaticephalic", "brachycephalic", "BOAS"],
    [("Dolichocephalic", "greyhound", "a1"), ("Mesaticephalic", "Labrador", "a4"), ("Brachycephalic", "pug, bulldog: BOAS", "a2")], rowH=130)

# u01-10
table("u01-10", "vet-cranial-nerves", "The twelve cranial nerves",
      "Cranial nerve nuclei III to XII lie in the brainstem.",
      "Twelve nerves: I olfactory; II optic; III oculomotor (most eye muscles, pupil constriction); IV trochlear (dorsal oblique); V trigeminal (face sensation, chewing); VI abducens (lateral rectus, retractor bulbi); VII facial (expression, blink); VIII vestibulocochlear; IX glossopharyngeal; X vagus (swallowing, viscera); XI accessory; XII hypoglossal (tongue).",
      ["I–IV.", "V–VIII.", "IX–XII."],
      ["Olfactory", "Oculomotor", "Trigeminal", "Facial", "Vagus", "Accessory"],
      [("I, II", "Smell; vision"), ("III, IV, VI", "Eye movement; III constricts pupil"), ("V", "Face sensation; chewing"), ("VII", "Facial expression; blink"),
       ("VIII", "Hearing, balance"), ("IX, X", "Swallowing; vagus to viscera"), ("XI, XII", "Neck muscles; tongue")])

table("u01-10", "vet-cn-reflexes", "Cranial nerve tests: afferent and efferent",
      "The menace response is learned: absent until about 10–12 weeks.",
      "Three tests. Menace response: afferent II, efferent VII, via visual cortex and cerebellum. Pupillary light reflex: afferent II, efferent III. Palpebral reflex: afferent V, efferent VII.",
      ["Menace: II → VII.", "PLR: II → III.", "Palpebral: V → VII."],
      ["Menace response", "Pupillary light reflex", "Palpebral reflex", "10–12 weeks"],
      [("Menace response", "II in → VII out (cortex, cerebellum)"), ("Pupillary light reflex", "II in → III out"), ("Palpebral reflex", "V in → VII out")])

B.mk("u01-10", "vet-horner", "radial", "Horner's syndrome: four signs",
     "The pathway runs brainstem → T1–T3 → vagosympathetic trunk → middle ear → eye.",
     "Loss of sympathetic supply in the centre with four signs: miosis; ptosis; enophthalmos; third eyelid protrusion.",
     ["Miosis.", "Ptosis.", "Enophthalmos.", "Third eyelid."],
     terms=["Horner's syndrome", "miosis, ptosis, enophthalmos and third eyelid protrusion", "vagosympathetic trunk"],
     count=5, inward=False, centre={"label": "Horner's"},
     arms=spread([{"label": "Miosis"}, {"label": "Ptosis"}, {"label": "Enophthalmos"}, {"label": "Third eyelid up"}], 45))

# u01-11
table("u01-11", "vet-valve-areas", "Where to listen: canine valve areas",
      "\"P-A-M, 3-4-5\" on the left.",
      "Left side: pulmonic at the 3rd intercostal space, aortic at the 4th, mitral at the 5th near the costochondral junction. Right side: tricuspid at about the 3rd to 5th, low on the chest.",
      ["Pulmonic 3.", "Aortic 4.", "Mitral 5.", "Tricuspid right."],
      ["pulmonic valve at the 3rd intercostal space", "aortic at the 4th", "mitral at the 5th", "P-A-M, 3-4-5"],
      [("Pulmonic", "Left 3rd ICS"), ("Aortic", "Left 4th ICS"), ("Mitral", "Left 5th ICS, costochondral"), ("Tricuspid", "Right 3rd–5th ICS, low")], colours=("a1", "a2", "a3", "a4"))

B.mk("u01-11", "vet-heart-path", "process", "Blood through the heart",
     "Mitral valve degeneration is the commonest heart disease of older small dogs.",
     "A cycle: right atrium (venae cavae); tricuspid valve; right ventricle; pulmonary valve to the lungs; left atrium (pulmonary veins); mitral valve; left ventricle; aortic valve to the body.",
     ["RA.", "RV.", "Lungs.", "LA.", "LV.", "Body."],
     terms=["right atrium", "right ventricle", "pulmonary valve", "left atrium", "mitral"],
     kind="cycle", end="",
     steps=[{"label": "Right atrium"}, {"label": "Right ventricle", "note": "via tricuspid"}, {"label": "Lungs", "note": "pulmonary valve"}, {"label": "Left atrium"}, {"label": "Left ventricle", "note": "via mitral"}, {"label": "Body", "note": "aortic valve"}])

row("u01-11", "vet-mediastinum", "Mediastinum: fenestrated or complete",
    "So effusion or pneumothorax can be bilateral in dogs and horses.",
    "Two patterns. Dog and horse: caudal mediastinum thin, often fenestrated; fluid or air crosses sides. Ruminants: thicker, more often complete; disease stays one-sided.",
    ["Dog, horse: fenestrated.", "Ruminant: complete."],
    ["fenestrated", "In ruminants the mediastinum is thicker"],
    [("Dog, horse", "thin, fenestrated: bilateral spread", "a2"), ("Ruminants", "thicker, complete: one-sided", "a1")], rowH=130)

# u01-12
B.mk("u01-12", "vet-carnivore-tract", "process", "The carnivore digestive tract",
     "A short tract with no fermentation chamber.",
     "A chain: oesophagus (striated throughout in the dog); stomach (simple, glandular); duodenum, jejunum, ileum; small caecum; colon; rectum; anal sacs at 4 and 8 o'clock.",
     ["Oesophagus.", "Stomach.", "Small intestine.", "Caecum.", "Colon."],
     terms=["Oesophagus", "Stomach", "Small intestine", "caecum", "Anal sacs"],
     kind="chain", end="anal sacs at 4 and 8 o'clock",
     steps=[{"label": "Oesophagus", "note": "dog: all striated"}, {"label": "Stomach", "note": "simple, left"}, {"label": "Small intestine", "note": "short"}, {"label": "Caecum", "note": "small"}, {"label": "Colon, rectum"}])

row("u01-12", "vet-pancreatic-ducts", "Pancreatic ducts: dog versus cat",
    "Shared ducts in the cat link pancreatitis, cholangitis and IBD.",
    "Two patterns. Dog: pancreatic and bile ducts open close together at the major papilla, plus an accessory duct at the minor papilla, often the main one. Cat: the main pancreatic duct usually joins the bile duct before opening.",
    ["Dog: two openings.", "Cat: joins bile duct."],
    ["accessory pancreatic duct", "major duodenal papilla", "the main pancreatic duct usually joins"],
    [("Dog", "major + minor papilla (accessory duct)", "a1"), ("Cat", "pancreatic duct joins bile duct", "a3")], rowH=130)

# u01-13
B.mk("u01-13", "vet-equine-colon", "process", "The equine large colon's double horseshoe",
     "The pelvic flexure narrows: a common impaction site.",
     "A chain: caecum; right ventral colon; sternal flexure; left ventral colon; pelvic flexure; left dorsal colon; diaphragmatic flexure; right dorsal colon; transverse and small colon.",
     ["Caecum.", "RVC.", "LVC.", "Pelvic flexure.", "LDC.", "RDC."],
     terms=["right ventral colon", "sternal flexure", "pelvic flexure", "diaphragmatic flexure", "right dorsal colon"],
     kind="chain", end="transverse and small colon",
     steps=[{"label": "Caecum"}, {"label": "Right ventral"}, {"label": "Left ventral", "note": "via sternal flexure"}, {"label": "Pelvic flexure"}, {"label": "Left dorsal"}, {"label": "Right dorsal", "note": "via diaphragmatic flexure"}])

table("u01-13", "vet-equine-gut-sizes", "The equine gut by the numbers",
      "The horse has no gall bladder: bile flows continuously.",
      "Five figures: stomach about 8–15 litres; small intestine about 20–25 m; caecum about 1 m long, 25–35 litres; large colon 3–4 m, 50–80 litres; small colon about 3 m.",
      ["Stomach 8–15 L.", "SI 20–25 m.", "Caecum 25–35 L.", "Large colon 50–80 L.", "Small colon 3 m."],
      ["8–15 litres", "20–25 m", "25–35 litres", "50–80 litres", "no gall bladder"],
      [("Stomach", "8–15 L (small!)"), ("Small intestine", "20–25 m"), ("Caecum", "~1 m, 25–35 L"), ("Large colon", "3–4 m, 50–80 L"), ("Small colon", "~3 m: faecal balls")])

# u01-14
table("u01-14", "vet-rumen-compartments", "The four ruminant compartments",
      "Rumen, reticulum and omasum are non-glandular forestomachs.",
      "Four compartments. Rumen: largest (over 100 L), left side, papillae absorb VFAs. Reticulum: honeycomb, against the diaphragm near the heart. Omasum: leaf-like laminae, absorbs water. Abomasum: glandular true stomach, acid and pepsin.",
      ["Rumen.", "Reticulum.", "Omasum.", "Abomasum."],
      ["Rumen", "Reticulum", "Omasum", "Abomasum", "forestomachs"],
      [("Rumen", "> 100 L, left side; papillae"), ("Reticulum", "Honeycomb; near the heart"), ("Omasum", "Leaves: water, minerals"), ("Abomasum", "True stomach: acid, pepsin")])

B.mk("u01-14", "vet-reticular-groove", "process", "The calf's reticular groove",
     "At birth the abomasum is the largest compartment.",
     "A chain: the calf suckles; the reticular (oesophageal) groove closes into a tube; milk bypasses the rumen; milk goes straight to the omasum and abomasum.",
     ["Suckle.", "Groove closes.", "Bypass rumen.", "Abomasum."],
     terms=["reticular (oesophageal) groove", "bypassing the rumen", "abomasum is the largest"],
     kind="chain", end="milk digested in the abomasum",
     steps=[{"label": "Calf suckles"}, {"label": "Groove closes"}, {"label": "Bypasses rumen"}])

B.mk("u01-14", "vet-lda", "process", "Left displaced abomasum",
     "Usually high-yielding dairy cows in the weeks after calving.",
     "A chain: after calving; abomasum fills with gas; moves up the left side between rumen and body wall; a ping on percussing the left flank while listening.",
     ["After calving.", "Gas.", "Moves left.", "Ping."],
     terms=["left displacement of the abomasum", "after calving", "Percussing the left flank"],
     kind="chain", end="\"ping\" on the left flank",
     steps=[{"label": "Post-calving cow"}, {"label": "Gassy abomasum"}, {"label": "Rises on the left", "note": "rumen and wall"}])

# u01-15
table("u01-15", "vet-kidney-species", "Kidneys across species",
      "The cat's kidneys are mobile and easy to palpate.",
      "Four types. Dog, cat, sheep: smooth, unilobar, renal crest. Horse: right heart-shaped, left bean-shaped. Ox: lobulated (about 20 lobes), no renal pelvis. Pig: smooth outside, multipyramidal inside like a human's.",
      ["Dog, cat: smooth.", "Horse: heart-shaped right.", "Ox: lobulated.", "Pig: multipyramidal."],
      ["renal crest", "heart-shaped", "about 20 lobes", "multipyramidal"],
      [("Dog, cat, sheep", "Smooth, bean, renal crest"), ("Horse", "Right heart-shaped, left bean"), ("Ox", "~20 lobes, no pelvis"), ("Pig", "Smooth; multipyramidal inside")])

table("u01-15", "vet-urethral-obstruction", "Where urethral stones lodge",
      "Narrow male urethras obstruct: often an emergency.",
      "Four species. Male cat: narrow penile urethra (plugs, stones). Male dog: just caudal to the os penis. Steer and bull: distal bend of the sigmoid flexure. Ram, wether, goat: the urethral process.",
      ["Cat: penile urethra.", "Dog: behind os penis.", "Steer: sigmoid flexure.", "Ram: urethral process."],
      ["Male cat", "os penis", "sigmoid flexure", "urethral process"],
      [("Tomcat", "Narrow penile urethra"), ("Male dog", "Just behind the os penis"), ("Steer, bull", "Distal sigmoid flexure"), ("Ram, wether, goat", "Urethral process")])

# u01-16
table("u01-16", "vet-uterus-species", "Uterus shapes across species",
      "All domestic species have a bicornuate uterus; proportions differ.",
      "Four types. Bitch and queen: long narrow horns, short body. Mare: large body, short horns (T-shaped), soft cervix. Cow and ewe: curled horns, caruncles, ringed cervix. Sow: very long coiled horns.",
      ["Bitch: long horns.", "Mare: T-shaped.", "Cow: caruncles.", "Sow: coiled."],
      ["bicornuate", "T-shaped", "caruncles", "coiled horns"],
      [("Bitch, queen", "Long horns, short body"), ("Mare", "T-shaped; soft cervix"), ("Cow, ewe", "Curled horns; caruncles; ringed cervix"), ("Sow", "Horns over 1 m, coiled")])

table("u01-16", "vet-accessory-glands", "Male accessory glands and penis types",
      "The dog's bulbus glandis causes the copulatory tie.",
      "Accessory glands: dog prostate only; cat prostate and bulbourethral; stallion, bull, ram, boar all three. Penis: musculocavernous (stallion, dog, cat) or fibroelastic with sigmoid flexure (bull, ram, boar).",
      ["Dog: prostate only.", "Cat: + bulbourethral.", "Large animals: all three.", "Penis types."],
      ["prostate", "bulbourethral", "musculocavernous", "fibroelastic", "bulbus glandis"],
      [("Dog", "Prostate only"), ("Cat", "Prostate + bulbourethral"), ("Stallion, bull, ram, boar", "Vesicular + prostate + bulbourethral"),
       ("Musculocavernous", "Stallion, dog, cat"), ("Fibroelastic", "Bull, ram, boar: sigmoid flexure")])

# u01-17
B.mk("u01-17", "vet-avian-gut", "process", "The avian digestive tract",
     "No teeth: the gizzard grinds, often with grit.",
     "A chain: beak; oesophagus; crop (storage); proventriculus (glandular: acid, pepsin); ventriculus (gizzard: grinding); intestine; paired caeca; cloaca.",
     ["Beak.", "Crop.", "Proventriculus.", "Gizzard.", "Caeca.", "Cloaca."],
     terms=["crop", "proventriculus", "ventriculus", "caeca", "cloaca"],
     kind="chain", end="cloaca",
     steps=[{"label": "Beak"}, {"label": "Crop", "note": "storage"}, {"label": "Proventriculus", "note": "acid, pepsin"}, {"label": "Gizzard", "note": "grinds"}, {"label": "Intestine, caeca"}])

table("u01-17", "vet-oviduct", "The hen's oviduct",
      "An egg takes about 24–26 hours; the shell about 20.",
      "Five parts: infundibulum (fertilisation); magnum (albumen); isthmus (shell membranes); shell gland (shell, about 20 hours); vagina.",
      ["Infundibulum.", "Magnum.", "Isthmus.", "Shell gland.", "Vagina."],
      ["infundibulum", "magnum", "isthmus", "shell gland", "about 20 hours"],
      [("Infundibulum", "Fertilisation"), ("Magnum", "Albumen"), ("Isthmus", "Shell membranes"), ("Shell gland", "Shell: ~20 hours"), ("Vagina", "Lays the egg")])

B.mk("u01-17", "vet-avian-skeleton", "radial", "Avian skeletal adaptations",
     "A fracture of a pneumatic bone can connect the airways to the outside.",
     "Bird skeleton in the centre with five adaptations: pneumatic bones; fused notarium and synsacrum; pygostyle; keel for flight muscles; medullary bone for eggshell calcium.",
     ["Pneumatic.", "Fused.", "Pygostyle.", "Keel.", "Medullary bone."],
     terms=["pneumatic", "notarium", "synsacrum", "pygostyle", "keel", "medullary bone"],
     count=6, inward=False, centre={"label": "Bird skeleton"},
     arms=spread([{"label": "Pneumatic bones"}, {"label": "Notarium, synsacrum"}, {"label": "Pygostyle"}, {"label": "Keel", "note": "flight muscles"}, {"label": "Medullary bone", "note": "eggshell Ca"}]))

# u01-18
stack("u01-18", "vet-skin-layers", "Layers of the skin",
      "Skin is thickest over the back.",
      "From outside in: epidermis (keratinised stratified squamous); dermis (vessels, nerves, follicles, glands); hypodermis (fat, loose connective tissue).",
      ["Epidermis.", "Dermis.", "Hypodermis."],
      ["epidermis", "dermis", "hypodermis"],
      [("Epidermis", "keratinised stratified squamous"), ("Dermis", "vessels, nerves, follicles, glands"), ("Hypodermis", "fat, loose connective tissue")], "outside → inside")

table("u01-18", "vet-mammary-species", "Mammary glands across species",
      "Cranial glands drain to axillary nodes, caudal to superficial inguinal.",
      "Five species. Cow: four quarters in one udder, suspensory ligaments. Mare: two glands, each teat two or three duct systems. Ewe and goat: two glands. Sow: 12–14 in two rows. Bitch: usually five pairs; queen: four pairs.",
      ["Cow 4.", "Mare 2.", "Ewe 2.", "Sow 12–14.", "Bitch 10, queen 8."],
      ["four quarters", "two glands", "12–14 glands", "five pairs", "four pairs"],
      [("Cow", "4 quarters, one udder"), ("Mare", "2 glands; 2–3 ducts per teat"), ("Ewe, goat", "2 glands"), ("Sow", "12–14 in two rows"), ("Bitch / queen", "5 pairs / 4 pairs")])

B.mk("u01-18", "vet-teat-path", "process", "From alveolus to teat",
     "The keratin-lined teat canal is the main barrier to bacteria.",
     "A chain: secretory alveoli; ducts; gland cistern; teat cistern; teat canal (streak canal) closed by a sphincter.",
     ["Alveoli.", "Ducts.", "Gland cistern.", "Teat cistern.", "Teat canal."],
     terms=["alveoli", "gland cistern", "teat cistern", "teat canal"],
     kind="chain", end="teat canal: keratin barrier",
     steps=[{"label": "Alveoli"}, {"label": "Ducts"}, {"label": "Gland cistern"}, {"label": "Teat cistern"}])

B.save()
