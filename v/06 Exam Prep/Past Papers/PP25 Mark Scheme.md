---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "PP25"
marks: 61
type: "ms"
tags: ["oc/ms"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["Past Papers", "Past Papers"], [null, "PP25 Mark Scheme"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/Past Papers/PP25 Past Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] PP25 Mark Scheme · Robotics · Past Paper 1
> Maximum mark **61**. AO1 = knowledge and understanding, AO2 = application, AO3 = analysis and evaluation.
> **ALLOW** = accept this alternative · **DO NOT ALLOW** = reject · **IGNORE** = neither credit nor penalise · **ecf** = error carried forward · **/** = alternative wording.

## Section A

| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 1 | B | 1 | AO1.1 | Actuators lose control. |
| 2 | B | 1 | AO1.1 | Geometry + timing. |
| 3 | B | 1 | AO1.1 | Force ellipsoid is inverse. |
| 4 | A | 1 | AO1.1 | Linear in joints. |
| 5 | B | 1 | AO1.1 | Joint 1 axis does not move. |
| 6 | C | 1 | AO1.1 | S¹ × S¹. |
| 7 | D | 1 | AO1.1 | Polynomial degree 40. |
| 8 | B | 1 | AO1.1 | Geometry of motion. |
| 9 | B | 1 | AO1.1 | Fully stretched. |
| 10 | B | 1 | AO1.1 | v never reached. |

## Section B

### Question 11
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 11 (a) | correct method / substitution ✓ <br> 2.9 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. The beam removes kerf/2 each side, so draw 3 − 0.1 = 2.9 mm. |
| 11 (b) | correct method / substitution ✓ <br> 375.2 g ✓ | 2 | AO2.8 | ALLOW answers within 1%. V = 15000 cm × 0.0241 cm² = 361 cm³; m = 375 g |
| 11 (c) | correct method / substitution ✓ <br> 3.4 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 3 + 0.4 = 3.4 mm. Printers usually make holes slightly small, so test a coupon first. |

### Question 12
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 12 (a) | dof = 3(6 − 1 − 7) + 7 ✓ <br> = 1 ✓ | 2 | AO2.8 |  |
| 12 (b) | Σf = 6×2 + 6×1 + 6×3 = 36 ✓ <br> dof = 6(14 − 1 − 18) + 36 ✓ <br> = 6 ✓ | 3 | AO2.8 |  |
| 12 (c) | correct method / substitution ✓ <br> 1.38 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully stretched: L1 + L2 = 1.38 m |

### Question 13
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 13 (a) | x = 0.5cos30 + 0.3cos75 = 0.433 + 0.078 ✓ <br> x = 0.511 m ✓ <br> y = 0.25 + 0.290 = 0.540 m ✓ | 3 | AO2.8 |  |
| 13 (b) | ω₂ = (0, 0, 1), q₂ = (L₁, 0, 0) ✓ <br> v₂ = −ω × q = (0, −L₁, 0), so S₂ = (0,0,1, 0,−L₁,0) ✓ | 2 | AO2.8 |  |
| 13 (c) | correct method / substitution ✓ <br> -89 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. φ = θ1 + θ2 + θ3 = -89°; x = 0.7264 m, y = -0.089 m |

### Question 14
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 14 (a) | J = [ [−1, −1], [1, 0]] ✓ <br> ẋ = −1 − 1 = −2 m/s ✓ <br> ẏ = 1 + 0 = 1 m/s ✓ | 3 | AO2.8 |  |
| 14 (b) | τ = JᵀF = [ [−1, 1], [−1, 0]](0, 10) ✓ <br> τ = (10, 0) N·m ✓ | 2 | AO2.8 |  |
| 14 (c) | correct method / substitution ✓ <br> 0.4506 m/s ✓ | 2 | AO2.8 | ALLOW answers within 1%. J = [ [-0.687, -0.216], [0.865, 0.36]]; ẋ = 0.4506 m/s |

### Question 15
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 15 (a) | p + b − a = (−0.5, 0, 1) ✓ <br> l = √(0.25 + 1) = 1.118 ✓ | 2 | AO2.8 |  |
| 15 (b) | correct method / substitution ✓ <br> 6 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 6(7 − 1 − 6) + 6 = 6 |
| 15 (c) | correct method / substitution ✓ <br> 2 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 3(5 − 1 − 5) + 5 = 2 |

### Question 16
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 16 (a) | mL²θ̈ = 2×0.25×4 = 2 N·m ✓ <br> τ = 2 + 4.91 = 6.91 N·m ✓ | 2 | AO2.8 |  |
| 16 (b) | τ = mgL sin θ = 2×9.81×0.5×0.5 ✓ <br> = 4.91 N·m ✓ | 2 | AO2.8 |  |
| 16 (c) | correct method / substitution ✓ <br> 20.46 N·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. T = (m~link~g·L/2 + m~payload~g·L) cos θ = 20.5 N·m. Worst case is horizontal (θ = 0). |

### Question 17
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | v²/a = 0.25 ≤ 1 so feasible ✓ <br> T = (1 + 0.25)/(0.5) = 2.5 s ✓ | 2 | AO2.8 |  |
| 17 (b) | ṡ_max = 3/(2×2) = 0.75 s⁻¹ ✓ <br> θ̇_max = 90 × 0.75 = 67.5 °/s ✓ | 2 | AO2.8 |  |
| 17 (c) | correct method / substitution ✓ <br> 8.33 s ✓ | 2 | AO2.8 | ALLOW answers within 1%. Accel time 0.414 s covering 0.248 m (same to stop); cruise 9 m at 1.2 m/s = 7.5 s. Total 8.33 s. |

### Question 18
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | 2μN ≥ mg ✓ <br> N ≥ 9.81/0.8 = 12.3 N ✓ | 2 | AO2.8 |  |
| 18 (b) | correct method / substitution ✓ <br> 27.92 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. α = tan⁻¹μ = 27.9° |
| 18 (c) | correct method / substitution ✓ <br> 41.67 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. α = tan⁻¹μ = 41.7° |
