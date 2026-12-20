"""Veterinary 10, equine medicine and surgery."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("veterinary", "u10")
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


# u10-01 Colic
table("u10-01", "vet-colic-kinds", "Kinds of colic",
      "Colic is a sign, not a diagnosis: it means abdominal pain.",
      "Four rows. Spasmodic and gas colic: common, usually medical. Impaction, often of the pelvic flexure: reduced water, poor teeth, sudden stabling. Displacement of the large colon: medical or surgical. Strangulating lesions such as a pedunculated lipoma or epiploic foramen entrapment: fatal without surgery.",
      ["Spasmodic, gas: medical.", "Impaction.", "Displacement.", "Strangulating: surgery."],
      ["Spasmodic colic", "Impactions", "pelvic flexure", "Displacements", "Strangulating lesions"],
      [("Spasmodic or gas", "Common; usually medical"), ("Impaction", "Pelvic flexure; water, teeth, stabling"),
       ("Displacement", "Large colon; medical or surgical"), ("Strangulating", "Lipoma, entrapment: surgery")],
      colours=("good", "a3", "a4", "bad"))

radial("u10-01", "vet-colic-exam", "Assessing a colic case",
       "A persistently high heart rate suggests a severe problem.",
       "A centre, colic assessment, with six arms: heart rate; mucous membranes and capillary refill (endotoxaemia); gut sounds, temperature and faeces; rectal examination; nasogastric intubation for reflux; ultrasound and abdominocentesis.",
       ["Heart rate.", "Membranes.", "Gut sounds.", "Rectal.", "Nasogastric tube.", "Ultrasound, belly tap."],
       ["Heart rate", "endotoxaemia", "Rectal examination", "nasogastric intubation", "abdominocentesis"],
       "Colic assessment", [("Heart rate", "key indicator"), ("Membranes, CRT", "endotoxaemia"), ("Gut sounds", "temp, faeces"),
                            ("Rectal exam", "distended gut"), ("Nasogastric tube", "reflux"), ("Ultrasound", "abdominocentesis")], offset=0)

B.mk("u10-01", "vet-colic-refer", "decision-tree", "Medical or refer?",
     "Delay reduces survival: refer critical cases early.",
     "Is pain controlled by pain relief? If no, refer to a surgical hospital. Is the heart rate settling, with good membrane colour and no nasogastric reflux? If no, refer. If yes to both, continue medical treatment with close monitoring.",
     ["Uncontrolled pain: refer.", "High heart rate, poor membranes or reflux: refer.", "Else medical, monitor."],
     terms=["early referral", "nasogastric reflux", "pain relief"],
     start="a", nodes={"a": {"q": "Pain controlled by pain relief?", "yes": "b", "no": "x1"},
                       "x1": {"outcome": "Refer to surgical hospital", "tone": "bad"},
                       "b": {"q": "Heart rate settling, good membranes, no reflux?", "yes": "ok", "no": "x2"},
                       "x2": {"outcome": "Refer to surgical hospital", "tone": "bad"},
                       "ok": {"outcome": "Medical treatment, monitor closely", "tone": "good"}})

chain("u10-01", "vet-colic-owner", "Colic: what the owner does",
      "The REACT campaign teaches owners to recognise early colic signs.",
      "A chain: recognise signs such as pawing, rolling, flank watching and sweating; call a vet immediately; keep people safe; remove feed and walk gently only if safe; give no medicine without veterinary advice.",
      ["Recognise.", "Call vet.", "Stay safe.", "Remove feed."],
      ["REACT", "call a vet immediately", "Remove feed"],
      [("Recognise signs", "pawing, rolling, sweating"), ("Call a vet now", None), ("Keep people safe", None)],
      "Remove feed; no medicines unadvised")

# u10-02 Respiratory
table("u10-02", "vet-equine-asthma", "Two forms of equine asthma",
      "Environmental management is the most important treatment.",
      "Two columns. Mild to moderate (formerly IAD): any age, poor performance, occasional cough, tracheal mucus. Severe (formerly RAO, heaves): older horses, laboured breathing at rest, heave line.",
      ["Mild–moderate.", "Severe: heaves."],
      ["Mild to moderate asthma", "Severe asthma", "heaves", "heave line"],
      [("Mild to moderate", "Severe (heaves)"), ("Any age", "Older horses"), ("Poor performance, cough", "Laboured breathing at rest"),
       ("Mucus in trachea", "Heave line")])

radial("u10-02", "vet-asthma-environment", "Cleaning the air for an asthmatic horse",
       "Dust, moulds and endotoxins mostly come from hay and straw.",
       "A centre, less dust, with four arms: turnout; soaked or steamed hay, or haylage; dust-free bedding; good ventilation.",
       ["Turnout.", "Soaked or steamed hay.", "Dust-free bedding.", "Ventilation."],
       ["environmental management", "turnout", "steamed hay", "dust-free bedding", "ventilation"],
       "Less inhaled dust", [("Turnout", None), ("Soaked or steamed hay", "or haylage"), ("Dust-free bedding", None), ("Good ventilation", None)])

table("u10-02", "vet-equine-infections", "Infectious respiratory disease",
      "Isolate and monitor new arrivals, following the HBLB Codes of Practice.",
      "Three rows. Equine influenza: fever, harsh cough, rapid spread; vaccinate. EHV-1 and 4: fever, nasal discharge; EHV-1 abortion and neurological disease. Strangles: fever, nasal discharge, lymph node abscesses; carriers in guttural pouches.",
      ["Influenza.", "EHV.", "Strangles."],
      ["Equine influenza", "Equine herpesvirus", "Strangles", "guttural pouches"],
      [("Equine influenza", "Harsh cough, rapid spread"), ("EHV-1 and 4", "EHV-1: abortion, neuro"), ("Strangles", "Abscesses; guttural pouch carriers")])

table("u10-02", "vet-upper-airway", "Upper airway noises at exercise",
      "Overground endoscopy during exercise diagnoses dynamic disorders.",
      "Two rows. Recurrent laryngeal neuropathy (roaring): left side of larynx paralysed, noise at exercise; laryngoplasty. Dorsal displacement of the soft palate: gurgling and sudden loss of performance.",
      ["Roaring.", "DDSP."],
      ["Recurrent laryngeal neuropathy", "Dorsal displacement of the soft palate", "Overground endoscopy", "laryngoplasty"],
      [("Roaring", "Left larynx paralysed; laryngoplasty"), ("Soft palate displaced", "Gurgling; sudden loss of performance")])

# u10-03 Notifiable disease
chain("u10-03", "vet-notifiable", "Suspect a notifiable disease",
      "Several are absent from the UK, so cases are most likely in imported horses.",
      "A chain: suspicion, even if unsure; report to APHA straight away; isolate and stop movements; APHA investigates and tests.",
      ["Suspect.", "Report to APHA.", "Isolate.", "APHA investigates."],
      ["notifiable disease", "Animal and Plant Health Agency", "as soon as it is suspected"],
      [("Suspect it", "even if unsure"), ("Report to APHA", "straight away"), ("Isolate", "stop movements")],
      "APHA investigates")

table("u10-03", "vet-notifiable-equine", "Examples of notifiable equine diseases",
      "Strangles and EHV-1 neurological disease are not notifiable, but codes of practice apply.",
      "Four rows: equine infectious anaemia, lifelong virus spread by biting flies and needles, Coggins test; contagious equine metritis, venereal, Taylorella equigenitalis, swab breeding animals; equine viral arteritis in certain cases; glanders, African horse sickness, West Nile virus, rabies and others.",
      ["EIA: Coggins.", "CEM: swabs.", "EVA.", "Others."],
      ["equine infectious anaemia", "Coggins", "contagious equine metritis", "Taylorella equigenitalis", "equine viral arteritis"],
      [("EIA", "Biting flies, needles; Coggins test"), ("CEM", "Venereal; swab breeding animals"), ("EVA", "In certain cases"),
       ("Glanders, AHS, WNV", "Rabies, anthrax, dourine")])

B.mk("u10-03", "vet-traffic-light", "blocks", "The traffic-light system on a yard",
     "Take rectal temperatures twice daily during outbreaks to find early cases.",
     "Three groups. Red: infected horses. Amber: in contact. Green: not exposed. Each group has separate equipment, buckets and staff.",
     ["Red: infected.", "Amber: in contact.", "Green: not exposed."],
     terms=["traffic-light system", "infected", "in contact", "not exposed"],
     cols=3, rows=1, cover=True, rowH=100, narrowGrid=True,
     blocks=[{"label": "Red", "note": "infected", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Amber", "note": "in contact", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Green", "note": "not exposed", "col": 2, "row": 0, "colour": "good"}])

# u10-04 Laminitis
row("u10-04", "vet-laminitis-types", "Three types of laminitis",
    "Endocrinopathic laminitis causes most cases seen in UK practice.",
    "Three boxes: endocrinopathic (insulin dysregulation from EMS or PPID), the commonest; sepsis-associated (after colitis or retained placenta); supporting limb (opposite an injured leg).",
    ["Endocrinopathic.", "Sepsis-associated.", "Supporting limb."],
    ["Endocrinopathic laminitis", "Sepsis-associated laminitis", "Supporting limb laminitis"],
    [("Endocrinopathic", "insulin: EMS, PPID", "a1"), ("Sepsis-associated", "colitis, retained placenta", "a3"),
     ("Supporting limb", "opposite injured leg", "a4")])

chain("u10-04", "vet-laminitis-path", "How laminitis damages the foot",
      "High blood insulin appears to damage the laminae directly.",
      "A chain: high insulin or systemic illness; the laminae fail; they no longer hold the pedal bone to the hoof wall; the pedal bone rotates or sinks.",
      ["Insulin.", "Laminae fail.", "Bone loose.", "Rotates or sinks."],
      ["laminae", "pedal bone", "rotates", "sinks"],
      [("High insulin", "or severe illness"), ("Laminae fail", None), ("Pedal bone loose", "from hoof wall")],
      "Rotates or sinks", endColour="bad")

table("u10-04", "vet-laminitis-signs", "Recognising and handling laminitis",
      "Laminitis is a welfare emergency: call a vet straight away.",
      "Two columns. Signs: lameness often in both forelimbs, leaning-back stance, reluctance to walk or turn, increased digital pulses, hot feet. Immediate care: off grass, confined on deep soft bedding, feet supported, radiographs to guide farriery.",
      ["Signs.", "Immediate care."],
      ["leaning-back stance", "digital pulses", "welfare emergency", "soft bedding"],
      [("Signs", "Immediate care"), ("Leaning-back stance", "Call a vet now"), ("Strong digital pulses", "Off grass; deep soft bed"),
       ("Hot feet, won't turn", "Support feet; radiographs")])

radial("u10-04", "vet-ems", "Equine metabolic syndrome",
       "Insulin dysregulation is tested with the oral sugar test or fasting insulin.",
       "A centre, EMS, with three arms: insulin dysregulation; obesity or regional adiposity such as a cresty neck; laminitis risk. Management: weight loss, exercise when sound, restricted grazing, low-sugar low-starch diet.",
       ["Insulin dysregulation.", "Obesity, cresty neck.", "Laminitis risk."],
       ["Equine metabolic syndrome", "insulin dysregulation", "regional adiposity", "oral sugar test"],
       "EMS", [("Insulin dysregulation", "oral sugar test"), ("Obesity", "cresty neck"), ("Laminitis risk", None)], offset=0)

# u10-05 PPID
chain("u10-05", "vet-ppid", "What goes wrong in PPID",
      "Usually horses over 15 years old.",
      "A chain: dopaminergic neurons in the hypothalamus degenerate; less dopamine inhibition of the pars intermedia; the pars intermedia enlarges; too much ACTH and other hormones; long coat, muscle loss, laminitis and infections.",
      ["Neurons degenerate.", "Inhibition lost.", "Pars intermedia enlarges.", "Excess ACTH."],
      ["dopaminergic neurons", "pars intermedia", "adrenocorticotropic hormone"],
      [("Dopamine neurons degenerate", None), ("Less inhibition", None), ("Pars intermedia enlarges", None), ("Excess ACTH", None)],
      "Long coat, laminitis, infections", endColour="bad")

radial("u10-05", "vet-ppid-signs", "Signs of PPID",
       "Early signs are subtle: delayed coat shedding and reduced performance.",
       "A centre, PPID, with five arms: hypertrichosis (long curly coat); topline muscle loss and pot belly; laminitis; increased thirst and urination, abnormal sweating; recurrent infections.",
       ["Long coat.", "Muscle loss.", "Laminitis.", "Thirst, sweating.", "Infections."],
       ["Hypertrichosis", "Muscle loss", "Laminitis", "Recurrent infections"],
       "PPID", [("Hypertrichosis", "long curly coat"), ("Muscle loss", "topline, pot belly"), ("Laminitis", None),
                ("Thirst, sweating", None), ("Infections", "abscesses, skin, teeth")], offset=0)

table("u10-05", "vet-ppid-tests", "Diagnosing and managing PPID",
      "ACTH rises naturally in autumn, so seasonal reference ranges are used.",
      "Four rows: basal ACTH with seasonal reference ranges; TRH stimulation test for early cases; insulin testing for laminitis risk; dopamine agonist prescribed by the vet controls but does not cure, with periodic retesting.",
      ["Basal ACTH.", "TRH test.", "Insulin.", "Dopamine agonist."],
      ["basal ACTH", "seasonal reference ranges", "TRH stimulation test", "dopamine agonist"],
      [("Basal ACTH", "Seasonal reference ranges"), ("TRH stimulation", "Detects early cases"), ("Insulin", "Laminitis risk"),
       ("Dopamine agonist", "Controls, not cures; retest")])
# u10-06 Skin
table("u10-06", "vet-equine-skin-env", "Itch, mud and rain",
      "Keeping skin dry and clean is key to mud fever and rain scald.",
      "Three rows. Sweet itch: allergy to Culicoides midge saliva, itchy mane, tail and belly; avoid midges. Mud fever (pastern dermatitis): scabby lower legs in wet, muddy conditions, many causes. Rain scald: Dermatophilus congolensis, crusts with hair tufts along the back.",
      ["Sweet itch.", "Mud fever.", "Rain scald."],
      ["sweet itch", "Culicoides", "mud fever", "Rain scald", "Dermatophilus congolensis"],
      [("Sweet itch", "Culicoides midges; mane, tail"), ("Mud fever", "Lower legs; wet, mud"), ("Rain scald", "Dermatophilus; crusts on back")])

row("u10-06", "vet-midge-avoid", "Keeping midges off a sweet itch horse",
    "Sweet itch is managed mainly by avoiding midges.",
    "Four boxes: fly rugs; stabling at dawn and dusk; fans; repellents.",
    ["Fly rugs.", "Stable at dawn and dusk.", "Fans.", "Repellents."],
    ["fly rugs", "stabling at dawn and dusk", "fans", "repellents"],
    [("Fly rugs", None, "a1"), ("Stable", "dawn and dusk", "a3"), ("Fans", None, "a4"), ("Repellents", None, "a5")], rowH=90)

table("u10-06", "vet-equine-skin-parasites", "Infections and parasites of horse skin",
      "Ringworm spreads on tack and is zoonotic.",
      "Four rows: ringworm (Trichophyton equinum), circular hair loss; lice (Bovicola equi), itch and scurf in winter; chorioptic mange, leg stamping, itchy feathers; photosensitisation of white skin from plants or liver disease such as ragwort poisoning.",
      ["Ringworm.", "Lice.", "Chorioptes.", "Photosensitisation."],
      ["Ringworm", "Lice", "Chorioptic mange", "Photosensitisation", "ragwort"],
      [("Ringworm", "Circles of hair loss; zoonotic"), ("Lice", "Winter itch, scurf"), ("Chorioptic mange", "Leg stamping, feathers"),
       ("Photosensitisation", "White skin; plants, liver")])

table("u10-06", "vet-sarcoids", "Sarcoids",
      "Interference such as partial removal can make sarcoids worse.",
      "Three rows. Cause: linked to bovine papillomavirus. Types: occult, verrucose, nodular, fibroblastic, mixed. Behaviour: face, groin and girth; rarely spread internally but locally aggressive and recur. Treatment by a vet: laser, topical, radiotherapy.",
      ["Papillomavirus.", "Five types.", "Locally aggressive."],
      ["Sarcoids", "bovine papillomavirus", "fibroblastic", "locally aggressive"],
      [("Cause", "Bovine papillomavirus"), ("Types", "Occult, verrucose, nodular, fibroblastic"), ("Behaviour", "Locally aggressive; recur"),
       ("Treatment", "Laser, topical, radiotherapy")])

# u10-07 Lameness
chain("u10-07", "vet-lameness-exam", "The lameness examination",
      "Findings guide diagnostic analgesia and imaging.",
      "A chain: history; observe at rest for conformation and swellings; palpate limbs and hoof testers; trot in hand on a firm level surface; lunge both ways on hard and soft ground; flexion tests.",
      ["History.", "Observe.", "Palpate.", "Trot up.", "Lunge.", "Flexion tests."],
      ["history", "conformation", "hoof testers", "lunged", "Flexion tests"],
      [("History", None), ("Observe at rest", "conformation"), ("Palpate", "hoof testers"), ("Trot in hand", "firm, level"), ("Lunge", "both ways, hard, soft")],
      "Flexion tests, then blocks")

table("u10-07", "vet-lame-limb", "Which leg is lame?",
      "Lameness from foot pain often worsens on hard ground and circles.",
      "Two rows. Forelimb: the head rises when the lame leg lands and drops when the sound leg lands, down on sound. Hind limb: the pelvis on the lame side rises more (hip hike) or moves more.",
      ["Forelimb: down on sound.", "Hind limb: hip hike."],
      ["forelimb lameness", "down on sound", "hind limb lameness", "hip hike"],
      [("Forelimb", "Head drops as sound leg lands"), ("Hind limb", "Lame-side hip hikes higher")])

stack("u10-07", "vet-aaep", "The AAEP lameness scale",
      "Recording the grade lets responses to blocks be measured.",
      "Six grades from 0, sound, to 5, non-weight-bearing. 1: difficult to see, inconsistent. 2: hard to see at walk or straight trot but consistent in some circumstances. 3: consistently visible at the trot. 4: obvious at the walk. 5: minimal or no weight bearing.",
      ["0 sound.", "1 inconsistent.", "3 visible at trot.", "5 non-weight-bearing."],
      ["AAEP scale", "non-weight-bearing", "consistently visible at the trot"],
      [("5", "non-weight-bearing: urgent"), ("4", "obvious at the walk"), ("3", "consistently visible at trot"),
       ("2", "consistent only in some conditions"), ("1", "difficult to see, inconsistent"), ("0", "sound")],
      "higher grade = more lame")

# u10-08 Diagnostic analgesia
chain("u10-08", "vet-block-sequence", "Nerve blocks: distal to proximal",
      "Each block narrows the region; the horse is trotted again after a set time.",
      "A chain from the foot up: palmar digital nerve block (back of the foot); abaxial sesamoid block (whole foot and pastern); higher blocks up the limb; lameness that improves localises pain to the region blocked.",
      ["Palmar digital.", "Abaxial sesamoid.", "Higher blocks.", "Localise."],
      ["distal to proximal", "palmar digital nerve block", "abaxial sesamoid block"],
      [("Palmar digital block", "back of foot"), ("Abaxial sesamoid", "whole foot, pastern"), ("Higher blocks", "up the limb")],
      "Improvement localises pain")

table("u10-08", "vet-block-types", "Two kinds of block",
      "Aseptic preparation is essential, especially for joints, to avoid synovial sepsis.",
      "Two rows. Perineural: local anaesthetic around nerves at specific sites. Intrasynovial: into a joint, tendon sheath or bursa, such as the distal interphalangeal joint or navicular bursa.",
      ["Perineural.", "Intrasynovial."],
      ["Perineural analgesia", "Intrasynovial analgesia", "navicular bursa", "synovial sepsis"],
      [("Perineural", "Around nerves at set sites"), ("Intrasynovial", "Into joint, sheath or bursa")])

table("u10-08", "vet-block-results", "Reading a block",
      "Results guide imaging: radiography, ultrasound, MRI or scintigraphy.",
      "Four rows: complete improvement localises pain to the region; partial improvement suggests several sources or an incomplete block; diffusion upward can mislead; no improvement can mean mechanical lameness.",
      ["Complete.", "Partial.", "Diffusion.", "None."],
      ["Complete improvement", "Partial improvement", "diffuse", "mechanical lameness"],
      [("Complete", "Pain is in the blocked region"), ("Partial", "Several sources or incomplete"), ("Diffusion upward", "Can mislead"),
       ("No change", "Maybe mechanical")])

# u10-09 Causes of lameness
chain("u10-09", "vet-foot-abscess", "A subsolar abscess",
      "Commonest cause of sudden, severe lameness; check tetanus vaccination.",
      "A chain: bacteria enter via a crack or the white line; pus builds under the sole; severe lameness and strong digital pulse; the vet or farrier opens a drainage hole and poultices.",
      ["Entry.", "Pus.", "Severe lameness.", "Drain, poultice."],
      ["subsolar abscess", "white line", "digital pulse", "poulticing", "tetanus"],
      [("Bacteria enter", "crack, white line"), ("Pus under sole", None), ("Severe lameness", "strong digital pulse")],
      "Drain, poultice, check tetanus")

table("u10-09", "vet-soft-tissue-lameness", "Joints, tendons and ligaments",
      "Re-injury is common if horses return to work too soon.",
      "Four rows: bone spavin, osteoarthritis of distal tarsal joints, hind stiffness; SDFT injury, racehorses and eventers, swelling behind the cannon; suspensory desmitis, dressage horses; palmar foot pain including navicular syndrome, best imaged by MRI.",
      ["Spavin.", "SDFT.", "Suspensory.", "Palmar foot pain."],
      ["bone spavin", "Superficial digital flexor tendon", "Suspensory ligament desmitis", "navicular syndrome"],
      [("Bone spavin", "Hock OA; hind stiffness"), ("SDFT injury", "Racehorses, eventers"), ("Suspensory desmitis", "Dressage horses"),
       ("Palmar foot pain", "Navicular; MRI best")])

row("u10-09", "vet-dod", "Developmental orthopaedic disease",
    "Many OCD lesions are treated by arthroscopic removal.",
    "Three boxes: osteochondrosis, abnormal cartilage development causing fragments in stifle, hock and fetlock; causes include genetics, rapid growth, diet and exercise; angular limb deformities in foals, often corrected if treated early.",
    ["OCD.", "Causes.", "Angular deformities."],
    ["Osteochondrosis", "rapid growth", "Angular limb deformities"],
    [("Osteochondrosis", "stifle, hock, fetlock", "a1"), ("Causes", "genes, growth, diet", "a3"), ("Angular deformity", "treat early", "a4")])

# u10-10 Wounds
B.mk("u10-10", "vet-wound-synovial", "decision-tree", "Could this wound involve a synovial structure?",
     "Small puncture wounds can look harmless but enter a joint.",
     "Is the wound near a joint, tendon sheath or bursa? If yes, call a vet promptly: synoviocentesis may be needed. If no, is it fresh and clean? If yes, primary closure may be possible. If no, it heals by second intention.",
     ["Near synovial structure: vet promptly.", "Fresh, clean: suture.", "Contaminated: second intention."],
     terms=["synovial structures", "primary closure", "second intention"],
     start="a", nodes={"a": {"q": "Away from joints and tendon sheaths?", "yes": "b", "no": "x1"},
                       "x1": {"outcome": "Vet promptly: check for sepsis", "tone": "bad"},
                       "b": {"q": "Fresh and clean?", "yes": "ok", "no": "x2"},
                       "x2": {"outcome": "Heal by second intention", "tone": "a4"},
                       "ok": {"outcome": "Primary closure possible", "tone": "good"}})

chain("u10-10", "vet-synovial-sepsis", "Confirming and treating synovial sepsis",
      "Early treatment greatly improves the chance of return to work.",
      "A chain: severe lameness worsening over hours; synoviocentesis for total nucleated cell count and total protein; distant injection of sterile fluid leaking from the wound shows communication; urgent lavage with antimicrobials.",
      ["Worsening lameness.", "Synoviocentesis.", "Leak test.", "Lavage."],
      ["Synovial sepsis", "synoviocentesis", "total nucleated cell count", "lavage"],
      [("Lameness worsens", "over hours"), ("Synoviocentesis", "cell count, protein"), ("Leak test", "fluid exits wound")],
      "Urgent lavage, antimicrobials")

row("u10-10", "vet-wound-firstaid", "Wound first aid",
    "Check tetanus vaccination status for every wound.",
    "Four boxes: control bleeding with firm pressure and a clean dressing; leave deeply embedded objects for the vet; clean superficial dirt with clean water; keep the horse still and call the vet.",
    ["Pressure.", "Leave embedded objects.", "Clean water.", "Keep still."],
    ["firm pressure", "deeply embedded objects", "clean water", "tetanus"],
    [("Firm pressure", "clean dressing", "a1"), ("Leave embedded objects", None, "bad"), ("Rinse dirt", "clean water", "a3"),
     ("Keep still", "call the vet", "a4")])

# u10-11 Castration
table("u10-11", "vet-castration-tech", "Castration techniques",
      "Castration is an act of veterinary surgery done by a vet under anaesthesia.",
      "Three rows: open, the vaginal tunic is opened; closed, the tunic is left intact and ligated, reducing herniation risk; semi-closed combines both. An emasculator crushes and cuts the cord.",
      ["Open.", "Closed.", "Semi-closed."],
      ["open", "closed", "semi-closed", "emasculator", "vaginal tunic"],
      [("Open", "Tunic opened"), ("Closed", "Tunic intact, ligated"), ("Semi-closed", "Combines both")])

table("u10-11", "vet-castration-comp", "Castration complications",
      "Eventration is an emergency: keep the horse still and call the vet at once.",
      "Four rows: haemorrhage, a steady stream needs the vet now; eventration, intestine through the wound, emergency; swelling, common, reduced by exercise; infection including scirrhous cord.",
      ["Haemorrhage.", "Eventration.", "Swelling.", "Infection."],
      ["Haemorrhage", "Eventration", "Swelling", "scirrhous cord"],
      [("Steady bleeding", "Vet immediately"), ("Eventration", "Emergency: keep still"), ("Swelling", "Common; exercise helps"),
       ("Infection", "Scirrhous cord")], colours=("bad", "bad", "a3", "a4"))

chain("u10-11", "vet-cryptorchid", "The cryptorchid horse",
      "Cryptorchidism may be inherited, so affected horses should not be bred.",
      "A chain: testis retained in abdomen or inguinal canal; it still makes testosterone; stallion-like behaviour; AMH test confirms retained tissue; surgical removal, often by laparoscopy.",
      ["Retained testis.", "Testosterone.", "AMH test.", "Surgery."],
      ["cryptorchid", "testosterone", "anti-Müllerian hormone", "laparoscopy"],
      [("Testis retained", "abdomen or inguinal"), ("Still makes testosterone", "stallion behaviour"), ("AMH test", None)],
      "Surgery, often laparoscopic")

# u10-12 Reproduction
chain("u10-12", "vet-mare-season", "Why mares cycle in spring",
      "Artificial lighting from late autumn brings the breeding season forward.",
      "A chain: day length increases; the pineal gland makes less melatonin; the reproductive axis switches on; cycles every 21 days, after an irregular transitional period.",
      ["Longer days.", "Less melatonin.", "Cycles begin."],
      ["long-day breeders", "day length", "melatonin", "transitional period", "artificial lighting"],
      [("Longer days", None), ("Less melatonin", "pineal gland"), ("Transitional period", "irregular cycles")],
      "Regular 21-day cycles")

B.mk("u10-12", "vet-mare-cycle", "blocks", "The mare's 21-day cycle",
     "Ovulation is 24 to 48 hours before the mare goes out of heat.",
     "A 21-day bar: oestrus for about 5 to 7 days, with ovulation near its end; then dioestrus for the rest of the cycle, about two weeks.",
     ["Oestrus 5–7 days.", "Ovulation late in oestrus.", "Dioestrus."],
     terms=["21 days", "5 to 7 days", "end of oestrus"],
     cols=3, rows=1, cover=True, rowH=100, narrowGrid=True,
     blocks=[{"label": "Oestrus", "note": "5–7 days", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Ovulation", "note": "end of oestrus", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Dioestrus", "note": "about 2 weeks", "col": 2, "row": 0, "colour": "muted"}])

chain("u10-12", "vet-mare-scan", "Scanning for pregnancy and twins",
      "Gestation is about 340 days, with a wide normal range.",
      "A chain: transrectal ultrasound from about 14 to 16 days after ovulation; identify twins early; the vet reduces one embryo; repeat scans confirm pregnancy and heartbeat.",
      ["Scan at 14–16 days.", "Find twins.", "Reduce one.", "Confirm heartbeat."],
      ["transrectal ultrasound", "14 to 16 days", "twin", "heartbeat"],
      [("Scan 14–16 days", "transrectal"), ("Twins?", None), ("Reduce one embryo", "by the vet")],
      "Repeat scans: heartbeat")
# u10-13 Neonatal foal
row("u10-13", "vet-123-rule", "The 1-2-3 rule",
    "Every foal should have a veterinary check and IgG test in its first day.",
    "Three boxes: foal stands within 1 hour; foal sucks within 2 hours; mare passes the placenta within 3 hours.",
    ["Stand: 1 h.", "Suck: 2 h.", "Placenta: 3 h."],
    ["1-2-3 rule", "stand within 1 hour", "suck within 2 hours", "within 3 hours"],
    [("1 hour", "foal stands", "a1"), ("2 hours", "foal sucks", "a3"), ("3 hours", "placenta passed", "a4")], rowH=100)

chain("u10-13", "vet-foal-colostrum", "Why colostrum matters",
      "Neonatal sepsis is more likely in foals with poor colostrum intake.",
      "A chain: the foal is born with almost no antibodies; it absorbs colostrum antibodies in the first hours; blood IgG test at 12 to 24 hours; low IgG raises the risk of neonatal sepsis.",
      ["No antibodies.", "Colostrum.", "IgG test."],
      ["almost no antibodies", "colostrum", "IgG test", "Neonatal sepsis"],
      [("Born without antibodies", None), ("Absorbs colostrum", "first hours"), ("IgG test", "12–24 hours")],
      "Low IgG: sepsis risk")

table("u10-13", "vet-foal-diseases", "Neonatal foal diseases",
      "Sick foals deteriorate very quickly, so they are emergencies.",
      "Five rows: meconium impaction, straining and colic, more in colts; neonatal sepsis via gut, navel or lungs; maladjustment syndrome (dummy foal), poor suck, loss of affinity for mare; ruptured bladder, colts, straining and swelling; neonatal isoerythrolysis, jaundice from colostral antibodies.",
      ["Meconium.", "Sepsis.", "Dummy foal.", "Bladder.", "Isoerythrolysis."],
      ["Meconium impaction", "Neonatal sepsis", "Neonatal maladjustment syndrome", "Ruptured bladder", "Neonatal isoerythrolysis"],
      [("Meconium impaction", "Straining, colic; colts"), ("Neonatal sepsis", "Gut, navel, lungs"), ("Dummy foal", "Poor suck, ignores mare"),
       ("Ruptured bladder", "Colts; swollen belly"), ("Isoerythrolysis", "Jaundice, weakness")])

# u10-14 Dentistry
B.mk("u10-14", "vet-triadan-quadrants", "blocks", "Triadan quadrants",
     "As seen facing the horse: its right side is on your left.",
     "Four quadrants, viewed facing the horse: 1 upper right and 2 upper left on top; 4 lower right and 3 lower left below.",
     ["1 upper right.", "2 upper left.", "3 lower left.", "4 lower right."],
     terms=["modified Triadan system", "1 upper right", "3 lower left"],
     cols=2, rows=2, cover=True, rowH=80, narrowGrid=True,
     blocks=[{"label": "1: upper right", "col": 0, "row": 0, "colour": "a1"}, {"label": "2: upper left", "col": 1, "row": 0, "colour": "a3"},
             {"label": "4: lower right", "col": 0, "row": 1, "colour": "a5"}, {"label": "3: lower left", "col": 1, "row": 1, "colour": "a4"}])

table("u10-14", "vet-triadan-teeth", "Triadan tooth numbers",
      "Tooth 105 is a wolf tooth in the upper right quadrant.",
      "Four rows: 01 to 03 incisors; 04 canine; 05 wolf tooth, a small first premolar; 06 to 08 premolars and 09 to 11 molars, the cheek teeth.",
      ["01–03 incisors.", "04 canine.", "05 wolf tooth.", "06–11 cheek teeth."],
      ["central incisor", "Wolf teeth", "first premolars", "last molar"],
      [("01–03", "Incisors"), ("04", "Canine"), ("05", "Wolf tooth (first premolar)"), ("06–11", "Cheek teeth: premolars, molars")])

chain("u10-14", "vet-enamel-points", "How sharp enamel points form",
      "Signs include quidding, weight loss, head shaking and bitting problems.",
      "A chain: upper cheek teeth are wider than lower (anisognathism); sideways chewing wears them at an angle; points form on the outer upper and inner lower edges; ulcers of cheeks and tongue.",
      ["Anisognathism.", "Angled wear.", "Points.", "Ulcers."],
      ["anisognathism", "Sharp enamel points", "ulcers", "quidding"],
      [("Uppers wider", "anisognathism"), ("Sideways chewing", "angled wear"), ("Sharp points", "outer upper, inner lower")],
      "Cheek and tongue ulcers", endColour="bad")

table("u10-14", "vet-equine-dental-law", "Who may do what in a horse's mouth",
      "Every horse needs a dental examination at least once a year.",
      "Three rows: qualified equine dental technicians may do certain procedures under the 2015 Exemption Order; vets only for invasive procedures such as cheek tooth extraction; sedation uses prescription-only medicines, so a vet gives it.",
      ["EDTs: some procedures.", "Vets: invasive.", "Sedation: vet."],
      ["Veterinary Surgeons (Exemption) Order 2015", "equine dental technicians", "Sedation"],
      [("Equine dental technician", "Listed procedures (2015 Order)"), ("Vet only", "Extractions of cheek teeth"), ("Sedation", "Prescription-only: vet gives")])

# u10-15 Passports
chain("u10-15", "vet-equine-id", "Identifying a horse",
      "A vet should check the passport and microchip before treating.",
      "A chain: microchip; passport identifying markings and chip; recorded on the Central Equine Database; passport stays with the horse when moved or treated.",
      ["Microchip.", "Passport.", "Database.", "Stays with horse."],
      ["passport", "microchip", "Central Equine Database"],
      [("Microchip", None), ("Passport", "markings, chip"), ("Central Equine Database", None)],
      "Passport stays with horse")

B.mk("u10-15", "vet-food-chain", "decision-tree", "Can this medicine be given?",
     "Signing out of the food chain is permanent.",
     "Is the horse signed out of the food chain in its passport? If yes, medicines such as phenylbutazone may be used. If no (or no passport), it is food-producing: only medicines with MRLs or listed substances, or essential-list substances with a six-month withdrawal recorded in the passport.",
     ["Signed out: wider choice.", "Food chain: MRL products.", "Essential list: 6 months."],
     terms=["intended for slaughter for human consumption", "phenylbutazone", "essential substances list", "six-month withdrawal"],
     start="a", nodes={"a": {"q": "In the food chain (or no passport)?", "yes": "b", "no": "ok"},
                       "ok": {"outcome": "Wider choice, e.g. phenylbutazone", "tone": "good"},
                       "b": {"q": "Product has an MRL or is listed?", "yes": "x2", "no": "x3"},
                       "x2": {"outcome": "Use; record with withdrawal", "tone": "a3"},
                       "x3": {"outcome": "Essential list: 6-month withdrawal", "tone": "bad"}})

table("u10-15", "vet-passport-records", "Recording medicines",
      "Competition horses must also meet FEI or BHA rules.",
      "Three rows: food-chain horses, record product, date and withdrawal in the passport medicines section; no passport available, treat as food-producing; clinical, passport and practice records must all match.",
      ["Record in passport.", "No passport: food-producing.", "Records match."],
      ["passport medicines section", "withdrawal period", "food-producing"],
      [("Food-chain horse", "Product, date, withdrawal in passport"), ("No passport", "Treat as food-producing"), ("All records", "Must match")])

B.save()
