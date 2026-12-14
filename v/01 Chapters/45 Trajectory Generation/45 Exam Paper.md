---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 45
page: "paper"
paper: "ER45"
marks: 58
type: "paper"
markscheme: "45 Mark Scheme"
chapters: [45]
tags: ["oc/paper", "oc/ch45"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 45"]]})
```

> [!tabs]
> [[45 Source Notes|Source]] [[45 Simple Notes|Simple]] [[45 Trainers|Trainers]] [[45 Derivations|Derivs]] [[45 Flashcards|Flashcards]] [[45 Practice Questions|Questions]] **Paper** [[45 Definitions|Defs]] [[45 Equations|Eqns]] [[44 Exam Paper|◀ 44]] [[46 Exam Paper|46 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/45 Trajectory Generation/45 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER45 · EngRev practice paper
> **Chapter 45: Trajectory Generation**
> Time allowed: **1 h 20 min** · Total: **58 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[45 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/45 Trajectory Generation/45 Exam Paper.md", "code": "ER45", "mins": 80, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 4], [8, 6], [9, 6], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6], [15, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/45 Trajectory Generation/45 Exam Paper.md", "ms": "01 Chapters/45 Trajectory Generation/45 Mark Scheme.md", "code": "ER45", "marks": 58})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> A path combined with a time scaling is a:

> [!mcq|c2]
> - **A** configuration
> - **B** trajectory
> - **C** workspace
> - **D** screw

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> For cubic time scaling, maximum ṡ occurs at:

> [!mcq|c2]
> - **A** t = 0
> - **B** t = T/2
> - **C** t = T
> - **D** t = T/4

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> Peak ṡ for a cubic time scaling of duration T is:

> [!mcq|c2]
> - **A** 1/T
> - **B** 3/(2T)
> - **C** 2/T
> - **D** 6/T²

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> Why use quintic rather than cubic time scaling?

> [!mcq|c2]
> - **A** shorter time
> - **B** zero acceleration at the ends
> - **C** fewer coefficients
> - **D** straight paths

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> A trapezoidal profile with no coast phase is called:

> [!mcq|c2]
> - **A** S-curve
> - **B** triangular
> - **C** quintic
> - **D** bang-bang free

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> Time-optimal time scaling along a path is typically:

> [!mcq|c2]
> - **A** constant velocity
> - **B** bang-bang
> - **C** quintic
> - **D** sinusoidal

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">7</span> Answer all parts.

<span class="xp">(a)</span> A joint moves 0 → 90° in T = 2 s with cubic time scaling. Find the peak joint velocity. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A trapezoidal profile (s: 0 → 1) uses v = 0.5 s⁻¹ and a = 1 s⁻². Find T and check feasibility. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">8</span> Answer all parts.

<span class="xp">(a)</span> Move 7.6 m with max speed 1.1 m/s and acceleration 1.9 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Move 8.8 m with max speed 1.4 m/s and acceleration 2.4 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Move 9.5 m with max speed 1.2 m/s and acceleration 2.9 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">9</span> Answer all parts.

<span class="xp">(a)</span> Move 1.6 m with max speed 1.8 m/s and acceleration 1 m/s² (starting and ending at rest). Minimum move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Move 6.7 m with max speed 0.5 m/s and acceleration 3.3 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Move 4.2 m with max speed 0.5 m/s and acceleration 2.4 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">10</span> Answer all parts.

<span class="xp">(a)</span> Move 2.6 m with max speed 1.7 m/s and acceleration 0.6 m/s² (starting and ending at rest). Minimum move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Move 4.2 m with max speed 0.8 m/s and acceleration 1.4 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Move 2.2 m with max speed 0.6 m/s and acceleration 1.9 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">11</span> Answer all parts.

<span class="xp">(a)</span> Move 2.4 m with max speed 1.6 m/s and acceleration 1.1 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Move 6.7 m with max speed 1.5 m/s and acceleration 1.5 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Move 2.9 m with max speed 0.4 m/s and acceleration 3.5 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> Answer all parts.

<span class="xp">(a)</span> Cubic time scaling over T = 2.1 s (rest to rest). Peak ṡ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Cubic time scaling over T = 5.7 s (rest to rest). Peak ṡ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Cubic time scaling over T = 5.5 s. Peak |s̈| (at the start and end)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> Answer all parts.

<span class="xp">(a)</span> Cubic time scaling over T = 5.9 s. Peak |s̈| (at the start and end)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Cubic time scaling s(t) = 3(t/T)² − 2(t/T)³ with T = 2.8 s. s at t = 0.69 s? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A straight-line move of 0.94 m uses cubic time scaling over 3.6 s. Peak Cartesian speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> Answer all parts.

<span class="xp">(a)</span> Cubic time scaling over T = 2.2 s (rest to rest). Peak ṡ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Cubic time scaling over T = 4.1 s (rest to rest). Peak ṡ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Cubic time scaling over T = 5.1 s. Peak |s̈| (at the start and end)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">15</span> Answer all parts.

<span class="xp">(a)</span> Cubic time scaling over T = 3.1 s (rest to rest). Peak ṡ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Cubic time scaling over T = 2.3 s (rest to rest). Peak ṡ? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A straight-line move of 1.63 m uses cubic time scaling over 5.9 s. Peak Cartesian speed? <span class="xm">[2]</span>
> [!answerlines|3]
>
