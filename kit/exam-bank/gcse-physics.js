// AQA GCSE Physics 8463: original questions by Gradify (format: parse.js). Not from AQA's papers.
export default `
## 4.1 Energy
3 | Calculate the kinetic energy of a 1200 kg car travelling at 15 m/s. | 135 000 J | E = ½mv² ; ½ × 1200 × 15² ; 135 000 J | Which equation links energy, mass and speed? ; Square the speed only. | = 0.5*1200*15*15 ~ 135000
spec: 4.1.1.2
why: Kinetic energy is ½mv². Square the speed first: 15² = 225, then ½ × 1200 × 225 = 135 000 J. Forgetting to square gives 9000, fifteen times too small.
3 | A 0.50 kg ball is lifted 2.4 m. g = 9.8 N/kg. Calculate the gain in gravitational potential energy. | 11.8 J | E = mgh ; 0.50 × 9.8 × 2.4 ; 11.8 J | Use mass, field strength and height. | = 0.5*9.8*2.4 ~ 11.76
spec: 4.1.1.2
why: Lifting stores energy gravitationally: E = mgh = 0.50 × 9.8 × 2.4 = 11.76, which is 11.8 J to 3 significant figures.
3 | A 2.0 kg block of aluminium is given 27 000 J and warms by 15 °C. Calculate its specific heat capacity. | 900 J/kg °C | c = ΔE ÷ (m Δθ) ; 27 000 ÷ (2.0 × 15) ; 900 J/kg °C | Rearrange ΔE = mcΔθ. | = 27000/(2*15) ~ 900
spec: 4.1.1.3
why: Specific heat capacity is the energy to warm 1 kg by 1 °C, so divide the energy by both mass and temperature rise: 27 000 ÷ (2.0 × 15) = 900.
2 | A motor takes in 500 J and transfers 350 J usefully. Calculate its efficiency. | 0.70 or 70% | 350 ÷ 500 ; 0.70 (70%) | Efficiency is useful output ÷ total input. | = 350/500 ~ 0.7
spec: 4.1.2.2
why: Efficiency compares what is useful with what was put in: 350 ÷ 500 = 0.70. It can never be more than 1, so if you get 1.43 you have divided upside down.
3 | A kettle transfers 180 000 J in 90 s. Calculate its power in kW. | 2.0 kW | P = E ÷ t ; 2000 W ; 2.0 kW | Power is energy per second. | = 180000/90/1000 ~ 2
spec: 4.1.1.4
why: Power is energy per second: 180 000 ÷ 90 = 2000 W. The question asks for kW, so divide by 1000.
3 | A spring with spring constant 40 N/m is stretched by 0.15 m. Calculate the elastic potential energy stored. | 0.45 J | E = ½ke² ; ½ × 40 × 0.15² ; 0.45 J | Square the extension. | = 0.5*40*0.15*0.15 ~ 0.45
spec: 4.1.1.2
why: Elastic energy is ½ke². Only the extension is squared: ½ × 40 × 0.15² = 0.45 J.
4 | Describe the energy changes as a bungee jumper falls from the platform to the lowest point. | Gravitational potential store decreases; kinetic store rises then falls to zero; elastic potential store of the cord rises once it stretches; some energy is transferred to the thermal store of the surroundings by air resistance | Gravitational potential energy decreases throughout ; Kinetic energy increases at first ; Once the cord stretches, energy is stored elastically and kinetic energy falls to zero ; Some is transferred to the surroundings as heating | Name the store at the start and at the end. ; What changes once the cord goes tight?
spec: 4.1.1.1
why: At the top the energy is gravitational. Falling moves it to kinetic, then the cord stretches and takes it into the elastic store until the jumper stops for an instant, with no kinetic energy left.
2 | Give one renewable energy resource that is reliable, and one disadvantage of using it. | Tidal (or geothermal or hydroelectric); it can damage habitats, or only suits some places | A reliable renewable resource such as tidal, geothermal or hydroelectric ; A matching disadvantage such as habitat damage or limited locations | Which renewables do not depend on the weather?
spec: 4.1.3
why: Reliable means it can supply power when wanted, which wind and solar cannot promise. Tides are predictable and hydroelectric water is stored, but dams and barrages flood or change habitats.
fig: bar | Energy (J) | Input=500, Useful=350, Wasted=150
2 | Calculate the efficiency and say where wasted energy goes. | 0.7; heats the surroundings. | efficiency 0.7 or 70% ; dissipated by heating the surroundings | Useful over input. | = 350/500 ~ 0.7
spec: 4.1.2.2
why: 350 J of 500 J is useful, so efficiency is 0.7. The other 150 J is not destroyed: it spreads into the surroundings as heating and becomes hard to use again.
fig: table | Object, Mass (kg), Speed (m/s) / Bike and rider, 80, 5
2 | Calculate the kinetic energy. | 1000 J | ½ × 80 × 5² ; 1000 J | Square the speed. | = 0.5*80*25 ~ 1000
spec: 4.1.1.2
why: ½mv² = ½ × 80 × 5² = 1000 J. Use the combined mass of bike and rider and square only the speed.
fig: table | Material, Temperature after 20 min (°C) / No wrapping, 48 / Paper, 55 / Wool, 66
3 | Beakers of water started at 80 °C. Name the best insulator, justify it and give one control variable. | Wool: smallest temperature fall; same volume of water. | wool ; it fell least, only 14 °C ; a control such as volume, start temperature or time | Which lost least?
spec: 4.1.2.1 4.1.1.3
why: Every beaker loses energy to the surroundings; the better the insulator, the slower the loss. A fair comparison keeps everything but the wrapping the same.
## 4.2 Electricity
2 | A current of 0.40 A flows for 2.0 minutes. Calculate the charge that flows. | 48 C | Q = It with t = 120 s ; 48 C | Time must be in seconds. | = 0.4*120 ~ 48
spec: 4.2.1.2
why: Charge = current × time, with time in seconds. 2.0 minutes is 120 s, so 0.40 × 120 = 48 C.
3 | A resistor has a potential difference of 9.0 V across it and a current of 0.15 A. Calculate its resistance and state the unit. | 60 Ω | R = V ÷ I ; 60 ; ohms (Ω) | Rearrange V = IR. | = 9/0.15 ~ 60
spec: 4.2.1.3
why: R = V ÷ I = 9.0 ÷ 0.15 = 60. The unit is the ohm, Ω, and it usually carries its own mark.
3 | Two resistors, 4 Ω and 8 Ω, are in series with a 6 V battery. Calculate the potential difference across the 8 Ω resistor. | 4.0 V | Total resistance 12 Ω ; Current 0.50 A ; 4.0 V | Add resistances in series. ; The same current flows through both. | = 6/12*8 ~ 4
spec: 4.2.2
why: Series resistances add to 12 Ω, so the current is 6 ÷ 12 = 0.5 A. That same current flows through the 8 Ω resistor, giving 0.5 × 8 = 4 V. The bigger resistor takes the bigger share.
3 | A 2.3 kW heater runs from the 230 V mains. Calculate the current, and choose a suitable fuse from 3 A, 5 A and 13 A. | 10 A, so use the 13 A fuse | I = P ÷ V ; 10 A ; 13 A fuse | P = VI. ; The fuse must be just above the working current. | = 2300/230 ~ 10
spec: 4.2.4.1
why: I = P ÷ V = 2300 ÷ 230 = 10 A. A fuse must be rated just above the working current: 3 A and 5 A would melt at once, so 13 A.
3 | Explain how the resistance of a filament lamp changes as the current through it increases. | The filament gets hotter; ions vibrate more so electrons collide with them more often; resistance increases | The filament's temperature rises ; Ions vibrate more and electrons collide with them more often ; The resistance increases | Think about temperature first. ; What happens to the ions in the metal?
spec: 4.2.1.4
why: Resistance comes from electrons colliding with ions. More current heats the filament, the ions vibrate more, collisions increase and resistance rises. That is why its I–V graph curves.
2 | State what each of the live, neutral and earth wires does, giving their colours, for two of the three. | Live (brown) carries the alternating potential difference; neutral (blue) completes the circuit; earth (green and yellow) is a safety wire that carries current only if there is a fault | One wire's colour and job correct ; A second wire's colour and job correct | Which wire is only used in a fault?
spec: 4.2.3.2
why: Live carries the alternating voltage and is the dangerous one. Neutral completes the circuit near 0 V. Earth is a safety wire that carries current only if there is a fault.
3 | Explain why the National Grid transmits electricity at a very high potential difference. | For the same power the current is smaller, so less energy is dissipated as heat in the cables, making transmission more efficient | A higher potential difference gives a smaller current for the same power ; Less heating of the cables ; So less energy is wasted | Use P = VI. ; What depends on current in a cable?
spec: 4.2.4.3
why: Power lost in a cable depends on the current squared. For the same power, raising the voltage lowers the current, so far less is wasted as heat.
3 | A step-up transformer has 200 turns on the primary and 4000 on the secondary. The primary potential difference is 11 000 V. Calculate the secondary potential difference. | 220 000 V | Vp/Vs = np/ns ; Vs = 11 000 × 4000 ÷ 200 ; 220 000 V | The ratio of potential differences matches the ratio of turns. | = 11000*4000/200 ~ 220000
spec: 4.2.4.3
why: The voltage ratio equals the turns ratio: 4000 ÷ 200 = 20, so the secondary is 20 × 11 000 = 220 000 V. More turns on the secondary means step-up.
fig: parallel | 6 V | 12 Ω, 6 Ω
3 | Calculate the current in each branch and the total current. | 0.5 A, 1 A, 1.5 A | 0.5 A through 12 Ω ; 1 A through 6 Ω ; total 1.5 A | Each branch gets the full voltage. | = 6/12+6/6 ~ 1.5
spec: 4.2.2
why: Each parallel branch has the full 6 V: 6 ÷ 12 = 0.5 A and 6 ÷ 6 = 1 A. The supply current is the sum of the branches, 1.5 A.
fig: series | 6 V | R1, R2
2 | State the circuit symbol component that measures current and how it is connected here. | Ammeter, in series. | ammeter ; connected in series | Current goes through it.
spec: 4.2.1.1
why: An ammeter is in the loop so all the charge passes through it. A voltmeter goes in parallel across a component.
fig: line | Length of wire (cm) | Resistance (Ω) | Wire: 0,0 20,2 40,4 60,6 80,8
3 | Describe the relationship shown, predict the resistance at 100 cm and say why the current is kept small. | Directly proportional; 10 Ω; to stop heating. | resistance is directly proportional to length ; 10 Ω ; a small current stops the wire warming and changing resistance | Straight through the origin.
spec: 4.2.1.3
why: Twice the length means twice as many ions for electrons to collide with. Heating would change the resistance and spoil the test.
fig: line | Potential difference (V) | Current (A) | Diode: 0,0 0.4,0 0.6,0.05 0.8,0.3 1,0.6
2 | Identify the component from this I-V graph and describe its behaviour. | A diode: conducts only above about 0.6 V in one direction. | diode ; almost no current until about 0.6 V, high resistance in reverse | It acts like a one way valve.
spec: 4.2.1.4
why: A diode has very high resistance until the voltage is large enough in the forward direction. A resistor gives a straight line and a lamp a curve that flattens.
2 | State the difference between direct and alternating potential difference and give the UK mains frequency. | Direct is one way, alternating reverses; 50 Hz. | ac reverses direction and dc does not ; 50 Hz | Mains or battery?
spec: 4.2.3.1
why: A battery gives dc. Mains is about 230 V ac, changing direction 50 times a second (100 reversals).
3 | A 900 W microwave runs for 3 minutes. Calculate the energy transferred. | 162 000 J | time 180 s ; E = Pt ; 162 000 J | Seconds first. | = 900*180 ~ 162000
spec: 4.2.4.2
why: Energy is power times time, with time in seconds. Appliances move energy from the mains to stores such as heating or kinetic.
3 | A plastic rod rubbed with cloth becomes negative. Explain why and what two such rods do. | Electrons move to the rod; they repel. | electrons transfer from the cloth to the rod ; the cloth is left positive ; two negative rods repel | Only electrons move.
spec: 4.2.5.1
why: Rubbing moves electrons, never positive charges. Like charges repel and unlike charges attract without touching.
3 | Describe the electric field around a positive sphere and how its strength changes with distance. | Lines point radially out; weaker further away. | field lines point outwards from the sphere ; spread evenly ; field weaker further away as lines spread | Field arrows show force on a positive charge.
spec: 4.2.5.2
why: The field is where a charge feels a force. Lines spreading apart show it weakening, and a strong field can make air conduct as a spark.
## 4.3 Particle model of matter
3 | A stone has a mass of 135 g. It raises the water in a measuring cylinder from 40 cm³ to 90 cm³. Calculate its density in g/cm³. | 2.7 g/cm³ | Volume 50 cm³ ; 135 ÷ 50 ; 2.7 g/cm³ | The rise in level is the volume. | = 135/(90-40) ~ 2.7
spec: 4.3.1.1
why: The stone's volume is the water it pushes up: 90 − 40 = 50 cm³. Density = 135 ÷ 50 = 2.7 g/cm³.
3 | Calculate the energy needed to melt 0.25 kg of ice at 0 °C. Specific latent heat of fusion = 334 000 J/kg. | 83 500 J | E = mL ; 0.25 × 334 000 ; 83 500 J | No temperature change while melting. | = 0.25*334000 ~ 83500
spec: 4.3.2.3
why: Changing state uses E = mL with no temperature term, because the temperature does not change: 0.25 × 334 000 = 83 500 J.
3 | Explain why the temperature of a pure liquid stays constant while it boils, even though it is being heated. | The energy supplied is used to break the bonds between particles, increasing potential energy rather than kinetic energy | Energy goes into breaking (overcoming) the forces between particles ; The particles' potential energy increases ; Their kinetic energy, and so temperature, does not increase | What does temperature measure? ; Where else can the energy go?
spec: 4.3.2.3
why: During boiling the energy goes into pulling particles apart, raising potential energy. Kinetic energy, which temperature measures, stays the same.
3 | Explain, using particles, why the pressure of a gas in a sealed rigid container rises when it is heated. | Particles move faster, so they hit the walls more often and with more force, giving a greater pressure | Particles move faster (more kinetic energy) ; More frequent collisions with the walls ; Each collision exerts a bigger force | Start with what heating does to the particles. ; Pressure comes from collisions.
spec: 4.3.3.1
why: Temperature measures how fast particles move. Faster particles hit the walls harder and more often, and pressure is the total force of those hits on each square metre.
3 | A gas at 100 kPa occupies 600 cm³. It is compressed slowly at constant temperature to 150 cm³. Calculate the new pressure. | 400 kPa | pV = constant ; 100 × 600 = p × 150 ; 400 kPa | Volume falls by a factor of 4. | = 100*600/150 ~ 400
spec: 4.3.3.2
why: At constant temperature pressure × volume stays the same: 100 × 600 = p × 150, so p = 400 kPa. A quarter of the volume means four times the pressure.
2 | Describe the difference in arrangement and movement of particles in a solid and a gas. | Solid: close together in a regular pattern, vibrating about fixed positions. Gas: far apart, moving randomly at high speed | Solid particles are close, regular and vibrate in place ; Gas particles are far apart and move randomly | Say something about spacing and movement for each.
spec: 4.3.1.2
why: "Describe the difference" needs both arrangement and movement for both states. Fixed places explain why solids keep shape; large gaps and random motion explain why gases fill space and compress.
fig: line | Time (min) | Temperature (°C) | Substance: 0,20 2,50 4,80 6,80 8,80 10,100
3 | Explain what is happening during the flat part of the graph. | Melting or boiling: energy breaks bonds without raising temperature. | a change of state is happening ; energy is still supplied ; it overcomes forces between particles rather than raising temperature | Why does temperature stop?
spec: 4.3.1.2
why: A flat line means energy is going in without the temperature rising, so it is doing something else: breaking bonds to change state.
2 | Define internal energy and say what heating does to it. | Total kinetic and potential energy of particles; increases it. | total kinetic and potential energy of the particles ; heating increases it, raising temperature or changing state | Two parts.
spec: 4.3.2.1
why: Heating either speeds particles up (temperature rises) or pulls them apart (state changes).
3 | A heater supplies 8400 J to 0.20 kg of water. c = 4200 J/kg °C. Calculate the temperature rise. | 10 °C | ΔE = mcΔθ rearranged ; 8400 ÷ (0.20 × 4200) ; 10 °C | Divide by mass and c. | = 8400/(0.2*4200) ~ 10
spec: 4.3.2.2
why: Water has a high specific heat capacity, so it takes a lot of energy for a small temperature rise.
2 | Explain why pumping up a bicycle tyre makes the air warmer. | Work done on the gas increases its internal energy. | work is done on the gas as it is compressed ; particles gain energy so temperature rises | Pushing does work.
spec: 4.3.3.3
why: Compressing a gas quickly transfers energy to its particles, raising their speed and so the temperature.
## 4.4 Atomic structure
2 | An atom is written with mass number 235 and atomic number 92. State the number of neutrons and electrons in the neutral atom. | 143 neutrons and 92 electrons | 143 neutrons ; 92 electrons | Neutrons = mass number − atomic number. | = 235-92 ~ 143
spec: 4.4.1.2
why: Mass number is protons plus neutrons, so neutrons are 235 − 92 = 143. A neutral atom has as many electrons as protons, 92.
2 | Explain what is meant by isotopes. | Atoms of the same element, with the same number of protons, but different numbers of neutrons | Same number of protons ; Different number of neutrons | What stays the same and what changes?
spec: 4.4.1.2
why: Same protons makes them the same element; different neutrons makes them different isotopes. You need both halves for the marks.
3 | Describe how the results of alpha particle scattering led to the nuclear model of the atom. | Most alphas passed straight through, so the atom is mostly empty space; a few were deflected through large angles or back, so there is a small, dense, positive nucleus | Most passed straight through: mostly empty space ; A few were deflected: the nucleus is positively charged ; Very few bounced back: the mass is concentrated in a tiny volume | What did most alphas do? ; What did a very few do?
spec: 4.4.1.3
why: Each observation gives a conclusion. Most passing through means empty space; a few deflecting means a positive charge; very few bouncing back means a tiny, dense centre.
3 | A source has an activity of 640 Bq and a half-life of 6 hours. Calculate its activity after 24 hours. | 40 Bq | 4 half-lives ; Halves 640 four times ; 40 Bq | How many half-lives fit into 24 hours? | = 640/pow(2,24/6) ~ 40
spec: 4.4.2.3
why: 24 hours is four half-lives. Halve four times: 640, 320, 160, 80, 40 Bq.
2 | Radium-226 (atomic number 88) emits an alpha particle. State the mass number and atomic number of the new nucleus. | 222 and 86 | Mass number 222 ; Atomic number 86 | An alpha particle is 2 protons and 2 neutrons. | = 226-4 ~ 222 & 88-2 ~ 86
spec: 4.4.2.2
why: An alpha particle is 2 protons and 2 neutrons, so mass falls by 4 to 222 and atomic number by 2 to 86.
3 | Explain the difference between contamination and irradiation, and why contamination with an alpha source is especially dangerous. | Irradiation is exposure to radiation from a source outside; contamination is radioactive material on or in the object. Inside the body alpha is highly ionising and is absorbed by nearby cells | Irradiation: exposed to radiation without becoming radioactive ; Contamination: radioactive atoms are on or inside the object ; Alpha inside the body is strongly ionising and cannot escape, so damages cells | Where is the source in each case?
spec: 4.4.2.4
why: Irradiated objects do not become radioactive and the exposure stops when you move away. Contamination puts the source on or in you. Alpha is very ionising and, inside the body, has no skin to stop it.
2 | Name one source of background radiation that is natural and one that is man-made. | Natural: radon gas, rocks or cosmic rays. Man-made: medical X-rays or nuclear weapons fallout | natural: radon gas, rocks and soil, cosmic rays or food ; man-made: medical X-rays, nuclear weapons fallout or nuclear accidents | Think of the ground, space and hospitals.
spec: 4.4.3.1
why: Background radiation is all around us from rocks, air and space, plus human uses such as medical scans. Name one of each kind, or the mark for that kind is lost.
fig: line | Time (days) | Count rate (per s) | Source: 0,80 5,40 10,20 15,10
3 | Use the graph to find the half-life and the count rate after 20 days. | 5 days, 5 per second | half-life 5 days ; 20 days is four half-lives ; 5 counts per second | Keep halving. | = 80/pow(2,4) ~ 5
spec: 4.4.2.3
why: The count falls from 80 to 40 in 5 days, so that is the half-life. 20 days is four half-lives: 80 → 40 → 20 → 10 → 5.
fig: atom | C | 2,4
2 | The diagram shows a carbon atom with 6 protons. State where its mass is and its radius compared with the atom. | In the nucleus; about 1/10 000. | nearly all the mass is in the nucleus ; nucleus radius is less than 1/10 000 of the atom | Electrons are very light.
spec: 4.4.1.1
why: Protons and neutrons make the nucleus; electrons at set energy levels fill the much larger space around it.
3 | Choose a source for a medical tracer: A emits alpha with a half-life of 6 hours, B gamma with 6 hours, C gamma with 1000 years. Justify. | B: gamma leaves the body and it decays quickly. | B ; gamma penetrates and can be detected outside ; short half-life limits the dose | Detect it, then let it fade.
spec: 4.4.3.2 4.4.3.3
why: A tracer's radiation must get out to a detector and should not linger. Alpha is absorbed and damaging; a long half-life keeps irradiating.
3 | Describe nuclear fission of uranium and how a chain reaction is controlled. | A neutron is absorbed, the nucleus splits releasing neutrons and energy; control rods absorb neutrons. | a large nucleus absorbs a neutron and splits into two smaller nuclei ; releasing two or three neutrons and energy ; control rods absorb neutrons | One neutron in, several out.
spec: 4.4.4.1
why: Each released neutron can split another nucleus. A reactor keeps on average one going on; a weapon lets all of them.
2 | Describe nuclear fusion and why energy is released. | Light nuclei join; some mass becomes energy. | two light nuclei join to form a heavier one ; some mass is converted into energy | What powers the Sun?
spec: 4.4.4.2
why: In fusion the product has slightly less mass than the parts, and the difference appears as radiation energy.
fig: table | Radiation, Stopped by, Range in air / A, paper, a few cm / B, a few mm aluminium, about 1 m / C, thick lead, very long
3 | Identify radiations A, B and C. | A alpha, B beta, C gamma | A is alpha ; B is beta ; C is gamma | Most ionising is least penetrating.
spec: 4.4.2.1
why: Alpha is a helium nucleus, heavily ionising so it loses energy quickly. Beta is a fast electron. Gamma is an electromagnetic wave that ionises weakly and goes a long way.
## 4.5 Forces
3 | A resultant force of 600 N acts on a 150 kg motorbike. Calculate its acceleration and give the unit. | 4.0 m/s² | a = F ÷ m ; 4.0 ; m/s² | Use F = ma. | = 600/150 ~ 4
spec: 4.5.6.2.2
why: F = ma, so a = F ÷ m = 600 ÷ 150 = 4.0. The unit of acceleration is m/s², not m/s.
3 | A car accelerates uniformly from 8 m/s to 20 m/s in 4.0 s. Calculate its acceleration and the distance travelled. | 3.0 m/s² and 56 m | a = (20 − 8) ÷ 4.0 = 3.0 m/s² ; Uses average speed 14 m/s, or v² − u² = 2as ; 56 m | Acceleration is change in velocity per second. | = (20-8)/4 ~ 3 & (20*20-8*8)/(2*3) ~ 56
spec: 4.5.6.1.5
why: a = change in velocity ÷ time = 12 ÷ 4 = 3 m/s². Distance is average speed × time: (8 + 20) ÷ 2 × 4 = 56 m.
4 | Describe and explain the motion of a skydiver from jumping until reaching terminal velocity. | At first weight is the only large force so acceleration is high; air resistance grows with speed; the resultant force and acceleration fall; when air resistance equals weight the velocity is constant | Initially accelerates because of weight ; Air resistance increases as speed increases ; The resultant force, and so acceleration, decreases ; At terminal velocity air resistance equals weight and velocity is constant | What forces act at the start? ; Which one changes as they speed up?
spec: 4.5.6.1.5
why: Air resistance grows with speed. As it approaches the weight the resultant force shrinks, so acceleration falls. When the two are equal the resultant is zero and speed stays constant.
2 | State the typical meaning of thinking distance and one factor that increases it. | The distance travelled during the driver's reaction time; increased by tiredness, alcohol, drugs, distraction or greater speed | distance travelled during the driver's reaction time ; a factor: greater speed, tiredness, alcohol, drugs or distraction | It happens before the brakes are applied.
spec: 4.5.6.3.1
why: Stopping distance is thinking plus braking. Thinking distance depends on the driver; braking distance depends on the car, road and speed.
3 | A spring obeys Hooke's law. A force of 6.0 N stretches it by 0.040 m. Calculate the force needed for an extension of 0.100 m. | 15 N | k = 6.0 ÷ 0.040 = 150 N/m ; F = 150 × 0.100 ; 15 N | Find the spring constant first. | = 6/0.04*0.1 ~ 15
spec: 4.5.3
why: Extension is proportional to force, so k = 6.0 ÷ 0.040 = 150 N/m and F = 150 × 0.100 = 15 N. This holds only below the limit of proportionality.
3 | A 900 kg car moving at 12 m/s hits a stationary 600 kg car and they stick together. Calculate their speed immediately afterwards. | 7.2 m/s | Momentum before = 900 × 12 = 10 800 kg m/s ; Divides by 1500 kg ; 7.2 m/s | Momentum is conserved. ; The masses move together. | = 900*12/1500 ~ 7.2
spec: 4.5.7.2
why: Momentum before equals momentum after: 900 × 12 = (900 + 600) × v, so v = 7.2 m/s. The joined mass is used because they stick.
2 | A door is pushed with 25 N at 0.80 m from the hinge, at right angles. Calculate the moment. | 20 N m | M = Fd ; 20 N m | Moment is force × perpendicular distance. | = 25*0.8 ~ 20
spec: 4.5.4
why: A moment is force × perpendicular distance from the pivot: 25 × 0.80 = 20 N m. That is why handles sit far from hinges.
3 | Calculate the pressure due to water at a depth of 12 m. Density of water = 1000 kg/m³, g = 9.8 N/kg. | 117 600 Pa | p = hρg ; 12 × 1000 × 9.8 ; 117 600 Pa (about 1.2 × 10⁵ Pa) | Use depth, density and g. | = 12*1000*9.8 ~ 117600
spec: 4.5.5.1.2
why: Liquid pressure is ρgh = 1000 × 9.8 × 12 = 117 600 Pa. It depends on depth, not on the shape of the container.
fig: forces | right=900 N, left=300 N
3 | A car of mass 1200 kg has the forces shown. Calculate its acceleration. | 0.5 m/s² | resultant 600 N ; a = F ÷ m ; 0.5 m/s² | Subtract first. | = (900-300)/1200 ~ 0.5
spec: 4.5.6.2.2
why: First find the resultant: 900 − 300 = 600 N forwards. Then a = F ÷ m = 600 ÷ 1200 = 0.5 m/s². Using 900 N alone ignores the resistance.
fig: line | Time (s) | Velocity (m/s) | Car: 0,0 4,12 10,12
4 | Use the velocity–time graph to find the acceleration in the first 4 s and the total distance. | 3 m/s², 96 m | gradient 12 ÷ 4 ; 3 m/s² ; area of triangle 24 m and rectangle 72 m ; 96 m | Area under the graph. | = 12/4 ~ 3 & 0.5*4*12+6*12 ~ 96
spec: 4.5.6.1.5
why: The gradient gives acceleration, 12 ÷ 4 = 3. The area gives distance: a triangle of 24 m plus a rectangle of 6 s × 12 = 72 m, total 96 m.
2 | Sort speed, velocity, mass and force into scalars and vectors. | Scalars: speed, mass; vectors: velocity, force. | speed and mass are scalars ; velocity and force are vectors | Does direction matter?
spec: 4.5.1.1
why: A vector has size and direction. It is drawn as an arrow whose length shows the size.
2 | Give one contact force and one non-contact force. | Friction; gravity. | a contact force such as friction, tension or air resistance ; a non-contact force such as gravity, electrostatic or magnetic | Do they need to touch?
spec: 4.5.1.2
why: Forces arise from interactions between pairs of objects, either touching or acting through a field.
2 | Calculate the weight of a 65 kg astronaut where g = 1.6 N/kg. | 104 N | W = mg ; 104 N | Mass stays the same. | = 65*1.6 ~ 104
spec: 4.5.1.3
why: Weight is the force of gravity on a mass, so it changes with g while mass does not. It is measured with a newtonmeter.
fig: forces | right=80 N, left=30 N
3 | State the resultant force and describe the motion of a box already moving right. | 50 N right; it speeds up. | resultant 50 N ; to the right ; it accelerates | Subtract opposite forces. | = 80-30 ~ 50
spec: 4.5.1.4
why: Opposite forces subtract. A non-zero resultant in the direction of motion increases the speed.
3 | A force of 45 N pushes a trolley 6 m. Calculate the work done and name the store that increases when friction acts. | 270 J; thermal. | W = Fs ; 270 J ; thermal energy store | Force times distance. | = 45*6 ~ 270
spec: 4.5.2
why: Work done equals energy transferred: 1 J is 1 N moved 1 m. Working against friction warms the surfaces.
2 | Explain why atmospheric pressure is lower at the top of a mountain. | Less air above, and it is less dense. | less weight of air above ; fewer air particles so fewer collisions | What is above you?
spec: 4.5.5.2
why: Atmospheric pressure comes from air molecules hitting surfaces and the weight of the column above.
2 | A runner goes 400 m round a track back to the start. State the distance and displacement. | 400 m; zero. | distance 400 m ; displacement 0 | Where did they end up?
spec: 4.5.6.1.1
why: Distance is the path length. Displacement is the straight line from start to finish, with direction.
3 | State typical speeds for walking and cycling and why a car on a bend at steady speed changes velocity. | 1.5 m/s and 6 m/s; direction changes. | walking about 1.5 m/s ; cycling about 6 m/s ; velocity changes because direction changes | Velocity has direction.
spec: 4.5.6.1.2 4.5.6.1.3
why: Velocity is speed in a stated direction, so turning changes it even when the speedometer does not.
fig: line | Time (s) | Distance (m) | Cyclist: 0,0 10,60 20,120 30,120
3 | Calculate the speed in the first 20 s and describe the motion after that. | 6 m/s; stationary. | gradient 120 ÷ 20 ; 6 m/s ; stationary | Gradient is speed. | = 120/20 ~ 6
spec: 4.5.6.1.4
why: On a distance-time graph the gradient is the speed, and a flat line means the distance is not changing.
2 | A car cruises at a steady 30 m/s. State what Newton's first law says about the forces. | They are balanced: resultant zero. | resultant force is zero ; driving force equals resistive forces | Steady velocity.
spec: 4.5.6.2.1
why: Velocity only changes when there is a resultant force. The engine is still needed to balance the resistance.
2 | A swimmer pushes the water backwards. State the Newton's third law partner force. | The water pushes the swimmer forwards with an equal force. | water pushes the swimmer forwards ; equal size and opposite direction | Two objects, two forces.
spec: 4.5.6.2.3
why: Third law pairs act on different objects, are the same type and are equal and opposite, so they do not cancel.
2 | State a typical reaction time and one factor that lengthens it. | 0.2 to 0.9 s; tiredness. | 0.2 to 0.9 s ; a factor such as tiredness, drugs, alcohol or distraction | Fractions of a second.
spec: 4.5.6.3.2
why: Longer reaction time means further travelled before braking starts. It can be measured with a dropped ruler.
3 | Give two conditions that increase braking distance and explain one. | Wet road, worn tyres: less friction. | a road or weather factor: wet or icy road, or a loose surface ; a vehicle factor: worn tyres, worn brakes or greater mass ; explains one: less friction or grip, or more energy to transfer, so a longer distance | Road and car.
spec: 4.5.6.3.3
why: Braking relies on friction between tyre and road. Less of it gives a smaller decelerating force.
3 | A 1000 kg car at 20 m/s stops in 25 m. Use work done to find the braking force. | 8000 N | kinetic energy 200 000 J ; force × 25 m = 200 000 ; 8000 N | Brakes do work equal to kinetic energy. | = 0.5*1000*400/25 ~ 8000
spec: 4.5.6.3.4
why: The brakes transfer all the kinetic energy to heating. Doubling speed quadruples that energy and so the distance for the same force.
2 | Calculate the momentum of a 0.16 kg ball moving at 30 m/s. | 4.8 kg m/s | p = mv ; 4.8 kg m/s | Mass times velocity. | = 0.16*30 ~ 4.8
spec: 4.5.7.1
why: Momentum is mass times velocity and has a direction.
3 | A 70 kg passenger stops from 15 m/s in 0.5 s. Calculate the force and explain how an airbag helps. | 2100 N; increases the time. | change in momentum 1050 kg m/s ; 2100 N ; longer time gives smaller force | Force is rate of change of momentum. | = 70*15/0.5 ~ 2100
spec: 4.5.7.3
why: The momentum change is fixed by the crash, so spreading it over more time lowers the force.
2 | A force of 600 N acts on an area of 0.015 m². Calculate the pressure. | 40 000 Pa | p = F ÷ A ; 40 000 Pa | Force spread over area. | = 600/0.015 ~ 40000
spec: 4.5.5.1.1
why: Pressure is the force at right angles to each square metre. Fluids push at right angles to every surface they touch.
## 4.6 Waves
2 | A wave has a frequency of 250 Hz and a wavelength of 1.32 m. Calculate its speed. | 330 m/s | v = fλ ; 330 m/s | Multiply frequency by wavelength. | = 250*1.32 ~ 330
spec: 4.6.1.2
why: v = fλ = 250 × 1.32 = 330 m/s, the speed of sound in air, which is a useful sense check.
2 | Describe the difference between transverse and longitudinal waves. | Transverse: oscillations at right angles to the direction of energy transfer. Longitudinal: oscillations parallel to it | Transverse oscillations are perpendicular to the direction of travel ; Longitudinal oscillations are parallel to it | Compare the direction of vibration with the direction of travel.
spec: 4.6.1.1
why: The difference is the direction of vibration compared with the direction the energy travels. Light is transverse; sound is longitudinal. In neither case does the material travel with the wave.
2 | A wave takes 0.020 s for one complete oscillation. Calculate its frequency. | 50 Hz | f = 1 ÷ T ; 50 Hz | Frequency and period are reciprocals. | = 1/0.02 ~ 50
spec: 4.6.1.2
why: Frequency is waves per second, so f = 1 ÷ T = 1 ÷ 0.020 = 50 Hz.
3 | Explain why a ray of light bends towards the normal as it passes from air into glass. | Light travels more slowly in glass; one side of each wavefront slows first, so the wave changes direction towards the normal | Light slows down in glass ; One edge of the wavefront slows before the other ; So the direction changes, towards the normal | What happens to the speed? ; Draw the wavefronts.
spec: 4.6.2.2
why: Light slows in glass. If it arrives at an angle, one edge of the wavefront slows before the other, which swings the wave towards the normal.
2 | Put these in order of increasing frequency and give one use of microwaves: gamma rays, radio waves, visible light, microwaves. | Radio, microwaves, visible, gamma. Use: cooking or satellite communication | Radio, microwaves, visible light, gamma rays ; A correct use of microwaves | Longest wavelength has the lowest frequency.
spec: 4.6.2.1
why: The electromagnetic spectrum runs radio, microwave, infrared, visible, ultraviolet, X-ray, gamma, in rising frequency and falling wavelength.
3 | An ultrasound pulse returns from the seabed 0.80 s after it is sent. Sound travels at 1500 m/s in water. Calculate the depth. | 600 m | Distance travelled = 1500 × 0.80 = 1200 m ; Halves it because the pulse goes there and back ; 600 m | The time is for a round trip. | = 1500*0.8/2 ~ 600
spec: 4.6.1.5
why: The pulse goes down and back, so it covers 1500 × 0.80 = 1200 m in all. The depth is half: 600 m.
3 | Explain why a dull black surface and a shiny silver surface at the same temperature cool at different rates. | Black surfaces are better emitters of infrared radiation, so the black object transfers energy faster and cools more quickly | Black surfaces emit infrared better ; Shiny surfaces emit poorly ; So the black object cools faster | Think about infrared emission.
spec: 4.6.3.1
why: Matt black surfaces emit infrared better than shiny ones, so the black object loses energy faster even though both start at the same temperature.
fig: table | Wave, Frequency (Hz), Wavelength (m) / Sound, 170, 2.0
2 | Calculate the speed of the wave. | 340 m/s | v = fλ ; 340 m/s | Multiply. | = 170*2 ~ 340
spec: 4.6.1.2
why: Wave speed is frequency times wavelength, v = fλ = 170 × 2.0 = 340 m/s. Read each value from the correct column of the table.
fig: ray | reflect | 35 | 35
3 | State the angle of reflection, the law used and what happens at a rough surface. | 35°; angle of incidence equals reflection; diffuse reflection. | 35° ; angle of incidence equals angle of reflection ; rough surfaces scatter in many directions | Measured from the normal.
spec: 4.6.1.3
why: Each ray obeys the law at the point it hits. On a rough surface the normals point different ways, so the light scatters.
3 | Explain how sound is heard and give the usual human range. | Waves make the eardrum vibrate; 20 Hz to 20 000 Hz. | sound waves make the eardrum and solid parts vibrate ; the vibrations are passed to the ear and detected ; 20 Hz to 20 kHz | Vibrations pass from air to solid.
spec: 4.6.1.4
why: The conversion from waves in air to vibrations in solids only works over a limited range, which sets what we hear.
3 | State how radio waves are produced and detected and one danger of ultraviolet. | Alternating current in an aerial; induces one in another; skin damage. | oscillations in an electrical circuit produce radio waves ; they induce an alternating current of the same frequency ; ultraviolet ages skin and raises cancer risk | Circuits and aerials.
spec: 4.6.2.3
why: Electromagnetic waves come from changes in atoms or charges. Ionising ones (UV, X-ray, gamma) can damage cells.
3 | Give a use of infrared, X-rays and gamma rays. | Cooking, medical imaging, sterilising. | infrared such as heaters or cameras ; X-rays for imaging bones ; gamma for sterilising or cancer treatment | Match to penetration.
spec: 4.6.2.4
why: Each use depends on how the wave is absorbed or passes through materials.
fig: lens
3 | The object is beyond the focus of this convex lens. Describe the image and calculate magnification for a 6 cm image of a 2 cm object. | Real, inverted; 3. | real and inverted ; magnification = image height ÷ object height ; 3 | Where do the rays meet? | = 6/2 ~ 3
spec: 4.6.2.5
why: The rays actually cross on the far side, so the image can go on a screen and is upside down. A concave lens always gives a virtual image.
2 | Explain why a red object looks black in blue light. | It reflects only red and there is none to reflect. | the object reflects red and absorbs other colours ; blue light is absorbed so nothing is reflected | What can it reflect?
spec: 4.6.2.6
why: Colour comes from the wavelengths an object reflects. Filters work the same way by transmitting some and absorbing the rest.
2 | What is a perfect black body and what does it emit? | An object that absorbs all radiation; it is also the best emitter. | absorbs all radiation falling on it ; is the best possible emitter | No reflection.
spec: 4.6.3.2
why: Hotter bodies emit more radiation at all wavelengths, with the peak moving to shorter ones. Balance of absorbing and emitting sets the Earth's temperature.
## 4.7 Magnetism and electromagnetism
2 | Describe the difference between a permanent magnet and an induced magnet. | A permanent magnet produces its own field; an induced magnet is only magnetic while in another field and is always attracted | Permanent magnet has its own field ; Induced magnet is magnetic only in another field | What happens when the other magnet is removed?
spec: 4.7.1.1
why: A permanent magnet keeps its own field and can attract or repel. An induced magnet is magnetised only while near a magnet and is always attracted.
3 | Give three ways to increase the strength of an electromagnet. | Increase the current, add more turns, add an iron core | Increase the current ; Increase the number of turns (or turns per metre) ; Add an iron core | Think about the coil and what is inside it.
spec: 4.7.2.1
why: Each change strengthens the field: more current and more turns make more field, and iron concentrates it.
3 | A 0.20 m wire carrying 3.0 A is at right angles to a field of 0.50 T. Calculate the force on it. | 0.30 N | F = BIl ; 0.50 × 3.0 × 0.20 ; 0.30 N | All three quantities multiply. | = 0.5*3*0.2 ~ 0.3
spec: 4.7.2.2
why: F = BIL = 0.50 × 3.0 × 0.20 = 0.30 N. The formula applies when the wire is at right angles to the field.
4 | Explain how a simple d.c. motor keeps turning in one direction. | A current in the coil in a magnetic field gives opposite forces on the two sides, turning it; the split-ring commutator reverses the current every half turn so the forces keep turning it the same way | A current-carrying wire in a field experiences a force ; The two sides carry current in opposite directions, so the forces make the coil rotate ; The split-ring commutator swaps the connections every half turn ; So the current in the coil reverses and rotation continues in the same direction | Why is there a turning effect at all? ; What must change after half a turn?
spec: 4.7.2.3
why: Opposite sides carry current in opposite directions, so they are pushed opposite ways and the coil turns. The split ring swaps the connections every half turn so the push keeps turning it the same way.
3 | State three ways to increase the potential difference induced when a magnet is pushed into a coil. | Move the magnet faster, use a stronger magnet, use more turns | Move faster ; Stronger magnet ; More turns on the coil | It depends on how quickly the field through the coil changes.
spec: 4.7.3.1
why: A voltage is induced when a conductor cuts field lines. Cutting them faster, having more of them, or having more turns to cut them all increase it.
2 | Explain why a transformer does not work with direct current. | A steady current gives a constant magnetic field, so no changing field passes through the secondary coil and no potential difference is induced | A d.c. current produces an unchanging field ; A changing field is needed to induce a potential difference in the secondary | What does induction need?
spec: 4.7.3.4
why: A transformer needs a changing magnetic field. Direct current gives a steady field, so nothing is induced in the secondary coil.
fig: table | Turns on coil, Paper clips held / 10, 3 / 20, 6 / 30, 9
2 | Describe the pattern for this electromagnet and name one variable to control. | Proportional to turns; current. | paper clips proportional to turns ; control current or core | Doubling turns does what?
spec: 4.7.2.1
why: 30 turns hold three times as many clips as 10, so clips are proportional to turns. To make it a fair test, the current (and core) must stay the same.
fig: magnet
3 | Describe the field pattern and where it is strongest, and how to plot it. | Loops from north to south; strongest at the poles; plotting compass. | lines go from north to south ; strongest at the poles where lines are closest ; use a plotting compass, marking its needle direction | Where do lines crowd?
spec: 4.7.1.2
why: The direction of a line is the force on a north pole. A compass is a small magnet that lines up with it, and shows the Earth has a field too.
3 | Explain how a loudspeaker makes sound from an alternating current. | A coil in a magnetic field is pushed back and forth, moving a cone. | the current in the coil produces a force in the magnet's field ; the force reverses as the current alternates ; the cone vibrates and makes sound waves | Motor effect, back and forth.
spec: 4.7.2.4
why: The loudspeaker uses the motor effect; the frequency of the current sets the pitch and its size the loudness.
2 | State what an alternator and a dynamo produce. | Alternator: ac; dynamo: dc. | alternator produces alternating current ; dynamo produces direct current | Slip rings or commutator?
spec: 4.7.3.2
why: Both use the generator effect. A dynamo's split ring commutator swaps connections so current leaves in one direction.
2 | Explain how a moving-coil microphone works. | Sound moves a coil in a magnetic field, inducing a current. | sound waves make the diaphragm and coil vibrate ; the coil moving in the field induces a changing potential difference | A loudspeaker in reverse.
spec: 4.7.3.3
why: The pattern of the induced voltage copies the pattern of the pressure changes.
## 4.8 Space physics
3 | Describe how a star like the Sun forms from a nebula and becomes stable. | Gravity pulls dust and gas together into a protostar; it heats until hydrogen nuclei fuse; fusion pressure balances gravity in the main sequence | Gravity pulls the gas and dust together ; Temperature rises until nuclear fusion starts ; Outward pressure from fusion balances gravity | What force gathers the gas? ; What stops the collapse?
spec: 4.8.1.2
why: Gravity squeezes the cloud until the core is hot enough for fusion. From then the outward pressure from fusion balances gravity, giving a stable main sequence star.
3 | State the life cycle of a star like the Sun after the main sequence. | Red giant, then white dwarf, then black dwarf | Red giant ; White dwarf ; Black dwarf | It is not massive enough to explode as a supernova.
spec: 4.8.1.2
why: When hydrogen runs out the core contracts and the outer layers swell into a red giant. These drift off leaving a white dwarf, which cools. Supernovae happen only to much bigger stars.
2 | Explain how elements heavier than iron are made and spread through the universe. | They are made in supernovae, and the explosion spreads them | Made in a supernova ; The explosion scatters them through space | Fusion in stable stars stops at iron.
spec: 4.8.1.2
why: Fusion in ordinary stars stops at iron because going further takes in energy. A supernova supplies that energy and throws the new elements into space.
3 | A satellite is in a stable circular orbit. Explain why it accelerates although its speed is constant. | Gravity acts towards the centre, changing the direction of motion, so the velocity changes even though the speed does not | Gravity provides a force towards the centre ; The direction of motion keeps changing ; Velocity is a vector, so it changes: that is acceleration | Speed and velocity are not the same.
spec: 4.8.1.3
why: Velocity includes direction. A satellite's direction changes continually, so its velocity changes, and a change in velocity is acceleration, caused by gravity towards the centre.
3 | Explain how red-shift provides evidence for the Big Bang theory. | Light from distant galaxies is shifted to longer wavelengths, so they are moving away; more distant ones move faster, so the universe is expanding from a hotter, denser start | Light from distant galaxies has a longer wavelength than expected ; The further away, the greater the shift and the faster they recede ; So space is expanding, consistent with starting from a small, hot, dense point | What does a longer wavelength tell you about motion?
spec: 4.8.2
why: Red-shift means galaxies are moving away, and the further ones move faster. That is what you would see if all of space were expanding from a small, hot start.
fig: table | Planet, Distance (AU), Orbit time (years) / Earth, 1.0, 1.0 / Mars, 1.5, 1.9 / Jupiter, 5.2, 11.9
2 | Describe the pattern and explain it in terms of gravity. | Further out takes longer: weaker gravity, slower speed, longer path. | orbit time increases with distance ; gravity weaker so speed lower and path longer | Two effects.
spec: 4.8.1.3
why: Gravity weakens with distance, so outer planets move more slowly and also have a longer path to travel. Both make the orbit time longer.
2 | Name what the solar system contains and our galaxy. | The Sun, eight planets, dwarf planets and moons; the Milky Way. | Sun with planets, dwarf planets and natural satellites ; Milky Way | One star.
spec: 4.8.1.1
why: Our solar system is a tiny part of the Milky Way galaxy.
`;
