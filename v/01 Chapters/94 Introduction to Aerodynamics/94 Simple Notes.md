---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 94
page: "simple"
field: "aero"
tags: ["oc/ch94", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 94"]]})
```

> [!tabs]
> [[94 Source Notes|Source]] **Simple** [[94 Trainers|Trainers]] [[94 Derivations|Derivs]] [[94 Flashcards|Flashcards]] [[94 Practice Questions|Questions]] [[94 Exam Paper|Paper]] [[94 Definitions|Defs]] [[94 Equations|Eqns]] [[93 Simple Notes|◀ 93]] [[95 Simple Notes|95 ▶]]

# 94 · Introduction to Aerodynamics (simple)

> [!lede]
> Notes for chapter 94 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 94, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 94, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 94})
```

> [!oneline] In one sentence
> Aerodynamics starts with the standard atmosphere and dynamic pressure q = ½ρV², then describes lift, drag and moment with coefficients (L = qSC_L) that depend on angle of attack, Reynolds number and Mach number.

## Key points
- **Standard atmosphere (ISA)**: sea level 101 325 Pa, 288.15 K, 1.225 kg/m³. Temperature falls 6.5 K per km up to 11 km.
- **Dynamic pressure**: q = ½ρV². **Bernoulli**: p + ½ρV² = constant, so a pitot tube measures airspeed.
- **Airspeeds**: indicated and equivalent airspeed use sea-level density; true airspeed is the real speed through the air.
- **Forces**: L = qSC_L, D = qSC_D, M = qScC_M.
- **Aerofoil behaviour**: C_L rises roughly linearly with angle of attack (about 2π per radian in theory) until stall. The aerodynamic centre is at about quarter chord.
- **Similarity parameters**: Reynolds number (viscous effects) and Mach number (compressibility).
- **3D wings** produce tip vortices and induced drag, C_Di = C_L²/(πeAR).

## The atmosphere aircraft fly in
Aircraft performance depends on the air: its pressure, temperature and especially **density**. The **standard atmosphere** is an agreed model: at sea level, 101,325 Pa, 15 °C and 1.225 kg/m³. In the lower atmosphere (the troposphere, up to 11 km) temperature falls by about 6.5 °C per kilometre, and pressure and density fall even faster. At 11 km, density is only about 30% of the sea-level value. Pilots and engineers use **density altitude** to describe how "thin" the air is on a given day.

## The four forces
In flight, four forces act on an aircraft: **lift** (perpendicular to the flight path), **weight** (down), **thrust** (forwards) and **drag** (backwards, along the flight path). In steady, level flight, lift equals weight and thrust equals drag. Every performance calculation starts from these balances.

## Dynamic pressure
The key aerodynamic quantity is **dynamic pressure**, q = ½ρV². Aerodynamic forces scale with it: lift L = qSC_L and drag D = qSC_D, where S is the wing area and C_L and C_D are the **lift and drag coefficients**, which depend on the wing shape and its angle of attack. Using coefficients separates the effect of size and speed from the effect of shape.

## How a wing makes lift
A wing deflects air downwards and has lower pressure on its upper surface than its lower surface. The lift coefficient increases roughly linearly with **angle of attack** until the airflow can no longer follow the upper surface and separates: the wing **stalls**, lift drops suddenly and drag rises. The maximum lift coefficient, C_Lmax, sets the minimum flying speed.

## Drag
Drag has two main parts. **Parasite drag** (skin friction, form drag and interference) grows with the square of speed. **Induced drag** is the price of making lift: the wingtip vortices tilt the lift backwards, and this drag is largest at low speeds and high lift coefficients. The drag polar C_D = C_D0 + KC_L² combines them, where K = 1/(πeAR) depends on the wing's **aspect ratio** AR (span²/area) and efficiency factor e. Long, slender wings (like gliders') have low induced drag.

## Units and checks
Aerodynamic calculations are full of opportunities for unit errors: knots versus m/s, feet versus metres, and pounds versus newtons. Converting to SI at the start and checking that answers are sensible (a light aircraft's stall speed should be tens of metres per second, not hundreds) prevents most mistakes.

> [!pagefoot]
> [[94 Source Notes|← Source notes]] [[94 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
