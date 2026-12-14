---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 46
page: "paper"
paper: "ER46"
marks: 60
type: "paper"
markscheme: "46 Mark Scheme"
chapters: [46]
tags: ["oc/paper", "oc/ch46"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 46"]]})
```

> [!tabs]
> [[46 Source Notes|Source]] [[46 Simple Notes|Simple]] [[46 Trainers|Trainers]] [[46 Derivations|Derivs]] [[46 Flashcards|Flashcards]] [[46 Practice Questions|Questions]] **Paper** [[46 Definitions|Defs]] [[46 Equations|Eqns]] [[45 Exam Paper|◀ 45]] [[47 Exam Paper|47 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/46 Motion Planning/46 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER46 · EngRev practice paper
> **Chapter 46: Motion Planning**
> Time allowed: **1 h 20 min** · Total: **60 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[46 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/46 Motion Planning/46 Exam Paper.md", "code": "ER46", "mins": 80, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 6], [18, 6], [19, 6], [20, 6], [21, 6], [22, 6], [23, 6], [24, 2]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/46 Motion Planning/46 Exam Paper.md", "ms": "01 Chapters/46 Motion Planning/46 Mark Scheme.md", "code": "ER46", "marks": 60})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> A planner that always finds a solution when one exists is:

> [!mcq|c2]
> - **A** optimal
> - **B** complete
> - **C** heuristic
> - **D** sampling-based

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> A* is guaranteed optimal when the heuristic:

> [!mcq|c2]
> - **A** overestimates
> - **B** is admissible
> - **C** is zero only
> - **D** is random

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> Dijkstra's algorithm equals A* with:

> [!mcq|c2]
> - **A** h = g
> - **B** h = 0
> - **C** g = 0
> - **D** h = ∞

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> RRT is:

> [!mcq|c2]
> - **A** complete
> - **B** probabilistically complete
> - **C** resolution complete
> - **D** optimal

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> Which planner is best for many queries in the same environment?

> [!mcq|c2]
> - **A** RRT
> - **B** PRM
> - **C** potential field
> - **D** bug algorithm

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> The main weakness of potential fields is:

> [!mcq|c2]
> - **A** slowness
> - **B** local minima
> - **C** needing a map
> - **D** high memory

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> Grid planners scale poorly because cost grows:

> [!mcq|c2]
> - **A** linearly with dimension
> - **B** exponentially with dimension
> - **C** with obstacle count only
> - **D** logarithmically

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> For a disc robot of radius r, C-obstacles are obstacles:

> [!mcq|c2]
> - **A** shrunk by r
> - **B** grown by r
> - **C** unchanged
> - **D** rotated

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> Can a 2R arm with L1 = 0.5 m and L2 = 0.46 m reach the point (0.99, 0.72) m?

> [!mcq|c2]
> - **A** Yes
> - **B** No

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> Can a 2R arm with L1 = 0.78 m and L2 = 0.65 m reach the point (0.64, 1.25) m?

> [!mcq|c2]
> - **A** Yes
> - **B** No

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">11</span> Detect a wall 2 m away cheaply:

> [!mcq|c2]
> - **A** Ultrasonic or IR time-of-flight
> - **B** Thermocouple
> - **C** Load cell
> - **D** Hall effect switch

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">12</span> Build a 2D map of a room:

> [!mcq|c2]
> - **A** LiDAR
> - **B** Thermocouple
> - **C** Tachometer
> - **D** Reed switch

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">13</span> Measure gripper force:

> [!mcq|c2]
> - **A** Load cell / force-sensitive resistor
> - **B** Encoder
> - **C** GPS
> - **D** Ultrasonic sensor

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">14</span> Home an axis at the end of travel:

> [!mcq|c2]
> - **A** Limit switch
> - **B** Thermistor
> - **C** Microphone
> - **D** Camera

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">15</span> Follow a black line on the floor:

> [!mcq|c2]
> - **A** IR reflectance sensors
> - **B** Load cell
> - **C** GPS
> - **D** Barometer

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">16</span> Answer all parts.

<span class="xp">(a)</span> A grid has 100 cells per dimension. How many cells for a 6-dof arm? <span class="xm">[1]</span>
> [!answerlines|3]
>

<span class="xq">17</span> Answer all parts.

<span class="xp">(a)</span> A planar 2R arm has L1 = 0.23 m and L2 = 0.16 m (full joint range). Outer workspace radius?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="217.76546996821727" y2="133.13801914311384" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="191.88273498410865" y="153.56900957155693" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="217.76546996821727" y1="133.13801914311384" x2="217.76546996821727" y2="71.5995576046523" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="225.76546996821727" y="94.36878837388306" fill="#e3e6ee" font-weight="700">L2</text><circle cx="217.76546996821727" cy="133.13801914311384" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="217.76546996821727" cy="71.5995576046523" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A planar 2R arm (L1 = 1 m, L2 = 0.37 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A planar 2R arm has L1 = 0.27 m and L2 = 0.15 m (full joint range). Outer workspace radius?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="223.8685713007586" y2="128.01690906594087" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="194.9342856503793" y="151.00845453297043" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="223.8685713007586" y1="128.01690906594087" x2="223.8685713007586" y2="74.44548049451231" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="231.8685713007586" y="93.23119478022659" fill="#e3e6ee" font-weight="700">L2</text><circle cx="223.8685713007586" cy="128.01690906594087" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="223.8685713007586" cy="74.44548049451231" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> Answer all parts.

<span class="xp">(a)</span> A planar 2R arm (L1 = 0.93 m, L2 = 0.45 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A planar 2R arm (L1 = 0.51 m, L2 = 0.35 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A planar 2R arm (L1 = 0.32 m, L2 = 0.11 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">19</span> Answer all parts.

<span class="xp">(a)</span> A planar 2R arm has L1 = 1 m and L2 = 0.61 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A planar 2R arm has L1 = 0.65 m and L2 = 0.25 m (full joint range). Outer workspace radius?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="232.98814800455597" y2="120.36467561729158" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="199.49407400227798" y="147.1823378086458" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="232.98814800455597" y1="120.36467561729158" x2="232.98814800455597" y2="78.69800895062491" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="240.98814800455597" y="91.53134228395825" fill="#e3e6ee" font-weight="700">L2</text><circle cx="232.98814800455597" cy="120.36467561729158" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="232.98814800455597" cy="78.69800895062491" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A planar 2R arm has L1 = 0.68 m and L2 = 0.31 m (full joint range). Outer workspace radius?
<svg class="fig" viewBox="0 0 360 260" width="360" height="260" font-family="Inter,sans-serif" font-size="12"><line x1="20" y1="190" x2="340" y2="190" stroke="#6b7285" stroke-dasharray="4 4"/><line x1="150" y1="250" x2="150" y2="20" stroke="#6b7285" stroke-dasharray="4 4"/><rect x="134" y="190" width="32" height="10" fill="#2a3142" stroke="#c9cfdb"/><line x1="150" y1="190" x2="228.92579110922804" y2="123.77339778987171" stroke="#f5c542" stroke-width="7" stroke-linecap="round"/><text x="197.46289555461402" y="148.88669889493585" fill="#e3e6ee" font-weight="700">L1</text><circle cx="150" cy="190" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><line x1="228.92579110922804" y1="123.77339778987171" x2="228.92579110922804" y2="76.80370082017473" stroke="#4c9bff" stroke-width="7" stroke-linecap="round"/><text x="236.92579110922804" y="92.28854930502322" fill="#e3e6ee" font-weight="700">L2</text><circle cx="228.92579110922804" cy="123.77339778987171" r="6" fill="#0f1117" stroke="#c9cfdb" stroke-width="2"/><circle cx="228.92579110922804" cy="76.80370082017473" r="5" fill="#fb464c"/><text x="334" y="184" fill="#6b7285">x</text><text x="156" y="30" fill="#6b7285">y</text></svg> <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">20</span> Answer all parts.

<span class="xp">(a)</span> A planar 2R arm (L1 = 0.86 m, L2 = 0.41 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An ultrasonic echo returns after 24.77 ms. Air at 11 °C (v ≈ 331.3 + 0.606T m/s). Distance to the object? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> An ultrasonic echo returns after 24.03 ms. Air at 0 °C (v ≈ 331.3 + 0.606T m/s). Distance to the object? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">21</span> Answer all parts.

<span class="xp">(a)</span> An ultrasonic echo returns after 16.04 ms. Air at 11 °C (v ≈ 331.3 + 0.606T m/s). Distance to the object? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Echo time for an object 313.4 cm away, air at 32 °C? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> An ultrasonic echo returns after 23.48 ms. Air at 25 °C (v ≈ 331.3 + 0.606T m/s). Distance to the object? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">22</span> Answer all parts.

<span class="xp">(a)</span> An ultrasonic echo returns after 18.16 ms. Air at 15 °C (v ≈ 331.3 + 0.606T m/s). Distance to the object? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An ultrasonic echo returns after 23.78 ms. Air at 7 °C (v ≈ 331.3 + 0.606T m/s). Distance to the object? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Echo time for an object 237.3 cm away, air at 34 °C? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">23</span> Answer all parts.

<span class="xp">(a)</span> Echo time for an object 219.9 cm away, air at 13 °C? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Echo time for an object 326 cm away, air at 28 °C? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> An ultrasonic echo returns after 17.53 ms. Air at 14 °C (v ≈ 331.3 + 0.606T m/s). Distance to the object? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">24</span> Answer all parts.

<span class="xp">(a)</span> Echo time for an object 267.2 cm away, air at 31 °C? <span class="xm">[2]</span>
> [!answerlines|3]
>
