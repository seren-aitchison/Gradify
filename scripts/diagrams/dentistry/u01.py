"""Dentistry 01, oral and head and neck anatomy."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("dentistry", "u01")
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


# u01-01 Skull
table("u01-01", "dent-skull-bones", "The 22 bones of the skull",
      "Only the mandible is freely movable, at the temporomandibular joint.",
      "Two groups. Neurocranium, 8 bones: frontal, occipital, sphenoid, ethmoid (single); parietal and temporal (paired). Viscerocranium, 14 bones: paired maxillae, zygomatic, nasal, lacrimal, palatine and inferior nasal conchae; single vomer and mandible.",
      ["Neurocranium 8.", "Viscerocranium 14."],
      ["neurocranium", "viscerocranium", "22 bones", "mandible"],
      [("Neurocranium: 8", "Viscerocranium: 14"), ("Frontal, occipital", "Maxillae, zygomatic (paired)"), ("Sphenoid, ethmoid", "Nasal, lacrimal, palatine (paired)"),
       ("Parietal ×2, temporal ×2", "Conchae ×2; vomer; mandible")])

table("u01-01", "dent-foramina", "Foramina and what passes through them",
      "The face also has the infraorbital, mental, incisive and greater palatine foramina.",
      "Five rows: superior orbital fissure, V1 and III, IV, VI; foramen rotundum, V2; foramen ovale, V3 (spinosum: middle meningeal artery); stylomastoid foramen, VII; jugular foramen, IX, X, XI and internal jugular vein (hypoglossal canal: XII).",
      ["SOF: V1.", "Rotundum: V2.", "Ovale: V3.", "Stylomastoid: VII.", "Jugular: IX–XI."],
      ["Superior orbital fissure", "Foramen rotundum", "Foramen ovale", "Stylomastoid foramen", "Jugular foramen"],
      [("Superior orbital fissure", "V1; III, IV, VI"), ("Foramen rotundum", "V2"), ("Foramen ovale", "V3"), ("Stylomastoid", "VII"),
       ("Jugular foramen", "IX, X, XI; IJV")])

table("u01-01", "dent-fossae", "Two fossae deep to the face",
      "A posterior superior alveolar block can cause a haematoma in the infratemporal fossa.",
      "Two rows. Infratemporal fossa: pterygoid muscles, maxillary artery, pterygoid venous plexus, branches of V3; site of the inferior alveolar block. Pterygopalatine fossa: pterygopalatine ganglion, V2 and the third part of the maxillary artery.",
      ["Infratemporal.", "Pterygopalatine."],
      ["infratemporal fossa", "pterygopalatine fossa", "pterygoid venous plexus", "pterygopalatine ganglion"],
      [("Infratemporal fossa", "Pterygoids, maxillary artery, V3, plexus"), ("Pterygopalatine fossa", "Ganglion, V2, maxillary artery (3rd)")])

# u01-02 Maxilla and palate
radial("u01-02", "dent-maxilla", "The maxilla: body and four processes",
       "Thin, porous buccal bone is why buccal infiltration works for upper teeth.",
       "A centre, the body of the maxilla containing the maxillary sinus, with four processes: frontal; zygomatic; alveolar, bearing the tooth sockets; palatine.",
       ["Frontal.", "Zygomatic.", "Alveolar.", "Palatine."],
       ["maxillary sinus", "frontal", "zygomatic", "alveolar", "palatine"],
       "Body (sinus)", [("Frontal", None), ("Zygomatic", None), ("Alveolar", "tooth sockets"), ("Palatine", None)])

B.mk("u01-02", "dent-hard-palate", "blocks", "The hard palate",
     "The soft palate attaches to the posterior border.",
     "The hard palate seen from below: the palatine processes of the maxillae form the anterior two-thirds, with the incisive foramen behind the central incisors (nasopalatine nerves); the horizontal plates of the palatine bones form the posterior third, with the greater palatine foramen opposite the second or third molar.",
     ["Anterior two-thirds: maxillae.", "Posterior third: palatine bones.", "Incisive and greater palatine foramina."],
     terms=["palatine processes", "horizontal plates", "incisive foramen", "greater palatine foramen"],
     cols=2, rows=3, cover=True, rowH=70, narrowGrid=True,
     blocks=[{"label": "Incisive foramen", "note": "nasopalatine nerves", "col": 0, "row": 0, "cs": 2, "colour": "a3"},
             {"label": "Palatine processes of maxillae", "note": "anterior two-thirds", "col": 0, "row": 1, "cs": 2, "colour": "a1"},
             {"label": "Palatine bones", "note": "posterior third", "col": 0, "row": 2, "colour": "a4"},
             {"label": "Greater palatine foramen", "note": "opposite 2nd/3rd molar", "col": 1, "row": 2, "colour": "a5"}])

chain("u01-02", "dent-oroantral", "How an oroantral communication happens",
      "Air bubbling through the socket on nose-blowing suggests a communication.",
      "A chain: the sinus floor lies close to the upper molar and second premolar roots; after tooth loss the sinus expands into the alveolus (pneumatisation); extraction can open the sinus; air passes between the mouth and the sinus.",
      ["Roots near sinus.", "Pneumatisation.", "Extraction opens floor.", "Communication."],
      ["maxillary sinus", "pneumatisation", "ostium", "middle meatus"],
      [("Roots near sinus floor", "upper molars, 2nd premolar"), ("Thin or no bone", "pneumatisation"), ("Extraction", None)],
      "Oroantral communication", endColour="bad")

# u01-03 Mandible
table("u01-03", "dent-mandible-landmarks", "Landmarks of the mandible",
      "The ramus meets the body at the angle; the halves fuse at the symphysis in the first year.",
      "Two columns. Lateral: mental foramen below the second premolar, external oblique ridge, coronoid process (temporalis), condylar process. Medial: mandibular foramen with the lingula, mylohyoid groove and line, genial tubercles, retromolar triangle.",
      ["Lateral.", "Medial."],
      ["mental foramen", "external oblique ridge", "mandibular foramen", "lingula", "genial tubercles"],
      [("Lateral surface", "Medial surface"), ("Mental foramen", "Mandibular foramen + lingula"), ("External oblique ridge", "Mylohyoid groove and line"),
       ("Coronoid, condyle", "Genial tubercles")])

chain("u01-03", "dent-ian-course", "The course of the inferior alveolar nerve",
      "The mental nerve supplies the lower lip, chin and labial gingiva.",
      "A chain: V3; enters the mandibular foramen; runs in the mandibular canal below the tooth apices, supplying the lower teeth; divides into the mental nerve (out of the mental foramen) and the incisive nerve (canine and incisors).",
      ["V3.", "Mandibular foramen.", "Canal.", "Mental and incisive."],
      ["mandibular foramen", "mandibular canal", "mental nerve", "incisive nerve"],
      [("Mandibular nerve (V3)", None), ("Mandibular foramen", "with artery, vein"), ("Mandibular canal", "below apices")],
      "Mental + incisive nerves")

row("u01-03", "dent-mandible-fractures", "Where the mandible breaks",
    "The mandible behaves like a ring, so a blow to one side often fractures the other too.",
    "Three common sites: condylar neck; angle, weakened by an unerupted third molar; parasymphysis, beside the long canine root.",
    ["Condylar neck.", "Angle.", "Parasymphysis."],
    ["condylar neck", "angle", "parasymphysis"],
    [("Condylar neck", None, "a1"), ("Angle", "unerupted 3rd molar", "a3"), ("Parasymphysis", "beside canine root", "a4")])

# u01-04 TMJ
stack("u01-04", "dent-tmj-layers", "The TMJ in section",
      "Articular surfaces are fibrocartilage, not hyaline cartilage.",
      "From above: articular fossa and eminence of the temporal bone; upper compartment (translation); articular disc; lower compartment (rotation); condyle. The lateral pterygoid inserts in front; the retrodiscal tissue lies behind.",
      ["Temporal bone.", "Upper compartment.", "Disc.", "Lower compartment.", "Condyle."],
      ["articular disc", "upper compartment", "lower compartment", "fibrocartilage", "retrodiscal tissue"],
      [("Fossa and eminence", "temporal bone"), ("Upper compartment", "translation"), ("Articular disc", "biconcave"),
       ("Lower compartment", "rotation"), ("Condyle", "mandible")], "")

chain("u01-04", "dent-tmj-opening", "Opening the mouth",
      "Normal maximum opening in adults is about 40–50 mm interincisally.",
      "A chain: rotation of the condyle in the lower compartment, a hinge, to about 20–25 mm; then the condyle and disc translate forward onto the articular eminence in the upper compartment; maximum opening about 40–50 mm.",
      ["Rotation.", "Translation.", "Maximum opening."],
      ["rotation", "translate", "20–25 mm", "40–50 mm", "ginglymoarthrodial"],
      [("Rotation", "lower compartment: hinge"), ("About 20–25 mm", "rotation ends"), ("Translation", "upper compartment, onto eminence")],
      "Maximum: about 40–50 mm")

table("u01-04", "dent-tmj-ligaments", "Ligaments and nerves of the TMJ",
      "Fibres of the superior head of lateral pterygoid insert into the disc and capsule.",
      "Three rows: lateral (temporomandibular) ligament, strengthens the capsule and limits backward and downward movement; sphenomandibular and stylomandibular ligaments, accessory, little effect; nerve supply, auriculotemporal and masseteric nerves (V3).",
      ["Lateral ligament.", "Accessory ligaments.", "Nerves."],
      ["Lateral (temporomandibular) ligament", "Sphenomandibular ligament", "auriculotemporal"],
      [("Lateral ligament", "Limits posterior, inferior movement"), ("Spheno-, stylomandibular", "Accessory; little effect"), ("Nerves (V3)", "Auriculotemporal, masseteric")])

# u01-05 Muscles of mastication
table("u01-05", "dent-mastication-muscles", "The four muscles of mastication",
      "All are supplied by the mandibular nerve (V3).",
      "Four rows: masseter, zygomatic arch to lateral ramus and angle, elevates; temporalis, temporal fossa to coronoid process, elevates and its posterior fibres retrude; medial pterygoid, lateral pterygoid plate and tuberosity to medial ramus and angle, elevates and protrudes; lateral pterygoid, to the condylar neck and disc, protrudes and assists opening.",
      ["Masseter.", "Temporalis.", "Medial pterygoid.", "Lateral pterygoid."],
      ["Masseter", "Temporalis", "Medial pterygoid", "Lateral pterygoid", "mandibular nerve (V3)"],
      [("Masseter", "Elevates"), ("Temporalis", "Elevates; back fibres retrude"), ("Medial pterygoid", "Elevates; protrudes, side shift"),
       ("Lateral pterygoid", "Protrudes; helps opening")])

B.mk("u01-05", "dent-pterygomasseteric-sling", "blocks", "The pterygomasseteric sling",
     "Masseter and medial pterygoid form a sling around the angle of the mandible.",
     "The ramus in section between two elevators: masseter on the lateral surface and medial pterygoid on the medial surface, meeting below the angle as a sling.",
     ["Masseter outside.", "Medial pterygoid inside.", "Sling at the angle."],
     terms=["sling", "masseter", "medial pterygoid", "angle"],
     cols=3, rows=2, cover=True, rowH=80, narrowGrid=True,
     blocks=[{"label": "Masseter", "note": "lateral", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Ramus", "col": 1, "row": 0, "colour": "muted"},
             {"label": "Medial pterygoid", "note": "medial", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Sling around the angle", "col": 0, "row": 1, "cs": 3, "colour": "a4"}])

chain("u01-05", "dent-trismus", "Trismus after an inferior alveolar block",
      "Usually temporary.",
      "A chain: the needle passes through or near the medial pterygoid; trauma, bleeding or infection there; spasm or inflammation of the elevator; restricted opening (trismus).",
      ["Needle near muscle.", "Trauma or bleeding.", "Spasm.", "Trismus."],
      ["Trismus", "medial pterygoid", "inferior alveolar nerve block"],
      [("Needle via medial pterygoid", None), ("Trauma, bleeding, infection", None), ("Elevator spasm", None)],
      "Restricted opening", endColour="bad")

# u01-06 Mandibular movements
table("u01-06", "dent-reference-positions", "Reference positions of the mandible",
      "In most people RCP is about 1 mm behind ICP.",
      "Four rows: intercuspal position, maximum intercuspation, the usual bite; retruded contact position, first contact on the retruded hinge axis (centric relation); rest position, muscles relaxed, teeth apart; freeway space, the gap at rest, about 2–4 mm.",
      ["ICP.", "RCP.", "Rest.", "Freeway space."],
      ["Intercuspal position", "Retruded contact position", "centric relation", "Freeway space", "2–4 mm"],
      [("ICP", "Maximum intercuspation"), ("RCP", "Centric relation; ~1 mm behind ICP"), ("Rest position", "Muscles relaxed; teeth apart"),
       ("Freeway space", "About 2–4 mm")])

B.mk("u01-06", "dent-vertical-dimension", "blocks", "Vertical dimensions",
     "Freeway space is the difference between them.",
     "Rest vertical dimension (face height at rest) equals occlusal vertical dimension (face height with teeth together) plus the freeway space, about 2 to 4 mm.",
     ["Rest VD.", "= Occlusal VD.", "+ freeway space."],
     terms=["rest vertical dimension", "Occlusal vertical dimension", "Freeway space"],
     cols=3, rows=1, cover=True, rowH=100, narrowGrid=True,
     blocks=[{"label": "Rest VD", "note": "face height at rest", "col": 0, "row": 0, "colour": "a1"},
             {"label": "= Occlusal VD", "note": "teeth together", "col": 1, "row": 0, "colour": "a3"},
             {"label": "+ Freeway space", "note": "about 2–4 mm", "col": 2, "row": 0, "colour": "a4"}])

table("u01-06", "dent-excursions", "Working and non-working sides",
      "The sideways shift of the mandible is the Bennett movement.",
      "Two rows. Working-side condyle (side the jaw moves towards): rotates with a small sideways shift. Non-working (balancing) condyle: moves forward, down and medially.",
      ["Working: rotates.", "Non-working: forward, down, medial."],
      ["working-side", "non-working-side", "Bennett movement"],
      [("Working-side condyle", "Rotates, small side shift"), ("Non-working condyle", "Forward, down and medially")])

table("u01-06", "dent-guidance", "Guidance in lateral excursion",
      "Non-working-side contacts are avoided in restorations.",
      "Three rows: canine guidance, only working-side canines touch; group function, several working-side teeth share contact; non-working-side contacts, interferences that can overload teeth.",
      ["Canine guidance.", "Group function.", "Interferences."],
      ["Canine guidance", "Group function", "Non-working-side contacts"],
      [("Canine guidance", "Only working canines touch"), ("Group function", "Several working teeth share"), ("Non-working contact", "Interference: avoid")],
      colours=("good", "a3", "bad"))

# u01-07 Facial expression
radial("u01-07", "dent-lip-muscles", "Muscles around the mouth",
       "Many converge at the modiolus, lateral to the corner of the mouth.",
       "Orbicularis oris in the centre, closing the lips, with dilators radiating out: levator labii superioris; zygomaticus major and minor; levator anguli oris; risorius; depressor anguli oris; depressor labii inferioris; mentalis.",
       ["Orbicularis oris.", "Elevators.", "Risorius.", "Depressors.", "Mentalis."],
       ["Orbicularis oris", "zygomaticus major", "risorius", "depressor anguli oris", "mentalis", "modiolus"],
       "Orbicularis oris", [("Levator labii sup.", None), ("Zygomaticus", "major, minor"), ("Levator anguli oris", None), ("Risorius", None),
                            ("Depressor anguli oris", None), ("Depressor labii inf.", None), ("Mentalis", None)], offset=0)

B.mk("u01-07", "dent-neutral-zone", "blocks", "The neutral zone",
     "Teeth set outside it are displaced by the muscles.",
     "Three bands across: buccinator and orbicularis oris pushing inward from outside; the neutral zone where the forces balance, where denture teeth belong; the tongue pushing outward from inside.",
     ["Cheek and lips push in.", "Neutral zone.", "Tongue pushes out."],
     terms=["neutral zone", "buccinator", "orbicularis oris", "tongue"],
     cols=3, rows=1, cover=True, rowH=100, narrowGrid=True,
     blocks=[{"label": "Cheeks, lips →", "note": "buccinator, orbicularis", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Neutral zone", "note": "set teeth here", "col": 1, "row": 0, "colour": "good"},
             {"label": "← Tongue", "col": 2, "row": 0, "colour": "a3"}])

table("u01-07", "dent-umn-lmn", "Facial weakness: upper or lower motor neurone?",
      "Sudden facial weakness with arm or speech problems: call 999.",
      "Two rows. Lower motor neurone (Bell's palsy, parotid tumour): whole side weak, including the forehead. Upper motor neurone (stroke): forehead largely spared, because it receives input from both hemispheres.",
      ["LMN: forehead weak.", "UMN: forehead spared."],
      ["lower motor neurone", "upper motor neurone", "forehead", "Bell's palsy"],
      [("Lower motor neurone", "Whole side incl. forehead"), ("Upper motor neurone", "Forehead spared (stroke)")])

# u01-08 Tongue
table("u01-08", "dent-tongue-muscles", "Extrinsic muscles of the tongue",
      "All are supplied by the hypoglossal nerve except palatoglossus (vagus).",
      "Four rows: genioglossus protrudes; hyoglossus depresses; styloglossus retracts and elevates; palatoglossus elevates the back of the tongue, supplied by the vagus.",
      ["Genioglossus.", "Hyoglossus.", "Styloglossus.", "Palatoglossus."],
      ["genioglossus", "hyoglossus", "styloglossus", "palatoglossus", "hypoglossal nerve"],
      [("Genioglossus", "Protrudes (XII)"), ("Hyoglossus", "Depresses (XII)"), ("Styloglossus", "Retracts, elevates (XII)"),
       ("Palatoglossus", "Elevates back (vagus)")])

B.mk("u01-08", "dent-tongue-nerves", "blocks", "Nerves of the tongue",
     "The sulcus terminalis divides the anterior two-thirds from the posterior third.",
     "Three regions. Anterior two-thirds: general sensation, lingual nerve (V3); taste, chorda tympani (VII). Posterior third: sensation and taste, glossopharyngeal (IX). Near the epiglottis: internal laryngeal branch of the vagus (X).",
     ["Front: V3 + VII.", "Back: IX.", "Epiglottis area: X."],
     terms=["lingual nerve", "chorda tympani", "glossopharyngeal", "sulcus terminalis"],
     cols=2, rows=3, cover=True, rowH=62, narrowGrid=True,
     blocks=[{"label": "Anterior ⅔: touch", "note": "lingual (V3)", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Anterior ⅔: taste", "note": "chorda tympani (VII)", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Posterior ⅓: touch and taste", "note": "glossopharyngeal (IX)", "col": 0, "row": 1, "cs": 2, "colour": "a4"},
             {"label": "Near epiglottis", "note": "internal laryngeal (X)", "col": 0, "row": 2, "cs": 2, "colour": "a5"}])

stack("u01-08", "dent-floor-mouth", "Layers of the floor of the mouth",
      "The submandibular duct opens at the sublingual papilla beside the lingual frenum.",
      "From above: mucosa; sublingual glands, the deep part of the submandibular gland and its duct, the lingual and hypoglossal nerves; the mylohyoid diaphragm; below, the superficial part of the submandibular gland.",
      ["Mucosa.", "Sublingual space contents.", "Mylohyoid.", "Below mylohyoid."],
      ["mylohyoid", "sublingual glands", "submandibular gland", "lingual nerve"],
      [("Mucosa", "sublingual folds"), ("Above mylohyoid", "sublingual gland, duct, lingual and XII nerves"), ("Mylohyoid", "diaphragm"),
       ("Below mylohyoid", "superficial submandibular gland")], "")

# u01-09 Trigeminal
table("u01-09", "dent-trigeminal-nuclei", "Trigeminal nuclei",
      "The sensory cell bodies lie in the trigeminal ganglion in Meckel's cave.",
      "Four nuclei: principal sensory, touch; spinal, pain and temperature; mesencephalic, proprioception from muscles and periodontal ligament (cell bodies inside the brainstem); motor, first-arch muscles.",
      ["Principal: touch.", "Spinal: pain.", "Mesencephalic: proprioception.", "Motor."],
      ["principal sensory nucleus", "spinal nucleus", "mesencephalic nucleus", "motor nucleus"],
      [("Principal sensory", "Touch"), ("Spinal", "Pain, temperature"), ("Mesencephalic", "Proprioception, PDL"), ("Motor", "First-arch muscles")])

table("u01-09", "dent-trigeminal-divisions", "Three divisions of the trigeminal nerve",
      "V3 is the only division with a motor component.",
      "Three rows: ophthalmic (V1), sensory, superior orbital fissure, forehead, eyelid, cornea, nose; maxillary (V2), sensory, foramen rotundum, upper teeth, palate, cheek; mandibular (V3), sensory and motor, foramen ovale, lower teeth, tongue, muscles of mastication.",
      ["V1.", "V2.", "V3."],
      ["Ophthalmic (V1)", "Maxillary (V2)", "Mandibular (V3)", "foramen ovale"],
      [("V1 Ophthalmic", "SOF; forehead, cornea"), ("V2 Maxillary", "Rotundum; upper teeth, palate"), ("V3 Mandibular", "Ovale; lower teeth; motor")])

row("u01-09", "dent-v3-branches", "Branches of the mandibular nerve",
    "The posterior division is large; the anterior is mainly motor.",
    "Two groups. Anterior division: masseteric, deep temporal, lateral pterygoid (motor) and the buccal nerve (sensory). Posterior division: auriculotemporal, lingual and inferior alveolar (with the nerve to mylohyoid).",
    ["Anterior: motor + buccal.", "Posterior: auriculotemporal, lingual, IAN."],
    ["anterior division", "posterior division", "buccal", "auriculotemporal", "inferior alveolar"],
    [("Anterior division", "motor + buccal nerve", "a1"), ("Posterior division", "auriculotemporal, lingual, IAN", "a3")], rowH=100)

# u01-10 Nerve supply of teeth
table("u01-10", "dent-upper-nerves", "Nerve supply of the upper teeth and gingivae",
      "The middle superior alveolar nerve is present in only some people.",
      "Five rows: PSA, upper molars (not always the mesiobuccal root of the first) and buccal gingiva; MSA, premolars and first molar mesiobuccal root; ASA, canine and incisors; greater palatine, palatal gingiva molars to canine; nasopalatine, palatal gingiva of incisors and canines.",
      ["PSA.", "MSA.", "ASA.", "Greater palatine.", "Nasopalatine."],
      ["Posterior superior alveolar", "Middle superior alveolar", "Anterior superior alveolar", "Greater palatine nerve", "Nasopalatine nerve"],
      [("PSA", "Upper molars"), ("MSA (if present)", "Premolars; 6 MB root"), ("ASA", "Canine, incisors"), ("Greater palatine", "Palatal gingiva 7–3"),
       ("Nasopalatine", "Palatal gingiva 3–3")])

table("u01-10", "dent-lower-nerves", "Nerve supply of the lower teeth and gingivae",
      "To extract a lower first molar: inferior alveolar, lingual and buccal nerves.",
      "Four rows: inferior alveolar, all lower teeth (incisive branch to canine and incisors); mental, labial gingiva premolars forward, lip, chin; buccal, buccal gingiva of the molars; lingual, all lingual gingiva, floor of mouth, anterior tongue.",
      ["IAN.", "Mental.", "Buccal.", "Lingual."],
      ["Inferior alveolar nerve", "Mental nerve", "Buccal nerve", "Lingual nerve"],
      [("Inferior alveolar", "All lower teeth"), ("Mental", "Labial gingiva 5–1, lip"), ("Buccal", "Buccal gingiva of molars"), ("Lingual", "All lingual gingiva")])

radial("u01-10", "dent-la-failure", "Why anaesthesia fails",
       "Inflammation lowers tissue pH and makes anaesthesia less effective.",
       "A centre, failed anaesthesia, with five arms: mandibular foramen higher or further back; bifid nerve; accessory innervation (mylohyoid, cervical plexus, buccal); cross-innervation at the midline; inflammation lowering pH.",
       ["Foramen position.", "Bifid nerve.", "Accessory supply.", "Cross-innervation.", "Inflammation."],
       ["bifid", "accessory innervation", "cross-innervation", "tissue pH"],
       "Failed anaesthesia", [("Foramen position", "higher, further back"), ("Bifid nerve", None), ("Accessory supply", "mylohyoid, cervical"),
                              ("Cross-innervation", "midline"), ("Inflammation", "low pH")], offset=0)

# u01-11 Facial and other nerves
chain("u01-11", "dent-facial-nerve-course", "The course of the facial nerve",
      "Five motor branches: temporal, zygomatic, buccal, marginal mandibular and cervical.",
      "A chain: brainstem; internal acoustic meatus; facial canal (greater petrosal, nerve to stapedius, chorda tympani); stylomastoid foramen; divides in the parotid into five motor branches.",
      ["Brainstem.", "Facial canal branches.", "Stylomastoid foramen.", "Parotid: five branches."],
      ["internal acoustic meatus", "greater petrosal", "chorda tympani", "stylomastoid foramen"],
      [("Internal acoustic meatus", None), ("Facial canal", "greater petrosal, chorda tympani"), ("Stylomastoid foramen", None)],
      "Parotid: 5 motor branches")

table("u01-11", "dent-gag-reflex", "The gag reflex and other cranial nerves",
      "A vagus lesion makes the uvula deviate away from the affected side.",
      "Three rows: glossopharyngeal (IX), afferent limb of the gag reflex, posterior tongue and oropharynx, secretomotor to parotid; vagus (X), efferent limb, soft palate, pharynx, larynx; III, IV, VI, double vision if anaesthetic spreads into the orbit.",
      ["IX afferent.", "X efferent.", "III, IV, VI."],
      ["Glossopharyngeal (IX)", "afferent", "Vagus (X)", "efferent", "double vision"],
      [("IX: afferent", "Back of tongue, oropharynx"), ("X: efferent", "Palate, pharynx, larynx"), ("III, IV, VI", "Diplopia if LA reaches orbit")])

# u01-12 Blood and lymph
chain("u01-12", "dent-external-carotid", "Branches of the external carotid",
      "The internal carotid has no branches in the neck.",
      "A chain from below: superior thyroid; lingual; facial; ascending pharyngeal; occipital; posterior auricular; maxillary; superficial temporal.",
      ["Superior thyroid, lingual, facial.", "Ascending pharyngeal, occipital, posterior auricular.", "Maxillary, superficial temporal."],
      ["external carotid", "superior thyroid", "lingual", "facial", "maxillary", "superficial temporal"],
      [("Superior thyroid", None), ("Lingual", None), ("Facial", None), ("Ascending pharyngeal", None), ("Occipital", None),
       ("Posterior auricular", None), ("Maxillary", None)], "Superficial temporal")

table("u01-12", "dent-maxillary-artery", "The maxillary artery in three parts",
      "It runs through the infratemporal fossa.",
      "Three rows: first (mandibular) part, inferior alveolar and middle meningeal arteries; second (pterygoid) part, muscles of mastication and buccal region; third (pterygopalatine) part, posterior superior alveolar, infraorbital, descending palatine, sphenopalatine.",
      ["1st: inferior alveolar.", "2nd: muscles.", "3rd: PSA, infraorbital, palatine."],
      ["maxillary artery", "inferior alveolar", "middle meningeal", "sphenopalatine"],
      [("1st: mandibular", "Inferior alveolar, middle meningeal"), ("2nd: pterygoid", "Muscles of mastication"), ("3rd: pterygopalatine", "PSA, infraorbital, palatine")])

chain("u01-12", "dent-cavernous-spread", "How infection reaches the cavernous sinus",
      "Rare but life-threatening.",
      "A chain: infection in the upper face, upper teeth or deep spaces; spreads via the facial vein to the ophthalmic veins, or via the pterygoid venous plexus and emissary veins; reaches the cavernous sinus; cavernous sinus thrombosis.",
      ["Infection.", "Valveless veins.", "Cavernous sinus.", "Thrombosis."],
      ["pterygoid venous plexus", "cavernous sinus", "ophthalmic veins", "cavernous sinus thrombosis"],
      [("Upper face, teeth, deep spaces", None), ("Facial–ophthalmic veins", "or pterygoid plexus"), ("Cavernous sinus", None)],
      "Cavernous sinus thrombosis", endColour="bad")

table("u01-12", "dent-lymph-nodes", "Lymphatic drainage of the mouth",
      "The tongue tip and midline drain to both sides; a hard, fixed, painless node is a red flag.",
      "Three rows: submental, tongue tip, centre of lower lip, anterior floor of mouth, lower incisors; submandibular, most other teeth and gingivae, upper lip, lateral lower lip; deep cervical (jugulodigastric, jugulo-omohyoid), all lymph eventually.",
      ["Submental.", "Submandibular.", "Deep cervical."],
      ["Submental nodes", "Submandibular nodes", "Deep cervical nodes", "jugulodigastric", "bilaterally"],
      [("Submental", "Tongue tip, lower incisors"), ("Submandibular", "Most teeth, upper lip"), ("Deep cervical", "All lymph, finally")])

# u01-13 Oral cavity
table("u01-13", "dent-oral-landmarks", "Landmarks of the mouth",
      "The pterygomandibular raphe is the landmark for the inferior alveolar nerve block.",
      "Four rows: cheek, parotid papilla opposite the upper second molar, linea alba; palate, incisive papilla, rugae, fovea palatinae, tonsils between the arches; floor, lingual frenum, sublingual papillae; behind the molars, retromolar pad and pterygomandibular raphe.",
      ["Cheek.", "Palate.", "Floor.", "Retromolar."],
      ["parotid papilla", "palatine rugae", "fovea palatinae", "sublingual papillae", "pterygomandibular raphe"],
      [("Cheek", "Parotid papilla; linea alba"), ("Palate", "Incisive papilla, rugae, fovea"), ("Floor of mouth", "Frenum; sublingual papillae"),
       ("Behind molars", "Retromolar pad; raphe")])

table("u01-13", "dent-normal-variants", "Normal variants, not disease",
      "Recognising them avoids needless worry and referral.",
      "Five rows: Fordyce spots, ectopic sebaceous glands; tori, bony lumps in palate or lingual mandible; leukoedema, grey-white film that fades on stretching; geographic and fissured tongue; lingual varicosities in older people.",
      ["Fordyce spots.", "Tori.", "Leukoedema.", "Geographic tongue.", "Varicosities."],
      ["Fordyce spots", "Tori", "Leukoedema", "Geographic tongue", "Lingual varicosities"],
      [("Fordyce spots", "Sebaceous glands"), ("Tori", "Bony lumps"), ("Leukoedema", "Fades when stretched"), ("Geographic, fissured tongue", "Benign"),
       ("Lingual varicosities", "Older people")], colours=("good",))

table("u01-13", "dent-ng12", "When to refer for suspected oral cancer",
      "NICE NG12; the dentist is often first to see early oral cancer.",
      "Three rows: unexplained oral ulceration for more than 3 weeks, consider a suspected cancer pathway referral; persistent unexplained neck lump, the same; a lump or a red or red-white patch, urgent dental assessment.",
      ["Ulcer > 3 weeks: refer.", "Neck lump: refer.", "Lump or patch: urgent assessment."],
      ["NG12", "more than 3 weeks", "lump in the neck", "suspected cancer pathway"],
      [("Ulcer > 3 weeks, unexplained", "Suspected cancer referral"), ("Persistent neck lump", "Suspected cancer referral"),
       ("Lump; red or red-white patch", "Urgent dental assessment")], colours=("bad", "bad", "a3"))

# u01-14 Salivary glands
table("u01-14", "dent-salivary-glands", "The three major salivary glands",
      "Minor glands, mainly mucous, lie in the lips, cheeks, palate and tongue.",
      "Three rows: parotid, largest, serous, duct opens at the parotid papilla opposite the upper second molar; submandibular, mixed, duct opens at the sublingual papilla; sublingual, smallest, mainly mucous, many small ducts.",
      ["Parotid: serous.", "Submandibular: mixed.", "Sublingual: mucous."],
      ["Parotid", "Submandibular", "Sublingual", "serous", "mucous"],
      [("Parotid", "Serous; opens opposite upper 7"), ("Submandibular", "Mixed; sublingual papilla"), ("Sublingual", "Mucous; many small ducts")])

table("u01-14", "dent-salivary-nerves", "Parasympathetic supply of the salivary glands",
      "Sympathetic fibres mainly make saliva more protein-rich and viscous.",
      "Two rows. Parotid: glossopharyngeal (IX), lesser petrosal nerve, otic ganglion, auriculotemporal nerve. Submandibular and sublingual: facial (VII), chorda tympani, lingual nerve, submandibular ganglion.",
      ["Parotid: IX via otic ganglion.", "Submandibular, sublingual: VII via submandibular ganglion."],
      ["parasympathetic", "otic ganglion", "chorda tympani", "submandibular ganglion"],
      [("Parotid: IX", "Lesser petrosal → otic ganglion"), ("Submandibular, sublingual: VII", "Chorda tympani → submandibular ganglion")])

chain("u01-14", "dent-parotid-lump", "A parotid lump",
      "Most parotid tumours are benign; the commonest is the pleomorphic adenoma.",
      "A chain: most salivary tumours arise in the parotid; most are benign (pleomorphic adenoma); a lump with facial weakness suggests malignancy; urgent referral.",
      ["Parotid.", "Mostly benign.", "Facial weakness: malignant?", "Refer urgently."],
      ["pleomorphic adenoma", "Facial weakness", "urgent referral"],
      [("Parotid lump", None), ("Usually benign", "pleomorphic adenoma"), ("With facial weakness?", "suggests malignancy")],
      "Urgent referral", endColour="bad")

# u01-15 Pharynx and larynx
stack("u01-15", "dent-pharynx", "The three parts of the pharynx",
      "The superior constrictor attaches to the pterygomandibular raphe, alongside buccinator.",
      "From above: nasopharynx, with the auditory tube openings and adenoids; oropharynx, with the palatine tonsils; laryngopharynx, leading to the oesophagus at C6.",
      ["Nasopharynx.", "Oropharynx.", "Laryngopharynx."],
      ["nasopharynx", "oropharynx", "laryngopharynx", "constrictors"],
      [("Nasopharynx", "auditory tubes, adenoids"), ("Oropharynx", "palatine tonsils"), ("Laryngopharynx", "to oesophagus at C6")], "")

chain("u01-15", "dent-swallow", "The pharyngeal phase of swallowing",
      "The bolus passes behind the larynx into the oesophagus.",
      "A chain: the soft palate rises and closes the nasopharynx; the larynx is pulled up and forward; the epiglottis tips back; the vocal folds close; the bolus passes into the oesophagus.",
      ["Palate rises.", "Larynx up.", "Epiglottis tips.", "Folds close.", "Into oesophagus."],
      ["pharyngeal phase of swallowing", "soft palate", "epiglottis", "vocal folds"],
      [("Soft palate rises", "closes nasopharynx"), ("Larynx pulled up, forward", None), ("Epiglottis tips back", None), ("Vocal folds close", None)],
      "Bolus into oesophagus")

row("u01-15", "dent-airway-protection", "Protecting the airway in the chair",
    "Upright positioning helps patients who cannot protect their airway well.",
    "Four boxes: rubber dam; throat packs during surgery; floss ligatures on files and clamps; careful positioning.",
    ["Rubber dam.", "Throat pack.", "Floss ligatures.", "Positioning."],
    ["Rubber dam", "throat packs", "floss ligatures", "positioning"],
    [("Rubber dam", None, "a1"), ("Throat pack", "surgery", "a3"), ("Floss ligature", "files, clamps", "a4"), ("Positioning", "upright if needed", "a5")], rowH=100)

# u01-16 Fascial spaces
table("u01-16", "dent-fascial-spaces", "Fascial spaces by region",
      "Normally collapsed, these potential spaces can fill with pus.",
      "Four rows: around the face, canine and buccal; below the mandible, sublingual, submandibular, submental; around the ramus, submasseteric, pterygomandibular, infratemporal; deep neck, parapharyngeal, retropharyngeal, danger space to the mediastinum.",
      ["Face.", "Below mandible.", "Ramus.", "Deep neck."],
      ["canine", "buccal", "sublingual", "submandibular", "retropharyngeal"],
      [("Face", "Canine, buccal"), ("Below mandible", "Sublingual, submandibular, submental"), ("Around ramus", "Submasseteric, pterygomandibular"),
       ("Deep neck", "Parapharyngeal, retropharyngeal")], colours=("a1", "a3", "a4", "bad"))

table("u01-16", "dent-pus-spread", "Where pus from a lower tooth goes",
      "Pus perforates the thinnest cortical plate nearest the apex; the muscle attachment then decides.",
      "Four rows: buccal plate above buccinator's attachment, vestibule; buccal plate below it, buccal space; lingual plate above mylohyoid, sublingual space; lingual plate below mylohyoid, submandibular space.",
      ["Buccal, above buccinator: vestibule.", "Below: buccal space.", "Lingual, above mylohyoid: sublingual.", "Below: submandibular."],
      ["thinnest cortical plate", "muscle attachment", "buccinator", "mylohyoid"],
      [("Buccal, above buccinator", "Vestibule (in mouth)"), ("Buccal, below buccinator", "Buccal space"),
       ("Lingual, above mylohyoid", "Sublingual space"), ("Lingual, below mylohyoid", "Submandibular space")], colours=("good", "a3", "a4", "bad"))

radial("u01-16", "dent-ludwigs", "Ludwig's angina: airway danger signs",
       "Bilateral submandibular, sublingual and submental cellulitis, usually from lower molars.",
       "A centre, airway at risk, with six signs: difficulty swallowing; difficulty breathing; drooling; muffled hot-potato voice; trismus; raised floor of mouth with the patient sitting forward.",
       ["Dysphagia.", "Breathing.", "Drooling.", "Muffled voice.", "Trismus.", "Raised floor."],
       ["Ludwig's angina", "dysphagia", "drooling", "hot potato", "trismus"],
       "Airway at risk", [("Dysphagia", None), ("Hard to breathe", None), ("Drooling", None), ("Muffled voice", "hot potato"), ("Trismus", None),
                          ("Raised floor of mouth", "sitting forward")], offset=0)

B.save()
