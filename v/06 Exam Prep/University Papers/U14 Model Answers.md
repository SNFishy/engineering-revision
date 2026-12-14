---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U14"
marks: 100
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U14 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U14 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U14 Model Answers · CAD · Part 2
> Sections A and B: maximum **100 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U14 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **B** | 1 | AO1.1 | Thickness. |
| 2 | **B** | 1 | AO1.1 | References. |
| 3 | **B** | 1 | AO1.1 | BOM. |
| 4 | **B** | 1 | AO1.1 | Validation. |
| 5 | **B** | 1 | AO1.1 | Positions. |
| 6 | **B** | 1 | AO1.1 | Surface workflow. |
| 7 | **B** | 1 | AO1.1 | Temporary axis. |
| 8 | **B** | 1 | AO1.1 | 2 DOF. |
| 9 | **B** | 1 | AO1.1 | Exchange. |
| 10 | **B** | 1 | AO1.1 | Smooth curvature. |
| 11 | **B** | 1 | AO1.1 | Results. |
| 12 | **B** | 1 | AO1.1 | 1 DOF left. |
| 13 | **B** | 1 | AO1.1 | No duplication. |
| 14 | **B** | 1 | AO1.1 | Shape control. |
| 15 | **B** | 1 | AO1.1 | Shape only. |

## Section B

### Question 16 · Chapter 77: Surface Modeling (Cover)
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 16 (a) | correct method / substitution ✓ <br> 55.01 cm³ ✓ | 2 | AO2.8 | ALLOW answers within 1%. Cavity = 54 × 114 × 32 = 197000 mm³; material = 55000 mm³ |
| 16 (b) | correct method / substitution ✓ <br> 202.1 cm³ ✓ | 2 | AO2.8 | ALLOW answers within 1%. Cavity = 164 × 124 × 77 = 1.57×10^6^ mm³; material = 202000 mm³ |
| 16 (c) | correct method / substitution ✓ <br> 68.65 cm³ ✓ | 2 | AO2.8 | ALLOW answers within 1%. Cavity = 87 × 127 × 78.5 = 867000 mm³; material = 68700 mm³ |
| 16 (d) | correct method / substitution ✓ <br> 174.7 cm³ ✓ | 2 | AO2.8 | ALLOW answers within 1%. Cavity = 195 × 125 × 67.5 = 1.65×10^6^ mm³; material = 175000 mm³ |

### Question 17 · Chapter 66: Lifting Hook with Mount Base
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | correct method / substitution ✓ <br> 797.3 g ✓ | 2 | AO2.8 | ALLOW answers within 1%. Same volume: 2318 × 2.7/7.85 = 797 g. Assign the right material or mass properties are wrong. |
| 17 (b) | correct method / substitution ✓ <br> 1134 g ✓ | 2 | AO2.8 | ALLOW answers within 1%. m = ρV = 1130 g |
| 17 (c) | correct method / substitution ✓ <br> 385.9 g ✓ | 2 | AO2.8 | ALLOW answers within 1%. Same volume: 1122 × 2.7/7.85 = 386 g. Assign the right material or mass properties are wrong. |
| 17 (d) | correct method / substitution ✓ <br> 419.3 g ✓ | 2 | AO2.8 | ALLOW answers within 1%. m = ρV = 419 g |

### Question 18 · Chapter 72: Top-Down Assembly Modeling
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | Bottom-up: independent parts, simple, good for standard/reused parts ✓ <br> Top-down: in-context parts that fit and update with the assembly ✓ | 2 | AO3.1 |  |
| 18 (b) | correct method / substitution ✓ <br> 216 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 220 − 2×2 = 216 mm. Change T once and every linked dimension updates. |
| 18 (c) | correct method / substitution ✓ <br> 6 ✓ | 2 | AO2.8 | ALLOW answers within 1%. int(210/40) + 1 = 6 |
| 18 (d) | correct method / substitution ✓ <br> 120 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 220/2 + 10 = 120 mm |

### Question 19 · Chapter 76: Curved Support Frame Bracket
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 19 (a) | correct method / substitution ✓ <br> 5 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Entity DoF: line 4, circle 3, point 2, arc 5 → 8. Removed: 2 + 1 = 3. Left: 5. A fully defined sketch has 0. |
| 19 (b) | correct method / substitution ✓ <br> 5 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Entity DoF: line 4, circle 3, point 2, arc 5 → 7. Removed: 1 + 1 = 2. Left: 5. A fully defined sketch has 0. |
| 19 (c) | correct method / substitution ✓ <br> 7 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Entity DoF: line 4, circle 3, point 2, arc 5 → 10. Removed: 1 + 1 + 1 = 3. Left: 7. A fully defined sketch has 0. |
| 19 (d) | correct method / substitution ✓ <br> 0 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Entity DoF: line 4, circle 3, point 2, arc 5 → 5. Removed: 1 + 1 + 1 + 2 = 5. Left: 0. A fully defined sketch has 0. |

### Question 20 · Chapter 75: Jansen Mechanism
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 20 (a) | correct method / substitution ✓ <br> 0 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Removes concentric 4, parallel 2 → 6 − 6 = 0. Concentric + coincident on a shaft leaves 1 (rotation), which is often what you want. |
| 20 (b) | correct method / substitution ✓ <br> 1.488 ✓ | 2 | AO2.8 | ALLOW answers within 1%. FoS = 250/168 = 1.49 |
| 20 (c) | correct method / substitution ✓ <br> 5 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Removes tangent 1 → 6 − 1 = 5. Concentric + coincident on a shaft leaves 1 (rotation), which is often what you want. |
| 20 (d) | correct method / substitution ✓ <br> 0 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Removes coincident 3, coincident 3 → 6 − 6 = 0. Concentric + coincident on a shaft leaves 1 (rotation), which is often what you want. |

