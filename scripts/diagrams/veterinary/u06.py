"""Veterinary 06, microbiology, parasitology and immunology."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("veterinary", "u06")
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


# u06-01 Bacteria
B.reuse("u06-01", "bio-gram-walls", "Thick peptidoglycan in Gram-positive walls; thin wall plus LPS outer membrane in Gram-negatives.")

B.mk("u06-01", "vet-virulence-factors", "radial", "Bacterial virulence factors",
     "Endotoxin matters in equine colic.",
     "Virulence in the centre with six factors: adhesins and fimbriae (F4 of piglet E. coli); capsules (Streptococcus equi); exotoxins (tetanus, botulinum); endotoxin (LPS); spores (Clostridium, Bacillus anthracis); intracellular survival (Mycobacterium bovis, Brucella).",
     ["Adhesins.", "Capsules.", "Exotoxins.", "Endotoxin.", "Spores.", "Intracellular."],
     terms=["Adhesins", "Capsules", "Exotoxins", "Endotoxin", "Spores", "Intracellular survival"],
     count=7, inward=False, centre={"label": "Virulence"},
     arms=spread([{"label": "Adhesins", "note": "F4 fimbriae"}, {"label": "Capsule", "note": "S. equi"}, {"label": "Exotoxins", "note": "tetanus, botulism"},
                  {"label": "Endotoxin", "note": "LPS: colic"}, {"label": "Spores", "note": "Clostridium, anthrax"}, {"label": "Intracellular", "note": "M. bovis, Brucella"}], 0))

table("u06-01", "vet-key-bacteria", "Bacteria in UK practice",
      "Bovine TB is notifiable: report to APHA.",
      "Six. Staphylococcus pseudintermedius: pyoderma, otitis, MRSP. Streptococcus equi: strangles. E. coli and Salmonella: enteric disease, mastitis. Clostridium perfringens: enterotoxaemia in sheep, vaccinate. Mycobacterium bovis: bovine TB. Leptospira: zoonotic spirochaete.",
      ["S. pseudintermedius.", "S. equi.", "E. coli, Salmonella.", "C. perfringens.", "M. bovis.", "Leptospira."],
      ["Staphylococcus pseudintermedius", "MRSP", "strangles", "enterotoxaemia", "Mycobacterium bovis", "Leptospira"],
      [("S. pseudintermedius", "Pyoderma, otitis; MRSP"), ("Streptococcus equi", "Strangles"), ("E. coli, Salmonella", "Enteric, mastitis"),
       ("Clostridium perfringens", "Enterotoxaemia: vaccinate"), ("Mycobacterium bovis", "Bovine TB: notifiable"), ("Leptospira", "Zoonotic spirochaete")])

# u06-02 Viruses
B.reuse("u06-02", "bio-viral-replication", "Attach, penetrate, uncoat, replicate, assemble and release.")

row("u06-02", "vet-envelope", "Enveloped against non-enveloped viruses",
    "Parvovirus survives for months in the environment.",
    "Two kinds. Enveloped viruses (influenza) have a lipid envelope from the host membrane: fragile, destroyed by detergents and drying. Non-enveloped viruses (canine parvovirus) have only a capsid: tough, survive for months.",
    ["Enveloped: fragile.", "Non-enveloped: tough."],
    ["Enveloped viruses", "non-enveloped viruses", "canine parvovirus", "envelope"],
    [("Enveloped", "influenza: detergent and drying kill it", "a1"), ("Non-enveloped", "parvovirus: survives months", "a2")])

table("u06-02", "vet-virus-families", "Virus families that matter",
      "Herpesviruses become latent and can reactivate.",
      "Four families. Parvoviridae: small non-enveloped DNA (canine parvovirus, feline panleucopenia). Herpesviridae: enveloped DNA, latent (equine and feline herpesvirus). Retroviridae: RNA with reverse transcriptase (FeLV, FIV). Orthomyxoviridae: influenza, including avian.",
      ["Parvo.", "Herpes: latent.", "Retro: FeLV, FIV.", "Orthomyxo: influenza."],
      ["Parvoviridae", "Herpesviridae", "latent", "Retroviridae", "Orthomyxoviridae"],
      [("Parvoviridae", "Canine parvo, panleucopenia"), ("Herpesviridae", "Latent: EHV, FHV"), ("Retroviridae", "FeLV, FIV"), ("Orthomyxoviridae", "Influenza, avian influenza")])

table("u06-02", "vet-notifiable-viruses", "Notifiable and controlled viral diseases",
      "Report any suspected notifiable disease to APHA immediately.",
      "Five. Foot-and-mouth disease (picornavirus): notifiable. Avian influenza: notifiable. Rabies (lyssavirus): notifiable; pet travel rules. Bluetongue (orbivirus, Culicoides midges): notifiable. BVD (pestivirus): not notifiable in England; national schemes.",
      ["FMD.", "Avian influenza.", "Rabies.", "Bluetongue.", "BVD: schemes."],
      ["Foot-and-mouth disease", "Avian influenza", "Rabies", "Bluetongue", "Bovine viral diarrhoea"],
      [("Foot-and-mouth", "Notifiable"), ("Avian influenza", "Notifiable"), ("Rabies", "Notifiable; pet travel"), ("Bluetongue", "Notifiable; midges"), ("BVD", "Not notifiable; schemes")],
      colours=("bad", "bad", "bad", "bad", "a3"))

# u06-03 Fungi and prions
table("u06-03", "vet-fungi", "Fungi in practice",
      "Ergosterol in the fungal membrane is the target of many antifungals.",
      "Three. Dermatophytes (Microsporum canis, Trichophyton verrucosum): ringworm, zoonotic. Malassezia pachydermatis: yeast overgrowth in canine otitis and dermatitis, usually secondary to allergy. Aspergillus: opportunistic mould, sinonasal disease.",
      ["Dermatophytes.", "Malassezia.", "Aspergillus."],
      ["Dermatophytes", "Microsporum canis", "Malassezia pachydermatis", "Aspergillus", "ergosterol"],
      [("Dermatophytes", "Ringworm: zoonosis"), ("Malassezia", "Yeast in otitis; secondary to allergy"), ("Aspergillus", "Opportunistic mould: sinonasal")], colours=("a3", "a5", "a4"))

table("u06-03", "vet-ringworm-tests", "Diagnosing ringworm",
      "Many Microsporum canis strains do not fluoresce.",
      "Four tests. Wood's lamp: some M. canis fluoresces apple-green. Trichogram: spores and hyphae on plucked hairs. Culture on dermatophyte test medium or PCR: confirms. Tape-strip cytology: peanut-shaped Malassezia.",
      ["Wood's lamp.", "Trichogram.", "Culture, PCR.", "Tape strip."],
      ["Wood's lamp", "Trichogram", "dermatophyte test medium", "PCR", "Tape-strip cytology"],
      [("Wood's lamp", "Apple-green; many negative"), ("Trichogram", "Spores, hyphae on hairs"), ("Culture or PCR", "Confirms ringworm"), ("Tape strip", "Peanut-shaped Malassezia")])

chain("u06-03", "vet-prion-path", "How prions cause disease",
      "Prions resist disinfection and cooking: control relies on feed bans and safe disposal.",
      "A chain: misfolded prion protein (no nucleic acid) contacts normal PrP; converts it to the misfolded form; misfolded protein accumulates in the brain; spongiform vacuoles: BSE, scrapie (both notifiable).",
      ["Misfolded PrP.", "Converts normal PrP.", "Accumulates.", "Spongiform brain."],
      ["Prions", "prion protein", "spongiform", "scrapie", "variant Creutzfeldt-Jakob disease"],
      [("Misfolded PrP", "no nucleic acid"), ("Converts normal PrP", None), ("Accumulates in brain", None)],
      "spongiform vacuoles: BSE, scrapie", endColour="bad")

# u06-04 AMR
B.reuse("u06-04", "bio-resistance-selection", "Treatment kills susceptible bacteria and the resistant survivors multiply.")

B.mk("u06-04", "vet-gene-transfer", "blocks", "How bacteria gain resistance genes",
     "Beta-lactamases destroy penicillins; altered targets explain methicillin resistance.",
     "Mutation, or horizontal gene transfer by three routes: conjugation (plasmids passed between cells); transformation (uptake of free DNA); transduction (carried by bacteriophages).",
     ["Mutation.", "Conjugation.", "Transformation.", "Transduction."],
     terms=["mutation", "horizontal gene transfer", "conjugation", "plasmids", "transformation", "transduction"],
     cols=3, rows=2, cover=True, rowH=80,
     blocks=[{"label": "Horizontal gene transfer", "col": 0, "row": 0, "cs": 3, "colour": "a1"},
             {"label": "Conjugation", "note": "plasmids, cell to cell", "col": 0, "row": 1, "colour": "a3"},
             {"label": "Transformation", "note": "free DNA taken up", "col": 1, "row": 1, "colour": "a4"},
             {"label": "Transduction", "note": "via bacteriophage", "col": 2, "row": 1, "colour": "a5"}])

B.mk("u06-04", "vet-responsible-use", "radial", "Responsible antimicrobial use",
     "HP-CIAs (fluoroquinolones, 3rd/4th generation cephalosporins) are a last resort.",
     "Responsible use in the centre with six principles: clear indication, ideally culture and sensitivity; narrow spectrum and topical where suitable; BSAVA PROTECT ME and RUMA guidance; infection control, vaccination, husbandry; no routine group prevention; record and review.",
     ["Culture.", "Narrow spectrum.", "PROTECT ME, RUMA.", "Prevention.", "No routine group use.", "Record."],
     terms=["culture and sensitivity", "narrow-spectrum", "PROTECT ME", "RUMA", "Highest-priority critically important antimicrobials"],
     count=7, inward=True, centre={"label": "Responsible use"},
     arms=spread([{"label": "Culture and sensitivity"}, {"label": "Narrow spectrum"}, {"label": "PROTECT ME, RUMA"}, {"label": "Infection control"}, {"label": "No routine group use"}, {"label": "Record, review"}], 0))

# u06-05 Disinfection
stack("u06-05", "vet-resistance-ladder", "Resistance to disinfection, most to least",
      "Organic matter inactivates many disinfectants: clean first.",
      "From most resistant to least: prions; bacterial spores; mycobacteria; non-enveloped viruses; fungi; vegetative bacteria and enveloped viruses.",
      ["Prions.", "Spores.", "Mycobacteria.", "Non-enveloped viruses.", "Fungi.", "Vegetative bacteria, enveloped viruses."],
      ["prions", "bacterial spores", "mycobacteria", "non-enveloped viruses", "fungi"],
      [("Prions", "most resistant"), ("Bacterial spores", None), ("Mycobacteria", None), ("Non-enveloped viruses", "parvovirus"), ("Fungi", None), ("Vegetative bacteria", "and enveloped viruses: easiest")], "most → least resistant")

table("u06-05", "vet-sterilisation-methods", "Sterilisation methods",
      "Tape, chemical and biological indicators confirm conditions were reached.",
      "Four methods. Autoclaving: moist heat under pressure, standard for instruments and drapes. Dry heat: glassware. Ethylene oxide: heat-sensitive items, toxic, needs aeration. Gamma irradiation: commercial single-use items.",
      ["Autoclave.", "Dry heat.", "Ethylene oxide.", "Gamma."],
      ["Autoclaving", "Dry heat", "Ethylene oxide", "Gamma irradiation", "Indicators"],
      [("Autoclave", "Instruments, drapes"), ("Dry heat", "Glassware"), ("Ethylene oxide", "Heat-sensitive; aerate"), ("Gamma irradiation", "Single-use needles, syringes")])

table("u06-05", "vet-disinfectant-classes", "Which disinfectant for which job",
      "After parvovirus, use an oxidising agent: quats are weak against non-enveloped viruses.",
      "Four classes. Oxidising agents (peroxygens, hypochlorite): kill parvovirus. Quaternary ammonium compounds: bacteria and enveloped viruses, weak on non-enveloped. Alcohols: fast on skin, no spores. Aldehydes: broad but irritant. Defra-approved products at approved dilution in outbreaks.",
      ["Oxidisers: parvo.", "Quats: weak on parvo.", "Alcohols.", "Aldehydes."],
      ["Oxidising agents", "hypochlorite", "Quaternary ammonium compounds", "Alcohols", "Aldehydes", "Defra-approved disinfectants"],
      [("Oxidisers (bleach, peroxygens)", "Kill parvovirus"), ("Quats", "Weak vs non-enveloped"), ("Alcohols", "Fast on skin; no spores"), ("Aldehydes", "Broad; irritant"), ("Defra-approved", "Outbreaks, approved dilution")])

# u06-06 Nematodes
chain("u06-06", "vet-trichostrongyle-cycle", "A direct nematode life cycle",
      "Arrested larvae (hypobiosis) can emerge together and cause disease later.",
      "A cycle: adult worms in the gut lay eggs; eggs pass in faeces; larvae develop L1 to L3 on pasture; infective L3 larvae are eaten; they develop through L4 to adults.",
      ["Adults.", "Eggs in faeces.", "L1–L3 on pasture.", "L3 eaten.", "L4 to adult."],
      ["Direct life cycles", "L3", "four larval stages", "hypobiosis"],
      [("Adults in gut", None), ("Eggs in faeces", None), ("L1 → L3 on pasture", None), ("L3 eaten", "infective"), ("L4 → adult", None)], "", kind="cycle")

table("u06-06", "vet-nematodes-by-host", "Key nematodes by host",
      "Toxocara passes to puppies across the placenta and in milk.",
      "Five hosts. Dogs and cats: Toxocara. Dogs: Angiostrongylus vasorum (lungworm, bleeding). Cattle: Ostertagia ostertagi, Dictyocaulus viviparus (husk). Sheep: Teladorsagia, Haemonchus contortus (anaemia), Nematodirus battus. Horses: cyathostomins, Parascaris.",
      ["Toxocara.", "Angiostrongylus.", "Ostertagia, Dictyocaulus.", "Haemonchus, Nematodirus.", "Cyathostomins."],
      ["Toxocara canis", "Angiostrongylus vasorum", "Ostertagia ostertagi", "Haemonchus contortus", "Nematodirus battus", "cyathostomins"],
      [("Dog, cat", "Toxocara: placenta, milk"), ("Dog", "Angiostrongylus: lungworm, bleeding"), ("Cattle", "Ostertagia; Dictyocaulus (husk)"),
       ("Sheep", "Haemonchus (anaemia), Nematodirus"), ("Horse", "Cyathostomins; Parascaris")])

table("u06-06", "vet-nematode-risks", "Nematode disease and diagnosis",
      "SCOPS issues spring Nematodirus hatch forecasts.",
      "Four. Larval cyathostominosis: encysted larvae emerge together, severe diarrhoea. Toxocara: visceral or ocular larva migrans in children. Nematodirus: hatches after cold then warm weather. Diagnosis: faecal egg counts; Baermann for lungworm larvae; blood tests.",
      ["Cyathostominosis.", "Larva migrans.", "Nematodirus timing.", "FEC, Baermann."],
      ["Larval cyathostominosis", "larva migrans", "SCOPS", "faecal egg counts", "Baermann"],
      [("Larval cyathostominosis", "Mass emergence: severe diarrhoea"), ("Toxocara in children", "Visceral, ocular larva migrans"), ("Nematodirus", "Cold spell then warm: hatch"), ("Diagnosis", "FEC; Baermann; blood tests")])

# u06-07 Cestodes and trematodes
chain("u06-07", "vet-fluke-cycle", "The liver fluke life cycle",
      "Wet summers increase snail habitat, so fluke forecasts guide control.",
      "A cycle: adult Fasciola hepatica in the bile ducts lays eggs; eggs hatch into miracidia; miracidia infect the mud snail Galba truncatula; cercariae leave the snail and encyst on grass as metacercariae; eaten by sheep or cattle; immature flukes migrate through the liver.",
      ["Eggs.", "Miracidia.", "Mud snail.", "Cercariae, metacercariae.", "Eaten.", "Liver migration."],
      ["Fasciola hepatica", "miracidia", "Galba truncatula", "cercariae", "snail"],
      [("Adult fluke", "bile ducts"), ("Eggs → miracidia", None), ("Mud snail", "Galba truncatula"), ("Cercariae", "encyst on grass"), ("Eaten", "immature flukes migrate")], "", kind="cycle")

table("u06-07", "vet-tapeworms", "Tapeworms and their intermediate hosts",
      "The pet travel tapeworm rule keeps Echinococcus multilocularis out of the UK.",
      "Five. Dipylidium caninum: dogs and cats, via fleas. Taenia: dogs, cysts in sheep, cattle, rabbits. Echinococcus granulosus: dogs, hydatid cysts in sheep and people (parts of Wales). E. multilocularis: absent from UK. Anoplocephala perfoliata: horses, ileocaecal colic.",
      ["Dipylidium: fleas.", "Taenia.", "E. granulosus: hydatid.", "E. multilocularis: absent.", "Anoplocephala: colic."],
      ["Dipylidium caninum", "Taenia", "Echinococcus granulosus", "hydatid cysts", "Echinococcus multilocularis", "Anoplocephala perfoliata"],
      [("Dipylidium", "Eaten flea"), ("Taenia", "Cysts in sheep, cattle, rabbits"), ("E. granulosus", "Hydatid cysts: sheep, people"), ("E. multilocularis", "Absent: pet travel rule"), ("Anoplocephala", "Horse: ileocaecal colic")])

B.mk("u06-07", "vet-fasciolosis", "blocks", "Acute against chronic fasciolosis",
     "Rumen fluke (Calicophoron daubneyi) is increasingly found in the UK.",
     "Acute fasciolosis: sheep in autumn, sudden death as immature flukes migrate through the liver. Chronic fasciolosis: anaemia, weight loss, bottle jaw, reduced productivity. Both cost money through liver condemnation.",
     ["Acute: autumn, sudden death.", "Chronic: anaemia, bottle jaw."],
     terms=["Acute fasciolosis", "Chronic fasciolosis", "bottle jaw", "Liver condemnation"],
     cols=2, rows=2, cover=True, rowH=80, narrowGrid=True, narrowRowH=90,
     blocks=[{"label": "Acute fasciolosis", "note": "autumn; immature flukes migrate", "col": 0, "row": 0, "colour": "a2"},
             {"label": "Chronic fasciolosis", "note": "adult flukes in bile ducts", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Sudden death", "col": 0, "row": 1, "colour": "a2"},
             {"label": "Anaemia, weight loss, bottle jaw", "col": 1, "row": 1, "colour": "a3"}])

# u06-08 Ectoparasites
table("u06-08", "vet-ectoparasite-groups", "Insects against arachnids",
      "Most of the flea population lives in the environment as eggs, larvae and pupae.",
      "Insects (six legs): fleas (Ctenocephalides felis, commonest on cats and dogs) and lice (whole life on one host, chewing or sucking). Arachnids (eight legs as adults): mites (burrowing Sarcoptes, surface Otodectes) and ticks (Ixodes).",
      ["Fleas.", "Lice.", "Mites.", "Ticks."],
      ["Fleas", "lice", "insects", "mites", "ticks", "arachnids", "Ctenocephalides felis"],
      [("Fleas (insect)", "C. felis; stages in environment"), ("Lice (insect)", "Whole life on host; chewing, sucking"), ("Mites (arachnid)", "Sarcoptes burrows; Otodectes surface"), ("Ticks (arachnid)", "Ixodes")],
      colours=("a3", "a3", "a5", "a5"))

table("u06-08", "vet-ectoparasite-diagnosis", "Signs and how to confirm",
      "Use the wet paper test for flea dirt.",
      "Four. Flea allergy: lumbosacral itch; flea comb, wet paper test. Sarcoptic mange: ear margins, elbows, hocks; pinnal-pedal reflex; skin scrape. Demodicosis: hair loss in young dogs; deep skin scrape. Sheep scab: intense itch, wool loss; skin scrape or ELISA.",
      ["Fleas: comb.", "Sarcoptes: pinnal-pedal.", "Demodex: deep scrape.", "Sheep scab: ELISA."],
      ["Flea allergy dermatitis", "pinnal-pedal reflex", "deep skin scrapes", "Sheep scab", "wet paper test"],
      [("Flea allergy", "Lumbosacral; comb, wet paper"), ("Sarcoptic mange", "Ear margins; pinnal-pedal reflex"), ("Demodicosis", "Young dogs; deep scrape"), ("Sheep scab", "Wool loss; scrape or ELISA")])

table("u06-08", "vet-vector-diseases", "Ectoparasites as vectors",
      "Babesiosis is now found in parts of England.",
      "Four. Fleas: Dipylidium, Bartonella henselae (cat scratch disease). Ixodes ricinus: Lyme borreliosis, tick-borne fever, louping ill. Dermacentor reticulatus: babesiosis. Sarcoptes: transient itching in people.",
      ["Fleas.", "Ixodes.", "Dermacentor.", "Sarcoptes."],
      ["Bartonella henselae", "Ixodes ricinus", "Lyme borreliosis", "louping ill", "Dermacentor reticulatus", "babesiosis"],
      [("Fleas", "Dipylidium; Bartonella"), ("Ixodes ricinus", "Lyme, tick-borne fever, louping ill"), ("Dermacentor reticulatus", "Babesiosis"), ("Sarcoptes", "Transient itch in people")])

# u06-09 Protozoa
chain("u06-09", "vet-eimeria-cycle", "The coccidial cycle",
      "Oocysts resist many disinfectants, so cleaning matters.",
      "A cycle: sporulated oocysts are eaten; parasites multiply asexually in gut cells; sexual stages form new oocysts; unsporulated oocysts pass in faeces; they sporulate in the environment and become infective.",
      ["Eaten.", "Asexual multiplication.", "Sexual stage.", "Oocysts in faeces.", "Sporulate."],
      ["Eimeria", "coccidiosis", "oocysts", "sporulate", "asexual"],
      [("Sporulated oocyst eaten", None), ("Asexual multiplication", "gut cells"), ("Sexual stage", None), ("Oocysts in faeces", None), ("Sporulate outside", "infective")], "", kind="cycle")

table("u06-09", "vet-protozoal-diseases", "Protozoal diseases",
      "Dogs are definitive hosts of Neospora; cats of Toxoplasma.",
      "Six. Coccidiosis: lambs, calves, poultry, rabbits. Cryptosporidiosis: calf scour, zoonosis. Neosporosis: cattle abortion; dog definitive host. Toxoplasmosis: sheep abortion; cat definitive host. Babesiosis: tick-borne, anaemia and red urine. Giardiasis: diarrhoea.",
      ["Eimeria.", "Cryptosporidium.", "Neospora.", "Toxoplasma.", "Babesia.", "Giardia."],
      ["Coccidiosis", "Cryptosporidiosis", "Neosporosis", "Toxoplasmosis", "Babesiosis", "Giardiasis"],
      [("Coccidiosis", "Young stock, rabbits"), ("Cryptosporidiosis", "Calf scour; zoonosis"), ("Neosporosis", "Cattle abortion; dog host"),
       ("Toxoplasmosis", "Sheep abortion; cat host"), ("Babesiosis", "Tick-borne; red urine"), ("Giardiasis", "Diarrhoea")])

row("u06-09", "vet-protozoa-public", "Protecting people",
    "Pregnant women should avoid lambing ewes.",
    "Three precautions: change cat litter daily (Toxoplasma oocysts take more than a day to sporulate); pregnant women avoid lambing ewes (Toxoplasma, Chlamydia); hand washing after farm visits (Cryptosporidium).",
    ["Litter daily.", "Avoid lambing.", "Hand washing."],
    ["changed daily", "lambing ewes", "hand washing"],
    [("Change litter daily", "oocysts need >1 day", "a3"), ("Pregnant: avoid lambing", "Toxoplasma, Chlamydia", "a2"), ("Wash hands", "Cryptosporidium on farms", "a4")])

# u06-10 Anthelmintic resistance
table("u06-10", "vet-wormer-groups", "The five anthelmintic groups",
      "Resistance is widespread in Teladorsagia, Haemonchus and cyathostomins.",
      "Five groups: 1-BZ benzimidazoles (white); 2-LM levamisole and morantel (yellow); 3-ML macrocyclic lactones such as ivermectin (clear); 4-AD monepantel (orange); 5-SI derquantel (purple).",
      ["1-BZ white.", "2-LM yellow.", "3-ML clear.", "4-AD orange.", "5-SI purple."],
      ["1-BZ", "2-LM", "3-ML", "4-AD", "5-SI", "white drenches"],
      [("1-BZ", "Benzimidazoles: white"), ("2-LM", "Levamisole, morantel: yellow"), ("3-ML", "Ivermectin etc: clear"), ("4-AD", "Monepantel: orange"), ("5-SI", "Derquantel: purple")],
      colours=("muted", "a3", "a1", "a3", "a5"))

B.mk("u06-10", "vet-fecrt", "graph", "Reading a faecal egg count reduction test",
     "Rule out under-dosing, poor technique and the wrong product first.",
     "Percentage reduction in faecal egg count after treatment. A reduction of about 95% or more suggests the drug worked; below about 95% suggests resistance in sheep and cattle. Illustrative example: 600 eggs per gram before, 90 after, is a 85% reduction: resistance likely.",
     ["≥95%: effective.", "<95%: resistance.", "Example 85%."],
     terms=["faecal egg count reduction test", "95 percent"],
     range={"x": [0, 100], "y": [0, 2]}, ticks=[[0, 50, 85, 95], []], grid=False, height=200,
     axisLabels=["reduction in egg count (%)", ""], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "1", "domain": [0, 95], "colour": "a2", "width": 14, "label": "resistance suspected", "labelAt": [45, 1.5]},
             {"expr": "1", "domain": [95, 100], "colour": "good", "width": 14, "label": "effective", "labelAt": [94, 0.45]}],
     points=[{"x": 85, "y": 1, "label": "600 → 90 epg = 85%", "dy": -26}],
     checks=[{"type": "value", "expr": "100*(600-90)/600", "x": 0, "between": [84.9, 85.1], "name": "600 to 90 is 85%"}])

B.mk("u06-10", "vet-scops", "radial", "Sustainable worm control",
     "Refugia: leave some animals untreated so susceptible worms survive.",
     "SCOPS and COWS guidance in the centre with five practices: faecal egg counts and targeted selective treatment; refugia; quarantine treatments for bought-in sheep; correct product and dose by weight; grazing management and records.",
     ["FEC, TST.", "Refugia.", "Quarantine.", "Weigh and dose.", "Grazing management."],
     terms=["SCOPS", "COWS", "targeted selective treatment", "refugia", "Quarantine"],
     count=6, inward=True, centre={"label": "SCOPS, COWS"},
     arms=spread([{"label": "FEC, targeted treatment"}, {"label": "Refugia"}, {"label": "Quarantine drench"}, {"label": "Weigh, dose right"}, {"label": "Grazing, records"}], 0))

# u06-11 Innate immunity
B.mk("u06-11", "vet-barriers", "radial", "Barriers: the first line",
     "Innate immunity needs no prior exposure and leaves no memory.",
     "First-line barriers in the centre: intact skin; mucus and the mucociliary escalator; stomach acid; lysozyme in tears; normal microbiota competing with pathogens.",
     ["Skin.", "Mucociliary escalator.", "Stomach acid.", "Lysozyme.", "Microbiota."],
     terms=["skin", "mucociliary escalator", "stomach acid", "lysozyme", "microbiota"],
     count=6, inward=True, centre={"label": "Barriers"},
     arms=spread([{"label": "Skin"}, {"label": "Mucociliary escalator"}, {"label": "Stomach acid"}, {"label": "Lysozyme", "note": "tears"}, {"label": "Microbiota"}], 0))

table("u06-11", "vet-innate-cells", "Innate cells and their jobs",
      "Dendritic cells link innate and adaptive immunity.",
      "Five. Neutrophils: first to arrive, phagocytose bacteria. Macrophages: phagocytose, cytokines, present antigen. Dendritic cells: carry antigen to lymph nodes. NK cells: kill virus-infected and tumour cells. Mast cells and eosinophils: parasites, allergy.",
      ["Neutrophils.", "Macrophages.", "Dendritic cells.", "NK cells.", "Mast cells, eosinophils."],
      ["Neutrophils", "Macrophages", "Dendritic cells", "Natural killer (NK) cells", "Mast cells"],
      [("Neutrophils", "First; kill bacteria"), ("Macrophages", "Phagocytose; present antigen"), ("Dendritic cells", "Antigen to lymph nodes"), ("NK cells", "Kill infected, tumour cells"), ("Mast cells, eosinophils", "Parasites, allergy")])

B.reuse("u06-11", "bio-complement-cascade", "Opsonisation by C3b, chemotaxis by C5a and the membrane attack complex.")

# u06-12 Adaptive immunity
B.reuse("u06-12", "bio-mhc-pathways", "MHC class I to CD8 cells; class II to CD4 cells.")

table("u06-12", "vet-t-subsets", "T cell subsets",
      "Regulatory T cells prevent autoimmunity.",
      "Five subsets. Th1: activate macrophages; intracellular pathogens such as mycobacteria. Th2: help B cells; parasites, allergy. Th17: neutrophils; extracellular bacteria, fungi. Cytotoxic T cells: kill infected and tumour cells. Regulatory T cells: dampen responses.",
      ["Th1.", "Th2.", "Th17.", "Cytotoxic.", "Regulatory."],
      ["Th1", "Th2", "Th17", "Cytotoxic T cells", "Regulatory T cells"],
      [("Th1", "Macrophages: mycobacteria"), ("Th2", "B cells: parasites, allergy"), ("Th17", "Neutrophils: bacteria, fungi"), ("Cytotoxic (CD8)", "Kill infected cells"), ("Regulatory", "Dampen; tolerance")])

B.reuse("u06-12", "bio-immune-response", "The secondary response is faster, larger and longer: the basis of boosters.")

# u06-13 Antibodies
table("u06-13", "vet-ig-classes", "Antibody classes",
      "IgG is the main antibody in the colostrum of most domestic species.",
      "Four classes. IgM: first in a primary response, pentamer, activates complement. IgG: main in blood and colostrum. IgA: mucosal; milk, saliva, gut. IgE: on mast cells; parasites and allergy.",
      ["IgM: first.", "IgG: blood, colostrum.", "IgA: mucosa.", "IgE: mast cells."],
      ["IgM", "IgG", "IgA", "IgE", "pentamer"],
      [("IgM", "First made; pentamer"), ("IgG", "Blood; colostrum"), ("IgA", "Mucosa, milk, saliva"), ("IgE", "Mast cells: parasites, allergy")])

B.reuse("u06-13", "bio-clonal-selection", "A B cell with the matching receptor multiplies into plasma and memory cells.")

B.mk("u06-13", "vet-paired-sera", "graph", "Paired sera: a fourfold rise",
     "A positive titre alone may reflect vaccination or maternal antibody.",
     "Illustrative antibody titres: the acute sample at week 0 is 1:40; the convalescent sample 2–4 weeks later is 1:160, a fourfold rise, suggesting recent infection.",
     ["Acute 1:40.", "Convalescent 1:160.", "Fourfold rise."],
     terms=["Paired sera", "fourfold rise", "two to four weeks"],
     range={"x": [0, 4], "y": [0, 200]}, ticks=[[0, 1, 2, 3, 4], [0, 40, 80, 120, 160, 200]], height=260,
     axisLabels=["weeks after first sample", "reciprocal titre"], labelHalo=True,
     curves=[{"expr": "40+40*x", "domain": [0, 3], "colour": "a1", "width": 3}],
     points=[{"x": 0, "y": 40, "label": "acute 1:40", "dx": 16, "dy": -12}, {"x": 3, "y": 160, "label": "1:160 (×4)", "dy": -12, "colour": "a2"}],
     checks=[{"type": "value", "expr": "40+40*x", "x": 3, "between": [159, 161], "name": "fourfold at 3 weeks"}])

# u06-14 Hypersensitivity
B.mk("u06-14", "vet-hypersensitivity", "blocks", "The four types of hypersensitivity",
     "Type I reactions and anaphylaxis are emergencies.",
     "Type I (immediate, IgE on mast cells): atopic dermatitis, sweet itch, anaphylaxis. Type II (cytotoxic antibody on cells): neonatal isoerythrolysis, IMHA. Type III (immune complexes): glomerulonephritis, purpura haemorrhagica after strangles. Type IV (delayed, T cells): contact dermatitis, tuberculin reaction.",
     ["I: IgE.", "II: cytotoxic.", "III: complexes.", "IV: T cells."],
     terms=["Gell and Coombs", "Type I", "Type II", "Type III", "Type IV", "purpura haemorrhagica"],
     cols=2, rows=4, cover=True, rowH=60, narrowGrid=True, narrowRowH=74,
     blocks=[{"label": "I: IgE, mast cells", "note": "minutes", "col": 0, "row": 0, "colour": "a2"}, {"label": "Atopy, sweet itch, anaphylaxis", "col": 1, "row": 0, "colour": "a2"},
             {"label": "II: antibody on cells", "col": 0, "row": 1, "colour": "a3"}, {"label": "Neonatal isoerythrolysis, IMHA", "col": 1, "row": 1, "colour": "a3"},
             {"label": "III: immune complexes", "col": 0, "row": 2, "colour": "a5"}, {"label": "Glomerulonephritis, purpura", "col": 1, "row": 2, "colour": "a5"},
             {"label": "IV: T cells, delayed", "col": 0, "row": 3, "colour": "a1"}, {"label": "Contact dermatitis, tuberculin", "col": 1, "row": 3, "colour": "a1"}])

chain("u06-14", "vet-ni-path", "Neonatal isoerythrolysis in a foal",
      "The foal is normal at birth and becomes weak and jaundiced after suckling.",
      "A chain: the mare is sensitised to red cell antigens the foal inherits from the stallion; she makes antibodies; they concentrate in colostrum; the foal absorbs them; they destroy its red cells (type II).",
      ["Mare sensitised.", "Antibodies in colostrum.", "Foal absorbs.", "Red cells destroyed."],
      ["neonatal isoerythrolysis", "colostral antibodies"],
      [("Mare sensitised", "to stallion's antigens"), ("Antibodies in colostrum", None), ("Foal sucks", "absorbs IgG")],
      "red cells destroyed: type II")

table("u06-14", "vet-autoimmune", "Autoimmune diseases",
      "Sudden pale gums, weakness or collapse needs urgent attention.",
      "Four. IMHA: red cells destroyed (ACVIM consensus). Immune-mediated thrombocytopenia: bleeding. Pemphigus foliaceus: crusting skin. Acquired myasthenia gravis: acetylcholine receptor antibodies, weakness, megaoesophagus.",
      ["IMHA.", "ITP.", "Pemphigus.", "Myasthenia."],
      ["Immune-mediated haemolytic anaemia", "Immune-mediated thrombocytopenia", "Pemphigus foliaceus", "Acquired myasthenia gravis", "tolerance"],
      [("IMHA", "Red cells destroyed"), ("Immune-mediated thrombocytopenia", "Low platelets: bleeding"), ("Pemphigus foliaceus", "Crusting skin"), ("Myasthenia gravis", "ACh receptor antibodies")])

# u06-15 Maternal immunity
B.mk("u06-15", "vet-colostrum-timing", "graph", "Why colostrum must come early",
     "The newborn gut absorbs whole antibody only for the first day or so.",
     "Schematic: the newborn gut's ability to absorb whole IgG is highest at birth and falls to near zero by about 24 hours. Calves should receive colostrum within the first 2 hours.",
     ["High at birth.", "Falls by 24 h.", "Feed within 2 h."],
     terms=["colostrum", "2 hours", "Failure of passive transfer"],
     range={"x": [0, 30], "y": [0, 110]}, ticks=[[0, 2, 6, 12, 24], [0, 50, 100]], height=260,
     axisLabels=["hours after birth", "absorption (% of maximum, schematic)"], labelHalo=True,
     curves=[{"expr": "100*(1-x/24)*(1+abs(1-x/24))/2+0*x", "domain": [0, 24], "colour": "a1", "width": 3}],
     points=[{"x": 2, "y": 87.8, "label": "feed by 2 h", "dx": 14, "dy": -8, "colour": "good"}],
     checks=[{"type": "value", "expr": "100*(1-x/24)*(1+abs(1-x/24))/2+0*x", "x": 24, "between": [-0.1, 0.1], "name": "zero at 24 h"}])

row("u06-15", "vet-three-qs", "Colostrum: the 3 Qs",
    "Check quality with a Brix refractometer.",
    "AHDB's 3 Qs for dairy calves: quality (Brix refractometer or colostrometer); quantity (about 10% of body weight); quickness (within the first 2 hours). Clean collection and storage.",
    ["Quality.", "Quantity: 10%.", "Quickness: 2 h."],
    ["quality", "quantity", "quickness", "10 percent of body weight", "Brix refractometer"],
    [("Quality", "Brix refractometer", "a1"), ("Quantity", "≈ 10% of body weight", "a4"), ("Quickness", "within 2 hours", "a3")])

chain("u06-15", "vet-maternal-interference", "Maternal antibody and vaccine failure",
      "WSAVA: the last puppy or kitten dose at 16 weeks or older.",
      "A chain: maternal antibody from colostrum protects the neonate; it declines over weeks to months; while it lasts it neutralises vaccine; so several doses are given, the last at 16 weeks or older.",
      ["Maternal antibody.", "Declines.", "Neutralises vaccine.", "Last dose ≥16 weeks."],
      ["Maternal antibody", "neutralise", "16 weeks or older"],
      [("Maternal antibody", "protects"), ("Declines", "weeks to months"), ("Blocks vaccine", None)],
      "repeat doses; last ≥ 16 weeks")

# u06-16 Vaccination principles
table("u06-16", "vet-vaccine-types", "Vaccine types",
      "Autogenous vaccines are made under Veterinary Medicines Directorate rules.",
      "Five types. Modified live: strong, often one dose, cell-mediated; unsuitable for some pregnant animals. Inactivated: safe, needs adjuvant and boosters. Toxoids: clostridial, tetanus. Subunit and recombinant, including vectored. Autogenous: from the farm's own isolates.",
      ["Modified live.", "Inactivated.", "Toxoid.", "Subunit, vectored.", "Autogenous."],
      ["Modified live", "Inactivated", "Toxoids", "Subunit", "vectored", "Autogenous vaccines"],
      [("Modified live", "Strong; not in some pregnancies"), ("Inactivated", "Safe; adjuvant, boosters"), ("Toxoid", "Clostridial, tetanus"), ("Subunit, vectored", "Key antigens only"), ("Autogenous", "Farm's own isolate; VMD")])

table("u06-16", "vet-herd-immunity", "Herd immunity",
      "DIVA marker vaccines allow testing alongside vaccination.",
      "When enough animals are immune, transmission falls and unvaccinated animals are protected. Low coverage: infection passes from one susceptible animal to the next. High coverage: most contacts are immune, so chains of transmission break and the unvaccinated are shielded.",
      ["Low coverage: spreads.", "High coverage: chains break.", "Unvaccinated protected."],
      ["Herd immunity", "DIVA"],
      [("Low coverage", "Infected → susceptible → susceptible: spreads"), ("High coverage", "Infected → immune: chain breaks"), ("Unvaccinated animal", "Protected by immune neighbours")], colours=("bad", "good", "a3"))

row("u06-16", "vet-adverse-events", "Vaccine adverse events",
    "Report suspected reactions to the Veterinary Medicines Directorate.",
    "From common to rare: mild lethargy; anaphylaxis; feline injection site sarcoma. Decisions balance benefit, risk and lifestyle.",
    ["Mild lethargy.", "Anaphylaxis.", "Injection site sarcoma."],
    ["lethargy", "anaphylaxis", "feline injection site sarcoma", "Veterinary Medicines Directorate"],
    [("Mild lethargy", "common", "muted"), ("Anaphylaxis", "rare", "a2"), ("Injection site sarcoma", "rare, cats", "a5")])

# u06-17 Companion animal vaccination
B.mk("u06-17", "vet-core-vaccines", "blocks", "Core vaccines for dogs and cats",
     "Non-core (leptospirosis, kennel cough) depend on lifestyle and risk.",
     "Dogs: canine distemper virus, canine adenovirus (infectious hepatitis), canine parvovirus, plus rabies where endemic or required. Cats: feline panleucopenia virus, feline herpesvirus-1, feline calicivirus.",
     ["Dog: distemper, adenovirus, parvovirus.", "Cat: panleucopenia, herpesvirus, calicivirus."],
     terms=["core vaccines", "canine distemper virus", "canine adenovirus", "canine parvovirus", "feline panleucopenia virus", "feline calicivirus"],
     cols=2, rows=4, cover=True, rowH=54, narrowGrid=True, narrowRowH=64,
     blocks=[{"label": "Dog core", "col": 0, "row": 0, "colour": "a1"}, {"label": "Cat core", "col": 1, "row": 0, "colour": "a3"},
             {"label": "Distemper", "col": 0, "row": 1, "colour": "a1"}, {"label": "Panleucopenia", "col": 1, "row": 1, "colour": "a3"},
             {"label": "Adenovirus (hepatitis)", "col": 0, "row": 2, "colour": "a1"}, {"label": "Herpesvirus-1", "col": 1, "row": 2, "colour": "a3"},
             {"label": "Parvovirus", "col": 0, "row": 3, "colour": "a1"}, {"label": "Calicivirus", "col": 1, "row": 3, "colour": "a3"}])

B.mk("u06-17", "vet-puppy-schedule", "graph", "A puppy vaccination timeline",
     "Core boosters for adult dogs: no more often than every three years.",
     "Doses at about 8, 12 and 16 weeks (every 2–4 weeks from 6–8 weeks until 16 weeks or older), then about 26 weeks to catch any blocked by maternal antibody.",
     ["8 wk.", "12 wk.", "16 wk.", "26 wk."],
     terms=["6 to 8 weeks", "2 to 4 weeks", "16 weeks or older", "26 weeks", "three years"],
     range={"x": [0, 30], "y": [0, 2]}, ticks=[[0, 8, 12, 16, 26], []], grid=False, height=200,
     axisLabels=["age (weeks)", ""], xLabelBelow=True, labelHalo=True,
     curves=[{"expr": "1", "domain": [6, 16], "colour": "a1", "width": 4, "label": "primary course", "labelAt": [11, 1.5]}],
     points=[{"x": 8, "y": 1, "label": ""}, {"x": 12, "y": 1, "label": ""}, {"x": 16, "y": 1, "label": "≥16 wk", "dy": 18},
             {"x": 26, "y": 1, "label": "26 wk", "dy": -16, "colour": "a2"}],
     checks=[{"type": "value", "expr": "1", "x": 12, "between": [0.9, 1.1], "name": "course line"}])

# u06-18 Farm and horse vaccination
table("u06-18", "vet-farm-vaccines", "Common farm vaccines",
      "Dam vaccination protects calves through colostrum.",
      "Three species. Cattle: BVD, IBR, leptospirosis, clostridial, respiratory; dam vaccines for rotavirus, coronavirus, E. coli. Sheep: clostridial and pasteurella; enzootic abortion and toxoplasmosis before tupping.",
      ["Cattle.", "Dam vaccines.", "Sheep.", "Before tupping."],
      ["bovine viral diarrhoea", "infectious bovine rhinotracheitis", "Dam vaccination", "clostridial and pasteurella", "enzootic abortion"],
      [("Cattle", "BVD, IBR, lepto, clostridia, BRD"), ("Dam vaccine", "Rota, corona, E. coli → colostrum"), ("Sheep", "Clostridial, pasteurella"), ("Before tupping", "Enzootic abortion, toxoplasmosis")])

table("u06-18", "vet-horse-vaccines", "Horse vaccines",
      "Vaccination dates must be recorded in the passport by a vet.",
      "Four. Equine influenza: required by the BHA for racing and FEI for competition. Tetanus: strongly recommended for all horses. Equine herpesvirus: respiratory disease and abortion. Strangles: part of yard biosecurity.",
      ["Influenza.", "Tetanus.", "EHV.", "Strangles."],
      ["Equine influenza", "British Horseracing Authority", "Tetanus", "Equine herpesvirus", "strangles"],
      [("Equine influenza", "BHA, FEI rules"), ("Tetanus", "All horses"), ("Equine herpesvirus", "Respiratory, abortion"), ("Strangles", "Yard biosecurity")])

chain("u06-18", "vet-vaccine-plan", "Planning farm vaccination",
      "Review outcomes each year in the health plan.",
      "A chain: identify diseases and risks (testing, history); time vaccines before risk periods (housing, tupping, lambing); follow the data sheet, refrigerate, record; combine with biosecurity, colostrum and husbandry; review annually.",
      ["Identify risks.", "Time before risk.", "Data sheet, fridge.", "Combine.", "Review."],
      ["herd or flock health plan", "before housing, tupping or lambing", "data sheet", "biosecurity"],
      [("Identify risks", "testing, history"), ("Time it", "before housing, tupping"), ("Store, record", "fridge, data sheet"), ("Combine", "biosecurity, colostrum")],
      "review each year")

B.save()
