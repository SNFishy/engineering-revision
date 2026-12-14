---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U06"
marks: 100
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U06 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U06 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U06 Model Answers · Civil & Structural · Synoptic
> Sections A and B: maximum **100 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U06 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **B** | 1 | AO1.1 | Checking correctness. |
| 2 | **C** | 1 | AO1.1 | Section sizes. |
| 3 | **B** | 1 | AO1.1 | Distortion energy. |
| 4 | **B** | 1 | AO1.1 | Conjugate to rotation. |
| 5 | **B** | 1 | AO1.1 | Known displacement. |
| 6 | **C** | 1 | AO1.1 | Flexible members can't resist compression or bending. |
| 7 | **B** | 1 | AO1.1 | Every condition must be symmetric. |
| 8 | **B** | 1 | AO1.1 | Half the moment carries over. |
| 9 | **B** | 1 | AO1.1 | Negative = opposite sense. |
| 10 | **C** | 1 | AO1.1 | 3 DOFs × 2 nodes. |
| 11 | **D** | 1 | AO1.1 | GAs need no derivatives. |
| 12 | **B** | 1 | AO1.1 | Least resistance. |
| 13 | **B** | 1 | AO1.1 | Partial derivative. |
| 14 | **B** | 1 | AO1.1 | s = 0. |
| 15 | **B** | 1 | AO1.1 | Hooke's law applies. |
| 16 | **B** | 1 | AO1.1 | 12 + 8. |

## Section B

### Question 17 · Chapter 14: Structural Design Fundamentals: Materials, Stresses and Loads
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | correct method / substitution ✓ <br> 2268 MPa ✓ | 2 | AO2.8 | ALLOW answers within 1%. $A = \pi d^2/4 = 50.3$ mm², $\sigma = F/A = 114000/50.3 = 2270$ MPa (N/mm²). |
| 17 (b) | correct method / substitution ✓ <br> 596 mm² ✓ | 2 | AO2.8 | ALLOW answers within 1%. $A_s = M/(0.87f_{yk}z) = 140\times10^6/(0.87\times500\times540) = 596$ mm² |
| 17 (c) | correct method / substitution ✓ <br> 360.6 mm² ✓ | 2 | AO2.8 | ALLOW answers within 1%. $A_s = M/(0.87f_{yk}z) = 60\times10^6/(0.87\times500\times383) = 361$ mm² |
| 17 (d) | correct method / substitution ✓ <br> 1426 mm² ✓ | 2 | AO2.8 | ALLOW answers within 1%. $A_s = M/(0.87f_{yk}z) = 293\times10^6/(0.87\times500\times473) = 1430$ mm² |

### Question 18 · Chapter 17: Matrix Structural Analysis and the Finite Element Method
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | correct method / substitution ✓ <br> 189 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. FEM = wL²/12 = 189 kN·m. These are the starting moments in slope-deflection and moment distribution. |
| 18 (b) | correct method / substitution ✓ <br> 6261 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. AE/L = 31300 kN/m, c² = 0.2, so k~11~ = 6260 kN/m |
| 18 (c) | correct method / substitution ✓ <br> 0.8306 ✓ | 2 | AO2.8 | ALLOW answers within 1%. FoS = 250/301 = 0.83 (yields!) |
| 18 (d) | correct method / substitution ✓ <br> 0.4472 ✓ | 2 | AO2.8 | ALLOW answers within 1%. L = 4.472 m; c = Δx/L = 0.4472, s = Δy/L = 0.8944 |

### Question 19 · Chapter 18: Modelling Structures for Computer Analysis
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 19 (a) | correct method / substitution ✓ <br> 4224 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. ΔN = d cosθ = -40.42 m → 4223.58 m |
| 19 (b) | correct method / substitution ✓ <br> 25.44 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. HPC = RL + BS = 28.128 m; RL~P~ = HPC − FS = 25.436 m |
| 19 (c) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. For beams: degree = reactions − 3. Two-span continuous beam (pin + 2 rollers) → 4 reactions → 1. |
| 19 (d) | correct method / substitution ✓ <br> 1904 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. ΔN = d cosθ = 61.008 m → 1904.008 m |

