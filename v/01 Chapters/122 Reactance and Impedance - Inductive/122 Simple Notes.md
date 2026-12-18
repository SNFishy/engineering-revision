---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 122
page: "simple"
field: "ac"
tags: ["oc/ch122", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 122"]]})
```

> [!tabs]
> [[122 Source Notes|Source]] **Simple** [[122 Trainers|Trainers]] [[122 Derivations|Derivs]] [[122 Flashcards|Flashcards]] [[122 Practice Questions|Questions]] [[122 Exam Paper|Paper]] [[122 Definitions|Defs]] [[122 Equations|Eqns]] [[121 Simple Notes|◀ 121]] [[123 Simple Notes|123 ▶]]

# 122 · Reactance and Impedance - Inductive (simple)

> [!lede]
> Notes for chapter 122 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 122, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 122, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 122})
```

> [!oneline] In one sentence
> An inductor opposes changes in current, so in AC it has a reactance X_L = 2πfL that rises with frequency and makes current lag voltage by 90°.

## The big ideas
- **Inductive reactance**: X_L = 2πfL ohms. Doubles if frequency doubles.
- **Phase**: in a pure inductor, current lags voltage by 90° ("ELI": voltage E leads current I in L).
- **Impedance** of R and L in series: Z = R + jX_L, |Z| = √(R² + X_L²).
- **Pure inductors use no real power**: energy is stored in the magnetic field and returned each cycle.
- **Real inductors** have winding resistance, so Q = X_L/R describes quality.

## Common mistakes
- Adding R and X_L arithmetically instead of as phasors.
- Forgetting that X_L is zero at DC.

## How inductors behave with AC
An inductor opposes changes in current. With AC, the current is always changing, so the inductor constantly opposes it, limiting the current. This opposition is called **inductive reactance**: X_L = 2πfL = ωL, in ohms. It increases with frequency: at DC (f = 0) an inductor has no reactance, while at high frequencies it blocks current strongly.

*Worked example.* A 100 mH inductor at 50 Hz has X_L = 2π × 50 × 0.1 = 31.4 Ω. At 5 kHz it would be 3,140 Ω.

## Phase shift
In a pure inductor, the voltage is greatest when the current is changing fastest, which happens as the current crosses zero. So the **current lags the voltage by 90°**. A memory aid is **ELI the ICE man**: in an inductor (L), voltage (E) comes before current (I); in a capacitor (C), current comes before voltage.

## Power in an inductor
An ideal inductor stores energy in its magnetic field for a quarter-cycle and returns it the next quarter-cycle. Over a full cycle, it uses no net power. The power that flows back and forth is called **reactive power** (measured in VAR).

## Series and parallel RL circuits
Real inductors have resistance, and circuits combine resistors with inductors. In a series RL circuit, the **impedance** is Z = R + jX_L, with magnitude √(R² + X_L²) and angle tan⁻¹(X_L/R). The current lags the source voltage by an angle between 0° and 90°.

*Worked example.* R = 40 Ω in series with X_L = 30 Ω: Z = 50∠36.9° Ω. With 100 V across it, I = 2∠−36.9° A. The resistor drops 80 V and the inductor 60 V; they add as phasors (not arithmetically) to 100 V.

## Quality factor
An inductor's **Q factor** is X_L/R, the ratio of its reactance to its resistance. A high-Q inductor is nearly ideal; a low-Q one wastes more energy as heat. Q matters for filters and resonant circuits.

> [!summary]- Key points from the book
> - Inductive reactance is the opposition that an inductor offers to alternating current due to its phase-shifted storage and release of energy in its magnetic field. Reactance is symbolized by the capital letter “X” and is measured in ohms just like resistance (R).
> - Inductive reactance can be calculated using this formula: XL = 2πfL
> - The angular velocity of an AC circuit is another way of expressing its frequency, in units of electrical radians per second instead of cycles per second. It is symbolized by the lowercase Greek letter “omega,” or ω.
> - Inductive reactance increases with increasing frequency. In other words, the higher the frequency, the more it opposes the AC flow of electrons.
> - Impedance is the total measure of opposition to electric current and is the complex (vector) sum of (“real”) resistance and (“imaginary”) reactance. It is symbolized by the letter “Z” and measured in ohms, just like resistance (R) and reactance (X).
> - Impedances (Z) are managed just like resistances (R) in series circuit analysis: series impedances add to form the total impedance. Just be sure to perform all calculations in complex (not scalar) form! ZT otal = Z1 + Z2 + . . . Zn
> - A purely resistive impedance will always have a phase angle of exactly 0o (ZR = R Ω 0o).
> - A purely inductive impedance will always have a phase angle of exactly +90o (ZL = XL Ω 90o).
> - Ohm’s Law for AC circuits: E = IZ ; I = E/Z ; Z = E/I
> - When resistors and inductors are mixed together in circuits, the total impedance will have a phase angle somewhere between 0o and +90o. The circuit current will have a phase angle somewhere between 0o and -90o.
> - Series AC circuits exhibit the same fundamental properties as series DC circuits: current is uniform throughout the circuit, voltage drops add to form the total voltage, and impedances add to form the total impedance.
> - Impedances (Z) are managed just like resistances (R) in parallel circuit analysis: parallel impedances diminish to form the total impedance, using the reciprocal formula. Just be sure to perform all calculations in complex (not scalar) form! ZT otal = 1/(1/Z1 + 1/Z2 + . . . 1/Zn)
> - When resistors and inductors are mixed together in parallel circuits (just as in series circuits), the total impedance will have a phase angle somewhere between 0o and +90o. The circuit current will have a phase angle somewhere between 0o and -90o.
> - Parallel AC circuits exhibit the same fundamental properties as parallel DC circuits: voltage is uniform throughout the circuit, branch currents add to form the total current, and impedances diminish (through the reciprocal formula) to form the total impedance.

> [!pagefoot]
> [[122 Source Notes|← Source notes]] [[122 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
