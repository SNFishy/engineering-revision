---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U04"
marks: 100
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U04 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U04 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U04 Model Answers · Civil & Structural · Part 1
> Sections A and B: maximum **100 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U04 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **C** | 1 | AO1.1 | PL. |
| 2 | **B** | 1 | AO1.1 | Increased for safety; resistances reduced. |
| 3 | **B** | 1 | AO1.1 | R = 3wL/8 → M = wL²/2 − 3wL²/8. |
| 4 | **C** | 1 | AO1.1 | No translation, no rotation. |
| 5 | **A** | 1 | AO1.1 | 100×200³/12. |
| 6 | **B** | 1 | AO1.1 | 5 × 64/8 = 40. |
| 7 | **B** | 1 | AO1.1 | Stiffness depends on size. |
| 8 | **B** | 1 | AO1.1 | Hence 'force' method. |
| 9 | **B** | 1 | AO1.1 | Curvature × EI = M. |
| 10 | **B** | 1 | AO1.1 | τ ∝ r. |
| 11 | **B** | 1 | AO1.1 | Shear changes suddenly by the load value. |
| 12 | **B** | 1 | AO1.1 | Serviceability limit state. |
| 13 | **B** | 1 | AO1.1 | Standard. |
| 14 | **C** | 1 | AO1.1 | Product-integral table. |
| 15 | **B** | 1 | AO1.1 | Permanent. |
| 16 | **B** | 1 | AO1.1 | Three equilibrium equations. |

## Section B

### Question 17 · Chapter 13: Equilibrium, Determinacy and Statically Determinate Structures
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | Under the load (where shear changes sign), 2 m from A ✓ <br> M = R_A × 2 = 40 kN·m ✓ | 2 | AO2.8 |  |
| 17 (b) | ΣM_A = 0: R_B × 6 = 30 × 2 ✓ <br> R_B = 10 kN ✓ <br> R_A = 30 − 10 = 20 kN ✓ | 3 | AO2.8 |  |
| 17 (c) | Reactions 10 kN each by symmetry ✓ <br> At a support joint: F sin 30° = 10 ✓ <br> F = 20 kN compression in each rafter (tie: 20 cos 30° = 17.3 kN tension) ✓ | 3 | AO2.8 |  |

### Question 18 · Chapter 12: Introduction to Structural Analysis and Design
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | Analysis calculates forces, stresses and deflections for a given structure ✓ <br> Design uses these results to select layout, members and materials that satisfy code requirements ✓ <br> The process is iterative: revised sizes change the analysis, so the cycle repeats until requirements are met ✓ | 3 | AO3.1 |  |
| 18 (b) | Strength: must carry loads without failure ✓ <br> Stiffness: deflections and vibrations must be acceptable ✓ <br> Stability: must not buckle, overturn or collapse as a mechanism ✓ <br> Economy: efficient use of material, cost and maintenance ✓ | 4 | AO3.1 |  |
| 18 (c) | correct method / substitution ✓ <br> 47.18 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. ULS area load = 1.35×6.1 + 1.5×1.5 = 10.5 kN/m²; × 4.5 m = 47.2 kN/m |

### Question 19 · Chapter 15: Deflections and Energy Methods
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 19 (a) | ΣNnL = 30×0.8×3 + (−20)(−0.6)(4) ✓ <br> = 72 + 48 = 120 kN·m ✓ <br> Δ = 120/50 000 = 2.4 mm ✓ | 3 | AO2.8 |  |
| 19 (b) | δ = 5×8×5⁴/(384×20 000) ✓ <br> = 3.26×10⁻³ m = 3.3 mm ✓ | 2 | AO2.8 |  |
| 19 (c) | M = −Px, m = −x (x from tip) ✓ <br> Δ = ∫₀ᴸ Px²/EI dx ✓ <br> = PL³/(3EI) ✓ | 3 | AO2.8 |  |

### Question 20 · Chapter 14: Structural Design Fundamentals: Materials, Stresses and Loads
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 20 (a) | Centre 40, radius √(40² + 30²) = 50 ✓ <br> σ₁ = 90 MPa, σ₂ = −10 MPa ✓ <br> σ_vm = √(8100 + 900 + 100) ✓ <br> = 95.4 MPa ✓ | 4 | AO2.8 |  |
| 20 (b) | M = wL²/8 = 4×36/8 = 18 kN·m ✓ <br> S = bh²/6 = 100×250²/6 = 1.042×10⁶ mm³ ✓ <br> σ = M/S = 18×10⁶/1.042×10⁶ = 17.3 MPa ✓ | 3 | AO2.8 |  |
| 20 (c) | P = π²×200e3×8e6/4000² ✓ <br> P = 987 kN ✓ | 2 | AO2.8 |  |

### Question 21 · Chapter 16: Statically Indeterminate Structures: Force and Slope-Deflection Methods
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | By symmetry θ_B = 0, so each span acts as propped cantilever ✓ <br> M_B = wL²/8 ✓ <br> = 10×36/8 = 45 kN·m hogging ✓ | 3 | AO2.8 |  |
| 21 (b) | R = 3wL/8 = 3×12×6/8 ✓ <br> R = 27 kN ✓ <br> M = wL²/8 = 54 kN·m (hogging) ✓ | 3 | AO2.8 |  |
| 21 (c) | correct method / substitution ✓ <br> 250.8 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. M = 4EIθ/L = 251 kN·m. The far end gets half of this (2EIθ/L), the carry-over. |

