---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U12"
marks: 100
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U12 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U12 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U12 Model Answers · Robotics · Synoptic
> Sections A and B: maximum **100 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U12 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **B** | 1 | AO1.1 | Robot description XML. |
| 2 | **B** | 1 | AO1.1 | Leg lengths from pose. |
| 3 | **B** | 1 | AO1.1 | tan⁻¹1. |
| 4 | **B** | 1 | AO1.1 | 3 rotation + 3 translation. |
| 5 | **B** | 1 | AO1.1 | Geometry of motion. |
| 6 | **B** | 1 | AO1.1 | Definition. |
| 7 | **B** | 1 | AO1.1 | 6(7−1−6)+6. |
| 8 | **B** | 1 | AO1.1 | τ from motion. |
| 9 | **B** | 1 | AO1.1 | √64. |
| 10 | **B** | 1 | AO1.1 | Opposite of FK. |
| 11 | **B** | 1 | AO1.1 | J⁻¹ blows up. |
| 12 | **B** | 1 | AO1.1 | ω = 0. |
| 13 | **B** | 1 | AO1.1 | Max/min acceleration. |
| 14 | **B** | 1 | AO1.1 | Fully stretched. |
| 15 | **D** | 1 | AO1.1 | Polynomial degree 40. |
| 16 | **B** | 1 | AO1.1 | 3(4−1−4)+4 = 1. |

## Section B

### Question 17 · Chapter 38: Configuration Space
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | correct method / substitution ✓ <br> 0.86 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully stretched: L1 + L2 = 0.86 m |
| 17 (b) | correct method / substitution ✓ <br> 0.07 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully folded: /L1 − L2/ = 0.07 m |
| 17 (c) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 3(6 − 1 − 7) + 7 = 1 |
| 17 (d) | correct method / substitution ✓ <br> 2 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 3(5 − 1 − 5) + 5 = 2 |

### Question 18 · Chapter 39: Rigid-Body Motions
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | correct method / substitution ✓ <br> -17 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Planar rotations add: 50 + -67 = -17° → -17° |
| 18 (b) | correct method / substitution ✓ <br> -5 ✓ | 2 | AO2.8 | ALLOW answers within 1%. p~A~ = R p~B~ + t = (2, -5) |
| 18 (c) | correct method / substitution ✓ <br> -1.586 ✓ | 2 | AO2.8 | ALLOW answers within 1%. p~A~ = R p~B~ + t = (-0.828, -1.586) |
| 18 (d) | correct method / substitution ✓ <br> -144 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Planar rotations add: 98 + 118 = 216° → -144° |

### Question 19 · Chapter 43: Kinematics of Closed Chains
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 19 (a) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 3(4 − 1 − 4) + 4 = 1 |
| 19 (b) | correct method / substitution ✓ <br> 3 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 3(4 − 1 − 3) + 3 = 3 |
| 19 (c) | correct method / substitution ✓ <br> 6 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 6(7 − 1 − 6) + 6 = 6 |
| 19 (d) | correct method / substitution ✓ <br> 6 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 6(14 − 1 − 18) + 36 = 6 |

### Question 20 · Chapter 40: Forward Kinematics
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 20 (a) | correct method / substitution ✓ <br> 4 ✓ | 2 | AO2.8 | ALLOW answers within 1%. p~A~ = R p~B~ + t = (4, -5) |
| 20 (b) | correct method / substitution ✓ <br> 0.5825 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. x = L1cosθ1 + L2cos(θ1+θ2) = 0.1346; y = L1sinθ1 + L2sin(θ1+θ2) = 0.5825 |
| 20 (c) | correct method / substitution ✓ <br> -0.6074 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. x = L1cosθ1 + L2cos(θ1+θ2) = 0.2516; y = L1sinθ1 + L2sin(θ1+θ2) = -0.6074 |
| 20 (d) | correct method / substitution ✓ <br> 33 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. φ = θ1 + θ2 + θ3 = 33°; x = 0.6357 m, y = 0.7362 m |

### Question 21 · Chapter 37: Preview
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | correct method / substitution ✓ <br> 63.7 min ✓ | 2 | AO2.8 | ALLOW answers within 1%. 57330 mm³ / 15 = 3820 s = 63.7 min |
| 21 (b) | correct method / substitution ✓ <br> 1060 g ✓ | 2 | AO2.8 | ALLOW answers within 1%. V = 13400 cm × 0.0638 cm² = 855 cm³; m = 1060 g |
| 21 (c) | correct method / substitution ✓ <br> 375.2 g ✓ | 2 | AO2.8 | ALLOW answers within 1%. V = 15000 cm × 0.0241 cm² = 361 cm³; m = 375 g |
| 21 (d) | correct method / substitution ✓ <br> 10.4 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 10 + 0.4 = 10.4 mm. Printers usually make holes slightly small, so test a coupon first. |

