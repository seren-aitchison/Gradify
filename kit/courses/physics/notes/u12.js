// Unit 12: Thermodynamics. Format: kit/course/notes.js
export default `
## Temperature and thermal equilibrium
S: Temperature is the property that decides which way heat flows: from hot to cold, until the two are in thermal equilibrium at the same temperature. Microscopically, it measures the average random kinetic energy of particles.
LV: Year 1 · Foundation
O: Explain how temperature decides which way heat flows until thermal equilibrium
O: Convert temperatures from °C to kelvin using T(K) = θ(°C) + 273.15
O: Calculate the average translational kinetic energy of a gas molecule at a given temperature
PRE: Microscopic and macroscopic descriptions
H: Thermal equilibrium
- Two bodies in thermal contact exchange energy until no net heat flows.
- At equilibrium they have the same temperature; that's what thermometers rely on.
H: Temperature scales
E: T(K) = θ(°C) + 273.15
- Kelvin is absolute: 0 K is the lowest possible temperature.
- Since 2019 the kelvin is defined by fixing k_{B} = 1.380 649 × 10^{-23} J K^{-1}.
- Thermometers: liquid in glass, thermocouples, resistance thermometers, infrared, gas thermometers (the most fundamental).
H: Microscopic meaning
E: ⟨KE⟩ = (3/2)k_{B}T :: ideal monatomic gas, per molecule
P: More generally, temperature is defined by 1/T = ∂S/∂U: how entropy changes when energy is added. Systems with a maximum energy (spins) can even have negative absolute temperatures, which are "hotter" than any positive temperature.
X: Average KE of a nitrogen molecule's translation at 300 K?
> (3/2) × 1.38 × 10^{-23} × 300 = 6.2 × 10^{-21} J ≈ 0.039 eV
!: Temperature is not heat. A bath of warm water contains more internal energy than a red-hot spark, though the spark is hotter.
T: Thermal equilibrium | The state in which two bodies in thermal contact have no net heat flow and the same temperature.
T: Kelvin | The absolute temperature unit, defined since 2019 by fixing kB; 0 K is the lowest possible temperature.
SUM: Temperature decides which way heat flows: from hot to cold, until thermal equilibrium.
SUM: Microscopically, temperature measures the average random kinetic energy of particles.
SUM: Temperature is not heat: warm water can hold more internal energy than a hotter spark.
EV: established | Temperature decides which way heat flows: from hot to cold, until thermal equilibrium.
SRC: OpenStax, University Physics Volume 2, section 1.1 "Temperature and Thermal Equilibrium" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/1-1-temperature-and-thermal-equilibrium
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: What is thermal equilibrium? | The state in which bodies in thermal contact exchange no net energy, because they're at the same temperature.
Q: How is temperature defined thermodynamically? | 1/T = ∂S/∂U, the rate of change of entropy with energy.
M1#physics-u12-01-q1: 25 °C in kelvin is: | 298 K | 248 K | 25 K | 273 K | +273.15.
M2#physics-u12-01-q2: Two bodies in thermal equilibrium must have the same: | Temperature | Internal energy | Heat capacity | Mass | Defines equilibrium.

## Zeroth law of thermodynamics
S: The zeroth law says that if two systems are each in thermal equilibrium with a third, they're in equilibrium with each other. It makes temperature a meaningful, measurable quantity.
LV: Year 1 · Foundation
O: State the zeroth law: two systems each in thermal equilibrium with a third are in equilibrium with each other
O: Explain how a thermometer acts as the third body
O: Describe how a thermometric property gives an empirical temperature scale
PRE: Temperature and thermal equilibrium
H: The law
- If A ~ C and B ~ C, then A ~ B (~ meaning thermal equilibrium).
- It was named last (1930s, by Fowler) but is logically prior to the others, hence "zeroth".
H: Why it matters
- It guarantees a single number, temperature, can label equilibrium states.
- A thermometer is the third body C: it reaches equilibrium with A, then with B; equal readings mean A and B are in equilibrium.
H: Empirical temperature
P: Choose a thermometric property that changes monotonically with hotness (mercury length, resistance, gas pressure at constant volume). Different properties give scales that agree only at the fixed points. The ideal-gas scale, and then the thermodynamic scale from the second law, removed this arbitrariness.
X: Why must a thermometer be small compared with what it measures?
> It exchanges heat with the system to reach equilibrium
> A large thermometer would change the system's temperature (loading)
!: Thermal equilibrium means no net heat flow, not no microscopic energy exchange: molecules still collide constantly.
T: Zeroth law | If two systems are each in thermal equilibrium with a third, they are in equilibrium with each other.
T: Thermometric property | A property that changes monotonically with hotness, such as mercury length, resistance or gas pressure.
SUM: If two systems are each in thermal equilibrium with a third, they're in equilibrium with each other.
SUM: The zeroth law makes temperature a meaningful, measurable quantity.
SUM: Thermal equilibrium means no net heat flow, not no microscopic energy exchange.
EV: established | If two systems are each in thermal equilibrium with a third, they're in equilibrium with each other.
SRC: OpenStax, University Physics Volume 2, section 1.1 "Temperature and Thermal Equilibrium" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/1-1-temperature-and-thermal-equilibrium
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: State the zeroth law. | If two systems are each in thermal equilibrium with a third, they're in thermal equilibrium with each other.
Q: Why is the zeroth law needed for thermometers? | It ensures that a thermometer's reading can compare the temperatures of separate bodies.
M1#physics-u12-02-q1: The zeroth law establishes: | Temperature as a well-defined property | Conservation of energy in heat flow | Entropy increase in isolated systems | The unattainability of absolute zero | It's the basis of temperature.
M2#physics-u12-02-q2: Different thermometric properties (mercury, resistance) give scales that: | Agree only at fixed points in general | Always agree at every temperature | Never agree at any temperature | Agree only at absolute zero, 0 K | Different nonlinearities.

## Heat and internal energy
S: Internal energy is the total microscopic energy of a system's particles. Heat is energy transferred because of a temperature difference; work is energy transferred by other means. Heat and work are processes, not things a system contains.
LV: Year 1 · Foundation
O: Distinguish internal energy, heat and work
O: Describe conduction, convection and radiation
O: Calculate the conduction heat loss through a window
PRE: Temperature and thermal equilibrium
H: Internal energy
- Sum of random kinetic energies and intermolecular potential energies.
- A function of state: depends only on the current state, not on history.
- Ideal monatomic gas: U = (3/2)nRT (depends only on T).
H: Heat transfer mechanisms
- **Conduction**: collisions and electron motion; P = kAΔT/d (k: thermal conductivity; copper 400, glass 1, air 0.026 W m^{-1} K^{-1}).
- **Convection**: bulk fluid motion carrying energy; natural (buoyancy) or forced (fans).
- **Radiation**: EM emission; P = εσAT^{4}.
H: Joule's experiment
P: Joule showed a falling weight turning paddles in water raised its temperature by a fixed amount per joule of work: heat and work are both energy transfers. The old "caloric fluid" theory was wrong. 1 cal = 4.184 J.
X: A 1 cm glass window (A = 2 m^{2}) separates 20 °C inside from 0 °C outside. Heat loss?
> P = 1 × 2 × 20/0.01 = 4000 W
> In practice air films on each side cut this by ~5×; double glazing traps an insulating air layer
!: "Heat content" is a misleading phrase. A body has internal energy; heat is energy crossing a boundary.
T: Internal energy | The total microscopic energy of a system's particles, a function of state.
T: Heat | Energy transferred because of a temperature difference.
T: Conduction | Heat transfer by collisions and electron motion, P = kAΔT/d.
SUM: Internal energy is the total microscopic energy of a system's particles.
SUM: Heat and work are energy transfers, processes rather than things a system contains.
SUM: Joule showed heat and work are both energy transfers, so the caloric theory was wrong.
EV: established | Internal energy is the total microscopic energy of a system's particles.
SRC: OpenStax, University Physics Volume 2, section 3.2 "Work, Heat, and Internal Energy" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/3-2-work-heat-and-internal-energy
SRC: OpenStax, College Physics 2e, section 14.1 "Heat" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/14-1-heat
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: What's the difference between heat and internal energy? | Internal energy is a property of a system; heat is energy transferred because of a temperature difference.
Q: What did Joule's paddle-wheel experiment show? | Mechanical work and heat are equivalent forms of energy transfer.
M1#physics-u12-03-q1: Which is a function of state? | Internal energy | Heat | Work | All of these | Q and W depend on the path.
M2#physics-u12-03-q2: Thermal conduction rate through a slab is proportional to: | Area × temperature difference / thickness | Thickness × temperature difference / area | Temperature difference only, not area | Mass × temperature difference / area | Fourier's law.

## Specific heat capacity
S: Specific heat capacity is the energy needed to raise the temperature of 1 kg of a substance by 1 K. Water's unusually high value moderates climates and makes it an excellent coolant.
LV: Year 1 · Application
O: Define specific heat capacity
O: Calculate the time a kettle takes to heat water using Q = mcΔT
O: Explain why cp > cV: at constant pressure the gas also does work expanding
PRE: Heat and internal energy
H: Definitions
E: Q = mcΔT
E: C = mc :: heat capacity of an object (J K^{-1})
E: C_{p} − C_{V} = nR :: ideal gas (molar)
- Water 4180 J kg^{-1} K^{-1}; aluminium 900; iron 450; copper 385; lead 130.
- Gases have different values at constant pressure (c_{p}) and constant volume (c_{V}); c_{p} > c_{V} because at constant pressure the gas also does work expanding.
H: Molecular view
- Equipartition: each quadratic degree of freedom stores ½k_{B}T.
- Monatomic gas C_{V} = (3/2)R; diatomic (with rotation) (5/2)R; solids (Dulong–Petit) 3R per mole of atoms at high T.
- At low T, quantum effects freeze out modes (Einstein, Debye): C → 0 as T → 0.
H: Measuring c
P: Heat a known mass electrically (Q = VIt), record ΔT, correct for heat losses (insulation, or a cooling curve). Method of mixtures: put a hot sample in water and find the equilibrium temperature.
X: A 2.0 kW kettle heats 1.0 kg of water from 20 °C to 100 °C. Minimum time?
> Q = 1.0 × 4180 × 80 = 334 kJ
> t = 334 000/2000 = 167 s ≈ 2.8 min
D: phys-u12-kettle-heating
!: Specific heat capacity isn't constant; it changes with temperature, especially at low temperatures.
T: Specific heat capacity | The energy needed to raise the temperature of 1 kg of a substance by 1 K.
T: Equipartition | Each quadratic degree of freedom stores ½kBT.
T: Method of mixtures | Putting a hot sample in water and finding the equilibrium temperature to measure c.
SUM: Specific heat capacity is the energy needed to raise 1 kg of a substance by 1 K.
SUM: At constant pressure a gas also does work expanding, so cp > cV.
SUM: Specific heat capacity isn't constant and falls towards zero at low temperatures.
EV: established | Specific heat capacity is the energy needed to raise 1 kg of a substance by 1 K.
SRC: OpenStax, University Physics Volume 2, section 1.4 "Heat Transfer, Specific Heat, and Calorimetry" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry
SRC: OpenStax, College Physics 2e, section 14.2 "Temperature Change and Heat Capacity" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/14-2-temperature-change-and-heat-capacity
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: Why does water moderate coastal climates? | Its high specific heat capacity means it warms and cools slowly.
Q: Why is c_{p} larger than c_{V} for a gas? | At constant pressure, some heat goes into work as the gas expands.
M1#physics-u12-04-q1: Energy to heat 2 kg of aluminium by 10 K: | 18 kJ | 9 kJ | 1.8 kJ | 180 kJ | 2 × 900 × 10.
M2#physics-u12-04-q2: The Dulong–Petit law gives the molar heat capacity of solids as: | 3R | (3/2)R | R | (5/2)R | Six quadratic terms per atom.

## Latent heat
S: Latent heat is the energy absorbed or released during a change of phase at constant temperature. It goes into breaking or forming bonds, not raising the temperature, which is why sweating cools you and steam burns badly.
LV: Year 1 · Application
O: Define latent heat of fusion and vaporisation
O: Calculate the energy of melting and boiling using Q = mL alongside heating with Q = mcΔT
O: Explain why steam burns badly and sweating cools you
PRE: Specific heat capacity
H: Definitions
E: Q = mL
- Water: L_{fusion} = 334 kJ kg^{-1}; L_{vaporisation} = 2260 kJ kg^{-1} at 100 °C.
- Vaporisation needs much more energy than melting: molecules separate completely.
- Heating curves show flat plateaus during phase changes.
H: Effects
- Evaporative cooling: sweat, wet-bulb thermometers, swamp coolers, dogs panting.
- Steam burns: 1 g of steam condensing releases 2260 J before cooling, versus 420 J from 1 g of water cooling from 100 to 0 °C.
- Weather: latent heat released when water vapour condenses powers thunderstorms and hurricanes.
- Ice and phase-change materials store energy at constant temperature.
X: How much energy turns 0.5 kg of ice at −10 °C into steam at 100 °C? (c_{ice} = 2100)
> Ice −10 → 0: 0.5 × 2100 × 10 = 10.5 kJ; melt: 167 kJ
> Water 0 → 100: 209 kJ; boil: 1130 kJ
> Total ≈ 1517 kJ: boiling dominates
D: phys-u12-heating-curve
!: During a phase change, adding heat doesn't raise the temperature; a pan of boiling water stays at 100 °C (at 1 atm) however high the flame.
T: Latent heat | Energy absorbed or released during a change of phase at constant temperature, Q = mL.
T: Evaporative cooling | Cooling by the latent heat taken when a liquid evaporates, as with sweat.
SUM: Latent heat is the energy absorbed or released in a change of phase at constant temperature.
SUM: It goes into breaking or forming bonds, not raising the temperature.
SUM: Vaporisation needs much more energy than melting because molecules separate completely.
EV: established | Latent heat is the energy absorbed or released in a change of phase at constant temperature.
SRC: OpenStax, University Physics Volume 2, section 1.5 "Phase Changes" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes
SRC: OpenStax, College Physics 2e, section 14.3 "Phase Change and Latent Heat" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/14-3-phase-change-and-latent-heat
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: What is specific latent heat? | The energy per kg to change phase at constant temperature.
Q: Why is steam at 100 °C more dangerous than water at 100 °C? | Condensing steam releases a large latent heat onto the skin.
M1#physics-u12-05-q1: Energy to melt 2 kg of ice at 0 °C: | 668 kJ | 334 kJ | 4520 kJ | 8.4 kJ | 2 × 334.
M2#physics-u12-05-q2: Why does evaporation cool a liquid? | The fastest molecules escape, lowering the average KE of those left | The surrounding air is always colder than the liquid's surface | It increases the pressure above the liquid, which cools it down | It adds energy to the liquid, which is then lost by radiation | Latent heat is taken from the liquid.

## Thermal expansion
S: Most materials expand when heated because their atoms vibrate with larger amplitude in an asymmetric potential, increasing the average spacing. Engineers must allow for it in bridges, railways and precision instruments.
LV: Year 1 · Application
O: Explain why most materials expand when heated
O: Calculate the change in length of a steel bridge
O: Describe water's anomalous expansion and its effect on lakes
PRE: Temperature and thermal equilibrium
H: Coefficients
E: ΔL = αLΔT :: linear expansion
E: ΔV = βVΔT, β ≈ 3α :: volume expansion (isotropic solids)
- α: steel 12 × 10^{-6} K^{-1}; aluminium 23 × 10^{-6}; glass 9 × 10^{-6}; Pyrex 3 × 10^{-6}; Invar ~1 × 10^{-6}.
H: Applications and problems
- Expansion joints in bridges and pipes; gaps in old railways.
- Bimetallic strips bend when heated (thermostats).
- Thermal stress σ = EαΔT if expansion is prevented: large enough to crack glass and buckle rails.
- Pyrex resists thermal shock because of its low α.
H: Water's anomaly
P: Water contracts when heated from 0 to 4 °C, reaching maximum density at 4 °C, and ice is less dense than water. Lakes freeze from the top, and the 4 °C water at the bottom lets life survive the winter.
X: A 500 m steel bridge experiences a 40 K range. How much does it change length?
> ΔL = 12 × 10^{-6} × 500 × 40 = 0.24 m
!: Holes expand too when a plate is heated, as if the hole were made of the same material: heating a metal lid helps loosen it.
T: Linear expansion | ΔL = αLΔT, with α the expansion coefficient.
T: Thermal stress | σ = EαΔT when expansion is prevented.
T: Bimetallic strips | Strips of two metals that bend when heated, used in thermostats.
SUM: Most materials expand when heated because atoms vibrate with larger amplitude in an asymmetric potential.
SUM: Engineers allow for expansion with joints in bridges, pipes and railways.
SUM: Water reaches maximum density at 4 °C, so lakes freeze from the top.
EV: established | Most materials expand when heated because atoms vibrate with larger amplitude in an asymmetric potential.
SRC: OpenStax, University Physics Volume 2, section 1.3 "Thermal Expansion" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/1-3-thermal-expansion
SRC: OpenStax, College Physics 2e, section 13.2 "Thermal Expansion of Solids and Liquids" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/13-2-thermal-expansion-of-solids-and-liquids
SRC: Kittel C., Introduction to Solid State Physics, 8th edition, Wiley | secondary | 2005
Q: Why do solids expand when heated? | Atoms vibrate with larger amplitude in an asymmetric (anharmonic) potential, so the mean spacing grows.
Q: Why do lakes freeze from the top? | Water is densest at 4 °C, so colder water and ice float on top.
M1#physics-u12-06-q1: A steel rod 1 m long is heated by 100 K. It expands by: | 1.2 mm | 12 mm | 0.12 mm | 1.2 cm | 12 × 10^{-6} × 100.
M2#physics-u12-06-q2: A bimetallic strip bends because: | Its two metals have different expansion coefficients | Both metals contract by the same amount when heated | It becomes magnetised when its temperature changes | One of the two metals begins to melt as it is heated | Differential expansion.

## First law of thermodynamics
S: The first law is energy conservation for thermodynamic systems: the change in internal energy equals the heat supplied to the system minus the work it does. No machine can produce energy from nothing.
LV: Year 1 · Application
O: State the first law of thermodynamics with a clear sign convention
O: Calculate the change in internal energy from heat absorbed and work done
O: Apply the first law to isolated systems, cycles and free expansion
PRE: Heat and internal energy
PRE: Conservation laws
H: The law
E: ΔU = Q − W :: W = work done BY the system (physics convention)
E: dU = δQ − p dV :: quasi-static, only pV work
- Some texts write ΔU = Q + W with W done ON the system; check the convention.
- U is a state function; Q and W are not (δ denotes inexact differentials).
H: Applying it
- Isolated system: Q = W = 0 ⇒ ΔU = 0.
- Cycle: ΔU = 0 ⇒ net Q = net W.
- Free expansion into a vacuum: Q = 0, W = 0 ⇒ ΔU = 0 (an ideal gas's temperature doesn't change).
H: Perpetual motion
P: A perpetual motion machine of the first kind would produce work without consuming energy, violating the first law. None has ever worked, and patent offices refuse to examine them.
X: A gas absorbs 500 J of heat and does 200 J of work. Change in internal energy?
> ΔU = 500 − 200 = +300 J
D: phys-u12-first-law
!: Sign conventions are the main source of error; write the law with the convention you're using and stick to it.
T: First law | Energy conservation for thermodynamic systems: ΔU = Q − W, with W done by the system.
T: State function | A quantity such as U that depends only on the current state; Q and W are not.
T: Perpetual motion machine | A machine of the first kind would produce work without consuming energy, violating the first law.
SUM: The change in internal energy equals the heat supplied minus the work done by the system.
SUM: U is a state function; Q and W are not.
SUM: Sign conventions are the main source of error, so state the one you use.
EV: established | The change in internal energy equals the heat supplied minus the work done by the system.
SRC: OpenStax, University Physics Volume 2, section 3.3 "First Law of Thermodynamics" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/3-3-first-law-of-thermodynamics
SRC: OpenStax, College Physics 2e, section 15.1 "The First Law of Thermodynamics" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/15-1-the-first-law-of-thermodynamics
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: State the first law of thermodynamics. | ΔU = Q − W: internal energy change equals heat supplied minus work done by the system.
Q: What happens to an ideal gas's temperature in a free expansion? | It stays the same (no heat, no work, so ΔU = 0).
M1#physics-u12-07-q1: In a complete cycle, ΔU = ? | 0 | Q | W | Q + W | U is a state function.
M2#physics-u12-07-q2: A gas is compressed adiabatically with 300 J of work done on it. ΔU = ? | +300 J | −300 J | 0 | 600 J | Q = 0; W_{by} = −300.

## Work done by thermodynamic systems
S: A gas does work when it expands against an external pressure. On a pressure–volume diagram, this work is the area under the curve, and it depends on the path taken between two states.
LV: Year 1 · Application
O: Calculate the work done by an ideal gas in isothermal expansion
O: Explain why work depends on the path between two states
O: Identify other forms of work such as stretching a wire or charging a capacitor
PRE: First law of thermodynamics
H: Expansion work
E: W = ∫p dV :: work done by the gas
E: W = pΔV :: constant pressure
E: W = nRT ln(V_{2}/V_{1}) :: isothermal ideal gas
E: W = (p_{1}V_{1} − p_{2}V_{2})/(γ − 1) :: adiabatic ideal gas
H: Path dependence
P: Going from state A to state B by different routes (heat at constant volume then expand at constant pressure, or the reverse) gives different areas, so different work. That's why work (and heat) aren't state functions, and why cycles can produce net work.
H: Other work
- Stretching a wire: dW = F dL; magnetising: dW = μ_{0}H dM; charging a capacitor: dW = V dQ; surface: γ dA.
X: 2 mol of ideal gas expand isothermally at 300 K from 10 L to 30 L. Work done?
> W = 2 × 8.31 × 300 × ln 3 = 5.5 kJ
D: phys-u12-isothermal-work
!: Work against zero external pressure (free expansion) is zero even if the gas expands a lot.
T: Expansion work | W = ∫p dV, the work done by a gas expanding against external pressure.
T: Path dependence | Different routes between the same states give different work, so work isn't a state function.
SUM: A gas does work when it expands against an external pressure.
SUM: On a p–V diagram the work is the area under the curve and depends on the path.
SUM: Work against zero external pressure in free expansion is zero.
EV: established | A gas does work when it expands against an external pressure.
SRC: OpenStax, University Physics Volume 2, section 3.2 "Work, Heat, and Internal Energy" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/3-2-work-heat-and-internal-energy
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: How is work represented on a p–V diagram? | As the area under the process curve.
Q: Why is work path-dependent? | Different paths between the same states enclose different areas on a p–V diagram.
M1#physics-u12-08-q1: A gas expands at 2 × 10^{5} Pa from 1 L to 4 L. Work done: | 600 J | 800 J | 200 J | 6000 J | pΔV = 2 × 10^{5} × 3 × 10^{-3}.
M2#physics-u12-08-q2: Work done in a constant-volume process is: | Zero | pV | nRT | Maximum | No volume change.

## Pressure-volume diagrams
S: A p–V diagram plots a gas's state as it changes. Each point is a state; each curve is a process. Areas give work, enclosed loops give net work per cycle, and the shapes reveal the kind of process.
LV: Year 1 · Application
O: Sketch isobaric, isochoric, isothermal and adiabatic processes on a p–V diagram
O: Calculate the net work per cycle from the enclosed area
O: Distinguish clockwise engine loops from anticlockwise refrigerator loops
PRE: Work done by thermodynamic systems
H: Process shapes
- **Isobaric**: horizontal line.
- **Isochoric**: vertical line (no work).
- **Isothermal**: hyperbola pV = constant.
- **Adiabatic**: steeper curve pV^{γ} = constant.
H: Cycles
- Clockwise loop: net work done by the gas (engine).
- Anticlockwise: net work done on the gas (refrigerator, heat pump).
- Net work = enclosed area.
H: Related diagrams
P: Engineers also use T–S diagrams (area = heat) and p–h diagrams for refrigerants. Each makes particular quantities easy to read off.
X: A gas goes round a rectangle on a p–V diagram: p from 1 to 3 × 10^{5} Pa, V from 1 to 2 L, clockwise. Net work per cycle?
> Area = 2 × 10^{5} × 10^{-3} = 200 J done by the gas
D: phys-u12-pv-rectangle
!: On p–V diagrams only quasi-static (slow, near-equilibrium) processes can be drawn as lines; rapid irreversible processes have no well-defined path.
T: Isochoric | At constant volume, a vertical line on a p–V diagram with no work.
T: Quasi-static | Slow, near-equilibrium processes, the only ones that can be drawn as lines on a p–V diagram.
SUM: On a p–V diagram each point is a state and each curve a process.
SUM: Areas give work, and enclosed loops give net work per cycle.
SUM: A clockwise loop is an engine; an anticlockwise loop is a refrigerator or heat pump.
EV: established | On a p–V diagram each point is a state and each curve a process.
SRC: OpenStax, University Physics Volume 2, section 3.4 "Thermodynamic Processes" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: Which way round does an engine cycle go on a p–V diagram? | Clockwise.
Q: Which curve is steeper through a point: an isotherm or an adiabat? | The adiabat.
M1#physics-u12-09-q1: A vertical line on a p–V diagram is: | Isochoric | Isobaric | Isothermal | Adiabatic | Constant volume.
M2#physics-u12-09-q2: The net work in a cycle equals: | The enclosed area | Zero always | The area under the top curve | The pressure range | Area of the loop.

## Isothermal processes
S: In an isothermal process the temperature stays constant. For an ideal gas this means internal energy doesn't change, so all the heat absorbed is turned into work (or vice versa).
LV: Year 1 · Application
O: Explain why all heat absorbed in an isothermal ideal-gas process becomes work
O: Calculate the heat released when a gas is compressed isothermally
O: Identify examples of isothermal processes
PRE: Pressure-volume diagrams
H: Ideal gas
E: pV = constant (Boyle's law)
E: ΔU = 0 ⇒ Q = W = nRT ln(V_{2}/V_{1})
E: ΔS = nR ln(V_{2}/V_{1})
- Needs slow processes in good thermal contact with a reservoir.
H: Examples
- Slow compression of air in a bicycle pump left to cool.
- Phase changes at constant pressure (boiling at 100 °C) are isothermal.
- Carnot cycle's heat-exchange strokes.
X: 1 mol of gas at 300 K is compressed isothermally to half its volume. Heat released?
> W = RT ln(1/2) = 8.31 × 300 × (−0.693) = −1.73 kJ (work done on the gas)
> Q = −1.73 kJ: 1.73 kJ released to the reservoir
!: Isothermal doesn't mean no heat flows; heat must flow to keep the temperature constant. It means ΔT = 0.
P: **Investigate with the lab.** Halve the volume at fixed temperature and watch the pressure double: an isothermal change.
IX: gas
T: Isothermal | At constant temperature, ΔT = 0.
T: Boyle's law | pV = constant for an ideal gas at constant temperature.
SUM: In an isothermal process the temperature stays constant.
SUM: For an ideal gas internal energy doesn't change, so Q = W = nRT ln(V2/V1).
SUM: Isothermal doesn't mean no heat flows; heat must flow to keep the temperature constant.
EV: established | In an isothermal process the temperature stays constant.
SRC: OpenStax, University Physics Volume 2, section 3.4 "Thermodynamic Processes" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes
SRC: OpenStax, College Physics 2e, section 15.2 "The First Law of Thermodynamics and Some Simple Processes" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/15-2-the-first-law-of-thermodynamics-and-some-simple-processes
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: For an isothermal ideal-gas process, how are Q and W related? | Q = W, since ΔU = 0.
Q: What law describes an isothermal ideal gas? | Boyle's law, pV = constant.
M1#physics-u12-10-q1: A gas is compressed isothermally. Its pressure: | Increases inversely with volume | Stays constant as the volume falls | Decreases in proportion to volume | Doubles, whatever the volume change | pV = constant.
M2#physics-u12-10-q2: Isothermal processes require: | Slow change with good thermal contact | No heat flow into or out of the gas | Rapid change, before heat can flow | Perfect insulation around the gas | Heat must flow to maintain T.
M2#physics-u12-10-q3: In an isothermal compression of an ideal gas, what stays constant? | The temperature and the product pV | The pressure | The volume | The internal energy only rises | Isothermal means constant temperature, so pV is constant.

## Adiabatic processes
S: In an adiabatic process no heat enters or leaves. Compressing a gas adiabatically heats it; expanding cools it. This explains diesel ignition, cloud formation and why air cools as it rises.
LV: Year 1 · Application
O: Use pV^γ = constant for adiabatic ideal-gas processes
O: Calculate the final temperature after adiabatic compression
O: Explain diesel ignition and the dry adiabatic lapse rate
PRE: Isothermal processes
H: Ideal gas
E: pV^{γ} = constant; TV^{γ−1} = constant; T^{γ}p^{1−γ} = constant
E: γ = C_{p}/C_{V} :: 5/3 monatomic, 7/5 diatomic
E: W = −ΔU = nC_{V}(T_{1} − T_{2})
H: Real-world adiabats
- Fast processes (sound waves, engine strokes) are nearly adiabatic: no time for heat to flow.
- **Diesel engines**: compression ratio ~20:1 heats air above 500 °C, igniting fuel without spark plugs.
- **Atmosphere**: rising dry air cools at ~9.8 K per km (dry adiabatic lapse rate); moist air cools more slowly (~5–6 K per km) because condensation releases latent heat.
- **Foehn winds**: air descending a mountain warms adiabatically.
X: Air (γ = 1.4) at 300 K is compressed adiabatically by a factor of 20. Final temperature?
> T_{2} = 300 × 20^{0.4} = 300 × 3.31 = 994 K (721 °C)
D: phys-u12-adiabat-isotherm
!: Adiabatic isn't the same as isothermal: temperature changes even though no heat flows.
T: Adiabatic | A process in which no heat enters or leaves.
T: Lapse rate | The cooling of rising air, about 9.8 K per km for dry air.
SUM: In an adiabatic process no heat enters or leaves.
SUM: Compressing a gas adiabatically heats it; expanding it cools it.
SUM: Fast processes such as sound waves and engine strokes are nearly adiabatic.
EV: established | In an adiabatic process no heat enters or leaves.
SRC: OpenStax, University Physics Volume 2, section 3.6 "Adiabatic Processes for an Ideal Gas" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/3-6-adiabatic-processes-for-an-ideal-gas
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: Why does air cool when it rises? | It expands adiabatically as pressure falls, doing work at the expense of internal energy.
Q: How does a diesel engine ignite its fuel? | Rapid adiabatic compression heats the air above the fuel's ignition temperature.
M1#physics-u12-11-q1: In an adiabatic expansion, the gas temperature: | Falls | Rises | Stays constant | Doubles | Work done from internal energy.
M2#physics-u12-11-q2: For a monatomic ideal gas, γ = : | 5/3 | 7/5 | 4/3 | 1 | C_{p}/C_{V} = (5/2)/(3/2).

## Isobaric and isochoric processes
S: In an isobaric process the pressure is constant; in an isochoric one the volume is constant. Heating at constant pressure does work as the gas expands; heating at constant volume puts all the heat into internal energy.
LV: Year 1 · Application
O: Compare isobaric and isochoric heating of a gas
O: Calculate Q, W and ΔU for heating at constant pressure
O: Explain Mayer's relation Cp − CV = R
PRE: Pressure-volume diagrams
PRE: Specific heat capacity
H: Isobaric (constant p)
E: V/T = constant (Charles's law)
E: W = pΔV; Q = nC_{p}ΔT; ΔU = nC_{V}ΔT
- Examples: heating gas under a free piston; boiling water in an open pan.
H: Isochoric (constant V)
E: p/T = constant (Gay-Lussac's law)
E: W = 0; Q = ΔU = nC_{V}ΔT
- Examples: heating a sealed rigid container (pressure cooker before venting, aerosol can in a fire).
H: Mayer's relation
E: C_{p} − C_{V} = R (per mole, ideal gas)
P: The difference is exactly the work done at constant pressure per kelvin per mole: pΔV = RΔT. Measuring γ (from sound speed or Clément–Desormes experiments) tells you about molecular degrees of freedom.
X: 2 mol of diatomic gas (C_{V} = 5R/2) are heated by 50 K at constant pressure. Find Q, W, ΔU.
> ΔU = 2 × 2.5 × 8.31 × 50 = 2.08 kJ
> W = nRΔT = 0.83 kJ; Q = 2.91 kJ
D: phys-u12-isobaric-split
!: Aerosol cans warn against heating because isochoric heating raises pressure in proportion to absolute temperature.
T: Isobaric | At constant pressure, with V/T constant (Charles's law).
T: Mayer's relation | Cp − CV = R per mole for an ideal gas.
SUM: In an isobaric process the pressure is constant; in an isochoric one the volume is constant.
SUM: Heating at constant pressure does work as the gas expands; at constant volume all the heat goes into internal energy.
SUM: Isochoric heating raises pressure in proportion to absolute temperature.
EV: established | In an isobaric process the pressure is constant; in an isochoric one the volume is constant.
SRC: OpenStax, University Physics Volume 2, section 3.4 "Thermodynamic Processes" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/3-4-thermodynamic-processes
SRC: OpenStax, College Physics 2e, section 15.2 "The First Law of Thermodynamics and Some Simple Processes" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/15-2-the-first-law-of-thermodynamics-and-some-simple-processes
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: Why does heating at constant pressure need more heat than at constant volume? | Some of the heat goes into work as the gas expands.
Q: State Charles's law. | At constant pressure, V/T is constant.
M1#physics-u12-12-q1: In an isochoric process the work done is: | Zero | pV | nRΔT | Q | No volume change.
M2#physics-u12-12-q2: A sealed can at 300 K and 2 atm is heated to 450 K. New pressure: | 3 atm | 2 atm | 4.5 atm | 1.3 atm | p ∝ T.

## Heat engines
S: A heat engine takes heat from a hot source, converts part of it to work, and rejects the rest to a cold sink. The second law forbids converting all the heat to work, so some must always be discarded.
LV: Year 1 · Application
O: Describe a heat engine taking heat from a hot source and rejecting heat to a cold sink
O: Calculate the efficiency of a power station and the heat it rejects
O: Explain why some heat must always be discarded
PRE: First law of thermodynamics
H: The engine
E: W = Q_{h} − Q_{c}
E: η = W/Q_{h} = 1 − Q_{c}/Q_{h}
- Working substance goes round a cycle (ΔU = 0).
- Examples: steam turbines (Rankine cycle), petrol (Otto), diesel, gas turbines (Brayton), Stirling engines.
H: Real efficiencies
- Car petrol engine ~25–35%; diesel ~35–45%; combined-cycle gas power station ~60%; coal ~40%; nuclear ~33%.
- The Carnot limit sets the maximum for given temperatures.
H: Historical impact
P: Carnot (1824) asked how much work a steam engine could get from heat, decades before energy conservation was understood. His answer, that efficiency depends only on the reservoir temperatures, became the second law and the concept of entropy.
X: A power station takes in 2500 MW of heat and outputs 1000 MW of electricity. Efficiency and heat rejected?
> η = 40%
> Q_{c} = 1500 MW to cooling towers or a river
D: phys-u12-power-station
!: The "waste" heat isn't a design failure that better engineering can eliminate; the second law requires some.
T: Heat engine | A device that takes heat from a hot source, converts part to work and rejects the rest to a cold sink.
T: Efficiency | η = W/Qh = 1 − Qc/Qh.
SUM: A heat engine converts part of the heat from a hot source to work and rejects the rest to a cold sink.
SUM: The second law forbids converting all the heat to work.
SUM: The waste heat isn't a design failure; the second law requires some.
EV: established | A heat engine converts part of the heat from a hot source to work and rejects the rest to a cold sink.
SRC: OpenStax, University Physics Volume 2, section 4.2 "Heat Engines" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/4-2-heat-engines
SRC: OpenStax, College Physics 2e, section 15.3 "Introduction to the Second Law of Thermodynamics: Heat Engines and Their Efficiency" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/15-3-introduction-to-the-second-law-of-thermodynamics-heat-engines-and-their-efficiency
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: Why must a heat engine reject heat? | The second law forbids converting heat entirely into work in a cycle.
Q: Define the efficiency of a heat engine. | η = W/Q_{h}, the useful work divided by heat taken in.
M1#physics-u12-13-q1: An engine takes 1000 J and rejects 700 J. Efficiency: | 30% | 70% | 43% | 100% | W = 300 J.
M2#physics-u12-13-q2: Combined-cycle power stations are more efficient because: | They use the exhaust heat of a gas turbine to run a steam turbine | They burn less fuel for each unit of heat released in the turbine | They need no cold sink at all, so no heat is rejected anywhere | They break the Carnot limit by running two engines at once | Two cycles in series.

## Refrigerators and heat pumps
S: Refrigerators and heat pumps run a heat engine backwards: work drives heat from a cold place to a hot one. A fridge cools its inside; a heat pump warms a house using heat drawn from cold outside air or ground.
LV: Year 1 · Application
O: Explain how refrigerators and heat pumps run a heat engine backwards
O: Calculate the maximum coefficient of performance of a heat pump
O: Describe the stages of a vapour-compression cycle
PRE: Heat engines
H: Coefficients of performance
E: COP_{fridge} = Q_{c}/W
E: COP_{HP} = Q_{h}/W = COP_{fridge} + 1
E: COP_{HP,max} = T_{h}/(T_{h} − T_{c}) :: Carnot limit
H: How a vapour-compression cycle works
- Compressor raises refrigerant pressure and temperature.
- Condenser (hot side) releases heat; refrigerant liquefies.
- Expansion valve drops pressure; refrigerant cools.
- Evaporator (cold side) absorbs heat; refrigerant boils.
H: Why heat pumps matter
P: A heat pump with COP 3 delivers 3 kWh of heat per kWh of electricity: 300% "efficiency", by moving existing heat rather than generating it. This makes them central to decarbonising heating. COP falls as the outside temperature drops.
X: A heat pump moves heat from 0 °C outdoors to 35 °C radiators. Maximum COP?
> T_{h}/(T_{h} − T_{c}) = 308/35 = 8.8
> Real systems reach ~3–4
!: A fridge with its door open heats the kitchen: it rejects Q_{c} + W, more than it removes.
T: Coefficients of performance | COP: heat moved per unit work, Qc/W for a fridge and Qh/W for a heat pump.
T: Evaporator | The cold side of a vapour-compression cycle, where refrigerant absorbs heat and boils.
SUM: Refrigerators and heat pumps use work to drive heat from a cold place to a hot one.
SUM: A heat pump with COP 3 delivers 3 kWh of heat per kWh of electricity by moving existing heat.
SUM: A fridge with its door open heats the kitchen.
EV: established | Refrigerators and heat pumps use work to drive heat from a cold place to a hot one.
SRC: OpenStax, University Physics Volume 2, section 4.3 "Refrigerators and Heat Pumps" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/4-3-refrigerators-and-heat-pumps
SRC: OpenStax, College Physics 2e, section 15.5 "Applications of Thermodynamics: Heat Pumps and Refrigerators" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/15-5-applications-of-thermodynamics-heat-pumps-and-refrigerators
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: What is the coefficient of performance of a heat pump? | Heat delivered divided by work input.
Q: Why can a heat pump's COP exceed 1? | It moves heat rather than creating it; the heat delivered includes heat taken from outside.
M1#physics-u12-14-q1: A fridge removes 300 J using 100 J of work. COP: | 3 | 4 | 0.33 | 1 | Q_{c}/W.
M2#physics-u12-14-q2: A heat pump's COP is highest when: | The temperature difference is small | The outside air is very cold | The radiators are very hot | It is working at full power | Carnot COP ∝ 1/ΔT.

## Thermal efficiency
S: Thermal efficiency measures how much of the heat put into an engine becomes useful work. It's limited fundamentally by the Carnot bound and practically by friction, heat leaks, incomplete combustion and finite-rate heat transfer.
LV: Year 1 · Evaluation
O: Compare Carnot and Curzon–Ahlborn efficiencies for a power plant
O: Explain why real engines trade efficiency for power
O: Describe ways of raising thermal efficiency
PRE: Heat engines
H: Measures
E: η = W/Q_{in}
E: η_{Carnot} = 1 − T_{c}/T_{h}
E: η_{II} = η/η_{Carnot} :: second-law (exergy) efficiency
E: η_{CA} = 1 − √(T_{c}/T_{h}) :: Curzon–Ahlborn efficiency at maximum power
H: Raising efficiency
- Raise T_{h} (better turbine materials, supercritical steam) or lower T_{c}.
- Recover waste heat (combined cycles, combined heat and power, which reaches ~80% overall use).
- Reduce friction and heat losses.
H: Maximum power vs efficiency
P: An engine at Carnot efficiency must run infinitely slowly, giving zero power. Real engines trade efficiency for power. The Curzon–Ahlborn efficiency, 1 − √(T_{c}/T_{h}), predicts real power stations' efficiencies surprisingly well.
X: A plant runs between 838 K and 298 K. Compare Carnot and Curzon–Ahlborn efficiencies.
> Carnot: 1 − 298/838 = 64%
> CA: 1 − √0.356 = 40%, close to typical observed ~40%
!: Efficiency figures for electric cars and power stations aren't comparable without including the efficiency of generating the electricity.
T: Thermal efficiency | The fraction of heat put into an engine that becomes useful work, η = W/Qin.
T: Curzon–Ahlborn efficiency | 1 − √(Tc/Th), the efficiency at maximum power.
SUM: Thermal efficiency measures how much heat put into an engine becomes useful work.
SUM: It is limited by the Carnot bound and by friction, heat leaks and finite-rate heat transfer.
SUM: An engine at Carnot efficiency must run infinitely slowly, giving zero power.
EV: established | Thermal efficiency measures how much heat put into an engine becomes useful work.
SRC: OpenStax, College Physics 2e, section 15.3 "Introduction to the Second Law of Thermodynamics: Heat Engines and Their Efficiency" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/15-3-introduction-to-the-second-law-of-thermodynamics-heat-engines-and-their-efficiency
SRC: OpenStax, University Physics Volume 2, section 4.2 "Heat Engines" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/4-2-heat-engines
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: What is the Curzon–Ahlborn efficiency? | The efficiency at maximum power for an endoreversible engine: 1 − √(T_{c}/T_{h}).
Q: Why can't real engines reach Carnot efficiency? | Carnot efficiency requires infinitely slow reversible operation, giving zero power; friction and heat leaks also reduce it.
M1#physics-u12-15-q1: Raising the hot reservoir temperature: | Increases maximum efficiency | Decreases maximum efficiency | Has no effect on efficiency | Makes the efficiency exactly 1 | 1 − T_{c}/T_{h}.
M2#physics-u12-15-q2: Combined heat and power improves overall efficiency by: | Using the rejected heat for heating | Exceeding the Carnot efficiency limit | Removing the need for a cold sink | Burning more fuel at a higher temperature | Waste heat becomes useful.

## Second law of thermodynamics
S: The second law says heat flows spontaneously only from hot to cold, and no cyclic process can turn heat entirely into work. Equivalently, the entropy of an isolated system never decreases. It gives time its direction.
LV: Year 1 · Foundation
O: State the Kelvin–Planck, Clausius and entropy statements of the second law
O: Explain why a ship can't power itself from ocean heat alone
O: Discuss the statistical view of the second law
PRE: Heat engines
H: Classic statements
- **Kelvin–Planck**: no cyclic engine can take heat from one reservoir and convert it entirely to work.
- **Clausius**: no cyclic device can transfer heat from cold to hot with no other effect.
- **Entropy**: ΔS_{isolated} ≥ 0.
- All three are equivalent: violating one lets you violate the others.
H: Consequences
- Maximum engine efficiency (Carnot).
- Irreversibility: friction, mixing, heat flow across finite ΔT all create entropy.
- The arrow of time: we remember the past, not the future; eggs break but don't unbreak.
H: Statistical view
P: The second law is overwhelmingly probable rather than absolute: there are vastly more disordered microstates than ordered ones. For 10^{23} particles, a spontaneous decrease of entropy is so improbable it never happens in practice, though small fluctuations are measurable in tiny systems (fluctuation theorems).
X: Why can't a ship power itself by extracting heat from the ocean and turning it all into work?
> That would take heat from a single reservoir and convert it entirely to work
> It violates Kelvin–Planck (a perpetual motion machine of the second kind)
!: Local entropy can decrease (living things, fridges) if more entropy is produced elsewhere.
T: Kelvin–Planck | No cyclic engine can take heat from one reservoir and convert it entirely to work.
T: Clausius | No cyclic device can transfer heat from cold to hot with no other effect.
T: Arrow of time | The direction of time given by the second law.
SUM: Heat flows spontaneously only from hot to cold, and no cyclic process can turn heat entirely into work.
SUM: The entropy of an isolated system never decreases.
SUM: Local entropy can decrease if more entropy is produced elsewhere.
EV: established | Heat flows spontaneously only from hot to cold, and no cyclic process can turn heat entirely into work.
SRC: OpenStax, University Physics Volume 2, section 4.4 "Statements of the Second Law of Thermodynamics" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/4-4-statements-of-the-second-law-of-thermodynamics
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: State the Clausius form of the second law. | Heat can't flow from cold to hot by itself, with no other effect.
Q: Is the second law absolute? | It's statistical: decreases are possible but astronomically unlikely for large systems.
M1#physics-u12-16-q1: Which is impossible? | An engine converting all heat from one reservoir into work in a cycle | A heat pump delivering more heat to a house than the work it uses | A fridge cooling its contents to well below room temperature | An engine with 30% efficiency between two reservoirs at 300 K and 600 K | Kelvin–Planck.
M2#physics-u12-16-q2: A living cell decreases its own entropy. This is allowed because: | It increases the entropy of its surroundings more | The second law doesn't apply to life | It's not a closed system so entropy can't be defined | Cells are reversible | Total entropy still increases.

## Entropy
S: Entropy measures how many microscopic arrangements correspond to a system's macroscopic state, or equivalently how much energy is dispersed and unavailable for work. Isolated systems evolve towards maximum entropy.
LV: Year 1 · Application
O: Define entropy in the Clausius and Boltzmann forms
O: Calculate the entropy change when ice melts
O: Explain Landauer's principle and Maxwell's demon
PRE: Second law of thermodynamics
H: Definitions
E: dS = δQ_{rev}/T :: Clausius (thermodynamic)
E: S = k_{B} ln Ω :: Boltzmann (statistical)
E: S = −k_{B}Σp_{i} ln p_{i} :: Gibbs
- Units J K^{-1}; a state function.
H: Calculating ΔS
- Heating: ΔS = mc ln(T_{2}/T_{1}).
- Phase change: ΔS = mL/T.
- Ideal gas: ΔS = nC_{V} ln(T_{2}/T_{1}) + nR ln(V_{2}/V_{1}).
- Mixing two different gases: ΔS = −nR Σx_{i} ln x_{i} > 0.
H: Entropy and information
P: Shannon's information entropy has the same form as Gibbs'. Landauer's principle: erasing one bit of information dissipates at least k_{B}T ln 2 of heat. This resolved the paradox of Maxwell's demon: the demon must erase its memory, generating the entropy it seemed to remove.
X: 1 kg of ice melts at 273 K. Entropy change?
> ΔS = 334 000/273 = 1220 J K^{-1}
!: "Disorder" is a loose description; the precise meaning is the number of accessible microstates (or spread of energy).
T: Entropy | A measure of how many microscopic arrangements correspond to a macroscopic state, S = kB ln Ω.
T: Landauer's principle | Erasing one bit of information dissipates at least kBT ln 2 of heat.
T: Microstates | Microscopic arrangements of a system; entropy counts those accessible.
SUM: Entropy measures how many microscopic arrangements correspond to a macroscopic state.
SUM: Isolated systems evolve towards maximum entropy.
SUM: Disorder is a loose description; the precise meaning is the number of accessible microstates.
EV: established | Entropy measures how many microscopic arrangements correspond to a macroscopic state.
SRC: OpenStax, University Physics Volume 2, section 4.6 "Entropy" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/4-6-entropy
SRC: OpenStax, University Physics Volume 2, section 4.7 "Entropy on a Microscopic Scale" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/4-7-entropy-on-a-microscopic-scale
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: State Boltzmann's entropy formula. | S = k_{B} ln Ω.
Q: What is Landauer's principle? | Erasing a bit of information dissipates at least k_{B}T ln 2 of heat.
M1#physics-u12-17-q1: Heat Q flows from a hot body at T_{h} to a cold body at T_{c}. Total entropy change: | Q/T_{c} − Q/T_{h} > 0 | Zero, since heat is conserved | Q/T_{h} − Q/T_{c} < 0 | Q/T_{h} only | The cold body gains more entropy than the hot loses.
M2#physics-u12-17-q2: The entropy change when 2 mol of ideal gas double their volume isothermally: | 2R ln 2 | R ln 2 | 0 | 2R | nR ln(V_{2}/V_{1}).

## Reversible and irreversible processes
S: A reversible process can be undone exactly, leaving no change anywhere; it happens through a sequence of equilibrium states and creates no entropy. All real processes are irreversible to some degree.
LV: Year 1 · Evaluation
O: State the conditions a reversible process requires
O: Identify sources of irreversibility
O: Calculate the entropy change in free expansion using a reversible path
PRE: Entropy
H: Reversibility requires
- Quasi-static change (infinitely slow).
- No friction or other dissipation.
- Heat transfer only across infinitesimal temperature differences.
H: Sources of irreversibility
- Friction, viscosity, electrical resistance.
- Heat flow across finite temperature differences.
- Free expansion, mixing, chemical reactions far from equilibrium.
- Inelastic deformation.
E: ΔS_{total} = 0 (reversible); ΔS_{total} > 0 (irreversible)
H: Why reversible processes matter
P: They're ideal limits: they give maximum work from engines and minimum work for refrigerators. Calculating entropy changes uses an imagined reversible path between the same end states, because entropy is a state function.
X: Find the entropy change of a gas in free expansion from V to 2V (1 mol).
> Free expansion is irreversible (no heat flows), but S is a state function
> Use a reversible isothermal path: ΔS = R ln 2 = 5.8 J K^{-1}
!: Q = 0 doesn't imply ΔS = 0 for an irreversible process; dS = δQ/T only holds for reversible heat.
T: Reversible process | A process that can be undone exactly, through a sequence of equilibrium states, creating no entropy.
T: Irreversible | Creating entropy, as all real processes do to some degree.
SUM: A reversible process can be undone exactly and creates no entropy; all real processes are irreversible to some degree.
SUM: Friction, heat flow across finite temperature differences, free expansion and mixing cause irreversibility.
SUM: Entropy changes are calculated along an imagined reversible path because entropy is a state function.
EV: established | A reversible process can be undone exactly and creates no entropy; all real processes are irreversible to some degree.
SRC: OpenStax, University Physics Volume 2, section 4.1 "Reversible and Irreversible Processes" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/4-1-reversible-and-irreversible-processes
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: What makes a process reversible? | It proceeds through equilibrium states with no dissipation, so it can be undone with no net change anywhere.
Q: How do you calculate ΔS for an irreversible process? | Use any reversible path between the same initial and final states.
M1#physics-u12-18-q1: Which is irreversible? | Friction heating a block | Very slow isothermal expansion | An ideal Carnot cycle | Infinitely slow compression | Dissipation.
M2#physics-u12-18-q2: In a reversible process, total entropy of system plus surroundings: | Stays constant | Increases | Decreases | Is undefined | No entropy generated.

## Carnot cycle
S: The Carnot cycle is the ideal reversible engine: two isothermal and two adiabatic steps between a hot and a cold reservoir. No engine working between the same temperatures can be more efficient.
LV: Year 1 · Application
O: Describe the four steps of the Carnot cycle
O: Calculate the maximum efficiency of an engine between two temperatures
O: Explain Carnot's theorem
PRE: Reversible and irreversible processes
PRE: Adiabatic processes
H: The four steps
- Isothermal expansion at T_{h}: absorb Q_{h}.
- Adiabatic expansion: cool from T_{h} to T_{c}.
- Isothermal compression at T_{c}: reject Q_{c}.
- Adiabatic compression: warm back to T_{h}.
E: Q_{c}/Q_{h} = T_{c}/T_{h}
E: η_{Carnot} = 1 − T_{c}/T_{h}
H: Carnot's theorem
P: All reversible engines between the same two reservoirs have the same efficiency, and no engine is more efficient. If one were, running it with a reversed Carnot engine would move heat from cold to hot for free. This lets us define the thermodynamic temperature scale independent of any substance.
X: Maximum efficiency of an engine between 500 °C and 20 °C?
> η = 1 − 293/773 = 62%
D: phys-u12-carnot-cycle
!: Use kelvin, not Celsius, in Carnot's formula.
T: Carnot cycle | The ideal reversible engine of two isothermal and two adiabatic steps between hot and cold reservoirs.
T: Carnot's theorem | All reversible engines between the same two reservoirs have the same efficiency, and none is more efficient.
SUM: The Carnot cycle is the ideal reversible engine of two isothermal and two adiabatic steps.
SUM: No engine working between the same temperatures can be more efficient, η = 1 − Tc/Th.
SUM: Use kelvin, not Celsius, in Carnot's formula.
EV: established | The Carnot cycle is the ideal reversible engine of two isothermal and two adiabatic steps.
SRC: OpenStax, University Physics Volume 2, section 4.5 "The Carnot Cycle" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle
SRC: OpenStax, College Physics 2e, section 15.4 "Carnot’s Perfect Heat Engine: The Second Law of Thermodynamics Restated" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/15-4-carnots-perfect-heat-engine-the-second-law-of-thermodynamics-restated
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: What are the four steps of the Carnot cycle? | Isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression.
Q: State Carnot's theorem. | No engine operating between two reservoirs can be more efficient than a reversible one, and all reversible engines between them are equally efficient.
M1#physics-u12-19-q1: Carnot efficiency between 400 K and 300 K: | 25% | 75% | 33% | 100% | 1 − 300/400.
M2#physics-u12-19-q2: To reach 100% Carnot efficiency you'd need: | A cold reservoir at 0 K | Infinite T_{h} only | No friction only | A larger engine | 1 − T_{c}/T_{h} = 1 requires T_{c} = 0.

## Thermodynamic potentials
S: Thermodynamic potentials (U, H, F, G) are energy-like state functions, each natural for different controlled conditions. The right potential tells you the useful work available and the direction of spontaneous change.
LV: Year 1 · Application
O: Identify the four potentials U, H, F and G and their natural variables
O: Explain the minimum principles for each set of fixed conditions
O: Use derivatives of the potentials, such as p = −(∂F/∂V)T, to give other quantities
PRE: Entropy
PRE: First law of thermodynamics
H: The four potentials
E: U :: dU = T dS − p dV (natural variables S, V)
E: H = U + pV :: dH = T dS + V dp (S, p)
E: F = U − TS :: dF = −S dT − p dV (T, V)
E: G = H − TS :: dG = −S dT + V dp (T, p)
- Related by Legendre transforms that swap a variable for its conjugate.
H: Minimum principles
- Fixed S and V: U is minimised at equilibrium.
- Fixed T and V: F is minimised.
- Fixed T and p: G is minimised (most chemistry and biology).
H: Uses
- Derivatives give other quantities: S = −(∂F/∂T)_{V}, p = −(∂F/∂V)_{T}, V = (∂G/∂p)_{T}.
- Statistical mechanics connects them to the partition function: F = −k_{B}T ln Z.
X: From F = −k_{B}T ln Z, how do you get pressure?
> p = −(∂F/∂V)_{T} = k_{B}T (∂ln Z/∂V)_{T}
> For an ideal gas Z ∝ V^{N}, giving pV = Nk_{B}T
!: Each potential is useful only with its natural variables held fixed; using G for a constant-volume process gives the wrong criterion.
T: Thermodynamic potentials | Energy-like state functions U, H, F and G, each natural for different controlled conditions.
T: Legendre transforms | Transforms relating the potentials by swapping a variable for its conjugate.
T: Natural variables | The variables each potential is useful with, such as S and V for U.
SUM: Thermodynamic potentials are energy-like state functions, each natural for different conditions.
SUM: At fixed T and p, G is minimised at equilibrium, as in most chemistry and biology.
SUM: Each potential is useful only with its natural variables held fixed.
EV: established | Thermodynamic potentials are energy-like state functions, each natural for different conditions.
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
SRC: Reif F., Fundamentals of Statistical and Thermal Physics, McGraw-Hill | secondary | 1965
Q: Which potential is minimised at constant temperature and pressure? | The Gibbs free energy G.
Q: How are the potentials related mathematically? | By Legendre transformations.
M1#physics-u12-20-q1: Helmholtz free energy is: | U − TS | H − TS | U + pV | U − pV | Definition.
M2#physics-u12-20-q2: The partition function gives F through: | F = −k_{B}T ln Z | F = k_{B}T Z | F = ln Z | F = −Z/k_{B}T | Bridge between statistical and thermal physics.

## Enthalpy
S: Enthalpy H = U + pV is the energy-like quantity whose change equals the heat absorbed at constant pressure. Chemists use it for reaction heats, engineers for flowing fluids in turbines and refrigerators.
LV: Year 1 · Application
O: Define enthalpy and relate its change to heat at constant pressure
O: Calculate the heat from burning methane
O: Explain throttling and the Joule–Thomson effect
PRE: Thermodynamic potentials
H: Properties
E: ΔH = Q_{p} :: heat at constant pressure
E: dH = T dS + V dp
E: C_{p} = (∂H/∂T)_{p}
- Negative ΔH: exothermic; positive: endothermic.
- Hess's law: ΔH for a reaction is path-independent.
H: Flow processes
P: For steady flow through a device (turbine, compressor, nozzle, valve), energy balance per kg is Δh + Δ(v^{2}/2) + gΔz = q − w_{shaft}. The pV term accounts for the work of pushing fluid in and out. Throttling (a valve) is isenthalpic: h stays constant.
H: Joule–Thomson effect
P: Throttling a real gas changes its temperature at constant enthalpy. Below the inversion temperature (nitrogen ~620 K; hydrogen ~200 K; helium ~40 K), gases cool on expansion, which is how air and nitrogen are liquefied (Linde process).
X: Combustion of methane: ΔH = −890 kJ mol^{-1}. Heat from burning 1 kg?
> 1000/16 = 62.5 mol
> 62.5 × 890 = 55.6 MJ
!: Enthalpy isn't "heat content"; ΔH equals heat only for constant-pressure processes with only pV work.
T: Enthalpy | H = U + pV, whose change equals the heat absorbed at constant pressure.
T: Exothermic | Having negative ΔH; endothermic has positive ΔH.
T: Joule–Thomson effect | The temperature change of a real gas throttled at constant enthalpy.
SUM: Enthalpy H = U + pV changes by the heat absorbed at constant pressure.
SUM: Throttling is isenthalpic, and below the inversion temperature gases cool on expansion.
SUM: Enthalpy isn't heat content; ΔH equals heat only at constant pressure with only pV work.
EV: established | Enthalpy H = U + pV changes by the heat absorbed at constant pressure.
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
SRC: Reif F., Fundamentals of Statistical and Thermal Physics, McGraw-Hill | secondary | 1965
Q: What is enthalpy? | H = U + pV; its change equals the heat absorbed at constant pressure.
Q: What is conserved in a throttling process? | Enthalpy.
M1#physics-u12-21-q1: An exothermic reaction has: | ΔH < 0 | ΔH > 0 | ΔH = 0 | ΔS = 0 | Heat released.
M2#physics-u12-21-q2: Helium only cools on Joule–Thomson expansion below about: | 40 K | 300 K | 620 K | 4 K | Its inversion temperature is low.

## Helmholtz free energy
S: The Helmholtz free energy F = U − TS is the maximum work a system can do at constant temperature. At fixed temperature and volume, systems evolve to minimise F, balancing low energy against high entropy.
LV: Year 1 · Application
O: Define the Helmholtz free energy as the maximum work at constant temperature
O: Explain how minimising F balances low energy against high entropy
O: Explain the entropic restoring force in rubber
PRE: Thermodynamic potentials
H: Properties
E: F = U − TS; dF = −S dT − p dV
E: W_{max} = −ΔF :: isothermal process
E: F = −k_{B}T ln Z :: statistical mechanics
- Spontaneous at fixed T and V if ΔF < 0.
H: Energy vs entropy
P: At low T, the U term dominates: systems order (crystals form, magnets align). At high T, −TS dominates: disorder wins (melting, demagnetisation). Phase transitions happen where the two balance.
H: Applications
- Elasticity of rubber: F decreases when chains are less stretched because entropy increases, giving an entropic restoring force (rubber bands warm when stretched).
- Solid-state physics and statistical mechanics calculations are usually done via F(T, V).
X: Why does a stretched rubber band contract when heated (unlike most materials)?
> Rubber's tension is mostly entropic: f ≈ −T(∂S/∂L)_{T}
> Higher T increases the tension, so a loaded band shortens
!: "Free" means available for work, not costless.
T: Helmholtz free energy | F = U − TS, the maximum work a system can do at constant temperature.
T: Entropic restoring force | A force from entropy increasing as chains are less stretched, as in rubber.
SUM: The Helmholtz free energy F = U − TS is the maximum work a system can do at constant temperature.
SUM: At fixed temperature and volume, systems minimise F, balancing low energy against high entropy.
SUM: Free means available for work, not costless.
EV: established | The Helmholtz free energy F = U − TS is the maximum work a system can do at constant temperature.
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
SRC: Reif F., Fundamentals of Statistical and Thermal Physics, McGraw-Hill | secondary | 1965
Q: What does −ΔF represent at constant temperature? | The maximum work obtainable from the system.
Q: Why does a rubber band's tension increase with temperature? | Its elasticity is entropic: tension ∝ T.
M1#physics-u12-22-q1: At fixed T and V, equilibrium minimises: | F | G | H | S | Helmholtz.
M2#physics-u12-22-q2: High temperature favours states with: | High entropy | Low entropy | Low energy only | Zero energy | −TS dominates.

## Gibbs free energy
S: The Gibbs free energy G = H − TS decides whether a process happens spontaneously at constant temperature and pressure, the conditions of most chemistry and biology. Reactions go downhill in G.
LV: Year 1 · Application
O: Use ΔG = ΔH − TΔS to decide whether a process is spontaneous
O: Calculate the melting temperature of ice from ΔH and ΔS
O: Explain how cells couple unfavourable reactions to ATP hydrolysis
PRE: Enthalpy
PRE: Helmholtz free energy
H: Properties
E: G = H − TS; dG = −S dT + V dp
E: ΔG = ΔH − TΔS
E: ΔG° = −RT ln K :: link to the equilibrium constant
- ΔG < 0 spontaneous; ΔG = 0 equilibrium; ΔG > 0 non-spontaneous.
- −ΔG = maximum non-expansion work (e.g. electrical: ΔG = −nFE in a cell).
H: Four cases
- ΔH < 0, ΔS > 0: always spontaneous.
- ΔH > 0, ΔS < 0: never.
- ΔH < 0, ΔS < 0: spontaneous at low T (freezing).
- ΔH > 0, ΔS > 0: spontaneous at high T (melting, boiling, dissolving some salts).
H: Life
P: Cells drive unfavourable reactions (building proteins, ΔG > 0) by coupling them to ATP hydrolysis (ΔG ≈ −50 kJ mol^{-1} in the cell). Batteries and fuel cells turn ΔG directly into electrical work.
X: At what temperature does ice melt, given ΔH = 6.01 kJ mol^{-1}, ΔS = 22.0 J mol^{-1} K^{-1}?
> ΔG = 0 ⇒ T = ΔH/ΔS = 6010/22.0 = 273 K
D: phys-u12-gibbs-melting
!: ΔG < 0 tells you a reaction can happen, not how fast. Diamond turning into graphite is spontaneous but immeasurably slow.
T: Gibbs free energy | G = H − TS, which decides whether a process is spontaneous at constant temperature and pressure.
T: Spontaneous | Able to happen without outside driving, when ΔG < 0.
SUM: The Gibbs free energy G = H − TS decides spontaneity at constant temperature and pressure.
SUM: ΔG < 0 is spontaneous, ΔG = 0 is equilibrium and ΔG > 0 is non-spontaneous.
SUM: ΔG < 0 tells you a reaction can happen, not how fast.
EV: established | The Gibbs free energy G = H − TS decides spontaneity at constant temperature and pressure.
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
SRC: Reif F., Fundamentals of Statistical and Thermal Physics, McGraw-Hill | secondary | 1965
Q: What sign of ΔG means a reaction is spontaneous? | Negative.
Q: How is ΔG related to cell voltage? | ΔG = −nFE.
M1#physics-u12-23-q1: A reaction with ΔH > 0 and ΔS > 0 is spontaneous: | At high temperature | At low temperature | Never | Always | −TΔS must outweigh ΔH.
M2#physics-u12-23-q2: ΔG° = −RT ln K. If K > 1, ΔG° is: | Negative | Positive | Zero | Undefined | Products favoured.

## Chemical and phase equilibrium
S: At equilibrium, matter has no tendency to move between phases or react further: each species has the same chemical potential everywhere it can go. This sets boiling points, solubility, osmotic pressure and reaction yields.
LV: Year 1 · Application
O: Define chemical potential and explain how matter flows from high to low μ
O: Use the Gibbs phase rule to count degrees of freedom
O: Calculate osmotic pressure using Π = cRT
PRE: Gibbs free energy
H: Chemical potential
E: μ_{i} = (∂G/∂n_{i})_{T,p}
- Matter flows from high μ to low μ, as heat flows from high T to low T.
- Phase equilibrium: μ_{liquid} = μ_{vapour}; chemical equilibrium: Σν_{i}μ_{i} = 0.
H: Phase rule
E: F = C − P + 2 :: Gibbs phase rule: degrees of freedom F, components C, phases P
- Pure water: at a triple point, F = 1 − 3 + 2 = 0: fixed T and p (273.16 K, 611.657 Pa).
H: Colligative properties
- Dissolved solute lowers the solvent's μ: boiling point rises, freezing point falls (salt on roads), osmotic pressure Π = cRT (van 't Hoff).
- Le Chatelier's principle: a system at equilibrium shifts to counter imposed changes.
X: Osmotic pressure of 0.15 mol L^{-1} NaCl (two ions) at 310 K?
> c = 300 mol m^{-3} of particles
> Π = 300 × 8.31 × 310 ≈ 7.7 × 10^{5} Pa (~7.6 atm): why red blood cells burst in pure water
!: Equilibrium is dynamic: molecules still cross between phases, at equal rates.
T: Chemical potential | μi = (∂G/∂ni) at fixed T and p; matter flows from high μ to low μ.
T: Phase rule | F = C − P + 2, giving degrees of freedom from components and phases.
T: Osmotic pressure | Π = cRT, the van 't Hoff result for a dissolved solute.
SUM: At equilibrium each species has the same chemical potential everywhere it can go.
SUM: A dissolved solute lowers the solvent's μ, raising boiling point and lowering freezing point.
SUM: Equilibrium is dynamic: molecules still cross between phases at equal rates.
EV: established | At equilibrium each species has the same chemical potential everywhere it can go.
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
SRC: Reif F., Fundamentals of Statistical and Thermal Physics, McGraw-Hill | secondary | 1965
Q: What is chemical potential? | The change in Gibbs free energy per mole of a species added, at constant T and p.
Q: State the Gibbs phase rule. | F = C − P + 2.
M1#physics-u12-24-q1: At water's triple point, the degrees of freedom are: | 0 | 1 | 2 | 3 | Fixed T and p.
M2#physics-u12-24-q2: Salt is spread on icy roads because it: | Lowers the freezing point of water | Raises the freezing point of water | Absorbs heat from the ice as it dissolves | Reacts chemically with the ice to form a gas | Colligative effect.

## Maxwell relations
S: Maxwell relations are equalities between partial derivatives of thermodynamic variables, following from the potentials being state functions. They let you calculate hard-to-measure quantities, like entropy changes, from easy ones like p, V and T.
LV: Year 1 · Application
O: Derive Maxwell relations from the equality of mixed partial derivatives
O: Use a Maxwell relation to find entropy change with volume from the equation of state
O: Show that the internal energy of an ideal gas doesn't depend on volume
PRE: Thermodynamic potentials
PRE: Partial derivatives
H: The four relations
E: (∂T/∂V)_{S} = −(∂p/∂S)_{V}
E: (∂T/∂p)_{S} = (∂V/∂S)_{p}
E: (∂S/∂V)_{T} = (∂p/∂T)_{V}
E: (∂S/∂p)_{T} = −(∂V/∂T)_{p}
- From equality of mixed partial derivatives of U, H, F, G.
H: Uses
- Entropy change with volume from the equation of state: (∂S/∂V)_{T} = (∂p/∂T)_{V}.
- General relation C_{p} − C_{V} = TVα^{2}/κ_{T} (α expansivity, κ_{T} compressibility) — always positive.
- Energy equation: (∂U/∂V)_{T} = T(∂p/∂T)_{V} − p, zero for an ideal gas (internal energy independent of volume).
X: Show U of an ideal gas doesn't depend on V.
> (∂U/∂V)_{T} = T(∂p/∂T)_{V} − p
> With p = nRT/V: T(nR/V) − nRT/V = 0
!: Always note which variable is held constant; the same derivative with a different constant is a different quantity.
T: Maxwell relations | Equalities between partial derivatives of thermodynamic variables, from the potentials being state functions.
T: Energy equation | (∂U/∂V)T = T(∂p/∂T)V − p, zero for an ideal gas.
SUM: Maxwell relations follow from the potentials being state functions.
SUM: They let you calculate hard-to-measure quantities, like entropy changes, from p, V and T.
SUM: Always note which variable is held constant.
EV: established | Maxwell relations follow from the potentials being state functions.
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
SRC: Reif F., Fundamentals of Statistical and Thermal Physics, McGraw-Hill | secondary | 1965
Q: What makes Maxwell relations true? | Thermodynamic potentials are state functions, so their mixed second derivatives are equal.
Q: What does (∂S/∂V)_{T} = (∂p/∂T)_{V} let you do? | Find entropy changes from measurable p–V–T data.
M1#physics-u12-25-q1: Maxwell relations come from: | Equality of mixed partial derivatives | The first law of thermodynamics only | Direct experimental measurement | Statistical mechanics of ideal gases only | Exact differentials.
M2#physics-u12-25-q2: For an ideal gas, (∂U/∂V)_{T} = : | 0 | p | nR | T | Internal energy depends only on T.

## Third law of thermodynamics
S: The third law says the entropy of a perfect crystal approaches zero as the temperature approaches absolute zero, and that absolute zero can't be reached in a finite number of steps.
LV: Year 1 · Foundation
O: State the Nernst, Planck and unattainability forms of the third law
O: Explain why heat capacities go to zero as T approaches zero
O: Describe residual entropy in ice and glasses
PRE: Entropy
H: Statements
- **Nernst**: entropy changes in isothermal processes vanish as T → 0.
- **Planck**: S → 0 as T → 0 for a perfect crystal (a single ground state, Ω = 1).
- **Unattainability**: no finite sequence of processes reaches T = 0.
H: Consequences
- Heat capacities → 0 as T → 0 (otherwise ΔS = ∫C dT/T would diverge).
- Thermal expansion coefficients → 0.
- Absolute entropies can be tabulated (S° values in chemistry).
H: Residual entropy
P: Some solids are frozen in disorder: ice has residual entropy (~3.4 J mol^{-1} K^{-1}) because hydrogen positions can be arranged in many ways (Pauling's estimate R ln(3/2)). Glasses too. They aren't in true equilibrium at low T.
X: Why do coolest lab temperatures approach but never reach 0 K?
> Each cooling step (e.g. adiabatic demagnetisation) reduces T by a fraction
> The steps get smaller as entropy differences vanish; reaching 0 would need infinitely many
!: Absolute zero doesn't mean zero energy: quantum zero-point motion remains.
T: Third law | The entropy of a perfect crystal approaches zero as temperature approaches absolute zero.
T: Residual entropy | Entropy frozen into disordered solids such as ice at low T.
T: Unattainability | No finite sequence of processes reaches T = 0.
SUM: The entropy of a perfect crystal approaches zero as the temperature approaches absolute zero.
SUM: Absolute zero can't be reached in a finite number of steps.
SUM: Absolute zero doesn't mean zero energy: quantum zero-point motion remains.
EV: established | The entropy of a perfect crystal approaches zero as the temperature approaches absolute zero.
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
SRC: Reif F., Fundamentals of Statistical and Thermal Physics, McGraw-Hill | secondary | 1965
Q: State the third law. | The entropy of a perfect crystal approaches zero as T approaches 0 K, and 0 K can't be reached in finitely many steps.
Q: Why do heat capacities vanish as T → 0? | Otherwise entropy would diverge; quantum levels freeze out.
M1#physics-u12-26-q1: The record lowest temperatures reached are about: | Tens of picokelvin | About 1 kelvin | About 1 millikelvin | Exactly 0 kelvin | In atom traps and nuclear spin systems.
M2#physics-u12-26-q2: Ice has residual entropy at 0 K because: | Hydrogen positions have many possible arrangements | It isn't crystalline, so its atoms are disordered | It contains trapped air, which keeps some entropy | The third law of thermodynamics fails for water | Frozen-in disorder.

## Thermodynamic cycles
S: Practical engines and refrigerators follow particular cycles chosen for their working fluid and hardware. Comparing them with the Carnot ideal shows where efficiency is lost.
LV: Year 1 · Application
O: Describe the Otto, Diesel, Brayton, Rankine and Stirling cycles
O: Calculate the ideal Otto efficiency for a given compression ratio
O: Compare practical cycles with the Carnot ideal
PRE: Carnot cycle
H: Engine cycles
- **Otto** (petrol): isentropic compression, constant-volume heat addition, expansion, constant-volume rejection. η = 1 − r^{1−γ} (r = compression ratio).
- **Diesel**: heat added at constant pressure; higher compression ratios possible.
- **Brayton** (gas turbines, jet engines): constant-pressure heat addition and rejection; η = 1 − r_{p}^{(1−γ)/γ}.
- **Rankine** (steam power): pump, boiler, turbine, condenser; uses phase change for good heat transfer.
- **Stirling**: isothermal steps with a regenerator; can approach Carnot efficiency.
H: Refrigeration cycles
- Vapour compression (fridges, air conditioners, heat pumps).
- Absorption chillers (driven by heat).
- Gas cycles for cryogenics (Linde–Hampson, Claude).
X: Ideal Otto efficiency for r = 10, γ = 1.4?
> η = 1 − 10^{−0.4} = 1 − 0.398 = 60%
> Real engines reach ~35%: friction, heat loss, incomplete combustion
D: phys-u12-otto-cycle
!: Raising the compression ratio in petrol engines is limited by knocking (premature ignition), not by thermodynamics.
T: Otto | The petrol-engine cycle with constant-volume heat addition and rejection; η = 1 − r^(1−γ).
T: Compression ratio | r, the ratio of volumes in an engine cycle; in petrol engines it is limited by knocking.
T: Regenerator | The heat store in a Stirling engine that lets it approach Carnot efficiency.
SUM: Practical engines and refrigerators follow cycles chosen for their working fluid and hardware.
SUM: Comparing them with the Carnot ideal shows where efficiency is lost.
SUM: Raising the compression ratio in petrol engines is limited by knocking, not by thermodynamics.
EV: established | Practical engines and refrigerators follow cycles chosen for their working fluid and hardware.
SRC: OpenStax, University Physics Volume 2, section 4.2 "Heat Engines" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/4-2-heat-engines
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: What determines ideal Otto cycle efficiency? | The compression ratio (and γ): η = 1 − r^{1−γ}.
Q: Which cycle do steam power stations use? | The Rankine cycle.
M1#physics-u12-27-q1: Jet engines run on which cycle? | Brayton | Otto | Diesel | Rankine | Gas turbine.
M2#physics-u12-27-q2: Stirling engines can approach Carnot efficiency because: | Heat exchange is isothermal with a regenerator | They have no moving parts, so there's no friction | They use steam, which carries heat efficiently | They run very fast, so little heat is lost | Reversible isothermal heat transfer.

## Equations of state
S: An equation of state relates pressure, volume and temperature (and amount) for a substance. The ideal gas law works for dilute gases; real substances need corrections for molecular size and attraction.
LV: Year 1 · Application
O: Use the ideal gas law, which assumes point particles with no forces between them
O: Compare ideal and van der Waals pressures for a real gas
O: Interpret the compressibility factor Z
PRE: Isobaric and isochoric processes
H: Ideal gas
E: pV = nRT = Nk_{B}T
- Assumes point particles with no forces between them.
- Good at low pressure and high temperature.
H: Real gases
E: (p + an^{2}/V^{2})(V − nb) = nRT :: van der Waals
- b: excluded volume (molecular size); a: attraction (reduces wall pressure).
- Predicts liquid–gas transition and a critical point.
- Virial expansion: pV/(nRT) = 1 + B(T)n/V + C(T)(n/V)^{2} + …
- Compressibility factor Z = pV/(nRT): 1 for ideal; < 1 when attraction dominates, > 1 at high pressure.
H: Other equations of state
- Solids: Birch–Murnaghan (high pressure, planetary interiors).
- Stars: degenerate electron gas p ∝ ρ^{5/3} (white dwarfs).
- Cosmology: p = wρc^{2} (w = 0 matter, 1/3 radiation, −1 dark energy).
X: 1 mol of CO_{2} in 1 L at 300 K: compare ideal and van der Waals pressures (a = 0.364 Pa m^{6} mol^{-2}, b = 4.27 × 10^{-5} m^{3} mol^{-1}).
> Ideal: 8.31 × 300/10^{-3} = 24.9 bar
> VdW: 2493/(0.957 × 10^{-3}) − 0.364/10^{-6} = 26.0 − 3.6 = 22.4 bar
D: phys-u12-vdw-co2
!: The ideal gas law fails near condensation and at high pressures; check Z before trusting it.
P: **Investigate with the lab.** Change volume and temperature in turn and check that pV/T stays constant for the gas in the box.
IX: gas
T: Equation of state | A relation between pressure, volume, temperature and amount for a substance.
T: Van der Waals | (p + an^2/V^2)(V − nb) = nRT, correcting for molecular size b and attraction a.
T: Compressibility factor | Z = pV/(nRT): 1 for ideal, below 1 when attraction dominates, above 1 at high pressure.
SUM: An equation of state relates pressure, volume, temperature and amount for a substance.
SUM: The ideal gas law works for dilute gases; real substances need corrections for molecular size and attraction.
SUM: The ideal gas law fails near condensation and at high pressures.
EV: established | An equation of state relates pressure, volume, temperature and amount for a substance.
SRC: OpenStax, University Physics Volume 2, section 2.1 "Molecular Model of an Ideal Gas" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas
SRC: OpenStax, College Physics 2e, section 13.3 "The Ideal Gas Law" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/13-3-the-ideal-gas-law
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: What do the van der Waals constants a and b represent? | a: intermolecular attraction; b: the volume occupied by molecules.
Q: What is the compressibility factor? | Z = pV/(nRT), equal to 1 for an ideal gas.
M1#physics-u12-28-q1: An ideal gas obeys: | pV = nRT | pV^{γ} = constant always | p = ρg | pV = 0 | Definition.
M2#physics-u12-28-q2: Real gases deviate most from ideal behaviour at: | High pressure and low temperature | Low pressure and high temperature | Room conditions | Vacuum | Molecules close together and slow.
M2#physics-u12-28-q3: A fixed mass of ideal gas is heated from 300 K to 600 K at constant volume. What happens to its pressure? | It doubles | It halves | It stays the same | It rises by 300 Pa | p/T is constant at fixed volume, so doubling T doubles p.

## Critical points
S: A critical point is where the distinction between two phases disappears: above the critical temperature, liquid and gas merge into one supercritical fluid. Near critical points, matter shows universal behaviour with huge fluctuations.
LV: Year 1 · Evaluation
O: Describe the liquid–gas critical point and supercritical fluids
O: Estimate the critical temperature of CO2 from van der Waals constants
O: Explain critical opalescence and universality
PRE: Equations of state
H: The liquid–gas critical point
- Water: T_{c} = 647 K, p_{c} = 22.1 MPa. CO_{2}: 304 K, 7.4 MPa.
- Above T_{c}, no amount of pressure liquefies the gas.
- Van der Waals: T_{c} = 8a/(27Rb), p_{c} = a/(27b^{2}), V_{c} = 3nb.
H: Critical phenomena
- Compressibility, heat capacity and correlation length diverge.
- **Critical opalescence**: density fluctuations at all scales scatter light, turning a clear fluid milky.
- Power laws with critical exponents (e.g. ρ_{l} − ρ_{g} ∝ (T_{c} − T)^{β}, β ≈ 0.33).
- **Universality**: the same exponents for liquid–gas points and magnets (Ising class), explained by renormalisation group theory (Wilson, Nobel 1982).
H: Supercritical fluids
P: Supercritical CO_{2} dissolves substances like a liquid but flows like a gas: used to decaffeinate coffee, dry-clean, and as a power-cycle working fluid.
X: Using van der Waals constants for CO_{2}, estimate T_{c}.
> T_{c} = 8 × 0.364/(27 × 8.31 × 4.27 × 10^{-5}) = 304 K
D: phys-u12-critical-isotherms
!: Near critical points mean-field theories (like van der Waals) give wrong exponents; fluctuations dominate.
T: Critical point | The point where the distinction between two phases disappears.
T: Critical opalescence | Milky scattering of light by density fluctuations at all scales near a critical point.
T: Universality | The same critical exponents for liquid–gas points and magnets.
SUM: Above the critical temperature, liquid and gas merge into one supercritical fluid.
SUM: Near critical points matter shows universal behaviour with huge fluctuations.
SUM: Mean-field theories like van der Waals give wrong exponents near critical points.
EV: established | Above the critical temperature, liquid and gas merge into one supercritical fluid.
SRC: OpenStax, University Physics Volume 2, section 1.5 "Phase Changes" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: What happens above the critical temperature? | Liquid and gas phases can no longer be distinguished; a gas can't be liquefied by pressure.
Q: What is universality in critical phenomena? | Very different systems share the same critical exponents near their critical points.
M1#physics-u12-29-q1: Critical opalescence is caused by: | Large density fluctuations scattering light | Chemical reactions between the molecules | Vigorous boiling throughout the fluid | Impurities dissolved in the fluid | Fluctuations at all length scales.
M2#physics-u12-29-q2: Supercritical CO_{2} is used to: | Decaffeinate coffee | Make ice | Generate X-rays | Store hydrogen | Solvent properties.

## Phase transitions
S: A phase transition is an abrupt change in a system's properties as a control parameter (temperature, pressure, field) crosses a critical value: melting, boiling, magnetisation, superconductivity. Their classification depends on how the free energy behaves.
LV: Year 1 · Application
O: Distinguish first-order from continuous phase transitions
O: Explain order parameters and symmetry breaking
O: Use the Clausius–Clapeyron equation to find the slope of a phase boundary
PRE: Critical points
PRE: Latent heat
H: Classification
- **First order**: latent heat, discontinuous density or magnetisation, coexistence of phases, hysteresis (supercooling, superheating). Melting, boiling.
- **Continuous (second order)**: no latent heat; order parameter grows continuously from zero; diverging fluctuations. Ferromagnetism at the Curie point, superconductivity in zero field, superfluid helium.
H: Order parameters and symmetry breaking
- Order parameter: zero in the disordered phase, non-zero in the ordered phase (magnetisation, density difference, superfluid wavefunction).
- Ordering usually breaks a symmetry (rotational for magnets).
- Landau theory expands free energy in the order parameter: F = a(T − T_{c})m^{2} + bm^{4}.
H: Clausius–Clapeyron
E: dp/dT = L/(TΔV) :: slope of a first-order phase boundary
P: Water's ice–liquid line slopes backwards (ΔV < 0), so pressure lowers the melting point slightly: ~7.4 mK per atm.
X: Find the boiling-point rise of water per 1000 Pa near 100 °C (ΔV ≈ 1.67 m^{3} kg^{-1}).
> dT/dp = TΔV/L = 373 × 1.67/2.26 × 10^{6} = 2.76 × 10^{-4} K Pa^{-1}
> 0.28 K per kPa: why pressure cookers reach ~120 °C at 2 atm
!: Ice skating isn't explained by pressure melting (the effect is far too small); surface premelting and friction heating matter more.
T: Order parameter | A quantity zero in the disordered phase and non-zero in the ordered phase, such as magnetisation.
T: First order | A transition with latent heat, discontinuous density or magnetisation and hysteresis.
T: Clausius–Clapeyron | dp/dT = L/(TΔV), the slope of a first-order phase boundary.
SUM: A phase transition is an abrupt change in properties as a control parameter crosses a critical value.
SUM: First-order transitions have latent heat; continuous ones have an order parameter growing from zero.
SUM: Ice skating isn't explained by pressure melting, since the effect is far too small.
EV: established | A phase transition is an abrupt change in properties as a control parameter crosses a critical value.
SRC: OpenStax, University Physics Volume 2, section 1.5 "Phase Changes" | secondary | 2016 | https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: What distinguishes first-order from continuous transitions? | First-order have latent heat and discontinuities; continuous have none but show diverging fluctuations.
Q: What is an order parameter? | A quantity that's zero in the disordered phase and non-zero in the ordered phase.
M1#physics-u12-30-q1: Which transition is continuous? | Ferromagnet at its Curie temperature (zero field) | Water boiling at atmospheric pressure (100 °C) | Ice melting at atmospheric pressure (0 °C) | Dry ice subliming at atmospheric pressure | No latent heat.
M2#physics-u12-30-q2: The Clausius–Clapeyron equation gives: | The slope of a phase boundary | The entropy of a solid at 0 K | The heat capacity of each phase | The critical exponents near T_{c} | dp/dT = L/(TΔV).

## Non-equilibrium thermodynamics
S: Most of the world is out of equilibrium: heat flows, currents run, chemical reactions proceed, organisms live. Non-equilibrium thermodynamics describes flows driven by gradients, the entropy they produce, and the structures they can create.
LV: Year 1 · Evaluation
O: Describe fluxes driven by forces and the entropy production they cause near equilibrium
O: Explain the Onsager reciprocal relations
O: Discuss how living organisms keep internal order by exporting entropy
PRE: Entropy
PRE: Reversible and irreversible processes
H: Near equilibrium
E: J = L X :: fluxes proportional to forces (Fourier, Ohm, Fick laws)
E: σ = Σ J_{i}X_{i} ≥ 0 :: entropy production rate
- Onsager reciprocal relations: cross-coefficients are equal (L_{ij} = L_{ji}), e.g. thermoelectric Seebeck and Peltier effects are linked.
- Minimum entropy production for steady states near equilibrium (Prigogine).
H: Far from equilibrium
- **Dissipative structures**: order maintained by energy flow (convection cells, chemical oscillators like the Belousov–Zhabotinsky reaction, hurricanes, living cells).
- **Fluctuation theorems** (Jarzynski, Crooks): exact relations for small systems, e.g. ⟨e^{−W/k_{B}T}⟩ = e^{−ΔF/k_{B}T}, letting free energies be measured from non-equilibrium experiments like pulling single molecules.
H: Life
P: Living organisms are open systems that keep their internal order by taking in low-entropy energy (sunlight, food) and exporting high-entropy heat. Earth receives ~1 visible photon for every ~20 infrared photons it emits: the entropy flow that powers the biosphere.
X: Peltier and Seebeck effects: how are they related?
> Seebeck: a temperature difference drives a voltage (thermocouples)
> Peltier: a current drives heat flow (thermoelectric coolers)
> Onsager: Π = ST (Kelvin relation) links the coefficients
!: Steady state isn't equilibrium: a constant heat flow through a rod has unchanging temperatures but continuous entropy production.
T: Onsager reciprocal relations | Equality of cross-coefficients, L_ij = L_ji, linking effects such as Seebeck and Peltier.
T: Dissipative structures | Order maintained by energy flow, such as convection cells and living cells.
T: Entropy production | The rate σ = Σ JiXi ≥ 0 at which flows create entropy.
SUM: Non-equilibrium thermodynamics describes flows driven by gradients and the entropy they produce.
SUM: Living organisms take in low-entropy energy and export high-entropy heat.
SUM: Steady state isn't equilibrium: a constant heat flow has continuous entropy production.
EV: established | Non-equilibrium thermodynamics describes flows driven by gradients and the entropy they produce.
SRC: Reif F., Fundamentals of Statistical and Thermal Physics, McGraw-Hill | secondary | 1965
SRC: Schroeder D.V., An Introduction to Thermal Physics, Addison-Wesley | secondary | 2000
Q: What do Onsager's reciprocal relations state? | Cross-coupling coefficients between fluxes and forces are equal, L_{ij} = L_{ji}.
Q: What is a dissipative structure? | An ordered pattern maintained by a continuous flow of energy and production of entropy.
M1#physics-u12-31-q1: Fourier's law of heat conduction is an example of: | A linear flux–force relation | A local conservation law | A state of thermal equilibrium | The third law of thermodynamics | Heat flux ∝ temperature gradient.
M2#physics-u12-31-q2: The Jarzynski equality relates: | Non-equilibrium work to equilibrium free-energy differences | Entropy to temperature in reversible equilibrium processes | Pressure to volume for an ideal gas at fixed temperature | Heat to work for a cyclic process at equilibrium | Exact for any driving speed.
`;
