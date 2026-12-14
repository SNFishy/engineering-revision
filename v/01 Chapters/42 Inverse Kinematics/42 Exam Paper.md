---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 42
page: "paper"
paper: "ER42"
marks: 60
type: "paper"
markscheme: "42 Mark Scheme"
chapters: [42]
tags: ["oc/paper", "oc/ch42"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 42"]]})
```

> [!tabs]
> [[42 Source Notes|Source]] [[42 Simple Notes|Simple]] [[42 Trainers|Trainers]] [[42 Derivations|Derivs]] [[42 Flashcards|Flashcards]] [[42 Practice Questions|Questions]] **Paper** [[42 Definitions|Defs]] [[42 Equations|Eqns]] [[41 Exam Paper|◀ 41]] [[43 Exam Paper|43 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/42 Inverse Kinematics/42 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER42 · EngRev practice paper
> **Chapter 42: Inverse Kinematics**
> Time allowed: **1 h 20 min** · Total: **60 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[42 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/42 Inverse Kinematics/42 Exam Paper.md", "code": "ER42", "mins": 80, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 3], [17, 6], [18, 6], [19, 6], [20, 6], [21, 6], [22, 6], [23, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/42 Inverse Kinematics/42 Exam Paper.md", "ms": "01 Chapters/42 Inverse Kinematics/42 Mark Scheme.md", "code": "ER42", "marks": 60})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> Inverse kinematics computes:

> [!mcq|c2]
> - **A** pose from joint angles
> - **B** joint angles from pose
> - **C** torques from forces
> - **D** path from obstacles

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> A reachable interior point of a 2R arm has how many IK solutions?

> [!mcq|c2]
> - **A** 1
> - **B** 2
> - **C** 4
> - **D** infinite

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> For a 2R arm with L₁ = L₂ = 1, the point (2, 0) gives θ₂ =

> [!mcq|c2]
> - **A** 0
> - **B** 90°
> - **C** 180°
> - **D** unreachable

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> For L₁ = 1, L₂ = 0.5, the point (2, 0) is:

> [!mcq|c2]
> - **A** reachable with two solutions
> - **B** reachable with one solution
> - **C** unreachable
> - **D** singular

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> Why is atan2 used?

> [!mcq|c2]
> - **A** faster
> - **B** gives correct quadrant
> - **C** avoids radians
> - **D** returns degrees

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> A PUMA-type arm has up to how many IK solutions?

> [!mcq|c2]
> - **A** 2
> - **B** 4
> - **C** 8
> - **D** 16

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> For a redundant robot the pseudoinverse solution minimises:

> [!mcq|c2]
> - **A** end-effector error only
> - **B** joint velocity norm
> - **C** torque
> - **D** time

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> Numerical IK converges to:

> [!mcq|c2]
> - **A** all solutions
> - **B** a solution near the initial guess
> - **C** the elbow-up solution always
> - **D** the global optimum always

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> Can a 2R arm with L1 = 0.33 m and L2 = 0.14 m reach the point (0.66, 0.28) m?

> [!mcq|c2]
> - **A** Yes
> - **B** No

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> Can a 2R arm with L1 = 0.6 m and L2 = 0.41 m reach the point (-1.21, 0.53) m?

> [!mcq|c2]
> - **A** Yes
> - **B** No

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">11</span> Can a 2R arm with L1 = 0.6 m and L2 = 0.21 m reach the point (0.63, 0.94) m?

> [!mcq|c2]
> - **A** Yes
> - **B** No

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">12</span> A 'wrist singularity' in a 6-axis arm happens when…

> [!mcq|c2]
> - **A** Two wrist axes line up
> - **B** The base rotates
> - **C** The gripper opens
> - **D** Power is lost

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">13</span> Near a singularity, small end-effector motions need…

> [!mcq|c2]
> - **A** Very large joint velocities
> - **B** Zero joint velocity
> - **C** Smaller links
> - **D** Lower gearing

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">14</span> A redundant robot has…

> [!mcq|c2]
> - **A** More joints than task DoF needed
> - **B** Fewer joints than needed
> - **C** No joints
> - **D** Only prismatic joints

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">15</span> At a singularity the Jacobian…

> [!mcq|c2]
> - **A** Loses rank (det = 0 for square J)
> - **B** Becomes the identity
> - **C** Doubles in size
> - **D** Is undefined at all angles

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">16</span> Answer all parts.

<span class="xp">(a)</span> A 2R arm (L₁ = L₂ = 1 m) must reach (1, 1). Find θ₂ and θ₁ (elbow-down, θ₂ > 0). <span class="xm">[3]</span>
> [!answerlines|3]
>

<span class="xq">17</span> Answer all parts.

<span class="xp">(a)</span> A planar 2R arm has L1 = 0.37 m and L2 = 0.26 m (full joint range). Outer workspace radius?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="217.48486760810044" y2="133.37347247999534" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="191.74243380405022" y="153.68673623999769" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="217.48486760810044" y1="133.37347247999534" x2="217.48486760810044" y2="71.46871057523344" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="225.48486760810044" y="94.4210915276144" fill="#e3e6ee" font-weight="700">L2</text><circle cx="217.48486760810044" cy="133.37347247999534" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="217.48486760810044" cy="71.46871057523344" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A planar 2R arm has L1 = 0.25 m and L2 = 0.18 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A planar 2R arm has L1 = 0.74 m and L2 = 0.72 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> Answer all parts.

<span class="xp">(a)</span> A planar 2R arm has L1 = 0.85 m and L2 = 0.45 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A planar 2R arm has L1 = 0.67 m and L2 = 0.19 m (full joint range). Outer workspace radius?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="239.52030992262476" y2="114.88354096104977" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="202.76015496131237" y="144.4417704805249" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="239.52030992262476" y1="114.88354096104977" x2="239.52030992262476" y2="81.74400607732885" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="247.52030992262476" y="90.31377351918931" fill="#e3e6ee" font-weight="700">L2</text><circle cx="239.52030992262476" cy="114.88354096104977" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="239.52030992262476" cy="81.74400607732885" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A planar 2R arm has L1 = 0.38 m and L2 = 0.29 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">19</span> Answer all parts.

<span class="xp">(a)</span> A planar 2R arm has L1 = 0.65 m and L2 = 0.14 m (full joint range). Outer workspace radius?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="244.54345975202577" y2="110.66861779185116" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="205.2717298760129" y="142.33430889592557" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="244.54345975202577" y1="110.66861779185116" x2="244.54345975202577" y2="84.0863393108385" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="252.54345975202577" y="89.37747855134484" fill="#e3e6ee" font-weight="700">L2</text><circle cx="244.54345975202577" cy="110.66861779185116" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="244.54345975202577" cy="84.0863393108385" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A planar 2R arm (L1 = 0.9 m, L2 = 0.8 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A planar 2R arm has L1 = 0.95 m and L2 = 0.48 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">20</span> Answer all parts.

<span class="xp">(a)</span> Planar 2R arm (L1 = 0.49 m, L2 = 0.67 m) must reach (-0.17, 0.812) m. Elbow angle θ2 (elbow-down, positive)?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="192.39749962704835" y2="142.91280631673408" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="179.19874981352416" y="158.45640315836704" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="192.39749962704835" y1="142.91280631673408" x2="128.01296948870515" y2="84.94071498995368" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="168.20523455787674" y="105.92676065334388" fill="#e3e6ee" font-weight="700">L2</text><circle cx="192.39749962704835" cy="142.91280631673408" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="128.01296948870515" cy="84.94071498995368" r="5" fill="#fb464c"/><circle cx="128.01296948870515" cy="84.94071498995368" r="7" fill="none" stroke="#fb464c" stroke-width="2"/><line x1="118.01296948870515" y1="84.94071498995368" x2="138.01296948870515" y2="84.94071498995368" stroke="#fb464c"/><line x1="128.01296948870515" y1="74.94071498995368" x2="128.01296948870515" y2="94.94071498995368" stroke="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 2R arm (L1 = 0.77 m, L2 = 0.4 m) must reach (-0.188, 0.754) m. Elbow angle θ2 (elbow-down, positive)?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="177.21035435629352" y2="95.10621719583263" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="171.60517717814676" y="134.55310859791632" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="177.21035435629352" y1="95.10621719583263" x2="125.9595427142886" y2="93.31649941621721" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="159.58494853529106" y="86.21135830602492" fill="#e3e6ee" font-weight="700">L2</text><circle cx="177.21035435629352" cy="95.10621719583263" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="125.9595427142886" cy="93.31649941621721" r="5" fill="#fb464c"/><circle cx="125.95954271428859" cy="93.3164994162172" r="7" fill="none" stroke="#fb464c" stroke-width="2"/><line x1="115.95954271428859" y1="93.3164994162172" x2="135.9595427142886" y2="93.3164994162172" stroke="#fb464c"/><line x1="125.95954271428859" y1="83.3164994162172" x2="125.95954271428859" y2="103.3164994162172" stroke="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 2R arm (L1 = 0.58 m, L2 = 0.79 m) must reach (-0.018, 1.327) m. Elbow angle θ2 (elbow-down, positive)?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="167.5039780701306" y2="128.95637405355203" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="166.7519890350653" y="151.47818702677603" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="167.5039780701306" y1="128.95637405355203" x2="148.04653285863571" y2="44.67691954475613" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="165.77525546438315" y="78.81664679915409" fill="#e3e6ee" font-weight="700">L2</text><circle cx="167.5039780701306" cy="128.95637405355203" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="148.04653285863571" cy="44.67691954475613" r="5" fill="#fb464c"/><circle cx="148.04653285863571" cy="44.67691954475612" r="7" fill="none" stroke="#fb464c" stroke-width="2"/><line x1="138.04653285863571" y1="44.67691954475612" x2="158.04653285863571" y2="44.67691954475612" stroke="#fb464c"/><line x1="148.04653285863571" y1="34.67691954475612" x2="148.04653285863571" y2="54.67691954475612" stroke="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">21</span> Answer all parts.

<span class="xp">(a)</span> Planar 2R arm (L1 = 0.97 m, L2 = 0.24 m) must reach (0.262, 0.93) m. Elbow angle θ2 (elbow-down, positive)?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="210.12396694214877" y2="85.86223450360676" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="188.06198347107437" y="129.93111725180339" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="210.12396694214877" y1="85.86223450360676" x2="182.53833159966584" y2="74.71691436891845" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="204.3311492709073" y="72.2895744362626" fill="#e3e6ee" font-weight="700">L2</text><circle cx="210.12396694214877" cy="85.86223450360676" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="182.53833159966584" cy="74.71691436891845" r="5" fill="#fb464c"/><circle cx="182.53833159966587" cy="74.71691436891847" r="7" fill="none" stroke="#fb464c" stroke-width="2"/><line x1="172.53833159966587" y1="74.71691436891847" x2="192.53833159966587" y2="74.71691436891847" stroke="#fb464c"/><line x1="182.53833159966587" y1="64.71691436891847" x2="182.53833159966587" y2="84.71691436891847" stroke="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 2R arm (L1 = 0.88 m, L2 = 0.57 m) must reach (1.182, 0.601) m. Elbow angle θ2 (elbow-down, positive)?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="240.1485414302671" y2="177.33044874018714" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="203.07427071513354" y="175.66522437009357" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="240.1485414302671" y1="177.33044874018714" x2="272.26346383977386" y2="127.87780490616387" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="264.20600263502047" y="144.6041268231755" fill="#e3e6ee" font-weight="700">L2</text><circle cx="240.1485414302671" cy="177.33044874018714" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="272.26346383977386" cy="127.87780490616387" r="5" fill="#fb464c"/><circle cx="272.26346383977386" cy="127.87780490616387" r="7" fill="none" stroke="#fb464c" stroke-width="2"/><line x1="262.26346383977386" y1="127.87780490616387" x2="282.26346383977386" y2="127.87780490616387" stroke="#fb464c"/><line x1="272.26346383977386" y1="117.87780490616387" x2="272.26346383977386" y2="137.87780490616387" stroke="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 2R arm (L1 = 0.52 m, L2 = 0.73 m) must reach (0.181, 0.929) m. Elbow angle θ2 (elbow-down, positive)?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="204.5762697254983" y2="159.74787969662856" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="185.28813486274913" y="166.87393984831428" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="204.5762697254983" y1="159.74787969662856" x2="171.7607321422644" y2="78.52657403657798" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="196.16850093388135" y="111.13722686660327" fill="#e3e6ee" font-weight="700">L2</text><circle cx="204.5762697254983" cy="159.74787969662856" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="171.7607321422644" cy="78.52657403657798" r="5" fill="#fb464c"/><circle cx="171.7607321422644" cy="78.52657403657798" r="7" fill="none" stroke="#fb464c" stroke-width="2"/><line x1="161.7607321422644" y1="78.52657403657798" x2="181.7607321422644" y2="78.52657403657798" stroke="#fb464c"/><line x1="171.7607321422644" y1="68.52657403657798" x2="171.7607321422644" y2="88.52657403657798" stroke="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">22</span> Answer all parts.

<span class="xp">(a)</span> Planar 2R arm (L1 = 0.72 m, L2 = 0.53 m) reaches (-0.205, 0.384) m with θ2 = 143°. Shoulder angle θ1?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="178.12908854509834" y2="108.30719506821904" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="172.06454427254917" y="141.1535975341095" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="178.12908854509834" y1="108.30719506821904" x2="125.40229893059768" y2="143.87186372895854" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="159.765693737848" y="118.0895293985888" fill="#e3e6ee" font-weight="700">L2</text><circle cx="178.12908854509834" cy="108.30719506821904" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="125.40229893059768" cy="143.87186372895854" r="5" fill="#fb464c"/><circle cx="125.40229893059768" cy="143.87186372895854" r="7" fill="none" stroke="#fb464c" stroke-width="2"/><line x1="115.40229893059768" y1="143.87186372895854" x2="135.40229893059768" y2="143.87186372895854" stroke="#fb464c"/><line x1="125.40229893059768" y1="133.87186372895854" x2="125.40229893059768" y2="153.87186372895854" stroke="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 2R arm (L1 = 0.48 m, L2 = 0.45 m) reaches (0.791, 0.421) m with θ2 = 31°. Shoulder angle θ1?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="225.43510178982467" y2="172.58443450241046" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="195.71755089491234" y="173.29221725120522" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="225.43510178982467" y1="172.58443450241046" x2="277.6452485885977" y2="122.16568180780581" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="259.5401751892112" y="139.37505815510815" fill="#e3e6ee" font-weight="700">L2</text><circle cx="225.43510178982467" cy="172.58443450241046" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="277.6452485885977" cy="122.16568180780581" r="5" fill="#fb464c"/><circle cx="277.6452485885977" cy="122.1656818078058" r="7" fill="none" stroke="#fb464c" stroke-width="2"/><line x1="267.6452485885977" y1="122.1656818078058" x2="287.6452485885977" y2="122.1656818078058" stroke="#fb464c"/><line x1="277.6452485885977" y1="112.1656818078058" x2="277.6452485885977" y2="132.1656818078058" stroke="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 2R arm (L1 = 0.32 m, L2 = 0.35 m) reaches (-0.217, 0.335) m with θ2 = 107°. Shoulder angle θ1?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="179.13934159349017" y2="124.55196721366441" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="172.56967079674507" y="149.2759836068322" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="179.13934159349017" y1="124.55196721366441" x2="101.36520284547613" y2="115.00250373788792" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="148.25227221948316" y="111.77723547577617" fill="#e3e6ee" font-weight="700">L2</text><circle cx="179.13934159349017" cy="124.55196721366441" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="101.36520284547613" cy="115.00250373788792" r="5" fill="#fb464c"/><circle cx="101.36520284547613" cy="115.00250373788792" r="7" fill="none" stroke="#fb464c" stroke-width="2"/><line x1="91.36520284547613" y1="115.00250373788792" x2="111.36520284547613" y2="115.00250373788792" stroke="#fb464c"/><line x1="101.36520284547613" y1="105.00250373788792" x2="101.36520284547613" y2="125.00250373788792" stroke="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">23</span> Answer all parts.

<span class="xp">(a)</span> Planar 2R arm (L1 = 0.79 m, L2 = 0.59 m) must reach (1.015, 0.69) m. Elbow angle θ2 (elbow-down, positive)?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="234.29189944822332" y2="173.61531452744887" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="200.14594972411166" y="173.80765726372442" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="234.29189944822332" y1="173.61531452744887" x2="260.3760972106931" y2="115.02924713515165" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="255.3339983294582" y="136.32228083130025" fill="#e3e6ee" font-weight="700">L2</text><circle cx="234.29189944822332" cy="173.61531452744887" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="260.3760972106931" cy="115.02924713515165" r="5" fill="#fb464c"/><circle cx="260.3760972106931" cy="115.02924713515164" r="7" fill="none" stroke="#fb464c" stroke-width="2"/><line x1="250.3760972106931" y1="115.02924713515164" x2="270.3760972106931" y2="115.02924713515164" stroke="#fb464c"/><line x1="260.3760972106931" y1="105.02924713515164" x2="260.3760972106931" y2="125.02924713515164" stroke="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 2R arm (L1 = 0.97 m, L2 = 0.72 m) must reach (-0.379, 1.024) m. Elbow angle θ2 (elbow-down, positive)?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="179.4461129312928" y2="109.09746963056233" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="172.72305646564638" y="141.54873481528116" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="179.4461129312928" y1="109.09746963056233" x2="116.32756808852659" y2="99.10047423154165" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="155.8868405099097" y="96.09897193105199" fill="#e3e6ee" font-weight="700">L2</text><circle cx="179.4461129312928" cy="109.09746963056233" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="116.32756808852659" cy="99.10047423154165" r="5" fill="#fb464c"/><circle cx="116.3275680885266" cy="99.10047423154167" r="7" fill="none" stroke="#fb464c" stroke-width="2"/><line x1="106.3275680885266" y1="99.10047423154167" x2="126.3275680885266" y2="99.10047423154167" stroke="#fb464c"/><line x1="116.3275680885266" y1="89.10047423154167" x2="116.3275680885266" y2="109.10047423154167" stroke="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 2R arm (L1 = 0.35 m, L2 = 0.66 m) reaches (0.727, 0.571) m with θ2 = 50°. Shoulder angle θ1?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="201.78239767308577" y2="185.4696272334138" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="183.89119883654288" y="179.7348136167069" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="201.78239767308577" y1="185.4696272334138" x2="258.00424638472293" y2="105.17650606053242" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="237.89332202890435" y="137.3230666469731" fill="#e3e6ee" font-weight="700">L2</text><circle cx="201.78239767308577" cy="185.4696272334138" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="258.00424638472293" cy="105.17650606053242" r="5" fill="#fb464c"/><circle cx="258.00424638472293" cy="105.17650606053245" r="7" fill="none" stroke="#fb464c" stroke-width="2"/><line x1="248.00424638472293" y1="105.17650606053245" x2="268.00424638472293" y2="105.17650606053245" stroke="#fb464c"/><line x1="258.00424638472293" y1="95.17650606053245" x2="258.00424638472293" y2="115.17650606053245" stroke="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>
