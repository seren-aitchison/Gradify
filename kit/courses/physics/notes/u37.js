// Unit 37: Quantum Information and Quantum Computing. Format: kit/course/notes.js
export default `
## Qubits and quantum states
S: A qubit is the quantum version of a bit: a two-level system that can be in 0, 1 or any superposition of both. Superposition, interference and entanglement of many qubits give quantum computers an exponentially large state space to work with.
LV: Year 3 · Foundation
O: Describe a qubit as a two-level system in a superposition of basis states
O: Calculate measurement probabilities from the complex amplitudes of a qubit state
O: Explain why n qubits need 2^{n} amplitudes and how a density matrix describes mixed states
PRE: Quantum information fundamentals
H: The qubit
- Basis states |0⟩ and |1⟩, like the spin-up and spin-down states of an electron or two energy levels of an atom.
- A general pure state: |ψ⟩ = α|0⟩ + β|1⟩, with complex amplitudes and |α|^{2} + |β|^{2} = 1.
- Measuring in the computational basis gives 0 with probability |α|^{2} and 1 with probability |β|^{2}.
- A global phase e^{iγ} has no observable effect; relative phase does.
E: |ψ⟩ = α|0⟩ + β|1⟩, |α|^{2} + |β|^{2} = 1 :: qubit state
H: Many qubits
- n qubits live in a 2^{n}-dimensional space: |ψ⟩ = Σ c_{x}|x⟩ over all bit strings x.
- Two qubits: |00⟩, |01⟩, |10⟩, |11⟩. The tensor product combines independent qubits.
- Describing 300 qubits classically would need 2^{300} amplitudes, more than atoms in the observable universe.
E: |a⟩ ⊗ |b⟩ = |ab⟩ :: tensor product
H: Mixed states
P: When we lack full knowledge, or a qubit is entangled with something we ignore, we use a density matrix ρ = Σ p_{i}|ψ_{i}⟩⟨ψ_{i}|. Pure states have Tr(ρ^{2}) = 1; mixed states have Tr(ρ^{2}) < 1. The maximally mixed qubit ρ = I/2 is a coin toss with no phase information.
X: A qubit is (|0⟩ + i√3|1⟩)/2. Find the measurement probabilities.
> |α|^{2} = 1/4, |β|^{2} = |i√3/2|^{2} = 3/4
> P(0) = 0.25, P(1) = 0.75
X: How many complex amplitudes describe 10 qubits?
> 2^{10} = 1024
K: A qubit's power is not that it "is both 0 and 1", but that complex amplitudes can interfere across an exponentially large space.
!: You cannot read out all 2^{n} amplitudes; measurement gives only n bits. Algorithms must use interference to make the right answer likely.
T: Qubit | A two-level quantum system that can be in 0, 1 or any superposition of both, with complex amplitudes whose squared magnitudes sum to 1.
T: Global phase | An overall factor e^{iγ} on a state; it has no observable effect, unlike relative phase.
T: Density matrix | A description used when we lack full knowledge or a qubit is entangled with something ignored; pure states have Tr(ρ^{2}) = 1, mixed states less.
SUM: A qubit state α|0⟩ + β|1⟩ gives 0 with probability |α|^{2} and 1 with probability |β|^{2}.
SUM: n qubits live in a 2^{n}-dimensional space, but measurement gives only n bits.
SUM: A qubit's power comes from complex amplitudes that interfere across an exponentially large space.
EV: established | A qubit state α|0⟩ + β|1⟩ gives 0 with probability |α|^{2} and 1 with probability |β|^{2}.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Sakurai J.J. and Napolitano J., Modern Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2020
Q: What normalisation condition must a qubit's amplitudes satisfy? | |α|^{2} + |β|^{2} = 1.
Q: What is the dimension of the state space of n qubits? | 2^{n}.
M1#physics-u37-01-q1: For |ψ⟩ = 0.6|0⟩ + 0.8|1⟩, P(1) is: | 0.64 | 0.8 | 0.36 | 0.6 | |0.8|^{2}.
M2#physics-u37-01-q2: Which has no measurable effect? | Global phase | Relative phase | Amplitude magnitude | Basis choice | Overall factors cancel in probabilities.

## Bloch sphere
S: The Bloch sphere represents any pure single-qubit state as a point on a unit sphere. The poles are |0⟩ and |1⟩, the equator holds equal superpositions with different phases, and single-qubit gates become rotations, giving a powerful geometric picture.
LV: Year 3 · Foundation
O: Describe how the Bloch sphere represents a pure single-qubit state using the angles θ and φ
O: Determine the position of a given qubit state on the Bloch sphere
O: Interpret single-qubit gates as rotations and mixed states as points inside the sphere
PRE: Qubits and quantum states
H: Mapping a state to the sphere
- Write |ψ⟩ = cos(θ/2)|0⟩ + e^{iφ} sin(θ/2)|1⟩, with 0 ≤ θ ≤ π, 0 ≤ φ < 2π.
- θ is the polar angle from the north pole (|0⟩); φ is the azimuth around the equator.
- |+⟩ = (|0⟩ + |1⟩)/√2 points along +x; |−⟩ along −x; (|0⟩ + i|1⟩)/√2 along +y.
- Antipodal points are orthogonal states.
E: |ψ⟩ = cos(θ/2)|0⟩ + e^{iφ}sin(θ/2)|1⟩ :: Bloch parametrisation
E: r = (sin θ cos φ, sin θ sin φ, cos θ) :: Bloch vector
H: Gates as rotations
- X gate: rotation by π about x (swaps poles).
- Z gate: rotation by π about z (flips phase).
- Hadamard: rotation by π about the axis halfway between x and z.
- Rotations R_{x}(θ), R_{y}(θ), R_{z}(θ) are generated by Pauli matrices: R_{n}(θ) = e^{−iθ n·σ/2}.
H: Mixed states and decoherence
P: Mixed states lie inside the sphere: ρ = (I + r·σ)/2 with |r| < 1. The centre is maximally mixed. Energy relaxation (T_{1}) pulls the vector towards |0⟩; dephasing (T_{2}) shrinks its equatorial component. Experimentalists visualise qubit control and errors as motion on and inside the sphere.
X: Where on the Bloch sphere is |ψ⟩ = (|0⟩ − i|1⟩)/√2?
> cos(θ/2) = 1/√2 ⇒ θ = π/2 (equator)
> e^{iφ} = −i ⇒ φ = 3π/2 (−y direction)
X: Applying H to |0⟩: where does the vector go?
> H|0⟩ = |+⟩, from the north pole to +x on the equator
K: Every pure qubit state is a point on the Bloch sphere; every single-qubit gate is a rotation of it.
!: Orthogonal states are opposite on the sphere, at 180°, not at 90° as in ordinary vector space.
T: Bloch sphere | A unit sphere on which every pure single-qubit state is a point, with the basis states 0 and 1 at the north and south poles.
T: Bloch vector | r = (sin θ cos φ, sin θ sin φ, cos θ); mixed states have a vector shorter than 1, and the centre is maximally mixed.
T: Dephasing | Loss of phase information (T_{2}), which shrinks the equatorial component of the Bloch vector.
SUM: Every pure qubit state is a point on the Bloch sphere, and every single-qubit gate is a rotation of it.
SUM: Orthogonal states are antipodal points on the sphere, at 180° rather than 90°.
SUM: Mixed states lie inside the sphere, with energy relaxation pulling the vector towards |0⟩.
EV: established | Every pure qubit state is a point on the Bloch sphere, and every single-qubit gate is a rotation of it.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Sakurai J.J. and Napolitano J., Modern Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2020
Q: Which state sits at the south pole? | |1⟩.
Q: Where do mixed states lie? | Inside the sphere; the maximally mixed state is at the centre.
M1#physics-u37-02-q1: |+⟩ lies on the Bloch sphere at: | +x on the equator | North pole | South pole | +y on the equator | Equal superposition, zero relative phase.
M2#physics-u37-02-q2: A Z gate rotates the Bloch vector by: | π about z | π/2 about x | π about y | 2π about z | It flips the relative phase.

## Quantum gates
S: Quantum gates are unitary operations that transform qubit states reversibly. A small universal set, a few single-qubit rotations plus one entangling two-qubit gate, can approximate any quantum computation.
LV: Year 3 · Foundation
O: Describe the action of the Pauli, Hadamard, phase and CNOT gates on qubit states
O: Explain why quantum gates must be unitary and reversible
O: Identify a universal gate set and explain why Clifford gates alone give no speed-up
PRE: Bloch sphere
H: Single-qubit gates
- **Pauli X** (NOT): swaps |0⟩ and |1⟩. **Y** and **Z** (phase flip: |1⟩ → −|1⟩).
- **Hadamard H**: |0⟩ → |+⟩, |1⟩ → |−⟩; creates superposition.
- **Phase gates S** (√Z) and **T** (π/4 phase); T is key for universality.
- Rotation gates R_{x}, R_{y}, R_{z}.
E: X = [[0,1],[1,0]], Z = [[1,0],[0,−1]], H = (1/√2)[[1,1],[1,−1]] :: common gate matrices
H: Two-qubit gates
- **CNOT**: flips the target if the control is |1⟩: |a, b⟩ → |a, a ⊕ b⟩.
- **CZ**: adds a −1 phase to |11⟩.
- **SWAP**: exchanges two qubits; iSWAP and √SWAP are native in some hardware.
- Entangling gates create correlations no single-qubit gate can.
H: Properties
- Gates are unitary: U^{†}U = I, so they preserve normalisation and are reversible.
- Universal sets: {H, T, CNOT} approximate any unitary to any accuracy (Solovay–Kitaev theorem).
- Clifford gates (H, S, CNOT) alone can be simulated efficiently classically (Gottesman–Knill); T gates provide the extra power.
- Measurement is not a unitary gate; it is irreversible.
X: Apply H then CNOT (control qubit 1) to |00⟩.
> H on qubit 1: (|0⟩ + |1⟩)|0⟩/√2
> CNOT: (|00⟩ + |11⟩)/√2, a Bell state
X: Show HZH = X on |0⟩.
> H|0⟩ = |+⟩; Z|+⟩ = |−⟩; H|−⟩ = |1⟩ = X|0⟩
K: Quantum gates are reversible unitary operations; single-qubit rotations plus CNOT are enough to build anything.
!: Clifford circuits alone, however large, offer no quantum speed-up; non-Clifford gates like T are needed.
T: Unitary | A gate U with U^{†}U = I; it preserves normalisation and is reversible.
T: CNOT | A two-qubit gate that flips the target qubit if the control qubit is 1, creating entanglement.
T: Clifford gates | Gates such as H, S and CNOT; circuits of them alone can be simulated efficiently classically.
SUM: Quantum gates are reversible unitary operations that transform qubit states.
SUM: The set {H, T, CNOT} can approximate any unitary to any accuracy.
SUM: Measurement is not a unitary gate; it is irreversible.
EV: established | Quantum gates are reversible unitary operations that transform qubit states.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Sakurai J.J. and Napolitano J., Modern Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2020
Q: What does CNOT do? | It flips the target qubit if and only if the control qubit is |1⟩.
Q: Why must quantum gates be unitary? | To preserve total probability and allow reversible evolution.
M1#physics-u37-03-q1: H|1⟩ equals: | |−⟩ | |+⟩ | |0⟩ | |1⟩ | (|0⟩ − |1⟩)/√2.
M2#physics-u37-03-q2: Which set is universal? | {H, T, CNOT} | {H, S, CNOT} | {X, Z} | {CNOT only} | Cliffords plus T.

## Quantum circuits
S: Quantum circuits are the standard language for describing quantum computations: qubits are wires, gates act on them in time order from left to right, and measurements read out results. Circuit depth, width and gate counts measure an algorithm's cost.
LV: Year 3 · Application
O: Interpret a quantum circuit diagram of wires, gates and measurements
O: Describe width, depth and gate count as measures of a circuit's cost
O: Explain phase kickback and the role of oracles in quantum circuits
PRE: Quantum gates
H: Reading a circuit
- Horizontal lines: qubits, usually starting in |0⟩.
- Boxes: single-qubit gates; dots joined to ⊕: CNOT (control dot, target ⊕).
- Meter symbols: measurement, giving classical bits (double lines).
- Time flows left to right; operators compose right to left mathematically.
H: Resources
- **Width**: number of qubits.
- **Depth**: number of layers of parallel gates; must fit within coherence times.
- **Gate count**, especially two-qubit gates (noisier) and T gates (costly in fault-tolerant designs).
- Ancilla qubits store intermediate results; uncomputation cleans them up.
H: Useful patterns
- **Phase kickback**: a controlled-U with the target in an eigenstate puts the eigenvalue phase on the control. Key to phase estimation.
- **Quantum Fourier transform**: n Hadamards and O(n^{2}) controlled phases.
- **Oracles**: black-box gates |x⟩|y⟩ → |x⟩|y ⊕ f(x)⟩.
- Compiling maps logical gates to native hardware gates and connectivity, adding SWAPs if needed.
E: U_{f}|x⟩|y⟩ = |x⟩|y ⊕ f(x)⟩ :: oracle
X: What does H ⊗ H ⊗ H do to |000⟩?
> Produces an equal superposition of all 8 states: (1/√8) Σ_{x}|x⟩
X: A circuit has 3 layers of single-qubit gates and 4 layers of CNOTs, interleaved. Depth?
> 7 layers (if no gates can be merged)
K: Circuits make quantum algorithms concrete; depth and two-qubit gate counts decide whether today's hardware can run them.
!: Mathematically, a circuit A then B is the operator BA, written in reverse order.
T: Depth | The number of layers of parallel gates in a circuit; it must fit within coherence times.
T: Phase kickback | A controlled-U with its target in an eigenstate puts the eigenvalue phase on the control qubit.
T: Oracle | A black-box gate U_{f} that adds f(x) to a target qubit (y ⊕ f(x)) while leaving the input x unchanged.
SUM: In a circuit, qubits are wires and gates act in time order from left to right.
SUM: Depth and two-qubit gate counts decide whether today's hardware can run a circuit.
SUM: A circuit applying A then B is the operator BA, written in reverse order.
EV: established | In a circuit, qubits are wires and gates act in time order from left to right.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Feynman R.P., Leighton R.B. and Sands M., The Feynman Lectures on Physics, Volume III, New Millennium edition, Basic Books | secondary | 2011 | https://www.feynmanlectures.caltech.edu/III_toc.html
Q: What is phase kickback? | When a controlled operation's target is an eigenstate, the eigenvalue's phase appears on the control qubit.
Q: Why does circuit depth matter? | Qubits decohere over time; deep circuits accumulate more errors.
M1#physics-u37-04-q1: n Hadamards on |0…0⟩ give: | An equal superposition of 2^{n} states | The single basis state |1…1⟩ | An entangled GHZ state of n qubits | No change to the state |0…0⟩ | Each qubit becomes |+⟩.
M2#physics-u37-04-q2: A quantum oracle maps |x⟩|y⟩ to: | |x⟩|y ⊕ f(x)⟩ | |f(x)⟩|y ⊕ x⟩ | |x ⊕ f(y)⟩|y⟩ | |x⟩|f(x) ⊕ x⟩ | Reversible encoding of f.

## Quantum measurement
S: Measurement is how quantum information becomes classical. It gives random outcomes with probabilities set by the Born rule, and it changes the state. The choice of measurement basis, and gentler generalised measurements, are tools in their own right.
LV: Year 3 · Application
O: Use the Born rule to calculate the probabilities of measurement outcomes
O: Describe how measurement collapses the state and how to measure in the X basis
O: Distinguish projective measurements from POVMs, weak and non-demolition measurements
PRE: Qubits and quantum states
H: Projective measurement
- Observable A with eigenstates |a_{i}⟩: outcome a_{i} with probability |⟨a_{i}|ψ⟩|^{2}.
- After measurement the state collapses to |a_{i}⟩.
- Measuring in the X basis: apply H, then measure in Z.
- Expectation ⟨A⟩ = ⟨ψ|A|ψ⟩ is estimated by repeating many times ("shots").
E: P(i) = |⟨a_{i}|ψ⟩|^{2} :: Born rule
E: ⟨A⟩ = ⟨ψ|A|ψ⟩ :: expectation value
H: Generalised measurement
- **POVMs**: sets of positive operators E_{i} summing to I; can extract more information for state discrimination.
- **Weak measurements** gain a little information with little disturbance.
- **Non-demolition** measurements leave the measured observable unchanged for repeat readouts.
H: Limits and uses
P: Non-orthogonal states cannot be perfectly distinguished, which underlies quantum cryptography. The no-cloning theorem forbids copying unknown states. Mid-circuit measurement plus feed-forward enables error correction and teleportation. Measurement statistics need many shots: the error in estimated probabilities falls as 1/√N.
X: |ψ⟩ = (√3|0⟩ + |1⟩)/2 measured in the X basis. P(+)?
> ⟨+|ψ⟩ = (√3 + 1)/(2√2)
> P(+) = (√3 + 1)^{2}/8 = (4 + 2√3)/8 ≈ 0.933
X: To estimate a probability near 0.5 to ±0.01, how many shots?
> σ = √(p(1 − p)/N) = 0.5/√N = 0.01 ⇒ N = 2500
K: Measurement gives probabilistic classical outcomes and disturbs the state; choose the basis to reveal what you need.
!: Measuring a qubit in superposition does not reveal the amplitudes; it gives a single outcome each time.
T: Born rule | The probability of outcome a_{i} is the squared magnitude of the overlap of the state with the eigenstate a_{i}.
T: POVM | A generalised measurement: a set of positive operators E_{i} summing to I.
T: Shots | Repeated runs used to estimate measurement statistics; the error falls as 1/√N.
SUM: Measurement gives random classical outcomes with probabilities set by the Born rule and changes the state.
SUM: Non-orthogonal states cannot be perfectly distinguished, and the no-cloning theorem forbids copying unknown states.
SUM: Measuring a superposition gives a single outcome each time, not the amplitudes.
EV: established | Measurement gives random classical outcomes with probabilities set by the Born rule and changes the state.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Griffiths D.J. and Schroeter D.F., Introduction to Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2018
Q: How do you measure a qubit in the X basis on hardware that measures Z? | Apply a Hadamard first, then measure in Z.
Q: What does the no-cloning theorem forbid? | Making an identical copy of an unknown quantum state.
M1#physics-u37-05-q1: After measuring |+⟩ in the Z basis and getting 1, the state is: | |1⟩ | |+⟩ | |−⟩ | |0⟩ | Collapse to the eigenstate.
M2#physics-u37-05-q2: Statistical error after N shots scales as: | 1/√N | 1/N | 1/N² | 1/ln N | Binomial sampling.

## Entanglement
S: Entanglement is a correlation between quantum systems so strong that the state of the whole cannot be described by states of the parts. It is the key resource for teleportation, quantum cryptography, sensing beyond classical limits and quantum speed-ups.
LV: Year 3 · Foundation
O: Define an entangled two-qubit state and identify the Bell, GHZ and W states
O: Calculate the entanglement entropy of a pure two-qubit state
O: Explain why entanglement cannot transmit information faster than light
PRE: Quantum entanglement
H: Entangled states
- A two-qubit state is entangled if it cannot be written as |a⟩ ⊗ |b⟩.
- **Bell states**: |Φ^{±}⟩ = (|00⟩ ± |11⟩)/√2, |Ψ^{±}⟩ = (|01⟩ ± |10⟩)/√2.
- **GHZ**: (|000⟩ + |111⟩)/√2; **W**: (|001⟩ + |010⟩ + |100⟩)/√3.
- Measurement outcomes are perfectly correlated in every matching basis for Bell states.
H: Quantifying entanglement
- For pure states: entanglement entropy S = −Tr(ρ_{A} log_{2} ρ_{A}) of the reduced state.
- A Bell state has S = 1 ebit; product states have S = 0.
- Concurrence and negativity for mixed states.
E: ρ_{A} = Tr_{B}(|ψ⟩⟨ψ|) :: reduced density matrix
E: S = −Tr(ρ_{A} log_{2} ρ_{A}) :: entanglement entropy
H: What entanglement does and doesn't do
P: Entanglement gives correlations, not signals: measuring one half cannot send information faster than light, because each half alone looks random (ρ_{A} = I/2 for a Bell state). Entanglement is monogamous: if A is maximally entangled with B, it cannot be entangled with C. It is fragile, decaying through decoherence, and distribution over long distances needs quantum repeaters.
X: Is (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2 entangled?
> It equals (|0⟩ + |1⟩)/√2 ⊗ (|0⟩ + |1⟩)/√2 = |+⟩|+⟩
> No: it is a product state
X: Reduced state of qubit A in |Φ^{+}⟩?
> ρ_{A} = (|0⟩⟨0| + |1⟩⟨1|)/2 = I/2, maximally mixed, S = 1
K: Entangled states are wholes that cannot be split into parts; each part alone looks random.
!: Entanglement cannot transmit information faster than light; classical communication is still needed.
T: Bell states | The four maximally entangled two-qubit states, Φ^{±} and Ψ^{±}, whose outcomes are perfectly correlated in every matching basis.
T: Entanglement entropy | S = −Tr(ρ_{A} log_{2} ρ_{A}) of the reduced state; a Bell state has 1 ebit and product states 0.
T: Monogamous | If A is maximally entangled with B, it cannot be entangled with C.
SUM: A two-qubit state is entangled if it cannot be written as |a⟩ ⊗ |b⟩.
SUM: Each half of a Bell state alone looks random, so entanglement gives correlations, not signals.
SUM: Entanglement is fragile, decaying through decoherence, and long-distance distribution needs quantum repeaters.
EV: established | A two-qubit state is entangled if it cannot be written as |a⟩ ⊗ |b⟩.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Griffiths D.J. and Schroeter D.F., Introduction to Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2018
Q: Write the Bell state |Φ^{+}⟩. | (|00⟩ + |11⟩)/√2.
Q: What does monogamy of entanglement mean? | Maximal entanglement between two systems excludes entanglement with a third.
M1#physics-u37-06-q1: Which is entangled? | (|01⟩ − |10⟩)/√2 | (|00⟩ + |01⟩)/√2 | (|0⟩ + |1⟩)|+⟩/√2 | (|10⟩ + |11⟩)/√2 | It cannot be factorised.
M2#physics-u37-06-q2: Entanglement entropy of a product state is: | 0 | 1 | 2 | Infinite | Each part is pure.

## Bell inequalities
S: Bell inequalities test whether nature can be explained by local hidden variables, pre-existing values with no faster-than-light influences. Quantum mechanics predicts violations, and experiments since the 1970s, culminating in loophole-free tests in 2015, confirm them.
LV: Year 3 · Evaluation
O: State the CHSH inequality and the assumptions of local realism
O: Calculate the quantum CHSH value for a singlet state and given analyser angles
O: Evaluate how loopholes were closed in Bell test experiments
PRE: Entanglement
H: The setup
- Two parties, Alice and Bob, each choose one of two measurement settings and get ±1 outcomes.
- Local realism assumes outcomes are determined in advance and do not depend on the other's choice.
- The **CHSH inequality**: S = |E(a,b) + E(a,b') + E(a',b) − E(a',b')| ≤ 2.
E: S_{CHSH} ≤ 2 (local), ≤ 2√2 ≈ 2.83 (quantum) :: CHSH bound and Tsirelson's bound
E: E(θ) = −cos θ :: singlet correlation for analyser angle difference θ
H: Quantum prediction
- With a singlet state and angles 0°, 90° for Alice and 45°, 135° for Bob, quantum mechanics gives S = 2√2.
- No local hidden-variable model can reproduce this.
H: Experiments and loopholes
P: Clauser (1972) and Aspect (1982) found violations; Zeilinger extended them (Nobel 2022). Loopholes: detection (low efficiency lets a biased sample mimic violation), locality (settings must be chosen faster than light could signal) and freedom of choice. In 2015, Delft, Vienna and NIST closed the main loopholes simultaneously. Bell tests now certify randomness and device-independent cryptography.
X: Calculate S for the singlet with optimal angles.
> Three setting pairs differ by 45° and one by 135°, so each correlation has magnitude cos 45° = 1/√2
> The signs line up so all four terms add: S = 4 × (1/√2) = 2√2 ≈ 2.83 > 2
D: phys-u37-bell-correlation
K: Bell violations rule out local hidden variables: quantum correlations are stronger than any classical, local explanation allows.
!: Violating Bell's inequality does not allow faster-than-light signalling; it rules out local realism, not relativity.
T: Local hidden variables | Pre-existing values that fix measurement outcomes in advance, with no faster-than-light influences.
T: CHSH inequality | A bound S ≤ 2 on a combination of four correlations E(a,b) for local models; quantum mechanics reaches 2√2.
T: Loopholes | Gaps in a Bell test, such as detection (low efficiency lets a biased sample mimic violation), locality and freedom of choice.
SUM: Bell violations rule out local hidden variables.
SUM: Quantum mechanics predicts S = 2√2 with a singlet state, above the local bound of 2.
SUM: In 2015, Delft, Vienna and NIST closed the main loopholes simultaneously.
EV: established | Bell violations rule out local hidden variables.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Griffiths D.J. and Schroeter D.F., Introduction to Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2018
SRC: Maudlin T., Philosophy of Physics: Quantum Theory, Princeton University Press | secondary | 2019
Q: What is the classical CHSH bound? | 2.
Q: What is Tsirelson's bound? | 2√2, the maximum quantum value of the CHSH expression.
M1#physics-u37-07-q1: The detection loophole arises when: | Detector efficiency is too low | Settings are chosen too slowly | Clocks drift | Photons are too bright | A biased subsample could fake violation.
M2#physics-u37-07-q2: In 2022 the Nobel Prize recognised: | Bell tests with entangled photons | The discovery of the qubit | Shor's factoring algorithm | The invention of quantum dots | Aspect, Clauser and Zeilinger.

## Quantum teleportation
S: Quantum teleportation transfers an unknown quantum state from one place to another using a shared entangled pair and two bits of classical communication. The original is destroyed, no matter moves, and nothing travels faster than light.
LV: Year 3 · Application
O: Describe the steps of the quantum teleportation protocol
O: Determine the correction Bob applies from Alice's two classical bits
O: Explain why teleportation does not break no-cloning or allow faster-than-light signalling
PRE: Entanglement
H: The protocol
- Alice holds an unknown qubit |ψ⟩ = α|0⟩ + β|1⟩ and half of a Bell pair; Bob holds the other half.
- Alice performs a Bell-basis measurement on her two qubits (CNOT then H, then measure both).
- She sends Bob the two classical bits (m_{1}, m_{2}).
- Bob applies X^{m_{2}} then Z^{m_{1}}; his qubit becomes |ψ⟩.
E: Bob's qubit = X^{m_{2}}Z^{m_{1}}|ψ⟩, so Z^{m_{1}}X^{m_{2}} restores |ψ⟩ :: teleportation correction
H: Why it doesn't break physics
- Before Bob gets the classical bits, his qubit is maximally mixed: no information has arrived.
- The original state is destroyed by Alice's measurement, consistent with no-cloning.
- One ebit plus two classical bits teleport one qubit.
H: Experiments and uses
P: Teleportation was demonstrated with photons in 1997 and has since spanned 143 km between Canary Islands and over 1200 km via the Micius satellite. Gate teleportation applies operations via prepared entangled states, important in fault-tolerant and measurement-based quantum computing. Teleportation and entanglement swapping are key in quantum repeaters and networks.
X: Alice gets m_{1} = 1, m_{2} = 0. What does Bob do?
> Apply Z (Z^{1}X^{0}) to recover |ψ⟩
X: How many classical bits are needed to teleport 5 qubits?
> 2 per qubit: 10 bits, plus 5 shared Bell pairs
K: Teleportation = entanglement + Bell measurement + 2 classical bits + correction.
!: Teleportation transfers quantum information, not matter or energy, and never faster than the classical message.
T: Bell-basis measurement | A joint measurement on two qubits (CNOT then H, then measure both) that Alice uses in teleportation.
T: Ebit | One unit of entanglement, as in a Bell pair; one ebit plus two classical bits teleport one qubit.
T: Gate teleportation | Applying operations via prepared entangled states, important in fault-tolerant computing.
SUM: Teleportation uses a shared entangled pair, a Bell measurement, two classical bits and a correction.
SUM: The original state is destroyed by Alice's measurement, consistent with no-cloning.
SUM: Teleportation transfers quantum information, not matter or energy, and never faster than the classical message.
EV: established | Teleportation uses a shared entangled pair, a Bell measurement, two classical bits and a correction.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Griffiths D.J. and Schroeter D.F., Introduction to Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2018
Q: What resources are needed to teleport one qubit? | One shared Bell pair and two classical bits.
Q: Why doesn't teleportation violate no-cloning? | Alice's original state is destroyed by her measurement.
M1#physics-u37-08-q1: Before receiving Alice's bits, Bob's qubit is: | Maximally mixed | Already |ψ⟩ | |0⟩ | Entangled with |ψ⟩ only | No information yet.
M2#physics-u37-08-q2: The longest teleportation demonstrations used: | A satellite | Copper wires | Ultrasound | Radio telescopes | Micius, over 1200 km.

## Quantum cryptography
S: Quantum cryptography uses the laws of physics, rather than the difficulty of maths problems, to secure communication. Measuring a quantum state disturbs it, so eavesdropping can be detected, and quantum computers also threaten today's public-key codes.
LV: Year 3 · Foundation
O: Explain why Shor's algorithm threatens RSA and elliptic-curve cryptography
O: Describe the quantum principles that make eavesdropping detectable
O: Distinguish post-quantum cryptography from quantum cryptography
PRE: Quantum measurement
H: The threat and the opportunity
- RSA and elliptic-curve cryptography rely on factoring and discrete logarithms, which Shor's algorithm solves efficiently.
- "Harvest now, decrypt later": data intercepted today could be decrypted by a future quantum computer.
- Two responses: **post-quantum cryptography** (new classical algorithms believed quantum-safe, standardised by NIST in 2024) and **quantum cryptography** (QKD and related protocols).
H: Quantum principles used
- **No-cloning**: an eavesdropper cannot copy unknown states.
- **Measurement disturbance**: measuring in the wrong basis randomises outcomes.
- **Entanglement monogamy**: maximal entanglement with Bob excludes Eve.
- Device-independent protocols use Bell violations to guarantee security even with untrusted devices.
H: Beyond key distribution
P: Quantum random number generators produce true randomness from quantum processes such as photon arrival times. Other proposals include quantum money, quantum digital signatures, secure multiparty computing and blind quantum computing (running a computation on a remote server that learns nothing about it). QKD secures keys, which are then used with classical one-time pads or AES.
X: Why can't Eve just copy each photon in BB84?
> No-cloning forbids copying unknown non-orthogonal states
> Any measurement disturbs them and introduces errors Alice and Bob detect
K: Quantum cryptography's security comes from physics: observation leaves traces.
!: Practical security depends on real devices; side channels such as detector blinding have broken commercial systems.
T: Post-quantum cryptography | New classical algorithms believed quantum-safe, standardised by NIST in 2024.
T: No-cloning | The principle that an eavesdropper cannot copy unknown quantum states.
T: Harvest now, decrypt later | Intercepting data today so a future quantum computer can decrypt it.
SUM: Quantum cryptography uses the laws of physics rather than hard maths problems to secure communication.
SUM: Measuring a quantum state disturbs it, so eavesdropping can be detected.
SUM: Practical security depends on real devices, and side channels such as detector blinding have broken commercial systems.
EV: established | Quantum cryptography uses the laws of physics rather than hard maths problems to secure communication.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Saleh B.E.A. and Teich M.C., Fundamentals of Photonics, 3rd edition, Wiley | secondary | 2019
Q: What is post-quantum cryptography? | Classical algorithms believed secure against quantum computers, such as lattice-based schemes.
Q: Which quantum algorithm threatens RSA? | Shor's algorithm.
M1#physics-u37-09-q1: Quantum cryptography relies on: | Measurement disturbance and no-cloning | The difficulty of factoring large primes | Faster computers than the eavesdropper's | Keeping the algorithm itself secret | Physics, not complexity.
M2#physics-u37-09-q2: "Harvest now, decrypt later" refers to: | Storing intercepted data for future quantum decryption | Growing and harvesting qubits from crystals | Rotating encryption keys at regular intervals | Replacing encryption with one-way hash functions | Long-term risk to secrets.

## Quantum key distribution
S: Quantum key distribution (QKD) lets two parties share a secret random key over an insecure channel, with any eavesdropping revealed by errors. BB84, the first protocol, uses single photons in two bases, and real networks now run in China, Europe and elsewhere.
LV: Year 3 · Application
O: Describe the steps of the BB84 protocol from sending photons to the final secret key
O: Calculate the quantum bit error rate and the error introduced by an intercept–resend attack
O: Explain how decoy states, trusted nodes and satellites address practical limits of QKD
PRE: Quantum cryptography
H: BB84
- Alice sends photons randomly polarised in one of two bases (rectilinear + or diagonal ×), encoding 0 or 1.
- Bob measures each in a randomly chosen basis.
- They publicly compare bases (not bits) and keep only matching cases: the sifted key, ~50% of photons.
- They compare a sample to estimate the quantum bit error rate (QBER).
- **Error correction** and **privacy amplification** produce the final secret key.
H: Detecting Eve
- An intercept–resend attack in a random basis introduces a 25% error rate on the sifted key.
- BB84 is secure if QBER < ~11%.
E: QBER = errors / sifted bits :: quantum bit error rate
E: r ≥ 1 − 2h(Q), h(Q) = −Q log_{2}Q − (1 − Q) log_{2}(1 − Q) :: BB84 secret key fraction
H: Practical QKD
P: Real systems use weak laser pulses with decoy states to defeat photon-number-splitting attacks. Fibre loss limits direct QKD to a few hundred kilometres; twin-field QKD reaches ~1000 km. Trusted nodes and satellites (Micius) extend reach. The E91 protocol uses entangled pairs and Bell tests. Continuous-variable QKD uses standard telecom components.
X: Eve intercepts every photon in a random basis. What QBER results?
> Half the time she picks the wrong basis, randomising the bit
> Bob then gets the wrong bit half of those times: 0.5 × 0.5 = 25%
X: A QBER of 3%: secret fraction from the BB84 bound?
> h(0.03) ≈ 0.194
> r ≥ 1 − 0.389 ≈ 0.61
K: QKD makes eavesdropping visible: unexpected errors mean the key is discarded or shortened.
!: QKD needs an authenticated classical channel; without authentication, a man-in-the-middle can impersonate either side.
T: Sifted key | The bits kept after Alice and Bob compare bases and discard mismatches, about 50% of photons.
T: QBER | Quantum bit error rate: errors divided by sifted bits; BB84 is secure if it is below about 11%.
T: Privacy amplification | A step after error correction that produces the final secret key.
SUM: QKD lets two parties share a secret key, with any eavesdropping revealed by errors.
SUM: An intercept–resend attack introduces a 25% error rate on the sifted key.
SUM: QKD needs an authenticated classical channel, or a man-in-the-middle can impersonate either side.
EV: established | QKD lets two parties share a secret key, with any eavesdropping revealed by errors.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Saleh B.E.A. and Teich M.C., Fundamentals of Photonics, 3rd edition, Wiley | secondary | 2019
Q: What fraction of BB84 photons survive sifting? | About half, where Alice's and Bob's bases match.
Q: What QBER does an intercept–resend attack cause? | 25%.
M1#physics-u37-10-q1: Privacy amplification: | Shortens the key to remove Eve's partial information | Increases the number of photons sent per pulse | Adds random noise to hide the key from Eve | Changes the measurement bases used by Bob | Hashing reduces leaked information.
M2#physics-u37-10-q2: Decoy states defend against: | Photon-number-splitting attacks | Loss of photons in the fibre | Failure of detector cooling | Thermal noise in detectors | Weak pulses sometimes contain several photons.

## Quantum algorithms
S: Quantum algorithms use superposition, interference and entanglement to solve certain problems faster than any known classical method. They fall into families: oracle-based algorithms, Fourier-based algorithms like Shor's, amplitude amplification like Grover's, and simulation and variational methods.
LV: Year 3 · Foundation
O: Explain how interference gives quantum algorithms their speed-ups
O: Outline the main families of quantum algorithms with an example of each
O: Compare exponential and quadratic speed-ups and their practical limits
PRE: Quantum circuits
H: How speed-ups arise
- Prepare a superposition, apply operations that encode the problem, then interfere amplitudes so wrong answers cancel and right ones reinforce.
- Measurement then returns the answer with high probability.
- It is not "trying all answers in parallel": only interference structures give advantage.
H: Main families
- **Oracle problems**: Deutsch–Jozsa, Bernstein–Vazirani, Simon (exponential separations in query complexity).
- **Quantum Fourier transform**: phase estimation, Shor's factoring, discrete logs (exponential speed-up).
- **Amplitude amplification**: Grover's search (quadratic speed-up), counting.
- **Hamiltonian simulation**: chemistry and materials, the most natural application.
- **Linear algebra**: HHL for linear systems (with caveats on input and output).
- **Variational**: VQE and QAOA for near-term noisy hardware.
H: Speed-up sizes
P: Exponential speed-ups (Shor, simulation) are the big prizes but apply to special structure. Quadratic speed-ups (Grover) are broad but may be eaten by error-correction overheads. Many proposed advantages have been "dequantised" by clever classical algorithms. Benchmarking honestly against the best classical methods is essential.
E: Grover: O(√N); Shor: O((log N)^{3}) vs best classical ~exp(c(log N)^{1/3}(log log N)^{2/3}) :: speed-up scaling
X: Search 10^{12} items. Compare classical and Grover queries.
> Classical average ~N/2 = 5 × 10^{11}
> Grover ~(π/4)√N ≈ 7.9 × 10^{5}
D: phys-u37-grover-speedup
K: Quantum algorithms win by engineering interference, and only for problems with the right structure.
!: Quantum computers are not universally faster; for most everyday tasks they offer no advantage.
T: Amplitude amplification | A technique, as in Grover's search, that grows the amplitude of the right answer, giving a quadratic speed-up.
T: Dequantised | Describes a proposed quantum advantage matched by a clever classical algorithm.
T: Variational | Algorithms such as VQE and QAOA designed for near-term noisy hardware.
SUM: Quantum algorithms interfere amplitudes so wrong answers cancel and right ones reinforce.
SUM: Exponential speed-ups such as Shor's apply to special structure, while quadratic speed-ups like Grover's are broad.
SUM: Quantum computers are not universally faster; for most everyday tasks they offer no advantage.
EV: established | Quantum algorithms interfere amplitudes so wrong answers cancel and right ones reinforce.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Sakurai J.J. and Napolitano J., Modern Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2020
Q: What is amplitude amplification? | Repeatedly boosting the amplitude of marked states, the technique behind Grover's algorithm.
Q: Which family of quantum algorithms gives exponential speed-ups for factoring? | Algorithms based on the quantum Fourier transform and phase estimation.
M1#physics-u37-11-q1: Grover's algorithm gives: | A quadratic speed-up | An exponential speed-up | No speed-up | A linear slow-down | O(√N) vs O(N).
M2#physics-u37-11-q2: VQE is designed for: | Near-term noisy hardware | Classical supercomputers only | Fault-tolerant machines only | Photography | Short circuits plus classical optimisation.

## Deutsch–Jozsa algorithm
S: The Deutsch–Jozsa algorithm decides with a single query whether a function is constant or balanced, where a deterministic classical algorithm may need exponentially many queries. It was the first clear example of quantum interference giving an algorithmic advantage.
LV: Year 3 · Application
O: State the Deutsch–Jozsa problem of deciding whether a function is constant or balanced
O: Describe the circuit and how phase kickback and Hadamard interference decide it in one query
O: Evaluate the advantage of the algorithm over randomised classical algorithms
PRE: Quantum algorithms
H: The problem
- f: {0,1}^{n} → {0,1} is promised to be either constant (all outputs equal) or balanced (half 0, half 1).
- Classically, deterministic certainty may need 2^{n−1} + 1 queries in the worst case.
- Quantum: one query.
H: The circuit
- Start with |0⟩^{⊗n}|1⟩.
- Apply H to every qubit: the input register is in an equal superposition; the target is |−⟩.
- Apply the oracle U_{f}: phase kickback gives (−1)^{f(x)} on each |x⟩.
- Apply H^{⊗n} to the input register and measure.
- All zeros ⇒ constant; anything else ⇒ balanced.
E: H^{⊗n}|x⟩ = (1/√2^{n}) Σ_{z}(−1)^{x·z}|z⟩ :: Hadamard transform
E: Amplitude of |0…0⟩ = (1/2^{n}) Σ_{x}(−1)^{f(x)} :: decision amplitude
H: Significance
P: For constant f, the sum is ±1 so the outcome is all zeros; for balanced f, the sum is 0 so all zeros never appears. The problem is artificial and randomised classical algorithms solve it with high probability in few queries, but it shows how phase kickback and Hadamard interference work. Deutsch's 1985 one-bit version came first; Bernstein–Vazirani and Simon's algorithms built on it, leading to Shor.
X: n = 1, f(x) = x (balanced). Trace the algorithm.
> |0⟩|1⟩ → |+⟩|−⟩
> Oracle: (|0⟩ − |1⟩)|−⟩/√2 = |−⟩|−⟩
> H on first: |1⟩|−⟩, measure 1 ⇒ balanced
K: Deutsch–Jozsa uses phase kickback and interference so a single query reveals a global property of f.
!: Its advantage over randomised classical algorithms is small; it is a teaching example rather than a practical speed-up.
T: Balanced | A function f: {0,1}^{n} → {0,1} giving 0 for half of its inputs and 1 for the other half.
T: Hadamard transform | Applying H to every qubit of the register, which creates an equal superposition and interferes the phases (−1)^{f(x)}.
SUM: Deutsch–Jozsa decides with a single query whether f is constant or balanced.
SUM: Measuring all zeros means f is constant; anything else means balanced.
SUM: Its advantage over randomised classical algorithms is small, so it is a teaching example.
EV: established | Deutsch–Jozsa decides with a single query whether f is constant or balanced.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Sakurai J.J. and Napolitano J., Modern Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2020
Q: What outcome indicates a constant function? | All zeros on the input register.
Q: Why is the target qubit prepared in |−⟩? | So the oracle produces a phase (−1)^{f(x)} by phase kickback.
M1#physics-u37-12-q1: The deterministic classical worst case for n input bits is: | 2^{n−1} + 1 queries | 1 query | n queries | 2^{n} + 1 queries | Need over half the inputs.
M2#physics-u37-12-q2: For balanced f, the amplitude of |0…0⟩ is: | 0 | 1 | 1/2 | −1 | Equal positive and negative terms cancel.

## Grover's algorithm
S: Grover's algorithm searches an unstructured list of N items for a marked one using about √N queries instead of N. It repeatedly reflects the state to grow the marked amplitude, a technique called amplitude amplification with many applications.
LV: Year 3 · Application
O: Describe the oracle and diffusion steps of Grover's algorithm
O: Calculate the optimal number of iterations and the success probability
O: Explain the geometry of Grover iterations as two reflections forming a rotation
PRE: Quantum algorithms
H: The algorithm
- Start in the uniform superposition |s⟩ = (1/√N) Σ|x⟩.
- **Oracle**: flips the sign of the marked state |w⟩.
- **Diffusion**: reflects about the mean amplitude, D = 2|s⟩⟨s| − I.
- Each Grover iteration rotates the state by angle 2θ towards |w⟩, where sin θ = 1/√N.
- After ~(π/4)√N iterations, measurement gives w with high probability.
E: k ≈ (π/4)√(N/M) :: optimal iterations for M marked items
E: P_{success} = sin^{2}((2k + 1)θ), sin θ = √(M/N) :: success probability
H: Geometry
- The state stays in the plane of |w⟩ and the uniform superposition of unmarked states.
- Oracle and diffusion are two reflections, whose product is a rotation.
- Too many iterations overshoot and the success probability falls again.
H: Limits and uses
P: The √N speed-up is provably optimal (BBBV theorem): no quantum algorithm searches unstructured data faster. Grover halves the effective key length of symmetric ciphers, so AES-256 stays secure. It speeds up constraint satisfaction, optimisation subroutines and collision finding, but error-correction overheads may cancel the benefit in practice for many sizes.
X: N = 4, one marked item. How many iterations?
> sin θ = 1/2 ⇒ θ = 30°
> One iteration: (2 × 1 + 1) × 30° = 90° ⇒ P = 1, found with certainty
D: phys-u37-grover-n4
X: N = 2^{20} ≈ 10^{6}. Iterations?
> (π/4) × 1024 ≈ 804
K: Grover rotates the state towards the answer with two reflections per step, needing ~√N steps.
!: Iterating past the optimum reduces success; you must know (or estimate) the number of marked items.
T: Diffusion | The step that reflects every amplitude about the mean amplitude, pairing with the oracle so that two reflections give a rotation.
T: Oracle | In Grover's algorithm, the step that flips the sign of the marked state w.
T: BBBV theorem | The result that the √N speed-up is optimal for unstructured search.
SUM: Grover's algorithm searches N items with about √N queries instead of N.
SUM: Each iteration rotates the state by 2θ towards the marked state, needing about (π/4)√N steps.
SUM: Iterating past the optimum reduces the success probability.
EV: established | Grover's algorithm searches N items with about √N queries instead of N.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Sakurai J.J. and Napolitano J., Modern Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2020
Q: What does the diffusion operator do? | It reflects every amplitude about the mean amplitude.
Q: How does Grover affect AES key security? | It halves the effective key length; AES-256 gives ~128-bit quantum security.
M1#physics-u37-13-q1: Grover's speed-up for search is: | Quadratic | Exponential | Cubic | None | √N vs N.
M2#physics-u37-13-q2: Doubling iterations past the optimum: | Lowers success probability | Guarantees success | Has no effect at all | Measures the state twice | The rotation overshoots.

## Shor's algorithm
S: Shor's algorithm factors large integers in polynomial time on a quantum computer, exponentially faster than the best known classical algorithms. It reduces factoring to finding the period of modular exponentiation, which the quantum Fourier transform does efficiently.
LV: Year 3 · Application
O: Explain how Shor's algorithm reduces factoring to period finding
O: Use the period r of a^{x} mod N to find factors of N
O: Describe the role of the quantum Fourier transform and the resources needed to factor RSA-2048
PRE: Quantum algorithms
H: From factoring to period finding
- Pick random a < N with gcd(a, N) = 1.
- Find the period r of f(x) = a^{x} mod N, the smallest r with a^{r} ≡ 1 (mod N).
- If r is even and a^{r/2} ≢ −1, then gcd(a^{r/2} ± 1, N) gives factors.
- Classical post-processing uses continued fractions.
E: a^{r} ≡ 1 (mod N) :: order (period)
E: p, q = gcd(a^{r/2} ± 1, N) :: factors
H: The quantum part
- Create a superposition over x; compute a^{x} mod N into a second register.
- Apply the quantum Fourier transform to the first register.
- Measurement gives a value near k × 2^{m}/r; continued fractions recover r.
- Modular exponentiation dominates the cost: ~O(n^{3}) gates for n-bit N.
H: Practical outlook
P: Factoring RSA-2048 is estimated to need ~1 million noisy physical qubits running for about a week (Gidney 2025), down from 20 million in 2019. Current devices are far from this. Shor also breaks elliptic-curve cryptography (discrete logarithms), motivating migration to post-quantum cryptography now.
X: Factor N = 15 with a = 7.
> Powers of 7 mod 15: 7, 4, 13, 1 ⇒ r = 4
> a^{r/2} = 49 ≡ 4 (mod 15)
> gcd(3, 15) = 3 and gcd(5, 15) = 5
K: Shor turns factoring into period finding, which the QFT solves exponentially faster than known classical methods.
!: Shor's algorithm needs large-scale fault-tolerant hardware; small demonstrations factoring 15 or 21 used shortcuts that assumed the answer.
T: Period | The smallest r with a^{r} ≡ 1 (mod N), also called the order.
T: Quantum Fourier transform | The transform applied to the first register, after which measurement gives a value near k × 2^{m}/r.
T: Continued fractions | Classical post-processing that recovers r from the measured value.
SUM: Shor's algorithm factors integers in polynomial time by finding the period of modular exponentiation.
SUM: If r is even and a^{r/2} ≢ −1, then gcd(a^{r/2} ± 1, N) gives factors.
SUM: Factoring RSA-2048 is estimated to need about 1 million noisy physical qubits, far beyond current devices.
EV: established | Shor's algorithm factors integers in polynomial time by finding the period of modular exponentiation.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Arfken G.B., Weber H.J. and Harris F.E., Mathematical Methods for Physicists, 7th edition, Academic Press | secondary | 2013
Q: What does Shor's algorithm find quantum-mechanically? | The period r of a^{x} mod N.
Q: Which cryptosystems does Shor break? | RSA and elliptic-curve cryptography (discrete logarithms).
M1#physics-u37-14-q1: For N = 21, a = 2, the period is: | 6 | 3 | 7 | 2 | 2^{6} = 64 ≡ 1 mod 21.
M2#physics-u37-14-q2: The quantum step in Shor uses the: | Quantum Fourier transform | Grover diffusion operator | Bell-state measurement | Quantum teleportation | QFT extracts the period.

## Quantum error correction
S: Quantum error correction protects fragile quantum information by spreading one logical qubit across many physical qubits. It detects errors through syndrome measurements without measuring the encoded data, overcoming the obstacles of no-cloning and continuous errors.
LV: Year 3 · Foundation
O: Explain why no-cloning, continuous errors and measurement make quantum error correction hard
O: Describe how the three-qubit bit-flip code uses syndrome measurements to locate an error
O: Interpret the [[n, k, d]] notation and the threshold behaviour of the surface code
PRE: Quantum measurement
H: The challenges
- No-cloning prevents simple copying.
- Errors are continuous (small rotations), not just bit flips.
- Measurement would destroy superpositions.
- Solution: measure only parities (stabilisers) that reveal which error happened, not the encoded state. Discretisation: any error collapses into Pauli X, Y, Z or none.
H: Simple codes
- **Three-qubit bit-flip code**: |0⟩ → |000⟩, |1⟩ → |111⟩; measure Z_{1}Z_{2} and Z_{2}Z_{3} to locate a flip.
- **Phase-flip code**: the same in the Hadamard basis.
- **Shor's 9-qubit code** corrects any single-qubit error.
- **Steane 7-qubit code**, a CSS code from the classical Hamming code.
E: [[n, k, d]] :: n physical qubits, k logical qubits, distance d corrects ⌊(d−1)/2⌋ errors
H: The surface code
P: The surface code places qubits on a 2D grid with only nearest-neighbour interactions. It tolerates physical error rates up to ~1%. Logical error rate falls exponentially with code distance d once below threshold. Google demonstrated this in 2024: increasing distance from 3 to 5 to 7 roughly halved the logical error each step. Newer qLDPC codes promise lower qubit overheads.
E: p_{L} ≈ A(p/p_{th})^{(d+1)/2} :: logical error scaling
X: In the 3-qubit bit-flip code, syndromes Z_{1}Z_{2} = −1, Z_{2}Z_{3} = +1. Which qubit flipped?
> Qubits 1 and 2 disagree; qubits 2 and 3 agree
> Qubit 1 flipped; apply X_{1}
X: p/p_{th} = 0.5. How much does going from d = 3 to d = 7 reduce p_{L}?
> Exponents 2 and 4: factor (0.5)^{2} = 0.25 lower, i.e. 4× better
K: QEC measures error syndromes, not data, and works only if physical errors are below threshold.
!: Adding more qubits makes things worse if physical errors are above threshold.
T: Syndrome | The result of measuring parities (stabilisers) that reveals which error happened without measuring the encoded state.
T: Logical qubit | One qubit of information spread across many physical qubits.
T: Surface code | A code with qubits on a 2D grid and nearest-neighbour interactions, tolerating physical error rates up to about 1%.
SUM: Quantum error correction measures error syndromes, not data.
SUM: Below threshold, the logical error rate falls exponentially with code distance d.
SUM: Adding more qubits makes things worse if physical errors are above threshold.
EV: established | Quantum error correction measures error syndromes, not data.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Sakurai J.J. and Napolitano J., Modern Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2020
Q: What is a stabiliser measurement? | Measuring a multi-qubit parity that reveals errors without disturbing the encoded information.
Q: What is the surface code threshold, roughly? | About 1% error per operation.
M1#physics-u37-15-q1: A distance-5 code can correct: | 2 errors | 5 errors | 1 error | 4 errors | ⌊(5−1)/2⌋.
M2#physics-u37-15-q2: Shor's 9-qubit code corrects: | Any single-qubit error | Only bit flips | Only phase flips | Any number of errors | It combines bit-flip and phase-flip codes.

## Quantum noise and decoherence
S: Decoherence is the loss of quantum behaviour as a qubit becomes entangled with its environment. Noise sets the main limit on today's quantum computers, and characterising it through T_{1}, T_{2}, gate fidelities and error models guides both hardware and algorithms.
LV: Year 3 · Application
O: Describe energy relaxation, dephasing and other types of qubit noise
O: Use the relation 1/T_{2} = 1/(2T_{1}) + 1/T_{φ} between coherence times
O: Outline how noise is measured and reduced with randomised benchmarking, dynamical decoupling and error mitigation
PRE: Decoherence
H: Types of noise
- **Energy relaxation (T_{1})**: |1⟩ decays to |0⟩ (amplitude damping).
- **Dephasing (T_{2}, T_{φ})**: phase information is lost; 1/T_{2} = 1/(2T_{1}) + 1/T_{φ}.
- **Depolarising noise**: random Pauli errors.
- **Coherent errors**: systematic over-rotations and crosstalk.
- **Leakage** out of the qubit subspace; **readout errors**; **correlated errors** from cosmic rays.
E: 1/T_{2} = 1/(2T_{1}) + 1/T_{φ} :: coherence times
E: P(|1⟩, t) = e^{−t/T_{1}} :: relaxation
H: Measuring noise
- T_{1}: excite, wait, measure. T_{2}*: Ramsey experiment. T_{2}: Hahn echo.
- **Randomised benchmarking**: average gate fidelity from random Clifford sequences.
- **Quantum process tomography** and gate set tomography for detailed error maps.
H: Fighting noise
P: Better materials, shielding, filtering and cryogenics extend coherence. Dynamical decoupling pulses refocus slow noise. Error mitigation (zero-noise extrapolation, probabilistic error cancellation) improves near-term results at the cost of extra shots. Ultimately, error correction is needed. Typical figures: superconducting qubits T_{1} ~ 100–300 μs, two-qubit fidelity ~99.5–99.9%; trapped ions T_{2} seconds and fidelities up to 99.9%+.
X: A qubit has T_{1} = 100 μs. Probability it is still excited after 20 μs?
> e^{−0.2} ≈ 0.82
D: phys-u37-t1-decay
X: Gate time 50 ns, T_{2} = 100 μs. Rough number of gates in the coherence time?
> 100 μs/50 ns = 2000
K: Decoherence is entanglement with the environment; T_{1} and T_{2} time-limit every computation.
!: T_{2} can never exceed 2T_{1}.
T: Energy relaxation | Decay of the excited state 1 to 0 with time constant T_{1}, also called amplitude damping.
T: Randomised benchmarking | Measuring average gate fidelity from random Clifford sequences.
T: Dynamical decoupling | Pulses that refocus slow noise to extend coherence.
SUM: Decoherence is entanglement with the environment, and T_{1} and T_{2} time-limit every computation.
SUM: T_{2} can never exceed 2T_{1}.
SUM: Error mitigation improves near-term results at the cost of extra shots, but ultimately error correction is needed.
EV: established | Decoherence is entanglement with the environment, and T_{1} and T_{2} time-limit every computation.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Sakurai J.J. and Napolitano J., Modern Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2020
Q: What does a Hahn echo do? | A π pulse halfway refocuses slow dephasing, measuring T_{2} rather than T_{2}*.
Q: What is randomised benchmarking? | Running random Clifford sequences of increasing length to extract average gate fidelity.
M1#physics-u37-16-q1: If T_{1} = 80 μs, T_{2} can be at most: | 160 μs | 80 μs | 40 μs | Infinite | T_{2} ≤ 2T_{1}.
M2#physics-u37-16-q2: Zero-noise extrapolation is a form of: | Error mitigation | Error correction | Cryptography | Teleportation | It extrapolates results to zero noise.

## Fault-tolerant quantum computing
S: Fault-tolerant quantum computing performs arbitrarily long computations reliably using error-corrected logical qubits, even though every physical component is imperfect. The threshold theorem says this is possible if physical error rates are below a constant threshold.
LV: Year 3 · Evaluation
O: State the threshold theorem for fault-tolerant quantum computing
O: Describe transversal gates, lattice surgery and magic state distillation
O: Estimate the physical qubit overhead of a surface-code logical qubit
PRE: Quantum error correction
H: The threshold theorem
- If each physical operation fails with probability p < p_{th}, concatenated or topological codes reduce logical errors as much as needed.
- Overhead grows only polylogarithmically with computation size.
- Fault-tolerant gadgets prevent single faults from spreading into uncorrectable errors.
H: Logical operations
- **Transversal gates**: apply gates qubit by qubit across code blocks; no single error spreads.
- No code has a universal transversal set (Eastin–Knill theorem).
- **Lattice surgery** in the surface code performs logical CNOTs by merging and splitting patches.
- **Magic state distillation**: makes high-fidelity T states from many noisy ones, then injects them; a major cost.
H: Resource estimates
P: Surface code at physical error 10^{-3} needs distance ~25 for useful algorithms: ~1000–2000 physical qubits per logical qubit including routing. Useful chemistry and factoring tasks need ~100–1000 logical qubits and billions of T gates. Fast, real-time decoding of syndromes (within microseconds) is essential. Demonstrations of logical qubits outperforming physical ones arrived in 2023–2024 with neutral atoms, ions and superconducting circuits.
E: n_{phys} ≈ 2d^{2} per surface-code logical qubit :: overhead estimate
X: Distance 25 surface code: physical qubits per logical qubit?
> 2 × 625 ≈ 1250
X: 1000 logical qubits at that overhead?
> ~1.25 million physical qubits, before magic-state factories
K: Fault tolerance turns imperfect hardware into reliable computers, at the cost of large qubit and time overheads.
!: Being below threshold is necessary but not sufficient; the overhead depends on how far below threshold you are.
T: Threshold theorem | If each physical operation fails with probability p < p_{th}, codes can reduce logical errors as much as needed.
T: Transversal gates | Gates applied qubit by qubit across code blocks so no single error spreads.
T: Magic state distillation | Making high-fidelity T states from many noisy ones, then injecting them; a major cost.
SUM: Fault tolerance turns imperfect hardware into reliable computers at the cost of large qubit and time overheads.
SUM: No code has a universal transversal set (Eastin–Knill theorem).
SUM: Being below threshold is necessary but not sufficient; the overhead depends on how far below threshold you are.
EV: established | Fault tolerance turns imperfect hardware into reliable computers at the cost of large qubit and time overheads.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Sakurai J.J. and Napolitano J., Modern Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2020
Q: What is magic state distillation? | Producing high-fidelity non-Clifford resource states from many noisy copies.
Q: What does the Eastin–Knill theorem state? | No quantum code can implement a universal gate set transversally.
M1#physics-u37-17-q1: Lattice surgery is used in: | Surface code logical operations | Splicing optical fibres together | Classical compiler optimisation | Patterning chips by photolithography | Merging and splitting code patches.
M2#physics-u37-17-q2: The threshold theorem requires physical errors: | Below a constant threshold | Exactly zero | Above 50% | To increase with time | Below p_{th}.

## Quantum complexity
S: Quantum complexity theory classifies problems by the resources a quantum computer needs to solve them. It defines classes like BQP and asks how they relate to classical classes like P, NP and BPP, setting realistic expectations for quantum speed-ups.
LV: Year 3 · Evaluation
O: Define the complexity classes P, BPP, NP, BQP and QMA
O: State the known inclusions between quantum and classical complexity classes
O: Evaluate claims of quantum advantage from sampling experiments
PRE: Quantum algorithms
H: Key classes
- **P**: solvable in polynomial time classically.
- **BPP**: polynomial time with randomness, bounded error.
- **NP**: solutions checkable in polynomial time.
- **BQP**: solvable by a quantum computer in polynomial time with error ≤ 1/3.
- **QMA**: quantum analogue of NP (verifiable with a quantum proof).
E: P ⊆ BPP ⊆ BQP ⊆ PSPACE :: known inclusions
H: What we know and don't
- Factoring is in BQP but not known to be NP-complete.
- No evidence that BQP contains NP-complete problems; quantum computers probably cannot solve them efficiently.
- Relative to oracles, BQP and NP are incomparable.
- Finding ground states of local Hamiltonians is QMA-complete in general.
H: Quantum advantage experiments
P: Sampling problems, random circuit sampling (Google 2019, 2024) and boson sampling (USTC), are believed hard classically under complexity assumptions, giving "quantum supremacy" demonstrations. Classical simulation methods (tensor networks) have challenged some claims. Verifiable advantage on useful problems remains a key goal.
X: Is factoring known to be NP-complete?
> No. It is in NP ∩ co-NP and in BQP, but not thought to be NP-complete
> That is why Shor's algorithm does not imply quantum computers solve all NP problems
K: BQP captures efficient quantum computation; it likely includes factoring but not NP-complete problems.
!: Quantum computers are not expected to solve NP-complete problems like travelling salesman efficiently.
T: BQP | Problems solvable by a quantum computer in polynomial time with error at most 1/3.
T: QMA | The quantum analogue of NP: problems verifiable with a quantum proof.
T: Random circuit sampling | A sampling problem believed hard classically, used in quantum supremacy demonstrations.
SUM: BQP captures efficient quantum computation and likely includes factoring but not NP-complete problems.
SUM: Factoring is in BQP but not known to be NP-complete.
SUM: Classical simulation methods such as tensor networks have challenged some quantum supremacy claims.
EV: established | Factoring is in BQP but not known to be NP-complete.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Sakurai J.J. and Napolitano J., Modern Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2020
Q: What is BQP? | Bounded-error quantum polynomial time: problems a quantum computer solves efficiently with high probability.
Q: What kind of problem did Google's 2019 advantage experiment solve? | Random circuit sampling.
M1#physics-u37-18-q1: The quantum analogue of NP is: | QMA | BQP | BPP | P | Quantum Merlin–Arthur.
M2#physics-u37-18-q2: Which inclusion is known? | BPP ⊆ BQP | BQP ⊆ P | NP ⊆ BQP | PSPACE ⊆ BQP | Quantum computers can simulate randomised ones.

## Quantum simulation
S: Quantum simulation uses controllable quantum systems to model other quantum systems, such as molecules, materials and field theories, that are exponentially hard for classical computers. It was Feynman's original motivation and is the most promising near-term application.
LV: Year 3 · Application
O: Explain why simulating quantum systems is exponentially hard for classical computers
O: Compare analog simulation, digital simulation, VQE and quantum phase estimation
O: Use the Trotter decomposition and the variational principle in quantum simulation
PRE: Quantum algorithms
H: Why it's hard classically
- A system of n spins needs 2^{n} amplitudes; electrons in molecules have similar scaling.
- Approximate methods (DFT, coupled cluster, tensor networks, quantum Monte Carlo) fail for strongly correlated systems and the fermion sign problem.
H: Approaches
- **Analog simulation**: engineer a device whose Hamiltonian mimics the target (cold atoms in lattices for Hubbard models, Rydberg arrays for magnetism, ion chains for spin models).
- **Digital simulation**: decompose time evolution into gates using Trotter–Suzuki formulas or qubitisation.
- **Variational quantum eigensolver (VQE)**: prepare a parametrised state, measure energy, optimise classically.
- **Quantum phase estimation**: exact energies with fault-tolerant hardware.
E: e^{−i(A+B)t} ≈ (e^{−iAt/n}e^{−iBt/n})^{n} :: Trotter decomposition
E: E(θ) = ⟨ψ(θ)|H|ψ(θ)⟩ ≥ E_{0} :: variational principle
H: Targets
P: FeMoco (nitrogenase's active site) for fertiliser chemistry, cytochrome P450 for drug metabolism, high-temperature superconductors, battery materials and lattice gauge theories. Analog simulators already reach regimes beyond exact classical simulation for some dynamics. Mapping fermions to qubits uses Jordan–Wigner or Bravyi–Kitaev transforms.
X: Why does Trotter error fall with more steps?
> Error per step ~(t/n)^{2}[A, B]; n steps give total error ~t^{2}[A,B]/n
> Doubling n halves the error (first-order Trotter)
K: Quantum simulators use quantum hardware to model quantum physics directly, avoiding exponential classical cost.
!: VQE energies are upper bounds; a poor ansatz gives a wrong answer that looks converged.
T: Analog simulation | Engineering a device whose Hamiltonian mimics the target system, such as cold atoms in lattices.
T: Trotter decomposition | Approximating e^{−i(A+B)t} by (e^{−iAt/n}e^{−iBt/n})^{n} to turn time evolution into gates.
T: Variational quantum eigensolver | Prepare a parametrised state, measure its energy and optimise classically.
SUM: Quantum simulators model quantum physics directly, avoiding exponential classical cost.
SUM: A system of n spins needs 2^{n} amplitudes, so classical methods fail for strongly correlated systems.
SUM: VQE energies are upper bounds, so a poor ansatz gives a wrong answer that looks converged.
EV: established | Quantum simulators model quantum physics directly, avoiding exponential classical cost.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Sakurai J.J. and Napolitano J., Modern Quantum Mechanics, 3rd edition, Cambridge University Press | secondary | 2020
Q: Who proposed quantum simulation in 1981–82? | Richard Feynman.
Q: What does the Jordan–Wigner transform do? | Maps fermionic operators to qubit (spin) operators.
M1#physics-u37-19-q1: Analog quantum simulation means: | Building a system whose Hamiltonian mimics the target | Using classical analog circuits to solve the equations | Gate-based Trotterisation of the target's dynamics | Measuring the target system only once, at the end | Direct engineering of interactions.
M2#physics-u37-19-q2: VQE finds: | Approximate ground-state energies | The prime factors of large integers | Marked items in unsorted databases | Certified random numbers | Variational energy minimisation.

## Quantum communication
S: Quantum communication sends quantum states between distant parties, enabling secure key distribution, teleportation and distributed quantum computing. Photons are the natural carriers, but loss and no-cloning mean quantum signals cannot simply be amplified.
LV: Year 3 · Application
O: Calculate channel transmission through optical fibre from its loss
O: Explain why quantum signals cannot be amplified and how this limits direct links
O: Describe superdense coding and the role of quantum repeaters and memories
PRE: Quantum teleportation
H: Channels
- **Optical fibre**: ~0.2 dB km^{-1}; after 500 km only 10^{-10} of photons survive.
- **Free space and satellites**: loss mainly from diffraction and atmosphere, scaling better over long distances.
- Encoding: polarisation (free space), time-bin or phase (fibre), frequency, orbital angular momentum.
E: η = 10^{−αL/10} :: channel transmission
E: R ≤ −log_{2}(1 − η) ≈ 1.44η :: PLOB bound on repeaterless key rate
H: The no-amplification problem
- Classical amplifiers copy signals; quantum states cannot be cloned.
- Rates over direct links fall exponentially with distance (the PLOB bound).
- Solutions: quantum repeaters (entanglement swapping plus memories), trusted nodes or satellites.
H: Resources and protocols
P: Superdense coding sends 2 classical bits with one qubit plus a shared Bell pair, the reverse of teleportation. Entanglement distribution supports QKD, clock synchronisation and long-baseline telescopes. Quantum memories (rare-earth crystals, atomic ensembles, NV centres) store photons' states. China's Beijing–Shanghai backbone and Micius satellite are leading demonstrations.
X: Fibre transmission over 200 km at 0.2 dB km^{-1}?
> Loss = 40 dB ⇒ η = 10^{-4}
> Repeaterless key rate ≤ ~1.44 × 10^{-4} bits per pulse
X: How many classical bits does superdense coding send with one qubit?
> Two, using a pre-shared Bell pair
K: Quantum communication is limited by loss and no-cloning; repeaters, memories and satellites extend its reach.
!: You cannot use optical amplifiers on quantum signals; they add noise that destroys quantum correlations.
T: PLOB bound | The limit on repeaterless key rate, R ≤ −log_{2}(1 − η), so rates fall exponentially with distance.
T: Superdense coding | Sending 2 classical bits with one qubit plus a shared Bell pair, the reverse of teleportation.
T: Quantum repeaters | Devices using entanglement swapping plus memories to extend quantum links.
SUM: Photons are the natural carriers, but loss and no-cloning mean quantum signals cannot simply be amplified.
SUM: In optical fibre at about 0.2 dB per km, only 10^{-10} of photons survive 500 km.
SUM: Repeaters, memories and satellites extend the reach of quantum communication.
EV: established | Photons are the natural carriers, but loss and no-cloning mean quantum signals cannot simply be amplified.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Saleh B.E.A. and Teich M.C., Fundamentals of Photonics, 3rd edition, Wiley | secondary | 2019
Q: What is superdense coding? | Sending two classical bits by transmitting one qubit of a shared entangled pair.
Q: Why are satellites useful for quantum communication? | Most of the path is vacuum, so loss grows more slowly than in fibre.
M1#physics-u37-20-q1: The PLOB bound limits: | Repeaterless quantum key rates | Classical fibre bandwidth | Single-photon energies | Satellite orbital speeds | Rate ∝ transmission.
M2#physics-u37-20-q2: Quantum repeaters work by: | Entanglement swapping and storage | Amplifying the photons on the way | Cloning qubits at each station | Increasing the laser power used | They extend entanglement link by link.

## Quantum networks
S: Quantum networks connect quantum processors and sensors by distributing entanglement between nodes. Like the early internet, they are being built in stages, from trusted-node QKD links towards a full quantum internet able to teleport qubits anywhere.
LV: Year 3 · Foundation
O: Describe the nodes, links, entanglement swapping and purification that build a quantum network
O: Outline the development stages from trusted-node QKD towards a quantum internet
O: Explain why fidelity falls along chains of entanglement swaps
PRE: Quantum communication
H: Building blocks
- **Nodes**: quantum memories and processors (trapped ions, atoms, NV centres, superconducting qubits with transducers).
- **Links**: photons in fibre or free space, often converted to telecom wavelengths.
- **Entanglement swapping**: a Bell measurement on two halves of separate pairs entangles the far ends.
- **Entanglement purification**: combine several noisy pairs into fewer, better ones.
H: Development stages
- Trusted repeater networks (QKD across nodes that must be secure).
- Prepare-and-measure networks.
- Entanglement distribution networks.
- Quantum memory networks.
- Fault-tolerant few-qubit and full quantum computing networks.
E: F_{swap} ≈ F_{1}F_{2} (rough) :: fidelity after swapping
H: Applications and progress
P: Distributed quantum computing links smaller processors into larger ones. Blind computing hides data and programs from remote servers. Networks of clocks and telescopes could exceed classical precision. Delft has demonstrated a three-node network with NV centres; metropolitan testbeds run in Boston, Chicago, the Netherlands, the UK and China. Standards work is defining protocols and a quantum network stack.
X: Two links each give fidelity 0.95. Estimated fidelity after one swap?
> ~0.95 × 0.95 ≈ 0.90
> Purification would be needed over many hops
K: Quantum networks distribute entanglement, using swapping and purification to build long-distance links from short ones.
!: Each swap multiplies errors; without purification and good memories, long chains lose fidelity rapidly.
T: Entanglement swapping | A Bell measurement on two halves of separate pairs that entangles the far ends.
T: Entanglement purification | Combining several noisy entangled pairs into fewer, better ones.
T: Blind computing | Running a computation on a remote server that hides data and programs from it.
SUM: Quantum networks distribute entanglement between nodes using swapping and purification.
SUM: Each swap multiplies errors, so long chains need purification and good memories.
SUM: Delft has demonstrated a three-node network with NV centres.
EV: established | Quantum networks distribute entanglement between nodes using swapping and purification.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Saleh B.E.A. and Teich M.C., Fundamentals of Photonics, 3rd edition, Wiley | secondary | 2019
Q: What does entanglement swapping achieve? | It entangles two distant qubits that never interacted, by a Bell measurement on their partners.
Q: What is entanglement purification? | Using several imperfect entangled pairs to distil fewer higher-fidelity pairs.
M1#physics-u37-21-q1: Quantum network nodes need: | Quantum memories | Classical amplifiers only | X-ray sources | Radio antennas | To store entanglement while links are built.
M2#physics-u37-21-q2: A trusted-node network requires: | Every intermediate node to be secure | No classical channels between users | Entangled photon sources only | Satellites to relay every key | Keys are relayed through nodes.

## Physical implementations of qubits
S: Many physical systems can act as qubits, each with distinct strengths in coherence, speed, connectivity and scalability. DiVincenzo's criteria list what any platform must achieve to build a useful quantum computer.
LV: Year 3 · Evaluation
O: State DiVincenzo's criteria for a useful quantum computer
O: Compare superconducting, trapped-ion, neutral-atom, photonic and spin qubit platforms
O: Evaluate why raw qubit count is a poor measure of progress
PRE: Quantum noise and decoherence
H: DiVincenzo criteria
- A scalable system of well-defined qubits.
- Ability to initialise qubits to a simple state.
- Coherence times much longer than gate times.
- A universal set of gates.
- Qubit-specific measurement.
- (For networks) conversion to and transmission of flying qubits.
H: Platforms compared
- **Superconducting circuits**: fast gates (~20–50 ns), lithographic fabrication, need ~10 mK; 100–1000+ qubits.
- **Trapped ions**: very high fidelities and all-to-all connectivity; slower gates (~μs–ms).
- **Neutral atoms**: hundreds to thousands of atoms in optical tweezers, reconfigurable, Rydberg gates.
- **Photonic**: room-temperature photons, natural for networks; probabilistic gates or measurement-based schemes.
- **Spin qubits** in silicon and germanium: tiny, CMOS-compatible, operate at ~1 K.
- **Topological qubits**: Majorana-based, aiming at intrinsic error protection; still being verified experimentally.
- **NV centres**: room-temperature sensing and network nodes.
E: Figure of merit ≈ T_{2}/t_{gate} :: operations per coherence time
H: Choosing a platform
P: No platform has yet won. Key metrics: two-qubit fidelity (now 99.5–99.9%+), qubit count, connectivity, measurement speed and fidelity, crosstalk, and manufacturability. Roadmaps target fault-tolerant machines around 2029–2035 from several companies.
X: A trapped-ion qubit has T_{2} = 1 s and gate time 100 μs; a superconducting qubit has T_{2} = 100 μs and gate time 50 ns. Compare figures of merit.
> Ions: 1/10^{-4} = 10^{4}
> Superconducting: 10^{-4}/5 × 10^{-8} = 2000
> Ions do more operations per coherence time; superconducting circuits run far faster in wall-clock time
K: Every qubit platform balances coherence, speed, connectivity and scalability; DiVincenzo's criteria define the goals.
!: Raw qubit count is a poor measure of progress; fidelity and connectivity matter just as much.
T: DiVincenzo criteria | The list of what any qubit platform must achieve, such as initialisation, long coherence, a universal gate set and qubit-specific measurement.
T: Figure of merit | T_{2}/t_{gate}, the number of operations per coherence time.
SUM: Every qubit platform balances coherence, speed, connectivity and scalability.
SUM: No platform has yet won, and key metrics include two-qubit fidelity, connectivity and manufacturability.
SUM: Raw qubit count is a poor measure of progress; fidelity and connectivity matter just as much.
EV: established | Every qubit platform balances coherence, speed, connectivity and scalability.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Foot C.J., Atomic Physics, Oxford University Press | secondary | 2005
Q: List two DiVincenzo criteria. | Any two of: scalable qubits, initialisation, long coherence, universal gates, qubit-specific measurement.
Q: Which platform operates at room temperature naturally? | Photonic qubits (and NV centres for sensing).
M1#physics-u37-22-q1: Spin qubits in silicon are attractive because they are: | Small and CMOS-compatible | Room-temperature | Made of photons | Topologically protected | Use semiconductor manufacturing.
M2#physics-u37-22-q2: Topological qubits aim to provide: | Intrinsic protection from local errors | Faster lasers for gate operations | Operation at room temperature only | Larger trapped ions as qubits | Information stored non-locally.

## Superconducting qubits
S: Superconducting qubits are tiny electrical circuits cooled near absolute zero that behave like artificial atoms. Built with chip-fabrication methods and controlled by microwaves, they power processors from Google, IBM and others.
LV: Year 3 · Application
O: Explain how a Josephson junction makes the transmon an anharmonic oscillator
O: Explain why transmons must operate at temperatures of about 10–20 mK
O: Describe how superconducting qubits are controlled and read out with microwaves
PRE: Physical implementations of qubits
PRE: Josephson effect
H: The transmon
- An LC circuit with a Josephson junction replacing the linear inductor gives a nonlinear (anharmonic) oscillator.
- The two lowest levels form the qubit; anharmonicity (~−200 to −300 MHz) lets us address them selectively.
- A large shunt capacitance makes the transmon insensitive to charge noise.
- Frequencies ~4–8 GHz, so temperatures must be ~10–20 mK (k_{B}T ≪ hf).
E: E_{J} = (Φ_{0}/2π) I_{c}, Φ_{0} = h/(2e) :: Josephson energy
E: f_{01} ≈ √(8E_{J}E_{C})/h − E_{C}/h :: transmon frequency
H: Control and readout
- Single-qubit gates: shaped microwave pulses (~20 ns), with DRAG to avoid leakage.
- Two-qubit gates: tunable couplers or cross-resonance (~30–200 ns).
- Readout: dispersive shift of a coupled resonator, measured with quantum-limited amplifiers.
H: Challenges
P: Coherence is limited by two-level-system defects in materials, quasiparticles, flux noise and radiation. Wiring, heat load and crosstalk make scaling hard; cryo-CMOS control and modular designs help. Alternatives such as fluxonium (longer coherence) and bosonic cat qubits (biased noise) aim to reduce error-correction overheads. Google's Willow (2024) demonstrated below-threshold surface-code memory.
X: Why must a 5 GHz qubit be colder than ~50 mK?
> hf/k_{B} = 6.63 × 10^{-34} × 5 × 10^{9}/1.38 × 10^{-23} ≈ 0.24 K
> At 20 mK, thermal excitation ~e^{−12} ≈ 6 × 10^{-6}, negligible
K: A transmon is an anharmonic LC oscillator made with a Josephson junction, controlled by microwaves at millikelvin temperatures.
!: Without anharmonicity, a pulse would drive all levels equally and the system would not act as a qubit.
T: Transmon | An LC circuit with a Josephson junction in place of the inductor and a large shunt capacitance, insensitive to charge noise.
T: Anharmonicity | Unequal level spacing (about −200 to −300 MHz) that lets the two lowest levels be addressed selectively.
T: Dispersive shift | The shift of a coupled resonator used to read out the qubit, measured with quantum-limited amplifiers.
SUM: A transmon is an anharmonic LC oscillator made with a Josephson junction, controlled by microwaves at millikelvin temperatures.
SUM: Without anharmonicity, a pulse would drive all levels equally and the system would not act as a qubit.
SUM: Coherence is limited by two-level-system defects, quasiparticles, flux noise and radiation.
EV: established | A transmon is an anharmonic LC oscillator made with a Josephson junction, controlled by microwaves at millikelvin temperatures.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: OpenStax, University Physics Volume 3, section 9.8 "Superconductivity" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/9-8-superconductivity
SRC: Kittel C., Introduction to Solid State Physics, 8th edition, Wiley | secondary | 2005
Q: What component provides the nonlinearity in a superconducting qubit? | A Josephson junction.
Q: How are superconducting qubits read out? | Dispersively, via a frequency shift in a coupled microwave resonator.
M1#physics-u37-23-q1: Typical transmon frequencies are: | 4–8 GHz | 4–8 THz | 4–8 kHz | 4–8 MHz | Microwave range.
M2#physics-u37-23-q2: The transmon reduces sensitivity to: | Charge noise | Magnetic fields completely | Temperature | Gravity | Large shunt capacitance flattens charge dispersion.

## Trapped-ion systems
S: Trapped-ion quantum computers store qubits in the internal states of individual ions held by electromagnetic fields in vacuum. Every ion of a species is identical, coherence is long and gates are the most accurate of any platform, though gates are slower.
LV: Year 3 · Application
O: Describe how Paul traps hold ions and how hyperfine and optical qubits are encoded
O: Explain how two-qubit gates use shared motion and how readout uses fluorescence
O: Estimate algorithm run times from trapped-ion gate times
PRE: Physical implementations of qubits
H: Trapping and qubits
- **Paul traps** use oscillating RF electric fields; Penning traps use magnetic plus static electric fields.
- Ions form linear chains or 2D crystals spaced by a few micrometres.
- **Hyperfine qubits** (e.g. ^{171}Yb^{+}, ^{43}Ca^{+}): GHz splittings, coherence of seconds to minutes.
- **Optical qubits** (e.g. ^{40}Ca^{+}): narrow transitions with ~1 s lifetimes.
H: Operations
- Laser cooling to the motional ground state.
- Single-qubit gates with lasers or microwaves; fidelities >99.99%.
- Two-qubit gates via shared motion (Mølmer–Sørensen gate), fidelities 99.9%+.
- All-to-all connectivity within a chain.
- State-dependent fluorescence for readout, >99.9% fidelity.
E: Ω_{trap} ~ MHz, gate times ~10–200 μs :: typical scales
H: Scaling
P: Long chains get crowded and slow, so architectures shuttle ions between zones in a quantum charge-coupled device (QCCD, Quantinuum), or link modules with photons (IonQ and academic groups). Microfabricated surface traps and integrated optics are key. Ion clocks also lead precision timekeeping.
X: A gate takes 100 μs and coherence is 10 s. How many sequential gates fit?
> 10/10^{-4} = 10^{5}
K: Trapped ions offer identical qubits, record fidelities and full connectivity, at the cost of slower gates and complex scaling.
!: Gate speed matters: an algorithm needing 10^{9} gates at 100 μs each would take over a day.
T: Paul trap | A trap that holds ions using oscillating RF electric fields.
T: Mølmer–Sørensen gate | A two-qubit gate between ions mediated by their shared motion.
T: QCCD | A quantum charge-coupled device that shuttles ions between zones.
SUM: Trapped ions offer identical qubits, record fidelities and full connectivity.
SUM: Gates are slower, so an algorithm needing 10^{9} gates at 100 μs each would take over a day.
SUM: Long chains get crowded, so architectures shuttle ions between zones or link modules with photons.
EV: established | Trapped ions offer identical qubits, record fidelities and full connectivity.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Foot C.J., Atomic Physics, Oxford University Press | secondary | 2005
Q: What mediates two-qubit gates in ion traps? | Shared collective motion (phonons) of the ion chain.
Q: How are trapped-ion qubits read out? | State-dependent fluorescence: one state scatters laser light, the other stays dark.
M1#physics-u37-24-q1: Paul traps confine ions using: | Oscillating RF electric fields | Static magnetic fields alone | Gravity | Optical tweezers only | A static field cannot trap a charge (Earnshaw).
M2#physics-u37-24-q2: QCCD architectures scale by: | Shuttling ions between zones | Adding more lasers to one long chain | Cooling to 1 K | Photons only | Ions are moved between processing regions.

## Neutral-atom quantum computing
S: Neutral-atom quantum computers hold individual atoms in arrays of tightly focused laser beams called optical tweezers. Exciting atoms to giant Rydberg states makes them interact strongly, enabling fast entangling gates in reconfigurable arrays of hundreds to thousands of qubits.
LV: Year 3 · Application
O: Describe how atoms are trapped and rearranged in optical tweezers
O: Explain how the Rydberg blockade gives a natural controlled-phase gate
O: Calculate the blockade radius from the van der Waals interaction
PRE: Physical implementations of qubits
PRE: Laser cooling
H: Trapping and arranging
- Atoms (rubidium, caesium, strontium, ytterbium) are laser-cooled and loaded randomly into tweezers.
- Imaging shows which sites are filled; moving tweezers rearranges atoms into defect-free arrays.
- Qubits are hyperfine or nuclear-spin states with long coherence.
H: Rydberg interactions
- A Rydberg atom (principal quantum number n ~ 50–100) is huge, with strong van der Waals interactions ∝ n^{11}/r^{6}.
- **Rydberg blockade**: within a blockade radius (~5–10 μm), only one atom can be excited, giving a natural controlled-phase gate.
- Two-qubit fidelities reached ~99.5% by 2023.
E: V(r) = C_{6}/r^{6} :: van der Waals interaction
E: R_{b} = (C_{6}/ħΩ)^{1/6} :: blockade radius
H: Strengths and progress
P: Arrays scale to thousands of sites, and atoms can be moved mid-circuit to connect any pair, giving flexible connectivity. Harvard/QuEra demonstrated 48 logical qubits in 2023. Analog modes simulate quantum magnets and phase transitions. Challenges: atom loss, slower cycle times, and continuous reloading for long computations.
X: If C_{6}/h = 500 GHz μm^{6} and Ω/2π = 2 MHz, find the blockade radius.
> R_{b} = (500 × 10^{9}/2 × 10^{6})^{1/6} μm = (2.5 × 10^{5})^{1/6} ≈ 7.9 μm
K: Neutral atoms combine scale and reconfigurability, using Rydberg blockade for entanglement.
!: Atoms can be lost from traps during operation; architectures must detect and replace them.
T: Optical tweezers | Tightly focused laser beams that each hold an individual atom.
T: Rydberg blockade | Within the blockade radius, only one atom can be excited to a Rydberg state.
T: Blockade radius | R_{b} = (C_{6}/ħΩ)^{1/6}, about 5–10 μm.
SUM: Neutral atoms combine scale and reconfigurability, using Rydberg blockade for entanglement.
SUM: Atoms can be moved mid-circuit to connect any pair, giving flexible connectivity.
SUM: Atoms can be lost from traps, so architectures must detect and replace them.
EV: established | Neutral atoms combine scale and reconfigurability, using Rydberg blockade for entanglement.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Foot C.J., Atomic Physics, Oxford University Press | secondary | 2005
Q: What is Rydberg blockade? | Strong interactions shift the doubly excited state, so only one atom within the blockade radius can be excited.
Q: How are defect-free atom arrays made? | Image the randomly loaded tweezers and move atoms with steerable tweezers to fill gaps.
M1#physics-u37-25-q1: Rydberg interactions scale with distance as: | 1/r^{6} | 1/r | 1/r^{2} | r^{6} | Van der Waals.
M2#physics-u37-25-q2: Neutral-atom connectivity is flexible because: | Atoms can be moved mid-circuit | They carry an electric charge | Photons link all pairs directly | They have no spin to disturb | Tweezers transport atoms.

## Photonic quantum computing
S: Photonic quantum computing encodes qubits in single photons or squeezed light, which travel at the speed of light, barely decohere and work at room temperature. The challenge is making photons interact, solved with measurement and clever circuit designs.
LV: Year 3 · Evaluation
O: Describe dual-rail and continuous-variable encodings of photonic qubits
O: Explain why photonic two-qubit gates are probabilistic and how measurement-based schemes address this
O: Evaluate the strengths and challenges of photonic quantum computing
PRE: Physical implementations of qubits
PRE: Single-photon sources
H: Encodings
- **Dual-rail**: one photon in one of two paths; polarisation or time-bin.
- **Continuous variables**: quadratures of squeezed light; GKP states for error correction.
- Linear optics (beam splitters, phase shifters) perform single-qubit gates easily.
H: Making gates
- Photons don't interact directly; two-qubit gates use measurement-induced nonlinearity (KLM scheme), which is probabilistic.
- **Fusion-based and measurement-based quantum computing**: build large entangled cluster states from small resource states and fusion measurements; computation proceeds by single-qubit measurements.
- Losses must be very low; every component and detector must be highly efficient.
H: Hardware and progress
P: Integrated silicon-nitride or silicon circuits route photons; superconducting nanowire detectors exceed 95% efficiency. Boson sampling experiments (Jiuzhang, Borealis) claimed advantage. PsiQuantum, Xanadu and Quandela pursue fault-tolerant designs with millions of components. Photonics naturally connects to quantum networks.
E: Success probability of linear-optics CZ (unheralded) ≈ 1/9 :: Ralph–Knill scheme
X: A circuit has 100 components each with 0.5% loss. What fraction of photons survives?
> 0.995^{100} ≈ e^{−0.5} ≈ 0.61
> Loss dominates photonic error budgets
K: Photons are excellent carriers of quantum information; the hard part is efficient interaction and very low loss.
!: Probabilistic gates need multiplexing or resource-state architectures; naively chaining them gives vanishing success.
T: Dual-rail | An encoding with one photon in one of two paths.
T: KLM scheme | Two-qubit photonic gates using measurement-induced nonlinearity, which is probabilistic.
T: Cluster states | Large entangled states built by fusion; computation proceeds by single-qubit measurements.
SUM: Photons barely decohere and work at room temperature, but they do not interact directly.
SUM: Losses must be very low, so every component and detector must be highly efficient.
SUM: Probabilistic gates need multiplexing or resource-state architectures, as naive chaining gives vanishing success.
EV: established | Photons barely decohere and work at room temperature, but they do not interact directly.
SRC: Nielsen M.A. and Chuang I.L., Quantum Computation and Quantum Information, 10th anniversary edition, Cambridge University Press | secondary | 2010
SRC: Saleh B.E.A. and Teich M.C., Fundamentals of Photonics, 3rd edition, Wiley | secondary | 2019
Q: Why are photonic qubits attractive? | Little decoherence, room-temperature operation and natural compatibility with networks.
Q: What is measurement-based quantum computing? | Computing by single-qubit measurements on a large pre-entangled cluster state.
M1#physics-u37-26-q1: Two-photon gates in linear optics are: | Probabilistic | Deterministic | Impossible | Thermal | Measurement-induced nonlinearity.
M2#physics-u37-26-q2: The dominant error in photonic quantum computing is: | Photon loss | Thermal relaxation | Magnetic noise | Charge noise | Every lost photon is an error.
`;