### Question 22 · Chapter 13: Equilibrium, Determinacy and Statically Determinate Structures
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | correct method / substitution ✓ <br> 57.4 kN ✓ | 2 | AO2.8 | ALLOW answers within 1%. $R_B = (48\times2 + 46\times5.4)/6 = 57.4$ kN; $R_A = 94 - R_B = 36.6$ kN |
| 22 (b) | correct method / substitution ✓ <br> 66.47 kN ✓ | 2 | AO2.8 | ALLOW answers within 1%. Vertical equilibrium at the joint: $2F\sin\theta = P \Rightarrow F = 66.5$ kN (compression). |
| 22 (c) | correct method / substitution ✓ <br> 113.5 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. $M = R_Ax - wx^2/2 = 99\times1.3 - 18\times1.3^2/2 = 113$ kN·m |
| 22 (d) | correct method / substitution ✓ <br> 93.75 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. $M = PL/4 = 93.8$ kN·m |

### Question 23 · Chapter 12: Introduction to Structural Analysis and Design
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | correct method / substitution ✓ <br> 1.468 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. 18700 mm² = 0.0187 m²; × 78.5 = 1.47 kN/m |
| 23 (b) | correct method / substitution ✓ <br> 32.53 kN ✓ | 2 | AO2.8 | ALLOW answers within 1%. $F = q c_p A = 447\times-0.7\times104 = -32.5$ kN (suction). Give the size. |
| 23 (c) | correct method / substitution ✓ <br> 43.97 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. $1.35G_k + 1.5Q_k = 1.35\times25.9 + 1.5\times6 = 44$ kN/m |
| 23 (d) | correct method / substitution ✓ <br> 43.6 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. SLS uses factors of 1.0: 25.9 + 17.7 = 43.6 kN/m |

### Question 24 · Chapter 15: Deflections and Energy Methods
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> 565 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. d = 11300/20 = 565 mm |
| 24 (b) | correct method / substitution ✓ <br> 0.6882 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. δ = Σ nNL/(AE). Terms: 0.188 + -0.275 + -0.486 + 1.261 = 0.688 mm. A negative answer means opposite to the unit load. |
| 24 (c) | correct method / substitution ✓ <br> 8.201 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. $\delta = 5wL^4/(384EI)$, with w in N/mm and L in mm: 8.2 mm. Limit L/360 = 19.4 mm. |
| 24 (d) | correct method / substitution ✓ <br> 0.3448 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. $\delta = wL^4/(8EI) = 0.345$ mm |

### Question 25 · Chapter 14: Structural Design Fundamentals: Materials, Stresses and Loads
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 0.1772 kN/m² ✓ | 2 | AO2.8 | ALLOW answers within 1%. $q = \tfrac12\rho v^2 = 177$ N/m² = 0.177 kN/m² |
| 25 (b) | correct method / substitution ✓ <br> 1.003 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. $\varepsilon = \sigma/E = 39/70000 = 5.57×10^-4^$; $\delta = \varepsilon L = 1$ mm. |
| 25 (c) | correct method / substitution ✓ <br> 22.7 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. SLS uses factors of 1.0: 16 + 6.7 = 22.7 kN/m |
| 25 (d) | correct method / substitution ✓ <br> 86.84 ✓ | 2 | AO2.8 | ALLOW answers within 1%. r = √(I/A) = 38.6 mm; λ = 0.5×6700/38.6 = 86.8 |

### Question 26 · Chapter 16: Statically Indeterminate Structures: Force and Slope-Deflection Methods
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 26 (a) | correct method / substitution ✓ <br> 55.9 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. PL = 55.9 → 55.9 kN·m (hogging) |
| 26 (b) | correct method / substitution ✓ <br> 74.67 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. FEM = wL²/12 = 74.7 kN·m. These are the starting moments in slope-deflection and moment distribution. |
| 26 (c) | correct method / substitution ✓ <br> 5.573 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. $R_A = wL - wL^2/(2b) = 36.2$ kN. $M(x) = R_Ax - wx^2/2 = 0 \Rightarrow x = 2R_A/w = 5.57$ m. |
| 26 (d) | correct method / substitution ✓ <br> 6.37 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. $R_A = wL - wL^2/(2b) = 19.1$ kN. $M(x) = R_Ax - wx^2/2 = 0 \Rightarrow x = 2R_A/w = 6.37$ m. |

### Question 27 · Chapter 13: Equilibrium, Determinacy and Statically Determinate Structures
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 27 (a) | correct method / substitution ✓ <br> 105.8 kN ✓ | 2 | AO2.8 | ALLOW answers within 1%. Moments about A: $R_B = (wL^2/2 + Pa)/L = 106$ kN. $R_A = wL + P - R_B = 114$ kN. |

## Section C · Extension model answers

### C1 · Chapter 15
A 6 m simply supported beam (E = 200 GPa, I = 8×10⁷ mm⁴) carries 10 kN/m service load. Is deflection within span/360?

> [!ms]- Model answer
> $\delta = 5(10)(6000)^4/(384\times200\,000\times8\times10^7) = 10.5$ mm. Limit $6000/360 = 16.7$ mm. OK.

### C2 · Chapter 13
A Pratt truss with panels 3 m long and 4 m high carries 40 kN at each of three bottom panel points (span 12 m, four panels). Find the force in the top chord member in the second panel.

> [!ms]- Model answer
> Reactions: 60 kN each. Cut through the second panel; take moments about the bottom joint at 6 m: $F_{top}\times4 = 60\times6 - 40\times3 = 240$ ⇒ $F_{top} = 60$ kN compression.

### C3 · Chapter 12
Describe the steps you would take to design a steel floor beam.

> [!ms]- Model answer
> Find the loads (dead, live) and apply load factors; idealise the beam (span, supports); analyse for maximum moment, shear and deflection; choose a trial section; check bending and shear resistance (strength) and deflection (serviceability); if a check fails or the beam is very under-used, choose another section and repeat.
