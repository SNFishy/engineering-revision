---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U05"
marks: 100
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U05 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U05 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U05 Model Answers · Civil & Structural · Part 2
> Sections A and B: maximum **100 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U05 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **B** | 1 | AO1.1 | u, v at two nodes. |
| 2 | **B** | 1 | AO1.1 | Model creation. |
| 3 | **B** | 1 | AO1.1 | 2i − 1, 2i. |
| 4 | **B** | 1 | AO1.1 | Weight is the objective. |
| 5 | **B** | 1 | AO1.1 | Fixed-end moments. |
| 6 | **B** | 1 | AO1.1 | √400. |
| 7 | **A** | 1 | AO1.1 | L = 5. |
| 8 | **B** | 1 | AO1.1 | Fastest decrease. |
| 9 | **B** | 1 | AO1.1 | Displacement method. |
| 10 | **B** | 1 | AO1.1 | Global equilibrium. |
| 11 | **B** | 1 | AO1.1 | Bandwidth depends on numbering. |
| 12 | **B** | 1 | AO1.1 | On the boundary. |
| 13 | **B** | 1 | AO1.1 | Maxwell–Betti. |
| 14 | **B** | 1 | AO1.1 | ω ∝ √k. |
| 15 | **C** | 1 | AO1.1 | Moments are not part of a truss. |
| 16 | **B** | 1 | AO1.1 | u, v, θ at two nodes. |

## Section B

### Question 17 · Chapter 17: Matrix Structural Analysis and the Finite Element Method
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | Assembled reduced K = [ [300, −100], [−100, 100]] ✓ <br> u₂ = 600/200 = 3 mm ✓ <br> u₃ = u₂ + 600/100 = 9 mm ✓ | 3 | AO2.8 |  |
| 17 (b) | k = AE/L = 1000×200e3/2000 = 100 kN/mm ✓ <br> u₂ = 40/100 = 0.4 mm ✓ <br> σ = 40e3/1000 = 40 MPa ✓ | 3 | AO2.8 |  |
| 17 (c) | correct method / substitution ✓ <br> 0.9701 ✓ | 2 | AO2.8 | ALLOW answers within 1%. L = 4.123 m; c = Δx/L = 0.9701, s = Δy/L = -0.2425 |

### Question 18 · Chapter 19: Structural Design and Optimisation
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | A = 90e3/150 = 600 mm² ✓ <br> V = 600e-6 × 3 = 1.8e-3 m³ ✓ <br> m = 14.1 kg ✓ | 3 | AO2.8 |  |
| 18 (b) | correct method / substitution ✓ <br> 1149 mm² ✓ | 2 | AO2.8 | ALLOW answers within 1%. $A_s = M/(0.87f_{yk}z) = 270\times10^6/(0.87\times500\times540) = 1150$ mm² |
| 18 (c) | correct method / substitution ✓ <br> 398.5 mm² ✓ | 2 | AO2.8 | ALLOW answers within 1%. $A_s = M/(0.87f_{yk}z) = 78\times10^6/(0.87\times500\times450) = 398$ mm² |
| 18 (d) | correct method / substitution ✓ <br> 402.6 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. $M_{c,Rd} = W_{pl}f_y/\gamma_{M0} = 403$ kN·m |

### Question 19 · Chapter 18: Modelling Structures for Computer Analysis
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 19 (a) | ω = √(2e6/500) = 63.2 rad/s ✓ <br> f = 63.2/2π = 10.1 Hz ✓ | 2 | AO2.8 |  |
| 19 (b) | correct method / substitution ✓ <br> 37.06 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. ULS area load = 1.35×3.4 + 1.5×4 = 10.6 kN/m²; × 3.5 m = 37.1 kN/m |
| 19 (c) | correct method / substitution ✓ <br> 3498 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. ΔN = d cosθ = 14.156 m → 3498.156 m |
| 19 (d) | correct method / substitution ✓ <br> 40.5 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. ULS area load = 1.35×6.9 + 1.5×2.5 = 13.1 kN/m²; × 3.1 m = 40.5 kN/m |

### Question 20 · Chapter 20: Code-Based Design of Steel and Concrete
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 20 (a) | L = 5 m ✓ <br> c = 0.8, s = 0.6 ✓ <br> AE/L = 20 000 kN/m ✓ | 3 | AO2.8 |  |
| 20 (b) | correct method / substitution ✓ <br> 0.8805 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. δ = Σ nNL/(AE). Terms: 0.475 + 0.454 + -0.217 + 0.169 = 0.881 mm. A negative answer means opposite to the unit load. |
| 20 (c) | correct method / substitution ✓ <br> 71430 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. AE/L = 2000×200000/5600 = 71400 N/mm = 71400 kN/m |
| 20 (d) | correct method / substitution ✓ <br> 0.7071 ✓ | 2 | AO2.8 | ALLOW answers within 1%. L = 8.485 m; c = Δx/L = 0.7071, s = Δy/L = 0.7071 |

### Question 21 · Chapter 17: Matrix Structural Analysis and the Finite Element Method
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | correct method / substitution ✓ <br> 34 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. FEM = PL/8 = 34 kN·m |
| 21 (b) | correct method / substitution ✓ <br> 71430 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. AE/L = 500×200000/1400 = 71400 N/mm = 71400 kN/m |
| 21 (c) | correct method / substitution ✓ <br> 48 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. FEM = wL²/12 = 48 kN·m. These are the starting moments in slope-deflection and moment distribution. |
| 21 (d) | correct method / substitution ✓ <br> 53.75 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. FEM = PL/8 = 53.8 kN·m |

