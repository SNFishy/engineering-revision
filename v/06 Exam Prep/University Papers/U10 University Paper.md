---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
page: "paper"
paper: "U10"
marks: 100
type: "unipaper"
markscheme: "U10 Model Answers"
chapters: [37, 38, 39, 40, 41, 42, 43]
tags: ["oc/unipaper"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U10"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U10 Model Answers.md", "Model answers", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] U10 · University-style examination in Robotics
> **Part 1: Chapters 37–43** · source: *Lynch & Park, Modern Robotics*
> Duration: **3 h** · Sections A and B: **100 marks** · Section C: extension (not in the total)
>
> **Instructions to candidates**
> - Answer **all** questions in Sections A and B.
> - **Section A** (16 marks): choose one answer for each question.
> - **Section B** (84 marks): structured questions. Show all working and state units.
> - **Section C**: longer university-level problems on the same material, for stretch.
> - The number of marks for each part is shown in brackets [ ]. Calculators and the [[Formula and Data Sheet]] are permitted.
>
> Type your answers into the boxes: the paper marks itself against the [[U10 Model Answers|model answers]]. You can change any mark, or switch to self-marking.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "06 Exam Prep/University Papers/U10 University Paper.md", "code": "U10", "mins": 180, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 8], [18, 9], [19, 9], [20, 9], [21, 8], [22, 8], [23, 9], [24, 8], [25, 8], [26, 8]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "06 Exam Prep/University Papers/U10 University Paper.md", "ms": "06 Exam Prep/University Papers/U10 Model Answers.md", "code": "U10", "marks": 100})
```

## Section A

You should spend a maximum of 20 minutes on this section. Each of the 16 questions is worth 1 mark.

<span class="xq">1</span> In the space PoE formula, M appears: <span class="xch">Ch 40</span>

> [!mcq|c2]
> - **A** first
> - **B** last (right-most)
> - **C** in the middle
> - **D** not at all

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> A pure rotation is a screw motion with pitch: <span class="xch">Ch 39</span>

> [!mcq|c2]
> - **A** zero
> - **B** one
> - **C** infinite
> - **D** negative

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> A universal joint has how many DOF? <span class="xch">Ch 37</span>

> [!mcq|c2]
> - **A** 1
> - **B** 2
> - **C** 3
> - **D** 4

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> An advantage of parallel robots is: <span class="xch">Ch 43</span>

> [!mcq|c2]
> - **A** huge workspace
> - **B** high stiffness
> - **C** simple FK
> - **D** no singularities

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> A reachable interior point of a 2R arm has how many IK solutions? <span class="xch">Ch 42</span>

> [!mcq|c2]
> - **A** 1
> - **B** 2
> - **C** 4
> - **D** infinite

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> At a singularity, the Jacobian: <span class="xch">Ch 41</span>

> [!mcq|c2]
> - **A** becomes identity
> - **B** loses rank
> - **C** becomes symmetric
> - **D** has larger determinant

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> The C-space of a 2R planar arm is topologically a: <span class="xch">Ch 38</span>

> [!mcq|c2]
> - **A** plane
> - **B** sphere
> - **C** torus
> - **D** cylinder

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> How many D–H parameters describe each link? <span class="xch">Ch 40</span>

> [!mcq|c2]
> - **A** 2
> - **B** 3
> - **C** 4
> - **D** 6

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> The inverse of T = [ [R, p], [0, 1]] has translation part: <span class="xch">Ch 39</span>

> [!mcq|c2]
> - **A** −p
> - **B** Rᵀp
> - **C** −Rᵀp
> - **D** p

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> A revolute joint allows: <span class="xch">Ch 37</span>

> [!mcq|c2]
> - **A** one translation
> - **B** one rotation
> - **C** two rotations
> - **D** three rotations

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">11</span> A Stewart platform has how many legs? <span class="xch">Ch 43</span>

> [!mcq|c2]
> - **A** 3
> - **B** 4
> - **C** 6
> - **D** 8

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">12</span> For a 2R arm with L₁ = L₂ = 1, the point (2, 0) gives θ₂ = <span class="xch">Ch 42</span>

> [!mcq|c2]
> - **A** 0
> - **B** 90°
> - **C** 180°
> - **D** unreachable

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">13</span> A planar 2R arm is singular when: <span class="xch">Ch 41</span>

> [!mcq|c2]
> - **A** θ₁ = 0
> - **B** θ₂ = 0 or π
> - **C** θ₁ = θ₂
> - **D** never

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">14</span> Holonomic constraints: <span class="xch">Ch 38</span>

> [!mcq|c2]
> - **A** restrict velocities only
> - **B** reduce the dimension of C-space
> - **C** do not affect motion
> - **D** apply only to wheels

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">15</span> For a revolute joint, v in the screw axis equals: <span class="xch">Ch 40</span>

> [!mcq|c2]
> - **A** ω × q
> - **B** −ω × q
> - **C** q
> - **D** 0

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">16</span> Rotating 90° about z, the point (1, 0, 0) moves to: <span class="xch">Ch 39</span>

> [!mcq|c2]
> - **A** (0, 1, 0)
> - **B** (0, −1, 0)
> - **C** (−1, 0, 0)
> - **D** (0, 0, 1)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B
Answer **all** questions. Show your working: method marks are given even if the final answer is wrong (ecf).

<span class="xq">17</span> **Rigid-Body Motions** (Chapter 39)

<span class="xp">(a)</span> Write the rotation matrix for 30° about z and apply it to (2, 0, 0). <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> T_sb has R = Rot(z, 90°) and p = (1, 2, 0). Find the position in {s} of the point (1, 0, 0) given in {b}. <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> Rotate by -34° then by 4° about the same axis. Net rotation, in (−180°, 180°]? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> Frame {B} is rotated 45° relative to {A} and its origin is at (5, -1) in {A}. A point is at (-1, -1) in {B}. Its y-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">18</span> **Configuration Space** (Chapter 38)

<span class="xp">(a)</span> Find the dof of a planar mechanism with 6 links (including ground) and 7 revolute joints. <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> Find the dof of a Stewart platform: 14 links (ground, platform, 12 leg parts), 18 joints: 6 U, 6 P, 6 S. <span class="xm">[3]</span>
> [!answerlines|5]
>

<span class="xp">(c)</span> A planar four-bar linkage: planar (m = 3), N = 4 links including ground, J = 4 joints with Σf~i~ = 4. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A planar 2R arm (L1 = 0.62 m, L2 = 0.14 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">19</span> **Forward Kinematics** (Chapter 40)

<span class="xp">(a)</span> A 2R arm has L₁ = 0.5 m, L₂ = 0.3 m, θ₁ = 30°, θ₂ = 45°. Find the tip position. <span class="xm">[3]</span>
> [!answerlines|5]
>

<span class="xp">(b)</span> A planar RRR arm has joint axes along z at (0,0), (L₁,0), (L₁+L₂,0) at home. Write S₂. <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> Planar 2R arm: L1 = 0.37 m, L2 = 0.13 m, θ1 = 73°, θ2 = 88° (θ2 relative to link 1). End-effector x? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> Planar 2R arm: L1 = 0.27 m, L2 = 0.73 m, θ1 = 71°, θ2 = -64° (θ2 relative to link 1). End-effector x? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">20</span> **Inverse Kinematics** (Chapter 42)

<span class="xp">(a)</span> A 2R arm (L₁ = L₂ = 1 m) must reach (1, 1). Find θ₂ and θ₁ (elbow-down, θ₂ > 0). <span class="xm">[3]</span>
> [!answerlines|5]
>

<span class="xp">(b)</span> Planar 2R arm (L1 = 0.79 m, L2 = 0.59 m) must reach (1.015, 0.69) m. Elbow angle θ2 (elbow-down, positive)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A planar 2R arm has L1 = 0.95 m and L2 = 0.48 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A planar 2R arm has L1 = 0.67 m and L2 = 0.19 m (full joint range). Outer workspace radius? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">21</span> **Preview** (Chapter 37)

<span class="xp">(a)</span> A design has 3270 mm of cut path. The cutter moves at 5 mm/s while cutting. Cut time? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A part uses 44 g of filament costing £25/kg. Material cost (£)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A part uses 161 g of filament costing £20/kg. Material cost (£)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> For an FDM print, design a sliding-fit hole for a 4 mm pin with 0.3 mm diametral clearance. Hole diameter? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">22</span> **Kinematics of Closed Chains** (Chapter 43)

<span class="xp">(a)</span> A Stewart platform leg has base point a = (1, 0, 0) and platform point b = (0.5, 0, 0) in the platform frame. With R = I and p = (0, 0, 1), find the leg length. <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A Stephenson six-bar linkage: planar (m = 3), N = 6 links including ground, J = 7 joints with Σf~i~ = 7. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A planar 3RRR parallel robot: planar (m = 3), N = 8 links including ground, J = 9 joints with Σf~i~ = 9. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A planar five-bar linkage: planar (m = 3), N = 5 links including ground, J = 5 joints with Σf~i~ = 5. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">23</span> **Velocity Kinematics and Statics** (Chapter 41)

<span class="xp">(a)</span> For the same arm and pose, find the joint torques to push with F = (0, 10) N at the tip. <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A 2R arm (L₁ = L₂ = 1 m) at θ₁ = 0, θ₂ = 90°. Find J and the tip velocity for θ̇ = (1, 1) rad/s. <span class="xm">[3]</span>
> [!answerlines|5]
>

<span class="xp">(c)</span> 2R arm: L1 = 0.88 m, L2 = 0.64 m, θ1 = 57°, θ2 = -112°, θ̇1 = -0.59 rad/s, θ̇2 = 0.42 rad/s. End-effector velocity ẋ? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> 2R arm: L1 = 0.57 m, L2 = 0.72 m, θ1 = 23°, θ2 = -3°, θ̇1 = 0.15 rad/s, θ̇2 = -0.14 rad/s. End-effector velocity ẋ? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">24</span> **Rigid-Body Motions** (Chapter 39)

<span class="xp">(a)</span> Rotate the point (-5, 4) by -30° about the origin (anticlockwise positive). New x? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> Rotate the point (-4, 1) by 90° about the origin (anticlockwise positive). New y? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> Rotate by -32° then by 116° about the same axis. Net rotation, in (−180°, 180°]? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> Rotate the point (-4, 0) by 180° about the origin (anticlockwise positive). New y? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">25</span> **Configuration Space** (Chapter 38)

<span class="xp">(a)</span> A planar 2R arm has L1 = 0.8 m and L2 = 0.58 m (full joint range). Outer workspace radius? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A planar 2R arm has L1 = 0.75 m and L2 = 0.7 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A spatial 6R serial arm: spatial (m = 6), N = 7 links including ground, J = 6 joints with Σf~i~ = 6. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A planar 2R arm has L1 = 0.44 m and L2 = 0.35 m (full joint range). Outer workspace radius? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">26</span> **Forward Kinematics** (Chapter 40)

<span class="xp">(a)</span> Planar 3R arm: L = (0.44, 0.29, 0.11) m, θ = (26°, -48°, -52°). End-effector x? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> Planar 3R arm: L = (0.7, 0.31, 0.18) m, θ = (86°, -75°, -64°). End-effector y? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> Planar 3R arm: L = (0.75, 0.33, 0.2) m, θ = (39°, 47°, -57°). End-effector x? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> Planar 3R arm: L = (0.54, 0.49, 0.09) m, θ = (25°, 0°, 19°). End-effector orientation φ? <span class="xm">[2]</span>
> [!answerlines|4]
>

## Section C · University extension
Not part of the marks or the timer. Answer in full sentences and full working, then compare with the model answers.

<span class="xq">C1</span> *(Chapter 38: Nonholonomic)* Why can a car parallel park even though it cannot move sideways?
> [!answerlines|6]
>

<span class="xq">C2</span> *(Chapter 42: Redundancy)* A 3R planar arm positions its tip in 2D. Explain why there are infinitely many IK solutions and how one is chosen.
> [!answerlines|6]
>

<span class="xq">C3</span> *(Chapter 38: Topology)* Describe the C-space of (a) a rotating door, (b) a 2R arm, (c) a point on a table, (d) a planar rigid body.
> [!answerlines|6]
>
