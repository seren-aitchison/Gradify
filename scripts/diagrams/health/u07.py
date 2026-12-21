"""Health 07, health behaviour and behaviour change."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
from specwriter import Batch

B = Batch("health", "u07")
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


# u07-01
radial("u07-01", "hlth-behavioural-risks", "The main behavioural risks",
       "Smoking is the leading preventable cause of death in England.",
       "Centre: behavioural risks. Arms: smoking; poor diet and obesity; physical inactivity; harmful alcohol use; drugs, unsafe sex and gambling.",
       ["Smoking.", "Diet.", "Inactivity.", "Alcohol.", "Others."],
       ["Smoking", "Physical inactivity", "Harmful alcohol use"],
       "Risks", [("Smoking", None), ("Poor diet, obesity", None), ("Inactivity", None), ("Harmful alcohol", None), ("Drugs, sex, gambling", None)])

table("u07-01", "hlth-epic-14-years", "Four behaviours, 14 years",
      "Khaw et al. (2008), about 20,000 adults.",
      "Rows: not smoking; physically active; moderate drinking; five a day; all four versus none, risk of death like being 14 years younger.",
      ["No smoking.", "Active.", "Moderate drinking.", "Five a day.", "14 years."],
      ["EPIC-Norfolk", "14 years younger"],
      [("Not smoking", "✓"), ("Physically active", "✓"), ("Moderate drinking", "✓"), ("Five a day", "✓"), ("All four vs none", "Like 14 years younger")])

radial("u07-01", "hlth-behaviour-context", "Behaviour in context",
       "Smoking rates are much higher in the most deprived areas.",
       "Centre: health behaviours. Arms: deprivation; stress; advertising; prices; availability of healthy options; social norms.",
       ["Deprivation.", "Stress.", "Advertising.", "Prices.", "Availability.", "Norms."],
       ["deprivation", "advertising", "social norms"],
       "Behaviours", [("Deprivation", None), ("Stress", None), ("Advertising", None), ("Prices", None), ("Healthy options nearby", None), ("Social norms", None)])

# u07-02
radial("u07-02", "hlth-hbm", "The health belief model",
       "Developed in the 1950s to explain low TB screening uptake.",
       "Centre: action. Arms: perceived susceptibility; perceived severity; perceived benefits; perceived barriers; cues to action; self-efficacy.",
       ["Susceptibility.", "Severity.", "Benefits.", "Barriers.", "Cues.", "Self-efficacy."],
       ["Perceived susceptibility", "Perceived severity", "Cues to action", "Self-efficacy"],
       "Take action?", [("Susceptibility", "will I get it?"), ("Severity", "how bad?"), ("Benefits", None), ("Barriers", None), ("Cues to action", "reminder letter"), ("Self-efficacy", None)])

table("u07-02", "hlth-hbm-bowel", "HBM and bowel screening",
      "Each component suggests a message or change.",
      "Rows: susceptibility, risk rises with age; severity, bowel cancer is serious; benefits, early detection; barriers, embarrassment, mess; cue, the kit arriving in the post; self-efficacy, clear instructions.",
      ["Susceptibility.", "Severity.", "Benefits.", "Barriers.", "Cue.", "Self-efficacy."],
      ["Perceived barriers", "Cues to action"],
      [("Susceptibility", "Risk rises with age"), ("Severity", "Serious cancer"), ("Benefits", "Early detection"), ("Barriers", "Embarrassment, mess"), ("Cue", "Kit in the post"), ("Self-efficacy", "Clear instructions")])

table("u07-02", "hlth-hbm-evaluation", "Evaluating the HBM",
      "Components predict behaviour only modestly.",
      "Two columns. Strengths: intuitive, useful for screening and vaccination messages. Limits: weak on social influence and emotion, assumes rational decisions.",
      ["Strengths.", "Limits."],
      ["Strengths", "Limitations"],
      [("Strengths", "Limitations"), ("Intuitive", "Ignores social influence"), ("Shapes messages", "Little on emotion"), ("Screening, vaccines", "Assumes rationality")])

# u07-03
chain("u07-03", "hlth-tpb", "The theory of planned behaviour",
      "Ajzen (1991): control can also act on behaviour directly.",
      "A sequence: attitudes, subjective norms and perceived behavioural control; intention; behaviour.",
      ["Attitudes.", "Norms.", "Control.", "Intention.", "Behaviour."],
      ["Attitudes", "Subjective norms", "Perceived behavioural control", "intention"],
      [("Attitudes", "good or bad?"), ("Subjective norms", "do others approve?"), ("Perceived control", "how easy?"), ("Intention", None)], "Behaviour", kind="sequence")

B.mk("u07-03", "hlth-intention-gap", "barchart", "The intention–behaviour gap",
     "Sheeran (2002): intentions explain about 28% of variance in behaviour.",
     "Bar chart of variance in behaviour: explained by intention about 28%; not explained about 72%.",
     ["Explained 28.", "Not explained 72."],
     terms=["28%", "intention–behaviour gap"],
     categories=["explained by intention", "not explained"], values=[28, 72], range={"y": [0, 80]}, ticks=[20, 40, 60, 80],
     axisLabels=["share", "% of variance"], checks=[{"type": "mode", "value": "not explained", "name": "most variance is not explained by intention"}])

table("u07-03", "hlth-implementation-intentions", "Closing the gap: if–then plans",
      "Gollwitzer (1999): implementation intentions help.",
      "Rows: vague intention, I'll exercise more; if–then plan, if it is Monday at 6 pm, I will go to the gym; why it works, the cue triggers the action.",
      ["Vague.", "If–then.", "Why."],
      ["Implementation intentions", "if–then"],
      [("Vague", "\u201cI'll exercise more\u201d"), ("If–then", "Monday 6 pm → gym"), ("Why it works", "Cue triggers action")])

# u07-04
stack("u07-04", "hlth-ttm-stages", "Stages of change",
      "Relapse is common; people may cycle through stages several times.",
      "In order: precontemplation; contemplation within six months; preparation; action under six months; maintenance six months or more.",
      ["Precontemplation.", "Contemplation.", "Preparation.", "Action.", "Maintenance."],
      ["Precontemplation", "Contemplation", "Preparation", "Maintenance"],
      [("Precontemplation", "not considering"), ("Contemplation", "next 6 months, ambivalent"), ("Preparation", "small steps"), ("Action", "< 6 months"), ("Maintenance", "≥ 6 months")], "towards change")

table("u07-04", "hlth-stage-matched", "Stage-matched support",
      "Stage-matched interventions are not clearly more effective (West, 2005).",
      "Rows: precontemplation, raise awareness gently; contemplation, explore ambivalence with MI; preparation, set a quit date and plan; action and maintenance, coping and relapse prevention.",
      ["Raise awareness.", "Ambivalence.", "Plan.", "Relapse prevention."],
      ["motivational interviewing", "relapse prevention", "quit date"],
      [("Precontemplation", "Raise awareness gently"), ("Contemplation", "Explore ambivalence"), ("Preparation", "Set a quit date"), ("Action, maintenance", "Prevent relapse")])

table("u07-04", "hlth-ttm-critique", "West's critique",
      "Still useful for thinking about readiness.",
      "Rows: stages are arbitrary time categories; change is often sudden; stage-matching is not clearly better.",
      ["Arbitrary.", "Sudden.", "Not better."],
      ["Robert West", "arbitrary"],
      [("Stages", "Arbitrary time cut-offs"), ("Change", "Often sudden"), ("Matching", "Not clearly better")])

# u07-05
radial("u07-05", "hlth-com-b-detail", "COM-B in detail",
       "Michie, van Stralen and West (2011).",
       "Centre: behaviour. Arms: physical and psychological capability; physical and social opportunity; reflective and automatic motivation.",
       ["Capability.", "Opportunity.", "Motivation."],
       ["Capability", "Opportunity", "Motivation", "reflective"],
       "Behaviour", [("Capability", "physical, psychological"), ("Opportunity", "physical, social"), ("Motivation", "reflective, automatic")], offset=0)

stack("u07-05", "hlth-bcw", "The behaviour change wheel",
      "Nine intervention functions, seven policy categories.",
      "Rings from the centre: COM-B sources of behaviour; intervention functions such as education, persuasion, incentives, restriction, environmental restructuring; policy categories such as guidelines, fiscal measures, regulation, legislation.",
      ["COM-B.", "Functions.", "Policies."],
      ["intervention functions", "policy categories", "environmental restructuring"],
      [("COM-B", "the hub"), ("9 intervention functions", "education, persuasion, restriction…"), ("7 policy categories", "fiscal, regulation, legislation…")], "outer rings")

table("u07-05", "hlth-handwashing-comb", "COM-B for hospital handwashing",
      "Match the intervention to the missing component.",
      "Rows: capability, training on technique; physical opportunity, gel at every bedside; social opportunity, senior staff model it; automatic motivation, prompts at the door.",
      ["Training.", "Gel.", "Modelling.", "Prompts."],
      ["Capability", "Opportunity", "modelling"],
      [("Capability", "Training in technique"), ("Physical opportunity", "Gel at every bed"), ("Social opportunity", "Seniors model it"), ("Automatic motivation", "Prompts at the door")])

# u07-06
B.mk("u07-06", "hlth-habit-curve", "graph", "How habits form (illustrative)",
     "Lally et al. (2010): automaticity plateaued after a median of 66 days (range 18–254).",
     "Graph of automaticity against days of repetition: rising quickly then levelling off, near its plateau at about 66 days.",
     ["Rises fast at first.", "Gains slow down.", "Near plateau about day 66."],
     terms=["median of 66 days", "18 to 254 days", "Automaticity"],
     range={"x": [0, 120], "y": [0, 100]}, ticks=[[20, 40, 60, 80, 100, 120], [25, 50, 75, 100]], height=[340, 320], xLabelBelow=True,
     axisLabels=["days of repetition", "automaticity %"],
     curves=[{"expr": "100*(1-exp(-x/22))", "colour": "a1"}], points=[{"x": 66, "y": 95, "label": "66 days"}],
     checks=[{"type": "point", "expr": "100*(1-exp(-x/22))", "x": 66, "y": 95.02, "name": "about 95% of the plateau by day 66"}])

table("u07-06", "hlth-build-break-habits", "Build or break a habit",
      "Missing an occasional day did not derail habit formation.",
      "Two columns. Build: simple behaviour, stable cue, repeat, make it easy. Break: avoid triggers, change environment, disrupt routines, substitute.",
      ["Build.", "Break."],
      ["stable cue", "triggers", "substitute"],
      [("Build", "Break"), ("Simple behaviour", "Avoid triggers"), ("Stable cue", "Change environment"), ("Repeat, make easy", "Substitute behaviour")])

chain("u07-06", "hlth-habit-loop", "An activity habit",
      "Link the new behaviour to a stable cue.",
      "A sequence: cue, after I brush my teeth; behaviour, ten squats; repeat daily; becomes automatic.",
      ["Cue.", "Behaviour.", "Repeat.", "Automatic."],
      ["habit", "context cue"],
      [("Cue", "after brushing teeth"), ("Behaviour", "ten squats"), ("Repeat daily", None)], "Automatic", endColour="good")

# u07-07
table("u07-07", "hlth-bcts", "Common behaviour change techniques",
      "BCT Taxonomy v1: 93 techniques in 16 groups.",
      "Rows: goal setting; action planning; self-monitoring; feedback on behaviour; social support; prompts; problem solving; rewards.",
      ["Goals.", "Plans.", "Monitoring.", "Feedback.", "Support.", "Prompts."],
      ["Goal setting", "Action planning", "Self-monitoring", "93 techniques"],
      [("Goal setting", "Specific target"), ("Action planning", "When, where, how"), ("Self-monitoring", "Record behaviour"), ("Feedback", "On performance"), ("Social support", "Practical, emotional"), ("Prompts, rewards", "Cues, incentives")])

chain("u07-07", "hlth-bct-weight", "Combining techniques for weight",
      "Self-monitoring with goals and feedback is among the most effective.",
      "A sequence: set a goal; plan meals and walks; self-monitor; feedback; problem solve barriers.",
      ["Goal.", "Plan.", "Monitor.", "Feedback.", "Problem solve."],
      ["self-monitoring", "goal setting", "feedback"],
      [("Goal setting", None), ("Action plan", None), ("Self-monitoring", None), ("Feedback", None)], "Problem solving", kind="sequence")

table("u07-07", "hlth-bct-why", "Why a taxonomy helps",
      "Effects depend on delivery and matching to barriers.",
      "Rows: describe interventions precisely; compare across studies; replicate what works.",
      ["Describe.", "Compare.", "Replicate."],
      ["BCT Taxonomy v1", "replicated"],
      [("Describe", "Precise labels"), ("Compare", "Across studies"), ("Replicate", "What works")])

# u07-08
radial("u07-08", "hlth-mi-spirit", "The spirit of MI",
       "Miller and Rollnick: resolve ambivalence by drawing out the person's own reasons.",
       "Centre: MI spirit. Arms: partnership; acceptance; compassion; evocation.",
       ["Partnership.", "Acceptance.", "Compassion.", "Evocation."],
       ["Partnership", "Acceptance", "Compassion", "Evocation"],
       "MI spirit", [("Partnership", "with, not on"), ("Acceptance", "autonomy"), ("Compassion", None), ("Evocation", "draw out")])

table("u07-08", "hlth-oars", "OARS skills",
      "Open questions, affirmations, reflections, summaries.",
      "Rows: open questions, what concerns you about your drinking; affirmations, recognise effort; reflections, rephrase to show understanding; summaries, draw it together.",
      ["O.", "A.", "R.", "S."],
      ["Open questions", "Affirmations", "Reflections", "Summaries"],
      [("Open question", "\u201cWhat concerns you?\u201d"), ("Affirmation", "Recognise effort"), ("Reflection", "Rephrase back"), ("Summary", "Draw together")])

table("u07-08", "hlth-change-talk", "Change talk and sustain talk",
      "Avoid the righting reflex, which provokes resistance.",
      "Two columns. Change talk: desire, ability, reasons, need, strengthen it. Sustain talk: reasons not to change, reflect rather than argue.",
      ["Change.", "Sustain."],
      ["Change talk", "Sustain talk", "righting reflex"],
      [("Change talk", "Sustain talk"), ("\u201cI want to be healthier\u201d", "\u201cIt helps me relax\u201d"), ("Strengthen it", "Reflect, don't argue")])

# u07-09
radial("u07-09", "hlth-east", "The EAST framework",
       "Behavioural Insights Team, set up in 2010.",
       "Centre: EAST. Arms: easy, simplify and defaults; attractive, draw attention; social, show what others do; timely, prompt when receptive.",
       ["Easy.", "Attractive.", "Social.", "Timely."],
       ["Easy", "Attractive", "Social", "Timely"],
       "EAST", [("Easy", "defaults"), ("Attractive", "rewards"), ("Social", "others do it"), ("Timely", "right moment")])

table("u07-09", "hlth-uk-nudges", "UK examples",
      "A nudge alters behaviour without forbidding options (Thaler and Sunstein).",
      "Rows: organ donation opt-out, May 2020, a default; checkout placement limits for HFSS foods, October 2022; social norm letters to high antibiotic prescribers.",
      ["Opt-out.", "Placement.", "Letters."],
      ["Organ donation opt-out", "Social norm letters", "choice architecture"],
      [("Organ donation opt-out", "Default (2020)"), ("HFSS placement rules", "Checkouts (2022)"), ("Norm letters to GPs", "Fewer antibiotics")])

table("u07-09", "hlth-nudge-vs-regulation", "Nudges or regulation",
      "Many argue nudges should complement, not replace, regulation.",
      "Two columns. Nudges: cheap, preserve choice, modest effects. Regulation: taxes, ad bans, smoke-free laws, sugar levy, larger effects.",
      ["Nudges.", "Regulation."],
      ["Nudges", "smoke-free laws", "Soft Drinks Industry Levy"],
      [("Nudges", "Regulation"), ("Cheap", "Taxes, levies"), ("Preserve choice", "Bans, laws"), ("Modest effect", "Larger effect")])

# u07-10
stack("u07-10", "hlth-nutbeam", "Nutbeam's levels of health literacy",
      "Health literacy is skills, knowledge and confidence to use information.",
      "From basic: functional, reading and numeracy; interactive, communicating in conversations; critical, evaluating information and taking control.",
      ["Functional.", "Interactive.", "Critical."],
      ["Functional", "Interactive", "Critical", "Health literacy"],
      [("Functional", "read a leaflet"), ("Interactive", "ask, discuss"), ("Critical", "evaluate, take control")], "more advanced")

B.mk("u07-10", "hlth-literacy-scale", "barchart", "Adults who struggle with health information",
     "Rowlands et al. (2015), working-age adults in England.",
     "Bar chart: cannot adequately use everyday health information, 43%; when numeracy is also needed, 61%.",
     ["Text: 43.", "With numbers: 61."],
     terms=["43%", "61%", "numeracy"],
     categories=["text only", "text and numbers"], values=[43, 61], range={"y": [0, 80]}, ticks=[20, 40, 60, 80],
     axisLabels=["information type", "% who struggle"], checks=[{"type": "mode", "value": "text and numbers", "name": "numbers make it harder"}])

chain("u07-10", "hlth-teach-back", "Teach-back",
      "Use plain English and two or three key messages.",
      "A sequence: explain in plain English; ask the person to explain in their own words; correct gaps; check again.",
      ["Explain.", "Ask back.", "Clarify.", "Check."],
      ["Teach-back", "plain English"],
      [("Explain simply", None), ("Ask them to explain back", None), ("Clarify gaps", None)], "Understanding confirmed", endColour="good")

# u07-11
chain("u07-11", "hlth-vba", "Very brief advice on smoking",
      "Takes about 30 seconds (NCSCT).",
      "A sequence: ask, establish and record smoking status; advise the best way to stop; act, offer referral and record the response.",
      ["Ask.", "Advise.", "Act."],
      ["very brief advice", "Ask", "Advise", "Act"],
      [("Ask", "record status"), ("Advise", "support + medication or vape"), ("Act", "offer referral")], "Recorded", kind="sequence")

chain("u07-11", "hlth-healthy-conversation", "A healthy conversation",
      "MECC: use routine contacts to raise healthy behaviours.",
      "A sequence: pick up a cue; ask permission; open questions and listen; signpost or refer.",
      ["Cue.", "Permission.", "Listen.", "Signpost."],
      ["Making Every Contact Count", "Ask permission", "Signpost"],
      [("Pick up a cue", "breathlessness"), ("Ask permission", None), ("Open questions", None)], "Signpost or refer", endColour="good")

table("u07-11", "hlth-mecc-topics", "MECC topics",
      "Developed by PHE, NHS England and HEE.",
      "Rows: smoking; alcohol; diet; physical activity; signpost each to local support.",
      ["Smoking.", "Alcohol.", "Diet.", "Activity."],
      ["Making Every Contact Count", "signpost"],
      [("Smoking", "Stop smoking service"), ("Alcohol", "Alcohol service"), ("Diet", "Weight services"), ("Activity", "Local schemes")])

# u07-12
table("u07-12", "hlth-units-worked", "Counting units",
      "Units = ABV % × volume (ml) ÷ 1,000.",
      "Rows: pint of 5% beer, 5 times 568 divided by 1,000, about 2.8 units; 175 ml of 12% wine, 2.1 units; 25 ml of 40% spirit, 1 unit.",
      ["Pint 2.8.", "Wine 2.1.", "Spirit 1."],
      ["ABV", "10 ml or 8 g"],
      [("Pint, 5% beer", "5 × 568 ÷ 1,000 ≈ 2.8"), ("175 ml, 12% wine", "12 × 175 ÷ 1,000 = 2.1"), ("25 ml, 40% spirit", "40 × 25 ÷ 1,000 = 1")])

radial("u07-12", "hlth-alcohol-harms", "Harms of alcohol",
       "Alcohol-specific deaths reached record levels in the early 2020s.",
       "Centre: alcohol. Arms: liver disease; seven cancers; heart disease and stroke; mental health and dependence; violence and accidents; family harm.",
       ["Liver.", "Cancer.", "CVD.", "Mental health.", "Violence.", "Family."],
       ["liver disease", "seven types of cancer", "dependence"],
       "Alcohol harms", [("Liver disease", None), ("7 cancers", None), ("Heart, stroke", None), ("Dependence", None), ("Violence, accidents", None), ("Family harm", None)])

table("u07-12", "hlth-alcohol-support-policy", "Screening and policy",
      "Dependent drinkers should not stop suddenly without medical advice.",
      "Rows: AUDIT-C, three questions, then full AUDIT; support, GP, local services, Drinkline; minimum unit pricing in Scotland, 50p 2018, 65p 2024.",
      ["AUDIT-C.", "Support.", "MUP."],
      ["AUDIT-C", "minimum unit pricing", "65p"],
      [("AUDIT-C", "3 questions → full AUDIT"), ("Support", "GP, services, Drinkline"), ("Scotland MUP", "50p (2018) → 65p (2024)")])

# u07-13
B.mk("u07-13", "hlth-smoking-trend", "barchart", "Adult smoking in the UK",
     "Rates remain much higher in deprived groups and among people with mental illness.",
     "Bar chart of adult smoking prevalence: 1970s about 45%; 2023 about 12%.",
     ["1970s about 45.", "2023 about 12."],
     terms=["45%", "12%"],
     categories=["1970s", "2023"], values=[45, 12], range={"y": [0, 50]}, ticks=[10, 20, 30, 40, 50],
     axisLabels=["year", "% of adults who smoke"], checks=[{"type": "mode", "value": "1970s", "name": "smoking has fallen"}])

B.mk("u07-13", "hlth-quit-methods", "barchart", "Chances of quitting",
     "Behavioural support plus medication or a vape: about three times more likely to succeed.",
     "Bar chart of relative chance of quitting: alone 1; stop smoking service with medication or vape about 3.",
     ["Alone 1.", "Supported 3."],
     terms=["three times more likely", "Stop smoking services"],
     categories=["going it alone", "service + medication/vape"], values=[1, 3], range={"y": [0, 3.5]}, ticks=[1, 2, 3],
     axisLabels=["method", "relative chance"], checks=[{"type": "mode", "value": "service + medication/vape", "name": "supported quitting works best"}])

radial("u07-13", "hlth-tobacco-control", "Tobacco control",
       "Doll (2004): about half of persistent smokers are killed by their habit.",
       "Centre: tobacco control. Arms: high taxes; standardised packaging 2016; smoke-free laws 2007; advertising bans; smoke-free generation proposal.",
       ["Tax.", "Packaging.", "Smoke-free.", "Ad bans.", "Generation."],
       ["standardised packaging", "Smoke-free laws", "smoke-free generation"],
       "Tobacco control", [("High taxes", None), ("Plain packs", "2016"), ("Smoke-free law", "2007"), ("Ad bans", None), ("Smoke-free generation", "born ≥2009")])

# u07-14
table("u07-14", "hlth-vaping-advice", "Different advice for different people",
      "Vaping is substantially less harmful than smoking, but not risk-free.",
      "Rows: adult smoker, switching to vaping helps quitting; non-smoker, don't start, nicotine is addictive; under 18, illegal to sell to them.",
      ["Smoker.", "Non-smoker.", "Under 18."],
      ["substantially less harmful than smoking", "Swap to Stop"],
      [("Adult smoker", "Vaping helps quitting"), ("Non-smoker", "Don't start"), ("Under 18", "Sale illegal")])

table("u07-14", "hlth-vape-evidence", "Vapes as a quit aid",
      "Cochrane (Lindson et al., 2024): high-certainty evidence.",
      "Rows: nicotine vapes beat nicotine replacement therapy; NHS includes vapes in support; Swap to Stop gave free kits.",
      ["Beat NRT.", "NHS.", "Swap to Stop."],
      ["high-certainty evidence", "nicotine replacement therapy"],
      [("Vapes vs NRT", "More quit with vapes"), ("NHS", "Part of support"), ("Swap to Stop", "Free starter kits")])

stack("u07-14", "hlth-youth-vaping-rules", "Rules on youth vaping",
      "Disposables were banned partly for environmental reasons.",
      "Measures: sale to under-18s illegal; disposable vapes banned from 1 June 2025; proposed limits on flavours and marketing.",
      ["Under 18.", "Disposables.", "Flavours."],
      ["disposable vapes was banned", "under-18s"],
      [("Under-18 sales", "illegal"), ("Disposables", "banned from June 2025"), ("Flavours, marketing", "further limits proposed")], "tighter")

# u07-15
table("u07-15", "hlth-harm-reduction", "Harm reduction interventions",
      "Keep people alive and connected to services.",
      "Rows: naloxone, reverses opioid overdose; needle and syringe programmes, cut HIV and hepatitis C; opioid substitution, methadone or buprenorphine; drug checking and safer consumption facilities.",
      ["Naloxone.", "Needles.", "OST.", "Checking."],
      ["Naloxone", "Needle and syringe programmes", "Opioid substitution therapy", "safer consumption facilities"],
      [("Naloxone", "Reverses overdose"), ("Needle exchange", "Less HIV, hep C"), ("Opioid substitution", "Methadone, buprenorphine"), ("Safer consumption", "Glasgow, 2025")])

chain("u07-15", "hlth-opioid-overdose", "Suspected opioid overdose",
      "Naloxone kits are available for people at risk and their families.",
      "A sequence: call 999; give naloxone if available; recovery position and monitor breathing; stay until help arrives, naloxone can wear off.",
      ["999.", "Naloxone.", "Recovery position.", "Stay."],
      ["Naloxone", "opioid overdose"],
      [("Call 999", None), ("Give naloxone", None), ("Recovery position", "watch breathing")], "Stay: naloxone wears off", endColour="bad")

table("u07-15", "hlth-drug-patterns", "Drug use in numbers",
      "FRANK: 0300 123 6600.",
      "Rows: most used illegal drug, cannabis, then cocaine; drug poisoning deaths 2023, 5,448, highest since 1993; opioids involved in many.",
      ["Cannabis.", "5,448.", "Opioids."],
      ["Cannabis", "5,448", "opioids"],
      [("Most used", "Cannabis, then cocaine"), ("Deaths 2023", "5,448: record"), ("Often involved", "Opioids")])

# u07-16
B.mk("u07-16", "hlth-sti-numbers", "barchart", "STI diagnoses in England, 2023",
     "About 400,000 new STI diagnoses in total.",
     "Bar chart of 2023 diagnoses: gonorrhoea about 85,000, highest on record; infectious syphilis about 9,500, highest since 1948.",
     ["Gonorrhoea 85,000.", "Syphilis 9,500."],
     terms=["Gonorrhoea", "infectious syphilis", "400,000"],
     categories=["gonorrhoea", "infectious syphilis"], values=[85, 9.5], range={"y": [0, 100]}, ticks=[20, 40, 60, 80, 100],
     axisLabels=["infection", "diagnoses (thousands)"], checks=[{"type": "mode", "value": "gonorrhoea", "name": "gonorrhoea is far commoner"}])

radial("u07-16", "hlth-sti-prevention", "Preventing STIs",
       "Young people and GBMSM are most affected.",
       "Centre: prevention. Arms: condoms; HIV PrEP; vaccination, HPV, hepatitis B, MenB against gonorrhoea; regular testing and partner notification.",
       ["Condoms.", "PrEP.", "Vaccines.", "Testing."],
       ["Condoms", "pre-exposure prophylaxis", "Regular testing"],
       "Prevention", [("Condoms", None), ("PrEP", "HIV"), ("Vaccines", "HPV, hep B, MenB"), ("Testing", "partner notification")])

chain("u07-16", "hlth-u-equals-u", "Undetectable = Untransmittable",
      "Confirmed by large studies such as PARTNER.",
      "A sequence: HIV diagnosis through testing; effective treatment; undetectable viral load; cannot pass HIV to sexual partners.",
      ["Test.", "Treat.", "Undetectable.", "Untransmittable."],
      ["Undetectable = Untransmittable", "PARTNER", "viral load"],
      [("Test", None), ("Effective treatment", None), ("Undetectable viral load", None)], "Untransmittable", endColour="good")

# u07-17
stack("u07-17", "hlth-pgsi", "PGSI risk bands",
      "Nine questions scored 0–3, total 0 to 27.",
      "From highest: 8 or more, problem gambling; 3 to 7, moderate risk; 1 to 2, low risk; 0, no problem.",
      ["Problem.", "Moderate.", "Low.", "None."],
      ["Problem Gambling Severity Index", "8 or more", "3–7 moderate risk"],
      [("8+", "problem gambling"), ("3–7", "moderate risk"), ("1–2", "low risk"), ("0", "no problem")], "lower score")

radial("u07-17", "hlth-gambling-harms", "Gambling harms",
       "Affected others include partners and children.",
       "Centre: gambling harms. Arms: debt and money problems; relationship breakdown; mental ill health; suicide in some cases; affected others.",
       ["Debt.", "Relationships.", "Mental health.", "Suicide.", "Others."],
       ["affected others", "debt", "suicide"],
       "Harms", [("Debt", None), ("Relationships", None), ("Mental ill health", None), ("Suicide", "some cases"), ("Affected others", None)])

table("u07-17", "hlth-gambling-regulation", "Regulating gambling",
      "National Gambling Helpline: 0808 8020 133.",
      "Rows: Gambling Act 2005 and Gambling Commission; online slot stake limits, £5, £2 for 18 to 24; statutory levy on operators; self-exclusion, GAMSTOP; bank blocks.",
      ["Act.", "Stakes.", "Levy.", "GAMSTOP."],
      ["Gambling Act 2005", "stake limits", "statutory levy", "GAMSTOP"],
      [("Gambling Act 2005", "Gambling Commission"), ("Online slots", "£5 a spin; £2 if 18–24"), ("Statutory levy", "Funds treatment"), ("GAMSTOP, bank blocks", "Self-exclusion")])

B.save()
