---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U08"
marks: 100
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U08 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U08 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U08 Model Answers · Electrical & Electronics · Part 2
> Sections A and B: maximum **100 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U08 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **B** | 1 | AO1.1 | Hence cold-junction compensation. |
| 2 | **B** | 1 | AO1.1 | Electrode and electrolyte materials set the cell voltage. |
| 3 | **B** | 1 | AO1.1 | 1.7e-8 × 100 / 1.5e-6 = 1.13 Ω. |
| 4 | **B** | 1 | AO1.1 | 0.6e-3 / 4e-4 = 1.5 T. |
| 5 | **B** | 1 | AO1.1 | C ∝ εr. |
| 6 | **A** | 1 | AO1.1 | I_N = 10/5 = 2 A. |
| 7 | **A** | 1 | AO1.1 | L_T = L1 + L2. |
| 8 | **B** | 1 | AO1.1 | 0.2/40 = 5 ms. |
| 9 | **B** | 1 | AO1.1 | Output voltage ∝ speed. |
| 10 | **B** | 1 | AO1.1 | Parallel adds capacity at the same voltage. |
| 11 | **C** | 1 | AO1.1 | Heating depends on current, not voltage. |
| 12 | **B** | 1 | AO1.1 | A consequence of energy conservation. |
| 13 | **B** | 1 | AO1.1 | ½ × 1e-3 × 400 = 0.2 J. |
| 14 | **B** | 1 | AO1.1 | Its internal resistance is zero. |
| 15 | **B** | 1 | AO1.1 | Higher permeability. |

## Section B

### Question 16 · Chapter 29: Electrical Instrumentation Signals
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 16 (a) | A broken wire gives 0 mA, which is distinguishable from 0% (4 mA), so faults are detected ✓ <br> The 4 mA minimum can power the transmitter electronics (two-wire transmitter) ✓ | 2 | AO3.1 |  |
| 16 (b) | Full-scale output = 2 mV/V × 10 V = 20 mV ✓ <br> Fraction = 175/500 = 0.35 ✓ <br> Output = 7.0 mV ✓ | 3 | AO2.8 |  |
| 16 (c) | % = 65% ✓ <br> I = 4 + 0.65 × 16 = 14.4 mA ✓ | 2 | AO2.8 |  |
| 16 (d) | correct method / substitution ✓ <br> 4.78 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V = IR = 19.12 mA × 250 Ω = 4.78 V (so 4–20 mA → 1–5 V) |

### Question 17 · Chapter 31: Batteries and Power Systems
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | t = 5/2.5 = 2 h ✓ <br> W = 14.8 × 5 = 74 W·h ✓ <br> High discharge rate/peaks, cold, ageing or not discharging fully reduce usable capacity ✓ | 3 | AO2.8 |  |
| 17 (b) | I = 9/(12 + 1.5) ✓ <br> = 0.667 A ✓ <br> V = 0.667 × 12 = 8.0 V (or 9 − 0.667 × 1.5) ✓ | 3 | AO2.8 |  |
| 17 (c) | Four cells in series give 6 V ✓ <br> Two such strings in parallel give 4 A·h (8 cells total) ✓ | 2 | AO3.1 |  |

### Question 18 · Chapter 30: DC Network Analysis
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | E_Th = 24 × 12/18 = 16 V ✓ <br> R_Th = 6 ∥ 12 ✓ <br> = 4 Ω ✓ | 3 | AO2.8 |  |
| 18 (b) | R_L = 4 Ω ✓ <br> P = E²/4R = 256/16 = 16 W ✓ | 2 | AO2.8 |  |
| 18 (c) | 20 V alone: load ∥ right resistor = 5 Ω; V = 20 × 5/15 = 6.67 V ✓ <br> 10 V alone: V = 10 × 5/15 = 3.33 V ✓ <br> Add: V = 10 V ✓ <br> (Check with Millman: (2 + 1 + 0)/(0.1 + 0.1 + 0.1) = 10 V) ✓ | 4 | AO2.8 |  |

### Question 19 · Chapter 35: Inductors
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 19 (a) | L = N²μ0A/l ✓ <br> = 40000 × 4π × 10^-7 × 2 × 10^-4 / 0.05 ✓ <br> = 0.201 mH ✓ | 3 | AO2.8 |  |
| 19 (b) | The inductor opposes the sudden fall in current ✓ <br> di/dt is very large so v = L di/dt is very large ✓ <br> This high voltage ionises the air between the opening contacts, producing an arc ✓ | 3 | AO3.1 |  |
| 19 (c) | di/dt = 1.2/0.03 = 40 A/s ✓ <br> v = 0.05 × 40 = 2 V ✓ | 2 | AO2.8 |  |

### Question 20 · Chapter 33: Capacitors
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 20 (a) | W = ½ × 220e-6 × 330² = 12.0 J ✓ <br> Q = CV = 0.0726 C ✓ | 2 | AO2.8 |  |
| 20 (b) | A = 2.5 × 10^-3 m², d = 1 × 10^-4 m ✓ <br> C = 8.85e-12 × 4 × 2.5e-3 / 1e-4 ✓ <br> = 885 pF ✓ | 3 | AO2.8 |  |
| 20 (c) | Current through a capacitor is i = C dv/dt ✓ <br> With steady DC dv/dt = 0 so no current once charged; a changing voltage gives a current ✓ | 2 | AO3.1 |  |
| 20 (d) | correct method / substitution ✓ <br> 2 µF ✓ | 2 | AO2.8 | ALLOW answers within 1%. C = C₁C₂/(C₁+C₂) = 2 µF |

