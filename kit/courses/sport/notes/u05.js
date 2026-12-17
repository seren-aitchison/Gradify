// SportGradify Biomechanics (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## Linear motion: distance, displacement, speed, velocity and acceleration
LV: Introductory · Foundation
S: Linear motion is movement in a straight or curved line where all parts of the body move the same distance in the same direction at the same time. This lesson defines the scalar and vector quantities used to describe it and shows how to calculate speed, velocity and acceleration.
O: Distinguish scalar and vector quantities in linear motion
O: Calculate speed, velocity and acceleration from performance data
O: Interpret linear motion descriptors in sporting examples
H: Scalars, vectors and the key quantities
P: **Linear motion** occurs when a body moves as a whole along a line, such as a sprinter running the 100 m or a skier gliding downhill. Quantities that have size only are **scalars**; those with size and direction are **vectors**. **Distance** (m) is the total path length travelled and is a scalar. **Displacement** (m) is the straight-line change in position from start to finish in a stated direction, so it is a vector. **Speed** is distance divided by time (m/s), while **velocity** is displacement divided by time (m/s) and also has a direction. **Acceleration** is the rate of change of velocity: final velocity minus initial velocity, divided by the time taken, measured in **m/s²**. A negative acceleration is often called **deceleration**.
H: Formulae to learn
- Speed = distance ÷ time.
- Velocity = displacement ÷ time.
- Acceleration = (final velocity − initial velocity) ÷ time.
- Units: distance and displacement in m, speed and velocity in m/s, acceleration in m/s².
- Always state a direction for vector answers, for example 5 m/s north or 2 m/s² forwards.
H: Sporting examples
- A 400 m runner on a standard track covers a distance of 400 m but finishes with a displacement close to zero.
- A swimmer completing 50 m in a 25 m pool has a displacement of 0 m.
- A sprinter's speed and velocity are almost the same because the 100 m is a straight line.
- A footballer who decelerates sharply to change direction experiences a large negative acceleration.
- A change of direction at constant speed is still a change in velocity, so it is an acceleration.
X: A 400 m race.
> A runner completes one lap of a 400 m track in 50 s and finishes where she started.
> Average speed = 400 ÷ 50 = 8 m/s.
> Displacement = 0 m, so average velocity = 0 ÷ 50 = 0 m/s.
> The two answers differ because speed uses distance and velocity uses displacement.
K: Distance and speed are scalars, displacement and velocity are vectors with direction, and acceleration is the change in velocity divided by time, measured in m/s².
!: Using speed and velocity as if they always mean the same thing. They are equal only when the path is a straight line in one direction; velocity depends on displacement, not distance.
EV: established | Displacement, velocity and acceleration are vector quantities and must be described with a direction.
T: Displacement | The straight-line change in position of a body in a given direction
T: Velocity | The rate of change of displacement, measured in m/s with a direction
T: Acceleration | The rate of change of velocity, measured in m/s²
SUM: Scalars have size only.
SUM: Vectors add direction.
SUM: Acceleration is change in velocity over time.
SRC: Hall S. J., Basic Biomechanics, 8th edition, McGraw-Hill Education, chapter 10 | secondary | 2019
SRC: Blazevich A. J., Sports Biomechanics: The Basics, 3rd edition, Bloomsbury Sport | secondary | 2017
Q: What is the difference between distance and displacement? | Distance is the total path length; displacement is the straight-line change in position in a given direction.
Q: What are the units of acceleration? | Metres per second squared (m/s²).
M1#sport-u05-01-q1@1: Which of these quantities is a vector? | Displacement | Total distance | Speed | Mass | Displacement has both size and a stated direction.
M2#sport-u05-01-q2@2: A swimmer completes 100 m in a 50 m pool in 60 s, finishing at the start wall. What is the average velocity? | 0 m/s | 1.67 m/s | 0.83 m/s | 2.0 m/s | Displacement is zero because she ends where she began, so velocity is zero.
NUM2#sport-u05-01-q3@2: A sprinter accelerates from rest to 10 m/s in 2.5 s. What is the average acceleration? | 4 | 0.05 | m/s² | Acceleration = (10 − 0) ÷ 2.5 = 4 m/s².
M3#sport-u05-01-q4@3: A cyclist rides round a circular velodrome at a constant 15 m/s. Which statement is correct? | She is accelerating because her direction changes | She has zero acceleration because speed is constant | Her velocity is constant because speed is constant | Her displacement increases steadily each lap | Velocity is a vector, so a change of direction is an acceleration even at constant speed.
SA2#sport-u05-01-q5@1,3: Explain why a 400 m runner can have a high average speed but an average velocity close to zero. | Speed is calculated from distance, the total path length, so 400 m in 50 s gives 8 m/s. Velocity is calculated from displacement, the straight-line change in position in a given direction. Because the runner finishes almost where she started, her displacement is close to zero. Her average velocity is therefore close to zero even though she ran fast. | Speed uses distance ; Velocity uses displacement ; Displacement near zero ; Calculation shown

## Distance–time and velocity–time graphs
LV: Introductory · Application
S: Graphs show how motion changes during a performance. This lesson explains how to read and sketch distance–time and velocity–time graphs and how to use gradients and areas to find speed, acceleration and distance.
O: Interpret the shape of distance–time graphs
O: Interpret the shape and gradient of velocity–time graphs
O: Use gradient and area under a velocity–time graph in calculations
H: Distance–time graphs
P: A **distance–time graph** plots distance on the y-axis against time on the x-axis. Its **gradient** (rise divided by run) equals **speed**. A **horizontal line** shows the performer is **stationary**. A **straight sloping line** shows **constant speed**, and a steeper line means a faster speed. A **curve getting steeper** shows **acceleration**, while a curve becoming flatter shows **deceleration**. Graphs are usually drawn from timing gates, video analysis or GPS data and help coaches see where a performer gains or loses time.
H: Velocity–time graphs
- The gradient of a velocity–time graph equals **acceleration**.
- A horizontal line means **constant velocity** (zero acceleration).
- A line sloping upwards means positive acceleration; sloping down means deceleration.
- A line below the time axis means the performer is moving in the opposite direction.
- The **area under the graph** equals the **displacement** (distance in one direction).
H: Reading a 100 m sprint
- 0–about 6 s: steep then flattening curve as the sprinter accelerates.
- Maximum velocity is usually reached between about 50 m and 70 m in elite sprinters.
- The final metres often show a slight fall in velocity as fatigue sets in.
- The winner is often the athlete who decelerates least, not the one with the highest peak.
- Split times every 10 m allow a velocity–time graph to be built.
X: Area under a velocity–time graph.
> A sprinter accelerates uniformly from 0 to 10 m/s in 4 s, then runs at 10 m/s for 6 s.
> Area of the triangle (first 4 s) = 0.5 × 4 × 10 = 20 m.
> Area of the rectangle (next 6 s) = 6 × 10 = 60 m.
> Total displacement = 20 + 60 = 80 m in 10 s.
K: On a distance–time graph the gradient is speed; on a velocity–time graph the gradient is acceleration and the area under the line is the distance travelled.
!: Reading a horizontal line on a velocity–time graph as standing still. A horizontal line on a velocity–time graph means constant velocity; only a horizontal line on a distance–time graph means stationary.
EV: established | The gradient of a velocity–time graph gives acceleration and the area beneath it gives displacement.
T: Gradient | The steepness of a line, change in y divided by change in x
T: Distance–time graph | A graph whose gradient shows speed
T: Velocity–time graph | A graph whose gradient shows acceleration and whose area shows displacement
SUM: Distance–time gradient = speed.
SUM: Velocity–time gradient = acceleration.
SUM: Area under velocity–time = distance.
SRC: Blazevich A. J., Sports Biomechanics: The Basics, 3rd edition, Bloomsbury Sport, chapter 1 | secondary | 2017
SRC: Mackala K., "Optimisation of performance through kinematic analysis of the different phases of the 100 metres", New Studies in Athletics 22(2), 7–16 | primary | 2007
Q: What does a horizontal line on a distance–time graph show? | The performer is stationary.
Q: What does the area under a velocity–time graph represent? | The displacement (distance travelled).
M1#sport-u05-02-q1@1: On a distance–time graph, what does the gradient represent? | Speed | Acceleration | Displacement | Force | Gradient is distance divided by time, which is speed.
M2#sport-u05-02-q2@2: A velocity–time graph shows a straight line sloping downwards to the time axis. What is the performer doing? | Decelerating at a constant rate | Moving at constant velocity | Standing still throughout | Accelerating at a rising rate | A negative gradient on a velocity–time graph is a steady deceleration.
NUM2#sport-u05-02-q3@3: A rower moves at a constant 5 m/s for 8 s. Using a velocity–time graph, what distance is covered? | 40 | 0 | m | Area of the rectangle = 5 × 8 = 40 m.
M3#sport-u05-02-q4@3: Two sprinters reach the same peak velocity, but A wins. Which velocity–time feature most likely explains this? | A's line falls less in the final phase | A's line has a flatter early gradient | A's line drops below the time axis | A's line is horizontal from the start | Holding velocity late in the race reduces time lost to fatigue.
SA2#sport-u05-02-q5@2,3: Describe the shape of a velocity–time graph for a 100 m sprint and explain what each part shows. | The line starts at zero and rises steeply, showing high acceleration out of the blocks. The gradient then decreases as the sprinter approaches maximum velocity, reached around 50–70 m for elite athletes. The line becomes almost horizontal, showing near-constant velocity. Near the finish it may slope slightly down, showing deceleration due to fatigue. | Rises from zero ; Gradient falls towards peak ; Plateau at maximum velocity ; Late deceleration

