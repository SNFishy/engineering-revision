---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
page: "paper"
paper: "PP32"
marks: 52
type: "paper"
markscheme: "PP32 Mark Scheme"
chapters: [38, 40, 41, 42, 44, 45, 48, 49]
tags: ["oc/paper"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["Past Papers", "Past Papers"], [null, "PP32"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/Past Papers/PP32 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] PP32 · EngRev practice paper
> **Robotics · Past Paper 8**
> Time allowed: **1 h 10 min** · Total: **52 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - Show your working in calculations and give units.
> - You may use a calculator and the [[Engineering Data Sheet]].
>
> When you finish, mark it with [[PP32 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "06 Exam Prep/Past Papers/PP32 Past Paper.md", "code": "PP32", "mins": 70, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 6], [12, 6], [13, 6], [14, 6], [15, 6], [16, 6], [17, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "06 Exam Prep/Past Papers/PP32 Past Paper.md", "ms": "06 Exam Prep/Past Papers/PP32 Mark Scheme.md", "code": "PP32", "marks": 52})
```

## Section A

You should spend a maximum of 15 minutes on this section.

<span class="xq">1</span> Form closure:

> [!mcq|c2]
> - **A** needs friction
> - **B** does not rely on friction
> - **C** needs two fingers only
> - **D** is weaker than force closure

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> A contact where the bodies separate is:

> [!mcq|c2]
> - **A** rolling
> - **B** sliding
> - **C** breaking
> - **D** sticking

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> For a redundant robot the pseudoinverse solution minimises:

> [!mcq|c2]
> - **A** end-effector error only
> - **B** joint velocity norm
> - **C** torque
> - **D** time

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> A pendulum (θ from vertical) has gravity torque:

> [!mcq|c2]
> - **A** mgL cos θ
> - **B** mgL sin θ
> - **C** mgL
> - **D** zero always

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> The Jacobian maps:

> [!mcq|c2]
> - **A** joint torques to forces
> - **B** joint velocities to end-effector velocity
> - **C** poses to angles
> - **D** accelerations to forces

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> A spatial 6R open-chain arm has:

> [!mcq|c2]
> - **A** 3 dof
> - **B** 6 dof
> - **C** 12 dof
> - **D** 36 dof

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> Holonomic constraints:

> [!mcq|c2]
> - **A** restrict velocities only
> - **B** reduce the dimension of C-space
> - **C** do not affect motion
> - **D** apply only to wheels

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> Near a singularity, to maintain end-effector speed the joints must:

> [!mcq|c2]
> - **A** slow down
> - **B** move very fast
> - **C** stop
> - **D** reverse

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> Wheels spin equal and opposite. The robot:

> [!mcq|c2]
> - **A** drives straight
> - **B** spins on the spot
> - **C** stops
> - **D** moves sideways

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> A reachable interior point of a 2R arm has how many IK solutions?

> [!mcq|c2]
> - **A** 1
> - **B** 2
> - **C** 4
> - **D** infinite

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">11</span> This question is about configuration space. <span class="xch">ch 38</span>

<span class="xp">(a)</span> A planar 2R arm has L1 = 0.75 m and L2 = 0.7 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A planar 3RRR parallel robot: planar (m = 3), N = 8 links including ground, J = 9 joints with Σf~i~ = 9. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A planar five-bar linkage: planar (m = 3), N = 5 links including ground, J = 5 joints with Σf~i~ = 5. Degrees of freedom? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> This question is about forward kinematics. <span class="xch">ch 40</span>

<span class="xp">(a)</span> Planar 3R arm: L = (0.51, 0.48, 0.14) m, θ = (57°, -32°, 42°). End-effector orientation φ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Frame {B} is rotated 0° relative to {A} and its origin is at (2, -2) in {A}. A point is at (0, 2) in {B}. Its x-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Frame {B} is rotated 30° relative to {A} and its origin is at (-5, -3) in {A}. A point is at (2, 0) in {B}. Its x-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> This question is about velocity kinematics and statics. <span class="xch">ch 41</span>

<span class="xp">(a)</span> For a planar 2R arm (positional Jacobian, square), manipulability w = √det(JJᵀ) = |det J| = L1L2|sin θ2|. L1 = 0.51 m, L2 = 0.21 m, θ2 = -56°. w? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 2R arm (L1 = 0.8 m, L2 = 0.25 m, θ1 = 60°, θ2 = 87°) pushes on the environment with F = (-6, 5) N. Torque at joint 1? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 2R arm (L1 = 0.97 m, L2 = 0.4 m, θ1 = 89°, θ2 = 103°) pushes on the environment with F = (3, 18) N. Torque at joint 2? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> This question is about inverse kinematics. <span class="xch">ch 42</span>

<span class="xp">(a)</span> Planar 2R arm (L1 = 0.48 m, L2 = 0.45 m) reaches (0.791, 0.421) m with θ2 = 31°. Shoulder angle θ1? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 2R arm (L1 = 0.58 m, L2 = 0.79 m) must reach (-0.018, 1.327) m. Elbow angle θ2 (elbow-down, positive)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A planar 2R arm has L1 = 0.65 m and L2 = 0.14 m (full joint range). Outer workspace radius? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">15</span> This question is about dynamics of open chains. <span class="xch">ch 44</span>

<span class="xp">(a)</span> A single link of length 0.74 m and mass 3.2 kg (uniform) holds a 2.4 kg payload at its tip, at 0° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A lead screw has 1 mm pitch and 1 start. Lead? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A single link of length 0.43 m and mass 3.9 kg (uniform) holds a 0.6 kg payload at its tip, at 45° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">16</span> This question is about trajectory generation. <span class="xch">ch 45</span>

<span class="xp">(a)</span> Move 2.2 m with max speed 0.6 m/s and acceleration 1.9 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Move 8.8 m with max speed 1.4 m/s and acceleration 2.4 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A straight-line move of 0.94 m uses cubic time scaling over 3.6 s. Peak Cartesian speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">17</span> This question is about wheeled mobile robots. <span class="xch">ch 49</span>

<span class="xp">(a)</span> Robot at (0, 0) facing 45°. Track width 0.2 m. Left wheel moves 0.325 m, right wheel 0.273 m. New y? (use the midpoint heading) <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Diff-drive robot: left wheel 0.94 m/s, right wheel 0.18 m/s, track width 0.3 m. Forward speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 7.6 kg robot with 2 driven 100 mm wheels must accelerate at 0.5 m/s². Torque per wheel (ignore friction)? <span class="xm">[2]</span>
> [!answerlines|3]
>
