---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U10"
marks: 100
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U10 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U10 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U10 Model Answers · Robotics · Part 1
> Sections A and B: maximum **100 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U10 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **B** | 1 | AO1.1 | T = e…e M. |
| 2 | **A** | 1 | AO1.1 | No translation. |
| 3 | **B** | 1 | AO1.1 | Two perpendicular revolutes. |
| 4 | **B** | 1 | AO1.1 | Load shared by legs. |
| 5 | **B** | 1 | AO1.1 | Elbow up and down. |
| 6 | **B** | 1 | AO1.1 | Lost direction. |
| 7 | **C** | 1 | AO1.1 | S¹ × S¹. |
| 8 | **C** | 1 | AO1.1 | a, α, d, θ. |
| 9 | **C** | 1 | AO1.1 | Standard inverse. |
| 10 | **B** | 1 | AO1.1 | 1 DOF rotation. |
| 11 | **C** | 1 | AO1.1 | Six actuated legs. |
| 12 | **A** | 1 | AO1.1 | Fully stretched. |
| 13 | **B** | 1 | AO1.1 | det J = L₁L₂sinθ₂. |
| 14 | **B** | 1 | AO1.1 | Configuration constraints. |
| 15 | **B** | 1 | AO1.1 | Linear velocity of the origin. |
| 16 | **A** | 1 | AO1.1 | Counter-clockwise. |

## Section B

### Question 17 · Chapter 39: Rigid-Body Motions
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | R = [ [0.866, −0.5, 0], [0.5, 0.866, 0], [0, 0, 1]] ✓ <br> R(2,0,0) = (1.732, 1.0, 0) ✓ | 2 | AO2.8 |  |
| 17 (b) | R(1,0,0) = (0, 1, 0) ✓ <br> p_s = (0, 1, 0) + (1, 2, 0) = (1, 3, 0) ✓ | 2 | AO2.8 |  |
| 17 (c) | correct method / substitution ✓ <br> -30 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Planar rotations add: -34 + 4 = -30° → -30° |
| 17 (d) | correct method / substitution ✓ <br> -2.414 ✓ | 2 | AO2.8 | ALLOW answers within 1%. p~A~ = R p~B~ + t = (5, -2.414) |

### Question 18 · Chapter 38: Configuration Space
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | dof = 3(6 − 1 − 7) + 7 ✓ <br> = 1 ✓ | 2 | AO2.8 |  |
| 18 (b) | Σf = 6×2 + 6×1 + 6×3 = 36 ✓ <br> dof = 6(14 − 1 − 18) + 36 ✓ <br> = 6 ✓ | 3 | AO2.8 |  |
| 18 (c) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 3(4 − 1 − 4) + 4 = 1 |
| 18 (d) | correct method / substitution ✓ <br> 1.091 m² ✓ | 2 | AO2.8 | ALLOW answers within 1%. Annulus: π((L1+L2)² − (L1−L2)²) = 4πL1L2 = 1.09 m² |

### Question 19 · Chapter 40: Forward Kinematics
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 19 (a) | x = 0.5cos30 + 0.3cos75 = 0.433 + 0.078 ✓ <br> x = 0.511 m ✓ <br> y = 0.25 + 0.290 = 0.540 m ✓ | 3 | AO2.8 |  |
| 19 (b) | ω₂ = (0, 0, 1), q₂ = (L₁, 0, 0) ✓ <br> v₂ = −ω × q = (0, −L₁, 0), so S₂ = (0,0,1, 0,−L₁,0) ✓ | 2 | AO2.8 |  |
| 19 (c) | correct method / substitution ✓ <br> -0.01474 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. x = L1cosθ1 + L2cos(θ1+θ2) = -0.0147; y = L1sinθ1 + L2sin(θ1+θ2) = 0.3962 |
| 19 (d) | correct method / substitution ✓ <br> 0.8125 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. x = L1cosθ1 + L2cos(θ1+θ2) = 0.8125; y = L1sinθ1 + L2sin(θ1+θ2) = 0.3443 |

### Question 20 · Chapter 42: Inverse Kinematics
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 20 (a) | cos θ₂ = (2 − 2)/2 = 0 ⇒ θ₂ = 90° ✓ <br> atan2(1,1) = 45°, atan2(1, 1 + 0) = 45° ✓ <br> θ₁ = 0° ✓ | 3 | AO2.8 |  |
| 20 (b) | correct method / substitution ✓ <br> 55 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. cos θ2 = (x² + y² − L1² − L2²)/(2L1L2) = 0.5736 → θ2 = 55° |
| 20 (c) | correct method / substitution ✓ <br> 0.47 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully folded: /L1 − L2/ = 0.47 m |
| 20 (d) | correct method / substitution ✓ <br> 0.86 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully stretched: L1 + L2 = 0.86 m |

