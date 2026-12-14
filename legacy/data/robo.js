// Robotics & Prototyping: notes, question bank, flashcards.
ER.addNotes("robo", [
{ id: "anatomy", title: "Robot anatomy and degrees of freedom", sub: "Joints, Grübler's formula, workspace, robot types", trainers: ["r-grubler", "r-dofquiz", "r-workspace"], md: String.raw`
## Links and joints
A robot is a chain of rigid **links** connected by **joints**. Each joint allows certain motion:

| Joint | Symbol | DOF it allows |
|---|---|---|
| Revolute (hinge) | R | 1 (rotation) |
| Prismatic (slider) | P | 1 (translation) |
| Helical (screw) | H | 1 (coupled rotation and translation) |
| Cylindrical | C | 2 |
| Universal | U | 2 |
| Spherical (ball) | S | 3 |

## Degrees of freedom
A rigid body has 6 DOF in space (3 translations, 3 rotations) and 3 in the plane. To place a tool at any position and orientation in 3D, an arm needs at least 6 joints. An arm with more is **redundant** (like a human arm with 7), which helps it avoid obstacles.

**Grübler's formula** for mechanisms:
$$\text{dof} = m(N - 1 - J) + \sum_{i=1}^{J} f_i$$
- $m$ = 3 for planar, 6 for spatial mechanisms
- $N$ = number of links **including the ground**
- $J$ = number of joints, $f_i$ = freedoms of joint $i$

A planar four-bar linkage: $N = 4$, $J = 4$ revolute joints, so dof $= 3(4-1-4) + 4 = 1$.

## Configuration space and workspace
- **Configuration space (C-space)**: the space of all joint values. A 2R arm's C-space is a torus.
- **Workspace**: all points the end-effector can reach. A planar 2R arm with link lengths $L_1 \ge L_2$ reaches an annulus from $L_1 - L_2$ to $L_1 + L_2$.
- **Dexterous workspace**: points reachable in every orientation.

## Robot types
- **Serial arms**: articulated (6R industrial arms), SCARA (fast pick-and-place, RRPR), Cartesian/gantry (PPP, 3D printers and CNC), cylindrical, spherical.
- **Parallel robots**: several chains to one platform (delta robots, Stewart platforms). Stiff, fast, small workspace.
- **Mobile robots**: wheeled (differential drive, omni, mecanum), legged, aerial (drones), underwater.
- **Grippers and end-effectors**: parallel-jaw, vacuum, magnetic, soft grippers, tool changers.

> [!tip] Competition robots
> FTC/FRC drivetrains are often mecanum (strafe in any direction) or tank/differential (simple, strong). Arms and lifts are usually 1–3 DOF, driven by motors with encoders.
`},
{ id: "frames", title: "Frames, rotations and transforms", sub: "Rotation matrices, homogeneous transforms, Euler angles", trainers: ["r-rot2d", "r-homog", "r-rotcompose"], md: String.raw`
## Coordinate frames
Every link gets a frame (an origin and three perpendicular axes). Robotics is mostly about converting between frames: the base frame {s}, the end-effector frame {b}, the camera frame {c}, and so on.

## Rotation matrices
A rotation by $\theta$ about the $z$-axis:
$$R_z(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix}$$
Properties: $R^T R = I$, so $R^{-1} = R^T$, and $\det R = +1$. The columns are the rotated frame's axes written in the original frame. The set of all rotation matrices is called SO(3).

In 2D, rotating a point $(x, y)$ by $\theta$:
$$x' = x\cos\theta - y\sin\theta, \qquad y' = x\sin\theta + y\cos\theta$$

## Composing rotations
$R_{ac} = R_{ab}R_{bc}$. Order matters: rotations in 3D do not commute. Multiplying on the right rotates about the **current** (body) axes; on the left, about the **fixed** (space) axes.

## Homogeneous transforms
Position and orientation together:
$$T = \begin{bmatrix} R & p \\ 0 & 1 \end{bmatrix}$$
A point $q$ in frame {b} is $\begin{bmatrix} q_s \\ 1 \end{bmatrix} = T_{sb}\begin{bmatrix} q_b \\ 1 \end{bmatrix}$ in frame {s}. Chain transforms by multiplying: $T_{sc} = T_{sb}T_{bc}$. Inverse: $T^{-1} = \begin{bmatrix} R^T & -R^Tp \\ 0 & 1\end{bmatrix}$. The set of all such transforms is SE(3).

## Describing orientation
- **Euler angles** (e.g. ZYX = yaw, pitch, roll): intuitive but suffer **gimbal lock** when the middle angle reaches ±90°.
- **Axis-angle**: rotate by $\theta$ about unit axis $\hat\omega$.
- **Unit quaternions**: four numbers, no gimbal lock, easy to interpolate. Used in IMUs, drones and game engines.

## Twists and screws (Lynch & Park)
Any rigid-body motion can be described as a rotation about and translation along a **screw axis**. The product of exponentials formula builds forward kinematics from each joint's screw axis.
`},
{ id: "kinematics", title: "Forward and inverse kinematics", sub: "2-link arms, Denavit–Hartenberg parameters, IK solutions", trainers: ["r-fk2", "r-ik2", "r-fk3", "r-reach"], md: String.raw`
## Forward kinematics (FK)
Given joint values, find where the end-effector is. For a planar 2R arm with link lengths $L_1$, $L_2$ and joint angles $\theta_1$, $\theta_2$ ($\theta_2$ measured relative to link 1):
$$x = L_1\cos\theta_1 + L_2\cos(\theta_1 + \theta_2)$$
$$y = L_1\sin\theta_1 + L_2\sin(\theta_1 + \theta_2)$$
End-effector orientation: $\phi = \theta_1 + \theta_2$. Add a third link and you add a third term with $\theta_1 + \theta_2 + \theta_3$.

FK always has exactly one answer.

## Denavit–Hartenberg (DH) parameters
A standard way to attach frames to a serial chain with four numbers per joint:
- $a_i$: link length (along $x_i$)
- $\alpha_i$: link twist (about $x_i$)
- $d_i$: link offset (along $z_{i-1}$)
- $\theta_i$: joint angle (about $z_{i-1}$)

For revolute joints $\theta_i$ is the variable; for prismatic joints $d_i$ is. Multiply the transforms $A_1A_2\cdots A_n$ to get $T_{0n}$.

## Inverse kinematics (IK)
Given a target pose, find the joint values. For the planar 2R arm reaching $(x, y)$:
$$\cos\theta_2 = \frac{x^2 + y^2 - L_1^2 - L_2^2}{2L_1L_2}$$
$$\theta_2 = \pm\cos^{-1}(\cdot), \qquad \theta_1 = \text{atan2}(y, x) - \text{atan2}(L_2\sin\theta_2,\ L_1 + L_2\cos\theta_2)$$
- Two solutions: **elbow-up** and **elbow-down**.
- No solution if the target is outside the workspace ($|\cos\theta_2| > 1$).
- 6R industrial arms can have up to 16 solutions; many have a closed-form solution because the last three axes meet at a point (a spherical wrist).
- Otherwise IK is solved numerically, e.g. Newton–Raphson using the Jacobian.

> [!warning] Use atan2
> atan2(y, x) gives the angle in the correct quadrant. Plain arctan(y/x) loses the sign information and puts half the answers in the wrong place.
`},
{ id: "jacobian", title: "Velocity kinematics, statics and dynamics", sub: "Jacobians, singularities, joint torques", trainers: ["r-jacobian", "r-torque", "r-statics"], md: String.raw`
## The Jacobian
The Jacobian $J(\theta)$ maps joint velocities to end-effector velocity:
$$\dot x = J(\theta)\,\dot\theta$$
For the planar 2R arm:
$$J = \begin{bmatrix} -L_1 s_1 - L_2 s_{12} & -L_2 s_{12} \\ L_1 c_1 + L_2 c_{12} & L_2 c_{12} \end{bmatrix}$$
where $s_1 = \sin\theta_1$, $c_{12} = \cos(\theta_1 + \theta_2)$ and so on.

## Singularities
Where $\det J = 0$ the arm loses the ability to move in some direction. For the 2R arm, $\det J = L_1L_2\sin\theta_2$, so it is singular when $\theta_2 = 0$ (fully stretched) or $180°$ (folded back). Near singularities, small end-effector speeds need huge joint speeds. Path planners avoid them.

## Statics
Joint torques needed to hold an end-effector force $F$:
$$\tau = J^T(\theta)\,F$$
Simple case: a horizontal arm holding mass $m$ at distance $r$ from a joint needs torque $\tau = mgr$. Include the weight of the links acting at their centres of mass.

> [!example] Worked example
> A 0.4 m arm (mass 0.5 kg, centre at 0.2 m) holds a 1 kg load at its tip, horizontal. $\tau = (1)(9.81)(0.4) + (0.5)(9.81)(0.2) = 3.92 + 0.98 = 4.9$ N·m at the shoulder.

## Dynamics
The equations of motion of an arm:
$$\tau = M(\theta)\ddot\theta + c(\theta,\dot\theta) + g(\theta)$$
- $M$: mass matrix (inertia), depends on configuration
- $c$: Coriolis and centripetal terms
- $g$: gravity terms

**Forward dynamics** finds accelerations from torques (simulation). **Inverse dynamics** finds torques for a desired motion (control). Computed-torque control uses the dynamic model to cancel nonlinearities.

## Trajectory generation
Move smoothly between points: cubic or quintic polynomials in time, or trapezoidal velocity profiles (accelerate, cruise, decelerate). Smooth jerk-limited motion reduces vibration and wear.
`},
{ id: "actuators", title: "Actuators and drives", sub: "DC motors, gearing, steppers, servos, PWM", trainers: ["r-gearmotor", "r-stepper", "r-pwm", "r-leadscrew", "r-wheel", "r-battery"], md: String.raw`
## DC motors
Brushed DC motor model:
$$\tau = k_t I, \qquad V = IR + k_e\omega$$
With SI units $k_t = k_e$. The torque–speed curve is a straight line from **stall torque** (zero speed, maximum current) to **no-load speed**. Maximum mechanical power is at half the stall torque and half the no-load speed.

## Gearboxes
A gear ratio $N$ (reduction) multiplies torque and divides speed:
$$\tau_{out} = N\eta\,\tau_{in}, \qquad \omega_{out} = \omega_{in}/N$$
Planetary gearboxes are compact; worm gears give large reductions and are often non-back-drivable (hold position with power off). The load's inertia reflected to the motor is divided by $N^2$.

## Wheels and linear motion
- Wheel speed: $v = \omega r$. Wheel force: $F = \tau/r$.
- **Lead screw**: linear travel per revolution = lead. Linear speed $= \text{rpm}\times\text{lead}/60$.
- Belts and pulleys: $v = \omega r_{pulley}$; timing belts (GT2) drive 3D printers.
- Rack and pinion converts rotation to straight-line motion.

## Stepper motors
Move in fixed steps, commonly 200 steps/rev (1.8°). **Microstepping** divides each step (e.g. 16×) for smoother motion. Open-loop position control: count steps. They lose steps if overloaded, and torque falls at high speed. Steps per mm on a printer axis: (steps/rev × microsteps) ÷ (mm per rev).

## Servos
Hobby servos take a PWM pulse every 20 ms: about 1 ms = one end, 1.5 ms = centre, 2 ms = the other end (typically 180° travel). Continuous-rotation servos use the pulse width as a speed command. Industrial servo motors are BLDC motors with encoders and closed-loop drives.

## PWM and motor drivers
Pulse-width modulation switches the supply on and off rapidly. **Duty cycle** = on time ÷ period; average voltage $= D\times V_{supply}$. An **H-bridge** (four switches) lets a DC motor run both ways. Motor drivers add current limiting and protection.

## Pneumatics and hydraulics
Force $= p\times A$. Pneumatics: fast, compliant, clean, on/off (grippers). Hydraulics: very high force (excavators, heavy robots).

## Batteries
Capacity in mAh or Ah; energy (Wh) $=$ V × Ah. Run time ≈ capacity ÷ current draw (derate for real conditions). LiPo cells are 3.7 V nominal (4.2 V full); FTC uses a 12 V NiMH pack.
`},
{ id: "sensors", title: "Sensors and perception", sub: "Encoders, IMUs, distance sensors, cameras, sampling", trainers: ["r-encoder", "r-ultrasonic", "r-sensorquiz", "r-adcsensor"], md: String.raw`
## Encoders
Measure rotation.
- **Incremental**: count pulses. A quadrature encoder has two channels 90° apart; counting all edges gives 4× the lines per revolution (CPR = 4 × PPR) and the direction.
- **Absolute**: give a unique code for each position, so they know where they are at power-up.
- Distance per count for a wheel $= \pi D/\text{CPR}$ (after any gearing: counts at the wheel = motor CPR × gear ratio).

## Inertial measurement units (IMUs)
Accelerometers (linear acceleration, including gravity), gyroscopes (angular rate) and often magnetometers (heading). Gyros drift when integrated; accelerometers are noisy. **Sensor fusion** (complementary or Kalman filters) combines them for a stable orientation estimate.

## Distance and proximity sensors
- **Ultrasonic**: time of flight of sound. Distance $= vt/2$ (the sound goes there and back; $v \approx 343$ m/s at 20 °C). Wide beam, cheap.
- **Infrared / time-of-flight laser**: narrow beam, fast, affected by surface colour and sunlight.
- **Lidar**: spinning or solid-state laser ranging for 2D/3D maps.
- Limit switches and touch sensors for homing and contact.

## Vision
Cameras with computer vision: colour thresholding, AprilTags/fiducials for localisation, and neural networks for object detection. Stereo cameras and depth cameras give 3D information.

## Signals and sampling
Analogue sensors feed an ADC; resolution $= V_{ref}/2^n$. Sample faster than twice the highest frequency of interest (Nyquist). Filter noise with moving averages or low-pass filters, but remember filters add lag.

## Localisation and mapping
**Odometry** (wheel encoders) drifts over time. Combining odometry, IMU, vision targets and lidar with probabilistic filters gives a better pose estimate. **SLAM** builds a map while localising within it.
`},
{ id: "control", title: "Control and mobile robots", sub: "Open/closed loop, PID, step response, odometry", trainers: ["r-pid", "r-diffdrive", "r-odometry", "r-motionprofile"], md: String.raw`
## Open vs closed loop
- **Open loop**: send a command and hope (run the motor for 2 s). Simple, but can't correct for load or battery changes.
- **Closed loop (feedback)**: measure the output, compare with the target (setpoint), act on the **error** $e = r - y$.

## PID control
$$u(t) = K_p e(t) + K_i\int e\,dt + K_d\frac{de}{dt}$$
- **P**: pushes harder when far away. Too much → overshoot and oscillation. P alone often leaves a steady-state error.
- **I**: removes steady-state error by accumulating it. Too much → slow oscillation and **integral windup** (clamp it).
- **D**: damps motion by reacting to the rate of change. Sensitive to noise; filter it.

Tuning by hand: raise $K_p$ until it oscillates, back off, add $K_d$ to damp, then a little $K_i$. Ziegler–Nichols gives a starting point. A **feedforward** term (e.g. $k_V v + k_A a + k_S$) handles predictable effort so feedback only fixes the error.

## Step response terms
Rise time, **overshoot** (%), settling time (within 2% or 5%), steady-state error. A second-order system with damping ratio $\zeta$ overshoots by
$$\%OS = 100\,e^{-\zeta\pi/\sqrt{1-\zeta^2}}$$

## Differential drive kinematics
Two wheels of radius $r$, track width $b$:
$$v = \frac{v_R + v_L}{2}, \qquad \omega = \frac{v_R - v_L}{b}$$
Turning radius $R = v/\omega$. Equal speeds go straight; opposite speeds spin on the spot.

**Mecanum** drives add strafing: each wheel's rollers at 45° let combinations of wheel speeds move the robot in any direction while rotating.

## Odometry
Each loop: $\Delta s = (\Delta s_R + \Delta s_L)/2$, $\Delta\theta = (\Delta s_R - \Delta s_L)/b$, then
$$x \mathrel{+}= \Delta s\cos\theta, \qquad y \mathrel{+}= \Delta s\sin\theta, \qquad \theta \mathrel{+}= \Delta\theta$$
Dead wheels (unpowered tracking wheels) avoid errors from drive-wheel slip.

## Motion profiling
A trapezoidal profile limits acceleration and velocity: time to reach max speed $t = v_{max}/a$, distance used $= v_{max}^2/2a$. Smooth profiles make paths repeatable in autonomous routines.
`},
{ id: "prototyping", title: "Prototyping and 3D printing", sub: "FDM, SLA, SLS, design for manufacture, tolerances, fasteners", trainers: ["r-print", "r-printtime", "r-clearance", "r-filament", "r-lasercut", "r-protoquiz"], md: String.raw`
## Why prototype in CAD first
Teams model parts in CAD to check fit and clearances before cutting metal or printing. Assemblies catch interference; motion studies check that arms don't collide with the frame. Export STL or 3MF for printing and DXF for laser or waterjet cutting.

## Additive manufacturing
| Process | How | Good for |
|---|---|---|
| FDM/FFF | melts and extrudes filament layer by layer | cheap, fast, functional parts |
| SLA/DLP/MSLA | UV-cures liquid resin | fine detail, smooth surfaces |
| SLS/MJF | lasers or fusing agent sinter nylon powder | strong parts, no supports |
| Metal (DMLS/SLM) | laser-melts metal powder | complex metal parts |

### FDM settings that matter
- **Layer height**: 0.1–0.3 mm with a 0.4 mm nozzle (keep under about 75% of nozzle diameter). Thinner = smoother but slower.
- **Infill**: 15–25% for prototypes; more for strength. Walls/perimeters matter more for strength than infill.
- **Orientation**: parts are weakest between layers (Z). Orient so loads run along layers.
- **Overhangs** beyond about 45° need supports; bridges span short gaps.
- **Materials**: PLA (easy, stiff, low heat resistance), PETG (tougher, some heat resistance), ABS/ASA (heat resistant, warps), TPU (flexible), nylon and CF-nylon (strong, robotics favourite).

### Estimating material and time
Filament mass = volume × density (PLA ≈ 1.24 g/cm³). Length of 1.75 mm filament per cm³ ≈ 41.6 cm. Print time scales with volume ÷ (layer height × line width × speed), plus travel.

## Subtractive and sheet processes
CNC milling and turning, laser cutting (acrylic, plywood; kerf about 0.1–0.3 mm), waterjet (metal plate), sheet-metal bending (bend allowance), and router-cut polycarbonate. Each has its own design rules: inside corners in milled pockets have radii equal to the cutter; laser parts need kerf compensation.

## Design for manufacture and assembly (DFM/DFA)
- Fewer parts, standard fasteners, parts that can only go in one way (**poka-yoke**).
- Clearance fits for printed parts: about 0.2–0.4 mm on each side depending on printer.
- Holes print slightly undersized; model them a little bigger or drill out.
- Heat-set inserts or captured nuts give durable threads in plastic.
- Use COTS (commercial off-the-shelf) parts such as goBILDA/REV channels, bearings and hubs where possible.

## Iteration
Build, test, measure, change the CAD, rebuild. Version your CAD and keep a log. Rapid prototyping is about learning fast, not making it perfect first time.
`},
]);

