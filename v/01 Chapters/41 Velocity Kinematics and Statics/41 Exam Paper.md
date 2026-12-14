---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 41
page: "paper"
paper: "ER41"
marks: 74
type: "paper"
markscheme: "41 Mark Scheme"
chapters: [41]
tags: ["oc/paper", "oc/ch41"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 41"]]})
```

> [!tabs]
> [[41 Source Notes|Source]] [[41 Simple Notes|Simple]] [[41 Trainers|Trainers]] [[41 Flashcards|Flashcards]] [[41 Practice Questions|Questions]] **Paper** [[41 Definitions|Defs]] [[41 Equations|Eqns]] [[40 Exam Paper|◀ 40]] [[42 Exam Paper|42 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/41 Velocity Kinematics and Statics/41 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER41 · EngRev practice paper
> **Chapter 41: Velocity Kinematics and Statics**
> Time allowed: **1 h 40 min** · Total: **74 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[41 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/41 Velocity Kinematics and Statics/41 Exam Paper.md", "code": "ER41", "mins": 100, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 6], [12, 6], [13, 6], [14, 6], [15, 6], [16, 6], [17, 6], [18, 6], [19, 6], [20, 6], [21, 4]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/41 Velocity Kinematics and Statics/41 Exam Paper.md", "ms": "01 Chapters/41 Velocity Kinematics and Statics/41 Mark Scheme.md", "code": "ER41", "marks": 74})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> A redundant robot has…

> [!mcq|c2]
> - **A** More joints than task DoF needed
> - **B** Fewer joints than needed
> - **C** No joints
> - **D** Only prismatic joints

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> How many IK solutions does a planar 2R arm usually have for a reachable interior point?

> [!mcq|c2]
> - **A** 2 (elbow up and elbow down)
> - **B** 1
> - **C** Infinite
> - **D** 4

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> At a singularity the Jacobian…

> [!mcq|c2]
> - **A** Loses rank (det = 0 for square J)
> - **B** Becomes the identity
> - **C** Doubles in size
> - **D** Is undefined at all angles

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> A 'wrist singularity' in a 6-axis arm happens when…

> [!mcq|c2]
> - **A** Two wrist axes line up
> - **B** The base rotates
> - **C** The gripper opens
> - **D** Power is lost

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> A planar 2R arm is singular when θ2 equals…

> [!mcq|c2]
> - **A** 0° or 180°
> - **B** 90°
> - **C** 45°
> - **D** Any angle

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> Near a singularity, small end-effector motions need…

> [!mcq|c2]
> - **A** Very large joint velocities
> - **B** Zero joint velocity
> - **C** Smaller links
> - **D** Lower gearing

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> For a 2R arm, manipulability is maximised when θ2 =

> [!mcq|c2]
> - **A** ±90°
> - **B** 0°
> - **C** 180°
> - **D** 45°

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> A manipulability ellipsoid that is nearly a circle means…

> [!mcq|c2]
> - **A** The arm moves equally easily in all directions
> - **B** The arm is at a singularity
> - **C** The arm is unpowered
> - **D** Joint limits are hit

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> The force ellipsoid is long in directions where the velocity ellipsoid is…

> [!mcq|c2]
> - **A** Short
> - **B** Also long
> - **C** Circular
> - **D** Undefined

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> A flat (degenerate) manipulability ellipsoid means…

> [!mcq|c2]
> - **A** The arm is near a singularity
> - **B** Perfect isotropy
> - **C** Maximum payload in all directions
> - **D** The Jacobian is the identity

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">11</span> Answer all parts.

<span class="xp">(a)</span> 2R arm: L1 = 0.6 m, L2 = 0.61 m, θ1 = 63°, θ2 = 114°, θ̇1 = -0.61 rad/s, θ̇2 = 0.79 rad/s. End-effector velocity ẏ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 2R arm: L1 = 0.57 m, L2 = 0.72 m, θ1 = 23°, θ2 = -3°, θ̇1 = 0.15 rad/s, θ̇2 = -0.14 rad/s. End-effector velocity ẋ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 2R arm: L1 = 0.71 m, L2 = 0.32 m, θ1 = 71°, θ2 = -97°, θ̇1 = 0.89 rad/s, θ̇2 = -0.22 rad/s. End-effector velocity ẋ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> Answer all parts.

<span class="xp">(a)</span> 2R arm: L1 = 0.92 m, L2 = 0.44 m, θ1 = 85°, θ2 = 16°, θ̇1 = -0.2 rad/s, θ̇2 = 0.14 rad/s. End-effector velocity ẋ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 2R arm: L1 = 0.64 m, L2 = 0.76 m, θ1 = 70°, θ2 = -52°, θ̇1 = 0.74 rad/s, θ̇2 = -0.15 rad/s. End-effector velocity ẋ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 2R arm: L1 = 0.33 m, L2 = 0.58 m, θ1 = 71°, θ2 = 12°, θ̇1 = 0.26 rad/s, θ̇2 = 0.58 rad/s. End-effector velocity ẏ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> Answer all parts.

<span class="xp">(a)</span> 2R arm: L1 = 0.68 m, L2 = 0.36 m, θ1 = 71°, θ2 = 103°, θ̇1 = 0.91 rad/s, θ̇2 = -0.93 rad/s. End-effector velocity ẏ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 2R arm: L1 = 0.57 m, L2 = 0.47 m, θ2 = 115°. det J? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 2R arm: L1 = 0.86 m, L2 = 0.43 m, θ1 = 1°, θ2 = 64°, θ̇1 = -0.31 rad/s, θ̇2 = -0.15 rad/s. End-effector velocity ẋ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> Answer all parts.

<span class="xp">(a)</span> 2R arm: L1 = 0.69 m, L2 = 0.42 m, θ1 = 43°, θ2 = -12°, θ̇1 = -0.36 rad/s, θ̇2 = -0.94 rad/s. End-effector velocity ẋ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 2R arm: L1 = 0.94 m, L2 = 0.5 m, θ1 = 69°, θ2 = -58°, θ̇1 = -0.47 rad/s, θ̇2 = 0.6 rad/s. End-effector velocity ẏ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 2R arm: L1 = 0.88 m, L2 = 0.64 m, θ1 = 57°, θ2 = -112°, θ̇1 = -0.59 rad/s, θ̇2 = 0.42 rad/s. End-effector velocity ẋ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">15</span> Answer all parts.

<span class="xp">(a)</span> 2R arm (L1 = 0.48 m, L2 = 0.65 m, θ1 = 85°, θ2 = 90°) pushes on the environment with F = (13, -17) N. Torque at joint 1? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 2R arm (L1 = 0.97 m, L2 = 0.4 m, θ1 = 89°, θ2 = 103°) pushes on the environment with F = (3, 18) N. Torque at joint 2? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 2R arm (L1 = 0.83 m, L2 = 0.51 m, θ1 = 21°, θ2 = -54°) pushes on the environment with F = (2, -16) N. Torque at joint 1? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">16</span> Answer all parts.

<span class="xp">(a)</span> 2R arm (L1 = 0.9 m, L2 = 0.38 m, θ1 = 42°, θ2 = 87°) pushes on the environment with F = (-4, -1) N. Torque at joint 2? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 2R arm (L1 = 0.44 m, L2 = 0.29 m, θ1 = 44°, θ2 = -65°) pushes on the environment with F = (16, 20) N. Torque at joint 1? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 2R arm (L1 = 0.87 m, L2 = 0.67 m, θ1 = 52°, θ2 = -75°) pushes on the environment with F = (6, -11) N. Torque at joint 2? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">17</span> Answer all parts.

<span class="xp">(a)</span> 2R arm (L1 = 0.69 m, L2 = 0.74 m, θ1 = 63°, θ2 = 89°) pushes on the environment with F = (15, 7) N. Torque at joint 2? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 2R arm (L1 = 0.8 m, L2 = 0.25 m, θ1 = 60°, θ2 = 87°) pushes on the environment with F = (-6, 5) N. Torque at joint 1? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 2R arm (L1 = 0.76 m, L2 = 0.21 m, θ1 = 35°, θ2 = 87°) pushes on the environment with F = (-2, 3) N. Torque at joint 2? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> Answer all parts.

<span class="xp">(a)</span> 2R arm (L1 = 0.4 m, L2 = 0.38 m, θ1 = 66°, θ2 = -79°) pushes on the environment with F = (-18, 13) N. Torque at joint 2? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 2R arm (L1 = 0.85 m, L2 = 0.72 m, θ1 = 58°, θ2 = -9°) pushes on the environment with F = (4, 9) N. Torque at joint 1? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 2R arm (L1 = 0.65 m, L2 = 0.45 m, θ1 = 27°, θ2 = -96°) pushes on the environment with F = (4, -18) N. Torque at joint 1? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">19</span> Answer all parts.

<span class="xp">(a)</span> For a planar 2R arm (positional Jacobian, square), manipulability w = √det(JJᵀ) = |det J| = L1L2|sin θ2|. L1 = 0.93 m, L2 = 0.38 m, θ2 = -113°. w? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> For a planar 2R arm (positional Jacobian, square), manipulability w = √det(JJᵀ) = |det J| = L1L2|sin θ2|. L1 = 0.84 m, L2 = 0.61 m, θ2 = 38°. w? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> For a planar 2R arm (positional Jacobian, square), manipulability w = √det(JJᵀ) = |det J| = L1L2|sin θ2|. L1 = 0.54 m, L2 = 0.36 m, θ2 = 110°. w? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">20</span> Answer all parts.

<span class="xp">(a)</span> For a planar 2R arm (positional Jacobian, square), manipulability w = √det(JJᵀ) = |det J| = L1L2|sin θ2|. L1 = 0.38 m, L2 = 0.5 m, θ2 = -103°. w? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> For a planar 2R arm (positional Jacobian, square), manipulability w = √det(JJᵀ) = |det J| = L1L2|sin θ2|. L1 = 0.53 m, L2 = 0.27 m, θ2 = -134°. w? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> For a planar 2R arm (positional Jacobian, square), manipulability w = √det(JJᵀ) = |det J| = L1L2|sin θ2|. L1 = 0.51 m, L2 = 0.21 m, θ2 = -56°. w? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">21</span> Answer all parts.

<span class="xp">(a)</span> For a planar 2R arm (positional Jacobian, square), manipulability w = √det(JJᵀ) = |det J| = L1L2|sin θ2|. L1 = 0.46 m, L2 = 0.68 m, θ2 = -91°. w? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> For a planar 2R arm (positional Jacobian, square), manipulability w = √det(JJᵀ) = |det J| = L1L2|sin θ2|. L1 = 0.3 m, L2 = 0.7 m, θ2 = -134°. w? <span class="xm">[2]</span>
> [!answerlines|3]
>
