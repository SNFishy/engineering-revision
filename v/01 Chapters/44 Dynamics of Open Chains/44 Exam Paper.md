---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 44
page: "paper"
paper: "ER44"
marks: 101
type: "paper"
markscheme: "44 Mark Scheme"
chapters: [44]
tags: ["oc/paper", "oc/ch44"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 44"]]})
```

> [!tabs]
> [[44 Source Notes|Source]] [[44 Simple Notes|Simple]] [[44 Trainers|Trainers]] [[44 Derivations|Derivs]] [[44 Flashcards|Flashcards]] [[44 Practice Questions|Questions]] **Paper** [[44 Definitions|Defs]] [[44 Equations|Eqns]] [[43 Exam Paper|◀ 43]] [[45 Exam Paper|45 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/44 Dynamics of Open Chains/44 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER44 · EngRev practice paper
> **Chapter 44: Dynamics of Open Chains**
> Time allowed: **2 h 15 min** · Total: **101 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[44 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/44 Dynamics of Open Chains/44 Exam Paper.md", "code": "ER44", "mins": 135, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 4], [9, 6], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6], [15, 6], [16, 6], [17, 6], [18, 6], [19, 6], [20, 6], [21, 6], [22, 6], [23, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/44 Dynamics of Open Chains/44 Exam Paper.md", "ms": "01 Chapters/44 Dynamics of Open Chains/44 Mark Scheme.md", "code": "ER44", "marks": 101})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> The Lagrangian is:

> [!mcq|c2]
> - **A** K + P
> - **B** K − P
> - **C** P − K
> - **D** K × P

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> The mass matrix M(θ) is:

> [!mcq|c2]
> - **A** constant
> - **B** symmetric positive definite
> - **C** skew-symmetric
> - **D** singular

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> Coriolis and centripetal terms depend on:

> [!mcq|c2]
> - **A** joint torques
> - **B** products of joint velocities
> - **C** gravity only
> - **D** accelerations only

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> Computing joint torques for a desired trajectory is:

> [!mcq|c2]
> - **A** forward dynamics
> - **B** inverse dynamics
> - **C** kinematics
> - **D** planning

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> Recursive Newton–Euler has computational cost:

> [!mcq|c2]
> - **A** O(n)
> - **B** O(n²)
> - **C** O(n³)
> - **D** O(2ⁿ)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> A 100:1 gearbox multiplies rotor inertia seen at the joint by:

> [!mcq|c2]
> - **A** 100
> - **B** 10
> - **C** 10 000
> - **D** 1

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> A pendulum (θ from vertical) has gravity torque:

> [!mcq|c2]
> - **A** mgL cos θ
> - **B** mgL sin θ
> - **C** mgL
> - **D** zero always

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">8</span> Answer all parts.

<span class="xp">(a)</span> A 2 kg point mass on a 0.5 m massless link is held at 30° from vertical. Find the holding torque (g = 9.81). <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> The same pendulum must accelerate at 4 rad/s² at θ = 30°. Find the motor torque. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">9</span> Answer all parts.

<span class="xp">(a)</span> A single link of length 0.43 m and mass 3.9 kg (uniform) holds a 0.6 kg payload at its tip, at 45° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A single link of length 0.53 m and mass 1.3 kg (uniform) holds a 1.5 kg payload at its tip, at 60° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A single link of length 0.27 m and mass 2.1 kg (uniform) holds a 3.3 kg payload at its tip, at 60° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">10</span> Answer all parts.

<span class="xp">(a)</span> A single link of length 0.23 m and mass 1.7 kg (uniform) holds a 3.5 kg payload at its tip, at 0° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A single link of length 0.66 m and mass 2.6 kg (uniform) holds a 0.3 kg payload at its tip, at 45° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A single link of length 0.27 m and mass 2.6 kg (uniform) holds a 4.2 kg payload at its tip, at 60° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">11</span> Answer all parts.

<span class="xp">(a)</span> A single link of length 0.74 m and mass 3.2 kg (uniform) holds a 2.4 kg payload at its tip, at 0° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A single link of length 0.5 m and mass 0.3 kg (uniform) holds a 3.8 kg payload at its tip, at 60° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A single link of length 0.72 m and mass 1.8 kg (uniform) holds a 1.4 kg payload at its tip, at 30° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">12</span> Answer all parts.

<span class="xp">(a)</span> A single link of length 0.68 m and mass 2.7 kg (uniform) holds a 3.8 kg payload at its tip, at 60° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A single link of length 0.86 m and mass 3.9 kg (uniform) holds a 2.9 kg payload at its tip, at 60° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A single link of length 0.37 m and mass 2.4 kg (uniform) holds a 2 kg payload at its tip, at 60° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">13</span> Answer all parts.

<span class="xp">(a)</span> A 7500 rpm motor drives a 298:1 gearbox. Output speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 3000 rpm motor drives a 100:1 gearbox. Output speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Mechanical output power of a motor giving 0.37 N·m at 3000 rpm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">14</span> Answer all parts.

<span class="xp">(a)</span> Mechanical output power of a motor giving 0.39 N·m at 6000 rpm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 10500 rpm motor drives a 50:1 gearbox. Output speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A motor gives 0.42 N·m into a 298:1 gearbox, efficiency 60%. Output torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">15</span> Answer all parts.

<span class="xp">(a)</span> A 5500 rpm motor drives a 150:1 gearbox. Output speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Mechanical output power of a motor giving 0.47 N·m at 4500 rpm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Mechanical output power of a motor giving 0.1 N·m at 6500 rpm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">16</span> Answer all parts.

<span class="xp">(a)</span> Mechanical output power of a motor giving 0.36 N·m at 10500 rpm? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A motor gives 0.37 N·m into a 30:1 gearbox, efficiency 60%. Output torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A motor gives 0.14 N·m into a 100:1 gearbox, efficiency 60%. Output torque? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">17</span> Answer all parts.

<span class="xp">(a)</span> A 1.8° stepper (1/8 microstepping) drives a lead screw with 8 mm lead. Linear resolution per microstep? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 0.9° stepper with 1/1 microstepping. Microsteps per revolution? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 1.8° stepper with 1/8 microstepping. Microsteps per revolution? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> Answer all parts.

<span class="xp">(a)</span> A 15° stepper at 1/1 microstepping gets 4900 step pulses per second. Speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 1.8° stepper at 1/16 microstepping gets 12700 step pulses per second. Speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 7.5° stepper at 1/16 microstepping gets 4000 step pulses per second. Speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">19</span> Answer all parts.

<span class="xp">(a)</span> A 7.5° stepper with 1/16 microstepping. Microsteps per revolution? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 0.9° stepper at 1/4 microstepping gets 3500 step pulses per second. Speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 0.9° stepper (1/4 microstepping) drives a lead screw with 2 mm lead. Linear resolution per microstep? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">20</span> Answer all parts.

<span class="xp">(a)</span> A 7.5° stepper at 1/1 microstepping gets 16700 step pulses per second. Speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 0.9° stepper (1/8 microstepping) drives a lead screw with 8 mm lead. Linear resolution per microstep? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 1.8° stepper at 1/2 microstepping gets 600 step pulses per second. Speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">21</span> Answer all parts.

<span class="xp">(a)</span> A lead screw has 4 mm pitch and 2 starts. Lead? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 16 mm lead screw (efficiency 40%) gets 0.93 N·m of torque. Thrust? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 10 mm lead screw (efficiency 30%) gets 1.24 N·m of torque. Thrust? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">22</span> Answer all parts.

<span class="xp">(a)</span> A lead screw has 1 mm pitch and 1 start. Lead? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 8 mm lead screw turns at 60 rpm. Linear speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 32 mm lead screw (efficiency 90%) gets 1.1 N·m of torque. Thrust? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">23</span> Answer all parts.

<span class="xp">(a)</span> A lead screw has 1 mm pitch and 4 starts. Lead? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 8 mm lead screw turns at 120 rpm. Linear speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 20 mm lead screw (efficiency 90%) gets 0.16 N·m of torque. Thrust? <span class="xm">[2]</span>
> [!answerlines|3]
>
