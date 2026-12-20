"""Dentistry 07, dental materials."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("dentistry", "u07")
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


# u07-01 Properties
B.mk("u07-01", "dent-stress-strain", "graph", "Stiffness, strength and toughness (illustrative)",
     "The slope is the elastic modulus (stiffness); the end of each line is fracture; the area under it is toughness. A stiff, brittle material breaks early; a less stiff one can absorb more energy.",
     "Graph of stress against strain in arbitrary units. Material A rises steeply (slope 4) and fractures at strain 1, stress 4. Material B rises more gently (slope 2) and fractures at strain 2.5, stress 5. The area under B is larger.",
     ["A: steeper slope, stiffer.", "A fractures at strain 1.", "B: gentler slope, less stiff.", "B fractures at strain 2.5 with more area under it: tougher."],
     terms=["elastic modulus", "stiffness", "toughness", "Brittle", "Ultimate strength"],
     range={"x": [0, 3], "y": [0, 6]}, ticks=[[1, 2, 3], [2, 4, 6]], height=[340, 320], xLabelBelow=True,
     axisLabels=["strain", "stress / MPa (illustrative)"],
     curves=[{"expr": "4*x", "colour": "a3", "domain": [0, 1], "label": "A: stiff, brittle", "labelAt": [0.15, 4.6]},
             {"expr": "2*x", "colour": "a1", "domain": [0, 2.5], "label": "B: tougher", "labelAt": [2.05, 5.5]}],
     points=[{"x": 1, "y": 4}, {"x": 2.5, "y": 5}],
     checks=[{"type": "area", "expr": "4*x", "from": 0, "to": 1, "value": 2, "tol": 0.01, "name": "A absorbs energy 2 before fracture"},
             {"type": "area", "expr": "2*x", "from": 0, "to": 2.5, "value": 6.25, "tol": 0.01, "name": "B absorbs 6.25: it is tougher"},
             {"type": "slope", "expr": "4*x", "x": 0.5, "value": 4, "name": "A is twice as stiff as B"}])

table("u07-01", "dent-physical-properties", "Physical properties that matter",
      "Laboratory values do not always predict clinical survival.",
      "Five rows: thermal conductivity, amalgam conducts, so protect the pulp; thermal expansion mismatch, percolation at margins; hardness, wear of the opposing tooth; water sorption, dimensional stability; creep, slow deformation under load.",
      ["Conductivity.", "Expansion.", "Hardness.", "Water sorption.", "Creep."],
      ["Thermal conductivity", "Coefficient of thermal expansion", "Hardness", "Water sorption", "Creep"],
      [("Thermal conductivity", "Amalgam: protect pulp"), ("Thermal expansion", "Mismatch: percolation"), ("Hardness", "Opposing tooth wear"), ("Water sorption", "Dimensional change"), ("Creep", "Older amalgams")])

table("u07-01", "dent-enamel-dentine-mech", "Enamel and dentine compared",
      "A material close to dentine in modulus spreads load evenly; cervical restorations need flexibility.",
      "Two rows: enamel, high modulus, low toughness; dentine, less stiff, tougher.",
      ["Enamel: stiff, brittle.", "Dentine: tougher."],
      ["Enamel has a high modulus", "dentine is less stiff but tougher", "cervical restorations"],
      [("Enamel", "Stiff, low toughness"), ("Dentine", "Less stiff, tougher")])

# u07-02 Biocompatibility
chain("u07-02", "dent-biocompat-testing", "How biocompatibility is tested",
      "ISO 10993 and ISO 7405 set the methods.",
      "A sequence: cytotoxicity in cell culture; usage tests in animals; clinical studies in patients; then post-market reporting through MHRA Yellow Card.",
      ["Cytotoxicity.", "Usage tests.", "Clinical studies.", "Yellow Card."],
      ["cytotoxicity", "usage tests", "clinical studies", "Yellow Card"],
      [("Cytotoxicity", "cell culture"), ("Usage tests", "animals"), ("Clinical studies", "patients")], "Post-market: MHRA Yellow Card", kind="sequence")

table("u07-02", "dent-material-reactions", "Local and systemic reactions",
      "No material is completely inert; freshly mixed materials leach more.",
      "Two rows: local, pulpal inflammation, gingival irritation, lichenoid reaction next to amalgam; systemic, allergy.",
      ["Local.", "Systemic."],
      ["local", "systemic", "oral lichenoid reaction", "leach"],
      [("Local", "Pulp, gingiva, lichenoid"), ("Systemic", "Allergy")])

table("u07-02", "dent-occupational-allergy", "Allergens in the surgery",
      "Ask about latex allergy in every medical history; anaphylaxis needs the emergency protocol and 999.",
      "Three rows: methacrylate monomers, allergic contact dermatitis on fingertips, pass through gloves in minutes; nickel in base-metal alloys; latex, up to anaphylaxis.",
      ["Methacrylates.", "Nickel.", "Latex."],
      ["Methacrylate monomers", "allergic contact dermatitis", "Nickel", "Latex allergy"],
      [("Methacrylate monomers", "Through gloves: no touching"), ("Nickel", "Base-metal alloys"), ("Latex", "Up to anaphylaxis")])

# u07-03 Adhesion
chain("u07-03", "dent-enamel-etch", "Bonding to enamel",
      "Buonocore, 1955. Saliva or blood after etching means re-etch.",
      "A chain: 30–40% phosphoric acid for 15–30 seconds; prisms dissolve selectively, a frosty porous surface; low-viscosity resin flows in; resin tags give micromechanical retention.",
      ["Etch.", "Frosty surface.", "Resin flows.", "Resin tags."],
      ["Buonocore", "phosphoric acid", "resin tags", "micromechanical retention"],
      [("Etch 30–40% H₃PO₄", "15–30 s"), ("Frosty, porous enamel", None), ("Resin flows in", None)], "Resin tags: micromechanical retention")

chain("u07-03", "dent-hybrid-layer", "Making the hybrid layer",
      "Nakabayashi, 1982. Over-drying collapses the collagen.",
      "A chain: cutting leaves a smear layer; acid removes it and exposes collagen; primer (HEMA) penetrates; adhesive fills the collagen; the resin-infiltrated hybrid layer.",
      ["Smear layer.", "Collagen exposed.", "Primer.", "Adhesive.", "Hybrid layer."],
      ["smear layer", "collagen network", "HEMA", "hybrid layer", "Nakabayashi"],
      [("Smear layer", "blocks tubules"), ("Acid exposes collagen", None), ("Primer (HEMA) penetrates", None), ("Adhesive fills", None)], "Hybrid layer")

table("u07-03", "dent-adhesive-families", "Adhesive families",
      "10-MDP also bonds chemically to calcium in hydroxyapatite.",
      "Three rows: etch-and-rinse, separate etch, best for enamel; self-etch, acidic primer without rinsing, less sensitivity; universal, either mode, often with selective enamel etching.",
      ["Etch-and-rinse.", "Self-etch.", "Universal."],
      ["Etch-and-rinse", "Self-etch", "Universal", "10-MDP"],
      [("Etch-and-rinse", "Separate etch; best on enamel"), ("Self-etch", "No rinse; less sensitivity"), ("Universal", "Either; etch enamel selectively")])

# u07-04 Amalgam
table("u07-04", "dent-amalgam-copper", "Low- or high-copper amalgam",
      "Amalgam is non-adhesive and now comes only in pre-dosed capsules.",
      "Two columns. Low copper: weak corrodible gamma-2 tin–mercury phase. High copper, over about 12%: most gamma-2 eliminated, stronger, less creep and marginal breakdown.",
      ["Low copper: gamma-2.", "High copper: stronger."],
      ["gamma-2 phase", "high-copper", "creep", "pre-dosed capsules"],
      [("Low copper", "High copper (>12%)"), ("Gamma-2 forms", "Gamma-2 eliminated"), ("Corrodes, weaker", "Stronger"), ("More creep", "Less marginal breakdown")])

radial("u07-04", "dent-amalgam-failure", "How amalgam restorations fail",
       "Margins need a butt joint of about 90 degrees: amalgam is weak in thin edges.",
       "Centre: amalgam failure. Arms: marginal ditching; bulk fracture; secondary caries; fracture of weakened cusps.",
       ["Ditching.", "Bulk fracture.", "Secondary caries.", "Cusp fracture."],
       ["marginal ditching", "bulk fracture", "secondary caries", "90 degrees"],
       "Amalgam failure", [("Marginal ditching", None), ("Bulk fracture", None), ("Secondary caries", None), ("Cusp fracture", None)])

table("u07-04", "dent-amalgam-regulation", "Amalgam regulation",
      "No good evidence links amalgam to systemic illness; removing sound amalgam is not recommended.",
      "Three rows: Minamata Convention 2013, phase down; Regulation (EU) 2017/852, no amalgam in deciduous teeth, under-15s, pregnant or breastfeeding women unless strictly necessary; encapsulation and separators required.",
      ["Minamata.", "2017/852 limits.", "Capsules, separators."],
      ["Minamata Convention on Mercury", "Regulation (EU) 2017/852", "children under 15", "amalgam separators"],
      [("Minamata (2013)", "Phase down"), ("EU 2017/852 (UK)", "Not: primary teeth, <15, pregnancy"), ("Required", "Capsules, separators")])

# u07-05 Composites
radial("u07-05", "dent-composite-parts", "What is in a resin composite",
       "Camphorquinone absorbs blue light at about 470 nm.",
       "Centre: resin composite. Arms: resin matrix (Bis-GMA, UDMA, TEGDMA); filler (silica, barium glass); silane coupling agent; photoinitiator (camphorquinone and amine).",
       ["Matrix.", "Filler.", "Silane.", "Photoinitiator."],
       ["resin matrix", "filler", "silane coupling agent", "camphorquinone"],
       "Resin composite", [("Resin matrix", "Bis-GMA, UDMA, TEGDMA"), ("Filler", "strength, radiopacity"), ("Silane", "bonds filler to matrix"), ("Photoinitiator", "camphorquinone, 470 nm")])

chain("u07-05", "dent-shrinkage-stress", "Why polymerisation shrinkage matters",
      "Incremental oblique layers of about 2 mm reduce stress and ensure full cure.",
      "A chain: composite shrinks 2–3% by volume; stress builds at the bonded interface, worse with a high C-factor; marginal gaps, cusp deflection, post-operative sensitivity.",
      ["Shrinkage.", "Interface stress.", "High C-factor.", "Gaps and sensitivity."],
      ["shrinkage stress", "C-factor", "Incremental placement", "cusp deflection"],
      [("Shrinks 2–3% by volume", None), ("Stress at bonded interface", None), ("High C-factor (Class I)", "more bonded walls")], "Gaps, cusp deflection, sensitivity", endColour="bad")

table("u07-05", "dent-composite-types", "Types of composite",
      "Under-cured composite is weaker and releases more monomer.",
      "Four rows: microfilled, polishes well, weaker; hybrid and nanohybrid, balanced; flowable, less filler, liners and small cavities; bulk-fill, layers of about 4 mm.",
      ["Microfilled.", "Nanohybrid.", "Flowable.", "Bulk-fill."],
      ["Microfilled", "nanohybrid", "Flowable", "Bulk-fill"],
      [("Microfilled", "Polishes well; weaker"), ("Hybrid, nanohybrid", "Strength and polish"), ("Flowable", "Low filler; liners"), ("Bulk-fill", "~4 mm layers")])

# u07-06 GIC
chain("u07-06", "dent-gic-setting", "How glass ionomer sets",
      "Wilson and Kent, 1972. Protect early from water and drying.",
      "A chain: polyalkenoic acid attacks fluoroaluminosilicate glass; calcium, aluminium and fluoride ions released; calcium then aluminium cross-link polyacid chains; salt matrix around unreacted glass; continues for weeks.",
      ["Acid attacks glass.", "Ions released.", "Cross-linking.", "Salt matrix."],
      ["fluoroaluminosilicate glass", "polyalkenoic acid", "cross-link the polyacid chains", "acid–base reaction"],
      [("Acid attacks glass", None), ("Ca, Al, F ions released", None), ("Ca then Al cross-link", "polyacid chains")], "Salt matrix; matures for weeks")

table("u07-06", "dent-gic-properties", "Glass ionomer: strengths and limits",
      "A brief polyacrylic acid conditioner improves the bond.",
      "Two columns. Strengths: chemical bond, fluoride release and uptake, expansion close to tooth. Limits: weaker, brittle, less wear-resistant, less aesthetic.",
      ["Chemical bond, fluoride.", "Weaker, less aesthetic."],
      ["chemically", "fluoride", "less wear-resistant"],
      [("Strengths", "Limits"), ("Chemical bond", "Weaker, brittle"), ("Releases fluoride", "Less wear-resistant"), ("Expansion like tooth", "Less aesthetic")])

radial("u07-06", "dent-gic-uses", "Where glass ionomer is used",
       "High-viscosity GICs handle better and are stronger.",
       "Centre: GIC. Arms: primary teeth and high caries risk; root caries and cervical lesions; ART; fissure sealants on partly erupted molars; luting and bases (sandwich technique).",
       ["Primary teeth.", "Root caries.", "ART.", "Sealants.", "Luting, base."],
       ["primary teeth", "Root caries", "Atraumatic restorative treatment", "sandwich technique"],
       "GIC", [("Primary teeth", "high caries risk"), ("Root, cervical", "poor moisture control"), ("ART", "hand instruments"), ("Sealants", "partly erupted"), ("Luting, base", "sandwich")], offset=0)

# u07-07 RMGI and compomers
row("u07-07", "dent-ionomer-spectrum", "From ionomer to composite",
    "Fluoride release falls along the spectrum, while strength and aesthetics rise.",
    "Four boxes in order: conventional GIC; RMGI; compomer; composite.",
    ["GIC.", "RMGI.", "Compomer.", "Composite."],
    ["conventional GIC", "RMGI", "compomer", "composite"],
    [("Conventional GIC", "most fluoride", "a4"), ("RMGI", None, "a1"), ("Compomer", None, "a5"), ("Composite", "strongest, best looking", "a3")], rowH=100)

table("u07-07", "dent-rmgi-setting", "How an RMGI sets",
      "RMGIs contain HEMA, a potential allergen.",
      "Two rows: light-activated polymerisation of the resin, immediate initial set; acid–base reaction, continuing afterwards.",
      ["Light cure.", "Acid–base."],
      ["light-activated polymerisation", "acid–base reaction", "HEMA"],
      [("Light-activated polymerisation", "Immediate initial set"), ("Acid–base reaction", "Continues afterwards")])

table("u07-07", "dent-compomer", "Compomers in brief",
      "Largely displaced by composite and RMGI.",
      "Four rows: mainly resin with acid-functional monomers; light-cured, limited later acid–base; need a bonding agent; less fluoride than GIC or RMGI.",
      ["Resin-based.", "Light-cured.", "Bonding agent.", "Less fluoride."],
      ["Compomers", "polyacid-modified resin composites", "bonding agent"],
      [("Composition", "Resin + acid monomers"), ("Setting", "Light cure; little acid–base"), ("Bonding", "Needs bonding agent"), ("Fluoride", "Less than GIC, RMGI")])

# u07-08 Cements
table("u07-08", "dent-luting-cements", "Luting cements",
      "Film thickness should be no more than about 25 micrometres so restorations seat.",
      "Four rows: zinc phosphate, strong, acidic, mechanical only; zinc polycarboxylate, chemical bond, less irritant; GIC and RMGI, chemical bond, fluoride, metal crowns; resin cements, strongest, essential for etchable ceramics.",
      ["Zinc phosphate.", "Polycarboxylate.", "GIC, RMGI.", "Resin."],
      ["zinc phosphate", "Zinc polycarboxylate", "Resin cements", "etchable ceramics", "25 micrometres"],
      [("Zinc phosphate", "Strong; acidic; mechanical"), ("Zinc polycarboxylate", "Chemical; gentler"), ("GIC, RMGI", "Chemical; fluoride"), ("Resin", "Strongest; for ceramics")])

table("u07-08", "dent-liners", "Liners, bases and capping",
      "With well-bonded composite, a separate liner is often unnecessary except very deep.",
      "Three rows: calcium hydroxide liner, alkaline, stimulates tertiary dentine, weak and soluble; GIC or RMGI base, replaces dentine; calcium silicate (MTA, Biodentine), pulp capping.",
      ["Calcium hydroxide.", "GIC base.", "Calcium silicate."],
      ["liner", "base", "Calcium hydroxide", "Calcium silicate"],
      [("Calcium hydroxide liner", "Alkaline; weak, soluble"), ("GIC/RMGI base", "Replaces dentine"), ("Calcium silicate", "Pulp capping")])

chain("u07-08", "dent-eugenol-resin", "Why ZOE and resin do not mix",
      "Use non-eugenol temporary cement before resin work.",
      "A chain: zinc oxide–eugenol placed as a temporary; eugenol remains in the dentine; it inhibits resin polymerisation; the later composite or resin cement bond is weakened.",
      ["ZOE temporary.", "Eugenol remains.", "Inhibits polymerisation."],
      ["Zinc oxide–eugenol", "inhibits resin polymerisation", "Non-eugenol"],
      [("ZOE temporary", "soothing"), ("Eugenol remains", None), ("Inhibits polymerisation", None)], "Weak resin bond", endColour="bad")

# u07-09 Impressions
table("u07-09", "dent-impression-classes", "Rigid or elastic impression materials",
      "Rigid materials cannot record undercuts.",
      "Two rows: rigid, plaster, compound and ZOE paste, mainly edentulous; elastic, hydrocolloids (alginate) and elastomers (polysulfide, condensation and addition silicone, polyether).",
      ["Rigid.", "Elastic."],
      ["rigid", "elastic", "hydrocolloids", "elastomers"],
      [("Rigid", "Plaster, compound, ZOE: edentulous"), ("Elastic", "Alginate; silicones, polyether")])

table("u07-09", "dent-impression-materials", "Comparing the main elastic materials",
      "Latex gloves can inhibit the set of addition silicone.",
      "Four rows: alginate, cheap and quick, tears, unstable, cast promptly; addition silicone, accurate, stable, pour more than once; polyether, accurate, hydrophilic, stiff; condensation silicone, releases ethanol, shrinks.",
      ["Alginate.", "Addition silicone.", "Polyether.", "Condensation silicone."],
      ["Alginate", "Addition silicone", "Polyether", "Condensation silicone"],
      [("Alginate", "Tears; cast promptly"), ("Addition silicone", "Accurate; repour"), ("Polyether", "Hydrophilic; stiff"), ("Condensation silicone", "Ethanol; shrinks")])

chain("u07-09", "dent-impression-handling", "From mouth to laboratory",
      "Intraoral scanners avoid material distortion but struggle with deep margins and bleeding.",
      "A chain: correct tray (rigid with adhesive for elastomers, perforated for alginate); rinse; disinfect with a compatible product per HTM 01-05; label the disinfection on the prescription.",
      ["Tray.", "Rinse.", "Disinfect.", "Label."],
      ["perforated tray", "disinfect", "HTM 01-05", "laboratory prescription"],
      [("Right tray", "adhesive or perforated"), ("Rinse", None), ("Disinfect", "HTM 01-05")], "Label it on the prescription")

# u07-10 Gypsum
chain("u07-10", "dent-gypsum-setting", "How gypsum sets",
      "Immersion in water gives greater, hygroscopic expansion.",
      "A chain: hemihydrate mixed with water dissolves; dihydrate crystals precipitate; crystals grow and interlock; exothermic set with small setting expansion.",
      ["Dissolves.", "Precipitates.", "Interlocks.", "Expands."],
      ["calcium sulphate hemihydrate", "dihydrate crystals precipitate", "exothermic", "setting expansion"],
      [("Hemihydrate dissolves", None), ("Dihydrate precipitates", None), ("Crystals interlock", None)], "Solid: heat, small expansion")

table("u07-10", "dent-gypsum-types", "Types of gypsum",
      "Type 5 die stone has higher expansion.",
      "Four rows: Type 1 impression plaster; Type 2 model plaster, beta, weak, study models; Type 3 dental stone, alpha, stronger, denture working models; Types 4 and 5 die stone, strongest, crown and bridge dies.",
      ["Type 1.", "Type 2.", "Type 3.", "Types 4, 5."],
      ["Model plaster", "Dental stone", "Die stone", "beta-hemihydrate", "alpha-hemihydrate"],
      [("Type 1", "Impression plaster"), ("Type 2: model plaster", "Beta; weak; study models"), ("Type 3: dental stone", "Alpha; denture models"), ("Types 4–5: die stone", "Strongest; dies")])

table("u07-10", "dent-gypsum-control", "Controlling gypsum",
      "More water gives a weaker, more porous product.",
      "Three rows: lower water to powder ratio, stronger but less working time; accelerators such as potassium sulphate; retarders such as borax or citrate.",
      ["Lower W:P.", "Accelerators.", "Retarders."],
      ["water to powder ratio", "Accelerators", "Retarders", "potassium sulphate"],
      [("Lower water:powder", "Stronger; less time"), ("Accelerators", "Potassium sulphate, slurry"), ("Retarders", "Borax, citrate")])

# u07-11 Ceramics
B.mk("u07-11", "dent-ceramic-strength", "barchart", "Flexural strength of glass-ceramic and zirconia",
     "High-translucency zirconias are less strong. Feldspathic porcelain is the weakest and most lifelike.",
     "Bar chart of approximate flexural strength: lithium disilicate about 400 MPa; zirconia over 900 MPa.",
     ["Lithium disilicate about 350–400 MPa.", "Zirconia over 900 MPa."],
     terms=["Lithium disilicate", "flexural strength", "Zirconia", "900 MPa"],
     categories=["lithium disilicate", "zirconia"], values=[400, 900], range={"y": [0, 1000]}, ticks=[250, 500, 750, 1000],
     axisLabels=["ceramic", "flexural strength / MPa"], checks=[{"type": "mode", "value": "zirconia", "name": "zirconia is the strongest"}])

table("u07-11", "dent-ceramic-classes", "Ceramics by glass content",
      "Ceramics fail from surface flaws under tension, so thickness and support matter.",
      "Three rows: predominantly glassy (feldspathic), most translucent, weakest; particle-filled glass-ceramics (leucite, lithium disilicate); polycrystalline (alumina, zirconia), strongest, most opaque.",
      ["Glassy.", "Glass-ceramic.", "Polycrystalline."],
      ["Predominantly glassy", "glass-ceramics", "Polycrystalline", "feldspathic porcelain"],
      [("Predominantly glassy", "Feldspathic: lifelike, weak"), ("Glass-ceramic", "Leucite, lithium disilicate"), ("Polycrystalline", "Zirconia: strong, opaque")])

table("u07-11", "dent-ceramic-bonding", "Preparing a ceramic for bonding",
      "Hydrofluoric acid is highly hazardous: full protection, away from soft tissue.",
      "Two columns. Glass-containing: hydrofluoric acid etch, silane, resin cement. Zirconia: cannot be etched, air-abrade, MDP primer or cement, or conventional cementation.",
      ["Glass: HF, silane.", "Zirconia: abrade, MDP."],
      ["hydrofluoric acid", "silane", "air-abraded", "MDP-containing"],
      [("Glass-containing", "Zirconia"), ("Hydrofluoric acid etch", "Cannot be etched"), ("Silane", "Air-abrade"), ("Resin cement", "MDP primer or cement")])

chain("u07-11", "dent-transformation-toughening", "Transformation toughening in zirconia",
      "Monolithic zirconia avoids chipping of veneering porcelain.",
      "A chain: a crack reaches yttria-stabilised zirconia; tetragonal grains at the tip transform to monoclinic; the larger monoclinic grains expand; the crack is squeezed closed.",
      ["Crack.", "Tetragonal to monoclinic.", "Expansion.", "Crack closed."],
      ["transformation toughening", "tetragonal", "monoclinic"],
      [("Crack tip", None), ("Tetragonal → monoclinic", None), ("Grains expand", None)], "Crack squeezed closed")

# u07-12 Alloys
stack("u07-12", "dent-alloy-classes", "Alloys by noble metal content",
      "Gold alloys are also typed by hardness, Type 1 soft to Type 4 extra hard.",
      "From top: high noble, at least 60% noble with at least 40% gold; noble, at least 25%; predominantly base metal, under 25%, cobalt–chromium, nickel–chromium, titanium.",
      ["High noble.", "Noble.", "Base metal."],
      ["High noble", "Noble", "Predominantly base-metal", "cobalt–chromium"],
      [("High noble", "≥60% noble, ≥40% gold"), ("Noble", "≥25% noble"), ("Predominantly base metal", "<25%: Co–Cr, Ni–Cr, Ti")], "")

table("u07-12", "dent-base-alloys", "Base-metal and wire alloys",
      "Chromium's passive oxide film gives corrosion resistance.",
      "Three rows: cobalt–chromium, stiff, partial denture frameworks; nickel–chromium, metal-ceramic crowns, nickel allergy; nickel–titanium, orthodontic wires, superelastic, shape memory.",
      ["Co–Cr.", "Ni–Cr.", "NiTi."],
      ["Cobalt–chromium", "Nickel–chromium", "nickel–titanium", "superelasticity"],
      [("Cobalt–chromium", "Stiff; denture frameworks"), ("Nickel–chromium", "Crowns; nickel allergy"), ("Nickel–titanium", "Wires; superelastic")])

chain("u07-12", "dent-lost-wax", "The lost-wax technique",
      "CAD-CAM milling and selective laser melting increasingly replace casting.",
      "A chain: wax pattern; invested in a refractory mould; wax burned out; molten alloy cast into the space, with investment expansion compensating casting shrinkage.",
      ["Wax pattern.", "Invest.", "Burn out.", "Cast."],
      ["lost-wax technique", "invested", "casting shrinkage"],
      [("Wax pattern", None), ("Invest", "refractory mould"), ("Burn out wax", None)], "Cast alloy; expansion offsets shrinkage")

# u07-13 Denture base
chain("u07-13", "dent-pmma-cure", "How PMMA polymerises",
      "PMMA is light, cheap, repairable and aesthetic, but has low impact strength and fatigue resistance.",
      "A chain: powder (PMMA beads, benzoyl peroxide) mixed with liquid (methyl methacrylate monomer); dough packed; heat or an amine activator splits benzoyl peroxide into free radicals; addition polymerisation.",
      ["Mix.", "Pack.", "Free radicals.", "Polymerise."],
      ["polymethyl methacrylate", "benzoyl peroxide", "free radicals", "addition polymerisation"],
      [("Powder + liquid", "beads + monomer"), ("Dough packed", None), ("Heat or amine", "benzoyl peroxide → radicals")], "Addition polymerisation")

table("u07-13", "dent-pmma-types", "Processing PMMA",
      "Soft liners help patients with thin or sensitive mucosa.",
      "Four rows: heat-cured, least residual monomer; self-cured, repairs and trays, more monomer; injection-moulded or milled, less shrinkage and porosity; high-impact, rubber particles.",
      ["Heat-cured.", "Self-cured.", "Injection, milled.", "High-impact."],
      ["Heat-cured", "Self-cured", "Injection-moulded", "High-impact"],
      [("Heat-cured", "Best; least monomer"), ("Self-cured", "Repairs, trays"), ("Injection, CAD-CAM", "Less porosity"), ("High-impact", "Resists dropping")])

table("u07-13", "dent-denture-faults", "Denture faults and causes",
      "A denture ulcer not healing within about two weeks of adjustment needs urgent referral (NICE NG12).",
      "Four rows: gaseous porosity, flask heated too fast; contraction porosity, too little dough; residual monomer, irritation; fracture, impact or fatigue at the upper midline.",
      ["Gaseous porosity.", "Contraction porosity.", "Residual monomer.", "Fracture."],
      ["Gaseous porosity", "Contraction porosity", "Residual monomer", "midline"],
      [("Gaseous porosity", "Heated too fast"), ("Contraction porosity", "Too little dough"), ("Residual monomer", "Mucosal irritation"), ("Fracture", "Dropped; midline fatigue")])

# u07-14 Endodontic materials
table("u07-14", "dent-irrigants", "Endodontic irrigants and medicament",
      "Flush between chlorhexidine and hypochlorite: they form a precipitate.",
      "Four rows: sodium hypochlorite, antimicrobial, dissolves tissue; EDTA, removes inorganic smear layer; chlorhexidine, antimicrobial, no tissue dissolution; calcium hydroxide, interappointment medicament.",
      ["Hypochlorite.", "EDTA.", "Chlorhexidine.", "Calcium hydroxide."],
      ["Sodium hypochlorite", "EDTA", "Chlorhexidine", "intracanal medicament"],
      [("Sodium hypochlorite", "Kills; dissolves tissue"), ("EDTA", "Removes smear layer"), ("Chlorhexidine", "Kills; no dissolving"), ("Calcium hydroxide", "Between visits")])

row("u07-14", "dent-hypochlorite-safety", "Preventing a hypochlorite accident",
    "Extrusion beyond the apex causes severe pain and swelling.",
    "Three boxes: rubber dam; side-vented needle that does not bind; gentle irrigation.",
    ["Rubber dam.", "Side-vented needle.", "Gentle."],
    ["hypochlorite accident", "rubber dam", "side-vented needle"],
    [("Rubber dam", None, "a1"), ("Side-vented needle", "not binding", "a4"), ("Gentle irrigation", None, "a3")])

radial("u07-14", "dent-calcium-silicate-uses", "Uses of calcium silicate cements",
       "Grey MTA can discolour teeth; use tooth-coloured variants anteriorly.",
       "Centre: MTA, Biodentine. Arms: pulp capping; pulpotomy; perforation repair; root-end filling; apexification.",
       ["Pulp capping.", "Pulpotomy.", "Perforation repair.", "Root-end filling.", "Apexification."],
       ["Mineral trioxide aggregate", "pulp capping", "perforation repair", "apexification"],
       "MTA, Biodentine", [("Pulp capping", None), ("Pulpotomy", None), ("Perforation repair", None), ("Root-end filling", None), ("Apexification", None)], offset=0)

# u07-15 Implants
radial("u07-15", "dent-osseointegration-factors", "Albrektsson's six factors",
       "Gentle surgery that avoids overheating bone, and good primary stability, help integration.",
       "Centre: osseointegration. Arms: implant material; implant design; surface condition; state of the host bed; surgical technique; loading conditions.",
       ["Material.", "Design.", "Surface.", "Host bed.", "Surgery.", "Loading."],
       ["Osseointegration", "implant material", "surface condition", "host bed", "loading conditions"],
       "Osseointegration", [("Material", "titanium oxide"), ("Design", None), ("Surface", "moderately rough"), ("Host bed", None), ("Surgical technique", "no overheating"), ("Loading", None)], offset=0)

table("u07-15", "dent-implant-materials", "Implant materials and surfaces",
      "Excess cement at cemented crown margins causes peri-implant inflammation.",
      "Three rows: commercially pure titanium and titanium–zirconium, most used; moderately rough surfaces, faster stronger bone contact; zirconia implants, tooth-coloured, less long-term evidence.",
      ["Titanium.", "Rough surfaces.", "Zirconia."],
      ["Commercially pure titanium", "Moderately rough", "Zirconia"],
      [("Titanium, Ti–Zr", "Most widely used"), ("Moderately rough surface", "Faster bone contact"), ("Zirconia implants", "Tooth-coloured; less evidence")])

radial("u07-15", "dent-implant-risk", "Risks for implant problems",
       "Baseline radiographs and probing allow early detection.",
       "Centre: implant risk. Arms: smoking; uncontrolled diabetes; history of periodontitis; poor plaque control; antiresorptive medicines.",
       ["Smoking.", "Diabetes.", "Periodontitis.", "Plaque.", "Antiresorptives."],
       ["Smoking", "uncontrolled diabetes", "history of periodontitis", "antiresorptives"],
       "Implant risk", [("Smoking", None), ("Uncontrolled diabetes", None), ("Past periodontitis", None), ("Poor plaque control", None), ("Antiresorptives", None)], offset=0)

B.save()
