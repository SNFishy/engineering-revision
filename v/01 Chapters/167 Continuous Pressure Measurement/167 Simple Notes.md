---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 167
page: "simple"
field: "inst"
tags: ["oc/ch167", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 167"]]})
```

> [!tabs]
> [[167 Source Notes|Source]] **Simple** [[167 Trainers|Trainers]] [[167 Derivations|Derivs]] [[167 Flashcards|Flashcards]] [[167 Practice Questions|Questions]] [[167 Exam Paper|Paper]] [[167 Definitions|Defs]] [[167 Equations|Eqns]] [[166 Simple Notes|◀ 166]] [[168 Simple Notes|168 ▶]]

# 167 · Continuous Pressure Measurement (simple)

> [!lede]
> Notes for chapter 167 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 167, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 167, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 167})
```

> [!oneline] In one sentence
> Continuous pressure measurement uses elastic elements (Bourdon tubes, diaphragms, bellows) or electronic sensors (strain gauge, capacitive, piezoresistive) referenced to gauge, absolute or differential pressure.

## The big ideas
- **Gauge** pressure is relative to atmosphere; **absolute** is relative to vacuum; **differential** is between two points.
- **Bourdon tube**: curved tube straightens under pressure; common dial gauges.
- **Diaphragms and bellows** for lower pressures.
- **DP cells** (differential pressure transmitters) also measure level and flow.
- **Manometers** use liquid column height: P = ρgh.
- **Accessories**: manifolds, impulse lines, snubbers, diaphragm seals.

## Common mistakes
- Mixing up gauge and absolute pressure.
- Blocking or leaving gas in liquid impulse lines.

## Pressure basics
**Pressure** is force per unit area. It is measured as **gauge pressure** (relative to atmosphere), **absolute pressure** (relative to a perfect vacuum) or **differential pressure** (the difference between two points). Units include pascals, bar, psi and inches or millimetres of water column. Pressure measurement is also used to infer level and flow, so it is the most common process measurement.

## Mechanical pressure elements
- **Bourdon tubes** are curved tubes that straighten slightly under pressure, moving a pointer. They are the most common pressure gauges.
- **Bellows** and **diaphragms** expand or flex with pressure, useful for lower pressures.
- **Manometers** use a column of liquid; the height difference gives the pressure difference (Δp = ρgh). They're simple and accurate, often used as standards.

## Electronic sensors
Electronic pressure transmitters convert the movement of a diaphragm into an electrical signal:
- **Strain gauge** sensors measure the strain in a diaphragm using resistance changes.
- **Capacitive** sensors measure the change in capacitance as a diaphragm moves between plates; they are accurate and stable, and widely used in differential pressure transmitters.
- **Piezoresistive** silicon sensors combine the diaphragm and strain gauges on a chip.
- **Resonant** sensors measure how a vibrating element's frequency changes with pressure.

## Differential pressure transmitters
**DP transmitters** have high and low pressure ports. They are used for flow measurement (across an orifice plate), level measurement (the pressure of a liquid column), and filter monitoring. They're installed with **manifolds** (three- or five-valve) that allow them to be isolated, equalised and vented safely.

## Installation
Pressure instruments must be protected from process conditions: **seals** with capillaries keep corrosive or hot fluids away from the sensor; **siphons** (pigtails) protect gauges from steam; **snubbers** dampen pulsation. Impulse lines must slope correctly so gas drains up and liquid drains down, preventing trapped bubbles or liquid from causing errors.

> [!summary]- Key points from the book
> - Definition of pressure: P = F A (pressure is the amount of force applied over a specified area by a fluid.
> - Pascal’s principle: changes in fluid pressure are transmitted evenly throughout an enclosed fluid volume. Relevant to pressure measurement, as fluid pressure in all parts of an enclosed system will experience the same changes in pressure.
> - Hydrostatic pressure: fluids having substantial weight generate pressure proportional to their density and to their vertical height (P = γh and P = ρgh). Relevant to pressure oﬀsets generated in vertical spans of impulse or capillary tubing, causing a pressure instrument to register more or less pressure than that at the process vessel connection.

> [!pagefoot]
> [[167 Source Notes|← Source notes]] [[167 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
