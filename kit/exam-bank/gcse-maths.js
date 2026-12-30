// AQA GCSE Mathematics 8300: original questions by Gradify (format: parse.js). Not from AQA's papers.
export default `
## 3.1.1 Structure and calculation
2 | Work out (3 × 10⁴) × (6 × 10⁻⁷). Give your answer in standard form. | 1.8 × 10⁻² | 18 × 10⁻³ (or 0.018) ; 1.8 × 10⁻² in standard form | Multiply the numbers: 3 × 6. ; Add the powers of 10, then make the first number lie between 1 and 10. | = 3e4*6e-7 ~ 0.018
3 | Write 360 as a product of its prime factors. Give your answer in index form. | 2³ × 3² × 5 | A correct first split, such as 2 × 180 or a factor tree started ; Prime factors 2, 2, 2, 3, 3, 5 ; 2³ × 3² × 5 | Divide by 2 until you cannot. ; Then divide by 3, then 5. | = 8*9*5 ~ 360
2 | Work out the value of 27^(2/3). | 9 | The cube root of 27 is 3 ; 3² = 9 | The denominator of the power is a root. ; The numerator is a power. | = pow(27,2/3) ~ 9
3 | Simplify √75 + √12. Give your answer in the form k√3. | 7√3 | √75 = 5√3 ; √12 = 2√3 ; 7√3 | Find a square number that divides 75. ; Do the same for 12, then add like surds. | = sqrt(75)+sqrt(12) ~ 7*sqrt(3)
2 | A code is one letter from A to E followed by two different digits from 0 to 9. Work out how many codes are possible. | 450 | 5 × 10 × 9 ; 450 | Count the choices at each position. ; The second digit cannot repeat the first, then multiply. | = 5*10*9 ~ 450
4 | Show that √50 − 8/√2 can be written as k√2, and state the value of k. | √2, so k = 1 | √50 = 5√2 ; Rationalises 8/√2 by multiplying by √2/√2 ; 8/√2 = 4√2 ; √2, so k = 1 | Simplify √50 first. ; Remove the surd from the bottom of the fraction. | = sqrt(50)-8/sqrt(2) ~ sqrt(2)
fig: table | Power, Value / 10², 100 / 10¹, 10 / 10⁰, ? / 10⁻¹, ?
2 | Complete the table: state the values of 10⁰ and 10⁻¹. | 1 and 0.1 | 10⁰ = 1 ; 10⁻¹ = 0.1 | Each step divides by 10.
## 3.1.2 Fractions, decimals and percentages
3 | Work out 2 1/3 − 1 3/4. Give your answer as a fraction. | 7/12 | Writes as 7/3 and 7/4 ; Common denominator: 28/12 − 21/12 ; 7/12 | Turn both into improper fractions. ; Use 12 as the common denominator. | = 7/3-7/4 ~ 7/12
2 | A coat costs £96 after a 20% reduction. Work out the original price. | £120 | 96 ÷ 0.8 ; £120 | The sale price is 80% of the original. ; Divide by the multiplier. | = 96/0.8 ~ 120
3 | £2500 is invested at 4% compound interest a year. Work out the value after 3 years, to the nearest penny. | £2812.16 | Multiplier 1.04 ; 2500 × 1.04³ ; £2812.16 | What multiplier gives a 4% increase? ; Apply it three times. | = 2500*pow(1.04,3) ~ 2812.16
3 | Prove that the recurring decimal 0.272727… is equal to 3/11. | Let x = 0.2727…, then 100x = 27.2727…, so 99x = 27 and x = 27/99 = 3/11 | 100x = 27.2727… ; Subtracts x to get 99x = 27 ; 27/99 simplified to 3/11 | Let x be the decimal. ; Multiply by the power of 10 that lines up the repeating block, then subtract. | = 27/99 ~ 3/11
2 | Work out 35% of 240. | 84 | 0.35 × 240, or 10% = 24 and 5% = 12 ; 84 | Build 35% from 10% and 5%, or use the multiplier. | = 0.35*240 ~ 84
3 | A population falls from 8400 to 7140. Work out the percentage decrease. | 15% | Decrease of 1260 ; 1260 ÷ 8400 × 100 ; 15% | Find the change first. ; Compare the change with the original value. | = (8400-7140)/8400*100 ~ 15
fig: bar | Pupils | Walk=12, Bus=9, Car=6, Cycle=3
3 | What fraction, and what percentage, of the pupils walk? Give the fraction in its simplest form. | 2/5 and 40% | total 30 ; 2/5 ; 40% | Add the bars first. | = 12/30*100 ~ 40
## 3.1.3 Measures and accuracy
2 | A length is 7.4 cm, correct to 1 decimal place. Write down the error interval for the length, L. | 7.35 ≤ L < 7.45 | Lower bound 7.35 with ≤ ; Upper bound 7.45 with < | Half of the rounding unit goes each way. | = 7.4-0.05 ~ 7.35 & 7.4+0.05 ~ 7.45
4 | A car travels 250 m (nearest 10 m) in 9.8 s (nearest 0.1 s). Work out the upper bound of its average speed in m/s, to 3 significant figures. | 26.2 m/s | Upper bound of distance 255 m ; Lower bound of time 9.75 s ; 255 ÷ 9.75 ; 26.2 m/s | For the biggest speed you need the biggest distance. ; And the smallest time. | = 255/9.75 ~ 26.15
2 | Estimate the value of (4.9 × 20.3) ÷ 0.51. | 200 | Rounds to (5 × 20) ÷ 0.5 ; 200 | Round each number to 1 significant figure. ; Dividing by 0.5 doubles. | = 5*20/0.5 ~ 200
2 | Convert 72 km/h into m/s. | 20 m/s | 72 × 1000 ÷ 3600 ; 20 m/s | Change kilometres to metres. ; Change hours to seconds. | = 72*1000/3600 ~ 20
3 | A block has mass 540 g and volume 200 cm³. Work out its density in kg/m³. | 2700 kg/m³ | 540 ÷ 200 = 2.7 g/cm³ ; Multiplies by 1000 to convert ; 2700 kg/m³ | Density is mass ÷ volume. ; 1 g/cm³ = 1000 kg/m³. | = 540/200*1000 ~ 2700
fig: table | Measurement, Value, Rounded to / Length, 8.4 cm, nearest 0.1 cm / Width, 3.0 cm, nearest 0.1 cm
3 | Find the upper bound of the area of the rectangle. | 25.7725 cm² | upper length 8.45 cm ; upper width 3.05 cm ; 25.77 cm² | Add half the unit. | = 8.45*3.05 ~ 25.7725
## 3.2.1 Notation, vocabulary and manipulation
2 | Expand and simplify (x + 5)(x − 3). | x² + 2x − 15 | x² − 3x + 5x − 15 ; x² + 2x − 15 | Multiply each term in the first bracket by each in the second. ; Collect the x terms.
2 | Factorise x² − 7x + 12. | (x − 3)(x − 4) | Two brackets with numbers multiplying to 12 ; (x − 3)(x − 4) | Find two numbers that multiply to 12 and add to −7.
3 | Factorise 3x² + 10x − 8. | (3x − 2)(x + 4) | Splits 10x into 12x − 2x ; Takes a common factor from each pair ; (3x − 2)(x + 4) | Multiply 3 by −8. ; Find two numbers with that product and a sum of 10.
3 | Make r the subject of A = 4πr², where r is positive. | r = √(A / 4π) | Divides by 4π ; r² = A / 4π ; r = √(A / 4π) | Undo the multiplication first. ; Then undo the square.
3 | Simplify (x² − 9) / (x² + 5x + 6). | (x − 3) / (x + 2) | Factorises the top as (x − 3)(x + 3) ; Factorises the bottom as (x + 2)(x + 3) ; (x − 3) / (x + 2) | Factorise top and bottom before cancelling. ; The top is a difference of two squares.
4 | Write x² + 8x + 3 in the form (x + a)² + b, and state the coordinates of the turning point of y = x² + 8x + 3. | (x + 4)² − 13, turning point (−4, −13) | a = 4 ; Subtracts 16 from 3 ; (x + 4)² − 13 ; Turning point (−4, −13) | Halve the x coefficient. ; Take away the square of that half. | = 3-16 ~ -13
fig: table | n, 1, 2, 3, 4 / Term, 5, 8, 11, 14
2 | Find the nth term of the sequence in the table. | 3n + 2 | difference 3 gives 3n ; + 2 | What is the common difference?
## 3.2.2 Graphs
2 | Work out the gradient of the line through (2, 3) and (6, 15). | 3 | (15 − 3) ÷ (6 − 2) ; 3 | Change in y over change in x. | = (15-3)/(6-2) ~ 3
3 | Find the equation of the line perpendicular to y = 2x + 1 that passes through (4, 5). | y = −x/2 + 7 | Gradient −1/2 ; Substitutes (4, 5) into y = −x/2 + c ; y = −x/2 + 7 | Perpendicular gradients multiply to −1. ; Use the point to find c. | = -4/2+7 ~ 5
3 | A circle has equation x² + y² = 25. Find the equation of the tangent at the point (3, 4). | 3x + 4y = 25 | Gradient of radius 4/3 ; Tangent gradient −3/4 ; 3x + 4y = 25 (or y = −3x/4 + 25/4) | Find the gradient from the centre to the point. ; The tangent is at right angles to it. | = 3*3+4*4 ~ 25
2 | State the coordinates of the points where y = x² − 2x − 8 crosses the x-axis. | (−2, 0) and (4, 0) | (x − 4)(x + 2) = 0 ; (−2, 0) and (4, 0) | On the x-axis y is 0. ; Factorise. | = 4*4-2*4-8 ~ 0
3 | The graph of y = f(x) has a minimum point at (2, −3). Write down the minimum point of y = f(x + 1), of y = f(x) + 4, and the maximum point of y = −f(x). | (1, −3), (2, 1) and (2, 3) | (1, −3) ; (2, 1) ; (2, 3) | Inside the bracket moves it sideways, the opposite way. ; A minus outside reflects in the x-axis.
3 | A velocity-time graph rises in a straight line from 0 to 12 m/s in 8 s, then stays at 12 m/s for 10 s. Work out the distance travelled. | 168 m | Area of the triangle: 48 m ; Area of the rectangle: 120 m ; 168 m | Distance is the area under the graph. ; Split it into a triangle and a rectangle. | = 0.5*8*12+12*10 ~ 168
fig: line | x | y | Line: 0,1 1,3 2,5 3,7
3 | Find the gradient, the y-intercept and the equation of the line. | 2, 1, y = 2x + 1 | gradient 2 ; intercept 1 ; y = 2x + 1 | Rise over run. | = (7-1)/3 ~ 2
## 3.2.3 Solving equations and inequalities
2 | Solve 5x − 7 = 2x + 8. | x = 5 | 3x = 15 ; x = 5 | Collect x terms on one side and numbers on the other. | = 5*5-7 ~ 2*5+8
3 | Solve the simultaneous equations 3x + 2y = 16 and x − y = 2. | x = 4, y = 2 | Makes one coefficient match, for example 2x − 2y = 4 ; x = 4 ; y = 2 | Multiply the second equation by 2. ; Add to remove y, then substitute back. | = 3*4+2*2 ~ 16
3 | Solve 2x² + 3x − 4 = 0. Give your answers to 2 decimal places. | x = 0.85 or x = −2.35 | Substitutes a = 2, b = 3, c = −4 into the formula ; x = 0.85 ; x = −2.35 | It does not factorise, so use the quadratic formula. | = (-3+sqrt(41))/4 ~ 0.851 & (-3-sqrt(41))/4 ~ -2.351
3 | Solve the inequality x² − x − 6 < 0. | −2 < x < 3 | (x − 3)(x + 2) ; Critical values 3 and −2 ; −2 < x < 3 | Solve the equation first. ; Sketch the curve and read where it is below the axis.
4 | Solve the simultaneous equations y = x + 3 and x² + y² = 29. | x = 2, y = 5 or x = −5, y = −2 | x² + (x + 3)² = 29 ; x² + 3x − 10 = 0 ; x = 2 and x = −5 ; y = 5 and y = −2 paired correctly | Substitute the line into the circle. ; Expand, simplify and factorise. | = 2*2+5*5 ~ 29 & 25+4 ~ 29
3 | Use the iteration xₙ₊₁ = ∛(20 − 5xₙ) with x₀ = 2 to find x₁ and x₂, to 3 decimal places, and say what they approximate. | x₁ = 2.154, x₂ = 2.098; they approach a root of x³ + 5x − 20 = 0 | x₁ = 2.154 ; x₂ = 2.098 ; A solution of x³ + 5x − 20 = 0 | Put x₀ into the formula. ; Feed the answer back in. | = cbrt(10) ~ 2.154 & cbrt(20-5*cbrt(10)) ~ 2.098
fig: triangle | 8 cm | 6 cm | x
3 | Work out the length x. | 10 cm | x² = 8² + 6² ; x² = 100 ; 10 cm | Pythagoras. | = sqrt(64+36) ~ 10
## 3.2.4 Sequences
2 | Find the nth term of the sequence 7, 11, 15, 19, … | 4n + 3 | 4n ; 4n + 3 | The common difference gives the number in front of n. ; Compare 4n with the terms. | = 4*4+3 ~ 19
3 | Find the nth term of the sequence 4, 9, 18, 31, 48, … | 2n² − n + 3 | Second difference 4, so 2n² ; Subtracts 2n² to get 2, 1, 0, −1, −2 ; 2n² − n + 3 | Find the second differences. ; Halve it for the n² coefficient, then find what is left over. | = 2*25-5+3 ~ 48
2 | A sequence has term-to-term rule uₙ₊₁ = 3uₙ − 4 and u₁ = 5. Work out u₃. | 29 | u₂ = 11 ; u₃ = 29 | Apply the rule once, then again. | = 3*(3*5-4)-4 ~ 29
3 | Is 150 a term of the sequence with nth term 7n − 4? Show how you decide. | 7n − 4 = 150 gives n = 22, a whole number, so yes: it is the 22nd term | 7n − 4 = 150 ; n = 22 ; Yes, because n is a whole number | Set the nth term equal to 150. ; A term only exists for a whole number n. | = 7*22-4 ~ 150
2 | A geometric sequence starts 5, 5√2, 10, … Write down the next two terms. | 10√2 and 20 | 10√2 ; 20 | Each term is multiplied by the same number. | = 10*sqrt(2)*sqrt(2) ~ 20
fig: venn | Tea | Coffee | 12 | 8 | 6 | 4
3 | Work out the probability that a person picked at random likes coffee but not tea. | 6/30 = 0.2 | total is 30 ; coffee only is 6 ; probability 0.2 | Add every region. | = 6/30 ~ 0.2
## 3.3 Ratio, proportion and rates of change
3 | Share £360 in the ratio 2 : 3 : 7. | £60, £90 and £210 | 360 ÷ 12 = 30 ; Two of the three shares correct ; £60, £90 and £210 | Add the parts of the ratio. ; Find one part. | = 30*2+30*3+30*7 ~ 360
3 | y is directly proportional to the square of x. When x = 4, y = 48. Work out y when x = 7. | 147 | y = kx² ; k = 3 ; y = 147 | Write the relationship with a constant. ; Use the given pair to find it. | = 3*49 ~ 147
2 | 6 workers take 10 days to do a job. Working at the same rate, how long would 4 workers take? | 15 days | 60 worker-days ; 15 days | Fewer workers need longer. ; Find the total work. | = 6*10/4 ~ 15
3 | Two similar jugs have heights 10 cm and 15 cm. The smaller holds 240 ml. Work out how much the larger holds. | 810 ml | Length scale factor 1.5 ; Volume scale factor 1.5³ = 3.375 ; 810 ml | Find the length scale factor. ; Cube it for volumes. | = 240*pow(1.5,3) ~ 810
3 | A car worth £18 000 loses 15% of its value each year. After how many whole years is it first worth less than £10 000? | 4 years | Uses 18000 × 0.85ⁿ ; £11 054 after 3 years ; 4 years (£9396) | The multiplier is 0.85. ; Try successive years. | = 18000*pow(0.85,3) ~ 11054 & 18000*pow(0.85,4) ~ 9396
fig: table | Score, Frequency / 1, 4 / 2, 6 / 3, 7 / 4, 3
3 | Work out the mean score. | 2.45 | total of score × frequency is 49 ; divide by 20 ; 2.45 | Multiply each row. | = (4+12+21+12)/20 ~ 2.45
## 3.4.1 Properties and constructions
2 | Work out the size of each interior angle of a regular decagon. | 144° | Exterior angle 36°, or sum (10 − 2) × 180 = 1440 ; 144° | Exterior angles add to 360°. | = 180-360/10 ~ 144
2 | A regular polygon has interior angles of 156°. How many sides does it have? | 15 | Exterior angle 24° ; 15 sides | Find the exterior angle. ; Divide 360 by it. | = 360/(180-156) ~ 15
3 | A, B and C are on a circle with centre O. Angle AOB = 130°. C is on the major arc. Find angle ACB, then find angle OAB, giving reasons. | ACB = 65° (angle at the centre is twice the angle at the circumference); OAB = 25° (triangle OAB is isosceles) | ACB = 65° with the circle theorem stated ; Triangle OAB is isosceles because OA and OB are radii ; OAB = 25° | Compare the angle at O with the angle at C. ; Look for two radii. | = 130/2 ~ 65 & (180-130)/2 ~ 25
2 | State the two conditions that describe the locus of points equidistant from two points P and Q, and how to construct it. | The perpendicular bisector of PQ: draw equal arcs from P and Q and join the intersections | Perpendicular bisector of PQ ; Equal-radius arcs from P and Q, joined where they cross | Points the same distance from both lie on one straight line.
3 | Prove that the angles in a triangle add to 180°. | Draw a line through one vertex parallel to the opposite side; alternate angles equal the other two interior angles; angles on a straight line add to 180° | A line through a vertex parallel to the opposite side ; Alternate angles are equal ; Angles on a straight line add to 180° | Add one parallel line. ; Look for alternate angles.
fig: triangle | 12 m | 5 m | ladder
3 | A ladder reaches 5 m up a wall with its foot 12 m away. Find its length. | 13 m | 12² + 5² ; 169 ; 13 m | Pythagoras. | = sqrt(144+25) ~ 13
## 3.4.2 Mensuration and calculation
3 | A right-angled triangle has shorter sides 7 cm and 11 cm. Work out the hypotenuse to 3 significant figures. | 13.0 cm | 7² + 11² = 170 ; √170 ; 13.0 cm | Use Pythagoras. | = sqrt(170) ~ 13.04
3 | In a right-angled triangle, the hypotenuse is 12 m and one angle is 35°. Work out the side opposite that angle to 3 significant figures. | 6.88 m | sin 35° = x / 12 ; x = 12 sin 35° ; 6.88 m | Choose the ratio linking opposite and hypotenuse. | = 12*sin(35*PI/180) ~ 6.883
3 | In triangle ABC, AB = 8 cm, AC = 5 cm and angle A = 60°. Work out BC. | 7 cm | BC² = 8² + 5² − 2 × 8 × 5 × cos 60° ; BC² = 49 ; 7 cm | Two sides and the angle between them: cosine rule. | = sqrt(64+25-2*8*5*cos(PI/3)) ~ 7
3 | A cylinder has radius 4 cm and height 10 cm. Work out its total surface area to 3 significant figures. | 352 cm² | Two circles: 32π ; Curved surface: 80π ; 112π = 352 cm² | Do not forget both ends. ; The curved surface unrolls to a rectangle. | = 2*PI*16+2*PI*4*10 ~ 351.86
4 | A sector has radius 9 cm and angle 80°. Work out its perimeter to 3 significant figures. | 30.6 cm | Arc = 80/360 × 2π × 9 ; Arc = 12.57 cm ; Adds two radii ; 30.6 cm | Find the fraction of the circle. ; The perimeter includes the two straight edges. | = 80/360*2*PI*9+18 ~ 30.57
4 | A solid cone has radius 6 cm and height 8 cm. Work out its total surface area in terms of π. | 96π cm² | Slant height 10 cm ; Curved area 60π ; Base area 36π ; 96π cm² | Find the slant height with Pythagoras. ; Curved area is πrl. | = PI*6*10+PI*36 ~ 96*PI
fig: table | Shape, Radius (cm), Height (cm) / Cylinder, 3, 10
3 | Work out the volume of the cylinder to 3 significant figures. | 283 cm³ | π × 3² × 10 ; 90π ; 283 cm³ | Area of circle times height. | = PI*9*10 ~ 283
## 3.4.3 Vectors
2 | a = (3, −2) and b = (−1, 5) as column vectors. Work out 2a − b. | (7, −9) | 2a = (6, −4) ; (7, −9) | Double a first. ; Subtract each component. | = 2*3-(-1) ~ 7 & 2*-2-5 ~ -9
3 | OAB is a triangle with OA = a and OB = b. M is the midpoint of AB. Express OM in terms of a and b. | OM = (a + b)/2 | AB = b − a ; OM = a + (b − a)/2 ; (a + b)/2 | Travel O to A, then half of A to B.
2 | Explain why the vectors 4p − 6q and 6p − 9q are parallel. | 6p − 9q = 1.5(4p − 6q), so one is a scalar multiple of the other | Shows 6p − 9q = 1.5 × (4p − 6q) ; A scalar multiple means the vectors are parallel | Look for one number that turns one into the other. | = 4*1.5 ~ 6 & -6*1.5 ~ -9
3 | P, Q and R have position vectors (1, 2), (4, 8) and (6, 12). Show that they lie on a straight line. | PQ = (3, 6) and QR = (2, 4) = 2/3 PQ, and they share Q | PQ = (3, 6) and QR = (2, 4) ; One is a multiple of the other ; They share the point Q, so collinear | Find the vectors between the points. ; Parallel plus a shared point means one line.
2 | Work out the length of the vector (−5, 12). | 13 | √(25 + 144) ; 13 | Use Pythagoras on the components. | = sqrt(25+144) ~ 13
fig: table | Vector, x, y / a, 3, 1 / b, -1, 4
3 | Work out 2a + b as a column vector and give its x and y values. | (5, 6) | 2a = (6, 2) ; x = 5 ; y = 6 | Double a first. | = 2*3-1 ~ 5 & 2*1+4 ~ 6
## 3.5 Probability
3 | A bag has 5 red and 3 blue counters. Two are taken without replacement. Work out the probability that both are red. | 5/14 | 5/8 × 4/7 ; 20/56 ; 5/14 | The second draw has one fewer counter. ; Multiply along the branch. | = 5/8*4/7 ~ 5/14
3 | A bag has 5 red and 3 blue counters. Two are taken without replacement. Work out the probability of one of each colour. | 15/28 | 5/8 × 3/7 ; 3/8 × 5/7 ; 30/56 = 15/28 | There are two orders that work. ; Add them. | = 5/8*3/7+3/8*5/7 ~ 15/28
2 | The probability that a biased coin shows heads is 0.64. Estimate the number of heads in 250 flips. | 160 | 0.64 × 250 ; 160 | Expected number is probability × trials. | = 0.64*250 ~ 160
3 | In a group of 40, 22 study French, 17 study Spanish and 6 study both. One student is picked at random. Find the probability they study neither. | 7/40 | 16 French only and 11 Spanish only ; 7 study neither ; 7/40 | Draw a Venn diagram. ; Fill the overlap first. | = 40-(16+6+11) ~ 7
2 | A fair dice is rolled twice. Work out the probability of at least one six. | 11/36 | 1 − (5/6)² ; 11/36 | Find the probability of no sixes first. | = 1-25/36 ~ 11/36
fig: table | Colour, Red, Blue, Green, Yellow / Probability, 0.35, 0.2, ?, 0.15
2 | Work out the probability of green. | 0.3 | probabilities sum to 1 ; 0.3 | Subtract from 1. | = 1-0.35-0.2-0.15 ~ 0.3
## 3.6 Statistics
3 | The mean of five numbers is 12. Four of them are 9, 11, 14 and 16. Work out the fifth. | 10 | Total 60 ; 60 − 50 ; 10 | Mean × count gives the total. | = 5*12-(9+11+14+16) ~ 10
3 | A table shows times t in minutes: 0 < t ≤ 10 has frequency 4, 10 < t ≤ 20 has 10, 20 < t ≤ 30 has 6. Estimate the mean time. | 16 minutes | Midpoints 5, 15, 25 ; (20 + 150 + 150) ÷ 20 ; 16 minutes | Use the midpoint of each class. ; Divide by the total frequency. | = (4*5+10*15+6*25)/20 ~ 16
2 | On a histogram, the class 20 < h ≤ 35 has frequency 45. Work out the height of its bar. | 3 | Frequency density = 45 ÷ 15 ; 3 | The area of a bar is the frequency. | = 45/15 ~ 3
2 | Two classes sat a test. Class A: median 54, IQR 21. Class B: median 61, IQR 12. Compare the distributions. | B scored higher on average (median 61 against 54) and more consistently (IQR 12 against 21) | B's median is higher, so B did better on average ; B's IQR is smaller, so B's marks are more consistent | Compare an average, in context. ; Then compare a spread, in context.
2 | Explain why asking only people leaving a gym how often they exercise gives a biased sample. | They are more likely to exercise often than the population as a whole, so the sample is not representative | Gym users exercise more than average ; The sample does not represent the whole population | Who is left out? |
fig: bar | Books read | Jan=4, Feb=7, Mar=5, Apr=8
3 | Work out the mean and the range of books read per month. | mean 6, range 4 | total 24 ; mean 6 ; range 4 | Read each bar. | = (4+7+5+8)/4 ~ 6 & 8-4 ~ 4
`;
