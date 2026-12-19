---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "PP26"
marks: 56
type: "ms"
tags: ["oc/ms"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["Past Papers", "Past Papers"], [null, "PP26 Mark Scheme"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/Past Papers/PP26 Past Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] PP26 Mark Scheme · Robotics · Past Paper 2
> Maximum mark **56**. AO1 = knowledge and understanding, AO2 = application, AO3 = analysis and evaluation.
> **ALLOW** = accept this alternative · **DO NOT ALLOW** = reject · **IGNORE** = neither credit nor penalise · **ecf** = error carried forward · **/** = alternative wording.

## Section A

| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 1 | B | 1 | AO1.1 | Arcs and lines. |
| 2 | B | 1 | AO1.1 | Power balance. |
| 3 | B | 1 | AO1.1 | det J = L₁L₂sinθ₂. |
| 4 | B | 1 | AO1.1 | 3(4−1−3)+3 = 3. |
| 5 | B | 1 | AO1.1 | Velocity constraint. |
| 6 | B | 1 | AO1.1 | N^d cells. |
| 7 | A | 1 | AO1.1 | (0+1, 1+0). |
| 8 | C | 1 | AO1.1 | a, α, d, θ. |
| 9 | C | 1 | AO1.1 | Integration drift. |
| 10 | B | 1 | AO1.1 | 3 rotation + 3 translation. |

## Section B

### Question 11
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 11 (a) | correct method / substitution ✓ <br> 4.4 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 4 + 0.4 = 4.4 mm. Printers usually make holes slightly small, so test a coupon first. |
| 11 (b) | correct method / substitution ✓ <br> 12.75 min ✓ | 2 | AO2.8 | ALLOW answers within 1%. 3826/5 = 765 s = 12.8 min (plus travel moves) |
| 11 (c) | correct method / substitution ✓ <br> 2.9 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 3 − 0.1 = 2.9 mm |

### Question 12
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 12 (a) | correct method / substitution ✓ <br> 0.79 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully stretched: L1 + L2 = 0.79 m |
| 12 (b) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. dof = 3(4 − 1 − 4) + 4 = 1 |
| 12 (c) | correct method / substitution ✓ <br> 0.07 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully folded: /L1 − L2/ = 0.07 m |

### Question 13
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 13 (a) | R(1,0,0) = (0, 1, 0) ✓ <br> p_s = (0, 1, 0) + (1, 2, 0) = (1, 3, 0) ✓ | 2 | AO2.8 |  |
| 13 (b) | R = [ [0.866, −0.5, 0], [0.5, 0.866, 0], [0, 0, 1]] ✓ <br> R(2,0,0) = (1.732, 1.0, 0) ✓ | 2 | AO2.8 |  |
| 13 (c) | correct method / substitution ✓ <br> -2.268 ✓ | 2 | AO2.8 | ALLOW answers within 1%. p~A~ = R p~B~ + t = (-2.268, -3) |

### Question 14
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 14 (a) | correct method / substitution ✓ <br> 0.2381 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. x = L1cosθ1 + L2cos(θ1+θ2) = 0.4195; y = L1sinθ1 + L2sin(θ1+θ2) = 0.2381 |
| 14 (b) | correct method / substitution ✓ <br> 0.7808 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. φ = θ1 + θ2 + θ3 = 29°; x = 0.7808 m, y = 0.8981 m |
| 14 (c) | correct method / substitution ✓ <br> 0.6272 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. φ = θ1 + θ2 + θ3 = -145°; x = 0.6272 m, y = -0.2746 m |

### Question 15
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 15 (a) | correct method / substitution ✓ <br> 0.2428 ✓ | 2 | AO2.8 | ALLOW answers within 1%. det J = L1L2 sin θ2 = 0.2428. Zero at θ2 = 0° or 180° (singular). |
| 15 (b) | correct method / substitution ✓ <br> -9.785 N·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. τ = Jᵀ F → τ~2~ = -9.785 N·m |
| 15 (c) | correct method / substitution ✓ <br> -0.03587 m/s ✓ | 2 | AO2.8 | ALLOW answers within 1%. J = [ [-0.469, -0.246], [1.201, 0.677]]; ẋ = -0.0359 m/s |

### Question 16
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 16 (a) | 100⁶ = 10¹² cells ✓ | 1 | AO2.8 |  |
| 16 (b) | correct method / substitution ✓ <br> 406.7 cm ✓ | 2 | AO2.8 | ALLOW answers within 1%. v = 346 m/s; d = vt/2 = 407 cm (halve because it's a round trip) |
| 16 (c) | correct method / substitution ✓ <br> 5.259 m² ✓ | 2 | AO2.8 | ALLOW answers within 1%. Annulus: π((L1+L2)² − (L1−L2)²) = 4πL1L2 = 5.26 m² |

### Question 17
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | correct method / substitution ✓ <br> 0.7002 ✓ | 2 | AO2.8 | ALLOW answers within 1%. μ = tan 35° = 0.7 |
| 17 (b) | correct method / substitution ✓ <br> 36.87 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. α = tan⁻¹μ = 36.9° |
| 17 (c) | correct method / substitution ✓ <br> 42.92 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. α = tan⁻¹μ = 42.9° |

### Question 18
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | v = 0.025×20 = 0.5 m/s ✓ <br> ω = (0.05/0.4)(4) = 0.5 rad/s ✓ | 2 | AO2.8 |  |
| 18 (b) | R = v/ω = 1.0 m ✓ | 1 | AO2.8 |  |
| 18 (c) | correct method / substitution ✓ <br> 7.4 Wh ✓ | 2 | AO2.8 | ALLOW answers within 1%. E = VAh = 7.4 Wh |
