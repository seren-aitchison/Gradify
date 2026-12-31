// AQA A-level Mathematics 7357: original questions by Gradify (format: parse.js). Not from AQA's papers.
export default `
## A Proof
3 | Prove that the sum of the squares of any two consecutive odd numbers is even but not a multiple of 4. | (2n−1)² + (2n+1)² = 8n² + 2 = 2(4n² + 1), and 4n² + 1 is odd | Writes the numbers as 2n − 1 and 2n + 1 ; Simplifies to 8n² + 2 ; 2(4n² + 1) with 4n² + 1 odd, so even but not divisible by 4 | Represent odd numbers algebraically. ; Factor out 2 and inspect what remains. | = 49+81 ~ 8*16+2
why: Odd numbers must be written generally as 2n − 1 and 2n + 1. The sum is even, and since 4n² + 1 is odd it cannot supply the second factor of 2.
4 | Prove by contradiction that √2 is irrational. | Assume √2 = a/b in lowest terms; a² = 2b² so a is even, a = 2k; then b² = 2k² so b is even, contradicting lowest terms | Assumes √2 = a/b with a and b having no common factor ; a² = 2b², so a is even ; a = 2k gives b² = 2k², so b is even ; Contradiction, so √2 is irrational | Start by assuming the opposite. ; What does an even square tell you?
why: Contradiction works by assuming the opposite. Both a and b turning out even breaks the "lowest terms" assumption.
2 | Disprove the statement: n² + n + 11 is prime for every positive integer n. | n = 10 gives 121 = 11², which is not prime | picks a value such as n = 10 or n = 11 ; shows the result factorises: 10² + 10 + 11 = 121 = 11 × 11 | One counter-example is enough. ; Think about making every term divisible by 11. | = 100+10+11 ~ 121
why: One counter-example is enough to disprove a "for every" claim. Choosing n so that a common factor appears is the quickest route.
3 | Prove that n³ − n is divisible by 6 for every integer n. | n³ − n = (n−1)n(n+1), three consecutive integers, which include a multiple of 2 and of 3 | Factorises as (n − 1)n(n + 1) ; At least one is even ; Exactly one is a multiple of 3, so the product is divisible by 6 | Factorise fully. ; What do three consecutive integers contain?
why: Factorising shows three consecutive integers, so at least one is even and exactly one is a multiple of 3.
3 | Prove by exhaustion that no square number ends in the digit 7. | The last digit of n² depends only on the last digit of n: 0,1,4,9,6,5,6,9,4,1 never include 7 | The last digit of n² depends only on that of n ; Lists all ten cases ; Concludes 7 never appears | There are only ten possible last digits.
why: Exhaustion checks every case. Only the last digit matters, so ten cases cover all integers.
fig: table | n, 1, 2, 3, 4 / n² + n, 2, 6, 12, 20
3 | Prove that n² + n is always even for positive integers n. | n² + n = n(n+1), a product of consecutive integers, one of which is even. | factorise as n(n + 1) ; consecutive integers include an even one ; so the product is even | The table is evidence, not proof.
why: Splitting into consecutive integers proves it for all n, where testing examples would not.
## B Algebra and functions
3 | Find the set of values of k for which x² + kx + 9 = 0 has no real roots. | −6 < k < 6 | Uses b² − 4ac < 0 ; k² < 36 ; −6 < k < 6 | Think about the discriminant.
why: No real roots means the discriminant is negative: k² − 36 < 0, which lies between the roots.
3 | f(x) = 2x³ − 3x² − 11x + 6. Show that (x − 3) is a factor and factorise f(x) fully. | (x − 3)(2x − 1)(x + 2) | f(3) = 0 ; Quadratic factor 2x² + 3x − 2 ; (x − 3)(2x − 1)(x + 2) | Use the factor theorem. ; Divide, then factorise the quadratic. | = 54-27-33+6 ~ 0
why: The factor theorem says f(3) = 0; divide by (x − 3) and factorise the quadratic that remains.
4 | Express (5x + 1) / ((x − 1)(x + 2)) in partial fractions. | 2/(x − 1) + 3/(x + 2) | Writes A/(x − 1) + B/(x + 2) ; 5x + 1 = A(x + 2) + B(x − 1) ; A = 2 ; B = 3 | Multiply through by the denominator. ; Substitute x = 1 and x = −2. | = 6/3 ~ 2 & -9/-3 ~ 3
why: Write A/(x − 1) + B/(x + 2) and substitute x = 1 and x = −2 to remove one unknown each time.
3 | g(x) = 3x − 4 and h(x) = x² + 1. Solve gh(x) = 26. | x = ±3 | gh(x) = 3(x² + 1) − 4 ; 3x² − 1 = 26 ; x = ±3 | gh means apply h first. | = 3*(9+1)-4 ~ 26
why: Apply h first: gh(x) = 3(x² + 1) − 4, then solve the quadratic and keep both roots.
3 | Solve |2x − 5| = x + 1. | x = 6 or x = 4/3 | 2x − 5 = x + 1 gives x = 6 ; 2x − 5 = −(x + 1) ; x = 4/3 | Consider both signs of the expression in the modulus. | = abs(2*6-5) ~ 7 & abs(8/3-5) ~ 7/3
why: Solve both cases, ±, and check each in the original because the right side must not be negative.
3 | f(x) = (2x + 1)/(x − 3), x ≠ 3. Find f⁻¹(x) and state its domain. | f⁻¹(x) = (3x + 1)/(x − 2), x ≠ 2 | y(x − 3) = 2x + 1 ; f⁻¹(x) = (3x + 1)/(x − 2) ; x ≠ 2 | Set y = f(x) and make x the subject. ; The domain of the inverse is the range of f.
why: Swap x and y and rearrange. The domain of the inverse is the range of f, which excludes 2.
fig: triangle | 12 | 5 | 13
3 | The angle θ is between the base and the sloping side. State sin θ, cos θ and tan θ. | 5/13, 12/13, 5/12 | sin θ = 5/13 ; cos θ = 12/13 ; tan θ = 5/12 | Opposite is the height.
why: Use the labelled sides: opposite over hypotenuse, adjacent over hypotenuse, opposite over adjacent.
## C Coordinate geometry
4 | Find the centre and radius of the circle x² + y² − 6x + 4y − 12 = 0. | Centre (3, −2), radius 5 | (x − 3)² ; (y + 2)² ; Centre (3, −2) ; Radius 5 | Complete the square in x and in y. | = sqrt(9+4+12) ~ 5
why: Complete the square in x and y; the constants move to the right to give r².
3 | A curve has parametric equations x = 3 cos t, y = 2 sin t. Find a Cartesian equation. | x²/9 + y²/4 = 1 | cos t = x/3 and sin t = y/2 ; Uses cos²t + sin²t = 1 ; x²/9 + y²/4 = 1 | Use a trigonometric identity to remove t.
why: Use cos²t + sin²t = 1 after making cos t and sin t the subjects.
3 | Find the equation of the perpendicular bisector of the segment joining (1, 2) and (7, 6). | 3x + 2y = 20 | Midpoint (4, 4) ; Gradient −3/2 ; 3x + 2y = 20 | Find the midpoint. ; Take the negative reciprocal of the gradient. | = 3*4+2*4 ~ 20
why: The bisector passes through the midpoint (4, 4) with the negative reciprocal gradient.
3 | Find the length of the tangent from the point (8, 1) to the circle (x − 2)² + (y − 1)² = 11. | 5 | Distance from centre is 6 ; Tangent² = 6² − 11 ; 5 | The tangent meets the radius at a right angle. | = sqrt(36-11) ~ 5
why: A tangent meets a radius at right angles, so use Pythagoras with the distance to the centre.
3 | The line y = 2x + c is a tangent to x² + y² = 20. Find the possible values of c. | c = ±10 | 5x² + 4cx + c² − 20 = 0 ; Sets the discriminant to zero ; c = ±10 | Substitute the line into the circle. ; A tangent gives a repeated root. | = pow(4*10,2)-4*5*(100-20) ~ 0
why: Substitute the line into the circle and set the discriminant of the quadratic to zero for one contact point.
fig: line | x | y | Line: 0,2 2,6 4,10
3 | Find the equation of the perpendicular to this line through (4, 10). | y = −0.5x + 12 | gradient of line is 2 ; perpendicular gradient −1/2 ; y = −x/2 + 12 | Negative reciprocal. | = -0.5*4+12 ~ 10
why: Perpendicular gradients multiply to −1; then use y − y₁ = m(x − x₁).
## D Sequences and series
3 | Find the first three terms of the binomial expansion of (1 + 3x)⁵. | 1 + 15x + 90x² | 1 ; 15x ; 90x² | Use coefficients from row 5 of Pascal's triangle. ; Cube and square the whole of 3x. | = 10*9 ~ 90
why: Use the binomial coefficients 1, 5, 10 with increasing powers of 3x.
4 | Expand (4 + x)^(1/2) up to the term in x², and state the range of validity. | 2 + x/4 − x²/64, valid for |x| < 4 | Writes 2(1 + x/4)^(1/2) ; 2 + x/4 ; − x²/64 ; |x| < 4 | Take out the factor 4 first. | = sqrt(4.1) ~ 2+0.1/4-0.01/64
why: Take out 4 so the bracket is (1 + x/4); validity needs |x/4| < 1.
3 | An arithmetic series has first term 5 and common difference 3. Find the sum of the first 40 terms. | 2540 | Uses Sₙ = n(2a + (n − 1)d)/2 ; 20 × (10 + 117) ; 2540 | a = 5, d = 3, n = 40. | = 40*(2*5+39*3)/2 ~ 2540
why: Use S = n/2 (2a + (n − 1)d) with n = 40. Put a = 5 and d = 3 into it.
3 | A geometric series has first term 12 and sum to infinity 30. Find the common ratio and the third term. | r = 0.6, third term 4.32 | 12/(1 − r) = 30 ; r = 0.6 ; 4.32 | Use the sum to infinity formula. | = 12/(1-0.6) ~ 30 & 12*0.36 ~ 4.32
why: Sum to infinity a ÷ (1 − r) gives r, then the third term is ar².
2 | Evaluate the sum of (2r + 1) for r = 1 to 20. | 440 | Arithmetic series from 3 to 41 ; 440 | Write out the first and last terms. | = 20*(3+41)/2 ~ 440
why: Split into 2Σr + Σ1, or see it as an arithmetic series from 3 to 41.
3 | A sequence is defined by uₙ₊₁ = 1/(1 − uₙ), u₁ = 2. Find u₄ and the period. | u₂ = −1, u₃ = 1/2, u₄ = 2, period 3 | u₂ = −1 and u₃ = 1/2 ; u₄ = 2 ; Period 3 | Work out terms until one repeats. | = 1/(1-2) ~ -1 & 1/(1-0.5) ~ 2
why: Work each term from the last until the first value returns.
fig: table | n, 1, 2, 3 / uₙ, 3, 6, 12
3 | For this geometric sequence find the sum of the first 8 terms. | 765 | r = 2 and a = 3 ; 3(2⁸ − 1) ; 765 | Use the sum formula. | = 3*(pow(2,8)-1) ~ 765
why: Read the first term and ratio, then use a(rⁿ − 1) ÷ (r − 1).
## E Trigonometry
3 | Solve 2 sin²x + cos x − 1 = 0 for 0° ≤ x ≤ 360°. | x = 0°, 120°, 240°, 360° | Uses sin²x = 1 − cos²x to get 2cos²x − cos x − 1 = 0 ; cos x = 1 or −1/2 ; 0°, 120°, 240°, 360° | Make the equation use only cos x. ; Factorise the quadratic. | = 2*pow(sin(2*PI/3),2)+cos(2*PI/3) ~ 1
why: Replace sin²x with 1 − cos²x to get a quadratic in cos x, then list every angle in range.
3 | A sector of radius r and angle θ radians has r = 8 and θ = 1.5. Find its area and arc length. | Area 48, arc 12 | Area = ½r²θ ; 48 ; Arc = rθ = 12 | In radians the formulae are simple. | = 0.5*64*1.5 ~ 48 & 8*1.5 ~ 12
why: In radians, arc = rθ and area = ½r²θ. These simple forms only work when θ is in radians.
4 | Express 3 sin x + 4 cos x in the form R sin(x + α) and state its maximum value. | 5 sin(x + 53.1°), maximum 5 | R = 5 ; tan α = 4/3 ; α = 53.1° ; Maximum 5 | Expand R sin(x + α) and compare coefficients. | = atan(4/3)*180/PI ~ 53.13
why: Expand R sin(x + α), match coefficients: R = √(9 + 16) and tan α = 4/3.
3 | Prove that (1 − cos 2θ)/sin 2θ ≡ tan θ. | (2 sin²θ)/(2 sin θ cos θ) = tan θ | cos 2θ = 1 − 2 sin²θ ; sin 2θ = 2 sin θ cos θ ; Cancels to tan θ | Use double angle formulae. ; Choose the form of cos 2θ that removes the 1.
why: Use 1 − cos 2θ = 2 sin²θ and sin 2θ = 2 sin θ cos θ, then cancel.
2 | Use small angle approximations to approximate (sin 3x)/(x cos x) when x is small. | 3 | sin 3x ≈ 3x and cos x ≈ 1 ; 3 | Replace sin with its angle. | = sin(0.003)/(0.001*cos(0.001)) ~ 3
why: For small x, sin 3x ≈ 3x and cos x ≈ 1, so the x cancels.
fig: line | x | y | Curve: 0,0 1,1 2,4 3,9
3 | Use the trapezium rule with the three strips shown to estimate the area under y = x² from 0 to 3. | 9.5 | strip width 1 ; half of (0 + 9 + 2 × (1 + 4)) ; 9.5 | Ends once, middles twice. | = 0.5*(0+9+2*(1+4)) ~ 9.5
why: Add end values, twice the middle ones and multiply by half the strip width. It overestimates because the curve is convex.
## F Exponentials and logarithms
3 | Solve 3^(2x − 1) = 20, giving x to 3 significant figures. | x = 1.86 | (2x − 1) log 3 = log 20 ; 2x − 1 = 2.727 ; x = 1.86 | Take logs of both sides. | = (log(20)/log(3)+1)/2 ~ 1.8634
why: Take logs of both sides so the power comes down, then solve for x.
3 | Solve log₂(x) + log₂(x − 2) = 3. | x = 4 | log₂(x(x − 2)) = 3 ; x² − 2x − 8 = 0 ; x = 4 only (x = −2 rejected) | Combine the logs. ; Check the solutions are in the domain. | = log2(4)+log2(2) ~ 3
why: Combine logs to x(x − 2) = 8, and reject the negative root since logs need positive inputs.
3 | A population is modelled by P = 500e^(0.12t), t in years. Find when it reaches 2000. | t = 11.6 years | e^(0.12t) = 4 ; 0.12t = ln 4 ; 11.6 years | Divide by 500 first. | = log(4)/0.12 ~ 11.55
why: Divide by 500 first, then take natural logs to free t.
3 | y = abˣ. A graph of log₁₀y against x is a straight line with gradient 0.30 and intercept 0.70. Find a and b to 2 significant figures. | a = 5.0, b = 2.0 | log y = log a + x log b ; a = 10^0.70 = 5.0 ; b = 10^0.30 = 2.0 | Take logs of the model and compare with y = mx + c. | = pow(10,0.7) ~ 5.01 & pow(10,0.3) ~ 1.995
why: log y = log a + x log b, so intercept gives a and gradient gives b.
2 | Find the gradient of y = e^(3x) at x = 0. | 3 | dy/dx = 3e^(3x) ; 3 | The derivative of e^(kx) is ke^(kx).
why: Differentiating e^(kx) multiplies by k, and e⁰ = 1.
fig: line | t (hours) | N | Bacteria: 0,100 1,200 2,400 3,800
3 | The data fit N = Abᵗ. Find A and b and the value of N at t = 5. | A = 100, b = 2, N = 3200 | A = 100 ; b = 2 ; N = 3200 | A is the value at t = 0. | = 100*pow(2,5) ~ 3200
why: Read the values from the table to find the ratio between successive terms, then substitute t = 5.
## G Differentiation
3 | Differentiate y = x² sin 3x. | 2x sin 3x + 3x² cos 3x | Uses the product rule ; 2x sin 3x ; 3x² cos 3x | u = x², v = sin 3x.
why: It is a product, so use u′v + uv′, with the chain rule on sin 3x.
4 | Find the stationary points of y = x³ − 3x² − 9x + 5 and state the nature of each. | (−1, 10) maximum, (3, −22) minimum | dy/dx = 3x² − 6x − 9 = 0 ; x = −1 and x = 3 ; (−1, 10) and (3, −22) ; Maximum then minimum, by the second derivative | Set the derivative to zero. ; Use 6x − 6 to classify. | = -1-3+9+5 ~ 10 & 27-27-27+5 ~ -22
why: Set the derivative to zero and use the second derivative: negative is a maximum, positive a minimum.
4 | Differentiate f(x) = x² from first principles. | lim (2xh + h²)/h = lim (2x + h) = 2x | (f(x + h) − f(x))/h ; (2xh + h²)/h ; 2x + h ; Takes the limit h → 0 to get 2x | Write the gradient of a chord. ; Simplify before letting h tend to 0.
why: Form ((x + h)² − x²) ÷ h, simplify and let h tend to zero.
4 | A curve is given by x² + xy + y² = 7. Find dy/dx at (1, 2). | −4/5 | Differentiates implicitly, including x dy/dx + y ; 2x + y + (x + 2y) dy/dx = 0 ; Substitutes (1, 2) ; −4/5 | Differentiate every term with respect to x. ; y terms bring dy/dx. | = -(2*1+2)/(1+2*2) ~ -0.8
why: Differentiate every term with respect to x, using the product rule on xy, then substitute the point.
3 | A sphere's radius increases at 0.5 cm/s. Find the rate of increase of its volume when r = 6 cm. | 72π ≈ 226 cm³/s | dV/dr = 4πr² ; dV/dt = 4πr² × 0.5 ; 72π cm³/s | Use the chain rule. | = 4*PI*36*0.5 ~ 226.19
why: Use the chain rule: dV/dt = 4πr² × dr/dt.
3 | Differentiate y = ln(x² + 1)/x. | (2x²/(x² + 1) − ln(x² + 1))/x² | Quotient rule ; Derivative of ln(x² + 1) is 2x/(x² + 1) ; Correct final expression | Chain rule for the log, then quotient rule.
why: Quotient rule with u = ln(x² + 1), whose derivative needs the chain rule.
fig: table | x, 1, 2, 3 / y = x³ − 3x, -2, 2, 18
3 | Find the x-coordinates of the stationary points of y = x³ − 3x and classify x = 1. | x = ±1; minimum at x = 1 | dy/dx = 3x² − 3 ; x = ±1 ; second derivative 6 at x = 1 so minimum | Set the gradient to zero.
why: Set 3x² − 3 = 0 and check the sign of 6x at each root.
## H Integration
3 | Find the area under y = 3x² + 2 between x = 1 and x = 3. | 30 | Integrates to x³ + 2x ; Substitutes both limits ; 30 | Integrate, then subtract. | = (27+6)-(1+2) ~ 30
why: Integrate to x³ + 2x and subtract the value at 1 from the value at 3.
4 | Use integration by parts to find ∫ x e^(2x) dx. | (x/2) e^(2x) − (1/4) e^(2x) + c | u = x, dv/dx = e^(2x) ; v = e^(2x)/2 ; (x/2)e^(2x) − ∫ e^(2x)/2 dx ; Final answer with + c | Differentiate x so it disappears.
why: Choose u = x so it differentiates to 1, and integrate e^(2x).
3 | Evaluate ∫ from 0 to 1 of 2x/(x² + 1) dx. | ln 2 | Recognises f′(x)/f(x) ; [ln(x² + 1)] from 0 to 1 ; ln 2 | The top is the derivative of the bottom. | = log(2)-log(1) ~ 0.693
why: The top is the derivative of the bottom, so the integral is ln of the denominator.
4 | Solve dy/dx = xy, given y = 3 when x = 0. | y = 3e^(x²/2) | Separates to ∫ dy/y = ∫ x dx ; ln y = x²/2 + c ; c = ln 3 ; y = 3e^(x²/2) | Get all y on one side.
why: Separate variables: ∫dy/y = ∫x dx, then use the condition to fix the constant.
3 | Find ∫ sin² x dx. | x/2 − (sin 2x)/4 + c | Uses sin²x = (1 − cos 2x)/2 ; Integrates each term ; x/2 − sin 2x/4 + c | Use the double angle identity.
why: Use sin²x = (1 − cos 2x)/2, which can be integrated directly.
fig: line | x | y | y = 2x: 0,0 1,2 2,4 3,6
3 | Find the exact area under the line from x = 1 to x = 3 by integration. | 8 | integral is x² ; 9 − 1 ; 8 | Upper minus lower. | = 9-1 ~ 8
why: Identify the line, integrate between the limits and check with the trapezium's area.
## I Numerical methods
3 | Show that x³ − x − 3 = 0 has a root between 1.6 and 1.7. | f(1.6) = −0.504, f(1.7) = 0.213: sign change, continuous, so a root | f(1.6) = −0.504 ; f(1.7) = 0.213 ; Sign change in a continuous function, so a root lies between | Evaluate at both ends. ; State why that proves it. | = 4.096-4.6 ~ -0.504 & 4.913-4.7 ~ 0.213
why: A sign change of a continuous function means the curve crosses the axis in between.
3 | Use Newton-Raphson once on f(x) = x² − 10 starting at x₀ = 3 to find x₁ to 4 decimal places. | 3.1667 | x₁ = x₀ − f(x₀)/f′(x₀) ; 3 − (−1)/6 ; 3.1667 | f′(x) = 2x. | = 3+1/6 ~ 3.1667
why: x₁ = x₀ − f(x₀)/f′(x₀), so 3 − (−1)/6. Each step follows the tangent down to the axis.
4 | Use the trapezium rule with 4 strips to estimate ∫ from 0 to 2 of √(1 + x³) dx, to 3 significant figures. | 3.28 | h = 0.5 ; Ordinates 1, 1.061, 1.414, 2.092, 3 ; Correct trapezium rule structure ; 3.28 | Find five ordinates. ; Ends once, middle twice. | = 0.25*(1+3+2*(sqrt(1.125)+sqrt(2)+sqrt(4.375))) ~ 3.2833
why: Width is 0.5: half of it times ends plus twice the middle values.
2 | Explain why Newton-Raphson fails if the starting value is at a stationary point of f. | f′(x₀) = 0 so the formula divides by zero: the tangent is horizontal and never meets the x-axis | f′(x₀) = 0, so the expression is undefined ; The tangent is parallel to the x-axis | Picture the tangent there.
why: The method follows the tangent to the axis; a horizontal tangent never reaches it.
2 | The iteration xₙ₊₁ = √(2xₙ + 3) starts at x₀ = 2. Find x₁ and x₂ to 3 decimal places. | x₁ = 2.646, x₂ = 2.880 | x₁ = 2.646 ; x₂ = 2.880 | Substitute, then substitute again. | = sqrt(7) ~ 2.646 & sqrt(2*sqrt(7)+3) ~ 2.880
why: Feed each answer back in, keeping full accuracy until rounding at the end.
fig: table | x, 1, 1.5, 2 / f(x) = x² − 2, -1, 0.25, 2
2 | Explain why the table shows a root between 1 and 1.5. | f changes sign and is continuous. | sign change from negative to positive ; f is continuous on the interval | Look at the signs.
why: Both conditions matter: without continuity a sign change could come from a break.
## J Vectors
3 | a = 2i − j + 2k. Find a unit vector parallel to a. | (2i − j + 2k)/3 | Magnitude √9 = 3 ; Divides each component by 3 ; (2i − j + 2k)/3 | Find the length first. | = sqrt(4+1+4) ~ 3
why: Divide by the magnitude, √(4 + 1 + 4) = 3, to get length one.
3 | A is (1, 2, 3) and B is (3, 6, 7). Find the distance AB. | 6 | AB = (2, 4, 4) ; √(4 + 16 + 16) ; 6 | Subtract position vectors. | = sqrt(36) ~ 6
why: Subtract coordinates and use Pythagoras in three dimensions.
3 | P divides AB in the ratio 1 : 3, where OA = a and OB = b. Find OP. | (3a + b)/4 | AP = (b − a)/4 ; OP = a + (b − a)/4 ; (3a + b)/4 | P is a quarter of the way along.
why: P is a quarter of the way from A: a + ¼(b − a).
3 | Forces (3i + 4j) N and (2i − 16j) N act on a particle. Find the magnitude of the resultant. | 13 N | Resultant 5i − 12j ; √(25 + 144) ; 13 N | Add components. | = sqrt(25+144) ~ 13
why: Add components first, then use Pythagoras on the resultant.
2 | Find the angle the vector i + √3 j makes with i. | 60° | tan θ = √3 ; 60° | Draw the components. | = atan(sqrt(3))*180/PI ~ 60
why: tan θ is the j component over the i component.
fig: table | Point, x, y / A, 1, 2 / B, 7, 10
3 | Find the vector AB and its magnitude. | (6, 8), 10 | AB = (6, 8) ; √(36 + 64) ; 10 | Subtract A from B. | = sqrt(36+64) ~ 10
why: Subtract position vectors, end minus start, then take the length.
## K Statistical sampling
2 | Explain how to take a simple random sample of 30 from 600 employees. | Number them 1 to 600, generate random numbers, ignore repeats, take the first 30 matching employees | Numbers every member of the population ; Uses random numbers, ignoring repeats, until 30 are chosen | Everyone needs an equal chance.
why: Random numbers give every employee the same chance, which removes chooser bias.
3 | A school has 480 boys and 320 girls. A stratified sample of 50 is taken. How many of each should be chosen? | 30 boys and 20 girls | Sampling fraction 50/800 ; 30 boys ; 20 girls | Keep the same proportions. | = 480*50/800 ~ 30 & 320*50/800 ~ 20
why: Sample in proportion: each group's share of 800 times 50.
2 | Give one advantage and one disadvantage of opportunity sampling. | Quick and cheap, but unlikely to be representative | An advantage such as quick or cheap ; A disadvantage such as bias or not representative | Who happens to be there?
why: It takes whoever is available, so some groups can be missed.
2 | Explain the difference between a population and a sample. | The population is every member of the group of interest; a sample is a subset used to draw conclusions about it | Population is the whole group ; Sample is a subset of it | One is all, one is some.
why: A census studies everyone; a sample estimates from a part.
2 | State one problem with systematic sampling when the list has a repeating pattern. | If the interval matches the pattern, the sample picks the same kind of member each time, so it is biased | The interval may coincide with the pattern ; The sample is then not representative | Imagine every 10th item being the same type.
why: A regular pattern can match the interval and bias the result.
fig: table | Year group, 12, 13 / Students, 180, 120
3 | A stratified sample of 50 is taken. How many come from each year, and why stratify? | 30 and 20; to represent each group fairly. | 30 from year 12 ; 20 from year 13 ; sample reflects the proportions | Same fraction from each. | = 50*180/300 ~ 30
why: Take the proportion from each year so the sample mirrors the school.
## L Data presentation and interpretation
3 | For a data set, n = 10, Σx = 120 and Σx² = 1690. Find the mean and standard deviation. | Mean 12, standard deviation 5 | Mean 12 ; Variance = 1690/10 − 12² ; Standard deviation 5 | Variance is the mean of the squares minus the square of the mean. | = sqrt(169-144) ~ 5
why: Mean is Σx/n and variance is Σx²/n minus the mean squared.
3 | Data has Q₁ = 20 and Q₃ = 36. Outliers lie more than 1.5 IQR beyond the quartiles. Decide whether 62 is an outlier. | IQR 16, upper limit 60, so 62 is an outlier | IQR = 16 ; Upper limit 60 ; 62 is an outlier | Build the fence. | = 36+1.5*16 ~ 60
why: The upper fence is Q₃ + 1.5 × IQR = 36 + 24.
2 | Coded data y = (x − 100)/5 has mean 4 and standard deviation 2. Find the mean and standard deviation of x. | Mean 120, standard deviation 10 | Mean 120 ; Standard deviation 10 | Reverse the coding; adding does not change spread. | = 5*4+100 ~ 120 & 5*2 ~ 10
why: Undo the coding: the mean is multiplied and shifted, the deviation only multiplied.
2 | A product moment correlation coefficient between ice cream sales and sunburn cases is 0.9. Explain why this does not show that ice cream causes sunburn. | Correlation is not causation; hot sunny weather is likely to increase both | Correlation does not imply causation ; A third variable such as sunshine affects both | What else changes with both?
why: Both rise in hot weather, so a third variable explains the link.
2 | A regression line is y = 2.4x + 7 for x between 5 and 20. Comment on using it at x = 60. | It is extrapolation, outside the data, so the estimate is unreliable | This is extrapolation ; The relationship may not hold, so it is unreliable | Compare 60 with the data range.
why: The line describes only the range of data collected.
fig: table | Time (min), Frequency / 0 to 10, 8 / 10 to 20, 12 / 20 to 30, 5
3 | Estimate the mean time using midpoints. | 13.8 minutes | midpoints 5, 15, 25 ; total 345 ; 13.8 | Divide by 25. | = (5*8+15*12+25*5)/25 ~ 13.8
why: Multiply each midpoint by its frequency, add and divide by the total frequency.
## M Probability
3 | P(A) = 0.5, P(B) = 0.4 and P(A ∪ B) = 0.7. Show whether A and B are independent. | P(A ∩ B) = 0.2 = 0.5 × 0.4, so independent | P(A ∩ B) = 0.2 ; P(A) × P(B) = 0.2 ; They are equal, so independent | Use the addition rule. | = 0.5+0.4-0.7 ~ 0.2
why: Find P(A ∩ B) from the addition rule, then compare with P(A) × P(B).
3 | P(B) = 0.6 and P(A ∩ B) = 0.15. Find P(A given B) and P(A′ given B). | 0.25 and 0.75 | P(A given B) = P(A ∩ B)/P(B) ; 0.25 ; 0.75 | Restrict to B. | = 0.15/0.6 ~ 0.25
why: Divide the joint probability by P(B); the two conditional values add to 1.
4 | 2% of items are faulty. A test flags 95% of faulty items and 3% of good ones. An item is flagged. Find the probability it is faulty. | 0.393 | 0.02 × 0.95 = 0.019 ; 0.98 × 0.03 = 0.0294 ; 0.019/0.0484 ; 0.393 | Draw a tree. ; Condition on being flagged. | = 0.019/(0.019+0.0294) ~ 0.3926
why: Faulty and flagged is 0.019 and all flagged is 0.0484, so divide.
2 | Events A and B are mutually exclusive with P(A) = 0.3 and P(B) = 0.45. Find P(neither). | 0.25 | P(A ∪ B) = 0.75 ; 0.25 | Mutually exclusive probabilities add. | = 1-0.75 ~ 0.25
why: Exclusive events just add, and neither is the complement.
3 | Three fair coins are tossed. Given at least one head, find the probability of exactly two heads. | 3/7 | P(at least one head) = 7/8 ; P(exactly two) = 3/8 ; 3/7 | List the eight outcomes. | = (3/8)/(7/8) ~ 3/7
why: List the outcomes with at least one head, then count those with two.
fig: venn | A | B | 0.3 | 0.2 | 0.1 | 0.4
3 | Find P(A), P(A or B) and state whether A and B are independent. | 0.5, 0.6; no | P(A) = 0.5 ; P(A or B) = 0.6 ; P(A)P(B) = 0.15 ≠ 0.2 so not independent | P(B) is 0.3. | = 0.5*0.3 ~ 0.15
why: Read each probability from the diagram, then test whether P(A and B) equals P(A) times P(B).
## N Statistical distributions
3 | X ~ B(10, 0.3). Find P(X = 2) to 3 significant figures. | 0.233 | Uses 10C2 ; 45 × 0.3² × 0.7⁸ ; 0.233 | Count the arrangements. | = 45*0.09*pow(0.7,8) ~ 0.2335
why: Use the binomial formula: 45 × 0.3² × 0.7⁸.
3 | X ~ B(20, 0.1). Find P(X ≥ 1). | 0.878 | 1 − P(X = 0) ; 1 − 0.9²⁰ ; 0.878 | Use the complement. | = 1-pow(0.9,20) ~ 0.8784
why: At least one is the complement of none: 1 − 0.9²⁰.
3 | X ~ N(50, 8²). Find P(X > 62) to 3 significant figures. | 0.0668 | z = (62 − 50)/8 = 1.5 ; 1 − Φ(1.5) ; 0.0668 | Standardise. | = (62-50)/8 ~ 1.5
why: Standardise: z = (62 − 50) ÷ 8 = 1.5 and take the upper tail.
2 | State two conditions for a binomial model to be suitable. | A fixed number of independent trials, two outcomes, constant probability of success | a fixed number of trials, with only two outcomes (success or failure) on each ; trials are independent and the probability of success stays the same | Think about n, p and independence.
why: Without these the binomial probabilities do not apply.
3 | X ~ N(μ, 4²) and P(X < 30) = 0.8413. Find μ. | μ = 26 | z = 1.00 ; (30 − μ)/4 = 1 ; μ = 26 | Find the z-value for the probability. | = 30-4 ~ 26
why: A probability of 0.8413 is one standard deviation above the mean.
fig: table | x, 0, 1, 2, 3 / P(X = x), 0.1, 0.3, 0.4, k
3 | Find k and P(X ≥ 2). | 0.2 and 0.6 | probabilities sum to 1 ; k = 0.2 ; P(X ≥ 2) = 0.6 | Total probability. | = 1-0.8 ~ 0.2 & 0.4+0.2 ~ 0.6
why: All probabilities sum to 1, which fixes k; then add those at 2 or more.
## O Statistical hypothesis testing
4 | A coin is tossed 20 times and shows 15 heads. Test at the 5% level whether it is biased towards heads. P(X ≥ 15) = 0.0207 for X ~ B(20, 0.5). | H₀: p = 0.5, H₁: p > 0.5; 0.0207 < 0.05, reject H₀; there is evidence of bias towards heads | H₀: p = 0.5 and H₁: p > 0.5 ; Compares 0.0207 with 0.05 ; Rejects H₀ ; Conclusion in context, not stated as certain | State both hypotheses about p. ; Compare the tail probability with the level.
why: The probability is below 0.05, so there is evidence against a fair coin at this level.
2 | Explain what the significance level of a test means. | The probability of rejecting the null hypothesis when it is in fact true | Probability of rejecting H₀ ; Given that H₀ is true | It is the risk of one kind of error.
why: It is the risk you accept of a false alarm.
3 | The mean of a N(μ, 6²) variable is tested with H₀: μ = 40 against H₁: μ ≠ 40. A sample of 36 has mean 42.5. Find the test statistic and conclude at 5%. | z = 2.5 > 1.96, reject H₀ | Standard error 1 ; z = 2.5 ; 2.5 > 1.96 so reject H₀: evidence the mean has changed | Divide σ by √n. ; Two tails, so compare with 1.96. | = (42.5-40)/(6/sqrt(36)) ~ 2.5
why: Divide the difference by σ/√n = 1, and compare 2.5 with 1.96 for two tails.
2 | A test of correlation has H₀: ρ = 0, H₁: ρ > 0, r = 0.42 and critical value 0.3783. State the conclusion. | r exceeds the critical value, so reject H₀: evidence of positive correlation in the population | 0.42 > 0.3783 so reject H₀ ; Evidence of positive correlation | Compare r with the critical value.
why: Compare with the critical value and word the conclusion in context.
2 | Explain why a one-tailed test is chosen over a two-tailed test. | When the question asks about a change in one particular direction, decided before looking at the data | A specific direction of change is being tested ; Decided before seeing the data | Look at the wording of the claim.
why: Choosing the direction after seeing data would halve the real significance.
fig: table | x, 8, 9, 10 / P(X ≥ x), 0.1256, 0.0480, 0.0139
3 | For H₁: p > p₀ at the 5% level, the observed value is 9. State the critical value and conclusion. | 9; reject H₀. | 0.048 < 0.05 so critical region starts at 9 ; observed 9 lies in it ; reject H₀: evidence p has increased | First tail below 0.05.
why: Find the smallest value whose tail probability is at most 5% and compare.
## Q Kinematics
3 | A particle has velocity v = 3t² − 12t m/s. Find its acceleration when it next comes to rest after t = 0. | 12 m/s² | v = 0 at t = 4 ; a = 6t − 12 ; 12 m/s² | Solve v = 0, then differentiate. | = 6*4-12 ~ 12
why: Solve v = 0 for t = 4, then differentiate v for acceleration.
3 | A ball is thrown vertically up at 14 m/s. Take g = 9.8 m/s². Find the greatest height. | 10 m | v² = u² + 2as with v = 0 ; 0 = 196 − 19.6s ; 10 m | At the top the velocity is zero. | = 196/19.6 ~ 10
why: At the top v = 0, so use v² = u² − 2gs. Deceleration is g because gravity acts downwards.
4 | A projectile is launched at 20 m/s at 30° above level ground. Take g = 9.8. Find the time of flight and range to 3 significant figures. | 2.04 s and 35.3 m | Vertical velocity 10 m/s ; Time 2.04 s ; Horizontal velocity 17.3 m/s ; Range 35.3 m | Treat the two directions separately. | = 2*10/9.8 ~ 2.041 & 20*cos(PI/6)*2*10/9.8 ~ 35.35
why: Vertical motion gives time, 2u sin θ ÷ g, and horizontal speed times time gives range.
3 | r = (t²)i + (4t − t³)j metres. Find the speed at t = 2. | 8.94 m/s | v = 2ti + (4 − 3t²)j ; v = 4i − 8j ; √80 = 8.94 m/s | Differentiate each component. | = sqrt(80) ~ 8.944
why: Differentiate each component, then use Pythagoras.
3 | A car decelerates uniformly from 30 m/s to rest in 75 m. Find the deceleration and time taken. | 6 m/s² and 5 s | 0 = 900 − 150a ; 6 m/s² ; 5 s | Use v² = u² + 2as. | = 900/150 ~ 6 & 30/6 ~ 5
why: Use v² = u² + 2as for a, then v = u + at.
fig: line | t (s) | v (m/s) | Particle: 0,4 5,19 8,19
3 | Find the acceleration in the first 5 s and the distance travelled in 8 s. | 3 m/s², 114.5 m | gradient 3 m/s² ; trapezium 57.5 m plus rectangle 57 m ; 114.5 m | Area under the graph. | = (19-4)/5 ~ 3 & 0.5*(4+19)*5+19*3 ~ 114.5
why: Gradient of a velocity-time graph is acceleration and area is distance.
## R Forces and Newton's laws
3 | A 5 kg block on a smooth horizontal table is pulled by a 20 N force at 60° to the horizontal. Find its acceleration. | 2 m/s² | Horizontal component 10 N ; F = ma ; 2 m/s² | Resolve the force. | = 20*cos(PI/3)/5 ~ 2
why: Only the horizontal part, 20 cos 60°, accelerates the block.
4 | Particles of 3 kg and 5 kg hang over a smooth pulley on a light inextensible string. Take g = 9.8. Find the acceleration and tension. | 2.45 m/s² and 36.75 N | 5g − T = 5a ; T − 3g = 3a ; a = 2.45 m/s² ; T = 36.75 N | Write an equation for each particle. ; Add them to remove T. | = (5-3)*9.8/8 ~ 2.45 & 3*(9.8+2.45) ~ 36.75
why: Write F = ma for each particle and add to remove the tension.
4 | A block of mass 4 kg is on a rough plane inclined at 30°, on the point of sliding. Take g = 9.8. Find the coefficient of friction. | μ = tan 30° = 0.577 | R = 4g cos 30° ; F = 4g sin 30° ; F = μR ; 0.577 | Resolve along and perpendicular to the plane. | = tan(PI/6) ~ 0.5774
why: At limiting equilibrium friction equals mg sin θ and reaction mg cos θ.
3 | A 70 kg person stands in a lift accelerating upwards at 1.2 m/s². Take g = 9.8. Find the force from the floor. | 770 N | R − 70g = 70a ; R = 70(9.8 + 1.2) ; 770 N | Upward resultant equals ma. | = 70*11 ~ 770
why: Resultant R − mg = ma, so R = m(g + a). The floor pushes harder than the weight to speed you up.
2 | State Newton's third law and give an example of a pair of forces. | When A exerts a force on B, B exerts an equal and opposite force of the same type on A; for example Earth pulls you and you pull Earth | Equal and opposite forces on different bodies ; A correct example pair of the same type | The two forces act on different objects.
why: The forces are equal, opposite, same type and on different bodies.
fig: forces | right=50 N, left=14 N
3 | A 12 kg box has these forces. Find its acceleration and the distance from rest in 4 s. | 3 m/s², 24 m | resultant 36 N ; a = 3 m/s² ; s = 24 m | F = ma then suvat. | = (50-14)/12 ~ 3 & 0.5*3*16 ~ 24
why: Resolve along the motion for a, then use s = ½at².
## S Moments
3 | A uniform plank 4 m long, mass 20 kg, rests on supports at each end. A 30 kg child stands 1 m from end A. Take g = 9.8. Find the reaction at B. | 171.5 N | Moments about A ; 4R = 20g × 2 + 30g × 1 ; 171.5 N | Take moments about one support to remove its reaction. | = (20*9.8*2+30*9.8)/4 ~ 171.5
why: Take moments about A to remove its reaction from the equation.
3 | A uniform rod of length 3 m and weight 40 N is pivoted 1 m from one end. What force at that end holds it level? | 20 N | Weight acts 0.5 m from the pivot ; F × 1 = 40 × 0.5 ; 20 N | The weight of a uniform rod acts at its centre. | = 40*0.5/1 ~ 20
why: Moments about the pivot: the weight acts at the middle, 0.5 m from it.
3 | A seesaw is pivoted at its centre. A 40 kg child sits 1.5 m from the pivot. How far on the other side must a 50 kg child sit to balance? | 1.2 m | 40 × 1.5 = 50 × d ; d = 60/50 ; 1.2 m | Balance the moments. | = 40*1.5/50 ~ 1.2
why: Clockwise equals anticlockwise: 40 × 1.5 = 50 × d.
2 | State the two conditions for a rigid body to be in equilibrium. | Zero resultant force and zero resultant moment about any point | Resultant force zero ; Resultant moment zero | One for not sliding, one for not turning.
why: Both translation and rotation must be prevented.
4 | A uniform beam AB of length 6 m and weight 100 N rests on supports at A and at C, 4 m from A. A 50 N load hangs at B. Find the reaction at each support. | At C 150 N, at A 0 N | Moments about A: 4C = 100 × 3 + 50 × 6 ; C = 150 N ; Resolves vertically: A + C = 150 ; A = 0 N, on the point of lifting | Take moments about A. ; Then use vertical equilibrium. | = (300+300)/4 ~ 150
why: Take moments about A to find the force at C, then resolve vertically.
fig: table | Weight, Distance from pivot (m) / 30 N left, 2.0 / W right, 1.5
2 | The beam balances. Find W. | 40 N | 30 × 2.0 = W × 1.5 ; 40 N | Moments equal. | = 30*2/1.5 ~ 40
why: Take moments about the pivot so its force drops out, then solve for W.
`;