## Angular motion
LV: Intermediate · Foundation
S: Angular motion is movement around an axis, as when a gymnast somersaults or a limb rotates at a joint. This lesson explains axes of rotation, how angular motion is produced by eccentric forces and how angular displacement, velocity and acceleration are measured.
O: Describe angular motion and the three axes of rotation
O: Explain how an eccentric force creates rotation
O: Calculate angular velocity and acceleration
H: Producing rotation
P: **Angular motion** is movement of a body or body part in a circular path about an **axis of rotation**. It is produced when a force is applied outside the centre of mass, an **eccentric force**, creating a turning effect called a **moment** or **torque**. Torque equals force multiplied by the **perpendicular distance** from the axis (N m). A diver who pushes off the board with her centre of mass in front of her feet creates forward rotation. A force applied through the centre of mass, a **direct force**, produces only linear motion.
H: Axes of rotation
- **Longitudinal axis**: runs head to toe; rotation in the transverse plane, such as a figure skater's spin or a discus turn.
- **Transverse axis**: runs side to side; rotation in the sagittal plane, such as a front somersault.
- **Frontal (sagittal–transverse) axis**: runs front to back; rotation in the frontal plane, such as a cartwheel.
- Each axis passes through the centre of mass during flight.
- Some texts call the front-to-back axis the anterior–posterior or sagittal axis, so learn the description as well as the name.
H: Angular descriptors
- **Angular displacement**: the smallest change in angle between start and finish positions, in degrees or **radians** (1 revolution = 360° = 2π rad ≈ 6.28 rad).
- **Angular velocity**: angular displacement ÷ time (rad/s).
- **Angular acceleration**: change in angular velocity ÷ time (rad/s²).
- These mirror the linear descriptors of displacement, velocity and acceleration.
- A tennis serve involves high angular velocities at the shoulder and elbow.
X: A somersault.
> A gymnast completes one full somersault (2π rad ≈ 6.28 rad) in 0.8 s.
> Angular velocity = 6.28 ÷ 0.8 ≈ 7.85 rad/s.
> The rotation is about the transverse axis.
> It was started by an eccentric force at take-off.
K: Angular motion is rotation about an axis caused by an eccentric force (torque), described by angular displacement, angular velocity and angular acceleration, about the longitudinal, transverse or frontal axis.
!: Thinking any force makes a body spin. Only a force acting outside the centre of mass produces rotation; a force through the centre of mass gives linear motion.
EV: established | An eccentric force produces a torque equal to force multiplied by its perpendicular distance from the axis.
T: Eccentric force | A force applied outside the centre of mass, causing rotation
T: Torque | The turning effect of a force, equal to force × perpendicular distance
T: Radian | The unit of angle where 2π radians equal one full revolution
SUM: Rotation needs an eccentric force.
SUM: Three axes through the centre of mass.
SUM: Angular velocity in rad/s.
SRC: Hall S. J., Basic Biomechanics, 8th edition, McGraw-Hill Education, chapters 11 and 13 | secondary | 2019
SRC: Hamill J., Knutzen K. M. and Derrick T. R., Biomechanical Basis of Human Movement, 4th edition, Lippincott Williams and Wilkins | secondary | 2015
Q: What type of force produces angular motion? | An eccentric force, applied outside the centre of mass.
Q: How many radians are in one revolution? | 2π, about 6.28 rad.
M1#sport-u05-03-q1@1: About which axis does a figure skater rotate during an upright spin? | Longitudinal | Transverse | Frontal | Horizontal | The longitudinal axis runs from head to toe.
M2#sport-u05-03-q2@2: A diver leaves the board with the reaction force passing behind her centre of mass. What happens? | She rotates because the force is eccentric | She moves only in a straight line | She cannot leave the board at all | She rotates only after entering the water | A force outside the centre of mass creates a torque and rotation.
NUM2#sport-u05-03-q3@3: A gymnast rotates through 6.28 rad in 0.5 s. What is the average angular velocity? | 12.56 | 0.1 | rad/s | Angular velocity = 6.28 ÷ 0.5 = 12.56 rad/s.
M3#sport-u05-03-q4@3: Which movement involves rotation mainly about the frontal axis? | A cartwheel | A front somersault | A pirouette | A discus turn | A cartwheel rotates in the frontal plane about the front-to-back axis.
SA2#sport-u05-03-q5@1,2: Explain how a trampolinist starts a forward somersault. | At take-off, the trampolinist leans forward so that the reaction force from the bed passes behind the centre of mass. This makes the force eccentric, creating a torque about the transverse axis. The torque causes forward angular acceleration. In the air the body rotates about the transverse axis through the centre of mass. | Lean forward ; Force outside centre of mass ; Torque created ; Transverse axis

## Centre of mass and stability
LV: Intermediate · Application
S: The centre of mass is the point at which the mass of a body can be considered to be concentrated. This lesson explains how the centre of mass moves with body position and how the factors affecting stability are used in sport.
O: Define centre of mass and explain how it changes with body position
O: Describe the factors that affect stability
O: Apply stability principles to sporting techniques
H: Centre of mass
P: The **centre of mass** (or centre of gravity) is the point about which a body's mass is evenly balanced. In a standing person it lies roughly in the pelvis, at about 55–57% of standing height, slightly lower on average in women. Because the body is made of moving segments, the centre of mass moves whenever limbs move, and it can even lie **outside the body**, as in a high jumper's arched **Fosbury flop**. **Stability** is the ability of a body to resist being moved from its balanced position, and **balance** is maintained when the **line of gravity** falls within the **base of support**.
H: Factors affecting stability
- **Height of the centre of mass**: lower is more stable, as in a wrestler's crouched stance.
- **Size of the base of support**: wider is more stable, as in a rugby scrum stance.
- **Line of gravity**: more stable when it falls near the centre of the base of support.
- **Mass**: greater mass gives greater inertia and stability, as in a sumo wrestler.
- **Number of points of contact**: more points of contact, such as in a headstand, increase stability.
H: When instability helps
- A sprinter in the set position moves the line of gravity close to the front edge of the base of support.
- When the gun fires, the line of gravity passes outside the base, aiding a fast start.
- A swimmer on the blocks leans forward to fall into the dive quickly.
- Defenders in basketball keep a low, wide stance but on the balls of the feet to move quickly.
- Coaches must balance stability against the need for rapid movement.
X: Fosbury flop.
> A high jumper arches her back over the bar.
> Her arms, head and legs hang below the bar on either side.
> Her centre of mass can pass just below the bar while each body part clears it in turn.
> She clears a higher bar for the same take-off effort.
K: The centre of mass shifts with body position, and stability increases with a lower centre of mass, a wider base of support, a central line of gravity, more mass and more points of contact.
!: Assuming athletes always want maximum stability. Sprint and swim starts deliberately reduce stability so the athlete can move off quickly.
EV: established | Balance is maintained when the line of gravity falls within the base of support.
EV: established | In the Fosbury flop the jumper's centre of mass may pass below the bar.
T: Centre of mass | The point at which a body's mass is concentrated and balanced
T: Base of support | The area enclosed by the points of contact with the ground
T: Line of gravity | A vertical line passing downwards from the centre of mass
SUM: Centre of mass moves with posture.
SUM: Low and wide is stable.
SUM: Starts use controlled instability.
SRC: Hall S. J., Basic Biomechanics, 8th edition, McGraw-Hill Education, chapter 13 | secondary | 2019
SRC: Dapena J., "Mechanics of translation in the Fosbury-flop", Medicine and Science in Sports and Exercise 12(1), 37–44 | primary | 1980
Q: What is the line of gravity? | A vertical line from the centre of mass down to the ground.
Q: Where does the centre of mass lie in a standing person? | Roughly in the pelvis, at about 55–57% of standing height.
M1#sport-u05-04-q1@1: Which change would make a judo player more stable? | Lowering the centre of mass | Narrowing the base of support | Standing on one foot | Moving the line of gravity outside the base | A lower centre of mass increases stability.
M2#sport-u05-04-q2@2: Why does a sprinter shift weight forward in the set position? | To bring the line of gravity near the front of the base | To increase the size of the base of support | To raise stability before the gun | To lower the total body mass | Being close to the edge of the base allows a quicker loss of balance forward.
TF2#sport-u05-04-q3@1: The centre of mass of a performer must always lie inside the body. | false | In arched or piked positions, such as the Fosbury flop, the centre of mass can lie outside the body.
M3#sport-u05-04-q4@3: A goalkeeper waiting for a penalty widens her stance and bends her knees. What is the main trade-off? | More stability but she must still move quickly | Less stability and slower movement | No effect on stability or speed | Higher centre of mass and more speed | A wide low stance resists being off-balanced, but too much stability slows the dive.
SA2#sport-u05-04-q5@2,3: Explain how a rugby player can make himself more stable before contact. | He can lower his centre of mass by bending at the knees and hips. He can widen his base of support by placing his feet apart. He should keep his line of gravity in the centre of his base and lean slightly towards the oncoming force. A greater mass also helps resist being moved. | Lower centre of mass ; Wider base ; Central line of gravity ; Mass or lean into contact

## Newton's laws of motion
LV: Introductory · Foundation
S: Newton's three laws describe how forces change motion. This lesson explains inertia, the relationship between force, mass and acceleration, and action–reaction pairs, using sporting examples.
O: State Newton's three laws of motion
O: Apply each law to a sporting example
O: Use F = ma in calculations
H: The three laws
P: Isaac Newton set out his laws of motion in the **Principia** of 1687. **Newton's first law (law of inertia)** states that a body remains at rest or in uniform motion in a straight line unless acted on by an **external unbalanced force**. **Inertia** is the resistance of a body to a change in its state of motion and depends on its **mass**. **Newton's second law (law of acceleration)** states that the rate of change of momentum is proportional to the force applied and takes place in the direction of the force; for a constant mass this gives **F = ma**. **Newton's third law (law of reaction)** states that for every action there is an equal and opposite reaction.
H: Examples in sport
- First law: a penalty ball stays on the spot until kicked, then travels until gravity, air resistance or the keeper change its motion.
- Second law: a harder kick gives the ball greater acceleration; a heavier ball accelerates less for the same force.
- Third law: a sprinter pushes back and down on the blocks, and the blocks push the sprinter forwards and up.
- The ground reaction force is the third-law reaction to the force the athlete applies to the ground.
- Action and reaction act on different bodies, so they do not cancel each other.
H: Using F = ma
- F is the net force in newtons (N), m is mass in kg, and a is acceleration in m/s².
- 1 N is the force needed to accelerate 1 kg at 1 m/s².
- Rearranged: a = F ÷ m and m = F ÷ a.
- Use the net (resultant) force, not a single force, in calculations.
- The acceleration always acts in the direction of the net force.
X: A sprint start.
> A 70 kg sprinter produces a net horizontal force of 560 N from the blocks.
> Acceleration = F ÷ m = 560 ÷ 70 = 8 m/s².
> The sprinter pushes on the blocks and the blocks push back with an equal force (third law).
> Without this net force, the sprinter would stay at rest (first law).
K: Newton's first law describes inertia, the second law gives F = ma, and the third law states that every action has an equal and opposite reaction acting on a different body.
!: Thinking action and reaction forces cancel out. They act on different bodies, so each can still cause acceleration of the body it acts on.
EV: established | Newton's laws accurately describe motion at the speeds and sizes found in sport.
T: Inertia | The resistance of a body to a change in its state of motion
T: Net force | The overall force acting on a body when all forces are combined
T: Newton | The unit of force; 1 N accelerates 1 kg at 1 m/s²
SUM: First law: inertia.
SUM: Second law: F = ma.
SUM: Third law: equal and opposite.
SRC: Newton I., Philosophiae Naturalis Principia Mathematica, London | primary | 1687
SRC: Hall S. J., Basic Biomechanics, 8th edition, McGraw-Hill Education, chapter 12 | secondary | 2019
Q: What is inertia? | The resistance of a body to a change in its state of motion, which depends on mass.
Q: State the equation for Newton's second law with constant mass. | Force = mass × acceleration (F = ma).
M1#sport-u05-05-q1@1: Which of Newton's laws describes inertia? | The first law | The second law | The third law | The law of gravitation | The first law states a body stays at rest or in uniform motion unless acted on.
M2#sport-u05-05-q2@2: A swimmer pushes back on the water with her hands and moves forward. Which law best explains this? | The third law | The first law | The law of inertia | The law of gravitation | The water pushes forward on the hand with an equal and opposite force.
NUM2#sport-u05-05-q3@3: A 75 kg sprinter accelerates at 3 m/s². What net force is acting on him? | 225 | 0 | N | F = ma = 75 × 3 = 225 N.
M3#sport-u05-05-q4@3: Two players are hit by the same net force. Player A has twice the mass of player B. Which is true? | A has half B's acceleration | A has twice B's acceleration | Both accelerate equally | Neither player accelerates | From a = F ÷ m, doubling mass halves acceleration.
SA2#sport-u05-05-q5@1,2: Apply Newton's three laws to a footballer taking a penalty kick. | The ball stays at rest on the spot until the kicking foot applies an unbalanced force (first law). The ball's acceleration is proportional to the force applied and occurs in the direction of the force, so a harder kick produces a faster ball (second law). As the foot pushes on the ball, the ball pushes back on the foot with an equal and opposite force (third law). | First law and inertia ; Second law and F = ma ; Direction of force ; Third law reaction

