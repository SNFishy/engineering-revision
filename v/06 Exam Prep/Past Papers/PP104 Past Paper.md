---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
page: "paper"
paper: "PP104"
marks: 22
type: "paper"
markscheme: "PP104 Mark Scheme"
chapters: [159, 160, 161, 162, 163, 169, 173, 175]
tags: ["oc/paper"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["Past Papers", "Past Papers"], [null, "PP104"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/Past Papers/PP104 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] PP104 · EngRev practice paper
> **Instrumentation & Control · Past Paper 8**
> Time allowed: **0 h 45 min** · Total: **22 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - Show your working in calculations and give units.
> - You may use a calculator and the [[Engineering Data Sheet]].
>
> When you finish, mark it with [[PP104 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "06 Exam Prep/Past Papers/PP104 Past Paper.md", "code": "PP104", "mins": 45, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 6], [12, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "06 Exam Prep/Past Papers/PP104 Past Paper.md", "ms": "06 Exam Prep/Past Papers/PP104 Mark Scheme.md", "code": "PP104", "marks": 22})
```

## Section A

You should spend a maximum of 15 minutes on this section.

<span class="xq">1</span> A sinking (NPN) sensor output…

> [!mcq|c2]
> - **A** switches the load to ground
> - **B** switches the load to +V
> - **C** outputs 4–20 mA
> - **D** is pneumatic

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> A discrete (on/off) sensor's 'normal' state means…

> [!mcq|c2]
> - **A** its state with no stimulus present
> - **B** its usual operating state
> - **C** on
> - **D** off

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> A PLC TON timer…

> [!mcq|c2]
> - **A** turns its done bit on after the preset time with the rung true
> - **B** counts pulses
> - **C** resets at power-up only
> - **D** inverts inputs

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> Proportional band (%) relates to gain by…

> [!mcq|c2]
> - **A** PB = 100/K_p
> - **B** PB = K_p
> - **C** PB = 100 × K_p
> - **D** PB = K_p²

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> An orifice plate flowmeter: flow is proportional to…

> [!mcq|c2]
> - **A** √(Δp)
> - **B** Δp
> - **C** Δp²
> - **D** 1/Δp

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> Dead time in a process is…

> [!mcq|c2]
> - **A** a delay before the PV starts to respond
> - **B** valve friction
> - **C** the setpoint
> - **D** noise

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> A PLC scan cycle is…

> [!mcq|c2]
> - **A** read inputs, execute program, write outputs
> - **B** random
> - **C** outputs first
> - **D** only on demand

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> A Safety Instrumented System (SIS)…

> [!mcq|c2]
> - **A** is separate from the basic control system
> - **B** replaces the controller
> - **C** is a valve
> - **D** is optional

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> A PLC scan cycle is…

> [!mcq|c2]
> - **A** read inputs, execute program, write outputs
> - **B** random
> - **C** outputs first
> - **D** only on demand

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> A proximity sensor detects…

> [!mcq|c2]
> - **A** nearby objects without contact
> - **B** pressure
> - **C** temperature
> - **D** flow

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">11</span> This question is about introduction to industrial instrumentation. <span class="xch">ch 159</span>

<span class="xp">(a)</span> 14 psi is what % of a 3–15 psi range? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 0–200 % transmitter sends 11.34 mA. Process value? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> What pneumatic signal (psi) is 51% of range? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> This question is about process dynamics and pid controller tuning. <span class="xch">ch 173</span>

<span class="xp">(a)</span> PI controller K_p = 0.8, T_i = 1 min. A constant error of 2% lasts 2 min. How much has the integral term added (%)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Gain of a controller with a proportional band of 50%? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Gain of a controller with a proportional band of 25%? <span class="xm">[2]</span>
> [!answerlines|3]
>
