"""Dentistry 10, paediatric dentistry and orthodontics."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("dentistry", "u10")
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


# u10-01 Behaviour
table("u10-01", "dent-child-stages", "Communicating at each age",
      "Parents' presence and attitudes strongly influence the child.",
      "Four rows: toddlers, limited language, wary of strangers; pre-school, concrete thinking, simple explanation and praise; school age, follow instructions and reason; adolescents, autonomy and privacy.",
      ["Toddler.", "Pre-school.", "School age.", "Adolescent."],
      ["Toddlers", "pre-school children", "school-age children", "autonomy"],
      [("Toddler", "Wary; little language"), ("Pre-school", "Concrete; praise works"), ("School age", "Can follow and reason"), ("Adolescent", "Autonomy, privacy")])

chain("u10-01", "dent-tell-show-do", "Tell-show-do",
      "Use child-friendly words such as 'sleepy juice', and praise specifically.",
      "A chain: tell, explain in simple words; show, demonstrate; do, carry out the step; then specific praise.",
      ["Tell.", "Show.", "Do.", "Praise."],
      ["Tell-show-do", "Positive reinforcement", "child-friendly language"],
      [("Tell", "simple words"), ("Show", "demonstrate"), ("Do", "carry out the step")], "Specific praise")

stack("u10-01", "dent-behaviour-ladder", "Escalating support for an anxious child",
      "GA must be in a hospital with critical care; plan all treatment in one episode.",
      "From least to most: non-pharmacological techniques (tell-show-do, distraction, modelling, desensitisation); inhalation sedation with nitrous oxide; other sedation by trained teams; general anaesthesia in hospital.",
      ["Behavioural.", "Inhalation sedation.", "Other sedation.", "GA."],
      ["Inhalation sedation", "nitrous oxide", "General anaesthesia", "Systematic desensitisation"],
      [("Behavioural techniques", "tell-show-do, distraction"), ("Inhalation sedation", "nitrous oxide, oxygen"), ("Other sedation", "trained teams only"), ("General anaesthesia", "hospital, last resort")], "")

# u10-02 Caries
radial("u10-02", "dent-ecc-risk", "Risk factors for early childhood caries",
       "Caries is the most common reason for children's GA admissions.",
       "Centre: early childhood caries. Arms: frequent sugar, especially bottles or at night; poor plaque control; lack of fluoride; social deprivation; medical conditions.",
       ["Sugar.", "Plaque.", "Fluoride.", "Deprivation.", "Medical."],
       ["Early childhood caries", "frequent sugar intake", "social deprivation", "inequalities"],
       "Early childhood caries", [("Frequent sugar", "bottles, night"), ("Poor plaque control", None), ("Lack of fluoride", None), ("Deprivation", None), ("Medical conditions", None)], offset=0)

radial("u10-02", "dent-child-prevention", "Preventing caries in children",
       "Supervise brushing until at least 7.",
       "Centre: prevention. Arms: fluoride toothpaste twice daily, spit not rinse; supervised brushing; less sugar, only milk or water between meals; fluoride varnish twice a year from 3; fissure sealants; first visit by age one.",
       ["Toothpaste.", "Supervision.", "Diet.", "Varnish.", "Sealants.", "Early visit."],
       ["fluoride toothpaste", "Supervised brushing", "Fluoride varnish", "Fissure sealants"],
       "Prevention", [("Fluoride paste", "spit, don't rinse"), ("Supervised brushing", "to age 7+"), ("Diet", "milk, water between meals"), ("Varnish", "2×/year from 3"), ("Sealants", "at-risk molars"), ("First visit", "by age 1")], offset=0)

table("u10-02", "dent-primary-caries-options", "Managing carious primary teeth",
      "Choose by cooperation, caries risk and time until exfoliation.",
      "Five rows: non-restorative cavity control; Hall technique; selective removal and restoration; complete removal where appropriate; pulp therapy or extraction.",
      ["Non-restorative.", "Hall.", "Selective.", "Complete.", "Pulp therapy, extraction."],
      ["Non-restorative cavity control", "Hall technique", "Selective caries removal", "Pulp therapy"],
      [("Non-restorative control", "Cleansable + fluoride"), ("Hall technique", "Seal under PMC, no LA"), ("Selective removal", "+ restoration"), ("Complete removal", "Where appropriate"), ("Pulp therapy / extraction", "Pulp involved")])

# u10-03 Pulp therapy
table("u10-03", "dent-primary-pulp-signs", "Reading primary pulp status",
      "Sensibility tests are unreliable in primary teeth; check the successor.",
      "Two columns. Reversible: pain on eating that settles quickly. Irreversible or necrotic: spontaneous night pain, swelling, sinus, mobility, tenderness, furcation radiolucency, root resorption.",
      ["Reversible.", "Irreversible or necrotic."],
      ["reversible", "spontaneous", "furcation radiolucency", "root resorption"],
      [("Reversible", "Irreversible / necrotic"), ("Pain on eating", "Spontaneous, night pain"), ("Settles quickly", "Swelling, sinus"), ("Normal radiograph", "Furcation radiolucency")])

table("u10-03", "dent-primary-pulp-decision", "Choosing primary pulp treatment",
      "A preformed metal crown gives the best seal afterwards.",
      "Three rows: vital, no exposure, indirect pulp treatment; vital with exposure and bleeding controlled, pulpotomy with MTA; bleeding uncontrolled or non-vital, pulpectomy with resorbable paste or extraction.",
      ["Indirect.", "Pulpotomy.", "Pulpectomy."],
      ["Indirect pulp treatment", "Pulpotomy", "Pulpectomy", "resorbable paste", "MTA"],
      [("Vital, no exposure", "Indirect pulp treatment"), ("Exposed, bleeding stops", "Pulpotomy (MTA) + PMC"), ("Bleeding won't stop, non-vital", "Pulpectomy or extract")])

radial("u10-03", "dent-primary-extract-when", "When to extract a primary tooth instead",
       "Consider space maintenance after early loss, especially of second primary molars.",
       "Centre: extraction. Arms: unrestorable; extensive root resorption; near exfoliation; spreading infection; child cannot cope; high-risk medical condition.",
       ["Unrestorable.", "Resorption.", "Near exfoliation.", "Infection.", "Cooperation.", "Medical."],
       ["unrestorable", "root resorption", "near exfoliation", "space maintenance"],
       "Extract", [("Unrestorable", None), ("Root resorbed", None), ("Near exfoliation", None), ("Spreading infection", None), ("Can't cope", None), ("Medical risk", "cardiac, immunosuppressed")], offset=0)

# u10-04 Trauma
table("u10-04", "dent-primary-vs-immature", "Primary or immature permanent incisor?",
      "Follow IADT guidance for each dentition.",
      "Two columns. Primary: protect the successor; avulsed not replanted; intruded left to re-erupt. Immature permanent: preserve vitality, Cvek pulpotomy; replant avulsed; apexification or regenerative endodontics if the pulp dies.",
      ["Primary: protect successor.", "Immature: keep vitality."],
      ["Avulsed primary teeth are not replanted", "Intruded", "open apices", "Cvek", "apexification"],
      [("Primary tooth", "Immature permanent"), ("Protect successor", "Keep pulp vital"), ("Avulsed: don't replant", "Avulsed: replant"), ("Intruded: let re-erupt", "Cvek pulpotomy"), ("Simple treatment", "Apexification if necrotic")])

row("u10-04", "dent-primary-trauma-warnings", "Warn parents after primary trauma",
    "Advise soft diet and careful cleaning.",
    "Three boxes: discolouration; infection; enamel defects in the permanent successor.",
    ["Discolouration.", "Infection.", "Successor defects."],
    ["discolouration", "infection", "enamel defects"],
    [("Discolouration", None, "a3"), ("Infection", None, "bad"), ("Successor enamel defects", None, "a5")])

radial("u10-04", "dent-nai-signs", "When to consider non-accidental injury",
       "Record accurately with photographs; follow local procedures; 999 if in immediate danger.",
       "Centre: concern. Arms: history does not match injury; delay in seeking care; repeated injuries; bruises at the ears or neck; torn labial frenum in a non-mobile infant.",
       ["Mismatch.", "Delay.", "Repeated.", "Unusual bruises.", "Torn frenum."],
       ["non-accidental injury", "delay in seeking care", "torn upper labial frenum"],
       "Safeguarding concern", [("History doesn't fit", None), ("Delay in care", None), ("Repeated injuries", None), ("Bruises: ears, neck", None), ("Torn frenum, non-mobile", None)], offset=0)

# u10-05 MIH
table("u10-05", "dent-mih-differential", "MIH and its look-alikes",
      "Hypomineralised second primary molars predict MIH.",
      "Four rows: MIH, demarcated opacities on first molars and incisors; fluorosis, diffuse; amelogenesis imperfecta, all teeth in both dentitions, family history; hypoplasia, reduced thickness, pits or grooves.",
      ["MIH.", "Fluorosis.", "AI.", "Hypoplasia."],
      ["Molar–incisor hypomineralisation (MIH)", "fluorosis", "Amelogenesis imperfecta", "Hypoplasia"],
      [("MIH", "Demarcated; 6s ± incisors"), ("Fluorosis", "Diffuse"), ("Amelogenesis imperfecta", "All teeth; family history"), ("Hypoplasia", "Thin: pits, grooves")])

chain("u10-05", "dent-mih-problem", "Why MIH molars are troublesome",
      "Defined by Weerheijm in 2001; cause unclear.",
      "A chain: normal-thickness but hypomineralised enamel; soft and porous; post-eruptive breakdown; sensitivity hampers brushing and anaesthesia; rapid caries.",
      ["Hypomineralised.", "Porous.", "Breakdown.", "Sensitivity.", "Caries."],
      ["hypomineralised", "post-eruptive breakdown", "sensitive"],
      [("Hypomineralised enamel", "normal thickness"), ("Soft, porous", None), ("Post-eruptive breakdown", None), ("Sensitive", "brushing, LA hard")], "Rapid caries", endColour="bad")

stack("u10-05", "dent-mih-management", "Managing MIH molars",
      "Planned extraction ideally around 8 to 10, after orthodontic advice (RCS guideline).",
      "From least to most: prevention, varnish, desensitising paste, early sealing; interim glass ionomer; composite or preformed metal crown; planned extraction.",
      ["Prevention.", "Interim GI.", "Definitive restoration.", "Planned extraction."],
      ["Prevention", "glass ionomer", "preformed metal crowns", "Planned extraction"],
      [("Prevention", "varnish, sealants"), ("Interim glass ionomer", None), ("Composite or PMC", None), ("Planned extraction", "~8–10 years")], "")

# u10-06 Safeguarding
radial("u10-06", "dent-abuse-categories", "Categories of child abuse",
       "Face, head and neck injuries feature in around half of physical abuse cases.",
       "Centre: child abuse. Arms: physical; emotional; sexual; neglect, including dental neglect.",
       ["Physical.", "Emotional.", "Sexual.", "Neglect."],
       ["physical", "emotional", "sexual", "neglect", "Dental neglect"],
       "Child abuse", [("Physical", "face, head, neck"), ("Emotional", None), ("Sexual", None), ("Neglect", "incl. dental neglect")])

chain("u10-06", "dent-dental-neglect-response", "Staged response to dental neglect (BSPD)",
      "Information sharing to protect a child is allowed and expected.",
      "A sequence: prevention and support; liaise with other professionals; refer to children's social care if no improvement.",
      ["Support.", "Liaise.", "Refer."],
      ["staged response", "prevention and support", "children's social care"],
      [("Prevention, support", None), ("Liaise", "health visitor, GP, school"), ("Still no improvement", None)], "Refer to children's social care", kind="sequence")

row("u10-06", "dent-disclosure", "If a child discloses",
    "If a child is in immediate danger, call 999.",
    "Three boxes: listen and record in the child's words without leading questions; never promise secrecy; discuss with the safeguarding lead and follow local procedures.",
    ["Listen, record.", "No secrets.", "Safeguarding lead."],
    ["child's words", "Do not promise to keep secrets", "safeguarding lead"],
    [("Listen, record", "child's own words", "a1"), ("No promise of secrecy", None, "a3"), ("Safeguarding lead", "local procedures", "a4")])

# u10-07 Additional needs
table("u10-07", "dent-additional-needs-risks", "Why oral disease matters more",
      "Prevention is the most important part of care; liaise with the medical team.",
      "Four rows: heart conditions or immunosuppression, infection dangerous; bleeding disorders, complex extractions; sugary medicines and soft diet, caries; anticonvulsants, gingival problems.",
      ["Heart, immunity.", "Bleeding.", "Caries.", "Gingiva."],
      ["congenital heart disease", "bleeding disorders", "sugary medicines", "anticonvulsants"],
      [("Heart disease, immunosuppression", "Infection dangerous"), ("Bleeding disorders", "Complex extractions"), ("Sugary medicines, soft diet", "Higher caries"), ("Some anticonvulsants", "Gingival problems")])

radial("u10-07", "dent-adapting-care", "Adapting care",
       "Refer to paediatric or special care dentistry for complex needs.",
       "Centre: reasonable adjustments. Arms: familiarisation visits, same team and room; visual schedules, social stories, Makaton; reduce sensory triggers; wheelchair access; sedation or GA by trained teams.",
       ["Familiarisation.", "Communication aids.", "Sensory.", "Wheelchair.", "Sedation, GA."],
       ["familiarisation visits", "social stories", "sensory triggers", "reasonable adjustments"],
       "Adapting care", [("Familiarisation visits", "same team, room"), ("Visual aids", "schedules, Makaton"), ("Fewer sensory triggers", None), ("Wheelchair", None), ("Sedation, GA", "trained teams")], offset=0)

table("u10-07", "dent-needs-law", "Law and consent",
      "Involve the child in decisions as much as possible.",
      "Three rows: Equality Act 2010, reasonable adjustments; younger children, parental responsibility; age 16 and over, Mental Capacity Act.",
      ["Equality Act.", "Parental responsibility.", "MCA from 16."],
      ["Equality Act 2010", "parental responsibility", "Mental Capacity Act"],
      [("Equality Act 2010", "Reasonable adjustments"), ("Younger children", "Parental responsibility"), ("Age 16+", "Mental Capacity Act")])

# u10-08 Growth
table("u10-08", "dent-ossification", "How facial bones grow",
      "Bones are also displaced as surrounding structures grow.",
      "Two rows: intramembranous, in fibrous tissue, skull vault, maxilla, most of the mandible; endochondral, replacing cartilage, cranial base.",
      ["Intramembranous.", "Endochondral."],
      ["intramembranous", "endochondral", "cranial base"],
      [("Intramembranous", "Vault, maxilla, mandible"), ("Endochondral", "Cranial base")])

table("u10-08", "dent-jaw-growth", "Maxilla and mandible growth",
      "The mandible grows for longer, especially in boys.",
      "Two columns. Maxilla: down and forwards, sutures and remodelling, displaced by cranial base, sinus enlarges. Mandible: down and forwards, condyle, ramus resorbed in front and added behind.",
      ["Maxilla.", "Mandible."],
      ["downwards and forwards", "condyle", "ramus", "maxillary sinus"],
      [("Maxilla", "Mandible"), ("Down and forwards", "Down and forwards"), ("Sutures, remodelling", "Condyle, ramus"), ("Stops earlier", "Grows longer")])

table("u10-08", "dent-growth-timing", "Why growth timing matters",
      "Girls' pubertal spurt comes about two years before boys'.",
      "Three rows: functional appliances, best in the pubertal spurt; Class III, late mandibular growth may worsen it; orthognathic surgery, after growth ends.",
      ["Functional appliances.", "Class III.", "Surgery."],
      ["pubertal growth spurt", "Functional appliances", "Class III", "Orthognathic surgery"],
      [("Functional appliance", "During pubertal spurt"), ("Class III", "Late growth may worsen"), ("Orthognathic surgery", "After growth ends")])

# u10-09 Occlusion development
table("u10-09", "dent-primary-occlusion", "Features of the primary dentition",
      "No spacing in the primary dentition predicts crowding later.",
      "Four rows: incisor spacing; primate spaces, mesial to upper canines and distal to lower; flush terminal plane or mesial step; upright incisors with deep bite that reduces.",
      ["Spacing.", "Primate spaces.", "Terminal plane.", "Deep bite."],
      ["spacing", "primate spaces", "flush terminal plane", "mesial step"],
      [("Incisor spacing", "Room for larger incisors"), ("Primate spaces", "Mesial U3, distal L3"), ("Terminal plane", "Flush or mesial step"), ("Deep bite", "Reduces with wear")])

chain("u10-09", "dent-mixed-dentition", "Through the mixed dentition",
      "The ugly duckling midline space closes as canines erupt.",
      "A sequence: first molars and lower incisors at about 6; incisors crowded at first; ugly duckling stage; canines and premolars use the leeway space; first molars settle into Class I.",
      ["6 years.", "Crowded incisors.", "Ugly duckling.", "Leeway space.", "Class I molars."],
      ["ugly duckling stage", "Leeway space", "Class I"],
      [("~6 years", "6s, lower incisors"), ("Incisors crowded", "lower erupt lingually"), ("Ugly duckling", "fanned, midline gap"), ("Leeway space used", "more in lower arch")],
      "Molars shift to Class I", kind="sequence")

radial("u10-09", "dent-development-concerns", "When to investigate development",
       "Early primary molar loss can cause space loss.",
       "Centre: investigate. Arms: canine not palpable by 10–11; side-to-side asymmetry over 6 months; diastema over 3 mm or persisting after canines; retained or infraoccluded primary teeth, missing successors.",
       ["Canine.", "Asymmetry.", "Diastema.", "Retained teeth."],
       ["palpable", "Asymmetry", "midline diastema", "infraoccluded"],
       "Investigate", [("Canine not palpable", "by 10–11"), ("Asymmetry >6 months", None), ("Diastema >3 mm", "or persists"), ("Retained/infraoccluded", "missing successor")])

# u10-10 Classification
table("u10-10", "dent-angle", "Angle's molar classification",
      "Simple, but ignores crowding, vertical and transverse planes and skeletal pattern.",
      "Three rows: Class I, upper mesiobuccal cusp in the lower buccal groove; Class II, lower molar distal; Class III, lower molar mesial.",
      ["I.", "II.", "III."],
      ["Edward Angle", "buccal groove", "distal", "mesial"],
      [("Class I", "MB cusp in buccal groove"), ("Class II", "Lower molar distal"), ("Class III", "Lower molar mesial")])

table("u10-10", "dent-incisor-class", "British Standards incisor classification",
      "Division 2 often has a deep overbite.",
      "Four rows: Class I, lower edges at or below the upper cingulum plateau; Class II division 1, behind it, overjet increased; Class II division 2, behind it, upper centrals retroclined; Class III, in front of it, overjet reduced or reversed.",
      ["I.", "II/1.", "II/2.", "III."],
      ["cingulum plateau", "Class II division 1", "Class II division 2", "reversed overjet"],
      [("Class I", "At cingulum plateau"), ("Class II div 1", "Behind; overjet ↑"), ("Class II div 2", "Behind; centrals retroclined"), ("Class III", "In front; overjet ↓ or reversed")])

radial("u10-10", "dent-full-diagnosis", "A full orthodontic diagnosis",
       "Combine incisor, molar and skeletal relationships with these features.",
       "Centre: diagnosis. Arms: anteroposterior skeletal pattern (ANB); vertical (lower face height, FMPA); transverse (asymmetry, crossbites); crowding and spacing; overbite, open bite, centrelines.",
       ["AP.", "Vertical.", "Transverse.", "Crowding.", "Overbite."],
       ["Anteroposterior", "Vertical", "Transverse", "ANB angle", "centrelines"],
       "Diagnosis", [("AP skeletal", "ANB"), ("Vertical", "face height, FMPA"), ("Transverse", "asymmetry, crossbite"), ("Crowding, spacing", None), ("Overbite, centrelines", None)], offset=0)

# u10-11 IOTN
stack("u10-11", "dent-dhc-grades", "IOTN Dental Health Component",
      "Grade the single worst feature, checked in MOCDO order.",
      "From 5 down to 1: 5, very great need, e.g. overjet over 9 mm, impeded eruption, cleft; 4, great need, e.g. overjet 6.1–9 mm, crossbite with over 2 mm displacement; 3, borderline; 2, little need; 1, no need.",
      ["5.", "4.", "3.", "2.", "1."],
      ["Dental Health Component", "MOCDO", "very great need", "grade 5"],
      [("Grade 5", "overjet >9 mm, impeded eruption, cleft"), ("Grade 4", "overjet 6.1–9 mm; crossbite >2 mm shift"), ("Grade 3", "borderline"), ("Grade 2", "little need"), ("Grade 1", "no need")], "")

radial("u10-11", "dent-mocdo", "MOCDO: the order to check",
       "Brook and Shaw, 1989.",
       "Centre: worst feature. Arms: missing teeth; overjet; crossbite; displacement of contact points; overbite.",
       ["Missing.", "Overjet.", "Crossbite.", "Displacement.", "Overbite."],
       ["MOCDO", "Overjet", "Crossbite", "contact points", "Overbite"],
       "Worst feature", [("M: missing", None), ("O: overjet", None), ("C: crossbite", None), ("D: displacement", "contact points"), ("O: overbite", None)], offset=0)

table("u10-11", "dent-nhs-ortho-eligibility", "NHS orthodontic eligibility (under 18)",
      "Patients also need good oral hygiene and motivation. IOTN measures need, not complexity (PAR does that).",
      "Three rows: DHC 4 or 5, eligible; DHC 3, eligible only with Aesthetic Component 6 or more; DHC 1 or 2, not normally.",
      ["4–5: yes.", "3: if AC 6+.", "1–2: no."],
      ["DHC grades 4 and 5", "AC is 6 or more", "good oral hygiene"],
      [("DHC 4–5", "Eligible"), ("DHC 3", "Only if AC ≥ 6"), ("DHC 1–2", "Not normally")])

# u10-12 Assessment
radial("u10-12", "dent-ortho-history", "The orthodontic history",
       "Fixed appliances need excellent oral hygiene.",
       "Centre: history. Arms: concerns and motivation (child or parent?); medical, bleeding disorders, bisphosphonates, nickel and latex allergy; dental history; habits such as digit sucking; growth stage.",
       ["Concerns.", "Medical.", "Dental.", "Habits.", "Growth."],
       ["patient's concerns", "nickel", "digit sucking", "growth stage"],
       "Orthodontic history", [("Concerns", "child or parent?"), ("Medical", "nickel, latex"), ("Dental", "caries, trauma"), ("Habits", "digit sucking"), ("Growth stage", None)], offset=0)

table("u10-12", "dent-ortho-exam", "Orthodontic examination",
      "Assess the TMJ: pain, clicking and opening.",
      "Three rows: extraoral, skeletal pattern in three planes, symmetry, lip competence, nasolabial angle, smile; each arch, crowding, inclinations, canines; teeth together, overjet, overbite, centrelines, molars, crossbites, displacement.",
      ["Extraoral.", "Each arch.", "Teeth together."],
      ["Extraoral", "lip competence", "nasolabial angle", "displacement on closure"],
      [("Extraoral", "Skeletal, lips, smile"), ("Each arch", "Crowding, inclinations"), ("Teeth together", "OJ, OB, crossbites")])

chain("u10-12", "dent-ortho-records", "From records to plan",
      "Discuss options including no treatment, risks and retention.",
      "A sequence: models or scans and photographs; justified radiographs (panoramic, lateral ceph); IOTN; problem list; treatment aims and options.",
      ["Records.", "Radiographs.", "IOTN.", "Problem list.", "Aims."],
      ["Study models", "lateral cephalogram", "problem list", "aims"],
      [("Models, photos", None), ("Radiographs", "panoramic, ceph"), ("IOTN", None), ("Problem list", None)], "Aims and options", kind="sequence")

# u10-13 Removable, functional
radial("u10-13", "dent-arab", "ARAB: parts of a removable appliance",
       "Removable appliances can only tip teeth.",
       "Centre: removable appliance. Arms: active components; retention (Adams clasps); anchorage; baseplate.",
       ["Active.", "Retention.", "Anchorage.", "Baseplate."],
       ["ARAB", "Adams clasps", "Anchorage", "Baseplate"],
       "Removable appliance", [("Active", "springs, screws"), ("Retention", "Adams clasps"), ("Anchorage", "resists unwanted movement"), ("Baseplate", "acrylic")])

table("u10-13", "dent-twin-block-effects", "What a Twin Block does",
      "Best during the pubertal growth spurt; often followed by fixed appliances.",
      "Three rows: upper incisors retroclined; lower incisors proclined; some restraint of maxillary growth. Effects are mainly dentoalveolar.",
      ["Upper retroclined.", "Lower proclined.", "Maxillary restraint."],
      ["Twin Block", "dentoalveolar", "retroclining", "proclining"],
      [("Upper incisors", "Retroclined"), ("Lower incisors", "Proclined"), ("Maxilla", "Some growth restraint")])

table("u10-13", "dent-appliance-evidence", "What the evidence says",
      "Poor wear is the commonest reason for failure.",
      "Two rows: early functional treatment then later treatment offers little advantage over one adolescent course; early overjet reduction may reduce incisor trauma.",
      ["Two-phase: little gain.", "Early: less trauma."],
      ["Randomised trials", "incisor trauma", "single course"],
      [("Early + later treatment", "Little advantage"), ("Early overjet reduction", "May reduce trauma")])

# u10-14 Fixed appliances
table("u10-14", "dent-tooth-movement", "Pressure and tension sides",
      "Light continuous forces move teeth about 1 mm a month; heavy forces cause hyalinisation.",
      "Two columns. Pressure side: PDL compressed, osteoclasts resorb bone. Tension side: PDL stretched, osteoblasts lay down bone.",
      ["Pressure: resorb.", "Tension: deposit."],
      ["pressure side", "tension side", "osteoclasts", "osteoblasts", "hyalinisation"],
      [("Pressure side", "Tension side"), ("PDL compressed", "PDL stretched"), ("Osteoclasts resorb", "Osteoblasts deposit")])

chain("u10-14", "dent-heavy-force", "Why heavy forces backfire",
      "RANKL and prostaglandins control remodelling.",
      "A chain: heavy force; PDL crushed; hyalinisation; movement delayed and root resorption increased.",
      ["Heavy force.", "PDL crushed.", "Hyalinisation.", "Delay, resorption."],
      ["Light, continuous forces", "hyalinisation", "root resorption"],
      [("Heavy force", None), ("PDL crushed", None), ("Hyalinisation", None)], "Slower movement, root resorption", endColour="bad")

radial("u10-14", "dent-fixed-risks", "Risks of fixed appliances",
       "Explain as part of consent; fluoride mouthwash and excellent brushing.",
       "Centre: fixed appliance risks. Arms: white spot lesions; root resorption; gingivitis and recession; relapse; ulceration and allergy.",
       ["Demineralisation.", "Root resorption.", "Gingivitis.", "Relapse.", "Ulcers, allergy."],
       ["Enamel demineralisation", "Root resorption", "Gingivitis", "Relapse"],
       "Fixed appliance risks", [("White spot lesions", None), ("Root resorption", None), ("Gingivitis, recession", None), ("Relapse", None), ("Ulcers, allergy", None)], offset=0)

# u10-15 Retention
radial("u10-15", "dent-relapse-causes", "Why teeth relapse",
       "Little's studies: lower incisor alignment worsened in most after retention ended.",
       "Centre: relapse. Arms: periodontal and supracrestal fibre recoil; soft tissue pressures; continued growth; age changes.",
       ["Fibres.", "Soft tissues.", "Growth.", "Age."],
       ["supracrestal fibres", "soft tissue pressures", "facial growth", "age changes"],
       "Relapse", [("Fibre recoil", "supracrestal, rotations"), ("Soft tissue pressure", "lips, tongue"), ("Continued growth", None), ("Age changes", "lower crowding")])

table("u10-15", "dent-retainer-types", "Types of retainer",
      "Cochrane: insufficient evidence to favour one type.",
      "Three rows: vacuum-formed, cheap and aesthetic; Hawley, acrylic and labial bow, allows settling; bonded wire, for poor stability, can break unnoticed.",
      ["Vacuum-formed.", "Hawley.", "Bonded."],
      ["Vacuum-formed retainers", "Hawley retainers", "Bonded (fixed) retainers"],
      [("Vacuum-formed", "Cheap, clear"), ("Hawley", "Allows settling"), ("Bonded wire", "Poor stability; may break")])

chain("u10-15", "dent-retention-plan", "Planning retention",
      "Patients take responsibility for their retainers; dentists check bonded ones.",
      "A sequence: plan retention from the start and in consent; full-time wear at first; then nights; long-term, often lifelong, part-time wear.",
      ["Plan.", "Full time.", "Nights.", "Lifelong."],
      ["long-term", "full time", "at night"],
      [("Plan at consent", None), ("Full time at first", None), ("Then nights", None)], "Long-term, often lifelong", kind="sequence")

# u10-16 Interceptive
chain("u10-16", "dent-pdc-pathway", "A palatally displaced canine",
      "RCS guideline: extract the primary canine at about 10–13 if uncrowded.",
      "A chain: canine not palpable by 10–11; localise by parallax; extract the primary canine if uncrowded; review with radiographs at about 12 months; if no improvement, refer for exposure and orthodontics.",
      ["Not palpable.", "Localise.", "Extract primary canine.", "Review.", "Refer."],
      ["palatally displaced", "parallax", "extraction of the primary canine", "12 months"],
      [("Not palpable at 10–11", None), ("Localise by parallax", None), ("Extract primary canine", "no crowding"), ("Review at ~12 months", "radiographs")], "No better: exposure + orthodontics")

table("u10-16", "dent-interceptive-crossbites", "Crossbites and habits",
      "Early correction can prevent wear and asymmetric growth.",
      "Three rows: anterior crossbite of one incisor, removable appliance if overbite will hold; posterior crossbite with displacement, early expansion; digit sucking, stop before permanent incisors erupt.",
      ["Anterior crossbite.", "Posterior crossbite.", "Digit sucking."],
      ["anterior crossbite", "posterior crossbite", "mandibular displacement", "Digit sucking"],
      [("Anterior crossbite (1 tooth)", "Removable, if overbite"), ("Posterior + displacement", "Early expansion"), ("Digit sucking", "Stop early")])

table("u10-16", "dent-balancing-compensating", "Balancing and compensating extractions",
      "First permanent molars are best extracted as the lower 7 bifurcation forms (8–10 years).",
      "Two rows: balancing, the same tooth on the opposite side, e.g. primary canines to protect the centreline; compensating, the same tooth in the opposing arch.",
      ["Balancing.", "Compensating."],
      ["Balancing extraction", "compensating extraction", "centreline shift", "bifurcation is forming"],
      [("Balancing", "Same tooth, other side"), ("Compensating", "Same tooth, opposing arch")])

# u10-17 Cleft
table("u10-17", "dent-cleft-origins", "Two origins of clefts",
      "About 1 in 700 UK births; multifactorial, with smoking and some medicines.",
      "Two rows: cleft lip with or without palate, failure of facial process fusion around week 6; isolated cleft palate, later failure of palatal shelf fusion.",
      ["Lip ± palate.", "Palate alone."],
      ["1 in 700", "facial processes", "palatal shelves", "multifactorial"],
      [("Cleft lip ± palate", "Facial processes, ~week 6"), ("Isolated cleft palate", "Palatal shelves, later")])

chain("u10-17", "dent-cleft-timeline", "Cleft care timeline",
      "Regional cleft centres; the GDP provides prevention and routine care.",
      "A sequence: lip repair in the first months; palate repair around one year; orthodontics then alveolar bone graft in the mixed dentition before the canine erupts; orthognathic surgery after growth if needed.",
      ["Lip.", "Palate.", "Bone graft.", "Orthognathic."],
      ["Lip repair", "palate repair", "Alveolar bone grafting", "orthognathic surgery"],
      [("Lip repair", "first months"), ("Palate repair", "~1 year"), ("Alveolar bone graft", "before canine erupts")], "Orthognathic surgery after growth", kind="sequence")

radial("u10-17", "dent-cleft-dental", "Dental problems with clefts",
       "Scarring after surgery restricts maxillary growth.",
       "Centre: cleft. Arms: missing, extra or malformed teeth near the cleft; enamel defects and caries; maxillary growth restriction, Class III and crossbites; alveolar bone deficiency.",
       ["Teeth.", "Enamel.", "Growth.", "Bone."],
       ["upper lateral incisor", "Enamel defects", "Maxillary growth restriction", "Alveolar bone deficiency"],
       "Cleft", [("Missing/extra teeth", "upper lateral"), ("Enamel defects, caries", None), ("Maxilla restricted", "Class III, crossbites"), ("Alveolar bone deficient", None)])

B.save()
