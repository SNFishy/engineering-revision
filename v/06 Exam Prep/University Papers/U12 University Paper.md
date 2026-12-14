---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
page: "paper"
paper: "U12"
marks: 100
type: "unipaper"
markscheme: "U12 Model Answers"
chapters: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49]
tags: ["oc/unipaper"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U12"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U12 Model Answers.md", "Model answers", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] U12 · University-style examination in Robotics
> **Synoptic: Chapters 37–49** · source: *Lynch & Park, Modern Robotics*
> Duration: **3 h** · Sections A and B: **100 marks** · Section C: extension (not in the total)
>
> **Instructions to candidates**
> - Answer **all** questions in Sections A and B.
> - **Section A** (16 marks): choose one answer for each question.
> - **Section B** (84 marks): structured questions. Show all working and state units.
> - **Section C**: longer university-level problems on the same material, for stretch.
> - The number of marks for each part is shown in brackets [ ]. Calculators and the [[Formula and Data Sheet]] are permitted.
>
> Type your answers into the boxes: the paper marks itself against the [[U12 Model Answers|model answers]]. You can change any mark, or switch to self-marking.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "06 Exam Prep/University Papers/U12 University Paper.md", "code": "U12", "mins": 180, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 8], [18, 8], [19, 8], [20, 8], [21, 8], [22, 8], [23, 8], [24, 8], [25, 8], [26, 6], [27, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "06 Exam Prep/University Papers/U12 University Paper.md", "ms": "06 Exam Prep/University Papers/U12 Model Answers.md", "code": "U12", "marks": 100})
```

## Section A

You should spend a maximum of 20 minutes on this section. Each of the 16 questions is worth 1 mark.

<span class="xq">1</span> URDF files are written in: <span class="xch">Ch 40</span>

> [!mcq|c2]
> - **A** JSON
> - **B** XML
> - **C** YAML
> - **D** CSV

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> For parallel robots, which is usually simpler? <span class="xch">Ch 43</span>

> [!mcq|c2]
> - **A** forward kinematics
> - **B** inverse kinematics
> - **C** both equally
> - **D** neither exists

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> For μ = 1, the friction cone half-angle is: <span class="xch">Ch 48</span>

> [!mcq|c2]
> - **A** 30°
> - **B** 45°
> - **C** 60°
> - **D** 90°

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> The dimension of SE(3) is: <span class="xch">Ch 39</span>

> [!mcq|c2]
> - **A** 3
> - **B** 6
> - **C** 9
> - **D** 12

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> The study of motion without regard to forces is: <span class="xch">Ch 37</span>

> [!mcq|c2]
> - **A** dynamics
> - **B** kinematics
> - **C** control
> - **D** statics

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> A planner that always finds a solution when one exists is: <span class="xch">Ch 46</span>

> [!mcq|c2]
> - **A** optimal
> - **B** complete
> - **C** heuristic
> - **D** sampling-based

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> A spatial 6R open-chain arm has: <span class="xch">Ch 38</span>

> [!mcq|c2]
> - **A** 3 dof
> - **B** 6 dof
> - **C** 12 dof
> - **D** 36 dof

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> Computing joint torques for a desired trajectory is: <span class="xch">Ch 44</span>

> [!mcq|c2]
> - **A** forward dynamics
> - **B** inverse dynamics
> - **C** kinematics
> - **D** planning

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> Natural frequency for K_p = 64 is: <span class="xch">Ch 47</span>

> [!mcq|c2]
> - **A** 4 rad/s
> - **B** 8 rad/s
> - **C** 32 rad/s
> - **D** 64 rad/s

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> Inverse kinematics computes: <span class="xch">Ch 42</span>

> [!mcq|c2]
> - **A** pose from joint angles
> - **B** joint angles from pose
> - **C** torques from forces
> - **D** path from obstacles

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">11</span> Near a singularity, to maintain end-effector speed the joints must: <span class="xch">Ch 41</span>

> [!mcq|c2]
> - **A** slow down
> - **B** move very fast
> - **C** stop
> - **D** reverse

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">12</span> Both wheels of a diff-drive spin at the same speed forward. The robot: <span class="xch">Ch 49</span>

> [!mcq|c2]
> - **A** turns
> - **B** drives straight
> - **C** spins on the spot
> - **D** stops

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">13</span> Time-optimal time scaling along a path is typically: <span class="xch">Ch 45</span>

> [!mcq|c2]
> - **A** constant velocity
> - **B** bang-bang
> - **C** quintic
> - **D** sinusoidal

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">14</span> A 2R arm with L₁ = L₂ = 1 and θ₁ = θ₂ = 0 has its tip at: <span class="xch">Ch 40</span>

> [!mcq|c2]
> - **A** (1, 0)
> - **B** (2, 0)
> - **C** (0, 2)
> - **D** (1, 1)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">15</span> The general Stewart platform FK can have up to: <span class="xch">Ch 43</span>

> [!mcq|c2]
> - **A** 2 solutions
> - **B** 8 solutions
> - **C** 16 solutions
> - **D** 40 solutions

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">16</span> A planar four-bar linkage has: <span class="xch">Ch 38</span>

> [!mcq|c2]
> - **A** 0 dof
> - **B** 1 dof
> - **C** 2 dof
> - **D** 3 dof

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B
Answer **all** questions. Show your working: method marks are given even if the final answer is wrong (ecf).

<span class="xq">17</span> **Configuration Space** (Chapter 38)

<span class="xp">(a)</span> A planar 2R arm has L1 = 0.68 m and L2 = 0.18 m (full joint range). Outer workspace radius? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A planar 2R arm has L1 = 0.26 m and L2 = 0.19 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A Stephenson six-bar linkage: planar (m = 3), N = 6 links including ground, J = 7 joints with Σf~i~ = 7. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A planar five-bar linkage: planar (m = 3), N = 5 links including ground, J = 5 joints with Σf~i~ = 5. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">18</span> **Rigid-Body Motions** (Chapter 39)

<span class="xp">(a)</span> Rotate by 50° then by -67° about the same axis. Net rotation, in (−180°, 180°]? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> Frame {B} is rotated 180° relative to {A} and its origin is at (0, -2) in {A}. A point is at (-2, 3) in {B}. Its y-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> Frame {B} is rotated 45° relative to {A} and its origin is at (2, -3) in {A}. A point is at (-1, 3) in {B}. Its y-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> Rotate by 98° then by 118° about the same axis. Net rotation, in (−180°, 180°]? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">19</span> **Kinematics of Closed Chains** (Chapter 43)

<span class="xp">(a)</span> A planar slider-crank: planar (m = 3), N = 4 links including ground, J = 4 joints with Σf~i~ = 4. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A planar 3R serial arm: planar (m = 3), N = 4 links including ground, J = 3 joints with Σf~i~ = 3. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A spatial 6R serial arm: spatial (m = 6), N = 7 links including ground, J = 6 joints with Σf~i~ = 6. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A Stewart platform (6 × UPS legs): spatial (m = 6), N = 14 links including ground, J = 18 joints with Σf~i~ = 36. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">20</span> **Forward Kinematics** (Chapter 40)

<span class="xp">(a)</span> Frame {B} is rotated 0° relative to {A} and its origin is at (4, -2) in {A}. A point is at (0, -3) in {B}. Its x-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> Planar 2R arm: L1 = 0.48 m, L2 = 0.41 m, θ1 = 120°, θ2 = -96° (θ2 relative to link 1). End-effector y? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> Planar 2R arm: L1 = 0.54 m, L2 = 0.54 m, θ1 = -15°, θ2 = -105° (θ2 relative to link 1). End-effector y? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> Planar 3R arm: L = (0.72, 0.28, 0.09) m, θ = (67°, -62°, 28°). End-effector orientation φ? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">21</span> **Preview** (Chapter 37)

<span class="xp">(a)</span> A printer extrudes about 15 mm³/s on average. How long to print 57.3 cm³ of plastic? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> Mass of 134 m of 2.85 mm PLA (ρ = 1.24 g/cm³)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> Mass of 150 m of 1.75 mm ABS (ρ = 1.04 g/cm³)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> For an FDM print, design a sliding-fit hole for a 10 mm pin with 0.4 mm diametral clearance. Hole diameter? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">22</span> **Inverse Kinematics** (Chapter 42)

<span class="xp">(a)</span> A planar 2R arm has L1 = 0.65 m and L2 = 0.14 m (full joint range). Outer workspace radius? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> Planar 2R arm (L1 = 0.35 m, L2 = 0.66 m) reaches (0.727, 0.571) m with θ2 = 50°. Shoulder angle θ1? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> Planar 2R arm (L1 = 0.58 m, L2 = 0.79 m) must reach (-0.018, 1.327) m. Elbow angle θ2 (elbow-down, positive)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> Planar 2R arm (L1 = 0.97 m, L2 = 0.72 m) must reach (-0.379, 1.024) m. Elbow angle θ2 (elbow-down, positive)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">23</span> **Motion Planning** (Chapter 46)

<span class="xp">(a)</span> An ultrasonic echo returns after 24.77 ms. Air at 11 °C (v ≈ 331.3 + 0.606T m/s). Distance to the object? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> An ultrasonic echo returns after 23.78 ms. Air at 7 °C (v ≈ 331.3 + 0.606T m/s). Distance to the object? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A planar 2R arm (L1 = 0.51 m, L2 = 0.35 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A planar 2R arm (L1 = 0.93 m, L2 = 0.45 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">24</span> **Wheeled Mobile Robots** (Chapter 49)

<span class="xp">(a)</span> A 10 Ah battery supplies 7.2 A on average. Ideal runtime? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A 2.2 Ah pack should only be used to 70% depth of discharge. Runtime at 0.4 A? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A diff-drive robot (track 0.4 m) drives a circle of radius 2.6 m at 0.3 rad/s. Outer (right, turning left) wheel speed? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A 16.4 kg robot with 2 driven 100 mm wheels must accelerate at 0.9 m/s². Torque per wheel (ignore friction)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">25</span> **Dynamics of Open Chains** (Chapter 44)

<span class="xp">(a)</span> A 1.8° stepper (1/8 microstepping) drives a lead screw with 8 mm lead. Linear resolution per microstep? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A 1.8° stepper at 1/16 microstepping gets 12700 step pulses per second. Speed? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A motor gives 0.42 N·m into a 298:1 gearbox, efficiency 60%. Output torque? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A 0.9° stepper at 1/4 microstepping gets 3500 step pulses per second. Speed? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">26</span> **Grasping and Manipulation** (Chapter 48)

<span class="xp">(a)</span> A contact has friction coefficient μ = 0.75. Friction cone half-angle? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A contact has friction coefficient μ = 0.61. Friction cone half-angle? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A contact has friction coefficient μ = 0.93. Friction cone half-angle? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">27</span> **Velocity Kinematics and Statics** (Chapter 41)

<span class="xp">(a)</span> 2R arm: L1 = 0.57 m, L2 = 0.47 m, θ2 = 115°. det J? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> 2R arm: L1 = 0.69 m, L2 = 0.42 m, θ1 = 43°, θ2 = -12°, θ̇1 = -0.36 rad/s, θ̇2 = -0.94 rad/s. End-effector velocity ẋ? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> 2R arm (L1 = 0.87 m, L2 = 0.67 m, θ1 = 52°, θ2 = -75°) pushes on the environment with F = (6, -11) N. Torque at joint 2? <span class="xm">[2]</span>
> [!answerlines|4]
>

## Section C · University extension
Not part of the marks or the timer. Answer in full sentences and full working, then compare with the model answers.

<span class="xq">C1</span> *(Chapter 46: A* by hand)* On a 4-connected grid, explain why Manhattan distance is admissible.
> [!answerlines|6]
>

<span class="xq">C2</span> *(Chapter 49: Choose a base)* Choose a base for (a) a warehouse robot in tight aisles, (b) an outdoor delivery robot, (c) a lawn mower.
> [!answerlines|6]
>

<span class="xq">C3</span> *(Chapter 43: Serial vs parallel)* Compare serial and parallel robots for (a) workspace, (b) stiffness, (c) FK, (d) IK.
> [!answerlines|6]
>
