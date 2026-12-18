---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 125
page: "simple"
field: "ac"
tags: ["oc/ch125", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 125"]]})
```

> [!tabs]
> [[125 Source Notes|Source]] **Simple** [[125 Trainers|Trainers]] [[125 Derivations|Derivs]] [[125 Flashcards|Flashcards]] [[125 Practice Questions|Questions]] [[125 Exam Paper|Paper]] [[125 Definitions|Defs]] [[125 Equations|Eqns]] [[124 Simple Notes|◀ 124]] [[126 Simple Notes|126 ▶]]

# 125 · Resonance (simple)

> [!lede]
> Notes for chapter 125 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 125, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 125, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 125})
```

> [!oneline] In one sentence
> Resonance happens at the frequency where inductive and capacitive reactances are equal, f₀ = 1/(2π√LC), giving minimum impedance in a series circuit and maximum impedance in a parallel (tank) circuit.

## The big ideas
- **Resonant frequency**: f₀ = 1/(2π√(LC)).
- **Series resonance**: X_L = X_C cancel, Z = R (minimum), current is maximum, and the L and C voltages can be much larger than the supply.
- **Parallel (tank) resonance**: impedance is maximum, line current is minimum, energy swings between L and C.
- **Q factor** sets the sharpness: bandwidth = f₀/Q.
- **Uses**: radio tuning, filters, oscillators. **Problems**: unwanted resonance can cause dangerous voltages.

## Common mistakes
- Saying series resonance gives maximum impedance.
- Forgetting the square root in f₀.

## What resonance is
In an LC circuit, energy sloshes between the inductor's magnetic field and the capacitor's electric field, like a swinging pendulum trading kinetic and potential energy. This natural oscillation happens at the **resonant frequency** f₀ = 1/(2π√(LC)). At this frequency, the inductive and capacitive reactances are equal: X_L = X_C.

*Worked example.* L = 10 mH and C = 1 µF give f₀ = 1/(2π√(0.01 × 10⁻⁶)) ≈ 1,592 Hz.

## Series resonance
In a series RLC circuit at resonance, the reactances cancel, so the impedance is just R, its **minimum** value. The current is at its **maximum**, limited only by resistance, and is in phase with the voltage. The voltages across L and C can be much larger than the supply voltage: they are Q times the supply, where the **quality factor** Q = X_L/R. This voltage magnification is useful but can damage components if they're not rated for it.

## Parallel resonance
In a parallel LC circuit at resonance, the inductor and capacitor currents are equal and opposite, so they cancel in the supply line. The impedance is at its **maximum**, and the line current is at its minimum, even though large currents circulate between L and C. This "tank circuit" is used in oscillators and radio tuners.

## Bandwidth and selectivity
A resonant circuit responds strongly near f₀ and weakly elsewhere. The **bandwidth** is the range of frequencies between the half-power points (where the response falls to 70.7% of its peak). Bandwidth = f₀/Q: a high Q gives a narrow, sharp response (good selectivity), while a low Q gives a broad response.

## Uses and dangers
Resonance is used in radio tuning, filters, oscillators, induction heating and wireless charging. It can also be a problem: unintended resonances in power systems can cause dangerous over-voltages, and in mechanical systems resonance can cause destructive vibrations, such as bridges oscillating in wind.

> [!summary]- Key points from the book
> - A capacitor and inductor directly connected together form something called a tank circuit, which oscillates (or resonates) at one particular frequency. At that frequency, energy is alternately shuffled between the capacitor and the inductor in the form of alternating voltage and current 90 degrees out of phase with each other.
> - When the power supply frequency for an AC circuit exactly matches that circuit’s natural oscillation frequency as set by the L and C components, a condition of resonance will have been reached.
> - Resonance occurs when capacitive and inductive reactances are equal to each other.
> - For a tank circuit with no resistance (R), resonant frequency can be calculated with the following formula:
> - The total impedance of a series LC circuit approaches zero as the power supply frequency approaches resonance.
> - The same formula for determining resonant frequency in a simple tank circuit applies to simple series circuits as well.
> - Extremely high voltages can be formed across the individual components of series LC circuits at resonance, due to high current flows and substantial individual component impedances.
> - Resonance can be employed to maintain AC circuit oscillations at a constant frequency, just as a pendulum can be used to maintain constant oscillation speed in a timekeeping mechanism.
> - Resonance can be exploited for its impedance properties: either dramatically increasing or decreasing impedance for certain frequencies. Circuits designed to screen certain frequencies out of a mix of different frequencies are called filters.
> - Added resistance to an LC circuit can cause a condition known as antiresonance, where the peak impedance effects happen at frequencies other than that which gives equal capacitive and inductive reactances.
> - Resistance inherent in real-world inductors can contribute greatly to conditions of antiresonance. One source of such resistance is the skin effect, caused by the exclusion of AC current from the center of conductors. Another source is that of core losses in iron-core inductors.
> - In a simple series LC circuit containing resistance (an “RLC” circuit), resistance does not produce antiresonance. Resonance still occurs when capacitive and inductive reactances are equal.

> [!pagefoot]
> [[125 Source Notes|← Source notes]] [[125 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
