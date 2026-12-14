---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 18
page: "paper"
paper: "ER18"
marks: 101
type: "paper"
markscheme: "18 Mark Scheme"
chapters: [18]
tags: ["oc/paper", "oc/ch18"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 18"]]})
```

> [!tabs]
> [[18 Source Notes|Source]] [[18 Simple Notes|Simple]] [[18 Trainers|Trainers]] [[18 Derivations|Derivs]] [[18 Flashcards|Flashcards]] [[18 Practice Questions|Questions]] **Paper** [[18 Definitions|Defs]] [[18 Equations|Eqns]] [[17 Exam Paper|◀ 17]] [[19 Exam Paper|19 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/18 Modelling Structures for Computer Analysis/18 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER18 · EngRev practice paper
> **Chapter 18: Modelling Structures for Computer Analysis**
> Time allowed: **2 h 15 min** · Total: **101 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[18 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/18 Modelling Structures for Computer Analysis/18 Exam Paper.md", "code": "ER18", "mins": 135, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 2], [17, 6], [18, 6], [19, 6], [20, 6], [21, 6], [22, 6], [23, 6], [24, 6], [25, 6], [26, 6], [27, 6], [28, 6], [29, 6], [30, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/18 Modelling Structures for Computer Analysis/18 Exam Paper.md", "ms": "01 Chapters/18 Modelling Structures for Computer Analysis/18 Mark Scheme.md", "code": "ER18", "marks": 101})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> Building geometry, elements and loads in software is called:

> [!mcq|c2]
> - **A** solution
> - **B** pre-processing
> - **C** post-processing
> - **D** meshing only

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> A pin-jointed truss is best modelled with:

> [!mcq|c2]
> - **A** shell elements
> - **B** truss (bar) elements
> - **C** solid elements
> - **D** frame elements with rigid joints

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> The first sanity check of any analysis is:

> [!mcq|c2]
> - **A** colour of the plot
> - **B** sum of reactions equals applied load
> - **C** run time
> - **D** number of elements

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> Mesh convergence means:

> [!mcq|c2]
> - **A** elements touch
> - **B** results stop changing as the mesh is refined
> - **C** solver finishes
> - **D** nodes are numbered

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> Symmetry may be used only if:

> [!mcq|c2]
> - **A** geometry is symmetric
> - **B** geometry, supports and loads are all symmetric
> - **C** loads are symmetric
> - **D** the material is isotropic

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> A spring k = 4000 N/m carries m = 10 kg. ω is:

> [!mcq|c2]
> - **A** 2 rad/s
> - **B** 20 rad/s
> - **C** 200 rad/s
> - **D** 400 rad/s

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> Doubling stiffness changes natural frequency by:

> [!mcq|c2]
> - **A** ×2
> - **B** ×√2
> - **C** ×4
> - **D** ×½

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> A buckling analysis gives λ = 2.5. This means:

> [!mcq|c2]
> - **A** buckling at 40% of load
> - **B** buckling at 2.5× the applied load
> - **C** no buckling
> - **D** 2.5 mm deflection

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> A plane pin-jointed truss has 21 members, 12 joints and 3 reaction components. It is…

> [!mcq|c2]
> - **A** Determinate
> - **B** Indeterminate (degree 1)
> - **C** Mechanism (unstable)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> A plane pin-jointed truss has 4 members, 4 joints and 4 reaction components. It is…

> [!mcq|c2]
> - **A** Determinate
> - **B** Indeterminate (degree 1)
> - **C** Mechanism (unstable)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">11</span> A plane pin-jointed truss has 12 members, 8 joints and 3 reaction components. It is…

> [!mcq|c2]
> - **A** Determinate
> - **B** Indeterminate (degree 1)
> - **C** Mechanism (unstable)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">12</span> A plane pin-jointed truss has 13 members, 8 joints and 3 reaction components. It is…

> [!mcq|c2]
> - **A** Determinate
> - **B** Indeterminate (degree 1)
> - **C** Mechanism (unstable)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">13</span> A plane pin-jointed truss has 11 members, 8 joints and 4 reaction components. It is…

> [!mcq|c2]
> - **A** Determinate
> - **B** Indeterminate (degree 1)
> - **C** Mechanism (unstable)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">14</span> A plane pin-jointed truss has 8 members, 5 joints and 4 reaction components. It is…

> [!mcq|c2]
> - **A** Determinate
> - **B** Indeterminate (degree 2)
> - **C** Mechanism (unstable)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">15</span> 5D BIM adds…

> [!mcq|c2]
> - **A** Cost
> - **B** Time
> - **C** Colour
> - **D** Clash detection

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">16</span> Answer all parts.

<span class="xp">(a)</span> A 500 kg machine sits on a support of stiffness 2×10⁶ N/m. Find f. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">17</span> Answer all parts.

<span class="xp">(a)</span> A floor beam supports a strip of slab 5.1 m wide (tributary width). Imposed load 1.5 kN/m². Line load on the beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Beams at 3.2 m centres support a slab with dead load 4 kN/m² and imposed load 7.5 kN/m². Design ULS line load on an internal beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Beams at 4.2 m centres support a slab with dead load 3.5 kN/m² and imposed load 3 kN/m². Design ULS line load on an internal beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> Answer all parts.

<span class="xp">(a)</span> Beams at 3.1 m centres support a slab with dead load 6.9 kN/m² and imposed load 2.5 kN/m². Design ULS line load on an internal beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Beams at 4.8 m centres support a slab with dead load 6.5 kN/m² and imposed load 2.5 kN/m². Design ULS line load on an internal beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A floor beam supports a strip of slab 5.8 m wide (tributary width). Imposed load 7.5 kN/m². Line load on the beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">19</span> Answer all parts.

<span class="xp">(a)</span> A floor beam supports a strip of slab 2.6 m wide (tributary width). Imposed load 3 kN/m². Line load on the beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A floor beam supports a strip of slab 4.6 m wide (tributary width). Imposed load 4 kN/m². Line load on the beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Beams at 3.5 m centres support a slab with dead load 3.4 kN/m² and imposed load 4 kN/m². Design ULS line load on an internal beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">20</span> Answer all parts.

<span class="xp">(a)</span> A floor beam supports a strip of slab 6.6 m wide (tributary width). Imposed load 5 kN/m². Line load on the beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Beams at 3.7 m centres support a slab with dead load 3.4 kN/m² and imposed load 2.5 kN/m². Design ULS line load on an internal beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A floor beam supports a strip of slab 5.2 m wide (tributary width). Imposed load 1.5 kN/m². Line load on the beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">21</span> Answer all parts.

<span class="xp">(a)</span> Degree of static indeterminacy of a fixed–fixed beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Degree of static indeterminacy of a cantilever (one fixed end)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Degree of static indeterminacy of a propped cantilever (fixed + roller)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">22</span> Answer all parts.

<span class="xp">(a)</span> Degree of static indeterminacy of a two-span continuous beam (pin + 2 rollers)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Degree of static indeterminacy of a three-span continuous beam (pin + 3 rollers)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Degree of static indeterminacy of a simply supported beam (pin + roller)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">23</span> Answer all parts.

<span class="xp">(a)</span> A benchmark has RL 39.354 m. Backsight on it = 1.849 m. Foresight on point P = 1.75 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A benchmark has RL 26.656 m. Backsight on it = 1.041 m. Foresight on point P = 1.558 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A benchmark has RL 32.024 m. Backsight on it = 2.359 m. Foresight on point P = 3.336 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">24</span> Answer all parts.

<span class="xp">(a)</span> A benchmark has RL 79.125 m. Backsight on it = 1.088 m. Foresight on point P = 3.153 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A benchmark has RL 34.038 m. Backsight on it = 1.038 m. Foresight on point P = 0.669 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A benchmark has RL 31.388 m. Backsight on it = 1.489 m. Foresight on point P = 2.242 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">25</span> Answer all parts.

<span class="xp">(a)</span> A benchmark has RL 53.794 m. Backsight on it = 2.213 m. Foresight on point P = 1.225 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A benchmark has RL 43.72 m. Backsight on it = 2.071 m. Foresight on point P = 1.167 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A benchmark has RL 43.074 m. Backsight on it = 1.636 m. Foresight on point P = 3.295 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">26</span> Answer all parts.

<span class="xp">(a)</span> A benchmark has RL 26.592 m. Backsight on it = 1.536 m. Foresight on point P = 2.692 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A benchmark has RL 43.991 m. Backsight on it = 1.232 m. Foresight on point P = 2.173 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A benchmark has RL 36.483 m. Backsight on it = 1.49 m. Foresight on point P = 2.27 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">27</span> Answer all parts.

<span class="xp">(a)</span> From station A (E 3009, N 1447) a point B is 165.62 m away on a whole-circle bearing of 335°. Easting of B? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> From station A (E 2396, N 4264) a point B is 61.61 m away on a whole-circle bearing of 229°. Northing of B? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> From station A (E 2625, N 1843) a point B is 162.86 m away on a whole-circle bearing of 68°. Northing of B? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">28</span> Answer all parts.

<span class="xp">(a)</span> From station A (E 3146, N 1529) a point B is 84.1 m away on a whole-circle bearing of 332°. Northing of B? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> From station A (E 3351, N 4773) a point B is 94.37 m away on a whole-circle bearing of 23°. Easting of B? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> From station A (E 2754, N 4785) a point B is 56.47 m away on a whole-circle bearing of 120°. Northing of B? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">29</span> Answer all parts.

<span class="xp">(a)</span> From station A (E 3637, N 3139) a point B is 265.46 m away on a whole-circle bearing of 323°. Easting of B? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> From station A (E 4349, N 4097) a point B is 295.28 m away on a whole-circle bearing of 343°. Easting of B? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> From station A (E 2000, N 3484) a point B is 41.39 m away on a whole-circle bearing of 290°. Northing of B? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">30</span> Answer all parts.

<span class="xp">(a)</span> From station A (E 1427, N 2649) a point B is 233.06 m away on a whole-circle bearing of 16°. Northing of B? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> From station A (E 4208, N 3475) a point B is 252.33 m away on a whole-circle bearing of 211°. Northing of B? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> From station A (E 2057, N 1931) a point B is 191.65 m away on a whole-circle bearing of 133°. Northing of B? <span class="xm">[2]</span>
> [!answerlines|3]
>
