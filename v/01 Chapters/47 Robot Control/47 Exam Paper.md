---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 47
page: "paper"
paper: "ER47"
marks: 105
type: "paper"
markscheme: "47 Mark Scheme"
chapters: [47]
tags: ["oc/paper", "oc/ch47"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 47"]]})
```

> [!tabs]
> [[47 Source Notes|Source]] [[47 Simple Notes|Simple]] [[47 Trainers|Trainers]] [[47 Derivations|Derivs]] [[47 Flashcards|Flashcards]] [[47 Practice Questions|Questions]] **Paper** [[47 Definitions|Defs]] [[47 Equations|Eqns]] [[46 Exam Paper|◀ 46]] [[48 Exam Paper|48 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/47 Robot Control/47 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER47 · EngRev practice paper
> **Chapter 47: Robot Control**
> Time allowed: **2 h 20 min** · Total: **105 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[47 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/47 Robot Control/47 Exam Paper.md", "code": "ER47", "mins": 140, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 4], [13, 6], [14, 6], [15, 6], [16, 6], [17, 6], [18, 6], [19, 6], [20, 6], [21, 6], [22, 6], [23, 6], [24, 6], [25, 6], [26, 6], [27, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/47 Robot Control/47 Exam Paper.md", "ms": "01 Chapters/47 Robot Control/47 Mark Scheme.md", "code": "ER47", "marks": 105})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> Critical damping corresponds to:

> [!mcq|c2]
> - **A** ζ = 0
> - **B** ζ = 0.5
> - **C** ζ = 1
> - **D** ζ = 2

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> With K_p = 100, critical damping needs K_d =

> [!mcq|c2]
> - **A** 10
> - **B** 20
> - **C** 50
> - **D** 100

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> Natural frequency for K_p = 64 is:

> [!mcq|c2]
> - **A** 4 rad/s
> - **B** 8 rad/s
> - **C** 32 rad/s
> - **D** 64 rad/s

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> Integral action in PID mainly:

> [!mcq|c2]
> - **A** adds damping
> - **B** removes steady-state error
> - **C** speeds up response
> - **D** reduces noise

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> Increasing K_p without changing K_d usually:

> [!mcq|c2]
> - **A** increases damping
> - **B** reduces ζ, more oscillation
> - **C** removes overshoot
> - **D** has no effect

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> Computed torque control relies on:

> [!mcq|c2]
> - **A** a dynamic model
> - **B** only encoders
> - **C** integral action only
> - **D** no feedback

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> Wiping a whiteboard is a classic example of:

> [!mcq|c2]
> - **A** impedance control
> - **B** hybrid motion–force control
> - **C** velocity control
> - **D** open-loop control

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> Making a robot behave like a soft spring when touched is:

> [!mcq|c2]
> - **A** PID
> - **B** impedance control
> - **C** computed torque
> - **D** trajectory generation

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> Increasing K~p~ usually…

> [!mcq|c2]
> - **A** Speeds up response but adds overshoot
> - **B** Removes steady-state error completely
> - **C** Slows the system
> - **D** Has no effect

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> The derivative term mainly…

> [!mcq|c2]
> - **A** Adds damping and reduces overshoot
> - **B** Removes steady-state error
> - **C** Increases noise immunity
> - **D** Sets the setpoint

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">11</span> The integral term mainly…

> [!mcq|c2]
> - **A** Removes steady-state error
> - **B** Damps oscillation
> - **C** Reduces noise
> - **D** Speeds up sensors

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">12</span> Answer all parts.

<span class="xp">(a)</span> Choose K_p and K_d for ωₙ = 10 rad/s and ζ = 0.7. Find the overshoot. <span class="xm">[3]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Find the 2% settling time for ζ = 0.5, ωₙ = 8 rad/s. <span class="xm">[1]</span>
> [!answerlines|3]
>

<span class="xq">13</span> Answer all parts.

<span class="xp">(a)</span> A 24 V PWM signal at 7% duty cycle. Average voltage? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 500 Hz PWM signal is high for 1.46 ms per cycle. Duty cycle? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A hobby servo maps 1.0 ms → 0° and 2.0 ms → 180°. Pulse width for 105°? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> Answer all parts.

<span class="xp">(a)</span> A 1000 Hz PWM signal is high for 0.42 ms per cycle. Duty cycle? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 50 Hz PWM signal is high for 16.4 ms per cycle. Duty cycle? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 5 V PWM signal at 95% duty cycle. Average voltage? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">15</span> Answer all parts.

<span class="xp">(a)</span> A 50 Hz PWM signal is high for 15.2 ms per cycle. Duty cycle? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 50 Hz PWM signal is high for 5.6 ms per cycle. Duty cycle? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A hobby servo maps 1.0 ms → 0° and 2.0 ms → 180°. Pulse width for 94°? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">16</span> Answer all parts.

<span class="xp">(a)</span> A hobby servo maps 1.0 ms → 0° and 2.0 ms → 180°. Pulse width for 2°? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 1000 Hz PWM signal is high for 0.54 ms per cycle. Duty cycle? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A hobby servo maps 1.0 ms → 0° and 2.0 ms → 180°. Pulse width for 79°? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">17</span> Answer all parts.

<span class="xp">(a)</span> 48 counts per revolution. The encoder has counted 897. Shaft angle turned? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 48 counts per revolution. The encoder has counted 45626. Shaft angle turned? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> An encoder has 48 lines (CPR). Angular resolution? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> Answer all parts.

<span class="xp">(a)</span> An encoder has 1024 lines (CPR). Angular resolution? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 8192 counts/rev. 1179 counts arrive in 20 ms. Speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 1024 counts/rev. 333 counts arrive in 100 ms. Speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">19</span> Answer all parts.

<span class="xp">(a)</span> 500 counts/rev. 1606 counts arrive in 100 ms. Speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An encoder has 1024 lines (CPR), read in 4× quadrature. Angular resolution? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 4096 counts per revolution. The encoder has counted 882. Shaft angle turned? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">20</span> Answer all parts.

<span class="xp">(a)</span> 4096 counts/rev. 1976 counts arrive in 20 ms. Speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> 1024 counts per revolution. The encoder has counted 26659. Shaft angle turned? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> 12 counts/rev. 656 counts arrive in 10 ms. Speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">21</span> Answer all parts.

<span class="xp">(a)</span> An LDR (now 50 kΩ) is the lower leg of a divider with a 4.7 kΩ fixed resistor on top, from 3.3 V. Voltage at the ADC pin? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An LDR (now 5 kΩ) is the lower leg of a divider with a 10 kΩ fixed resistor on top, from 5 V. Voltage at the ADC pin? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A TMP36 outputs 0.5 V at 0 °C plus 10 mV/°C. A 10-bit ADC (3.3 V reference) reads 332. Temperature? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">22</span> Answer all parts.

<span class="xp">(a)</span> A 300° potentiometer is read by a 10-bit ADC (0–5 V full range). Reading = 597. Angle? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An LDR (now 10 kΩ) is the lower leg of a divider with a 4.7 kΩ fixed resistor on top, from 3.3 V. Voltage at the ADC pin? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A TMP36 outputs 0.5 V at 0 °C plus 10 mV/°C. A 10-bit ADC (3.3 V reference) reads 261. Temperature? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">23</span> Answer all parts.

<span class="xp">(a)</span> A TMP36 outputs 0.5 V at 0 °C plus 10 mV/°C. A 12-bit ADC (3.3 V reference) reads 1161. Temperature? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An LDR (now 20 kΩ) is the lower leg of a divider with a 1 kΩ fixed resistor on top, from 3.3 V. Voltage at the ADC pin? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A TMP36 outputs 0.5 V at 0 °C plus 10 mV/°C. A 10-bit ADC (5 V reference) reads 158. Temperature? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">24</span> Answer all parts.

<span class="xp">(a)</span> A 270° potentiometer is read by a 12-bit ADC (0–5 V full range). Reading = 641. Angle? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An LDR (now 10 kΩ) is the lower leg of a divider with a 1 kΩ fixed resistor on top, from 5 V. Voltage at the ADC pin? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> An LDR (now 50 kΩ) is the lower leg of a divider with a 10 kΩ fixed resistor on top, from 3.3 V. Voltage at the ADC pin? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">25</span> Answer all parts.

<span class="xp">(a)</span> PID: K~p~ = 4.9, K~i~ = 0.7, K~d~ = 0.64. Error e = 3.4, integral ∫e = 3.9, derivative ė = 1.4. Controller output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> PID: K~p~ = 3.5, K~i~ = 1.2, K~d~ = 0.27. Error e = -4.3, integral ∫e = -1.9, derivative ė = 1.9. Controller output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> PID: K~p~ = 1.6, K~i~ = 0.9, K~d~ = 0.7. Error e = -0.4, integral ∫e = -8.8, derivative ė = -4.3. Controller output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">26</span> Answer all parts.

<span class="xp">(a)</span> PID: K~p~ = 2, K~i~ = 1.6, K~d~ = 0.87. Error e = -3.9, integral ∫e = -12.5, derivative ė = -4.1. Controller output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> PID: K~p~ = 3.3, K~i~ = 1.4, K~d~ = 0.68. Error e = 2.8, integral ∫e = -4.2, derivative ė = 4.7. Controller output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> PID: K~p~ = 3.9, K~i~ = 1.2, K~d~ = 0.69. Error e = -9.7, integral ∫e = -12.6, derivative ė = -0.6. Controller output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">27</span> Answer all parts.

<span class="xp">(a)</span> PID: K~p~ = 3.6, K~i~ = 1.8, K~d~ = 0.88. Error e = -4.2, integral ∫e = 16.2, derivative ė = 2.4. Controller output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> PID: K~p~ = 4.9, K~i~ = 0.6, K~d~ = 0.47. Error e = -9.8, integral ∫e = 9.2, derivative ė = -2.5. Controller output? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> PID: K~p~ = 2.9, K~i~ = 1.9, K~d~ = 0.37. Error e = 0, integral ∫e = -8.9, derivative ė = 1.1. Controller output? <span class="xm">[2]</span>
> [!answerlines|3]
>