## Types of force in sport
LV: Introductory · Application
S: Forces are pushes or pulls that can change the motion or shape of a body. This lesson classifies the internal and external forces acting in sport and explains weight, reaction, friction and air resistance.
O: Distinguish internal and external forces
O: Describe weight, reaction, friction and air resistance
O: Describe the effects of force on a body
H: What forces do
P: A **force** is a push or pull, measured in newtons (N), that can **start** a body moving, **accelerate** it, **decelerate** it, **change its direction** or **change its shape**. **Internal forces** are produced inside the body by skeletal muscles pulling on bones. **External forces** come from outside the body. The main external forces in sport are **weight**, **reaction**, **friction** and **air resistance** (or **drag** in water). Forces are vectors, so each has a **size** (magnitude), **direction** and **point of application**, and together these determine the effect of the force.
H: External forces
- **Weight** = mass × gravitational field strength (W = mg, with g ≈ 9.81 N/kg); it acts downwards from the centre of mass.
- **Reaction** (ground reaction force): the equal and opposite force from a surface the athlete pushes on.
- **Friction**: opposes the motion or attempted motion of two surfaces sliding over each other.
- **Air resistance**: opposes motion through air and increases with velocity.
- **Drag** in water is much larger than in air because water is denser.
H: Balanced and unbalanced forces
- **Balanced forces**: net force is zero, so the body is at rest or at constant velocity.
- **Unbalanced forces**: net force is not zero, so the body accelerates in the direction of the net force.
- A parachutist reaches terminal velocity when air resistance equals weight.
- A sprinter accelerates while the forward friction force exceeds air resistance.
- Changes of shape include a tennis ball compressing against the strings.
X: Weight of a gymnast.
> A gymnast has a mass of 50 kg.
> Weight = mg = 50 × 9.81 = 490.5 N downwards.
> Standing still, the floor pushes up with a reaction force of 490.5 N.
> The forces are balanced, so she does not accelerate.
K: Forces can start, stop, speed up, slow down, redirect or deform a body; the main external forces are weight, reaction, friction and air resistance, and only unbalanced forces cause acceleration.
!: Confusing mass and weight. Mass is the amount of matter in kg; weight is the force of gravity on that mass in N.
EV: established | Weight is the product of mass and gravitational field strength, about 9.81 N/kg at the Earth's surface.
T: Weight | The gravitational force on a body, W = mg, acting downwards
T: Reaction force | The equal and opposite force exerted by a surface on a body pushing against it
T: Unbalanced force | A situation where the net force is not zero, so acceleration occurs
SUM: Forces change motion or shape.
SUM: Weight, reaction, friction, air resistance.
SUM: Unbalanced forces cause acceleration.
SRC: Blazevich A. J., Sports Biomechanics: The Basics, 3rd edition, Bloomsbury Sport, chapter 3 | secondary | 2017
SRC: McGinnis P. M., Biomechanics of Sport and Exercise, 4th edition, Human Kinetics | secondary | 2020
Q: What is the formula for weight? | Weight = mass × gravitational field strength (W = mg).
Q: What is the difference between an internal and an external force? | Internal forces come from muscles inside the body; external forces act from outside, such as weight and friction.
M1#sport-u05-06-q1@1: Which of these is an internal force? | A muscle pulling on a bone | The weight of the body | Friction from the track | Air resistance on a cyclist | Internal forces are produced inside the body by muscles.
M2#sport-u05-06-q2@2: A skydiver falls at a constant velocity. What can be said about the forces on her? | They are balanced | Weight exceeds air resistance | Air resistance exceeds weight | Only weight is acting | Constant velocity means zero net force, so forces are balanced.
NUM2#sport-u05-06-q3@2: What is the weight of a 60 kg athlete, using g = 9.81 N/kg? | 588.6 | 1 | N | W = mg = 60 × 9.81 = 588.6 N.
M3#sport-u05-06-q4@3: A tennis ball flattens against the racket strings and then rebounds. Which effects of force are shown? | A change of shape and of direction | Only a change of speed | Only a change of shape | No effect, as forces are balanced | The strings deform the ball and then reverse its direction of travel.
SA2#sport-u05-06-q5@2,3: Describe the external forces acting on a sprinter during the acceleration phase and explain why she accelerates. | Weight acts downwards from her centre of mass and the ground reaction force acts upwards and forwards from the track. Friction between the spikes and the track acts forwards, preventing slipping, while air resistance acts backwards. She accelerates because the forward forces are greater than air resistance, so there is a net forward unbalanced force. | Weight and reaction ; Friction forward ; Air resistance backward ; Net unbalanced force

## Free-body diagrams
LV: Intermediate · Application
S: Free-body diagrams show all the external forces acting on a body at one instant. This lesson explains how to draw them accurately and how to use them to find the net force and predict motion.
O: Draw free-body diagrams for sporting situations
O: Represent the size and direction of forces with arrows
O: Use a free-body diagram to calculate net force
H: Drawing the diagram
P: A **free-body diagram** is a simple sketch of a performer or object that shows every **external force** acting on it at a particular instant. Each force is drawn as an **arrow**: the arrow starts at the **point of application**, points in the **direction** of the force, and its **length** shows the relative **size**. **Weight** is drawn from the centre of mass straight down. **Reaction** is drawn from the point of contact with the ground. **Friction** is drawn at the point of contact, parallel to the surface. **Air resistance** is drawn from the centre of mass, opposite to the direction of motion. Each arrow should be labelled.
H: Rules for accuracy
- Draw only external forces; do not include muscle forces.
- Weight and reaction are equal in length when there is no vertical acceleration.
- Friction usually acts in the direction of motion at the foot of a runner, because the foot pushes backward on the ground.
- Air resistance is drawn short for a jogger but long for a sprint cyclist.
- An object in flight has no reaction or friction forces.
H: Finding the net force
- Add forces acting in the same direction and subtract those in opposite directions.
- Do this separately for vertical and horizontal forces.
- The resultant force shows the direction of acceleration.
- If forces are balanced, the body is stationary or at constant velocity.
- A parallelogram of forces can be used to combine two angled forces.
X: A long jumper at take-off.
> The jumper's weight is 700 N downwards; the ground reaction force is 2,100 N upwards.
> Net vertical force = 2,100 − 700 = 1,400 N upwards.
> Friction acts backwards at the foot as she drives up, slightly reducing horizontal speed.
> The large upward net force gives the vertical velocity needed for flight.
K: A free-body diagram shows every external force on a body at one instant as a labelled arrow whose start, direction and length show point of application, direction and size, allowing the net force and resulting acceleration to be found.
!: Drawing friction backwards on a sprinter's foot during acceleration. The foot pushes back on the track, so friction on the foot acts forwards.
EV: established | The net force from a free-body diagram determines the direction of acceleration of the body.
T: Free-body diagram | A sketch showing all external forces acting on a body at one instant
T: Resultant force | The single force that has the same effect as all the forces combined
T: Point of application | The point at which a force acts on a body
SUM: Show external forces only.
SUM: Arrow length shows size.
SUM: Net force gives acceleration.
SRC: Hall S. J., Basic Biomechanics, 8th edition, McGraw-Hill Education, chapter 3 | secondary | 2019
SRC: Bartlett R., Introduction to Sports Biomechanics: Analysing Human Movement Patterns, 2nd edition, Routledge | secondary | 2007
Q: Where is the weight arrow drawn on a free-body diagram? | From the centre of mass vertically downwards.
Q: What does the length of an arrow on a free-body diagram show? | The relative size of the force.
M1#sport-u05-07-q1@1: Which forces act on a shot put in flight, ignoring air resistance? | Weight only | Weight and reaction | Weight and friction | Reaction and friction | In the air there is no contact, so only weight acts.
M2#sport-u05-07-q2@2: On a free-body diagram of a sprinter accelerating, which way should the friction arrow point? | Forwards, in the direction of motion | Backwards, against the motion | Vertically upwards from the foot | Vertically downwards from the hip | The foot pushes back on the track, so friction on the foot acts forwards.
NUM2#sport-u05-07-q3@3: A 70 kg jumper has a ground reaction force of 1,500 N upwards and weight of 700 N. What is the net vertical force? | 800 | 0 | N | Net force = 1,500 − 700 = 800 N upwards.
M3#sport-u05-07-q4@3: A cyclist moves at constant velocity on a flat road. How should the horizontal arrows compare? | Forward friction equals air resistance | Air resistance is longer than friction | Friction is longer than air resistance | There are no horizontal forces | Constant velocity means balanced forces, so the arrows are equal.
SA2#sport-u05-07-q5@1,3: Describe a free-body diagram for a sprinter just after leaving the blocks and explain what it shows about his motion. | Weight is drawn downwards from the centre of mass, and the reaction force upwards from the foot, roughly equal in size. Friction is drawn forwards from the foot, and air resistance backwards from the centre of mass. The friction arrow is much longer than the air resistance arrow. This shows a net forward force, so the sprinter is accelerating. | Weight and reaction arrows ; Friction forward ; Small air resistance ; Net forward force

