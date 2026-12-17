// Unit 32: Geophysics. Format: kit/course/notes.js
export default `
## Earth's internal structure
S: Earth is layered: a thin rocky crust, a thick solid but slowly flowing mantle, a liquid iron outer core and a solid iron inner core. We know this mainly from how seismic waves travel through the planet.
LV: Year 3 · Foundation
O: Describe Earth's layers: crust, mantle, outer core and inner core
O: Identify the Moho, Gutenberg and Lehmann discontinuities
O: Explain how seismic waves, mean density and moment of inertia reveal a dense core
PRE: Mechanical waves in solids
H: The layers
- **Crust**: 5–10 km (oceanic, basalt) to 30–70 km (continental, granite); ~0.5% of Earth's mass.
- **Mantle**: to 2890 km; silicate rock (peridotite); solid but convects over geological time; transition zone 410–660 km.
- **Outer core**: 2890–5150 km; liquid iron–nickel with light elements; generates the magnetic field.
- **Inner core**: radius ~1220 km; solid iron; ~5000–6000 °C.
H: Boundaries
- Mohorovičić discontinuity (Moho): crust–mantle.
- Gutenberg discontinuity: mantle–core (S-wave shadow).
- Lehmann discontinuity: outer–inner core (Inge Lehmann, 1936, from P-waves in the shadow zone).
H: Evidence
P: Seismic waves speed up and bend with depth; S-waves vanish below 2890 km (liquid), and P-wave shadow zones reveal the core's size. Earth's mean density (5.5 g cm^{-3}) far exceeds crustal rocks' (~2.7), implying a dense core. Moment of inertia (0.33MR^{2}) confirms mass concentrated towards the centre. Seismic tomography maps 3D variations: cold slabs sinking, hot plumes rising.
X: Why is the inner core solid though hotter than the outer core?
> Pressure increases more steeply with depth than the melting temperature drops
> At ~330 GPa, iron's melting point exceeds the temperature: it freezes
!: The mantle isn't liquid magma; it's solid rock that flows slowly like a very viscous material over millions of years.
T: Mantle | The layer to 2890 km of silicate rock, solid but convecting slowly over geological time.
T: Outer core | The liquid iron–nickel layer from 2890 to 5150 km that generates the magnetic field.
T: Shadow zones | Regions where P-waves or S-waves are not received, revealing the liquid outer core and its size.
SUM: Earth has a thin rocky crust, a solid but slowly flowing mantle, a liquid iron outer core and a solid iron inner core.
SUM: We know this mainly from how seismic waves travel: S-waves vanish below 2890 km and P-wave shadow zones reveal the core's size.
SUM: The inner core is solid though hotter because pressure raises iron's melting point above the temperature.
EV: established | Earth has a thin rocky crust, a solid mantle, a liquid iron outer core and a solid iron inner core, known mainly from how seismic waves travel through the planet
SRC: OpenStax, Astronomy 2e, section 8.1 "The Global Perspective" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/8-1-the-global-perspective
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
SRC: Stein S. and Wysession M., An Introduction to Seismology, Earthquakes, and Earth Structure, Blackwell | secondary | 2003
Q: How was Earth's liquid outer core discovered? | S-waves can't pass through it, creating an S-wave shadow.
Q: Who discovered the inner core? | Inge Lehmann (1936).
M1#physics-u32-01-q1: The thickest layer of Earth is the: | Mantle | Crust | Outer core | Inner core | ~2900 km.
M2#physics-u32-01-q2: Earth's mean density compared with crustal rocks is: | About twice | The same | Half | Ten times | Dense core.

## Earth's gravitational field
S: Earth's gravity varies slightly over its surface because of rotation, shape and density differences underground. Measuring these variations reveals Earth's shape, its interior, ice loss and groundwater changes.
LV: Year 3 · Application
O: Explain why gravity varies over Earth's surface with rotation, oblateness and altitude
O: Describe the geoid and how gravity is measured from the ground and by satellites
O: Calculate the free-air correction for a station at a given height
PRE: Earth's internal structure
PRE: Gravitational field strength
H: Variation
- g ≈ 9.780 m s^{-2} at the equator, 9.832 at the poles.
- Rotation: centrifugal effect ~0.034 m s^{-2} at the equator.
- Oblateness: equatorial radius 21 km larger than polar.
- Altitude: g falls ~3 × 10^{-6} m s^{-2} per metre.
H: The geoid
- The equipotential surface matching mean sea level; up to ±100 m from the reference ellipsoid.
- Reflects mass anomalies in the mantle.
- Basis for heights and ocean circulation measurements.
H: Measuring gravity
- Absolute gravimeters (falling corner cube, atom interferometers) to ~10^{-9}g.
- Relative spring gravimeters for surveys.
- Satellites: GRACE and GRACE-FO (twin satellites measuring separation changes) map monthly mass changes: Greenland and Antarctic ice loss, aquifer depletion; GOCE mapped the geoid.
H: Gravity anomalies
P: Corrections for latitude, elevation (free-air: 3.086 × 10^{-6} m s^{-2} m^{-1}) and rock mass (Bouguer) leave anomalies revealing buried density differences: salt domes, ore bodies, sedimentary basins, mountain roots (isostasy).
X: Free-air correction for a station 500 m above the reference level?
> Δg = 3.086 × 10^{-6} × 500 = 1.54 × 10^{-3} m s^{-2} (154 mGal)
!: Isostasy means mountains have low-density roots; their gravity anomalies are smaller than their visible mass suggests.
T: Geoid | The equipotential surface matching mean sea level, up to ±100 m from the reference ellipsoid.
T: Bouguer | The correction for rock mass between the station and the reference level.
T: Isostasy | The balance by which mountains have low-density roots, so their gravity anomalies are smaller than their visible mass suggests.
SUM: Earth's gravity varies slightly, from 9.780 m s^{-2} at the equator to 9.832 at the poles, because of rotation, shape and density differences.
SUM: GRACE and GRACE-FO map monthly mass changes such as ice loss and aquifer depletion.
SUM: Corrections for latitude, elevation and rock mass leave anomalies revealing buried density differences.
EV: established | Earth's gravity varies slightly over its surface because of rotation, shape and density differences underground
SRC: OpenStax, University Physics Volume 1, section 13.2 "Gravitation Near Earth's Surface" | secondary | 2016 | https://openstax.org/books/university-physics-volume-1/pages/13-2-gravitation-near-earths-surface
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
Q: What is the geoid? | The gravitational equipotential surface approximating mean sea level.
Q: What did GRACE measure? | Monthly changes in Earth's gravity from mass redistribution such as ice loss and groundwater changes.
M1#physics-u32-02-q1: Gravity is stronger at the poles because: | Less centrifugal effect and closer to the centre | More dense rock is concentrated beneath the poles | Earth's magnetic field adds to gravity at the poles | The weight of polar ice adds to the local gravity | Rotation and shape.
M2#physics-u32-02-q2: A Bouguer correction accounts for: | The mass of rock between station and reference level | The variation of gravity with latitude | The effect of the tides only | The variation of air pressure with height | Slab of rock.

## Earth's magnetic field
S: Earth has a magnetic field generated by convection of liquid iron in its outer core. It's mostly dipolar, protects the surface from the solar wind and cosmic rays, and reverses polarity irregularly over geological time.
LV: Year 3 · Foundation
O: Describe Earth's magnetic field, including declination, inclination and its tilt from the rotation axis
O: Explain how the geodynamo sustains the field by convection in the liquid outer core
O: Outline the evidence for field reversals
PRE: Earth's internal structure
PRE: Magnetic fields
H: Description
- Surface strength 25–65 μT; dipole tilted ~10° from the rotation axis.
- Declination (angle from true north) and inclination (dip) vary with location.
- Magnetic poles wander; the north magnetic pole has moved ~50 km per year recently.
- Weakening by ~5% per century since 1840; South Atlantic Anomaly (weak region affecting satellites).
H: The geodynamo
P: Convection in the conducting liquid outer core, driven by cooling and inner-core growth (releasing light elements), combined with Earth's rotation (Coriolis), sustains the field by dynamo action. Without regeneration, the field would decay in ~20 000 years. Simulations (Glatzmaier–Roberts, 1995) reproduced spontaneous reversals.
H: Reversals
- Last full reversal: ~780 000 years ago (Brunhes–Matuyama).
- Intervals irregular (10^{4}–10^{7} years); reversals take ~1000–10 000 years.
- Recorded in rocks (paleomagnetism).
H: Protection
- Magnetosphere deflects the solar wind; Mars lost its global field and much of its atmosphere.
X: A compass in London points ~1° from true north (2025), but needles also dip. Why?
> The field is inclined downward at ~66° in London
> Compasses are balanced to stay horizontal; dip needles show inclination
!: The geodynamo isn't a permanent magnet; Earth's core is far above the Curie temperature of iron.
T: Geodynamo | Dynamo action in the conducting liquid outer core, driven by convection and Earth's rotation, that sustains the field.
T: Inclination | The dip of the field below the horizontal; about 66° in London.
T: Declination | The angle between magnetic north and true north.
SUM: Earth's magnetic field is generated by convection of liquid iron in its outer core and is mostly dipolar.
SUM: It reverses polarity irregularly; the last full reversal was about 780 000 years ago.
SUM: The magnetosphere deflects the solar wind; Mars lost its global field and much of its atmosphere.
EV: established | Earth's magnetic field is generated by convection of liquid iron in its outer core and reverses polarity irregularly
SRC: OpenStax, Astronomy 2e, section 8.1 "The Global Perspective" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/8-1-the-global-perspective
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
Q: What generates Earth's magnetic field? | A dynamo driven by convection in the liquid iron outer core.
Q: When was the last geomagnetic reversal? | About 780 000 years ago.
M1#physics-u32-03-q1: The South Atlantic Anomaly is: | A region of weak magnetic field | A region of unusually strong gravity | A major warm ocean current | An active earthquake zone | Satellites affected.
M2#physics-u32-03-q2: Without dynamo action, Earth's field would decay in about: | 20 000 years | 1 day | Billions of years | 1 year | Ohmic decay.

## Geothermal energy
S: Earth's interior is hot, from primordial heat of formation and radioactive decay. Heat flows out through the surface, and where it's concentrated it can be tapped for electricity and heating.
LV: Year 3 · Application
O: Describe Earth's heat budget and the sources of its internal heat
O: Calculate the temperature at depth from the geothermal gradient
O: Compare hydrothermal, enhanced geothermal and ground-source heat pump resources
PRE: Earth's internal structure
H: Earth's heat budget
- Total surface heat flow ~47 TW (~0.09 W m^{-2} average).
- Sources: ~half radiogenic (U, Th, K decay), ~half primordial cooling; measured partly with geoneutrinos.
- Geothermal gradient ~25–30 °C per km in the crust.
H: Geothermal resources
- **Hydrothermal**: hot water/steam reservoirs near volcanic areas (Iceland, New Zealand, The Geysers in California).
- **Enhanced geothermal systems**: fracture hot dry rock and circulate water.
- **Ground-source heat pumps**: shallow ground (~10–15 °C year-round) for heating and cooling anywhere.
H: Power generation
P: Dry steam, flash and binary-cycle plants convert geothermal heat to electricity; efficiency is limited by low temperature (Carnot). Iceland gets ~25% of electricity and ~90% of heating from geothermal. Global capacity ~16 GW; advanced drilling (borrowed from oil and gas) is expanding its reach.
X: Temperature at 5 km depth with a 30 °C km^{-1} gradient and 10 °C surface?
> T = 10 + 30 × 5 = 160 °C
D: phys-u32-geotherm
!: Geothermal heat flow per square metre is tiny (~0.1 W) compared with sunlight (~200 W average); useful only where concentrated or extracted over large volumes.
T: Geothermal gradient | The rise of temperature with depth, about 25–30 °C per km in the crust.
T: Radiogenic | Heat from the decay of U, Th and K, about half of Earth's heat flow.
T: Enhanced geothermal systems | Systems that fracture hot dry rock and circulate water through it.
SUM: Earth's interior is hot from primordial heat of formation and radioactive decay, with total heat flow of about 47 TW.
SUM: Where heat is concentrated it can be tapped for electricity and heating, as in Iceland.
SUM: Geothermal heat flow per square metre is tiny compared with sunlight, so it is useful only where concentrated.
EV: established | Earth's interior heat comes from primordial heat of formation and radioactive decay
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
SRC: MacKay D.J.C., Sustainable Energy: Without the Hot Air, UIT Cambridge | secondary | 2009 | https://www.withouthotair.com/
Q: Where does Earth's internal heat come from? | Radioactive decay and primordial heat from formation.
Q: How do ground-source heat pumps work? | They use the stable shallow ground temperature as a heat source or sink.
M1#physics-u32-04-q1: Earth's total surface heat flow is about: | 47 TW | 47 GW | 47 PW | 4.7 W | Global.
M2#physics-u32-04-q2: Iceland uses geothermal energy because: | It sits on a mid-ocean ridge with volcanic activity | It's very sunny, so the ground heats up strongly | It's cold, so the temperature difference is large | It has large oil reserves that heat the rocks | Plate boundary.

## Seismology
S: Seismology studies earthquakes and the seismic waves they create. By recording waves at stations worldwide, seismologists locate earthquakes, measure their size, and image Earth's interior.
LV: Year 3 · Application
O: Explain how the S–P arrival time difference is used to locate earthquakes
O: Calculate moment magnitude from seismic moment
O: Describe how seismic tomography and normal modes image Earth's interior
PRE: Earth's internal structure
H: Instruments
- Seismometers measure ground motion: modern broadband instruments detect nanometre motions across periods from 0.01 s to hours.
- Global networks (GSN), dense arrays (USArray), ocean-bottom seismometers, fibre-optic distributed acoustic sensing.
H: Locating earthquakes
- S–P arrival time difference gives distance (~8 km per second of delay locally).
- Three or more stations triangulate the epicentre; depth from arrival patterns.
H: Magnitude scales
E: M_{L} = log_{10}A + correction :: Richter (local)
E: M_{w} = (2/3)log_{10}M_{0} − 6.07 :: moment magnitude (M_{0} in N m)
E: M_{0} = μAD :: seismic moment (rigidity × fault area × slip)
- Each magnitude unit: ~32 times more energy.
- Largest recorded: 1960 Chile, M_{w} 9.5.
H: Seismic imaging
P: Seismic tomography uses millions of travel times to map 3D velocity variations: subducting slabs, mantle plumes, large low-shear-velocity provinces under Africa and the Pacific. Normal modes ("ringing" of the whole Earth after large quakes) constrain density. Seismometers on the Moon and Mars (InSight, 2018–22) revealed their cores.
X: S arrives 30 s after P. Distance?
> d ≈ 8 km s^{-1} × 30 s ≈ 240 km
D: phys-u32-travel-times
!: The Richter scale saturates for large earthquakes; moment magnitude is used for big events.
T: Seismic moment | M_{0} = μAD: rigidity × fault area × slip.
T: Moment magnitude | M_{w} = (2/3)log_{10}M_{0} − 6.07, used for big events because the Richter scale saturates.
T: Seismic tomography | Using millions of travel times to map 3D velocity variations inside Earth.
SUM: Seismology studies earthquakes and the seismic waves they create.
SUM: Three or more stations triangulate the epicentre from S–P delays; each magnitude unit is about 32 times more energy.
SUM: Seismic tomography maps subducting slabs and mantle plumes, and seismometers on the Moon and Mars revealed their cores.
EV: established | By recording seismic waves at stations worldwide, seismologists locate earthquakes, measure their size, and image Earth's interior
SRC: Stein S. and Wysession M., An Introduction to Seismology, Earthquakes, and Earth Structure, Blackwell | secondary | 2003
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
Q: How do seismologists locate an earthquake? | Using S–P time differences at several stations to triangulate.
Q: What is seismic moment? | M_{0} = μAD: rigidity times fault area times average slip.
M1#physics-u32-05-q1: A magnitude 7 quake releases roughly how much more energy than a magnitude 5? | ~1000 times | 2 times | 100 times | 20 times | 32^{2}.
M2#physics-u32-05-q2: The largest recorded earthquake was: | 1960 Chile, M_{w} 9.5 | 2011 Japan | 2004 Sumatra | 1906 San Francisco | Valdivia.

## Earthquake waves
S: Earthquakes radiate several kinds of seismic wave: fast compressional P-waves, slower shear S-waves through the body of the Earth, and surface waves that do most of the shaking damage.
LV: Year 3 · Application
O: Compare P-waves, S-waves, Love waves and Rayleigh waves
O: Explain why S-waves cannot pass through liquids while P-waves pass through solids and liquids
O: Explain how earthquake early warning uses P-wave detection
PRE: Seismology
H: Body waves
E: v_{P} = √((K + 4μ/3)/ρ); v_{S} = √(μ/ρ)
- P (primary): compressional; fastest (~6 km s^{-1} in crust, ~13 in deep mantle); pass through solids and liquids.
- S (secondary): shear; ~3.5 km s^{-1} in crust; not through liquids.
- v_{P}/v_{S} ≈ √3 for typical rocks.
H: Surface waves
- **Love waves**: horizontal shearing; faster surface wave.
- **Rayleigh waves**: rolling, elliptical ground motion; largest amplitudes at distance.
- Dispersive: long periods travel faster, sampling deeper.
H: Propagation effects
- Refraction and reflection at layers; phases named PcP, PKP, SKS, etc.
- Shadow zones: P (103°–142° from the source) and S (> 103°).
- Attenuation; site amplification in soft sediments (Mexico City 1985: lake-bed resonance).
H: Early warning
P: P-waves carry little damaging energy but arrive first; detecting them lets systems (Japan, Mexico, ShakeAlert on the US west coast, Android phone networks) warn of approaching S and surface waves seconds to tens of seconds ahead, enough to stop trains and take cover.
X: How much warning does a city 100 km away get from a P-wave detection near the epicentre?
> P arrives in ~16 s; S in ~28 s
> Warning ~10 s after processing delays
!: Soft sediments amplify shaking; damage depends on local geology as well as magnitude and distance.
T: P-waves | Compressional body waves, the fastest, passing through solids and liquids.
T: S-waves | Shear body waves, about 3.5 km s^{-1} in crust, that cannot pass through liquids.
T: Rayleigh waves | Surface waves with rolling, elliptical ground motion and the largest amplitudes at distance.
SUM: Earthquakes radiate fast compressional P-waves, slower shear S-waves and surface waves that do most of the damage.
SUM: Shadow zones, refraction and reflection shape where waves arrive; soft sediments amplify shaking.
SUM: P-waves arrive first, so detecting them gives seconds to tens of seconds of warning.
EV: established | Earthquakes radiate fast compressional P-waves, slower shear S-waves, and surface waves that do most of the shaking damage
SRC: Stein S. and Wysession M., An Introduction to Seismology, Earthquakes, and Earth Structure, Blackwell | secondary | 2003
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
Q: Why don't S-waves pass through the outer core? | Liquids have no shear rigidity.
Q: Which waves usually cause most damage? | Surface waves (and S-waves near the source).
M1#physics-u32-06-q1: The fastest seismic waves are: | P-waves | S-waves | Love waves | Rayleigh waves | Compressional.
M2#physics-u32-06-q2: Earthquake early warning uses: | The fast but weak P-waves | The slower, stronger S-waves | The surface Love waves | Tidal changes in sea level | Seconds of warning.

## Earthquake mechanisms
S: Most earthquakes happen when stress builds up on faults until the rocks suddenly slip, releasing stored elastic energy. The style of slip depends on the forces at plate boundaries.
LV: Year 3 · Foundation
O: Explain Reid's elastic rebound theory
O: Distinguish normal, reverse and strike-slip faults
O: Use the Gutenberg–Richter law to estimate how many M5 earthquakes occur per M6
PRE: Earthquake waves
PRE: Stress and strain
H: Elastic rebound
P: Reid's theory (after the 1906 San Francisco earthquake): plates move steadily, but faults stay locked by friction, so rocks bend elastically. When stress exceeds friction, the fault slips suddenly and the rocks snap back. Cycles repeat over decades to millennia.
H: Fault types
- **Normal**: extension; hanging wall drops (rifts, mid-ocean ridges).
- **Reverse/thrust**: compression; hanging wall rises (subduction zones, mountains). Megathrusts give the largest quakes.
- **Strike-slip**: horizontal sliding (San Andreas, North Anatolian).
- Focal mechanisms ("beach balls") from first-motion patterns reveal fault orientation.
H: Friction and rupture
- Rate-and-state friction explains stick-slip behaviour.
- Ruptures propagate at ~2–3 km s^{-1}; large ones over hundreds of km (2004 Sumatra: 1300 km).
- Aftershocks: Omori's law (rate ∝ 1/t).
- Gutenberg–Richter law: log N = a − bM (b ≈ 1).
- Slow slip events and tremor release stress quietly.
H: Induced seismicity
- Reservoir loading, wastewater injection (Oklahoma 2010s), geothermal stimulation, mining.
X: Gutenberg–Richter with b = 1: how many M5 quakes per M6?
> 10 times as many
D: phys-u32-gutenberg-richter
!: Earthquake prediction (specific time, place, size) isn't currently possible; forecasting gives probabilities.
T: Elastic rebound | Faults stay locked by friction while rocks bend elastically, then slip suddenly when stress exceeds friction.
T: Strike-slip | A fault with horizontal sliding, such as the San Andreas.
T: Gutenberg–Richter law | log N = a − bM with b ≈ 1.
SUM: Most earthquakes happen when stress builds on faults until rocks suddenly slip, releasing stored elastic energy.
SUM: Normal faults come from extension, reverse faults from compression and strike-slip faults from horizontal sliding.
SUM: Earthquake prediction isn't currently possible; forecasting gives probabilities.
EV: established | Most earthquakes happen when stress builds up on faults until the rocks suddenly slip, releasing stored elastic energy
SRC: OpenStax, Astronomy 2e, section 8.2 "Earth’s Crust" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/8-2-earths-crust
SRC: Stein S. and Wysession M., An Introduction to Seismology, Earthquakes, and Earth Structure, Blackwell | secondary | 2003
Q: What is elastic rebound theory? | Strain builds up in rocks across a locked fault until it slips suddenly, releasing energy.
Q: What does the Gutenberg–Richter law describe? | The number of earthquakes falls tenfold for each unit increase in magnitude.
M1#physics-u32-07-q1: Megathrust earthquakes occur at: | Subduction zones | Mid-ocean ridges | Hotspots | Continental interiors only | Reverse faults.
M2#physics-u32-07-q2: Omori's law describes: | The decay of aftershock rates | The magnitude of the main shock | The speed of seismic waves | The length of the ruptured fault | ∝ 1/t.

## Plate tectonics
S: Earth's outer shell, the lithosphere, is broken into about 15 major plates that move a few centimetres a year over the mantle. Their interactions build mountains, open oceans, and cause most earthquakes and volcanoes.
LV: Year 3 · Foundation
O: Describe divergent, convergent and transform plate boundaries
O: Outline the evidence for plate tectonics from continental drift to GPS
O: Calculate how long the Atlantic takes to open 5000 km at its present spreading rate
PRE: Earthquake mechanisms
H: Plate boundaries
- **Divergent**: plates separate; new crust forms (Mid-Atlantic Ridge, East African Rift).
- **Convergent**: plates collide; subduction (Andes, Japan) or continental collision (Himalayas).
- **Transform**: plates slide past (San Andreas).
H: Evidence
- Wegener's continental drift (1912): matching coastlines, fossils, rocks.
- Seafloor spreading (Hess, 1960s); magnetic stripes (Vine–Matthews–Morley, 1963).
- Ocean floor ages: youngest at ridges; none older than ~200 million years.
- Earthquake belts outlining plates; Wadati–Benioff zones along subducting slabs.
- GPS directly measures plate motions (mm per year).
H: Driving forces
P: Slab pull (sinking cold, dense lithosphere at subduction zones) dominates, with ridge push and mantle drag contributing. Plate tectonics recycles crust, regulates CO_{2} through weathering and volcanism over millions of years, and may be essential for long-term habitability. Earth is the only known planet with active plate tectonics.
X: The Atlantic widens ~2.5 cm per year. How long to open 5000 km?
> 5 × 10^{8} cm/2.5 cm per year = 200 million years
!: Plates aren't floating on liquid magma; they move over a solid but slowly flowing mantle.
T: Lithosphere | Earth's outer shell, broken into about 15 major plates.
T: Seafloor spreading | The formation of new crust at ridges, recorded by magnetic stripes.
T: Slab pull | The sinking of cold, dense lithosphere at subduction zones, the dominant driving force.
SUM: Earth's lithosphere is broken into about 15 major plates that move a few centimetres a year over the mantle.
SUM: Their interactions build mountains, open oceans, and cause most earthquakes and volcanoes.
SUM: Slab pull dominates the driving forces, with ridge push and mantle drag contributing.
EV: established | The lithosphere is broken into about 15 major plates that move a few centimetres a year over the mantle
SRC: OpenStax, Astronomy 2e, section 8.2 "Earth’s Crust" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/8-2-earths-crust
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
Q: What evidence came from magnetic stripes on the seafloor? | Symmetric reversal patterns on either side of ridges proved seafloor spreading.
Q: What is the main driving force of plate motion? | Slab pull at subduction zones.
M1#physics-u32-08-q1: The Himalayas formed at a: | Continental collision | Divergent boundary | Transform fault | Hotspot | India–Eurasia.
M2#physics-u32-08-q2: The oldest ocean floor is about: | 200 million years | 4 billion years | 1 million years | 10 billion years | Subduction recycles.

## Mantle convection
S: Although solid, Earth's mantle flows slowly by creep, carrying heat from the core to the surface in convection currents. This motion drives plate tectonics, volcanism at hotspots and the long-term cooling of the planet.
LV: Year 3 · Application
O: Calculate the Rayleigh number for the mantle and compare it with the critical value
O: Describe subducting slabs, plumes and LLSVPs in the mantle
O: Explain how post-glacial rebound measures mantle viscosity
PRE: Plate tectonics
PRE: Convection
H: Physics
E: Ra = ρgαΔTd^{3}/(κη) :: Rayleigh number
- Mantle Ra ~10^{7}–10^{8}: vigorous convection despite viscosity ~10^{21} Pa s.
- Flow speeds ~cm per year; overturn time ~100–200 million years.
H: Structure
- Cold subducting slabs sink, some to the core–mantle boundary.
- Hot plumes rise from the deep mantle, possibly feeding hotspots (Hawaii, Iceland, Yellowstone).
- Large low-shear-velocity provinces (LLSVPs) under Africa and the Pacific: dense, hot piles.
- Debate: whole-mantle versus layered convection; tomography supports considerable whole-mantle flow.
H: Viscosity from rebound
P: After ice sheets melted ~10 000 years ago, land in Scandinavia and Canada has been rising (up to ~1 cm per year): post-glacial rebound. Its rate measures mantle viscosity (~10^{21} Pa s). Hotspot tracks (Hawaiian–Emperor seamount chain) record plate motion over hotspots.
X: Rayleigh number check: if ρ = 4000, g = 10, α = 3 × 10^{-5}, ΔT = 2000 K, d = 3 × 10^{6} m, κ = 10^{-6}, η = 10^{21}?
> Ra = 4000 × 10 × 3 × 10^{-5} × 2000 × 2.7 × 10^{19}/(10^{-6} × 10^{21})
> ≈ 6.5 × 10^{7}: far above the critical ~10^{3}
!: Solid rock can convect because over millions of years it deforms by slow creep of crystal defects.
T: Rayleigh number | Ra = ρgαΔTd^{3}/(κη); about 10^{7}–10^{8} for the mantle.
T: Post-glacial rebound | The rising of land in Scandinavia and Canada since ice sheets melted, whose rate measures mantle viscosity.
T: Plumes | Hot material rising from the deep mantle, possibly feeding hotspots.
SUM: Although solid, the mantle flows slowly by creep, carrying heat to the surface in convection currents.
SUM: Its Rayleigh number is far above the critical value, so convection is vigorous despite viscosity of about 10^{21} Pa s.
SUM: This motion drives plate tectonics and volcanism at hotspots.
EV: established | Earth's solid mantle flows slowly by creep, carrying heat from the core to the surface in convection currents
SRC: OpenStax, College Physics 2e, section 14.6 "Convection" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/14-6-convection
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
Q: How can the solid mantle convect? | Rock deforms slowly by creep over geological time, behaving as a very viscous fluid.
Q: What is post-glacial rebound? | Slow uplift of land after ice sheets melted, revealing mantle viscosity.
M1#physics-u32-09-q1: Mantle viscosity is about: | 10^{21} Pa s | 10^{-3} Pa s | 1 Pa s | 10^{50} Pa s | Very viscous.
M2#physics-u32-09-q2: Hawaii is thought to lie over a: | Mantle plume (hotspot) | Ocean subduction zone | Transform plate fault | Continental rift valley | Volcanic chain.

## Earth's rotation
S: Earth spins once every sidereal day, but its rotation isn't perfectly steady: the length of day varies, the axis wobbles and precesses, and tides are gradually slowing it down.
LV: Year 3 · Foundation
O: Distinguish the sidereal day and the solar day
O: Describe variations in Earth's rotation, including tidal braking, polar motion and precession
O: Explain why the 2011 earthquake shortened the day using conservation of angular momentum
PRE: Precession and nutation
H: Basics
- Sidereal day: 23 h 56 min 4 s; solar day: 24 h on average.
- Equatorial speed ~465 m s^{-1}.
- Rotation flattens Earth (oblateness 1/298).
H: Variations
- **Length of day**: milliseconds of variation from atmospheric winds, ocean currents, core–mantle coupling, earthquakes (2011 Japan shortened the day by ~1.8 μs).
- **Tidal braking**: day lengthens ~1.7–2 ms per century; the Moon recedes ~3.8 cm per year; ~400 million years ago a year had ~400 days (coral growth bands).
- **Leap seconds**: added to keep UTC aligned with Earth's rotation; to be abolished by 2035.
- **Polar motion**: Chandler wobble (~433 days), annual wobble.
- **Precession**: 26 000-year cycle; nutation (18.6 years).
H: Measuring it
P: VLBI observations of distant quasars, satellite laser ranging, GNSS and ring-laser gyroscopes track Earth's orientation to fractions of a millisecond of arc. Melting ice and groundwater shifts change Earth's moment of inertia, measurably altering rotation and polar motion.
X: Why did the 2011 earthquake shorten the day?
> Mass moved slightly towards Earth's axis, reducing the moment of inertia
> L = Iω conserved: ω increased slightly
!: The day isn't slowing at a steady rate; short-term variations can temporarily speed Earth up (2020–22 had record short days).
T: Sidereal day | One rotation relative to the stars: 23 h 56 min 4 s.
T: Tidal braking | The slowing of Earth's rotation by tides, lengthening the day by about 1.7–2 ms per century.
T: Chandler wobble | A polar motion with a period of about 433 days.
SUM: Earth's rotation isn't perfectly steady: the length of day varies, the axis wobbles and precesses, and tides slow it down.
SUM: Mass moving towards the axis reduces the moment of inertia, so ω increases with L = Iω conserved.
SUM: VLBI, satellite laser ranging and GNSS track Earth's orientation precisely.
EV: established | Earth's rotation isn't perfectly steady: the length of day varies, the axis wobbles and precesses, and tides are slowing it down
SRC: OpenStax, Astronomy 2e, section 4.1 "Earth and Sky" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/4-1-earth-and-sky
SRC: OpenStax, University Physics Volume 1, section 13.6 "Tidal Forces" | secondary | 2016 | https://openstax.org/books/university-physics-volume-1/pages/13-6-tidal-forces
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
Q: Why is the day gradually lengthening? | Tidal friction transfers angular momentum from Earth's spin to the Moon's orbit.
Q: What is the Chandler wobble? | A free wobble of Earth's rotation axis with a ~433-day period.
M1#physics-u32-10-q1: A sidereal day is about: | 23 h 56 min | 24 h exactly | 25 h | 23 h | Relative to stars.
M2#physics-u32-10-q2: 400 million years ago, a year had about: | 400 days | 365 days | 300 days | 1000 days | Faster rotation.

## Paleomagnetism
S: Paleomagnetism studies Earth's ancient magnetic field recorded in rocks. As rocks form, magnetic minerals lock in the field's direction, preserving records of reversals and plate motions over billions of years.
LV: Year 3 · Application
O: Describe how rocks record the field by thermoremanent, detrital and chemical magnetisation
O: Explain how magnetic stripes and apparent polar wander support plate motions
O: Calculate the latitude at which a rock formed from its remanent inclination
PRE: Earth's magnetic field
H: Recording the field
- **Thermoremanent magnetisation**: lavas cooling through the Curie temperature of magnetite (~580 °C).
- **Detrital remanent magnetisation**: magnetic grains aligning as sediments settle.
- **Chemical remanent magnetisation**: minerals growing in a field.
H: Discoveries
- Field reversals (Brunhes, 1906; Matuyama, 1929).
- Magnetic stripes on the seafloor: proof of seafloor spreading.
- Apparent polar wander paths: continents moved, not the poles; different continents' paths match only if continents are rejoined (Pangaea).
- Geomagnetic polarity timescale: dating rocks by their pattern of reversals.
H: Deep time
P: Paleointensity measurements show Earth has had a magnetic field for at least 3.5–4 billion years. A weak field around 565 million years ago might signal the time before the inner core started to solidify, which strengthened the dynamo. Archaeomagnetism records recent field changes in pottery and kilns.
X: A lava's remanent inclination is 30°. Its latitude when formed (dipole field: tan I = 2 tan λ)?
> tan λ = tan 30°/2 = 0.289
> λ ≈ 16°
D: phys-u32-inclination-latitude
!: Rocks record the field direction at the time they formed, not today's field; that's what makes them useful.
T: Thermoremanent magnetisation | Magnetisation locked in as lavas cool through the Curie temperature of magnetite (about 580 °C).
T: Apparent polar wander | Paths showing continents moved, not the poles.
T: Curie temperature | The temperature (about 580 °C for magnetite) below which minerals lock in the field direction.
SUM: Paleomagnetism studies Earth's ancient field recorded in rocks as magnetic minerals lock in the field's direction.
SUM: Magnetic stripes on the seafloor proved seafloor spreading, and apparent polar wander paths show continents moved.
SUM: Earth has had a magnetic field for at least 3.5–4 billion years.
EV: established | As rocks form, magnetic minerals lock in the field's direction, preserving records of reversals and plate motions
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
SRC: Stein S. and Wysession M., An Introduction to Seismology, Earthquakes, and Earth Structure, Blackwell | secondary | 2003
Q: How do lavas record Earth's magnetic field? | Magnetic minerals align with the field as they cool through their Curie temperature.
Q: What is apparent polar wander? | The apparent movement of ancient magnetic poles over time, actually showing continental drift.
M1#physics-u32-11-q1: Magnetite's Curie temperature is about: | 580 °C | 100 °C | 1500 °C | 20 °C | Blocking temperature.
M2#physics-u32-11-q2: Paleomagnetism proved: | Seafloor spreading and continental drift | The Big Bang origin of the universe | The age of the Earth from radioactivity | The cause of the dinosaurs' extinction | Magnetic stripes.

## Geophysical surveying
S: Geophysical surveying uses physical measurements at or above the surface to investigate what lies beneath: rock layers, minerals, water, archaeology and hazards, without digging.
LV: Year 3 · Foundation
O: Identify the physical property each geophysical surveying method senses
O: Explain non-uniqueness and the role of inversion in surveying
O: Outline applications of geophysical surveying
PRE: Earth's gravitational field
H: Methods and properties
- **Seismic** (velocity, density): reflection and refraction; oil and gas, crustal structure.
- **Gravity** (density).
- **Magnetic** (magnetic susceptibility).
- **Electrical resistivity** (conductivity).
- **Electromagnetic** (conductivity): induction methods; airborne surveys.
- **Ground-penetrating radar** (permittivity).
- **Radiometric** (natural gamma: K, U, Th).
- **Induced polarisation**: disseminated sulphide ores.
H: Inverse problems
P: Measurements are indirect: many subsurface models can fit the same data (non-uniqueness). Inversion combines data with constraints and prior information; joint inversion of several methods reduces ambiguity. Uncertainty quantification matters for decisions like drilling.
H: Applications
- Hydrocarbon and mineral exploration; groundwater; geothermal.
- Engineering site investigation, tunnels, unexploded ordnance detection.
- Archaeology (buried walls and graves).
- CO_{2} storage monitoring, environmental contamination.
X: Why might a gravity survey and a magnetic survey disagree about a buried body?
> They sense different properties: density vs magnetisation
> A dense but non-magnetic body (salt is low density, not magnetic) gives distinct signatures
!: Geophysical data rarely give a unique answer; they constrain possibilities that drilling confirms.
T: Non-uniqueness | The fact that many subsurface models can fit the same data.
T: Inversion | Combining data with constraints and prior information to recover a subsurface model.
T: Joint inversion | Inversion of several methods together to reduce ambiguity.
SUM: Geophysical surveying uses physical measurements at or above the surface to investigate what lies beneath without digging.
SUM: Each method senses a property: seismic velocity, density, magnetic susceptibility, conductivity or permittivity.
SUM: Geophysical data rarely give a unique answer; they constrain possibilities that drilling confirms.
EV: established | Geophysical surveying uses physical measurements at or above the surface to investigate what lies beneath without digging
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
SRC: Stein S. and Wysession M., An Introduction to Seismology, Earthquakes, and Earth Structure, Blackwell | secondary | 2003
Q: Why are geophysical inverse problems non-unique? | Different subsurface distributions can produce the same surface measurements.
Q: Which method detects groundwater well? | Electrical resistivity (and electromagnetic methods).
M1#physics-u32-12-q1: Seismic reflection is mainly used for: | Mapping sedimentary layers (oil and gas) | Measuring the Earth's magnetic field | Finding radioactive mineral deposits | Forecasting weather and climate | Layer interfaces.
M2#physics-u32-12-q2: Radiometric surveys measure: | Natural gamma rays from K, U and Th | Local variations in gravity | Local variations in magnetism | Ground electrical resistivity | Gamma spectrometry.

## Gravity and magnetic surveys
S: Gravity and magnetic surveys map small variations in Earth's gravitational and magnetic fields caused by underground rocks of different density and magnetism. They're cheap, fast and cover large areas from the ground, air or satellites.
LV: Year 3 · Application
O: Describe the corrections applied in gravity and magnetic surveys
O: Estimate the depth of a buried sphere from the half-width of its gravity anomaly
O: Explain why deeper bodies give broader, smaller anomalies
PRE: Geophysical surveying
H: Gravity surveys
- Measure anomalies of ~0.01–100 mGal (1 mGal = 10^{-5} m s^{-2}).
- Corrections: drift, tides, latitude, free-air, Bouguer, terrain.
- Detect salt domes (low density), ore bodies, basins, caves, buried channels.
- Gradiometry measures gravity gradients (Eötvös unit = 10^{-9} s^{-2}) for detail.
H: Magnetic surveys
- Measure total field anomalies (nT) with proton precession, optically pumped (caesium) or fluxgate magnetometers.
- Detect magnetite-rich rocks, igneous intrusions, iron ores, faults, archaeological kilns and ditches, unexploded ordnance.
- Remove diurnal variations (base station) and the regional field (IGRF).
H: Interpretation
P: Anomaly shape depends on depth: deeper bodies give broader, smaller anomalies (half-width ≈ depth for a sphere). Magnetic anomalies are dipolar and depend on latitude and the body's remanence. Airborne and satellite (Swarm) surveys map entire continents and crustal structure.
X: A buried sphere gives a gravity anomaly with half-width 200 m. Approximate depth?
> For a sphere, depth to centre ≈ 1.3 × half-width
> ~260 m
!: Shallow small bodies and deep large bodies can give similar anomalies; depth estimates need care.
T: mGal | A unit of gravity anomaly: 1 mGal = 10^{-5} m s^{-2}.
T: Magnetometers | Proton precession, optically pumped (caesium) or fluxgate instruments measuring total field anomalies in nT.
T: Gradiometry | Measurement of gravity gradients (Eötvös unit = 10^{-9} s^{-2}) for detail.
SUM: Gravity and magnetic surveys map small field variations caused by underground rocks of different density and magnetism.
SUM: Deeper bodies give broader, smaller anomalies; for a sphere, depth to centre is about 1.3 times the half-width.
SUM: Shallow small bodies and deep large bodies can give similar anomalies, so depth estimates need care.
EV: established | Gravity and magnetic surveys map small variations in Earth's gravitational and magnetic fields caused by underground rocks of different density and magnetism
SRC: OpenStax, University Physics Volume 1, section 13.2 "Gravitation Near Earth's Surface" | secondary | 2016 | https://openstax.org/books/university-physics-volume-1/pages/13-2-gravitation-near-earths-surface
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
Q: What do gravity surveys detect? | Variations in subsurface density.
Q: Why must diurnal variations be removed from magnetic surveys? | Earth's field changes daily due to ionospheric currents, unrelated to rocks.
M1#physics-u32-13-q1: A salt dome gives a gravity anomaly that is: | Negative | Positive | Zero | Magnetic | Low density.
M2#physics-u32-13-q2: Caesium magnetometers work by: | Optical pumping of atomic spins | Measuring gravity variations | The Hall effect only | Measuring ground resistivity | Larmor precession.

## Electrical resistivity methods
S: Resistivity methods pass current into the ground through electrodes and measure the voltages that result. Because rocks, soils and fluids conduct very differently, the measurements map water, clay, ores and pollution beneath the surface.
LV: Year 3 · Application
O: Calculate apparent resistivity from a Wenner array measurement
O: Use Archie's law to relate resistivity to porosity and saturation
O: Describe applications of electrical resistivity tomography
PRE: Geophysical surveying
PRE: Resistance and resistivity
H: Principles
E: ρ_{a} = K ΔV/I :: apparent resistivity, K = geometric factor
- Wenner, Schlumberger, dipole–dipole electrode arrays.
- Wider spacing samples deeper.
- Typical resistivities: clay 1–100 Ω m; sand 100–1000; granite 10^{3}–10^{6}; saltwater 0.2; fresh groundwater 10–100.
H: Archie's law
E: ρ = aρ_{w}φ^{−m}S_{w}^{−n} :: rock resistivity from pore water, porosity and saturation
- Connects resistivity to porosity and fluid content (oil exploration, groundwater).
H: Electrical resistivity tomography
P: Hundreds of electrodes along a line, switched automatically, give 2D or 3D resistivity images after inversion. Uses: groundwater and saltwater intrusion mapping, landfill leachate, permafrost thaw monitoring, landslide investigation, archaeology, CO_{2} storage and leaks. Induced polarisation adds a chargeability measurement sensitive to clay and metallic minerals.
X: Wenner array with spacing a = 10 m, I = 0.1 A, ΔV = 0.5 V. Apparent resistivity?
> K = 2πa = 62.8 m
> ρ_{a} = 62.8 × 0.5/0.1 = 314 Ω m (e.g. dry sand or gravel)
!: Apparent resistivity isn't the true resistivity of any layer; inversion is needed to recover the actual structure.
T: Apparent resistivity | ρ_{a} = K ΔV/I, where K is the geometric factor; not the true resistivity of any layer.
T: Archie's law | Gives rock resistivity from pore water resistivity, porosity and saturation.
T: Electrical resistivity tomography | Hundreds of electrodes switched automatically to give 2D or 3D resistivity images after inversion.
SUM: Resistivity methods pass current into the ground and measure the voltages that result.
SUM: Rocks, soils and fluids conduct very differently, so the measurements map water, clay, ores and pollution.
SUM: Apparent resistivity isn't the true resistivity; inversion is needed to recover the actual structure.
EV: established | Resistivity methods pass current into the ground through electrodes and measure the voltages that result
SRC: OpenStax, College Physics 2e, section 20.3 "Resistance and Resistivity" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/20-3-resistance-and-resistivity
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
Q: What is apparent resistivity? | The resistivity calculated from measurements assuming a uniform ground.
Q: What does Archie's law relate? | Rock resistivity to porosity, water saturation and pore water resistivity.
M1#physics-u32-14-q1: Saltwater intrusion lowers ground resistivity because: | Salt water conducts well | Salt water is colder | Salt water is denser | Salt water is magnetic | Ions.
M2#physics-u32-14-q2: Larger electrode spacings probe: | Deeper | Shallower | The same depth | Only the surface | Current spreads.

## Ground-penetrating radar
S: Ground-penetrating radar sends short radio pulses into the ground and records echoes from boundaries between materials. It images the shallow subsurface in fine detail, for utilities, archaeology, glaciers and forensics.
LV: Year 3 · Application
O: Calculate the depth of a reflector from two-way travel time and relative permittivity
O: Explain the trade-off between frequency, resolution and depth
O: Explain why GPR works poorly in clay and salty ground
PRE: Geophysical surveying
H: Principles
- Frequencies ~10 MHz–2.6 GHz; higher gives better resolution but less depth.
- Reflections at changes in permittivity (and conductivity).
E: v = c/√ε_{r} :: wave speed in the ground
- Depth from two-way travel time: d = vt/2.
H: Performance
- Penetration: metres in dry sand; > 1 km in polar ice; centimetres in wet clay or saline soil (conductive losses).
- Resolution ~quarter wavelength.
- Hyperbolas in radargrams mark point objects (pipes, rocks).
H: Applications
P: Locating buried pipes and cables, rebar in concrete, voids under roads, archaeological walls and graves, ice thickness and internal layers in glaciers and ice sheets (airborne radar sounding), and subsurface ice and water on Mars (MARSIS, SHARAD, rover radars). Forensic searches use GPR to find disturbed soil.
X: A reflection at 40 ns in dry sand (ε_{r} = 4). Depth?
> v = 3 × 10^{8}/2 = 1.5 × 10^{8} m s^{-1}
> d = 1.5 × 10^{8} × 40 × 10^{-9}/2 = 3 m
!: GPR works poorly in clay and salty ground, where conductivity absorbs the radar energy.
T: Permittivity | The property whose changes cause radar reflections; wave speed v = c/√ε_{r}.
T: Two-way travel time | The time for a pulse to reach a reflector and return, giving depth d = vt/2.
T: Radargrams | GPR images in which hyperbolas mark point objects such as pipes.
SUM: Ground-penetrating radar sends short radio pulses into the ground and records echoes from boundaries between materials.
SUM: Higher frequency gives better resolution but less depth; penetration ranges from centimetres in wet clay to over 1 km in polar ice.
SUM: Conductivity in clay and salty ground absorbs the radar energy.
EV: established | Ground-penetrating radar sends short radio pulses into the ground and records echoes from boundaries between materials
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
SRC: Griffiths D.J., Introduction to Electrodynamics, 4th edition, Cambridge University Press | secondary | 2017
Q: What controls GPR penetration depth? | Ground conductivity and the frequency used.
Q: Why do buried pipes appear as hyperbolas? | The radar detects the pipe before and after passing over it, at longer travel times.
M1#physics-u32-15-q1: GPR penetrates deepest in: | Ice and dry sand | Wet clay soils | Salt water | Metal ore bodies | Low conductivity.
M2#physics-u32-15-q2: Radar sounders on Mars orbiters have detected: | Subsurface ice | Oil deposits | Fossil remains | Metal ores | MARSIS, SHARAD.

## Rock mechanics
S: Rock mechanics studies how rocks deform and break under stress. It underpins tunnelling, mining, dam foundations, earthquake physics, hydraulic fracturing and the stability of slopes.
LV: Year 3 · Application
O: Calculate effective normal stress from pore fluid pressure
O: Apply the Mohr–Coulomb criterion to rock failure
O: Explain how raising pore pressure can trigger induced earthquakes
PRE: Earthquake mechanisms
PRE: Fracture and failure
H: Stress in the crust
- Vertical stress ≈ ρgz (~25 MPa per km).
- Horizontal stresses vary with tectonic setting.
- Pore fluid pressure reduces effective stress: σ′ = σ − p (Terzaghi).
H: Failure
E: τ = c + μσ_{n} :: Mohr–Coulomb criterion
- Brittle failure at low pressure and temperature; ductile flow at depth.
- Brittle–ductile transition ~10–15 km in continental crust (sets earthquake depth).
- Byerlee's law: rock friction μ ≈ 0.6–0.85 regardless of rock type.
H: Properties
- Rocks are stronger in compression than tension (by ~10×).
- Fractures and joints dominate strength at large scales (rock mass rating).
- Creep and time-dependent failure.
H: Fluids and earthquakes
P: Raising pore pressure reduces effective normal stress and can trigger fault slip: induced earthquakes from wastewater injection, reservoir filling, geothermal stimulation and fracking. The same physics explains aftershock patterns and earthquake swarms.
X: Effective normal stress on a fault at 3 km depth (σ_{n} = 75 MPa, hydrostatic pore pressure 30 MPa)?
> σ′ = 75 − 30 = 45 MPa
> Raising p by 10 MPa reduces frictional strength by ~6 MPa (μ = 0.6)
!: Laboratory rock samples are usually stronger than rock masses, which contain joints and faults.
T: Effective stress | Stress reduced by pore fluid pressure: σ′ = σ − p (Terzaghi).
T: Mohr–Coulomb criterion | τ = c + μσ_{n}, the shear stress at which rock fails.
T: Brittle–ductile transition | The depth, about 10–15 km in continental crust, below which rock flows rather than breaks.
SUM: Rock mechanics studies how rocks deform and break under stress.
SUM: Rocks fail brittlely at low pressure and temperature and flow at depth; Byerlee's law gives friction of about 0.6–0.85.
SUM: Raising pore pressure reduces effective normal stress and can trigger fault slip.
EV: established | Rock mechanics studies how rocks deform and break under stress
SRC: OpenStax, University Physics Volume 1, section 12.3 "Stress, Strain, and Elastic Modulus" | secondary | 2016 | https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
Q: What is the Mohr–Coulomb criterion? | Shear failure occurs when shear stress exceeds cohesion plus friction times normal stress.
Q: How do fluids trigger earthquakes? | Increased pore pressure reduces effective normal stress on faults, lowering friction.
M1#physics-u32-16-q1: Byerlee's law gives rock friction coefficients of about: | 0.6–0.85 | 0.01–0.05 | 1.5–2.0 | 0.1–0.2 | Typical μ.
M2#physics-u32-16-q2: The brittle–ductile transition limits: | The depth of most crustal earthquakes | The maximum height of volcanoes | The depth of the deepest oceans | The size of the solid Earth tides | ~10–15 km.

## Geophysical fluid dynamics
S: Geophysical fluid dynamics studies large-scale flows of the atmosphere, oceans and Earth's core, where rotation and density stratification dominate. It explains jet streams, ocean gyres, weather systems and the geodynamo.
LV: Year 3 · Application
O: Calculate the Coriolis parameter at a given latitude
O: Explain geostrophic, hydrostatic and thermal wind balances
O: Describe Rossby waves, Ekman transport and western boundary currents
PRE: Centrifugal and Coriolis forces
PRE: Fluid dynamics
H: Key effects
- **Coriolis force**: f = 2Ω sin φ.
- **Stratification**: buoyancy frequency N = √((g/ρ)|dρ/dz|).
- **Rossby number** Ro = U/(fL): ≪ 1 for large-scale flows (rotation dominates).
H: Balances
- **Geostrophic balance**: Coriolis balances pressure gradient: winds flow along isobars.
- **Hydrostatic balance**: vertical pressure gradient balances gravity.
- **Thermal wind**: vertical shear of wind from horizontal temperature gradients: jet streams.
H: Phenomena
- Rossby waves: planetary-scale meanders from the variation of f with latitude.
- Ekman layers and transport: wind-driven flow at 90° to the wind (coastal upwelling).
- Western boundary currents (Gulf Stream) and ocean gyres.
- Taylor columns in rotating fluids; baroclinic instability spawns mid-latitude storms.
- Same physics shapes Jupiter's bands and Great Red Spot.
X: Coriolis parameter at 45° latitude?
> f = 2 × 7.29 × 10^{-5} × sin 45° = 1.03 × 10^{-4} s^{-1}
!: Geostrophic winds flow along isobars, not down the pressure gradient; friction near the ground turns them partly towards low pressure.
T: Rossby number | Ro = U/(fL); much less than 1 for large-scale flows, where rotation dominates.
T: Geostrophic balance | Coriolis balances pressure gradient, so winds flow along isobars.
T: Ekman | Wind-driven flow and transport at 90° to the wind, causing coastal upwelling.
SUM: Geophysical fluid dynamics studies large-scale flows where rotation and density stratification dominate.
SUM: Geostrophic winds flow along isobars; thermal wind from horizontal temperature gradients gives jet streams.
SUM: The same physics shapes ocean gyres, mid-latitude storms and Jupiter's bands.
EV: established | In large-scale flows of the atmosphere, oceans and Earth's core, rotation and density stratification dominate
SRC: OpenStax, College Physics 2e, section 6.4 "Fictitious Forces and Non-inertial Frames: The Coriolis Force" | secondary | 2022 | https://openstax.org/books/college-physics-2e/pages/6-4-fictitious-forces-and-non-inertial-frames-the-coriolis-force
SRC: Wallace J.M. and Hobbs P.V., Atmospheric Science: An Introductory Survey, 2nd edition, Academic Press | secondary | 2006
Q: What is geostrophic balance? | Balance between Coriolis force and pressure gradient force, making flows parallel to isobars.
Q: What causes Rossby waves? | Variation of the Coriolis parameter with latitude.
M1#physics-u32-17-q1: Large-scale atmospheric flows have Rossby number: | Much less than 1 | Much greater than 1 | Exactly 1 | Zero | Rotation-dominated.
M2#physics-u32-17-q2: Ekman transport is directed: | 90° to the wind (right in the northern hemisphere) | Along the wind direction, at the surface speed | Against the wind, as a return current | Vertically only, as upwelling at the coast | Coriolis effect.

## Earth's atmosphere and oceans
S: The atmosphere and oceans are thin fluid layers on Earth's surface that store and transport heat, water and carbon. Their coupled circulation shapes weather, climate and life.
LV: Year 3 · Foundation
O: Describe the composition and layers of the atmosphere
O: Compare the heat capacity of the whole atmosphere with the top layer of ocean
O: Explain thermohaline circulation and the AMOC
PRE: Geophysical fluid dynamics
H: Atmosphere
- Composition: 78% N_{2}, 21% O_{2}, 0.9% Ar, ~0.04% CO_{2}, variable water vapour.
- Mass ~5 × 10^{18} kg; half below ~5.5 km.
- Layers: troposphere (weather), stratosphere (ozone), mesosphere, thermosphere.
H: Oceans
- 71% of the surface; mean depth ~3.7 km; mass ~1.4 × 10^{21} kg.
- Heat capacity: top ~3 m of ocean equals the whole atmosphere's.
- Absorbed ~90% of extra heat from global warming and ~25–30% of human CO_{2} emissions (acidifying it).
H: Ocean circulation
- Wind-driven surface currents and gyres.
- **Thermohaline circulation**: dense cold, salty water sinks in the North Atlantic and around Antarctica, driving a global "conveyor" with a ~1000-year cycle.
- AMOC (Atlantic Meridional Overturning Circulation) carries heat north, warming Europe; observations suggest it may be weakening.
H: Coupling
P: The atmosphere drives ocean currents; oceans release heat and moisture that power storms. El Niño–Southern Oscillation, monsoons and the North Atlantic Oscillation are coupled ocean–atmosphere modes affecting weather worldwide.
X: Compare heat capacities: whole atmosphere vs top 3 m of ocean.
> Atmosphere: 5 × 10^{18} kg × 1000 J kg^{-1} K^{-1} = 5 × 10^{21} J K^{-1}
> Ocean 3 m layer: 3.6 × 10^{14} m^{2} × 3 m × 1000 kg m^{-3} × 4000 ≈ 4.3 × 10^{21} J K^{-1}
!: Oceans respond slowly; even if emissions stopped, ocean warming and sea-level rise would continue for centuries.
T: Thermohaline circulation | A global conveyor driven by dense cold, salty water sinking in the North Atlantic and around Antarctica.
T: AMOC | Atlantic Meridional Overturning Circulation, which carries heat north, warming Europe.
T: Troposphere | The lowest atmospheric layer, where weather occurs.
SUM: The atmosphere and oceans are thin fluid layers that store and transport heat, water and carbon.
SUM: The top ~3 m of ocean has the heat capacity of the whole atmosphere, and oceans absorbed ~90% of extra heat from global warming.
SUM: El Niño–Southern Oscillation and monsoons are coupled ocean–atmosphere modes.
EV: established | The atmosphere and oceans store and transport heat, water and carbon, and their coupled circulation shapes weather and climate
SRC: OpenStax, Astronomy 2e, section 8.3 "Earth’s Atmosphere" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/8-3-earths-atmosphere
SRC: Wallace J.M. and Hobbs P.V., Atmospheric Science: An Introductory Survey, 2nd edition, Academic Press | secondary | 2006
Q: What drives thermohaline circulation? | Density differences from temperature and salinity.
Q: Where has most extra heat from global warming gone? | Into the oceans (~90%).
M1#physics-u32-18-q1: The most abundant gas in the atmosphere is: | Nitrogen | Oxygen | Argon | Water vapour | 78%.
M2#physics-u32-18-q2: The AMOC carries heat: | Northward in the Atlantic | Southward in the Atlantic | Upward, out into space | Downward, into the mantle | Gulf Stream system.

## Planetary geophysics
S: Planetary geophysics applies physics to other worlds, revealing their interiors, magnetic fields, surfaces and histories from spacecraft gravity, magnetic, seismic and radar data.
LV: Year 3 · Foundation
O: Describe the tools of planetary geophysics: gravity, magnetometers, seismometers and radar
O: Outline discoveries about the interiors of the Moon, Mars, Venus, Mercury and the giant planets
O: Explain how tidal heating and induced magnetic fields reveal subsurface oceans on icy moons
PRE: Earth's internal structure
PRE: Tidal forces
H: Tools
- Gravity from spacecraft tracking (Doppler): moments of inertia and interior layering.
- Magnetometers: dynamos (Mercury, Jupiter, Saturn, Ganymede) or crustal remanence (Mars).
- Seismometers: Apollo on the Moon; InSight on Mars (Marsquakes revealed crust, mantle and a large liquid core).
- Radar sounding, altimetry, thermal measurements, tidal responses.
H: Discoveries
- **Moon**: small core; ancient dynamo; moonquakes; asymmetric crust.
- **Mars**: no global field today but magnetised crust; liquid core ~1830 km radius.
- **Venus**: no plate tectonics; resurfaced ~500 million years ago.
- **Mercury**: huge iron core (~85% of radius); weak field.
- **Giant planets**: metallic hydrogen interiors (Jupiter's dilute core from Juno); Saturn's ring seismology.
- **Icy moons**: subsurface oceans (Europa, Ganymede, Enceladus, Titan) inferred from induced magnetic fields, gravity and plumes.
H: Tidal heating
P: Io is the most volcanically active body in the Solar System because Jupiter's tides, kept eccentric by orbital resonance, flex it continuously. Similar tidal heating maintains liquid oceans under the ice of Europa and Enceladus, prime targets in the search for life.
X: Why does Ganymede's induced magnetic field reveal an ocean?
> Jupiter's rotating field varies at Ganymede
> A conducting salty ocean responds with an induced field, measured by spacecraft
!: A magnetic field isn't required for habitability on icy moons; their oceans are protected by ice, not magnetospheres.
T: Tidal heating | Heating by tidal flexing, as at Io, kept eccentric by orbital resonance.
T: Induced magnetic field | A field from a conducting salty ocean responding to Jupiter's varying field.
T: Marsquakes | Quakes recorded by InSight that revealed Mars's crust, mantle and liquid core.
SUM: Planetary geophysics uses spacecraft gravity, magnetic, seismic and radar data to reveal other worlds' interiors.
SUM: InSight found Mars has a large liquid core; Mercury has a huge iron core.
SUM: Tidal heating makes Io volcanic and maintains liquid oceans under the ice of Europa and Enceladus.
EV: established | Planetary geophysics reveals the interiors, magnetic fields, surfaces and histories of other worlds from spacecraft gravity, magnetic, seismic and radar data
SRC: OpenStax, Astronomy 2e, section 7.2 "Composition and Structure of Planets" | secondary | 2022 | https://openstax.org/books/astronomy-2e/pages/7-2-composition-and-structure-of-planets
SRC: de Pater I. and Lissauer J.J., Planetary Sciences, 2nd edition, Cambridge University Press | secondary | 2010
Q: What did InSight reveal about Mars? | Its crustal structure, mantle and a large liquid iron core.
Q: Why is Io volcanically active? | Tidal heating from Jupiter, maintained by orbital resonances.
M1#physics-u32-19-q1: Subsurface oceans are thought to exist on: | Europa and Enceladus | The Moon and Phobos | Mercury and Io | Venus and Titan's rings | Icy moons.
M2#physics-u32-19-q2: Planetary moments of inertia are found from: | Spacecraft gravity measurements | Visible-light photographs | Surface temperature maps | Atmospheric composition | Doppler tracking.

## Natural hazard monitoring
S: Geophysics monitors natural hazards (earthquakes, volcanoes, tsunamis, landslides) to warn people and reduce risk. Networks of sensors on the ground, at sea and in space watch the planet in real time.
LV: Year 3 · Evaluation
O: Describe how earthquakes, volcanoes, tsunamis and landslides are monitored
O: Calculate the speed of a tsunami in the deep ocean and its crossing time
O: Evaluate why monitoring reduces risk only when linked to preparedness
PRE: Seismology
H: Earthquakes
- Seismic networks; GNSS strain monitoring; early warning systems.
- Probabilistic seismic hazard maps guide building codes, the most effective protection.
H: Volcanoes
- Seismic swarms (magma movement), ground deformation (GNSS, InSAR), gas emissions (SO_{2}, CO_{2}), thermal infrared.
- Successful forecasts: Pinatubo 1991 (evacuations saved thousands).
- Eruptions remain hard to time precisely.
H: Tsunamis
- Seafloor pressure sensors (DART buoys), tide gauges, seismic magnitude estimates.
- Speed in deep ocean v = √(gd) ≈ 200 m s^{-1} (700 km h^{-1}).
- Warning centres alert coasts within minutes; 2004 Indian Ocean tsunami (~230 000 deaths) prompted a regional system.
H: Landslides and others
- InSAR measures millimetre ground motion from space.
- Slope monitoring, rainfall thresholds.
- Space weather, floods, wildfires (satellite thermal detection).
X: A tsunami in 4000 m deep ocean: speed and time to cross 3000 km?
> v = √(9.8 × 4000) = 198 m s^{-1}
> t ≈ 4.2 hours
D: phys-u32-tsunami-speed
!: Monitoring reduces risk only when linked to preparedness: warnings, evacuation routes, building codes and public education.
T: InSAR | Satellite radar measuring millimetre ground motion from space.
T: DART buoys | Seafloor pressure sensors used to detect tsunamis.
T: Seismic hazard maps | Probabilistic maps that guide building codes, the most effective protection.
SUM: Networks of sensors on the ground, at sea and in space monitor natural hazards in real time.
SUM: Tsunamis travel at v = √(gd), about 200 m s^{-1} in the deep ocean.
SUM: Monitoring reduces risk only when linked to preparedness: warnings, evacuation routes, building codes and public education.
EV: established | Networks of sensors on the ground, at sea and in space monitor earthquakes, volcanoes, tsunamis and landslides to warn people and reduce risk
SRC: Stein S. and Wysession M., An Introduction to Seismology, Earthquakes, and Earth Structure, Blackwell | secondary | 2003
SRC: Lowrie W., Fundamentals of Geophysics, 2nd edition, Cambridge University Press | secondary | 2007
Q: What signs precede volcanic eruptions? | Earthquake swarms, ground deformation, gas emission changes and heating.
Q: How fast do tsunamis travel in the deep ocean? | Around 700 km h^{-1}, v = √(gd).
M1#physics-u32-20-q1: InSAR measures: | Ground deformation from space | Ocean surface temperature | Local gravity anomalies | Crustal magnetic fields | Radar interferometry.
M2#physics-u32-20-q2: The most effective protection against earthquake damage is: | Earthquake-resistant building codes | Short-term earthquake prediction | Daily evacuation drills alone | Deep boreholes to release stress | Engineering.
`;
