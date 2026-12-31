// AQA A-level Physics 7408: original questions by Gradify (format: parse.js). Not from AQA's papers.
export default `
## 3.1 Measurements and their errors
3 | A cylinder's diameter is (12.0 ± 0.1) mm and its length is (50.0 ± 0.5) mm. Find the percentage uncertainty in its volume. | 2.7% | Percentage uncertainty in d is 0.83% and in L is 1.0% ; Doubles the diameter's for d² ; 2.7% | Add percentage uncertainties. ; A squared quantity counts twice. | = 2*0.1/12*100+0.5/50*100 ~ 2.67
why: Volume uses diameter squared, so double its percentage uncertainty and add that of the length.
2 | Express the unit of power, the watt, in SI base units. | kg m² s⁻³ | J = kg m² s⁻² ; W = kg m² s⁻³ | Start from energy per second.
why: Power is energy per second, and energy is force times distance, giving kg m² s⁻³.
2 | Explain the difference between a systematic and a random error. | A systematic error shifts all readings by the same amount or factor; a random error scatters readings unpredictably and can be reduced by repeating | Systematic: consistent offset not reduced by averaging ; Random: unpredictable scatter reduced by averaging | Which one does repeating help?
why: Repeating and averaging reduces random error but not systematic; calibration deals with that.
2 | Five timings of 20 oscillations are 30.2, 30.4, 30.1, 30.3 and 30.5 s. State the mean and its absolute uncertainty from the range. | 30.3 ± 0.2 s | Mean 30.3 s ; Half the range, 0.2 s | Uncertainty is half the range. | = (30.2+30.4+30.1+30.3+30.5)/5 ~ 30.3 & (30.5-30.1)/2 ~ 0.2
why: Divide the range by two for the uncertainty and quote the mean to matching precision.
2 | Estimate the weight of an adult, giving your reasoning. | About 700 N: a mass of about 70 kg times g ≈ 9.8 N/kg | Sensible mass, 60 to 90 kg ; Weight about 600 to 900 N | Estimate mass, then W = mg.
why: An estimate needs a sensible starting value and the calculation shown.
fig: table | Reading, Time (s) / 1, 2.02 / 2, 1.98 / 3, 2.06 / 4, 1.94
3 | Find the mean, the absolute uncertainty (half the range) and the percentage uncertainty. | 2.00 s, 0.06 s, 3% | mean 2.00 s ; uncertainty 0.06 s ; 3% | Half the range. | = (2.06-1.94)/2 ~ 0.06 & 0.06/2*100 ~ 3
why: Percentage uncertainty is absolute uncertainty over the mean, times 100.
## 3.2 Particles and radiation
3 | Calculate the energy of a photon of wavelength 450 nm. h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m/s. | 4.42 × 10⁻¹⁹ J | E = hc/λ ; Substitutes λ = 450 × 10⁻⁹ m ; 4.42 × 10⁻¹⁹ J | Convert nanometres to metres. | = 6.63e-34*3e8/450e-9 ~ 4.42e-19
why: E = hc ÷ λ with the wavelength in metres.
3 | A metal has work function 2.3 eV. Light of photon energy 3.1 eV strikes it. Find the maximum kinetic energy of the emitted electrons in joules. e = 1.60 × 10⁻¹⁹ C. | 1.28 × 10⁻¹⁹ J | E_k = hf − φ ; 0.8 eV ; 1.28 × 10⁻¹⁹ J | Subtract, then convert to joules. | = 0.8*1.6e-19 ~ 1.28e-19
why: KE max = photon energy − work function = 0.8 eV, then multiply by e.
4 | Explain why the photoelectric effect cannot be explained by the wave model of light. | A threshold frequency exists, emission is immediate, and maximum kinetic energy depends on frequency not intensity; waves would deliver energy gradually at any frequency. Photons explain it: one photon to one electron | There is a threshold frequency below which no electrons are emitted ; Emission is instantaneous even at low intensity ; Maximum kinetic energy depends on frequency, not intensity ; Explained by one photon giving energy hf to one electron | What does the wave model predict for bright red light?
why: Waves predict that enough intensity or time would always free electrons, which does not happen.
3 | State the quark composition of a proton and a neutron, and what changes in beta-minus decay. | Proton uud, neutron udd; a down quark becomes an up quark, emitting an electron and an antineutrino | uud and udd ; A down quark changes to an up quark ; Electron and electron antineutrino emitted | Compare the two compositions.
why: Beta-minus changes a neutron to a proton, so one quark flavour changes.
3 | An electron and a positron annihilate at rest. Find the minimum energy of each photon produced, in MeV, and explain why two are needed. Electron rest energy = 0.511 MeV. | 0.511 MeV each; two photons travelling in opposite directions conserve momentum | 0.511 MeV ; Momentum must be conserved ; Two photons moving in opposite directions have zero total momentum | What is the total momentum before?
why: Each photon takes one rest energy, and two are needed to conserve momentum.
2 | Calculate the de Broglie wavelength of an electron moving at 2.0 × 10⁶ m/s. m = 9.11 × 10⁻³¹ kg. | 3.6 × 10⁻¹⁰ m | λ = h/mv ; 3.6 × 10⁻¹⁰ m | Momentum first. | = 6.63e-34/(9.11e-31*2e6) ~ 3.64e-10
why: λ = h ÷ mv. This is de Broglie's relation: particles have a wavelength.
fig: line | Current (A) | Terminal p.d. (V) | Cell: 0,1.5 0.5,1.2 1,0.9 1.5,0.6
3 | Use the graph to find the emf and the internal resistance of the cell. | 1.5 V, 0.6 Ω | emf is the intercept, 1.5 V ; internal resistance is minus the gradient ; 0.6 Ω | V = ε − Ir. | = (1.5-0.6)/1.5 ~ 0.6
why: The intercept is the emf and the magnitude of the gradient is the internal resistance.
## 3.3 Waves
3 | A string of length 0.65 m and mass per unit length 3.0 × 10⁻³ kg/m is under 70 N tension. Find its fundamental frequency. | 118 Hz | f = (1/2L)√(T/μ) ; Wave speed 153 m/s ; 118 Hz | The fundamental has wavelength 2L. | = 1/(2*0.65)*sqrt(70/0.003) ~ 117.5
why: f = (1/2L) × √(T/μ). In the fundamental, the string is half a wavelength long.
3 | In a double slit experiment λ = 590 nm, slit separation 0.30 mm and screen distance 1.8 m. Find the fringe spacing. | 3.5 mm | w = λD/s ; Consistent units ; 3.5 mm | Use metres throughout. | = 590e-9*1.8/0.3e-3 ~ 3.54e-3
why: Fringe spacing w = λD ÷ s with all lengths in metres.
3 | A diffraction grating has 300 lines per mm. Find the angle of the second-order maximum for 600 nm light. | 21.1° | d = 3.33 × 10⁻⁶ m ; sin θ = 2λ/d = 0.36 ; 21.1° | d sin θ = nλ. | = asin(2*600e-9*300e3)*180/PI ~ 21.1
why: d = 1/300 mm, then d sin θ = 2λ. Here d is the slit spacing and 2 is the order.
3 | Light travels from glass of refractive index 1.52 to air. Calculate the critical angle. | 41.1° | sin θc = n₂/n₁ ; 1/1.52 ; 41.1° | At the critical angle the refracted ray runs along the boundary. | = asin(1/1.52)*180/PI ~ 41.14
why: sin c = 1 ÷ 1.52, measured from the normal.
3 | Explain how a stationary wave forms on a string. | A wave reflects and superposes with the incident wave of the same frequency and similar amplitude travelling the opposite way; nodes and antinodes stay fixed | Two waves travel in opposite directions, one a reflection ; Same frequency (and similar amplitude) ; Superposition gives fixed nodes and antinodes | What happens at the fixed end?
why: Nodes and antinodes stay fixed, and no net energy is transferred.
2 | State two conditions for two sources to give a stable interference pattern. | Coherent: same frequency and constant phase difference; similar amplitude | Constant phase difference ; Same frequency | The word is coherence.
why: Without a fixed phase relationship the pattern moves too fast to see.
fig: line | Position (m) | Displacement (mm) | Wave: 0,2 0.5,4 1,2 1.5,0 2,2
2 | Use the graph to state the amplitude about the 2 mm midline and the wavelength. | 2 mm and 2.0 m | amplitude 2 mm ; wavelength 2.0 m | Peak minus midline.
why: Amplitude is from the midline to a peak; wavelength is one full repeat.
## 3.4 Mechanics and materials
3 | A 0.15 kg ball hits a wall at 12 m/s and rebounds at 9 m/s. Contact lasts 0.025 s. Find the average force on the ball. | 126 N | Change in momentum = 0.15 × (12 + 9) ; 3.15 kg m/s ; 126 N | Velocity reverses, so add the speeds. | = 0.15*21/0.025 ~ 126
why: Force is change in momentum over time, and the velocity changes sign: 0.15 × 21 ÷ 0.025.
4 | A wire 2.0 m long with cross-section 1.5 × 10⁻⁷ m² stretches 1.2 mm under 18 N. Find the Young modulus. | 2.0 × 10¹¹ Pa | Stress = 1.2 × 10⁸ Pa ; Strain = 6.0 × 10⁻⁴ ; E = stress/strain ; 2.0 × 10¹¹ Pa | Find stress and strain separately. | = (18/1.5e-7)/(1.2e-3/2) ~ 2e11
why: E = stress ÷ strain = (F/A) ÷ (x/L). Use metres and square metres so the answer is in pascals.
3 | A 1200 kg car climbs a slope of angle 5.0° at a steady 15 m/s against 400 N of resistance. Find the engine's useful power. | 21 kW | Force = mg sin θ + 400 ; 1.43 × 10³ N ; P = Fv = 21 kW | No acceleration, so forces balance. | = (1200*9.81*sin(5*PI/180)+400)*15 ~ 21390
why: The driving force balances resistance plus mg sin 5°; multiply by speed.
3 | A stone is dropped from 25 m. Ignoring air resistance, find its speed on impact. g = 9.81 m/s². | 22 m/s | mgh = ½mv² ; v = √(2gh) ; 22 m/s | Energy is conserved. | = sqrt(2*9.81*25) ~ 22.15
why: v² = 2gh. The gravitational energy lost becomes kinetic energy.
3 | A spring of stiffness 250 N/m is compressed 0.080 m and launches a 0.020 kg ball. Find its speed, ignoring losses. | 8.9 m/s | ½kx² = ½mv² ; 0.80 J ; 8.9 m/s | Elastic energy becomes kinetic. | = sqrt(250*0.08*0.08/0.02) ~ 8.94
why: Elastic energy ½kx² becomes kinetic energy ½mv².
2 | Distinguish between elastic and inelastic collisions. | Momentum is conserved in both; kinetic energy is conserved only in elastic collisions | Momentum conserved in both ; Kinetic energy conserved only if elastic | What is always conserved?
why: Momentum is conserved whenever no external force acts, but kinetic energy can become heat or sound.
fig: series | 9.0 V | 200 Ω, 100 Ω
3 | Calculate the current and the potential difference across the 100 Ω resistor. | 0.030 A, 3.0 V | total resistance 300 Ω ; current 0.030 A ; 3.0 V | Potential divider. | = 9/300 ~ 0.03 & 9*100/300 ~ 3
why: Find the current from the whole circuit, then V = IR for the one resistor.
## 3.5 Electricity
3 | A cell of emf 1.50 V and internal resistance 0.60 Ω drives a 2.4 Ω resistor. Find the current and terminal pd. | 0.50 A and 1.20 V | I = ε/(R + r) ; 0.50 A ; 1.20 V | Both resistances limit the current. | = 1.5/3 ~ 0.5 & 0.5*2.4 ~ 1.2
why: I = emf ÷ (R + r) and terminal pd = IR. Some of the emf is used up across the internal resistance.
3 | Calculate the resistance of 3.0 m of wire of diameter 0.40 mm and resistivity 4.9 × 10⁻⁷ Ω m. | 12 Ω | A = πd²/4 = 1.26 × 10⁻⁷ m² ; R = ρl/A ; 12 Ω | Use the radius in metres. | = 4.9e-7*3/(PI*pow(0.2e-3,2)) ~ 11.7
why: R = ρL ÷ A with A = π × (0.20 mm)². Remember that the radius is half the diameter.
3 | 6 Ω and 3 Ω are in parallel, in series with 4 Ω across 12 V. Find the total current. | 2.0 A | Parallel pair 2 Ω ; Total 6 Ω ; 2.0 A | Combine the parallel pair first. | = 12/(1/(1/6+1/3)+4) ~ 2
why: Parallel pair gives 2 Ω, total 6 Ω, so 2 A.
3 | A potential divider has a 10 kΩ resistor and a thermistor in series across 9.0 V. Output is across the 10 kΩ. Explain how the output changes as temperature rises. | The thermistor resistance falls, it takes a smaller share of the pd, so the output rises | Thermistor resistance decreases ; It takes a smaller share of the supply pd ; Output across the fixed resistor increases | pd divides in proportion to resistance.
why: A hotter thermistor has lower resistance, so the fixed resistor takes more of the voltage.
3 | Electrons drift in a copper wire of area 1.0 × 10⁻⁶ m² carrying 3.0 A. n = 8.5 × 10²⁸ m⁻³. Find the drift speed. | 2.2 × 10⁻⁴ m/s | I = nAve ; v = I/(nAe) ; 2.2 × 10⁻⁴ m/s | Rearrange the drift equation. | = 3/(8.5e28*1e-6*1.6e-19) ~ 2.21e-4
why: I = nAve rearranged for v. Drift is slow even though the signal travels quickly.
2 | State the property of a superconductor and one use. | Zero resistivity below a critical temperature; used for powerful electromagnets or lossless cables | zero resistivity below the critical temperature ; a use: strong electromagnets (MRI scanners, particle accelerators, maglev trains) or power cables with no energy loss | Something happens below a certain temperature.
why: Below the critical temperature there is no energy loss to heating.
fig: parallel | 12 V | 6 Ω, 4 Ω
3 | Calculate the total resistance and total current. | 2.4 Ω, 5.0 A | 1/R = 1/6 + 1/4 ; 2.4 Ω ; 5.0 A | Reciprocals. | = 1/(1/6+1/4) ~ 2.4 & 12/2.4 ~ 5
why: Combine the parallel parts first, then add series parts.
## 3.6 Further mechanics and thermal physics
3 | A 900 kg car rounds a bend of radius 40 m at 12 m/s. Find the centripetal force. | 3240 N | F = mv²/r ; 900 × 144 / 40 ; 3240 N | Speed is squared. | = 900*144/40 ~ 3240
why: F = mv² ÷ r, directed to the centre. Friction between tyres and road provides it.
3 | A simple pendulum has length 1.20 m. Find its period. g = 9.81 m/s². | 2.20 s | T = 2π√(l/g) ; Substitutes correctly ; 2.20 s | Small angle pendulum formula. | = 2*PI*sqrt(1.2/9.81) ~ 2.198
why: T = 2π√(L/g). The period does not depend on the mass of the bob.
3 | A mass oscillates with amplitude 0.050 m and frequency 2.0 Hz. Find its maximum speed and acceleration. | 0.63 m/s and 7.9 m/s² | ω = 4π rad/s ; v = ωA = 0.63 m/s ; a = ω²A = 7.9 m/s² | Find ω first. | = 4*PI*0.05 ~ 0.628 & pow(4*PI,2)*0.05 ~ 7.9
why: Maximum speed is ωA and acceleration ω²A with ω = 2πf.
3 | Find the number of moles of gas in 0.025 m³ at 1.5 × 10⁵ Pa and 300 K. R = 8.31 J/mol K. | 1.5 mol | pV = nRT ; n = pV/RT ; 1.5 mol | Temperature must be in kelvin. | = 1.5e5*0.025/(8.31*300) ~ 1.504
why: n = pV ÷ RT. Temperature must be in kelvin for this equation.
3 | A 0.40 kg block of metal (c = 390 J/kg K) at 95 °C is placed in 0.20 kg of water (c = 4200 J/kg K) at 18 °C. Find the final temperature, ignoring losses. | 30 °C | Energy lost by metal = energy gained by water ; 156(95 − T) = 840(T − 18) ; T = 30 °C | Equate the energy transfers. | = (156*95+840*18)/996 ~ 30.06
why: Energy lost by the metal equals energy gained by the water.
3 | Calculate the mean kinetic energy of a gas molecule at 27 °C, and state how it changes if the absolute temperature doubles. k = 1.38 × 10⁻²³ J/K. | 6.2 × 10⁻²¹ J; it doubles | (3/2)kT with T = 300 K ; 6.2 × 10⁻²¹ J ; It doubles | Mean kinetic energy is proportional to absolute temperature. | = 1.5*1.38e-23*300 ~ 6.21e-21
why: Mean KE = 3kT/2, proportional to kelvin temperature.
2 | State two assumptions of the kinetic theory of ideal gases. | Molecules have negligible volume, collisions are elastic, no forces between collisions, random motion | one of: molecules have negligible volume; collisions are perfectly elastic ; a second, such as: no forces between molecules except in collisions; motion is random; collision time is negligible | Think about size, forces and collisions.
why: These assumptions let collisions with walls explain pressure.
fig: line | Time (s) | Displacement (cm) | Oscillator: 0,5 1,10 2,5 3,0 4,5
3 | State the period, frequency and amplitude about the 5 cm midline. | 4 s, 0.25 Hz, 5 cm | period 4 s ; frequency 0.25 Hz ; amplitude 5 cm | One full cycle. | = 1/4 ~ 0.25
why: Period is one cycle, frequency its reciprocal and amplitude is from the midline.
## 3.7 Fields and their consequences
3 | Calculate the gravitational field strength 400 km above Earth. M = 5.97 × 10²⁴ kg, R = 6.37 × 10⁶ m, G = 6.67 × 10⁻¹¹. | 8.7 N/kg | r = 6.77 × 10⁶ m ; g = GM/r² ; 8.7 N/kg | Measure r from the centre. | = 6.67e-11*5.97e24/pow(6.77e6,2) ~ 8.69
why: g = GM ÷ r² with r measured from the centre of the Earth.
3 | Show that for circular orbits T² is proportional to r³. | GMm/r² = mω²r, ω = 2π/T, so T² = 4π²r³/GM | Gravitational force provides the centripetal force ; Uses ω = 2π/T ; T² = (4π²/GM) r³ | Equate the two forces.
why: Gravity provides the centripetal force, and m cancels.
3 | Find the force between charges of 3.0 μC and 5.0 μC, 0.20 m apart in air. 1/(4πε₀) = 8.99 × 10⁹. | 3.4 N, repulsive | F = kQq/r² ; 3.4 N ; Repulsive | Inverse square law. | = 8.99e9*3e-6*5e-6/0.04 ~ 3.37
why: F = kQq ÷ r²; like charges repel. The force falls with the square of the separation.
3 | A 470 μF capacitor discharges through 22 kΩ from 9.0 V. Find the pd after 15 s. | 2.1 V | RC = 10.34 s ; V = V₀e^(−t/RC) ; 2.1 V | Find the time constant. | = 9*exp(-15/(22000*470e-6)) ~ 2.11
why: V = V₀ e^(−t/RC) with RC about 10.3 s. The time constant RC sets how quickly it discharges.
3 | A proton moves at 3.0 × 10⁶ m/s at right angles to a 0.25 T field. Find the radius of its path. m = 1.67 × 10⁻²⁷ kg. | 0.125 m | Bqv = mv²/r ; r = mv/Bq ; 0.125 m | The magnetic force is centripetal. | = 1.67e-27*3e6/(0.25*1.6e-19) ~ 0.1253
why: r = mv ÷ Bq. The magnetic force provides the centripetal force.
3 | A coil of 200 turns and area 3.0 × 10⁻³ m² is in a perpendicular field that falls from 0.40 T to zero in 0.050 s. Find the mean induced emf. | 4.8 V | Change in flux linkage = NAΔB ; 0.24 Wb turns ; 4.8 V | Faraday's law. | = 200*3e-3*0.4/0.05 ~ 4.8
why: emf = N × change in flux ÷ time. This is Faraday's law: a faster change gives more emf.
2 | A mains supply has rms pd 230 V. Find the peak pd. | 325 V | V₀ = √2 V_rms ; 325 V | Multiply by root 2. | = 230*sqrt(2) ~ 325.3
why: Peak is rms times √2. This applies to a sinusoidal supply such as the mains.
fig: table | Distance from charge (m), Field strength (N/C) / 0.10, 900 / 0.20, 225 / 0.30, 100
3 | Show that the data follow an inverse square law. | E r² is 9 each time. | calculate E × r² for each row ; all equal 9 ; so E is proportional to 1/r² | Multiply by r². | = 900*0.01 ~ 9 & 225*0.04 ~ 9 & 100*0.09 ~ 9
why: If intensity follows 1/r², the product with r² stays constant.
## 3.8 Nuclear physics
3 | An isotope has half-life 8.0 days. Calculate its decay constant in s⁻¹. | 1.0 × 10⁻⁶ s⁻¹ | λ = ln 2 / T ; T = 6.9 × 10⁵ s ; 1.0 × 10⁻⁶ s⁻¹ | Convert days to seconds. | = log(2)/(8*86400) ~ 1.0e-6
why: λ = ln 2 ÷ half-life in seconds. Convert the half-life into seconds first.
3 | A source's activity falls from 800 Bq to 100 Bq in 18 hours. Find its half-life. | 6.0 hours | Ratio 1/8 ; 3 half-lives ; 6.0 hours | How many halvings? | = 18/log2(8) ~ 6
why: Three halvings take 800 to 100, so 18 h is three half-lives.
3 | A gamma source gives 360 counts/s at 0.20 m (background removed). Find the count rate at 0.60 m. | 40 counts/s | Inverse square law ; Distance trebles so intensity divides by 9 ; 40 counts/s | Intensity goes as 1/r². | = 360/9 ~ 40
why: Three times the distance gives one ninth the rate.
3 | A reaction has a mass defect of 0.0189 u. Find the energy released in MeV. 1 u = 931.5 MeV. | 17.6 MeV | E = Δm × 931.5 ; Substitutes ; 17.6 MeV | Use the conversion directly. | = 0.0189*931.5 ~ 17.6
why: Multiply the mass defect in u by 931.5. That converts atomic mass units straight into MeV.
3 | Explain the role of the moderator and control rods in a fission reactor. | The moderator slows neutrons so they are more likely to cause fission; control rods absorb neutrons to keep the chain reaction steady | Moderator slows neutrons by collisions ; Slow (thermal) neutrons are more likely to cause fission ; Control rods absorb neutrons to control the rate | One changes speed, one changes number.
why: Slow neutrons cause fission; absorbing spare ones keeps the chain steady.
2 | Estimate the radius of a nucleus of mass number 64. R₀ = 1.2 fm. | 4.8 fm | R = R₀A^(1/3) ; 4.8 fm | Cube root of A. | = 1.2*cbrt(64) ~ 4.8
why: R = R₀ A^(1/3), and the cube root of 64 is 4.
3 | Explain, using binding energy per nucleon, why fusing light nuclei releases energy. | Binding energy per nucleon increases up to iron, so the product nucleus is more tightly bound; the increase in total binding energy is released | Binding energy per nucleon rises for light nuclei ; The product has a greater total binding energy ; The difference is released as energy | Sketch the curve.
why: The products are more tightly bound, and the difference is released.
fig: chain | U-238 > Th-234 (alpha) > Pa-234 (beta) > U-234 (beta)
3 | Explain how the mass and proton numbers change across these three decays. | Mass falls by 4 once; proton number falls by 2 then rises by 1 twice. | alpha: mass −4, protons −2 ; each beta: mass unchanged, protons +1 ; net mass −4 and protons unchanged | Take each step.
why: Alpha removes 4 and 2; each beta-minus adds 1 to the proton number only.
## 3.9 Astrophysics
2 | A telescope has objective focal length 900 mm and eyepiece 15 mm. Find its magnification in normal adjustment. | 60 | M = f_o/f_e ; 60 | Ratio of focal lengths. | = 900/15 ~ 60
why: Magnification is objective focal length over eyepiece focal length.
3 | A star's peak wavelength is 290 nm. Estimate its surface temperature. Wien constant 2.9 × 10⁻³ m K. | 10 000 K | λ_max T = constant ; T = 2.9 × 10⁻³ / 290 × 10⁻⁹ ; 10 000 K | Wien's law. | = 2.9e-3/290e-9 ~ 10000
why: T = Wien constant ÷ peak wavelength. Hotter stars peak at shorter, bluer wavelengths.
3 | A galaxy recedes at 4200 km/s. H = 70 km/s/Mpc. Find its distance and the red-shift z. | 60 Mpc and 0.014 | d = v/H = 60 Mpc ; z = v/c ; 0.014 | Hubble's law, then Doppler. | = 4200/70 ~ 60 & 4200/3e5 ~ 0.014
why: d = v ÷ H and z = v ÷ c. Hubble's law links a galaxy's speed to its distance.
2 | A star has apparent magnitude 6.0 and distance 100 pc. Find its absolute magnitude. | 1.0 | m − M = 5 log(d/10) ; M = 1.0 | d in parsecs. | = 6-5*log10(10) ~ 1
why: M = m − 5 log(d/10). Absolute magnitude is the brightness seen from 10 parsecs.
2 | Define the Schwarzschild radius. | The radius within which the escape velocity exceeds the speed of light | Escape velocity equals c at this radius ; Nothing, including light, escapes from within it | Think about escape velocity.
why: Beyond it not even light can escape. It marks the event horizon of a black hole.
fig: table | Star, Temperature (K), Peak wavelength (nm) / X, 5800, 500 / Y, 2900, ?
2 | Use Wien's law to find the missing peak wavelength. | 1000 nm | peak wavelength × temperature is constant ; 1000 nm | Halving T does what? | = 500*5800/2900 ~ 1000
why: The peak wavelength is inversely proportional to temperature.
## 3.10 Medical physics
2 | A person's eye has a near point too far away. Name the defect and the lens that corrects it. | Long sight, corrected with a converging lens | Long sight (hypermetropia) ; Converging (convex) lens | The rays need extra bending.
why: A converging lens helps bring near objects into focus behind a short or weak eye.
3 | A sound has intensity 1.0 × 10⁻⁵ W/m². Find the intensity level in dB. I₀ = 1.0 × 10⁻¹². | 70 dB | 10 log(I/I₀) ; 10 log(10⁷) ; 70 dB | Decibels are logarithmic. | = 10*log10(1e-5/1e-12) ~ 70
why: dB = 10 log(I/I₀), and the ratio here is 10⁷.
3 | X-rays have half-value thickness 3.0 mm in aluminium. What fraction of the intensity passes through 9.0 mm? | 1/8 | Three half-value thicknesses ; Halved three times ; 1/8 | Count the half thicknesses. | = pow(0.5,9/3) ~ 0.125
why: Nine millimetres is three half-value thicknesses: (½)³.
3 | Explain why coupling gel is used in an ultrasound scan. | Air between probe and skin has very different acoustic impedance, so most ultrasound would be reflected; gel matches impedance so more is transmitted | Air has a very different acoustic impedance from skin ; Most ultrasound would reflect at the air boundary ; Gel removes the air so more is transmitted | Think about acoustic impedance.
why: Gel matches impedance so the sound enters the body.
2 | State one advantage and one disadvantage of an MRI scan compared with a CT scan. | No ionising radiation and good soft tissue contrast; slower, expensive, unsuitable for some metal implants | MRI advantage: no ionising radiation, or better soft tissue contrast ; MRI disadvantage: slower, noisier, more expensive, or unsafe with some metal implants | Which one uses X-rays?
why: Compare safety, detail, speed and cost. Give one point on each side to earn both marks.
fig: line | Thickness (mm) | Intensity (%) | Aluminium: 0,100 3,50 6,25 9,12.5
2 | Use the graph to state the half-value thickness and the attenuation coefficient. | 3 mm, 0.23 mm⁻¹ | half-value thickness 3 mm ; μ = ln 2 ÷ 3 = 0.23 mm⁻¹ | Where is it 50%? | = log(2)/3 ~ 0.231
why: Half intensity gives the thickness, and μ = ln 2 ÷ it.
## 3.11 Engineering physics
3 | A flywheel of moment of inertia 0.80 kg m² spins at 50 rad/s. Find its rotational kinetic energy. | 1000 J | E = ½Iω² ; ½ × 0.80 × 2500 ; 1000 J | The rotational version of ½mv². | = 0.5*0.8*2500 ~ 1000
why: KE = ½Iω². This is the rotating version of one half m v squared.
3 | A torque of 6.0 N m acts on a wheel with I = 1.5 kg m². Find the angular acceleration and the angular velocity after 5.0 s from rest. | 4.0 rad/s² and 20 rad/s | T = Iα ; α = 4.0 rad/s² ; ω = 20 rad/s | Rotational Newton's second law. | = 6/1.5 ~ 4 & 4*5 ~ 20
why: Torque = Iα, then ω = αt. These mirror F = ma and v = at for straight-line motion.
2 | A skater pulls in their arms while spinning. Explain what happens to their angular speed. | Moment of inertia decreases and angular momentum is conserved, so angular speed increases | Moment of inertia decreases ; Angular momentum is conserved so angular speed increases | What stays constant?
why: With no external torque Iω stays constant.
3 | An engine takes 2400 J from a hot source and rejects 1500 J each cycle. Find its efficiency and the work done. | 37.5% and 900 J | W = Q_in − Q_out = 900 J ; η = W/Q_in ; 37.5% | First law over a cycle. | = 900/2400 ~ 0.375
why: Work is heat in minus heat out; efficiency is work over heat in.
3 | A gas expands at a constant 2.0 × 10⁵ Pa from 1.0 × 10⁻³ to 4.0 × 10⁻³ m³ while 1500 J is supplied by heating. Find the change in internal energy. | 900 J | W = pΔV = 600 J ; ΔU = Q − W ; 900 J | First law of thermodynamics. | = 1500-2e5*3e-3 ~ 900
why: First law: change in U = heat supplied − work done by the gas, pΔV.
fig: table | Quantity, Value / Torque (N m), 20 / Angular speed (rad/s), 150
2 | Calculate the power output. | 3000 W | P = Tω ; 3000 W | Rotational power. | = 20*150 ~ 3000
why: Power from a graph or table is energy over time, or torque times angular speed.
## 3.12 Turning points in physics
3 | An electron is accelerated through 500 V from rest. Find its speed. e = 1.60 × 10⁻¹⁹ C, m = 9.11 × 10⁻³¹ kg. | 1.33 × 10⁷ m/s | eV = ½mv² ; v = √(2eV/m) ; 1.33 × 10⁷ m/s | Work done becomes kinetic energy. | = sqrt(2*1.6e-19*500/9.11e-31) ~ 1.325e7
why: eV = ½mv². The electrical energy gained all becomes kinetic energy.
3 | An oil drop of weight 3.2 × 10⁻¹⁴ N is held stationary between plates 5.0 mm apart with 500 V across them. Find its charge. | 3.2 × 10⁻¹⁹ C | E = V/d = 1.0 × 10⁵ V/m ; qE = weight ; 3.2 × 10⁻¹⁹ C | Forces balance. | = 3.2e-14/(500/5e-3) ~ 3.2e-19
why: The field is V ÷ d, and the electric force balances the weight: q = Wd ÷ V.
3 | A particle moves at 0.80c and has a proper lifetime of 2.2 μs. Find its lifetime in the laboratory frame. | 3.7 μs | t = t₀/√(1 − v²/c²) ; √(1 − 0.64) = 0.6 ; 3.7 μs | Moving clocks run slow. | = 2.2/sqrt(1-0.64) ~ 3.667
why: Multiply the proper time by γ = 1 ÷ √(1 − 0.64) = 1.67.
2 | State the two postulates of special relativity. | Physical laws are the same in all inertial frames; the speed of light in free space is the same in all inertial frames | Laws of physics the same in all inertial frames ; Speed of light is invariant | One is about laws, one about light.
why: These led to time dilation and length contraction.
2 | Explain what the Michelson-Morley experiment failed to detect and why it mattered. | No shift in interference fringes when rotated, so no motion through the ether; this supported the invariance of the speed of light | No fringe shift: no evidence of motion relative to an ether ; Consistent with the speed of light being invariant | What was thought to carry light?
why: The expected ether wind would have shifted the fringes; none appeared.
fig: line | Frequency (10¹⁴ Hz) | Max kinetic energy (eV) | Metal: 5,0 7,0.83 9,1.66
3 | Use the graph to find the threshold frequency and explain what it shows. | 5 × 10¹⁴ Hz; photons below it cannot free electrons. | threshold 5 × 10¹⁴ Hz ; below it no emission whatever the intensity ; supports the photon model, one photon to one electron | Where does it meet the axis?
why: Electrons are only emitted above this frequency, supporting photons.
## 3.13 Electronics
2 | An op-amp inverting amplifier has R_f = 100 kΩ and R_in = 5.0 kΩ. Find the voltage gain. | −20 | Gain = −R_f/R_in ; −20 | Include the sign. | = -100/5 ~ -20
why: Gain is −Rf ÷ Rin; the minus shows inversion.
2 | A non-inverting amplifier has R_f = 45 kΩ and R₁ = 5.0 kΩ. Find the gain. | 10 | Gain = 1 + R_f/R₁ ; 10 | One plus the ratio. | = 1+45/5 ~ 10
why: Gain is 1 + Rf ÷ R₁. The output is in phase with the input.
3 | A signal of bandwidth 5 kHz is transmitted by amplitude modulation. State the bandwidth needed and the sidebands for a 200 kHz carrier. | 10 kHz; sidebands from 195 to 205 kHz | Bandwidth = 2 × 5 = 10 kHz ; Lower sideband down to 195 kHz ; Upper sideband up to 205 kHz | Sidebands sit either side of the carrier. | = 200-5 ~ 195 & 200+5 ~ 205
why: AM makes sidebands each side of the carrier, so the bandwidth is twice the signal's.
2 | State the minimum sampling rate for a signal containing frequencies up to 4 kHz, and why. | 8 kHz: at least twice the highest frequency, to avoid losing information | At least 8 kHz ; Twice the highest frequency present | Nyquist.
why: Sampling below twice the highest frequency causes aliasing.
3 | A MOSFET is used as a switch for a lamp. Explain how it operates. | Above the threshold gate voltage it conducts between drain and source; the gate draws almost no current, so a weak sensor signal can switch a large load | Conducts when gate-source pd exceeds the threshold ; Gate has very high resistance so draws negligible current ; So a small signal switches a larger current | What controls conduction?
why: The gate voltage controls a large current with almost none drawn.
fig: table | A, B, Output / 0, 0, 1 / 0, 1, 1 / 1, 0, 1 / 1, 1, 0
2 | Name the gate and write its Boolean expression. | NAND; NOT (A AND B) | NAND ; output is NOT (A.B) | Compare with AND.
why: Output is low only when both inputs are high.
`;
