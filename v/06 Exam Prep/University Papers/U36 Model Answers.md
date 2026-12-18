---
cssclasses: ["oc-paper", "oc-site", "oc-exam", "oc-ms"]
page: "ms"
paper: "U36"
marks: 100
type: "unimarkscheme"
tags: ["oc/unimarkscheme"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] [[Chapters|Chapters]] [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] **[[Exam Prep|Exams]]** [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Exam Prep", "Exams"], ["University Papers", "Uni Papers"], [null, "U36 Model Answers"]]})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/openx", {"items": [["06 Exam Prep/University Papers/U36 University Paper.md", "Paper", "📄"], ["06 Exam Prep/Mistake Log.md", "Log mistakes", "✍️"]], "lead": "Open"})
```

> [!ms] U36 Model Answers · Digital & Logic · Synoptic
> Sections A and B: maximum **100 marks**. Each ✓ is one mark.
> **ecf** = error carried forward: a later mark can still be earned using an earlier wrong value correctly. **/** separates equally good wordings. **ALLOW** answers within 1% for calculations.
> Questions: [[U36 University Paper]].

## Section A

| Question | Answer | Marks | AO | Reasoning |
|---|---|---|---|---|
| 1 | **A** | 1 | AO1.1 | Parallel uses many lines. |
| 2 | **A** | 1 | AO1.1 | Each decimal digit gets its own 4 bits. |
| 3 | **A** | 1 | AO1.1 | Exceed it and logic levels fail. |
| 4 | **A** | 1 | AO1.1 | Shown as X or d. |
| 5 | **A** | 1 | AO1.1 | Memory as a function generator; FPGAs use them. |
| 6 | **A** | 1 | AO1.1 | Both outputs would be forced the same. |
| 7 | **A** | 1 | AO1.1 | L1 and L2 (or + and −). |
| 8 | **A** | 1 | AO1.1 | Exclusive OR. |
| 9 | **A** | 1 | AO1.1 | A thing and its complement can't both be true. |
| 10 | **A** | 1 | AO1.1 | L1 and L2 (or + and −). |
| 11 | **A** | 1 | AO1.1 | Only two resistor values needed. |
| 12 | **A** | 1 | AO1.1 | Edge-triggered storage. |
| 13 | **A** | 1 | AO1.1 | 2⁸ − 1. |
| 14 | **A** | 1 | AO1.1 | Full duplex is simultaneous. |
| 15 | **A** | 1 | AO1.1 | Used to build counters. |
| 16 | **A** | 1 | AO1.1 | Used for serial ↔ parallel conversion. |

## Section B

### Question 17 · Chapter 154: Shift Registers
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 17 (a) | correct method / substitution ✓ <br> 1125 Hz ✓ | 2 | AO2.8 | ALLOW answers within 1%. Each stage halves it: 4500/2^2 = 1130 Hz |
| 17 (b) | correct method / substitution ✓ <br> 14.06 Hz ✓ | 2 | AO2.8 | ALLOW answers within 1%. Each stage halves it: 1800/2^7 = 14.1 Hz |
| 17 (c) | correct method / substitution ✓ <br> 3 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 2^2 − 1 = 3 |
| 17 (d) | correct method / substitution ✓ <br> 46.88 Hz ✓ | 2 | AO2.8 | ALLOW answers within 1%. Each stage halves it: 1500/2^5 = 46.9 Hz |

### Question 18 · Chapter 151: Combinational Logic Functions
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 18 (a) | correct method / substitution ✓ <br> 0 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Substitute and work inside out: result 0. |
| 18 (b) | correct method / substitution ✓ <br> 0 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Substitute and work inside out: result 0. |
| 18 (c) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Substitute and work inside out: result 1. |
| 18 (d) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Substitute and work inside out: result 1. |

### Question 19 · Chapter 143: Numeration Systems
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 19 (a) | correct method / substitution ✓ <br> 57 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Add the place values: 57 |
| 19 (b) | correct method / substitution ✓ <br> 177 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 127 = 177₈ |

### Question 20 · Chapter 155: Digital-analog Conversion
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 20 (a) | correct method / substitution ✓ <br> 0.8203 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V = code × V_ref/2ⁿ = 42 × 0.0195 = 0.82 V |
| 20 (b) | correct method / substitution ✓ <br> 543 ✓ | 2 | AO2.8 | ALLOW answers within 1%. code = floor(1.75/0.00322) = 543 |
| 20 (c) | correct method / substitution ✓ <br> 30 kHz ✓ | 2 | AO2.8 | ALLOW answers within 1%. Nyquist: more than 2 × 15 = 30 kHz |
| 20 (d) | correct method / substitution ✓ <br> 1.121 V ✓ | 2 | AO2.8 | ALLOW answers within 1%. V = code × V_ref/2ⁿ = 87 × 0.0129 = 1.12 V |

### Question 21 · Chapter 145: Logic Gates
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 21 (a) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. OR(1, 0) = 1 |
| 21 (b) | correct method / substitution ✓ <br> 0 ✓ | 2 | AO2.8 | ALLOW answers within 1%. NOR(0, 1) = 0 |
| 21 (c) | correct method / substitution ✓ <br> 0 ✓ | 2 | AO2.8 | ALLOW answers within 1%. XOR(1, 1) = 0 |
| 21 (d) | correct method / substitution ✓ <br> 0 ✓ | 2 | AO2.8 | ALLOW answers within 1%. XNOR(1, 0) = 0 |

### Question 22 · Chapter 144: Binary Arithmetic
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 22 (a) | correct method / substitution ✓ <br> 10000100 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 36 + 96 = 132 = 10000100 |
| 22 (b) | correct method / substitution ✓ <br> 11111010 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 00000110 → invert → add 1 → 11111010 |
| 22 (c) | correct method / substitution ✓ <br> 10001100 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 55 + 85 = 140 = 10001100 |
| 22 (d) | correct method / substitution ✓ <br> -77 ✓ | 2 | AO2.8 | ALLOW answers within 1%. MSB is 1, so it's negative: 179 − 256 = -77 |

### Question 23 · Chapter 152: Multivibrators
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 23 (a) | correct method / substitution ✓ <br> 4586 Hz ✓ | 2 | AO2.8 | ALLOW answers within 1%. f = 1.44/((R1 + 2R2)C) = 4590 Hz |
| 23 (b) | correct method / substitution ✓ <br> 51.14 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. D = (R1 + R2)/(R1 + 2R2) = 51.1% |
| 23 (c) | correct method / substitution ✓ <br> 2085 Hz ✓ | 2 | AO2.8 | ALLOW answers within 1%. f = 1.44/((R1 + 2R2)C) = 2080 Hz |
| 23 (d) | correct method / substitution ✓ <br> 54.95 % ✓ | 2 | AO2.8 | ALLOW answers within 1%. D = (R1 + R2)/(R1 + 2R2) = 55% |

### Question 24 · Chapter 153: Sequential Circuits
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 24 (a) | correct method / substitution ✓ <br> 525 Hz ✓ | 2 | AO2.8 | ALLOW answers within 1%. Each stage halves it: 2100/2^2 = 525 Hz |
| 24 (b) | correct method / substitution ✓ <br> 4095 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 2^12 − 1 = 4095 |
| 24 (c) | correct method / substitution ✓ <br> 8 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 2ⁿ ≥ 176 → n = 8 |
| 24 (d) | correct method / substitution ✓ <br> 5 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 2ⁿ ≥ 25 → n = 5 |

### Question 25 · Chapter 157: Digital Storage (Memory)
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 25 (a) | correct method / substitution ✓ <br> 4096 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 2^12 = 4,096 |
| 25 (b) | correct method / substitution ✓ <br> 65540 kb ✓ | 2 | AO2.8 | ALLOW answers within 1%. 2^24 × 4 = 67,108,864 bits = 65500 kb |
| 25 (c) | correct method / substitution ✓ <br> 1.678×10^7^ ✓ | 2 | AO2.8 | ALLOW answers within 1%. 2^24 = 16,777,216 |
| 25 (d) | correct method / substitution ✓ <br> 64 kb ✓ | 2 | AO2.8 | ALLOW answers within 1%. 2^14 × 4 = 65,536 bits = 64 kb |

### Question 26 · Chapter 158: Principles of Digital Computing
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 26 (a) | correct method / substitution ✓ <br> 251 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 0xFB = 251 |
| 26 (b) | correct method / substitution ✓ <br> 320 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 208 = 320₈ |
| 26 (c) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. 1 = 1₈ |
| 26 (d) | correct method / substitution ✓ <br> AA ✓ | 2 | AO2.8 | ALLOW answers within 1%. 170 = 0xAA |

### Question 27 · Chapter 149: Boolean Algebra
| Question | Answer | Marks | AO | Guidance |
|---|---|---|---|---|
| 27 (a) | correct method / substitution ✓ <br> 0 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Substitute and work inside out: result 0. |
| 27 (b) | correct method / substitution ✓ <br> 0 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Substitute and work inside out: result 0. |
| 27 (c) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Substitute and work inside out: result 1. |
| 27 (d) | correct method / substitution ✓ <br> 1 ✓ | 2 | AO2.8 | ALLOW answers within 1%. Substitute and work inside out: result 1. |
