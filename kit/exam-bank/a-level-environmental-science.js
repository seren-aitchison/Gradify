// AQA A level Environmental Science 7447: original questions by Gradify (format: parse.js). Not from the board's papers.
export default `
## 1 The living environment
3 | Explain why small populations are at greater risk of extinction. | Low genetic diversity, inbreeding, chance events. | low genetic diversity ; inbreeding depression ; vulnerable to random events | Genes and chance.
3 | Using mark-release-recapture, 50 are marked, 40 caught later with 8 marked. Estimate the population. | 250 | N = M × C ÷ R ; 50 × 40 ÷ 8 ; 250 | Lincoln index. | = 50*40/8 ~ 250
3 | Explain how captive breeding supports conservation and one limitation. | Increases numbers for release; loss of wild behaviour or diversity. | breeds animals in safety ; releases to the wild ; limitation such as small gene pool or habitat still missing | Where will they go?
2 | Define ecological niche. | A species' role and requirements in its habitat. | the role of a species ; including the conditions and resources it needs | Job not address.
fig: chain | Grass (20000 kJ) > Rabbit (2000 kJ) > Fox (200 kJ)
3 | Calculate the efficiency of energy transfer from grass to rabbit and give one reason energy is lost. | 10%; respiration, or parts not eaten or digested. | 2000 ÷ 20 000 ; 10% ; a valid reason such as respiration | Output over input. | = 2000/20000*100 ~ 10
## 2 The physical environment
3 | Explain how greenhouse gases warm the atmosphere. | Absorb infrared from the surface and re-emit it. | short wave sunlight passes through ; surface emits infrared ; gases absorb and re-radiate it | Wavelengths.
3 | Explain the importance of stratospheric ozone. | Absorbs UV, protecting living things. | ozone absorbs ultraviolet ; reduces DNA damage and skin cancer ; protects photosynthesisers | UV.
4 | Describe how soil erosion can be reduced. | Cover crops, contour ploughing, terracing, windbreaks. | keep vegetation cover ; plough along contours ; terrace slopes ; plant windbreaks | Water and wind.
3 | Explain how groundwater is over-abstracted and one effect. | Removal exceeds recharge; saltwater intrusion or falling water table. | abstraction faster than recharge ; water table falls ; effect such as salt intrusion or subsidence | Balance.
fig: line | Year | CO₂ (ppm) | Atmosphere: 1960,317 1980,339 2000,370 2020,414
3 | Describe the trend and calculate the mean rise per year from 2000 to 2020. | Rising faster; 2.2 ppm a year. | increases, getting steeper ; 44 ppm rise ; 2.2 ppm per year | Divide by 20. | = (414-370)/20 ~ 2.2
## 3 Energy resources
3 | A panel receives 800 W and gives 144 W. Calculate efficiency. | 18% | useful ÷ input ; 144 ÷ 800 ; 18% | Ratio. | = 144/800*100 ~ 18
3 | Explain why wind power is intermittent and one solution. | Wind varies; storage or interconnection. | output depends on wind speed ; storage such as pumped hydro ; or a grid linking wide areas | Supply and demand.
3 | Explain one advantage and one problem of nuclear fission. | Low carbon; radioactive waste. | little carbon dioxide in operation ; large reliable output ; long-lived radioactive waste | Both.
3 | If wind speed doubles, state how the power available to a turbine changes and why. | Eight times, power ∝ v³. | power proportional to the cube of speed ; 2³ ; eight times | Cube. | = pow(2,3) ~ 8
fig: bar | Share of output (%) | Gas=35, Wind=30, Nuclear=15, Solar=5, Other=15
3 | Use the chart to calculate the low-carbon share and suggest one limit of relying on wind and solar. | 50%; output is intermittent. | wind, nuclear and solar add to 50 ; 50% ; intermittency needing storage or backup | Which are low carbon? | = 30+15+5 ~ 50
## 4 Pollution
4 | Explain eutrophication. | Nutrients cause algal blooms, shading, decay, oxygen loss. | nitrates and phosphates enter water ; algae grow and block light ; plants die and are decomposed ; decomposers use oxygen so animals die | Chain.
3 | Explain biomagnification with an example. | Persistent fat-soluble chemical concentrates up food chains, e.g. DDT. | chemical is persistent ; stored in fat ; concentration increases at each trophic level | DDT and birds of prey.
3 | Explain how acid rain forms. | Sulfur and nitrogen oxides form acids in water. | burning fossil fuels releases SO2 and NOx ; they react with water and oxygen ; forming sulfuric and nitric acids | Gases then acids.
3 | A noise rises by 10 dB. Explain what that means for intensity. | Ten times the intensity; heard as about twice as loud. | decibel scale is logarithmic ; tenfold intensity ; perceived roughly twice as loud | Logs.
fig: line | Distance downstream (km) | Dissolved oxygen (mg/dm³) | River: 0,9 1,3 2,4 4,6 6,8.5
3 | Explain the change in oxygen after sewage enters at 0 km. | Decomposers use oxygen, then it recovers. | oxygen falls sharply ; aerobic bacteria decompose organic matter ; recovers as matter is used up and water re-aerates | Who is using it?
## 5 Biological resources
3 | Explain maximum sustainable yield. | The largest harvest the population can replace. | catch equals the population's growth ; taken at about half carrying capacity ; over-harvesting reduces future yield | Growth curve.
3 | Explain how integrated pest management works. | Combine methods, using pesticide only when needed. | use natural predators ; cultural methods such as rotation ; targeted pesticide above a threshold | Several tools.
3 | Explain one environmental cost of intensive livestock farming. | Methane, land use, waste run-off. | ruminants release methane ; large land or water demand ; slurry pollutes water | Pick and develop.
3 | Explain sustainable forestry. | Harvest no faster than regrowth with replanting and habitat care. | selective or rotational felling ; replanting ; protecting biodiversity | Regrowth.
fig: line | Population size | Annual growth | Fish stock: 0,0 25,19 50,25 75,19 100,0
3 | State the population giving maximum sustainable yield, the yield, and the risk of fishing 30 a year. | 50, 25; collapse. | population 50 ; yield 25 ; 30 exceeds growth so the stock declines | Top of the curve.
## 6 Sustainability and research methods
3 | Explain the term carbon neutral. | Emissions balanced by removals. | carbon dioxide released ; equals the amount removed or offset ; over a stated period | Balance.
3 | Explain why random sampling is used. | Removes bias so the sample represents the area. | avoids sampler bias ; e.g. random coordinates ; gives representative data | Bias.
3 | State how to improve reliability of a field investigation. | Repeat, larger samples, standardise. | more samples or repeats ; standardise method ; calculate means and check anomalies | Trust.
3 | State when a Spearman's rank test is used and what a significant result means. | Testing correlation between two ranked variables; unlikely due to chance. | tests for a correlation ; uses ranked data ; significant means less than 5% probability by chance | Correlation.
fig: table | Quadrat, 1, 2, 3, 4, 5 / Plants, 4, 7, 5, 9, 5
3 | Calculate the mean and median and suggest one way to improve reliability. | 6, 5; more quadrats. | mean 6 ; median 5 ; more quadrats placed at random | Order for the median. | = (4+7+5+9+5)/5 ~ 6
`;
