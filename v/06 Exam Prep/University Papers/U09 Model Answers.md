---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U09"
marks: 100
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U09 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U09 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U09 Model Answers · Electrical & Electronics · Synoptic
> Sections A and B: maximum **100 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U09 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **B** | 1 | AO1.1 | τ = L/R gets smaller. |
| 2 | **B** | 1 | AO1.1 | L ∝ N². |
| 3 | **B** | 1 | AO1.1 | 400/2e5 = 2e-3 Wb. |
| 4 | **B** | 1 | AO1.1 | The multiplier limits current to I_FSD at full-scale voltage. |
| 5 | **C** | 1 | AO1.1 | Series voltages add. |
| 6 | **C** | 1 | AO1.1 | It applies to any closed path. |
| 7 | **B** | 1 | AO1.1 | SPICE reads M as milli; mega is written meg. |
| 8 | **B** | 1 | AO1.1 | Current enters at the positive end of a voltage drop. |
| 9 | **B** | 1 | AO1.1 | The oxide layer breaks down. |
| 10 | **B** | 1 | AO1.1 | Current = E/R; with very low R even small voltages can drive harmful current (and large batteries can cause burns via short circuits). |
| 11 | **C** | 1 | AO1.1 | 3 × 5 = 15 kV. |
| 12 | **B** | 1 | AO1.1 | 6 V / 6 Ω = 1 A. |
| 13 | **C** | 1 | AO1.1 | R/n = 100/2. |
| 14 | **C** | 1 | AO1.1 | Ideal wire has no resistance, so there is no voltage drop: the points are electrically common. |
| 15 | **B** | 1 | AO1.1 | Sources replaced by internal resistances, load removed. |
| 16 | **B** | 1 | AO1.1 | Only electrons move; the balloon gains electrons and the wool loses them. |

## Section B

### Question 17 · Chapter 21: Basic Concepts of Electricity
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | Copper atoms have loosely bound outer electrons ✓ <br> These free electrons can drift between atoms and carry charge ✓ <br> Rubber has very few free electrons, so almost no charge can flow ✓ | 3 | AO3.1 |  |
| 17 (b) | t = 2 × 3600 = 7200 s ✓ <br> Q = It = 0.25 × 7200 = 1800 C ✓ | 2 | AO2.8 |  |
| 17 (c) | correct method / substitution ✓ <br> 1514 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I = V/R = 1510 mA |
| 17 (d) | correct method / substitution ✓ <br> 597 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I = V/R = 597 mA |

### Question 18 · Chapter 34: Magnetism and Electromagnetism
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | correct method / substitution ✓ <br> 17.6 A ✓ | 2 | AO2.8 | ALLOW answers within 1%. Power in = power out, so I~p~ = I~s~N~s~/N~p~ = 17.6 A |
| 18 (b) | correct method / substitution ✓ <br> 178.5 A ✓ | 2 | AO2.8 | ALLOW answers within 1%. I = P~in~/V = 41100/230 = 179 A |
| 18 (c) | correct method / substitution ✓ <br> 1500 rpm ✓ | 2 | AO2.8 | ALLOW answers within 1%. N~s~ = 120f/p = 1500 rpm |
| 18 (d) | correct method / substitution ✓ <br> 2950 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V~s~ = V~p~N~s~/N~p~ = 2950 V |

### Question 19 · Chapter 36: RC and L/R Time Constants
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 19 (a) | correct method / substitution ✓ <br> 21.36 ms ✓ | 2 | AO2.8 | ALLOW answers within 1%. τ = L/R = 21.4 ms |
| 19 (b) | correct method / substitution ✓ <br> 1.967 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. t/τ = 0.5; V = 5(1 − e^(−0.5)) = 1.97 V |
| 19 (c) | correct method / substitution ✓ <br> 0.01 ms ✓ | 2 | AO2.8 | ALLOW answers within 1%. τ = L/R = 0.01 ms |
| 19 (d) | correct method / substitution ✓ <br> 0.45 mJ ✓ | 2 | AO2.8 | ALLOW answers within 1%. E = ½LI² = 0.45 mJ |

### Question 20 · Chapter 22: Ohm's Law
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 20 (a) | Difference in power = 51 W ✓ <br> Energy = 0.051 × 5 × 365 = 93.1 kWh ✓ <br> Saving = 93.1 × 0.30 ≈ £27.90 ✓ | 3 | AO2.8 |  |
| 20 (b) | correct method / substitution ✓ <br> 38 £ ✓ | 2 | AO2.8 | ALLOW answers within 1%. 1 kW × 200 h = 200 kWh; × £0.19 = £38 |
| 20 (c) | correct method / substitution ✓ <br> 56 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = V/I = 56 Ω. You can type k for kilo-ohms, e.g. 4.7k. |
| 20 (d) | correct method / substitution ✓ <br> 71.76 W ✓ | 2 | AO2.8 | ALLOW answers within 1%. P = VI = 71.8 W |

### Question 21 · Chapter 31: Batteries and Power Systems
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | correct method / substitution ✓ <br> 2.7 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. N~s~ = 3000 rpm; slip = (N~s~ − N)/N~s~ = 2.7% |
| 21 (b) | correct method / substitution ✓ <br> 205.9 £ ✓ | 2 | AO2.8 | ALLOW answers within 1%. 3 kW × 312 h = 936 kWh; × £0.22 = £205.92 |
| 21 (c) | correct method / substitution ✓ <br> 29.44 £ ✓ | 2 | AO2.8 | ALLOW answers within 1%. 2 kW × 64 h = 128 kWh; × £0.23 = £29.44 |
| 21 (d) | correct method / substitution ✓ <br> 30 Ah ✓ | 2 | AO2.8 | ALLOW answers within 1%. Parallel adds capacity: 3 × 10 = 30 Ah |