ER.addQuestions("robo", [
{ q: "A revolute joint allows how many degrees of freedom?", choices: ["1", "2", "3", "6"], a: 0 },
{ q: "A spherical (ball) joint allows how many DOF?", choices: ["3", "1", "2", "6"], a: 0 },
{ q: "A rigid body in 3D space has how many DOF?", choices: ["6", "3", "4", "12"], a: 0 },
{ q: "Minimum joints needed to reach any position AND orientation in 3D:", choices: ["6", "3", "4", "7"], a: 0 },
{ q: "In Grübler's formula, N counts links…", choices: ["Including the ground", "Excluding the ground", "Only moving joints", "Only the end-effector"], a: 0 },
{ q: "A planar four-bar linkage has how many DOF?", choices: ["1", "0", "2", "3"], a: 0 },
{ q: "Which robot type uses parallel chains to one platform?", choices: ["Delta robot", "SCARA", "Articulated 6R", "Cartesian gantry"], a: 0 },
{ q: "A 3D printer's XYZ motion is a…", choices: ["Cartesian (PPP) robot", "SCARA", "Delta robot always", "Spherical robot"], a: 0 },
{ q: "The inverse of a rotation matrix is its…", choices: ["Transpose", "Negative", "Determinant", "Trace"], a: 0 },
{ q: "The determinant of a rotation matrix is…", choices: ["+1", "0", "−1", "Any value"], a: 0 },
{ q: "Gimbal lock is a problem with…", choices: ["Euler angles", "Quaternions", "Rotation matrices", "Homogeneous coordinates"], a: 0 },
{ q: "A homogeneous transform combines…", choices: ["Rotation and translation", "Velocity and force", "Mass and inertia", "Voltage and current"], a: 0 },
{ q: "Forward kinematics finds…", choices: ["End-effector pose from joint values", "Joint values from a target pose", "Joint torques", "Motor currents"], a: 0 },
{ q: "How many IK solutions does a planar 2R arm usually have for a reachable point?", choices: ["2 (elbow up/down)", "1", "4", "Infinite"], a: 0 },
{ q: "Why use atan2(y, x) instead of arctan(y/x)?", choices: ["It gives the correct quadrant", "It is faster", "It works in degrees", "It avoids square roots"], a: 0 },
{ q: "The four DH parameters are…", choices: ["a, α, d, θ", "x, y, z, θ", "r, θ, φ, ψ", "m, N, J, f"], a: 0 },
{ q: "The Jacobian maps…", choices: ["Joint velocities to end-effector velocity", "Positions to forces", "Torque to current", "Error to control effort"], a: 0 },
{ q: "A 2R planar arm is singular when θ2 is…", choices: ["0° or 180°", "90°", "45°", "Any angle"], a: 0 },
{ q: "Joint torques to resist an end-effector force F are…", choices: ["τ = Jᵀ F", "τ = J F", "τ = J⁻¹ F", "τ = F / J"], a: 0 },
{ q: "In a DC motor, torque is proportional to…", choices: ["Current", "Voltage", "Speed", "Resistance"], a: 0 },
{ q: "A DC motor delivers maximum power at…", choices: ["Half stall torque and half no-load speed", "Stall", "No-load speed", "Full voltage only"], a: 0 },
{ q: "A 20:1 gearbox (ideal) multiplies torque by…", choices: ["20", "1/20", "400", "√20"], a: 0 },
{ q: "Why use a worm gear on an arm joint?", choices: ["High reduction and holds position when unpowered", "It's the fastest gear", "It has no friction", "It reverses direction"], a: 0 },
{ q: "A common stepper motor step angle is…", choices: ["1.8°", "5°", "0.1°", "15°"], a: 0 },
{ q: "Standard hobby servo PWM period is…", choices: ["20 ms", "1 ms", "100 ms", "2 s"], a: 0 },
{ q: "A 1.5 ms servo pulse usually means…", choices: ["Centre position", "Full left", "Full right", "Off"], a: 0 },
{ q: "An H-bridge lets a DC motor…", choices: ["Run in both directions", "Run faster than rated", "Step precisely", "Run on AC"], a: 0 },
{ q: "PWM at 60% duty on 12 V gives an average of…", choices: ["7.2 V", "12 V", "6 V", "4.8 V"], a: 0 },
{ q: "A quadrature encoder with 500 lines gives ___ counts per rev (4× decoding).", choices: ["2000", "500", "1000", "125"], a: 0 },
{ q: "An absolute encoder…", choices: ["Knows position at power-up", "Needs homing every time", "Only measures speed", "Has one channel"], a: 0 },
{ q: "Gyroscopes measure…", choices: ["Angular rate", "Linear acceleration", "Magnetic field", "Distance"], a: 0 },
{ q: "Ultrasonic distance = …", choices: ["v × t / 2", "v × t", "2vt", "v / t"], a: 0 },
{ q: "Sensor fusion of gyro and accelerometer is often done with…", choices: ["A Kalman or complementary filter", "A PID loop", "An H-bridge", "A DH table"], a: 0 },
{ q: "The I term in PID mainly…", choices: ["Removes steady-state error", "Adds damping", "Reacts to noise", "Sets the setpoint"], a: 0 },
{ q: "Too much proportional gain causes…", choices: ["Overshoot and oscillation", "Steady-state error only", "No motion", "Integral windup"], a: 0 },
{ q: "The D term in PID…", choices: ["Damps motion using the rate of change of error", "Removes offset", "Adds feedforward", "Counts encoder pulses"], a: 0 },
{ q: "Closed-loop control uses…", choices: ["Feedback from a sensor", "Timing only", "No sensor", "A fixed output"], a: 0 },
{ q: "Differential drive: equal and opposite wheel speeds make the robot…", choices: ["Spin on the spot", "Drive straight", "Strafe sideways", "Stop"], a: 0 },
{ q: "Mecanum wheels allow…", choices: ["Strafing in any direction", "Higher top speed only", "Climbing stairs", "Less traction loss"], a: 0 },
{ q: "Why use dead wheels for odometry?", choices: ["They don't slip like driven wheels", "They are cheaper motors", "They drive the robot", "They measure current"], a: 0 },
{ q: "FDM prints are weakest…", choices: ["Between layers (Z direction)", "Along the layers", "In the infill", "At the top surface"], a: 0 },
{ q: "Which 3D-printing process sinters nylon powder?", choices: ["SLS", "FDM", "SLA", "DLP"], a: 0 },
{ q: "Overhangs steeper than about ___ from vertical usually need support in FDM.", choices: ["45°", "10°", "80°", "5°"], a: 0 },
{ q: "Which filament is flexible?", choices: ["TPU", "PLA", "ABS", "PETG"], a: 0 },
{ q: "A sensible clearance for a printed sliding fit is about…", choices: ["0.2–0.4 mm per side", "0 mm", "2 mm", "0.01 mm"], a: 0 },
{ q: "Laser-cut parts need compensation for…", choices: ["Kerf", "Infill", "Layer height", "Shrinkage only"], a: 0 },
{ q: "The file format most used to send models to a 3D-printer slicer is…", choices: ["STL (or 3MF)", "DXF", "Gerber", "PDF"], a: 0 },
{ q: "A 2R arm with L1 = 0.3 m and L2 = 0.2 m reaches at most… (m)", num: 0.5, unit: "m", tol: { abs: 0.001 } },
{ q: "Wheel of radius 0.05 m at 10 rad/s: linear speed in m/s?", num: 0.5, unit: "m/s", tol: { abs: 0.001 } },
]);

