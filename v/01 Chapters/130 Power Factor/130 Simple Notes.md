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
