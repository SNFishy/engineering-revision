---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 172
page: "paper"
paper: "ER172"
marks: 34
type: "paper"
markscheme: "172 Mark Scheme"
chapters: [172]
tags: ["oc/paper", "oc/ch172"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 172"]]})
```

> [!tabs]
> [[172 Source Notes|Source]] [[172 Simple Notes|Simple]] [[172 Trainers|Trainers]] [[172 Derivations|Derivs]] [[172 Flashcards|Flashcards]] [[172 Practice Questions|Questions]] **Paper** [[172 Definitions|Defs]] [[172 Equations|Eqns]] [[171 Exam Paper|◀ 171]] [[173 Exam Paper|173 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/172 Closed-loop Control/172 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER172 · EngRev practice paper
> **Chapter 172: Closed-loop Control**
> Time allowed: **45 min** · Total: **34 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[172 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/172 Closed-loop Control/172 Exam Paper.md", "code": "ER172", "mins": 45, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 6], [12, 6], [13, 6], [14, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/172 Closed-loop Control/172 Exam Paper.md", "ms": "01 Chapters/172 Closed-loop Control/172 Mark Scheme.md", "code": "ER172", "marks": 34})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> Proportional band (%) relates to gain by…

> [!mcq|c2]
> - **A** PB = 100/K_p
> - **B** PB = K_p
> - **C** PB = 100 × K_p
> - **D** PB = K_p²

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> Ratio control keeps…

> [!mcq|c2]
> - **A** one flow in proportion to another
> - **B** temperature constant
> - **C** level constant
> - **D** pressure zero

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> Proportional-only control usually leaves a…

> [!mcq|c2]
> - **A** steady-state offset
> - **B** perfect result
> - **C** oscillation always
> - **D** zero gain

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> Feedforward control acts on…

> [!mcq|c2]
> - **A** a measured disturbance before it affects the PV
> - **B** the PV error
> - **C** the output only
> - **D** nothing

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> Dead time in a process is…

> [!mcq|c2]
> - **A** a delay before the PV starts to respond
> - **B** valve friction
> - **C** the setpoint
> - **D** noise

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> The Ziegler–Nichols method is used for…

> [!mcq|c2]
> - **A** tuning PID controllers
> - **B** calibrating transmitters
> - **C** sizing valves
> - **D** wiring loops

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> A direct-acting controller…

> [!mcq|c2]
> - **A** increases output as PV rises
> - **B** decreases output as PV rises
> - **C** has no output
> - **D** is manual only

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> Derivative action responds to…

> [!mcq|c2]
> - **A** the rate of change of the error or PV
> - **B** the total error
> - **C** the setpoint
> - **D** the valve position

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> Integral action responds to…

> [!mcq|c2]
> - **A** the accumulated error over time
> - **B** the rate of change of error
> - **C** the setpoint only
> - **D** noise

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> Cascade control uses…

> [!mcq|c2]
> - **A** a primary controller setting the setpoint of a secondary loop
> - **B** two valves in series
> - **C** feedforward only
> - **D** manual mode

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">11</span> Answer all parts.

<span class="xp">(a)</span> Gain of a controller with a proportional band of 100%? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Gain of a controller with a proportional band of 250%? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> P-only controller, gain 2.8, bias 50%, SP 44%, PV 46% (reverse acting). Output %? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> Answer all parts.

<span class="xp">(a)</span> Gain of a controller with a proportional band of 20%? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> P-only controller, gain 2.2, bias 50%, SP 48%, PV 39% (reverse acting). Output %? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> PI controller K_p = 2.6, T_i = 4 min. A constant error of 2% lasts 3 min. How much has the integral term added (%)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> Answer all parts.

<span class="xp">(a)</span> P-only controller, gain 1.2, bias 50%, SP 46%, PV 49% (reverse acting). Output %? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> P-only controller, gain 1.3, bias 50%, SP 53%, PV 56% (reverse acting). Output %? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> P-only controller, gain 4, bias 50%, SP 53%, PV 59% (reverse acting). Output %? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> Answer all parts.

<span class="xp">(a)</span> Gain of a controller with a proportional band of 50%? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> P-only controller, gain 1.2, bias 50%, SP 43%, PV 50% (reverse acting). Output %? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Gain of a controller with a proportional band of 25%? <span class="xm">[2]</span>
> [!answerlines|3]
>
