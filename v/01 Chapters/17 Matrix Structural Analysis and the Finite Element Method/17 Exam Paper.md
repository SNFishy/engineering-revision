---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 17
page: "paper"
paper: "ER17"
marks: 81
type: "paper"
markscheme: "17 Mark Scheme"
chapters: [17]
tags: ["oc/paper", "oc/ch17"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 17"]]})
```

> [!tabs]
> [[17 Source Notes|Source]] [[17 Simple Notes|Simple]] [[17 Trainers|Trainers]] [[17 Derivations|Derivs]] [[17 Flashcards|Flashcards]] [[17 Practice Questions|Questions]] **Paper** [[17 Definitions|Defs]] [[17 Equations|Eqns]] [[16 Exam Paper|◀ 16]] [[18 Exam Paper|18 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/17 Matrix Structural Analysis and the Finite Element Method/17 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER17 · EngRev practice paper
> **Chapter 17: Matrix Structural Analysis and the Finite Element Method**
> Time allowed: **1 h 50 min** · Total: **81 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[17 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/17 Matrix Structural Analysis and the Finite Element Method/17 Exam Paper.md", "code": "ER17", "mins": 110, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 6], [17, 6], [18, 6], [19, 6], [20, 6], [21, 6], [22, 6], [23, 6], [24, 6], [25, 6], [26, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/17 Matrix Structural Analysis and the Finite Element Method/17 Exam Paper.md", "ms": "01 Chapters/17 Matrix Structural Analysis and the Finite Element Method/17 Mark Scheme.md", "code": "ER17", "marks": 81})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> In the direct stiffness method the primary unknowns are:

> [!mcq|c2]
> - **A** member forces
> - **B** nodal displacements
> - **C** reactions
> - **D** redundants

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> A 2D truss element has how many DOFs?

> [!mcq|c2]
> - **A** 2
> - **B** 4
> - **C** 6
> - **D** 3

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> A 2D frame element has how many DOFs?

> [!mcq|c2]
> - **A** 4
> - **B** 6
> - **C** 12
> - **D** 3

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> Stiffness matrices are:

> [!mcq|c2]
> - **A** skew-symmetric
> - **B** symmetric
> - **C** diagonal
> - **D** singular after supports

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> A singular global stiffness matrix after applying supports indicates:

> [!mcq|c2]
> - **A** a stiff structure
> - **B** a mechanism or missing supports
> - **C** correct modelling
> - **D** nonlinearity

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> The axial stiffness of a bar element is:

> [!mcq|c2]
> - **A** EI/L
> - **B** AE/L
> - **C** AL/E
> - **D** GJ/L

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> For a horizontal truss member (θ = 0), which term of the global matrix is zero?

> [!mcq|c2]
> - **A** k₁₁
> - **B** the s² terms
> - **C** the c² terms
> - **D** all terms

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> Equivalent end moments for a UDL on a beam element are:

> [!mcq|c2]
> - **A** wL²/8
> - **B** wL²/12
> - **C** wL/2
> - **D** wL²/24

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> Total potential energy is:

> [!mcq|c2]
> - **A** U + W
> - **B** U − W
> - **C** W − U
> - **D** U × W

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> A support settlement is modelled by:

> [!mcq|c2]
> - **A** deleting the DOF
> - **B** prescribing a non-zero displacement
> - **C** adding a load
> - **D** adding a hinge

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">11</span> Rotational stiffness of a member with the far end fixed is…

> [!mcq|c2]
> - **A** 4EI/L
> - **B** 3EI/L
> - **C** EI/L
> - **D** 12EI/L³

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">12</span> Before trusting FEA you should…

> [!mcq|c2]
> - **A** Check it against a hand calculation
> - **B** Accept the colours
> - **C** Use the coarsest mesh
> - **D** Ignore units

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">13</span> Von Mises stress is compared with…

> [!mcq|c2]
> - **A** Yield strength (ductile materials)
> - **B** Density
> - **C** Young's modulus
> - **D** Thermal conductivity

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">14</span> Refining the mesh near a stress concentration…

> [!mcq|c2]
> - **A** Improves accuracy there
> - **B** Always makes results worse
> - **C** Changes the material
> - **D** Removes the load

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">15</span> A stress that keeps rising as you refine the mesh at a sharp corner is likely…

> [!mcq|c2]
> - **A** A singularity (not real)
> - **B** The true failure stress
> - **C** A material error
> - **D** A display bug

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">16</span> Answer all parts.

<span class="xp">(a)</span> A horizontal bar (A = 1000 mm², E = 200 GPa, L = 2 m) is fixed at node 1 and loaded with 40 kN at node 2. Find u₂ and the member stress. <span class="xm">[3]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Two springs in series (k₁ = 200 N/mm fixed at node 1, k₂ = 100 N/mm between nodes 2 and 3) with 600 N at node 3. Find u₂ and u₃. <span class="xm">[3]</span>
> [!answerlines|3]
>

<span class="xq">17</span> Answer all parts.

<span class="xp">(a)</span> Fixed-end moment at each end of a fixed–fixed beam, span 7 m, central point load 52 kN? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> In slope-deflection, the near-end moment from a rotation θ~A~ (far end fixed, no sway) is 4EIθ/L. EI = 57000 kN·m², L = 9 m, θ~A~ = 0.0041 rad. Near-end moment? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Fixed-end moment at each end of a fixed–fixed beam, span 6 m, central point load 28 kN? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> Answer all parts.

<span class="xp">(a)</span> Fixed-end moment at each end of a fixed–fixed beam, span 9 m, UDL 28 kN/m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Fixed-end moment at each end of a fixed–fixed beam, span 5 m, central point load 13 kN? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> In slope-deflection, the near-end moment from a rotation θ~A~ (far end fixed, no sway) is 4EIθ/L. EI = 69000 kN·m², L = 6 m, θ~A~ = 0.0072 rad. Near-end moment? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">19</span> Answer all parts.

<span class="xp">(a)</span> Fixed-end moment at each end of a fixed–fixed beam, span 7 m, central point load 56 kN? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Fixed-end moment at each end of a fixed–fixed beam, span 4 m, UDL 25 kN/m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Fixed-end moment at each end of a fixed–fixed beam, span 4 m, central point load 68 kN? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">20</span> Answer all parts.

<span class="xp">(a)</span> Fixed-end moment at each end of a fixed–fixed beam, span 8 m, UDL 9 kN/m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Fixed-end moment at each end of a fixed–fixed beam, span 10 m, central point load 43 kN? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A truss member goes from (0, 0) to (2, 4) m. Direction cosine c = cos θ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">21</span> Answer all parts.

<span class="xp">(a)</span> Member from (0, 0) to (4, 1) m, A = 2000 mm², E = 200 GPa. Find the k~11~ term (AE/L)·c² of the global element stiffness matrix. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Member from (0, 0) to (6, 4) m, A = 500 mm², E = 200 GPa. Find the k~11~ term (AE/L)·c² of the global element stiffness matrix. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Axial stiffness AE/L of a truss member: A = 3000 mm², E = 200 GPa, L = 3.2 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">22</span> Answer all parts.

<span class="xp">(a)</span> Axial stiffness AE/L of a truss member: A = 500 mm², E = 200 GPa, L = 1.4 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Member from (0, 0) to (1, -2) m, A = 1000 mm², E = 70 GPa. Find the k~11~ term (AE/L)·c² of the global element stiffness matrix. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A truss member goes from (0, 0) to (1, 2) m. Direction cosine c = cos θ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">23</span> Answer all parts.

<span class="xp">(a)</span> A truss member goes from (0, 0) to (4, -1) m. Direction cosine c = cos θ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Axial stiffness AE/L of a truss member: A = 500 mm², E = 200 GPa, L = 5.5 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A truss member goes from (0, 0) to (4, 3) m. Direction cosine c = cos θ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">24</span> Answer all parts.

<span class="xp">(a)</span> Axial stiffness AE/L of a truss member: A = 500 mm², E = 200 GPa, L = 3.7 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Axial stiffness AE/L of a truss member: A = 3000 mm², E = 200 GPa, L = 3.4 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> FEA shows a peak von Mises stress of 205 MPa in a part with yield strength 505 MPa. Factor of safety? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">25</span> Answer all parts.

<span class="xp">(a)</span> FEA shows a peak von Mises stress of 219 MPa in a part with yield strength 275 MPa. Factor of safety? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> FEA shows a peak von Mises stress of 301 MPa in a part with yield strength 250 MPa. Factor of safety? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> FEA shows a peak von Mises stress of 396 MPa in a part with yield strength 505 MPa. Factor of safety? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">26</span> Answer all parts.

<span class="xp">(a)</span> FEA shows a peak von Mises stress of 93 MPa in a part with yield strength 275 MPa. Factor of safety? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> FEA shows a peak von Mises stress of 162 MPa in a part with yield strength 505 MPa. Factor of safety? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> FEA shows a peak von Mises stress of 87 MPa in a part with yield strength 505 MPa. Factor of safety? <span class="xm">[2]</span>
> [!answerlines|3]
>