### Question 21 · Chapter 65: Loft with 3D Guide Curve
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | e.g. a duct/nozzle/bottle neck ✓ <br> cross-section changes shape along its length ✓ | 2 | AO3.1 |  |

### Question 22 · Chapter 74: Mount Block Drawing
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | correct method / substitution ✓ <br> 99.4 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 99.9 − 0.5 = 99.4 mm; tolerance band 1 mm |
| 22 (b) | correct method / substitution ✓ <br> 0.1 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 0.1 − (0) = 0.1 mm |
| 22 (c) | correct method / substitution ✓ <br> 102.7 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 102.8 − 0.1 = 102.7 mm; tolerance band 0.2 mm |
| 22 (d) | correct method / substitution ✓ <br> 0.04 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 0.02 − (-0.02) = 0.04 mm |

### Question 23 · Chapter 73: Assembly Drawing and BOM
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | correct method / substitution ✓ <br> 137 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 1370 × 1/10 = 137 mm |
| 23 (b) | correct method / substitution ✓ <br> 334 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 33.4 × 10/1 = 334 mm. Dimensions always show real size, never scaled size. |
| 23 (c) | correct method / substitution ✓ <br> 35 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 70 × 1/2 = 35 mm |
| 23 (d) | correct method / substitution ✓ <br> 80 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 800 × 1/10 = 80 mm |

### Question 24 · Chapter 70: Drone Main Assembly
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> 3 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Removes coincident 3 → 6 − 3 = 3. Concentric + coincident on a shaft leaves 1 (rotation), which is often what you want. |
| 24 (b) | correct method / substitution ✓ <br> 0.088 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. Largest hole − smallest shaft = 12.045 − 11.957 = 0.088 mm |
| 24 (c) | correct method / substitution ✓ <br> 0.012 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. Largest hole − smallest shaft = 30.039 − 30.027 = 0.012 mm |
| 24 (d) | correct method / substitution ✓ <br> 0.2 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. √(Σt²) = ±0.2 mm. Smaller than worst case (±0.4). |

### Question 25 · Chapter 69: Drone Arm Sub-Assembly
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 2 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Removes coincident 3, tangent 1 → 6 − 4 = 2. Concentric + coincident on a shaft leaves 1 (rotation), which is often what you want. |
| 25 (b) | correct method / substitution ✓ <br> 0 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Removes distance 3, distance 3 → 6 − 6 = 0. Concentric + coincident on a shaft leaves 1 (rotation), which is often what you want. |
| 25 (c) | correct method / substitution ✓ <br> 3 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Removes coincident 3 → 6 − 3 = 3. Concentric + coincident on a shaft leaves 1 (rotation), which is often what you want. |
| 25 (d) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Removes tangent 1, concentric 4 → 6 − 5 = 1. Concentric + coincident on a shaft leaves 1 (rotation), which is often what you want. |

### Question 26 · Chapter 78: Clutch Diaphragm Plate
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 26 (a) | 360/18 = 20° ✓ | 1 | AO2.8 |  |
| 26 (b) | correct method / substitution ✓ <br> 50 mm ✓ | 2 | AO2.8 | ALLOW answers within 1%. 80/2 + 10 = 50 mm |
| 26 (c) | correct method / substitution ✓ <br> 4 ✓ | 2 | AO2.8 | ALLOW answers within 1%. int(130/40) + 1 = 4 |
| 26 (d) | correct method / substitution ✓ <br> 5 ✓ | 2 | AO2.8 | ALLOW answers within 1%. int(170/40) + 1 = 5 |

### Question 27 · Chapter 67: Diagonal Support Mount
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 27 (a) | correct method / substitution ✓ <br> 7 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Entity DoF: line 4, circle 3, point 2, arc 5 → 9. Removed: 2 = 2. Left: 7. A fully defined sketch has 0. |
| 27 (b) | correct method / substitution ✓ <br> 6 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Entity DoF: line 4, circle 3, point 2, arc 5 → 10. Removed: 1 + 1 + 1 + 1 = 4. Left: 6. A fully defined sketch has 0. |

## Section C · Extension model answers

### C1 · Chapter 69
Describe mating a motor mount onto an arm tube with two screws.

> [!ms]- Model answer
> Fix the arm. Mount: coincident underside to arm top face; concentric mount hole 1 with arm hole 1; concentric hole 2 with hole 2 (or parallel/coincident plane). Screw: concentric with hole, coincident head underside to mount face; Copy with Mates for second screw.

### C2 · Chapter 68
Describe the mates for a roller on a shaft between two supports with bushings.

> [!ms]- Model answer
> Fix base. Supports: coincident bottom faces to base, concentric holes to base holes. Shaft: concentric with support bores, coincident/distance for axial position. Bushings: concentric with shaft, coincident with support faces. Roller: concentric with shaft, symmetric/coincident to centre it; leave rotation free.

### C3 · Chapter 67
Plan a base plate with a diagonal tube support to an upright, three holes in a row and four bolts around a boss.

> [!ms]- Model answer
> Base extrude; upright extrude; diagonal path sketch + profile on plane normal to path, Pierce → sweep; cuts Up To Surface to trim tube ends; holes → Linear Pattern along edge ×3; boss holes → Circular Pattern ×4; ribs; fillets last.