## Impulse and momentum
LV: Intermediate · Application
S: Momentum is the quantity of motion a body has, and impulse is how a force changes it over time. This lesson explains both quantities, how to interpret force–time graphs, and how athletes manipulate impulse to speed up, slow down or absorb impact.
O: Define momentum and impulse and calculate each
O: Interpret force–time graphs for different phases of a sprint
O: Explain how athletes increase or decrease impulse in sport
H: Momentum and impulse
P: **Momentum** is the product of mass and velocity (**momentum = mv**, measured in **kg m/s**), so a heavier or faster player is harder to stop. **Impulse** is the product of force and the time for which it acts (**impulse = F × t**, measured in **N s**). Rearranging Newton's second law shows that **impulse equals the change in momentum**. An athlete can therefore change momentum either by applying a larger force or by applying a force for longer. On a **force–time graph**, impulse is the **area under the curve**: area above the time axis is positive impulse, and area below it is negative impulse.
H: Force–time graphs in sprinting
- At the start, positive impulse (propulsion) is much larger than negative impulse (braking), so the sprinter accelerates.
- In the middle of the race, positive and negative impulse are equal, so velocity is constant.
- Near the finish, negative impulse is larger than positive impulse, so the sprinter decelerates.
- Net impulse is found by subtracting negative impulse from positive impulse.
- Force plates are used to record ground reaction force against time.
H: Using impulse in sport
- To increase outgoing momentum, extend the time of force application, such as a long throwing action in the javelin.
- A follow-through in golf or tennis keeps the club or racket in contact for slightly longer.
- To reduce impact forces, increase the time over which momentum is lost, such as bending the knees on landing.
- Goalkeepers draw the ball into the body to cushion a catch.
- Crash mats and padded landing areas extend stopping time and reduce peak force.
X: Kicking a football.
> A 0.45 kg football is kicked from rest to 30 m/s.
> Change in momentum = 0.45 × 30 = 13.5 kg m/s.
> Impulse applied by the foot = 13.5 N s.
> If contact lasts 0.01 s, the average force is 13.5 ÷ 0.01 = 1,350 N.
K: Momentum is mass × velocity, impulse is force × time and equals the change in momentum, and athletes increase contact time to generate speed or to cushion impact forces.
!: Thinking a softer landing changes the total impulse needed to stop. The change in momentum is the same; bending the knees spreads it over more time so the peak force is lower.
EV: established | Impulse is equal to the change in momentum of a body.
EV: established | Increasing landing time by flexing the hips, knees and ankles reduces peak ground reaction force.
T: Momentum | The quantity of motion, mass × velocity, in kg m/s
T: Impulse | Force × time, equal to the change in momentum, in N s
T: Force–time graph | A graph whose area shows impulse
SUM: Momentum = mv.
SUM: Impulse = Ft = change in momentum.
SUM: Longer contact, lower peak force.
SRC: Blazevich A. J., Sports Biomechanics: The Basics, 3rd edition, Bloomsbury Sport, chapter 4 | secondary | 2017
SRC: Hall S. J., Basic Biomechanics, 8th edition, McGraw-Hill Education, chapter 12 | secondary | 2019
Q: What is the unit of impulse? | Newton seconds (N s).
Q: What does the area under a force–time graph represent? | Impulse.
M1#sport-u05-08-q1@1: Which pair of quantities gives momentum when multiplied? | Mass and velocity | Force and time | Mass and acceleration | Force and distance | Applying the standard result: Momentum = mass × velocity.
M2#sport-u05-08-q2@2: At the end of a 100 m race the sprinter is slowing down. What does the force–time graph show? | Negative impulse larger than positive impulse | Positive impulse larger than negative impulse | Positive and negative impulse equal | No negative impulse at all | A net negative impulse means momentum is falling.
NUM2#sport-u05-08-q3@1: What is the momentum of a 90 kg rugby player running at 6 m/s? | 540 | 0 | kg m/s | Momentum = mv = 90 × 6 = 540 kg m/s.
M3#sport-u05-08-q4@3: Why do gymnasts bend their knees and hips on landing? | To extend the time of impact and lower peak force | To reduce the total change in momentum needed | To increase their impulse and bounce higher | To raise the centre of mass at contact | The same impulse spread over more time requires a smaller force.
SA2#sport-u05-08-q5@2,3: Explain how a sprinter's force–time graph changes from the start to the finish of a 100 m race. | At the start the area above the axis (positive impulse) is much larger than the area below (negative impulse), giving a net positive impulse and acceleration. In the middle phase the two areas are equal, so net impulse is zero and velocity is constant. At the finish the negative impulse is greater than the positive impulse, giving a net negative impulse and deceleration as fatigue sets in. | Start net positive ; Middle equal ; Finish net negative ; Link to acceleration

## Friction
LV: Intermediate · Foundation
S: Friction is the force that opposes two surfaces sliding over each other. This lesson explains static and sliding friction, the factors that affect friction, and how friction is increased or reduced in different sports.
O: Distinguish static and sliding friction
O: Explain the factors that affect friction
O: Apply friction principles to equipment and technique
H: Static and sliding friction
P: **Friction** is a force that opposes the motion, or tendency to motion, of one surface over another. **Static friction** acts when surfaces are not yet sliding, and it increases up to a **maximum** (limiting friction) as the applied force rises. Once sliding begins, **sliding (dynamic) friction** acts and is usually slightly smaller than maximum static friction. The size of the limiting friction force is given by **F = μR**, where **μ** is the **coefficient of friction** for the two surfaces and **R** is the **normal reaction force** pressing them together. In running, friction acts forwards at the foot because the foot pushes backwards on the ground.
H: Factors affecting friction
- **Roughness of the surfaces**: rougher surfaces, such as spikes on a track, increase μ.
- **Normal reaction force**: a greater force pressing the surfaces together increases friction, such as a cyclist leaning on the saddle on a steep climb.
- **Temperature**: curling stones slide further on a slightly warmed, swept ice surface.
- **Surface condition**: wet or icy surfaces usually reduce friction.
- In the simple model, the contact area does not change the friction force.
H: Friction in sport
- **Increase friction**: spikes, studs, rubber soles, chalk on gymnasts' hands, grip tape on bats and rackets.
- **Reduce friction**: waxed skis, smooth skates, sweeping in curling.
- Too much grip can raise injury risk, for example studs catching in turf during a twisting movement.
- Fluid friction (drag) acts in air and water and is covered separately.
- Rolling friction, as on bicycle tyres, is much smaller than sliding friction.
X: Sprint spikes.
> A sprinter pushes down on the track with a normal reaction of 900 N.
> With spikes, the coefficient of friction is about 0.8.
> Maximum friction = μR = 0.8 × 900 = 720 N.
> This grip allows a large horizontal push without slipping.
K: Friction opposes sliding between surfaces; static friction rises to a limit of μR, sliding friction is slightly smaller, and friction increases with rougher surfaces and greater normal reaction.
!: Thinking friction always acts backwards. Friction opposes the sliding of the foot on the ground; because the foot pushes back, friction on the runner acts forwards.
EV: established | Limiting friction is proportional to the normal reaction force, F = μR.
T: Coefficient of friction | A number describing the grip between two surfaces
T: Static friction | Friction acting between surfaces that are not sliding
T: Normal reaction | The force pressing two surfaces together, at right angles to the surface
SUM: Static friction rises to a limit.
SUM: F = μR.
SUM: Grip or glide by changing surfaces.
SRC: McGinnis P. M., Biomechanics of Sport and Exercise, 4th edition, Human Kinetics, chapter 1 | secondary | 2020
SRC: Hamill J., Knutzen K. M. and Derrick T. R., Biomechanical Basis of Human Movement, 4th edition, Lippincott Williams and Wilkins | secondary | 2015
Q: What is the equation for limiting friction? | F = μR, coefficient of friction × normal reaction.
Q: Which is usually larger, maximum static friction or sliding friction? | Maximum static friction.
M1#sport-u05-09-q1@1: Which type of friction acts before two surfaces start to slide? | Static friction | Sliding friction | Rolling friction | Fluid friction | Static friction acts while there is no relative sliding.
M2#sport-u05-09-q2@2: Why do curlers sweep the ice in front of the stone? | To reduce friction so the stone travels further | To increase the normal reaction on the stone | To add spin and increase friction | To roughen the ice and slow the stone | Sweeping warms and smooths the ice, lowering friction.
NUM2#sport-u05-09-q3@2: A trainer has a coefficient of friction of 0.6 on a sports hall floor. The normal reaction is 800 N. What is the maximum friction force? | 480 | 1 | N | F = μR = 0.6 × 800 = 480 N.
M3#sport-u05-09-q4@3: A footballer slips when changing direction on wet grass. What change would most help? | Wearing longer studs | Wearing smooth-soled shoes | Reducing body mass sharply | Running more upright and faster | Longer studs dig into the turf and increase grip.
SA2#sport-u05-09-q5@1,3: Explain how friction is manipulated in two different sports. | In sprinting, spikes increase the roughness of the contact and the coefficient of friction, so the athlete can push hard horizontally without slipping, allowing greater acceleration. In skiing, wax reduces the coefficient of friction between the skis and the snow, so the skier slides with less resistance and reaches higher speeds. In both cases the equipment changes μ to suit the demands of the sport. | Increase friction example ; Effect on grip ; Reduce friction example ; Effect on speed

## Levers
LV: Introductory · Foundation
S: The skeleton and muscles work together as lever systems to produce movement. This lesson explains the parts of a lever, the three classes of lever and examples of each in the body during sport.
O: Identify the fulcrum, effort and load in a lever system
O: Classify first, second and third class levers
O: Give sporting examples of each class of lever
H: Parts of a lever
P: A **lever** is a rigid bar that turns about a pivot. In the body, the **bone** is the bar, the **joint** is the **fulcrum** (pivot), the **muscle** provides the **effort**, and the **load** is the weight of the body part plus anything being moved, such as a dumbbell. The class of lever depends on which component lies **in the middle**. A helpful memory aid is **FLE 1-2-3**: in a **first class** lever the **fulcrum** is in the middle, in a **second class** lever the **load** is in the middle, and in a **third class** lever the **effort** is in the middle.
H: The three classes
- **First class** (load–fulcrum–effort): the fulcrum lies between load and effort, like a seesaw.
- **Second class** (fulcrum–load–effort): the load lies between fulcrum and effort, like a wheelbarrow.
- **Third class** (fulcrum–effort–load): the effort lies between fulcrum and load, like a pair of tweezers.
- Most levers in the human body are **third class**.
- The effort arm is the distance from fulcrum to effort; the load arm is the distance from fulcrum to load.
H: Examples in sport
- First class: extension of the neck when heading a ball, with the atlanto-occipital joint as the fulcrum.
- First class: elbow extension by the triceps, such as in an overhead throw.
- Second class: plantarflexion at the ankle when rising onto the toes in a sprint start or jump, with the ball of the foot as fulcrum.
- Third class: elbow flexion by the biceps in a bicep curl.
- Third class: hip flexion when driving the knee up in sprinting.
X: Bicep curl.
> The elbow joint is the fulcrum.
> The biceps inserts on the radius just below the elbow, providing the effort.
> The load is the forearm plus the dumbbell in the hand.
> Effort lies between fulcrum and load, so this is a third class lever.
K: Levers have a fulcrum, effort and load; the middle component defines the class (FLE 1-2-3), and most body levers are third class, with plantarflexion as the main second class example.
!: Classifying a lever by which component is at the end. The class depends on the component in the middle, not on the order you list them.
EV: established | Most joints of the human body operate as third class levers.
T: Fulcrum | The pivot point of a lever, usually a joint
T: Effort | The force applied to move the lever, provided by muscle
T: Load | The resistance to be moved, such as a body part or object
SUM: Bone, joint, muscle, load.
SUM: FLE 1-2-3.
SUM: Most body levers are third class.
SRC: Hall S. J., Basic Biomechanics, 8th edition, McGraw-Hill Education, chapter 13 | secondary | 2019
SRC: Tortora G. J. and Derrickson B., Principles of Anatomy and Physiology, 16th edition, Wiley, chapter 11 | secondary | 2020
Q: What is in the middle of a second class lever? | The load.
Q: Which class of lever is most common in the body? | Third class.
M1#sport-u05-10-q1@1: In a first class lever, what lies in the middle? | The fulcrum | The load | The effort | The muscle insertion | First class: fulcrum between effort and load.
MATCH2#sport-u05-10-q2@3: Match each movement to the class of lever it uses. | Nodding the head = First class ; Rising onto the toes = Second class ; Bicep curl = Third class ; Triceps extending the elbow = First class | Identify the middle component of each lever to classify it correctly.
M2#sport-u05-10-q3@2: In plantarflexion at take-off, what acts as the fulcrum? | The ball of the foot | The ankle joint | The gastrocnemius | The heel bone | The body pivots over the ball of the foot, with the load at the ankle.
M3#sport-u05-10-q4@3: During a knee drive in sprinting, hip flexors pull on the femur near the hip. Which class of lever is this? | Third class | First class | Second class | It is not a lever | The effort lies between the hip joint fulcrum and the leg's load.
SA2#sport-u05-10-q5@1,2: Using a sporting example, describe the components and class of a second class lever in the body. | When a basketball player rises onto her toes to jump, the ball of the foot acts as the fulcrum. The load is the body weight acting through the ankle and tibia. The effort comes from the gastrocnemius pulling on the calcaneus via the Achilles tendon. Because the load is in the middle, between fulcrum and effort, it is a second class lever. | Example given ; Fulcrum ball of foot ; Load and effort identified ; Load in middle

