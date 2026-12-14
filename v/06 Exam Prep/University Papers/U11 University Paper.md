---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
page: "paper"
paper: "U11"
marks: 100
type: "unipaper"
markscheme: "U11 Model Answers"
chapters: [44, 45, 46, 47, 48, 49]
tags: ["oc/unipaper"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U11"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U11 Model Answers.md", "Model answers", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] U11 · University-style examination in Robotics
> **Part 2: Chapters 44–49** · source: *Lynch & Park, Modern Robotics*
> Duration: **3 h** · Sections A and B: **100 marks** · Section C: extension (not in the total)
>
> **Instructions to candidates**
> - Answer **all** questions in Sections A and B.
> - **Section A** (16 marks): choose one answer for each question.
> - **Section B** (84 marks): structured questions. Show all working and state units.
> - **Section C**: longer university-level problems on the same material, for stretch.
> - The number of marks for each part is shown in brackets [ ]. Calculators and the [[Formula and Data Sheet]] are permitted.
>
> Type your answers into the boxes: the paper marks itself against the [[U11 Model Answers|model answers]]. You can change any mark, or switch to self-marking.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "06 Exam Prep/University Papers/U11 University Paper.md", "code": "U11", "mins": 180, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 1], [15, 1], [16, 1], [17, 8], [18, 8], [19, 8], [20, 8], [21, 7], [22, 7], [23, 8], [24, 8], [25, 8], [26, 8], [27, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "06 Exam Prep/University Papers/U11 University Paper.md", "ms": "06 Exam Prep/University Papers/U11 Model Answers.md", "code": "U11", "marks": 100})
```

## Section A

You should spend a maximum of 20 minutes on this section. Each of the 16 questions is worth 1 mark.

<span class="xq">1</span> Planar form closure needs at least: <span class="xch">Ch 48</span>

> [!mcq|c2]
> - **A** 2 contacts
> - **B** 3 contacts
> - **C** 4 contacts
> - **D** 7 contacts

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> Computed torque control relies on: <span class="xch">Ch 47</span>

> [!mcq|c2]
> - **A** a dynamic model
> - **B** only encoders
> - **C** integral action only
> - **D** no feedback

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> A 100:1 gearbox multiplies rotor inertia seen at the joint by: <span class="xch">Ch 44</span>

> [!mcq|c2]
> - **A** 100
> - **B** 10
> - **C** 10 000
> - **D** 1

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> Dijkstra's algorithm equals A* with: <span class="xch">Ch 46</span>

> [!mcq|c2]
> - **A** h = g
> - **B** h = 0
> - **C** g = 0
> - **D** h = ∞

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> Shortest paths for a forward-only car-like robot are: <span class="xch">Ch 49</span>

> [!mcq|c2]
> - **A** straight lines
> - **B** Dubins curves
> - **C** Reeds–Shepp curves
> - **D** spirals

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> For cubic time scaling, maximum ṡ occurs at: <span class="xch">Ch 45</span>

> [!mcq|c2]
> - **A** t = 0
> - **B** t = T/2
> - **C** t = T
> - **D** t = T/4

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> Form closure: <span class="xch">Ch 48</span>

> [!mcq|c2]
> - **A** needs friction
> - **B** does not rely on friction
> - **C** needs two fingers only
> - **D** is weaker than force closure

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> Critical damping corresponds to: <span class="xch">Ch 47</span>

> [!mcq|c2]
> - **A** ζ = 0
> - **B** ζ = 0.5
> - **C** ζ = 1
> - **D** ζ = 2

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> The mass matrix M(θ) is: <span class="xch">Ch 44</span>

> [!mcq|c2]
> - **A** constant
> - **B** symmetric positive definite
> - **C** skew-symmetric
> - **D** singular

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> Which planner is best for many queries in the same environment? <span class="xch">Ch 46</span>

> [!mcq|c2]
> - **A** RRT
> - **B** PRM
> - **C** potential field
> - **D** bug algorithm

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">11</span> A robot that can move sideways instantly is: <span class="xch">Ch 49</span>

> [!mcq|c2]
> - **A** nonholonomic
> - **B** omnidirectional
> - **C** car-like
> - **D** unicycle

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">12</span> A trapezoidal profile with no coast phase is called: <span class="xch">Ch 45</span>

> [!mcq|c2]
> - **A** S-curve
> - **B** triangular
> - **C** quintic
> - **D** bang-bang free

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">13</span> Spatial form closure needs at least: <span class="xch">Ch 48</span>

> [!mcq|c2]
> - **A** 4
> - **B** 6
> - **C** 7
> - **D** 12

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">14</span> Increasing K_p without changing K_d usually: <span class="xch">Ch 47</span>

> [!mcq|c2]
> - **A** increases damping
> - **B** reduces ζ, more oscillation
> - **C** removes overshoot
> - **D** has no effect

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">15</span> Recursive Newton–Euler has computational cost: <span class="xch">Ch 44</span>

> [!mcq|c2]
> - **A** O(n)
> - **B** O(n²)
> - **C** O(n³)
> - **D** O(2ⁿ)

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">16</span> A path combined with a time scaling is a: <span class="xch">Ch 45</span>

> [!mcq|c2]
> - **A** configuration
> - **B** trajectory
> - **C** workspace
> - **D** screw

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B
Answer **all** questions. Show your working: method marks are given even if the final answer is wrong (ecf).

<span class="xq">17</span> **Trajectory Generation** (Chapter 45)

<span class="xp">(a)</span> A joint moves 0 → 90° in T = 2 s with cubic time scaling. Find the peak joint velocity. <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A trapezoidal profile (s: 0 → 1) uses v = 0.5 s⁻¹ and a = 1 s⁻². Find T and check feasibility. <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> Move 1.6 m with max speed 1.8 m/s and acceleration 1 m/s² (starting and ending at rest). Minimum move time? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> Move 2.4 m with max speed 1.6 m/s and acceleration 1.1 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">18</span> **Dynamics of Open Chains** (Chapter 44)

<span class="xp">(a)</span> The same pendulum must accelerate at 4 rad/s² at θ = 30°. Find the motor torque. <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A 2 kg point mass on a 0.5 m massless link is held at 30° from vertical. Find the holding torque (g = 9.81). <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A motor gives 0.37 N·m into a 30:1 gearbox, efficiency 60%. Output torque? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A single link of length 0.5 m and mass 0.3 kg (uniform) holds a 3.8 kg payload at its tip, at 60° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">19</span> **Grasping and Manipulation** (Chapter 48)

<span class="xp">(a)</span> A gripper squeezes a 1 kg block from both sides with μ = 0.4. Find the minimum squeeze force (g = 9.81). <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A contact has friction coefficient μ = 0.58. Friction cone half-angle? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A two-finger grasp needs a friction cone half-angle of at least 35° to force-close. Minimum μ? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A contact has friction coefficient μ = 0.53. Friction cone half-angle? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">20</span> **Robot Control** (Chapter 47)

<span class="xp">(a)</span> Find the 2% settling time for ζ = 0.5, ωₙ = 8 rad/s. <span class="xm">[1]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Choose K_p and K_d for ωₙ = 10 rad/s and ζ = 0.7. Find the overshoot. <span class="xm">[3]</span>
> [!answerlines|5]
>

<span class="xp">(c)</span> An LDR (now 20 kΩ) is the lower leg of a divider with a 1 kΩ fixed resistor on top, from 3.3 V. Voltage at the ADC pin? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> 48 counts per revolution. The encoder has counted 897. Shaft angle turned? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">21</span> **Motion Planning** (Chapter 46)

<span class="xp">(a)</span> A grid has 100 cells per dimension. How many cells for a 6-dof arm? <span class="xm">[1]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> An ultrasonic echo returns after 17.53 ms. Air at 14 °C (v ≈ 331.3 + 0.606T m/s). Distance to the object? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> An ultrasonic echo returns after 23.48 ms. Air at 25 °C (v ≈ 331.3 + 0.606T m/s). Distance to the object? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A planar 2R arm has L1 = 0.68 m and L2 = 0.31 m (full joint range). Outer workspace radius? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">22</span> **Wheeled Mobile Robots** (Chapter 49)

<span class="xp">(a)</span> A diff-drive has r = 0.05 m, wheel separation 0.4 m (d = 0.2), u_R = 12 rad/s, u_L = 8 rad/s. Find v and ω. <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> For the robot above, find the turning radius. <span class="xm">[1]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Robot at (0, 0) facing 0°. Track width 0.3 m. Left wheel moves 0.291 m, right wheel 0.321 m. New y? (use the midpoint heading) <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> Robot at (0, 0) facing 30°. Track width 0.2 m. Left wheel moves 0.444 m, right wheel 0.394 m. New y? (use the midpoint heading) <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">23</span> **Trajectory Generation** (Chapter 45)

<span class="xp">(a)</span> Cubic time scaling over T = 5.9 s. Peak |s̈| (at the start and end)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> Cubic time scaling over T = 4.1 s (rest to rest). Peak ṡ? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> Move 2.2 m with max speed 0.6 m/s and acceleration 1.9 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> Move 2.9 m with max speed 0.4 m/s and acceleration 3.5 m/s² (starting and ending at rest). Total move time? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">24</span> **Dynamics of Open Chains** (Chapter 44)

<span class="xp">(a)</span> A 20 mm lead screw (efficiency 90%) gets 0.16 N·m of torque. Thrust? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A single link of length 0.53 m and mass 1.3 kg (uniform) holds a 1.5 kg payload at its tip, at 60° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A single link of length 0.27 m and mass 2.6 kg (uniform) holds a 4.2 kg payload at its tip, at 60° above horizontal. Shoulder holding torque? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A 8 mm lead screw turns at 60 rpm. Linear speed? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">25</span> **Grasping and Manipulation** (Chapter 48)

<span class="xp">(a)</span> A contact has friction coefficient μ = 0.66. Friction cone half-angle? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A contact has friction coefficient μ = 0.89. Friction cone half-angle? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> A two-finger grasp needs a friction cone half-angle of at least 45° to force-close. Minimum μ? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> A contact has friction coefficient μ = 0.36. Friction cone half-angle? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">26</span> **Robot Control** (Chapter 47)

<span class="xp">(a)</span> 1024 counts per revolution. The encoder has counted 26659. Shaft angle turned? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> PID: K~p~ = 3.3, K~i~ = 1.4, K~d~ = 0.68. Error e = 2.8, integral ∫e = -4.2, derivative ė = 4.7. Controller output? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> PID: K~p~ = 2.9, K~i~ = 1.9, K~d~ = 0.37. Error e = 0, integral ∫e = -8.9, derivative ė = 1.1. Controller output? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(d)</span> PID: K~p~ = 3.9, K~i~ = 1.2, K~d~ = 0.69. Error e = -9.7, integral ∫e = -12.6, derivative ė = -0.6. Controller output? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xq">27</span> **Motion Planning** (Chapter 46)

<span class="xp">(a)</span> A planar 2R arm has L1 = 1 m and L2 = 0.61 m (full joint range). Inner workspace radius (the hole)? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(b)</span> A planar 2R arm (L1 = 0.86 m, L2 = 0.41 m, full range). Workspace area? <span class="xm">[2]</span>
> [!answerlines|4]
>

<span class="xp">(c)</span> Echo time for an object 267.2 cm away, air at 31 °C? <span class="xm">[2]</span>
> [!answerlines|4]
>

## Section C · University extension
Not part of the marks or the timer. Answer in full sentences and full working, then compare with the model answers.

<span class="xq">C1</span> *(Chapter 49: Odometry)* r = 0.1 m, d = 0.25 m. Encoders show Δθ_R = 2.0 rad, Δθ_L = 1.5 rad starting at (0, 0, 0). Estimate the new pose (small-step).
> [!answerlines|6]
>

<span class="xq">C2</span> *(Chapter 47: Gain design)* A joint (unit inertia model) must settle in 0.5 s without overshoot. Choose gains.
> [!answerlines|6]
>

<span class="xq">C3</span> *(Chapter 47: Impedance)* Pick impedance parameters for a robot that must feel soft to humans in the vertical direction.
> [!answerlines|6]
>
