---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 169
page: "simple"
field: "inst"
tags: ["oc/ch169", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 169"]]})
```

> [!tabs]
> [[169 Source Notes|Source]] **Simple** [[169 Trainers|Trainers]] [[169 Derivations|Derivs]] [[169 Flashcards|Flashcards]] [[169 Practice Questions|Questions]] [[169 Exam Paper|Paper]] [[169 Definitions|Defs]] [[169 Equations|Eqns]] [[168 Simple Notes|◀ 168]] [[170 Simple Notes|170 ▶]]

# 169 · Continuous Temperature Measurement (simple)

> [!lede]
> Notes for chapter 169 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 169, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 169, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 169})
```

> [!oneline] In one sentence
> Temperature is measured continuously with thermocouples (two metals making a voltage), RTDs (resistance rising with temperature), thermistors and non-contact pyrometers, each with its own range and accuracy.

## The big ideas
- **Thermocouples** (Seebeck effect): types J, K, T, etc.; need cold-junction compensation; rugged and wide range.
- **RTDs**: Pt100 is 100 Ω at 0 °C, about 0.385 Ω/°C; accurate and stable; 3- or 4-wire connections cancel lead resistance.
- **Thermistors**: large, non-linear resistance change; NTC falls with temperature.
- **Pyrometers** measure infrared radiation without contact; need correct emissivity.
- **Thermowells** protect sensors but slow response.

## Common mistakes
- Using ordinary copper wire to extend a thermocouple.
- Connecting an RTD with two wires over a long distance.

> [!summary]- Key points from the book
> - Kirchhoﬀ’s Voltage Law: the algebraic sum of all voltages in a loop is equal to zero. Relevant to thermocouple circuit calculations, where the reference junction voltage always opposes the measurement junction voltage. Also relevant to RTD circuits when determining the amount of voltage sensed by the instrument compared to the amount of voltage dropped by the RTD resistance element.
> - Ideal Gas Law: PV = nRT, describing the relationship between gas pressure, chamber volume, gas quantity (in moles), and gas temperature. Relevant to Class III filled-bulb temperature sensors, where the increased pressure of an enclosed gas corresponds to the temperature of that gas.
> - Self-balancing opamp circuits: all self-balancing operational amplifier circuits work on the principle of negative feedback maintaining a nearly zero diﬀerential input voltage to the opamp. Making the “simplifying assumption” that the opamp’s diﬀerential input voltage is exactly zero assists in circuit analysis, as does the assumption that the input terminals draw negligible current.
> - Stefan-Boltzmann Law: dQ dt = eσAT 4, that all objects warmer than absolute zero radiate thermal energy (photons). Relevant to non-contact pyrometry, where the intensity of the received radiation is proportional to the fourth power of the object’s absolute temperature.
> - Time constant: (τ), defined as the amount of time it takes a system to change 63.2% of the way from where it began to where it will eventually stabilize. The system will be within 1% of its final value after 5 time constants’ worth of time has passed (5τ). Relevant to temperature lags caused by sensor mass and thermowells.
> - Inverse square law: the strength of a field radiating away from a point-source diminishes proportionately to the square of the distance from the source. Relevant to determining the amount of radiant energy intercepted by a sensor when monitoring a point-source of heat.

> [!pagefoot]
> [[169 Source Notes|← Source notes]] [[169 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