## Mechanical advantage of lever systems
LV: Intermediate · Application
S: Different lever classes favour either force or speed and range of movement. This lesson explains effort arm and load arm, how to calculate mechanical advantage and moments, and why the body's third class levers trade force for speed.
O: Define effort arm, load arm and mechanical advantage
O: Calculate mechanical advantage and the effort needed to hold a load
O: Evaluate the advantages and disadvantages of each lever class
H: Mechanical advantage
P: The **effort arm** is the perpendicular distance from the fulcrum to the line of the effort, and the **load arm** is the perpendicular distance from the fulcrum to the load. **Mechanical advantage (MA) = effort arm ÷ load arm**. When MA is **greater than 1**, the lever can move a large load with a small effort; this is a **mechanical advantage**, typical of **second class** levers. When MA is **less than 1**, a large effort is needed, but the load moves through a **large range of motion** at **high speed**; this is a **mechanical disadvantage**, typical of **third class** levers. First class levers can have either, depending on where the fulcrum lies.
H: Moments and balance
- A **moment** is force × perpendicular distance from the fulcrum (N m).
- When a lever is held still, clockwise moments equal anticlockwise moments.
- So effort × effort arm = load × load arm.
- A short effort arm means the muscle must produce a force many times greater than the load.
- Longer load arms, such as a racket or club, increase the speed at the end of the lever.
H: Advantages and disadvantages
- Second class: moves heavy loads such as body weight with little effort, but range and speed are small.
- Third class: large range and speed of movement, ideal for throwing and kicking, but needs large muscle force.
- Third class levers allow small muscle shortening to produce large, fast movements of the hand or foot.
- Implements lengthen the load arm, increasing the velocity at release but increasing the effort needed.
- Beginners may use shorter or lighter implements because of the greater effort required with long levers.
X: Holding a dumbbell.
> The biceps inserts 0.04 m from the elbow; the dumbbell and forearm load act 0.32 m from the elbow.
> MA = 0.04 ÷ 0.32 = 0.125, a mechanical disadvantage.
> With a 40 N load, load moment = 40 × 0.32 = 12.8 N m.
> Effort needed = 12.8 ÷ 0.04 = 320 N, eight times the load.
K: Mechanical advantage is effort arm divided by load arm; second class levers have MA above 1 and move heavy loads easily, while third class levers have MA below 1 and give speed and range at the cost of greater muscle force.
!: Thinking a mechanical disadvantage makes a lever useless. Third class levers sacrifice force for speed and range, which are vital in throwing, kicking and striking.
EV: established | In a balanced lever, effort × effort arm equals load × load arm.
T: Effort arm | The perpendicular distance from the fulcrum to the effort
T: Load arm | The perpendicular distance from the fulcrum to the load
T: Mechanical advantage | Effort arm divided by load arm
SUM: MA = effort arm ÷ load arm.
SUM: Second class favours force.
SUM: Third class favours speed and range.
SRC: Hall S. J., Basic Biomechanics, 8th edition, McGraw-Hill Education, chapter 13 | secondary | 2019
SRC: McGinnis P. M., Biomechanics of Sport and Exercise, 4th edition, Human Kinetics, chapter 5 | secondary | 2020
Q: What is the formula for mechanical advantage? | Effort arm ÷ load arm.
Q: What does a third class lever give up and what does it gain? | It gives up force advantage but gains range and speed of movement.
M1#sport-u05-11-q1@1: When the effort arm is longer than the load arm, the lever has what? | A mechanical advantage | A mechanical disadvantage | No turning effect | Zero range of motion | MA greater than 1 means a small effort can move a large load.
M2#sport-u05-11-q2@2: Why is a third class lever useful for a tennis serve? | It produces a large range and speed of movement | It lets small muscle forces lift heavy loads | It keeps the racket head moving slowly | It shortens the load arm of the racket | Third class levers trade force for speed at the end of the lever.
NUM2#sport-u05-11-q3@2: The biceps inserts 0.04 m from the elbow. A 40 N load acts 0.32 m from the elbow. What biceps force holds the arm still? | 320 | 1 | N | Effort = (40 × 0.32) ÷ 0.04 = 12.8 ÷ 0.04 = 320 N.
M3#sport-u05-11-q4@3: A junior hockey player struggles with a long stick. Why might a shorter stick help? | It reduces the load arm so less effort is needed | It increases the load arm for more speed | It changes the lever to second class | It raises mechanical disadvantage further | A shorter load arm lowers the moment the muscles must overcome.
SA2#sport-u05-11-q5@1,3: Evaluate the use of third class levers in the human body for sport. | Third class levers have a longer load arm than effort arm, giving a mechanical disadvantage, so muscles must produce large forces to move relatively small loads. However, a small shortening of the muscle produces a large, fast movement at the end of the limb. This range and speed is ideal for throwing, kicking and striking. The cost is greater muscular effort and stress on tendons and joints. | Mechanical disadvantage ; Large effort needed ; Speed and range gained ; Suits striking skills

## Projectile motion
LV: Intermediate · Foundation
S: A projectile is any body released into the air that is acted on only by weight and air resistance. This lesson explains flight paths, the horizontal and vertical components of velocity and how weight and air resistance shape the path.
O: Describe the forces acting on a projectile in flight
O: Resolve release velocity into horizontal and vertical components
O: Explain parabolic and non-parabolic flight paths
H: What happens in flight
P: A **projectile** is a body, such as a shot, ball, javelin or jumper, that is projected into the air and then acted on only by **weight** and **air resistance**. Its velocity at release can be **resolved** into a **horizontal component** (v cos θ) and a **vertical component** (v sin θ), where θ is the angle of release. If air resistance is negligible, the horizontal component stays **constant** throughout flight, while the vertical component **decreases** at 9.81 m/s² on the way up, is **zero at the peak**, and **increases** at 9.81 m/s² on the way down. The combination of the two produces a symmetrical curved path called a **parabola**.
H: Flight paths
- **Parabolic**: weight is the dominant force and air resistance is very small, as for a shot put or a long jumper.
- **Non-parabolic**: air resistance is large relative to weight, as for a badminton shuttlecock, which falls steeply.
- Light, fast objects with large surface areas deviate most from a parabola.
- A golf ball's flight is also affected by lift from backspin.
- Vector diagrams of the forces can show which force dominates at a point in flight.
H: Resolving components
- Horizontal component = v × cos θ.
- Vertical component = v × sin θ.
- At 45°, the horizontal and vertical components are equal.
- Time to peak (equal release and landing heights) = vertical component ÷ 9.81.
- The horizontal component multiplied by flight time gives the distance travelled.
X: A football kicked at 30°.
> The ball leaves the boot at 20 m/s at 30° to the horizontal.
> Horizontal component = 20 × cos 30° = 20 × 0.866 ≈ 17.3 m/s.
> Vertical component = 20 × sin 30° = 20 × 0.5 = 10 m/s.
> Time to peak ≈ 10 ÷ 9.81 ≈ 1.02 s, ignoring air resistance.
K: A projectile in flight is acted on by weight and air resistance; its release velocity splits into a constant horizontal component and a vertical component changed by gravity, giving a parabola when weight dominates.
!: Thinking the vertical velocity is greatest at the peak of flight. At the peak the vertical velocity is zero; only the horizontal component remains.
EV: established | When air resistance is negligible, a projectile follows a parabolic path with constant horizontal velocity.
T: Projectile | A body launched into the air, acted on only by weight and air resistance
T: Parabola | The symmetrical curved flight path when weight dominates
T: Angle of release | The angle between the initial velocity and the horizontal
SUM: Weight and air resistance act in flight.
SUM: Horizontal constant, vertical changes.
SUM: Shot is parabolic; shuttle is not.
SRC: Blazevich A. J., Sports Biomechanics: The Basics, 3rd edition, Bloomsbury Sport, chapter 7 | secondary | 2017
SRC: Hay J. G., The Biomechanics of Sports Techniques, 4th edition, Prentice Hall | secondary | 1993
Q: What is the vertical velocity of a projectile at the peak of flight? | Zero.
Q: Which force dominates the flight of a shuttlecock? | Air resistance.
M1#sport-u05-12-q1@1: Which forces act on a projectile once released? | Weight and air resistance | Weight and reaction | Reaction and friction | Muscle force and weight | Without contact, only weight and air resistance remain.
M2#sport-u05-12-q2@2: Why does a badminton shuttle follow a non-parabolic path? | Air resistance is large relative to its weight | Its weight is far larger than air resistance | It has no horizontal velocity at release | It is released at exactly 45° | High drag on a light object distorts the parabola.
NUM2#sport-u05-12-q3@2: A javelin is released at 25 m/s at 30° to the horizontal. What is the vertical component of release velocity? | 12.5 | 0.1 | m/s | Vertical component = 25 × sin 30° = 25 × 0.5 = 12.5 m/s.
M3#sport-u05-12-q4@3: A long jumper takes off with horizontal velocity 9 m/s. Ignoring air resistance, what is the horizontal velocity at the peak? | 9 m/s | 0 m/s | 4.5 m/s | 9.81 m/s | With no air resistance the horizontal component is constant throughout flight.
SA2#sport-u05-12-q5@1,3: Compare the flight paths of a shot put and a badminton shuttle. | The shot put is heavy and dense with a small cross-sectional area, so weight is the dominant force and air resistance is negligible. Its horizontal velocity stays nearly constant and it follows a symmetrical parabola. The shuttle is light with a large drag-producing shape, so air resistance is large relative to weight. It slows quickly horizontally and drops steeply, giving an asymmetrical, non-parabolic path. | Shot weight dominates ; Parabolic path ; Shuttle air resistance dominates ; Non-parabolic path

