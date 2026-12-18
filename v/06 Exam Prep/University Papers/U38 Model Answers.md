---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U38"
marks: 100
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U38 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U38 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U38 Model Answers · Instrumentation & Control · Part 2
> Sections A and B: maximum **100 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U38 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **A** | 1 | AO1.1 | 100 Ω at 0 °C. |
| 2 | **A** | 1 | AO1.1 | Small PB means high gain. |
| 3 | **A** | 1 | AO1.1 | Too much causes overshoot and oscillation. |
| 4 | **A** | 1 | AO1.1 | K-factor in pulses per unit volume. |
| 5 | **A** | 1 | AO1.1 | Common in process control. |
| 6 | **A** | 1 | AO1.1 | SIL 1–4; higher is more reliable. |
| 7 | **A** | 1 | AO1.1 | Hard to control; limits gain. |
| 8 | **A** | 1 | AO1.1 | 100 Ω at 0 °C. |
| 9 | **A** | 1 | AO1.1 | So a square-root extractor is needed. |
| 10 | **A** | 1 | AO1.1 | Integral action removes it. |
| 11 | **A** | 1 | AO1.1 | e.g. fuel to air. |
| 12 | **A** | 1 | AO1.1 | Classic pressure gauge element. |
| 13 | **A** | 1 | AO1.1 | Chosen for safety. |
| 14 | **A** | 1 | AO1.1 | Bursts at its rated pressure. |
| 15 | **A** | 1 | AO1.1 | Small PB means high gain. |
| 16 | **A** | 1 | AO1.1 | p = ρgh. |

## Section B

### Question 17 · Chapter 170: Continuous Fluid Flow Measurement
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | correct method / substitution ✓ <br> 490 L/min ✓ | 2 | AO2.8 | ALLOW answers within 1%. Q ∝ √Δp: 245 × √4 = 490 L/min |
| 17 (b) | correct method / substitution ✓ <br> 279.6 L/min ✓ | 2 | AO2.8 | ALLOW answers within 1%. Q ∝ √Δp: 233 × √1.44 = 280 L/min |
| 17 (c) | correct method / substitution ✓ <br> 345.1 L/min ✓ | 2 | AO2.8 | ALLOW answers within 1%. Q ∝ √Δp: 488 × √0.5 = 345 L/min |
| 17 (d) | correct method / substitution ✓ <br> 183.8 L/min ✓ | 2 | AO2.8 | ALLOW answers within 1%. Q = f/K × 60 = 184 L/min |

### Question 18 · Chapter 169: Continuous Temperature Measurement
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | correct method / substitution ✓ <br> 220.1 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = 100(1 + 0.00385 × 312) = 220.12 Ω |
| 18 (b) | correct method / substitution ✓ <br> 95 °C ✓ | 2 | AO2.8 | ALLOW answers within 1%. T = (R/100 − 1)/0.00385 = 95 °C |
| 18 (c) | correct method / substitution ✓ <br> 175.8 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = 100(1 + 0.00385 × 197) = 175.84 Ω |
| 18 (d) | correct method / substitution ✓ <br> 214.7 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = 100(1 + 0.00385 × 298) = 214.73 Ω |

### Question 19 · Chapter 173: Process Dynamics and PID Controller Tuning
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 19 (a) | correct method / substitution ✓ <br> 30.2 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. Out = bias + K_p(SP − PV) = 50 + 2.2 × -9 = 30.2% |
| 19 (b) | correct method / substitution ✓ <br> 71.6 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. Out = bias + K_p(SP − PV) = 50 + 3.6 × 6 = 71.6% |
| 19 (c) | correct method / substitution ✓ <br> 2 ✓ | 2 | AO2.8 | ALLOW answers within 1%. K_p = 100/PB = 2 |
| 19 (d) | correct method / substitution ✓ <br> 46.8 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. Out = bias + K_p(SP − PV) = 50 + 1.6 × -2 = 46.8% |

### Question 20 · Chapter 172: Closed-loop Control
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 20 (a) | correct method / substitution ✓ <br> 4 ✓ | 2 | AO2.8 | ALLOW answers within 1%. K_p = 100/PB = 4 |
| 20 (b) | correct method / substitution ✓ <br> 44.4 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. Out = bias + K_p(SP − PV) = 50 + 2.8 × -2 = 44.4% |
| 20 (c) | correct method / substitution ✓ <br> 5 ✓ | 2 | AO2.8 | ALLOW answers within 1%. K_p = 100/PB = 5 |
| 20 (d) | correct method / substitution ✓ <br> 2 ✓ | 2 | AO2.8 | ALLOW answers within 1%. K_p = 100/PB = 2 |

