---
cssclasses: ["oc-page", "oc-site", "oc-book"]
chapter: 3
page: "simple"
field: "mech"
tags: ["oc/ch03", "oc/simple", "oc/simple"]
---

> [!site]
> [[00 Home|⚙ EngRev]] [[Search|Search chapters, terms, formulas…]] **[[Chapters|Chapters]]** [[Trainers|Trainers]] [[Look Up|Look Up]] [[3D Models|3D]] [[Explore|Explore]] [[Exam Prep|Exams]] [[Progress|Progress]]

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/back", {"crumbs": [["00 Home", "⌂ Home"], ["Chapters", "Chapters"], [null, "Chapter 3"]]})
```

> [!tabs]
> [[03 Source Notes|Source]] **Simple** [[03 Trainers|Trainers]] [[03 Derivations|Derivs]] [[03 Flashcards|Flashcards]] [[03 Practice Questions|Questions]] [[03 Exam Paper|Paper]] [[03 Definitions|Defs]] [[03 Equations|Eqns]] [[02 Simple Notes|◀ 2]] [[04 Simple Notes|4 ▶]]

# 3 · Induction and Exhaust Systems (simple)

> [!lede]
> Short notes for chapter 3: the key ideas in plain words, then the common mistakes.

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/e3d", {"ch": 3, "strip": true})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/readtrack", {"ch": 3, "page": "Simple"})
```

```dataviewjs
if (!window.ocMathObs) { try { await dv.view("_Scripts/math"); } catch (e) {} }
await dv.view("_Scripts/recall", {"chapter": 3})
```

> [!oneline] In one sentence
> The induction system brings clean air (and fuel) to the cylinders or compressor, supercharging and turbocharging pack in more air for power at altitude, and the exhaust system safely removes hot gas, sometimes reversing or redirecting it for braking, thrust or less noise.

## Reciprocating induction systems
- Parts: air scoop, air filter, alternate (carburettor heat) air, carburettor or throttle body, intake manifold.
- [[03 Definitions#Supercharger|Superchargers]] are engine-driven compressors; [[03 Definitions#Turbocharger|turbochargers]] are driven by an exhaust-gas turbine. Both raise [[03 Definitions#Manifold pressure|manifold pressure]] so the engine keeps power as air thins with altitude.
- A turbocharger's [[03 Definitions#Wastegate|wastegate]] controls how much exhaust goes through the turbine; closing it raises boost. Controllers prevent [[03 Definitions#Overboost|overboost]]. An intercooler cools the compressed air to raise density and reduce detonation risk.
- Critical altitude: the height above which the turbocharger can no longer hold sea-level manifold pressure.

## Turbine engine inlets
- The inlet must deliver air to the compressor smoothly and evenly, with low loss. Subsonic inlets are divergent (slowing the air and raising pressure); supersonic inlets use shock waves (often variable geometry) to slow air below Mach 1 before the compressor.
- Foreign object damage (FOD) protection: screens, inertial separators (turboprops/helicopters), and careful ground handling. Inlet anti-icing uses bleed air or electric heat.

## Reciprocating exhaust systems
- Short stacks or collector systems carry gas away; mufflers and heat exchangers provide cabin heat. Any crack can let carbon monoxide into the cabin, so inspect for leaks, cracks and burnt spots carefully.
- Exhaust with turbochargers adds the turbine, wastegate and ducting, all hot-section parts needing inspection.

## Turbine exhaust, reversers and augmentation
- [[03 Definitions#Thrust reverser|Thrust reversers]] redirect fan or exhaust flow forward to help slow the aircraft after landing: cascade (blocker doors and turning vanes) or clamshell/target types.
- [[03 Definitions#Afterburner|Afterburning]] injects fuel into the exhaust to add up to about 50% more thrust at very high fuel burn (military use).
- Thrust vectoring turns the nozzle to direct thrust for control.

## Noise and emissions
- Jet noise rises steeply with exhaust velocity; high-bypass fans, chevron nozzles, mixers and acoustic linings reduce it.
- Turbine emissions include CO₂, water vapour, NOx (high combustion temperature), CO and unburnt hydrocarbons (low power) and smoke.

> [!mistake] Common mistakes
> - Mixing up supercharger (engine-driven) and turbocharger (exhaust-driven).
> - Saying the wastegate opens to increase boost. Closing it increases boost.
> - Ignoring exhaust cracks: they risk carbon monoxide poisoning and fire.

> [!pagefoot]
> [[03 Source Notes|← Source notes]] [[03 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