## Factors affecting projectile distance
LV: Intermediate · Evaluation
S: The horizontal distance a projectile travels depends on its speed, angle and height of release, together with aerodynamic factors. This lesson explains each factor and evaluates why real athletes use angles different from the theoretical 45°.
O: Explain how speed, angle and height of release affect distance
O: Calculate range for equal release and landing heights
O: Evaluate optimum release angles in real sporting events
H: The three release factors
P: Ignoring air resistance, the horizontal distance (range) of a projectile depends on **speed of release**, **angle of release** and **height of release** relative to landing. **Speed of release is the most important factor**: for equal release and landing heights, range = **v² × sin 2θ ÷ g**, so doubling release speed **quadruples** the range. The **optimum angle** is **45°** when release and landing heights are equal. If the release point is **above** the landing point, as in the shot put, the optimum angle is **less than 45°**. If the release point is **below** the landing point, the optimum angle is **greater than 45°**. **Aerodynamic factors**, such as drag, lift and spin, also affect distance.
H: Why athletes use other angles
- Athletes cannot produce the same release speed at every angle; speed tends to fall as the angle rises.
- In the shot put, elite release angles are usually around 37°, below the theoretical value (Linthorne, 2001).
- In the long jump, take-off angles are typically about 18–27°, because jumping steeply costs too much horizontal speed (Linthorne et al., 2005).
- A javelin's lift allows good distances at release angles in the low to mid 30s.
- Coaches look for the best combination of speed and angle for each athlete.
H: Height of release
- A taller thrower or a higher release point increases flight time and distance.
- A shot putter extends fully at release to maximise height.
- In the long jump, the centre of mass at take-off is higher than at landing, lowering the optimum angle.
- In basketball, release below the hoop means steeper angles are needed.
- Height matters less than speed, but small gains still affect results.
X: Range at 45°.
> A ball is released at 12 m/s at 45° and lands at the same height.
> sin (2 × 45°) = sin 90° = 1.
> Range = 12² × 1 ÷ 9.81 = 144 ÷ 9.81 ≈ 14.7 m.
> At 24 m/s the range would be four times greater, about 58.7 m.
K: Projectile distance depends mainly on release speed, then on release angle and height; 45° is optimal only for equal heights and constant speed, so real athletes use lower angles that allow higher release speeds.
!: Assuming 45° is always the best angle. It is optimal only when release and landing heights are equal and speed is unaffected by angle, which is rarely true in sport.
EV: established | Release speed is the most important factor in determining projectile range.
EV: established | Optimum release angles in the shot put and long jump are well below 45° because release speed falls at higher angles.
T: Range | The horizontal distance travelled by a projectile
T: Optimum angle of release | The angle that gives the greatest range for given conditions
T: Height of release | The height of the projectile at release relative to landing
SUM: Speed matters most.
SUM: 45° only for equal heights.
SUM: Real athletes use lower angles.
SRC: Linthorne N. P., "Optimum release angle in the shot put", Journal of Sports Sciences 19(5), 359–372 | primary | 2001
SRC: Linthorne N. P., Guzman M. S. and Bridgett L. A., "Optimum take-off angle in the long jump", Journal of Sports Sciences 23(7), 703–712 | primary | 2005
SRC: Hay J. G., The Biomechanics of Sports Techniques, 4th edition, Prentice Hall | secondary | 1993
Q: What is the most important factor in projectile distance? | Speed of release.
Q: When is 45° the optimum angle of release? | When release and landing heights are equal and speed does not change with angle.
M1#sport-u05-13-q1@1: A shot is released above landing height. Compared with 45°, the optimum angle is what? | Less than 45° | More than 45° | Exactly 45° | Exactly 90° | A higher release point lowers the optimum angle.
M2#sport-u05-13-q2@2: If release speed doubles, with angle and height unchanged, what happens to range? | It increases about four times | It doubles exactly as speed does | It increases by about half | It stays the same as before | Range depends on speed squared, so doubling speed quadruples range.
NUM2#sport-u05-13-q3@2: A ball is released at 10 m/s at 45° and lands at the same height. Using g = 9.81 m/s², what is its range? | 10.19 | 0.05 | m | Range = 10² × sin 90° ÷ 9.81 = 100 ÷ 9.81 = 10.19 m.
M3#sport-u05-13-q4@3: Why do elite long jumpers take off at about 20° rather than 45°? | Jumping steeply would cost too much horizontal speed | Air resistance is greatest at 45° in jumps | Rules prevent take-off angles above 30° | A lower angle increases their flight time | Athletes cannot keep running speed while driving steeply upwards.
SA2#sport-u05-13-q5@1,3: Evaluate the claim that a shot putter should always release at 45°. | The 45° angle is optimal only when release and landing heights are equal and release speed is the same at every angle. A shot putter releases about 2 m above the ground, so the theoretical optimum is lower than 45°. Also, athletes produce less release speed at steeper angles because of their body structure and strength. Research shows elite putters release at around 37°, so the claim is incorrect. | Conditions for 45° ; Release height above landing ; Speed falls at steep angles ; Real optimum near 37°

## Fluid mechanics: drag
LV: Intermediate · Application
S: Drag is the force that opposes a body moving through air or water. This lesson explains the factors that affect drag and how athletes, coaches and equipment designers reduce it to improve performance.
O: Explain what drag is and when it matters most
O: Describe the factors that affect the size of drag
O: Apply drag reduction strategies to sporting examples
H: What drag is
P: **Fluid mechanics** is the study of forces acting on bodies moving through **fluids**, which include both air and water. **Drag** (called **air resistance** in air) is a force that acts in the **opposite direction to motion** and slows the body down. Drag matters most in sports with **high velocities**, such as sprint cycling and downhill skiing, and in **water**, which is about 800 times denser than air, so swimmers face large drag even at low speeds. Drag is approximately proportional to the **square of velocity**, so doubling speed increases drag about **four times**.
H: Factors affecting drag
- **Velocity**: the faster the body moves, the greater the drag.
- **Frontal cross-sectional area**: a larger area facing the flow increases drag, so cyclists crouch low.
- **Shape**: a **streamlined**, teardrop shape, such as an aero helmet, reduces drag.
- **Surface characteristics**: smooth, tight clothing and shaved skin reduce surface (skin) friction drag.
- **Fluid density**: water and air at sea level produce more drag than thinner air at altitude.
H: Reducing drag in sport
- Track cyclists use tucked positions, skinsuits, aero helmets and disc wheels.
- Swimmers use full-body suits within the rules, swim caps and a long streamlined push-off.
- Downhill skiers adopt an egg-shaped tuck between gates.
- **Drafting** (slipstreaming) behind another cyclist or runner reduces the drag on the follower.
- Some athletes increase drag deliberately, such as sprinters training with resistance parachutes.
X: Drag and velocity.
> A cyclist experiences 20 N of drag at 5 m/s.
> Drag is proportional to velocity squared.
> At 10 m/s, drag = 20 × (10 ÷ 5)² = 20 × 4 = 80 N.
> This is why an aerodynamic position matters most at high speed.
K: Drag opposes motion through air or water and rises with velocity squared, frontal area, poor streamlining, rough surfaces and fluid density, so athletes reduce it through body position, clothing and equipment.
!: Thinking drag is only important in air. Water is far denser than air, so drag is a major force in swimming even at low speeds.
EV: established | Drag force increases approximately with the square of velocity.
EV: established | Cycling in the slipstream of another rider substantially reduces the drag experienced.
T: Drag | A force opposing the motion of a body through a fluid
T: Streamlining | Shaping a body to allow fluid to flow smoothly around it
T: Frontal cross-sectional area | The area of a body facing the direction of motion
SUM: Drag opposes motion.
SUM: Drag rises with velocity squared.
SUM: Tuck, streamline and smooth.
SRC: Hall S. J., Basic Biomechanics, 8th edition, McGraw-Hill Education, chapter 15 | secondary | 2019
SRC: Blazevich A. J., Sports Biomechanics: The Basics, 3rd edition, Bloomsbury Sport, chapter 8 | secondary | 2017
Q: Why do track cyclists crouch low on the bike? | To reduce their frontal cross-sectional area and therefore drag.
Q: How does drag change if velocity doubles? | It increases about four times.
M1#sport-u05-14-q1@1: In which direction does drag act on a moving body? | Opposite to the direction of motion | In the direction of motion | Vertically downwards at all times | Vertically upwards at all times | Drag always opposes the motion through the fluid.
M2#sport-u05-14-q2@2: Why do swimmers shave body hair before major races? | To reduce surface drag | To increase frontal area | To increase buoyancy greatly | To increase fluid density | Smoother skin lowers surface friction drag.
NUM2#sport-u05-14-q3@2: A skier has 30 N of drag at 10 m/s. Assuming drag is proportional to velocity squared, what is the drag at 20 m/s? | 120 | 1 | N | Drag = 30 × (20 ÷ 10)² = 30 × 4 = 120 N.
M3#sport-u05-14-q4@3: A cyclist sits behind a teammate in a time trial. Why does she save energy? | She rides in the slipstream, where drag is lower | Her frontal area becomes zero | Air density increases behind the leader | Friction from the tyres falls to zero | The leading rider disturbs the air, reducing drag on the follower.
SA2#sport-u05-14-q5@2,3: Explain how a downhill skier can reduce drag. | The skier adopts a low tuck position to reduce frontal cross-sectional area. Rounding the back and keeping the arms in front makes the body shape more streamlined, so air flows smoothly around it. A tight, smooth racing suit and aerodynamic helmet reduce surface drag. Because drag rises with velocity squared, these changes have a large effect at the high speeds reached in downhill skiing. | Low tuck ; Streamlined shape ; Smooth clothing and helmet ; High velocity link

## The Bernoulli principle and lift
LV: Advanced · Application
S: Lift is a force that acts at right angles to the airflow and can keep projectiles in the air for longer or press vehicles onto the ground. This lesson explains the Bernoulli principle, angle of attack and the use of aerofoils in sport.
O: State the Bernoulli principle
O: Explain how an aerofoil shape and angle of attack create lift
O: Apply lift and downforce to sporting examples
H: The Bernoulli principle
P: The **Bernoulli principle** states that where a fluid flows **faster**, its **pressure is lower**. An **aerofoil** has a curved upper surface and a flatter lower surface. As it moves through the air, air flowing over the curved top travels **faster** than air beneath, so pressure above is **lower** than pressure below. Air flows from high to low pressure, producing a **lift force** that acts **perpendicular** to the airflow. Lift is also produced because the aerofoil deflects air downwards, and by Newton's third law the air pushes the aerofoil up. In sport, lift can **increase flight time** and therefore distance, as with a discus, javelin or ski jumper.
H: Angle of attack
- The **angle of attack** is the angle between the long axis of the object and the oncoming airflow.
- Increasing the angle of attack increases lift up to an optimum, often around 25–40° for a discus, depending on conditions.
- Beyond the optimum, airflow separates from the upper surface, lift falls sharply (stall) and drag increases.
- Ski jumpers adopt a V-style with the body forward over the skis to act as an aerofoil.
- A discus thrown into a moderate headwind can travel further because lift increases.
H: Downforce
- An **inverted aerofoil** has the curved surface underneath, so pressure is lower below and the force acts downwards.
- **Downforce** pushes a vehicle onto the track, increasing the normal reaction and so friction.
- Racing cars and some racing cycles use spoilers or wings for downforce.
- Greater grip allows faster cornering without skidding.
- The trade-off is extra drag, which slows straight-line speed.
X: Discus flight.
> A discus is released with its leading edge tilted slightly up into the airflow.
> Air passes faster over the top surface, so pressure above is lower than pressure below.
> The pressure difference produces lift perpendicular to the airflow.
> The discus stays in the air longer and travels further than a non-lifting object.
K: The Bernoulli principle links faster airflow to lower pressure; an aerofoil at a suitable angle of attack produces lift that extends flight, while an inverted aerofoil produces downforce that increases grip.
!: Thinking a steeper angle of attack always gives more lift. Beyond the optimum the airflow separates and the object stalls, losing lift and gaining drag.
EV: established | Faster fluid flow is associated with lower pressure, as described by the Bernoulli principle.
EV: contested | Simplified explanations claiming that air over the top of a wing must rejoin air beneath it at the trailing edge are inaccurate; lift is better explained by pressure differences and downward deflection of air together.
T: Bernoulli principle | The principle that faster-moving fluid exerts lower pressure
T: Angle of attack | The angle between an object's long axis and the airflow
T: Downforce | A downward lift force produced by an inverted aerofoil
SUM: Faster air, lower pressure.
SUM: Lift extends flight.
SUM: Inverted aerofoils give grip.
SRC: Hall S. J., Basic Biomechanics, 8th edition, McGraw-Hill Education, chapter 15 | secondary | 2019
SRC: Hay J. G., The Biomechanics of Sports Techniques, 4th edition, Prentice Hall | secondary | 1993
SRC: Hubbard M. and Cheng K. B., "Optimal discus trajectories", Journal of Biomechanics 40(16), 3650–3659 | primary | 2007
Q: What does the Bernoulli principle state? | Where a fluid flows faster, its pressure is lower.
Q: What happens when the angle of attack is too steep? | The object stalls: lift falls and drag increases.
M1#sport-u05-15-q1@1: According to the Bernoulli principle, faster-moving air has what? | Lower pressure | Higher pressure | No pressure | Higher density | Speed and pressure in a fluid are inversely related.
M2#sport-u05-15-q2@2: Why does a racing car have an inverted aerofoil on its rear? | To create downforce and increase grip | To create lift and raise the car | To reduce friction with the track | To increase frontal area for braking | Lower pressure underneath pushes the car down onto the track.
TF3#sport-u05-15-q3@2: Increasing a discus's angle of attack will always increase its distance. | false | Beyond an optimum angle the airflow separates, lift collapses and drag rises, so distance falls.
M3#sport-u05-15-q4@3: A ski jumper leans forward over skis spread in a V. What is the main effect? | Lift increases and flight is prolonged | Drag falls to zero during flight | Weight is reduced during flight | Downforce brings an early landing | The body and skis act as an aerofoil to generate lift.
SA2#sport-u05-15-q5@2,3: Explain how lift helps a javelin travel further. | The javelin is released with a small positive angle of attack, so air flowing over the upper surface travels faster than air beneath. By the Bernoulli principle the pressure above is lower than below, producing a lift force perpendicular to the airflow. Lift partly counteracts weight, so the javelin stays in the air longer. A longer flight time at a given horizontal velocity increases distance, provided the angle of attack is not so steep that it stalls. | Angle of attack ; Faster air above, lower pressure ; Lift opposes weight ; Longer flight, more distance