ER.addCards("robo", [
["Degree of freedom", "Independent coordinate needed to describe a system's configuration."],
["Revolute joint", "Hinge allowing 1 rotational DOF (R)."],
["Prismatic joint", "Slider allowing 1 translational DOF (P)."],
["Grübler's formula", "dof $= m(N-1-J) + \\sum f_i$; m = 3 planar, 6 spatial."],
["Workspace", "All positions the end-effector can reach."],
["Configuration space", "Space of all possible joint values."],
["Redundant robot", "Has more DOF than needed for the task (e.g. 7-DOF arm)."],
["SCARA", "Selective compliance arm: fast planar pick-and-place robot."],
["Delta robot", "Parallel robot with three arms to one platform; very fast."],
["End-effector", "The tool at the end of an arm: gripper, suction cup, welder."],
["Rotation matrix", "3×3 orthogonal matrix with det = +1; $R^{-1} = R^T$."],
["Homogeneous transform", "4×4 matrix combining rotation $R$ and translation $p$."],
["Euler angles", "Three successive rotations (e.g. yaw, pitch, roll); suffer gimbal lock."],
["Quaternion", "Four-number orientation representation with no gimbal lock."],
["Gimbal lock", "Loss of one rotational DOF in Euler angles when two axes align."],
["Forward kinematics", "Joint values → end-effector pose. Always one answer."],
["Inverse kinematics", "End-effector pose → joint values. May have none, one or many answers."],
["DH parameters", "$a, \\alpha, d, \\theta$ per joint; standard frame convention."],
["Jacobian", "Matrix mapping joint velocities to end-effector velocity."],
["Singularity", "Configuration where $\\det J = 0$; the arm loses a direction of motion."],
["Elbow-up / elbow-down", "The two IK solutions of a planar 2R arm."],
["Stall torque", "Torque of a motor at zero speed (maximum current)."],
["No-load speed", "Speed of a motor with no load (minimum current)."],
["Torque constant", "$k_t$; torque per amp of a motor."],
["Back-drivable", "A drive the load can turn backwards; worm gears usually aren't."],
["Stepper motor", "Motor that moves in fixed steps (e.g. 200/rev), open-loop positioning."],
["Microstepping", "Driving a stepper between full steps for smoother motion."],
["Servo (hobby)", "Position-controlled motor commanded by 1–2 ms pulses every 20 ms."],
["PWM", "Pulse-width modulation; average voltage = duty × supply."],
["H-bridge", "Four-switch circuit to drive a DC motor in both directions."],
["Lead screw", "Screw converting rotation to linear motion; travel per rev = lead."],
["Quadrature encoder", "Two channels 90° apart; gives direction and 4× resolution."],
["IMU", "Inertial measurement unit: accelerometer, gyro, often magnetometer."],
["Sensor fusion", "Combining sensors (e.g. Kalman filter) for a better estimate."],
["Lidar", "Laser ranging sensor for distance and mapping."],
["SLAM", "Simultaneous localisation and mapping."],
["Odometry", "Estimating position from wheel or dead-wheel encoder counts."],
["Open loop", "Control without feedback."],
["Closed loop", "Control using sensor feedback of the output."],
["PID", "Proportional–integral–derivative feedback controller."],
["Integral windup", "I term grows huge while the output is saturated; clamp it."],
["Feedforward", "Control effort computed from the model or target, added to feedback."],
["Overshoot", "How far the response passes the setpoint, as a percentage."],
["Settling time", "Time to stay within 2% (or 5%) of the final value."],
["Differential drive", "Two independently driven wheels; $\\omega = (v_R - v_L)/b$."],
["Mecanum wheel", "Wheel with 45° rollers allowing omnidirectional motion."],
["Motion profile", "Planned position/velocity over time, e.g. trapezoidal."],
["FDM", "Fused deposition modelling: extruding melted filament layer by layer."],
["SLA", "Stereolithography: UV-curing resin layer by layer."],
["SLS", "Selective laser sintering of polymer powder; no supports needed."],
["Infill", "Internal fill pattern and density of a 3D print."],
["Kerf", "Width of material removed by a laser or saw cut."],
["DFM", "Design for manufacture: designing parts to be easy to make."],
["Poka-yoke", "Mistake-proofing so parts can only be assembled the right way."],
["Heat-set insert", "Brass threaded insert melted into a plastic part."],
["COTS", "Commercial off-the-shelf parts."],
]);
