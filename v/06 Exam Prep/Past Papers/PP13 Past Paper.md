---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
page: "paper"
paper: "PP13"
marks: 58
type: "paper"
markscheme: "PP13 Mark Scheme"
chapters: [12, 13, 14, 15, 16, 18, 19, 20]
tags: ["oc/paper"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["Past Papers", "Past Papers"], [null, "PP13"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/Past Papers/PP13 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] PP13 · EngRev practice paper
> **Civil & Structural · Past Paper 5**
> Time allowed: **1 h 15 min** · Total: **58 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - Show your working in calculations and give units.
> - You may use a calculator and the [[Engineering Data Sheet]].
>
> When you finish, mark it with [[PP13 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "06 Exam Prep/Past Papers/PP13 Past Paper.md", "code": "PP13", "mins": 75, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 6], [12, 6], [13, 6], [14, 6], [15, 6], [16, 6], [17, 6], [18, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "06 Exam Prep/Past Papers/PP13 Past Paper.md", "ms": "06 Exam Prep/Past Papers/PP13 Mark Scheme.md", "code": "PP13", "marks": 58})
```

## Section A

You should spend a maximum of 15 minutes on this section.

<span class="xq">1</span> The first sanity check of any analysis is:

> [!mcq|c2]
> - **A** colour of the plot
> - **B** sum of reactions equals applied load
> - **C** run time
> - **D** number of elements

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> The self-weight of a concrete slab is a:

> [!mcq|c2]
> - **A** live load
> - **B** dead load
> - **C** wind load
> - **D** snow load

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> A 4 m cantilever has a 12 kN tip load. Moment at the wall:

> [!mcq|c2]
> - **A** 3 kN·m
> - **B** 12 kN·m
> - **C** 48 kN·m
> - **D** 24 kN·m

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> A column buckles about:

> [!mcq|c2]
> - **A** its strong axis
> - **B** the axis with the smaller I
> - **C** the axis with the larger area
> - **D** whichever is loaded

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> A cantilever's tip deflection under a tip load P is:

> [!mcq|c2]
> - **A** PL³/(48EI)
> - **B** PL³/(3EI)
> - **C** PL²/(2EI)
> - **D** PL/(AE)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> A mathematical model of a structure typically represents members as:

> [!mcq|c2]
> - **A** 3D solids
> - **B** lines along their centroidal axes
> - **C** points
> - **D** surfaces only

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> Changing only member cross-sections with fixed geometry is:

> [!mcq|c2]
> - **A** topology optimisation
> - **B** shape optimisation
> - **C** sizing optimisation
> - **D** dynamic optimisation

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> An arch is efficient because, under its design load, it carries mainly:

> [!mcq|c2]
> - **A** tension
> - **B** compression
> - **C** torsion
> - **D** shear

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> The bandwidth of K is reduced by:

> [!mcq|c2]
> - **A** using more elements
> - **B** numbering nodes to minimise node-number differences in elements
> - **C** using larger A
> - **D** inverting K

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> Which extra equation is needed for a frame with sidesway?

> [!mcq|c2]
> - **A** joint moment equilibrium
> - **B** horizontal shear equilibrium
> - **C** vertical equilibrium of a joint
> - **D** compatibility at the base

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">11</span> This question is about introduction to structural analysis and design. <span class="xch">ch 12</span>

<span class="xp">(a)</span> A beam carries G~k~ = 28.8 kN/m and Q~k~ = 23.3 kN/m. Design ULS load? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A beam carries G~k~ = 32.3 kN/m and Q~k~ = 11.2 kN/m. Design ULS load? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A beam carries G~k~ = 16.8 kN/m and Q~k~ = 23 kN/m. Design ULS load? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> This question is about equilibrium, determinacy and statically determinate structures. <span class="xch">ch 13</span>

<span class="xp">(a)</span> Beam: pin at A (x = 0), roller at B (x = 7 m), overhang to 8.2 m. UDL 8 kN/m over the whole length. Where between A and B is the point of contraflexure? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 6-panel parallel-chord truss (panel width 4 m, depth 2.4 m) carries 7 kN at each internal bottom joint. Force in the bottom chord at midspan? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Degree of static indeterminacy of a two-span continuous beam (pin + 2 rollers)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> This question is about structural design fundamentals: materials, stresses and loads. <span class="xch">ch 14</span>

<span class="xp">(a)</span> An RC beam has effective depth 450 mm and design moment 234 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A rectangular beam 20 mm wide and 40 mm deep carries a bending moment of **21.4 kN·m**. Maximum bending stress? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A steel bar (E = 200 GPa) is 2500 mm long and is stressed to **246 MPa**. How much does it stretch? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> This question is about deflections and energy methods. <span class="xch">ch 15</span>

<span class="xp">(a)</span> What is the allowable deflection of a 11.3 m span under a limit of span/200? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Steel cantilever (E = 210 GPa, I = 181×10⁶ mm⁴), length 1 m, UDL 8 kN/m. Tip deflection? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Steel beam (E = 210 GPa, I = 374×10⁶ mm⁴), span 4 m, 14 kN at midspan. Deflection? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">15</span> This question is about statically indeterminate structures: force and slope-deflection methods. <span class="xch">ch 16</span>

<span class="xp">(a)</span> A cantilever 4 m long carries a UDL of 15 kN/m. Moment at the fixed support? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Fixed-end moment at each end of a fixed–fixed beam, span 8 m, central point load 61 kN? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A cantilever 3 m long carries a point load of 38 kN at the free end. Moment at the fixed support? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">16</span> This question is about modelling structures for computer analysis. <span class="xch">ch 18</span>

<span class="xp">(a)</span> A benchmark has RL 43.72 m. Backsight on it = 2.071 m. Foresight on point P = 1.167 m. Reduced level of P? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Beams at 4.8 m centres support a slab with dead load 6.5 kN/m² and imposed load 2.5 kN/m². Design ULS line load on an internal beam? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> From station A (E 2000, N 3484) a point B is 41.39 m away on a whole-circle bearing of 290°. Northing of B? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">17</span> This question is about optimum structural design. <span class="xch">ch 19</span>

<span class="xp">(a)</span> A 3.8 m high retaining wall holds dry soil (γ = 19 kN/m³, φ' = 38°). Total active thrust per metre run? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Design speed 100 km/h, reaction time 1.5 s, braking friction 0.35. Stopping sight distance? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Catchment area 8.6 ha, runoff coefficient 0.85, rainfall intensity 24 mm/h. Peak runoff? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> This question is about programming the finite element method. <span class="xch">ch 20</span>

<span class="xp">(a)</span> Fixed-end moment at each end of a fixed–fixed beam, span 10 m, UDL 27 kN/m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> FEA shows a peak von Mises stress of 164 MPa in a part with yield strength 250 MPa. Factor of safety? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A symmetric two-member truss apex carries a vertical load of 57 kN. Each member is inclined at 60° to the horizontal. Force in each member? <span class="xm">[2]</span>
> [!answerlines|3]
>