### Question 22 · Chapter 42: Inverse Kinematics
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | correct method / substitution ✓ <br> 0.79 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully stretched: L1 + L2 = 0.79 m |
| 22 (b) | correct method / substitution ✓ <br> 5 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. θ1 = atan2(y, x) − atan2(L2 sin θ2, L1 + L2 cos θ2) = 5° |
| 22 (c) | correct method / substitution ✓ <br> 29 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. cos θ2 = (x² + y² − L1² − L2²)/(2L1L2) = 0.8746 → θ2 = 29° |
| 22 (d) | correct method / substitution ✓ <br> 101 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. cos θ2 = (x² + y² − L1² − L2²)/(2L1L2) = -0.1908 → θ2 = 101° |

### Question 23 · Chapter 46: Motion Planning
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | correct method / substitution ✓ <br> 418.6 cm ✓ | 2 | AO2.8 | ALLOW answers within 1%. v = 338 m/s; d = vt/2 = 419 cm (halve because it's a round trip) |
| 23 (b) | correct method / substitution ✓ <br> 399 cm ✓ | 2 | AO2.8 | ALLOW answers within 1%. v = 336 m/s; d = vt/2 = 399 cm (halve because it's a round trip) |
| 23 (c) | correct method / substitution ✓ <br> 2.243 m² ✓ | 2 | AO2.8 | ALLOW answers within 1%. Annulus: π((L1+L2)² − (L1−L2)²) = 4πL1L2 = 2.24 m² |
| 23 (d) | correct method / substitution ✓ <br> 5.259 m² ✓ | 2 | AO2.8 | ALLOW answers within 1%. Annulus: π((L1+L2)² − (L1−L2)²) = 4πL1L2 = 5.26 m² |

### Question 24 · Chapter 49: Wheeled Mobile Robots
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> 83.33 min ✓ | 2 | AO2.8 | ALLOW answers within 1%. t = Ah/I = 1.39 h = 83.3 min |
| 24 (b) | correct method / substitution ✓ <br> 231 min ✓ | 2 | AO2.8 | ALLOW answers within 1%. 2.2 × 0.7/0.4 h = 231 min |
| 24 (c) | correct method / substitution ✓ <br> 0.84 m/s ✓ | 2 | AO2.8 | ALLOW answers within 1%. v~R~ = ω(R + b/2) = 0.84 m/s |
| 24 (d) | correct method / substitution ✓ <br> 0.369 N·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. F = ma = 14.8 N; per wheel 7.38 N × r (0.05 m) = 0.369 N·m |

### Question 25 · Chapter 44: Dynamics of Open Chains
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 5 µm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 8 mm / 1600 = 5 µm |
| 25 (b) | correct method / substitution ✓ <br> 238.1 rpm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 12700/3200 rev/s × 60 = 238 rpm |
| 25 (c) | correct method / substitution ✓ <br> 75.1 N·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. T~out~ = T × ratio × η = 75.1 N·m |
| 25 (d) | correct method / substitution ✓ <br> 131.3 rpm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 3500/1600 rev/s × 60 = 131 rpm |

### Question 26 · Chapter 48: Grasping and Manipulation
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 26 (a) | correct method / substitution ✓ <br> 36.87 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. α = tan⁻¹μ = 36.9° |
| 26 (b) | correct method / substitution ✓ <br> 31.38 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. α = tan⁻¹μ = 31.4° |
| 26 (c) | correct method / substitution ✓ <br> 42.92 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. α = tan⁻¹μ = 42.9° |

### Question 27 · Chapter 41: Velocity Kinematics and Statics
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 27 (a) | correct method / substitution ✓ <br> 0.2428 ✓ | 2 | AO2.8 | ALLOW answers within 1%. det J = L1L2 sin θ2 = 0.2428. Zero at θ2 = 0° or 180° (singular). |
| 27 (b) | correct method / substitution ✓ <br> 0.4506 m/s ✓ | 2 | AO2.8 | ALLOW answers within 1%. J = [ [-0.687, -0.216], [0.865, 0.36]]; ẋ = 0.4506 m/s |
| 27 (c) | correct method / substitution ✓ <br> -5.213 N·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. τ = Jᵀ F → τ~2~ = -5.213 N·m |

## Section C · Extension model answers

### C1 · Chapter 46
On a 4-connected grid, explain why Manhattan distance is admissible.

> [!ms]- Model answer
> Each move changes x or y by one cell at cost one, so any path needs at least |Δx| + |Δy| moves; the heuristic never exceeds true cost.

### C2 · Chapter 49
Choose a base for (a) a warehouse robot in tight aisles, (b) an outdoor delivery robot, (c) a lawn mower.

> [!ms]- Model answer
> (a) omnidirectional/mecanum for sideways moves; (b) diff-drive or car-like for robustness on rough ground; (c) diff-drive for simple, tight turns.

### C3 · Chapter 43
Compare serial and parallel robots for (a) workspace, (b) stiffness, (c) FK, (d) IK.

> [!ms]- Model answer
> (a) serial larger; (b) parallel stiffer; (c) serial FK easy, parallel FK hard; (d) serial IK hard, parallel IK easy.