### Question 21 · Chapter 36: RC and L/R Time Constants
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | Final current = 24/12 = 2 A; τ = 0.6/12 = 50 ms ✓ <br> i = 2(1 − e^-1) ✓ <br> = 1.26 A ✓ | 3 | AO2.8 |  |
| 21 (b) | t = τ ln(12/(12 − 9)) ✓ <br> = 4.7 × ln 4 ✓ <br> = 6.52 s ✓ | 3 | AO2.8 |  |
| 21 (c) | τ = 10 000 × 470e-6 = 4.7 s ✓ <br> V = 12(1 − e^(−3/4.7)) ✓ <br> = 12 × (1 − 0.528) = 5.66 V ✓ | 3 | AO2.8 |  |

### Question 22 · Chapter 32: Physics of Conductors and Insulators
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | Current heats the wire by I²R ✓ <br> In a bundle/insulation the heat cannot escape as easily, so the temperature limit is reached at a lower current ✓ | 2 | AO3.1 |  |
| 22 (b) | A = π(0.4 × 10^-3)² = 5.03 × 10^-7 m² ✓ <br> R = ρL/A = 1.7e-8 × 25 / 5.03e-7 ✓ <br> = 0.845 Ω ✓ | 3 | AO2.8 |  |
| 22 (c) | R = 20(1 + 0.0045 × 2480) ✓ <br> ≈ 243 Ω ✓ | 2 | AO2.8 |  |
| 22 (d) | correct method / substitution ✓ <br> 25.25 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. V~drop~ = 6.06 V = 25.3% of 24 V |

### Question 23 · Chapter 34: Magnetism and Electromagnetism
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | B lags behind H; magnetising and demagnetising follow different curves (a loop) ✓ <br> Each AC cycle goes round the loop and the loop area is energy lost as heat ✓ <br> So cores use soft magnetic materials with narrow loops to reduce losses ✓ | 3 | AO3.1 |  |
| 23 (b) | ΔΦ = 8 mWb ✓ <br> v = 250 × 0.008/0.01 = 200 V ✓ | 2 | AO2.8 |  |
| 23 (c) | H = NI/l = 1000 × 0.5/0.2 = 2500 A/m ✓ <br> B = μ0 μr H = 4π × 10^-7 × 800 × 2500 ✓ <br> = 2.51 T (in practice the core would saturate near 1.5–2 T) ✓ | 3 | AO2.8 |  |

### Question 24 · Chapter 29: Electrical Instrumentation Signals
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> BD2 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 3026 = 0xBD2 |
| 24 (b) | correct method / substitution ✓ <br> 00011101 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 29 = 00011101 |
| 24 (c) | correct method / substitution ✓ <br> F52 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 3922 = 0xF52 |
| 24 (d) | correct method / substitution ✓ <br> 217.7 °C ✓ | 2 | AO2.8 | ALLOW answers within 1%. PV = 20 + (16.65 − 4)/16 × 250 = 217.7 °C |

### Question 25 · Chapter 31: Batteries and Power Systems
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 12.32 £ ✓ | 2 | AO2.8 | ALLOW answers within 1%. 2 kW × 28 h = 56 kWh; × £0.22 = £12.32 |
| 25 (b) | correct method / substitution ✓ <br> 2.274 A ✓ | 2 | AO2.8 | ALLOW answers within 1%. Power in = power out, so I~p~ = I~s~N~s~/N~p~ = 2.27 A |
| 25 (c) | correct method / substitution ✓ <br> 650.5 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V~pp~ = 2√2 V~rms~ = 651 V |
| 25 (d) | correct method / substitution ✓ <br> 26.75 kW ✓ | 2 | AO2.8 | ALLOW answers within 1%. P~in~ = P~out~/η = 26.7 kW |

## Section C · Extension model answers

### C1 · Chapter 36
A 1000 µF capacitor charged to 50 V discharges through 2.2 kΩ. What voltage remains after 3 s, and when is it below 5 V?

> [!ms]- Model answer
> $\tau = 2.2$ s. $V = 50e^{-3/2.2} = 12.8$ V. Below 5 V when $t = 2.2\ln(50/5) = 5.07$ s.

### C2 · Chapter 32
A copper motor winding measures 4.0 Ω at 20 °C and 4.6 Ω after running. Estimate its temperature.

> [!ms]- Model answer
> $4.6 = 4.0[1 + 0.004(T-20)]$ ⇒ $T - 20 = 37.5$ ⇒ $T \approx 57.5$ °C.

### C3 · Chapter 33
The voltage across a 47 µF capacitor ramps from 0 to 12 V in 3 ms. What current flows during the ramp?

> [!ms]- Model answer
> $dv/dt = 12/0.003 = 4000$ V/s. $i = 47\times10^{-6}\times4000 = 0.188$ A.
