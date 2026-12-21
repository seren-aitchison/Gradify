"""Health 04, physical activity."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("health", "u04")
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


# u04-01
table("u04-01", "hlth-activity-exercise-fitness", "Activity, exercise, fitness",
      "Caspersen et al., 1985.",
      "Rows: physical activity, any movement using energy, gardening, walking to work; exercise, planned, structured, repeated; fitness, attributes such as endurance and strength.",
      ["Activity.", "Exercise.", "Fitness."],
      ["Physical activity", "Exercise", "Physical fitness"],
      [("Physical activity", "Any movement using energy"), ("Exercise", "Planned, structured, repeated"), ("Fitness", "Endurance, strength…")])

stack("u04-01", "hlth-intensity-mets", "Intensity in METs",
      "Talk test: moderate, you can still talk; vigorous, only a few words.",
      "From highest: vigorous, more than 6 METs, running; moderate, 3 to 6 METs, brisk walking; light, slow walking; sedentary, 1.5 METs or less.",
      ["Vigorous.", "Moderate.", "Light.", "Sedentary."],
      ["MET", "talk test", "Vigorous", "Moderate"],
      [("Vigorous > 6 METs", "running: a few words"), ("Moderate 3–6 METs", "brisk walk: can talk"), ("Light", "slow walking"), ("Sedentary ≤ 1.5", "sitting")], "less energy")

table("u04-01", "hlth-fitt", "FITT",
      "Changing any letter changes the training load.",
      "Rows: frequency, how often; intensity, how hard; time, how long; type, what kind.",
      ["F.", "I.", "T.", "T."],
      ["Frequency", "Intensity", "Time", "Type"],
      [("Frequency", "How often"), ("Intensity", "How hard"), ("Time", "How long"), ("Type", "What kind")])

# u04-02
table("u04-02", "hlth-adult-guidelines", "Adult guidelines (19–64)",
      "Some activity is better than none.",
      "Rows: aerobic, 150 minutes moderate or 75 vigorous a week; strength, 2 days a week; sitting, break it up.",
      ["Aerobic.", "Strength.", "Sitting."],
      ["150 minutes of moderate", "75 minutes of vigorous", "Strength"],
      [("Aerobic", "150 min moderate or 75 vigorous"), ("Strength", "2 days a week"), ("Sitting", "Minimise, break up")])

B.mk("u04-02", "hlth-mod-vig-tradeoff", "graph", "Mixing moderate and vigorous",
     "One vigorous minute counts as about two moderate minutes.",
     "Graph of vigorous minutes against moderate minutes needed to meet the guideline: a straight line from 75 vigorous with no moderate down to 150 moderate with no vigorous; 90 moderate plus 30 vigorous lies on it.",
     ["All vigorous: 75 minutes.", "All moderate: 150 minutes.", "90 moderate + 30 vigorous meets it."],
     terms=["equivalent combination", "150 minutes of moderate", "75 minutes of vigorous"],
     range={"x": [0, 160], "y": [0, 80]}, ticks=[[30, 60, 90, 120, 150], [15, 30, 45, 60, 75]], height=[340, 320], xLabelBelow=True,
     axisLabels=["moderate minutes per week", "vigorous minutes per week"],
     curves=[{"expr": "75-x/2", "colour": "a1", "domain": [0, 150], "label": "meets the guideline", "labelAt": [60, 62]}],
     points=[{"x": 90, "y": 30, "label": "90 + 30"}],
     checks=[{"type": "point", "expr": "75-x/2", "x": 0, "y": 75, "name": "75 vigorous minutes alone meets it"},
             {"type": "point", "expr": "75-x/2", "x": 150, "y": 0, "name": "150 moderate minutes alone meets it"},
             {"type": "point", "expr": "75-x/2", "x": 90, "y": 30, "name": "90 moderate plus 30 vigorous meets it"}])

table("u04-02", "hlth-other-groups-guidelines", "Guidelines for other groups",
      "The biggest gains come from moving the least active a little more.",
      "Rows: 1 to 4 years, 180 minutes a day; 5 to 18, average 60 minutes a day moderate to vigorous; over 65, as adults plus balance and strength; pregnancy, 150 minutes; disabled adults, 150 minutes adapted.",
      ["1–4.", "5–18.", "65+.", "Pregnancy.", "Disabled."],
      ["at least 60 minutes a day", "180 minutes a day", "balance and strength"],
      [("Ages 1–4", "180 min a day"), ("Ages 5–18", "Average 60 min/day MVPA"), ("Over 65", "Plus balance, strength"), ("Pregnancy", "150 min a week"), ("Disabled adults", "150 min, adapted")])

# u04-03
table("u04-03", "hlth-sedentary-vs-inactive", "Sedentary is not the same as inactive",
      "A person can meet the guidelines yet sit for most of the day.",
      "Two rows: sedentary behaviour, waking time at 1.5 METs or less sitting or lying; physical inactivity, not meeting the guidelines.",
      ["Sedentary.", "Inactive."],
      ["Sedentary behaviour", "physical inactivity", "1.5 METs or less"],
      [("Sedentary", "Sitting, ≤1.5 METs"), ("Inactive", "Not meeting guidelines")])

table("u04-03", "hlth-ekelund", "Can activity offset sitting?",
      "Ekelund et al., 2016: few people reach this level.",
      "Rows: high sitting, low activity, higher mortality; high sitting with 60 to 75 minutes a day of moderate activity, extra risk appears removed.",
      ["Low activity.", "60–75 minutes."],
      ["Ekelund", "60–75 minutes a day"],
      [("High sitting, low activity", "Higher death risk"), ("High sitting + 60–75 min/day", "Extra risk removed")])

chain("u04-03", "hlth-break-sitting", "An office worker's day, rebuilt",
      "Stand or move every 30–60 minutes.",
      "A sequence: walk or cycle part of the commute; stand or move every 30 to 60 minutes; walking meetings and stairs; less evening screen time.",
      ["Commute.", "Break.", "Meetings.", "Evening."],
      ["Standing desks", "walking meetings", "every 30–60 minutes"],
      [("Active commute", None), ("Move every 30–60 min", None), ("Walking meetings, stairs", None)], "Less evening screen time", endColour="good")

# u04-04
radial("u04-04", "hlth-activity-physical-benefits", "Physical benefits",
       "Diet matters more than activity for weight loss.",
       "Centre: meeting the guidelines. Arms: early death; cardiovascular disease and stroke; type 2 diabetes; colon and breast cancer; osteoporosis and falls.",
       ["Death.", "CVD.", "Diabetes.", "Cancer.", "Bones."],
       ["Early death", "Cardiovascular disease", "Type 2 diabetes", "Osteoporosis"],
       "Lower risk of", [("Early death", None), ("CVD, stroke", None), ("Type 2 diabetes", "insulin sensitivity"), ("Colon, breast cancer", None), ("Osteoporosis, falls", None)])

radial("u04-04", "hlth-activity-mental-benefits", "Mental and social benefits",
       "Exercise can match some treatments for mild to moderate depression.",
       "Centre: activity. Arms: lower depression risk; less anxiety; better sleep; lower dementia risk; social contact.",
       ["Depression.", "Anxiety.", "Sleep.", "Dementia.", "Social."],
       ["depression", "anxiety", "dementia"],
       "Activity", [("Less depression", None), ("Less anxiety", None), ("Better sleep", None), ("Lower dementia risk", None), ("Social contact", None)])

table("u04-04", "hlth-inactivity-cost", "The cost of inactivity",
      "If activity were a drug, it would be a 'miracle cure' (CMOs, 2019).",
      "Rows: deaths, inactivity associated with about 1 in 6 UK deaths; money, billions a year in care and lost productivity.",
      ["Deaths.", "Cost."],
      ["miracle cure", "1 in 6 deaths"],
      [("Deaths", "About 1 in 6 in the UK"), ("Cost", "Billions a year")])

# u04-05
chain("u04-05", "hlth-cv-response", "Heart and vessels in exercise",
      "Coordinated by the sympathetic nervous system and adrenaline.",
      "A sequence: anticipatory rise from adrenaline; heart rate and stroke volume rise; cardiac output up several-fold; vascular shunt to muscles; systolic pressure rises.",
      ["Anticipatory.", "HR, SV.", "Output.", "Shunt.", "Systolic."],
      ["anticipatory rise", "vascular shunt", "Stroke volume", "Systolic blood pressure"],
      [("Anticipatory rise", "adrenaline"), ("Heart rate, stroke volume up", "Starling's law"), ("Cardiac output up", None), ("Vascular shunt", "to muscles")], "Systolic BP rises", kind="sequence")

table("u04-05", "hlth-minute-ventilation", "Ventilation at rest and in exercise (illustrative)",
      "Minute ventilation = breathing rate × tidal volume.",
      "Rows, illustrative: rest, 12 breaths times 0.5 litres, 6 litres a minute; exercise, 40 breaths times 2.5 litres, 100 litres a minute.",
      ["Rest 6.", "Exercise 100."],
      ["minute ventilation", "tidal volume", "Breathing rate"],
      [("Rest", "12 × 0.5 L = 6 L/min"), ("Hard exercise", "40 × 2.5 L = 100 L/min")])

chain("u04-05", "hlth-breathing-control-exercise", "Why breathing speeds up",
      "Lactate may accumulate during intense exercise.",
      "A sequence: muscles produce more carbon dioxide; blood becomes more acidic; chemoreceptors detect it; medulla increases rate and depth.",
      ["CO2.", "Acid.", "Chemoreceptors.", "Medulla."],
      ["chemoreceptors", "medulla", "carbon dioxide"],
      [("More CO₂", None), ("Blood more acidic", None), ("Chemoreceptors detect", None)], "Medulla: faster, deeper breathing")

# u04-06
table("u04-06", "hlth-training-adaptations", "Long-term adaptations",
      "They explain the health benefits of regular activity.",
      "Rows: cardiovascular, bigger heart, higher stroke volume, lower resting heart rate, more capillaries; respiratory, VO2 max up; muscular, more mitochondria or hypertrophy; skeletal, denser bone.",
      ["CV.", "Respiratory.", "Muscle.", "Bone."],
      ["cardiac hypertrophy", "lower resting heart rate", "VO_{2} max", "bone density"],
      [("Heart", "Bigger SV, lower resting HR"), ("Lungs", "VO₂ max rises"), ("Muscle", "Mitochondria or hypertrophy"), ("Bone", "Higher density")])

radial("u04-06", "hlth-training-principles", "Principles of training",
       "Adaptation happens during rest.",
       "Centre: training. Arms: specificity; progressive overload; reversibility; individual differences; recovery.",
       ["Specificity.", "Overload.", "Reversibility.", "Individual.", "Recovery."],
       ["Specificity", "Progressive overload", "Reversibility", "Recovery"],
       "Training", [("Specificity", None), ("Progressive overload", None), ("Reversibility", "use it or lose it"), ("Individual differences", None), ("Recovery", None)])

stack("u04-06", "hlth-beginner-progression", "A beginner's progression (illustrative)",
      "Progressive overload: change one FITT element at a time.",
      "Stages, illustrative: weeks 1 to 2, walk 10 minutes 3 times; weeks 3 to 4, 20 minutes; weeks 5 to 6, 30 minutes brisk 5 times; then add strength on 2 days.",
      ["Start.", "Longer.", "More often.", "Add strength."],
      ["Progressive overload"],
      [("Weeks 1–2", "10 min walk, 3×/week"), ("Weeks 3–4", "20 min"), ("Weeks 5–6", "30 min brisk, 5×/week"), ("Then", "add strength, 2 days")], "harder")

# u04-07
stack("u04-07", "hlth-energy-system-duration", "The energy continuum",
      "The systems always work together; the dominant one shifts with duration and intensity.",
      "By effort length: 0 to 3 seconds, stored ATP; up to about 10 seconds, ATP–PC; 10 seconds to 2 minutes, anaerobic glycolysis; beyond 2 to 3 minutes, aerobic.",
      ["Stored ATP.", "ATP–PC.", "Glycolysis.", "Aerobic."],
      ["energy continuum", "ATP–phosphocreatine", "Anaerobic glycolysis", "Aerobic system"],
      [("0–3 s", "stored ATP"), ("Up to ~10 s", "ATP–PC: maximal sprint"), ("10 s – 2 min", "anaerobic glycolysis: 400 m"), ("> 2–3 min", "aerobic: marathon")], "longer, less intense")

table("u04-07", "hlth-energy-systems", "The three energy systems",
      "Muscles store only 2–3 seconds of ATP.",
      "Rows: ATP–PC, no oxygen, very fast, about 10 seconds, 100 m sprint; anaerobic glycolysis, lactate, 10 seconds to 2 minutes, 400 m; aerobic, oxygen, carbohydrate and fat, slow but large, marathon.",
      ["ATP–PC.", "Glycolysis.", "Aerobic."],
      ["phosphocreatine", "lactate", "mitochondria", "100 m sprint"],
      [("ATP–PC", "~10 s: 100 m sprint"), ("Anaerobic glycolysis", "10 s–2 min: 400 m"), ("Aerobic", "> 2–3 min: marathon")])

table("u04-07", "hlth-football-energy", "Energy systems in football",
      "A match uses all three, shifting moment to moment.",
      "Rows: sprint to the ball, ATP–PC; a long repeated attack, anaerobic glycolysis; jogging and walking most of the match, aerobic; recovery between sprints, aerobic restores phosphocreatine in 2 to 3 minutes.",
      ["Sprint.", "Attack.", "Jogging.", "Recovery."],
      ["ATP–PC", "2–3 minutes"],
      [("Short sprint", "ATP–PC"), ("Sustained attack", "Glycolysis"), ("Jogging most of game", "Aerobic"), ("Recovery", "PC rebuilt in 2–3 min")])

# u04-08
table("u04-08", "hlth-health-fitness", "Health-related fitness",
      "Most linked to disease risk and everyday function.",
      "Rows: cardiorespiratory endurance; muscular strength; muscular endurance; flexibility; body composition.",
      ["Endurance.", "Strength.", "Muscular endurance.", "Flexibility.", "Body composition."],
      ["Cardiorespiratory (aerobic) endurance", "Muscular strength", "Flexibility", "Body composition"],
      [("Cardiorespiratory", "Oxygen supply"), ("Strength", "Maximum force"), ("Muscular endurance", "Repeated work"), ("Flexibility", "Range of movement"), ("Body composition", "Fat vs fat-free")])

table("u04-08", "hlth-skill-fitness", "Skill-related fitness",
      "Balance is vital for preventing falls in older age.",
      "Rows: agility; balance; coordination; power; reaction time; speed.",
      ["Agility.", "Balance.", "Coordination.", "Power.", "Reaction.", "Speed."],
      ["Agility", "Balance", "Coordination", "Reaction time"],
      [("Agility", "Change direction"), ("Balance", "Static, dynamic"), ("Coordination", "Smooth together"), ("Power", "Strength × speed"), ("Reaction time", "Stimulus to response"), ("Speed", "Move quickly")])

table("u04-08", "hlth-components-two-activities", "Components in two activities",
      "Different activities demand different components.",
      "Two columns. Marathon: cardiorespiratory endurance, muscular endurance, body composition. Tennis: agility, reaction time, power, coordination.",
      ["Marathon.", "Tennis."],
      ["Muscular endurance", "Reaction time"],
      [("Marathon", "Tennis"), ("Cardiorespiratory", "Agility"), ("Muscular endurance", "Reaction time"), ("Body composition", "Power, coordination")])

# u04-09
table("u04-09", "hlth-fitness-tests", "Matching tests to components",
      "Choose a test that measures the component you care about.",
      "Rows: endurance, bleep test, Cooper run; strength, handgrip, 1RM; muscular endurance, press-ups; flexibility, sit-and-reach; power, vertical jump; body composition, skinfolds, waist.",
      ["Endurance.", "Strength.", "Muscular endurance.", "Flexibility.", "Power.", "Body composition."],
      ["multistage fitness test", "handgrip dynamometer", "sit-and-reach", "vertical jump"],
      [("Endurance", "Bleep test, Cooper run"), ("Strength", "Handgrip, 1RM"), ("Muscular endurance", "Press-ups in set time"), ("Flexibility", "Sit-and-reach"), ("Power", "Vertical jump"), ("Body composition", "Skinfolds, waist")])

table("u04-09", "hlth-validity-reliability", "Judging a test",
      "Standardised procedures improve reliability.",
      "Rows: validity, measures what it claims; reliability, consistent on repeat; practicality, cost, time, equipment.",
      ["Validity.", "Reliability.", "Practicality."],
      ["Validity", "Reliability", "Practicality"],
      [("Validity", "Measures what it claims"), ("Reliability", "Same result when repeated"), ("Practicality", "Cost, time, kit")])

B.mk("u04-09", "hlth-max-hr", "graph", "Estimated maximum heart rate",
     "220 − age is only an approximation with wide individual variation.",
     "Graph of estimated maximum heart rate against age: a falling straight line, 200 at 20, 180 at 40, 160 at 60.",
     ["Falls 1 beat a year.", "Age 40: 180.", "Age 60: 160."],
     terms=["220 − age", "Training zones"],
     range={"x": [10, 80], "y": [120, 220]}, ticks=[[20, 30, 40, 50, 60, 70, 80], [140, 160, 180, 200, 220]], height=[340, 320], xLabelBelow=True,
     axisLabels=["age / years", "max heart rate / bpm"],
     curves=[{"expr": "220-x", "colour": "a1"}], points=[{"x": 40, "y": 180, "label": "40: 180"}],
     checks=[{"type": "point", "expr": "220-x", "x": 40, "y": 180, "name": "a 40-year-old's estimate is 180"},
             {"type": "point", "expr": "220-x", "x": 60, "y": 160, "name": "a 60-year-old's estimate is 160"}])

# u04-10
radial("u04-10", "hlth-child-activity-benefits", "Why activity matters for children",
       "Habits formed in childhood often continue into adulthood.",
       "Centre: active children. Arms: healthy growth, bones and muscles; fitness and weight; mood, self-esteem, sleep; concentration and learning; teamwork and friendships.",
       ["Growth.", "Fitness.", "Mood.", "Learning.", "Friendships."],
       ["Psychological", "concentration", "self-esteem"],
       "Active children", [("Growth, bones", None), ("Fitness, weight", None), ("Mood, sleep", None), ("Concentration", None), ("Friendships", None)])

table("u04-10", "hlth-active-lives-children", "How active are children?",
      "Activity falls with age, especially among teenage girls.",
      "Rows: meet 60 minutes a day, fewer than half; less active, under 30 minutes a day, about 3 in 10; less affluent families, less likely to be active.",
      ["Fewer than half.", "3 in 10.", "Affluence."],
      ["Active Lives Children and Young People", "fewer than half", "3 in 10"],
      [("Meet 60 min/day", "Fewer than half"), ("Under 30 min/day", "About 3 in 10"), ("Less affluent", "Less active")])

radial("u04-10", "hlth-child-activity-helps", "What helps children move more",
       "The Daily Mile adds activity during the school day.",
       "Centre: more activity. Arms: high-quality PE and active playtimes; the Daily Mile; active travel to school; affordable community sport; family support; less screen time.",
       ["PE.", "Daily Mile.", "Travel.", "Community.", "Family.", "Screens."],
       ["Daily Mile", "Active travel", "Families"],
       "More activity", [("PE, playtimes", None), ("Daily Mile", None), ("Active travel", None), ("Community sport", None), ("Families", None), ("Less screen time", None)])

# u04-11
radial("u04-11", "hlth-older-activity-benefits", "Activity in older age",
       "Falls are a leading cause of injury and hospital admission.",
       "Centre: older adults. Arms: muscle strength and slower sarcopenia; balance and fewer falls; bone density; lower heart disease, diabetes and dementia risk; independence and mood.",
       ["Strength.", "Balance.", "Bones.", "Disease.", "Independence."],
       ["sarcopenia", "falls", "independence"],
       "Older adults", [("Strength", "slows sarcopenia"), ("Balance", "fewer falls"), ("Bone density", None), ("Less disease", None), ("Independence", None)])

table("u04-11", "hlth-falls-programmes", "Falls prevention exercise",
      "NICE NG249 (2025) recommends strength and balance programmes.",
      "Rows: Otago, home-based strength and balance; FaME, falls management exercise in groups; both need several months.",
      ["Otago.", "FaME."],
      ["Otago", "FaME", "NICE NG249"],
      [("Otago", "Strength, balance at home"), ("FaME", "Group falls exercise"), ("Duration", "Several months")])

chain("u04-11", "hlth-after-a-fall", "A 78-year-old after a fall",
      "Address fear of falling, transport, cost and isolation.",
      "A sequence: assess and address fear of falling; start low, chair-based if frail; strength and balance programme over months; walking group or tai chi for the long term.",
      ["Fear.", "Start low.", "Programme.", "Maintain."],
      ["fear of falling", "Chair-based exercise", "tai chi"],
      [("Address fear of falling", None), ("Start low", "chair-based if frail"), ("Strength, balance programme", "months")], "Keep going: walking group, tai chi", endColour="good")

# u04-12
table("u04-12", "hlth-ltc-activity", "Activity for long-term conditions",
      "Most people benefit and the risks are low.",
      "Rows: type 2 diabetes, glucose control; heart disease, cardiac rehabilitation; COPD, pulmonary rehabilitation; osteoarthritis, less pain; depression, fewer symptoms; cancer, less fatigue.",
      ["Diabetes.", "Heart.", "COPD.", "OA.", "Depression.", "Cancer."],
      ["Type 2 diabetes", "cardiac rehabilitation", "pulmonary rehabilitation", "Osteoarthritis"],
      [("Type 2 diabetes", "Better glucose"), ("Heart disease", "Cardiac rehab"), ("COPD", "Pulmonary rehab"), ("Osteoarthritis", "Less pain"), ("Depression", "Fewer symptoms"), ("Cancer", "Less fatigue")])

table("u04-12", "hlth-activity-support", "Support to be active",
      "Moving Medicine helps professionals talk about activity.",
      "Rows: exercise referral, GP to supervised leisure centre programme; cardiac and pulmonary rehabilitation, structured and supervised; Moving Medicine, guidance for professionals.",
      ["Referral.", "Rehab.", "Moving Medicine."],
      ["Exercise referral schemes", "Moving Medicine"],
      [("Exercise referral", "GP → supervised programme"), ("Cardiac, pulmonary rehab", "Structured, supervised"), ("Moving Medicine", "Guidance for staff")])

table("u04-12", "hlth-stop-signs", "When to stop and seek help",
      "Call 999 for chest pain that doesn't settle.",
      "Rows: chest pain; severe breathlessness; dizziness; palpitations; on insulin, hypoglycaemia symptoms.",
      ["Chest pain.", "Breathless.", "Dizzy.", "Palpitations.", "Hypo."],
      ["Stop and seek help", "chest pain", "palpitations", "hypoglycaemia"],
      [("Chest pain", "999 if it doesn't settle"), ("Severe breathlessness", "Stop"), ("Dizziness", "Stop"), ("Palpitations", "Stop"), ("Hypo signs", "Treat with sugar")], colours=("bad", "bad", "bad", "bad", "a3"))

# u04-13
table("u04-13", "hlth-activity-barriers", "Barriers to activity",
      "Around a quarter of adults in England are inactive.",
      "Rows: personal, time, motivation, confidence, health; social, support, caring, norms; environmental, safety, parks, weather; economic, cost of facilities and kit.",
      ["Personal.", "Social.", "Environmental.", "Economic."],
      ["Personal", "Social", "Environmental", "Economic"],
      [("Personal", "Time, confidence, health"), ("Social", "Caring, norms, support"), ("Environmental", "Unsafe, no parks"), ("Economic", "Cost of kit, facilities")])

radial("u04-13", "hlth-com-b", "The COM-B model",
       "Michie et al. (2011): target the factor that is actually limiting.",
       "Centre: behaviour. Arms: capability, physical and psychological; opportunity, physical and social; motivation, reflective and automatic.",
       ["Capability.", "Opportunity.", "Motivation."],
       ["COM-B", "Capability", "Opportunity", "Motivation"],
       "Behaviour", [("Capability", "skills, fitness"), ("Opportunity", "time, facilities, support"), ("Motivation", "beliefs, habits")], offset=0)

table("u04-13", "hlth-com-b-parent", "COM-B for a busy single parent",
      "Opportunity, not motivation, is often the limit.",
      "Rows: capability, unsure what counts, give simple guidance; opportunity, no time or childcare, active play with children, walking school run; motivation, tired, build small habits.",
      ["Capability.", "Opportunity.", "Motivation."],
      ["Capability", "Opportunity", "Motivation"],
      [("Capability", "Show what counts"), ("Opportunity", "Walk the school run"), ("Motivation", "Small habits")])

# u04-14
radial("u04-14", "hlth-active-environment", "An active environment",
       "Changing environments makes activity the easy choice for everyone.",
       "Centre: active environment. Arms: walkable connected streets; separated cycle routes; green spaces; 20 mph zones; accessible public transport.",
       ["Walkable.", "Cycle routes.", "Green space.", "20 mph.", "Transport."],
       ["walkable streets", "Safe cycle routes", "Green spaces", "20 mph zones"],
       "Active place", [("Walkable streets", None), ("Safe cycle routes", None), ("Green spaces", None), ("20 mph zones", None), ("Public transport", None)])

radial("u04-14", "hlth-active-travel-benefits", "Benefits of active travel",
       "Active Travel England (2022) funds and inspects schemes.",
       "Centre: walking, wheeling, cycling. Arms: daily activity; less car use; cleaner air; lower carbon; saves money.",
       ["Activity.", "Less driving.", "Air.", "Carbon.", "Money."],
       ["Active travel", "wheeling", "carbon emissions"],
       "Active travel", [("Daily activity", None), ("Fewer car trips", None), ("Cleaner air", None), ("Lower carbon", None), ("Saves money", None)])

table("u04-14", "hlth-cycle-lane-eval", "Evaluating a cycle lane",
      "Mini-Holland areas saw people become more active (Aldred et al., 2019).",
      "Rows: compare with a control area; measure before and after; allow time; judge the network, not one route; engage the community.",
      ["Control.", "Before-after.", "Time.", "Network.", "Engagement."],
      ["mini-Holland", "networks"],
      [("Control area", "Compare change"), ("Before and after", "Count, survey"), ("Time", "Benefits build slowly"), ("Network", "Not isolated routes"), ("Community", "Engage early")])

B.save()
