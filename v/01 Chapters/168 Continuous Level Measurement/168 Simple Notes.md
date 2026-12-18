---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 168
page: "simple"
field: "inst"
tags: ["oc/ch168", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 168"]]})
```

> [!tabs]
> [[168 Source Notes|Source]] **Simple** [[168 Trainers|Trainers]] [[168 Derivations|Derivs]] [[168 Flashcards|Flashcards]] [[168 Practice Questions|Questions]] [[168 Exam Paper|Paper]] [[168 Definitions|Defs]] [[168 Equations|Eqns]] [[167 Simple Notes|◀ 167]] [[169 Simple Notes|169 ▶]]

# 168 · Continuous Level Measurement (simple)

> [!lede]
> Notes for chapter 168 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 168, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 168, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 168})
```

> [!oneline] In one sentence
> Continuous level measurement finds how much liquid or solid is in a vessel using floats, hydrostatic pressure, displacers, radar, ultrasonic, capacitance or nuclear methods, each with limits for foam, density and vapour.

## The big ideas
- **Hydrostatic**: h = P/(ρg); needs known density; DP for pressurised tanks.
- **Displacer**: buoyancy force changes with level (Archimedes).
- **Ultrasonic and radar**: time-of-flight from above; radar handles vapour better.
- **Guided wave radar** follows a probe; good for interfaces.
- **Capacitance probes** sense the change in dielectric.
- **Nuclear gauges** for difficult materials, through the vessel wall.

## Common mistakes
- Ignoring density changes with hydrostatic methods.
- Using ultrasonic where foam or vapour scatters the sound.

> [!summary]- Key points from the book
> - Definition of pressure: P = F A (pressure is the amount of force applied over a specified area by a fluid.
> - Pascal’s principle: changes in fluid pressure are transmitted evenly throughout an enclosed fluid volume. Relevant to pressure measurement, as fluid pressure in all parts of an enclosed system will experience the same changes in pressure.
> - Hydrostatic pressure: fluids having substantial weight generate pressure proportional to their density and to their vertical height (P = γh and P = ρgh). Relevant to pressure oﬀsets generated in vertical spans of impulse or capillary tubing, causing a pressure instrument to register more or less pressure than that at the process vessel connection.
> - Archimedes’ principle: the buoyant force experienced by an object submerged in liquid is equal to the weight of the fluid that object displaces, which is equal to the volume displaced multiplied by the weight density of the fluid (Fbuoyant = γV ). Relevant to displacer-type instruments, which work by sensing the buoyant force exerted on an object as liquid rises around it.
> - Time, velocity, and distance: x = vt, describing the relationship between velocity (v), time of travel (t), and distance traveled (x). Relevant to all types of “echo” level instruments, where travel time of a wave is used to measure distance.
> - Ideal Gas Law: PV = nRT, used to calculate corrections to gas permittivity. Relevant to the “gas phase eﬀect” of radar level instruments.
> - Capacitance: C = ǫA d , capacitance being proportional to the area of two overlapping conductors (A), the permittivity of the insulating (dielectric) substance between them (ǫ), and the distance (d) separating the conductors. Relevant to capacitive level sensing, where changes in liquid level alter the eﬀective area, permittivity, and/or distance.

> [!pagefoot]
> [[168 Source Notes|← Source notes]] [[168 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