### Question 21 · Chapter 37: Preview
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | correct method / substitution ✓ <br> 10.9 min ✓ | 2 | AO2.8 | ALLOW answers within 1%. 3270/5 = 654 s = 10.9 min (plus travel moves) |
| 21 (b) | correct method / substitution ✓ <br> 1.1 £ ✓ | 2 | AO2.8 | ALLOW answers within 1%. 44/1000 × 25 = £1.1 |
| 21 (c) | correct method / substitution ✓ <br> 3.22 £ ✓ | 2 | AO2.8 | ALLOW answers within 1%. 161/1000 × 20 = £3.22 |
| 21 (d) | correct method / substitution ✓ <br> 4.3 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 4 + 0.3 = 4.3 mm. Printers usually make holes slightly small, so test a coupon first. |

### Question 22 · Chapter 43: Kinematics of Closed Chains
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | p + b − a = (−0.5, 0, 1) ✓ <br> l = √(0.25 + 1) = 1.118 ✓ | 2 | AO2.8 |  |
| 22 (b) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 3(6 − 1 − 7) + 7 = 1 |
| 22 (c) | correct method / substitution ✓ <br> 3 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 3(8 − 1 − 9) + 9 = 3 |
| 22 (d) | correct method / substitution ✓ <br> 2 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 3(5 − 1 − 5) + 5 = 2 |

### Question 23 · Chapter 41: Velocity Kinematics and Statics
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | τ = JᵀF = [ [−1, 1], [−1, 0]](0, 10) ✓ <br> τ = (10, 0) N·m ✓ | 2 | AO2.8 |  |
| 23 (b) | J = [ [−1, −1], [1, 0]] ✓ <br> ẋ = −1 − 1 = −2 m/s ✓ <br> ẏ = 1 + 0 = 1 m/s ✓ | 3 | AO2.8 |  |
| 23 (c) | correct method / substitution ✓ <br> 0.3463 m/s ✓ | 2 | AO2.8 | ALLOW answers within 1%. J = [ [-0.214, 0.524], [0.846, 0.367]]; ẋ = 0.3463 m/s |
| 23 (d) | correct method / substitution ✓ <br> -0.03587 m/s ✓ | 2 | AO2.8 | ALLOW answers within 1%. J = [ [-0.469, -0.246], [1.201, 0.677]]; ẋ = -0.0359 m/s |

### Question 24 · Chapter 39: Rigid-Body Motions
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> -2.33 ✓ | 2 | AO2.8 | ALLOW answers within 1%. x' = x cos θ − y sin θ = -2.33; y' = x sin θ + y cos θ = 5.964 |
| 24 (b) | correct method / substitution ✓ <br> -4 ✓ | 2 | AO2.8 | ALLOW answers within 1%. x' = x cos θ − y sin θ = -1; y' = x sin θ + y cos θ = -4 |
| 24 (c) | correct method / substitution ✓ <br> 84 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Planar rotations add: -32 + 116 = 84° → 84° |
| 24 (d) | correct method / substitution ✓ <br> -4.899×10^-16^ ✓ | 2 | AO2.8 | ALLOW answers within 1%. x' = x cos θ − y sin θ = 4; y' = x sin θ + y cos θ = 0 |

### Question 25 · Chapter 38: Configuration Space
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 1.38 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully stretched: L1 + L2 = 1.38 m |
| 25 (b) | correct method / substitution ✓ <br> 0.05 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully folded: /L1 − L2/ = 0.05 m |
| 25 (c) | correct method / substitution ✓ <br> 6 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 6(7 − 1 − 6) + 6 = 6 |
| 25 (d) | correct method / substitution ✓ <br> 0.79 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully stretched: L1 + L2 = 0.79 m |

### Question 26 · Chapter 40: Forward Kinematics
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 26 (a) | correct method / substitution ✓ <br> 0.6947 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. φ = θ1 + θ2 + θ3 = -74°; x = 0.6947 m, y = -0.0215 m |
| 26 (b) | correct method / substitution ✓ <br> 0.6137 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. φ = θ1 + θ2 + θ3 = -53°; x = 0.4615 m, y = 0.6137 m |
| 26 (c) | correct method / substitution ✓ <br> 0.7808 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. φ = θ1 + θ2 + θ3 = 29°; x = 0.7808 m, y = 0.8981 m |
| 26 (d) | correct method / substitution ✓ <br> 44 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. φ = θ1 + θ2 + θ3 = 44°; x = 0.9982 m, y = 0.4978 m |

## Section C · Extension model answers

### C1 · Chapter 38
Why can a car parallel park even though it cannot move sideways?

> [!ms]- Model answer
> Its constraint is nonholonomic: it restricts instantaneous velocity but not reachable configurations. Sequences of forward/back and steering motions combine to produce net sideways displacement.

### C2 · Chapter 42
A 3R planar arm positions its tip in 2D. Explain why there are infinitely many IK solutions and how one is chosen.

> [!ms]- Model answer
> 3 joints for 2 task coordinates leaves 1 dof of redundancy — a one-parameter family of solutions (self-motion). Choose via a secondary goal: minimum joint motion (pseudoinverse), avoiding limits or obstacles, or fixing the tool orientation.

### C3 · Chapter 38
Describe the C-space of (a) a rotating door, (b) a 2R arm, (c) a point on a table, (d) a planar rigid body.

> [!ms]- Model answer
> (a) S¹; (b) T²; (c) ℝ² (or a bounded region); (d) ℝ² × S¹.
