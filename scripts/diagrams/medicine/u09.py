"""Medicine school 9, musculoskeletal, skin and special senses."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("medicine", "u09")


def spread(arms, offset=0):
    n = len(arms)
    for i, a in enumerate(arms):
        a["dir"] = round(offset + i * 360 / n)
    return arms


# u09-01 OA
B.mk("u09-01", "med-oa-loss", "blocks", "OA on X-ray: LOSS",
     "X-ray severity correlates poorly with symptoms, and NICE diagnoses OA clinically in people over 45.",
     "Four boxes spelling LOSS: loss of joint space; osteophytes; subchondral sclerosis; subchondral cysts.",
     ["Loss of joint space.", "Osteophytes.", "Subchondral sclerosis.", "Subchondral cysts."],
     terms=["LOSS", "loss of joint space", "osteophytes", "subchondral sclerosis", "subchondral cysts"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "L", "note": "loss of joint space", "col": 0, "row": 0, "colour": "a1"},
             {"label": "O", "note": "osteophytes", "col": 1, "row": 0, "colour": "a3"},
             {"label": "S", "note": "subchondral sclerosis", "col": 2, "row": 0, "colour": "a4"},
             {"label": "S", "note": "subchondral cysts", "col": 3, "row": 0, "colour": "a5"}])

B.mk("u09-01", "med-oa-ladder", "process", "Managing osteoarthritis",
     "Exercise and weight loss are the treatment, not optional extras; drugs are adjuncts.",
     "A chain: core treatment for everyone, information, therapeutic exercise and weight loss; topical NSAID for the knee; oral NSAID at the lowest dose for the shortest time with gastroprotection; intra-articular steroid for flares; joint replacement if quality of life is still substantially affected.",
     ["Information, exercise, weight loss.", "Topical NSAID.", "Oral NSAID with gastroprotection.", "Steroid injection for flares.", "Joint replacement."],
     terms=["Core treatment", "exercise", "weight loss", "topical NSAIDs", "Intra-articular corticosteroid", "joint replacement"],
     kind="chain",
     steps=[{"label": "Core", "note": "info, exercise, weight"}, {"label": "Topical NSAID", "note": "knee"}, {"label": "Oral NSAID", "note": "+ gastroprotection"},
            {"label": "Steroid injection", "note": "flares"}, {"label": "Replacement"}],
     end="Not routinely: paracetamol alone, weak opioids, glucosamine, lavage")

# u09-02 RA
B.mk("u09-02", "med-oa-ra", "blocks", "Osteoarthritis or rheumatoid arthritis?",
     "Morning stiffness is the quickest discriminator: under 30 minutes in OA, over 30 in RA.",
     "Two columns compared. OA: pain on use, stiffness under 30 minutes, bony swelling, DIP and PIP (Heberden's, Bouchard's nodes), X-ray LOSS. RA: symmetrical small-joint polyarthritis (MCP, PIP, MTP), stiffness over 30 minutes, soft swelling, rheumatoid factor and anti-CCP, erosions.",
     ["OA: use-related, short stiffness, DIP.", "RA: symmetrical small joints, long stiffness, MCP, antibodies."],
     terms=["symmetrical polyarthritis", "morning stiffness over 30 minutes", "anti-CCP", "erosions"],
     cols=3, rows=4, cover=True, rowH=56, narrowGrid=True, narrowRowH=72,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"}, {"label": "OA", "col": 1, "row": 0, "colour": "a1"}, {"label": "RA", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Stiffness", "col": 0, "row": 1, "colour": "muted"}, {"label": "<30 min", "col": 1, "row": 1, "colour": "a1"}, {"label": ">30 min", "col": 2, "row": 1, "colour": "a4"},
             {"label": "Joints", "col": 0, "row": 2, "colour": "muted"}, {"label": "DIP, PIP, knee, hip", "col": 1, "row": 2, "colour": "a1"}, {"label": "MCP, PIP, MTP, symmetrical", "col": 2, "row": 2, "colour": "a4"},
             {"label": "Tests", "col": 0, "row": 3, "colour": "muted"}, {"label": "clinical; X-ray LOSS", "col": 1, "row": 3, "colour": "a1"}, {"label": "RF, anti-CCP; erosions", "col": 2, "row": 3, "colour": "a4"}])

B.mk("u09-02", "med-ra-t2t", "process", "Treat to target in RA",
     "Start methotrexate within three months and escalate monthly until remission or low activity.",
     "A cycle: start conventional DMARD, usually methotrexate, with steroid bridging if needed; measure DAS28 monthly; at target? if not, escalate: combination DMARDs, then biological or targeted synthetic DMARD.",
     ["Methotrexate early.", "Measure DAS28.", "Escalate until target."],
     terms=["methotrexate", "Treat to target", "DAS28", "biological", "targeted synthetic"],
     kind="cycle",
     steps=[{"label": "DMARD", "note": "methotrexate ± bridging"}, {"label": "Review monthly", "note": "DAS28"},
            {"label": "Not at target?"}, {"label": "Escalate", "note": "combination → biologic, JAK"}])

# u09-03 Gout
B.mk("u09-03", "med-crystals", "blocks", "Gout or pseudogout: the crystals",
     "Always send aspirate for Gram stain and culture too: crystals and infection can coexist.",
     "Two columns. Gout: monosodium urate, needle-shaped, negatively birefringent; classic big toe. Pseudogout: calcium pyrophosphate, rhomboid, positively birefringent; knee or wrist in older people.",
     ["Gout: needle-shaped, negative birefringence.", "Pseudogout: rhomboid, positive birefringence."],
     terms=["monosodium urate", "negatively birefringent", "Calcium pyrophosphate", "positively birefringent", "rhomboid"],
     cols=2, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "Gout", "col": 0, "row": 0, "colour": "a4"}, {"label": "Pseudogout (CPPD)", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Urate: needles, negative", "col": 0, "row": 1, "colour": "a4"}, {"label": "CPP: rhomboids, positive", "col": 1, "row": 1, "colour": "a1"},
             {"label": "Big toe; high urate", "col": 0, "row": 2, "colour": "a4"}, {"label": "Knee, wrist; older", "col": 1, "row": 2, "colour": "a1"}])

B.mk("u09-03", "med-gout-plan", "process", "Treating gout now and later",
     "Start urate-lowering therapy with flare prophylaxis, because attacks can flare at first.",
     "A chain: acute attack, NSAID, colchicine or short steroid, plus rest, ice and elevation; recheck urate two weeks after it settles; urate-lowering therapy (allopurinol or febuxostat) for recurrent attacks, tophi, CKD or erosions, titrated to target; colchicine or NSAID prophylaxis when starting.",
     ["Acute: NSAID, colchicine or steroid.", "Recheck urate after 2 weeks.", "ULT titrated to target.", "Prophylaxis when starting ULT."],
     terms=["colchicine", "Urate-lowering therapy", "allopurinol", "febuxostat", "prophylaxis"],
     kind="chain",
     steps=[{"label": "Acute attack", "note": "NSAID, colchicine, steroid"}, {"label": "Recheck urate", "note": "2 weeks later"},
            {"label": "Allopurinol", "note": "titrate to target"}, {"label": "Cover with colchicine", "note": "while starting"}])

# u09-04 Spondyloarthropathy
B.mk("u09-04", "med-spa-features", "radial", "Shared features of the spondyloarthropathies",
     "Seronegative: rheumatoid factor is negative; HLA-B27 is the shared link.",
     "HLA-B27 in the centre with five arms: sacroiliitis and spinal inflammation; enthesitis (such as the Achilles); dactylitis; asymmetrical large-joint oligoarthritis; anterior uveitis, psoriasis and inflammatory bowel disease.",
     ["Sacroiliitis.", "Enthesitis.", "Dactylitis.", "Asymmetrical oligoarthritis.", "Uveitis, psoriasis, IBD."],
     terms=["HLA-B27", "Sacroiliitis", "enthesitis", "dactylitis", "anterior uveitis"],
     count=6, centre={"label": "HLA-B27", "note": "seronegative"},
     arms=spread([{"label": "Sacroiliitis", "note": "inflammatory back pain"}, {"label": "Enthesitis", "note": "Achilles"},
                  {"label": "Dactylitis", "note": "sausage digit"}, {"label": "Oligoarthritis", "note": "asymmetrical, large"},
                  {"label": "Uveitis, psoriasis, IBD"}]))

B.mk("u09-04", "med-back-pain-type", "blocks", "Inflammatory or mechanical back pain?",
     "Inflammatory back pain in a young adult should prompt referral for axial spondyloarthritis.",
     "Two columns. Inflammatory: onset under 40, gradual, morning stiffness, better with exercise, worse with rest, night pain. Mechanical: any age, often sudden, worse with activity, better with rest.",
     ["Inflammatory: young, gradual, morning stiffness, better with exercise.", "Mechanical: worse with use, better with rest."],
     terms=["inflammatory back pain", "onset under 40", "morning stiffness"],
     cols=2, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Inflammatory", "note": "under 40, gradual, morning stiffness, eases with exercise", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Mechanical", "note": "any age, worse with activity, eases with rest", "col": 1, "row": 0, "colour": "a1"}])

# u09-05 SLE and CTD
B.mk("u09-05", "med-sle-tests", "blocks", "Lupus blood tests",
     "ANA is a screening test; anti-dsDNA and complement track activity.",
     "Three boxes. ANA: sensitive but not specific. Anti-dsDNA: specific, rises with activity. Complement C3 and C4: low in active disease. Plus urinalysis for blood and protein to catch nephritis.",
     ["ANA: sensitive.", "Anti-dsDNA: specific, tracks activity.", "Low C3, C4 in flares.", "Urine for nephritis."],
     terms=["ANA", "anti-dsDNA", "C3 and C4", "urinalysis"],
     cols=4, rows=1, cover=True, rowH=140,
     blocks=[{"label": "ANA", "note": "sensitive, not specific", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Anti-dsDNA", "note": "specific; tracks activity", "col": 1, "row": 0, "colour": "a4"},
             {"label": "C3, C4", "note": "low when active", "col": 2, "row": 0, "colour": "a3"},
             {"label": "Urine dip", "note": "blood, protein: nephritis", "col": 3, "row": 0, "colour": "bad"}])

B.mk("u09-05", "med-ctd-antibodies", "blocks", "Connective tissue diseases and their antibodies",
     "Anti-Ro in pregnancy risks congenital heart block in the baby.",
     "Four rows. Limited systemic sclerosis (CREST): anti-centromere. Diffuse systemic sclerosis: anti-Scl-70, lung fibrosis. Sjögren's: anti-Ro and anti-La, dry eyes and mouth. Dermatomyositis: proximal weakness, heliotrope rash, Gottron's papules, cancer link.",
     ["Limited scleroderma: anti-centromere.", "Diffuse: anti-Scl-70.", "Sjögren's: anti-Ro, anti-La.", "Dermatomyositis: rash, cancer link."],
     terms=["Systemic sclerosis", "anti-centromere", "anti-Scl-70", "Sjögren's syndrome", "anti-Ro", "heliotrope rash", "Gottron's papules"],
     cols=2, rows=4, cover=True, rowH=60, narrowGrid=True, narrowRowH=76,
     blocks=[{"label": "Limited scleroderma (CREST)", "col": 0, "row": 0, "colour": "a1"}, {"label": "anti-centromere", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Diffuse scleroderma", "col": 0, "row": 1, "colour": "a3"}, {"label": "anti-Scl-70; lung fibrosis", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Sjögren's", "col": 0, "row": 2, "colour": "a4"}, {"label": "anti-Ro, anti-La; dry eyes, mouth", "col": 1, "row": 2, "colour": "a4"},
             {"label": "Dermatomyositis", "col": 0, "row": 3, "colour": "a5"}, {"label": "heliotrope, Gottron's; cancer", "col": 1, "row": 3, "colour": "a5"}])

# u09-06 Vasculitis, PMR
B.mk("u09-06", "med-vasculitis-size", "blocks", "Vasculitis by vessel size",
     "Small-vessel vasculitis can wreck kidneys silently: dip the urine.",
     "Three rows. Large: giant cell arteritis, Takayasu. Medium: polyarteritis nodosa (hepatitis B), Kawasaki disease. Small: ANCA-associated (GPA with PR3, MPA with MPO, EGPA), with glomerulonephritis and lung haemorrhage.",
     ["Large: GCA, Takayasu.", "Medium: PAN, Kawasaki.", "Small: ANCA vasculitis."],
     terms=["Large vessel", "Medium vessel", "Small vessel", "polyarteritis nodosa", "Kawasaki disease", "ANCA-associated vasculitis"],
     cols=2, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "Large", "col": 0, "row": 0, "colour": "a1"}, {"label": "GCA, Takayasu", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Medium", "col": 0, "row": 1, "colour": "a3"}, {"label": "PAN (hep B), Kawasaki", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Small", "col": 0, "row": 2, "colour": "a4"}, {"label": "ANCA: GPA (PR3), MPA (MPO), EGPA", "col": 1, "row": 2, "colour": "a4"}])

B.mk("u09-06", "med-pmr-gca", "blocks", "Polymyalgia rheumatica and giant cell arteritis",
     "Up to a fifth of people with PMR develop GCA, so warn them about headache and visual symptoms.",
     "Two columns, both over 50 with raised ESR and CRP. PMR: bilateral shoulder and pelvic girdle pain and stiffness, morning stiffness over 45 minutes; rapid response to low-dose prednisolone, tapered over 1–2 years. GCA: new headache, scalp tenderness, jaw claudication, visual disturbance; high-dose steroids immediately to save sight.",
     ["PMR: girdle stiffness; low-dose steroid.", "GCA: headache, jaw claudication; high-dose steroid now."],
     terms=["Polymyalgia rheumatica", "shoulder and pelvic girdle", "low-dose", "scalp tenderness", "jaw claudication"],
     cols=2, rows=2, cover=True, rowH=110, narrowGrid=True, narrowRowH=130,
     blocks=[{"label": "PMR", "note": "shoulder and pelvic girdle stiffness >45 min", "col": 0, "row": 0, "colour": "a1"},
             {"label": "GCA", "note": "headache, scalp tender, jaw claudication, vision", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Low-dose prednisolone; slow taper", "col": 0, "row": 1, "colour": "a1"},
             {"label": "High-dose steroid now: sight at risk", "col": 1, "row": 1, "colour": "bad"}])

# u09-07 Septic arthritis
B.mk("u09-07", "med-hot-joint", "process", "The acute hot swollen joint",
     "Treat as septic until proven otherwise; never inject steroid into it.",
     "A chain: assume septic; aspirate before antibiotics if no delay, for Gram stain, culture, crystals and cell count; blood cultures; empirical IV antibiotics (immediately if septic); orthopaedic washout.",
     ["Assume septic.", "Aspirate: Gram, culture, crystals.", "Blood cultures.", "IV antibiotics.", "Washout."],
     terms=["acute hot swollen joint", "Aspirate the joint", "blood cultures", "intravenous antibiotics", "washout"],
     kind="chain",
     steps=[{"label": "Assume septic"}, {"label": "Aspirate", "note": "Gram, culture, crystals"}, {"label": "Blood cultures"},
            {"label": "IV antibiotics"}, {"label": "Washout", "note": "orthopaedics"}])

B.mk("u09-07", "med-septic-organisms", "blocks", "Who gets which organism in septic arthritis",
     "The patient may not be febrile, and early inflammatory markers can mislead.",
     "Three boxes: Staphylococcus aureus, commonest overall; Neisseria gonorrhoeae, sexually active young adults; Gram-negative organisms, older or immunosuppressed people.",
     ["Staph aureus: commonest.", "Gonococcus: young, sexually active.", "Gram-negatives: older, immunosuppressed."],
     terms=["Staphylococcus aureus", "Neisseria gonorrhoeae", "Gram-negative organisms", "prosthetic joint"],
     cols=3, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Staph. aureus", "note": "commonest", "col": 0, "row": 0, "colour": "a4"},
             {"label": "N. gonorrhoeae", "note": "sexually active young adults", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Gram-negatives", "note": "older, immunosuppressed", "col": 2, "row": 0, "colour": "a3"}])

# u09-08 Back pain
B.mk("u09-08", "med-back-flags", "blocks", "Back pain red flags",
     "Most back pain is non-specific and needs no imaging; these are the exceptions.",
     "Five rows pairing a pattern with a cause: bilateral sciatica, saddle anaesthesia, bladder or bowel change, cauda equina syndrome; cancer history, weight loss, over 50, night pain, malignancy; fever, injecting drug use, immunosuppression, infection; osteoporosis, steroids, trauma, fracture; young adult with inflammatory features, axial spondyloarthritis.",
     ["Saddle anaesthesia, bladder: cauda equina.", "Cancer history, night pain: malignancy.", "Fever, IVDU: infection.", "Steroids, trauma: fracture.", "Young, inflammatory: axial SpA."],
     terms=["Cauda equina syndrome", "saddle anaesthesia", "Malignancy", "Infection", "Fracture", "Inflammatory"],
     cols=2, rows=5, cover=True, rowH=52, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Saddle numbness, bladder, bilateral sciatica", "col": 0, "row": 0, "colour": "muted"}, {"label": "Cauda equina: emergency MRI", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Cancer history, weight loss, night pain", "col": 0, "row": 1, "colour": "muted"}, {"label": "Malignancy", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Fever, injecting drugs, immunosuppressed", "col": 0, "row": 2, "colour": "muted"}, {"label": "Infection", "col": 1, "row": 2, "colour": "a4"},
             {"label": "Osteoporosis, steroids, trauma", "col": 0, "row": 3, "colour": "muted"}, {"label": "Fracture", "col": 1, "row": 3, "colour": "a4"},
             {"label": "Young, inflammatory pattern", "col": 0, "row": 4, "colour": "muted"}, {"label": "Axial spondyloarthritis", "col": 1, "row": 4, "colour": "a3"}])

B.mk("u09-08", "med-back-dodont", "blocks", "Back pain and sciatica: NICE do and don't",
     "Many familiar drugs don't help sciatica and carry harms.",
     "Two columns. Do: stay active, exercise programmes, manual or psychological therapy with exercise, NSAID at lowest dose, STarT Back stratification. Don't: routine imaging, paracetamol alone, opioids for chronic pain; for sciatica, gabapentinoids, other antiepileptics, oral steroids, benzodiazepines.",
     ["Do: stay active, exercise, NSAID, STarT Back.", "Don't: routine imaging, opioids, gabapentinoids for sciatica."],
     terms=["STarT Back", "active", "exercise", "gabapentinoids", "benzodiazepines", "opioids"],
     cols=2, rows=1, cover=True, rowH=170,
     blocks=[{"label": "Do", "note": "stay active; exercise; NSAID short-term; STarT Back", "col": 0, "row": 0, "colour": "good"},
             {"label": "Don't", "note": "routine imaging; paracetamol alone; opioids; gabapentinoids, steroids, benzos for sciatica", "col": 1, "row": 0, "colour": "bad"}])

# u09-09 Fractures
B.mk("u09-09", "med-fracture-describe", "blocks", "Describing a fracture",
     "Say it in this order so the listener can picture it.",
     "Five boxes in order: bone and site; pattern (transverse, oblique, spiral, comminuted); displacement, angulation and rotation; open or closed; joint involvement.",
     ["Bone and site.", "Pattern.", "Displacement.", "Open or closed.", "Joint involvement."],
     terms=["transverse, oblique, spiral, comminuted", "displacement", "open or closed", "joint involvement"],
     cols=5, rows=1, cover=True, rowH=130,
     blocks=[{"label": "Bone, site", "col": 0, "row": 0, "colour": "a1"}, {"label": "Pattern", "note": "transverse, oblique, spiral, comminuted", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Displacement", "note": "angulation, rotation", "col": 2, "row": 0, "colour": "a4"}, {"label": "Open or closed", "col": 3, "row": 0, "colour": "bad"},
             {"label": "Joint involved?", "col": 4, "row": 0, "colour": "a5"}])

B.mk("u09-09", "med-fracture-emergencies", "blocks", "Two fracture emergencies",
     "Compartment syndrome: pain out of proportion and pain on passive stretch come before pulses are lost.",
     "Two columns. Open fracture: IV antibiotics ideally within an hour, photograph, saline-soaked dressing, splint, neurovascular check, tetanus. Compartment syndrome: after tibial or forearm fractures, pain out of proportion, pain on passive stretch; emergency fasciotomy.",
     ["Open fracture: antibiotics within an hour, cover, splint.", "Compartment syndrome: pain on passive stretch; fasciotomy."],
     terms=["Open fracture", "within an hour", "Compartment syndrome", "Pain out of proportion"],
     cols=2, rows=1, cover=True, rowH=160,
     blocks=[{"label": "Open fracture", "note": "IV antibiotics ≤1 h; photo; saline dressing; splint", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Compartment syndrome", "note": "pain out of proportion, on passive stretch; fasciotomy", "col": 1, "row": 0, "colour": "bad"}])

B.mk("u09-09", "med-common-fractures", "blocks", "Three common fractures",
     "Every fragility fracture should prompt a bone health assessment.",
     "Three boxes. Hip: older person after a fall, shortened externally rotated leg, surgery day of or after admission. Distal radius (Colles'): dorsal displacement after fall on outstretched hand. Scaphoid: snuffbox tenderness, X-ray may be normal, risk of avascular necrosis.",
     ["Hip: shortened, externally rotated.", "Colles': dorsal displacement.", "Scaphoid: snuffbox; avascular necrosis."],
     terms=["Hip fracture", "externally rotated", "Distal radius", "Scaphoid", "anatomical snuffbox", "avascular necrosis"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Hip", "note": "shortened, externally rotated; surgery within a day", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Distal radius", "note": "Colles': dorsal displacement, FOOSH", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Scaphoid", "note": "snuffbox tender; AVN risk; may not show on X-ray", "col": 2, "row": 0, "colour": "a3"}])

# u09-10 Skin lesions
B.mk("u09-10", "med-lesion-terms", "blocks", "Primary skin lesions",
     "Give measurements: size cut-offs between small and large vary between textbooks.",
     "A grid: flat lesions, macule (small) and patch (large); raised solid, papule (small), nodule (large), plaque (flat-topped, broad); fluid-filled, vesicle (small), bulla (large), pustule (pus); transient, wheal.",
     ["Flat: macule, patch.", "Raised: papule, nodule, plaque.", "Fluid: vesicle, bulla, pustule.", "Transient: wheal."],
     terms=["Macule", "patch", "Papule", "nodule", "plaque", "Vesicle", "bulla", "pustule", "wheal"],
     cols=4, rows=3, cover=True, rowH=60, narrowGrid=True, narrowRowH=70,
     blocks=[{"label": "Flat", "col": 0, "row": 0, "colour": "muted"}, {"label": "Macule", "note": "small", "col": 1, "row": 0, "colour": "a1"}, {"label": "Patch", "note": "large", "col": 2, "row": 0, "colour": "a1"}, {"label": "", "col": 3, "row": 0, "colour": "muted"},
             {"label": "Raised", "col": 0, "row": 1, "colour": "muted"}, {"label": "Papule", "note": "small", "col": 1, "row": 1, "colour": "a3"}, {"label": "Nodule", "note": "large", "col": 2, "row": 1, "colour": "a3"}, {"label": "Plaque", "note": "flat-topped", "col": 3, "row": 1, "colour": "a3"},
             {"label": "Fluid", "col": 0, "row": 2, "colour": "muted"}, {"label": "Vesicle", "note": "small", "col": 1, "row": 2, "colour": "a4"}, {"label": "Bulla", "note": "large", "col": 2, "row": 2, "colour": "a4"}, {"label": "Pustule", "note": "pus", "col": 3, "row": 2, "colour": "a4"}])

B.mk("u09-10", "med-describe-rash", "process", "Describing a rash systematically",
     "Distribution first, then the individual lesion, then secondary changes.",
     "A chain: distribution (flexural, extensor, sun-exposed, dermatomal, symmetrical); site and size; shape and colour; surface and border; configuration; secondary changes such as scale, crust, erosion or ulcer.",
     ["Distribution.", "Site, size.", "Shape, colour.", "Surface, border.", "Secondary changes."],
     terms=["distribution", "site, size, shape, colour, surface, border", "scale", "crust", "ulcer"],
     kind="chain",
     steps=[{"label": "Distribution", "note": "flexural, extensor, dermatomal"}, {"label": "Site, size"}, {"label": "Shape, colour"},
            {"label": "Surface, border"}, {"label": "Secondary", "note": "scale, crust, ulcer"}])

# u09-11 Eczema, psoriasis
B.mk("u09-11", "med-eczema-psoriasis", "blocks", "Eczema or psoriasis?",
     "Look at where it is and at the edges: eczema is ill-defined and flexural; psoriasis well demarcated and extensor.",
     "Two columns. Atopic eczema: itchy, ill-defined, flexures in older children and adults, dry skin, filaggrin and atopy; emollients and topical steroids. Psoriasis: well-demarcated plaques with silvery scale, extensor surfaces, scalp, sacrum, nail pitting; vitamin D analogue with potent steroid, phototherapy, systemic drugs.",
     ["Eczema: flexural, itchy, ill-defined.", "Psoriasis: extensor, silvery scale, well demarcated."],
     terms=["Atopic eczema", "filaggrin", "flexures", "silvery scale", "extensor surfaces", "vitamin D analogue"],
     cols=2, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "Atopic eczema", "col": 0, "row": 0, "colour": "a1"}, {"label": "Psoriasis", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Flexures; itchy, ill-defined", "col": 0, "row": 1, "colour": "a1"}, {"label": "Extensors, scalp; silvery scale", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Emollients + steroid by site", "col": 0, "row": 2, "colour": "a1"}, {"label": "Steroid + vitamin D analogue", "col": 1, "row": 2, "colour": "a4"}])

B.mk("u09-11", "med-steroid-ladder", "blocks", "Topical steroid potency",
     "Match potency to severity and site: mild for the face, stronger for thick skin.",
     "Four steps rising in potency: mild (such as hydrocortisone 1%), face and flexures; moderate; potent; very potent, thick skin of palms and soles under specialist guidance.",
     ["Mild: face.", "Moderate.", "Potent: body flares.", "Very potent: palms, soles."],
     terms=["topical corticosteroids", "potency", "mild for the face"],
     cols=4, rows=1, cover=True, rowH=120,
     blocks=[{"label": "Mild", "note": "hydrocortisone 1%; face", "col": 0, "row": 0, "colour": "good"},
             {"label": "Moderate", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Potent", "note": "body flares", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Very potent", "note": "palms, soles", "col": 3, "row": 0, "colour": "bad"}])

# u09-12 Skin cancer
B.mk("u09-12", "med-skin-cancers", "blocks", "Three skin cancers",
     "Melanoma is the least common but causes most skin cancer deaths.",
     "Three boxes. BCC: commonest, pearly nodule with rolled edge and telangiectasia, slow, very rarely spreads. SCC: keratinising crusted nodule on sun-damaged skin, can metastasise. Melanoma: changing pigmented lesion, prognosis by Breslow thickness.",
     ["BCC: pearly, rolled edge.", "SCC: crusted, can spread.", "Melanoma: Breslow thickness."],
     terms=["Basal cell carcinoma", "rolled edge", "telangiectasia", "Squamous cell carcinoma", "Melanoma", "Breslow thickness"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "BCC", "note": "pearly, rolled edge, telangiectasia; slow", "col": 0, "row": 0, "colour": "a1"},
             {"label": "SCC", "note": "crusted, keratinising; can metastasise", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Melanoma", "note": "changing mole; Breslow thickness", "col": 2, "row": 0, "colour": "bad"}])

B.mk("u09-12", "med-seven-point", "blocks", "The weighted seven-point checklist, worked",
     "A score of 3 or more prompts a suspected cancer referral. Worked example: a mole that has grown (2) and is itchy (1) scores 3: refer.",
     "Two columns. Major features, 2 points each: change in size, irregular shape, irregular colour. Minor features, 1 point each: diameter 7 mm or more, inflammation, oozing, change in sensation. Example: grown plus itchy equals 3, refer.",
     ["Major (2 each): size, shape, colour change.", "Minor (1 each): ≥7 mm, inflamed, oozing, sensation.", "3 or more: refer."],
     terms=["Weighted seven-point checklist", "major features", "minor features", "irregular shape"],
     cols=2, rows=2, cover=True, rowH=100,
     blocks=[{"label": "Major: 2 points each", "note": "change in size, irregular shape, irregular colour", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Minor: 1 point each", "note": "≥7 mm, inflamed, oozing, altered sensation", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Grown (2) + itchy (1) = 3 → suspected cancer referral", "col": 0, "row": 1, "cs": 2, "colour": "bad"}])

# u09-13 Skin infections
B.mk("u09-13", "med-skin-infection-depth", "blocks", "Skin infections by depth",
     "Pain out of proportion to the signs means necrotising fasciitis until proven otherwise.",
     "Three layers from surface to deep. Impetigo: epidermis, honey-coloured crusts. Cellulitis: dermis and subcutis, spreading erythema, mark the edge. Necrotising fasciitis: fascia, pain out of proportion, rapid spread, toxicity; urgent surgical debridement.",
     ["Impetigo: surface, honey crusts.", "Cellulitis: dermis, spreading redness.", "Necrotising fasciitis: fascia, surgical emergency."],
     terms=["Impetigo", "honey-coloured crusts", "Cellulitis", "Necrotising fasciitis", "pain out of proportion"],
     cols=1, rows=3, cover=True, rowH=64,
     blocks=[{"label": "Impetigo: epidermis", "note": "honey-coloured crusts", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Cellulitis: dermis, subcutis", "note": "spreading erythema; mark the edge", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Necrotising fasciitis: fascia", "note": "pain out of proportion; debride urgently", "col": 0, "row": 2, "colour": "bad"}])

B.mk("u09-13", "med-viral-fungal-skin", "blocks", "Shingles, tinea and scabies",
     "A topical steroid on tinea can mask it: tinea incognito.",
     "Three boxes. Shingles: painful vesicles in one dermatome, not crossing the midline; antivirals early. Tinea: annular scaly patch with an active raised edge. Scabies: intense night itch, burrows in finger webs, wrists and genitals; treat the patient and all contacts.",
     ["Shingles: one dermatome.", "Tinea: annular, active edge.", "Scabies: burrows; treat contacts."],
     terms=["Herpes zoster", "dermatome", "Tinea", "tinea incognito", "Scabies", "burrows"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Shingles", "note": "one dermatome, not crossing midline", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Tinea", "note": "annular, scaly, active edge", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Scabies", "note": "night itch, burrows; treat contacts", "col": 2, "row": 0, "colour": "a4"}])

# u09-14 Urticaria and drug reactions
B.mk("u09-14", "med-urticaria-types", "blocks", "Urticaria and angioedema",
     "Angioedema without wheals: think ACE inhibitor or hereditary; antihistamines won't work.",
     "Three boxes. Acute urticaria, under 6 weeks: infection, drugs, food. Chronic spontaneous, over 6 weeks: usually no external cause; antihistamine, up-dosed, then omalizumab. Angioedema without wheals: ACE inhibitor or hereditary.",
     ["Acute: under 6 weeks, triggers.", "Chronic: over 6 weeks, spontaneous.", "Angioedema alone: ACE-i or hereditary."],
     terms=["Acute urticaria", "chronic spontaneous urticaria", "omalizumab", "Angioedema", "ACE inhibitor"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Acute (<6 weeks)", "note": "infection, drug, food", "col": 0, "row": 0, "colour": "a1"},
             {"label": "Chronic (>6 weeks)", "note": "spontaneous; H1 antihistamine → omalizumab", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Angioedema, no wheals", "note": "ACE inhibitor or hereditary", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u09-14", "med-drug-rashes", "blocks", "Drug reactions by severity",
     "Mucosal erosions or skin pain signal SJS or TEN: stop the drug and get specialist care urgently.",
     "Four boxes from least to most serious: fixed drug eruption, recurring at the same site; morbilliform eruption, 4–14 days after starting; DRESS, fever, facial swelling, eosinophilia, organ involvement; SJS and TEN, painful dusky skin, blisters, mucosal erosions.",
     ["Fixed drug eruption.", "Morbilliform: commonest.", "DRESS: eosinophilia, organs.", "SJS/TEN: mucosal erosions."],
     terms=["Fixed drug eruption", "Morbilliform", "DRESS", "Stevens-Johnson syndrome", "mucosal erosions"],
     cols=4, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Fixed drug eruption", "note": "same site each time", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Morbilliform", "note": "4–14 days; commonest", "col": 1, "row": 0, "colour": "a3"},
             {"label": "DRESS", "note": "fever, eosinophilia, liver", "col": 2, "row": 0, "colour": "a4"},
             {"label": "SJS / TEN", "note": "blisters, mucosal erosions", "col": 3, "row": 0, "colour": "bad"}])

# u09-15 Red eye
B.mk("u09-15", "med-red-eye", "blocks", "Red eye: benign or sight-threatening?",
     "Always measure visual acuity: reduced vision is a red flag.",
     "Two columns. Benign, vision normal: conjunctivitis (gritty, discharge), subconjunctival haemorrhage (painless red patch), episcleritis (mild, sectoral). Sight-threatening: acute angle-closure glaucoma (fixed mid-dilated pupil, hazy cornea), anterior uveitis (photophobia, ciliary flush), keratitis (fluorescein staining, contact lenses), scleritis (severe boring pain), chemical injury (irrigate first).",
     ["Benign: conjunctivitis, subconjunctival haemorrhage, episcleritis.", "Sight-threatening: glaucoma, uveitis, keratitis, scleritis, chemicals."],
     terms=["Conjunctivitis", "Subconjunctival haemorrhage", "Episcleritis", "Acute angle-closure glaucoma", "Anterior uveitis", "Keratitis", "Scleritis", "Chemical injury"],
     cols=2, rows=5, cover=True, rowH=52, narrowGrid=True, narrowRowH=64,
     blocks=[{"label": "Benign: vision normal", "col": 0, "row": 0, "colour": "good"}, {"label": "Sight-threatening: same day", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Conjunctivitis", "note": "gritty, discharge", "col": 0, "row": 1, "colour": "good"}, {"label": "Angle-closure glaucoma", "note": "fixed mid-dilated pupil", "col": 1, "row": 1, "colour": "bad"},
             {"label": "Subconjunctival bleed", "note": "painless; check BP", "col": 0, "row": 2, "colour": "good"}, {"label": "Anterior uveitis", "note": "photophobia, ciliary flush", "col": 1, "row": 2, "colour": "bad"},
             {"label": "Episcleritis", "note": "mild, sectoral", "col": 0, "row": 3, "colour": "good"}, {"label": "Keratitis", "note": "staining; contact lenses", "col": 1, "row": 3, "colour": "bad"},
             {"label": "", "col": 0, "row": 4, "colour": "muted"}, {"label": "Scleritis; chemical injury", "note": "boring pain; irrigate first", "col": 1, "row": 4, "colour": "bad"}])

B.mk("u09-15", "med-eye-flags", "radial", "Red eye red flags",
     "Any one of these needs same-day ophthalmology assessment.",
     "Red flags in the centre with eight arms: reduced vision; moderate or severe pain; photophobia; ciliary flush; abnormal pupil; hazy cornea; contact lens wear; trauma or chemical injury.",
     ["Reduced vision, pain, photophobia.", "Ciliary flush, abnormal pupil, hazy cornea.", "Contact lenses, trauma, chemicals."],
     terms=["Red flags", "reduced vision", "photophobia", "ciliary flush", "an abnormal pupil", "a hazy cornea", "contact lens"],
     count=9, centre={"label": "Same-day eye review"},
     arms=spread([{"label": "Reduced vision"}, {"label": "Moderate–severe pain"}, {"label": "Photophobia"}, {"label": "Ciliary flush"},
                  {"label": "Abnormal pupil"}, {"label": "Hazy cornea"}, {"label": "Contact lenses"}, {"label": "Trauma, chemical"}]))

# u09-16 Sudden visual loss
B.mk("u09-16", "med-vision-loss", "blocks", "Sudden loss of vision: painless or painful",
     "Painless and sudden is usually vascular or retinal; painful points to GCA, optic neuritis or glaucoma.",
     "Two columns. Painless: central retinal artery occlusion (cherry-red spot), amaurosis fugax (curtain, TIA), central retinal vein occlusion (stormy sunset), retinal detachment (flashes, floaters, curtain), vitreous haemorrhage, wet macular degeneration (distortion). Painful: giant cell arteritis, optic neuritis (pain on eye movement), acute angle-closure glaucoma.",
     ["Painless: CRAO, amaurosis, CRVO, detachment, vitreous bleed, wet AMD.", "Painful: GCA, optic neuritis, angle closure."],
     terms=["Central retinal artery occlusion", "cherry-red spot", "Amaurosis fugax", "Retinal detachment", "Wet age-related macular degeneration", "Optic neuritis", "pain on eye movement"],
     cols=2, rows=4, cover=True, rowH=56, narrowGrid=True, narrowRowH=72,
     blocks=[{"label": "Painless", "col": 0, "row": 0, "colour": "a1"}, {"label": "Painful", "col": 1, "row": 0, "colour": "a4"},
             {"label": "CRAO: cherry-red spot", "note": "amaurosis fugax = TIA", "col": 0, "row": 1, "colour": "a1"}, {"label": "Giant cell arteritis", "note": "over 50; steroids now", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Detachment: flashes, floaters", "note": "CRVO: stormy sunset", "col": 0, "row": 2, "colour": "a1"}, {"label": "Optic neuritis", "note": "pain on eye movement", "col": 1, "row": 2, "colour": "a4"},
             {"label": "Wet AMD: distortion", "note": "vitreous haemorrhage", "col": 0, "row": 3, "colour": "a1"}, {"label": "Angle-closure glaucoma", "note": "haloes, fixed pupil", "col": 1, "row": 3, "colour": "a4"}])

B.mk("u09-16", "med-vision-exam", "process", "Examining sudden visual loss",
     "A relative afferent pupillary defect points to the optic nerve or a large retinal problem.",
     "A chain: visual acuity; pupils for a relative afferent pupillary defect; visual fields; fundus; blood pressure; ask about headache, jaw claudication and vascular risk.",
     ["Acuity.", "Pupils (RAPD).", "Fields.", "Fundus.", "BP and GCA questions."],
     terms=["visual acuity", "relative afferent pupillary defect", "fields", "fundus", "jaw claudication"],
     kind="chain",
     steps=[{"label": "Acuity"}, {"label": "Pupils", "note": "RAPD?"}, {"label": "Fields"}, {"label": "Fundus"}, {"label": "BP, GCA symptoms"}])

# u09-17 Glaucoma, cataract, diabetic eye
B.mk("u09-17", "med-diabetic-retinopathy", "blocks", "Grading diabetic eye disease",
     "Maculopathy causes most visual loss; screening starts at 12.",
     "Four boxes rising in severity: background (microaneurysms, dot and blot haemorrhages, hard exudates); pre-proliferative (cotton wool spots, venous beading, IRMA); proliferative (new vessels; laser or anti-VEGF); maculopathy (exudates or oedema near the fovea; anti-VEGF).",
     ["Background.", "Pre-proliferative.", "Proliferative: new vessels.", "Maculopathy: main cause of sight loss."],
     terms=["Background retinopathy", "microaneurysms", "Pre-proliferative", "cotton wool spots", "Proliferative", "Maculopathy", "anti-VEGF"],
     cols=4, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Background", "note": "microaneurysms, blots, hard exudates", "col": 0, "row": 0, "colour": "a3"},
             {"label": "Pre-proliferative", "note": "cotton wool spots, venous beading", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Proliferative", "note": "new vessels: laser, anti-VEGF", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Maculopathy", "note": "oedema near fovea: anti-VEGF", "col": 3, "row": 0, "colour": "bad"}])

B.mk("u09-17", "med-glaucoma-cataract", "blocks", "Glaucoma or cataract?",
     "Glaucoma steals the periphery silently; cataract blurs everything and is fixable.",
     "Two columns. Chronic open-angle glaucoma: optic disc cupping, peripheral field loss, usually raised pressure, no symptoms until late; laser trabeculoplasty or prostaglandin drops. Cataract: lens opacity, gradual blur, glare at night, faded colours; phacoemulsification when quality of life is affected.",
     ["Glaucoma: cupping, peripheral fields; lower pressure.", "Cataract: blur, glare; phacoemulsification."],
     terms=["optic disc cupping", "peripheral visual field loss", "selective laser trabeculoplasty", "prostaglandin analogues", "Cataract", "glare", "Phacoemulsification"],
     cols=2, rows=3, cover=True, rowH=70, narrowGrid=True, narrowRowH=84,
     blocks=[{"label": "Open-angle glaucoma", "col": 0, "row": 0, "colour": "a1"}, {"label": "Cataract", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Disc cupping; peripheral loss; silent", "col": 0, "row": 1, "colour": "a1"}, {"label": "Blur, glare, faded colours", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Laser trabeculoplasty, prostaglandin drops", "col": 0, "row": 2, "colour": "a1"}, {"label": "Phacoemulsification + lens implant", "col": 1, "row": 2, "colour": "a3"}])

# u09-18 Hearing
B.mk("u09-18", "med-audiogram", "graph", "Patterns of hearing loss",
     "Illustrative audiogram shapes, drawn with more loss higher up (clinical audiograms are drawn the other way up).",
     "A graph of hearing loss in decibels against frequency from 250 Hz to 8 kHz. Normal hearing stays near 5 dB. Conductive loss is a flat line around 35 dB. Presbycusis slopes up steeply at high frequencies, reaching about 70 dB at 8 kHz.",
     ["Normal: near 0 dB.", "Conductive: flat loss.", "Presbycusis: high-frequency loss."],
     terms=["Conductive", "presbycusis", "high-frequency", "Audiometry"],
     labelHalo=True, range={"x": [1, 6], "y": [0, 80]}, ticks=[[1, 2, 3, 4, 5, 6], [20, 40, 60, 80]], grid=[1, 20], height=[290, 270], xLabelBelow=True,
     axisLabels=["frequency (1 = 250 Hz, 3 = 1 kHz, 6 = 8 kHz)", "hearing loss (dB)"],
     curves=[{"expr": "5", "domain": [1, 6], "colour": "muted", "width": 2.4, "label": "normal", "labelAt": [1.5, 10]},
             {"expr": "35", "domain": [1, 6], "colour": "a1", "width": 3, "label": "conductive", "labelAt": [1.6, 40]},
             {"expr": "8+2.2*(x-1)^2", "domain": [1, 6], "colour": "a4", "width": 3, "label": "presbycusis", "labelAt": [4.6, 46]}],
     checks=[{"type": "value", "expr": "8+2.2*(x-1)^2", "x": 6, "between": [60, 70], "name": "8 kHz loss"}])

B.mk("u09-18", "med-rinne-weber", "blocks", "Reading Rinne and Weber together",
     "Example: left Rinne negative and Weber to the left means conductive loss in the left ear.",
     "A table. Conductive loss in one ear: Rinne negative on that side (bone louder than air); Weber lateralises to the affected ear. Sensorineural loss in one ear: Rinne positive both sides (air louder than bone); Weber lateralises to the better ear.",
     ["Conductive: Rinne negative, Weber to the bad ear.", "Sensorineural: Rinne positive, Weber to the good ear."],
     terms=["Rinne test", "Weber test", "conductive loss", "sensorineural loss", "lateralises"],
     cols=3, rows=3, cover=True, rowH=64, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "", "col": 0, "row": 0, "colour": "muted"}, {"label": "Rinne (affected ear)", "col": 1, "row": 0, "colour": "muted"}, {"label": "Weber", "col": 2, "row": 0, "colour": "muted"},
             {"label": "Conductive", "col": 0, "row": 1, "colour": "a1"}, {"label": "Bone > air (negative)", "col": 1, "row": 1, "colour": "a1"}, {"label": "To the affected ear", "col": 2, "row": 1, "colour": "a1"},
             {"label": "Sensorineural", "col": 0, "row": 2, "colour": "a4"}, {"label": "Air > bone (positive)", "col": 1, "row": 2, "colour": "a4"}, {"label": "To the better ear", "col": 2, "row": 2, "colour": "a4"}])

B.mk("u09-18", "med-hearing-referral", "blocks", "Hearing loss that needs urgent action",
     "Sudden sensorineural loss is an ENT emergency: seen within 24 hours.",
     "Three boxes. Sudden sensorineural loss over 3 days or less within 30 days: immediate referral, seen within 24 hours. Unilateral or asymmetrical sensorineural loss: specialist assessment and MRI for vestibular schwannoma. With neurological signs or after head injury: urgent assessment.",
     ["Sudden SNHL: within 24 hours.", "Asymmetrical: MRI for schwannoma.", "Neurological signs: urgent."],
     terms=["Sudden sensorineural hearing loss", "within 24 hours", "vestibular schwannoma", "MRI"],
     cols=3, rows=1, cover=True, rowH=140,
     blocks=[{"label": "Sudden SNHL", "note": "≤3 days: seen within 24 h", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Asymmetrical SNHL", "note": "MRI: vestibular schwannoma?", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Neuro signs, head injury", "note": "urgent assessment", "col": 2, "row": 0, "colour": "bad"}])

# u09-19 Vertigo
B.mk("u09-19", "med-vertigo-timing", "blocks", "Vertigo by how long it lasts",
     "Duration is the best single clue to the cause.",
     "Three boxes. Seconds to under a minute, with head movement: BPPV, Dix-Hallpike test. 20 minutes to 12 hours, recurrent, with low-frequency hearing loss, tinnitus, fullness: Ménière's disease. Days, continuous, after a virus: vestibular neuritis (labyrinthitis if hearing lost).",
     ["Under a minute: BPPV.", "20 min–12 h: Ménière's.", "Days: vestibular neuritis."],
     terms=["Benign paroxysmal positional vertigo", "Dix-Hallpi", "Ménière's disease", "Vestibular neuritis", "labyrinthitis"],
     cols=3, rows=1, cover=True, rowH=150,
     blocks=[{"label": "<1 minute", "note": "BPPV: head movement; Dix-Hallpike", "col": 0, "row": 0, "colour": "a1"},
             {"label": "20 min–12 h", "note": "Ménière's: low-tone loss, tinnitus", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Days", "note": "vestibular neuritis; ± hearing loss = labyrinthitis", "col": 2, "row": 0, "colour": "a4"}])

B.mk("u09-19", "med-central-vertigo", "radial", "When vertigo might be a stroke",
     "In acute continuous vertigo a normal head impulse test is worrying: it suggests a central cause.",
     "Posterior circulation stroke in the centre with four arms: new headache; inability to stand or walk; other neurological signs such as diplopia or dysarthria; HINTS findings suggesting a central cause, including a normal head impulse.",
     ["New headache.", "Can't stand or walk.", "Other neurological signs.", "Central HINTS, such as a normal head impulse."],
     terms=["Posterior circulation stroke", "new headache", "inability to stand or walk", "HINTS"],
     count=5, centre={"label": "Central cause?", "note": "posterior circulation"},
     arms=spread([{"label": "New headache"}, {"label": "Can't stand or walk"}, {"label": "Diplopia, dysarthria"}, {"label": "Central HINTS", "note": "normal head impulse"}], 45))

# u09-20 ENT infections
B.mk("u09-20", "med-feverpain", "blocks", "FeverPAIN, worked",
     "Example: fever (1), purulence (1), seen within 3 days (1), inflamed tonsils (1), with a cough (0) scores 4: consider immediate antibiotics or a back-up prescription.",
     "Five criteria, 1 point each: fever; purulence; attend rapidly within 3 days; inflamed tonsils; no cough or coryza. Bands: 0–1, no antibiotic; 2–3, consider no or back-up antibiotic; 4–5, consider immediate or back-up antibiotic.",
     ["One point for each criterion.", "0–1: no antibiotic.", "2–3: none or back-up.", "4–5: immediate or back-up."],
     terms=["FeverPAIN", "fever, purulence, attend rapidly within 3 days, inflamed tonsils, no cough or coryza"],
     cols=5, rows=2, cover=True, rowH=80, narrowGrid=True, narrowRowH=80,
     blocks=[{"label": "Fever", "col": 0, "row": 0, "colour": "a1"}, {"label": "Purulence", "col": 1, "row": 0, "colour": "a1"},
             {"label": "Attend ≤3 days", "col": 2, "row": 0, "colour": "a1"}, {"label": "Inflamed tonsils", "col": 3, "row": 0, "colour": "a1"},
             {"label": "No cough, coryza", "col": 4, "row": 0, "colour": "a1"},
             {"label": "0–1: none", "col": 0, "row": 1, "colour": "good"}, {"label": "2–3: none or back-up", "col": 1, "row": 1, "cs": 2, "colour": "a3"},
             {"label": "4–5: immediate or back-up", "col": 3, "row": 1, "cs": 2, "colour": "a4"}])

B.mk("u09-20", "med-ent-emergencies", "blocks", "ENT infection emergencies",
     "With suspected epiglottitis, do not examine the throat: secure the airway first.",
     "Five boxes: quinsy (trismus, hot potato voice, displaced uvula; drainage); mastoiditis (swelling behind the ear, ear pushed forward); necrotising otitis externa (older, diabetic); orbital cellulitis (painful or reduced eye movements, reduced vision); epiglottitis (drooling, stridor, toxic).",
     ["Quinsy.", "Mastoiditis.", "Necrotising otitis externa.", "Orbital cellulitis.", "Epiglottitis: don't examine."],
     terms=["Quinsy", "trismus", "Mastoiditis", "Necrotising (malignant) otitis externa", "Orbital cellulitis", "Epiglottitis"],
     cols=5, rows=1, cover=True, rowH=150,
     blocks=[{"label": "Quinsy", "note": "trismus, hot potato voice", "col": 0, "row": 0, "colour": "a4"},
             {"label": "Mastoiditis", "note": "ear pushed forward", "col": 1, "row": 0, "colour": "a4"},
             {"label": "Necrotising otitis externa", "note": "older, diabetic", "col": 2, "row": 0, "colour": "a4"},
             {"label": "Orbital cellulitis", "note": "painful eye movements", "col": 3, "row": 0, "colour": "bad"},
             {"label": "Epiglottitis", "note": "drooling, stridor: airway", "col": 4, "row": 0, "colour": "bad"}])

# u09-21 Head and neck cancer
B.mk("u09-21", "med-hn-risk", "radial", "Risk factors for head and neck cancer",
     "Tobacco and alcohol multiply each other's effect; HPV-positive oropharyngeal cancer has a better prognosis.",
     "Squamous cell carcinoma in the centre with four arrows in: tobacco; alcohol; betel quid and areca nut; HPV type 16, especially oropharyngeal cancer in younger non-smokers.",
     ["Tobacco.", "Alcohol.", "Betel quid, areca nut.", "HPV 16."],
     terms=["tobacco", "alcohol", "betel quid", "Human papillomavirus (HPV)", "oropharyngeal"],
     count=5, centre={"label": "Head and neck SCC", "note": "≈90% of cases"},
     arms=spread([{"label": "Tobacco"}, {"label": "Alcohol", "note": "multiplies tobacco"}, {"label": "Betel, areca nut"}, {"label": "HPV 16", "note": "oropharynx"}], 45))

B.mk("u09-21", "med-hn-referral", "blocks", "Suspected head and neck cancer: when to refer",
     "Dentists spot many oral cancers: an ulcer over 3 weeks needs referral.",
     "Two rows. Refer on the suspected cancer pathway: oral ulcer over 3 weeks; persistent unexplained neck lump; persistent hoarseness in people 45 or over. Warning symptoms: painful swallowing, unilateral earache with a normal ear, red or white patch, unilateral nasal blockage or bleeding.",
     ["Ulcer over 3 weeks.", "Persistent neck lump.", "Hoarseness over 45.", "Referred otalgia, leukoplakia, erythroplakia."],
     terms=["suspected cancer pathway", "oral ulceration lasting more than 3 weeks", "neck lump", "referred otalgia", "leukoplakia", "erythroplakia"],
     cols=3, rows=2, cover=True, rowH=90,
     blocks=[{"label": "Oral ulcer >3 weeks", "col": 0, "row": 0, "colour": "bad"},
             {"label": "Persistent neck lump", "col": 1, "row": 0, "colour": "bad"},
             {"label": "Hoarseness, 45+", "col": 2, "row": 0, "colour": "bad"},
             {"label": "Referred otalgia", "note": "earache, normal ear", "col": 0, "row": 1, "colour": "a4"},
             {"label": "Red or white patch", "note": "erythroplakia, leukoplakia", "col": 1, "row": 1, "colour": "a4"},
             {"label": "One-sided nasal block or bleed", "col": 2, "row": 1, "colour": "a4"}])

R = [("u09-01", "nurs-joint-types", "Three kinds of joint"),
     ("u09-02", "nurs-methotrexate-week", "Methotrexate: once a week, not daily"),
     ("u09-05", "med-autoantibodies", "Autoantibodies"),
     ("u09-06", "med-headache-flags", "Headache red flags and what they suggest"),
     ("u09-07", "bio-inflammation", "Acute inflammation"),
     ("u09-08", "med-cord-cauda", "Cord compression or cauda equina?"),
     ("u09-09", "nurs-fracture-healing", "How a fracture heals"),
     ("u09-09", "nurs-hip-fracture-care", "Hip fracture: the NICE pathway"),
     ("u09-09", "nurs-neurovascular-obs", "Neurovascular observations"),
     ("u09-10", "nurs-skin-layers", "The layers of the skin"),
     ("u09-10", "nurs-skin-assessment", "Assessing the skin"),
     ("u09-11", "nurs-steroid-safety", "Long-term corticosteroids"),
     ("u09-12", "nurs-melanoma-abcde", "ABCDE for a mole that might be melanoma"),
     ("u09-13", "nurs-wound-infection", "Local or spreading wound infection"),
     ("u09-14", "med-hypersensitivity", "Hypersensitivity reactions"),
     ("u09-14", "nurs-allergy-vs-intolerance", "Allergy or intolerance?"),
     ("u09-16", "bio-gcse-eye", "Inside the eye"),
     ("u09-17", "bio-retina-al", "Rod cells and cone cells in the retina"),
     ("u09-17", "bio-gcse-eye-defects", "Short and long sight")]
for l, i, s in R:
    B.reuse(l, i, s)

B.save()
