---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 19
page: "paper"
paper: "ER19"
marks: 101
type: "paper"
markscheme: "19 Mark Scheme"
chapters: [19]
tags: ["oc/paper", "oc/ch19"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 19"]]})
```

> [!tabs]
> [[19 Source Notes|Source]] [[19 Simple Notes|Simple]] [[19 Trainers|Trainers]] [[19 Derivations|Derivs]] [[19 Flashcards|Flashcards]] [[19 Practice Questions|Questions]] **Paper** [[19 Definitions|Defs]] [[19 Equations|Eqns]] [[18 Exam Paper|◀ 18]] [[20 Exam Paper|20 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/19 Structural Design and Optimisation/19 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER19 · EngRev practice paper
> **Chapter 19: Structural Design and Optimisation**
> Time allowed: **2 h 15 min** · Total: **101 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[19 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/19 Structural Design and Optimisation/19 Exam Paper.md", "code": "ER19", "mins": 135, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 3], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6], [15, 6], [16, 6], [17, 6], [18, 6], [19, 6], [20, 6], [21, 6], [22, 6], [23, 6], [24, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/19 Structural Design and Optimisation/19 Exam Paper.md", "ms": "01 Chapters/19 Structural Design and Optimisation/19 Mark Scheme.md", "code": "ER19", "marks": 101})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> In minimum-weight truss design, member stresses are usually:

> [!mcq|c2]
> - **A** the objective
> - **B** constraints
> - **C** design variables
> - **D** ignored

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> An active constraint at the optimum satisfies:

> [!mcq|c2]
> - **A** g < 0
> - **B** g = 0
> - **C** g > 0
> - **D** λ = 0

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> Complementary slackness requires:

> [!mcq|c2]
> - **A** λg = 0
> - **B** λ + g = 0
> - **C** λ = g
> - **D** λ < 0

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> The steepest descent direction is:

> [!mcq|c2]
> - **A** ∇f
> - **B** −∇f
> - **C** ∇g
> - **D** zero

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> Which is NOT a genetic algorithm operator?

> [!mcq|c2]
> - **A** selection
> - **B** crossover
> - **C** mutation
> - **D** differentiation

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> Changing only member cross-sections with fixed geometry is:

> [!mcq|c2]
> - **A** topology optimisation
> - **B** shape optimisation
> - **C** sizing optimisation
> - **D** dynamic optimisation

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> Deciding where holes or members should exist is:

> [!mcq|c2]
> - **A** sizing
> - **B** topology optimisation
> - **C** shape
> - **D** linear programming

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> A member has A = 800 mm² and σ = 120 MPa with σ_allow = 150 MPa. Fully stressed resize gives:

> [!mcq|c2]
> - **A** 1000 mm²
> - **B** 640 mm²
> - **C** 800 mm²
> - **D** 960 mm²

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">9</span> Answer all parts.

<span class="xp">(a)</span> Find the minimum area of a tie carrying 90 kN if σ_allow = 150 MPa, and its mass for L = 3 m (ρ = 7850 kg/m³). <span class="xm">[3]</span>
> [!answerlines|3]
>

<span class="xq">10</span> Answer all parts.

<span class="xp">(a)</span> Using a span/depth ratio of 7 for a RC cantilever, what effective depth is needed for a 10.6 m span? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Using a span/depth ratio of 20 for a simply supported RC beam, what effective depth is needed for a 3.9 m span? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Using a span/depth ratio of 7 for a RC cantilever, what effective depth is needed for a 9.6 m span? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">11</span> Answer all parts.

<span class="xp">(a)</span> What is the allowable deflection of a 6.2 m span under a limit of span/250? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Using a span/depth ratio of 20 for a simply supported RC beam, what effective depth is needed for a 8.4 m span? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> What is the allowable deflection of a 5.6 m span under a limit of span/200? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> Answer all parts.

<span class="xp">(a)</span> What is the allowable deflection of a 10.9 m span under a limit of span/200? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Using a span/depth ratio of 20 for a simply supported RC beam, what effective depth is needed for a 11.9 m span? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Using a span/depth ratio of 18 for a steel beam (rule of thumb), what effective depth is needed for a 10.4 m span? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> Answer all parts.

<span class="xp">(a)</span> What is the allowable deflection of a 4.2 m span under a limit of span/250? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Using a span/depth ratio of 20 for a simply supported RC beam, what effective depth is needed for a 3.2 m span? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Using a span/depth ratio of 18 for a steel beam (rule of thumb), what effective depth is needed for a 3.6 m span? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> Answer all parts.

<span class="xp">(a)</span> An RC beam has effective depth 300 mm and design moment 96 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An RC beam has effective depth 650 mm and design moment 215 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> An RC beam has effective depth 375 mm and design moment 75 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">15</span> Answer all parts.

<span class="xp">(a)</span> An RC beam has effective depth 650 mm and design moment 364 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An RC beam has effective depth 600 mm and design moment 270 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> An RC beam has effective depth 450 mm and design moment 173 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">16</span> Answer all parts.

<span class="xp">(a)</span> An RC beam has effective depth 500 mm and design moment 78 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An RC beam has effective depth 500 mm and design moment 103 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> An RC beam has effective depth 650 mm and design moment 143 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">17</span> Answer all parts.

<span class="xp">(a)</span> An RC beam has effective depth 450 mm and design moment 169 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An RC beam has effective depth 700 mm and design moment 60 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> An RC beam has effective depth 625 mm and design moment 56 kN·m. Take z = 0.9d and f~yk~ = 500 MPa. Required tension steel area? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> Answer all parts.

<span class="xp">(a)</span> A Class 1 steel beam has W~pl~ = 1148×10³ mm³ and is grade S275. Bending resistance (γ~M0~ = 1.0)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A Class 1 steel beam has W~pl~ = 1479×10³ mm³ and is grade S355. Bending resistance (γ~M0~ = 1.0)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A Class 1 steel beam has W~pl~ = 1338×10³ mm³ and is grade S275. Bending resistance (γ~M0~ = 1.0)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">19</span> Answer all parts.

<span class="xp">(a)</span> A Class 1 steel beam has W~pl~ = 1735×10³ mm³ and is grade S355. Bending resistance (γ~M0~ = 1.0)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A beam must resist 151 kN·m. Minimum W~pl~ for grade S355 (γ~M0~ = 1.0)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A Class 1 steel beam has W~pl~ = 901×10³ mm³ and is grade S355. Bending resistance (γ~M0~ = 1.0)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">20</span> Answer all parts.

<span class="xp">(a)</span> A beam must resist 99 kN·m. Minimum W~pl~ for grade S275 (γ~M0~ = 1.0)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A Class 1 steel beam has W~pl~ = 1487×10³ mm³ and is grade S275. Bending resistance (γ~M0~ = 1.0)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A beam must resist 702 kN·m. Minimum W~pl~ for grade S275 (γ~M0~ = 1.0)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">21</span> Answer all parts.

<span class="xp">(a)</span> A Class 1 steel beam has W~pl~ = 988×10³ mm³ and is grade S275. Bending resistance (γ~M0~ = 1.0)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A beam must resist 646 kN·m. Minimum W~pl~ for grade S275 (γ~M0~ = 1.0)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A Class 1 steel beam has W~pl~ = 1134×10³ mm³ and is grade S355. Bending resistance (γ~M0~ = 1.0)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">22</span> Answer all parts.

<span class="xp">(a)</span> Soil: γ = 18.5 kN/m³ above the water table, γ~sat~ = 20.6 kN/m³ below. Water table at 2.2 m depth. Effective vertical stress at 9.1 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Soil: γ = 16 kN/m³ above the water table, γ~sat~ = 19.3 kN/m³ below. Water table at 0.6 m depth. Effective vertical stress at 7.4 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Soil: γ = 17 kN/m³ above the water table, γ~sat~ = 20 kN/m³ below. Water table at 2 m depth. Effective vertical stress at 3.1 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">23</span> Answer all parts.

<span class="xp">(a)</span> Soil: γ = 17.5 kN/m³ above the water table, γ~sat~ = 20.6 kN/m³ below. Water table at 1.4 m depth. Effective vertical stress at 4.2 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Soil: γ = 17.7 kN/m³ above the water table, γ~sat~ = 19.4 kN/m³ below. Water table at 0.8 m depth. Effective vertical stress at 2.1 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Soil: γ = 17.8 kN/m³ above the water table, γ~sat~ = 19.4 kN/m³ below. Water table at 0.5 m depth. Effective vertical stress at 3.1 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">24</span> Answer all parts.

<span class="xp">(a)</span> Soil: γ = 18 kN/m³ above the water table, γ~sat~ = 20.8 kN/m³ below. Water table at 1.5 m depth. Effective vertical stress at 6.3 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Soil: γ = 16.7 kN/m³ above the water table, γ~sat~ = 20.8 kN/m³ below. Water table at 2.5 m depth. Effective vertical stress at 7.2 m? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Soil: γ = 18.1 kN/m³ above the water table, γ~sat~ = 19.2 kN/m³ below. Water table at 0.6 m depth. Effective vertical stress at 2.7 m? <span class="xm">[2]</span>
> [!answerlines|3]
>
