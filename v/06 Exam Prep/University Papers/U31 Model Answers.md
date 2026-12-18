---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U31"
marks: 100
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U31 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U31 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U31 Model Answers · Electronics · Part 1
> Sections A and B: maximum **100 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U31 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **A** | 1 | AO1.1 | The base voltage is set by the divider. |
| 2 | **A** | 1 | AO1.1 | Germanium is about 0.3 V. |
| 3 | **A** | 1 | AO1.1 | Transistors and tubes are active; resistors are passive. |
| 4 | **A** | 1 | AO1.1 | Choose a diode rated above it. |
| 5 | **A** | 1 | AO1.1 | Very high input impedance. |
| 6 | **A** | 1 | AO1.1 | FETs have source, gate and drain. |
| 7 | **A** | 1 | AO1.1 | Trivalent dopants create holes. |
| 8 | **A** | 1 | AO1.1 | That's why dB is handy. |
| 9 | **A** | 1 | AO1.1 | Anode positive with respect to cathode. |
| 10 | **A** | 1 | AO1.1 | Depletion mode is normally on. |
| 11 | **A** | 1 | AO1.1 | Used as a buffer: high input, low output impedance. |
| 12 | **A** | 1 | AO1.1 | The extra electron is a free carrier. |
| 13 | **A** | 1 | AO1.1 | 10 log(0.5) ≈ −3. |
| 14 | **A** | 1 | AO1.1 | Electrons recombine with holes and release photons. |
| 15 | **A** | 1 | AO1.1 | The thin gate oxide can be punctured. |
| 16 | **A** | 1 | AO1.1 | I_C = βI_B. |

## Section B

### Question 17 · Chapter 137: Bipolar Junction Transistors
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | correct method / substitution ✓ <br> 138.7 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_B = 5 × 240/64 = 18.8 mA; R_B = (3.3 − 0.7)/0.0187 = 139 Ω |
| 17 (b) | correct method / substitution ✓ <br> 1569 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_B = 5 × 91/166 = 2.74 mA; R_B = (5 − 0.7)/0.00274 = 1570 Ω |
| 17 (c) | correct method / substitution ✓ <br> 9.06 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V_CE = V_CC − I_C R_C = 12 − 0.0245 × 120 = 9.06 V |
| 17 (d) | correct method / substitution ✓ <br> 11.81 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_C = βI_B = 241 × 49 µA = 11.8 mA |

### Question 18 · Chapter 136: Diodes and Rectifiers
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | correct method / substitution ✓ <br> 0.9741 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I = (V − 0.7)/R = 0.974 mA |
| 18 (b) | correct method / substitution ✓ <br> 13.32 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I = (V − 0.7)/R = 13.3 mA |
| 18 (c) | correct method / substitution ✓ <br> 282.1 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = (V_in − V_z)/(I_L + I_z) = 18.9/0.067 = 282 Ω |
| 18 (d) | correct method / substitution ✓ <br> 290 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = (V_s − V_f)/I = (9 − 3.2)/0.02 = 290 Ω |

### Question 19 · Chapter 138: Junction Field-effect Transistors
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 19 (a) | correct method / substitution ✓ <br> 0.2025 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_D = I_DSS(1 − V_GS/V_P)² = 8(1 − -3.7/-4.4)² = 0.202 mA |
| 19 (b) | correct method / substitution ✓ <br> 1.055 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_D = I_DSS(1 − V_GS/V_P)² = 6(1 − -1.8/-3.1)² = 1.06 mA |
| 19 (c) | correct method / substitution ✓ <br> 1.034 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_D = I_DSS(1 − V_GS/V_P)² = 13(1 − -2.8/-3.9)² = 1.03 mA |
| 19 (d) | correct method / substitution ✓ <br> 3.926 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_D = I_DSS(1 − V_GS/V_P)² = 19(1 − -2.4/-4.4)² = 3.93 mA |

### Question 20 · Chapter 134: Amplifiers and Active Devices
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 20 (a) | correct method / substitution ✓ <br> 10000 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 10^(40/10) = 10000 |
| 20 (b) | correct method / substitution ✓ <br> 20 dB ✓ | 2 | AO2.8 | ALLOW answers within 1%. 20 log 10 = 20 dB |
| 20 (c) | correct method / substitution ✓ <br> 100 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 10^(20/10) = 100 |
| 20 (d) | correct method / substitution ✓ <br> 30 dB ✓ | 2 | AO2.8 | ALLOW answers within 1%. 10 log 1000 = 30 dB |

