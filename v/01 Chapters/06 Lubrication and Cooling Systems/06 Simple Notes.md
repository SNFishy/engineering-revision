---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 6
page: "simple"
field: "mech"
tags: ["oc/ch06", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 6"]]})
```

> [!tabs]
> [[06 Source Notes|Source]] **Simple** [[06 Trainers|Trainers]] [[06 Derivations|Derivs]] [[06 Flashcards|Flashcards]] [[06 Practice Questions|Questions]] [[06 Exam Paper|Paper]] [[06 Definitions|Defs]] [[06 Equations|Eqns]] [[05 Simple Notes|◀ 5]] [[07 Simple Notes|7 ▶]]

# 6 · Lubrication and Cooling Systems (simple)

> [!lede]
> Short notes for chapter 6: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 6, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 6, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 6})
```

> [!oneline] In one sentence
> Engine oil reduces friction, cools, seals, cleans and protects against corrosion; piston engines use wet- or dry-sump systems with pumps, filters, coolers and relief valves, turbines use synthetic oil in dry-sump systems, and cooling keeps cylinder and turbine temperatures within limits.

## Principles of lubrication
- Oil separates moving parts with a film, so they slide on fluid instead of metal (fluid friction rather than solid friction).
- Functions: reduce friction and wear, **cool**, seal (piston rings), clean (carry contaminants to the filter), protect against corrosion, and cushion shock loads.

## Piston engine oil requirements
- [[06 Definitions#Viscosity|Viscosity]] is resistance to flow; [[06 Definitions#Viscosity index|viscosity index]] shows how little it changes with temperature (high is good).
- Other properties: flash point, fire point, pour point, cloud point, specific gravity.
- Aviation piston oils: straight mineral (break-in), ashless dispersant (AD) oils that hold contaminants in suspension, multigrade oils.

## Piston engine lubrication systems
- [[06 Definitions#Wet sump|Wet sump]]: oil kept in the crankcase sump (most light engines). [[06 Definitions#Dry sump|Dry sump]]: separate oil tank; scavenge pumps (higher capacity than the pressure pump) return oil from the crankcase.
- Components: oil tank/sump, pressure pump (gear type), [[06 Definitions#Pressure relief valve|pressure relief valve]], filter or screen (with bypass valve), oil cooler with thermostatic (vernatherm) valve, pressure and temperature gauges, breather.
- Pressure lubrication feeds bearings through drilled passages; cylinder walls and pistons are splash or spray lubricated.

## Maintenance
- Change oil at specified intervals (typically 25–50 h with screens, longer with full-flow filters); cut open filters and inspect for metal particles; spectrometric oil analysis trends wear metals.

## Turbine engine lubrication
- Synthetic oils (low volatility, high temperature stability, low pour point). Never mix types.
- Mostly dry-sump systems: pressure, scavenge and breather subsystems. Components: tank, pumps (gear or gerotor), filters, chip detectors, fuel-oil heat exchangers (oil cools while fuel warms), oil jets to bearings, and seals (labyrinth, carbon).
- Wet-sump turbine systems exist on some small engines.

## Engine cooling
- Air-cooled piston engines use fins, baffles and cowl flaps; the pilot opens cowl flaps for ground running and climb and closes them in cruise and descent. Cylinder head temperature (CHT) is monitored.
- Turbine cooling: most compressor air (often ~75%) is used to cool the combustor liner and turbine; blades may have internal cooling passages and film cooling.

> [!mistake] Common mistakes
> - Mixing synthetic turbine oils of different brands/specifications.
> - Thinking the scavenge pump has the same capacity as the pressure pump. It is larger.
> - Closing cowl flaps during ground operation (overheating).

> [!pagefoot]
> [[06 Source Notes|← Source notes]] [[06 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
