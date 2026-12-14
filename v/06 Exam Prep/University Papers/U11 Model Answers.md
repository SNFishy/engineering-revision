---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U11"
marks: 100
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U11 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U11 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U11 Model Answers · Robotics · Part 2
> Sections A and B: maximum **100 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U11 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **C** | 1 | AO1.1 | Frictionless. |
| 2 | **A** | 1 | AO1.1 | Cancels dynamics. |
| 3 | **C** | 1 | AO1.1 | G². |
| 4 | **B** | 1 | AO1.1 | No heuristic. |
| 5 | **B** | 1 | AO1.1 | Arcs and lines. |
| 6 | **B** | 1 | AO1.1 | Symmetric profile. |
| 7 | **B** | 1 | AO1.1 | Geometry only. |
| 8 | **C** | 1 | AO1.1 | Fastest without overshoot. |
| 9 | **B** | 1 | AO1.1 | Kinetic energy ½θ̇ᵀMθ̇ > 0. |
| 10 | **B** | 1 | AO1.1 | Reusable roadmap. |
| 11 | **B** | 1 | AO1.1 | Omni/mecanum wheels. |
| 12 | **B** | 1 | AO1.1 | v never reached. |
| 13 | **C** | 1 | AO1.1 | 6 dof + 1. |
| 14 | **B** | 1 | AO1.1 | ζ = K_d/2√K_p. |
| 15 | **A** | 1 | AO1.1 | Linear in joints. |
| 16 | **B** | 1 | AO1.1 | Geometry + timing. |

## Section B

### Question 17 · Chapter 45: Trajectory Generation
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | ṡ_max = 3/(2×2) = 0.75 s⁻¹ ✓ <br> θ̇_max = 90 × 0.75 = 67.5 °/s ✓ | 2 | AO2.8 |  |
| 17 (b) | v²/a = 0.25 ≤ 1 so feasible ✓ <br> T = (1 + 0.25)/(0.5) = 2.5 s ✓ | 2 | AO2.8 |  |
| 17 (c) | correct method / substitution ✓ <br> 2.53 s ✓ | 2 | AO2.8 | ALLOW answers within 1%. It never reaches v~max~ (triangular profile): t = 2√(D/a) = 2.53 s |
| 17 (d) | correct method / substitution ✓ <br> 2.955 s ✓ | 2 | AO2.8 | ALLOW answers within 1%. Accel time 1.45 s covering 1.16 m (same to stop); cruise 0.0727 m at 1.6 m/s = 0.0455 s. Total 2.95 s. |

### Question 18 · Chapter 44: Dynamics of Open Chains
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | mL²θ̈ = 2×0.25×4 = 2 N·m ✓ <br> τ = 2 + 4.91 = 6.91 N·m ✓ | 2 | AO2.8 |  |
| 18 (b) | τ = mgL sin θ = 2×9.81×0.5×0.5 ✓ <br> = 4.91 N·m ✓ | 2 | AO2.8 |  |
| 18 (c) | correct method / substitution ✓ <br> 6.66 N·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. T~out~ = T × ratio × η = 6.66 N·m |
| 18 (d) | correct method / substitution ✓ <br> 9.687 N·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. T = (m~link~g·L/2 + m~payload~g·L) cos θ = 9.69 N·m. Worst case is horizontal (θ = 0). |

### Question 19 · Chapter 48: Grasping and Manipulation
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 19 (a) | 2μN ≥ mg ✓ <br> N ≥ 9.81/0.8 = 12.3 N ✓ | 2 | AO2.8 |  |
| 19 (b) | correct method / substitution ✓ <br> 30.11 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. α = tan⁻¹μ = 30.1° |
| 19 (c) | correct method / substitution ✓ <br> 0.7002 ✓ | 2 | AO2.8 | ALLOW answers within 1%. μ = tan 35° = 0.7 |
| 19 (d) | correct method / substitution ✓ <br> 27.92 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. α = tan⁻¹μ = 27.9° |

### Question 20 · Chapter 47: Robot Control
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 20 (a) | t_s ≈ 4/(0.5×8) = 1 s ✓ | 1 | AO2.8 |  |
| 20 (b) | K_p = 100 ✓ <br> K_d = 2×0.7×10 = 14 ✓ <br> M_p = exp(−π0.7/√0.51) = 4.6% ✓ | 3 | AO2.8 |  |
| 20 (c) | correct method / substitution ✓ <br> 3.143 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V = 3.3 × 20000/(20000 + 1000) = 3.14 V |
| 20 (d) | correct method / substitution ✓ <br> 6728 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. 897/48 × 360 = 6730° |

