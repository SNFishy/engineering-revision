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

## Temperature measurement
Temperature is the most commonly measured process variable. It affects reaction rates, product quality, equipment life and safety. Various sensors are used, each with its own range, accuracy and response.

## Thermocouples
A **thermocouple** is two different metals joined at one end. A temperature difference between the measuring (hot) junction and the reference (cold) junction produces a small voltage (the **Seebeck effect**), a few tens of microvolts per degree. Types (K, J, T, N, R, S, B) use different metal pairs, covering different ranges up to over 1,700 °C. Thermocouples are rugged and cheap but less accurate than RTDs. The reference junction temperature must be measured and compensated (**cold junction compensation**), and extension wires must be of the matching type.

## RTDs
**Resistance temperature detectors** use the fact that metal resistance rises with temperature. The standard **Pt100** has 100 Ω at 0 °C and increases about 0.385 Ω per °C. RTDs are accurate and stable, typically used up to about 600 °C. Lead wire resistance adds error, so **three-wire** and **four-wire** connections are used to cancel it.

*Worked example.* A Pt100 reading 119.25 Ω corresponds to about (119.25 − 100)/0.385 ≈ 50 °C.

## Thermistors
**Thermistors** are semiconductor sensors whose resistance changes greatly with temperature (usually decreasing, NTC). They are very sensitive but non-linear and have a limited range, used in electronics and appliances.

## Non-contact measurement
**Infrared pyrometers** measure the thermal radiation from a surface, allowing measurement of moving, very hot or inaccessible objects. Accuracy depends on knowing the surface's **emissivity**.

## Thermowells
Sensors are usually installed in **thermowells**, protective tubes that allow removal without opening the process. Thermowells slow the response and must be designed to resist vibration from flowing fluid, which can cause fatigue failure.

## Other methods
**Filled systems** (liquid or gas expanding in a bulb), **bimetallic strips** and **glass thermometers** are simple mechanical methods still used for local indication.

> [!summary]- Key points from the book
> - Kirchhoﬀ’s Voltage Law: the algebraic sum of all voltages in a loop is equal to zero. Relevant to thermocouple circuit calculations, where the reference junction voltage always opposes the measurement junction voltage. Also relevant to RTD circuits when determining the amount of voltage sensed by the instrument compared to the amount of voltage dropped by the RTD resistance element.
> - Ideal Gas Law: PV = nRT, describing the relationship between gas pressure, chamber volume, gas quantity (in moles), and gas temperature. Relevant to Class III filled-bulb temperature sensors, where the increased pressure of an enclosed gas corresponds to the temperature of that gas.
> - Self-balancing opamp circuits: all self-balancing operational amplifier circuits work on the principle of negative feedback maintaining a nearly zero diﬀerential input voltage to the opamp. Making the “simplifying assumption” that the opamp’s diﬀerential input voltage is exactly zero assists in circuit analysis, as does the assumption that the input terminals draw negligible current.
> - Stefan-Boltzmann Law: dQ dt = eσAT 4, that all objects warmer than absolute zero radiate thermal energy (photons). Relevant to non-contact pyrometry, where the intensity of the received radiation is proportional to the fourth power of the object’s absolute temperature.
> - Time constant: (τ), defined as the amount of time it takes a system to change 63.2% of the way from where it began to where it will eventually stabilize. The system will be within 1% of its final value after 5 time constants’ worth of time has passed (5τ). Relevant to temperature lags caused by sensor mass and thermowells.
> - Inverse square law: the strength of a field radiating away from a point-source diminishes proportionately to the square of the distance from the source. Relevant to determining the amount of radiant energy intercepted by a sensor when monitoring a point-source of heat.

> [!pagefoot]
> [[169 Source Notes|← Source notes]] [[169 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