### Question 22 · Chapter 19: Structural Design and Optimisation
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | correct method / substitution ✓ <br> 0.01123 ✓ | 2 | AO2.8 | ALLOW answers within 1%. e = V²/(127R) − f = 0.1312 − 0.12 = 0.0112 |
| 22 (b) | correct method / substitution ✓ <br> 62.59 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. K~a~ = 0.333; $P_a = \tfrac12K_a\gamma H^2 = 62.6$ kN/m, acting at H/3 = 1.57 m above the base |
| 22 (c) | correct method / substitution ✓ <br> 0.3607 m/s ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = D/4 = 0.15 m; $V = \frac1n R^{2/3}S^{1/2} = 0.361$ m/s |
| 22 (d) | correct method / substitution ✓ <br> 195 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. d = 3900/20 = 195 mm |

### Question 23 · Chapter 18: Modelling Structures for Computer Analysis
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | correct method / substitution ✓ <br> 30.64 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. HPC = RL + BS = 32.877 m; RL~P~ = HPC − FS = 30.635 m |
| 23 (b) | correct method / substitution ✓ <br> 4757 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. ΔN = d cosθ = -28.235 m → 4756.765 m |
| 23 (c) | correct method / substitution ✓ <br> 31.05 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. HPC = RL + BS = 34.383 m; RL~P~ = HPC − FS = 31.047 m |
| 23 (d) | correct method / substitution ✓ <br> 3259 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. ΔN = d cosθ = -216.289 m → 3258.711 m |

### Question 24 · Chapter 20: Code-Based Design of Steel and Concrete
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> 4.825 ✓ | 2 | AO2.8 | ALLOW answers within 1%. FoS = 275/57 = 4.82 |
| 24 (b) | correct method / substitution ✓ <br> 16.63 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. FEM = PL/8 = 16.6 kN·m |
| 24 (c) | correct method / substitution ✓ <br> 1.623 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. δ = Σ nNL/(AE). Terms: 1.53 + 0.093 = 1.623 mm. A negative answer means opposite to the unit load. |
| 24 (d) | correct method / substitution ✓ <br> 39 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. FEM = wL²/12 = 39 kN·m. These are the starting moments in slope-deflection and moment distribution. |

### Question 25 · Chapter 17: Matrix Structural Analysis and the Finite Element Method
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 1.275 ✓ | 2 | AO2.8 | ALLOW answers within 1%. FoS = 505/396 = 1.28 |
| 25 (b) | correct method / substitution ✓ <br> 9601 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. AE/L = 13900 kN/m, c² = 0.6923, so k~11~ = 9600 kN/m |
| 25 (c) | correct method / substitution ✓ <br> 21 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. FEM = PL/8 = 21 kN·m |
| 25 (d) | correct method / substitution ✓ <br> 331.2 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. M = 4EIθ/L = 331 kN·m. The far end gets half of this (2EIθ/L), the carry-over. |

### Question 26 · Chapter 19: Structural Design and Optimisation
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 26 (a) | correct method / substitution ✓ <br> 84.23 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. v = 19.44 m/s; reaction 29.2 m + braking 55.1 m = 84.2 m |
| 26 (b) | correct method / substitution ✓ <br> 315.7 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. $M_{c,Rd} = W_{pl}f_y/\gamma_{M0} = 316$ kN·m |
| 26 (c) | correct method / substitution ✓ <br> 117.9 kPa ✓ | 2 | AO2.8 | ALLOW answers within 1%. σ = 17.8×2.5 + 19.6×7.5 = 192 kPa; u = 9.81×7.5 = 73.6 kPa; σ' = 118 kPa |
| 26 (d) | correct method / substitution ✓ <br> 62.81 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. v = 13.89 m/s; reaction 34.7 m + braking 28.1 m = 62.8 m |

### Question 27 · Chapter 18: Modelling Structures for Computer Analysis
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 27 (a) | correct method / substitution ✓ <br> 54.78 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. HPC = RL + BS = 56.007 m; RL~P~ = HPC − FS = 54.782 m |

## Section C · Extension model answers

### C1 · Chapter 20
Write pseudocode for the assembly loop of a planar truss program.

> [!ms]- Model answer
> ```
> K = zeros(nDOF, nDOF)
> for each element e with nodes i, j:
>     L = hypot(xj − xi, yj − yi); c = (xj − xi)/L; s = (yj − yi)/L
>     k = (A*E/L) * [[c², cs, −c², −cs], [cs, s², −cs, −s²], [−c², −cs, c², cs], [−cs, −s², cs, s²]]
>     dofs = [2i−1, 2i, 2j−1, 2j]
>     for a in 1..4: for b in 1..4: K[dofs[a], dofs[b]] += k[a, b]
> ```

### C2 · Chapter 17
List the steps of a direct stiffness truss analysis.

> [!ms]- Model answer
> 1. Number nodes and DOFs. 2. Compute each element's global stiffness. 3. Assemble [K]. 4. Form load vector. 5. Apply supports. 6. Solve for D. 7. Compute reactions. 8. Compute member forces from element displacements.

### C3 · Chapter 20
Your program gives huge displacements for a truss. List likely causes.

> [!ms]- Model answer
> Missing supports (mechanism), unit mismatch (E in GPa vs kPa), wrong DOF mapping, zero area input, or a node not connected to any element.