### Question 21 · Chapter 46: Motion Planning
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | 100⁶ = 10¹² cells ✓ | 1 | AO2.8 |  |
| 21 (b) | correct method / substitution ✓ <br> 297.8 cm ✓ | 2 | AO2.8 | ALLOW answers within 1%. v = 340 m/s; d = vt/2 = 298 cm (halve because it's a round trip) |
| 21 (c) | correct method / substitution ✓ <br> 406.7 cm ✓ | 2 | AO2.8 | ALLOW answers within 1%. v = 346 m/s; d = vt/2 = 407 cm (halve because it's a round trip) |
| 21 (d) | correct method / substitution ✓ <br> 0.99 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully stretched: L1 + L2 = 0.99 m |

### Question 22 · Chapter 49: Wheeled Mobile Robots
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | v = 0.025×20 = 0.5 m/s ✓ <br> ω = (0.05/0.4)(4) = 0.5 rad/s ✓ | 2 | AO2.8 |  |
| 22 (b) | R = v/ω = 1.0 m ✓ | 1 | AO2.8 |  |
| 22 (c) | correct method / substitution ✓ <br> 0.01529 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Δs = 0.306 m, Δθ = 5.73°; x = Δs cos(θ + Δθ/2) = 0.3056, y = 0.0153, θ = 5.73° |
| 22 (d) | correct method / substitution ✓ <br> 0.1626 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Δs = 0.419 m, Δθ = -14.32°; x = Δs cos(θ + Δθ/2) = 0.3862, y = 0.1626, θ = 15.68° |

### Question 23 · Chapter 45: Trajectory Generation
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | correct method / substitution ✓ <br> 0.1724 1/s² ✓ | 2 | AO2.8 | ALLOW answers within 1%. s̈ = 6/T² − 12t/T³; /s̈/~max~ = 6/T² = 0.172 |
| 23 (b) | correct method / substitution ✓ <br> 0.3659 1/s ✓ | 2 | AO2.8 | ALLOW answers within 1%. ṡ~max~ = 3/(2T) = 0.366 at t = T/2 |
| 23 (c) | correct method / substitution ✓ <br> 3.982 s ✓ | 2 | AO2.8 | ALLOW answers within 1%. Accel time 0.316 s covering 0.0947 m (same to stop); cruise 2.01 m at 0.6 m/s = 3.35 s. Total 3.98 s. |
| 23 (d) | correct method / substitution ✓ <br> 7.364 s ✓ | 2 | AO2.8 | ALLOW answers within 1%. Accel time 0.114 s covering 0.0229 m (same to stop); cruise 2.85 m at 0.4 m/s = 7.14 s. Total 7.36 s. |

### Question 24 · Chapter 44: Dynamics of Open Chains
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> 45.24 N ✓ | 2 | AO2.8 | ALLOW answers within 1%. F = 2πTη/lead = 45.2 N. Ball screws ≈ 90%, plain lead screws 30–40%. |
| 24 (b) | correct method / substitution ✓ <br> 5.589 N·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. T = (m~link~g·L/2 + m~payload~g·L) cos θ = 5.59 N·m. Worst case is horizontal (θ = 0). |
| 24 (c) | correct method / substitution ✓ <br> 7.284 N·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. T = (m~link~g·L/2 + m~payload~g·L) cos θ = 7.28 N·m. Worst case is horizontal (θ = 0). |
| 24 (d) | correct method / substitution ✓ <br> 8 mm/s ✓ | 2 | AO2.8 | ALLOW answers within 1%. 8 × 60/60 = 8 mm/s |

### Question 25 · Chapter 48: Grasping and Manipulation
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 33.42 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. α = tan⁻¹μ = 33.4° |
| 25 (b) | correct method / substitution ✓ <br> 41.67 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. α = tan⁻¹μ = 41.7° |
| 25 (c) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. μ = tan 45° = 1 |
| 25 (d) | correct method / substitution ✓ <br> 19.8 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. α = tan⁻¹μ = 19.8° |

### Question 26 · Chapter 47: Robot Control
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 26 (a) | correct method / substitution ✓ <br> 9372 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. 26659/1024 × 360 = 9370° |
| 26 (b) | correct method / substitution ✓ <br> 6.556 ✓ | 2 | AO2.8 | ALLOW answers within 1%. u = K~p~e + K~i~∫e + K~d~ė = 9.24 + -5.88 + 3.196 = 6.556 |
| 26 (c) | correct method / substitution ✓ <br> -16.5 ✓ | 2 | AO2.8 | ALLOW answers within 1%. u = K~p~e + K~i~∫e + K~d~ė = 0 + -16.91 + 0.407 = -16.503 |
| 26 (d) | correct method / substitution ✓ <br> -53.36 ✓ | 2 | AO2.8 | ALLOW answers within 1%. u = K~p~e + K~i~∫e + K~d~ė = -37.83 + -15.12 + -0.414 = -53.364 |

### Question 27 · Chapter 46: Motion Planning
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 27 (a) | correct method / substitution ✓ <br> 0.39 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. Fully folded: /L1 − L2/ = 0.39 m |
| 27 (b) | correct method / substitution ✓ <br> 4.431 m² ✓ | 2 | AO2.8 | ALLOW answers within 1%. Annulus: π((L1+L2)² − (L1−L2)²) = 4πL1L2 = 4.43 m² |
| 27 (c) | correct method / substitution ✓ <br> 15.26 ms ✓ | 2 | AO2.8 | ALLOW answers within 1%. t = 2d/v = 15.3 ms |

## Section C · Extension model answers

### C1 · Chapter 49
r = 0.1 m, d = 0.25 m. Encoders show Δθ_R = 2.0 rad, Δθ_L = 1.5 rad starting at (0, 0, 0). Estimate the new pose (small-step).

> [!ms]- Model answer
> Δs = 0.05×3.5 = 0.175 m; Δφ = (0.1/0.5)(0.5) = 0.1 rad. Using midpoint heading 0.05: x ≈ 0.175cos0.05 = 0.175, y ≈ 0.175 sin0.05 = 0.0087, φ = 0.1 rad.

### C2 · Chapter 47
A joint (unit inertia model) must settle in 0.5 s without overshoot. Choose gains.

> [!ms]- Model answer
> Critically damped ζ = 1: t_s ≈ 4/ωₙ = 0.5 ⇒ ωₙ = 8 rad/s. K_p = 64, K_d = 16.

### C3 · Chapter 47
Pick impedance parameters for a robot that must feel soft to humans in the vertical direction.

> [!ms]- Model answer
> Low virtual stiffness K (e.g. 200 N/m), enough damping B for ζ ≈ 1 with chosen virtual mass M (B = 2√(KM)), so contact forces stay small and motion is not oscillatory.
