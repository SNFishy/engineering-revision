---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
page: "paper"
paper: "PP26"
marks: 56
type: "paper"
markscheme: "PP26 Mark Scheme"
chapters: [37, 38, 39, 40, 41, 46, 48, 49]
tags: ["oc/paper"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["Past Papers", "Past Papers"], [null, "PP26"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/Past Papers/PP26 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] PP26 · EngRev practice paper
> **Robotics · Past Paper 2**
> Time allowed: **1 h 15 min** · Total: **56 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - Show your working in calculations and give units.
> - You may use a calculator and the [[Engineering Data Sheet]].
>
> When you finish, mark it with [[PP26 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "06 Exam Prep/Past Papers/PP26 Past Paper.md", "code": "PP26", "mins": 75, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 6], [12, 6], [13, 6], [14, 6], [15, 6], [16, 5], [17, 6], [18, 5]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "06 Exam Prep/Past Papers/PP26 Past Paper.md", "ms": "06 Exam Prep/Past Papers/PP26 Mark Scheme.md", "code": "PP26", "marks": 56})
```

## Section A

You should spend a maximum of 15 minutes on this section.

<span class="xq">1</span> Shortest paths for a forward-only car-like robot are:

> [!mcq|c2]
> - **A** straight lines
> - **B** Dubins curves
> - **C** Reeds–Shepp curves
> - **D** spirals

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> Joint torques that balance an end-effector wrench F are:

> [!mcq|c2]
> - **A** JF
> - **B** JᵀF
> - **C** J⁻¹F
> - **D** F/J

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> A planar 2R arm is singular when:

> [!mcq|c2]
> - **A** θ₁ = 0
> - **B** θ₂ = 0 or π
> - **C** θ₁ = θ₂
> - **D** never

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> A planar 3R open chain has:

> [!mcq|c2]
> - **A** 2 dof
> - **B** 3 dof
> - **C** 6 dof
> - **D** 1 dof

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> A car that cannot slide sideways has a:

> [!mcq|c2]
> - **A** holonomic constraint
> - **B** nonholonomic constraint
> - **C** loop-closure constraint
> - **D** joint limit

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> Grid planners scale poorly because cost grows:

> [!mcq|c2]
> - **A** linearly with dimension
> - **B** exponentially with dimension
> - **C** with obstacle count only
> - **D** logarithmically

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> A 2R arm, L₁ = L₂ = 1, θ₁ = 90°, θ₂ = −90°: tip at:

> [!mcq|c2]
> - **A** (1, 1)
> - **B** (0, 2)
> - **C** (1, 0)
> - **D** (2, 0)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> How many D–H parameters describe each link?

> [!mcq|c2]
> - **A** 2
> - **B** 3
> - **C** 4
> - **D** 6

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> Odometry error over time tends to:

> [!mcq|c2]
> - **A** decrease
> - **B** stay constant
> - **C** grow
> - **D** vanish

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> The dimension of SE(3) is:

> [!mcq|c2]
> - **A** 3
> - **B** 6
> - **C** 9
> - **D** 12

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">11</span> This question is about preview. <span class="xch">ch 37</span>

<span class="xp">(a)</span> For an FDM print, design a sliding-fit hole for a 4 mm pin with 0.4 mm diametral clearance. Hole diameter? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A design has 3826 mm of cut path. The cutter moves at 5 mm/s while cutting. Cut time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 3 mm bearing/pin needs a 0.1 mm interference press fit. Hole diameter? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> This question is about configuration space. <span class="xch">ch 38</span>

<span class="xp">(a)</span> A planar 2R arm has L1 = 0.44 m and L2 = 0.35 m (full joint range). Outer workspace radius? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A planar four-bar linkage: planar (m = 3), N = 4 links including ground, J = 4 joints with Σf~i~ = 4. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A planar 2R arm has L1 = 0.26 m and L2 = 0.19 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> This question is about rigid-body motions. <span class="xch">ch 39</span>

<span class="xp">(a)</span> T_sb has R = Rot(z, 90°) and p = (1, 2, 0). Find the position in {s} of the point (1, 0, 0) given in {b}. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Write the rotation matrix for 30° about z and apply it to (2, 0, 0). <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Frame {B} is rotated 30° relative to {A} and its origin is at (-4, -4) in {A}. A point is at (2, 0) in {B}. Its x-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> This question is about forward kinematics. <span class="xch">ch 40</span>

<span class="xp">(a)</span> Planar 2R arm: L1 = 0.38 m, L2 = 0.26 m, θ1 = 62°, θ2 = -84° (θ2 relative to link 1). End-effector y? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 3R arm: L = (0.75, 0.33, 0.2) m, θ = (39°, 47°, -57°). End-effector x? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 3R arm: L = (0.58, 0.36, 0.14) m, θ = (12°, -73°, -84°). End-effector x? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">15</span> This question is about velocity kinematics and statics. <span class="xch">ch 41</span>

<span class="xp">(a)</span> 2R arm: L1 = 0.57 m, L2 = 0.47 m, θ2 = 115°. det J? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 2R arm (L1 = 0.69 m, L2 = 0.74 m, θ1 = 63°, θ2 = 89°) pushes on the environment with F = (15, 7) N. Torque at joint 2? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 2R arm: L1 = 0.57 m, L2 = 0.72 m, θ1 = 23°, θ2 = -3°, θ̇1 = 0.15 rad/s, θ̇2 = -0.14 rad/s. End-effector velocity ẋ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">16</span> This question is about motion planning. <span class="xch">ch 46</span>

<span class="xp">(a)</span> A grid has 100 cells per dimension. How many cells for a 6-dof arm? <span class="xm">[1]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An ultrasonic echo returns after 23.48 ms. Air at 25 °C (v ≈ 331.3 + 0.606T m/s). Distance to the object? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A planar 2R arm (L1 = 0.93 m, L2 = 0.45 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">17</span> This question is about grasping and manipulation. <span class="xch">ch 48</span>

<span class="xp">(a)</span> A two-finger grasp needs a friction cone half-angle of at least 35° to force-close. Minimum μ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A contact has friction coefficient μ = 0.75. Friction cone half-angle? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A contact has friction coefficient μ = 0.93. Friction cone half-angle? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> This question is about wheeled mobile robots. <span class="xch">ch 49</span>

<span class="xp">(a)</span> A diff-drive has r = 0.05 m, wheel separation 0.4 m (d = 0.2), u_R = 12 rad/s, u_L = 8 rad/s. Find v and ω. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> For the robot above, find the turning radius. <span class="xm">[1]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Energy in a 7.4 V 1 Ah LiPo? <span class="xm">[2]</span>
> [!answerlines|3]
>
