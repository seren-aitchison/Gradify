// Unit 4: Classical Mechanics. Format: kit/course/notes.js
export default `
## Position, displacement, distance and time
S: Position locates an object relative to an origin; displacement is the change in position (a vector); distance is the total path length travelled (a scalar). Kinematics describes motion in these terms before asking what causes it.
LV: Year 1 · Foundation
O: Distinguish position, displacement and distance
O: Use a sign convention to turn 1D vectors into signed numbers
O: Interpret the gradient of a position–time graph as velocity
PRE: Scalar and vector quantities
H: Definitions
E: Δr = r_{2} − r_{1} :: displacement: depends only on start and end points
- Distance ≥ |displacement|; equal only for straight-line motion without reversing.
- Time is measured from a chosen zero; intervals Δt are what physics uses.
- A sign convention (e.g. right and up positive) turns 1D vectors into signed numbers.
H: Graphs
- Position–time graph: gradient = velocity.
- A horizontal line means at rest; a curve means changing velocity.
X: A runner completes one lap of a 400 m track in 80 s.
> Distance = 400 m; displacement = 0 (same start and end)
> Average speed = 5 m s^{-1}; average velocity = 0
!: Displacement can be zero or negative even when an object has moved a long way.
T: Displacement | The change in position, a vector that depends only on start and end points.
T: Distance | The total path length travelled, a scalar.
SUM: Displacement is the change in position; distance is the total path length.
SUM: Distance is at least the size of the displacement, equal only for straight-line motion without reversing.
SUM: Displacement can be zero or negative even when an object has moved a long way.
Q: What is the difference between distance and displacement? | Distance is total path length (scalar); displacement is the straight-line change in position with direction (vector).
Q: What does the gradient of a position–time graph give? | Velocity.
M1#physics-u04-01-q1: A car drives 3 km east then 4 km north. What is the size of its displacement? | 5 km | 7 km | 1 km | 12 km | √(3^{2} + 4^{2}) = 5 km, at 53° north of east; the distance travelled is 7 km.
M2#physics-u04-01-q2: An object moves from x = +4 m to x = −2 m. Its displacement is: | −6 m | 6 m | 2 m | −2 m | Δx = −2 − 4.
Q: What is position in kinematics? | The location of an object relative to a chosen origin.
Q: What is the formula for displacement? | Δr = r_{2} − r_{1}, which depends only on the start and end points.
Q: Is distance a scalar or a vector? | A scalar: the total path length travelled.
Q: When is distance equal to the magnitude of displacement? | Only for straight-line motion without reversing.
Q: Why does physics use time intervals rather than clock times? | Time is measured from a chosen zero, so only intervals Δt matter physically.
Q: How does a sign convention help in one-dimensional motion? | It turns 1D vectors into signed numbers, for example right and up as positive.
Q: What does a horizontal line on a position-time graph mean? | The object is at rest.
Q: What does a curved position-time graph show? | The velocity is changing.
Q: A runner completes one 400 m lap in 80 s. What are the average speed and average velocity? | Average speed 5 m s^{-1}; average velocity zero, since the displacement is zero.
Q: Can displacement be zero after an object has moved a long way? | Yes, if it ends where it started; it can also be negative.
EXAM2#physics-u04-01-e1@1: Define displacement and distance, and state which of them is a vector. | 3 | Displacement is the change in position, and displacement is a vector. Distance is the total path length travelled, which is a scalar. | Displacement is the change in position ; Displacement is a vector ; Distance is the total path length travelled (a scalar) | Calling distance a vector ; Defining displacement as the distance moved
EXAM2#physics-u04-01-e2@1,2: Calculate the distance travelled and the displacement of a walker who goes 300 m east and then 100 m west along a straight road, taking east as positive. | 3 | The distance is the total path length travelled, 300 + 100 = 400 m. The sign convention turns the westward leg into a negative number, so the displacement, the change in position, is +300 − 100 = +200 m, which is 200 m east. | Distance is the total path length travelled (400 m) ; Sign convention turns the westward leg into a negative number ; Displacement is the change in position (+200 m, east) | Adding the two legs to give a displacement of 400 m ; Giving the displacement with no sign or direction
EXAM3#physics-u04-01-e3@3: Explain what a horizontal line and a curve on a position–time graph show about the motion. | 3 | On a position–time graph the gradient = velocity. A horizontal line has zero gradient, so a horizontal line means the object is at rest. A curve has a changing gradient, so a curve means changing velocity. | Position–time graph: gradient = velocity ; → A horizontal line means at rest, because the gradient is zero ; A curve means changing velocity | Saying a horizontal line shows constant velocity ; Not linking the gradient of the line to the velocity

## Speed and velocity
S: Speed is the rate of change of distance; velocity is the rate of change of displacement, with direction. Instantaneous velocity is the derivative of position, and it is always tangent to the path.
LV: Year 1 · Foundation
O: Distinguish speed from velocity and average from instantaneous velocity
O: Calculate the average speed over legs of equal distance using the harmonic mean
O: Explain why uniform circular motion has changing velocity
PRE: Position, displacement, distance and time
H: Definitions
E: v̄ = Δr/Δt :: average velocity
E: v = dr/dt :: instantaneous velocity
E: speed = |v|
- Average speed = total distance / total time; not the magnitude of average velocity in general.
- Velocity changes if either speed or direction changes: uniform circular motion has constant speed but changing velocity.
H: Average speeds over legs
P: For equal distances at speeds v_{1} and v_{2}, the average is the harmonic mean 2v_{1}v_{2}/(v_{1} + v_{2}), not the arithmetic mean; you spend longer at the lower speed.
X: A cyclist rides 10 km at 20 km h^{-1} and returns at 30 km h^{-1}. Average speed?
> Times: 0.5 h and 0.333 h; total 0.833 h for 20 km
> Average speed = 24 km h^{-1}, not 25
!: Speedometers show speed, not velocity: a car going round a bend at a steady 50 km h^{-1} is accelerating.
T: Velocity | The rate of change of displacement, with direction; v = dr/dt.
T: Harmonic mean | 2v_{1}v_{2}/(v_{1} + v_{2}), the average speed for equal distances at speeds v_{1} and v_{2}.
SUM: Instantaneous velocity is the derivative of position and is always tangent to the path.
SUM: Average speed is total distance over total time, not the magnitude of average velocity.
SUM: Speedometers show speed, not velocity.
Q: How is instantaneous velocity defined? | v = dr/dt, the derivative of position with respect to time.
Q: Can an object have constant speed but changing velocity? | Yes: in circular motion the direction changes.
M1#physics-u04-02-q1: Which is a vector? | Velocity | Speed | Distance | Time | Velocity has direction.
M2#physics-u04-02-q2: The average speed for equal distances at 40 and 60 km h^{-1} is: | 48 km h^{-1} | 50 km h^{-1} | 45 km h^{-1} | 52 km h^{-1} | 2 × 40 × 60/100 = 48.
Q: What is speed? | The rate of change of distance.
Q: What is velocity? | The rate of change of displacement, including direction.
Q: How is average velocity defined? | v̄ = Δr/Δt.
Q: How is speed related to velocity? | Speed is the magnitude of the velocity.
Q: How is average speed calculated? | Total distance divided by total time.
Q: Which direction does instantaneous velocity point relative to the path? | Always tangent to the path.
Q: What is the average speed for equal distances at speeds v_{1} and v_{2}? | The harmonic mean, 2v_{1}v_{2}/(v_{1} + v_{2}).
Q: Why is the average speed over equal distances less than the arithmetic mean? | You spend longer travelling at the lower speed.
Q: A cyclist rides 10 km at 20 km h^{-1} and returns at 30 km h^{-1}. What is the average speed? | 24 km h^{-1}, not 25.
Q: Is a car rounding a bend at a steady 50 km h^{-1} accelerating? | Yes. Its direction changes, so its velocity changes.
EXAM2#physics-u04-02-e1@1: Compare speed and velocity. | 2 | Speed is the rate of change of distance. Velocity is the rate of change of displacement, with direction. | Speed is the rate of change of distance ; Velocity is the rate of change of displacement, with direction | Saying speed and velocity are the same thing ; Not mentioning direction for velocity
EXAM3#physics-u04-02-e2@2: Calculate the average speed of a car that drives 30 km at 60 km h^{-1} and returns along the same road at 40 km h^{-1}. | 3 | Times: 30/60 = 0.5 h and 30/40 = 0.75 h, so the total is 1.25 h for 60 km. Average speed = total distance / total time = 60/1.25. So the average speed is 48 km h^{-1}, the harmonic mean, not the arithmetic mean of 50 km h^{-1}. | Times for each leg (0.5 h and 0.75 h) ; Average speed = total distance / total time ; Average speed is 48 km h^{-1}, not the arithmetic mean (50 km h^{-1}) | Taking the arithmetic mean of the two speeds ; Forgetting that more time is spent at the lower speed
EXAM2#physics-u04-02-e3@3: Explain why a car going round a bend at a steady 50 km h^{-1} is accelerating. | 3 | Velocity changes if either speed or direction changes. On the bend the car's speed is steady but its direction changes. So the velocity changes and the car is accelerating, like uniform circular motion with constant speed but changing velocity. | Velocity changes if either speed or direction changes ; The direction changes on the bend ; → So the velocity changes and the car is accelerating | Saying a steady speed means no acceleration ; Not linking the change of direction to a changing velocity

## Acceleration
S: Acceleration is the rate of change of velocity. It can change an object's speed, its direction, or both, and by Newton's second law it is always caused by a net force.
LV: Year 1 · Foundation
O: Define acceleration as the rate of change of velocity
O: Calculate acceleration from a change in velocity
O: Distinguish tangential and normal components of acceleration
PRE: Speed and velocity
H: Definitions
E: a = dv/dt = d^{2}r/dt^{2}
- Velocity–time graph: gradient = acceleration; area = displacement.
- In 2D, acceleration has tangential (changes speed) and normal (changes direction) components: a_{t} = dv/dt, a_{n} = v^{2}/r.
- Deceleration usually means acceleration opposite to velocity, not negative acceleration.
H: Typical sizes
- g = 9.81 m s^{-2}; sports car 0–100 km h^{-1} in 3 s ≈ 9 m s^{-2}; fighter pilots tolerate ~9g briefly; car crash ~50–100g.
X: A car slows from 30 m s^{-1} to rest in 5.0 s. Find its acceleration.
> a = (0 − 30)/5.0 = −6.0 m s^{-2}
> Magnitude 6.0 m s^{-2}, opposite to the motion (about 0.6g)
D: phys-u04-braking-vt
!: Zero velocity doesn't mean zero acceleration: a ball at the top of its flight has v = 0 but a = g downward.
T: Acceleration | The rate of change of velocity, a = dv/dt.
T: Deceleration | Acceleration opposite to velocity, not necessarily negative acceleration.
SUM: Acceleration can change an object's speed, its direction, or both.
SUM: The gradient of a velocity–time graph is acceleration and the area is displacement.
SUM: Zero velocity doesn't mean zero acceleration.
Q: What does the area under a velocity–time graph represent? | Displacement.
Q: What are the tangential and normal components of acceleration? | Tangential dv/dt changes speed; normal v^{2}/r changes direction.
M1#physics-u04-03-q1: At the top of a vertical throw, the ball's acceleration is: | 9.8 m s^{-2} downward | Zero | 9.8 m s^{-2} upward | Undefined | Gravity still acts.
M2#physics-u04-03-q2: An object's velocity changes from (3, 0) to (0, 4) m s^{-1} in 2 s. Average acceleration magnitude? | 2.5 m s^{-2} | 0.5 m s^{-2} | 3.5 m s^{-2} | 1 m s^{-2} | Δv = (−3, 4), |Δv| = 5, divided by 2.
Q: What is acceleration? | The rate of change of velocity: a = dv/dt.
Q: What can acceleration change about a motion? | The speed, the direction, or both.
Q: According to Newton's second law, what always causes acceleration? | A net force.
Q: What does the gradient of a velocity-time graph give? | The acceleration.
Q: What does deceleration usually mean? | Acceleration opposite to the velocity, not simply negative acceleration.
Q: About what acceleration does a sports car reach going 0 to 100 km h^{-1} in 3 s? | About 9 m s^{-2}.
Q: Roughly what accelerations occur in a car crash? | About 50 to 100g.
Q: A car slows from 30 m s^{-1} to rest in 5.0 s. What is its acceleration? | −6.0 m s^{-2}, about 0.6g opposite to the motion.
Q: What is the acceleration of a ball at the top of its flight? | g downward, even though its velocity is zero.
Q: How is acceleration written as a derivative of position? | a = d^{2}r/dt^{2}.
EXAM2#physics-u04-03-e1@1: Define acceleration and state what it can change about an object's motion. | 2 | Acceleration is the rate of change of velocity. It can change an object's speed, its direction, or both. | Acceleration is the rate of change of velocity ; It can change speed, direction, or both | Defining acceleration as the rate of change of speed ; Saying acceleration only changes speed
EXAM2#physics-u04-03-e2@2: Calculate the acceleration of a cyclist who slows from 12 m s^{-1} to rest in 4.0 s. | 2 | Acceleration is the rate of change of velocity: a = (0 − 12)/4.0 = −3.0 m s^{-2}. So the acceleration is 3.0 m s^{-2} in size, opposite to the motion. | Acceleration is the rate of change of velocity (a = (0 − 12)/4.0) ; Acceleration is 3.0 m s^{-2} opposite to the motion | Giving a positive value with no direction ; Dividing the time by the change in velocity
EXAM3#physics-u04-03-e3@3: Explain, using the tangential and normal components of acceleration, why a car going round a bend at constant speed still accelerates. | 3 | In 2D, acceleration has tangential and normal components. The tangential component changes speed, a_{t} = dv/dt, and is zero when the speed doesn't change. The normal component changes direction, a_{n} = v^{2}/r, and is not zero on the bend. So the car has acceleration towards the inside of the bend even with zero tangential component. | Tangential component changes speed (a_{t} = dv/dt) ; Normal component changes direction (a_{n} = v^{2}/r) ; → Tangential component is zero but the normal component is not, so there is acceleration | Saying constant speed means zero acceleration ; Not linking the change of direction to the normal component

## Motion in one dimension
S: Straight-line motion is described by signed position, velocity and acceleration along one axis. With calculus you can get any of x(t), v(t), a(t) from another, and graphs make the relationships visible.
LV: Year 1 · Application
O: Use calculus to get x(t), v(t) and a(t) from one another
O: Calculate displacement and distance from a velocity function that reverses
O: Use the gradient and area of x–t, v–t and a–t graphs to find v, a, Δx and Δv
PRE: Acceleration
H: Calculus links
E: v = dx/dt, a = dv/dt; x = x_{0} + ∫v dt, v = v_{0} + ∫a dt
E: a = v dv/dx :: useful when acceleration depends on position
H: Reading graphs
- x–t: gradient = v. v–t: gradient = a, area = Δx. a–t: area = Δv.
- Where v–t crosses zero, the object reverses.
- Displacement is the signed area; distance is the total unsigned area.
X: v(t) = 6 − 2t m s^{-1} from t = 0 to 5 s. Find the displacement and distance.
> x(t) = 6t − t^{2}; displacement at 5 s = 30 − 25 = 5 m
> Reverses at t = 3 s (x = 9 m), then back to 5 m: distance = 9 + 4 = 13 m
D: phys-u04-displacement-distance
!: Area under the time axis on a v–t graph is negative displacement; add magnitudes only when you want distance.
T: Signed area | Area under a v–t graph counting regions below the time axis as negative, giving displacement.
T: Reverses | An object reverses where its v–t graph crosses zero.
SUM: Straight-line motion is described by signed position, velocity and acceleration along one axis.
SUM: Displacement is the signed area; distance is the total unsigned area.
SUM: a = v dv/dx is useful when acceleration depends on position.
Q: When is a = v dv/dx useful? | When acceleration is given as a function of position rather than time.
Q: How do you find when an object reverses direction? | Find when v = 0 (and changes sign).
M1#physics-u04-04-q1: The area under an acceleration–time graph gives: | Change in velocity | Displacement | Speed | Jerk | ∫a dt = Δv.
M2#physics-u04-04-q2: x = t^{3} − 3t. When is the object momentarily at rest? | t = 1 s | t = 0 | t = 3 s | t = √3 s | v = 3t^{2} − 3 = 0.
Q: How is displacement found from velocity using calculus? | x = x_{0} + ∫v dt.
Q: How is velocity found from acceleration using calculus? | v = v_{0} + ∫a dt.
Q: What does the area under an acceleration-time graph give? | The change in velocity, Δv.
Q: What happens where a v-t graph crosses zero? | The object reverses direction.
Q: How is distance found from a v-t graph? | The total unsigned area between the graph and the time axis.
Q: What does area below the time axis on a v-t graph represent? | Negative displacement.
Q: For v = 6 − 2t, when does the object reverse? | At t = 3 s, when v = 0.
Q: For v = 6 − 2t from 0 to 5 s, what are the displacement and distance? | Displacement 5 m; distance 13 m.
Q: What is x(t) if v = 6 − 2t and x starts at zero? | x = 6t − t^{2}.
Q: What common mistake happens when finding distance from a v-t graph? | Adding signed areas instead of their magnitudes.
EXAM2#physics-u04-04-e1@1: State how the velocity and acceleration are found from x(t) and v(t), and how the position is found from v(t). | 3 | Velocity is v = dx/dt. Acceleration is a = dv/dt. Position is x = x_{0} + ∫v dt. | Velocity v = dx/dt ; Acceleration a = dv/dt ; Position x = x_{0} + ∫v dt | Integrating where they should differentiate ; Forgetting the starting position x_{0}
EXAM3#physics-u04-04-e2@2: Calculate the displacement and the distance travelled from t = 0 to t = 4 s by an object with velocity v(t) = 4 − 2t m s^{-1}. | 4 | The position is x(t) = 4t − t^{2}. The displacement at 4 s is 16 − 16 = 0 m. It reverses at t = 2 s where v–t crosses zero, at x = 4 m, then comes back to 0 m. Distance is the total unsigned area, 4 + 4 = 8 m. | Position x(t) (= 4t − t^{2}) ; Displacement at 4 s is zero (0 m) ; Reverses at t = 2 s where v–t crosses zero (x = 4 m) ; Distance is the total unsigned area (8 m) | Giving the distance as 0 m ; Not finding where the object reverses
EXAM2#physics-u04-04-e3@3: Explain how the displacement and the distance are found from a v–t graph whose line crosses below the time axis. | 3 | The area under a v–t graph gives Δx. Area under the time axis is negative displacement. So the displacement is the signed area, while the distance is the total unsigned area, adding the magnitudes. | v–t graph: area = Δx ; Area under the time axis is negative displacement ; → So displacement is the signed area and distance is the total unsigned area | Adding all the areas as positive to find the displacement ; Not linking the area below the axis to negative displacement

## Motion in two and three dimensions
S: In two and three dimensions position, velocity and acceleration are vectors. The key insight is that perpendicular components evolve independently, so a 2D problem is two 1D problems linked by time.
LV: Year 1 · Application
O: Explain why perpendicular components evolve independently
O: Calculate velocity and acceleration vectors from a position vector r(t)
O: Describe projectile, uniform circular and helical motion as vector kinematics
PRE: Motion in one dimension
H: Vector kinematics
E: r(t) = x(t)i + y(t)j + z(t)k; v = dr/dt; a = dv/dt
- Each component obeys its own 1D equations; they share the same t.
- Velocity is tangent to the trajectory; acceleration points towards the inside of a curve (plus any speeding up).
H: Examples
- Projectile: constant a = (0, −g); a parabola.
- Uniform circular motion: |v| constant, a = v^{2}/r towards the centre.
- Helical motion of a charge in a magnetic field: circular in the plane ⊥ B, uniform along B.
X: r(t) = (3t, 4t − 5t^{2}) m. Find v and a at t = 1 s.
> v = (3, 4 − 10t) = (3, −6) m s^{-1}, speed 6.7 m s^{-1}
> a = (0, −10) m s^{-2}: constant, like a projectile
!: You can't add speeds in different directions as numbers; add velocity vectors component by component.
P: **Investigate with the lab.** Watch the velocity arrows during a drag-free flight: the horizontal part stays constant while the vertical part changes steadily. Then compare a throw on Earth with the same throw on the Moon.
IX: projectile
T: Trajectory | The path of an object; velocity is always tangent to it.
T: Components | Perpendicular parts of a vector that each obey their own 1D equations and share the same t.
SUM: In two and three dimensions position, velocity and acceleration are vectors.
SUM: A 2D problem is two 1D problems linked by time.
SUM: Add velocity vectors component by component, not speeds as numbers.
Q: Why can perpendicular components of motion be treated separately? | They obey independent equations of motion linked only by time.
Q: Which way does acceleration point on a curved path at constant speed? | Towards the centre of curvature, perpendicular to the velocity.
M1#physics-u04-05-q1: r(t) = (2t^{2}, 3t). What is the acceleration? | (4, 0) | (4t, 3) | (2, 3) | (0, 0) | Differentiate twice.
M2#physics-u04-05-q2: A particle moves in a circle at constant speed. Which is true? | Velocity changes, speed doesn't | Velocity is constant | Acceleration is zero | Acceleration is tangential | The direction keeps changing.
M2#physics-u04-05-q3: In drag-free projectile motion, which part of the velocity stays constant? | The horizontal component | The vertical component | The speed | Both components | Gravity acts only vertically, so with no air resistance nothing changes the horizontal velocity.
Q: How is position written as a vector in three dimensions? | r(t) = x(t)i + y(t)j + z(t)k.
Q: What links the separate components of a 2D motion? | They share the same time t.
Q: What shape is a projectile's path with constant acceleration (0, −g)? | A parabola.
Q: What is the acceleration in uniform circular motion? | v^{2}/r towards the centre, with constant speed.
Q: How does a charge move in a uniform magnetic field? | Helically: circular in the plane perpendicular to B and uniform along B.
Q: For r(t) = (3t, 4t − 5t^{2}), what is v at t = 1 s? | (3, −6) m s^{-1}, a speed of about 6.7 m s^{-1}.
Q: For r(t) = (3t, 4t − 5t^{2}), what is the acceleration? | (0, −10) m s^{-2}, constant like a projectile.
Q: How should velocities in different directions be added? | As vectors, component by component, not as plain numbers.
Q: How does velocity relate to the trajectory? | It is tangent to the trajectory.
Q: What happens to the horizontal and vertical velocity of a drag-free projectile? | The horizontal part stays constant while the vertical part changes steadily.
EXAM2#physics-u04-05-e1@1: Explain why a two-dimensional motion problem can be solved as two one-dimensional problems. | 3 | Perpendicular components evolve independently, and each component obeys its own 1D equations. They share the same t, so a 2D problem is two 1D problems linked by time. | Perpendicular components evolve independently ; Each component obeys its own 1D equations ; → They share the same t, so it is two 1D problems linked by time | Adding speeds in different directions as numbers ; Not linking the two components through the shared time
EXAM3#physics-u04-05-e2@2: Calculate the velocity, the speed and the acceleration at t = 2 s of an object with position r(t) = (4t, 6t − 5t^{2}) m. | 4 | Velocity v = dr/dt = (4, 6 − 10t). At 2 s the velocity is (4, −14) m s^{-1}, so the speed is √(16 + 196) = 14.6 m s^{-1}. Acceleration a = dv/dt = (0, −10) m s^{-2}, which is constant, like a projectile. | Velocity v = dr/dt (= (4, 6 − 10t)) ; Velocity at 2 s (= (4, −14) m s^{-1}) ; Speed (14.6 m s^{-1}) ; Acceleration a = dv/dt is constant (= (0, −10) m s^{-2}) | Adding the components as numbers to find the speed ; Differentiating only one component
EXAM2#physics-u04-05-e3@3: Describe uniform circular motion and the helical motion of a charge in a magnetic field as vector kinematics. | 3 | In uniform circular motion |v| is constant and the acceleration is v^{2}/r towards the centre. Helical motion of a charge in a magnetic field is circular in the plane ⊥ B and uniform along B. | Uniform circular motion has |v| constant ; Acceleration v^{2}/r towards the centre ; Helical motion is circular in the plane ⊥ B, uniform along B | Saying there is no acceleration in uniform circular motion ; Saying the charge moves in a circle with no motion along B

## Kinematic equations
S: For constant acceleration, five quantities (s, u, v, a, t) are linked by the suvat equations. Each equation leaves out one quantity, so pick the one missing the variable you neither know nor need.
LV: Year 1 · Application
O: Choose the suvat equation that leaves out the unneeded quantity
O: Calculate stopping distances and times for constant acceleration
O: Derive the suvat equations by integrating constant acceleration
PRE: Motion in one dimension
H: The equations
E: v = u + at :: no s
E: s = ut + ½at^{2} :: no v
E: s = vt − ½at^{2} :: no u
E: v^{2} = u^{2} + 2as :: no t
E: s = ½(u + v)t :: no a
H: Using them
- Choose a positive direction; give every vector quantity a sign.
- Only valid for constant acceleration; split motion into stages if a changes.
- Quadratic solutions in t: interpret both roots.
X: A car at 25 m s^{-1} brakes at 5.0 m s^{-2}. Find the stopping distance.
> Missing t: v^{2} = u^{2} + 2as with v = 0, a = −5.0
> s = 625/10 = 62.5 m
D: phys-u04-stopping-distance
H: Derivation
P: From a = constant, integrate: v = u + at; integrate again: s = ut + ½at^{2}. Eliminate t to get v^{2} = u^{2} + 2as. The "no a" equation says the average velocity is the mean of u and v, true only when a is constant.
!: Don't use suvat for non-constant acceleration (drag, springs): use calculus or energy instead.
P: **Investigate with the lab.** With air resistance off, launch horizontally from a height and time the flight. Check the time against h = ½gt² for the vertical motion alone.
IX: projectile
T: suvat | The five equations linking s, u, v, a and t for constant acceleration.
T: Constant acceleration | The condition under which the suvat equations are valid.
SUM: Each suvat equation leaves out one of the five quantities.
SUM: Give every vector quantity a sign after choosing a positive direction.
SUM: Don't use suvat for non-constant acceleration such as drag or springs.
Q: Which suvat equation has no time? | v^{2} = u^{2} + 2as.
Q: When are the suvat equations valid? | Only for constant acceleration.
M1#physics-u04-06-q1: A stone dropped from rest falls for 3.0 s (g = 9.8). How far? | 44 m | 29 m | 88 m | 15 m | s = ½ × 9.8 × 9.
M2#physics-u04-06-q2: Stopping distance at speed u with fixed deceleration scales as: | u^{2} | u | √u | u^{3} | s = u^{2}/(2a): double speed, four times the distance.
M2#physics-u04-06-q3: A ball is thrown horizontally from a 20 m cliff (g = 9.8 m/s²). Roughly how long is it in the air? | About 2.0 s | About 4.1 s | About 1.0 s | It depends on the throwing speed | Vertical motion is independent: t = √(2h/g) = √(40/9.8) ≈ 2.0 s.
Q: What five quantities do the suvat equations link? | Displacement s, initial velocity u, final velocity v, acceleration a and time t.
Q: Which suvat equation has no displacement? | v = u + at.
Q: Which suvat equation has no final velocity? | s = ut + ½at^{2}.
Q: Which suvat equation has no initial velocity? | s = vt − ½at^{2}.
Q: Which suvat equation has no acceleration? | s = ½(u + v)t.
Q: How do you choose which suvat equation to use? | Pick the one missing the variable you neither know nor need.
Q: How should suvat be used if acceleration changes partway? | Split the motion into stages of constant acceleration.
Q: A car at 25 m s^{-1} brakes at 5.0 m s^{-2}. What is its stopping distance? | 62.5 m.
Q: How is s = ut + ½at^{2} derived? | Integrate constant a to get v = u + at, then integrate again.
Q: What should be used instead of suvat for drag or springs? | Calculus or energy methods, because the acceleration isn't constant.
EXAM2#physics-u04-06-e1@1: Identify which suvat equation finds the maximum height of a ball thrown upwards at 12 m s^{-1} without first finding the time, and give the reason. | 2 | Choose the equation that leaves out t, v^{2} = u^{2} + 2as, with v = 0 at the top. Each equation leaves out one quantity, so pick the one missing the variable you neither know nor need. | Chooses the equation that leaves out t (v^{2} = u^{2} + 2as) ; Each equation leaves out one quantity | Choosing v = u + at, which needs the time ; Giving no reason for the choice
EXAM2#physics-u04-06-e2@2: Calculate the stopping distance and the stopping time of a car travelling at 20 m s^{-1} that brakes at 4.0 m s^{-2}. | 4 | Missing t: v^{2} = u^{2} + 2as with v = 0 and a = −4.0, so the stopping distance is s = 400/8 = 50 m. The stopping time comes from v = u + at: 0 = 20 − 4.0t, so the stopping time is 5.0 s. | Missing t: v^{2} = u^{2} + 2as with v = 0 ; Stopping distance (50 m) ; Stopping time from v = u + at ; Stopping time (5.0 s) | Using a positive acceleration and getting a negative distance ; Giving the distance with no unit
EXAM3#physics-u04-06-e3@3: Explain how the suvat equations are derived from constant acceleration, and why s = ½(u + v)t holds only when the acceleration is constant. | 4 | From a = constant, integrate to get v = u + at. Integrate again to get s = ut + ½at^{2}. Eliminate t to get v^{2} = u^{2} + 2as. The no a equation says the average velocity is the mean of u and v, which is true only when a is constant. | Integrate constant a to get v = u + at ; Integrate again (s = ut + ½at^{2}) ; Eliminate t to get v^{2} = u^{2} + 2as ; → Average velocity is the mean of u and v, true only when a is constant | Using suvat for drag or springs, where the acceleration changes ; Not linking the average velocity to constant acceleration

## Projectile motion
S: A projectile moves under gravity alone: constant velocity horizontally and constant acceleration g vertically. The path is a parabola, and range, height and time of flight all follow from separating the components.
LV: Year 1 · Application
O: Calculate the range, maximum height and time of flight of a projectile
O: Explain why the horizontal velocity stays constant without drag
O: Describe how air resistance changes range, height and the optimum angle
PRE: Kinematic equations
PRE: Motion in two and three dimensions
H: Results (launch speed u at angle θ, level ground, no drag)
E: x = u cos θ t; y = u sin θ t − ½gt^{2}
E: T = 2u sin θ/g :: time of flight
E: H = u^{2}sin^{2}θ/(2g) :: maximum height
E: R = u^{2}sin 2θ/g :: range: maximum at θ = 45°
E: y = x tan θ − gx^{2}/(2u^{2}cos^{2}θ) :: the parabolic path
- Complementary angles (30° and 60°) give the same range.
- At the top, v is horizontal: u cos θ.
H: With air resistance
P: Drag shortens range and height, makes the descent steeper than the ascent, and lowers the optimum angle below 45° (around 30–40° for a golf ball, but backspin lift changes things).
X: A ball is kicked at 20 m s^{-1} at 30° (g = 9.8). Find its range and maximum height.
> R = 400 × sin 60°/9.8 = 35 m
> H = 400 × 0.25/19.6 = 5.1 m
D: phys-u04-projectile-path
!: The horizontal velocity doesn't change during flight (no drag); only the vertical component is affected by g.
P: **Investigate with the lab.** Turn air resistance off and launch at several angles at the same speed. Find the angle that gives the greatest range, then check that 30° and 60° land in the same place.
IX: projectile
T: Projectile | An object moving under gravity alone: constant horizontal velocity and constant vertical acceleration g.
T: Range | R = u^{2}sin 2θ/g on level ground without drag, maximum at 45°.
SUM: A projectile's path is a parabola.
SUM: Complementary angles such as 30° and 60° give the same range.
SUM: Drag lowers the optimum angle below 45°.
Q: What angle gives maximum range on level ground (no drag)? | 45°.
Q: What is the velocity at the top of the trajectory? | Horizontal, equal to u cos θ.
M1#physics-u04-07-q1: A ball rolls off a 1.25 m high table at 2.0 m s^{-1} (g = 10). How far from the table does it land? | 1.0 m | 0.5 m | 2.0 m | 2.5 m | Fall time 0.5 s; 2.0 × 0.5 = 1.0 m.
M2#physics-u04-07-q2: Two projectiles are launched at the same speed at 20° and 70°. Which lands farther? | Same range | 20° | 70° | Depends on mass | sin 40° = sin 140°.
M3#physics-u04-07-q3: A monkey drops from a branch at the instant a dart is fired straight at it. The dart: | Hits the monkey (both fall the same distance in the same time) | Passes above | Passes below | Hits only if fired at 45° | Gravity deflects both equally.
M2#physics-u04-07-q4: Without air resistance, which pair of launch angles gives the same range at the same speed? | 30° and 60° | 30° and 45° | 20° and 40° | 45° and 90° | Range depends on sin 2θ, and sin 60° = sin 120°, so complementary angles give equal ranges.
Q: What forces act on an ideal projectile? | Gravity alone.
Q: What is the horizontal position of a projectile launched at speed u and angle θ? | x = u cos θ t.
Q: What is the time of flight of a projectile on level ground? | T = 2u sin θ/g.
Q: What is the maximum height of a projectile? | H = u^{2}sin^{2}θ/(2g).
Q: What is the range of a projectile on level ground? | R = u^{2}sin 2θ/g.
Q: Which launch angles give the same range as 30°? | 60°: complementary angles give the same range.
Q: How does air resistance change a projectile's path? | It shortens range and height, makes the descent steeper and lowers the optimum angle below 45°.
Q: A ball is kicked at 20 m s^{-1} at 30°. What is its range? | About 35 m.
Q: A ball is kicked at 20 m s^{-1} at 30°. What is its maximum height? | About 5.1 m.
Q: Does gravity change a projectile's horizontal velocity? | No. Without drag, only the vertical component changes.
EXAM3#physics-u04-07-e1@1: Calculate the time of flight, the maximum height and the range of a ball launched at 25 m s^{-1} at 30° above level ground. Take g = 9.8 m s^{-2} and ignore drag. | 4 | Time of flight T = 2u sin θ/g = 2 × 25 × 0.5/9.8 = 2.6 s. Maximum height H = u^{2}sin^{2}θ/(2g) = 625 × 0.25/19.6 = 8.0 m. Range R = u^{2}sin 2θ/g = 625 × sin 60°/9.8, so the range is 55 m. | Time of flight T = 2u sin θ/g (2.6 s) ; Maximum height H = u^{2}sin^{2}θ/(2g) (8.0 m) ; Range R = u^{2}sin 2θ/g ; Range (55 m) | Using sin θ instead of sin 2θ for the range ; Forgetting the 2 in the time of flight
EXAM2#physics-u04-07-e2@2: Explain why the horizontal velocity of a projectile stays constant when there is no drag. | 2 | A projectile moves under gravity alone, which gives constant acceleration g vertically. So only the vertical component is affected by g, and the horizontal velocity doesn't change during flight. | A projectile moves under gravity alone, with acceleration g vertically ; → So only the vertical component is affected by g and the horizontal velocity doesn't change | Saying the horizontal velocity slows down during flight ; Not linking gravity acting vertically to the unchanged horizontal velocity
EXAM2#physics-u04-07-e3@3: Describe how air resistance changes the path of a projectile compared with the drag-free case. | 4 | Drag shortens range and height. It makes the descent steeper than the ascent. It lowers the optimum angle below 45°, around 30–40° for a golf ball. | Drag shortens range ; Drag shortens height ; Makes the descent steeper than the ascent ; Lowers the optimum angle below 45° | Saying the optimum angle stays at 45° ; Describing the path as still symmetric

## Relative motion
S: Velocities are measured relative to a frame. The velocity of A relative to C equals A relative to B plus B relative to C, the Galilean addition rule, valid when speeds are much less than c.
LV: Year 1 · Application
O: Apply the Galilean addition rule for relative velocities
O: Calculate the time to cross a river and the drift downstream when aiming straight across
O: State when Galilean addition fails
PRE: Motion in two and three dimensions
H: The rule
E: v_{AC} = v_{AB} + v_{BC}; v_{AB} = −v_{BA}
- Relative velocity of A seen from B: v_{A} − v_{B}.
- Accelerations are the same in all frames moving at constant velocity relative to each other.
H: Classic problems
- **River crossing**: aim upstream so the resultant is straight across: sin θ = v_{river}/v_{boat}.
- **Aircraft in wind**: heading vs track.
- **Closest approach**: work in the frame of one object; the other moves in a straight line.
X: A swimmer (1.5 m s^{-1} in still water) crosses a 60 m river flowing at 0.9 m s^{-1}. Aiming straight across, where does she land, and how long does it take?
> Time = 60/1.5 = 40 s (the current doesn't change the across-component)
> Drift = 0.9 × 40 = 36 m downstream
D: phys-u04-swimmer-river
!: Galilean addition fails near c: no object can be seen moving faster than light. Use relativistic velocity addition there.
T: Relative velocity | The velocity of A seen from B, v_{A} − v_{B}.
T: Galilean addition | v_{AC} = v_{AB} + v_{BC}, valid when speeds are much less than c.
SUM: Velocities are measured relative to a frame.
SUM: Accelerations are the same in all frames moving at constant velocity relative to each other.
SUM: Near c, relativistic velocity addition replaces Galilean addition.
Q: State the Galilean velocity addition rule. | v_{AC} = v_{AB} + v_{BC}.
Q: To cross a river in the shortest time, which way should you aim? | Straight across (perpendicular to the bank).
M1#physics-u04-08-q1: Two cars approach each other at 20 and 30 m s^{-1}. Their relative speed is: | 50 m s^{-1} | 10 m s^{-1} | 25 m s^{-1} | 600 m s^{-1} | Opposite directions add.
M2#physics-u04-08-q2: A plane flies at 200 m s^{-1} relative to air in a 50 m s^{-1} crosswind. Its ground speed (heading perpendicular to wind) is: | 206 m s^{-1} | 250 m s^{-1} | 150 m s^{-1} | 200 m s^{-1} | √(200^{2} + 50^{2}).
Q: Why are velocities always relative? | They are measured relative to a chosen frame.
Q: How is the velocity of A seen from B found? | v_{A} − v_{B}.
Q: How are v_{AB} and v_{BA} related? | v_{AB} = −v_{BA}.
Q: When is Galilean velocity addition valid? | When speeds are much less than the speed of light.
Q: Are accelerations the same in frames moving at constant velocity relative to each other? | Yes.
Q: What angle should a boat aim upstream to travel straight across a river? | sin θ = v_{river}/v_{boat}.
Q: What is the difference between heading and track for an aircraft? | Heading is where it points; track is its actual path over the ground once the wind is added.
Q: How are closest-approach problems simplified? | Work in the frame of one object, where the other moves in a straight line.
Q: A swimmer at 1.5 m s^{-1} aims straight across a 60 m river flowing at 0.9 m s^{-1}. How far downstream does she land? | 36 m, after 40 s.
Q: Why does Galilean addition fail near c? | No object can be seen moving faster than light; relativistic velocity addition is needed.
EXAM2#physics-u04-08-e1@1: Calculate the velocity of car A relative to car B when A travels at 30 m s^{-1} and B at 22 m s^{-1} in the same direction along a straight road. | 2 | The relative velocity of A seen from B is v_{A} − v_{B} = 30 − 22. So the relative velocity is 8 m s^{-1} in the direction of travel. | Relative velocity of A seen from B is v_{A} − v_{B} ; Relative velocity (8 m s^{-1} forwards) | Adding the velocities to give 52 m s^{-1} ; Giving no direction
EXAM3#physics-u04-08-e2@2: Calculate the time to cross and the drift downstream for a boat that moves at 2.0 m s^{-1} in still water and aims straight across an 80 m river flowing at 0.5 m s^{-1}. | 3 | The crossing time is 80/2.0 = 40 s, because the current doesn't change the across-component. The drift downstream is 0.5 × 40 = 20 m. | Crossing time (40 s) ; The current doesn't change the across-component ; Drift downstream (20 m) | Using the resultant speed to find the crossing time ; Multiplying the boat speed, not the river speed, by the time
EXAM2#physics-u04-08-e3@3: State when the Galilean addition rule fails and what is used instead. | 3 | Galilean addition fails near c, where speeds are not much less than c. No object can be seen moving faster than light. Use relativistic velocity addition there. | Galilean addition fails near c ; No object can be seen moving faster than light ; Use relativistic velocity addition | Saying it fails at any high speed without reference to c ; Saying speeds simply add up past c

## Reference frames
S: A reference frame is a viewpoint with its own clocks and rulers from which motion is measured. Choosing a convenient frame (the centre of mass, a moving train, a rotating Earth) can make a problem far simpler, as long as you account correctly for the frame's own motion.
LV: Year 1 · Foundation
O: Distinguish inertial, non-inertial, centre-of-mass and lab frames
O: Use the centre-of-mass frame to analyse an elastic collision
O: Explain Galilean relativity
PRE: Relative motion
H: Kinds of frame
- **Inertial**: not accelerating; Newton's first law holds.
- **Non-inertial**: accelerating or rotating; fictitious forces appear.
- **Centre-of-mass frame**: total momentum zero; the natural frame for collisions.
- **Lab frame**: where the apparatus is at rest.
H: Galilean relativity
E: x' = x − Vt, y' = y, z' = z, t' = t :: frame S' moving at V along x
P: The laws of mechanics are the same in all inertial frames: no mechanical experiment inside a smoothly moving train can tell you its speed. Einstein extended this to all of physics, including light, which forced the Lorentz transformations.
X: In the centre-of-mass frame, analyse a 2 kg ball at 3 m s^{-1} hitting a stationary 1 kg ball.
> v_{cm} = (2 × 3)/3 = 2 m s^{-1}
> In the CM frame the balls approach at +1 and −2 m s^{-1}; in an elastic collision they simply reverse
> Back in the lab: v_{1} = 2 − 1 = 1 m s^{-1}, v_{2} = 2 + 2 = 4 m s^{-1}
!: Energies are frame-dependent (kinetic energy differs between frames), but energy conservation holds in each inertial frame.
T: Inertial | A frame that is not accelerating, where Newton's first law holds.
T: Centre-of-mass frame | The frame in which total momentum is zero; natural for collisions.
SUM: Choosing a convenient frame can make a problem far simpler.
SUM: The laws of mechanics are the same in all inertial frames.
SUM: Kinetic energy is frame-dependent, but energy conservation holds in each inertial frame.
Q: What is the Galilean principle of relativity? | The laws of mechanics are the same in every inertial frame.
Q: Why is the centre-of-mass frame useful for collisions? | Total momentum is zero there, so the analysis is symmetric and simple.
M1#physics-u04-09-q1: Which quantity is the same in all inertial frames (Galilean)? | Acceleration | Velocity | Kinetic energy | Momentum | Constant relative velocity doesn't change acceleration.
M2#physics-u04-09-q2: A ball dropped in a train moving at constant velocity lands: | Directly below the release point (in the train's frame) | Behind it | In front of it | Depends on the train's speed | Galilean relativity.
Q: What is a reference frame? | A viewpoint with its own clocks and rulers from which motion is measured.
Q: What is an inertial frame? | A frame that is not accelerating, in which Newton's first law holds.
Q: What appears in a non-inertial frame? | Fictitious forces.
Q: What is the lab frame? | The frame in which the apparatus is at rest.
Q: What is the Galilean transformation for a frame moving at V along x? | x' = x − Vt, y' = y, z' = z, t' = t.
Q: Can a mechanical experiment inside a smoothly moving train reveal its speed? | No. The laws of mechanics are the same in all inertial frames.
Q: How did Einstein extend Galilean relativity? | He applied it to all of physics including light, which required the Lorentz transformations.
Q: A 2 kg ball at 3 m s^{-1} hits a stationary 1 kg ball. What is v_{cm}? | 2 m s^{-1}.
Q: What happens to velocities in an elastic collision viewed in the centre-of-mass frame? | They simply reverse.
Q: Is kinetic energy the same in all frames? | No, it is frame-dependent, but energy is conserved in each inertial frame.
EXAM2#physics-u04-09-e1@1: Compare inertial, non-inertial and centre-of-mass frames. | 3 | An inertial frame is not accelerating, and Newton's first law holds. A non-inertial frame is accelerating or rotating, and fictitious forces appear. In the centre-of-mass frame the total momentum is zero. | Inertial: not accelerating, Newton's first law holds ; Non-inertial: accelerating or rotating, fictitious forces appear ; Centre-of-mass frame: total momentum zero | Saying an inertial frame must be at rest ; Mixing up the centre-of-mass frame and the lab frame
EXAM3#physics-u04-09-e2@2: Calculate the final velocities, using the centre-of-mass frame, when a 3.0 kg ball at 4.0 m s^{-1} hits a stationary 1.0 kg ball in an elastic collision. | 4 | The centre-of-mass speed is v_{cm} = (3 × 4)/4 = 3 m s^{-1}. In the CM frame the balls approach at +1 and −3 m s^{-1}. In an elastic collision they simply reverse, to −1 and +3 m s^{-1}. Back in the lab: v_{1} = 3 − 1 = 2 m s^{-1} and v_{2} = 3 + 3 = 6 m s^{-1}. | Centre-of-mass speed v_{cm} (3 m s^{-1}) ; In the CM frame the balls approach (at +1 and −3 m s^{-1}) ; In an elastic collision they simply reverse ; Back in the lab (2 m s^{-1} and 6 m s^{-1}) | Forgetting to add v_{cm} back on in the lab ; Reversing the lab-frame velocities instead of the CM-frame ones
EXAM2#physics-u04-09-e3@3: Explain what is meant by Galilean relativity. | 3 | The laws of mechanics are the same in all inertial frames. So no mechanical experiment inside a smoothly moving train can tell you its speed. Einstein extended this to all of physics, including light, which forced the Lorentz transformations. | Laws of mechanics are the same in all inertial frames ; → So no mechanical experiment inside a smoothly moving train can tell its speed ; Einstein extended this to all of physics, including light | Saying the laws are the same in accelerating frames ; Not linking the equal laws to being unable to tell the train's speed

## Newton's laws of motion
S: Newton's three laws connect force and motion. They define what force does (changes momentum), give a quantitative rule (F = dp/dt), and insist forces come in equal and opposite pairs between objects.
LV: Year 1 · Foundation
O: State Newton's three laws of motion
O: Apply ΣF = ma to find the acceleration of a body
O: Identify third-law pairs and explain why they never cancel on one body
PRE: Reference frames
H: The laws
- **First**: an object stays at rest or moves with constant velocity unless a net external force acts. (Defines inertial frames.)
- **Second**: F_{net} = dp/dt = ma for constant mass.
- **Third**: if A exerts a force on B, B exerts an equal and opposite force on A, of the same type, along the same line.
E: ΣF = ma :: vector equation; apply to each component separately
H: Using the second law
- Isolate one body; draw all forces on it (free-body diagram).
- Choose axes (along the acceleration); write ΣF = ma per axis.
- For connected bodies, use one equation per body plus a constraint (same acceleration if the string is taut).
X: A 2.0 kg block is pulled by a 10 N horizontal force on a surface with 4.0 N of friction. Find a.
> ΣF = 10 − 4 = 6 N
> a = 6/2 = 3.0 m s^{-2}
D: phys-u04-second-law-block
!: Third-law pairs act on different bodies, so they never cancel each other in one body's free-body diagram. Weight and the normal force on a book are not a third-law pair.
T: Net external force | The vector sum of forces from outside an object, which changes its momentum.
T: Third-law pair | Equal and opposite forces of the same type that two bodies exert on each other.
SUM: Force changes momentum: F_{net} = dp/dt = ma for constant mass.
SUM: Isolate one body, draw all forces on it and write ΣF = ma per axis.
SUM: Weight and the normal force on a book are not a third-law pair.
Q: State Newton's second law in terms of momentum. | The net force equals the rate of change of momentum, F = dp/dt.
Q: What is the third-law partner of the Earth's gravitational pull on you? | Your gravitational pull on the Earth.
M1#physics-u04-10-q1: A 1000 kg car accelerates at 2 m s^{-2}. The net force is: | 2000 N | 500 N | 1000 N | 4000 N | F = ma.
M2#physics-u04-10-q2: A horse pulls a cart forward. Why can they accelerate if the cart pulls the horse back equally? | The forces act on different bodies; the ground pushes the horse forward more than the cart pulls back | They can't | The horse's force is larger | Friction is zero | Consider each body's net force separately.
Q: State Newton's first law. | An object stays at rest or moves at constant velocity unless a net external force acts.
Q: What does Newton's first law define? | Inertial frames.
Q: What is Newton's second law for constant mass? | F_{net} = ma.
Q: State Newton's third law. | If A exerts a force on B, B exerts an equal and opposite force on A, of the same type, along the same line.
Q: How is ΣF = ma applied in two dimensions? | Separately to each component.
Q: What is the first step in applying Newton's second law? | Isolate one body and draw all the forces on it in a free-body diagram.
Q: How are connected bodies solved with Newton's laws? | One equation per body plus a constraint, such as equal acceleration for a taut string.
Q: A 2.0 kg block is pulled by 10 N against 4.0 N friction. What is its acceleration? | 3.0 m s^{-2}.
Q: Why don't third-law pairs cancel in a free-body diagram? | They act on different bodies.
Q: Are weight and the normal force on a book a third-law pair? | No. Both act on the book and are different types of force.
EXAM2#physics-u04-10-e1@1: State Newton's three laws of motion. | 3 | First: an object stays at rest or moves with constant velocity unless a net external force acts. Second: F_{net} = dp/dt = ma for constant mass. Third: if A exerts a force on B, B exerts an equal and opposite force on A. | First: stays at rest or moves with constant velocity unless a net external force acts ; Second: F_{net} = dp/dt = ma for constant mass ; Third: if A exerts a force on B, B exerts an equal and opposite force on A | Saying a force is needed to keep an object moving ; Stating the third law as forces on the same body
EXAM2#physics-u04-10-e2@2: Calculate the acceleration of a 5.0 kg block pulled by a 30 N horizontal force on a surface with 12 N of friction. | 2 | The net force is ΣF = 30 − 12 = 18 N. So the acceleration is a = 18/5.0 = 3.6 m s^{-2}. | Net force ΣF (= 30 − 12 = 18 N) ; Acceleration (3.6 m s^{-2}) | Using the 30 N applied force alone ; Adding the friction to the pull
EXAM3#physics-u04-10-e3@3: Explain why third-law pairs never cancel, and why the weight of a book and the normal force on it are not a third-law pair. | 3 | Third-law pairs act on different bodies, so they never cancel each other in one body's free-body diagram. Weight and the normal force on a book are not a third-law pair. A third-law pair is of the same type, along the same line. | Third-law pairs act on different bodies ; → So they never cancel in one body's free-body diagram ; Weight and the normal force on a book are not a third-law pair ; Pair forces are of the same type, along the same line | Saying the weight and normal force are a third-law pair ; Not linking acting on different bodies to why pairs never cancel

## Inertial and non-inertial frames
S: Newton's laws hold as written only in inertial frames. In an accelerating or rotating frame, objects seem to accelerate with no force acting, so you must add fictitious (inertial) forces to use F = ma.
LV: Year 1 · Application
O: Explain why fictitious forces are needed in accelerating or rotating frames
O: Calculate the apparent weight in an accelerating lift
O: Describe Coriolis and centrifugal effects on the Earth
PRE: Newton's laws of motion
H: Fictitious forces
E: F_{fict} = −mA :: in a frame accelerating at A
E: centrifugal: mω^{2}r outward; Coriolis: −2mω × v′ :: in a frame rotating at ω
- They aren't interactions: there's no third-law partner.
- They're proportional to mass, like gravity, which hints at Einstein's equivalence principle.
H: Examples
- Lurching forward when a bus brakes.
- Apparent weight in a lift: R = m(g + a) going up with acceleration a.
- The Earth is slightly non-inertial: Coriolis deflects winds and long-range shells; Foucault's pendulum precesses.
X: A 60 kg person stands on scales in a lift accelerating upward at 2.0 m s^{-2}. What do the scales read?
> R − mg = ma ⇒ R = 60(9.8 + 2.0) = 708 N
> In the lift's frame: an extra downward fictitious force of 120 N
D: phys-u04-lift-scales
!: In an inertial frame, "centrifugal force" doesn't exist: an object in circular motion is pulled inward and has no outward force acting on it.
T: Fictitious forces | Inertial forces added in accelerating or rotating frames; they have no third-law partner.
T: Coriolis | The fictitious force −2mω × v′ in a rotating frame, which deflects winds and shells.
SUM: Newton's laws hold as written only in inertial frames.
SUM: Fictitious forces are proportional to mass, which hints at the equivalence principle.
SUM: In an inertial frame, centrifugal force doesn't exist.
Q: What is a fictitious force? | An apparent force needed to apply Newton's laws in a non-inertial frame; it has no physical source or reaction partner.
Q: What do scales read in a freely falling lift? | Zero (apparent weightlessness).
M1#physics-u04-11-q1: In a lift accelerating downward at g/2, your apparent weight is: | mg/2 | mg | 3mg/2 | 0 | R = m(g − a).
M2#physics-u04-11-q2: Which shows the Earth is a rotating (non-inertial) frame? | Foucault's pendulum precessing | Tides | Ocean waves | The Moon's phases | The swing plane rotates relative to the ground.
Q: What is the fictitious force in a frame accelerating at A? | F_{fict} = −mA.
Q: What is the centrifugal force in a frame rotating at ω? | mω^{2}r outward.
Q: Do fictitious forces have third-law partners? | No. They are not interactions.
Q: Why do fictitious forces hint at the equivalence principle? | They are proportional to mass, like gravity.
Q: Why do you lurch forward when a bus brakes? | In the bus's decelerating frame a fictitious force appears; really your body continues forward by inertia.
Q: What is the apparent weight in a lift accelerating upward at a? | R = m(g + a).
Q: A 60 kg person is in a lift accelerating up at 2.0 m s^{-2}. What do scales read? | About 708 N.
Q: Give two effects showing the Earth is slightly non-inertial. | Coriolis deflection of winds and long-range shells, and the precession of Foucault's pendulum.
Q: Does centrifugal force exist in an inertial frame? | No. An object in circular motion is pulled inward with no outward force.
Q: What is the Coriolis force in a rotating frame? | −2mω × v′, acting on objects moving in the rotating frame.
EXAM2#physics-u04-11-e1@1: Explain why fictitious forces are needed to use F = ma in an accelerating frame. | 3 | Newton's laws hold as written only in inertial frames. In an accelerating or rotating frame, objects seem to accelerate with no force acting. So you must add fictitious forces, F_{fict} = −mA, to use F = ma. They aren't interactions: there's no third-law partner. | Newton's laws hold as written only in inertial frames ; Objects seem to accelerate with no force acting ; → So you must add fictitious forces to use F = ma ; They aren't interactions, with no third-law partner | Treating fictitious forces as real interactions ; Not linking the unexplained acceleration to the need for fictitious forces
EXAM2#physics-u04-11-e2@2: Calculate the reading on scales under a 50 kg person in a lift accelerating upward at 1.5 m s^{-2}. Take g = 9.8 m s^{-2}. | 3 | The net upward force is R − mg = ma. So the apparent weight is R = m(g + a) = 50(9.8 + 1.5). The scales read 565 N. | Net upward force R − mg = ma ; Apparent weight R = m(g + a) ; Scales read (565 N) | Subtracting the acceleration from g ; Giving the answer in kg
EXAM3#physics-u04-11-e3@3: Describe the effects on the Earth that show it is not quite an inertial frame. | 3 | The Earth is slightly non-inertial. Coriolis deflects winds and long-range shells. Foucault's pendulum precesses. | The Earth is slightly non-inertial ; Coriolis deflects winds and long-range shells ; Foucault's pendulum precesses | Saying centrifugal force acts in an inertial frame ; Giving no specific effect

## Free-body diagrams
S: A free-body diagram shows one object, isolated, with every external force acting on it drawn as an arrow from its point of action. It's the essential first step in any force problem.
LV: Year 1 · Foundation
O: Draw a free-body diagram showing every external force on an isolated body
O: Identify the physical source of each force
O: Explain why centripetal force and ma are not drawn as extra forces
PRE: Newton's laws of motion
H: How to draw one
- Isolate the body; draw it as a box or dot (or to shape if torques matter).
- Add every force from contact (normal, friction, tension, drag, push) and from fields (weight, electric, magnetic).
- Label each force by type and by what exerts it ("tension from rope").
- Do not include forces the body exerts on others, or "ma" as a force.
- Mark the acceleration separately, beside the diagram.
H: Checks
- Each force must have a physical source.
- If the body is in equilibrium, the arrows must form a closed polygon.
- Choose axes along the acceleration to minimise components.
X: A box is pushed up a rough slope by a horizontal force P. List the forces.
> Weight mg (down), normal force N (perpendicular to slope), friction f (down the slope, opposing motion), push P (horizontal)
> Resolve along and perpendicular to the slope: N = mg cos θ + P sin θ
D: phys-fbd-slope
!: "Centripetal force" isn't an extra force to draw; it's the net inward force supplied by real forces (tension, gravity, friction).
T: Free-body diagram | A diagram of one isolated object with every external force on it drawn as an arrow.
T: Equilibrium | When the forces on a body balance, so the arrows form a closed polygon.
SUM: A free-body diagram is the essential first step in any force problem.
SUM: Each force must have a physical source, from contact or from fields.
SUM: Don't include forces the body exerts on others.
Q: What forces go on a free-body diagram? | All external forces acting on the chosen body, and nothing else.
Q: Why is "ma" never drawn as a force? | It's the result of the net force, not a separate force.
M1#physics-u04-12-q1: A ball hangs from a string at rest. Its free-body diagram has: | Weight and tension | Weight, tension and the ball's pull on the string | Tension only | Weight only | Only forces on the ball.
M2#physics-u04-12-q2: A car rounds a flat bend. What provides the centripetal force? | Friction from the road | Centrifugal force | The engine | Air resistance | Sideways static friction on the tyres.
Q: What is a free-body diagram? | A diagram of one isolated object showing every external force on it as an arrow from its point of action.
Q: When should a body be drawn to shape rather than as a dot? | When torques matter.
Q: Name four contact forces that may appear on a free-body diagram. | Normal force, friction, tension, drag or a push.
Q: How should each force be labelled? | By its type and what exerts it, such as tension from rope.
Q: Should forces the body exerts on others be drawn? | No, only forces acting on the chosen body.
Q: Where should acceleration be shown on a free-body diagram? | Separately, beside the diagram.
Q: What must the force arrows do for a body in equilibrium? | Form a closed polygon.
Q: Why choose axes along the acceleration? | To minimise the number of components to resolve.
Q: A box is pushed up a rough slope by horizontal force P. What is the normal force? | N = mg cos θ + P sin θ.
Q: Should centripetal force be drawn as a separate force? | No. It is the net inward force supplied by real forces.
EXAM2#physics-u04-12-e1@1: Describe how to draw a free-body diagram for a body. | 4 | Isolate the body and draw it as a box or dot. Add every force from contact and from fields. Label each force by type and by what exerts it. Do not include forces the body exerts on others, or ma as a force, and mark the acceleration separately. | Isolate the body (box or dot) ; Add every force from contact and from fields ; Label each force by type and by what exerts it ; Do not include forces the body exerts on others, or ma as a force | Including forces the body exerts on other objects ; Drawing ma as a force
EXAM2#physics-u04-12-e2@2: Identify the forces acting on a box pushed up a rough slope by a horizontal force P, giving the direction of each. | 4 | Weight mg acts down. The normal force N is perpendicular to the slope. Friction f acts down the slope, opposing motion. The push P is horizontal. | Weight mg (down) ; Normal force N perpendicular to slope ; Friction f down the slope, opposing motion ; Push P horizontal | Drawing friction up the slope ; Drawing the normal force vertically
EXAM3#physics-u04-12-e3@3: Explain why centripetal force is not drawn as an extra force on a free-body diagram. | 3 | Each force must have a physical source. Centripetal force is the net inward force supplied by real forces, such as tension, gravity or friction. So it isn't an extra force to draw, just as ma isn't drawn as a force. | Each force must have a physical source ; Centripetal force is the net inward force supplied by real forces (tension, gravity, friction) ; → So it isn't an extra force to draw, just as ma isn't drawn | Adding mv^{2}/r as an extra arrow ; Not linking the net inward force to the real forces that supply it

## Normal force and tension
S: The normal force is the perpendicular push a surface exerts to stop objects passing through it; tension is the pull transmitted along a rope or string. Both are "constraint" forces: they take whatever value the motion requires.
LV: Year 1 · Application
O: Describe the normal force and tension as constraint forces
O: Calculate the acceleration and tension in an Atwood machine
O: Explain when contact is lost or a string goes slack
PRE: Free-body diagrams
H: Normal force
- Perpendicular to the contact surface; can only push.
- Not always mg: on a slope N = mg cos θ; in an accelerating lift N = m(g + a); pulling up on a box reduces it.
- When N falls to zero, contact is lost (a car over a hump, a roller-coaster loop).
H: Tension
- Along the string, pulling on whatever it's attached to.
- Light (massless) string: same tension throughout. Ideal pulley: changes direction, not size.
- A heavy rope has tension that varies along its length.
X: Two masses, 3.0 kg and 2.0 kg, hang over a frictionless pulley (Atwood machine). Find a and T.
> a = (m_{1} − m_{2})g/(m_{1} + m_{2}) = (1/5)(9.8) = 1.96 m s^{-2}
> T = 2m_{1}m_{2}g/(m_{1} + m_{2}) = 2 × 6 × 9.8/5 = 23.5 N
D: phys-u04-atwood-light-mass
!: Ropes can't push; if a calculation gives negative tension, the string has gone slack and the model changes.
T: Normal force | The perpendicular push a surface exerts to stop objects passing through it; it can only push.
T: Tension | The pull transmitted along a rope or string.
T: Atwood machine | Two masses hanging over a frictionless pulley.
SUM: Constraint forces take whatever value the motion requires.
SUM: The normal force is not always mg; on a slope N = mg cos θ.
SUM: Ropes can't push: negative tension means the string has gone slack.
Q: What is the normal force on a block on a slope of angle θ? | mg cos θ (if no other forces have perpendicular components).
Q: When does a car lose contact going over a hump of radius r? | When v^{2}/r ≥ g, so N would have to be negative.
M1#physics-u04-13-q1: A 5 kg mass hangs from a rope in a lift accelerating up at 2 m s^{-2} (g = 10). Tension? | 60 N | 50 N | 40 N | 10 N | T = m(g + a).
M2#physics-u04-13-q2: In the Atwood machine, if m_{1} = m_{2}, then: | a = 0 and T = mg | a = g | T = 0 | T = 2mg | Balanced.
Q: What is the normal force? | The perpendicular push a surface exerts to stop objects passing through it.
Q: What is tension? | The pull transmitted along a rope or string.
Q: Why are normal force and tension called constraint forces? | They take whatever value the motion requires.
Q: Can a normal force pull? | No, it can only push.
Q: What is the normal force in a lift accelerating up at a? | N = m(g + a).
Q: What does an ideal pulley do to tension? | Changes its direction, not its size.
Q: How does tension vary in a heavy rope? | It varies along the rope's length.
Q: What is the acceleration of an Atwood machine? | a = (m_{1} − m_{2})g/(m_{1} + m_{2}).
Q: What is the tension in an Atwood machine with 3.0 kg and 2.0 kg masses? | About 23.5 N.
Q: What does a negative tension in a calculation mean? | The string has gone slack, so the model must change.
EXAM2#physics-u04-13-e1@1: Describe the normal force and tension, and explain why they are called constraint forces. | 3 | The normal force is the perpendicular push a surface exerts to stop objects passing through it, and it can only push. Tension is the pull transmitted along a rope or string. Both are constraint forces: they take whatever value the motion requires. | Normal force is the perpendicular push a surface exerts ; Tension is the pull transmitted along a rope or string ; Constraint forces take whatever value the motion requires | Saying the normal force is always mg ; Saying a rope can push
EXAM3#physics-u04-13-e2@2: Calculate the acceleration and the tension when masses of 5.0 kg and 3.0 kg hang over a frictionless pulley (Atwood machine). Take g = 9.8 m s^{-2}. | 4 | For an Atwood machine a = (m_{1} − m_{2})g/(m_{1} + m_{2}) = (2/8)(9.8), so the masses accelerate at 2.45 m s^{-2}. The tension is T = 2m_{1}m_{2}g/(m_{1} + m_{2}) = 2 × 15 × 9.8/8, so the tension in the string is 36.8 N. | Atwood machine a = (m_{1} − m_{2})g/(m_{1} + m_{2}) ; Masses accelerate at (2.45 m s^{-2}) ; Tension T = 2m_{1}m_{2}g/(m_{1} + m_{2}) ; Tension in the string (36.8 N) | Using the weight of one mass as the tension ; Dividing by the difference of the masses instead of the total
EXAM2#physics-u04-13-e3@3: Explain when a car going over a hump loses contact with the road, and what a negative tension in a calculation means. | 3 | When N falls to zero, contact is lost, as for a car over a hump. Ropes can't push, so a negative tension means the string has gone slack and the model changes. | When N falls to zero, contact is lost ; Ropes can't push ; → A negative tension means the string has gone slack, so the model changes | Saying the normal force can become negative ; Not linking a negative tension to the string going slack

## Friction and drag
S: Friction opposes relative sliding between surfaces; drag opposes motion through a fluid. Friction is roughly independent of speed and contact area, while drag grows with speed.
LV: Year 1 · Application
O: Distinguish static and kinetic friction
O: Calculate the force needed to start and keep a box moving
O: Compare linear and quadratic drag and use the Reynolds number to decide which applies
PRE: Normal force and tension
H: Friction
E: f_{s} ≤ μ_{s}N :: static friction: as large as needed, up to a maximum
E: f_{k} = μ_{k}N :: kinetic friction, usually μ_{k} < μ_{s}
- Microscopically, friction comes from bonds and interlocking at the small true contact area, which is ∝ N.
- Friction is what lets you walk, drive and grip; on wheels rolling without slipping it's static friction.
H: Drag
E: F_{D} ≈ bv :: low speed, small objects, viscous (Stokes: b = 6πηr)
E: F_{D} = ½ρC_{d}Av^{2} :: high speed, turbulent: most everyday objects
- The Reynolds number Re = ρvL/η decides which regime applies.
- Streamlining reduces C_{d} (car ≈ 0.3, flat plate ≈ 1.2).
X: A 20 kg box on a floor with μ_{s} = 0.5, μ_{k} = 0.4. What force starts it moving, and what keeps it moving at constant speed? (g = 9.8)
> Start: μ_{s}mg = 98 N
> Keep moving: μ_{k}mg = 78 N
D: phys-u04-friction-graph
!: Static friction isn't always μ_{s}N; that's only its maximum. On a stationary box pushed with 30 N, static friction is exactly 30 N.
P: **Investigate with the lab.** Switch air resistance on and off for the same launch and compare the paths. Then find the best angle with drag, which is below 45°.
IX: projectile
T: Static friction | Friction as large as needed to stop sliding, up to a maximum of μ_{s}N.
T: Kinetic friction | Friction during sliding, f_{k} = μ_{k}N, usually with μ_{k} < μ_{s}.
T: Drag | A force opposing motion through a fluid that grows with speed.
SUM: Friction opposes relative sliding and is roughly independent of speed and contact area.
SUM: Drag is ≈ bv at low speed and ½ρC_{d}Av^{2} for most everyday objects.
SUM: Static friction isn't always μ_{s}N; that's only its maximum.
Q: Why does ABS braking stop cars faster? | Wheels keep rolling, using static friction (higher than kinetic) instead of skidding.
Q: How does high-speed drag depend on speed? | It's proportional to v^{2}.
M1#physics-u04-14-q1: A 10 kg block is pushed with 20 N; μ_{s} = 0.5 (g = 10). The friction force is: | 20 N | 50 N | 0 | 30 N | Static friction matches the push until it exceeds 50 N.
M2#physics-u04-14-q2: Doubling a car's speed multiplies the power needed to overcome drag by: | 8 | 2 | 4 | 16 | P = Fv ∝ v^{3}.
M2#physics-u04-14-q3: With air resistance, why is the best launch angle below 45°? | Drag shortens long, high flights most, so a flatter path loses less range | Drag adds a forward force on the ball at high angles | Gravity is weaker at higher angles of launch | Drag only acts on the way down, so lower is safer | The longer and faster the flight, the more energy drag removes, favouring flatter trajectories.
Q: What does friction oppose? | Relative sliding between surfaces.
Q: How large can static friction be? | As large as needed, up to a maximum μ_{s}N.
Q: How is kinetic friction calculated? | f_{k} = μ_{k}N, usually with μ_{k} less than μ_{s}.
Q: Where does friction come from microscopically? | Bonds and interlocking at the small true contact area, which is proportional to N.
Q: What kind of friction acts on a wheel rolling without slipping? | Static friction.
Q: What is the drag force at low speed for a small sphere? | F_{D} ≈ bv, with Stokes' b = 6πηr.
Q: What is the high-speed drag formula? | F_{D} = ½ρC_{d}Av^{2}.
Q: What number decides whether drag is viscous or turbulent? | The Reynolds number, Re = ρvL/η.
Q: What are typical drag coefficients of a car and a flat plate? | About 0.3 for a car and 1.2 for a flat plate.
Q: A stationary box is pushed with 30 N and doesn't move. What is the static friction? | Exactly 30 N, not μ_{s}N.
EXAM2#physics-u04-14-e1@1: Compare static and kinetic friction. | 3 | Static friction is as large as needed, up to a maximum, f_{s} ≤ μ_{s}N. Kinetic friction is f_{k} = μ_{k}N. Usually μ_{k} < μ_{s}. | Static friction: as large as needed, up to a maximum (f_{s} ≤ μ_{s}N) ; Kinetic friction f_{k} = μ_{k}N ; Usually μ_{k} < μ_{s} | Saying static friction is always μsN ; Saying kinetic friction is larger than static friction
EXAM2#physics-u04-14-e2@2: Calculate the force needed to start a 30 kg crate moving across a floor, and the force needed to keep it moving at constant speed, if μ_{s} = 0.6 and μ_{k} = 0.45. Take g = 9.8 m s^{-2}. | 4 | Start: μ_{s}mg = 0.6 × 30 × 9.8, so the force to start it moving is 176 N. Keep moving: μ_{k}mg = 0.45 × 30 × 9.8, so the force to keep it moving at constant speed is 132 N. | Start: μ_{s}mg ; Force to start it moving (176 N) ; Keep moving: μ_{k}mg ; Force to keep it moving at constant speed (132 N) | Using μ_{k} to find the starting force ; Forgetting to multiply the mass by g
EXAM3#physics-u04-14-e3@3: Compare linear and quadratic drag, and explain how the Reynolds number decides which applies. | 4 | At low speed, for small objects, drag is viscous, F_{D} ≈ bv. At high speed the flow is turbulent and F_{D} = ½ρC_{d}Av^{2}, which applies to most everyday objects. The Reynolds number Re = ρvL/η decides which regime applies. | Drag F_{D} ≈ bv at low speed for small objects (viscous) ; Drag F_{D} = ½ρC_{d}Av^{2} at high speed (turbulent) ; Most everyday objects have F_{D} = ½ρC_{d}Av^{2} ; The Reynolds number Re = ρvL/η decides which regime applies | Saying drag is independent of speed, like friction ; Swapping the two regimes

## Inclined planes
S: On a slope, resolve forces parallel and perpendicular to the surface. Gravity's component down the slope, mg sin θ, drives motion; its perpendicular component, mg cos θ, sets the normal force and therefore friction.
LV: Year 1 · Application
O: Calculate the components of gravity, mg sin θ and mg cos θ, parallel and perpendicular to a slope
O: Calculate acceleration and speed of a block sliding with friction
O: Determine μ_{s} = tan θ_{c} from the angle at which the block just slips
PRE: Friction and drag
H: Key results
E: a = g sin θ :: frictionless slope
E: a = g(sin θ − μ_{k} cos θ) :: sliding down with friction
E: tan θ = μ_{s} :: angle at which a block starts to slip
- Up the slope with friction: a = −g(sin θ + μ_{k} cos θ) while it moves up.
X: A block slides from rest down a 30° slope with μ_{k} = 0.2. Find its speed after 4.0 m (g = 9.8).
> a = 9.8(0.5 − 0.2 × 0.866) = 3.2 m s^{-2}
> v = √(2 × 3.2 × 4.0) = 5.1 m s^{-1}
D: phys-u04-slope-forces
H: Measuring μ
P: Tilt the slope until the block just slips: μ_{s} = tan θ_{c}. Then find the angle at which it slides at constant speed once started: μ_{k} = tan θ.
!: The normal force on a slope isn't mg; it's mg cos θ (plus any other perpendicular forces).
T: Slope | An inclined surface on which gravity has components mg sin θ along it and mg cos θ perpendicular.
T: Slip | A block starts to slip when tan θ = μ_{s}.
SUM: Gravity's component mg sin θ drives motion down a slope.
SUM: The perpendicular component mg cos θ sets the normal force and therefore friction.
SUM: On a frictionless slope a = g sin θ.
Q: What component of weight acts down a slope? | mg sin θ.
Q: How can you measure μ_{s} with a tilting ramp? | Increase the angle until the block just slips; μ_{s} = tan θ.
M1#physics-u04-15-q1: A block is at rest on a 20° slope. What is the friction force for m = 5 kg (g = 10)? | 17 N | 47 N | 50 N | 0 | mg sin 20° = 50 × 0.342.
M2#physics-u04-15-q2: On a frictionless slope, a heavier block's acceleration is: | The same as a lighter block's | Larger | Smaller | Zero | a = g sin θ, independent of mass.
Q: What is the acceleration down a frictionless slope? | a = g sin θ.
Q: What is the acceleration of a block sliding down a slope with friction? | a = g(sin θ − μ_{k} cos θ).
Q: What is the acceleration of a block sliding up a rough slope? | a = −g(sin θ + μ_{k} cos θ) while it moves up.
Q: Which component of weight sets the normal force on a slope? | mg cos θ.
Q: What angle makes a block start to slip? | tan θ = μ_{s}.
Q: How is μ_{k} found with a tilting ramp? | Find the angle at which the block slides at constant speed once started: μ_{k} = tan θ.
Q: A block slides from rest down a 30° slope with μ_{k} = 0.2. What is its acceleration? | About 3.2 m s^{-2}.
Q: What speed does that block reach after 4.0 m? | About 5.1 m s^{-1}.
Q: How should forces be resolved on a slope? | Parallel and perpendicular to the surface.
Q: What common mistake is made with the normal force on a slope? | Taking it as mg instead of mg cos θ plus any other perpendicular forces.
EXAM2#physics-u04-15-e1@1: Calculate the components of the weight of a 5.0 kg block on a 25° slope, parallel and perpendicular to the slope. Take g = 9.8 m s^{-2}. | 3 | Gravity's component down the slope is mg sin θ = 49 × 0.423 = 20.7 N. Its perpendicular component is mg cos θ = 49 × 0.906 = 44.4 N. The normal force is mg cos θ, not mg. | Component down the slope mg sin θ (20.7 N) ; Perpendicular component mg cos θ (44.4 N) ; Normal force is mg cos θ, not mg | Swapping sin and cos ; Taking the normal force as mg
EXAM3#physics-u04-15-e2@2: Calculate the speed of a block that slides from rest 3.0 m down a 40° slope with μ_{k} = 0.25. Take g = 9.8 m s^{-2}. | 3 | Sliding down with friction a = g(sin θ − μ_{k} cos θ) = 9.8(0.643 − 0.25 × 0.766) = 4.42 m s^{-2}. The speed after 3.0 m is v = √(2as) = √(2 × 4.42 × 3.0), so the speed is 5.15 m s^{-1}. | Sliding down with friction a = g(sin θ − μ_{k} cos θ) ; Speed after 3.0 m from v = √(2as) ; Speed (5.15 m s^{-1}) | Adding the friction term instead of subtracting it ; Using the normal force as mg
EXAM2#physics-u04-15-e3@3: Describe how a tilting slope is used to measure the coefficients of static and kinetic friction. | 2 | Tilt the slope until the block just slips: μ_{s} = tan θ_{c}. Then find the angle at which it slides at constant speed once started: μ_{k} = tan θ. | Tilt the slope until the block just slips (μ_{s} = tan θ_{c}) ; Find the angle at which it slides at constant speed once started (μ_{k} = tan θ) ; Angle at which a block starts to slip gives tan θ = μ_{s} | Using sin θ instead of tan θ ; Measuring both coefficients at the same angle

## Circular motion
S: An object moving in a circle constantly changes direction, so it accelerates towards the centre even at constant speed. Angular quantities describe the motion neatly, and a net inward force is needed to sustain it.
LV: Year 1 · Application
O: Use angular velocity, period and frequency to describe circular motion
O: Calculate the minimum speed at the top of a vertical circle
O: Apply energy conservation to relate speeds at the top and bottom of a loop
PRE: Acceleration
H: Quantities
E: ω = dθ/dt = 2π/T = 2πf :: angular velocity
E: v = ωr :: linear speed
E: a = v^{2}/r = ω^{2}r :: centripetal acceleration
- Period T, frequency f = 1/T; angles in radians.
- Non-uniform circular motion has a tangential acceleration rα too.
H: Vertical circles
- At the top of a loop the net inward force is mg + N (or mg + T); at the bottom N − mg.
- Minimum speed at the top to stay in contact: v = √(gr).
- Energy conservation links speeds at top and bottom: v_{bottom}^{2} = v_{top}^{2} + 4gr.
X: A 0.2 kg ball whirls on a 0.5 m string in a vertical circle. What is the minimum speed at the top, and the tension at the bottom?
> v_{top} = √(9.8 × 0.5) = 2.21 m s^{-1}
> v_{bottom}^{2} = 4.9 + 19.6 = 24.5; T = mg + mv^{2}/r = 1.96 + 9.8 = 11.8 N
D: phys-u04-vertical-circle-bottom
!: Circular motion at constant speed is still accelerated motion; there must be a net force.
T: Angular velocity | ω = dθ/dt = 2π/T = 2πf.
T: Centripetal acceleration | a = v^{2}/r = ω^{2}r, directed towards the centre.
SUM: An object moving in a circle accelerates towards the centre even at constant speed.
SUM: The minimum speed at the top of a loop to stay in contact is √(gr).
SUM: Circular motion at constant speed still needs a net force.
Q: What is the minimum speed at the top of a vertical circle of radius r? | √(gr).
Q: How are v and ω related? | v = ωr.
M1#physics-u04-16-q1: A wheel turns at 600 rpm. Its angular velocity is: | 63 rad s^{-1} | 10 rad s^{-1} | 600 rad s^{-1} | 3770 rad s^{-1} | 10 rev/s × 2π.
M2#physics-u04-16-q2: In a loop-the-loop, the normal force is largest at: | The bottom | The top | The sides | It's constant | At the bottom N must exceed mg to provide the inward force.
Q: Why does an object in uniform circular motion accelerate? | Its direction constantly changes, so its velocity changes.
Q: What is angular velocity? | ω = dθ/dt = 2π/T = 2πf.
Q: What is centripetal acceleration in terms of ω? | a = ω^{2}r.
Q: What units are angles measured in for circular motion? | Radians.
Q: What extra acceleration does non-uniform circular motion have? | A tangential acceleration rα.
Q: What is the net inward force at the top of a loop? | mg + N, or mg + T for a string.
Q: What is the net inward force at the bottom of a loop? | N − mg.
Q: How are speeds at the top and bottom of a vertical circle linked? | v_{bottom}^{2} = v_{top}^{2} + 4gr, by energy conservation.
Q: A 0.2 kg ball on a 0.5 m string is at minimum speed at the top. What is the tension at the bottom? | About 11.8 N.
Q: Does circular motion at constant speed need a net force? | Yes, because it is accelerated motion.
EXAM2#physics-u04-16-e1@1: Calculate the angular velocity and linear speed of an object moving in a circle of radius 0.40 m with a period of 0.50 s. | 3 | The angular velocity is ω = 2π/T = 2π/0.50 = 12.6 rad s^{-1}. The linear speed is v = ωr = 12.6 × 0.40, so the linear speed is 5.0 m s^{-1}. | Angular velocity ω = 2π/T (12.6 rad s^{-1}) ; Linear speed v = ωr ; Linear speed (5.0 m s^{-1}) | Using ω = 2πT ; Using degrees instead of radians
EXAM2#physics-u04-16-e2@2: Calculate the minimum speed at the top of a vertical loop of radius 8.0 m for a car to stay in contact with the track. Take g = 9.8 m s^{-2}. | 3 | At the top of a loop the net inward force is mg + N. The minimum speed at the top to stay in contact is v = √(gr), when N is zero. So the minimum speed is √(9.8 × 8.0) = 8.9 m s^{-1}. | At the top of a loop the net inward force is mg + N ; Minimum speed at the top to stay in contact v = √(gr) ; Minimum speed (8.9 m s^{-1}) | Using N − mg at the top ; Forgetting the square root
EXAM3#physics-u04-16-e3@3: Calculate the speed at the bottom of the same loop of radius 8.0 m when the car has the minimum speed of 8.9 m s^{-1} at the top. Take g = 9.8 m s^{-2}. | 3 | Energy conservation links speeds at top and bottom: v_{bottom}^{2} = v_{top}^{2} + 4gr = 78.4 + 4 × 9.8 × 8.0 = 392. So the speed at the bottom is 19.8 m s^{-1}. | Energy conservation links speeds at top and bottom ; v_{bottom}^{2} = v_{top}^{2} + 4gr ; Speed at the bottom (19.8 m s^{-1}) | Using 2gr instead of 4gr, since the height fallen is the diameter ; Forgetting to take the square root

## Centripetal acceleration and force
S: Centripetal means "centre-seeking": the acceleration v^{2}/r towards the centre of a circular path, and the net force mv^{2}/r that causes it. That force is always provided by real forces: tension, gravity, friction, normal force, magnetism.
LV: Year 1 · Application
O: Derive a = v^{2}/r from the turning velocity vector
O: Identify the real forces that provide the centripetal force in examples
O: Calculate the speed for a banked curve with no friction
PRE: Circular motion
H: Derivation
P: In time Δt the velocity vector turns through Δθ = vΔt/r, so |Δv| = vΔθ = v^{2}Δt/r, pointing towards the centre. Dividing by Δt gives a = v^{2}/r.
E: F_{c} = mv^{2}/r = mω^{2}r
H: Examples
- Car on a flat bend: friction, v_{max} = √(μ_{s}gr).
- Banked track (no friction): tan θ = v^{2}/(rg).
- Satellite: gravity, GMm/r^{2} = mv^{2}/r.
- Conical pendulum: horizontal component of tension.
- Charged particle in B: qvB = mv^{2}/r, so r = mv/(qB).
X: At what speed does a 15° banked curve of radius 100 m need no friction?
> v = √(rg tan θ) = √(100 × 9.8 × 0.268) = 16 m s^{-1} (58 km h^{-1})
D: phys-u04-banked-curve
!: Don't add mv^{2}/r as an extra force on the free-body diagram; set the sum of real inward forces equal to mv^{2}/r.
T: Centripetal | Centre-seeking: the acceleration v^{2}/r and net force mv^{2}/r towards the centre of a circular path.
T: Banked track | A tilted curve where, with no friction, tan θ = v^{2}/(rg).
SUM: The centripetal force is always provided by real forces such as tension, gravity or friction.
SUM: On a flat bend friction supplies it; for a satellite, gravity; for a conical pendulum, the horizontal component of tension.
SUM: Don't add mv^{2}/r as an extra force on the free-body diagram.
Q: What provides the centripetal force for a satellite? | Gravity.
Q: What is the design speed of a frictionless banked curve? | v = √(rg tan θ).
M1#physics-u04-17-q1: A 1000 kg car takes a 50 m radius bend at 10 m s^{-1}. The friction needed is: | 2000 N | 200 N | 500 N | 20 000 N | mv^{2}/r = 1000 × 100/50.
M2#physics-u04-17-q2: Doubling the speed on a bend multiplies the required centripetal force by: | 4 | 2 | √2 | 8 | ∝ v^{2}.
Q: What does centripetal mean? | Centre-seeking.
Q: What is the centripetal force in terms of ω? | F_{c} = mω^{2}r.
Q: How is a = v^{2}/r derived? | The velocity turns through Δθ = vΔt/r, so Δv = v^{2}Δt/r towards the centre; divide by Δt.
Q: What is the maximum speed of a car on a flat bend? | v_{max} = √(μ_{s}gr), with friction providing the centripetal force.
Q: What is the condition for a frictionless banked track? | tan θ = v^{2}/(rg).
Q: What provides the centripetal force in a conical pendulum? | The horizontal component of the tension.
Q: What is the radius of a charged particle's path in a magnetic field? | r = mv/(qB).
Q: What equation describes a satellite's circular orbit? | GMm/r^{2} = mv^{2}/r.
Q: What speed suits a 15° banked curve of radius 100 m without friction? | About 16 m s^{-1} (58 km h^{-1}).
Q: How should mv^{2}/r be used in a force problem? | Set the sum of the real inward forces equal to mv^{2}/r; don't add it as an extra force.
EXAM3#physics-u04-17-e1@1: Outline how a = v^{2}/r is derived from the turning velocity vector. | 3 | In time Δt the velocity vector turns through Δθ = vΔt/r. So |Δv| = vΔθ = v^{2}Δt/r, pointing towards the centre. Dividing by Δt gives a = v^{2}/r. | The velocity vector turns through Δθ = vΔt/r ; |Δv| = vΔθ = v^{2}Δt/r, pointing towards the centre ; Dividing by Δt gives a = v^{2}/r | Saying the change in velocity points along the path ; Leaving out the step that divides by Δt
EXAM2#physics-u04-17-e2@2: Identify the real force that provides the centripetal force for a car on a flat bend, a satellite in orbit, a conical pendulum and a charged particle in a magnetic field. | 4 | Car on a flat bend: friction. Satellite: gravity. Conical pendulum: the horizontal component of tension. Charged particle in B: the magnetic force qvB. | Car on a flat bend: friction ; Satellite: gravity ; Conical pendulum: horizontal component of tension ; Charged particle in B: qvB | Naming centripetal force itself as the force ; Giving all the tension for the conical pendulum
EXAM2#physics-u04-17-e3@3: Calculate the speed at which a car can go round a 20° banked curve of radius 80 m with no friction. Take g = 9.8 m s^{-2}. | 3 | For a banked track with no friction, tan θ = v^{2}/(rg). So the speed is v = √(rg tan θ) = √(80 × 9.8 × 0.364), and the speed is 16.9 m s^{-1}. | Banked track with no friction tan θ = v^{2}/(rg) ; Speed v = √(rg tan θ) ; Speed (16.9 m s^{-1}) | Using sin θ instead of tan θ ; Forgetting the square root

## Work and energy
S: Work is energy transferred by a force acting through a displacement. The work–energy theorem says the net work on an object equals its change in kinetic energy, which often solves problems without needing the time.
LV: Year 1 · Foundation
O: Calculate work done by a constant force and by a varying force
O: Apply the work–energy theorem to find a change in kinetic energy
O: Explain why centripetal force does no work
PRE: Newton's laws of motion
H: Definitions
E: W = F·s = Fs cos θ :: constant force
E: W = ∫F·dr :: varying force: area under F–x graph
E: W_{net} = ΔKE :: work–energy theorem
- Work is positive when force has a component along the motion, negative when against, zero when perpendicular (centripetal force does no work).
- Unit: joule, 1 J = 1 N m.
H: Energy
P: Energy is conserved and comes in many stores (kinetic, gravitational, elastic, thermal, chemical, nuclear). Work and heating are the two ways energy moves between systems.
X: A 1500 kg car accelerates from 10 to 20 m s^{-1}. How much net work is done?
> ΔKE = ½ × 1500 × (400 − 100) = 225 kJ
!: Holding a heavy bag still does no mechanical work on it (no displacement), even though your muscles use chemical energy.
T: Work | Energy transferred by a force acting through a displacement, W = Fs cos θ.
T: Work–energy theorem | The net work on an object equals its change in kinetic energy.
SUM: Work is energy transferred by a force acting through a displacement.
SUM: Work is positive along the motion, negative against it and zero when perpendicular.
SUM: Work and heating are the two ways energy moves between systems.
Q: Why does a centripetal force do no work? | It is perpendicular to the velocity at every instant.
Q: State the work–energy theorem. | The net work done on an object equals its change in kinetic energy.
M1#physics-u04-18-q1: A 50 N force pulls a sledge 10 m at 60° to the ground. Work done: | 250 J | 500 J | 433 J | 0 | 50 × 10 × cos 60°.
M2#physics-u04-18-q2: Friction does −200 J of work on a sliding box. This means: | 200 J of kinetic energy is transferred away (mostly to heating) | The box gains 200 J | No energy is transferred | Momentum is lost but not energy | Negative work removes energy from the box.
Q: What is work? | Energy transferred by a force acting through a displacement.
Q: How is work calculated for a constant force? | W = F·s = Fs cos θ.
Q: How is work found for a varying force? | W = ∫F·dr, the area under the force-displacement graph.
Q: When is work negative? | When the force has a component against the motion.
Q: What is a joule in base terms? | 1 J = 1 N m.
Q: What are the two ways energy moves between systems? | Work and heating.
Q: Name four energy stores. | Kinetic, gravitational, elastic, thermal, chemical or nuclear.
Q: A 1500 kg car accelerates from 10 to 20 m s^{-1}. How much net work is done? | 225 kJ.
Q: Does holding a heavy bag still do mechanical work on it? | No, because there is no displacement, though your muscles use chemical energy.
Q: Why is the work-energy theorem useful? | It often solves problems without needing the time.
EXAM2#physics-u04-18-e1@1: Calculate the work done by a 40 N force pulling a sledge 25 m along level ground, when the force is at 30° to the horizontal. | 2 | The work done by a constant force is W = Fs cos θ = 40 × 25 × cos 30°. So the work done is 866 J. | Work done by a constant force W = Fs cos θ ; Work done (866 J) | Using sin θ instead of cos θ ; Multiplying force by distance without the angle
EXAM2#physics-u04-18-e2@2: Calculate the net work done on a 1200 kg car that slows from 25 m s^{-1} to 10 m s^{-1}. | 3 | By the work–energy theorem the net work equals the change in kinetic energy, W_{net} = ΔKE. ΔKE = ½ × 1200 × (100 − 625). So the net work is negative, −315 kJ, because the net force is against the motion. | Work–energy theorem: net work equals the change in kinetic energy ; Change in kinetic energy ΔKE = ½m(v^{2} − u^{2}) ; Net work is negative (−315 kJ) | Squaring the difference of the speeds instead of the difference of the squares ; Giving a positive value
EXAM3#physics-u04-18-e3@3: Explain why the centripetal force on a satellite in a circular orbit does no work on it. | 3 | Work is W = Fs cos θ. The centripetal force is perpendicular to the motion, and work is zero when the force is perpendicular. So the work is zero and, by W_{net} = ΔKE, the kinetic energy doesn't change. | Work W = Fs cos θ ; Centripetal force is perpendicular to the motion ; → So work is zero, and the kinetic energy doesn't change | Saying the force does work because the satellite moves ; Not linking the perpendicular force to zero work

## Kinetic and potential energy
S: Kinetic energy is energy of motion; potential energy is energy stored by position or configuration in a field or a deformed body. Converting between them, with total energy conserved, is behind falling, swinging, bouncing and orbiting.
LV: Year 1 · Application
O: Calculate kinetic, gravitational and elastic potential energy
O: Use energy conservation to find the speed of a falling object
O: Interpret a potential energy curve, its equilibria and turning points
PRE: Work and energy
H: Formulas
E: KE = ½mv^{2} = p^{2}/(2m)
E: ΔU = mgΔh :: near Earth's surface
E: U = −GMm/r :: general gravitational PE (zero at infinity)
E: U = ½kx^{2} :: elastic PE of a spring
E: F = −dU/dx :: force from potential energy
H: Potential energy curves
- Equilibria where dU/dx = 0: minima are stable, maxima unstable.
- A particle with total energy E is confined where U(x) ≤ E; turning points are where U = E.
X: A 0.5 kg ball is dropped from 20 m. Find its speed just before landing (no drag, g = 9.8).
> mgh = ½mv^{2} ⇒ v = √(2gh) = √392 = 19.8 m s^{-1}
D: phys-u04-energy-exchange
!: Only changes in potential energy matter; the zero point is a free choice, but use the same one throughout a problem.
T: Kinetic energy | Energy of motion, ½mv^{2} = p^{2}/(2m).
T: Potential energy | Energy stored by position or configuration in a field or a deformed body.
T: Turning points | Positions where U = E, bounding the region a particle can reach.
SUM: Converting between kinetic and potential energy, with total energy conserved, is behind falling, swinging and orbiting.
SUM: Force is F = −dU/dx; minima of U are stable and maxima unstable.
SUM: Only changes in potential energy matter, so use the same zero throughout.
Q: How is force related to the potential energy curve? | F = −dU/dx: force points downhill on the U(x) curve.
Q: What is the elastic energy stored in a spring stretched by x? | ½kx^{2}.
M1#physics-u04-19-q1: Doubling a car's speed multiplies its kinetic energy by: | 4 | 2 | √2 | 8 | ∝ v^{2}.
M2#physics-u04-19-q2: A spring (k = 200 N m^{-1}) is compressed 0.1 m and launches a 0.05 kg ball. Launch speed? | 6.3 m s^{-1} | 20 m s^{-1} | 2 m s^{-1} | 40 m s^{-1} | ½kx^{2} = 1 J = ½mv^{2} ⇒ v = √40.
Q: What is kinetic energy in terms of momentum? | KE = p^{2}/(2m).
Q: What is the change in gravitational PE near Earth's surface? | ΔU = mgΔh.
Q: What is the general gravitational potential energy? | U = −GMm/r, zero at infinity.
Q: Where are the equilibrium points on a potential energy curve? | Where dU/dx = 0.
Q: Which equilibria on a U(x) curve are stable? | Minima are stable; maxima are unstable.
Q: Where are the turning points of a particle with total energy E? | Where U(x) = E.
Q: Where is a particle with total energy E confined? | To the region where U(x) is no more than E.
Q: A 0.5 kg ball falls 20 m without drag. What speed does it reach? | About 19.8 m s^{-1}.
Q: Does the choice of potential energy zero matter? | No, only changes matter, but use the same zero throughout a problem.
Q: What is potential energy? | Energy stored by position or configuration in a field or a deformed body.
EXAM2#physics-u04-19-e1@1: Calculate the elastic potential energy of a spring with k = 200 N m^{-1} stretched by 0.15 m, and the kinetic energy of a 0.40 kg ball moving at 6.0 m s^{-1}. | 4 | The elastic PE of a spring is U = ½kx^{2} = ½ × 200 × 0.0225, so the elastic PE is 2.25 J. The kinetic energy is KE = ½mv^{2} = ½ × 0.40 × 36, so the kinetic energy is 7.2 J. | Elastic PE of a spring U = ½kx^{2} ; Elastic PE (2.25 J) ; Kinetic energy KE = ½mv^{2} ; Kinetic energy (7.2 J) | Forgetting to square the extension ; Forgetting the half
EXAM2#physics-u04-19-e2@2: Calculate the speed just before landing of a 0.20 kg stone dropped from 45 m, ignoring drag. Take g = 9.8 m s^{-2}. | 3 | With total energy conserved, mgh = ½mv^{2}. So the speed is v = √(2gh) = √(2 × 9.8 × 45). The speed just before landing is 29.7 m s^{-1}. | Total energy conserved: mgh = ½mv^{2} ; Speed v = √(2gh) ; Speed just before landing (29.7 m s^{-1}) | Forgetting the square root ; Thinking the mass is needed for the answer
EXAM3#physics-u04-19-e3@3: Explain how a potential energy curve U(x) shows the equilibria and turning points of a particle with total energy E. | 4 | Equilibria are where dU/dx = 0, since F = −dU/dx. Minima are stable and maxima unstable. A particle with total energy E is confined where U(x) ≤ E. Turning points are where U = E. | Equilibria where dU/dx = 0 ; Minima are stable, maxima unstable ; Particle with total energy E is confined where U(x) ≤ E ; Turning points are where U = E | Calling a maximum stable ; Saying turning points are where U is a minimum

## Conservative and non-conservative forces
S: A conservative force does work that depends only on start and end points, so a potential energy can be defined for it. Non-conservative forces like friction depend on the path and turn mechanical energy into thermal energy.
LV: Year 1 · Application
O: Distinguish conservative and non-conservative forces using the closed-loop test
O: Calculate the final speed of a block on a slope with friction using energy
O: Explain where mechanical energy goes when friction acts
PRE: Kinetic and potential energy
H: Tests for conservative forces
- Work around any closed loop is zero: ∮F·dr = 0.
- Equivalent: F = −∇U, or ∇ × F = 0.
- Conservative: gravity, electrostatic forces, ideal springs.
- Non-conservative: friction, drag, a motor's push.
E: ΔKE + ΔU = W_{nc} :: mechanical energy changes only by the work of non-conservative forces
X: A 2.0 kg block slides 5.0 m down a 30° slope with friction 4.0 N, starting from rest. Find its final speed.
> mgh = 2 × 9.8 × 2.5 = 49 J; friction work = −20 J
> ½mv^{2} = 29 J ⇒ v = 5.4 m s^{-1}
D: phys-u04-slope-energy
P: Even friction is conservative at the atomic level; mechanical energy isn't lost, it spreads into many microscopic degrees of freedom (heat) where we can't easily recover it.
!: Magnetic forces do no work (F ⊥ v) but aren't described by a potential energy in the usual sense; "zero work" and "conservative" are different properties.
T: Conservative force | A force whose work depends only on start and end points, so a potential energy can be defined.
T: Non-conservative | Forces like friction and drag whose work depends on the path.
SUM: Work by a conservative force around any closed loop is zero.
SUM: Mechanical energy changes only by the work of non-conservative forces.
SUM: Zero work and conservative are different properties.
Q: How can you tell if a force is conservative? | The work round any closed path is zero (equivalently its curl is zero).
Q: Why can't friction have a potential energy? | The work it does depends on the path taken, not just the end points.
M1#physics-u04-20-q1: Which force is non-conservative? | Air resistance | Gravity | Spring force | Electrostatic force | Drag depends on path and speed.
M2#physics-u04-20-q2: A ball thrown up returns to your hand slower than it left. This shows: | A non-conservative force (drag) acted | Gravity is non-conservative | Energy isn't conserved | Momentum was conserved | Drag removed mechanical energy.
Q: What is a conservative force? | One whose work depends only on the start and end points, so a potential energy can be defined.
Q: Give three conservative forces. | Gravity, electrostatic forces and ideal springs.
Q: Give three non-conservative forces. | Friction, drag and a motor's push.
Q: How is a conservative force related to its potential? | F = −∇U.
Q: What changes mechanical energy? | Only the work done by non-conservative forces: ΔKE + ΔU = W_{nc}.
Q: A 2.0 kg block slides 5.0 m down a 30° slope against 4.0 N friction. What is its final speed? | About 5.4 m s^{-1}.
Q: What does friction do to mechanical energy? | It turns it into thermal energy.
Q: Is mechanical energy truly lost to friction at the atomic level? | No. It spreads into many microscopic degrees of freedom as heat, where it's hard to recover.
Q: Do magnetic forces do work? | No, because the force is perpendicular to the velocity.
Q: Are zero work and conservative the same property? | No. Magnetic forces do no work but aren't described by a usual potential energy.
EXAM2#physics-u04-20-e1@1: Compare conservative and non-conservative forces, using the closed-loop test. | 3 | A conservative force does work that depends only on start and end points, so work around any closed loop is zero, as for gravity. A non-conservative force depends on the path, like friction. | Conservative force does work that depends only on start and end points ; Work around any closed loop is zero ; Non-conservative forces like friction depend on the path | Saying any force that does no work is conservative ; Giving friction as conservative
EXAM3#physics-u04-20-e2@2: Calculate the final speed of a 4.0 kg block that slides 6.0 m from rest down a 30° slope against a friction force of 10 N. Take g = 9.8 m s^{-2}. | 4 | Mechanical energy changes only by the work of non-conservative forces, ΔKE + ΔU = W_{nc}. The block drops 3.0 m, so mgh = 4.0 × 9.8 × 3.0 = 117.6 J. The friction work is −10 × 6.0 = −60 J. So ½mv^{2} = mgh + friction work = 57.6 J, and the final speed is 5.4 m s^{-1}. | Mechanical energy changes only by the work of non-conservative forces ; Friction work (−60 J) ; ½mv^{2} = mgh + friction work (57.6 J) ; Final speed (5.4 m s^{-1}) | Using the slope length 6.0 m as the height ; Adding the friction work instead of subtracting it
EXAM2#physics-u04-20-e3@3: Explain where mechanical energy goes when friction acts. | 3 | Friction turns mechanical energy into thermal energy. Even friction is conservative at the atomic level, so mechanical energy isn't lost. It spreads into many microscopic degrees of freedom (heat), where we can't easily recover it. | Friction turns mechanical energy into thermal energy ; Mechanical energy isn't lost ; → It spreads into many microscopic degrees of freedom (heat), where we can't easily recover it | Saying the energy is destroyed ; Not linking the spreading into microscopic degrees of freedom to why it can't be recovered

## Power and efficiency
S: Power is the rate of transferring energy or doing work. Efficiency is the fraction of input energy that ends up in the useful form; the rest is "wasted", usually as heat.
LV: Year 1 · Application
O: Calculate power as the rate of doing work and as P = F·v
O: Calculate the efficiency of a device
O: Explain why efficiency can't exceed 100%
PRE: Work and energy
H: Formulas
E: P = dW/dt = E/t
E: P = F·v :: power delivered by a force on a moving object
E: η = useful output/total input (× 100%)
- 1 W = 1 J s^{-1}; 1 kWh = 3.6 MJ; 1 horsepower ≈ 746 W.
- Typical efficiencies: electric motor 85–95%, car engine 25–35%, LED 40%, solar cell 20%, human muscle ~25%.
X: A 1200 kg car climbs a 5% slope at a steady 20 m s^{-1} against 400 N of drag. Find the power output.
> Force along slope = mg sin θ + drag = 1200 × 9.8 × 0.05 + 400 = 988 N
> P = Fv = 988 × 20 ≈ 20 kW
H: Limits
P: No device is 100% efficient for converting heat to work; the Carnot limit 1 − T_{c}/T_{h} applies to heat engines. Electrical and mechanical conversions can approach 100% but never reach it.
!: Efficiency can't exceed 100%. Heat pumps quoting "300%" use a coefficient of performance, moving heat rather than creating it.
T: Power | The rate of transferring energy or doing work, P = dW/dt.
T: Efficiency | The fraction of input energy that ends up in the useful form.
SUM: Power is the rate of transferring energy; 1 W = 1 J s^{-1}.
SUM: The Carnot limit 1 − T_{c}/T_{h} applies to heat engines.
SUM: Heat pumps quoting 300% use a coefficient of performance, moving heat rather than creating it.
Q: How is the power delivered by a force on a moving object found? | P = F·v.
Q: What happens to the "wasted" energy in machines? | Mostly it's transferred to thermal energy in the surroundings.
M1#physics-u04-21-q1: A 60 kg person climbs 3.0 m of stairs in 4.0 s. Power? | 441 W | 45 W | 180 W | 1764 W | mgh/t = 60 × 9.8 × 3/4.
M2#physics-u04-21-q2: A motor takes 500 W and lifts 20 kg at 2.0 m s^{-1}. Efficiency? | 78% | 40% | 100% | 92% | Useful power mgv = 392 W.
Q: What is power? | The rate of transferring energy or doing work.
Q: What is efficiency? | The fraction of input energy that ends up in the useful form.
Q: How many joules are in 1 kWh? | 3.6 MJ.
Q: About how many watts is 1 horsepower? | About 746 W.
Q: What is the typical efficiency of a car engine? | About 25 to 35%.
Q: What is the typical efficiency of an electric motor? | About 85 to 95%.
Q: A 1200 kg car climbs a 5% slope at 20 m s^{-1} against 400 N drag. What power is needed? | About 20 kW.
Q: What limits the efficiency of a heat engine? | The Carnot limit, 1 − T_{c}/T_{h}.
Q: How can a heat pump quote 300%? | It uses a coefficient of performance, moving heat rather than creating it.
Q: Can any machine be 100% efficient? | No. Electrical and mechanical conversions can approach 100% but never reach it.
EXAM3#physics-u04-21-e1@1: Calculate the power output of a 900 kg car climbing a slope with sin θ = 0.04 at a steady 15 m s^{-1} against 300 N of drag. Take g = 9.8 m s^{-2}. | 3 | Force along slope = mg sin θ + drag = 900 × 9.8 × 0.04 + 300 = 653 N. Power P = Fv = 653 × 15, so the power output is 9.8 kW. | Force along slope = mg sin θ + drag (653 N) ; Power P = Fv ; Power output (9.8 kW) | Ignoring the component of the weight along the slope ; Using mg rather than mg sin θ
EXAM2#physics-u04-21-e2@2: Calculate the efficiency of a motor that takes in 2000 J and gives out 1700 J of useful work. | 2 | Efficiency η = useful output/total input = 1700/2000. So the efficiency is 85%. | η = useful output/total input ; Efficiency (85%) | Dividing the input by the output ; Giving the wasted fraction instead of the useful one
EXAM2#physics-u04-21-e3@3: Explain why efficiency can't exceed 100%, and why a heat pump can still quote 300%. | 3 | Efficiency is the fraction of input energy that ends up in the useful form. So the useful output can't be more than the total input, and efficiency can't exceed 100%. Heat pumps quoting 300% use a coefficient of performance, moving heat rather than creating it. | Efficiency is the fraction of input energy that ends up in the useful form ; → So the useful output can't exceed the total input ; Heat pumps use a coefficient of performance, moving heat rather than creating it | Saying the heat pump creates energy ; Not linking the fraction of input energy to the 100% limit

## Momentum and impulse
S: Momentum p = mv measures the quantity of motion. A force changes momentum, and the total change is the impulse: force times time. Spreading a collision over a longer time reduces the force: that's how airbags, crumple zones and bent knees work.
LV: Year 1 · Application
O: Apply the impulse–momentum theorem to find an average force
O: Explain how spreading a collision over a longer time reduces the force
O: Calculate the momentum change when a ball bounces back
PRE: Newton's laws of motion
H: Definitions
E: p = mv
E: J = ∫F dt = Δp :: impulse–momentum theorem
E: F_{avg} = Δp/Δt
- Area under a force–time graph = impulse.
- Momentum is a vector; direction changes count (a ball bouncing back has Δp = 2mv).
X: A 0.15 kg ball at 30 m s^{-1} is caught and stopped in 0.05 s. Find the average force. If the catcher's hands move back to stop it in 0.20 s?
> Δp = 4.5 kg m s^{-1}
> F = 4.5/0.05 = 90 N; with 0.20 s, F = 22.5 N
D: phys-u04-impulse-time
!: Bouncing back produces a larger momentum change (and force) than stopping: Δp = m(v_{f} − v_{i}) with signs.
P: **Investigate with the lab.** Run a sticky collision and read the momentum of each glider before and after. Work out the impulse on each glider: it is the change in its momentum.
IX: collisions
T: Momentum | p = mv, the quantity of motion; a vector.
T: Impulse | J = ∫F dt = Δp, the area under a force–time graph.
SUM: A force changes momentum, and the total change is the impulse.
SUM: Airbags, crumple zones and bent knees spread a collision over a longer time.
SUM: Bouncing back produces a larger momentum change than stopping.
Q: What is impulse? | The product of force and time (∫F dt), equal to the change in momentum.
Q: How do crumple zones reduce injury? | They increase the collision time, reducing the average force for the same momentum change.
M1#physics-u04-22-q1: A 0.1 kg ball hits a wall at 10 m s^{-1} and rebounds at 10 m s^{-1}. Momentum change? | 2 kg m s^{-1} | 0 | 1 kg m s^{-1} | 20 kg m s^{-1} | 0.1 × (10 − (−10)).
M2#physics-u04-22-q2: A force–time graph is a triangle of peak 400 N and duration 0.02 s. Impulse? | 4 N s | 8 N s | 400 N s | 2 N s | Area = ½ × 0.02 × 400.
M2#physics-u04-22-q3: Glider A's momentum changes by −0.6 kg m/s in a collision. What is the change in glider B's momentum? | +0.6 kg m/s | −0.6 kg m/s | 0 kg m/s | It can't be known without the masses | By Newton's third law the impulses are equal and opposite, so B gains what A loses.
Q: What is momentum? | p = mv, the quantity of motion.
Q: What is the impulse-momentum theorem? | J = ∫F dt = Δp.
Q: How is average force found from a momentum change? | F_{avg} = Δp/Δt.
Q: What does the area under a force-time graph give? | The impulse.
Q: What is the momentum change of a ball bouncing straight back at the same speed? | 2mv.
Q: A 0.15 kg ball at 30 m s^{-1} is stopped in 0.05 s. What is the average force? | 90 N.
Q: How does moving your hands back when catching help? | It increases the stopping time, so the same momentum change needs less force.
Q: Give three examples that spread a collision over a longer time. | Airbags, crumple zones and bent knees.
Q: Why does bouncing produce more force than stopping? | The momentum change is larger, since the velocity reverses.
Q: Is momentum a scalar or a vector? | A vector, so direction changes count.
EXAM2#physics-u04-22-e1@1: Calculate the average force needed to stop a 0.40 kg ball moving at 15 m s^{-1} in 0.08 s. | 3 | The momentum change is Δp = 0.40 × 15 = 6.0 kg m s^{-1}. The average force is F_{avg} = Δp/Δt = 6.0/0.08. So the average force is 75 N. | Momentum change Δp (6.0 kg m s^{-1}) ; Average force F_{avg} = Δp/Δt ; Average force (75 N) | Multiplying by the time instead of dividing ; Using the speed instead of the momentum
EXAM2#physics-u04-22-e2@2: Explain how bending your knees on landing reduces the force on your legs. | 3 | The impulse, force times time, equals the change in momentum, J = Δp. The momentum change is fixed by the landing. Spreading the collision over a longer time reduces the force, since the average force F_{avg} = Δp/Δt. | Impulse is force times time, equal to the change in momentum ; Average force F_{avg} = Δp/Δt ; → Spreading the collision over a longer time reduces the force | Saying bending the knees reduces the momentum change ; Not linking the longer time to the smaller force
EXAM3#physics-u04-22-e3@3: Calculate the momentum change of a 0.060 kg ball that hits a wall at 20 m s^{-1} and bounces straight back at 15 m s^{-1}. | 3 | Momentum is a vector, so direction changes count. Δp = m(v_{f} − v_{i}) with signs = 0.060 × (−15 − 20). So the momentum change is 2.1 kg m s^{-1} away from the wall. | Momentum is a vector, direction changes count ; Δp = m(v_{f} − v_{i}) with signs ; Momentum change (2.1 kg m s^{-1}, away from the wall) | Subtracting the speeds to give 0.3 kg m s^{-1} ; Ignoring the change of direction

## Conservation of momentum
S: If no net external force acts on a system, its total momentum is constant. This follows from Newton's third law (internal forces cancel in pairs) and, more deeply, from the uniformity of space.
LV: Year 1 · Application
O: State the conservation of momentum for an isolated system
O: Calculate the recoil of a rifle when a bullet is fired from rest
O: Explain why momentum is conserved using Newton's third law and Noether's theorem
PRE: Momentum and impulse
H: The law
E: Σp_{initial} = Σp_{final} :: isolated system
- Holds in collisions, explosions, recoil, rocket propulsion and particle decays.
- Short collisions: external forces like gravity or friction act only briefly, so momentum is almost conserved during impact.
- Applies to each component separately: in 2D you get two equations.
X: A 50 g bullet fired at 400 m s^{-1} from a 4.0 kg rifle. Find the recoil speed.
> 0 = 0.05 × 400 + 4.0v
> v = −5.0 m s^{-1} (backwards)
H: Why it's conserved
P: Internal forces come in third-law pairs, so their impulses cancel in the total. Noether's theorem gives the deeper reason: the laws of physics are the same everywhere in space.
!: Momentum is conserved only for the whole isolated system; the momentum of one part (the bullet alone) certainly changes.
P: **Investigate with the lab.** Try every challenge, and in each one compare the total momentum before and after. It never changes, whatever the restitution.
IX: collisions
T: Isolated system | A system with no net external force, whose total momentum is constant.
T: Recoil | The backward motion of a rifle or similar as the projectile moves forward.
SUM: If no net external force acts, total momentum is constant.
SUM: Internal forces come in third-law pairs, so their impulses cancel.
SUM: Momentum is conserved only for the whole isolated system.
Q: When is the total momentum of a system conserved? | When the net external force on it is zero.
Q: Why does a gun recoil? | Total momentum stays zero, so the gun gains backward momentum equal to the bullet's forward momentum.
M1#physics-u04-23-q1: A 2 kg cart at 3 m s^{-1} couples to a stationary 4 kg cart. Final speed? | 1 m s^{-1} | 1.5 m s^{-1} | 3 m s^{-1} | 2 m s^{-1} | 6 = 6v.
M2#physics-u04-23-q2: An astronaut throws a tool to move back towards the ship. This uses: | Conservation of momentum | Conservation of energy only | Air resistance | Gravity | Throwing the tool away gives the astronaut opposite momentum.
M2#physics-u04-23-q3: In which collisions on a frictionless track is total momentum conserved? | All of them: elastic, sticky and explosions | Only elastic collisions | Only collisions where the gliders stick | Only collisions between equal masses | With no external horizontal force, total momentum is always conserved.
Q: State the law of conservation of momentum. | If no net external force acts on a system, its total momentum stays constant.
Q: Which of Newton's laws leads to momentum conservation? | The third law, because internal forces cancel in pairs.
Q: What is the deeper reason momentum is conserved? | Noether's theorem: the laws of physics are the same everywhere in space.
Q: Give three situations where momentum conservation applies. | Collisions, explosions, recoil, rocket propulsion and particle decays.
Q: Why is momentum almost conserved during a short collision despite gravity or friction? | External forces act only briefly, giving negligible impulse during impact.
Q: How many momentum equations does a 2D collision give? | Two, one for each component.
Q: A 50 g bullet leaves a 4.0 kg rifle at 400 m s^{-1}. What is the recoil speed? | 5.0 m s^{-1} backwards.
Q: Is the momentum of one part of a system conserved? | No. Only the whole isolated system's total momentum is conserved.
Q: Does restitution affect whether total momentum is conserved? | No. Momentum is conserved whatever the restitution.
Q: What is the total momentum of a system that starts at rest and then explodes? | Zero.
EXAM2#physics-u04-23-e1@1: State the principle of conservation of momentum. | 2 | If no net external force acts on a system, an isolated system, its total momentum is constant. | No net external force acts on the system (isolated system) ; Total momentum is constant | Saying the momentum of each object is constant ; Leaving out the condition of no net external force
EXAM2#physics-u04-23-e2@2: Calculate the recoil speed of a 3.5 kg rifle when it fires a 20 g bullet at 350 m s^{-1} from rest. | 3 | The total momentum before and after is the same: 0 = 0.020 × 350 + 3.5v. So v = −2.0 m s^{-1}, and the recoil speed is 2.0 m s^{-1}, with the rifle moving backwards. | Total momentum before and after is the same (0 = 0.020 × 350 + 3.5v) ; Recoil speed (2.0 m s^{-1}) ; Rifle moves backwards | Forgetting to convert 20 g to kg ; Giving no direction for the recoil
EXAM3#physics-u04-23-e3@3: Explain why momentum is conserved, using Newton's third law and Noether's theorem. | 3 | Internal forces come in third-law pairs, so their impulses cancel in the total. Noether's theorem gives the deeper reason: the laws of physics are the same everywhere in space. | Internal forces come in third-law pairs ; → So their impulses cancel in the total ; Noether's theorem: the laws of physics are the same everywhere in space | Saying internal forces are zero ; Not linking the third-law pairs to impulses cancelling

## Collisions and explosions
S: In collisions and explosions, large internal forces act for a short time, so momentum is conserved. Kinetic energy may be conserved (elastic), partly lost (inelastic) or created from stored energy (explosions).
LV: Year 1 · Application
O: Distinguish elastic, inelastic, perfectly inelastic collisions and explosions
O: Calculate fragment speeds in an explosion from rest
O: Explain why the lighter fragment gets more of the kinetic energy
PRE: Conservation of momentum
H: Types
- **Elastic**: KE conserved (atomic collisions, ideal billiard balls).
- **Inelastic**: KE not conserved, some converted to heat, sound, deformation.
- **Perfectly inelastic**: bodies stick together; maximum KE loss consistent with momentum.
- **Explosion**: stored chemical or elastic energy becomes KE; total momentum stays the same (zero if initially at rest).
H: Explosions from rest
E: m_{1}v_{1} = −m_{2}v_{2}; KE_{1}/KE_{2} = m_{2}/m_{1}
P: The lighter fragment gets more of the kinetic energy. In alpha decay the alpha particle carries about 98% of the released energy.
X: A 3.0 kg shell at rest explodes into 1.0 kg and 2.0 kg pieces, releasing 600 J. Find their speeds.
> 1.0v_{1} = 2.0v_{2}; ½(1.0)v_{1}^{2} + ½(2.0)v_{2}^{2} = 600
> v_{1} = 2v_{2}: 2v_{2}^{2} + v_{2}^{2} = 600 ⇒ v_{2} = 14.1 m s^{-1}, v_{1} = 28.3 m s^{-1}
D: phys-u04-explosion-momenta
!: Momentum is conserved in every type of collision; only kinetic energy behaves differently between types.
P: **Investigate with the lab.** Start both gliders at rest and set off the explosion. Check that total momentum stays zero while kinetic energy appears from nowhere in the lab's bookkeeping.
IX: collisions
T: Elastic | A collision in which kinetic energy is conserved.
T: Perfectly inelastic | A collision where bodies stick together, losing the maximum KE consistent with momentum.
T: Explosion | Stored energy becomes KE while total momentum stays the same.
SUM: Momentum is conserved in collisions and explosions because large internal forces act briefly.
SUM: Kinetic energy may be conserved, partly lost or created from stored energy.
SUM: In alpha decay the alpha particle carries about 98% of the released energy.
Q: In an explosion from rest, which fragment gets more kinetic energy? | The lighter one.
Q: What is a perfectly inelastic collision? | One in which the bodies stick together, losing the maximum kinetic energy.
M1#physics-u04-24-q1: In which type of collision is KE conserved? | Elastic | Inelastic | Perfectly inelastic | Explosion | By definition.
M2#physics-u04-24-q2: A uranium-238 nucleus at rest emits an alpha particle (mass 4). The daughter's KE is roughly what fraction of the total? | 2% | 50% | 98% | 0 | KE ratio = mass ratio inverted: 4/234 of the alpha's.
M2#physics-u04-24-q3: Two gliders at rest push apart. Glider A (1 kg) moves at 3 m/s. How fast does glider B (2 kg) move? | 1.5 m/s the other way | 3 m/s the other way | 6 m/s the other way | 1.5 m/s the same way | Total momentum stays zero: 1 × 3 = 2 × v, so v = 1.5 m/s in the opposite direction.
Q: What is an elastic collision? | One in which kinetic energy is conserved.
Q: What is an inelastic collision? | One where some kinetic energy turns into heat, sound or deformation.
Q: What happens to energy in an explosion? | Stored chemical or elastic energy becomes kinetic energy.
Q: Give two examples of elastic collisions. | Atomic collisions and ideal billiard balls.
Q: For an explosion from rest, how do the fragments' kinetic energies compare? | KE_{1}/KE_{2} = m_{2}/m_{1}.
Q: What share of the energy does the alpha particle carry in alpha decay? | About 98%.
Q: A 3.0 kg shell at rest splits into 1.0 kg and 2.0 kg pieces releasing 600 J. What are their speeds? | 28.3 m s^{-1} and 14.1 m s^{-1}.
Q: What is conserved in every type of collision? | Momentum.
Q: What is the momentum relation between two fragments from an explosion at rest? | m_{1}v_{1} = −m_{2}v_{2}.
Q: Why is momentum conserved in collisions and explosions? | Large internal forces act for a short time, so external impulses are negligible.
EXAM2#physics-u04-24-e1@1: Compare elastic, inelastic and perfectly inelastic collisions and explosions in terms of kinetic energy. | 4 | In an elastic collision KE is conserved. In an inelastic collision KE is not conserved, and some is converted to heat, sound or deformation. In a perfectly inelastic collision the bodies stick together, the maximum KE loss. In an explosion stored chemical or elastic energy becomes KE. | Elastic: KE conserved ; Inelastic: KE not conserved, some converted to heat, sound, deformation ; Perfectly inelastic: bodies stick together, maximum KE loss ; Explosion: stored chemical or elastic energy becomes KE | Saying momentum is lost in inelastic collisions ; Mixing up inelastic and perfectly inelastic
EXAM3#physics-u04-24-e2@2: Calculate the speeds of the two pieces when a 5.0 kg object at rest explodes into 2.0 kg and 3.0 kg pieces, releasing 750 J. | 4 | Total momentum stays zero, so m_{1}v_{1} = −m_{2}v_{2}: 2.0v_{1} = 3.0v_{2} and v_{1} = 1.5v_{2}. The total kinetic energy equals the released energy: ½(2.0)(1.5v_{2})^{2} + ½(3.0)v_{2}^{2} = 3.75v_{2}^{2} = 750 J. So the fragment speeds are 14.1 m s^{-1} for the 3.0 kg piece and 21.2 m s^{-1} for the 2.0 kg piece. | Total momentum stays zero (m_{1}v_{1} = −m_{2}v_{2}) ; Total kinetic energy equals the released energy (750 J) ; Fragment speeds: 3.0 kg piece (14.1 m s^{-1}) ; Fragment speeds: 2.0 kg piece (21.2 m s^{-1}) | Giving both pieces the same kinetic energy ; Forgetting the momentum condition
EXAM2#physics-u04-24-e3@3: Explain why, in an explosion from rest, the lighter fragment gets more of the kinetic energy. | 3 | Total momentum stays zero, so m_{1}v_{1} = −m_{2}v_{2}. Kinetic energy splits as KE_{1}/KE_{2} = m_{2}/m_{1}. So the lighter fragment gets more of the kinetic energy. In alpha decay the alpha particle carries about 98% of the released energy. | Total momentum stays zero (m_{1}v_{1} = −m_{2}v_{2}) ; Kinetic energy splits as KE_{1}/KE_{2} = m_{2}/m_{1} ; → So the lighter fragment gets more of the kinetic energy | Saying the fragments share the energy equally ; Not linking equal momentum to the larger share of kinetic energy

## Elastic and inelastic collisions
S: The coefficient of restitution e measures how bouncy a collision is: e = 1 for elastic, 0 for perfectly inelastic. Combined with momentum conservation it gives final velocities in 1D collisions.
LV: Year 1 · Application
O: Determine e for a tennis ball dropped from 2.0 m that rebounds to 1.3 m
O: Use the 1D elastic collision formulas to find final velocities
O: Describe the limiting cases of equal, heavy and light masses
PRE: Collisions and explosions
H: Coefficient of restitution
E: e = (v_{2} − v_{1})/(u_{1} − u_{2}) :: separation speed / approach speed
E: h_{bounce} = e^{2}h_{drop} :: dropped ball on a fixed surface
H: 1D elastic collision formulas
E: v_{1} = [(m_{1} − m_{2})u_{1} + 2m_{2}u_{2}]/(m_{1} + m_{2})
E: v_{2} = [(m_{2} − m_{1})u_{2} + 2m_{1}u_{1}]/(m_{1} + m_{2})
- Equal masses, target at rest: they swap velocities (Newton's cradle).
- Heavy hits light at rest: light one leaves at ~2u.
- Light hits heavy: bounces back at ~u.
H: Glancing collisions
P: Two equal masses in an elastic glancing collision (one at rest) move off at 90° to each other: snooker players rely on this.
X: A tennis ball dropped from 2.0 m rebounds to 1.3 m. Find e.
> e = √(1.3/2.0) = 0.81
!: The kinetic energy that can be lost in a collision is only the part relative to the centre of mass, ½μ(u_{1} − u_{2})^{2} with μ = m_{1}m_{2}/(m_{1} + m_{2}); the centre-of-mass motion must carry on.
P: **Investigate with the lab.** Set restitution to 1, then to 0, with the same starting velocities. Compare the kinetic energy after each collision with the energy before.
IX: collisions
T: Coefficient of restitution | e = separation speed / approach speed; 1 for elastic, 0 for perfectly inelastic.
T: Glancing collisions | Off-centre collisions; equal masses in an elastic one move off at 90°.
SUM: Combined with momentum conservation, e gives final velocities in 1D collisions.
SUM: Equal masses with the target at rest swap velocities.
SUM: Only the KE relative to the centre of mass can be lost in a collision.
Q: What is the coefficient of restitution? | The ratio of relative speed of separation to relative speed of approach.
Q: What happens when equal masses collide elastically, one at rest? | They exchange velocities.
M1#physics-u04-25-q1: A ball with e = 0.5 is dropped from 4 m. It rebounds to: | 1 m | 2 m | 0.5 m | 3 m | h = e^{2} × 4.
M2#physics-u04-25-q2: A neutron collides elastically head-on with a stationary carbon-12 nucleus. What fraction of its speed does it keep? | 11/13 | 1/12 | 1/2 | 0 | v_{1} = (1 − 12)/(1 + 12) u: magnitude 11/13. This is why moderators use light nuclei.
M2#physics-u04-25-q3: What is conserved in a perfectly inelastic collision? | Momentum, but not kinetic energy | Kinetic energy, but not momentum | Both momentum and kinetic energy | Neither momentum nor kinetic energy | Momentum is always conserved; when objects stick, the most kinetic energy possible is lost.
Q: What is the formula for the coefficient of restitution? | e = (v_{2} − v_{1})/(u_{1} − u_{2}).
Q: What is e for an elastic collision? | 1.
Q: What is e for a perfectly inelastic collision? | 0.
Q: How high does a ball dropped from h bounce on a fixed surface? | e^{2}h.
Q: A tennis ball dropped from 2.0 m rebounds to 1.3 m. What is e? | About 0.81.
Q: What happens when a heavy object hits a light one at rest elastically? | The light one leaves at about 2u.
Q: What happens when a light object hits a heavy one elastically? | It bounces back at about u.
Q: How do equal masses move after an elastic glancing collision with one at rest? | At 90° to each other.
Q: What toy shows equal masses exchanging velocities? | Newton's cradle.
Q: What is the most kinetic energy a collision can lose? | Only the part relative to the centre of mass, ½μ(u_{1} − u_{2})^{2}.
EXAM2#physics-u04-25-e1@1: Calculate the coefficient of restitution for a ball dropped from 1.8 m onto a fixed surface that rebounds to 0.80 m. | 2 | For a dropped ball on a fixed surface, h_{bounce} = e^{2}h_{drop}. So e = √(0.80/1.8), and the coefficient of restitution is 0.67. | Dropped ball on a fixed surface h_{bounce} = e^{2}h_{drop} ; Coefficient of restitution (0.67) | Forgetting the square root ; Dividing the drop height by the bounce height
EXAM3#physics-u04-25-e2@2: Calculate the final velocities when a 2.0 kg ball moving at 6.0 m s^{-1} hits a stationary 1.0 kg ball in a 1D elastic collision. | 3 | Use the 1D elastic collision formulas. v_{1} = [(2.0 − 1.0) × 6.0]/3.0, so the 2.0 kg ball moves on at 2.0 m s^{-1}. v_{2} = [2 × 2.0 × 6.0]/3.0, so the 1.0 kg ball leaves at 8.0 m s^{-1}. | Uses the 1D elastic collision formulas ; 2.0 kg ball moves on at (2.0 m s^{-1}) ; 1.0 kg ball leaves at (8.0 m s^{-1}) | Swapping the masses in the formulas ; Giving the lighter ball the original speed
EXAM2#physics-u04-25-e3@3: Describe what happens in a 1D elastic collision when the target is at rest and the masses are equal, when a heavy body hits a light one, and when a light body hits a heavy one. | 3 | With equal masses and the target at rest, they swap velocities, as in Newton's cradle. When heavy hits light at rest, the light one leaves at ~2u. When light hits heavy, it bounces back at ~u. | Equal masses, target at rest: they swap velocities ; Heavy hits light at rest: light one leaves at ~2u ; Light hits heavy: bounces back at ~u | Saying equal masses move off together ; Saying the light body leaves at u

## Centre of mass
S: The centre of mass is the mass-weighted average position of a system. It moves as if all the mass were concentrated there and all external forces acted on it, whatever happens internally.
LV: Year 1 · Application
O: Calculate the centre of mass of a system of point masses
O: Explain why the centre of mass moves as if all external forces acted there
O: Relate the stability of an object to its centre of mass and base
PRE: Conservation of momentum
H: Definition
E: R = Σm_{i}r_{i}/M or R = (1/M)∫r dm
E: MA_{cm} = ΣF_{ext}
- Uniform symmetric bodies: CM at the geometric centre.
- CM can lie outside the material (a ring, a boomerang, a high jumper's Fosbury flop).
- In a uniform gravitational field, CM = centre of gravity.
H: Stability
P: An object resting on a base is stable if a vertical line through its CM falls inside the base. Lowering the CM or widening the base increases stability (racing cars, wide-stance tripods).
X: Find the CM of a 2 kg mass at x = 0 and a 3 kg mass at x = 5 m.
> X = (0 + 15)/5 = 3 m
!: The centre of mass of a fragmenting projectile keeps following the original parabola, until a fragment hits the ground.
P: **Investigate with the lab.** Watch the centre-of-mass marker during an explosion and a sticky collision. However the gliders move, the centre of mass carries on at constant velocity.
IX: collisions
T: Centre of mass | The mass-weighted average position of a system.
T: Centre of gravity | The point where weight acts; equal to the CM in a uniform gravitational field.
SUM: The centre of mass moves as if all the mass were concentrated there.
SUM: The CM can lie outside the material, as in a ring.
SUM: An object is stable if a vertical line through its CM falls inside the base.
Q: How does the centre of mass of a system move? | As if all the mass were there and all external forces acted there.
Q: When is an object resting on a base stable? | When the vertical line through its centre of mass passes within its base.
M1#physics-u04-26-q1: A uniform 4 m plank has a 20 kg child at one end; the plank is 10 kg. CM from that end? | 0.67 m | 2 m | 1 m | 1.33 m | (20 × 0 + 10 × 2)/30.
M2#physics-u04-26-q2: A firework explodes mid-air. The CM of the fragments: | Continues on the original trajectory | Stops | Moves straight down | Moves upward | Only external forces (gravity) affect CM motion.
M2#physics-u04-26-q3: Two gliders collide on a frictionless track. What happens to the velocity of their centre of mass? | It stays the same throughout | It drops to zero at the moment of impact | It reverses direction after the collision | It doubles during the collision | With no external force, the centre of mass moves at constant velocity.
Q: What is the centre of mass? | The mass-weighted average position of a system.
Q: What is the formula for the centre of mass of particles? | R = Σm_{i}r_{i}/M.
Q: What equation governs the motion of the centre of mass? | MA_{cm} = ΣF_{ext}.
Q: Where is the centre of mass of a uniform symmetric body? | At its geometric centre.
Q: Give an example where the centre of mass lies outside the material. | A ring, a boomerang or a high jumper's Fosbury flop.
Q: When is the centre of mass the same as the centre of gravity? | In a uniform gravitational field.
Q: How can an object be made more stable? | Lower its centre of mass or widen its base.
Q: What is the centre of mass of 2 kg at x = 0 and 3 kg at x = 5 m? | x = 3 m.
Q: What path does the centre of mass of a fragmenting projectile follow? | The original parabola, until a fragment hits the ground.
Q: How does the centre of mass move during an explosion or sticky collision with no external force? | At constant velocity.
EXAM2#physics-u04-26-e1@1: Calculate the centre of mass of a 1.0 kg mass at x = 0, a 4.0 kg mass at x = 2.0 m and a 3.0 kg mass at x = 6.0 m. | 3 | The centre of mass is the mass-weighted average position, R = Σm_{i}r_{i}/M = (0 + 8 + 18)/8. So the centre of mass is at x = 3.25 m. | Mass-weighted average position ; Centre of mass R = Σm_{i}r_{i}/M ; Centre of mass (x = 3.25 m) | Dividing by the number of masses instead of the total mass ; Taking a simple average of the positions
EXAM3#physics-u04-26-e2@2: Explain why the centre of mass of a projectile that breaks into fragments keeps following the original parabola. | 3 | The centre of mass moves as if all external forces acted there, MA_{cm} = ΣF_{ext}, whatever happens internally. The forces that break it up are internal. So the centre of mass keeps following the original parabola, until a fragment hits the ground. | Centre of mass moves as if all external forces acted there ; MA_{cm} = ΣF_{ext}, whatever happens internally ; → So the centre of mass keeps following the original parabola until a fragment hits the ground | Saying the centre of mass stops when it breaks up ; Not linking the internal forces to the unchanged motion of the centre of mass
EXAM2#physics-u04-26-e3@3: Describe how the stability of an object resting on a base depends on its centre of mass. | 3 | An object resting on a base is stable if a vertical line through its CM falls inside the base. Lowering the CM or widening the base increases stability, as in racing cars and wide-stance tripods. | Stable if a vertical line through its CM falls inside the base ; Lowering the CM increases stability ; Widening the base increases stability | Saying a heavier object is always more stable ; Not mentioning the vertical line through the CM

## Systems of particles
S: Treating many particles as a system, internal forces cancel in pairs, so the system's total momentum responds only to external forces. Energy and angular momentum can be split into motion of the centre of mass plus motion relative to it.
LV: Year 1 · Application
O: Explain why internal forces cannot change total momentum
O: Show that kinetic energy is KE of the CM plus KE relative to the CM
O: Use the reduced mass to turn a two-body problem into one body
PRE: Centre of mass
H: Key results
E: P = Σp_{i} = MV_{cm}; dP/dt = F_{ext}
E: KE = ½MV_{cm}^{2} + Σ½m_{i}v_{i}′^{2} :: KE of CM + KE relative to CM
E: L = R × MV_{cm} + L_{about cm}
- Internal forces can change internal energy (and KE) but not total momentum.
- The reduced mass μ = m_{1}m_{2}/(m_{1} + m_{2}) turns a two-body problem into one body.
X: Two skaters (60 kg and 40 kg) push apart from rest; the lighter moves at 3 m s^{-1}. Where's the CM afterwards, and what's the total KE?
> CM stays at rest
> v_{heavy} = 2 m s^{-1}; KE = ½(40)(9) + ½(60)(4) = 300 J from their muscles
H: Two-body problems
P: Earth and Moon orbit their common CM (about 4700 km from Earth's centre, inside the Earth). Exoplanets are found from the wobble of their star around the system's CM.
!: Kinetic energy isn't just ½MV_{cm}^{2}; the internal part (rotation, vibration, relative motion) can be most of it.
T: Reduced mass | μ = m_{1}m_{2}/(m_{1} + m_{2}), turning a two-body problem into one body.
T: Internal forces | Forces between parts of a system, which cancel in pairs.
SUM: A system's total momentum responds only to external forces.
SUM: Kinetic energy is KE of the CM plus KE relative to the CM.
SUM: Exoplanets are found from the wobble of their star around the system's CM.
Q: What is the reduced mass of two bodies? | μ = m_{1}m_{2}/(m_{1} + m_{2}).
Q: Can internal forces change a system's total momentum? | No, only external forces can.
M1#physics-u04-27-q1: A system's internal forces can change its: | Kinetic energy | Total momentum | Centre-of-mass velocity | Total mass | Explosions create KE without changing P.
M2#physics-u04-27-q2: The Earth–Moon CM lies: | Inside the Earth, ~4700 km from its centre | At the Earth's centre | Halfway between them | At the Moon | Mass ratio ~81:1 over 384 000 km.
Q: What is the total momentum of a system in terms of its centre of mass? | P = MV_{cm}.
Q: What changes a system's total momentum? | Only external forces: dP/dt = F_{ext}.
Q: How can a system's kinetic energy be split? | KE of the centre of mass plus KE relative to the centre of mass.
Q: Can internal forces change a system's kinetic energy? | Yes. They can change internal energy and KE, but not total momentum.
Q: What does the reduced mass do in a two-body problem? | It turns the two-body problem into an equivalent one-body problem.
Q: Two skaters of 60 kg and 40 kg push apart from rest; the lighter moves at 3 m s^{-1}. How fast is the heavier? | 2 m s^{-1} the other way.
Q: In that skater push, how much kinetic energy is produced? | 300 J, from their muscles.
Q: Where is the Earth-Moon centre of mass? | About 4700 km from Earth's centre, inside the Earth.
Q: How are exoplanets found using the centre of mass? | From the wobble of their star around the system's centre of mass.
Q: Why isn't a system's KE just ½MV_{cm}^{2}? | The internal part, such as rotation, vibration or relative motion, can be most of it.
EXAM2#physics-u04-27-e1@1: Explain why internal forces cannot change the total momentum of a system of particles. | 3 | Internal forces cancel in pairs, so the system's total momentum responds only to external forces, dP/dt = F_{ext}. Internal forces can change internal energy (and KE) but not total momentum. | Internal forces cancel in pairs ; → So total momentum responds only to external forces (dP/dt = F_{ext}) ; Internal forces can change internal energy but not total momentum | Saying internal forces cannot change the kinetic energy ; Not linking the cancelling pairs to the unchanged total momentum
EXAM3#physics-u04-27-e2@1,2: Calculate the speed of the heavier skater and the total kinetic energy when skaters of 50 kg and 75 kg push apart from rest and the lighter one moves at 3.0 m s^{-1}, and state what happens to the centre of mass. | 4 | The CM stays at rest. Total momentum stays zero, so 75v = 50 × 3.0 and the 75 kg skater moves at 2.0 m s^{-1}. KE = ½(50)(9) + ½(75)(4) = 225 + 150, so the total KE is 375 J, from their muscles. Since KE = ½MV_{cm}^{2} + Σ½m_{i}v_{i}′^{2} with V_{cm} = 0, all of the kinetic energy is relative to the CM. | CM stays at rest ; Total momentum stays zero, so the 75 kg skater moves at (2.0 m s^{-1}) ; Total KE from their muscles (375 J) ; Kinetic energy relative to the CM: KE = ½MV_{cm}^{2} + Σ½m_{i}v_{i}′^{2} with V_{cm} = 0 | Saying the skaters' kinetic energy comes from momentum ; Saying the centre of mass moves with the lighter skater
EXAM2#physics-u04-27-e3@3: Describe how a two-body problem such as the Earth and Moon is simplified, and where their common centre of mass is. | 3 | The reduced mass μ = m_{1}m_{2}/(m_{1} + m_{2}) turns a two-body problem into one body. Earth and Moon orbit their common CM, about 4700 km from Earth's centre, inside the Earth. | Reduced mass μ = m_{1}m_{2}/(m_{1} + m_{2}) turns a two-body problem into one body ; Earth and Moon orbit their common CM ; About 4700 km from Earth's centre, inside the Earth | Saying the Moon orbits the centre of the Earth ; Adding the masses instead of using the reduced mass

## Variable-mass systems
S: When a system gains or loses mass, as rockets, conveyor belts and raindrops do, F = ma isn't enough. Apply momentum conservation to everything including the mass being added or ejected.
LV: Year 1 · Application
O: Apply momentum conservation to systems that gain or lose mass
O: Use the Tsiolkovsky rocket equation to find Δv
O: Explain why rockets are mostly fuel and use stages
PRE: Systems of particles
H: The rocket equation
E: M dv/dt = u dm/dt (thrust = u × mass flow rate) :: u = exhaust speed relative to the rocket
E: Δv = u ln(m_{0}/m_{f}) :: Tsiolkovsky rocket equation
- To double Δv you must square the mass ratio: why rockets are mostly fuel and use stages.
- Thrust in space doesn't need anything to "push against".
H: Other examples
- Conveyor belt with sand dropped on: extra force F = v dm/dt needed to keep speed constant (and half the work goes into heating as the sand skids).
- Falling raindrop gathering mass, chains falling off tables.
X: A rocket with u = 3000 m s^{-1} burns from 100 t to 25 t. Find Δv (no gravity).
> Δv = 3000 ln 4 = 4160 m s^{-1}
D: phys-u04-rocket-equation
!: F = d(mv)/dt = m dv/dt + v dm/dt only applies when the added or lost mass is at rest in your frame; in general, use momentum conservation directly.
T: Thrust | u × mass flow rate, where u is the exhaust speed relative to the rocket.
T: Tsiolkovsky rocket equation | Δv = u ln(m_{0}/m_{f}).
SUM: When a system gains or loses mass, F = ma isn't enough.
SUM: To double Δv you must square the mass ratio.
SUM: Thrust in space doesn't need anything to push against.
Q: State the Tsiolkovsky rocket equation. | Δv = u ln(m_{0}/m_{f}).
Q: What is rocket thrust? | Exhaust speed (relative to the rocket) times mass flow rate.
M1#physics-u04-28-q1: Rocket exhaust speed 2500 m s^{-1}, mass flow 400 kg s^{-1}. Thrust? | 1.0 MN | 10 kN | 6.25 kN | 100 kN | 2500 × 400.
M2#physics-u04-28-q2: Why do rockets use stages? | Dropping empty tanks improves the mass ratio of later stages | Each stage burns faster | To reduce drag only | Engines can't run long | Less dead mass to accelerate.
Q: Why is F = ma not enough for a rocket? | Its mass changes, so momentum conservation must include the ejected mass.
Q: What is the rocket's equation of motion? | M dv/dt = u dm/dt, where thrust is exhaust speed times mass flow rate.
Q: How much must the mass ratio change to double a rocket's Δv? | It must be squared.
Q: Why are rockets mostly fuel and built in stages? | Δv grows only with the logarithm of the mass ratio.
Q: Does a rocket in space need something to push against? | No. Thrust comes from ejecting exhaust.
Q: What force keeps a conveyor belt at constant speed as sand drops on it? | F = v dm/dt.
Q: Where does half the work go on a sand-loading conveyor belt? | Into heating as the sand skids.
Q: A rocket with u = 3000 m s^{-1} burns from 100 t to 25 t. What is its Δv? | About 4160 m s^{-1}.
Q: When is F = m dv/dt + v dm/dt valid? | Only when the added or lost mass is at rest in your frame.
Q: Give two examples of variable-mass systems besides rockets. | A raindrop gathering mass, a conveyor belt, or a chain falling off a table.
EXAM2#physics-u04-28-e1@1: Calculate the extra force needed to keep a conveyor belt moving at 1.5 m s^{-1} when sand is dropped on it at 40 kg s^{-1}. | 2 | An extra force F = v dm/dt is needed to keep the speed constant: F = 1.5 × 40. So the extra force is 60 N. | Extra force F = v dm/dt needed to keep speed constant ; Extra force (60 N) | Using F = ma with zero acceleration to give no force ; Dividing the mass flow rate by the speed
EXAM2#physics-u04-28-e2@2: Calculate the Δv of a rocket with exhaust speed 2500 m s^{-1} that burns from 80 t to 20 t, ignoring gravity. | 3 | The Tsiolkovsky rocket equation is Δv = u ln(m_{0}/m_{f}). The mass ratio is 80/20 = 4. So the Δv of the rocket is 2500 ln 4 = 3470 m s^{-1}. | Tsiolkovsky rocket equation Δv = u ln(m_{0}/m_{f}) ; Mass ratio (4) ; Δv of the rocket (3470 m s^{-1}) | Using the mass ratio without the logarithm ; Inverting the mass ratio
EXAM3#physics-u04-28-e3@3: Explain why rockets are mostly fuel and use stages. | 3 | The Tsiolkovsky rocket equation is Δv = u ln(m_{0}/m_{f}), so Δv depends on the logarithm of the mass ratio. To double Δv you must square the mass ratio. That's why rockets are mostly fuel and use stages. | Tsiolkovsky rocket equation Δv = u ln(m_{0}/m_{f}) ; To double Δv you must square the mass ratio ; → So rockets are mostly fuel and use stages | Saying doubling the fuel doubles Δv ; Not linking the squared mass ratio to the large fuel fraction

## Motion under resistive forces
S: Real objects move against drag and friction, which depend on speed. Newton's second law then becomes a differential equation, and motion approaches a steady state rather than accelerating forever.
LV: Year 1 · Application
O: Solve Newton's second law with linear drag to find v(t), v_{t} and τ
O: Describe falling and coasting with quadratic drag
O: Use the Reynolds number to check whether linear drag applies
PRE: Friction and drag
H: Linear drag (F = −bv)
E: m dv/dt = mg − bv ⇒ v = v_{t}(1 − e^{−t/τ}), v_{t} = mg/b, τ = m/b
- Horizontal motion with linear drag: v = v_{0}e^{−t/τ}, coasting distance v_{0}τ.
H: Quadratic drag (F = −cv^{2})
E: v(t) = v_{t} tanh(gt/v_{t}), v_{t} = √(mg/c) :: falling from rest
- Coasting: v = v_{0}/(1 + cv_{0}t/m); no finite stopping time.
- Projectiles with drag need numerical solution; trajectories become asymmetric.
X: A 10 μm water droplet falls in air (η = 1.8 × 10^{-5} Pa s). Find its terminal speed using linear (Stokes) drag.
> m = (4/3)π(10^{-5})^{3} × 1000 = 4.2 × 10^{-12} kg; b = 6πηr = 3.4 × 10^{-9} kg s^{-1}
> v_{t} = mg/b = 1.2 cm s^{-1}; τ = m/b = 1.2 ms
> Check: Re = ρ_{air}v(2r)/η ≈ 0.016 ≪ 1, so linear drag is right. That's why clouds float.
!: Assuming linear drag outside its regime can be wildly wrong; check the Reynolds number.
P: **Investigate with the lab.** Launch with drag on and watch the horizontal velocity fall during the flight. Compare the shape of the path: it is no longer a symmetric parabola.
IX: projectile
T: Linear drag | F = −bv, valid at low Reynolds number; Stokes: b = 6πηr.
T: Quadratic drag | F = −cv^{2}, giving v_{t} = √(mg/c) when falling.
SUM: With speed-dependent forces, Newton's second law becomes a differential equation.
SUM: Motion approaches a steady state rather than accelerating forever.
SUM: Assuming linear drag outside its regime can be wildly wrong.
Q: What is the time constant for linear drag? | τ = m/b.
Q: Does a body coasting under quadratic drag ever stop? | Not in finite time in the ideal model; its speed falls as 1/t.
M1#physics-u04-29-q1: With linear drag, after one time constant a falling object reaches: | 63% of terminal velocity | 37% | 100% | 50% | 1 − 1/e.
M2#physics-u04-29-q2: Terminal velocity under quadratic drag scales with mass as: | √m | m | m^{2} | 1/m | v_{t} = √(mg/c).
M2#physics-u04-29-q3: With quadratic drag, how does the descending half of a trajectory compare with the rising half? | It is steeper, because the ball has lost horizontal speed | It is a mirror image, as in drag-free motion | It is flatter, because drag pushes the ball forward | It is identical, since drag cancels out over a flight | Drag steadily removes horizontal speed, so the ball falls more steeply than it rose.
Q: Why does motion with drag approach a steady state? | Drag grows with speed until it balances the driving force.
Q: What is the velocity of a body falling from rest with linear drag? | v = v_{t}(1 − e^{−t/τ}).
Q: What is the terminal velocity with linear drag? | v_{t} = mg/b.
Q: How does velocity decay for horizontal coasting with linear drag? | v = v_{0}e^{−t/τ}.
Q: How far does a body coast under linear drag? | A distance v_{0}τ.
Q: What is the terminal velocity with quadratic drag? | v_{t} = √(mg/c).
Q: How does velocity change when falling from rest under quadratic drag? | v(t) = v_{t} tanh(gt/v_{t}).
Q: Why do projectiles with drag need numerical solution? | The equations can't be solved simply, and the trajectories become asymmetric.
Q: What is the terminal speed of a 10 μm water droplet in air? | About 1.2 cm s^{-1}, which is why clouds float.
Q: How should you check whether linear drag is valid? | Check that the Reynolds number is much less than 1.
EXAM3#physics-u04-29-e1@1: Calculate the terminal speed and the time constant τ for a 2.0 × 10^{-6} kg particle falling with linear drag, b = 4.0 × 10^{-5} kg s^{-1}. Take g = 9.8 m s^{-2}. | 3 | With linear drag, m dv/dt = mg − bv, so the terminal speed is v_{t} = mg/b = 1.96 × 10^{-5}/4.0 × 10^{-5}. The terminal speed is 0.49 m s^{-1}. The time constant is τ = m/b = 0.050 s. | Terminal speed v_{t} = mg/b ; Terminal speed (0.49 m s^{-1}) ; Linear drag τ = m/b (0.050 s) | Using τ = b/m ; Forgetting to multiply the mass by g
EXAM2#physics-u04-29-e2@2: Describe the motion of an object falling from rest and of an object coasting, with quadratic drag. | 3 | Falling from rest, v(t) = v_{t} tanh(gt/v_{t}), with v_{t} = √(mg/c). Coasting, v = v_{0}/(1 + cv_{0}t/m), so there is no finite stopping time. Projectiles with drag need numerical solution, and trajectories become asymmetric. | Falling from rest v(t) = v_{t} tanh(gt/v_{t}) ; Coasting: no finite stopping time ; Projectiles with drag need numerical solution, trajectories asymmetric | Saying a coasting object stops at a finite time ; Using the linear drag results
EXAM2#physics-u04-29-e3@3: Explain how the Reynolds number is used to check that linear (Stokes) drag applies to a 10 μm water droplet in air. | 3 | Check the Reynolds number: for the droplet Re = ρ_{air}v(2r)/η ≈ 0.016 ≪ 1. So linear drag is right, which is why clouds float. Assuming linear drag outside its regime can be wildly wrong. | Check the Reynolds number ; Droplet Re ≪ 1 (≈ 0.016) ; → So linear drag is right | Assuming linear drag without checking the regime ; Not linking the small Reynolds number to linear drag

## Terminal velocity
S: A falling object accelerates until drag equals its weight; then the net force is zero and it falls at constant terminal velocity. Size, shape, mass and the fluid's density and viscosity set its value.
LV: Year 1 · Application
O: Explain why a falling object reaches a constant terminal velocity
O: Calculate terminal velocity at high Re and with Stokes' law
O: Describe how Millikan used terminal speeds to find charge
PRE: Motion under resistive forces
H: Balance of forces
E: mg = ½ρC_{d}Av_{t}^{2} ⇒ v_{t} = √(2mg/(ρC_{d}A)) :: high Re
E: v_{t} = 2r^{2}(ρ_{s} − ρ_{f})g/(9η) :: Stokes (small sphere, low Re, with buoyancy)
- Skydiver belly-down: ~55 m s^{-1}; head-down: ~80 m s^{-1}; with parachute ~5 m s^{-1}.
- Large animals fall faster than small ones: v_{t} ∝ √(size) for similar shapes.
H: Millikan and viscometers
P: Millikan measured oil drops' terminal speeds to find their radii (Stokes' law), then balanced them with an electric field to find the charge: always a multiple of e. Falling-ball viscometers use the same law to measure η.
X: A steel ball (r = 1.0 mm, ρ = 7800 kg m^{-3}) falls in glycerol (ρ = 1260, η = 1.4 Pa s). Find v_{t}.
> v_{t} = 2 × 10^{-6} × 6540 × 9.8/(9 × 1.4) = 0.010 m s^{-1}
D: phys-u04-terminal-velocity
!: At terminal velocity the object still moves; it's the acceleration that's zero.
P: **Investigate with the lab.** Launch straight down from a height with drag on and watch the vertical speed level off. Compare the terminal speed on Earth and on Jupiter.
IX: projectile
T: Terminal velocity | The constant speed reached when drag equals weight, so the net force is zero.
T: Viscometers | Devices such as falling-ball viscometers that use Stokes' law to measure η.
SUM: At terminal velocity the net force is zero.
SUM: Size, shape, mass and the fluid's density and viscosity set its value.
SUM: At terminal velocity the object still moves; it's the acceleration that's zero.
Q: What is the condition for terminal velocity? | Drag (plus buoyancy) balances weight, so the net force is zero.
Q: How did Millikan use terminal velocity? | Stokes' law gave each drop's radius and hence mass from its terminal speed.
M1#physics-u04-30-q1: At terminal velocity, a skydiver's acceleration is: | Zero | g | g/2 | Increasing | Forces balance.
M2#physics-u04-30-q2: Under Stokes' law, doubling a sphere's radius changes v_{t} by: | ×4 | ×2 | ×8 | ×√2 | v_{t} ∝ r^{2}.
M2#physics-u04-30-q3: What happens at terminal velocity? | Drag equals weight, so the acceleration is zero | The ball stops accelerating because gravity switches off | The speed keeps rising at a constant rate | Drag becomes larger than weight forever | When drag balances weight, the resultant force and so the acceleration are zero.
Q: What is terminal velocity? | The constant speed reached when drag equals weight, so the net force is zero.
Q: What is the terminal velocity at high Reynolds number? | v_{t} = √(2mg/(ρC_{d}A)).
Q: What is the Stokes terminal velocity of a small sphere? | v_{t} = 2r^{2}(ρ_{s} − ρ_{f})g/(9η).
Q: What is the terminal speed of a belly-down skydiver? | About 55 m s^{-1}.
Q: What is a skydiver's terminal speed with a parachute? | About 5 m s^{-1}.
Q: Why do large animals fall faster than small ones? | For similar shapes, v_{t} is proportional to √(size).
Q: How did Millikan find the charge on oil drops? | He balanced them with an electric field, finding the charge always a multiple of e.
Q: How does a falling-ball viscometer work? | It uses Stokes' law and the terminal speed to measure viscosity.
Q: A 1.0 mm steel ball falls in glycerol. About what is its terminal speed? | About 0.010 m s^{-1}.
Q: Does an object at terminal velocity stop moving? | No. It still moves; only its acceleration is zero.
EXAM2#physics-u04-30-e1@1: Explain why a falling object reaches a constant terminal velocity. | 3 | A falling object accelerates until drag equals its weight. Then the net force is zero. So it falls at constant terminal velocity: it still moves, but the acceleration is zero. | Object accelerates until drag equals its weight ; Then the net force is zero ; → So it falls at constant terminal velocity (acceleration zero) | Saying the object stops at terminal velocity ; Not linking zero net force to constant velocity
EXAM3#physics-u04-30-e2@2: Calculate the terminal velocity of a steel ball of radius 2.0 mm and density 7800 kg m^{-3} falling in oil of density 900 kg m^{-3} and viscosity 2.0 Pa s. Take g = 9.8 m s^{-2}. | 3 | Use Stokes: v_{t} = 2r^{2}(ρ_{s} − ρ_{f})g/(9η). With buoyancy, ρ_{s} − ρ_{f} = 6900 kg m^{-3}. v_{t} = 2 × 4.0 × 10^{-6} × 6900 × 9.8/(9 × 2.0), so the terminal velocity is 0.030 m s^{-1}. | Stokes v_{t} = 2r^{2}(ρ_{s} − ρ_{f})g/(9η) ; With buoyancy, ρ_{s} − ρ_{f} (= 6900 kg m^{-3}) ; Terminal velocity (0.030 m s^{-1}) | Forgetting to square the radius ; Using the steel density without subtracting the oil density
EXAM2#physics-u04-30-e3@3: Describe how Millikan used terminal speeds to find the charge on oil drops. | 3 | Millikan measured oil drops' terminal speeds to find their radii, using Stokes' law. He then balanced them with an electric field to find the charge. The charge was always a multiple of e. | Measured oil drops' terminal speeds to find their radii (Stokes' law) ; Balanced them with an electric field to find the charge ; Charge always a multiple of e | Saying the terminal speed gives the charge directly ; Not saying the charge was a multiple of e

## Equilibrium and statics
S: A body is in static equilibrium when it neither translates nor rotates: the net force and net torque on it are both zero. Statics underpins the design of bridges, buildings, cranes and the human skeleton.
LV: Year 1 · Application
O: State the conditions for translational and rotational equilibrium
O: Calculate support forces by taking moments
O: Distinguish stable, unstable and neutral equilibrium
PRE: Free-body diagrams
H: Conditions
E: ΣF = 0 :: translational equilibrium (each component)
E: Στ = 0 about any point :: rotational equilibrium
- In 2D, that's three equations (Fx, Fy, torque), so up to three unknowns can be found.
- Take moments about the point where unknown forces act, to eliminate them.
- Three non-parallel forces in equilibrium must meet at a point.
H: Types of equilibrium
- **Stable**: displaced, it returns (potential minimum). **Unstable**: it moves further away (maximum). **Neutral**: it stays (flat).
X: A 4.0 m uniform beam (200 N) rests on supports at its ends. A 600 N person stands 1.0 m from the left end. Find the support forces.
> Moments about left: R_{R} × 4 = 600 × 1 + 200 × 2 ⇒ R_{R} = 250 N
> R_{L} = 800 − 250 = 550 N
!: Zero net force isn't enough: a couple (two equal, opposite, offset forces) has zero net force but makes things rotate.
T: Static equilibrium | When a body neither translates nor rotates: net force and net torque are both zero.
T: Couple | Two equal, opposite, offset forces with zero net force that make things rotate.
SUM: Static equilibrium needs zero net force and zero net torque.
SUM: Take moments about the point where unknown forces act to eliminate them.
SUM: Three non-parallel forces in equilibrium must meet at a point.
Q: What are the two conditions for static equilibrium? | Zero net force and zero net torque.
Q: Why take moments about an unknown force's point of action? | Its moment is zero there, eliminating it from the equation.
M1#physics-u04-31-q1: A uniform 2 m seesaw pivoted at its centre has a 30 kg child 0.8 m from the pivot. Where must a 40 kg child sit? | 0.6 m on the other side | 0.8 m | 1.07 m | 0.4 m | 30 × 0.8 = 40 × d.
M2#physics-u04-31-q2: A ladder leaning on a smooth wall slips at the floor. Which force prevents slipping? | Friction at the floor | Friction at the wall | The weight | The normal force at the wall | The smooth wall exerts only a horizontal normal force.
Q: When is a body in static equilibrium? | When it neither translates nor rotates.
Q: How many equations does 2D equilibrium give? | Three: two force components and torque.
Q: What must be true of three non-parallel forces in equilibrium? | They must meet at a point.
Q: What is stable equilibrium? | When displaced, the body returns: a potential minimum.
Q: What is unstable equilibrium? | When displaced, the body moves further away: a potential maximum.
Q: What is neutral equilibrium? | When displaced, the body stays where it is.
Q: About which point can torques be taken for rotational equilibrium? | Any point.
Q: A 4.0 m, 200 N beam has a 600 N person 1.0 m from the left. What is the right support force? | 250 N.
Q: Why is zero net force not enough for equilibrium? | A couple has zero net force but still causes rotation.
Q: Give two applications of statics. | Bridges, buildings, cranes and the human skeleton.
EXAM2#physics-u04-31-e1@1: State the conditions for a body to be in static equilibrium. | 2 | The net force is zero, ΣF = 0, for translational equilibrium. The net torque about any point is zero, Στ = 0, for rotational equilibrium. | Net force is zero (translational equilibrium) ; Net torque about any point is zero (rotational equilibrium) | Giving only zero net force ; Saying the torque must be zero only about the centre
EXAM3#physics-u04-31-e2@2: Calculate the support forces on a 5.0 m uniform plank of weight 300 N resting on supports at its ends, when a 700 N person stands 2.0 m from the left end. | 3 | Take moments about the point where unknown forces act, the left support. Moments about left support: R_{R} × 5 = 700 × 2 + 300 × 2.5, so R_{R} = 430 N. Net force is zero, so R_{L} = 1000 − 430 = 570 N. | Take moments about the point where unknown forces act ; Moments about left support (R_{R} = 430 N) ; Net force is zero (R_{L} = 570 N) | Placing the plank's weight at the end instead of the middle ; Forgetting the plank's weight
EXAM2#physics-u04-31-e3@3: Compare stable, unstable and neutral equilibrium. | 3 | In stable equilibrium, displaced, it returns, at a potential minimum. In unstable equilibrium it moves further away, at a maximum. In neutral equilibrium it stays, where the potential is flat. | Stable: displaced, it returns (potential minimum) ; Unstable: it moves further away (maximum) ; Neutral: it stays (flat) | Swapping stable and unstable ; Describing neutral as returning slowly

## Mechanical advantage
S: Mechanical advantage (MA) is the ratio of the output force a machine delivers to the input force you apply. Machines trade force for distance; they can't create energy.
LV: Year 1 · Application
O: Define mechanical advantage, velocity ratio and efficiency
O: Calculate MA and efficiency for a pulley system
O: Explain why machines trade force for distance and cannot create energy
PRE: Power and efficiency
H: Definitions
E: MA = F_{out}/F_{in} :: actual (force) mechanical advantage
E: VR = d_{in}/d_{out} :: velocity ratio (ideal MA)
E: η = MA/VR :: efficiency
- An ideal, frictionless machine has MA = VR and η = 100%.
- Work in ≥ work out: F_{in}d_{in} ≥ F_{out}d_{out}.
H: Examples
- Lever: VR = effort arm/load arm.
- Pulley system with n supporting ropes: VR = n.
- Gear train: VR = ratio of teeth (driven/driver for torque gain).
- Hydraulic press: VR = A_{2}/A_{1}.
X: A 4-rope pulley system lifts 800 N with an effort of 250 N. Find MA and efficiency.
> MA = 800/250 = 3.2; VR = 4
> η = 3.2/4 = 80%
D: phys-u04-pulley-efficiency
!: A large mechanical advantage means you move the effort through a large distance; the work is never less than the useful work out.
T: Mechanical advantage | MA = F_{out}/F_{in}, the ratio of output force to input force.
T: Velocity ratio | VR = d_{in}/d_{out}, the ideal MA.
SUM: Machines trade force for distance; they can't create energy.
SUM: Efficiency is η = MA/VR; an ideal machine has MA = VR.
SUM: A large mechanical advantage means moving the effort through a large distance.
Q: What is velocity ratio? | Distance moved by the effort divided by distance moved by the load.
Q: How are MA, VR and efficiency related? | η = MA/VR.
M1#physics-u04-32-q1: A lever has effort arm 1.5 m and load arm 0.3 m. Ideal MA? | 5 | 0.2 | 1.8 | 4.5 | 1.5/0.3.
M2#physics-u04-32-q2: A hydraulic jack has pistons of area 2 cm^{2} and 100 cm^{2}. A 50 N push gives: | 2500 N | 50 N | 1 N | 5000 N | Pressure is equal: force scales with area ratio 50.
Q: What is mechanical advantage? | The ratio of output force to input force: MA = F_{out}/F_{in}.
Q: What do machines trade? | Force for distance.
Q: What is the formula for velocity ratio? | VR = d_{in}/d_{out}.
Q: What are MA and efficiency for an ideal machine? | MA equals VR, and efficiency is 100%.
Q: How do work in and work out compare for a machine? | Work in is at least work out: F_{in}d_{in} ≥ F_{out}d_{out}.
Q: What is the velocity ratio of a lever? | Effort arm divided by load arm.
Q: What is the velocity ratio of a pulley system with n supporting ropes? | n.
Q: What is the velocity ratio of a hydraulic press? | A_{2}/A_{1}.
Q: A 4-rope pulley lifts 800 N with 250 N effort. What is the efficiency? | 80%, from MA 3.2 and VR 4.
Q: What is the cost of a large mechanical advantage? | The effort must move through a large distance.
EXAM2#physics-u04-32-e1@1: Define mechanical advantage, velocity ratio and efficiency for a machine. | 3 | Mechanical advantage is the ratio of the output force to the input force, MA = F_{out}/F_{in}. The velocity ratio is VR = d_{in}/d_{out}, the ideal MA. Efficiency is η = MA/VR. | Mechanical advantage is the ratio of the output force to the input force ; Velocity ratio VR = d_{in}/d_{out} (ideal MA) ; Efficiency η = MA/VR | Inverting the ratio of forces ; Defining efficiency as VR/MA
EXAM2#physics-u04-32-e2@2: Calculate the mechanical advantage and efficiency of a pulley system with 3 supporting ropes that lifts 900 N with an effort of 400 N. | 3 | The mechanical advantage is MA = 900/400 = 2.25. A pulley system with n supporting ropes has VR = n = 3. So the efficiency is η = 2.25/3 = 75%. | Mechanical advantage (2.25) ; Pulley system with n supporting ropes: VR = n ; Efficiency (75%) | Taking MA as the number of ropes ; Dividing VR by MA
EXAM3#physics-u04-32-e3@3: Explain why machines trade force for distance and cannot create energy. | 3 | Work in ≥ work out: F_{in}d_{in} ≥ F_{out}d_{out}. So a large mechanical advantage means you move the effort through a large distance. Machines trade force for distance, and they can't create energy. | Work in ≥ work out ; → So a large mechanical advantage means you move the effort through a large distance ; Machines trade force for distance and can't create energy | Saying a machine reduces the work needed ; Not linking the smaller effort to the larger distance moved

## Simple machines
S: The six classical simple machines (lever, wheel and axle, pulley, inclined plane, wedge, screw) all trade force against distance. Every complex machine is built from them.
LV: Year 1 · Foundation
O: Describe the six classical simple machines
O: Calculate VR = 2πR/pitch for a car jack's screw turned by a handle
O: Explain why screws and wedges are self-locking
PRE: Mechanical advantage
H: The six
- **Lever**: rigid bar on a pivot. First class (pivot between: seesaw, crowbar), second (load between: wheelbarrow), third (effort between: tweezers, your forearm).
- **Wheel and axle**: VR = R/r (steering wheel, screwdriver).
- **Pulley**: fixed (changes direction), movable and block-and-tackle (VR = number of supporting ropes).
- **Inclined plane**: VR = length/height.
- **Wedge**: a moving inclined plane (axe, knife).
- **Screw**: an inclined plane wrapped around a cylinder; VR = 2πR/pitch, enormous for fine threads.
X: A car jack's screw has a 2 mm pitch, turned by a 0.25 m handle. Find VR.
> VR = 2π × 0.25/0.002 ≈ 785
> With 50% efficiency, a 20 N effort lifts ~7.9 kN
H: Friction as a feature
P: Screws and wedges usually have efficiency below 50%, which makes them self-locking: the load can't drive them backwards. That's why a car jack stays up when you let go.
!: Third-class levers (like your forearm, where the biceps attaches near the elbow) have MA < 1; they trade force for speed and range of movement.
T: Lever | A rigid bar on a pivot; first, second or third class by where pivot, load and effort lie.
T: Pitch | The distance a screw advances per turn; VR = 2πR/pitch.
T: Self-locking | When efficiency is below 50% so the load can't drive the machine backwards.
SUM: Lever, wheel and axle, pulley, inclined plane, wedge and screw all trade force against distance.
SUM: Every complex machine is built from the six simple machines.
SUM: Third-class levers have MA < 1 and trade force for speed and range of movement.
Q: Name the six simple machines. | Lever, wheel and axle, pulley, inclined plane, wedge, screw.
Q: Why is a screw jack self-locking? | Its efficiency is below 50%, so friction prevents the load driving it backwards.
M1#physics-u04-33-q1: A ramp is 6 m long and rises 1.5 m. Ideal MA? | 4 | 1.5 | 6 | 0.25 | Length/height.
M2#physics-u04-33-q2: Your forearm is a lever of which class? | Third | First | Second | It's not a lever | The effort (biceps) is between the pivot (elbow) and the load (hand).
Q: What is a first-class lever? | One with the pivot between effort and load, like a seesaw or crowbar.
Q: What is a second-class lever? | One with the load between pivot and effort, like a wheelbarrow.
Q: What is a third-class lever? | One with the effort between pivot and load, like tweezers or your forearm.
Q: What is the velocity ratio of a wheel and axle? | VR = R/r.
Q: What does a fixed pulley do? | Changes the direction of the force.
Q: What is the velocity ratio of an inclined plane? | Length divided by height.
Q: What is a wedge? | A moving inclined plane, like an axe or knife.
Q: What is the velocity ratio of a screw? | VR = 2πR/pitch.
Q: A jack screw has 2 mm pitch and a 0.25 m handle. What is its VR? | About 785.
Q: Why is the forearm a lever with MA less than 1? | The biceps attaches near the elbow, trading force for speed and range of movement.
EXAM2#physics-u04-33-e1@1: Describe the lever, the wedge and the screw as simple machines. | 3 | A lever is a rigid bar on a pivot. A wedge is a moving inclined plane, such as an axe. A screw is an inclined plane wrapped around a cylinder. | Lever: rigid bar on a pivot ; Wedge: a moving inclined plane ; Screw: an inclined plane wrapped around a cylinder | Describing a wedge as a lever ; Calling a screw a kind of lever
EXAM3#physics-u04-33-e2@2: Calculate the VR of a car jack's screw with a 3 mm pitch turned by a 0.30 m handle, and the load a 30 N effort lifts if the efficiency is 40%. | 3 | For a screw, VR = 2πR/pitch = 2π × 0.30/0.003, so the screw's VR is enormous, 628. With 40% efficiency the MA is 0.40 × 628 = 251, so the effort lifts 7.5 kN. | Screw VR = 2πR/pitch ; Screw's VR is enormous (628) ; Effort lifts (7.5 kN) with 40% efficiency | Forgetting to convert the pitch to metres ; Using the VR without allowing for the efficiency
EXAM2#physics-u04-33-e3@3: Explain why a car jack stays up when you let go of the handle. | 3 | Screws and wedges usually have efficiency below 50%. This makes them self-locking: the load can't drive them backwards. That's why a car jack stays up when you let go. | Screws usually have efficiency below 50% ; → Which makes them self-locking ; The load can't drive them backwards | Saying the jack is held up by the effort ; Not linking the low efficiency to being self-locking
`;
