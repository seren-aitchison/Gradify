// AQA GCSE Engineering 8852: original questions by Gradify (format: parse.js). Not from the board's papers.
export default `
## 1 Engineering materials
2 | State what is meant by a ferrous metal and give an example. | Contains iron; steel. | contains iron ; example such as mild steel or cast iron | Iron.
3 | Explain why a composite such as carbon fibre reinforced polymer is used in sports cars. | High strength to weight ratio. | strong fibres in a polymer matrix ; very low density ; high strength and stiffness for its weight | Two materials together.
2 | Define toughness. | Ability to absorb impact energy without fracturing. | absorbs energy from impact ; without breaking | Opposite of brittle.
3 | A force of 6000 N acts on a cross-section of 200 mm². Calculate the stress in N/mm². | 30 N/mm² | stress = force ÷ area ; 6000 ÷ 200 ; 30 N/mm² | Keep mm units. | = 6000/200 ~ 30
fig: table | Material, Density (g/cm³), Conducts electricity, Corrodes / Copper, 8.9, very well, slowly / Mild steel, 7.8, well, rusts / Nylon, 1.1, no, no
3 | Choose a material for an electrical wire and one for a light, quiet gear, and justify one choice. | Copper for wire; nylon for the gear. | copper for the wire ; nylon for the gear ; a reason taken from the table | Match property to use.
## 2 Manufacturing processes
2 | Name one additive and one subtractive process. | 3D printing; milling. | additive such as 3D printing ; subtractive such as milling or turning | Add or remove.
3 | Describe how sand casting makes a part. | Pattern pressed in sand, removed, molten metal poured, cooled and cleaned. | make a mould around a pattern in sand ; pour in molten metal ; leave to cool then break the mould and finish | Mould, pour, cool.
3 | Explain one advantage of CNC machining. | Repeatable accuracy and can run unattended. | computer controlled ; accurate and repeatable ; faster or less skilled labour for batches | Compare with manual.
2 | State the difference between welding and brazing. | Welding melts the parent metal; brazing does not. | welding melts the parts being joined ; brazing melts only the filler at a lower temperature | What melts?
fig: chain | Make pattern > Make mould > Pour molten metal > Cool > Remove and finish
2 | Name the process shown and one product made this way. | Sand casting; engine block. | casting ; a suitable product such as an engine block | Molten metal in a mould.
## 3 Systems
3 | A circuit has 12 V across a 48 Ω resistor. Calculate the current. | 0.25 A | I = V ÷ R ; 12 ÷ 48 ; 0.25 A | Ohm's law. | = 12/48 ~ 0.25
3 | Calculate the total resistance of 10 Ω and 15 Ω in series and give the current from 5 V. | 25 Ω, 0.2 A | add resistances ; 25 Ω ; 0.2 A | Series adds. | = 5/(10+15) ~ 0.2
2 | State what a transducer does. | Converts one form of energy or signal to another. | converts energy from one form ; to another, such as a physical change to an electrical signal | A microphone.
3 | Explain the difference between open loop and closed loop control. | Closed loop uses feedback to correct the output. | open loop has no feedback ; closed loop measures the output ; and adjusts to match the target | A thermostat.
fig: series | 12 V | 4 Ω, 8 Ω
3 | Calculate the total resistance, the current and the voltage across the 8 Ω resistor. | 12 Ω, 1 A, 8 V | total 12 Ω ; current 1 A ; 8 V across the 8 Ω resistor | V = IR. | = 12/(4+8) ~ 1 & 12/12*8 ~ 8
## 4 Testing and investigation
2 | Give one destructive and one non-destructive test. | Tensile test; X-ray inspection. | destructive such as tensile or impact testing ; non-destructive such as X-ray, ultrasound or visual | Does the part survive?
3 | A wire 2000 mm long stretches 4 mm. Calculate the strain. | 0.002 | strain = extension ÷ original length ; 4 ÷ 2000 ; 0.002 | No units. | = 4/2000 ~ 0.002
3 | Explain why prototypes are tested before production. | Finds faults early and checks against the specification. | check it meets the specification ; find faults early ; avoid costly changes later | Cost of late change.
2 | State what a vernier caliper measures and its advantage over a rule. | Internal, external and depth sizes; finer resolution. | measures widths, diameters or depths ; to a much finer resolution | Precision.
fig: line | Extension (mm) | Force (kN) | Metal P: 0,0 1,15 2,30 ; Metal Q: 0,0 1,5 2,10
2 | State which metal is stiffer and how the graph shows it. | P: more force for the same extension. | metal P ; steeper gradient, more force for the same extension | Compare at 1 mm.
## 5 Modern technologies and impact
2 | Name two uses of robots in manufacturing. | Welding and paint spraying. | one use ; a second use | Dangerous or repetitive work.
3 | Explain one environmental impact of extracting metals. | Habitat loss, energy use, waste. | mining damages habitats ; processing uses much energy ; producing carbon dioxide or waste | Cradle of the product.
3 | Explain what a life cycle assessment considers. | Impact from raw materials through use to disposal. | raw material extraction ; manufacture and use ; disposal or recycling | Cradle to grave.
2 | Describe the Internet of Things. | Devices with sensors that share data over a network. | everyday devices connected to the internet ; they collect and exchange data | Smart devices.
fig: bar | Time per part (minutes) | Manual=12, CNC=3, Robot cell=2
3 | Calculate the parts made per hour manually and by CNC, and give one social impact of automating. | 5 and 20; job changes. | 5 per hour manually ; 20 per hour by CNC ; a social impact such as fewer manual jobs or retraining | 60 ÷ time. | = 60/12 ~ 5 & 60/3 ~ 20
## 6 Drawing and practical skills
2 | State what orthographic projection shows. | Separate 2D views such as front, plan and side. | two-dimensional views from different directions ; drawn to scale and aligned | Flat views.
3 | A drawing at 1:5 shows a length of 40 mm. Calculate the real length. | 200 mm | real is five times drawing ; 40 × 5 ; 200 mm | Scale 1:5. | = 40*5 ~ 200
3 | Give three items of safe practice when using a pillar drill. | Clamp work, wear eye protection, tie back hair and use guard. | clamp the work securely ; wear eye protection ; use the guard and tie back hair or loose clothing | Before switching on.
2 | State why engineers use standard components. | Saves time and cost and they are interchangeable. | cheaper and quicker than making them ; consistent and easy to replace | Bought in.
fig: triangle | 40 mm | 30 mm | ?
2 | This bracket face is drawn at scale 1:2. Find the real length of the sloping side. | 100 mm | drawing length 50 mm ; real length 100 mm | Pythagoras, then scale. | = 2*sqrt(1600+900) ~ 100
`;