### Question 20 · Chapter 13: Equilibrium, Determinacy and Statically Determinate Structures
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 20 (a) | correct method / substitution ✓ <br> 30.72 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. wL²/2 = 30.7 → 30.7 kN·m (hogging) |
| 20 (b) | correct method / substitution ✓ <br> 49.5 kN ✓ | 2 | AO2.8 | ALLOW answers within 1%. $R_B = (30\times2.9 + 42\times5)/6 = 49.5$ kN; $R_A = 72 - R_B = 22.5$ kN |
| 20 (c) | correct method / substitution ✓ <br> 98.67 kN ✓ | 2 | AO2.8 | ALLOW answers within 1%. Moments about A: $R_B = (wL^2/2 + PL)/6 = 98.7$ kN; $R_A = wL + P - R_B = 35.3$ kN. |
| 20 (d) | correct method / substitution ✓ <br> 13.08 kN ✓ | 2 | AO2.8 | ALLOW answers within 1%. $R_B = (17\times0.5 + 14\times7.8)/9 = 13.1$ kN; $R_A = 31 - R_B = 17.9$ kN |

### Question 21 · Chapter 12: Introduction to Structural Analysis and Design
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | correct method / substitution ✓ <br> 0.6277 kN/m² ✓ | 2 | AO2.8 | ALLOW answers within 1%. $q = \tfrac12\rho v^2 = 628$ N/m² = 0.628 kN/m² |
| 21 (b) | correct method / substitution ✓ <br> 18.5 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. $w = q\times b = 5\times3.7 = 18.5$ kN/m |
| 21 (c) | correct method / substitution ✓ <br> 13 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. $w = q\times b = 2.5\times5.2 = 13$ kN/m |
| 21 (d) | correct method / substitution ✓ <br> 0.4144 kN/m² ✓ | 2 | AO2.8 | ALLOW answers within 1%. $q = \tfrac12\rho v^2 = 414$ N/m² = 0.414 kN/m² |

### Question 22 · Chapter 19: Optimum Structural Design
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | correct method / substitution ✓ <br> 33.83 kPa ✓ | 2 | AO2.8 | ALLOW answers within 1%. σ = 17.8×0.5 + 19.4×2.6 = 59.3 kPa; u = 9.81×2.6 = 25.5 kPa; σ' = 33.8 kPa |
| 22 (b) | correct method / substitution ✓ <br> 0.684 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. B = 171/250 = 0.684 m |
| 22 (c) | correct method / substitution ✓ <br> -0.09376 ✓ | 2 | AO2.8 | ALLOW answers within 1%. e = V²/(127R) − f = 0.0562 − 0.15 = -0.0938 (negative: friction alone is enough) |
| 22 (d) | correct method / substitution ✓ <br> 30.58 kPa ✓ | 2 | AO2.8 | ALLOW answers within 1%. σ = 18.1×0.6 + 19.2×2.1 = 51.2 kPa; u = 9.81×2.1 = 20.6 kPa; σ' = 30.6 kPa |

### Question 23 · Chapter 20: Programming the Finite Element Method
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | correct method / substitution ✓ <br> 33.23 kN ✓ | 2 | AO2.8 | ALLOW answers within 1%. Vertical equilibrium at the joint: $2F\sin\theta = P \Rightarrow F = 33.2$ kN (compression). |
| 23 (b) | correct method / substitution ✓ <br> 44.55 kN ✓ | 2 | AO2.8 | ALLOW answers within 1%. Vertical equilibrium at the joint: $2F\sin\theta = P \Rightarrow F = 44.5$ kN (compression). |
| 23 (c) | correct method / substitution ✓ <br> 56.58 kN ✓ | 2 | AO2.8 | ALLOW answers within 1%. Vertical equilibrium at the joint: $2F\sin\theta = P \Rightarrow F = 56.6$ kN (compression). |
| 23 (d) | correct method / substitution ✓ <br> 5.805 ✓ | 2 | AO2.8 | ALLOW answers within 1%. FoS = 505/87 = 5.8 |

