---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 130
page: "simple"
field: "ac"
tags: ["oc/ch130", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 130"]]})
```

> [!tabs]
> [[130 Source Notes|Source]] **Simple** [[130 Trainers|Trainers]] [[130 Derivations|Derivs]] [[130 Flashcards|Flashcards]] [[130 Practice Questions|Questions]] [[130 Exam Paper|Paper]] [[130 Definitions|Defs]] [[130 Equations|Eqns]] [[129 Simple Notes|◀ 129]] [[131 Simple Notes|131 ▶]]

# 130 · Power Factor (simple)

> [!lede]
> Notes for chapter 130 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 130, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 130, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 130})
```

> [!oneline] In one sentence
> Power factor is the ratio of real power to apparent power, cos φ, and a low power factor (usually from inductive loads like motors) means more current for the same useful power, which correction capacitors fix.

## The big ideas
- **Real power** P (watts) does work. **Reactive power** Q (VAR) sloshes back and forth. **Apparent power** S (VA) = VI.
- **Power triangle**: S² = P² + Q²; power factor = P/S = cos φ.
- **Lagging PF** from inductive loads; **leading** from capacitive.
- **Low PF** costs: higher current, bigger cables, more losses, and utility charges.
- **Correction**: add capacitors in parallel to cancel inductive VARs: Q_C = P(tan φ₁ − tan φ₂).

## Common mistakes
- Adding P and Q arithmetically for S.
- Putting correction capacitors in series.

## What power factor is
In AC circuits with inductors or capacitors, current and voltage are out of phase. Only the part of the current in phase with the voltage delivers useful power. The **power factor** (PF) is the ratio of **true power** (P, watts) to **apparent power** (S = V × I, volt-amperes): PF = P/S = cos θ, where θ is the phase angle between voltage and current.

## The power triangle
True power P, **reactive power** Q (VAR) and apparent power S form a right-angled triangle: S² = P² + Q². Reactive power flows back and forth between the source and the inductors or capacitors, doing no useful work, but the current that carries it still flows in the wires.

## Why low power factor is a problem
Most industrial loads (motors, transformers) are inductive, so their current lags the voltage, giving a **lagging** power factor. A low power factor means more current is needed for the same useful power. This causes larger I²R losses in cables, needs bigger cables and transformers, and reduces the capacity of the supply system. Utilities often charge industrial customers extra for low power factor.

## Power factor correction
Because capacitors draw leading reactive current, adding capacitors in parallel with inductive loads cancels some of the lagging reactive power, raising the power factor towards 1. The capacitor's reactive power needed is Q_C = P(tan θ₁ − tan θ₂), where θ₁ and θ₂ are the angles before and after correction.

*Worked example.* A motor takes 10 kW at a power factor of 0.7 lagging (θ₁ = 45.6°, tan = 1.02). To correct to 0.95 (θ₂ = 18.2°, tan = 0.33), you need Q_C = 10 × (1.02 − 0.33) ≈ 6.9 kVAR of capacitance. The current from the supply falls by about 26%.

## Practical points
Correction is usually done close to the loads or at the main switchboard, often with automatic capacitor banks that switch in steps as the load changes. Over-correcting gives a leading power factor, which can cause voltage rises. With non-linear loads (lots of electronics), harmonics also reduce the power factor, and capacitors alone may not fix it; filters or active correction may be needed.

> [!summary]- Key points from the book
> - In a purely resistive circuit, all circuit power is dissipated by the resistor(s). Voltage and current are in phase with each other.
> - In a purely reactive circuit, no circuit power is dissipated by the load(s). Rather, power is alternately absorbed from and returned to the AC source. Voltage and current are 90o out of phase with each other.
> - In a circuit consisting of resistance and reactance mixed, there will be more power dissipated by the load(s) than returned, but some power will definitely be dissipated and some will merely be absorbed and returned. Voltage and current in such a circuit will be out of phase by a value somewhere between 0o and 90o.
> - Power dissipated by a load is referred to as true power. True power is symbolized by the letter P and is measured in the unit of Watts (W).
> - Power merely absorbed and returned in load due to its reactive properties is referred to as reactive power. Reactive power is symbolized by the letter Q and is measured in the unit of Volt-Amps-Reactive (VAR).
> - Total power in an AC circuit, both dissipated and absorbed/returned is referred to as apparent power. Apparent power is symbolized by the letter S and is measured in the unit of Volt-Amps (VA).
> - These three types of power are trigonometrically related to one another. In a right triangle, P = adjacent length, Q = opposite length, and S = hypotenuse length. The opposite angle is equal to the circuit’s impedance (Z) phase angle.
> - Poor power factor in an AC circuit may be “corrected”, or re-established at a value close to 1, by adding a parallel reactance opposite the effect of the load’s reactance. If the load’s reactance is inductive in nature (which is almost always will be), parallel capacitance is what is needed to correct poor power factor.

> [!pagefoot]
> [[130 Source Notes|← Source notes]] [[130 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
