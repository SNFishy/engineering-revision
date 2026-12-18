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
> Notes for chapter 3 in plain words: the key ideas, then each one explained properly with examples, then the common mistakes.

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

## The job of the induction system
The induction system brings air from outside to the cylinders (or to the compressor of a turbine) with as little loss of pressure as possible. Any restriction lowers the amount of air in each cylinder, and so the power. A typical piston-engine induction system has a filtered intake, a carburettor or fuel-injection throttle body, and intake pipes to each cylinder. An **alternate air** door opens if the filter becomes blocked, for example by ice, so the engine is never starved of air.

## Why engines are supercharged or turbocharged
Air density falls with altitude. At about 18,000 ft the air is roughly half as dense as at sea level, so a normally aspirated engine produces only about half its power there. A **supercharger** is a compressor driven by the crankshaft that pushes extra air into the cylinders. It works, but it takes engine power to drive it.

A **turbocharger** uses the energy left in the hot exhaust gas instead. The exhaust spins a turbine wheel, which is on the same shaft as a compressor wheel that pressurises the intake air. A **wastegate** controls how much exhaust goes through the turbine: closing it sends more gas through the turbine and raises the boost. Many systems control the wastegate automatically so that the engine keeps sea-level manifold pressure up to its **critical altitude**, the highest altitude at which it can still do so.

Compressing air heats it up, and hot air is less dense and more likely to cause detonation, so an **intercooler** (a heat exchanger) cools the air between the compressor and the cylinders. Pilots must open and close the throttle smoothly in turbocharged engines to avoid **overboost**, where manifold pressure overshoots its limit.

## The exhaust system
The exhaust system takes hot, poisonous gases away from the engine and the cabin safely. Exhaust stacks or collectors and a muffler carry the gas overboard. Exhaust systems run very hot and vibrate, so they crack. A crack is dangerous for two reasons: it can let **carbon monoxide** into the cabin heater (which takes its heat from a shroud around the muffler), and it can let flame reach engine parts. That is why exhaust systems are inspected carefully, often with pressure tests, and why a CO detector in the cabin is a good idea.

## Turbine inlets and exhausts
A turbine engine's inlet must deliver smooth, even air to the compressor face at the right speed. Subsonic aircraft use a **divergent** inlet duct that slows the air and raises its pressure. Supersonic aircraft need inlets that slow the air below the speed of sound before it reaches the compressor. The exhaust nozzle of a jet is shaped to turn the remaining pressure into velocity, and therefore into thrust. Turbofans may use **thrust reversers**, which redirect the fan or core air forwards after landing to help slow the aircraft.

> [!mistake] Common mistakes
> - Mixing up supercharger (engine-driven) and turbocharger (exhaust-driven).
> - Saying the wastegate opens to increase boost. Closing it increases boost.
> - Ignoring exhaust cracks: they risk carbon monoxide poisoning and fire.

> [!pagefoot]
> [[03 Source Notes|← Source notes]] [[03 Flashcards|Flashcards →]] [[00 Home|⌂ Home]]