### Question 24 · Chapter 15: Deflections and Energy Methods
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> 5.21 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. $\delta = 5wL^4/(384EI)$, with w in N/mm and L in mm: 5.21 mm. Limit L/360 = 13.9 mm. |
| 24 (b) | correct method / substitution ✓ <br> 1.543 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. $\delta = PL^3/(48EI) = 1.54$ mm |
| 24 (c) | correct method / substitution ✓ <br> 16.05 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. $\delta = 5wL^4/(384EI)$, with w in N/mm and L in mm: 16.1 mm. Limit L/360 = 22.2 mm. |
| 24 (d) | correct method / substitution ✓ <br> 577.8 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. d = 10400/18 = 578 mm |

### Question 25 · Chapter 16: Statically Indeterminate Structures: Force and Slope-Deflection Methods
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 183.7 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. PL = 112 + wL²/2 = 72.1 → 184 kN·m (hogging) |
| 25 (b) | correct method / substitution ✓ <br> 74.06 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. wL²/2 = 74.1 → 74.1 kN·m (hogging) |
| 25 (c) | correct method / substitution ✓ <br> 20.8 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. PL = 20.8 → 20.8 kN·m (hogging) |
| 25 (d) | correct method / substitution ✓ <br> 114 kN·m ✓ | 2 | AO2.8 | ALLOW answers within 1%. PL = 114 → 114 kN·m (hogging) |

### Question 26 · Chapter 14: Structural Design Fundamentals: Materials, Stresses and Loads
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 26 (a) | correct method / substitution ✓ <br> 0.3343 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. $\varepsilon = \sigma/E = 78/70000 = 0.00111$; $\delta = \varepsilon L = 0.334$ mm. |
| 26 (b) | correct method / substitution ✓ <br> 78.86 ✓ | 2 | AO2.8 | ALLOW answers within 1%. r = √(I/A) = 147 mm; λ = 2×5800/147 = 78.9 |
| 26 (c) | correct method / substitution ✓ <br> 138 MPa ✓ | 2 | AO2.8 | ALLOW answers within 1%. $A = \pi d^2/4 = 573$ mm², $\sigma = F/A = 79000/573 = 138$ MPa (N/mm²). |
| 26 (d) | correct method / substitution ✓ <br> 1.241 kN/m² ✓ | 2 | AO2.8 | ALLOW answers within 1%. $q = \tfrac12\rho v^2 = 1240$ N/m² = 1.24 kN/m² |

### Question 27 · Chapter 17: Matrix Structural Analysis and the Finite Element Method
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 27 (a) | correct method / substitution ✓ <br> 0.8 ✓ | 2 | AO2.8 | ALLOW answers within 1%. L = 5 m; c = Δx/L = 0.8, s = Δy/L = 0.6 |
| 27 (b) | correct method / substitution ✓ <br> 187500 kN/m ✓ | 2 | AO2.8 | ALLOW answers within 1%. AE/L = 3000×200000/3200 = 188000 N/mm = 188000 kN/m |

## Section C · Extension model answers

### C1 · Chapter 20
Your program gives huge displacements for a truss. List likely causes.

> [!ms]- Model answer
> Missing supports (mechanism), unit mismatch (E in GPa vs kPa), wrong DOF mapping, zero area input, or a node not connected to any element.

### C2 · Chapter 15
A 6 m simply supported beam (E = 200 GPa, I = 8×10⁷ mm⁴) carries 10 kN/m service load. Is deflection within span/360?

> [!ms]- Model answer
> $\delta = 5(10)(6000)^4/(384\times200\,000\times8\times10^7) = 10.5$ mm. Limit $6000/360 = 16.7$ mm. OK.

### C3 · Chapter 16
Beam AB fixed at A, pinned at B? Use slope-deflection for a fixed–fixed beam AB (L = 5 m) with a UDL of 6 kN/m: give end moments.

> [!ms]- Model answer
> θ_A = θ_B = 0, so $M_{AB} = -wL^2/12 = -12.5$ kN·m and $M_{BA} = +12.5$ kN·m (clockwise-positive convention). Mid-span sagging moment $wL^2/24 = 6.25$ kN·m.
