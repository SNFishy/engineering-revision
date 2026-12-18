---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U32"
marks: 68
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U32 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U32 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U32 Model Answers · Electronics · Part 2
> Sections A and B: maximum **68 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U32 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **A** | 1 | AO1.1 | It's a voltage-controlled device. |
| 2 | **A** | 1 | AO1.1 | Little voltage across while conducting, little current while off. |
| 3 | **A** | 1 | AO1.1 | The output is proportional to the integral of the input. |
| 4 | **A** | 1 | AO1.1 | Used in AC dimmers and motor speed control. |
| 5 | **A** | 1 | AO1.1 | I_D saturates at I_DSS when V_GS = 0. |
| 6 | **A** | 1 | AO1.1 | P = (V_in − V_out) × I. |
| 7 | **A** | 1 | AO1.1 | Real op-amps come close. |
| 8 | **A** | 1 | AO1.1 | It latches. |
| 9 | **A** | 1 | AO1.1 | Very high input impedance. |
| 10 | **A** | 1 | AO1.1 | Barkhausen criterion. |
| 11 | **A** | 1 | AO1.1 | Golden rules: V+ = V−, no input current. |
| 12 | **A** | 1 | AO1.1 | It breaks over at a set voltage. |
| 13 | **A** | 1 | AO1.1 | Depletion mode is normally on. |
| 14 | **A** | 1 | AO1.1 | Class AB biasing fixes it. |
| 15 | **A** | 1 | AO1.1 | Output connected straight to inverting input. |
| 16 | **A** | 1 | AO1.1 | Low distortion but poor efficiency. |
| 17 | **A** | 1 | AO1.1 | Measured in V/µs. |
| 18 | **A** | 1 | AO1.1 | Output swings to a rail. |
| 19 | **A** | 1 | AO1.1 | Later firing means less power. |
| 20 | **A** | 1 | AO1.1 | The thin gate oxide can be punctured. |

## Section B

### Question 21 · Chapter 142: Practical Analog Semiconductor Circuits
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | correct method / substitution ✓ <br> 4.92 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = (V_in − V_out) I = 4 × 1.23 = 4.92 W; efficiency 56% |
| 21 (b) | correct method / substitution ✓ <br> 9.8 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = (V_in − V_out) I = 10 × 0.98 = 9.8 W; efficiency 33% |
| 21 (c) | correct method / substitution ✓ <br> 1.482 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = (V_in − V_out) I = 5.7 × 0.26 = 1.48 W; efficiency 37% |
| 21 (d) | correct method / substitution ✓ <br> 29.81 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = (V_in − V_out) I = 20.7 × 1.44 = 29.8 W; efficiency 14% |

### Question 22 · Chapter 141: Operational Amplifiers
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | correct method / substitution ✓ <br> -54.67 ✓ | 2 | AO2.8 | ALLOW answers within 1%. A = −R_f/R_in = -54.7 |
| 22 (b) | correct method / substitution ✓ <br> -0.02733 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V_out = −(R_f/R_in)V_in = -0.0273 V |
| 22 (c) | correct method / substitution ✓ <br> -10 ✓ | 2 | AO2.8 | ALLOW answers within 1%. A = −R_f/R_in = -10 |
| 22 (d) | correct method / substitution ✓ <br> 1.462 ✓ | 2 | AO2.8 | ALLOW answers within 1%. A = 1 + R_f/R_1 = 1.46 |

### Question 23 · Chapter 142: Practical Analog Semiconductor Circuits
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | correct method / substitution ✓ <br> 3.04 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = (V_in − V_out) I = 4 × 0.76 = 3.04 W; efficiency 56% |
| 23 (b) | correct method / substitution ✓ <br> 2.964 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = (V_in − V_out) I = 5.7 × 0.52 = 2.96 W; efficiency 37% |
| 23 (c) | correct method / substitution ✓ <br> 19.46 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = (V_in − V_out) I = 20.7 × 0.94 = 19.5 W; efficiency 14% |
| 23 (d) | correct method / substitution ✓ <br> 1.1 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = (V_in − V_out) I = 10 × 0.11 = 1.1 W; efficiency 33% |

### Question 24 · Chapter 141: Operational Amplifiers
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> -4.7 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V_out = −(R_f/R_in)V_in = -4.7 V |
| 24 (b) | correct method / substitution ✓ <br> -22.06 ✓ | 2 | AO2.8 | ALLOW answers within 1%. A = −R_f/R_in = -22.1 |
| 24 (c) | correct method / substitution ✓ <br> -27 ✓ | 2 | AO2.8 | ALLOW answers within 1%. A = −R_f/R_in = -27 |
| 24 (d) | correct method / substitution ✓ <br> -3.667 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V_out = −(R_f/R_in)V_in = -3.67 V |

### Question 25 · Chapter 142: Practical Analog Semiconductor Circuits
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 0.72 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = (V_in − V_out) I = 4 × 0.18 = 0.72 W; efficiency 56% |
| 25 (b) | correct method / substitution ✓ <br> 12.1 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = (V_in − V_out) I = 10 × 1.21 = 12.1 W; efficiency 33% |
| 25 (c) | correct method / substitution ✓ <br> 9 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = (V_in − V_out) I = 10 × 0.9 = 9 W; efficiency 33% |
| 25 (d) | correct method / substitution ✓ <br> 7.524 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = (V_in − V_out) I = 5.7 × 1.32 = 7.52 W; efficiency 37% |

### Question 26 · Chapter 141: Operational Amplifiers
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 26 (a) | correct method / substitution ✓ <br> -100 ✓ | 2 | AO2.8 | ALLOW answers within 1%. A = −R_f/R_in = -100 |
| 26 (b) | correct method / substitution ✓ <br> -392.9 ✓ | 2 | AO2.8 | ALLOW answers within 1%. A = −R_f/R_in = -393 |
| 26 (c) | correct method / substitution ✓ <br> -25.53 ✓ | 2 | AO2.8 | ALLOW answers within 1%. A = −R_f/R_in = -25.5 |
| 26 (d) | correct method / substitution ✓ <br> 2 ✓ | 2 | AO2.8 | ALLOW answers within 1%. A = 1 + R_f/R_1 = 2 |
