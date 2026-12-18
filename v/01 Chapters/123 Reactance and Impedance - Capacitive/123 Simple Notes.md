---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 123
page: "simple"
field: "ac"
tags: ["oc/ch123", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 123"]]})
```

> [!tabs]
> [[123 Source Notes|Source]] **Simple** [[123 Trainers|Trainers]] [[123 Derivations|Derivs]] [[123 Flashcards|Flashcards]] [[123 Practice Questions|Questions]] [[123 Exam Paper|Paper]] [[123 Definitions|Defs]] [[123 Equations|Eqns]] [[122 Simple Notes|◀ 122]] [[124 Simple Notes|124 ▶]]

# 123 · Reactance and Impedance - Capacitive (simple)

> [!lede]
> Notes for chapter 123 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 123, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 123, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 123})
```

> [!oneline] In one sentence
> A capacitor opposes changes in voltage, so in AC its reactance X_C = 1/(2πfC) falls with frequency and current leads voltage by 90°.

## The big ideas
- **Capacitive reactance**: X_C = 1/(2πfC). Halves if frequency doubles.
- **Phase**: current leads voltage by 90° ("ICE": current I leads voltage E in C).
- **At DC** a capacitor blocks current (infinite reactance) once charged.
- **Series RC**: Z = R − jX_C, |Z| = √(R² + X_C²).
- **Parallel RC**: add admittances (Y = 1/Z) or use product-over-sum with complex numbers.
- **No real power** is used by a pure capacitor.

## Common mistakes
- Thinking X_C rises with frequency.
- Forgetting the minus sign in −jX_C.

## How capacitors behave with AC
A capacitor opposes changes in voltage. With AC, it charges and discharges every half-cycle, so current flows in the circuit even though no charge crosses the dielectric. Its opposition to AC is **capacitive reactance**: X_C = 1/(2πfC) = 1/(ωC). Unlike inductors, X_C **falls as frequency rises**: a capacitor blocks DC completely but passes high frequencies easily.

*Worked example.* A 10 µF capacitor at 50 Hz has X_C = 1/(2π × 50 × 10 × 10⁻⁶) ≈ 318 Ω. At 5 kHz it is only 3.18 Ω.

## Phase shift
In a capacitor, the current is greatest when the voltage is changing fastest, which happens as the voltage crosses zero. So the **current leads the voltage by 90°** (the "ICE" in ELI the ICE man).

## Power
Like an inductor, an ideal capacitor stores and returns energy each cycle and consumes no net power; it only exchanges reactive power. Real capacitors have small losses, described by their **dissipation factor** or equivalent series resistance (ESR).

## Series and parallel RC circuits
In a series RC circuit, Z = R − jX_C, with magnitude √(R² + X_C²) and a negative angle, so the current leads the voltage. In a parallel RC circuit, it's easier to add **admittances** (Y = 1/Z), since parallel admittances add like conductances.

*Worked example.* R = 300 Ω in series with X_C = 400 Ω: Z = 500∠−53.1° Ω. With 10 V applied, I = 20∠53.1° mA, leading the voltage.

## Uses
Capacitors' frequency-dependent behaviour is used in **coupling** (passing AC signals between amplifier stages while blocking DC), **decoupling** (shorting high-frequency noise to ground), **filters**, **timing** and **phase-shift** circuits, and for **power factor correction** in power systems.

> [!summary]- Key points from the book
> - Capacitive reactance is the opposition that a capacitor offers to alternating current due to its phase-shifted storage and release of energy in its electric field. Reactance is symbolized by the capital letter “X” and is measured in ohms just like resistance (R).
> - Capacitive reactance can be calculated using this formula: XC = 1/(2πfC)
> - Capacitive reactance decreases with increasing frequency. In other words, the higher the frequency, the less it opposes (the more it “conducts”) the AC flow of electrons.
> - Impedance is the total measure of opposition to electric current and is the complex (vector) sum of (“real”) resistance and (“imaginary”) reactance.
> - Impedances (Z) are managed just like resistances (R) in series circuit analysis: series impedances add to form the total impedance. Just be sure to perform all calculations in complex (not scalar) form! ZT otal = Z1 + Z2 + . . . Zn
> - Please note that impedances always add in series, regardless of what type of components comprise the impedances. That is, resistive impedance, inductive impedance, and capacitive impedance are to be treated the same way mathematically.
> - A purely resistive impedance will always have a phase angle of exactly 0o (ZR = R Ω 0o).
> - A purely capacitive impedance will always have a phase angle of exactly -90o (ZC = XC Ω -90o).
> - Ohm’s Law for AC circuits: E = IZ ; I = E/Z ; Z = E/I
> - When resistors and capacitors are mixed together in circuits, the total impedance will have a phase angle somewhere between 0o and -90o.
> - Series AC circuits exhibit the same fundamental properties as series DC circuits: current is uniform throughout the circuit, voltage drops add to form the total voltage, and impedances add to form the total impedance.
> - Impedances (Z) are managed just like resistances (R) in parallel circuit analysis: parallel impedances diminish to form the total impedance, using the reciprocal formula. Just be sure to perform all calculations in complex (not scalar) form! ZT otal = 1/(1/Z1 + 1/Z2 + . . . 1/Zn)
> - When resistors and capacitors are mixed together in parallel circuits (just as in series circuits), the total impedance will have a phase angle somewhere between 0o and -90o. The circuit current will have a phase angle somewhere between 0o and +90o.
> - Parallel AC circuits exhibit the same fundamental properties as parallel DC circuits: voltage is uniform throughout the circuit, branch currents add to form the total current, and impedances diminish (through the reciprocal formula) to form the total impedance.

> [!pagefoot]
> [[123 Source Notes|← Source notes]] [[123 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