## Spin and the Magnus effect
LV: Advanced · Application
S: Spinning balls curve in flight because of the Magnus effect. This lesson explains how topspin, backspin and sidespin create pressure differences, how they change flight paths and bounce, and how performers use spin tactically.
O: Explain how spin is produced by an eccentric force
O: Explain the Magnus effect for topspin, backspin and sidespin
O: Apply spin to flight and bounce in sporting examples
H: Producing spin and the Magnus effect
P: A ball spins when it is struck with an **eccentric force**, one applied away from its centre of mass. Striking **above** the centre in the direction of play gives **topspin**, striking **below** gives **backspin**, and striking to one **side** gives **sidespin**. As the ball flies, the spinning surface drags a thin layer of air with it. On the side where the surface moves **in the same direction as the oncoming airflow**, the air speeds up and **pressure falls**. On the side where the surface moves **against** the airflow, air slows and **pressure rises**. By the Bernoulli principle the ball moves from high to low pressure. This deviation is called the **Magnus force**, and the curved path is the **Magnus effect**.
H: Types of spin
- **Topspin**: higher pressure above, lower below, so the Magnus force acts downwards; the ball dips sharply, as in a tennis topspin forehand.
- **Backspin**: lower pressure above, higher below, so the Magnus force acts upwards; the ball floats and flies further, as in a golf drive.
- **Sidespin**: hook or slice; the ball swerves towards the low-pressure side, as in a curled free kick.
- The faster the spin and the ball's velocity, the larger the Magnus force.
- Rough surfaces such as tennis felt help the ball grip the air.
H: Spin and bounce
- Topspin makes the ball shoot forward and keep low after bouncing.
- Backspin makes the ball check, slow down and sit up after bouncing.
- In tennis, a slice serve skids low and away from the receiver.
- In cricket, spin bowlers use spin to make the ball turn off the pitch.
- Performers choose spin to keep the ball in court, beat an opponent or control the bounce.
X: A curled free kick.
> A right-footed player strikes the left side of the ball, giving it sidespin.
> On one side the ball's surface moves with the airflow, so air speeds up and pressure falls.
> The higher pressure on the other side pushes the ball towards the low-pressure side.
> The ball bends around the defensive wall towards the goal.
K: An eccentric strike makes a ball spin, and the Magnus effect causes it to move towards the side of lower pressure: topspin dips, backspin floats and sidespin swerves, with spin also changing the bounce.
!: Thinking topspin makes the ball fly further. Topspin produces a downward Magnus force, so the ball dips; backspin produces lift and extends flight.
EV: established | A spinning ball experiences a Magnus force perpendicular to its direction of travel, towards the side of lower pressure.
T: Magnus effect | The curved flight path of a spinning ball due to a pressure difference
T: Topspin | Forward rotation that produces a downward Magnus force
T: Backspin | Backward rotation that produces an upward Magnus force
SUM: Eccentric force makes spin.
SUM: Ball moves to low pressure.
SUM: Topspin dips, backspin floats.
SRC: Mehta R. D., "Aerodynamics of sports balls", Annual Review of Fluid Mechanics 17, 151–189 | primary | 1985
SRC: Blazevich A. J., Sports Biomechanics: The Basics, 3rd edition, Bloomsbury Sport, chapter 8 | secondary | 2017
Q: Where must a ball be struck to produce backspin? | Below its centre of mass.
Q: What effect does backspin have on a golf ball's flight? | It produces upward Magnus force, so the ball stays in the air longer.
M1#sport-u05-16-q1@1: Which type of spin makes a tennis ball dip quickly into court? | Topspin | Backspin | Sidespin | No spin | Applying the standard result: Topspin creates a downward Magnus force.
M2#sport-u05-16-q2@2: In backspin, where is the air pressure lower? | Above the ball | Below the ball | Behind the ball | It is equal all around | The top surface moves with the airflow, so air speeds up and pressure falls above.
SEQ2#sport-u05-16-q3@2: Put the stages of the Magnus effect for a sliced golf ball in order. | The club strikes the ball off centre ; The ball spins as it flies ; A pressure difference forms across the ball ; The ball curves towards lower pressure | Spin comes first from the eccentric strike, then the pressure difference produces the curve.
M3#sport-u05-16-q4@3: A tennis player wants the ball to stay low after bouncing in the opponent's court. Which shot suits? | A slice with backspin skidding low | A topspin lob that kicks high | A flat shot with no spin | A high moonball with backspin | A sliced shot skids through low, making it hard to attack.
SA2#sport-u05-16-q5@1,2: Explain how backspin increases the distance of a golf drive. | The club strikes the ball below its centre of mass, an eccentric force that creates backspin. In flight, the top surface moves in the same direction as the oncoming airflow, so air travels faster over the top and pressure is lower above the ball. The surface beneath moves against the airflow, so pressure is higher below. The resulting upward Magnus force acts as lift, keeping the ball in the air longer and increasing distance. | Strike below centre ; Faster air above, lower pressure ; Higher pressure below ; Upward Magnus force

## Moment of inertia and angular momentum
LV: Advanced · Application
S: Moment of inertia is a body's resistance to changes in rotation, and angular momentum is the quantity of rotation it has. This lesson explains how the distribution of mass affects moment of inertia and how angular momentum is calculated.
O: Define moment of inertia and the factors that affect it
O: Explain how body shape changes moment of inertia in sport
O: Calculate angular momentum from moment of inertia and angular velocity
H: Moment of inertia
P: **Moment of inertia (I)** is the resistance of a body to a change in its state of **angular motion**, the rotational equivalent of mass. It is measured in **kg m²** and depends on two factors: the **mass** of the body and the **distribution of mass** relative to the axis of rotation. For each part of the body, I = mass × (distance from axis)², so mass far from the axis has a **much larger effect**. A gymnast in a **straight (layout)** position has a high moment of inertia about the transverse axis, while in a **tucked** position the mass is close to the axis and the moment of inertia is **low**.
H: Moment of inertia in sport
- A tucked somersault rotates faster than a straight one because I is lower.
- Sprinters flex the knee strongly in the recovery phase, bringing the foot close to the hip to lower I and swing the leg through quickly.
- A tightrope walker's long pole increases I, slowing any unwanted rotation.
- Spreading the arms during a skater's spin increases I and slows the spin.
- Heavier implements and longer levers increase I, making them harder to rotate.
H: Angular momentum
- **Angular momentum (L) = moment of inertia × angular velocity**, so L = Iω.
- It is measured in **kg m²/s**.
- It is the rotational equivalent of linear momentum (mv).
- A larger I or a faster ω gives more angular momentum.
- Angular momentum is generated at take-off by an eccentric force, such as from a springboard.
X: A diver's angular momentum.
> At take-off, a diver has a moment of inertia of 15 kg m² about the transverse axis.
> She rotates at an angular velocity of 2 rad/s.
> Angular momentum = Iω = 15 × 2 = 30 kg m²/s.
> This value is set at take-off and must be used for the whole dive.
K: Moment of inertia is resistance to rotation, depending on mass and especially how far it lies from the axis; angular momentum equals moment of inertia multiplied by angular velocity.
!: Thinking moment of inertia depends only on mass. The distance of the mass from the axis matters more, because it is squared.
EV: established | Moment of inertia depends on the distribution of mass about the axis of rotation, with distance squared.
T: Moment of inertia | Resistance of a body to a change in its angular motion, in kg m²
T: Angular momentum | The quantity of rotation, moment of inertia × angular velocity, in kg m²/s
T: Angular velocity | Rate of rotation, in rad/s
SUM: Mass far from the axis raises I.
SUM: Tuck to lower I.
SUM: L = Iω.
SRC: Hall S. J., Basic Biomechanics, 8th edition, McGraw-Hill Education, chapter 14 | secondary | 2019
SRC: Winter D. A., Biomechanics and Motor Control of Human Movement, 4th edition, Wiley | secondary | 2009
Q: What two factors affect moment of inertia? | The mass of the body and the distribution of mass from the axis of rotation.
Q: What are the units of angular momentum? | kg m²/s.
M1#sport-u05-17-q1@1: Which position gives a gymnast the lowest moment of inertia about the transverse axis? | Tucked | Straight | Star shape | Arms stretched out | Applying the standard result: In a tuck, mass is closest to the axis.
M2#sport-u05-17-q2@2: Why does a sprinter flex the knee during the leg recovery phase? | To lower the leg's moment of inertia about the hip | To increase the leg's moment of inertia | To add mass to the lower leg | To slow the leg down for balance | Bringing the foot towards the hip reduces I, so the leg swings through faster.
NUM2#sport-u05-17-q3@3: A skater has a moment of inertia of 3.5 kg m² and spins at 4 rad/s. What is her angular momentum? | 14 | 0.1 | kg m²/s | L = Iω = 3.5 × 4 = 14 kg m²/s.
M3#sport-u05-17-q4@3: Two divers have equal mass, but one is much taller. In the same layout position, which is true? | The taller diver has a higher moment of inertia | The shorter diver has a higher moment of inertia | Both have the same moment of inertia | Height has no effect on rotation | The taller diver's mass lies further from the axis, raising I.
SA2#sport-u05-17-q5@1,2: Explain why a gymnast finds it easier to rotate in a tucked position than a straight position. | Moment of inertia depends on mass and on how far that mass is from the axis of rotation, with distance squared. In a tuck, the arms, legs and head are pulled close to the transverse axis through the centre of mass, so moment of inertia is low. A low moment of inertia means less resistance to rotation, so for the same angular momentum the gymnast rotates faster. In a straight position the mass is spread out, I is higher and rotation is slower. | Definition of I ; Mass close to axis in tuck ; Low resistance to rotation ; Straight position comparison

