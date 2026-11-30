// Hand-written depth for the key-term pages that Search Console shows getting the most impressions (Performance,
// 3 months to 29 November 2026): an example, the common mistake, how it's examined and the follow-up questions
// people search, so the page answers more than a dictionary does. Rendered by termPage() in programmatic.mjs.
//   title / desc  optional search title (≤ 60) and description (≤ 155) aimed at the longer searches
//   lead          one line under the definition (who named it, the law it comes from)
//   example, mistake, exam   a paragraph each
//   faq           [question, answer] pairs (plain text; answers may hold a link)
// Facts only from well-established sources; name the source where a claim depends on one. Keep the text HTML-safe.
export const TERM_EXTRAS = {
  "prevention-paradox": {
    title: "Prevention Paradox: Meaning, Examples and Rose (1981)",
    desc: "The prevention paradox explained: why measures that help a population offer little to each person, with Geoffrey Rose's examples and how to use it in exams.",
    lead: "Named by the epidemiologist Geoffrey Rose (BMJ, 1981), who developed it in his 1985 paper Sick individuals and sick populations.",
    example: "Most heart attacks happen in people with only moderately raised blood pressure or cholesterol, simply because there are far more of them than people at very high risk. Lowering everyone's salt intake a little prevents more heart attacks across the population than treating only the high-risk few, yet any one person's chance of benefiting is tiny. Seatbelt laws work the same way: most drivers will never crash, but across millions of journeys the law saves many lives.",
    mistake: "Saying population measures don't help individuals. They help a few people a great deal; spread across everyone, each person's expected benefit is small, not zero. That gap between total benefit and personal benefit is the paradox.",
    exam: "Use it to weigh a population strategy (salt reduction, a sugar tax, seatbelt laws, vaccination) against a high-risk strategy (screening and treating the people most at risk). Strong answers give both sides: a large total benefit at low cost per person, against little motivation for individuals and questions about intervening in people at low risk.",
    faq: [
      ["Who came up with the prevention paradox?", "The epidemiologist Geoffrey Rose, who described it in 1981 and developed it in his 1985 paper Sick individuals and sick populations."],
      ["What is an example of the prevention paradox?", "Seatbelt laws: most drivers will never be in a serious crash, so wearing a seatbelt brings each of them almost nothing, yet across the whole population the law prevents many deaths."],
      ["What is the difference between the population and high-risk approach?", "The high-risk approach finds and treats the people most at risk; the population approach shifts everyone's risk down a little. Rose argued the population approach usually prevents more disease in total."],
    ],
  },
  nudge: {
    title: "Nudge: Meaning, Examples and Nudge Theory Explained",
    desc: "What a nudge is, with real examples (defaults, opt-out pensions, fruit at eye level), the biases nudges use, and how to evaluate nudge theory in exams.",
    lead: "Popularised by Richard Thaler and Cass Sunstein in their 2008 book Nudge; the UK set up its Behavioural Insights Team, the first government nudge unit, in 2010.",
    example: "Making workplace pension saving the default, as UK auto-enrolment has done since 2012: people can still opt out, but far more end up saving. Opt-out organ donation and putting fruit at eye level in a canteen are nudges too. Each changes how the choice is presented, not which choices exist.",
    mistake: "Calling bans, taxes or fines nudges. A nudge leaves every option open and barely changes the incentives; a sugar tax changes the price, so it isn't a nudge.",
    exam: "Name the technique (a default, a social norm, salience, framing), link it to the bias it works with (status quo bias, conformity), then evaluate: it's cheap and keeps freedom of choice, but effects can be small or fade, and critics see it as manipulation.",
    faq: [
      ["Who invented nudge theory?", "Richard Thaler and Cass Sunstein popularised it in their 2008 book Nudge. Thaler won the 2017 Nobel Prize in economics for his work in behavioural economics."],
      ["What is a nudge in psychology?", "A small change to how choices are presented that makes one option more likely without forbidding the others, working with biases such as defaults and social proof."],
      ["Is a sugar tax a nudge?", "No. A tax changes the price, so it changes incentives; a nudge leaves the options and their costs as they were and changes only how they're presented."],
    ],
  },
  validity: {
    title: "Validity: Meaning, Types and Examples (Psychology)",
    desc: "Validity explained: internal, external, ecological, face and concurrent validity, with examples, how it differs from reliability and how to improve it.",
    example: "A stress questionnaire has face validity if its questions look like they measure stress, and concurrent validity if its scores agree with an established stress scale. A lab experiment on memory for word lists may have high internal validity but low ecological validity, because remembering lists isn't much like remembering in everyday life.",
    mistake: "Mixing up validity and reliability. Reliability is consistency (getting the same result again); validity is accuracy (measuring the right thing). A test can be reliable without being valid.",
    exam: "Name the type of validity, explain why this study has it or lacks it using the study's own details, then suggest an improvement: a field experiment for ecological validity, or comparing against an established measure for concurrent validity.",
    faq: [
      ["What is the difference between validity and reliability?", "Reliability is whether a measure gives consistent results; validity is whether it measures what it claims to. See <a href=\"/vs/validity-vs-reliability/\">validity vs reliability</a>."],
      ["What are the types of validity?", "Internal validity (whether the change you made caused the effect) and external validity (whether results generalise), which includes ecological, population and temporal validity. Measures are also checked for face, concurrent, predictive and construct validity."],
      ["How can you improve validity?", "Control extraneous variables and use standardised procedures (internal), test in realistic settings with varied samples (external), and check a new measure against an established one (concurrent)."],
    ],
  },
  delegation: {
    title: "Delegation: Meaning in Business and Nursing, With Examples",
    desc: "Delegation explained: passing on authority but not responsibility, with business and nursing examples, the five rights of delegation and exam tips.",
    example: "A ward nurse asks a healthcare assistant to take a patient's observations. The assistant is accountable for doing it properly; the nurse stays accountable for the decision to delegate and for checking it was done. In a business, a manager might let a team leader approve overtime: the authority is passed down, but the manager is still answerable for the results.",
    mistake: "Thinking delegation passes on responsibility. Authority and tasks are passed down; the person who delegates keeps overall responsibility (in nursing, accountability for the decision to delegate).",
    exam: "In business, weigh the benefits (motivates staff, frees managers' time, develops skills) against the drawbacks (less control, needs trained and trusted staff, risk of mistakes). In nursing, refer to the NMC Code, which requires nurses to be accountable for their decisions to delegate.",
    faq: [
      ["Can you delegate responsibility?", "No. You can delegate authority and tasks, but the person who delegates remains responsible for the outcome."],
      ["What are the five rights of delegation?", "The right task, the right circumstances, the right person, the right direction and communication, and the right supervision and evaluation."],
      ["What is the difference between delegation and empowerment?", "Delegation hands over a specific task and the authority to do it; empowerment gives staff wider freedom to make their own decisions about how they work."],
    ],
  },
  capacity: {
    title: "Capacity: Meaning, the 4-Part Test and the Mental Capacity Act",
    desc: "Mental capacity explained: the four-part test, the five principles of the Mental Capacity Act 2005 with examples, plus what capacity means in maths.",
    lead: "In health and social care in England and Wales, capacity is defined by the Mental Capacity Act 2005. In maths, capacity is how much a container holds.",
    example: "A patient with dementia refuses a hip operation. Staff can't assume they lack capacity: they test it for this decision, at this time, giving information in a way the patient can follow. If the patient understands the risks, remembers them long enough, weighs them up and says no, the refusal stands, even if staff think it unwise.",
    mistake: "Treating capacity as all-or-nothing. It's specific to the decision and the time; someone may be able to choose what to eat but not to manage their money. An unwise decision doesn't, on its own, mean someone lacks capacity.",
    exam: "Apply the two stages (is there an impairment of the mind or brain, and does it stop the person making this decision?) and the four abilities, then the five principles. Link to best interests decisions and, in nursing, to consent.",
    faq: [
      ["What are the four parts of the capacity test?", "Under the Mental Capacity Act 2005 a person must be able to understand the information relevant to the decision, retain it long enough, use or weigh it, and communicate their decision by any means."],
      ["What are the five principles of the Mental Capacity Act?", "Assume capacity unless proved otherwise; take all practicable steps to help the person decide; an unwise decision isn't proof of lacking capacity; act in the person's best interests; and choose the least restrictive option."],
      ["What does capacity mean in maths?", "The amount a container can hold, measured in units such as millilitres and litres."],
    ],
  },
  saturation: {
    title: "Saturation: Meaning in Chemistry, Biology and Art",
    desc: "Saturation explained: saturated solutions and hydrocarbons in chemistry, oxygen saturation in biology, and colour saturation in art, with examples.",
    example: "Stir sugar into tea until no more dissolves and crystals sit at the bottom: the tea is a saturated solution at that temperature. In the body, haemoglobin in healthy lungs is about 95 to 100% saturated with oxygen. In art, a pure red is fully saturated; mixing in grey lowers its saturation.",
    mistake: "Mixing up the chemistry meanings. A saturated solution holds as much solute as it can; a saturated fat or hydrocarbon has no carbon to carbon double bonds. They're unrelated ideas that share a word.",
    exam: "Say which meaning you're using. In chemistry, link saturated hydrocarbons (alkanes) to the bromine water test (no colour change). In biology, use the oxygen dissociation curve: saturation rises with partial pressure of oxygen, and the curve shifts right at higher carbon dioxide (the Bohr effect).",
    faq: [
      ["What does saturated mean in chemistry?", "Two things: a saturated solution holds as much solute as it can at that temperature, and a saturated hydrocarbon (an alkane) has only single carbon to carbon bonds."],
      ["What is oxygen saturation?", "The percentage of haemoglobin carrying oxygen. In healthy adults at rest it's usually 95 to 100%, measured with a pulse oximeter."],
      ["What is saturation in art?", "How intense or pure a colour is, from vivid to greyed; also called chroma."],
    ],
  },
  tolerance: {
    title: "Tolerance: Meaning in Biology, Pharmacology and Engineering",
    desc: "Tolerance explained: immune tolerance, drug tolerance, ecological range of tolerance and engineering tolerances, with examples and common mistakes.",
    example: "Drug tolerance: someone taking an opioid for weeks needs a higher dose for the same pain relief. Engineering tolerance: a shaft specified as 20 ± 0.1 mm passes inspection anywhere from 19.9 to 20.1 mm. Ecology: a fish survives only within a range of water temperatures, its range of tolerance.",
    mistake: "Confusing tolerance with dependence. Tolerance is needing more of a drug for the same effect; dependence is the body or mind relying on it, with withdrawal symptoms when it stops.",
    exam: "Say which meaning applies. In biology, link immune tolerance to how T cells learn not to attack self in the thymus, and to autoimmune disease when it fails. In engineering, explain why tighter tolerances cost more to make.",
    faq: [
      ["What is drug tolerance?", "A reduced response to a drug after repeated use, so a higher dose is needed for the same effect."],
      ["What is a tolerance in engineering?", "The permitted variation in a dimension, written like 20 ± 0.1 mm: any part between 19.9 and 20.1 mm passes."],
      ["What is immune tolerance?", "The immune system not attacking the body's own cells, learned largely as T cells develop in the thymus. When it breaks down, autoimmune disease can result."],
    ],
  },
  heuristic: {
    title: "Heuristic: Meaning and Examples in Psychology and Computing",
    desc: "Heuristics explained: mental shortcuts like availability and anchoring, heuristics in A* search, and why good-enough answers beat perfect ones, with examples.",
    lead: "In psychology the idea is linked to Amos Tversky and Daniel Kahneman, whose 1974 paper described the availability, representativeness and anchoring heuristics.",
    example: "After news of a plane crash, people overrate the risk of flying: the availability heuristic judges likelihood by how easily examples come to mind. In route-finding software, straight-line distance to the destination is a heuristic that steers the search towards the goal without checking every road.",
    mistake: "Treating heuristics as always bad. They're usually fast and good enough; the biases appear when a shortcut is used where it doesn't fit.",
    exam: "Name the heuristic, give an example of it working and of it leading to a bias, and link it to the trade-off between speed and accuracy. In computing, say whether the heuristic is admissible (never overestimates the true cost).",
    faq: [
      ["What is an example of a heuristic?", "The availability heuristic: judging how likely something is by how easily examples come to mind, such as fearing shark attacks after a film about them."],
      ["What is a heuristic in computer science?", "An estimate that guides a search towards the goal, like straight-line distance in route finding. In A* search, an admissible heuristic (one that never overestimates) guarantees the shortest route is found."],
      ["What is the difference between a heuristic and an algorithm?", "An algorithm is a set of steps guaranteed to reach the answer; a heuristic is a rule of thumb that usually reaches a good answer faster, with no guarantee."],
    ],
  },
  plasmid: {
    title: "Plasmid: Meaning, Function and Use in Genetic Engineering",
    desc: "Plasmids explained: small circular DNA in bacteria, how they're used as vectors to make insulin, and how they spread antibiotic resistance.",
    example: "To make human insulin, the insulin gene is cut out with a restriction enzyme, a plasmid is cut with the same enzyme, and DNA ligase joins the gene into the plasmid. Bacteria take up the recombinant plasmid, copy it as they divide and make insulin.",
    mistake: "Thinking a plasmid is the bacterium's main chromosome. Plasmids are small extra loops of DNA, copied independently and often carrying useful extra genes such as antibiotic resistance.",
    exam: "In genetic engineering questions, name the plasmid as the vector and give the enzymes (restriction enzyme, ligase). Explain marker genes: bacteria that took up the plasmid survive on antibiotic plates. Link to conjugation when explaining how resistance spreads.",
    faq: [
      ["Why are plasmids used as vectors?", "They're small, copy themselves inside bacteria, and can be cut and rejoined with restriction enzymes and ligase, so a gene can be carried into a host cell."],
      ["How do plasmids spread antibiotic resistance?", "Bacteria pass plasmids to each other by conjugation, so a resistance gene can spread between bacteria, even of different species, without reproduction."],
      ["Where are plasmids found?", "Mainly in bacteria; some yeasts and other single-celled organisms have them too. They sit in the cytoplasm, separate from the main chromosome."],
    ],
  },
  radian: {
    title: "Radian: Meaning, Converting Degrees and Why We Use Radians",
    desc: "Radians explained: what one radian is, how to convert degrees to radians (multiply by π/180), arc length and sector formulas, with worked examples.",
    example: "Half a turn is π radians (180°) and a right angle is π/2. To convert 60° to radians, multiply by π/180: 60 × π/180 = π/3, about 1.047 rad. On a circle of radius 5 cm, an angle of 0.8 rad cuts an arc of 5 × 0.8 = 4 cm.",
    mistake: "Leaving the calculator in degree mode for a radians question, or the other way round. Also: arc length s = rθ and sector area ½r²θ only work with θ in radians.",
    exam: "Show the conversion step, keep answers in terms of π where asked (π/3, not 1.047), and state the mode you used. In calculus, the results d/dx sin x = cos x and d/dx cos x = −sin x hold only in radians.",
    faq: [
      ["How many degrees is 1 radian?", "About 57.3°, since 1 radian is 180/π degrees."],
      ["How do you convert degrees to radians?", "Multiply by π/180. To go back from radians to degrees, multiply by 180/π."],
      ["Why do we use radians instead of degrees?", "Radians come from the circle itself (arc length over radius), so formulas for arcs, sectors and the calculus of sine and cosine are simple only in radians."],
    ],
  },
  confidentiality: {
    title: "Confidentiality: Meaning, When It Can Be Broken, Examples",
    desc: "Confidentiality explained for health, law and research: when it can be broken, the Caldicott principles, and how to answer exam and placement questions.",
    example: "A patient tells a nurse they're being harmed at home and asks her to keep it secret. She can't promise that: a safeguarding concern is shared, on a need-to-know basis, with the people who can act, and she explains to the patient why.",
    mistake: "Promising absolute confidentiality. It can be broken with the person's consent, when the law requires it (such as a court order or a notifiable disease), or in the public interest, for example to prevent serious harm.",
    exam: "State the duty, then the exceptions with a justification, then how to share safely (only what's needed, only to those who need it, recorded). In UK health and care, refer to the Caldicott principles, data protection law and, in nursing, the NMC Code. In research, link to anonymity and informed consent.",
    faq: [
      ["When can confidentiality be broken?", "With the person's consent, when the law requires it, or in the public interest, such as to prevent serious harm to the person or others. Only the information needed is shared, with those who need it."],
      ["What are the Caldicott principles?", "Eight principles for using confidential information in UK health and care, including justifying the purpose, using the minimum necessary, access on a need-to-know basis, and that the duty to share for a person's care can be as important as the duty to protect their information."],
      ["What is confidentiality in research?", "Keeping participants' data private: storing it securely, anonymising it in reports, and using it only for the purposes they agreed to."],
    ],
  },
};
