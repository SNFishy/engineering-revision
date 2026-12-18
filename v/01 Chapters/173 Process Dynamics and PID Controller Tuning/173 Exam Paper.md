---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 173
page: "paper"
paper: "ER173"
marks: 34
type: "paper"
markscheme: "173 Mark Scheme"
chapters: [173]
tags: ["oc/paper", "oc/ch173"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 173"]]})
```

> [!tabs]
> [[173 Source Notes|Source]] [[173 Simple Notes|Simple]] [[173 Trainers|Trainers]] [[173 Derivations|Derivs]] [[173 Flashcards|Flashcards]] [[173 Practice Questions|Questions]] **Paper** [[173 Definitions|Defs]] [[173 Equations|Eqns]] [[172 Exam Paper|◀ 172]] [[174 Exam Paper|174 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/173 Process Dynamics and PID Controller Tuning/173 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER173 · EngRev practice paper
> **Chapter 173: Process Dynamics and PID Controller Tuning**
> Time allowed: **45 min** · Total: **34 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[173 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/173 Process Dynamics and PID Controller Tuning/173 Exam Paper.md", "code": "ER173", "mins": 45, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 6], [12, 6], [13, 6], [14, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/173 Process Dynamics and PID Controller Tuning/173 Exam Paper.md", "ms": "01 Chapters/173 Process Dynamics and PID Controller Tuning/173 Mark Scheme.md", "code": "ER173", "marks": 34})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> Cascade control uses…

> [!mcq|c2]
> - **A** a primary controller setting the setpoint of a secondary loop
> - **B** two valves in series
> - **C** feedforward only
> - **D** manual mode

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> Proportional-only control usually leaves a…

> [!mcq|c2]
> - **A** steady-state offset
> - **B** perfect result
> - **C** oscillation always
> - **D** zero gain

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> Dead time in a process is…

> [!mcq|c2]
> - **A** a delay before the PV starts to respond
> - **B** valve friction
> - **C** the setpoint
> - **D** noise

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> Derivative action responds to…

> [!mcq|c2]
> - **A** the rate of change of the error or PV
> - **B** the total error
> - **C** the setpoint
> - **D** the valve position

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> Proportional band (%) relates to gain by…

> [!mcq|c2]
> - **A** PB = 100/K_p
> - **B** PB = K_p
> - **C** PB = 100 × K_p
> - **D** PB = K_p²

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> The Ziegler–Nichols method is used for…

> [!mcq|c2]
> - **A** tuning PID controllers
> - **B** calibrating transmitters
> - **C** sizing valves
> - **D** wiring loops

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> Feedforward control acts on…

> [!mcq|c2]
> - **A** a measured disturbance before it affects the PV
> - **B** the PV error
> - **C** the output only
> - **D** nothing

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> Integral action responds to…

> [!mcq|c2]
> - **A** the accumulated error over time
> - **B** the rate of change of error
> - **C** the setpoint only
> - **D** noise

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> Ratio control keeps…

> [!mcq|c2]
> - **A** one flow in proportion to another
> - **B** temperature constant
> - **C** level constant
> - **D** pressure zero

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> A direct-acting controller…

> [!mcq|c2]
> - **A** increases output as PV rises
> - **B** decreases output as PV rises
> - **C** has no output
> - **D** is manual only

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">11</span> Answer all parts.

<span class="xp">(a)</span> Gain of a controller with a proportional band of 200%? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> PI controller K_p = 1.4, T_i = 1 min. A constant error of 8% lasts 4 min. How much has the integral term added (%)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> PI controller K_p = 0.8, T_i = 1 min. A constant error of 2% lasts 2 min. How much has the integral term added (%)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> Answer all parts.

<span class="xp">(a)</span> P-only controller, gain 2.2, bias 50%, SP 57%, PV 66% (reverse acting). Output %? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Gain of a controller with a proportional band of 25%? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Gain of a controller with a proportional band of 40%? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> Answer all parts.

<span class="xp">(a)</span> P-only controller, gain 0.8, bias 50%, SP 48%, PV 48% (reverse acting). Output %? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Gain of a controller with a proportional band of 50%? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> PI controller K_p = 1.8, T_i = 3 min. A constant error of 6% lasts 5 min. How much has the integral term added (%)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> Answer all parts.

<span class="xp">(a)</span> P-only controller, gain 3.6, bias 50%, SP 42%, PV 36% (reverse acting). Output %? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> P-only controller, gain 1.6, bias 50%, SP 41%, PV 43% (reverse acting). Output %? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> PI controller K_p = 0.5, T_i = 2 min. A constant error of 8% lasts 9 min. How much has the integral term added (%)? <span class="xm">[2]</span>
> [!answerlines|3]
>
