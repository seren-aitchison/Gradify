"""Health 03, nutrition."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("health", "u03")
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


# u03-01 carbs
table("u03-01", "hlth-carb-types", "Types of carbohydrate",
      "Carbohydrates give about 4 kcal per gram; fibre about 2.",
      "Rows: sugars, monosaccharides and disaccharides; starches, chains of glucose in bread, rice, potatoes; dietary fibre, resists digestion, cellulose, pectins, resistant starch.",
      ["Sugars.", "Starches.", "Fibre."],
      ["Sugars", "Starches", "Dietary fibre", "glycaemic index"],
      [("Sugars", "Glucose, sucrose, lactose"), ("Starches", "Bread, rice, potatoes"), ("Dietary fibre", "Cellulose, pectins")])

table("u03-01", "hlth-free-sugars", "Free sugar or not?",
      "SACN: free sugars no more than 5% of energy, about 30 g a day.",
      "Two columns. Free sugars: added sugar, honey, syrups, fruit juice. Not free: sugars in intact fruit and vegetables, and in milk.",
      ["Free.", "Not free."],
      ["Free sugars", "30 g a day", "no more than 5% of daily energy"],
      [("Free sugars", "Not free sugars"), ("Added sugar", "Whole fruit"), ("Honey, syrups", "Vegetables"), ("Fruit juice", "Milk")])

B.mk("u03-01", "hlth-fibre-age", "barchart", "Fibre targets by age",
     "The average UK adult eats about 20 g, two-thirds of the 30 g target.",
     "Bar chart of daily fibre targets: 2 to 5 years 15 g; 5 to 11 years 20 g; 11 to 16 years 25 g; adults 30 g.",
     ["15.", "20.", "25.", "30."],
     terms=["30 g of fibre a day", "15 g at 2–5 years", "about 20 g a day"],
     categories=["2–5 y", "5–11 y", "11–16 y", "adult"], values=[15, 20, 25, 30], range={"y": [0, 30]}, ticks=[5, 10, 15, 20, 25, 30],
     axisLabels=["age", "fibre g/day"], checks=[{"type": "mode", "value": "adult", "name": "adults need the most fibre"}])

# u03-02 protein
radial("u03-02", "hlth-protein-functions", "What protein does",
       "9 of the 20 amino acids are essential: they must come from food.",
       "Centre: protein. Arms: growth and repair; enzymes; hormones such as insulin; antibodies; transport such as haemoglobin; energy if short.",
       ["Repair.", "Enzymes.", "Hormones.", "Antibodies.", "Transport.", "Energy."],
       ["amino acids", "9 are essential", "antibodies"],
       "Protein", [("Growth, repair", None), ("Enzymes", None), ("Hormones", "insulin"), ("Antibodies", None), ("Transport", "haemoglobin"), ("Energy", "if short")])

table("u03-02", "hlth-protein-complementation", "Complementing plant proteins",
      "Soya and quinoa have good amino acid profiles on their own.",
      "Rows: cereals, low in lysine; pulses, low in methionine; together, such as beans on toast, all essential amino acids.",
      ["Cereals.", "Pulses.", "Together."],
      ["Protein complementation", "lysine", "methionine", "beans on toast"],
      [("Cereals", "Low in lysine"), ("Pulses", "Low in methionine"), ("Beans on toast", "Complete together")])

table("u03-02", "hlth-protein-rni", "Protein for a 70 kg adult",
      "Needs rise in growth, pregnancy, breastfeeding and recovery.",
      "Rows: RNI 0.75 g per kg per day; weight 70 kg; 0.75 times 70 is 52.5 g a day.",
      ["0.75 g/kg.", "70 kg.", "52.5 g."],
      ["0.75 g protein per kg"],
      [("RNI", "0.75 g per kg per day"), ("Body weight", "70 kg"), ("Need", "0.75 × 70 = 52.5 g/day")])

# u03-03 fats
table("u03-03", "hlth-fat-types", "Types of fat",
      "Replace saturated fat with unsaturated, not refined carbohydrate.",
      "Rows: saturated, no double bonds, butter, lard, palm oil; monounsaturated, one double bond, olive and rapeseed oil; polyunsaturated, omega-6 and omega-3, oily fish; trans, raise LDL and lower HDL.",
      ["Saturated.", "Mono.", "Poly.", "Trans."],
      ["Saturated fats", "Monounsaturated fats", "Polyunsaturated fats", "Trans fats"],
      [("Saturated", "Butter, lard, palm oil"), ("Monounsaturated", "Olive, rapeseed oil"), ("Polyunsaturated", "Omega-3: oily fish"), ("Trans", "Raise LDL, lower HDL")])

B.mk("u03-03", "hlth-energy-per-gram", "barchart", "Energy per gram",
     "Fat gives more than twice the energy of carbohydrate or protein.",
     "Bar chart of kcal per gram: carbohydrate 4; protein 4; alcohol 7; fat 9.",
     ["Carbohydrate 4.", "Protein 4.", "Alcohol 7.", "Fat 9."],
     terms=["9 kcal per gram", "fat-soluble vitamins"],
     categories=["carbohydrate", "protein", "alcohol", "fat"], values=[4, 4, 7, 9], range={"y": [0, 10]}, ticks=[2, 4, 6, 8, 10],
     axisLabels=["nutrient", "kcal per g"], checks=[{"type": "mode", "value": "fat", "name": "fat gives the most energy per gram"}])

table("u03-03", "hlth-fat-limits", "Fat recommendations",
      "SACN, 2019.",
      "Rows: saturated fat, no more than 10% of energy, about 30 g men, 20 g women; trans fat, no more than 2%; fish, two portions a week, one oily.",
      ["Saturated.", "Trans.", "Fish."],
      ["10% of food energy", "two portions a week", "Trans fats"],
      [("Saturated fat", "≤10% energy: 30 g men, 20 g women"), ("Trans fat", "≤2% energy"), ("Fish", "2 a week, 1 oily")])

# u03-04 vitamins
table("u03-04", "hlth-fat-soluble-vitamins", "Fat-soluble vitamins",
      "They are stored, so excess can build up: too much vitamin A harms a fetus.",
      "Rows: A, vision, liver and orange vegetables, night blindness; D, calcium absorption, sunlight and oily fish, rickets and osteomalacia; E, antioxidant, oils and nuts; K, clotting, leafy greens.",
      ["A.", "D.", "E.", "K."],
      ["Vitamin A", "Vitamin D", "Vitamin E", "Vitamin K"],
      [("A: vision", "Lack: night blindness"), ("D: calcium uptake", "Lack: rickets"), ("E: antioxidant", "Oils, nuts"), ("K: clotting", "Given to newborns")])

table("u03-04", "hlth-water-soluble-vitamins", "Water-soluble vitamins",
      "Not stored, and easily lost in cooking water.",
      "Rows: thiamin, beriberi; niacin, pellagra; folate, megaloblastic anaemia and neural tube defects; B12, animal foods, anaemia and nerve damage; C, collagen, scurvy.",
      ["Thiamin.", "Niacin.", "Folate.", "B12.", "C."],
      ["folate", "B12", "Vitamin C", "scurvy"],
      [("Thiamin (B1)", "Lack: beriberi"), ("Niacin (B3)", "Lack: pellagra"), ("Folate", "Lack: neural tube defects"), ("B12", "Lack: anaemia, nerves"), ("Vitamin C", "Lack: scurvy")])

table("u03-04", "hlth-vitamin-d-advice", "Who needs vitamin D?",
      "SACN (2016): 10 micrograms a day for everyone over 1.",
      "Rows: everyone, consider a supplement in autumn and winter; little sun or darker skin, all year; women planning pregnancy, folic acid 400 micrograms until 12 weeks.",
      ["Everyone winter.", "All year groups.", "Folic acid."],
      ["10 micrograms a day", "400 micrograms a day", "darker skin"],
      [("Everyone", "Vitamin D in autumn, winter"), ("Little sun, darker skin", "Vitamin D all year"), ("Planning pregnancy", "Folic acid 400 µg")])

# u03-05 minerals
table("u03-05", "hlth-minerals", "Key minerals",
      "More is not always better: high-dose iron is dangerous to children.",
      "Rows: calcium, bones and clotting, RNI 700 mg; sodium, fluid balance, too much from processed food; potassium, lowers blood pressure; iodine, thyroid hormones, pregnancy; zinc, immunity, healing.",
      ["Calcium.", "Sodium.", "Potassium.", "Iodine.", "Zinc."],
      ["Calcium", "Sodium", "Potassium", "Iodine"],
      [("Calcium", "Bones; RNI 700 mg"), ("Sodium", "Too much: processed"), ("Potassium", "Lowers BP"), ("Iodine", "Thyroid; pregnancy"), ("Zinc", "Immunity, healing")])

B.mk("u03-05", "hlth-iron-rni", "barchart", "Iron needs, ages 19–50",
     "Women need more iron because of blood lost in periods.",
     "Bar chart of iron RNI: men 8.7 mg a day; women 14.8 mg a day.",
     ["Men 8.7.", "Women 14.8."],
     terms=["8.7 mg", "14.8 mg", "Iron"],
     categories=["men", "women"], values=[8.7, 14.8], range={"y": [0, 16]}, ticks=[4, 8, 12, 16],
     axisLabels=["group", "mg per day"], checks=[{"type": "mode", "value": "women", "name": "women need more iron"}])

table("u03-05", "hlth-iron-absorption", "Helping non-haem iron absorption",
      "Haem iron from meat and fish is absorbed well.",
      "Two columns. Helps: vitamin C, such as peppers or orange juice with the meal. Hinders: tea and coffee with meals, phytates.",
      ["Helps.", "Hinders."],
      ["non-haem iron", "vitamin C", "phytates"],
      [("Helps", "Hinders"), ("Vitamin C with meal", "Tea with meal"), ("Peppers, citrus", "Coffee"), ("Haem iron alongside", "Phytates")])

# u03-06 water
table("u03-06", "hlth-water-balance", "Water in and out",
      "ADH concentrates urine when the blood is too concentrated.",
      "Two columns. Inputs: drinks, water in food about 20%, metabolic water. Outputs: urine, sweat, breathing, faeces.",
      ["In.", "Out."],
      ["Inputs", "Outputs", "metabolic water"],
      [("In", "Out"), ("Drinks", "Urine"), ("Food (~20%)", "Sweat"), ("Metabolic water", "Breath, faeces")])

B.mk("u03-06", "hlth-water-efsa", "barchart", "Total water a day (EFSA)",
     "From food and drink; more in heat, exercise, fever and breastfeeding.",
     "Bar chart of total daily water: women 2.0 litres; men 2.5 litres.",
     ["Women 2.0.", "Men 2.5."],
     terms=["2.0 litres a day for women", "2.5 litres for men"],
     categories=["women", "men"], values=[2.0, 2.5], range={"y": [0, 3]}, ticks=[0.5, 1, 1.5, 2, 2.5, 3],
     axisLabels=["group", "litres per day"], checks=[{"type": "mode", "value": "men", "name": "men need more"}])

table("u03-06", "hlth-dehydration-risk", "Who is at risk of dehydration",
      "Too much water in endurance events can cause hyponatraemia.",
      "Rows: older adults, less thirst, falls, infections, confusion; babies, high turnover, diarrhoea and vomiting; exercisers in heat.",
      ["Older.", "Babies.", "Exercise."],
      ["Older adults", "Babies and young children", "hyponatraemia"],
      [("Older adults", "Less thirst: falls, confusion"), ("Babies, children", "Fast loss in D&V"), ("Exercising in heat", "Risk both ways")])

# u03-07 Eatwell
table("u03-07", "hlth-eatwell", "The Eatwell Guide",
      "Foods high in fat, salt and sugar sit outside the guide.",
      "Rows: fruit and vegetables, just over a third, five a day; starchy carbohydrates, just over a third, wholegrain; proteins, more beans, two fish a week; dairy, lower fat and sugar; oils, unsaturated, small amounts.",
      ["Fruit, veg.", "Starch.", "Protein.", "Dairy.", "Oils."],
      ["Eatwell Guide", "5 portions a day", "Dairy and alternatives", "Oils and spreads"],
      [("Fruit, vegetables", "Just over a third"), ("Starchy carbs", "Just over a third"), ("Proteins", "More pulses, 2 fish"), ("Dairy", "Lower fat, sugar"), ("Oils, spreads", "Small, unsaturated")])

table("u03-07", "hlth-portion-rules", "What counts as a portion",
      "At least 5 portions of fruit and vegetables a day.",
      "Rows: fresh fruit or vegetables, 80 g; dried fruit, 30 g; juice or smoothie, 150 ml, counts once a day at most.",
      ["80 g.", "30 g.", "150 ml once."],
      ["80 g", "30 g for dried fruit", "150 ml"],
      [("Fruit or veg", "80 g"), ("Dried fruit", "30 g"), ("Juice, smoothie", "150 ml, once a day max")])

table("u03-07", "hlth-eatwell-limits", "Eatwell: strengths and limits",
      "Affordability is a barrier for low-income households.",
      "Two columns. Strengths: evidence-based, simple and visual, flexible for cuisines. Limits: not under 2s, no portions or meal patterns, hard for mixed dishes.",
      ["Strengths.", "Limits."],
      ["Strengths", "Limitations"],
      [("Strengths", "Limitations"), ("Evidence-based", "Not for under 2s"), ("Simple, visual", "No portion sizes"), ("Flexible cuisines", "Mixed dishes, cost")])

# u03-08 energy
B.mk("u03-08", "hlth-energy-expenditure", "barchart", "Where daily energy goes",
     "Physical activity is the most variable part.",
     "Bar chart of share of daily energy expenditure: basal metabolic rate about 65%; physical activity about 25%; thermic effect of food about 10%.",
     ["BMR about 65.", "Activity about 25.", "Food about 10."],
     terms=["Basal metabolic rate", "Thermic effect of food", "60–70%"],
     categories=["BMR", "activity", "digesting food"], values=[65, 25, 10], range={"y": [0, 70]}, ticks=[10, 20, 30, 40, 50, 60, 70],
     axisLabels=["component", "% of daily energy"], checks=[{"type": "mode", "value": "BMR", "name": "BMR is the largest part"}])

B.mk("u03-08", "hlth-tee-pal", "graph", "Energy need = BMR × PAL",
     "For a BMR of 1,500 kcal, PAL 1.6 gives 2,400 kcal a day.",
     "Graph of total energy expenditure against physical activity level for a BMR of 1,500 kcal: a straight line through 2,100 at PAL 1.4 and 2,400 at 1.6.",
     ["Straight line: 1,500 kcal per unit of PAL.", "PAL 1.4: 2,100 kcal.", "PAL 1.6: 2,400 kcal."],
     terms=["BMR × PAL", "physical activity level"],
     range={"x": [1.2, 2.0], "y": [1600, 3000]}, ticks=[[1.2, 1.4, 1.6, 1.8, 2.0], [1800, 2100, 2400, 2700, 3000]], height=[340, 320], xLabelBelow=True,
     axisLabels=["PAL", "kcal per day"],
     curves=[{"expr": "1500*x", "colour": "a1"}],
     points=[{"x": 1.4, "y": 2100, "label": "inactive 2,100"}, {"x": 1.6, "y": 2400, "label": "moderate 2,400"}],
     checks=[{"type": "point", "expr": "1500*x", "x": 1.6, "y": 2400, "name": "PAL 1.6 gives 2,400 kcal"},
             {"type": "point", "expr": "1500*x", "x": 1.4, "y": 2100, "name": "PAL 1.4 gives 2,100 kcal"}])

stack("u03-08", "hlth-bmi-bands", "Adult BMI bands",
      "Lower thresholds apply for some ethnic groups: overweight from 23, obesity from 27.5.",
      "From highest: 30 or more, obesity; 25 to 29.9, overweight; 18.5 to 24.9, healthy; under 18.5, underweight.",
      ["Obesity.", "Overweight.", "Healthy.", "Underweight."],
      ["BMI", "18.5–24.9", "Waist-to-height ratio"],
      [("≥ 30", "obesity"), ("25–29.9", "overweight"), ("18.5–24.9", "healthy"), ("< 18.5", "underweight")], "lower BMI")

# u03-09 labels
table("u03-09", "hlth-traffic-lights", "Traffic-light thresholds per 100 g",
      "Red is high, green is low.",
      "Rows: fat, high over 17.5 g, low 3 g or less; saturates, over 5 g, 1.5 g; sugars, over 22.5 g, 5 g; salt, over 1.5 g, 0.3 g.",
      ["Fat.", "Saturates.", "Sugars.", "Salt."],
      ["traffic-light labels", "17.5 g", "22.5 g"],
      [("Fat", "High >17.5 g; low ≤3 g"), ("Saturates", "High >5 g; low ≤1.5 g"), ("Sugars", "High >22.5 g; low ≤5 g"), ("Salt", "High >1.5 g; low ≤0.3 g")])

table("u03-09", "hlth-label-musts", "What a label must show",
      "Food Information Regulations 2014.",
      "Rows: nutrition declaration per 100 g; ingredients in descending weight; 14 allergens emphasised; date mark, name, quantity.",
      ["Nutrition.", "Ingredients.", "Allergens.", "Date."],
      ["nutrition declaration", "ingredients list", "allergens", "date mark"],
      [("Nutrition declaration", "Per 100 g"), ("Ingredients", "Descending weight"), ("14 allergens", "Emphasised"), ("Date mark", "Name, quantity")])

table("u03-09", "hlth-use-by-best-before", "Use by or best before",
      "Eggs shouldn't be eaten after their best before date.",
      "Two rows: use by, safety, don't eat after; best before, quality, may be safe after.",
      ["Use by.", "Best before."],
      ["Use by", "Best before"],
      [("Use by", "Safety: never after"), ("Best before", "Quality: may be safe")])

# u03-10 salt sugar fat
B.mk("u03-10", "hlth-salt-intake", "barchart", "Salt: target and reality",
     "About three-quarters of salt comes from processed foods.",
     "Bar chart of daily salt: adult maximum 6 g; average UK adult intake about 8 g.",
     ["Target 6.", "Actual 8."],
     terms=["6 g a day", "about 8 g"],
     categories=["maximum advised", "average intake"], values=[6, 8], range={"y": [0, 10]}, ticks=[2, 4, 6, 8, 10],
     axisLabels=["measure", "salt g/day"], checks=[{"type": "mode", "value": "average intake", "name": "intake exceeds the maximum"}])

table("u03-10", "hlth-ssf-effects", "Salt, sugar, saturated fat",
      "Salt = sodium × 2.5.",
      "Rows: salt, max 6 g, raises blood pressure; free sugars, max 5% energy, decay and obesity; saturated fat, max 10% energy, raises LDL.",
      ["Salt.", "Sugar.", "Sat fat."],
      ["raises blood pressure", "LDL cholesterol", "sodium × 2.5"],
      [("Salt ≤6 g", "Raises blood pressure"), ("Free sugars ≤5%", "Decay, obesity"), ("Saturated fat ≤10%", "Raises LDL")])

table("u03-10", "hlth-sugar-levy", "The Soft Drinks Industry Levy",
      "Many manufacturers reformulated before it started in April 2018.",
      "Rows: under 5 g sugar per 100 ml, no levy; 5 g or more, lower charge; 8 g or more, higher charge.",
      ["Under 5.", "5 or more.", "8 or more."],
      ["Soft Drinks Industry Levy", "5 g or more", "8 g or more"],
      [("< 5 g per 100 ml", "No levy"), ("≥ 5 g", "Lower rate"), ("≥ 8 g", "Higher rate")])

# u03-11 UPF
stack("u03-11", "hlth-nova", "The NOVA classification",
      "Groups foods by the extent and purpose of processing.",
      "Groups: 1 unprocessed or minimal, fruit, milk, eggs; 2 culinary ingredients, oils, sugar, salt; 3 processed, cheese, tinned veg; 4 ultra-processed, industrial formulations.",
      ["1.", "2.", "3.", "4."],
      ["NOVA", "ultra-processed foods", "Group 4"],
      [("1 Unprocessed", "fruit, milk, eggs"), ("2 Culinary ingredients", "oils, sugar, salt"), ("3 Processed", "cheese, tinned veg"), ("4 Ultra-processed", "emulsifiers, flavourings")], "more processed")

table("u03-11", "hlth-hall-2019", "Hall 2019: the UPF trial",
      "20 adults, two weeks on each diet, matched for presented nutrients.",
      "Rows: design, randomised crossover in 20 adults; result, about 500 kcal a day more on the ultra-processed diet; outcome, weight gain; limit, small and short.",
      ["Design.", "Result.", "Outcome.", "Limit."],
      ["Hall et al., 2019", "500 kcal"],
      [("Design", "20 adults, 2 weeks each"), ("Result", "~500 kcal/day more"), ("Outcome", "Weight gain on UPF"), ("Limit", "Small, short")])

table("u03-11", "hlth-upf-debate", "Why UPF is debated",
      "SACN (2023): associations concerning, evidence limited.",
      "Two columns. Concern: observational links with obesity, diabetes, CVD, death; energy-dense, eaten quickly. Caution: NOVA broad, hard to separate processing from nutrients, some UPFs healthy such as wholemeal bread.",
      ["Concern.", "Caution."],
      ["SACN", "Observational studies", "wholemeal sliced bread"],
      [("Concern", "Caution"), ("Links to obesity, CVD", "NOVA is broad"), ("Energy-dense", "Nutrients confound"), ("Eaten quickly", "Some UPF fit advice")])

# u03-12 pregnancy infancy
table("u03-12", "hlth-pregnancy-nutrition", "Nutrition in pregnancy",
      "Healthy Start helps pregnant women on a low income.",
      "Rows: folic acid 400 micrograms to 12 weeks; vitamin D 10 micrograms; energy, extra 200 kcal only in the last trimester; avoid alcohol, liver, unpasteurised cheese, high-mercury fish; caffeine up to 200 mg.",
      ["Folic.", "D.", "Energy.", "Avoid.", "Caffeine."],
      ["Folic acid", "200 kcal", "200 mg", "listeria"],
      [("Folic acid", "400 µg to 12 weeks"), ("Vitamin D", "10 µg daily"), ("Energy", "+200 kcal last 3 months"), ("Avoid", "Alcohol, liver, listeria"), ("Caffeine", "≤200 mg a day")])

stack("u03-12", "hlth-infant-feeding", "Infant feeding timeline",
      "Start solids around 6 months, not earlier to help sleep.",
      "In order: birth, breast milk or formula, vitamin D for breastfed babies; around 6 months, solids, allergens one at a time; under 12 months, no honey or cow's milk as main drink; under 5, no whole nuts.",
      ["Birth.", "6 months.", "12 months.", "5 years."],
      ["exclusive breastfeeding", "around 6 months", "honey under 12 months", "whole nuts under 5"],
      [("Birth", "breast milk; vitamin D"), ("Around 6 months", "start solids"), ("Before 12 months", "no honey, no cow's milk drink"), ("Before 5 years", "no whole nuts")], "older")

table("u03-12", "hlth-solids-readiness", "Signs a baby is ready for solids",
      "At 4 months these signs are usually absent; baby rice won't help sleep.",
      "Rows: sits up; holds head steady; swallows food rather than pushing it out.",
      ["Sits.", "Head.", "Swallows."],
      ["sit up", "hold their head steady", "swallow food"],
      [("Can sit up", "With support"), ("Head steady", "Holds it"), ("Swallows food", "Not pushing out")])

# u03-13 childhood
table("u03-13", "hlth-child-ages", "Needs at different ages",
      "Vitamins A, C and D are advised from 6 months to 5 years.",
      "Rows: 1 to 5, small stomachs, regular snacks, whole milk until 2; 5 to 11, Eatwell applies; adolescents, growth spurt, more calcium and iron.",
      ["1–5.", "5–11.", "Teens."],
      ["1–5 years", "5–11 years", "Adolescents", "peak bone mass"],
      [("1–5 years", "Snacks; whole milk to 2"), ("5–11 years", "Eatwell; fewer sugary drinks"), ("Adolescents", "Calcium, iron, energy")])

table("u03-13", "hlth-ncmp", "National Child Measurement Programme",
      "Rates are about twice as high in the most deprived areas.",
      "Two rows: Reception, age 4 to 5, around 1 in 10 with obesity; Year 6, age 10 to 11, over 1 in 5.",
      ["Reception.", "Year 6."],
      ["National Child Measurement Programme", "Reception", "Year 6"],
      [("Reception (4–5)", "~1 in 10 obese"), ("Year 6 (10–11)", "Over 1 in 5 obese")])

radial("u03-13", "hlth-child-interventions", "Policies for children's diets",
       "Check current law: policy on energy drinks has been changing.",
       "Centre: children's diets. Arms: school food standards; universal infant free school meals; Healthy Start; advertising restrictions; Soft Drinks Industry Levy.",
       ["Standards.", "Free meals.", "Healthy Start.", "Adverts.", "Levy."],
       ["School food standards", "Healthy Start", "free school meals"],
       "Children", [("School food standards", None), ("Infant free meals", None), ("Healthy Start", None), ("Advert limits", None), ("Sugar levy", None)])

# u03-14 older age
table("u03-14", "hlth-older-needs", "Changing needs in older age",
      "Older people indoors should take vitamin D all year.",
      "Rows: energy, falls; protein, same or higher; vitamin D, skin makes less; B12, absorption falls with low acid, metformin, PPIs; fibre and fluid, constipation.",
      ["Energy.", "Protein.", "D.", "B12.", "Fibre."],
      ["Vitamin B12", "atrophic gastritis", "metformin"],
      [("Energy", "Falls"), ("Protein", "Same or more"), ("Vitamin D", "10 µg all year if indoors"), ("Vitamin B12", "Absorption falls"), ("Fibre, fluid", "Prevent constipation")])

chain("u03-14", "hlth-sarcopenia", "Sarcopenia",
      "Resistance exercise is the most effective intervention.",
      "A sequence: loss of muscle mass and strength; falls; frailty; loss of independence.",
      ["Muscle loss.", "Falls.", "Frailty.", "Dependence."],
      ["Sarcopenia", "Resistance exercise", "frailty"],
      [("Muscle mass, strength lost", None), ("Falls", None), ("Frailty", None)], "Loss of independence", endColour="bad")

radial("u03-14", "hlth-older-barriers", "Why an older man loses weight",
       "Bereavement, loneliness and cooking skills can all play a part.",
       "Centre: poor intake. Arms: physical, teeth, swallowing, taste; psychological and social, bereavement, loneliness, depression; economic, income, shops; medical, illness, medicines.",
       ["Physical.", "Social.", "Economic.", "Medical."],
       ["Physical", "bereavement", "Economic", "Medical"],
       "Poor intake", [("Physical", "teeth, taste"), ("Social", "bereavement, loneliness"), ("Economic", "income, shops"), ("Medical", "illness, medicines")])

# u03-15 vegetarian
table("u03-15", "hlth-veggie-types", "Types of vegetarian diet",
      "Pescatarian is not strictly vegetarian.",
      "Rows: lacto-ovo, dairy and eggs; lacto, dairy no eggs; pescatarian, fish; vegan, no animal products.",
      ["Lacto-ovo.", "Lacto.", "Pescatarian.", "Vegan."],
      ["Lacto-ovo vegetarian", "Pescatarian", "Vegan"],
      [("Lacto-ovo", "Dairy, eggs"), ("Lacto", "Dairy, no eggs"), ("Pescatarian", "Fish, no meat"), ("Vegan", "No animal products")])

radial("u03-15", "hlth-vegan-nutrients", "Nutrients to plan in a vegan diet",
       "B12 must come from fortified foods or supplements.",
       "Centre: vegan diet. Arms: B12; iodine; iron and zinc; calcium; omega-3 from algal oil; vitamin D in a vegan form.",
       ["B12.", "Iodine.", "Iron, zinc.", "Calcium.", "Omega-3.", "D."],
       ["Vitamin B12", "Iodine", "algal oil", "lanolin"],
       "Vegan", [("B12", "must supplement"), ("Iodine", None), ("Iron, zinc", None), ("Calcium", "fortified drinks"), ("Omega-3", "algal oil"), ("Vitamin D", "vegan form")])

table("u03-15", "hlth-epic-oxford", "EPIC-Oxford findings",
      "Well-planned vegan diets can support health at every age (BDA).",
      "Rows: vegetarians, lower ischaemic heart disease, higher haemorrhagic stroke; vegans, higher fracture risk.",
      ["IHD lower.", "Stroke higher.", "Fractures."],
      ["EPIC-Oxford", "haemorrhagic stroke", "fractures"],
      [("Heart disease", "Lower in vegetarians"), ("Haemorrhagic stroke", "Higher in vegetarians"), ("Fractures", "Higher in vegans")])

# u03-16 malnutrition
table("u03-16", "hlth-malnutrition-forms", "Forms of malnutrition",
      "BAPEN: about 3 million people in the UK malnourished or at risk.",
      "Two rows: undernutrition, too little energy or nutrients, weight loss and deficiencies; overnutrition, too much energy, overweight and obesity. The WHO calls both together a double burden.",
      ["Under.", "Over."],
      ["Undernutrition", "Overnutrition", "double burden"],
      [("Undernutrition", "Wasting, deficiencies"), ("Overnutrition", "Overweight, obesity")])

chain("u03-16", "hlth-must", "Screening with MUST",
      "Score 0 low risk, 1 medium, 2 or more high.",
      "A sequence: BMI score; unplanned weight loss score; acute illness with no intake over 5 days; add up; follow local guidelines.",
      ["BMI.", "Weight loss.", "Acute illness.", "Total.", "Act."],
      ["MUST", "unplanned weight loss", "2 or more high risk"],
      [("BMI score", "0–2"), ("Weight loss score", "0–2"), ("Acute illness", "2 if no intake >5 days"), ("Add up", "0 low, 1 medium, 2+ high")], "Follow local plan", kind="sequence")

chain("u03-16", "hlth-refeeding", "Refeeding syndrome",
      "NICE CG32: identify those at risk and feed cautiously.",
      "A sequence: severe malnutrition; eating restarts; rapid electrolyte shifts, low phosphate; heart failure and death.",
      ["Malnourished.", "Feeding.", "Low phosphate.", "Heart failure."],
      ["Refeeding syndrome", "low phosphate", "NICE CG32"],
      [("Severely malnourished", None), ("Feeding restarts", None), ("Electrolyte shift", "low phosphate")], "Heart failure, death", endColour="bad")

# u03-17 chronic disease
table("u03-17", "hlth-diet-disease", "Diet and chronic disease",
      "Dietary patterns often show clearer links than single nutrients.",
      "Rows: cardiovascular, salt and saturated fat raise risk, fibre and oily fish protect; type 2 diabetes, body fat, sugary drinks, DiRECT remission; cancer, processed meat Group 1, fibre protects; caries, sugar frequency.",
      ["CVD.", "Diabetes.", "Cancer.", "Caries."],
      ["Cardiovascular disease", "DiRECT trial", "Dental caries"],
      [("Cardiovascular", "Salt, sat fat; fibre protects"), ("Type 2 diabetes", "Body fat; DiRECT remission"), ("Bowel cancer", "Processed meat; fibre protects"), ("Caries", "Sugar frequency")])

table("u03-17", "hlth-iarc-meat", "IARC on meat (2015)",
      "Group 1 means strong evidence it causes cancer, not that the risk is as large as smoking.",
      "Two rows: processed meat, Group 1, carcinogenic; red meat, Group 2A, probably carcinogenic, for bowel cancer.",
      ["Processed.", "Red."],
      ["processed meat", "Group 1", "Group 2A"],
      [("Processed meat", "Group 1: carcinogenic"), ("Red meat", "Group 2A: probably")])

table("u03-17", "hlth-nutrition-evidence", "Judging nutrition evidence",
      "Strong conclusions need consistent evidence from different methods.",
      "Rows: cohort studies, long-term associations, confounding and reporting errors; RCTs, causation, hard to run long term; Mendelian randomisation, strengthens causal inference.",
      ["Cohort.", "RCT.", "MR."],
      ["Observational cohort studies", "Randomised controlled trials", "Mendelian randomisation"],
      [("Cohort", "Decades; confounding"), ("RCT", "Causal; hard long-term"), ("Mendelian randomisation", "Stronger causal clues")])

# u03-18 food insecurity
stack("u03-18", "hlth-food-insecurity-scale", "From worry to hunger",
      "About 1 in 10 UK households were food insecure in 2022/23.",
      "Increasing severity: worrying about running out; cutting meal size; skipping meals; going without food for a day.",
      ["Worry.", "Smaller meals.", "Skipped meals.", "A day without."],
      ["Food insecurity", "skipping meals", "going without food for a day"],
      [("Worry", "running out"), ("Smaller meals", None), ("Skipped meals", None), ("A day without food", None)], "more severe")

radial("u03-18", "hlth-food-insecurity-effects", "Health effects of food insecurity",
       "Cheaper foods are often energy-dense, so obesity can rise.",
       "Centre: food insecurity. Arms: poorer diet quality; anxiety and depression; poorer diabetes control; children's growth and learning; obesity in some groups.",
       ["Diet.", "Mental health.", "Conditions.", "Children.", "Obesity."],
       ["anxiety and depression", "energy-dense", "concentration"],
       "Food insecurity", [("Poorer diet", None), ("Anxiety, depression", None), ("Worse diabetes control", None), ("Children's learning", None), ("Obesity", "paradox")])

table("u03-18", "hlth-food-responses", "Responding to food insecurity",
      "Critics argue food banks treat symptoms, not causes.",
      "Two columns. Emergency aid: food banks, pantries, community fridges. Policy: benefit levels, free school meals, Healthy Start, holiday food programme, minimum wage.",
      ["Emergency.", "Policy."],
      ["Emergency food aid", "Trussell Trust", "Holiday Activities and Food"],
      [("Emergency", "Policy"), ("Food banks", "Benefit levels"), ("Pantries", "Free school meals"), ("Community fridges", "Minimum wage")])

# u03-19 eating disorders
table("u03-19", "hlth-eating-disorders", "Eating disorders",
      "Eating disorders can affect anyone of any body size.",
      "Rows: anorexia, restriction, low weight, fear of gain; bulimia, binge then compensate, often normal weight; binge eating disorder, most common; ARFID, not about body image; OSFED, just as serious.",
      ["Anorexia.", "Bulimia.", "BED.", "ARFID.", "OSFED."],
      ["Anorexia nervosa", "Bulimia nervosa", "Binge eating disorder", "ARFID"],
      [("Anorexia", "Restriction, low weight"), ("Bulimia", "Binge then compensate"), ("Binge eating disorder", "Most common"), ("ARFID", "Not body image"), ("OSFED", "Just as serious")])

radial("u03-19", "hlth-ed-warning-signs", "Warning signs",
       "Risk factors include perfectionism, dieting, bullying and trauma.",
       "Centre: warning signs. Arms: preoccupation with food or shape; avoiding eating with others; rapid weight change; toilet after meals; excessive exercise; secrecy and mood change.",
       ["Preoccupation.", "Avoiding meals.", "Weight change.", "Toilet.", "Exercise.", "Secrecy."],
       ["Warning signs", "excessive exercise", "secrecy"],
       "Warning signs", [("Preoccupation", "food, shape"), ("Avoids eating with others", None), ("Rapid weight change", None), ("Toilet after meals", None), ("Excess exercise", None), ("Secrecy, mood", None)])

table("u03-19", "hlth-ed-treatment", "NICE NG69 treatments",
      "Medical monitoring is essential because of physical risks.",
      "Rows: children and young people with anorexia, family therapy; adults, eating-disorder-focused CBT; bulimia and binge eating, guided self-help first.",
      ["Family therapy.", "CBT.", "Self-help."],
      ["family therapy", "guided self-help", "NICE NG69"],
      [("Young people, anorexia", "Family therapy"), ("Adults", "Eating-disorder CBT"), ("Bulimia, binge eating", "Guided self-help first")])

B.save()
