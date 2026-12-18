---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 114
page: "simple"
field: "airframe"
tags: ["oc/ch114", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 114"]]})
```

> [!tabs]
> [[114 Source Notes|Source]] **Simple** [[114 Trainers|Trainers]] [[114 Derivations|Derivs]] [[114 Flashcards|Flashcards]] [[114 Practice Questions|Questions]] [[114 Exam Paper|Paper]] [[114 Definitions|Defs]] [[114 Equations|Eqns]] [[113 Simple Notes|◀ 113]] [[115 Simple Notes|115 ▶]]

# 114 · Hydraulic and Pneumatic Power Systems (simple)

> [!lede]
> Notes for chapter 114 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 114, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 114, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 114})
```

> [!oneline] In one sentence
> Hydraulic systems use an incompressible fluid under pressure to move large loads with small components (Pascal's law), while pneumatic systems use compressed air for lighter tasks such as brakes, de-icing and emergency extension.

## The big ideas
- **Pascal's law**: pressure in a confined fluid acts equally in all directions; F = P × A.
- **Fluids**: mineral (MIL-H-5606, red), phosphate ester (Skydrol, purple) and polyalphaolefin. Never mix them, and use the matching seals.
- **Components**: reservoir, pumps (constant or variable displacement), filters, accumulator, relief valve, selector valves, actuators.
- **Accumulator** stores pressure and smooths pulses; it's precharged with nitrogen.
- **Relief valve** limits the maximum system pressure.
- **Actuators**: single-acting and double-acting cylinders; hydraulic motors.
- **Pneumatics**: high-pressure bottles or engine bleed air; used for emergency gear and brakes.

## Common mistakes
- Mixing Skydrol and mineral fluid, which destroys seals.
- Forgetting to check accumulator precharge with the system depressurised.

## Why use hydraulics
Hydraulic systems use liquid under pressure to move things: landing gear, flaps, brakes, flight controls and doors. Because liquids are almost incompressible, hydraulics give precise, powerful movement in a small, light package. By **Pascal's law**, pressure in a confined liquid acts equally in all directions, so a small pump can generate large forces at actuators: force = pressure × piston area.

*Worked example.* A system at 3,000 psi acting on a piston of 4 in² produces 12,000 lb of force.

## Main components
- **Reservoir**: stores fluid and allows for expansion; often pressurised to prevent pump cavitation.
- **Pump**: engine-driven or electric; usually a variable-displacement piston pump that maintains constant pressure.
- **Filters**: keep fluid clean, since contamination is the main cause of hydraulic failures.
- **Accumulator**: stores fluid under pressure (using a gas charge, usually nitrogen) to smooth pressure surges and provide emergency power.
- **Valves**: selector valves direct fluid to actuators; relief valves protect against over-pressure; check valves allow flow in one direction; priority valves give critical systems first access.
- **Actuators**: cylinders for linear motion and motors for rotation.

## Hydraulic fluids
Fluids include mineral-based (red), phosphate ester (purple, fire-resistant, used in airliners) and synthetic hydrocarbon types. They are **not interchangeable**: mixing them or using the wrong one damages seals. Seals are matched to the fluid, and phosphate ester fluid is harmful to skin and eyes, so protection is needed.

## Pneumatic systems
Pneumatic systems use compressed air or nitrogen. They are used for emergency landing gear extension, brakes, de-icing boots and engine starting (with bleed air from turbines). Air is compressible, so pneumatic systems are springier than hydraulics but lighter and have no fluid to leak.

## Maintenance
Maintenance includes checking fluid level and condition, changing filters, checking accumulator pre-charge, inspecting lines for leaks and chafing, and bleeding air out of systems. Before working on hydraulic systems, pressure must be released, because stored pressure can drive actuators unexpectedly or cause injection injuries from tiny leaks.

> [!pagefoot]
> [[114 Source Notes|← Source notes]] [[114 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
