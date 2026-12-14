---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "PP17"
marks: 79
type: "ms"
tags: ["oc/ms"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["Past Papers", "Past Papers"], [null, "PP17 Mark Scheme"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/Past Papers/PP17 Past Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] PP17 Mark Scheme · Electrical & Electronics · Past Paper 1
> Maximum mark **79**. AO1 = knowledge and understanding, AO2 = application, AO3 = analysis and evaluation.
> **ALLOW** = accept this alternative · **DO NOT ALLOW** = reject · **IGNORE** = neither credit nor penalise · **ecf** = error carried forward · **/** = alternative wording.

## Section A

| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 1 | B | 1 | AO1.1 | 2 + 2 = 4 Ω. |
| 2 | C | 1 | AO1.1 | Carbon (and semiconductors, NTC thermistors). |
| 3 | B | 1 | AO1.1 | Thumb = current, fingers = field. |
| 4 | B | 1 | AO1.1 | Node 0 is the reference node in SPICE. |
| 5 | C | 1 | AO1.1 | Heating depends on current, not voltage. |
| 6 | B | 1 | AO1.1 | C ∝ 1/d. |
| 7 | B | 1 | AO1.1 | 100 ∥ 100 = 50; 50 + 50 = 100 Ω. |
| 8 | C | 1 | AO1.1 | P = E²/R, so doubling E multiplies P by 4. |
| 9 | B | 1 | AO1.1 | The oxide layer breaks down. |
| 10 | B | 1 | AO1.1 | Coupled coils share flux. |

## Section B

### Question 11
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 11 (a) | R = E/I ✓ <br> = 9/0.015 = 600 Ω ✓ | 2 | AO2.8 |  |
| 11 (b) | P = E²/R so R = E²/P ✓ <br> = 25/0.25 ✓ <br> = 100 Ω ✓ | 3 | AO2.8 |  |
| 11 (c) | Its resistance stays constant ✓ <br> so current is directly proportional to voltage (a straight-line I–V graph) ✓ <br> Example of nonlinear: filament lamp / neon lamp / diode / thermistor ✓ | 3 | AO3.1 |  |

### Question 12
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 12 (a) | 1/R_T = 0.1 + 0.05 + 0.05 = 0.2 ✓ <br> R_T = 5 Ω ✓ <br> I = 20/5 = 4 A ✓ | 3 | AO2.8 |  |
| 12 (b) | Each appliance gets the full supply voltage ✓ <br> Each can be switched on or off independently ✓ <br> A fault/open circuit in one does not stop the others ✓ | 3 | AO3.1 |  |
| 12 (c) | R_T = 12 Ω ✓ <br> I = 24/12 = 2 A ✓ <br> E across 2 Ω = 4 V, across 4 Ω = 8 V ✓ <br> E across 6 Ω = 12 V (check: sum 24 V) ✓ | 4 | AO2.8 |  |

### Question 13
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 13 (a) | KVL: algebraic sum of voltages round any closed loop is zero ✓ <br> based on conservation of energy ✓ <br> KCL: algebraic sum of currents at a node is zero ✓ <br> based on conservation of charge ✓ | 4 | AO3.1 |  |
| 13 (b) | 3.3 = 5 × R2/(10k + R2) ✓ <br> 3.3(10k + R2) = 5R2 → 33k = 1.7R2 ✓ <br> R2 = 19.4 kΩ (nearest standard 20 kΩ) ✓ | 3 | AO2.8 |  |
| 13 (c) | R_T = 1k ∥ 1k = 500 Ω ✓ <br> I = 30 mA × 500/1000 ✓ <br> = 15 mA ✓ | 3 | AO2.8 |  |

### Question 14
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 14 (a) | R2 ∥ R3 = 4 Ω; R_T = 8 Ω ✓ <br> I_T = 24/8 = 3 A ✓ <br> E_R1 = 3 × 4 = 12 V, so 12 V across the group ✓ <br> I_R2 = 12/12 = 1 A ✓ | 4 | AO2.8 |  |
| 14 (b) | Identify a purely series or parallel group and replace it with its equivalent ✓ <br> Redraw and repeat until a single total resistance remains ✓ <br> Find total current using Ohm's law ✓ <br> Work back through the steps using same-current (series) and same-voltage (parallel) to find each value; check with KVL/KCL ✓ | 4 | AO3.1 |  |
| 14 (c) | correct method / substitution ✓ <br> 0.3129 mA ✓ | 2 | AO2.8 | ALLOW answers within 1%. R = 16 kΩ; I = 5/16000 = 0.313 mA |

### Question 15
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 15 (a) | 20 V alone: load ∥ right resistor = 5 Ω; V = 20 × 5/15 = 6.67 V ✓ <br> 10 V alone: V = 10 × 5/15 = 3.33 V ✓ <br> Add: V = 10 V ✓ <br> (Check with Millman: (2 + 1 + 0)/(0.1 + 0.1 + 0.1) = 10 V) ✓ | 4 | AO2.8 |  |
| 15 (b) | R_L = 4 Ω ✓ <br> P = E²/4R = 256/16 = 16 W ✓ | 2 | AO2.8 |  |
| 15 (c) | E_Th = 24 × 12/18 = 16 V ✓ <br> R_Th = 6 ∥ 12 ✓ <br> = 4 Ω ✓ | 3 | AO2.8 |  |

### Question 16
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 16 (a) | A = π(0.4 × 10^-3)² = 5.03 × 10^-7 m² ✓ <br> R = ρL/A = 1.7e-8 × 25 / 5.03e-7 ✓ <br> = 0.845 Ω ✓ | 3 | AO2.8 |  |
| 16 (b) | R = 20(1 + 0.0045 × 2480) ✓ <br> ≈ 243 Ω ✓ | 2 | AO2.8 |  |
| 16 (c) | Current heats the wire by I²R ✓ <br> In a bundle/insulation the heat cannot escape as easily, so the temperature limit is reached at a lower current ✓ | 2 | AO3.1 |  |

### Question 17
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | Current through a capacitor is i = C dv/dt ✓ <br> With steady DC dv/dt = 0 so no current once charged; a changing voltage gives a current ✓ | 2 | AO3.1 |  |
| 17 (b) | W = ½ × 220e-6 × 330² = 12.0 J ✓ <br> Q = CV = 0.0726 C ✓ | 2 | AO2.8 |  |
| 17 (c) | A = 2.5 × 10^-3 m², d = 1 × 10^-4 m ✓ <br> C = 8.85e-12 × 4 × 2.5e-3 / 1e-4 ✓ <br> = 885 pF ✓ | 3 | AO2.8 |  |

### Question 18
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | H = NI/l = 1000 × 0.5/0.2 = 2500 A/m ✓ <br> B = μ0 μr H = 4π × 10^-7 × 800 × 2500 ✓ <br> = 2.51 T (in practice the core would saturate near 1.5–2 T) ✓ | 3 | AO2.8 |  |
| 18 (b) | ΔΦ = 8 mWb ✓ <br> v = 250 × 0.008/0.01 = 200 V ✓ | 2 | AO2.8 |  |
| 18 (c) | B lags behind H; magnetising and demagnetising follow different curves (a loop) ✓ <br> Each AC cycle goes round the loop and the loop area is energy lost as heat ✓ <br> So cores use soft magnetic materials with narrow loops to reduce losses ✓ | 3 | AO3.1 |  |