### Question 22 · Chapter 26: Divider Circuits and Kirchhoff's Laws
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | correct method / substitution ✓ <br> 29 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. KCL: Σin = Σout → 15 + 18 = 4 + I → I = 29 mA |
| 22 (b) | correct method / substitution ✓ <br> 11 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. KCL: Σin = Σout → 3 + 14 = 6 + I → I = 11 mA |
| 22 (c) | correct method / substitution ✓ <br> 26.59 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. Rx = R2·R3/R1 = 26.6 Ω. At balance the galvanometer reads zero. |
| 22 (d) | correct method / substitution ✓ <br> 0.3913 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. $V_{out} = V_{in}R_2/(R_1+R_2) = 9\times150/3450 = 0.391$ V |

### Question 23 · Chapter 29: Electrical Instrumentation Signals
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | correct method / substitution ✓ <br> -3.483 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. Gain = −R~f~/R~in~ = -8.29; V~out~ = -3.48 V |
| 23 (b) | correct method / substitution ✓ <br> 107 ✓ | 2 | AO2.8 | ALLOW answers within 1%. MSB is 0 so it's just 107 |
| 23 (c) | correct method / substitution ✓ <br> 4.87 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V = IR = 19.48 mA × 250 Ω = 4.87 V (so 4–20 mA → 1–5 V) |
| 23 (d) | correct method / substitution ✓ <br> -111 ✓ | 2 | AO2.8 | ALLOW answers within 1%. MSB is 1 so it's negative: invert and add 1 → 111, so -111 |

### Question 24 · Chapter 28: DC Metering Circuits
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> 261.7 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. Rx = R2·R3/R1 = 262 Ω. At balance the galvanometer reads zero. |
| 24 (b) | correct method / substitution ✓ <br> 155.1 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. Rx = R2·R3/R1 = 155 Ω. At balance the galvanometer reads zero. |
| 24 (c) | correct method / substitution ✓ <br> 370.4 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. Rx = R2·R3/R1 = 370 Ω. At balance the galvanometer reads zero. |
| 24 (d) | correct method / substitution ✓ <br> 14300 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. Rx = R2·R3/R1 = 14.3 kΩ. At balance the galvanometer reads zero. |

### Question 25 · Chapter 35: Inductors
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 56.44 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. X~C~ = 1/(2πfC) = 56.4 Ω |
| 25 (b) | correct method / substitution ✓ <br> 327.7 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. /Z/ = √(R² + X²) = 328 Ω |
| 25 (c) | correct method / substitution ✓ <br> 71.81 ° ✓ | 2 | AO2.8 | ALLOW answers within 1%. φ = tan⁻¹(X/R) = 71.8° |
| 25 (d) | correct method / substitution ✓ <br> 308.4 Ω ✓ | 2 | AO2.8 | ALLOW answers within 1%. /Z/ = √(R² + X²) = 308 Ω |

### Question 26 · Chapter 30: DC Network Analysis
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 26 (a) | correct method / substitution ✓ <br> 17.9 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. KVL: 24 = 3.7 + 2.4 + V → V = 17.9 V |
| 26 (b) | correct method / substitution ✓ <br> 3.357 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V~th~ = 8.24 V, R~th~ = 9.88 kΩ; V~L~ = V~th~R~L~/(R~th~+R~L~) = 3.36 V |
| 26 (c) | correct method / substitution ✓ <br> 4.8 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. KVL: 12 = 3.7 + 3.5 + V → V = 4.8 V |
| 26 (d) | correct method / substitution ✓ <br> 3 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. KCL: Σin = Σout → 4 + 4 = 5 + I → I = 3 mA |

### Question 27 · Chapter 23: Electrical Safety
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 27 (a) | correct method / substitution ✓ <br> 0.12 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. I = V/R = 12/100000 = 0.12 mA → Below perception. From the book's table (men, 60 Hz): can't let go ≈ 16 mA, fibrillation ≈ 100 mA. |

## Section C · Extension model answers

### C1 · Chapter 22
A car headlamp draws 4.6 A from a 13.8 V system. Find its hot resistance and its power.

> [!ms]- Model answer
> $R = E/I = 13.8/4.6 = 3.0$ Ω. $P = IE = 4.6\times13.8 = 63.5$ W.

### C2 · Chapter 36
A 555-style delay needs the capacitor to reach two thirds of the supply. With R = 100 kΩ and C = 22 µF, how long is the delay?

> [!ms]- Model answer
> $\tau = 2.2$ s. $t = \tau\ln\dfrac{1}{1-2/3} = 2.2\ln3 = 2.42$ s.

### C3 · Chapter 31
A battery reads 12.7 V open-circuit and 12.1 V when supplying 30 A to headlamps. Find its internal resistance, and predict the terminal voltage during a 250 A cranking current.

> [!ms]- Model answer
> $r = (12.7-12.1)/30 = 0.02$ Ω. At 250 A: $V = 12.7 - 250\times0.02 = 7.7$ V, which is why lights dim when the engine cranks.