### Question 21 · Chapter 137: Bipolar Junction Transistors
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | correct method / substitution ✓ <br> 11.28 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_C = βI_B = 188 × 60 µA = 11.3 mA |
| 21 (b) | correct method / substitution ✓ <br> 9.702 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_C = βI_B = 99 × 98 µA = 9.7 mA |
| 21 (c) | correct method / substitution ✓ <br> 740.6 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_B = 5 × 66/94 = 3.51 mA; R_B = (3.3 − 0.7)/0.00351 = 741 Ω |
| 21 (d) | correct method / substitution ✓ <br> 2.364 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V_CE = V_CC − I_C R_C = 15 − 0.0702 × 180 = 2.36 V |

### Question 22 · Chapter 136: Diodes and Rectifiers
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | correct method / substitution ✓ <br> 175.8 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = (V_in − V_z)/(I_L + I_z) = 5.8/0.033 = 176 Ω |
| 22 (b) | correct method / substitution ✓ <br> 10.91 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V_r ≈ I/(2fC) = 2.4/(2 × 50 × 2200×10⁻⁶) = 10.9 V |
| 22 (c) | correct method / substitution ✓ <br> 366.7 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = (V_in − V_z)/(I_L + I_z) = 9.9/0.027 = 367 Ω |
| 22 (d) | correct method / substitution ✓ <br> 201.6 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = (V_in − V_z)/(I_L + I_z) = 12.9/0.064 = 202 Ω |

### Question 23 · Chapter 138: Junction Field-effect Transistors
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | correct method / substitution ✓ <br> 0.06659 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_D = I_DSS(1 − V_GS/V_P)² = 14(1 − -2.7/-2.9)² = 0.0666 mA |
| 23 (b) | correct method / substitution ✓ <br> 8.346 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_D = I_DSS(1 − V_GS/V_P)² = 9(1 − -0.1/-2.7)² = 8.35 mA |
| 23 (c) | correct method / substitution ✓ <br> 2.238 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_D = I_DSS(1 − V_GS/V_P)² = 12(1 − -2.5/-4.4)² = 2.24 mA |
| 23 (d) | correct method / substitution ✓ <br> 8.95 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_D = I_DSS(1 − V_GS/V_P)² = 12(1 − -0.3/-2.2)² = 8.95 mA |

### Question 24 · Chapter 134: Amplifiers and Active Devices
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> 10 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 10^(10/10) = 10 |
| 24 (b) | correct method / substitution ✓ <br> 29.99 dB ✓ | 2 | AO2.8 | ALLOW answers within 1%. 20 log 31.6 = 29.99 dB |
| 24 (c) | correct method / substitution ✓ <br> -6.021 dB ✓ | 2 | AO2.8 | ALLOW answers within 1%. 20 log 0.5 = -6.02 dB |
| 24 (d) | correct method / substitution ✓ <br> 1.995 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 10^(3/10) = 2 |

### Question 25 · Chapter 137: Bipolar Junction Transistors
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 659.1 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_B = 5 × 157/199 = 3.94 mA; R_B = (3.3 − 0.7)/0.00394 = 659 Ω |
| 25 (b) | correct method / substitution ✓ <br> 4.14 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V_CE = V_CC − I_C R_C = 15 − 0.0724 × 150 = 4.14 V |
| 25 (c) | correct method / substitution ✓ <br> 990.1 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_B = 5 × 152/175 = 4.34 mA; R_B = (5 − 0.7)/0.00434 = 990 Ω |
| 25 (d) | correct method / substitution ✓ <br> 195.1 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_B = 5 × 485/110 = 22 mA; R_B = (5 − 0.7)/0.022 = 195 Ω |

### Question 26 · Chapter 136: Diodes and Rectifiers
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 26 (a) | correct method / substitution ✓ <br> 151.3 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = (V_in − V_z)/(I_L + I_z) = 5.9/0.039 = 151 Ω |
| 26 (b) | correct method / substitution ✓ <br> 5.909 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V_r ≈ I/(2fC) = 1.3/(2 × 50 × 2200×10⁻⁶) = 5.91 V |
| 26 (c) | correct method / substitution ✓ <br> 1020 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = (V_s − V_f)/I = (12 − 1.8)/0.01 = 1020 Ω |
| 26 (d) | correct method / substitution ✓ <br> 980 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = (V_s − V_f)/I = (12 − 2.2)/0.01 = 980 Ω |

### Question 27 · Chapter 138: Junction Field-effect Transistors
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 27 (a) | correct method / substitution ✓ <br> 15.21 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_D = I_DSS(1 − V_GS/V_P)² = 17(1 − -0.2/-3.7)² = 15.2 mA |
| 27 (b) | correct method / substitution ✓ <br> 2.689 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I_D = I_DSS(1 − V_GS/V_P)² = 10(1 − -1.3/-2.7)² = 2.69 mA |
