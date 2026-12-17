// Unit 16: Electric Circuits. Format: kit/course/notes.js
export default `
## Electric current
S: Electric current is the rate of flow of charge. In metals it's carried by electrons drifting slowly through the lattice; in electrolytes and plasmas by ions too.
LV: Year 1 · Foundation
O: Define electric current as the rate of flow of charge
O: Calculate drift velocity using I = nAv_{d}q
O: Explain why a lamp lights instantly although electrons drift slowly
PRE: Electric charge
H: Definitions
E: I = dQ/dt (amperes, 1 A = 1 C s^{-1})
E: I = nAv_{d}q :: n = carrier density, v_{d} = drift velocity
E: J = I/A = nqv_{d} :: current density
- Conventional current flows from + to −; electrons move the opposite way.
H: Drift velocity
P: Electrons in copper (n ≈ 8.5 × 10^{28} m^{-3}) carrying 1 A through a 1 mm^{2} wire drift at only ~0.07 mm s^{-1}. Yet a lamp lights instantly because the electric field (the signal) travels at near the speed of light along the wire, setting all electrons moving almost at once.
X: How many electrons pass a point per second for 2 A?
> N = 2/1.6 × 10^{-19} = 1.25 × 10^{19} per second
!: Current isn't "used up" in a component; the same current enters and leaves. Energy is what's transferred.
T: Electric current | The rate of flow of charge, I = dQ/dt, measured in amperes.
T: Drift velocity | The slow average velocity of charge carriers along a conductor, ~0.07 mm s^{-1} for 1 A in a 1 mm^{2} copper wire.
T: Conventional current | Current taken to flow from + to −; electrons move the opposite way.
SUM: In metals current is carried by electrons drifting slowly through the lattice.
SUM: A lamp lights instantly because the electric field travels at near the speed of light.
SUM: Current isn't used up in a component; energy is what's transferred.
EV: established | Electric current is the rate of flow of charge
SRC: OpenStax, University Physics Volume 2, section 9.1 "Electrical Current" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/9-1-electrical-current
SRC: Griffiths D.J., Introduction to Electrodynamics, 4th edition, Cambridge University Press | secondary | 2017
Q: Define current. | The rate of flow of charge, I = dQ/dt.
Q: Why does a lamp light immediately when drift speeds are so slow? | The electric field propagates at near the speed of light, starting electrons moving everywhere at once.
M1#physics-u16-01-q1: 3 A for 2 minutes transfers: | 360 C | 6 C | 1.5 C | 180 C | Q = It.
M2#physics-u16-01-q2: Halving a wire's cross-section at the same current makes the drift speed: | Double | Half | Unchanged | Four times | v_{d} = I/(nAq).

## Resistance and resistivity
S: Resistance measures how much a component opposes current: the voltage needed per ampere. Resistivity is the material property behind it, independent of shape and size.
LV: Year 1 · Application
O: Distinguish resistance from resistivity
O: Calculate the resistance of a wire using R = ρL/A
O: Explain how resistance depends on temperature in metals and semiconductors
PRE: Electric current
H: Definitions
E: R = V/I (ohms)
E: R = ρL/A :: resistivity ρ (Ω m)
- Copper 1.7 × 10^{-8} Ω m; nichrome 1.1 × 10^{-6}; silicon ~10^{3}; glass ~10^{12}.
H: Temperature dependence
E: R = R_{0}(1 + αΔT) :: metals (α ≈ 0.004 K^{-1} for copper)
- Metals: resistance rises with T (more lattice vibrations scatter electrons).
- Semiconductors and NTC thermistors: resistance falls with T (more carriers freed).
- Superconductors: zero below T_{c}.
H: Microscopic picture
P: Electrons accelerate in the field, then scatter off vibrating ions and defects every ~10^{-14} s. Drude's model gives ρ = m/(ne^{2}τ). Impurities cause residual resistivity even at absolute zero (Matthiessen's rule).
X: Resistance of 10 m of copper wire, 0.5 mm diameter?
> A = π(0.25 × 10^{-3})^{2} = 1.96 × 10^{-7} m^{2}
> R = 1.7 × 10^{-8} × 10/1.96 × 10^{-7} = 0.87 Ω
!: Resistance depends on shape; resistivity doesn't. Stretching a wire to twice its length (same volume) quadruples its resistance.
T: Resistance | The voltage needed per ampere, R = V/I, measured in ohms.
T: Resistivity | The material property ρ behind resistance, independent of shape and size, with R = ρL/A.
T: Matthiessen's rule | Impurities add a residual resistivity that remains even at absolute zero.
SUM: In metals, resistance rises with temperature because lattice vibrations scatter electrons.
SUM: In semiconductors and NTC thermistors, resistance falls with temperature as more carriers are freed.
SUM: Stretching a wire to twice its length at the same volume quadruples its resistance.
EV: established | Resistivity is the material property behind resistance, independent of shape and size
SRC: OpenStax, University Physics Volume 2, section 9.3 "Resistivity and Resistance" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance
SRC: Griffiths D.J., Introduction to Electrodynamics, 4th edition, Cambridge University Press | secondary | 2017
Q: How does resistance depend on a wire's length and area? | R = ρL/A.
Q: Why does metal resistance rise with temperature? | Increased lattice vibrations scatter electrons more often.
M1#physics-u16-02-q1: Doubling a wire's diameter changes its resistance by: | ×1/4 | ×1/2 | ×2 | ×4 | A ∝ d^{2}.
M2#physics-u16-02-q2: A wire stretched to twice its length (constant volume) has resistance: | 4R | 2R | R/2 | R | L doubles, A halves.

## Ohm's law
S: Ohm's law states that the current through a conductor is proportional to the voltage across it, at constant temperature. It holds for metals and resistors, but many components (diodes, lamps) are non-ohmic.
LV: Year 1 · Foundation
O: State Ohm's law and its microscopic form
O: Sketch I–V characteristics of an ohmic resistor, a filament lamp, a diode and a thermistor
O: Distinguish defining resistance by V = IR from Ohm's law
PRE: Resistance and resistivity
H: The law
E: V = IR, with R constant
E: J = σE :: microscopic form
H: I–V characteristics
- **Ohmic resistor**: straight line through the origin.
- **Filament lamp**: curve flattening at higher V (gets hotter, R rises).
- **Diode**: tiny current in reverse; conducts above ~0.6 V (silicon) forward.
- **Thermistor (NTC)**: curve bending upward (warms, R falls).
- **LDR**: R falls with light intensity.
H: Measuring R
P: Measure V across and I through the component at several values, plot V against I; the gradient (for an ohmic conductor) is R. For low resistances, four-wire (Kelvin) measurement removes lead resistance.
X: A resistor has 4.5 V across it and 0.30 A through it. R? What current at 9.0 V?
> R = 15 Ω
> I = 9.0/15 = 0.60 A
D: phys-u16-ohm-iv
!: V = IR defines resistance for any component at a point; Ohm's law is the claim that R stays constant.
P: **Investigate with the lab.** Set up a single resistor and change the voltage, recording the current each time. Check that V/I stays constant.
IX: circuits
T: Ohm's law | The current through a conductor is proportional to the voltage across it, at constant temperature.
T: Non-ohmic | A component such as a diode or lamp whose resistance doesn't stay constant.
T: Four-wire | Kelvin measurement that removes lead resistance for low resistances.
SUM: Ohm's law holds for metals and resistors, but many components are non-ohmic.
SUM: For an ohmic conductor the gradient of V against I is the resistance.
SUM: V = IR defines resistance at a point; Ohm's law is the claim that R stays constant.
EV: established | The current through a conductor is proportional to the voltage across it, at constant temperature
SRC: OpenStax, University Physics Volume 2, section 9.4 "Ohm's Law" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
Q: State Ohm's law. | For a conductor at constant temperature, current is proportional to potential difference.
Q: Why is a filament lamp non-ohmic? | Its temperature, and so resistance, increases with current.
M1#physics-u16-03-q1: Which component is ohmic? | A metal resistor at constant temperature | A silicon diode in forward bias | A filament lamp as it warms up | A light-emitting diode (LED) | Linear I–V.
M2#physics-u16-03-q2: The microscopic form of Ohm's law is: | J = σE | V = IR only | P = IV | Q = CV | Current density ∝ field.
M2#physics-u16-03-q3: A 12 Ω resistor has 6 V across it. What current flows? | 0.5 A | 2 A | 72 A | 18 A | I = V/R = 6/12 = 0.5 A.

## Conductivity
S: Conductivity σ is the reciprocal of resistivity: how readily a material carries current. It spans more orders of magnitude than almost any other physical property, from superconductors to the best insulators.
LV: Year 1 · Application
O: Define conductivity and mobility
O: Calculate electron mobility from conductivity and carrier density
O: Explain how doping changes the conductivity of semiconductors
PRE: Resistance and resistivity
H: Definitions
E: σ = 1/ρ (S m^{-1})
E: σ = nqμ :: carrier density × charge × mobility
E: μ = v_{d}/E = qτ/m :: mobility
H: Range
- Silver 6.3 × 10^{7} S m^{-1}; copper 6.0 × 10^{7}; seawater ~5; pure water 5.5 × 10^{-6}; glass ~10^{-12}; PTFE ~10^{-23}.
- Over 30 orders of magnitude.
H: Semiconductors
P: In semiconductors both electrons and holes conduct: σ = e(nμ_{n} + pμ_{p}). Doping with one impurity atom per million can raise conductivity a million times. Mobility in silicon: electrons ~1400 cm^{2} V^{-1} s^{-1}; in graphene, up to ~10^{5} or more.
X: Electron mobility in copper (n = 8.5 × 10^{28} m^{-3})?
> μ = σ/(ne) = 6 × 10^{7}/(8.5 × 10^{28} × 1.6 × 10^{-19}) = 4.4 × 10^{-3} m^{2} V^{-1} s^{-1}
!: High conductivity doesn't always mean high mobility: metals have huge carrier densities but modest mobilities.
T: Conductivity | σ = 1/ρ, how readily a material carries current, in S m^{-1}.
T: Mobility | μ = v_{d}/E = qτ/m, the drift velocity per unit field.
SUM: Conductivity spans over 30 orders of magnitude.
SUM: In semiconductors both electrons and holes conduct: σ = e(nμ_{n} + pμ_{p}).
SUM: Metals have huge carrier densities but modest mobilities.
EV: established | Conductivity is the reciprocal of resistivity
SRC: OpenStax, University Physics Volume 2, section 9.2 "Model of Conduction in Metals" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/9-2-model-of-conduction-in-metals
SRC: Ashcroft N.W. and Mermin N.D., Solid State Physics, Holt, Rinehart and Winston | secondary | 1976
Q: How is conductivity related to carrier density and mobility? | σ = nqμ.
Q: What is mobility? | Drift speed per unit electric field.
M1#physics-u16-04-q1: The SI unit of conductivity is: | S m^{-1} | Ω m | Ω m^{-1} | S m | Siemens per metre.
M2#physics-u16-04-q2: Seawater conducts electricity mainly through: | Dissolved ions | Free electrons | Holes | Protons only | Electrolyte.

## Series and parallel circuits
S: Components in series share the same current; in parallel they share the same voltage. These two arrangements, and their rules for combining resistances, underlie every circuit.
LV: Year 1 · Foundation
O: Calculate total resistance of series and parallel combinations
O: Use a potential divider with a sensor such as an LDR or thermistor
O: Explain why household wiring is parallel
PRE: Ohm's law
H: Series
E: R = R_{1} + R_{2} + …
- Same I; voltages add; V divides in proportion to R (potential divider).
- One break stops all current.
H: Parallel
E: 1/R = 1/R_{1} + 1/R_{2} + … ; two resistors: R = R_{1}R_{2}/(R_{1} + R_{2})
- Same V; currents add; I divides inversely with R.
- Total resistance is less than the smallest branch.
- Household wiring is parallel: each appliance gets full voltage and switches independently.
H: Potential divider
E: V_{out} = V_{in}R_{2}/(R_{1} + R_{2})
- With a sensor (LDR, thermistor) as one resistor, V_{out} responds to light or temperature.
- Loading: connecting a load in parallel with R_{2} lowers V_{out}.
X: 6 Ω and 3 Ω in parallel, in series with 4 Ω, across 12 V. Total current?
> Parallel: 2 Ω; total 6 Ω
> I = 2 A; parallel pair gets 4 V: 0.67 A through 6 Ω, 1.33 A through 3 Ω
!: Adding resistors in parallel decreases total resistance and increases total current drawn.
P: **Investigate with the lab.** Wire the same three resistors in series, then in parallel. Which arrangement draws more current from the battery?
IX: circuits
T: Series | Components sharing the same current; resistances add and voltages add.
T: Parallel | Components sharing the same voltage; currents add and reciprocals of resistance add.
T: Potential divider | Series resistors giving V_{out} = V_{in}R_{2}/(R_{1} + R_{2}).
SUM: In parallel the total resistance is less than the smallest branch.
SUM: Connecting a load in parallel with R_{2} lowers a potential divider's output.
SUM: Adding resistors in parallel decreases total resistance and increases total current drawn.
EV: established | Components in series share the same current; in parallel they share the same voltage
SRC: OpenStax, University Physics Volume 2, section 10.2 "Resistors in Series and Parallel" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
Q: How do resistors combine in parallel? | Reciprocals add: 1/R = Σ1/R_{i}.
Q: Why are house circuits wired in parallel? | Each appliance gets the full voltage and can be switched independently.
M1#physics-u16-05-q1: Two 10 Ω resistors in parallel: | 5 Ω | 20 Ω | 10 Ω | 100 Ω | Halved.
M2#physics-u16-05-q2: A potential divider of 2 kΩ and 8 kΩ across 10 V. V across 8 kΩ: | 8 V | 2 V | 5 V | 10 V | Proportional to R.
M2#physics-u16-05-q3: Three equal resistors are connected first in series, then in parallel. Which draws more current? | Parallel | Series | They draw the same current | It depends on the battery | Parallel resistance is lower than any single resistor, so more current flows.

## Kirchhoff's laws
S: Kirchhoff's laws express conservation of charge and energy in circuits. With them you can analyse any network of resistors and sources, however complicated.
LV: Year 1 · Application
O: State Kirchhoff's junction and loop laws and the conservation laws behind them
O: Apply Kirchhoff's laws to find currents in a network
O: Outline mesh and nodal analysis
PRE: Series and parallel circuits
H: The laws
- **Junction (current) law**: ΣI_{in} = ΣI_{out} at any node (charge conservation).
- **Loop (voltage) law**: ΣEMFs = ΣIR around any closed loop (energy conservation; ΣΔV = 0).
H: Method
- Label currents with assumed directions in each branch.
- Write junction equations (nodes − 1 independent ones).
- Write loop equations for independent loops.
- Solve simultaneously; negative answers mean the current flows the other way.
H: Systematic methods
- **Mesh analysis**: loop currents; one equation per mesh.
- **Nodal analysis**: unknown node voltages; one equation per node (used by circuit simulators like SPICE).
X: A 6 V cell and a 2 V cell are connected in a single loop so that they oppose each other, with 4 Ω of total resistance. Find the current.
> Net EMF = 6 − 2 = 4 V
> I = 4/4 = 1 A, driven by the 6 V cell
D: phys-kirchhoff-loop
!: Watch signs: going through a resistor along the current is a drop (−IR); through a cell from − to + is a rise (+ε).
P: **Investigate with the lab.** In a mixed network, read the currents into and out of each junction and the voltages round each loop. Check both of Kirchhoff's laws.
IX: circuits
T: Junction | A node where currents meet; ΣI_{in} = ΣI_{out} there, from charge conservation.
T: Loop | A closed path around which ΣEMFs = ΣIR, from energy conservation.
T: Nodal analysis | Solving for unknown node voltages with one equation per node, as SPICE does.
SUM: Kirchhoff's laws express conservation of charge and energy in circuits.
SUM: A negative answer means the current flows the other way.
SUM: Going through a resistor along the current is a drop; through a cell from − to + is a rise.
EV: established | Kirchhoff's laws express conservation of charge and energy in circuits
SRC: OpenStax, University Physics Volume 2, section 10.3 "Kirchhoff's Rules" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
Q: What does Kirchhoff's junction law express? | Conservation of charge.
Q: What does Kirchhoff's loop law express? | Conservation of energy: the sum of EMFs equals the sum of potential drops around a loop.
M1#physics-u16-06-q1: Currents of 3 A and 2 A enter a junction; 4 A leaves on one wire. The other wire carries: | 1 A out | 1 A in | 9 A | 5 A | Charge conservation.
M2#physics-u16-06-q2: Kirchhoff's loop law fails when: | Changing magnetic flux threads the loop | Resistors are connected in parallel | The current in the loop is very large | Never; it holds in every circuit | Induced EMF makes the line integral non-zero.
M2#physics-u16-06-q3: What does Kirchhoff's first law express? | Conservation of charge at a junction | Conservation of energy round a loop | Ohm's law for each resistor | The power in a circuit | The current into a junction equals the current out of it.

## Electromotive force
S: Electromotive force (EMF) is the energy a source gives each coulomb of charge passing through it. Despite the name it's not a force: it's measured in volts, like potential difference, but describes energy supplied rather than used.
LV: Year 1 · Foundation
O: Define EMF and distinguish it from potential difference
O: Calculate charge and energy supplied by a battery
O: Describe sources of EMF and typical values
PRE: Voltage and potential difference
H: Definitions
E: ε = W/Q :: energy converted to electrical per unit charge
- Sources: chemical (batteries), electromagnetic induction (generators), photovoltaic (solar cells), thermoelectric, piezoelectric.
- p.d. is energy transferred from electrical to other forms per coulomb.
H: Typical EMFs
- Alkaline cell 1.5 V; lithium-ion 3.6–3.7 V; lead–acid cell 2.0 V; silicon solar cell ~0.6 V open circuit.
H: Batteries
P: A battery's EMF comes from the difference in chemical potential of its electrodes' reactions: ε = −ΔG/(nF). Capacity (A h) tells how much charge it can deliver; energy = capacity × voltage. A phone battery of 4000 mA h at 3.8 V stores ~15 W h (55 kJ).
X: A 12 V battery delivers 0.5 A for 1 hour. Charge and energy supplied?
> Q = 0.5 × 3600 = 1800 C
> W = 12 × 1800 = 21.6 kJ
!: EMF is measured across a source when no current flows; with current, terminal p.d. is lower because of internal resistance.
P: **Investigate with the lab.** Change the load resistance and watch the terminal voltage change while the emf stays fixed.
IX: circuits
T: Electromotive force | The energy a source gives each coulomb of charge passing through it, ε = W/Q, measured in volts.
T: Capacity | The charge a battery can deliver, in A h; energy = capacity × voltage.
SUM: Despite the name, EMF is not a force.
SUM: EMF describes energy supplied, while p.d. is energy transferred from electrical to other forms per coulomb.
SUM: With current flowing, terminal p.d. is lower than EMF because of internal resistance.
EV: established | Electromotive force is the energy a source gives each coulomb of charge passing through it
SRC: OpenStax, University Physics Volume 2, section 10.1 "Electromotive Force" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/10-1-electromotive-force
SRC: Griffiths D.J., Introduction to Electrodynamics, 4th edition, Cambridge University Press | secondary | 2017
Q: Define EMF. | The energy converted into electrical energy per unit charge by a source.
Q: How is a cell's EMF related to its chemistry? | ε = −ΔG/(nF), from the free energy change of the cell reaction.
M1#physics-u16-07-q1: EMF is measured in: | Volts | Newtons | Amperes | Joules | J C^{-1}.
M2#physics-u16-07-q2: A 3000 mA h battery at 3.7 V stores about: | 40 kJ | 11 J | 3 kJ | 400 kJ | 3 A × 3600 s × 3.7 V.
M2#physics-u16-07-q3: What is the emf of a cell? | The energy it supplies per coulomb of charge | The voltage across the external resistor | The current it can deliver | Its internal resistance | Emf is energy transferred to each unit of charge by the source.

## Internal resistance
S: Every real source has internal resistance, so its terminal voltage drops when it supplies current. This "lost volts" sets how much current and power a battery can deliver.
LV: Year 1 · Application
O: Use V = ε − Ir to find terminal voltage and current
O: Determine ε and r from a graph of V against I
O: Explain maximum power transfer and its 50% efficiency
PRE: Electromotive force
H: The model
E: ε = I(R + r) ⇒ V = ε − Ir
- r: internal resistance; Ir: lost volts.
- Short circuit current: ε/r (dangerous for low-r sources like car batteries).
H: Measuring ε and r
P: Vary an external resistance, record V and I, plot V against I. The graph is a straight line with intercept ε and gradient −r.
H: Maximum power transfer
E: P_{load} = ε^{2}R/(R + r)^{2}, maximum when R = r
- At maximum power, efficiency is only 50%.
- Used in audio and radio (impedance matching); not in power grids, which aim for high efficiency.
X: A cell (ε = 1.5 V, r = 0.5 Ω) drives a 2.5 Ω lamp. Current and terminal voltage?
> I = 1.5/3.0 = 0.5 A
> V = 1.5 − 0.25 = 1.25 V
D: phys-u16-terminal-voltage
!: A battery's internal resistance rises as it ages and as it gets cold, which is why old batteries fail under load though they read the full voltage unloaded.
P: **Investigate with the lab.** Increase the internal resistance and see the terminal voltage drop as the current rises. Then find the load that takes the most power: it matches r.
IX: circuits
T: Internal resistance | The resistance r of a real source, which makes its terminal voltage drop when it supplies current.
T: Lost volts | Ir, the voltage dropped inside the source.
T: Maximum power transfer | Load power is greatest when R = r, at only 50% efficiency.
SUM: A graph of V against I has intercept ε and gradient −r.
SUM: Impedance matching is used in audio and radio, not in power grids.
SUM: A battery's internal resistance rises as it ages and gets cold.
EV: established | Every real source has internal resistance, so its terminal voltage drops when it supplies current
SRC: OpenStax, College Physics 2e, section 21.2 "Electromotive Force: Terminal Voltage" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/21-2-electromotive-force-terminal-voltage
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
Q: Why does terminal voltage fall when more current is drawn? | More voltage is dropped across the internal resistance.
Q: When is maximum power delivered to a load? | When the load resistance equals the source's internal resistance.
M1#physics-u16-08-q1: A V–I graph for a cell has intercept 9 V and gradient −2 Ω. The internal resistance is: | 2 Ω | 9 Ω | 4.5 Ω | 18 Ω | Gradient = −r.
M2#physics-u16-08-q2: At maximum power transfer, efficiency is: | 50% | 100% | 25% | 0% | Half the power heats the source.
M2#physics-u16-08-q3: A cell has emf 6 V and internal resistance 1 Ω. What load resistance takes the most power? | 1 Ω | 6 Ω | 0 Ω | As large as possible | Maximum power transfer happens when the load equals the internal resistance.

## Electrical power and energy
S: Electrical power is the rate at which energy is transferred by a current. It's what you pay for (in kilowatt-hours) and what heats wires, lights lamps and turns motors.
LV: Year 1 · Application
O: Calculate electrical power using P = IV = I^{2}R = V^{2}/R
O: Calculate energy use and cost in kilowatt-hours
O: Explain why transmission lines use high voltage
PRE: Ohm's law
H: Formulas
E: P = IV = I^{2}R = V^{2}/R
E: E = Pt = IVt
E: 1 kWh = 3.6 MJ
- I^{2}R: power losses in wires; why transmission lines use high voltage.
H: Transmission
P: Power P = IV; for fixed P, raising V lowers I and the wire losses I^{2}R fall as 1/V^{2}. National grids transmit at 275–400 kV (UK), up to 1100 kV (China, HVDC). Transformers step the voltage back down for homes.
H: Fuses and ratings
- Fuse rating just above normal current; protects wiring from overheating.
- Appliance ratings: kettle ~3 kW (13 A at 230 V); LED bulb ~8 W; phone charger ~20 W.
X: A 3 kW heater runs 4 h a day for 30 days at 30p per kWh. Cost?
> Energy = 3 × 4 × 30 = 360 kWh
> Cost = £108
!: P = V^{2}/R shows that for fixed voltage, lower resistance means more power: a 2 kW heater has a smaller resistance than a 1 kW one.
P: **Investigate with the lab.** Change the load and watch the power in it rise and fall. Calculate P = IV for two settings and compare with the lab.
IX: circuits
T: Electrical power | The rate at which energy is transferred by a current, P = IV.
T: Kilowatt-hour | 1 kWh = 3.6 MJ, the unit electricity is paid for in.
T: Fuse | A device rated just above normal current that protects wiring from overheating.
SUM: For fixed power, raising V lowers I so wire losses I^{2}R fall as 1/V^{2}.
SUM: Transformers step the voltage back down for homes.
SUM: For fixed voltage, lower resistance means more power.
EV: established | Electrical power is the rate at which energy is transferred by a current
SRC: OpenStax, University Physics Volume 2, section 9.5 "Electrical Energy and Power" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power
SRC: OpenStax, College Physics 2e, section 20.4 "Electric Power and Energy" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy
Q: Give three formulas for electrical power. | P = IV = I^{2}R = V^{2}/R.
Q: Why is electricity transmitted at high voltage? | Lower current for the same power reduces I^{2}R losses.
M1#physics-u16-09-q1: A 60 W lamp at 230 V draws: | 0.26 A | 3.8 A | 13.8 A | 0.026 A | I = P/V.
M2#physics-u16-09-q2: Doubling transmission voltage (same power) changes line losses by: | ×1/4 | ×1/2 | ×2 | ×4 | ∝ 1/V^{2}.
M2#physics-u16-09-q3: A device draws 2 A at 12 V. What is its power? | 24 W | 6 W | 14 W | 0.17 W | P = IV = 2 × 12 = 24 W.

## Resistor networks
S: Complex resistor networks can often be simplified by combining series and parallel parts, using symmetry, or converting between star and delta shapes. When they can't, Kirchhoff's laws always work.
LV: Year 1 · Application
O: Use series, parallel and symmetry to simplify resistor networks
O: Use the Wheatstone bridge balance condition
O: Calculate the resistance of an infinite ladder
PRE: Kirchhoff's laws
H: Techniques
- Combine series and parallel step by step.
- **Symmetry**: points at equal potential can be joined (or a resistor between them removed) without changing currents.
- **Star–delta (Y–Δ) transforms**: convert three resistors in a triangle to three in a star and back.
- **Wheatstone bridge**: balanced when R_{1}/R_{2} = R_{3}/R_{4}; no current flows through the galvanometer.
H: Wheatstone bridge in practice
P: Balancing a bridge measures an unknown resistance precisely, independent of the supply voltage. Strain gauges, thermistors and RTDs are read with bridges, where small resistance changes give small, measurable imbalance voltages.
H: Infinite networks
P: For an infinite ladder, adding one more section doesn't change the resistance: R = r + (rR)/(r + R) gives R = r(1 + √5)/2 for equal resistors, the golden ratio.
X: A cube of twelve 1 Ω resistors. Resistance between opposite corners?
> By symmetry, currents split 3 ways, then 6 ways, then 3 ways
> R = 1/3 + 1/6 + 1/3 = 5/6 Ω
!: Don't combine resistors as "parallel" unless both ends of each are joined to the same two nodes.
P: **Investigate with the lab.** Make the two parallel branches share the current equally, then build a mixed network and calculate its total resistance before checking.
IX: circuits
T: Wheatstone bridge | A network balanced when R_{1}/R_{2} = R_{3}/R_{4}, with no current through the galvanometer.
T: Star–delta | Transforms converting three resistors in a triangle to three in a star and back.
SUM: Points at equal potential can be joined without changing currents.
SUM: Balancing a bridge measures an unknown resistance independent of the supply voltage.
SUM: Only combine resistors as parallel if both ends of each join the same two nodes.
EV: established | When resistor networks can't be simplified, Kirchhoff's laws always work
SRC: OpenStax, University Physics Volume 2, section 10.2 "Resistors in Series and Parallel" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
Q: When is a Wheatstone bridge balanced? | When R_{1}/R_{2} = R_{3}/R_{4}, so no current flows through the detector.
Q: How does symmetry simplify networks? | Points at equal potential can be connected or separated without changing any currents.
M1#physics-u16-10-q1: In a balanced bridge, the current through the galvanometer is: | Zero | Maximum | Equal to the supply current | Negative | Equal potentials.
M2#physics-u16-10-q2: Three 3 Ω resistors in delta are equivalent to a star of: | Three 1 Ω | Three 3 Ω | Three 9 Ω | One 1 Ω | R_{Y} = R_{Δ}/3 for equal resistors.
M2#physics-u16-10-q3: What is the total resistance of 6 Ω and 3 Ω in parallel? | 2 Ω | 9 Ω | 4.5 Ω | 18 Ω | 1/R = 1/6 + 1/3 = 1/2, so R = 2 Ω.

## Capacitor charging and discharging
S: When a capacitor charges or discharges through a resistor, the current doesn't change instantly: voltage and charge follow exponential curves with time constant RC. This sets the timing of countless circuits.
LV: Year 1 · Application
O: Use exponential equations for charging and discharging through a resistor
O: Calculate the time constant and half-life of an RC circuit
O: Determine RC from the gradient of ln V against t
PRE: Capacitance
PRE: Series and parallel circuits
H: Discharging
E: Q = Q_{0}e^{−t/RC}; V = V_{0}e^{−t/RC}; I = I_{0}e^{−t/RC}
E: τ = RC :: time to fall to 1/e ≈ 37%
E: t_{1/2} = RC ln 2 ≈ 0.69RC
H: Charging
E: V = ε(1 − e^{−t/RC}); I = (ε/R)e^{−t/RC}
- After 1τ: 63% charged; after 5τ: > 99%.
H: Measuring RC
P: Record V against time during discharge; plot ln V against t. The gradient is −1/RC. Or find the half-life and divide by ln 2.
X: A 470 μF capacitor discharges through 10 kΩ from 9 V. Voltage after 10 s?
> τ = 4.7 s
> V = 9e^{−10/4.7} = 1.07 V
D: phys-u16-rc-discharge
!: The current during charging is largest at the start, not the end, and it falls to zero as the capacitor fills.
P: **Investigate with the lab.** Charge the capacitor and stop the clock at one time constant (63%). Then discharge it and find the half-life: τ ln 2.
IX: transients
T: Time constant | τ = RC, the time for discharge to fall to 1/e ≈ 37%.
T: Half-life | t_{1/2} = RC ln 2 ≈ 0.69RC.
SUM: Voltage and charge follow exponential curves with time constant RC.
SUM: After 1τ a capacitor is 63% charged and after 5τ over 99%.
SUM: Charging current is largest at the start and falls to zero.
EV: established | Voltage and charge follow exponential curves with time constant RC
SRC: OpenStax, University Physics Volume 2, section 10.5 "RC Circuits" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits
SRC: OpenStax, College Physics 2e, section 21.6 "DC Circuits Containing Resistors and Capacitors" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/21-6-dc-circuits-containing-resistors-and-capacitors
Q: What is the time constant of an RC circuit? | τ = RC: the time to fall to 1/e (37%) of the initial value when discharging.
Q: How long does a capacitor take to charge nearly fully? | About 5RC.
M1#physics-u16-11-q1: After one time constant of charging, V reaches: | 63% of ε | 37% of ε | 50% of ε | 100% of ε | 1 − 1/e.
M2#physics-u16-11-q2: The half-life of a discharge with RC = 10 s is: | 6.9 s | 10 s | 5 s | 14.4 s | RC ln 2.
M2#physics-u16-11-q3: After one time constant, a charging capacitor reaches what fraction of its final voltage? | About 63% | 50% | About 37% | 100% | V = V₀(1 − e^{−t/RC}); at t = RC this is 1 − 1/e ≈ 0.63.

## RC circuits
S: RC circuits combine resistors and capacitors to shape signals: they set delays, smooth ripple, block DC, and filter frequencies. Their behaviour in time (exponentials) and frequency (filters) are two views of one system.
LV: Year 1 · Application
O: Describe the response of an RC circuit to a step and a square wave
O: Calculate the cut-off frequency of an RC filter
O: Compare RC low-pass and high-pass filters
PRE: Capacitor charging and discharging
H: Time domain
E: RC dV/dt + V = V_{in}
- Step input: exponential approach with τ = RC.
- Square wave input: output rounded (low-pass) or spiky (high-pass) depending on which component is the output.
H: Frequency domain
E: X_{C} = 1/(ωC)
E: f_{c} = 1/(2πRC)
- Low-pass (output across C): passes below f_{c}; −20 dB per decade above.
- High-pass (output across R): passes above f_{c}.
- At f_{c}: gain 1/√2 (−3 dB), phase shift 45°.
H: Uses
- Smoothing capacitors after rectifiers.
- Coupling capacitors pass AC signals between amplifier stages.
- Timers (555 chip), debouncing switches, camera flashes.
- Integrator and differentiator circuits (with op-amps).
X: Design an RC low-pass filter with f_{c} = 1 kHz using C = 100 nF.
> R = 1/(2πf_{c}C) = 1/(2π × 1000 × 10^{-7}) = 1.6 kΩ
D: phys-u16-rc-lowpass
!: A high-pass RC filter blocks DC completely; an RC low-pass passes it.
P: **Investigate with the lab.** Double R and see the charging take twice as long. Then double C instead and compare.
IX: transients
T: Coupling capacitors | Capacitors that pass AC signals between amplifier stages while blocking DC.
T: Low-pass | An RC filter with output across C that passes below f_{c}.
T: High-pass | An RC filter with output across R that passes above f_{c} and blocks DC.
SUM: Time-domain exponentials and frequency-domain filters are two views of one system.
SUM: Above f_{c} a low-pass filter falls at −20 dB per decade.
SUM: RC circuits smooth ripple, couple signals between stages and set timing.
EV: established | RC circuits combine resistors and capacitors to shape signals
SRC: OpenStax, University Physics Volume 2, section 10.5 "RC Circuits" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
Q: What is the cut-off frequency of an RC filter? | f_{c} = 1/(2πRC).
Q: What's the capacitive reactance? | X_{C} = 1/(ωC).
M1#physics-u16-12-q1: A capacitor's reactance at high frequency is: | Small | Large | Zero at DC | Independent of frequency | X_{C} ∝ 1/f.
M2#physics-u16-12-q2: Output across the capacitor in an RC circuit makes: | A low-pass filter | A high-pass filter | A band-stop | An amplifier | Capacitor shorts high frequencies.
M2#physics-u16-12-q3: An RC circuit has R = 10 kΩ and C = 100 μF. What is its time constant? | 1 s | 0.1 s | 10 s | 1000 s | τ = RC = 10,000 × 0.0001 = 1 s.

## RL circuits
S: An inductor opposes changes in current by generating a back EMF. In an RL circuit, current rises and falls exponentially with time constant L/R, and switching off can produce dangerous voltage spikes.
LV: Year 1 · Application
O: Use the exponential rise and fall of current in an RL circuit
O: Calculate the time constant L/R and the energy stored in an inductor
O: Explain switching spikes and how flyback diodes prevent them
PRE: RC circuits
H: Inductance
E: ε = −L dI/dt
E: L = μ_{0}N^{2}A/l :: solenoid
E: U = ½LI^{2} :: energy stored in the magnetic field
H: Transients
E: I = (ε/R)(1 − e^{−Rt/L}) :: switch on
E: I = I_{0}e^{−Rt/L} :: switch off through R
E: τ = L/R
H: Switching spikes
P: Interrupting current in an inductor suddenly makes dI/dt huge, so the back EMF can reach kilovolts: it sparks across switch contacts and can destroy transistors. Flyback diodes across relay coils give the current a path to decay safely. Car ignition coils exploit the effect deliberately to make sparks.
H: Frequency response
E: X_{L} = ωL
- Inductors pass DC and block high frequencies: chokes in power supplies, RL filters.
X: L = 0.5 H, R = 10 Ω, ε = 12 V. Time constant and final current? Current after 0.05 s?
> τ = 0.05 s; I_{max} = 1.2 A
> I = 1.2(1 − e^{−1}) = 0.76 A
D: phys-u16-rl-growth
!: Inductors resist changes in current, not current itself; a steady DC current flows through an ideal inductor with no voltage across it.
P: **Investigate with the lab.** Switch to the inductor and watch the current rise to E/R while the inductor's voltage dies away.
IX: transients
T: Back EMF | ε = −L dI/dt, generated by an inductor opposing changes in current.
T: Chokes | Inductors in power supplies that pass DC and block high frequencies, since X_{L} = ωL.
T: Flyback diode | A diode across a relay coil that gives the current a path when switched off.
SUM: In an RL circuit current rises and falls exponentially with time constant L/R.
SUM: Interrupting inductor current makes dI/dt huge, so back EMF can reach kilovolts.
SUM: Inductors resist changes in current, not current itself.
EV: established | In an RL circuit, current rises and falls exponentially with time constant L/R
SRC: OpenStax, University Physics Volume 2, section 14.4 "RL Circuits" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/14-4-rl-circuits
SRC: OpenStax, College Physics 2e, section 23.10 "RL Circuits" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/23-10-rl-circuits
Q: What is the time constant of an RL circuit? | τ = L/R.
Q: Why are flyback diodes placed across relay coils? | To give the coil's current a safe path when switched off, preventing a large voltage spike.
M1#physics-u16-13-q1: The energy stored in a 2 H inductor carrying 3 A is: | 9 J | 6 J | 18 J | 3 J | ½LI^{2}.
M2#physics-u16-13-q2: An inductor's reactance: | Increases with frequency | Decreases with frequency | Is constant | Is zero at high f | X_{L} = ωL.
M2#physics-u16-13-q3: When an RL circuit is switched on, how does the current change? | It rises gradually towards E/R | It jumps instantly to E/R | It rises without limit | It stays at zero | The inductor's back emf opposes the change, so the current grows exponentially towards E/R.

## RLC circuits
S: An RLC circuit combines resistance, inductance and capacitance. Energy sloshes between the capacitor's electric field and the inductor's magnetic field, so the circuit oscillates like a mass on a spring, damped by the resistance.
LV: Year 1 · Application
O: Relate the RLC circuit equation to a damped mass on a spring
O: Calculate the natural frequency and critical resistance
O: Distinguish underdamped, critically damped and overdamped circuits
PRE: RL circuits
PRE: Damped oscillations
H: The equation
E: L d^{2}q/dt^{2} + R dq/dt + q/C = ε(t)
E: ω_{0} = 1/√(LC) :: natural frequency
- Analogy: L ↔ mass, R ↔ friction, 1/C ↔ spring constant, q ↔ displacement.
H: Damping
E: R_{crit} = 2√(L/C)
- R < R_{crit}: underdamped oscillation at ω_{d} = √(ω_{0}^{2} − (R/2L)^{2}).
- R = R_{crit}: critically damped.
- R > R_{crit}: overdamped.
E: Q = (1/R)√(L/C) :: quality factor (series)
H: Uses
- Radio tuning, oscillators, filters, induction heating, wireless charging (resonant coupling), MRI coils.
X: L = 10 mH, C = 1 μF. Natural frequency?
> ω_{0} = 1/√(10^{-8}) = 10^{4} rad s^{-1}
> f_{0} = 1.59 kHz
!: With no resistance an LC circuit would oscillate forever; in reality R and radiation damp it.
T: Natural frequency | ω_{0} = 1/√(LC).
T: Critically damped | The case R = R_{crit} = 2√(L/C), between underdamped oscillation and overdamped decay.
T: Quality factor | Q = (1/R)√(L/C) for a series circuit.
SUM: Energy sloshes between the capacitor's electric field and the inductor's magnetic field.
SUM: L acts like mass, R like friction and 1/C like a spring constant.
SUM: With no resistance an LC circuit would oscillate forever.
EV: established | Energy sloshes between the capacitor's electric field and the inductor's magnetic field, so the circuit oscillates
SRC: OpenStax, University Physics Volume 2, section 14.6 "RLC Series Circuits" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/14-6-rlc-series-circuits
SRC: OpenStax, University Physics Volume 2, section 14.5 "Oscillations in an LC Circuit" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/14-5-oscillations-in-an-lc-circuit
Q: What is the natural frequency of an LC circuit? | ω_{0} = 1/√(LC).
Q: What mechanical system is the RLC circuit analogous to? | A damped mass–spring oscillator.
M1#physics-u16-14-q1: Increasing R in a series RLC circuit makes Q: | Smaller | Larger | Unchanged | Infinite | Q ∝ 1/R.
M2#physics-u16-14-q2: In an LC oscillation, when the capacitor is fully charged the current is: | Zero | Maximum | Half maximum | Reversed | Energy all in E field.

## Transient responses
S: A transient is a circuit's temporary response when something changes suddenly, like a switch closing. It dies away, leaving the steady state. Understanding transients prevents spikes, ringing and damage.
LV: Year 1 · Application
O: Outline the general approach to transients using steady-state values and continuity
O: Calculate first-order transient currents after a switch closes
O: Describe practical transients such as inrush current and ringing
PRE: RLC circuits
H: General approach
- Before the change: find steady-state values (capacitors open, inductors short for DC).
- Continuity: capacitor voltages and inductor currents can't jump instantly.
- After the change: solve the differential equation; total response = transient (decaying) + steady state.
E: x(t) = x_{∞} + (x_{0} − x_{∞})e^{−t/τ} :: first-order circuits
H: Second-order transients
- RLC circuits can ring at ω_{d} after a step, decaying as e^{−Rt/2L}.
- Overshoot and settling time matter in control and digital signals.
H: Practical examples
- Inrush current when switching on transformers, motors or capacitor banks.
- Ringing on fast digital lines (parasitic L and C); fixed with termination resistors.
- Snubber circuits damp switching transients in power electronics.
X: A switch connects 10 V to an uncharged 1 μF capacitor through 1 kΩ. Current just after closing? After a long time?
> Just after: V_{C} = 0, so I = 10/1000 = 10 mA
> Long after: I = 0, V_{C} = 10 V
D: phys-u16-rc-step
!: Capacitor voltage and inductor current are continuous; capacitor current and inductor voltage can jump.
P: **Investigate with the lab.** Compare the RC charging curve and the RL current curve: both approach their final values exponentially with a time constant.
IX: transients
T: Transient | A circuit's temporary response to a sudden change, which dies away leaving the steady state.
T: Snubber circuits | Circuits that damp switching transients in power electronics.
T: Ringing | Oscillation after a step, as on fast digital lines with parasitic L and C.
SUM: For DC steady state, capacitors act as open circuits and inductors as shorts.
SUM: Total response is transient plus steady state: x(t) = x_{∞} + (x_{0} − x_{∞})e^{−t/τ}.
SUM: Capacitor voltage and inductor current are continuous; capacitor current and inductor voltage can jump.
EV: established | A transient is a circuit's temporary response when something changes suddenly
SRC: OpenStax, University Physics Volume 2, section 10.5 "RC Circuits" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits
SRC: OpenStax, University Physics Volume 2, section 14.4 "RL Circuits" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/14-4-rl-circuits
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
Q: Which quantities can't change instantaneously in circuits? | Capacitor voltage and inductor current.
Q: What makes up the full response after a change? | The decaying transient plus the steady-state response.
M1#physics-u16-15-q1: At DC steady state, a capacitor behaves like: | An open circuit | A short circuit | A resistor | An inductor | No current flows.
M2#physics-u16-15-q2: At DC steady state, an ideal inductor behaves like: | A short circuit | An open circuit | A capacitor | A battery | No voltage across it.
M2#physics-u16-15-q3: What do RC charging and RL current growth have in common? | Both approach their final value exponentially | Both change at a constant rate | Both oscillate before settling | Both reach their final value instantly | Both are first-order transients with a single time constant.

## Alternating current
S: Alternating current (AC) reverses direction periodically, usually sinusoidally. It's used for mains power because transformers can easily change its voltage for efficient transmission.
LV: Year 1 · Foundation
O: Describe a sinusoidal alternating current
O: Calculate the peak voltage and period of mains
O: Explain why AC won the war of the currents and why three-phase power is used
PRE: Electric current
H: Description
E: V = V_{0} sin(ωt); I = I_{0} sin(ωt + φ)
- UK/Europe: 230 V rms, 50 Hz; North America: 120 V, 60 Hz.
- Peak V_{0} = √2 × 230 = 325 V; peak-to-peak 650 V.
H: Why AC won
P: In the "war of the currents" (1880s–90s), Westinghouse and Tesla's AC beat Edison's DC because transformers could step AC up for low-loss transmission and down for safe use. Today high-voltage DC (HVDC) is used for very long lines and undersea cables, using power electronics for conversion.
H: Three-phase power
- Three sinusoids 120° apart; constant total power, efficient motors, less conductor material.
- Line voltage = √3 × phase voltage (400 V and 230 V in the UK).
X: Mains peak and period?
> V_{0} = 230√2 = 325 V
> T = 1/50 = 20 ms
D: phys-u16-mains-waveform
!: An oscilloscope shows peak values; meters show rms values. The "230 V" of mains is rms.
T: Alternating current | Current that reverses direction periodically, usually sinusoidally.
T: Three-phase power | Three sinusoids 120° apart, giving constant total power.
SUM: AC is used for mains because transformers can easily change its voltage.
SUM: UK mains is 230 V rms at 50 Hz, with a peak of 325 V.
SUM: Oscilloscopes show peak values while meters show rms values.
EV: established | Alternating current reverses direction periodically, usually sinusoidally
SRC: OpenStax, University Physics Volume 2, section 15.1 "AC Sources" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/15-1-ac-sources
SRC: OpenStax, College Physics 2e, section 20.5 "Alternating Current versus Direct Current" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/20-5-alternating-current-versus-direct-current
Q: Why is AC used for power distribution? | Transformers can efficiently step its voltage up and down.
Q: What is three-phase power? | Three AC supplies 120° apart, giving constant total power and efficient motors.
M1#physics-u16-16-q1: UK mains frequency is: | 50 Hz | 60 Hz | 230 Hz | 100 Hz | Standard.
M2#physics-u16-16-q2: The peak voltage of 230 V rms mains is about: | 325 V | 230 V | 163 V | 460 V | ×√2.

## Root-mean-square values
S: The root-mean-square (rms) value of an alternating quantity is the steady DC value that would deliver the same average power to a resistor. It's how AC voltages and currents are normally quoted.
LV: Year 1 · Application
O: Define the rms value of an alternating quantity
O: Calculate rms and peak current and average power for a sinusoidal supply
O: Explain power factor and its correction
PRE: Alternating current
H: Definitions
E: V_{rms} = √(⟨V^{2}⟩)
E: V_{rms} = V_{0}/√2 :: sinusoid
E: P_{avg} = V_{rms}I_{rms} cos φ :: power factor cos φ
H: Other waveforms
- Square wave (±V_{0}): V_{rms} = V_{0}.
- Triangle or sawtooth: V_{0}/√3.
- Half-wave rectified sine: V_{0}/2.
- "True rms" meters handle non-sinusoidal waveforms; cheaper meters assume a sine.
H: Power factor
P: When current and voltage aren't in phase (inductive loads like motors), part of the current does no useful work but still heats wires. Power factor correction (adding capacitors) brings them back into phase, reducing current for the same real power.
X: A 230 V rms supply feeds a 46 Ω heater. I_{rms}, peak current, average power?
> I_{rms} = 5 A; I_{0} = 7.07 A
> P = 230 × 5 = 1150 W
D: phys-u16-heater-power
!: Average voltage of a sine over a cycle is zero; rms is the meaningful measure for power.
T: Root-mean-square | The steady DC value that would deliver the same average power to a resistor, V_{rms} = √(⟨V^{2}⟩).
T: Power factor | cos φ in P_{avg} = V_{rms}I_{rms} cos φ.
SUM: For a sinusoid V_{rms} = V_{0}/√2.
SUM: Different waveforms have different rms values, such as V_{0} for a square wave.
SUM: The average voltage of a sine is zero, so rms is the meaningful measure for power.
EV: established | The rms value is the steady DC value that would deliver the same average power to a resistor
SRC: OpenStax, University Physics Volume 2, section 15.4 "Power in an AC Circuit" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/15-4-power-in-an-ac-circuit
SRC: OpenStax, College Physics 2e, section 20.5 "Alternating Current versus Direct Current" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/20-5-alternating-current-versus-direct-current
Q: Define the rms value of an AC voltage. | The square root of the mean of the squared voltage; the DC equivalent for heating.
Q: What is the power factor? | cos φ, the fraction of apparent power that's real power.
M1#physics-u16-17-q1: A sine wave with peak 10 V has rms: | 7.07 V | 10 V | 5 V | 14.1 V | /√2.
M2#physics-u16-17-q2: The rms of a square wave of amplitude 5 V is: | 5 V | 3.5 V | 2.5 V | 7.1 V | V^{2} constant.

## Impedance and reactance
S: Impedance generalises resistance to AC: it includes the resistance and the reactances of capacitors and inductors, which depend on frequency and shift the phase between voltage and current.
LV: Year 1 · Application
O: State the reactances of inductors and capacitors and their phase shifts
O: Calculate the impedance, current and phase of a series circuit
O: Explain why impedances must be combined as complex numbers
PRE: Root-mean-square values
H: Reactances
E: X_{L} = ωL (current lags voltage by 90°)
E: X_{C} = 1/(ωC) (current leads voltage by 90°)
- Mnemonic: CIVIL (in a capacitor, I leads V; V leads I in an inductor L).
H: Impedance
E: Z = R + i(X_{L} − X_{C}) :: series, complex form
E: |Z| = √(R^{2} + (X_{L} − X_{C})^{2}); tan φ = (X_{L} − X_{C})/R
E: V_{rms} = I_{rms}|Z|
- Complex impedances combine like resistances (series add, parallel reciprocals add).
- Reactances store and return energy; only R dissipates it.
X: R = 30 Ω, X_{L} = 80 Ω, X_{C} = 40 Ω in series at 100 V rms. Current and phase?
> |Z| = √(900 + 1600) = 50 Ω
> I = 2 A; φ = arctan(40/30) = 53°, current lagging
D: phys-u16-impedance-triangle
!: Impedances don't add as plain numbers unless they're in phase; use complex numbers or phasors.
T: Impedance | The AC generalisation of resistance, Z = R + i(X_{L} − X_{C}) for a series circuit.
T: Reactance | Frequency-dependent opposition from an inductor (X_{L} = ωL) or capacitor (X_{C} = 1/(ωC)).
SUM: In a capacitor current leads voltage by 90°; in an inductor voltage leads current.
SUM: Reactances store and return energy; only R dissipates it.
SUM: Impedances don't add as plain numbers unless they're in phase.
EV: established | Impedance generalises resistance to AC
SRC: OpenStax, College Physics 2e, section 23.11 "Reactance, Inductive and Capacitive" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/23-11-reactance-inductive-and-capacitive
SRC: OpenStax, University Physics Volume 2, section 15.3 "RLC Series Circuits with AC" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/15-3-rlc-series-circuits-with-ac
Q: What is the reactance of a capacitor? | X_{C} = 1/(ωC).
Q: Which component makes current lead the voltage? | A capacitor.
M1#physics-u16-18-q1: The reactance of a 0.1 H inductor at 50 Hz is: | 31 Ω | 5 Ω | 0.1 Ω | 314 Ω | 2π × 50 × 0.1.
M2#physics-u16-18-q2: A pure inductor dissipates: | No average power | Maximum power | Power I^{2}X_{L} | Power V^{2}/X_{L} | Energy stored and returned.

## Phasor diagrams
S: Phasors represent sinusoidal quantities as rotating arrows: length for amplitude, angle for phase. They turn AC calculus into vector geometry, making phase relationships in circuits easy to see.
LV: Year 1 · Application
O: Explain how phasors represent sinusoidal quantities
O: Draw a phasor diagram for a series RLC circuit
O: Calculate the supply voltage from component voltages
PRE: Impedance and reactance
H: The idea
- V_{0} cos(ωt + φ) = Re(V_{0}e^{iφ}e^{iωt}): the phasor is V_{0}e^{iφ}.
- All phasors rotate at ω together, so we draw them frozen at one instant.
- Adding sinusoids of the same frequency = adding phasors as vectors.
H: Series RLC phasor diagram
- Draw current I as reference (same through all).
- V_{R} in phase with I; V_{L} 90° ahead; V_{C} 90° behind.
- Total V is the vector sum: |V| = √(V_{R}^{2} + (V_{L} − V_{C})^{2}).
H: Parallel circuits
- Voltage is common (reference); branch currents are drawn and added.
X: V_{R} = 6 V, V_{L} = 12 V, V_{C} = 4 V in a series circuit. Supply voltage?
> V = √(36 + 64) = 10 V
> Note V_{L} and V_{C} individually can exceed the supply voltage
D: phys-u16-series-phasors
!: Individual component voltages in an AC circuit can exceed the supply; they don't add arithmetically.
T: Phasor | A rotating arrow representing a sinusoid: length for amplitude, angle for phase.
T: Reference | The phasor drawn first: current in a series circuit, voltage in a parallel one.
SUM: Adding sinusoids of the same frequency means adding phasors as vectors.
SUM: In a series RLC circuit V_{L} is 90° ahead of I and V_{C} 90° behind.
SUM: Component voltages in an AC circuit can exceed the supply.
EV: established | Phasors represent sinusoidal quantities as rotating arrows: length for amplitude, angle for phase
SRC: OpenStax, University Physics Volume 2, section 15.2 "Simple AC Circuits" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/15-2-simple-ac-circuits
SRC: OpenStax, University Physics Volume 2, section 15.3 "RLC Series Circuits with AC" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/15-3-rlc-series-circuits-with-ac
Q: What is a phasor? | A complex number (rotating vector) representing a sinusoid's amplitude and phase.
Q: In a series circuit, which phasor is used as the reference? | The current, since it's common to all components.
M1#physics-u16-19-q1: In a series RLC phasor diagram, V_{L} and V_{C} point: | In opposite directions | The same direction | Perpendicular | Along I | ±90° from I.
M2#physics-u16-19-q2: Two sinusoids of amplitude 3 and 4 with 90° phase difference add to amplitude: | 5 | 7 | 1 | 12 | Vector sum.

## Resonance in AC circuits
S: A series RLC circuit resonates when the inductive and capacitive reactances cancel. The impedance is then smallest, the current largest and in phase with the voltage. Resonance lets circuits pick out one frequency.
LV: Year 1 · Application
O: Explain series resonance when reactances cancel
O: Calculate the resonant frequency, Q and bandwidth
O: Compare series and parallel resonance
PRE: Phasor diagrams
PRE: Resonance
H: Series resonance
E: ω_{0} = 1/√(LC); X_{L} = X_{C}; Z = R
E: Q = ω_{0}L/R; bandwidth Δω = ω_{0}/Q
- Voltage across L or C at resonance = Q × supply voltage (can be large).
H: Parallel resonance
- Impedance is maximum at resonance (ideally infinite): current from the supply is minimum.
- Used as a "tank circuit" in oscillators and to reject (or select) frequencies.
H: Applications
- Radio tuners: variable C sets f_{0} to the station's frequency.
- Wireless charging and RFID: coupled resonant coils.
- Metal detectors, induction cooktops, MRI coils.
X: A radio tuner with L = 2 μH must receive 100 MHz. Required C?
> C = 1/(ω_{0}^{2}L) = 1/((2π × 10^{8})^{2} × 2 × 10^{-6})
> C = 1.3 pF
!: High Q resonance gives large voltages across L and C even from a small supply; components must be rated accordingly.
T: Resonance | When X_{L} = X_{C}, so Z = R and current is largest and in phase with voltage.
T: Bandwidth | Δω = ω_{0}/Q.
T: Tank circuit | A parallel resonant circuit used in oscillators, with maximum impedance at resonance.
SUM: Resonance lets circuits pick out one frequency, as in radio tuners.
SUM: At series resonance the voltage across L or C is Q times the supply voltage.
SUM: High Q resonance needs components rated for large voltages.
EV: established | A series RLC circuit resonates when the inductive and capacitive reactances cancel
SRC: OpenStax, University Physics Volume 2, section 15.5 "Resonance in an AC Circuit" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/15-5-resonance-in-an-ac-circuit
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
Q: What happens to impedance at series resonance? | It's minimum, equal to R.
Q: What is the bandwidth of a resonant circuit? | Δω = ω_{0}/Q.
M1#physics-u16-20-q1: At series resonance, current and voltage are: | In phase | 90° apart | 180° apart | Zero | Reactances cancel.
M2#physics-u16-20-q2: A parallel LC circuit at resonance draws: | Minimum current from the supply | Maximum current from the supply | Infinite current from the supply | Zero voltage across the circuit | Maximum impedance.

## Transformers
S: A transformer changes AC voltage using electromagnetic induction between two coils on an iron core. It's why electricity can be generated at moderate voltage, transmitted at very high voltage and used safely at low voltage.
LV: Year 1 · Application
O: Use the transformer turns ratio equations
O: Describe transformer losses and how they are reduced
O: Explain impedance transformation
PRE: Alternating current
H: The equations
E: V_{s}/V_{p} = N_{s}/N_{p}
E: I_{s}/I_{p} = N_{p}/N_{s} (ideal, 100% efficient)
E: V_{p}I_{p} = V_{s}I_{s}
- Step-up: N_{s} > N_{p}; step-down: N_{s} < N_{p}.
- Only works with changing current (AC): DC gives no changing flux.
H: Losses
- Copper (I^{2}R) losses in windings.
- Eddy currents in the core: reduced by laminations.
- Hysteresis in the core: reduced with soft iron or silicon steel.
- Flux leakage.
- Large power transformers reach > 99% efficiency.
H: Impedance transformation
E: Z_{p} = (N_{p}/N_{s})^{2}Z_{s}
P: Transformers match a load to a source: an 8 Ω speaker can look like a few kΩ to a valve amplifier. Isolation transformers separate circuits for safety while passing power.
X: A transformer steps 230 V down to 12 V with 920 primary turns. Secondary turns? Primary current if the secondary gives 2 A (ideal)?
> N_{s} = 920 × 12/230 = 48
> I_{p} = 2 × 12/230 = 0.104 A
!: Transformers don't create power: stepping voltage up steps current down.
T: Transformer | Two coils on an iron core that change AC voltage by electromagnetic induction.
T: Eddy currents | Currents induced in the core, reduced by laminations.
T: Step-up | A transformer with N_{s} > N_{p}, raising voltage and lowering current.
SUM: Transformers only work with changing current, since DC gives no changing flux.
SUM: Large power transformers reach over 99% efficiency.
SUM: Transformers don't create power: stepping voltage up steps current down.
EV: established | A transformer changes AC voltage using electromagnetic induction between two coils on an iron core
SRC: OpenStax, University Physics Volume 2, section 15.6 "Transformers" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers
SRC: OpenStax, College Physics 2e, section 23.7 "Transformers" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/23-7-transformers
Q: State the transformer equation. | V_{s}/V_{p} = N_{s}/N_{p}.
Q: Why are transformer cores laminated? | To reduce eddy-current losses.
M1#physics-u16-21-q1: A transformer with 100 primary and 2000 secondary turns on 12 V AC gives: | 240 V | 0.6 V | 12 V | 2400 V | ×20.
M2#physics-u16-21-q2: Why don't transformers work on DC? | There's no changing flux to induce an EMF | DC is always at too high a voltage | The cores saturate only on AC supplies | DC flows backwards in the secondary | Faraday's law needs dΦ/dt.

## Rectification
S: Rectification converts AC into DC using diodes, which conduct one way only. With smoothing capacitors and regulators, it turns mains power into the steady low-voltage DC that electronics need.
LV: Year 1 · Application
O: Compare half-wave, full-wave bridge and centre-tapped rectifiers
O: Calculate the ripple voltage with a smoothing capacitor
O: Describe voltage regulation with Zener diodes and switch-mode supplies
PRE: Alternating current
PRE: Capacitor charging and discharging
H: Circuits
- **Half-wave**: one diode; passes one half of each cycle; ripple at f.
- **Full-wave (bridge)**: four diodes; both halves pass with the same polarity; ripple at 2f.
- **Centre-tapped**: two diodes and a centre-tapped transformer.
H: Smoothing
E: ΔV ≈ I/(fC) (half-wave), I/(2fC) (full-wave) :: ripple voltage
- A large capacitor charges at peaks and supplies current between them.
- Larger C or higher frequency (switch-mode supplies at tens of kHz) means less ripple and smaller components.
H: Regulation
- Zener diodes or linear regulator chips give a stable output despite ripple and load changes.
- Switch-mode power supplies are much more efficient (phone chargers ~90%).
X: Full-wave rectified 50 Hz supply delivers 0.5 A; smoothing capacitor 2200 μF. Ripple?
> ΔV = 0.5/(2 × 50 × 2.2 × 10^{-3}) = 2.3 V
!: Each silicon diode in the conducting path drops ~0.7 V; a bridge loses ~1.4 V from the peak.
T: Rectification | Converting AC into DC using diodes, which conduct one way only.
T: Ripple | The residual variation of a smoothed supply, ΔV ≈ I/(2fC) for full-wave.
T: Bridge | A full-wave rectifier of four diodes, losing ~1.4 V from the peak.
SUM: A smoothing capacitor charges at peaks and supplies current between them.
SUM: Larger C or higher frequency means less ripple.
SUM: Each silicon diode in the conducting path drops about 0.7 V.
EV: established | Rectification converts AC into DC using diodes, which conduct one way only
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
SRC: Sze S.M. and Ng K.K., Physics of Semiconductor Devices, 3rd edition, Wiley | secondary | 2007
Q: Why does full-wave rectification give less ripple than half-wave? | The capacitor is recharged twice per cycle (ripple at 2f).
Q: What does a smoothing capacitor do? | Stores charge at the peaks and supplies current between them, reducing ripple.
M1#physics-u16-22-q1: A bridge rectifier uses: | Four diodes | One diode | Two transistors | A capacitor only | Full-wave.
M2#physics-u16-22-q2: Increasing the smoothing capacitance: | Reduces ripple | Increases ripple | Has no effect | Lowers DC level to zero | ΔV ∝ 1/C.

## Filters and frequency response
S: Filters pass some frequencies and block others. Built from resistors, capacitors, inductors and amplifiers, they clean up signals, separate audio bands, select radio stations and remove noise.
LV: Year 1 · Application
O: Distinguish low-pass, high-pass, band-pass and band-stop filters
O: Calculate gain in decibels and roll-off for a filter of given order
O: Compare passive, active and digital filters
PRE: RC circuits
H: Types
- **Low-pass**: passes below f_{c} (anti-aliasing, smoothing).
- **High-pass**: passes above f_{c} (removing DC offsets, rumble).
- **Band-pass**: passes a band (radio tuning).
- **Band-stop (notch)**: removes a band (50 Hz hum).
H: Characteristics
E: H(ω) = V_{out}/V_{in}; gain in dB = 20 log_{10}|H|
- Order: each reactive element adds −20 dB per decade of roll-off.
- Passive filters (R, L, C) can't amplify; active filters (with op-amps) can, and avoid inductors.
- Classic designs: Butterworth (flattest passband), Chebyshev (steeper, ripple), Bessel (best phase/pulse response).
H: Digital filters
P: Most filtering now happens in software on sampled signals: FIR and IIR filters in phones, audio processing and communications. Analogue filters remain essential before sampling (anti-aliasing) and in RF front ends.
X: A second-order Butterworth low-pass at 1 kHz. Attenuation at 10 kHz?
> −40 dB per decade beyond f_{c}
> About −40 dB (a factor of 100 in amplitude)
!: Every real filter shifts phase as well as amplitude; that matters for audio and control systems.
T: Roll-off | The fall in gain beyond f_{c}; each reactive element adds −20 dB per decade.
T: Butterworth | A classic filter design with the flattest passband.
T: Active filters | Filters using op-amps that can amplify and avoid inductors.
SUM: Filters pass some frequencies and block others.
SUM: Gain in dB is 20 log_{10}|H|.
SUM: Every real filter shifts phase as well as amplitude.
EV: established | Filters pass some frequencies and block others
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
SRC: OpenStax, College Physics 2e, section 23.11 "Reactance, Inductive and Capacitive" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/23-11-reactance-inductive-and-capacitive
Q: What is a notch filter used for? | Removing a narrow band of frequencies, like mains hum.
Q: How steeply does an nth-order filter roll off? | About 20n dB per decade.
M1#physics-u16-23-q1: A Butterworth filter is designed for: | A maximally flat passband | The steepest roll-off | Perfect phase | Amplification only | Flat response.
M2#physics-u16-23-q2: Gain of −6 dB corresponds to an amplitude ratio of about: | 0.5 | 0.25 | 0.1 | 0.7 | 20 log 0.5.

## Electrical measurement
S: Measuring voltage, current and resistance accurately means choosing the right instrument and connecting it so it disturbs the circuit as little as possible.
LV: Year 1 · Foundation
O: Describe how an ammeter, a voltmeter and an ohmmeter are connected
O: Calculate loading errors from a voltmeter's finite resistance
O: Describe precision methods and quantum standards
PRE: Series and parallel circuits
H: Meters
- **Ammeter**: in series; ideally zero resistance.
- **Voltmeter**: in parallel; ideally infinite resistance (digital meters ~10 MΩ).
- **Ohmmeter**: passes a known current; measure with power off.
- **Multimeters** combine all three; **clamp meters** measure current by its magnetic field without breaking the circuit.
H: Loading errors
P: A 10 MΩ voltmeter across a 1 MΩ resistor forms a parallel combination of 0.91 MΩ, changing the very voltage it measures. For low resistances, lead resistance dominates; four-wire (Kelvin) measurement separates current-carrying and voltage-sensing leads.
H: Precision methods
- Potentiometers and bridges compare against standards with null detection (no current drawn).
- Standards: the volt from the Josephson effect; the ohm from the quantum Hall effect.
X: A voltmeter (R_{V} = 100 kΩ) reads across 100 kΩ in a divider with another 100 kΩ on 10 V. Reading?
> Parallel 100 kΩ ∥ 100 kΩ = 50 kΩ
> V = 10 × 50/150 = 3.3 V instead of 5 V
!: Never connect an ammeter in parallel across a voltage source: its tiny resistance draws a huge current.
T: Ammeter | A meter connected in series, ideally with zero resistance.
T: Voltmeter | A meter connected in parallel, ideally with infinite resistance.
T: Loading | The change a meter makes to the circuit it measures.
SUM: Measuring accurately means connecting instruments so they disturb the circuit as little as possible.
SUM: The volt is defined from the Josephson effect and the ohm from the quantum Hall effect.
SUM: Never connect an ammeter in parallel across a voltage source.
EV: established | A meter should be connected so it disturbs the circuit as little as possible
SRC: OpenStax, University Physics Volume 2, section 10.4 "Electrical Measuring Instruments" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/10-4-electrical-measuring-instruments
SRC: OpenStax, College Physics 2e, section 21.4 "DC Voltmeters and Ammeters" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/21-4-dc-voltmeters-and-ammeters
Q: Why should voltmeters have high resistance? | To draw negligible current and not change the circuit's voltages.
Q: What is four-wire measurement? | Separate leads carry current and sense voltage, eliminating lead resistance errors.
M1#physics-u16-24-q1: An ammeter is connected: | In series | In parallel | Either | Across the supply | Same current flows through.
M2#physics-u16-24-q2: Today the volt is realised using: | The Josephson effect | A Weston standard cell | A calibrated thermocouple | A reference capacitor | Quantum standard.

## Circuit analysis methods
S: Beyond series and parallel rules, systematic methods solve any linear circuit: nodal and mesh analysis, superposition, and source transformations. They're how engineers and circuit simulators handle complex networks.
LV: Year 1 · Application
O: Compare nodal and mesh analysis
O: Apply superposition to a linear circuit with two sources
O: Use source transformation between voltage and current sources
PRE: Kirchhoff's laws
H: Methods
- **Nodal analysis**: unknown node voltages; KCL at each node. Best when there are many parallel branches.
- **Mesh analysis**: unknown loop currents; KVL in each mesh. Best for planar circuits with many series elements.
- **Superposition**: in a linear circuit, find the response to each source alone (others replaced by their internal resistance) and add.
- **Source transformation**: a voltage source ε with series R ↔ a current source ε/R with parallel R.
H: AC circuits
- The same methods work with complex impedances and phasors.
- Circuit simulators (SPICE) build a nodal admittance matrix and solve it, including nonlinear components by iteration.
X: Superposition: 10 V source with 2 Ω, and a 2 A current source, both feeding a 3 Ω load in parallel arrangement. Current in 3 Ω?
> Voltage source alone (current source open): 10/(2 + 3) = 2 A
> Current source alone (voltage source shorted): 2 × 2/(2 + 3) = 0.8 A
> Total 2.8 A
!: Superposition works for currents and voltages in linear circuits but not for power (power is quadratic).
P: **Investigate with the lab.** Balance the Wheatstone bridge so the meter reads zero (below 1 mA). Use the balance condition to find the unknown resistor.
IX: circuits
T: Superposition | In a linear circuit, the response to each source alone can be found and added.
T: Source transformation | A voltage source ε with series R is equivalent to a current source ε/R with parallel R.
T: Mesh analysis | Solving for unknown loop currents with KVL in each mesh.
SUM: Systematic methods solve any linear circuit.
SUM: The same methods work with complex impedances and phasors in AC circuits.
SUM: Superposition works for currents and voltages but not for power.
EV: established | Nodal and mesh analysis, superposition, and source transformations solve any linear circuit
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
SRC: OpenStax, University Physics Volume 2, section 10.3 "Kirchhoff's Rules" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules
Q: What is the principle of superposition in circuits? | In a linear circuit, the response to several sources equals the sum of responses to each source acting alone.
Q: When is nodal analysis preferable? | When the circuit has fewer nodes than meshes, often with many parallel branches.
M1#physics-u16-25-q1: In superposition, an inactive voltage source is replaced by: | A short circuit | An open circuit | A resistor of 1 Ω | A capacitor | Ideal source has zero internal resistance.
M2#physics-u16-25-q2: Can superposition be applied directly to power? | No, power isn't linear in current | Yes, always, for any circuit | Only in AC circuits at resonance | Only for purely resistive circuits | P ∝ I^{2}.
M2#physics-u16-25-q3: When a Wheatstone bridge is balanced, what is true? | No current flows through the meter | The current through every resistor is equal | All four resistors are equal | The battery supplies no current | At balance, the two midpoints are at the same potential, so the meter reads zero.

## Thevenin and Norton equivalents
S: Any linear network seen from two terminals behaves like a single voltage source with a series resistance (Thevenin) or a current source with a parallel resistance (Norton). This simplifies analysing how a network drives different loads.
LV: Year 1 · Application
O: Determine the Thevenin voltage and resistance of a network
O: Convert between Thevenin and Norton equivalents
O: Calculate load current for different loads
PRE: Circuit analysis methods
H: Thevenin equivalent
E: V_{Th} = open-circuit voltage at the terminals
E: R_{Th} = resistance seen with sources turned off (or V_{oc}/I_{sc})
H: Norton equivalent
E: I_{N} = short-circuit current; R_{N} = R_{Th}
E: V_{Th} = I_{N}R_{Th}
H: Uses
- Find load current for many different loads quickly: I = V_{Th}/(R_{Th} + R_{L}).
- Maximum power transfer: R_{L} = R_{Th}.
- Model sensors, batteries and amplifier outputs.
X: A 12 V source with a 4 Ω and 6 Ω potential divider; output across the 6 Ω. Thevenin equivalent?
> V_{Th} = 12 × 6/10 = 7.2 V
> R_{Th} = 4 ∥ 6 = 2.4 Ω
D: phys-u16-thevenin-load-line
!: Thevenin equivalents only describe behaviour at the terminals; they don't tell you the power dissipated inside the original network.
T: Thevenin equivalent | A voltage source V_{Th} with series resistance R_{Th}, equal to the open-circuit voltage and resistance seen at the terminals.
T: Norton equivalent | A current source I_{N} (the short-circuit current) with parallel resistance R_{N} = R_{Th}.
SUM: Any linear network seen from two terminals behaves like a single source with a resistance.
SUM: Maximum power transfer occurs when R_{L} = R_{Th}.
SUM: Thevenin equivalents only describe behaviour at the terminals.
EV: established | Any linear network seen from two terminals behaves like a single voltage source with a series resistance
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
SRC: OpenStax, University Physics Volume 2, section 10.3 "Kirchhoff's Rules" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules
Q: How do you find the Thevenin resistance? | Turn off all independent sources and find the resistance between the terminals (or V_{oc}/I_{sc}).
Q: How are Thevenin and Norton equivalents related? | Same resistance; V_{Th} = I_{N}R_{Th}.
M1#physics-u16-26-q1: A network's open-circuit voltage is 10 V and short-circuit current 2 A. R_{Th} = ? | 5 Ω | 20 Ω | 10 Ω | 0.2 Ω | V_{oc}/I_{sc}.
M2#physics-u16-26-q2: Maximum power is delivered to a load when R_{L} equals: | R_{Th} | 0 | Infinity | 2R_{Th} | Matching.

## Operational amplifiers
S: An operational amplifier (op-amp) is a high-gain differential amplifier on a chip. With negative feedback, simple resistor networks make it amplify, add, subtract, integrate, differentiate and filter signals precisely.
LV: Year 1 · Application
O: State the ideal op-amp rules with negative feedback
O: Calculate the gain of inverting and non-inverting amplifiers
O: Describe real limitations such as gain–bandwidth product and slew rate
PRE: Circuit analysis methods
H: Ideal op-amp rules (with negative feedback)
- Open-loop gain → ∞; input currents → 0; output adjusts so V_{+} = V_{−} (virtual short).
H: Standard circuits
E: G = −R_{f}/R_{in} :: inverting amplifier
E: G = 1 + R_{f}/R_{1} :: non-inverting amplifier
E: V_{out} = −R_{f}(V_{1}/R_{1} + V_{2}/R_{2} + …) :: summing amplifier
E: V_{out} = −(1/RC)∫V_{in}dt :: integrator
- Voltage follower (G = 1): buffers a high-impedance source.
- Comparator (no feedback): output saturates high or low.
H: Real limitations
- Gain–bandwidth product (e.g. 1 MHz): gain of 100 only up to 10 kHz.
- Slew rate, offset voltage, bias currents, output swing limited by supply rails.
X: Non-inverting amplifier with R_{f} = 90 kΩ, R_{1} = 10 kΩ, input 0.2 V. Output?
> G = 1 + 9 = 10
> V_{out} = 2.0 V
!: The "virtual short" rule only holds with negative feedback and when the output isn't saturated.
T: Op-amp | A high-gain differential amplifier on a chip.
T: Virtual short | With negative feedback the output adjusts so V_{+} = V_{−}.
T: Voltage follower | A unity-gain op-amp circuit that buffers a high-impedance source.
SUM: With negative feedback, simple resistor networks make an op-amp amplify, add, integrate and filter precisely.
SUM: A non-inverting amplifier has gain G = 1 + R_{f}/R_{1}.
SUM: The virtual short only holds with negative feedback and when the output isn't saturated.
EV: established | An op-amp is a high-gain differential amplifier on a chip
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
SRC: Sze S.M. and Ng K.K., Physics of Semiconductor Devices, 3rd edition, Wiley | secondary | 2007
Q: What is the gain of an inverting amplifier? | −R_{f}/R_{in}.
Q: What is a voltage follower used for? | Buffering: high input impedance, low output impedance, gain 1.
M1#physics-u16-27-q1: An inverting amplifier with R_{f} = 50 kΩ, R_{in} = 5 kΩ has gain: | −10 | 10 | −11 | 11 | −R_{f}/R_{in}.
M2#physics-u16-27-q2: An op-amp with a 1 MHz gain–bandwidth product set to gain 50 has bandwidth: | 20 kHz | 50 MHz | 1 MHz | 50 kHz | GBP/G.

## Semiconductor circuit fundamentals
S: Semiconductor devices, chiefly diodes and transistors, control current in ways resistors can't: one-way flow, amplification and switching. Billions of transistors make every modern processor.
LV: Year 1 · Foundation
O: Describe diode behaviour using the Shockley equation and forward drop
O: Compare bipolar transistors and MOSFETs
O: Calculate the series resistor needed for an LED
PRE: Ohm's law
PRE: Rectification
H: Diodes
E: I = I_{s}(e^{V/(nV_{T})} − 1), V_{T} = k_{B}T/e ≈ 26 mV :: Shockley equation
- Forward drop ~0.6–0.7 V (silicon); ~0.3 V (Schottky); LEDs 1.8–3.5 V depending on colour.
- Zener diodes break down at a set reverse voltage: voltage references.
H: Bipolar transistors (BJT)
- Small base current controls large collector current: I_{C} = βI_{B} (β ~ 100).
- Used as amplifiers (common emitter) and switches.
H: MOSFETs
- Gate voltage controls a channel; almost no gate current.
- Switch on above the threshold voltage (~0.5–2 V).
- CMOS logic pairs n- and p-type MOSFETs: power only drawn when switching.
- Power MOSFETs switch hundreds of amps in electric vehicles.
H: Switching circuits
P: As a switch, a transistor is either fully off or saturated on. Logic gates, memory and microprocessors are built from CMOS switches. Moore's law: transistor counts doubled roughly every two years, from 2300 in 1971 to over 100 billion today.
X: An LED (2.0 V, 20 mA) from 5 V. Series resistor?
> R = (5 − 2.0)/0.020 = 150 Ω
!: Always use a current-limiting resistor with an LED; its current rises steeply with voltage and it will burn out.
T: Diode | A device allowing one-way flow, with forward drop ~0.6–0.7 V for silicon.
T: MOSFET | A transistor whose gate voltage controls a channel, with almost no gate current.
T: CMOS | Logic pairing n- and p-type MOSFETs, drawing power only when switching.
SUM: Diodes and transistors give one-way flow, amplification and switching.
SUM: In a bipolar transistor a small base current controls a large collector current.
SUM: Always use a current-limiting resistor with an LED.
EV: established | Semiconductor devices, chiefly diodes and transistors, control current in ways resistors can't
SRC: OpenStax, University Physics Volume 3, section 9.7 "Semiconductor Devices" | secondary | 2016 | https://openstax.org/books/university-physics-volume-3/pages/9-7-semiconductor-devices
SRC: Horowitz P. and Hill W., The Art of Electronics, 3rd edition, Cambridge University Press | secondary | 2015
SRC: Sze S.M. and Ng K.K., Physics of Semiconductor Devices, 3rd edition, Wiley | secondary | 2007
Q: What is the forward voltage of a silicon diode? | About 0.6–0.7 V.
Q: Why does CMOS logic use little power when idle? | Only one of each complementary transistor pair conducts, so there's no static current path.
M1#physics-u16-28-q1: In a BJT, collector current is controlled by: | Base current | Collector voltage only | Emitter resistance | Temperature only | I_{C} = βI_{B}.
M2#physics-u16-28-q2: A MOSFET's gate draws: | Almost no current | Large current | The same as the drain | Negative current | Insulated gate.
`;
