---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-xpaper"]
chapter: 49
page: "paper"
paper: "ER49"
marks: 100
type: "paper"
markscheme: "49 Mark Scheme"
chapters: [49]
tags: ["oc/paper", "oc/ch49"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 49"]]})
```

> [!tabs]
> [[49 Source Notes|Source]] [[49 Simple Notes|Simple]] [[49 Trainers|Trainers]] [[49 Derivations|Derivs]] [[49 Flashcards|Flashcards]] [[49 Practice Questions|Questions]] **Paper** [[49 Definitions|Defs]] [[49 Equations|Eqns]] [[48 Exam Paper|◀ 48]] [[50 Exam Paper|50 ▶]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["01 Chapters/49 Wheeled Mobile Robots/49 Mark Scheme.md", "Mark scheme", "✅"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!paper] ER49 · EngRev practice paper
> **Chapter 49: Wheeled Mobile Robots**
> Time allowed: **2 h 15 min** · Total: **100 marks**
>
> **Instructions**
> - Answer **all** the questions.
> - Section A: write the letter of the correct answer. Section B: answer in the spaces provided.
> - The number of marks for each question is shown in brackets [ ].
> - You may use a calculator and the [[Formula and Data Sheet]].
>
> When you finish, mark it with [[49 Mark Scheme]] and log your score and mistakes in [[Exam Prep]].

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/timer", {"paper": "01 Chapters/49 Wheeled Mobile Robots/49 Exam Paper.md", "code": "ER49", "mins": 135, "qs": [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [13, 1], [14, 3], [15, 6], [16, 6], [17, 6], [18, 6], [19, 6], [20, 6], [21, 6], [22, 6], [23, 6], [24, 6], [25, 6], [26, 6], [27, 6], [28, 6]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/xmark", {"paper": "01 Chapters/49 Wheeled Mobile Robots/49 Exam Paper.md", "ms": "01 Chapters/49 Wheeled Mobile Robots/49 Mark Scheme.md", "code": "ER49", "marks": 100})
```

## Section A

You should spend a maximum of 20 minutes on this section.

<span class="xq">1</span> A robot that can move sideways instantly is:

> [!mcq|c2]
> - **A** nonholonomic
> - **B** omnidirectional
> - **C** car-like
> - **D** unicycle

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">2</span> Both wheels of a diff-drive spin at the same speed forward. The robot:

> [!mcq|c2]
> - **A** turns
> - **B** drives straight
> - **C** spins on the spot
> - **D** stops

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">3</span> Wheels spin equal and opposite. The robot:

> [!mcq|c2]
> - **A** drives straight
> - **B** spins on the spot
> - **C** stops
> - **D** moves sideways

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">4</span> A car's constraint against sideways motion is:

> [!mcq|c2]
> - **A** holonomic
> - **B** nonholonomic
> - **C** a joint limit
> - **D** a singularity

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">5</span> Odometry error over time tends to:

> [!mcq|c2]
> - **A** decrease
> - **B** stay constant
> - **C** grow
> - **D** vanish

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">6</span> Shortest paths for a forward-only car-like robot are:

> [!mcq|c2]
> - **A** straight lines
> - **B** Dubins curves
> - **C** Reeds–Shepp curves
> - **D** spirals

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">7</span> Mecanum wheel rollers are mounted at…

> [!mcq|c2]
> - **A** 45° to the wheel axis
> - **B** 90° to the wheel axis
> - **C** 0°
> - **D** Random angles

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">8</span> Which robot can move sideways instantly?

> [!mcq|c2]
> - **A** Mecanum-wheel (omnidirectional) robot
> - **B** Differential drive
> - **C** Car-like robot
> - **D** Unicycle

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">9</span> How many independent velocities does an omnidirectional planar chassis have?

> [!mcq|c2]
> - **A** 3 (ẋ, ẏ, φ̇)
> - **B** 2
> - **C** 1
> - **D** 6

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">10</span> Can a car-like robot reach any position and heading in an open plane?

> [!mcq|c2]
> - **A** Yes, by manoeuvring (like parallel parking)
> - **B** No, never
> - **C** Only forwards
> - **D** Only with omni wheels

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">11</span> A differential-drive robot is…

> [!mcq|c2]
> - **A** Nonholonomic: it can't slide sideways
> - **B** Holonomic
> - **C** Unable to turn on the spot
> - **D** A legged robot

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">12</span> A unicycle model has inputs…

> [!mcq|c2]
> - **A** Forward speed and turning rate
> - **B** Three wheel speeds
> - **C** Joint torques
> - **D** Steering angle only

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

<span class="xq">13</span> A nonholonomic constraint restricts…

> [!mcq|c2]
> - **A** Velocities, not reachable positions
> - **B** Positions directly
> - **C** Mass
> - **D** Battery life

<div class="xans">Your answer <span class="xbox"></span><span class="xm">[1]</span></div>

## Section B

<span class="xq">14</span> Answer all parts.

<span class="xp">(a)</span> A diff-drive has r = 0.05 m, wheel separation 0.4 m (d = 0.2), u_R = 12 rad/s, u_L = 8 rad/s. Find v and ω. <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> For the robot above, find the turning radius. <span class="xm">[1]</span>
> [!answerlines|3]
>

<span class="xq">15</span> Answer all parts.

<span class="xp">(a)</span> A 7.6 kg robot with 2 driven 100 mm wheels must accelerate at 0.5 m/s². Torque per wheel (ignore friction)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 16.4 kg robot with 2 driven 100 mm wheels must accelerate at 0.9 m/s². Torque per wheel (ignore friction)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 40 mm wheel spins at 340 rpm. Robot speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">16</span> Answer all parts.

<span class="xp">(a)</span> What wheel speed gives 1.1 m/s with 100 mm wheels? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> What wheel speed gives 1.7 m/s with 65 mm wheels? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> What wheel speed gives 1.6 m/s with 65 mm wheels? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">17</span> Answer all parts.

<span class="xp">(a)</span> A 5.5 kg robot with 4 driven 80 mm wheels must accelerate at 0.6 m/s². Torque per wheel (ignore friction)? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> What wheel speed gives 0.7 m/s with 40 mm wheels? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> What wheel speed gives 0.3 m/s with 65 mm wheels? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">18</span> Answer all parts.

<span class="xp">(a)</span> A 80 mm wheel spins at 580 rpm. Robot speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 40 mm wheel spins at 520 rpm. Robot speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> What wheel speed gives 1.8 m/s with 80 mm wheels? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">19</span> Answer all parts.

<span class="xp">(a)</span> Energy in a 7.4 V 1 Ah LiPo? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Energy in a 7.4 V 3 Ah LiPo? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 5 Ah battery supplies 6 A on average. Ideal runtime? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">20</span> Answer all parts.

<span class="xp">(a)</span> A 10 Ah battery supplies 7.2 A on average. Ideal runtime? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 10 Ah battery supplies 1.4 A on average. Ideal runtime? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 10 Ah pack should only be used to 80% depth of discharge. Runtime at 2.5 A? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">21</span> Answer all parts.

<span class="xp">(a)</span> A 10 Ah battery supplies 0.4 A on average. Ideal runtime? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A 1 Ah battery supplies 2.2 A on average. Ideal runtime? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 10 Ah pack should only be used to 80% depth of discharge. Runtime at 6.7 A? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">22</span> Answer all parts.

<span class="xp">(a)</span> Energy in a 11.1 V 3 Ah LiPo? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Energy in a 14.8 V 10 Ah LiPo? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> A 2.2 Ah pack should only be used to 70% depth of discharge. Runtime at 0.4 A? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">23</span> Answer all parts.

<span class="xp">(a)</span> A diff-drive robot (track 0.15 m) drives a circle of radius 1.3 m at 0.4 rad/s. Outer (right, turning left) wheel speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A diff-drive robot (track 0.15 m) drives a circle of radius 1.3 m at 1.2 rad/s. Outer (right, turning left) wheel speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Diff-drive robot: left wheel 0.94 m/s, right wheel 0.18 m/s, track width 0.3 m. Forward speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">24</span> Answer all parts.

<span class="xp">(a)</span> Diff-drive robot: left wheel 0.72 m/s, right wheel 0.87 m/s, track width 0.15 m. Forward speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A diff-drive robot (track 0.4 m) drives a circle of radius 2.6 m at 0.3 rad/s. Outer (right, turning left) wheel speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Diff-drive robot: left wheel -0.45 m/s, right wheel 0.24 m/s, track width 0.3 m. Forward speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">25</span> Answer all parts.

<span class="xp">(a)</span> A diff-drive robot (track 0.4 m) drives a circle of radius 2.2 m at 1.3 rad/s. Outer (right, turning left) wheel speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Diff-drive robot: left wheel -0.38 m/s, right wheel -0.26 m/s, track width 0.4 m. Turn rate? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Diff-drive robot: left wheel 0.93 m/s, right wheel 0.4 m/s, track width 0.3 m. Forward speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">26</span> Answer all parts.

<span class="xp">(a)</span> Diff-drive robot: left wheel -0.46 m/s, right wheel 0.09 m/s, track width 0.15 m. Forward speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> A diff-drive robot (track 0.2 m) drives a circle of radius 1.3 m at 0.3 rad/s. Outer (right, turning left) wheel speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Diff-drive robot: left wheel 0.32 m/s, right wheel -0.15 m/s, track width 0.25 m. Forward speed? <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">27</span> Answer all parts.

<span class="xp">(a)</span> Robot at (0, 0) facing 90°. Track width 0.25 m. Left wheel moves 0.32 m, right wheel 0.184 m. New x? (use the midpoint heading) <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Robot at (0, 0) facing 45°. Track width 0.2 m. Left wheel moves 0.235 m, right wheel 0.182 m. New heading θ (°)? (use the midpoint heading) <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Robot at (0, 0) facing 45°. Track width 0.2 m. Left wheel moves 0.325 m, right wheel 0.273 m. New y? (use the midpoint heading) <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xq">28</span> Answer all parts.

<span class="xp">(a)</span> Robot at (0, 0) facing 0°. Track width 0.25 m. Left wheel moves 0.06 m, right wheel 0.45 m. New heading θ (°)? (use the midpoint heading) <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(b)</span> Robot at (0, 0) facing 45°. Track width 0.3 m. Left wheel moves 0.411 m, right wheel 0.354 m. New heading θ (°)? (use the midpoint heading) <span class="xm">[2]</span>
> [!answerlines|3]
>

<span class="xp">(c)</span> Robot at (0, 0) facing 30°. Track width 0.25 m. Left wheel moves 0.086 m, right wheel 0.091 m. New y? (use the midpoint heading) <span class="xm">[2]</span>
> [!answerlines|3]
>
