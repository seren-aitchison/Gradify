// Depth for the indexed pages (term-keep.mjs) that had none.
export const UPDATED = "2026-12-27";
export const DEPTH = {
  soliton: {
    e: "The Korteweg–de Vries equation, u_t + 6uu_x + u_xxx = 0, has the one-soliton solution u = (c/2) sech²(√c (x − ct) / 2). With c = 4 this is u = 2 sech²(x − 4t): a single hump of height 2 moving at speed 4 without spreading. A taller soliton is narrower and faster, so it can catch up a shorter one, pass through it and come out with the same shape. John Scott Russell described such a water wave on a Scottish canal in 1834.",
    m: "Calling any single pulse a soliton. An ordinary pulse spreads out because its parts travel at different speeds. A soliton keeps its shape because the nonlinear steepening exactly balances that spreading, and it also survives collisions.",
    x: "Substitute a travelling wave u = f(x − ct) to turn the partial differential equation into an ordinary one, integrate using the condition that f and its derivatives vanish far away, and identify the sech² profile. Then state how height, width and speed depend on c.",
    q: [["What is a soliton in simple terms?", "A single wave that travels without changing shape and comes out of a collision with another such wave looking as it did before."], ["Where do solitons appear?", "In shallow water, in light pulses in optical fibres, and in several other nonlinear systems."]],
  },
  coefficient: {
    d: "Coefficient means a number that multiplies something: in chemistry equations and in algebra. What it means in each, with examples.",
    def: "A number that multiplies something. In a chemical equation it sits in front of a formula and counts particles or moles; in algebra it is the number multiplying a variable",
    e: "In 2H₂ + O₂ → 2H₂O the coefficients are 2, 1 and 2, so 4 mol of hydrogen reacts with 2 mol of oxygen to make 4 mol of water. In the expression 5x² − 3x + 7, the coefficient of x² is 5, the coefficient of x is −3, and 7 is the constant term.",
    m: "Changing the small subscript numbers in a formula to balance an equation. That changes the substance: H₂O₂ is hydrogen peroxide, not water. Only the coefficients in front may change. In algebra, the common slip is leaving out the minus sign.",
    x: "In chemistry, balance the equation first, then use the coefficients as the mole ratio. In maths, collect like terms before reading a coefficient, and include its sign.",
    q: [["What is the coefficient of x in x² + x?", "It is 1: a term written without a number has a coefficient of 1."], ["What is the difference between a coefficient and a subscript?", "A coefficient counts whole particles or moles; a subscript counts the atoms inside one formula."]],
  },
  torque: {
    e: "A force of 20 N applied at right angles to a spanner, 0.25 m from the bolt, gives a torque of 20 × 0.25 = 5 N m. Apply the same force at 30° to the spanner and the torque is 20 × 0.25 × sin 30° = 2.5 N m. In the body, a muscle pulling close to a joint needs a large force to balance a weight held far from it.",
    m: "Using the distance along the object when the force is at an angle. Only the perpendicular distance from the axis to the line of action counts, which is why τ = rF sin θ.",
    x: "State the axis, find the perpendicular distance, and give units of N m. For equilibrium, set the total clockwise torque equal to the total anticlockwise torque.",
    q: [["Is torque the same as a moment?", "Both mean the turning effect of a force; torque is the usual word for rotating machinery, moment for balance problems."], ["Why is a longer spanner easier to use?", "The same force acts further from the axis, so it produces a larger torque."]],
  },
  induction: {
    d: "Induction means bringing something about. What it means in biology, physics, logic and teaching, with an example of each.",
    def: "Bringing something about. In biology it is a signal from one tissue changing what another becomes; in physics, producing a charge or voltage without contact; in logic, reasoning from examples to a general rule",
    e: "Biology: in a developing eye, the optic vesicle signals the tissue above it to form a lens. Physics: moving a magnet into a coil induces a voltage across the coil. Logic: every swan you have seen is white, so you conclude that all swans are white, which one black swan would disprove.",
    m: "Mixing up induction and deduction. Deduction starts from general statements and gives a conclusion that must follow; induction generalises from cases, so its conclusion can be wrong. Proof by induction in maths is different again: it is a rigorous deductive method.",
    x: "Say which meaning applies to your subject, define it in one sentence and give one example. For electromagnetic induction, state that a voltage is induced only while the magnetic flux through the circuit is changing.",
    q: [["What is charging by induction?", "A charged object is brought near a conductor, the conductor is earthed, the earth is removed and then the charged object is taken away, leaving the opposite charge."], ["What is teacher induction?", "In England, the period of support and assessment that early career teachers complete after qualifying."]],
  },
  deficiency: {
    d: "Deficiency means a shortfall: in biology, too little of a nutrient an organism needs; in reaction network theory, the number δ. With examples.",
    def: "A lack or shortfall. In biology, not having enough of something an organism needs, such as a vitamin or mineral; in reaction network theory, the number δ = n − ℓ − s",
    e: "Too little iron can cause anaemia, because the body cannot make enough haemoglobin. A plant short of magnesium turns yellow, because it cannot make enough chlorophyll. For the reaction network A ⇌ B there are n = 2 complexes, ℓ = 1 linkage class and rank s = 1, so the deficiency is 2 − 1 − 1 = 0.",
    m: "Assuming a deficiency always means the diet lacks the nutrient. The cause can also be poor absorption, blood loss or a greater need, so the treatment depends on the cause.",
    x: "Name what is lacking, what the body uses it for, and the symptom that follows from losing that job. For reaction networks, count complexes and linkage classes from the diagram and take the rank from the stoichiometric matrix.",
    q: [["What does a nitrate deficiency do to a plant?", "Growth is stunted, because nitrates are needed to make amino acids and so proteins."], ["What does deficiency zero mean?", "That n − ℓ − s = 0, the condition used in the deficiency zero theorem about a network's equilibria."]],
  },
  "buckingham-theorem": {
    e: "For a simple pendulum, the period T may depend on the length l, the mass m and gravity g. That is n = 4 variables in k = 3 dimensions (mass, length and time), so there is one dimensionless group: T√(g/l). It must equal a constant, so T is proportional to √(l/g) and does not depend on the mass. The constant, 2π for small swings, has to come from theory or experiment.",
    m: "Using the number of basic dimensions for k without checking that they are independent for these variables. Strictly, k is the rank of the dimensional matrix, which can be smaller than the number of dimensions that appear.",
    x: "List the variables with their dimensions, find k, state that there are n − k groups, choose repeating variables that include every dimension and cannot form a group by themselves, then combine them with each remaining variable.",
    q: [["What is the Buckingham Π theorem used for?", "Reducing the number of quantities that have to be varied in experiments and scaling results from models to full size."], ["Can it give the exact formula?", "No. It gives the dimensionless groups; the relation between them needs theory or measurement."]],
  },
};
