---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 40
page: "paper"
paper: "ER40"
marks: 85
type: "paper"
markscheme: "40 Mark Scheme"
chapters: [40]
tags: ["oc/paper", "oc/ch40"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 40"]]})
```

> [!tabs]
> [[40 Source Notes|Source]] [[40 Simple Notes|Simple]] [[40 Trainers|Trainers]] [[40 Derivations|Derivs]] [[40 Flashcards|Flashcards]] [[40 Practice Questions|Questions]] **Paper** [[40 Definitions|Defs]] [[40 Equations|Eqns]] [[39 Exam Paper|◀ 39]] [[41 Exam Paper|41 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/40 Forward Kinematics/40 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER40 · EngRev practice paper
> **Chapter 40: Forward Kinematics**
> Time allowed: **1 h 55 min** · Total: **85 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[40 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/40 Forward Kinematics/40 Exam Paper.md", "code": "ER40", "mins": 115, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 5], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6], [15, 6], [16, 6], [17, 6], [18, 6], [19, 6], [20, 6], [21, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/40 Forward Kinematics/40 Exam Paper.md", "ms": "01 Chapters/40 Forward Kinematics/40 Mark Scheme.md", "code": "ER40", "marks": 85})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> Forward kinematics maps:

> [!mcq|c2]
> - **A** end-effector pose to joint angles
> - **B** joint values to end-effector pose
> - **C** torques to motion
> - **D** velocities to forces

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> In the space PoE formula, M appears:

> [!mcq|c2]
> - **A** first
> - **B** last (right-most)
> - **C** in the middle
> - **D** not at all

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> For a revolute joint, v in the screw axis equals:

> [!mcq|c2]
> - **A** ω × q
> - **B** −ω × q
> - **C** q
> - **D** 0

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> For a prismatic joint the angular part ω is:

> [!mcq|c2]
> - **A** the axis
> - **B** zero
> - **C** one
> - **D** undefined

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> A 2R arm with L₁ = L₂ = 1 and θ₁ = θ₂ = 0 has its tip at:

> [!mcq|c2]
> - **A** (1, 0)
> - **B** (2, 0)
> - **C** (0, 2)
> - **D** (1, 1)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> A 2R arm, L₁ = L₂ = 1, θ₁ = 90°, θ₂ = −90°: tip at:

> [!mcq|c2]
> - **A** (1, 1)
> - **B** (0, 2)
> - **C** (1, 0)
> - **D** (2, 0)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> URDF files are written in:

> [!mcq|c2]
> - **A** JSON
> - **B** XML
> - **C** YAML
> - **D** CSV

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> How many D–H parameters describe each link?

> [!mcq|c2]
> - **A** 2
> - **B** 3
> - **C** 4
> - **D** 6

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">9</span> Answer all parts.

<span class="xp">(a)</span> A 2R arm has L₁ = 0.5 m, L₂ = 0.3 m, θ₁ = 30°, θ₂ = 45°. Find the tip position. <span class="xm">[3]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A planar RRR arm has joint axes along z at (0,0), (L₁,0), (L₁+L₂,0) at home. Write S₂. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">10</span> Answer all parts.

<span class="xp">(a)</span> Frame {B} is rotated 45° relative to {A} and its origin is at (4, -2) in {A}. A point is at (1, 0) in {B}. Its y-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Frame {B} is rotated 30° relative to {A} and its origin is at (-5, -3) in {A}. A point is at (2, 0) in {B}. Its x-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Frame {B} is rotated 90° relative to {A} and its origin is at (5, 3) in {A}. A point is at (2, 2) in {B}. Its x-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">11</span> Answer all parts.

<span class="xp">(a)</span> Frame {B} is rotated 60° relative to {A} and its origin is at (4, -1) in {A}. A point is at (0, -2) in {B}. Its y-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Frame {B} is rotated 0° relative to {A} and its origin is at (4, 3) in {A}. A point is at (1, 1) in {B}. Its y-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Frame {B} is rotated 30° relative to {A} and its origin is at (-1, 5) in {A}. A point is at (2, -1) in {B}. Its y-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> Answer all parts.

<span class="xp">(a)</span> Frame {B} is rotated 0° relative to {A} and its origin is at (4, -2) in {A}. A point is at (0, -3) in {B}. Its x-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Frame {B} is rotated 60° relative to {A} and its origin is at (-3, -4) in {A}. A point is at (0, -3) in {B}. Its y-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Frame {B} is rotated 45° relative to {A} and its origin is at (-5, 3) in {A}. A point is at (-3, -1) in {B}. Its y-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> Answer all parts.

<span class="xp">(a)</span> Frame {B} is rotated -90° relative to {A} and its origin is at (-3, -4) in {A}. A point is at (-1, 2) in {B}. Its y-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Frame {B} is rotated 0° relative to {A} and its origin is at (2, -2) in {A}. A point is at (0, 2) in {B}. Its x-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Frame {B} is rotated 0° relative to {A} and its origin is at (4, -5) in {A}. A point is at (-2, 3) in {B}. Its y-coordinate in {A}? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> Answer all parts.

<span class="xp">(a)</span> Planar 2R arm: L1 = 0.27 m, L2 = 0.47 m, θ1 = 99°, θ2 = -49° (θ2 relative to link 1). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="141.4383840079333" y2="135.94408406202285" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="153.71919200396667" y="154.97204203101143" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="141.4383840079333" y1="135.94408406202285" x2="202.6769333091509" y2="62.96282292703913" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="180.0576586585421" y="91.45345349453099" fill="#e3e6ee" font-weight="700">L2</text><circle cx="141.4383840079333" cy="135.94408406202285" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="202.6769333091509" cy="62.96282292703913" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 2R arm: L1 = 0.5 m, L2 = 0.7 m, θ1 = 52°, θ2 = 42° (θ2 relative to link 1). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="188.47884220785363" y2="140.74932789957987" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="177.23942110392682" y="157.37466394978992" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="188.47884220785363" y1="140.74932789957987" x2="182.37515075524266" y2="53.46247350184525" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="193.42699648154814" y="89.10590070071257" fill="#e3e6ee" font-weight="700">L2</text><circle cx="188.47884220785363" cy="140.74932789957987" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="182.37515075524266" cy="53.46247350184525" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 2R arm: L1 = 0.37 m, L2 = 0.13 m, θ1 = 73°, θ2 = 88° (θ2 relative to link 1). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="182.45325922422379" y2="83.85017208810306" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="174.22662961211188" y="128.92508604405154" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="182.45325922422379" y1="83.85017208810306" x2="145.57803477585043" y2="71.15301406427395" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="172.01564700003712" y="69.5015930761885" fill="#e3e6ee" font-weight="700">L2</text><circle cx="182.45325922422379" cy="83.85017208810306" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="145.57803477585043" cy="71.15301406427395" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">15</span> Answer all parts.

<span class="xp">(a)</span> Planar 2R arm: L1 = 0.86 m, L2 = 0.61 m, θ1 = 83°, θ2 = 57° (θ2 relative to link 1). End-effector y?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="160.694656666166" y2="102.89901118249624" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="163.347328333083" y="138.4495055912481" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="160.694656666166" y1="102.89901118249624" x2="113.01229847202553" y2="62.88876200813001" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="144.85347756909576" y="74.89388659531312" fill="#e3e6ee" font-weight="700">L2</text><circle cx="160.694656666166" cy="102.89901118249624" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="113.01229847202553" cy="62.88876200813001" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 2R arm: L1 = 0.38 m, L2 = 0.26 m, θ1 = 62°, θ2 = -84° (θ2 relative to link 1). End-effector y?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="191.8123110606184" y2="111.36248001100182" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="178.9061555303092" y="142.6812400055009" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="191.8123110606184" y1="111.36248001100182" x2="248.312577198282" y2="134.19006929728397" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="228.06244412945023" y="114.7762746541429" fill="#e3e6ee" font-weight="700">L2</text><circle cx="191.8123110606184" cy="111.36248001100182" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="248.312577198282" cy="134.19006929728397" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 2R arm: L1 = 0.54 m, L2 = 0.54 m, θ1 = -15°, θ2 = -105° (θ2 relative to link 1). End-effector y?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="222.44443697168012" y2="209.41142838268905" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="194.22221848584007" y="191.70571419134453" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="222.44443697168012" y1="209.41142838268905" x2="184.94443697168015" y2="274.36333366652195" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="211.69443697168015" y="233.8873810246055" fill="#e3e6ee" font-weight="700">L2</text><circle cx="222.44443697168012" cy="209.41142838268905" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="184.94443697168015" cy="274.36333366652195" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">16</span> Answer all parts.

<span class="xp">(a)</span> Planar 2R arm: L1 = 0.45 m, L2 = 0.27 m, θ1 = -15°, θ2 = -111° (θ2 relative to link 1). End-effector y?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="240.55554621460016" y2="214.26428547836133" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="203.27777310730008" y="194.13214273918067" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="240.55554621460016" y1="214.26428547836133" x2="207.49262577314855" y2="259.7714914119521" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="232.02408599387434" y="229.01788844515673" fill="#e3e6ee" font-weight="700">L2</text><circle cx="240.55554621460016" cy="214.26428547836133" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="207.49262577314855" cy="259.7714914119521" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 2R arm: L1 = 0.78 m, L2 = 0.2 m, θ1 = 45°, θ2 = 82° (θ2 relative to link 1). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="234.41989122329193" y2="105.5801087767081" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="200.20994561164596" y="139.79005438835406" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="234.41989122329193" y1="105.5801087767081" x2="215.99698235129046" y2="81.13208295893384" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="233.2084367872912" y="85.35609586782097" fill="#e3e6ee" font-weight="700">L2</text><circle cx="234.41989122329193" cy="105.5801087767081" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="215.99698235129046" cy="81.13208295893384" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 2R arm: L1 = 0.48 m, L2 = 0.16 m, θ1 = 30°, θ2 = 17° (θ2 relative to link 1). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="247.42785792574935" y2="133.75" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="206.71392896287466" y="153.875" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="247.42785792574935" y1="133.75" x2="273.00279642809306" y2="106.32423618928111" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="268.2153271769212" y="112.03711809464056" fill="#e3e6ee" font-weight="700">L2</text><circle cx="247.42785792574935" cy="133.75" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="273.00279642809306" cy="106.32423618928111" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">17</span> Answer all parts.

<span class="xp">(a)</span> Planar 2R arm: L1 = 0.48 m, L2 = 0.41 m, θ1 = 120°, θ2 = -96° (θ2 relative to link 1). End-effector y?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="109.55056179775283" y2="119.93951789609035" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="137.77528089887642" y="146.96975894804518" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="109.55056179775283" y1="119.93951789609035" x2="172.67757937642693" y2="91.83355885208843" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="149.11407058708988" y="97.88653837408938" fill="#e3e6ee" font-weight="700">L2</text><circle cx="109.55056179775283" cy="119.93951789609035" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="172.67757937642693" cy="91.83355885208843" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 2R arm: L1 = 0.27 m, L2 = 0.73 m, θ1 = 71°, θ2 = -64° (θ2 relative to link 1). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="163.18551025551486" y2="151.70649768822767" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="164.5927551277574" y="162.85324884411384" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="163.18551025551486" y1="151.70649768822767" x2="271.86931386023963" y2="138.361804585364" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="225.52741205787726" y="137.03415113679586" fill="#e3e6ee" font-weight="700">L2</text><circle cx="163.18551025551486" cy="151.70649768822767" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="271.86931386023963" cy="138.361804585364" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 2R arm: L1 = 0.36 m, L2 = 0.35 m, θ1 = -17°, θ2 = -86° (θ2 relative to link 1). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="222.73303777747032" y2="212.23672120426448" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="194.36651888873516" y="193.11836060213224" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="222.73303777747032" y1="212.23672120426448" x2="206.0993330548606" y2="284.28521191021497" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="222.41618541616546" y="240.26096655723973" fill="#e3e6ee" font-weight="700">L2</text><circle cx="222.73303777747032" cy="212.23672120426448" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="206.0993330548606" cy="284.28521191021497" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> Answer all parts.

<span class="xp">(a)</span> Planar 3R arm: L = (0.76, 0.44, 0.13) m, θ = (42°, -39°, -54°). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="213.69812789806235" y2="132.6459480263836" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="189.84906394903118" y="153.3229740131918" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="213.69812789806235" y1="132.6459480263836" x2="263.2541799986653" y2="130.04882538575632" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="246.47615394836382" y="123.34738670606995" fill="#e3e6ee" font-weight="700">L2</text><circle cx="213.69812789806235" cy="132.6459480263836" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="263.2541799986653" y1="130.04882538575632" x2="272.48105791255387" y2="141.44307068531342" stroke="#44cf6e" stroke-width="7" stroke-linecap="round"/><text x="275.8676189556096" y="127.74594803553487" fill="#e3e6ee" font-weight="700">L3</text><circle cx="263.2541799986653" cy="130.04882538575632" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="272.48105791255387" cy="141.44307068531342" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 3R arm: L = (0.59, 0.21, 0.2) m, θ = (63°, 24°, -89°). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="190.1781592269499" y2="111.14592260932945" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="178.08907961347495" y="142.57296130466472" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="190.1781592269499" y1="111.14592260932945" x2="191.82674184860264" y2="79.68909226456037" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="199.00245053777627" y="87.4175074369449" fill="#e3e6ee" font-weight="700">L2</text><circle cx="190.1781592269499" cy="111.14592260932945" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="191.82674184860264" y1="79.68909226456037" x2="221.8084666591755" y2="80.73607716563541" stroke="#44cf6e" stroke-width="7" stroke-linecap="round"/><text x="214.81760425388907" y="72.21258471509789" fill="#e3e6ee" font-weight="700">L3</text><circle cx="191.82674184860264" cy="79.68909226456037" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="221.8084666591755" cy="80.73607716563541" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 3R arm: L = (0.48, 0.22, 0.12) m, θ = (19°, -90°, -27°). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="233.02114322335467" y2="161.41352790132282" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="199.51057161167734" y="167.7067639506614" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="233.02114322335467" y1="161.41352790132282" x2="246.12327626858172" y2="199.46488521202704" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="247.5722097459682" y="172.43920655667495" fill="#e3e6ee" font-weight="700">L2</text><circle cx="233.02114322335467" cy="161.41352790132282" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="246.12327626858172" y1="199.46488521202704" x2="243.06825697921442" y2="221.2024769648908" stroke="#44cf6e" stroke-width="7" stroke-linecap="round"/><text x="252.59576662389807" y="202.33368108845892" fill="#e3e6ee" font-weight="700">L3</text><circle cx="246.12327626858172" cy="199.46488521202704" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="243.06825697921442" cy="221.2024769648908" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">19</span> Answer all parts.

<span class="xp">(a)</span> Planar 3R arm: L = (0.43, 0.35, 0.15) m, θ = (24°, -43°, -70°). End-effector orientation φ?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="213.35879786876103" y2="161.79084572216226" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="189.67939893438052" y="167.89542286108113" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="213.35879786876103" y1="161.79084572216226" x2="266.7348464913031" y2="180.1696931511953" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="248.04682218003205" y="162.98026943667878" fill="#e3e6ee" font-weight="700">L2</text><circle cx="213.35879786876103" cy="161.79084572216226" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="266.7348464913031" y1="180.1696931511953" x2="267.1570821309148" y2="204.35955674368864" stroke="#44cf6e" stroke-width="7" stroke-linecap="round"/><text x="274.9459643111089" y="184.26462494744197" fill="#e3e6ee" font-weight="700">L3</text><circle cx="266.7348464913031" cy="180.1696931511953" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="267.1570821309148" cy="204.35955674368864" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 3R arm: L = (0.7, 0.31, 0.18) m, θ = (86°, -75°, -64°). End-effector y?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="156.15498297742283" y2="101.97964262413316" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="161.07749148871142" y="137.98982131206657" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="156.15498297742283" y1="101.97964262413316" x2="194.51268384323492" y2="94.52366087202448" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="183.33383341032888" y="90.25165174807881" fill="#e3e6ee" font-weight="700">L2</text><circle cx="156.15498297742283" cy="101.97964262413316" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="194.51268384323492" y1="94.52366087202448" x2="208.16731041895366" y2="112.64396236049247" stroke="#44cf6e" stroke-width="7" stroke-linecap="round"/><text x="209.3399971310943" y="95.58381161625847" fill="#e3e6ee" font-weight="700">L3</text><circle cx="194.51268384323492" cy="94.52366087202448" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="208.16731041895366" cy="112.64396236049247" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 3R arm: L = (0.44, 0.29, 0.11) m, θ = (26°, -48°, -52°). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="220.61953220922027" y2="155.55655275228676" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="193.30976610461013" y="164.77827637614337" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="220.61953220922027" y1="155.55655275228676" x2="268.6344103921432" y2="174.95582276846793" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="252.62697130068173" y="157.25618776037734" fill="#e3e6ee" font-weight="700">L2</text><circle cx="220.61953220922027" cy="155.55655275228676" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="268.6344103921432" y1="174.95582276846793" x2="274.0487155956914" y2="193.8377489386849" stroke="#44cf6e" stroke-width="7" stroke-linecap="round"/><text x="279.3415629939173" y="176.39678585357643" fill="#e3e6ee" font-weight="700">L3</text><circle cx="268.6344103921432" cy="174.95582276846793" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="274.0487155956914" cy="193.8377489386849" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">20</span> Answer all parts.

<span class="xp">(a)</span> Planar 3R arm: L = (0.41, 0.44, 0.17) m, θ = (65°, -61°, -66°). End-effector orientation φ?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="175.48139519318923" y2="135.3549716639667" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="170.7406975965946" y="154.67748583198335" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="175.48139519318923" y1="135.3549716639667" x2="240.0296572688249" y2="130.8413174805233" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="215.75552623100708" y="125.09814457224499" fill="#e3e6ee" font-weight="700">L2</text><circle cx="175.48139519318923" cy="135.3549716639667" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="240.0296572688249" y1="130.8413174805233" x2="251.76644633847218" y2="152.91500730199647" stroke="#44cf6e" stroke-width="7" stroke-linecap="round"/><text x="253.89805180364854" y="133.87816239125988" fill="#e3e6ee" font-weight="700">L3</text><circle cx="240.0296572688249" cy="130.8413174805233" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="251.76644633847218" cy="152.91500730199647" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 3R arm: L = (0.72, 0.28, 0.09) m, θ = (67°, -62°, 28°). End-effector orientation φ?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="188.71464392370785" y2="98.79401452030869" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="177.35732196185393" y="136.39700726015434" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="188.71464392370785" y1="98.79401452030869" x2="227.10012770338977" y2="95.43571984562828" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="215.9073858135488" y="89.11486718296848" fill="#e3e6ee" font-weight="700">L2</text><circle cx="188.71464392370785" cy="98.79401452030869" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="227.10012770338977" y1="95.43571984562828" x2="237.48733198528265" y2="88.69019051287336" stroke="#44cf6e" stroke-width="7" stroke-linecap="round"/><text x="240.2937298443362" y="84.06295517925082" fill="#e3e6ee" font-weight="700">L3</text><circle cx="227.10012770338977" cy="95.43571984562828" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="237.48733198528265" cy="88.69019051287336" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 3R arm: L = (0.54, 0.49, 0.09) m, θ = (25°, 0°, 19°). End-effector orientation φ?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="215.54547388390057" y2="159.4356435705387" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="190.77273694195028" y="166.71782178526934" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="215.54547388390057" y1="159.4356435705387" x2="275.0219224081807" y2="131.7013201438053" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="253.28369814604065" y="137.568481857172" fill="#e3e6ee" font-weight="700">L2</text><circle cx="215.54547388390057" cy="159.4356435705387" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="275.0219224081807" y1="131.7013201438053" x2="283.69253607297696" y2="123.32820585702275" stroke="#44cf6e" stroke-width="7" stroke-linecap="round"/><text x="287.3572292405788" y="119.51476300041404" fill="#e3e6ee" font-weight="700">L3</text><circle cx="275.0219224081807" cy="131.7013201438053" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="283.69253607297696" cy="123.32820585702275" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">21</span> Answer all parts.

<span class="xp">(a)</span> Planar 3R arm: L = (0.51, 0.48, 0.14) m, θ = (57°, -32°, 42°). End-effector orientation φ?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="186.8715806890704" y2="133.2227447364381" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="176.4357903445352" y="153.61137236821907" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="186.8715806890704" y1="133.2227447364381" x2="244.61862552680387" y2="106.29485549278292" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="223.74510310793715" y="111.75880011461051" fill="#e3e6ee" font-weight="700">L2</text><circle cx="186.8715806890704" cy="133.2227447364381" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="244.61862552680387" y1="106.29485549278292" x2="251.8800004810293" y2="89.18812812773757" stroke="#44cf6e" stroke-width="7" stroke-linecap="round"/><text x="256.2493130039166" y="89.74149181026024" fill="#e3e6ee" font-weight="700">L3</text><circle cx="244.61862552680387" cy="106.29485549278292" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="251.8800004810293" cy="89.18812812773757" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Planar 3R arm: L = (0.75, 0.33, 0.2) m, θ = (39°, 47°, -57°). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="218.3038442686791" y2="134.68863750538537" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="192.15192213433954" y="154.3443187526927" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="218.3038442686791" y1="134.68863750538537" x2="221.0014579017527" y2="96.11096524924373" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="227.6526510852159" y="107.39980137731456" fill="#e3e6ee" font-weight="700">L2</text><circle cx="218.3038442686791" cy="134.68863750538537" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="221.0014579017527" y1="96.11096524924373" x2="241.5003572878323" y2="84.7482397747202" stroke="#44cf6e" stroke-width="7" stroke-linecap="round"/><text x="239.2509075947925" y="82.42960251198197" fill="#e3e6ee" font-weight="700">L3</text><circle cx="221.0014579017527" cy="96.11096524924373" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="241.5003572878323" cy="84.7482397747202" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Planar 3R arm: L = (0.58, 0.36, 0.14) m, θ = (12°, -73°, -84°). End-effector x?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="228.79522339244545" y2="173.2515582396805" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="197.39761169622273" y="173.62577911984025" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="228.79522339244545" y1="173.2515582396805" x2="253.0357044047623" y2="216.9825435966503" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="248.9154638986039" y="187.11705091816538" fill="#e3e6ee" font-weight="700">L2</text><circle cx="228.79522339244545" cy="173.2515582396805" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="253.0357044047623" y1="216.9825435966503" x2="237.10774798803192" y2="228.13541874792062" stroke="#44cf6e" stroke-width="7" stroke-linecap="round"/><text x="253.0717261963971" y="214.55898117228546" fill="#e3e6ee" font-weight="700">L3</text><circle cx="253.0357044047623" cy="216.9825435966503" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="237.10774798803192" cy="228.13541874792062" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>
