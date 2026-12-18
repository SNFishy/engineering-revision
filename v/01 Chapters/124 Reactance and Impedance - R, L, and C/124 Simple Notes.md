---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 124
page: "simple"
field: "ac"
tags: ["oc/ch124", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 124"]]})
```

> [!tabs]
> [[124 Source Notes|Source]] **Simple** [[124 Trainers|Trainers]] [[124 Derivations|Derivs]] [[124 Flashcards|Flashcards]] [[124 Practice Questions|Questions]] [[124 Exam Paper|Paper]] [[124 Definitions|Defs]] [[124 Equations|Eqns]] [[123 Simple Notes|◀ 123]] [[125 Simple Notes|125 ▶]]

# 124 · Reactance and Impedance - R, L, and C (simple)

> [!lede]
> Notes for chapter 124 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 124, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 124, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 124})
```

> [!oneline] In one sentence
> Real AC circuits mix resistance, inductance and capacitance, and you solve them by writing every part as a complex impedance and using the same series, parallel, Ohm and Kirchhoff rules as DC.

## The big ideas
- **Impedances**: R, +jX_L, −jX_C.
- **Series**: add impedances. Net reactance X = X_L − X_C.
- **Parallel**: add admittances, or use Z₁Z₂/(Z₁ + Z₂).
- **Phase angle** of the circuit: θ = tan⁻¹(X/R). Positive means inductive (current lags); negative means capacitive (current leads).
- **Ohm's law** works with phasors: V = IZ.
- **Kirchhoff's laws** hold when voltages and currents are added as phasors.

## Common mistakes
- Adding voltage magnitudes around a loop instead of phasors.
- Forgetting that L and C reactances partly cancel.

> [!summary]- Key points from the book
> - Impedances of any kind add in series: ZT otal = Z1 + Z2 + . . . Zn
> - Although impedances add in series, the total impedance for a circuit containing both inductance and capacitance may be less than one or more of the individual impedances, because series inductive and capacitive impedances tend to cancel each other out. This may lead to voltage drops across components exceeding the supply voltage!
> - All rules and laws of DC circuits apply to AC circuits, so long as values are expressed in complex form rather than scalar. The only exception to this principle is the calculation of power, which is very different for AC.
> - Analysis of series-parallel AC circuits is much the same as series-parallel DC circuits. The only substantive difference is that all figures and calculations are in complex (not scalar) form.
> - It is important to remember that before series-parallel reduction (simplification) can begin, you must determine the impedance (Z) of every resistor, inductor, and capacitor. That way, all component values will be expressed in common terms (Z) instead of an incompatible mix of resistance (R), inductance (L), and capacitance (C).

> [!pagefoot]
> [[124 Source Notes|← Source notes]] [[124 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