### Question 21 · Chapter 171: Control Valves
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | correct method / substitution ✓ <br> 264.3 gpm ✓ | 2 | AO2.8 | ALLOW answers within 1%. Q = Cv√(ΔP/SG) = 62 × √(21.8/1.2) = 264 gpm |
| 21 (b) | correct method / substitution ✓ <br> 96 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Cv = Q/√(ΔP/SG) = 96 |
| 21 (c) | correct method / substitution ✓ <br> 280.1 gpm ✓ | 2 | AO2.8 | ALLOW answers within 1%. Q = Cv√(ΔP/SG) = 98 × √(9.8/1.2) = 280 gpm |
| 21 (d) | correct method / substitution ✓ <br> 120 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Cv = Q/√(ΔP/SG) = 120 |

### Question 22 · Chapter 168: Continuous Level Measurement
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | correct method / substitution ✓ <br> 12.44 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. h = Δp/(ρg) = 103.7/(0.85 × 9.81) = 12.4 m |
| 22 (b) | correct method / substitution ✓ <br> 4.133 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. h = Δp/(ρg) = 44.6/(1.1 × 9.81) = 4.13 m |
| 22 (c) | correct method / substitution ✓ <br> 6.468 m ✓ | 2 | AO2.8 | ALLOW answers within 1%. h = Δp/(ρg) = 69.8/(1.1 × 9.81) = 6.47 m |
| 22 (d) | correct method / substitution ✓ <br> 219 kPa ✓ | 2 | AO2.8 | ALLOW answers within 1%. p = ρgh = 1200 × 9.81 × 18.6 = 219 kPa |

### Question 23 · Chapter 170: Continuous Fluid Flow Measurement
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | correct method / substitution ✓ <br> 149.8 L/min ✓ | 2 | AO2.8 | ALLOW answers within 1%. Q = f/K × 60 = 150 L/min |
| 23 (b) | correct method / substitution ✓ <br> 211.3 L/min ✓ | 2 | AO2.8 | ALLOW answers within 1%. Q = f/K × 60 = 211 L/min |
| 23 (c) | correct method / substitution ✓ <br> 31.31 L/min ✓ | 2 | AO2.8 | ALLOW answers within 1%. Q = f/K × 60 = 31.3 L/min |
| 23 (d) | correct method / substitution ✓ <br> 200.1 L/min ✓ | 2 | AO2.8 | ALLOW answers within 1%. Q = f/K × 60 = 200 L/min |

### Question 24 · Chapter 169: Continuous Temperature Measurement
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> 174.3 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = 100(1 + 0.00385 × 193) = 174.31 Ω |
| 24 (b) | correct method / substitution ✓ <br> 208.6 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = 100(1 + 0.00385 × 282) = 208.57 Ω |
| 24 (c) | correct method / substitution ✓ <br> 126.6 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = 100(1 + 0.00385 × 69) = 126.56 Ω |
| 24 (d) | correct method / substitution ✓ <br> 157 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = 100(1 + 0.00385 × 148) = 156.98 Ω |

### Question 25 · Chapter 173: Process Dynamics and PID Controller Tuning
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 50 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. Out = bias + K_p(SP − PV) = 50 + 0.8 × 0 = 50% |
| 25 (b) | correct method / substitution ✓ <br> 4 ✓ | 2 | AO2.8 | ALLOW answers within 1%. K_p = 100/PB = 4 |
| 25 (c) | correct method / substitution ✓ <br> 18 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. ΔOut = K_p × e × t/T_i = 1.8 × 6 × 5/3 = 18% |
| 25 (d) | correct method / substitution ✓ <br> 18 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. ΔOut = K_p × e × t/T_i = 0.5 × 8 × 9/2 = 18% |

### Question 26 · Chapter 172: Closed-loop Control
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 26 (a) | correct method / substitution ✓ <br> 46.4 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. Out = bias + K_p(SP − PV) = 50 + 1.2 × -3 = 46.4% |
| 26 (b) | correct method / substitution ✓ <br> 46.1 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. Out = bias + K_p(SP − PV) = 50 + 1.3 × -3 = 46.1% |
| 26 (c) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. K_p = 100/PB = 1 |
| 26 (d) | correct method / substitution ✓ <br> 26 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. Out = bias + K_p(SP − PV) = 50 + 4 × -6 = 26% |

### Question 27 · Chapter 171: Control Valves
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 27 (a) | correct method / substitution ✓ <br> 799.3 gpm ✓ | 2 | AO2.8 | ALLOW answers within 1%. Q = Cv√(ΔP/SG) = 174 × √(21.1/1) = 799 gpm |
| 27 (b) | correct method / substitution ✓ <br> 3 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Cv = Q/√(ΔP/SG) = 3 |
