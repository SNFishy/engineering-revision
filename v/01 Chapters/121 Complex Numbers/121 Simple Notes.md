---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 121
page: "simple"
field: "ac"
tags: ["oc/ch121", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 121"]]})
```

> [!tabs]
> [[121 Source Notes|Source]] **Simple** [[121 Trainers|Trainers]] [[121 Derivations|Derivs]] [[121 Flashcards|Flashcards]] [[121 Practice Questions|Questions]] [[121 Exam Paper|Paper]] [[121 Definitions|Defs]] [[121 Equations|Eqns]] [[120 Simple Notes|◀ 120]] [[122 Simple Notes|122 ▶]]

# 121 · Complex Numbers (simple)

> [!lede]
> Notes for chapter 121 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 121, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 121, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 121})
```

> [!oneline] In one sentence
> Complex numbers let us treat AC voltages and currents as phasors with both size and phase, so AC circuit maths becomes ordinary algebra in rectangular (a + jb) or polar (M∠θ) form.

## The big ideas
- **j** = √−1 (engineers use j because i means current).
- **Rectangular form**: a + jb; real part on the horizontal axis, imaginary on the vertical.
- **Polar form**: M∠θ, where M = √(a² + b²) and θ = tan⁻¹(b/a).
- **Add and subtract** in rectangular form.
- **Multiply and divide** in polar form: multiply magnitudes and add angles; divide magnitudes and subtract angles.
- **Phasors** represent sinusoids of the same frequency as rotating vectors frozen at t = 0.

## Common mistakes
- Adding polar numbers directly by adding magnitudes.
- Getting the angle in the wrong quadrant when a is negative.

## Why complex numbers
AC circuits involve quantities with both a size and a phase angle. Adding sine waves directly with trigonometry is tedious. **Complex numbers** represent each sinusoid as a single number with a magnitude and an angle, turning AC circuit analysis into arithmetic that follows the same rules as DC (Ohm's law, Kirchhoff's laws), just with complex values.

## Two forms
A complex number can be written in:
- **Rectangular form**: a + jb, where a is the real part, b the imaginary part, and j = √−1 (engineers use j because i means current).
- **Polar form**: M∠θ, where M is the magnitude and θ the angle.
Converting: M = √(a² + b²), θ = tan⁻¹(b/a) (checking the quadrant); and a = M cos θ, b = M sin θ.

## Arithmetic
- **Adding and subtracting**: easiest in rectangular form. Add the real parts and the imaginary parts separately.
- **Multiplying and dividing**: easiest in polar form. Multiply magnitudes and add angles; divide magnitudes and subtract angles.

*Worked example.* (3 + j4) + (1 − j2) = 4 + j2. In polar form, 3 + j4 = 5∠53.1°. Multiplying 5∠53.1° by 2∠−20° gives 10∠33.1°. Dividing 5∠53.1° by 2∠−20° gives 2.5∠73.1°.

## Phasors
A **phasor** represents a sinusoidal voltage or current as a complex number with its RMS (or peak) magnitude and phase angle. A voltage of 120 V RMS leading by 30° is 120∠30° V. Phasor diagrams draw these as arrows, making phase relationships easy to see. Adding phasors is like adding vectors.

## Impedance as a complex number
Resistors, inductors and capacitors all have an **impedance** Z, a complex number in ohms. Resistance is real (R∠0°), inductive reactance is +jX_L (90° leading), capacitive reactance is −jX_C (90° lagging). With complex impedance, Ohm's law V = IZ works for AC circuits, with the phase angles handled automatically.

> [!summary]- Key points from the book
> - A scalar number is the type of mathematical object that people are used to using in everyday life: a one-dimensional quantity like temperature, length, weight, etc.
> - A complex number is a mathematical quantity representing two dimensions of magnitude and direction.
> - A vector is a graphical representation of a complex number. It looks like an arrow, with a starting point, a tip, a definite length, and a definite direction. Sometimes the word phasor is used in electrical applications where the angle of the vector represents phase shift between waveforms.
> - When used to describe an AC quantity, the length of a vector represents the amplitude of the wave while the angle of a vector represents the phase angle of the wave relative to some other (reference) waveform.
> - DC voltages can only either directly aid or directly oppose each other when connected in series. AC voltages may aid or oppose to any degree depending on the phase shift between them.
> - Polar notation denotes a complex number in terms of its vector’s length and angular direction from the starting point. Example: fly 45 miles 203o (West by Southwest).
> - Rectangular notation denotes a complex number in terms of its horizontal and vertical dimensions. Example: drive 41 miles West, then turn and drive 18 miles South.
> - In rectangular notation, the first quantity is the “real” component (horizontal dimension of vector) and the second quantity is the “imaginary” component (vertical dimension of vector). The imaginary component is preceded by a lower-case “j,” sometimes called the j operator.
> - Both polar and rectangular forms of notation for a complex number can be related graphically in the form of a right triangle, with the hypotenuse representing the vector itself (polar form: hypotenuse length = magnitude; angle with respect to horizontal side = angle), the horizontal side representing the rectangular “real” component, and the vertical side representing the rectangular “imaginary” component.
> - To add complex numbers in rectangular form, add the real components and add the imaginary components. Subtraction is similar.
> - To multiply complex numbers in polar form, multiply the magnitudes and add the angles. To divide, divide the magnitudes and subtract one angle from the other.
> - Polarity markings are sometimes given to AC voltages in circuit schematics in order to provide a frame of reference for their phase angles.
> - All the laws and rules of DC circuits apply to AC circuits, with the exception of power calculations (Joule’s Law), so long as all values are expressed and manipulated in complex form, and all voltages and currents are at the same frequency.
> - When reversing the direction of a vector (equivalent to reversing the polarity of an AC voltage source in relation to other voltage sources), it can be expressed in either of two different ways: adding 180o to the angle, or reversing the sign of the magnitude.
> - Meter measurements in an AC circuit correspond to the polar magnitudes of calculated values. Rectangular expressions of complex quantities in an AC circuit have no direct, empirical equivalent, although they are convenient for performing addition and subtraction, as Kirchhoff’s Voltage and Current Laws require.

> [!pagefoot]
> [[121 Source Notes|← Source notes]] [[121 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
