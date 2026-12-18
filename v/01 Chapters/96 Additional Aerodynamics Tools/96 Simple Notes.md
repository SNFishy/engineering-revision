---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 96
page: "simple"
field: "aero"
tags: ["oc/ch96", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 96"]]})
```

> [!tabs]
> [[96 Source Notes|Source]] **Simple** [[96 Trainers|Trainers]] [[96 Derivations|Derivs]] [[96 Flashcards|Flashcards]] [[96 Practice Questions|Questions]] [[96 Exam Paper|Paper]] [[96 Definitions|Defs]] [[96 Equations|Eqns]] [[95 Simple Notes|◀ 95]] [[97 Simple Notes|97 ▶]]

# 96 · Additional Aerodynamics Tools (simple)

> [!lede]
> Notes for chapter 96 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 96, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 96, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 96})
```

> [!oneline] In one sentence
> A whole aircraft's drag is modelled by the drag polar C_D = C_D0 + KC_L², which splits drag into parasite and induced parts and gives the best lift-to-drag ratio when the two are equal.

## Key points
- **Drag polar**: C_D = C_D0 + KC_L², with K = 1/(πeAR).
- **Parasite drag** (C_D0): skin friction, form drag and interference. It grows with V².
- **Induced drag** (KC_L²): falls with V² in level flight.
- **Minimum drag** happens where induced drag = parasite drag, at C_L = √(C_D0/K).
- **(L/D)max** = 1/(2√(C_D0K)).
- **Compressibility**: beyond the critical Mach number, shocks form and wave drag rises steeply (the drag divergence Mach number). Swept wings delay this.
- **High-lift devices** (flaps, slats) raise C_Lmax to cut stall and landing speeds.

## Tools beyond the basics
To analyse performance accurately, a few more aerodynamic tools are needed: how compressibility, Reynolds number and the wing's shape affect the coefficients, and how high-lift devices change them.

## Mach number and compressibility
The **Mach number** M = V/a compares the speed with the speed of sound, a = √(γRT), about 340 m/s at sea level and less at altitude because the air is colder. Below about M = 0.3, air can be treated as incompressible. At higher subsonic speeds, the air's compressibility increases lift and drag coefficients. Near M = 1, shock waves form, and drag rises sharply at the **drag-divergence Mach number**. **Swept wings** and **supercritical aerofoils** delay this rise, which is why airliners have swept wings.

## Reynolds number
The **Reynolds number** Re = ρVc/μ compares inertia with viscosity in the flow over a wing of chord c. It determines how the boundary layer behaves: whether it is laminar or turbulent and when it separates. Small drones and models fly at low Reynolds numbers and behave quite differently from airliners at high Re, which is why wind-tunnel tests must be carefully scaled.

## From aerofoil to wing
An aerofoil (2D section) has a lift slope of about 2π per radian. A finite wing has a lower lift slope because of the downwash from its tip vortices; the reduction is larger for low aspect ratios. The wing's lift slope is approximately a = a₀/(1 + a₀/(πeAR)). This is one reason why high aspect ratio wings are efficient.

## High-lift devices
**Flaps** increase the wing's camber (and sometimes area), raising C_Lmax so the aircraft can fly slower for takeoff and landing. **Slats** on the leading edge let the wing reach higher angles of attack before stalling. Together they can more than double C_Lmax. Flaps also add drag, which is useful on approach to steepen the descent.

## Drag build-up
Engineers estimate the zero-lift drag coefficient C_D0 by adding the contributions of each component (wing, fuselage, tail, landing gear), each based on its wetted area, skin friction and a form factor. Comparing aircraft by their C_D0 and their drag polar shows how aerodynamically clean they are.

> [!pagefoot]
> [[96 Source Notes|← Source notes]] [[96 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