## Conservation of angular momentum
LV: Advanced · Evaluation
S: Once a performer leaves the ground, their angular momentum stays the same unless an external torque acts. This lesson explains the conservation of angular momentum and how divers, gymnasts and skaters control the speed of their rotation.
O: State the law of conservation of angular momentum
O: Explain the inverse relationship between moment of inertia and angular velocity
O: Evaluate how performers use body shape to control rotation
H: The conservation law
P: The **conservation of angular momentum** states that a rotating body continues to rotate with **constant angular momentum** unless an **external torque** acts on it. In flight, air resistance is usually negligible, so angular momentum is **set at take-off** and stays the same. Because **L = Iω**, if moment of inertia **decreases**, angular velocity must **increase** by the same proportion, and if moment of inertia increases, angular velocity decreases. This is Newton's first law applied to rotation, sometimes called the **angular analogue of Newton's first law**.
H: Using conservation in sport
- **Divers** tuck to spin quickly, then open out before entry to slow rotation and enter cleanly.
- **Figure skaters** pull the arms in to spin faster and spread them to slow and finish the spin.
- **Trampolinists** must generate enough angular momentum at take-off, because no more can be gained in the air.
- **Long jumpers** using the hang or hitch-kick technique control unwanted forward rotation.
- A graph of a dive shows angular momentum as a flat line while I and ω mirror each other.
H: Limits on control
- Too little angular momentum at take-off cannot be corrected later in flight.
- Opening out too late leads to over-rotation and a poor entry or landing.
- Skaters on the ice experience a small external torque from friction, so spins slowly decay.
- Changing shape redistributes angular momentum between body parts but does not change the total.
- Advanced twisting can be created in the air by asymmetric arm movements, while total angular momentum remains constant.
X: A skater's spin.
> A skater starts spinning with arms out: I = 6 kg m², ω = 3 rad/s, so L = 18 kg m²/s.
> She pulls her arms in, reducing I to 2 kg m².
> Angular momentum is conserved, so ω = 18 ÷ 2 = 9 rad/s.
> Spreading the arms again slows the spin back down for a controlled exit.
K: With no external torque, angular momentum is conserved, so reducing moment of inertia increases angular velocity and increasing it slows rotation, allowing divers, gymnasts and skaters to control spins.
!: Thinking a diver gains extra angular momentum by tucking. Tucking increases angular velocity, but total angular momentum stays the same as at take-off.
EV: established | Angular momentum is conserved during flight when external torques are negligible.
EV: established | Twist can be initiated during an airborne somersault by asymmetric limb movements without changing total angular momentum.
T: Conservation of angular momentum | The principle that angular momentum stays constant without an external torque
T: External torque | A turning effect applied from outside the body
T: Over-rotation | Rotating too far before landing or entry
SUM: L is fixed at take-off.
SUM: Lower I, faster ω.
SUM: Open out to slow down.
SRC: Yeadon M. R., "The biomechanics of twisting somersaults. Part I: Rigid body motions", Journal of Sports Sciences 11(3), 187–198 | primary | 1993
SRC: Hall S. J., Basic Biomechanics, 8th edition, McGraw-Hill Education, chapter 14 | secondary | 2019
Q: When can a diver's angular momentum change during flight? | Only if an external torque acts, which is negligible in the air.
Q: What happens to angular velocity when moment of inertia halves and angular momentum is conserved? | Angular velocity doubles.
M1#sport-u05-18-q1@1: When a skater pulls her arms in during a spin, what happens to her angular velocity? | It increases | It decreases | It stays the same | It becomes zero | Applying the standard result: Lower I with constant L means higher ω.
M2#sport-u05-18-q2@2: Why does a diver open out from a tuck just before entering the water? | To increase I and slow rotation | To gain extra angular momentum | To reduce I and speed rotation | To create an external torque | Opening out raises I, so ω falls for a controlled entry.
NUM2#sport-u05-18-q3@2: A diver has I = 12 kg m² and ω = 2 rad/s at take-off. She tucks to I = 4 kg m². What is her new angular velocity? | 6 | 0.1 | rad/s | L = 12 × 2 = 24, so ω = 24 ÷ 4 = 6 rad/s.
M3#sport-u05-18-q4@3: A trampolinist under-rotates a double somersault. What is the most likely cause? | Too little angular momentum generated at take-off | Too much angular momentum gained in flight | Opening out too early produced extra torque | Air resistance increased her angular momentum | Angular momentum cannot be added in flight, so take-off is crucial.
SA2#sport-u05-18-q5@1,3: Evaluate how a diver uses the conservation of angular momentum during a piked somersault dive. | The diver generates angular momentum at take-off with an eccentric force from the board, and this amount is fixed during flight because there is no significant external torque. By moving into a pike she reduces moment of inertia, so angular velocity increases and she completes the somersault quickly. Before entry she extends her body, increasing moment of inertia and slowing rotation for a vertical, controlled entry. If take-off angular momentum is wrong, body shape changes can only partly compensate. | Generated at take-off ; Pike lowers I, raises ω ; Open out to slow ; Limits of in-flight control

## Biomechanical analysis and technology
LV: Intermediate · Evaluation
S: Coaches and scientists use qualitative and quantitative methods to analyse movement and improve technique. This lesson describes the main analysis technologies and evaluates their strengths and limitations.
O: Distinguish qualitative and quantitative biomechanical analysis
O: Describe the main technologies used in biomechanical analysis
O: Evaluate the strengths and limitations of analysis technologies
H: Types of analysis
P: **Qualitative analysis** uses observation, often with slow-motion video, to judge the quality of a movement against a technical model, as a coach does at the side of a pitch. **Quantitative analysis** measures movement with numbers, such as joint angles, velocities and forces, and is more **objective** and **precise**. **Kinematics** describes motion (displacement, velocity, joint angles), while **kinetics** describes the forces that cause it. Both approaches help to improve **technique**, reduce **injury risk** and design better **equipment**. A useful framework is the cycle of preparation, observation, evaluation and diagnosis, and intervention (Knudson and Morrison, 2002).
H: Technologies
- **Video analysis**: high-speed cameras and software (for example Kinovea or Dartfish) give slow motion, angles and timings.
- **3D motion capture**: several cameras track reflective markers on the body to calculate joint angles and segment movement.
- **Force plates**: measure ground reaction forces in three directions, giving force–time graphs and impulse.
- **Electromyography (EMG)**: records the electrical activity of muscles to show timing of activation.
- **Wearable sensors and GPS**: accelerometers and inertial units measure movement and loads in the field.
- **Wind tunnels** and computational fluid dynamics test drag on cyclists and equipment.
H: Strengths and limitations
- Laboratory systems are accurate and reliable but expensive and need trained staff.
- Laboratory testing may lack **ecological validity**, as athletes may move differently away from competition.
- 2D video suffers from **parallax** and perspective errors if the camera is not perpendicular to the plane of motion.
- Low frame rates miss fast actions such as ball contact; high-speed cameras are needed.
- Markers can move on the skin, adding error to 3D data.
- Data must be interpreted by someone who can turn numbers into coaching cues.
X: Improving a sprint start.
> A coach films a sprinter's start at 240 frames per second from the side.
> Software shows a shin angle at block exit that is more upright than her technical model.
> Force plate data show low horizontal impulse during the first two steps.
> The coach sets drills to improve forward lean and horizontal push, then retests.
K: Biomechanical analysis may be qualitative or quantitative, using video, motion capture, force plates, EMG and wearables; each method balances accuracy, cost and ecological validity.
!: Assuming laboratory data always reflect performance. Athletes may move differently in a laboratory than in competition, so field testing and expert interpretation are still needed.
EV: established | Force plates and 3D motion capture are standard tools for quantitative biomechanical analysis.
EV: contested | The accuracy of wearable and markerless motion analysis systems varies widely between devices and tasks.
T: Qualitative analysis | Analysis based on observation and judgement against a technical model
T: Quantitative analysis | Analysis based on measured numerical data
T: Ecological validity | How well test conditions represent real performance
SUM: Qualitative observes, quantitative measures.
SUM: Video, motion capture, force plates, EMG.
SUM: Balance accuracy, cost and realism.
SRC: Lees A., "Technique analysis in sports: a critical review", Journal of Sports Sciences 20(10), 813–828 | primary | 2002
SRC: Knudson D. V. and Morrison C. S., Qualitative Analysis of Human Movement, 2nd edition, Human Kinetics | secondary | 2002
SRC: Payton C. J. and Bartlett R. M. (eds), Biomechanical Evaluation of Movement in Sport and Exercise, Routledge | secondary | 2008
Q: What does a force plate measure? | Ground reaction forces in three directions over time.
Q: What is the difference between kinematics and kinetics? | Kinematics describes motion; kinetics describes the forces causing it.
M1#sport-u05-19-q1@1: Which technology records the electrical activity of muscles? | Electromyography | A force plate | A wind tunnel | GPS tracking | EMG electrodes detect muscle electrical signals.
MATCH2#sport-u05-19-q2@2: Match each technology to what it mainly measures. | Force plate = Ground reaction force ; Electromyography = Muscle activation ; 3D motion capture = Joint angles ; GPS = Distance covered in the field | Each tool measures a different aspect of movement or force, so they are often combined.
M2#sport-u05-19-q3@3: Why might a coach use a high-speed camera when filming a golf swing? | Normal frame rates miss the instant of impact | It removes parallax errors entirely | It measures ground reaction force directly | It is cheaper than a phone camera | Fast actions need many frames per second to be captured.
M3#sport-u05-19-q4@3: A team uses GPS vests in training rather than laboratory motion capture. What is the main advantage? | Higher ecological validity in the real setting | Greater accuracy of joint angle data | Direct measurement of muscle activity | No need to interpret any data | Field wearables record movement in the real sporting environment.
SA2#sport-u05-19-q5@1,3: Evaluate the use of laboratory 3D motion capture for analysing a fast bowler's action. | 3D motion capture uses several high-speed cameras and markers to give precise, reliable joint angles and segment velocities, which can identify risky spinal positions linked to injury in fast bowlers. However, it is expensive, needs specialist staff and is limited to a laboratory space. The bowler may not bowl with full intensity or a normal run-up indoors, reducing ecological validity, and skin markers can move, adding error. It is very useful when combined with field video and expert interpretation. | Precise quantitative data ; Injury or technique benefit ; Cost and expertise ; Ecological validity and marker error
`;
