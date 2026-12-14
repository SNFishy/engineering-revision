---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 28
page: "simple"
field: "elec"
tags: ["oc/ch28", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 28"]]})
```

> [!tabs]
> [[28 Source Notes|Source]] **Simple** [[28 Trainers|Trainers]] [[28 Derivations|Derivs]] [[28 Flashcards|Flashcards]] [[28 Practice Questions|Questions]] [[28 Exam Paper|Paper]] [[28 Definitions|Defs]] [[28 Equations|Eqns]] [[27 Simple Notes|◀ 27]] [[29 Simple Notes|29 ▶]]

# 28 · DC Metering Circuits (simple)

> [!lede]
> Short notes for chapter 28: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 28, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 28, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 28})
```

> [!oneline] In one sentence
> A meter movement is a tiny current sensor; adding a series multiplier makes it a voltmeter, a parallel shunt makes it an ammeter, and a battery plus resistor makes it an ohmmeter, and every real meter disturbs the circuit it measures.

## What a meter is (8.1)
- The classic [[28 Definitions#Meter movement|meter movement]] (d'Arsonval/PMMC) is a coil in a magnet's field; current makes it turn against a spring. Full-scale deflection (FSD) might be 1 mA with 500 Ω coil resistance.
- Digital meters use an ADC but the same ideas about loading apply.

## Voltmeter design (8.2)
- Put a large [[28 Definitions#Multiplier resistor|multiplier resistor]] in series: $R_{mult} = \dfrac{E_{FS}}{I_{FSD}} - R_{coil}$.
- Sensitivity in ohms per volt $= 1/I_{FSD}$ (1 mA movement → 1 kΩ/V).

## Voltmeter impact (8.3)
- The voltmeter is in parallel with what it measures, so it draws current and lowers the reading in high-resistance circuits ([[28 Definitions#Loading|loading]]). A good voltmeter has very high resistance (digital meters often 10 MΩ).

## Ammeter design and impact (8.4–8.5)
- Put a small [[28 Definitions#Shunt resistor|shunt]] in parallel so most current bypasses the movement: $R_{shunt} = \dfrac{E_{coil}}{I_{FS}-I_{FSD}}$.
- The ammeter is in series, so its resistance adds to the circuit and lowers the current. A good ammeter has very low resistance.

## Ohmmeters (8.6–8.7)
- A battery drives current through the unknown resistor and the movement. The scale is reversed and non-linear: full deflection at 0 Ω, none at ∞.
- Never use an ohmmeter on a powered circuit. High-voltage ohmmeters ("meggers") test insulation at hundreds or thousands of volts.

## Multimeters (8.8) and 4-wire measurement (8.9)
- A multimeter switches between these arrangements.
- [[28 Definitions#Kelvin (4-wire) measurement|Kelvin measurement]]: two leads carry current, two separate leads sense voltage, so lead resistance does not affect very low resistance readings.

## Bridge circuits (8.10)
- A [[28 Definitions#Wheatstone bridge|Wheatstone bridge]] compares resistances: at balance (no current in the null detector) $R_1/R_2 = R_3/R_x$, so $R_x = R_3R_2/R_1$. Very accurate because the detector only needs to show zero.

## Wattmeters and calibration (8.11–8.12)
- A wattmeter combines a current coil (in series) and a voltage coil (in parallel) so deflection ∝ $EI$.
- Odd calibration resistances can be made from series/parallel combinations of standard values.

> [!mistake] Common mistakes
> - Connecting an ammeter in parallel (short circuit) or a voltmeter in series (almost no current flows).
> - Ignoring loading when measuring across megohm resistors with a 20 kΩ/V meter.
> - Measuring resistance with the circuit powered.

> [!pagefoot]
> [[28 Source Notes|← Source notes]] [[28 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
