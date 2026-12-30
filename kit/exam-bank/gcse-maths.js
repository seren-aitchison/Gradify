// AQA GCSE Mathematics 8300: original questions by Gradify (format: parse.js). Not from AQA's papers.
export default `
## 3.1.1 Structure and calculation
2 | Work out (3 × 10⁴) × (6 × 10⁻⁷). Give your answer in standard form. | 1.8 × 10⁻² | 18 × 10⁻³ (or 0.018) ; 1.8 × 10⁻² in standard form | Multiply the numbers: 3 × 6. ; Add the powers of 10, then make the first number lie between 1 and 10. | = 3e4*6e-7 ~ 0.018
spec: N9
why: Multiply the numbers and add the powers: 18 × 10⁻³. Standard form needs a number from 1 to 10, so 18 × 10⁻³ becomes 1.8 × 10⁻².
3 | Write 360 as a product of its prime factors. Give your answer in index form. | 2³ × 3² × 5 | A correct first split, such as 2 × 180 or a factor tree started ; Prime factors 2, 2, 2, 3, 3, 5 ; 2³ × 3² × 5 | Divide by 2 until you cannot. ; Then divide by 3, then 5. | = 8*9*5 ~ 360
spec: N4
why: Divide by primes until you reach 1: 360 = 2 × 2 × 2 × 3 × 3 × 5. Index form groups the repeats.
2 | Work out the value of 27^(2/3). | 9 | The cube root of 27 is 3 ; 3² = 9 | The denominator of the power is a root. ; The numerator is a power. | = pow(27,2/3) ~ 9
spec: N7
why: A power of 2/3 means cube root, then square: ∛27 = 3 and 3² = 9. Rooting first keeps the numbers small.
3 | Simplify √75 + √12. Give your answer in the form k√3. | 7√3 | √75 = 5√3 ; √12 = 2√3 ; 7√3 | Find a square number that divides 75. ; Do the same for 12, then add like surds. | = sqrt(75)+sqrt(12) ~ 7*sqrt(3)
spec: N8
why: Take out square factors: √75 = 5√3 and √12 = 2√3. Like surds add to 7√3. You cannot add 75 and 12 under one root.
2 | A code is one letter from A to E followed by two different digits from 0 to 9. Work out how many codes are possible. | 450 | 5 × 10 × 9 ; 450 | Count the choices at each position. ; The second digit cannot repeat the first, then multiply. | = 5*10*9 ~ 450
spec: N5
why: Multiply the choices: 5 letters × 10 first digits × 9 second digits = 450. The second digit has 9 choices because it must differ.
4 | Show that √50 − 8/√2 can be written as k√2, and state the value of k. | √2, so k = 1 | √50 = 5√2 ; Rationalises 8/√2 by multiplying by √2/√2 ; 8/√2 = 4√2 ; √2, so k = 1 | Simplify √50 first. ; Remove the surd from the bottom of the fraction. | = sqrt(50)-8/sqrt(2) ~ sqrt(2)
spec: N8
why: √50 = 5√2. Rationalising 8/√2 gives 8√2/2 = 4√2. So 5√2 − 4√2 = √2.
fig: table | Power, Value / 10², 100 / 10¹, 10 / 10⁰, ? / 10⁻¹, ?
2 | Complete the table: state the values of 10⁰ and 10⁻¹. | 1 and 0.1 | 10⁰ = 1 ; 10⁻¹ = 0.1 | Each step divides by 10.
spec: N7
why: Each step down divides by 10: 10, then 1, then 0.1. Any number to the power 0 is 1, and a negative power is a reciprocal.
2 | Put these in order, smallest first: −0.7, −3/4, 0.07, −7. | −7, −3/4, −0.7, 0.07 | −7 first and 0.07 last ; −3/4 before −0.7 | Change to decimals.
spec: N1
why: −3/4 is −0.75, which is further below zero than −0.7, so it is smaller. Among negatives the bigger digits mean the smaller number.
2 | Work out 8 + 4 × (5 − 2)² ÷ 6. | 14 | 4 × 9 ÷ 6 = 6 ; 14 | Brackets, powers, multiply and divide, then add. | = 8+4*9/6 ~ 14
spec: N3
why: Brackets give 3, squared is 9. Then multiply and divide from left to right: 36 ÷ 6 = 6, and add 8.
2 | Estimate √70 to one decimal place without a calculator. | 8.4 | between √64 = 8 and √81 = 9 ; 8.4 | Which squares is it between?
spec: N6
why: 70 is 6 of the 17 steps from 64 to 81, about a third, so the root is about 8.4.
## 3.1.2 Fractions, decimals and percentages
3 | Work out 2 1/3 − 1 3/4. Give your answer as a fraction. | 7/12 | Writes as 7/3 and 7/4 ; Common denominator: 28/12 − 21/12 ; 7/12 | Turn both into improper fractions. ; Use 12 as the common denominator. | = 7/3-7/4 ~ 7/12
spec: N2
why: Change to improper fractions: 7/3 − 7/4. Over twelfths that is 28/12 − 21/12 = 7/12.
2 | A coat costs £96 after a 20% reduction. Work out the original price. | £120 | 96 ÷ 0.8 ; £120 | The sale price is 80% of the original. ; Divide by the multiplier. | = 96/0.8 ~ 120
spec: R9
why: £96 is 80% of the original, so the original is 96 ÷ 0.8 = £120. Adding 20% to £96 is wrong because the percentage was of the old price.
3 | £2500 is invested at 4% compound interest a year. Work out the value after 3 years, to the nearest penny. | £2812.16 | Multiplier 1.04 ; 2500 × 1.04³ ; £2812.16 | What multiplier gives a 4% increase? ; Apply it three times. | = 2500*pow(1.04,3) ~ 2812.16
spec: R16
why: Compound interest multiplies by 1.04 each year: 2500 × 1.04³ = 2812.16. Simple interest would give £2800 and misses interest on interest.
3 | Prove that the recurring decimal 0.272727… is equal to 3/11. | Let x = 0.2727…, then 100x = 27.2727…, so 99x = 27 and x = 27/99 = 3/11 | 100x = 27.2727… ; Subtracts x to get 99x = 27 ; 27/99 simplified to 3/11 | Let x be the decimal. ; Multiply by the power of 10 that lines up the repeating block, then subtract. | = 27/99 ~ 3/11
spec: N10
why: Multiplying by 100 shifts two digits, matching the repeat length, so the tails cancel when you subtract. 99x = 27 gives 3/11.
2 | Work out 35% of 240. | 84 | 0.35 × 240, or 10% = 24 and 5% = 12 ; 84 | Build 35% from 10% and 5%, or use the multiplier. | = 0.35*240 ~ 84
spec: N12
why: 10% is 24, so 30% is 72 and 5% is 12, giving 84. Or 0.35 × 240.
3 | A population falls from 8400 to 7140. Work out the percentage decrease. | 15% | Decrease of 1260 ; 1260 ÷ 8400 × 100 ; 15% | Find the change first. ; Compare the change with the original value. | = (8400-7140)/8400*100 ~ 15
spec: R9
why: The fall is 1260. Percentage change is always over the original: 1260 ÷ 8400 = 15%.
fig: bar | Pupils | Walk=12, Bus=9, Car=6, Cycle=3
3 | What fraction, and what percentage, of the pupils walk? Give the fraction in its simplest form. | 2/5 and 40% | total 30 ; 2/5 ; 40% | Add the bars first. | = 12/30*100 ~ 40
spec: N11
why: 30 pupils in total and 12 walk: 12/30 = 2/5 = 40%. Read every bar before finding the total.
## 3.1.3 Measures and accuracy
2 | A length is 7.4 cm, correct to 1 decimal place. Write down the error interval for the length, L. | 7.35 ≤ L < 7.45 | Lower bound 7.35 with ≤ ; Upper bound 7.45 with < | Half of the rounding unit goes each way. | = 7.4-0.05 ~ 7.35 & 7.4+0.05 ~ 7.45
spec: N15
why: To 1 decimal place the true value is within half of 0.1 either side. The lower end is included and the upper is not, because 7.45 would round to 7.5.
4 | A car travels 250 m (nearest 10 m) in 9.8 s (nearest 0.1 s). Work out the upper bound of its average speed in m/s, to 3 significant figures. | 26.2 m/s | Upper bound of distance 255 m ; Lower bound of time 9.75 s ; 255 ÷ 9.75 ; 26.2 m/s | For the biggest speed you need the biggest distance. ; And the smallest time. | = 255/9.75 ~ 26.15
spec: N16
why: Speed is biggest with the longest distance and the shortest time: 255 ÷ 9.75 = 26.15, so 26.2. Using both upper bounds would not give the largest result.
2 | Estimate the value of (4.9 × 20.3) ÷ 0.51. | 200 | Rounds to (5 × 20) ÷ 0.5 ; 200 | Round each number to 1 significant figure. ; Dividing by 0.5 doubles. | = 5*20/0.5 ~ 200
spec: N14
why: Round each to 1 significant figure: 5 × 20 ÷ 0.5 = 200. Dividing by a half doubles.
2 | Convert 72 km/h into m/s. | 20 m/s | 72 × 1000 ÷ 3600 ; 20 m/s | Change kilometres to metres. ; Change hours to seconds. | = 72*1000/3600 ~ 20
spec: N13
why: 72 km is 72 000 m and an hour is 3600 s: 72 000 ÷ 3600 = 20 m/s.
3 | A block has mass 540 g and volume 200 cm³. Work out its density in kg/m³. | 2700 kg/m³ | 540 ÷ 200 = 2.7 g/cm³ ; Multiplies by 1000 to convert ; 2700 kg/m³ | Density is mass ÷ volume. ; 1 g/cm³ = 1000 kg/m³. | = 540/200*1000 ~ 2700
spec: R11
why: 540 g is 0.54 kg and 200 cm³ is 0.0002 m³ (1 m³ = 1 000 000 cm³). 0.54 ÷ 0.0002 = 2700.
fig: table | Measurement, Value, Rounded to / Length, 8.4 cm, nearest 0.1 cm / Width, 3.0 cm, nearest 0.1 cm
3 | Find the upper bound of the area of the rectangle. | 25.7725 cm² | upper length 8.45 cm ; upper width 3.05 cm ; 25.77 cm² | Add half the unit. | = 8.45*3.05 ~ 25.7725
spec: N16
why: Both lengths take their upper bound: 8.45 × 3.05 = 25.7725. Each is half a unit above the rounded value.
## 3.2.1 Notation, vocabulary and manipulation
2 | Expand and simplify (x + 5)(x − 3). | x² + 2x − 15 | x² − 3x + 5x − 15 ; x² + 2x − 15 | Multiply each term in the first bracket by each in the second. ; Collect the x terms.
spec: A4
why: Multiply every term in one bracket by every term in the other: x² − 3x + 5x − 15, then collect.
2 | Factorise x² − 7x + 12. | (x − 3)(x − 4) | Two brackets with numbers multiplying to 12 ; (x − 3)(x − 4) | Find two numbers that multiply to 12 and add to −7.
spec: A4
why: You need two numbers that multiply to +12 and add to −7: −3 and −4.
3 | Factorise 3x² + 10x − 8. | (3x − 2)(x + 4) | Splits 10x into 12x − 2x ; Takes a common factor from each pair ; (3x − 2)(x + 4) | Multiply 3 by −8. ; Find two numbers with that product and a sum of 10.
spec: A4
why: Multiply a and c to get −30, then find a pair adding to 10: 12 and −2. Split the middle term and factorise in pairs. Expanding your answer checks it.
3 | Make r the subject of A = 4πr², where r is positive. | r = √(A / 4π) | Divides by 4π ; r² = A / 4π ; r = √(A / 4π) | Undo the multiplication first. ; Then undo the square.
spec: A5
why: Divide by 4π to get r² alone, then take the root. Only the positive root is needed for a radius.
3 | Simplify (x² − 9) / (x² + 5x + 6). | (x − 3) / (x + 2) | Factorises the top as (x − 3)(x + 3) ; Factorises the bottom as (x + 2)(x + 3) ; (x − 3) / (x + 2) | Factorise top and bottom before cancelling. ; The top is a difference of two squares.
spec: A4
why: Factorise first: (x − 3)(x + 3) over (x + 2)(x + 3). Cancel the whole bracket (x + 3), never single terms.
4 | Write x² + 8x + 3 in the form (x + a)² + b, and state the coordinates of the turning point of y = x² + 8x + 3. | (x + 4)² − 13, turning point (−4, −13) | a = 4 ; Subtracts 16 from 3 ; (x + 4)² − 13 ; Turning point (−4, −13) | Halve the x coefficient. ; Take away the square of that half. | = 3-16 ~ -13
spec: A11
why: Half of 8 is 4; (x + 4)² gives an extra 16, so subtract it: 3 − 16 = −13. The square is smallest, zero, when x = −4.
fig: table | n, 1, 2, 3, 4 / Term, 5, 8, 11, 14
2 | Find the nth term of the sequence in the table. | 3n + 2 | difference 3 gives 3n ; + 2 | What is the common difference?
spec: A25
why: The terms rise by 3, so the rule starts 3n. The first term is 5, so add 2.
2 | Write in simplest algebraic notation: 3 × a × a + b ÷ 4. | 3a² + b/4 | 3a² ; b/4 | No multiplication signs.
spec: A1
why: A repeated letter is written as a power and division as a fraction.
2 | Find the value of v² − 2as when v = 7, a = −3 and s = 4. | 73 | 49 and −24 ; 73 | Mind the double negative. | = 49-2*(-3)*4 ~ 73
spec: A2
why: 2as = 2 × (−3) × 4 = −24, and subtracting −24 adds 24.
2 | State which of these is an identity and which an equation: 2(x + 3) ≡ 2x + 6, and 2x + 3 = 9. | First identity, second equation. | first is true for all x so an identity ; second is true only for x = 3 so an equation | For which x is it true?
spec: A3
why: An identity holds for every value; an equation only for its solutions. The symbol ≡ shows an identity.
3 | Prove that the sum of three consecutive integers is a multiple of 3. | n + (n+1) + (n+2) = 3(n+1) | writes n, n+1, n+2 ; sum 3n + 3 ; factorises to 3(n + 1) so a multiple of 3 | Use algebra, not examples.
spec: A6
why: Since n can be any integer and the sum is 3 times a whole number, it is true every time.
3 | f(x) = 2x + 1 and g(x) = x². Work out fg(3) and f⁻¹(11). | 19 and 5 | g(3) = 9 ; fg(3) = 19 ; inverse gives 5 | Do g first. | = 2*9+1 ~ 19 & (11-1)/2 ~ 5
spec: A7
why: fg means apply g then f. The inverse undoes f: subtract 1 then halve.
## 3.2.2 Graphs
2 | Work out the gradient of the line through (2, 3) and (6, 15). | 3 | (15 − 3) ÷ (6 − 2) ; 3 | Change in y over change in x. | = (15-3)/(6-2) ~ 3
spec: A10
why: Gradient is change in y over change in x: (15 − 3) ÷ (6 − 2) = 3.
3 | Find the equation of the line perpendicular to y = 2x + 1 that passes through (4, 5). | y = −x/2 + 7 | Gradient −1/2 ; Substitutes (4, 5) into y = −x/2 + c ; y = −x/2 + 7 | Perpendicular gradients multiply to −1. ; Use the point to find c. | = -4/2+7 ~ 5
spec: A9
why: Perpendicular gradients multiply to −1, so the gradient is −1/2. Put (4, 5) into y = −x/2 + c to get c = 7.
3 | A circle has equation x² + y² = 25. Find the equation of the tangent at the point (3, 4). | 3x + 4y = 25 | Gradient of radius 4/3 ; Tangent gradient −3/4 ; 3x + 4y = 25 (or y = −3x/4 + 25/4) | Find the gradient from the centre to the point. ; The tangent is at right angles to it. | = 3*3+4*4 ~ 25
spec: A16
why: The radius to (3, 4) has gradient 4/3, so the tangent, at right angles, has gradient −3/4. Through (3, 4) this is 3x + 4y = 25.
2 | State the coordinates of the points where y = x² − 2x − 8 crosses the x-axis. | (−2, 0) and (4, 0) | (x − 4)(x + 2) = 0 ; (−2, 0) and (4, 0) | On the x-axis y is 0. ; Factorise. | = 4*4-2*4-8 ~ 0
spec: A11
why: On the x-axis y = 0. Factorise to (x − 4)(x + 2) = 0 and give each as a coordinate.
3 | The graph of y = f(x) has a minimum point at (2, −3). Write down the minimum point of y = f(x + 1), of y = f(x) + 4, and the maximum point of y = −f(x). | (1, −3), (2, 1) and (2, 3) | (1, −3) ; (2, 1) ; (2, 3) | Inside the bracket moves it sideways, the opposite way. ; A minus outside reflects in the x-axis.
spec: A13
why: Inside the bracket moves left (opposite to the sign), outside moves up, and a minus in front reflects in the x-axis, turning the minimum into a maximum.
3 | A velocity-time graph rises in a straight line from 0 to 12 m/s in 8 s, then stays at 12 m/s for 10 s. Work out the distance travelled. | 168 m | Area of the triangle: 48 m ; Area of the rectangle: 120 m ; 168 m | Distance is the area under the graph. ; Split it into a triangle and a rectangle. | = 0.5*8*12+12*10 ~ 168
spec: A14
why: Distance is the area under the graph: a triangle ½ × 8 × 12 = 48 m plus a rectangle 10 × 12 = 120 m.
fig: line | x | y | Line: 0,1 1,3 2,5 3,7
3 | Find the gradient, the y-intercept and the equation of the line. | 2, 1, y = 2x + 1 | gradient 2 ; intercept 1 ; y = 2x + 1 | Rise over run. | = (7-1)/3 ~ 2
spec: A9
why: Gradient is rise over run, (7 − 1) ÷ 3 = 2. The line crosses the y-axis at 1, so y = 2x + 1.
2 | A is (−2, 5) and B is (4, −3). Find the midpoint of AB. | (1, 1) | x = 1 ; y = 1 | Average each coordinate. | = (-2+4)/2 ~ 1 & (5-3)/2 ~ 1
spec: A8
why: The midpoint is halfway in each direction, so take the mean of the x values and of the y values.
fig: table | x, −2, −1, 1, 2 / y, −0.5, −1, 1, 0.5
2 | Name the type of function shown and state what happens to y as x gets very large. | Reciprocal, y = 1/x; it approaches zero. | reciprocal graph ; y gets closer to 0 but never reaches it | Multiply x by y.
spec: A12
why: Each product xy is 1. The curve has two branches and gets ever closer to both axes.
fig: line | t (s) | v (m/s) | Runner: 0,0 1,4 2,6 3,7 4,7.5
3 | Use trapezia of width 1 s to estimate the distance in 4 s. | 20.75 m | area of trapezia ; 0.5 × (0 + 7.5) + 4 + 6 + 7 ; 20.75 m | Ends halved, middles whole. | = 0.5*(0+7.5)+4+6+7 ~ 20.75
spec: A15
why: Area under a velocity-time graph is distance. Straight tops slightly underestimate this curve.
## 3.2.3 Solving equations and inequalities
2 | Solve 5x − 7 = 2x + 8. | x = 5 | 3x = 15 ; x = 5 | Collect x terms on one side and numbers on the other. | = 5*5-7 ~ 2*5+8
spec: A17
why: Collect x on one side and numbers on the other: 3x = 15. Substituting 5 back gives 18 on both sides.
3 | Solve the simultaneous equations 3x + 2y = 16 and x − y = 2. | x = 4, y = 2 | Makes one coefficient match, for example 2x − 2y = 4 ; x = 4 ; y = 2 | Multiply the second equation by 2. ; Add to remove y, then substitute back. | = 3*4+2*2 ~ 16
spec: A19
why: x = y + 2 from the second. Put it into the first: 3y + 6 + 2y = 16, so y = 2 and x = 4.
3 | Solve 2x² + 3x − 4 = 0. Give your answers to 2 decimal places. | x = 0.85 or x = −2.35 | Substitutes a = 2, b = 3, c = −4 into the formula ; x = 0.85 ; x = −2.35 | It does not factorise, so use the quadratic formula. | = (-3+sqrt(41))/4 ~ 0.851 & (-3-sqrt(41))/4 ~ -2.351
spec: A18
why: It does not factorise, which "2 decimal places" signals. Use the formula with a = 2, b = 3, c = −4, taking care that −4ac is +32.
3 | Solve the inequality x² − x − 6 < 0. | −2 < x < 3 | (x − 3)(x + 2) ; Critical values 3 and −2 ; −2 < x < 3 | Solve the equation first. ; Sketch the curve and read where it is below the axis.
spec: A22
why: Factorise to (x − 3)(x + 2) < 0. A positive quadratic is below zero between its roots.
4 | Solve the simultaneous equations y = x + 3 and x² + y² = 29. | x = 2, y = 5 or x = −5, y = −2 | x² + (x + 3)² = 29 ; x² + 3x − 10 = 0 ; x = 2 and x = −5 ; y = 5 and y = −2 paired correctly | Substitute the line into the circle. ; Expand, simplify and factorise. | = 2*2+5*5 ~ 29 & 25+4 ~ 29
spec: A19
why: Substitute the line into the circle to get a quadratic in x, solve, then find each y from the line. A line can cut a circle twice, so give both pairs.
3 | Use the iteration xₙ₊₁ = ∛(20 − 5xₙ) with x₀ = 2 to find x₁ and x₂, to 3 decimal places, and say what they approximate. | x₁ = 2.154, x₂ = 2.098; they approach a root of x³ + 5x − 20 = 0 | x₁ = 2.154 ; x₂ = 2.098 ; A solution of x³ + 5x − 20 = 0 | Put x₀ into the formula. ; Feed the answer back in. | = cbrt(10) ~ 2.154 & cbrt(20-5*cbrt(10)) ~ 2.098
spec: A20
why: Each answer goes back into the formula. The values settle towards a number that satisfies x³ + 5x − 20 = 0, so they approximate a root.
fig: triangle | 8 cm | 6 cm | x
3 | Work out the length x. | 10 cm | x² = 8² + 6² ; x² = 100 ; 10 cm | Pythagoras. | = sqrt(64+36) ~ 10
spec: G20
why: Pythagoras: 8² + 6² = 100, so x = 10. The longest side is opposite the right angle.
3 | A rectangle is 3 cm longer than it is wide and has perimeter 34 cm. Form an equation and find its area. | 70 cm² | 2(w + w + 3) = 34 ; w = 7 ; area 70 | Call the width w. | = 7*10 ~ 70
spec: A21
why: Perimeter is twice length plus width: 4w + 6 = 34, so w = 7 and the length is 10.
## 3.2.4 Sequences
2 | Find the nth term of the sequence 7, 11, 15, 19, … | 4n + 3 | 4n ; 4n + 3 | The common difference gives the number in front of n. ; Compare 4n with the terms. | = 4*4+3 ~ 19
spec: A25
why: The difference is 4, so 4n; the first term 7 is 3 more than 4, so 4n + 3.
3 | Find the nth term of the sequence 4, 9, 18, 31, 48, … | 2n² − n + 3 | Second difference 4, so 2n² ; Subtracts 2n² to get 2, 1, 0, −1, −2 ; 2n² − n + 3 | Find the second differences. ; Halve it for the n² coefficient, then find what is left over. | = 2*25-5+3 ~ 48
spec: A25
why: Second differences are 4, so the rule starts 2n². Subtract 2n² from each term and find the linear rule for what is left, −n + 3.
2 | A sequence has term-to-term rule uₙ₊₁ = 3uₙ − 4 and u₁ = 5. Work out u₃. | 29 | u₂ = 11 ; u₃ = 29 | Apply the rule once, then again. | = 3*(3*5-4)-4 ~ 29
spec: A23
why: Apply the rule twice: u₂ = 3 × 5 − 4 = 11, u₃ = 3 × 11 − 4 = 29.
3 | Is 150 a term of the sequence with nth term 7n − 4? Show how you decide. | 7n − 4 = 150 gives n = 22, a whole number, so yes: it is the 22nd term | 7n − 4 = 150 ; n = 22 ; Yes, because n is a whole number | Set the nth term equal to 150. ; A term only exists for a whole number n. | = 7*22-4 ~ 150
spec: A23
why: If 150 is a term, n must be a positive whole number. It is 22, so it is. A decimal n would mean it is not.
2 | A geometric sequence starts 5, 5√2, 10, … Write down the next two terms. | 10√2 and 20 | 10√2 ; 20 | Each term is multiplied by the same number. | = 10*sqrt(2)*sqrt(2) ~ 20
spec: A24
why: The ratio between terms is √2: 10 × √2 = 10√2, then 10√2 × √2 = 20.
fig: venn | Tea | Coffee | 12 | 8 | 6 | 4
3 | Work out the probability that a person picked at random likes coffee but not tea. | 6/30 = 0.2 | total is 30 ; coffee only is 6 ; probability 0.2 | Add every region. | = 6/30 ~ 0.2
spec: P6
why: The total is 12 + 8 + 6 + 4 = 30. Coffee only is the 6 outside the overlap, so 6/30.
## 3.3 Ratio, proportion and rates of change
3 | Share £360 in the ratio 2 : 3 : 7. | £60, £90 and £210 | 360 ÷ 12 = 30 ; Two of the three shares correct ; £60, £90 and £210 | Add the parts of the ratio. ; Find one part. | = 30*2+30*3+30*7 ~ 360
spec: R5
why: 12 parts share £360, so one part is £30. Multiply each number in the ratio by 30.
3 | y is directly proportional to the square of x. When x = 4, y = 48. Work out y when x = 7. | 147 | y = kx² ; k = 3 ; y = 147 | Write the relationship with a constant. ; Use the given pair to find it. | = 3*49 ~ 147
spec: R13
why: y = kx². From x = 4, k = 48 ÷ 16 = 3, so y = 3 × 49 = 147. Square x before scaling.
2 | 6 workers take 10 days to do a job. Working at the same rate, how long would 4 workers take? | 15 days | 60 worker-days ; 15 days | Fewer workers need longer. ; Find the total work. | = 6*10/4 ~ 15
spec: R10
why: The job is 60 worker-days, so 4 workers need 15 days. Fewer workers take longer.
3 | Two similar jugs have heights 10 cm and 15 cm. The smaller holds 240 ml. Work out how much the larger holds. | 810 ml | Length scale factor 1.5 ; Volume scale factor 1.5³ = 3.375 ; 810 ml | Find the length scale factor. ; Cube it for volumes. | = 240*pow(1.5,3) ~ 810
spec: R12
why: Lengths are in the ratio 1.5, so volumes are in the ratio 1.5³ = 3.375. 240 × 3.375 = 810.
3 | A car worth £18 000 loses 15% of its value each year. After how many whole years is it first worth less than £10 000? | 4 years | Uses 18000 × 0.85ⁿ ; £11 054 after 3 years ; 4 years (£9396) | The multiplier is 0.85. ; Try successive years. | = 18000*pow(0.85,3) ~ 11054 & 18000*pow(0.85,4) ~ 9396
spec: R16
why: Multiply by 0.85 each year: after 3 years £11 054, after 4 years £9396. So 4 years.
fig: table | Score, Frequency / 1, 4 / 2, 6 / 3, 7 / 4, 3
3 | Work out the mean score. | 2.45 | total of score × frequency is 49 ; divide by 20 ; 2.45 | Multiply each row. | = (4+12+21+12)/20 ~ 2.45
spec: S4
why: Score × frequency totals 49, over 20 people: 2.45. Dividing by 4, the number of scores, is the common slip.
2 | Change 2.5 hours into minutes and 3600 cm² into m². | 150 minutes; 0.36 m² | 150 ; 0.36 | 1 m² is 10 000 cm². | = 2.5*60 ~ 150 & 3600/10000 ~ 0.36
spec: R1
why: Area conversions square the length factor: 100 × 100 = 10 000 cm² in one square metre.
2 | A map has scale 1 : 25 000. Two places are 8 cm apart on it. Find the real distance in km. | 2 km | 200 000 cm ; 2 km | Multiply then change units. | = 8*25000/100000 ~ 2
spec: R2
why: Every centimetre stands for 25 000 cm, and 100 000 cm make a kilometre.
2 | Write 45 minutes as a fraction of 2 hours, in simplest form. | 3/8 | 45/120 ; 3/8 | Same units first.
spec: R3
why: Both must be in minutes before comparing: 45 out of 120.
2 | Simplify the ratio 1.5 m : 40 cm. | 15 : 4 | 150 : 40 ; 15 : 4 | Same units.
spec: R4
why: In centimetres it is 150 : 40, and both divide by 10.
2 | The number of boys is 3/4 of the number of girls. Write boys : girls and the fraction of the group who are boys. | 3 : 4; 3/7 | 3 : 4 ; 3/7 | Parts against whole.
spec: R6
why: 3 parts to 4 parts gives 7 parts altogether, so boys are 3 of 7.
2 | 5 pens cost £3.40. Use proportion to find the cost of 8. | £5.44 | one pen £0.68 ; £5.44 | Unitary method. | = 3.4/5*8 ~ 5.44
spec: R7
why: In direct proportion the price per pen is constant.
2 | y : x = 3 : 2. Write y as a function of x and state the gradient of its graph. | y = 1.5x; 1.5 | y = 1.5x ; gradient 1.5 | A ratio is a straight line through zero.
spec: R8
why: The ratio fixes y as one and a half times x, so the graph passes through the origin with that slope.
fig: line | Time (min) | Water (litres) | Tank: 0,0 5,40 10,80 15,120
2 | Find the gradient and say what it means. | 8 litres per minute: the filling rate. | gradient 8 ; rate of filling in litres per minute | Change in y over change in x. | = 120/15 ~ 8
spec: R14
why: A straight line through the origin shows direct proportion, and its slope is the rate.
fig: line | t | d | Object: 0,0 1,1 2,4 3,9 4,16
2 | Estimate the instantaneous speed at t = 2 using the points either side. | 4 | (9 − 1) ÷ 2 ; 4 | Chord around the point. | = (9-1)/2 ~ 4
spec: R15
why: The gradient at a point is the gradient of the tangent; a chord from t = 1 to 3 estimates it well.
## 3.4.1 Properties and constructions
2 | Work out the size of each interior angle of a regular decagon. | 144° | Exterior angle 36°, or sum (10 − 2) × 180 = 1440 ; 144° | Exterior angles add to 360°. | = 180-360/10 ~ 144
spec: G3
why: Exterior angles add to 360°, so each is 36°, and interior is 180 − 36 = 144°.
2 | A regular polygon has interior angles of 156°. How many sides does it have? | 15 | Exterior angle 24° ; 15 sides | Find the exterior angle. ; Divide 360 by it. | = 360/(180-156) ~ 15
spec: G3
why: Each exterior angle is 180 − 156 = 24°, and 360 ÷ 24 = 15 sides.
3 | A, B and C are on a circle with centre O. Angle AOB = 130°. C is on the major arc. Find angle ACB, then find angle OAB, giving reasons. | ACB = 65° (angle at the centre is twice the angle at the circumference); OAB = 25° (triangle OAB is isosceles) | ACB = 65° with the circle theorem stated ; Triangle OAB is isosceles because OA and OB are radii ; OAB = 25° | Compare the angle at O with the angle at C. ; Look for two radii. | = 130/2 ~ 65 & (180-130)/2 ~ 25
spec: G10
why: The angle at the centre is twice the angle at the circumference, giving 65°. OA = OB are radii, so OAB is isosceles and each base angle is (180 − 130) ÷ 2 = 25°.
2 | State the two conditions that describe the locus of points equidistant from two points P and Q, and how to construct it. | The perpendicular bisector of PQ: draw equal arcs from P and Q and join the intersections | Perpendicular bisector of PQ ; Equal-radius arcs from P and Q, joined where they cross | Points the same distance from both lie on one straight line.
spec: G2
why: Every point on the perpendicular bisector is the same distance from P and Q. Keep the compasses the same width, over half of PQ, for both arcs.
3 | Prove that the angles in a triangle add to 180°. | Draw a line through one vertex parallel to the opposite side; alternate angles equal the other two interior angles; angles on a straight line add to 180° | A line through a vertex parallel to the opposite side ; Alternate angles are equal ; Angles on a straight line add to 180° | Add one parallel line. ; Look for alternate angles.
spec: G6
why: A parallel line makes two alternate angles equal to the other two angles of the triangle, and the three sit on a straight line, so they total 180°. Measuring one triangle is not a proof.
fig: triangle | 12 m | 5 m | ladder
3 | A ladder reaches 5 m up a wall with its foot 12 m away. Find its length. | 13 m | 12² + 5² ; 169 ; 13 m | Pythagoras. | = sqrt(144+25) ~ 13
spec: G20
why: The ladder is the hypotenuse: √(12² + 5²) = 13 m.
2 | Explain what perpendicular and parallel mean. | Perpendicular lines meet at 90°; parallel lines never meet. | perpendicular: at right angles ; parallel: always the same distance apart | Two line words.
spec: G1
why: These terms describe how lines relate, and diagrams mark them with a square corner and matching arrows.
2 | Name a quadrilateral whose diagonals bisect each other at right angles but whose angles are not all 90°. | Rhombus | rhombus ; diagonals bisect at right angles with equal sides | A tilted square.
spec: G4
why: A square also has these diagonals but right angles; a rhombus keeps equal sides with angles in two pairs.
2 | Two triangles have sides 5 cm and 7 cm with a 40° angle between them. State whether they are congruent and why. | Yes, SAS. | congruent ; side, angle, side | Is the angle between them?
spec: G5
why: Two sides and the included angle fix a triangle completely.
3 | Triangle A has vertices (1,1), (3,1), (1,2). Enlarge it by scale factor 3 about the origin and state the new vertices. | (3,3), (9,3), (3,6) | (3,3) ; (9,3) ; (3,6) | Multiply each coordinate. | = 3*3 ~ 9
spec: G7
why: From centre (0,0) every point moves three times as far away. Lengths triple and angles stay the same.
3 | A point (2, 5) is reflected in the x-axis and then translated by (3, 1). Find the image. | (5, −4) | reflection gives (2, −5) ; x = 5 ; y = −4 | One step at a time. | = 2+3 ~ 5 & -5+1 ~ -4
spec: G8
why: Reflection in the x-axis changes the sign of y; the vector then adds 3 across and 1 up.
2 | Name the line from the centre to the edge and the region cut off by a chord. | Radius; segment. | radius ; segment | Slice versus cap.
spec: G9
why: A sector is bounded by two radii and an arc; a segment by a chord and an arc.
3 | Show that the points (0,0), (6,0) and (3,4) form an isosceles triangle. | Two sides are 5. | length from (0,0) to (3,4) is 5 ; length from (6,0) to (3,4) is 5 ; two equal sides so isosceles | Pythagoras on the grid. | = sqrt(9+16) ~ 5
spec: G11
why: Both slanting sides have legs of 3 and 4, so both are 5 while the base is 6.
2 | State the number of faces and edges of a triangular prism. | 5 faces, 9 edges | 5 faces ; 9 edges | Two ends and three sides.
spec: G12
why: Two triangles and three rectangles; three edges on each end and three joining them.
2 | A cylinder stands upright. Describe its plan view and front elevation. | Plan: circle; front: rectangle. | plan is a circle ; front elevation is a rectangle | Look from above, then from the front.
spec: G13
why: A plan looks straight down and an elevation straight across.
## 3.4.2 Mensuration and calculation
3 | A right-angled triangle has shorter sides 7 cm and 11 cm. Work out the hypotenuse to 3 significant figures. | 13.0 cm | 7² + 11² = 170 ; √170 ; 13.0 cm | Use Pythagoras. | = sqrt(170) ~ 13.04
spec: G20
why: √(49 + 121) = √170 = 13.04, which is 13.0 to 3 significant figures. Keep the zero.
3 | In a right-angled triangle, the hypotenuse is 12 m and one angle is 35°. Work out the side opposite that angle to 3 significant figures. | 6.88 m | sin 35° = x / 12 ; x = 12 sin 35° ; 6.88 m | Choose the ratio linking opposite and hypotenuse. | = 12*sin(35*PI/180) ~ 6.883
spec: G20
why: The wanted side is opposite and the hypotenuse is known, so use sine: 12 × sin 35° = 6.88.
3 | In triangle ABC, AB = 8 cm, AC = 5 cm and angle A = 60°. Work out BC. | 7 cm | BC² = 8² + 5² − 2 × 8 × 5 × cos 60° ; BC² = 49 ; 7 cm | Two sides and the angle between them: cosine rule. | = sqrt(64+25-2*8*5*cos(PI/3)) ~ 7
spec: G22
why: Two sides and the angle between them call for the cosine rule: 64 + 25 − 2 × 8 × 5 × 0.5 = 49.
3 | A cylinder has radius 4 cm and height 10 cm. Work out its total surface area to 3 significant figures. | 352 cm² | Two circles: 32π ; Curved surface: 80π ; 112π = 352 cm² | Do not forget both ends. ; The curved surface unrolls to a rectangle. | = 2*PI*16+2*PI*4*10 ~ 351.86
spec: G17
why: Total surface area is two circles plus the curved side: 2π × 16 + 2π × 4 × 10 = 112π = 352.
4 | A sector has radius 9 cm and angle 80°. Work out its perimeter to 3 significant figures. | 30.6 cm | Arc = 80/360 × 2π × 9 ; Arc = 12.57 cm ; Adds two radii ; 30.6 cm | Find the fraction of the circle. ; The perimeter includes the two straight edges. | = 80/360*2*PI*9+18 ~ 30.57
spec: G18
why: Perimeter is the arc plus two radii: (80/360) × 2π × 9 + 18 = 30.6. Forgetting the radii is the usual error.
4 | A solid cone has radius 6 cm and height 8 cm. Work out its total surface area in terms of π. | 96π cm² | Slant height 10 cm ; Curved area 60π ; Base area 36π ; 96π cm² | Find the slant height with Pythagoras. ; Curved area is πrl. | = PI*6*10+PI*36 ~ 96*PI
spec: G17
why: The slant height is √(6² + 8²) = 10. Add the curved area π × 6 × 10 = 60π to the base 36π.
fig: table | Shape, Radius (cm), Height (cm) / Cylinder, 3, 10
3 | Work out the volume of the cylinder to 3 significant figures. | 283 cm³ | π × 3² × 10 ; 90π ; 283 cm³ | Area of circle times height. | = PI*9*10 ~ 283
spec: G16
why: π × 3² × 10 = 90π = 282.7, which is 283 cm³.
2 | Give a sensible metric unit for the mass of a car and the capacity of a teaspoon. | kg or tonnes; ml. | kilograms or tonnes ; millilitres | Size it up.
spec: G14
why: Choosing units of a sensible size keeps numbers manageable.
2 | The bearing of B from A is 065°. Find the bearing of A from B. | 245° | add 180 ; 245° | Back bearings differ by 180°. | = 65+180 ~ 245
spec: G15
why: Bearings are clockwise from north with three figures; the return direction is opposite.
3 | Two similar cones have heights 4 cm and 6 cm. The smaller has surface area 80 cm². Find the larger. | 180 cm² | scale factor 1.5 ; area factor 2.25 ; 180 cm² | Square the length factor. | = 80*2.25 ~ 180
spec: G19
why: Areas scale with the square of lengths and volumes with the cube.
2 | Without a calculator, state sin 30° and tan 45°. | 1/2 and 1 | 1/2 ; 1 | Half an equilateral triangle and a square.
spec: G21
why: Halving an equilateral triangle gives sin 30° = 1/2; a right isosceles triangle gives tan 45° = 1.
2 | Find the area of a triangle with sides 8 cm and 9 cm and an angle of 30° between them. | 18 cm² | ½ × 8 × 9 × sin 30° ; 18 cm² | ½ab sin C. | = 0.5*8*9*0.5 ~ 18
spec: G23
why: b sin C gives the height, so this is half base times height.
## 3.4.3 Vectors
2 | a = (3, −2) and b = (−1, 5) as column vectors. Work out 2a − b. | (7, −9) | 2a = (6, −4) ; (7, −9) | Double a first. ; Subtract each component. | = 2*3-(-1) ~ 7 & 2*-2-5 ~ -9
spec: G25
why: Double a to get (6, −4), then subtract (−1, 5): 6 − (−1) = 7 and −4 − 5 = −9.
3 | OAB is a triangle with OA = a and OB = b. M is the midpoint of AB. Express OM in terms of a and b. | OM = (a + b)/2 | AB = b − a ; OM = a + (b − a)/2 ; (a + b)/2 | Travel O to A, then half of A to B.
spec: G25
why: Go from O to A, then half way along AB, which is b − a. That gives a + ½(b − a) = (a + b)/2.
2 | Explain why the vectors 4p − 6q and 6p − 9q are parallel. | 6p − 9q = 1.5(4p − 6q), so one is a scalar multiple of the other | Shows 6p − 9q = 1.5 × (4p − 6q) ; A scalar multiple means the vectors are parallel | Look for one number that turns one into the other. | = 4*1.5 ~ 6 & -6*1.5 ~ -9
spec: G25
why: Parallel vectors are multiples of one another. Factorised they are 2(2p − 3q) and 3(2p − 3q).
3 | P, Q and R have position vectors (1, 2), (4, 8) and (6, 12). Show that they lie on a straight line. | PQ = (3, 6) and QR = (2, 4) = 2/3 PQ, and they share Q | PQ = (3, 6) and QR = (2, 4) ; One is a multiple of the other ; They share the point Q, so collinear | Find the vectors between the points. ; Parallel plus a shared point means one line.
spec: G25
why: PQ and QR are parallel because one is a multiple of the other, and they share point Q, so the three lie on one line. Both facts are needed.
2 | Work out the length of the vector (−5, 12). | 13 | √(25 + 144) ; 13 | Use Pythagoras on the components. | = sqrt(25+144) ~ 13
spec: G25
why: Length is √((−5)² + 12²) = 13. Squaring removes the negative sign.
fig: table | Vector, x, y / a, 3, 1 / b, -1, 4
3 | Work out 2a + b as a column vector and give its x and y values. | (5, 6) | 2a = (6, 2) ; x = 5 ; y = 6 | Double a first. | = 2*3-1 ~ 5 & 2*1+4 ~ 6
spec: G25
why: Double a gives (6, 2); adding b (−1, 4) gives (5, 6).
2 | Translate the point (4, −1) by the column vector with x = −6 and y = 3. State the new x and y. | (−2, 2) | x = −2 ; y = 2 | Add the top number to x. | = 4-6 ~ -2 & -1+3 ~ 2
spec: G24
why: The top number of a translation vector moves the point across and the bottom number moves it up, so add them to the coordinates.
## 3.5 Probability
3 | A bag has 5 red and 3 blue counters. Two are taken without replacement. Work out the probability that both are red. | 5/14 | 5/8 × 4/7 ; 20/56 ; 5/14 | The second draw has one fewer counter. ; Multiply along the branch. | = 5/8*4/7 ~ 5/14
spec: P8
why: Without replacement the second chance changes: 5/8 × 4/7 = 20/56 = 5/14.
3 | A bag has 5 red and 3 blue counters. Two are taken without replacement. Work out the probability of one of each colour. | 15/28 | 5/8 × 3/7 ; 3/8 × 5/7 ; 30/56 = 15/28 | There are two orders that work. ; Add them. | = 5/8*3/7+3/8*5/7 ~ 15/28
spec: P8
why: There are two orders: red then blue (5/8 × 3/7) and blue then red (3/8 × 5/7). Add them: 30/56 = 15/28.
2 | The probability that a biased coin shows heads is 0.64. Estimate the number of heads in 250 flips. | 160 | 0.64 × 250 ; 160 | Expected number is probability × trials. | = 0.64*250 ~ 160
spec: P2
why: Expected number is probability × trials: 0.64 × 250 = 160. It is an estimate, not a promise.
3 | In a group of 40, 22 study French, 17 study Spanish and 6 study both. One student is picked at random. Find the probability they study neither. | 7/40 | 16 French only and 11 Spanish only ; 7 study neither ; 7/40 | Draw a Venn diagram. ; Fill the overlap first. | = 40-(16+6+11) ~ 7
spec: P6
why: French or Spanish is 22 + 17 − 6 = 33, so 7 study neither. Subtracting the 6 stops them being counted twice.
2 | A fair dice is rolled twice. Work out the probability of at least one six. | 11/36 | 1 − (5/6)² ; 11/36 | Find the probability of no sixes first. | = 1-25/36 ~ 11/36
spec: P8
why: It is quicker to find no sixes: (5/6)² = 25/36, then subtract from 1.
fig: table | Colour, Red, Blue, Green, Yellow / Probability, 0.35, 0.2, ?, 0.15
2 | Work out the probability of green. | 0.3 | probabilities sum to 1 ; 0.3 | Subtract from 1. | = 1-0.35-0.2-0.15 ~ 0.3
spec: P4
why: Probabilities of all outcomes add to 1: 1 − 0.35 − 0.2 − 0.15 = 0.3.
fig: tree | Late, On time | Late, On time | 0.2, 0.8 | 0.2, 0.8, 0.2, 0.8
2 | A bus is late with probability 0.2 each day. Find the probability it is late on both days. | 0.04 | 0.2 × 0.2 ; 0.04 | Multiply along branches. | = 0.2*0.2 ~ 0.04
spec: P1
why: For independent days the probabilities along a path multiply.
2 | A spinner landed on red 18 times in 60 spins. State the relative frequency and compare it with a fair 4-colour spinner. | 0.3; a bit above 0.25. | 0.3 ; higher than 0.25, so maybe biased but more trials needed | Frequency over trials. | = 18/60 ~ 0.3
spec: P3
why: Relative frequency estimates probability; small samples vary, so one result does not prove bias.
2 | Explain why 1000 spins give a better estimate than 10. | Relative frequency approaches the true probability with more trials. | more trials reduce the effect of chance ; relative frequency gets closer to the theoretical value | Law of large numbers.
spec: P5
why: Random swings average out as the sample grows.
3 | Two fair dice are rolled. Find the probability the total is 7. | 1/6 | 36 equally likely outcomes ; 6 give 7 ; 1/6 | List the pairs. | = 6/36 ~ 0.1667
spec: P7
why: The pairs (1,6) to (6,1) make six of the thirty-six outcomes.
fig: venn | Art | Music | 14 | 6 | 10 | 20
3 | Given that a pupil studies music, find the probability they also study art. | 3/8 | music total 16 ; both 6 ; 6/16 = 3/8 | Only look at the music circle. | = 6/16 ~ 0.375
spec: P9
why: The condition shrinks the group to the 16 music pupils, of whom 6 also take art.
## 3.6 Statistics
3 | The mean of five numbers is 12. Four of them are 9, 11, 14 and 16. Work out the fifth. | 10 | Total 60 ; 60 − 50 ; 10 | Mean × count gives the total. | = 5*12-(9+11+14+16) ~ 10
spec: S4
why: A mean of 12 over five numbers needs a total of 60. The four given add to 50, so the fifth is 10.
3 | A table shows times t in minutes: 0 < t ≤ 10 has frequency 4, 10 < t ≤ 20 has 10, 20 < t ≤ 30 has 6. Estimate the mean time. | 16 minutes | Midpoints 5, 15, 25 ; (20 + 150 + 150) ÷ 20 ; 16 minutes | Use the midpoint of each class. ; Divide by the total frequency. | = (4*5+10*15+6*25)/20 ~ 16
spec: S4
why: Use class midpoints 5, 15 and 25: (20 + 150 + 150) ÷ 20 = 16. It is an estimate because exact values are unknown.
2 | On a histogram, the class 20 < h ≤ 35 has frequency 45. Work out the height of its bar. | 3 | Frequency density = 45 ÷ 15 ; 3 | The area of a bar is the frequency. | = 45/15 ~ 3
spec: S3
why: On a histogram height is frequency density: 45 ÷ a class width of 15 = 3.
2 | Two classes sat a test. Class A: median 54, IQR 21. Class B: median 61, IQR 12. Compare the distributions. | B scored higher on average (median 61 against 54) and more consistently (IQR 12 against 21) | B's median is higher, so B did better on average ; B's IQR is smaller, so B's marks are more consistent | Compare an average, in context. ; Then compare a spread, in context.
spec: S4
why: Compare one average and one spread, each in context. A higher median means higher scores; a smaller interquartile range means more consistent ones.
2 | Explain why asking only people leaving a gym how often they exercise gives a biased sample. | They are more likely to exercise often than the population as a whole, so the sample is not representative | Gym users exercise more than average ; The sample does not represent the whole population | Who is left out? |
spec: S1
why: A sample should represent the whole population. People at a gym are there because they exercise, so the result will be too high.
fig: bar | Books read | Jan=4, Feb=7, Mar=5, Apr=8
3 | Work out the mean and the range of books read per month. | mean 6, range 4 | total 24 ; mean 6 ; range 4 | Read each bar. | = (4+7+5+8)/4 ~ 6 & 8-4 ~ 4
spec: S4
why: Total 24 over 4 months is 6. The range is the largest minus the smallest, 8 − 4 = 4.
fig: line | Month | Sales | Shop: 1,20 2,24 3,23 4,30 5,34
2 | Describe the trend of this time series and give one caution about predicting month 12. | Rising; extrapolating is unreliable. | general upward trend ; prediction far beyond the data is unreliable | Trend, then limits.
spec: S2
why: A time series shows change over time. Patterns may not continue outside the period measured.
2 | Data: 3, 4, 4, 5, 24. State which average best describes it and why. | Median 4, as 24 is an outlier. | median ; not distorted by the extreme value 24 | What does the 24 do to the mean?
spec: S5
why: The mean is 8, higher than four of the five values, so the median is more typical.
fig: line | Revision (hours) | Score | Pupils: 1,35 2,42 3,50 4,55 5,66
3 | Describe the correlation, estimate the score for 3.5 hours and say why correlation is not cause. | Positive; about 53; other factors may explain it. | positive correlation ; about 52 to 54 ; other factors such as prior knowledge could cause both | Read between the points.
spec: S6
why: Interpolating inside the data is reasonably safe, but a link between two variables does not show that one produces the other.
`;
