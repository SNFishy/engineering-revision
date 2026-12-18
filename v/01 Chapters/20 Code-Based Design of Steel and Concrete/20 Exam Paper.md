---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 20
page: "paper"
paper: "ER20"
marks: 104
type: "paper"
markscheme: "20 Mark Scheme"
chapters: [20]
tags: ["oc/paper", "oc/ch20"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 20"]]})
```

> [!tabs]
> [[20 Source Notes|Source]] [[20 Simple Notes|Simple]] [[20 Trainers|Trainers]] [[20 Derivations|Derivs]] [[20 Flashcards|Flashcards]] [[20 Practice Questions|Questions]] **Paper** [[20 Definitions|Defs]] [[20 Equations|Eqns]] [[19 Exam Paper|◀ 19]] [[21 Exam Paper|21 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/20 Code-Based Design of Steel and Concrete/20 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER20 · EngRev practice paper
> **Chapter 20: Code-Based Design of Steel and Concrete**
> Time allowed: **2 h 20 min** · Total: **104 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[20 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/20 Code-Based Design of Steel and Concrete/20 Exam Paper.md", "code": "ER20", "mins": 140, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 3], [13, 6], [14, 6], [15, 6], [16, 6], [17, 6], [18, 6], [19, 6], [20, 6], [21, 6], [22, 6], [23, 6], [24, 6], [25, 6], [26, 6], [27, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/20 Code-Based Design of Steel and Concrete/20 Exam Paper.md", "ms": "01 Chapters/20 Code-Based Design of Steel and Concrete/20 Mark Scheme.md", "code": "ER20", "marks": 104})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> Which is NOT normally an input to a truss program?

> [!mcq|c2]
> - **A** nodal coordinates
> - **B** connectivity
> - **C** bending moment diagrams
> - **D** support codes

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> For 1-based numbering with 2 DOFs per node, node 5 has DOFs:

> [!mcq|c2]
> - **A** 5 and 6
> - **B** 9 and 10
> - **C** 10 and 11
> - **D** 4 and 5

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> The bandwidth of K is reduced by:

> [!mcq|c2]
> - **A** using more elements
> - **B** numbering nodes to minimise node-number differences in elements
> - **C** using larger A
> - **D** inverting K

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> An element from (0, 0) to (3, 4) has c and s of:

> [!mcq|c2]
> - **A** 0.6, 0.8
> - **B** 0.8, 0.6
> - **C** 3, 4
> - **D** 0.75, 1

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> Comparing program results with a hand-solved problem is:

> [!mcq|c2]
> - **A** coding
> - **B** verification
> - **C** documentation
> - **D** specification

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> A planar frame element stiffness matrix is:

> [!mcq|c2]
> - **A** 2×2
> - **B** 4×4
> - **C** 6×6
> - **D** 12×12

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> Slope-deflection treats structures as…

> [!mcq|c2]
> - **A** Kinematically indeterminate (displacements unknown)
> - **B** Statically determinate
> - **C** Mechanisms
> - **D** Pin-jointed only

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> Before trusting FEA you should…

> [!mcq|c2]
> - **A** Check it against a hand calculation
> - **B** Accept the colours
> - **C** Use the coarsest mesh
> - **D** Ignore units

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> Refining the mesh near a stress concentration…

> [!mcq|c2]
> - **A** Improves accuracy there
> - **B** Always makes results worse
> - **C** Changes the material
> - **D** Removes the load

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> Linear static FEA assumes…

> [!mcq|c2]
> - **A** Small deformations and linear elastic material
> - **B** Plasticity
> - **C** Large rotations
> - **D** Dynamic loads

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">11</span> In FEA, 'fixtures' are…

> [!mcq|c2]
> - **A** Boundary conditions that hold the part
> - **B** Loads
> - **C** Mesh elements
> - **D** Materials

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">12</span> Answer all parts.

<span class="xp">(a)</span> An element joins node 1 (0, 0) and node 2 (4, 3) with AE = 100 000 kN. Find L, c, s and AE/L. <span class="xm">[3]</span>
> [!answerlines|3]
>

<span class="xq">13</span> Answer all parts.

<span class="xp">(a)</span> A symmetric two-member truss apex carries a vertical load of 57 kN. Each member is inclined at 60° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A symmetric two-member truss apex carries a vertical load of 56 kN. Each member is inclined at 30° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A symmetric two-member truss apex carries a vertical load of 75 kN. Each member is inclined at 45° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> Answer all parts.

<span class="xp">(a)</span> A symmetric two-member truss apex carries a vertical load of 74 kN. Each member is inclined at 60° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A symmetric two-member truss apex carries a vertical load of 63 kN. Each member is inclined at 45° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A symmetric two-member truss apex carries a vertical load of 75 kN. Each member is inclined at 30° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">15</span> Answer all parts.

<span class="xp">(a)</span> A symmetric two-member truss apex carries a vertical load of 65 kN. Each member is inclined at 30° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A symmetric two-member truss apex carries a vertical load of 68 kN. Each member is inclined at 45° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A symmetric two-member truss apex carries a vertical load of 17 kN. Each member is inclined at 45° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">16</span> Answer all parts.

<span class="xp">(a)</span> A symmetric two-member truss apex carries a vertical load of 47 kN. Each member is inclined at 45° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A symmetric two-member truss apex carries a vertical load of 98 kN. Each member is inclined at 60° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A symmetric two-member truss apex carries a vertical load of 18 kN. Each member is inclined at 45° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">17</span> Answer all parts.

<span class="xp">(a)</span> Use the unit load method to find a joint deflection. E = 200 GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr><tr><td>-73</td><td>-1</td><td>4.9</td><td>1000</td></tr><tr><td>-79</td><td>-0.75</td><td>3.3</td><td>1500</td></tr></table>Deflection in mm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Use the unit load method to find a joint deflection. E = 200 GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr><tr><td>51</td><td>0.5</td><td>4.6</td><td>1500</td></tr><tr><td>61</td><td>0.5</td><td>4.2</td><td>1500</td></tr></table>Deflection in mm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Use the unit load method to find a joint deflection. E = 200 GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr><tr><td>-1</td><td>0.625</td><td>5</td><td>1000</td></tr><tr><td>-3</td><td>1.25</td><td>5.1</td><td>2500</td></tr><tr><td>-53</td><td>0.5</td><td>2.8</td><td>2500</td></tr></table>Deflection in mm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> Answer all parts.

<span class="xp">(a)</span> Use the unit load method to find a joint deflection. E = 200 GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr><tr><td>58</td><td>1</td><td>3.6</td><td>2500</td></tr><tr><td>105</td><td>-0.75</td><td>3.3</td><td>2000</td></tr><tr><td>2</td><td>0.625</td><td>4.9</td><td>1500</td></tr></table>Deflection in mm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Use the unit load method to find a joint deflection. E = 200 GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr><tr><td>77</td><td>1.25</td><td>3.1</td><td>1000</td></tr><tr><td>-58</td><td>-1</td><td>4.5</td><td>1500</td></tr></table>Deflection in mm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Use the unit load method to find a joint deflection. E = 200 GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr><tr><td>-70</td><td>-1</td><td>2.9</td><td>1000</td></tr><tr><td>92</td><td>0.75</td><td>2.8</td><td>2000</td></tr></table>Deflection in mm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">19</span> Answer all parts.

<span class="xp">(a)</span> Use the unit load method to find a joint deflection. E = 200 GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr><tr><td>100</td><td>0.5</td><td>3.8</td><td>2000</td></tr><tr><td>33</td><td>1.25</td><td>5.5</td><td>2500</td></tr><tr><td>14</td><td>-1</td><td>3.1</td><td>1000</td></tr><tr><td>-45</td><td>-0.75</td><td>2</td><td>2000</td></tr></table>Deflection in mm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Use the unit load method to find a joint deflection. E = 200 GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr><tr><td>-34</td><td>0.625</td><td>3.2</td><td>1000</td></tr><tr><td>-56</td><td>-0.5</td><td>5.4</td><td>1000</td></tr></table>Deflection in mm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Use the unit load method to find a joint deflection. E = 200 GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr><tr><td>7</td><td>0.75</td><td>6</td><td>2500</td></tr><tr><td>49</td><td>1</td><td>2.8</td><td>2500</td></tr><tr><td>14</td><td>1</td><td>5.4</td><td>1000</td></tr><tr><td>109</td><td>-0.5</td><td>3.7</td><td>2500</td></tr></table>Deflection in mm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">20</span> Answer all parts.

<span class="xp">(a)</span> Use the unit load method to find a joint deflection. E = 200 GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr><tr><td>104</td><td>-0.5</td><td>4.8</td><td>1000</td></tr><tr><td>117</td><td>1</td><td>2.8</td><td>2500</td></tr><tr><td>97</td><td>-0.5</td><td>4.8</td><td>2500</td></tr></table>Deflection in mm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Use the unit load method to find a joint deflection. E = 200 GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr><tr><td>-59</td><td>0.75</td><td>4</td><td>1500</td></tr><tr><td>-49</td><td>-0.75</td><td>3.5</td><td>1000</td></tr><tr><td>31</td><td>-0.5</td><td>4.2</td><td>2500</td></tr><tr><td>-5</td><td>0.625</td><td>5.6</td><td>2000</td></tr></table>Deflection in mm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Use the unit load method to find a joint deflection. E = 200 GPa. Members (N = real force, n = force from the unit load, + tension):<table class="mini"><tr><th>N (kN)</th><th>n</th><th>L (m)</th><th>A (mm²)</th></tr><tr><td>120</td><td>0.75</td><td>5.1</td><td>1500</td></tr><tr><td>7</td><td>0.5</td><td>5.3</td><td>1000</td></tr></table>Deflection in mm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">21</span> Answer all parts.

<span class="xp">(a)</span> In slope-deflection, the near-end moment from a rotation θ~A~ (far end fixed, no sway) is 4EIθ/L. EI = 32000 kN·m², L = 9 m, θ~A~ = 0.0037 rad. Near-end moment? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> In slope-deflection, the near-end moment from a rotation θ~A~ (far end fixed, no sway) is 4EIθ/L. EI = 45000 kN·m², L = 6 m, θ~A~ = 0.0044 rad. Near-end moment? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Fixed-end moment at each end of a fixed–fixed beam, span 5 m, UDL 19 kN/m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">22</span> Answer all parts.

<span class="xp">(a)</span> Fixed-end moment at each end of a fixed–fixed beam, span 7 m, central point load 11 kN? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Fixed-end moment at each end of a fixed–fixed beam, span 7 m, central point load 19 kN? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Fixed-end moment at each end of a fixed–fixed beam, span 6 m, UDL 13 kN/m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">23</span> Answer all parts.

<span class="xp">(a)</span> Fixed-end moment at each end of a fixed–fixed beam, span 4 m, UDL 25 kN/m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Fixed-end moment at each end of a fixed–fixed beam, span 6 m, central point load 53 kN? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Fixed-end moment at each end of a fixed–fixed beam, span 8 m, central point load 12 kN? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">24</span> Answer all parts.

<span class="xp">(a)</span> Fixed-end moment at each end of a fixed–fixed beam, span 10 m, UDL 27 kN/m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> In slope-deflection, the near-end moment from a rotation θ~A~ (far end fixed, no sway) is 4EIθ/L. EI = 25000 kN·m², L = 4 m, θ~A~ = 0.001 rad. Near-end moment? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Member from (0, 0) to (3, 4) m, A = 1500 mm², E = 200 GPa. Find the k~11~ term (AE/L)·c² of the global element stiffness matrix. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">25</span> Answer all parts.

<span class="xp">(a)</span> Axial stiffness AE/L of a truss member: A = 3000 mm², E = 70 GPa, L = 2.6 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Axial stiffness AE/L of a truss member: A = 500 mm², E = 70 GPa, L = 2.3 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A truss member goes from (0, 0) to (6, -1) m. Direction cosine c = cos θ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">26</span> Answer all parts.

<span class="xp">(a)</span> A truss member goes from (0, 0) to (2, 6) m. Direction cosine c = cos θ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Axial stiffness AE/L of a truss member: A = 3000 mm², E = 200 GPa, L = 3.8 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Axial stiffness AE/L of a truss member: A = 2000 mm², E = 200 GPa, L = 4.6 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">27</span> Answer all parts.

<span class="xp">(a)</span> Member from (0, 0) to (1, 6) m, A = 1000 mm², E = 70 GPa. Find the k~11~ term (AE/L)·c² of the global element stiffness matrix. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Axial stiffness AE/L of a truss member: A = 3000 mm², E = 200 GPa, L = 2.5 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A truss member goes from (0, 0) to (6, 6) m. Direction cosine c = cos θ? <span class="xm">[2]</span>
> [!answerlines|3]
>
