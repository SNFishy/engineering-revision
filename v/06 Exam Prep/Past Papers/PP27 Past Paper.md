---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
page: "paper"
paper: "PP27"
marks: 59
type: "paper"
markscheme: "PP27 Mark Scheme"
chapters: [37, 40, 41, 42, 43, 44, 46, 47]
tags: ["oc/paper"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["Past Papers", "Past Papers"], [null, "PP27"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/Past Papers/PP27 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] PP27 · EngRev practice paper
> **Robotics · Past Paper 3**
> Time allowed: **1 h 15 min** · Total: **59 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - Show your working in calculations and give units.
> - You may use a calculator and the [[Engineering Data Sheet]].
>
> When you finish, mark it with [[PP27 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "06 Exam Prep/Past Papers/PP27 Past Paper.md", "code": "PP27", "mins": 75, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 6], [12, 6], [13, 6], [14, 7], [15, 6], [16, 6], [17, 6], [18, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "06 Exam Prep/Past Papers/PP27 Past Paper.md", "ms": "06 Exam Prep/Past Papers/PP27 Mark Scheme.md", "code": "PP27", "marks": 59})
```

## Section A

You should spend a maximum of 15 minutes on this section.

<span class="xq">1</span> RRT is:

> [!mcq|c2]
> - **A** complete
> - **B** probabilistically complete
> - **C** resolution complete
> - **D** optimal

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> Computing joint torques for a desired trajectory is:

> [!mcq|c2]
> - **A** forward dynamics
> - **B** inverse dynamics
> - **C** kinematics
> - **D** planning

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> For a disc robot of radius r, C-obstacles are obstacles:

> [!mcq|c2]
> - **A** shrunk by r
> - **B** grown by r
> - **C** unchanged
> - **D** rotated

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> The mass matrix M(θ) is:

> [!mcq|c2]
> - **A** constant
> - **B** symmetric positive definite
> - **C** skew-symmetric
> - **D** singular

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> For L₁ = 1, L₂ = 0.5, the point (2, 0) is:

> [!mcq|c2]
> - **A** reachable with two solutions
> - **B** reachable with one solution
> - **C** unreachable
> - **D** singular

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> Making a robot behave like a soft spring when touched is:

> [!mcq|c2]
> - **A** PID
> - **B** impedance control
> - **C** computed torque
> - **D** trajectory generation

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> Numerical IK converges to:

> [!mcq|c2]
> - **A** all solutions
> - **B** a solution near the initial guess
> - **C** the elbow-up solution always
> - **D** the global optimum always

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> An isotropic manipulability ellipsoid is:

> [!mcq|c2]
> - **A** a line
> - **B** a sphere
> - **C** flat
> - **D** infinite

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> A Stewart platform is an example of:

> [!mcq|c2]
> - **A** an open chain
> - **B** a closed chain
> - **C** a mobile robot
> - **D** a single joint

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> URDF files are written in:

> [!mcq|c2]
> - **A** JSON
> - **B** XML
> - **C** YAML
> - **D** CSV

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">11</span> This question is about preview. <span class="xch">ch 37</span>

<span class="xp">(a)</span> A printer extrudes about 15 mm³/s on average. How long to print 57.3 cm³ of plastic? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A design has 1570 mm of cut path. The cutter moves at 15 mm/s while cutting. Cut time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A part uses 161 g of filament costing £20/kg. Material cost (£)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> This question is about forward kinematics. <span class="xch">ch 40</span>

<span class="xp">(a)</span> Planar 2R arm: L1 = 0.36 m, L2 = 0.35 m, θ1 = -17°, θ2 = -86° (θ2 relative to link 1). End-effector x? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 2R arm: L1 = 0.48 m, L2 = 0.16 m, θ1 = 30°, θ2 = 17° (θ2 relative to link 1). End-effector x? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Frame {B} is rotated 0° relative to {A} and its origin is at (4, -2) in {A}. A point is at (0, -3) in {B}. Its x-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> This question is about velocity kinematics and statics. <span class="xch">ch 41</span>

<span class="xp">(a)</span> For a planar 2R arm (positional Jacobian, square), manipulability w = √det(JJᵀ) = |det J| = L1L2|sin θ2|. L1 = 0.46 m, L2 = 0.68 m, θ2 = -91°. w? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 2R arm: L1 = 0.94 m, L2 = 0.5 m, θ1 = 69°, θ2 = -58°, θ̇1 = -0.47 rad/s, θ̇2 = 0.6 rad/s. End-effector velocity ẏ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 2R arm (L1 = 0.4 m, L2 = 0.38 m, θ1 = 66°, θ2 = -79°) pushes on the environment with F = (-18, 13) N. Torque at joint 2? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> This question is about inverse kinematics. <span class="xch">ch 42</span>

<span class="xp">(a)</span> A 2R arm (L₁ = L₂ = 1 m) must reach (1, 1). Find θ₂ and θ₁ (elbow-down, θ₂ > 0). <span class="xm">[3]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A planar 2R arm has L1 = 0.38 m and L2 = 0.29 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 2R arm (L1 = 0.79 m, L2 = 0.59 m) must reach (1.015, 0.69) m. Elbow angle θ2 (elbow-down, positive)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">15</span> This question is about kinematics of closed chains. <span class="xch">ch 43</span>

<span class="xp">(a)</span> A Stewart platform (6 × UPS legs): spatial (m = 6), N = 14 links including ground, J = 18 joints with Σf~i~ = 36. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A planar 3RRR parallel robot: planar (m = 3), N = 8 links including ground, J = 9 joints with Σf~i~ = 9. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A planar slider-crank: planar (m = 3), N = 4 links including ground, J = 4 joints with Σf~i~ = 4. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">16</span> This question is about dynamics of open chains. <span class="xch">ch 44</span>

<span class="xp">(a)</span> A 1.8° stepper at 1/16 microstepping gets 12700 step pulses per second. Speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 5500 rpm motor drives a 150:1 gearbox. Output speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A motor gives 0.37 N·m into a 30:1 gearbox, efficiency 60%. Output torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">17</span> This question is about motion planning. <span class="xch">ch 46</span>

<span class="xp">(a)</span> A planar 2R arm (L1 = 1 m, L2 = 0.37 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A planar 2R arm has L1 = 0.65 m and L2 = 0.25 m (full joint range). Outer workspace radius? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A planar 2R arm (L1 = 0.32 m, L2 = 0.11 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> This question is about robot control. <span class="xch">ch 47</span>

<span class="xp">(a)</span> Choose K_p and K_d for ωₙ = 10 rad/s and ζ = 0.7. Find the overshoot. <span class="xm">[3]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Find the 2% settling time for ζ = 0.5, ωₙ = 8 rad/s. <span class="xm">[1]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 48 counts per revolution. The encoder has counted 45626. Shaft angle turned? <span class="xm">[2]</span>
> [!answerlines|3]
>
